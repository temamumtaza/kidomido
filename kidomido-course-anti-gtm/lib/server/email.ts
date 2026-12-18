import "server-only";
import nodemailer from "nodemailer";
import { getServerConfig } from "./env";

function isSmtpReady(): boolean {
  const cfg = getServerConfig();
  return Boolean(cfg.smtpHost && cfg.smtpUser && cfg.smtpPass && cfg.smtpFrom);
}

function getTransporter() {
  const cfg = getServerConfig();
  return nodemailer.createTransport({
    host: cfg.smtpHost,
    port: cfg.smtpPort,
    secure: cfg.smtpSecure,
    requireTLS: !cfg.smtpSecure,
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 10_000,
    auth: {
      user: cfg.smtpUser,
      pass: cfg.smtpPass,
    },
    tls: {
      minVersion: "TLSv1.2",
    },
  });
}

function formatWibDateTime(iso: string): string {
  try {
    const d = new Date(iso);
    const formatted = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(d);
    return `${formatted} WIB`;
  } catch {
    return "24 jam sejak pesanan dibuat";
  }
}

export async function sendPaymentInvoiceEmail(params: {
  to: string;
  name: string;
  planLabel: string;
  orderId: string;
  amount: number;
  expiresAtIso: string;
  invoiceUrl: string;
  isSandbox?: boolean;
}): Promise<boolean> {
  const cfg = getServerConfig();
  const greetingName = params.name.trim() || "Bunda dan Ayah";
  const amountText = "Rp " + params.amount.toLocaleString("id-ID");
  const deadlineText = formatWibDateTime(params.expiresAtIso);
  const envPrefix = params.isSandbox ? "[Uji Coba Sandbox] " : "";
  const subject = `${envPrefix}Menunggu Pembayaran: ${params.planLabel} (${params.orderId})`;

  const html = wrapEmailHtml(
    subject,
    `
    ${
      params.isSandbox
        ? `<div style="background:#FFF2C7;border:1px solid #F3D58D;border-radius:10px;padding:10px 14px;margin:0 0 16px;font-size:12px;font-weight:600;color:#8A5F00;">
            Mode Uji Coba Midtrans Sandbox (bukan transaksi uang sungguhan)
          </div>`
        : ""
    }
    <h1 style="margin:0 0 12px;font-size:22px;color:#1A2744;line-height:1.3;">Tagihan Pesanan Kidomido</h1>
    <p style="margin:0 0 14px;font-size:15px;color:#4A546B;">
      Halo ${greetingName}, pesanan kelas Bunda dan Ayah sudah kami catat dan siap diselesaikan. Gunakan tautan di bawah kapan saja untuk melanjutkan pembayaran atau mengecek status pesanan secara langsung.
    </p>
    <div style="background:#F6F7F4;border:1px solid #E7E5DD;border-radius:14px;padding:18px 20px;margin:18px 0;">
      <div style="font-size:12px;font-weight:600;color:#5B6B8F;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:10px;">Ringkasan Tagihan</div>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;color:#1A2744;border-collapse:collapse;">
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">No. Pesanan</td>
          <td style="padding:4px 0;text-align:right;font-family:monospace;font-weight:700;">${params.orderId}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">Paket Kelas</td>
          <td style="padding:4px 0;text-align:right;font-weight:600;">${params.planLabel}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">Total Tagihan</td>
          <td style="padding:4px 0;text-align:right;font-size:16px;font-weight:700;color:#0E7C64;">${amountText}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">Batas Waktu Bayar</td>
          <td style="padding:4px 0;text-align:right;font-weight:600;">${deadlineText}</td>
        </tr>
      </table>
    </div>
    <div style="margin:24px 0;">
      <a href="${params.invoiceUrl}" style="display:inline-block;background:#12977A;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:15px;padding:13px 24px;border-radius:12px;">
        Lanjutkan Pembayaran &amp; Cek Status
      </a>
    </div>
    <p style="margin:0 0 10px;font-size:13px;color:#5B6B8F;">
      Tautan ini bersifat pribadi dan tetap aktif untuk mengecek status pembayaran Bunda dan Ayah. Begitu pembayaran diterima Midtrans, email kedua berisi <strong>password sementara dan tautan masuk ruang belajar</strong> akan langsung dikirim ke alamat email ini.
    </p>
    <p style="margin:0;font-size:12px;color:#5B6B8F;word-break:break-all;">
      Atau salin tautan ini ke browser: <a href="${params.invoiceUrl}" style="color:#0E7C64;">${params.invoiceUrl}</a>
    </p>
    `,
    "Email tagihan otomatis dari Kidomido Teman Parenting. Jika Bunda dan Ayah sudah menyelesaikan pembayaran, klik tombol di atas untuk melihat konfirmasi status terbaru."
  );

  const text = [
    `Halo ${greetingName},`,
    params.isSandbox ? "[MODE UJI COBA SANDBOX - BUKAN TRANSAKSI SUNGGUHAN]" : "",
    `Tagihan pesanan Kidomido Bunda dan Ayah siap diselesaikan:`,
    `No. Pesanan: ${params.orderId}`,
    `Paket Kelas: ${params.planLabel}`,
    `Total Tagihan: ${amountText}`,
    `Batas Waktu Bayar: ${deadlineText}`,
    `\nLanjutkan pembayaran atau cek status kapan saja di:\n${params.invoiceUrl}`,
    `\nBegitu pembayaran lunas, detail login dan password sementara otomatis dikirim ke email ini.`,
  ]
    .filter(Boolean)
    .join("\n");

  if (!isSmtpReady()) {
    console.warn(`[email] SMTP belum dikonfigurasi. Email tagihan untuk order ${params.orderId} tidak dikirim.`);
    return false;
  }

  try {
    await getTransporter().sendMail({
      from: `Kidomido Teman Parenting <${cfg.smtpFrom}>`,
      to: params.to,
      subject,
      html,
      text,
    });
    return true;
  } catch (err) {
    console.error("[email] Gagal mengirim email tagihan:", err);
    return false;
  }
}

function wrapEmailHtml(title: string, bodyHtml: string, footerNote: string): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:24px 16px;background:#F6F7F4;font-family:Poppins,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1A2744;line-height:1.65;">
  <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E7E5DD;border-radius:20px;overflow:hidden;">
    <div style="background:#1A2744;padding:22px 28px;">
      <div style="font-size:20px;font-weight:700;color:#FFFFFF;letter-spacing:-0.01em;">Kidomido</div>
      <div style="font-size:11px;font-weight:600;color:#D5F1E8;letter-spacing:0.14em;text-transform:uppercase;margin-top:2px;">TEMAN PARENTING</div>
    </div>
    <div style="padding:28px;">
      ${bodyHtml}
    </div>
    <div style="padding:18px 28px;background:#F6F7F4;border-top:1px solid #EFEEE8;font-size:12px;color:#5B6B8F;">
      ${footerNote}
    </div>
  </div>
</body>
</html>`;
}

export async function sendPurchaseWelcomeEmail(params: {
  to: string;
  name: string;
  tempPassword?: string;
  isNewAccount: boolean;
  planLabel: string;
  orderId: string;
  lmsLoginUrl: string;
}): Promise<boolean> {
  const cfg = getServerConfig();
  const greetingName = params.name.trim() || "Bunda dan Ayah";

  const subject = params.isNewAccount
    ? "Akses Kursus Anti-GTM Kidomido Aktif: Detail Login Member"
    : "Akses Kelas Kidomido Diperbarui: Siap Lanjut Belajar";

  const credentialsBlock =
    params.isNewAccount && params.tempPassword
      ? `<div style="background:#F6F7F4;border:1px solid #E7E5DD;border-radius:14px;padding:18px 20px;margin:20px 0;">
          <div style="font-size:12px;font-weight:600;color:#5B6B8F;text-transform:uppercase;letter-spacing:0.08em;">Detail Masuk Sementara</div>
          <div style="margin-top:10px;font-size:14px;color:#1A2744;">
            <strong>Email:</strong> ${params.to}<br />
            <strong>Password Sementara:</strong>
            <span style="display:inline-block;margin-top:4px;padding:4px 10px;background:#FFFFFF;border:1px solid #D5F1E8;border-radius:8px;font-family:monospace;font-size:16px;font-weight:700;color:#0E7C64;letter-spacing:0.06em;">${params.tempPassword}</span>
          </div>
          <p style="margin:12px 0 0;font-size:13px;color:#5B6B8F;">
            Demi keamanan akun, pada login pertama sistem akan langsung meminta Bunda dan Ayah membuat password pribadi yang baru.
          </p>
        </div>`
      : `<div style="background:#D5F1E8;border-radius:14px;padding:16px 20px;margin:20px 0;font-size:14px;color:#0B6652;">
          Akun email <strong>${params.to}</strong> sudah aktif sebelumnya. Silakan masuk menggunakan password akun Kidomido Bunda dan Ayah yang sudah ada (atau pakai menu <em>Lupa password</em> bila lupa).
        </div>`;

  const html = wrapEmailHtml(
    subject,
    `
    <h1 style="margin:0 0 12px;font-size:22px;color:#1A2744;line-height:1.3;">Selamat datang di Kursus Anti-GTM Kidomido</h1>
    <p style="margin:0 0 12px;font-size:15px;color:#4A546B;">
      Halo ${greetingName}, terima kasih sudah bergabung. Pembayaran untuk <strong>${params.planLabel}</strong> (No. Pesanan <code>${params.orderId}</code>) sudah kami terima dan akses belajar telah aktif selamanya.
    </p>
    ${credentialsBlock}
    <div style="margin:24px 0;">
      <a href="${params.lmsLoginUrl}" style="display:inline-block;background:#12977A;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:15px;padding:13px 24px;border-radius:12px;">
        Masuk ke Ruang Belajar Kidomido
      </a>
    </div>
    <p style="margin:0;font-size:13px;color:#5B6B8F;">
      Atau salin tautan ini ke browser: <a href="${params.lmsLoginUrl}" style="color:#0E7C64;">${params.lmsLoginUrl}</a>
    </p>
    `,
    "Email otomatis dari Kidomido Teman Parenting sebagai konfirmasi aktivasi akses kelas. Jika Bunda dan Ayah butuh bantuan masuk akun, hubungi Admin Kidomido melalui halaman Kontak."
  );

  const text = [
    `Halo ${greetingName},`,
    `Pembayaran untuk ${params.planLabel} (No. Pesanan: ${params.orderId}) telah diterima dan akses kelas sudah aktif.`,
    params.isNewAccount && params.tempPassword
      ? `\nEmail: ${params.to}\nPassword Sementara: ${params.tempPassword}\nSaat login pertama, Bunda dan Ayah akan diminta membuat password baru.`
      : `\nSilakan masuk menggunakan email ${params.to} dan password akun Kidomido yang sudah ada.`,
    `\nMasuk di: ${params.lmsLoginUrl}`,
  ].join("\n");

  if (!isSmtpReady()) {
    console.warn(`[email] SMTP belum dikonfigurasi. Email welcome untuk order ${params.orderId} tidak dikirim.`);
    return false;
  }

  try {
    await getTransporter().sendMail({
      from: `Kidomido Teman Parenting <${cfg.smtpFrom}>`,
      to: params.to,
      subject,
      html,
      text,
    });
    return true;
  } catch (err) {
    console.error("[email] Gagal mengirim email welcome:", err);
    return false;
  }
}

export async function sendPasswordResetEmail(params: {
  to: string;
  name: string;
  resetUrl: string;
}): Promise<boolean> {
  const cfg = getServerConfig();
  const greetingName = params.name.trim() || "Bunda dan Ayah";
  const subject = "Atur Ulang Password Akun Kidomido";

  const html = wrapEmailHtml(
    subject,
    `
    <h1 style="margin:0 0 12px;font-size:22px;color:#1A2744;line-height:1.3;">Permintaan Atur Ulang Password</h1>
    <p style="margin:0 0 14px;font-size:15px;color:#4A546B;">
      Halo ${greetingName}, kami menerima permintaan untuk mengatur ulang password akun member Kidomido untuk email <strong>${params.to}</strong>.
    </p>
    <p style="margin:0 0 20px;font-size:14px;color:#5B6B8F;">
      Klik tombol di bawah untuk membuat password baru. Tautan ini hanya berlaku <strong>30 menit</strong> dan dapat digunakan <strong>1 kali</strong>.
    </p>
    <div style="margin:24px 0;">
      <a href="${params.resetUrl}" style="display:inline-block;background:#12977A;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:15px;padding:13px 24px;border-radius:12px;">
        Buat Password Baru
      </a>
    </div>
    <p style="margin:0;font-size:13px;color:#5B6B8F;">
      Atau salin tautan ini ke browser: <a href="${params.resetUrl}" style="color:#0E7C64;">${params.resetUrl}</a>
    </p>
    `,
    "Email otomatis dari Kidomido Teman Parenting. Jika Bunda dan Ayah tidak meminta atur ulang password, silakan abaikan email ini."
  );

  const text = [
    `Halo ${greetingName},`,
    `Klik tautan berikut untuk mengatur ulang password akun Kidomido (berlaku 30 menit, 1 kali pakai):`,
    params.resetUrl,
    `\nJika Bunda dan Ayah tidak meminta atur ulang password, abaikan email ini.`,
  ].join("\n");

  if (!isSmtpReady()) {
    console.warn(`[email] SMTP belum dikonfigurasi. Email reset password tidak dikirim.`);
    return false;
  }

  try {
    await getTransporter().sendMail({
      from: `Kidomido Teman Parenting <${cfg.smtpFrom}>`,
      to: params.to,
      subject,
      html,
      text,
    });
    return true;
  } catch (err) {
    console.error("[email] Gagal mengirim email reset password:", err);
    return false;
  }
}
