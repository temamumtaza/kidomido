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

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatGreetingBunda(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return "Halo Bunda";
  if (/^(bunda|ayah|ibu|mama|bapak)\b/i.test(cleaned)) {
    return `Halo ${cleaned}`;
  }
  return `Halo Bunda ${cleaned}`;
}

function formatWibDateTime(iso?: string | null): string {
  if (!iso) return "Waktu tercatat di sistem Kidomido";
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
    return "Waktu tercatat di sistem Kidomido";
  }
}

function formatPaymentMethodLabel(code?: string): string {
  if (!code) return "Pembayaran Online Midtrans";
  const map: Record<string, string> = {
    qris: "QRIS",
    gopay: "GoPay / QRIS",
    bank_transfer: "Transfer Virtual Account",
    echannel: "Mandiri Bill Payment",
    permata: "Permata Virtual Account",
    cstore: "Gerai Retail",
    credit_card: "Kartu Kredit / Debit",
    shopeepay: "ShopeePay",
  };
  return map[code] || code;
}

function wrapEmailHtml(
  title: string,
  bodyHtml: string,
  footerNote: string,
  supportEmail: string
): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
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
    <div style="padding:18px 28px;background:#F6F7F4;border-top:1px solid #EFEEE8;font-size:12px;color:#5B6B8F;line-height:1.6;">
      <p style="margin:0 0 8px;">${footerNote}</p>
      <p style="margin:0;">
        Butuh bantuan? Hubungi tim kami di
        <a href="mailto:${escapeHtml(supportEmail)}" style="color:#0E7C64;font-weight:600;text-decoration:none;">${escapeHtml(supportEmail)}</a>.
      </p>
    </div>
  </div>
</body>
</html>`;
}

async function sendMailSafe(params: {
  contextLabel: string;
  to: string;
  subject: string;
  html: string;
  text: string;
}): Promise<boolean> {
  const cfg = getServerConfig();
  if (!isSmtpReady()) {
    console.warn(
      `[email:${params.contextLabel}] Konfigurasi SMTP KIDOMIDO_NOREPLY belum lengkap. Email ke ${params.to} dilewati.`
    );
    return false;
  }

  try {
    const info = await getTransporter().sendMail({
      from: `Kidomido Teman Parenting <${cfg.smtpFrom}>`,
      replyTo: cfg.supportEmail,
      to: params.to,
      subject: params.subject,
      html: params.html,
      text: params.text,
    });
    console.info(
      `[email:${params.contextLabel}] Terkirim ke ${params.to} (messageId=${info.messageId || "ok"})`
    );
    return true;
  } catch (err) {
    console.error(`[email:${params.contextLabel}] Gagal mengirim email ke ${params.to}:`, err);
    return false;
  }
}

/**
 * 1. Email verifikasi akun saat daftar (pengirim noreply@kidomido.id).
 */
export async function sendAccountVerificationEmail(params: {
  to: string;
  name: string;
  verifyUrl: string;
}): Promise<boolean> {
  const cfg = getServerConfig();
  const greeting = formatGreetingBunda(params.name);
  const subject = "Verifikasi Email Akun Kidomido Bunda";

  const html = wrapEmailHtml(
    subject,
    `
    <h1 style="margin:0 0 12px;font-size:22px;color:#1A2744;line-height:1.3;">Konfirmasi Alamat Email Akun Bunda</h1>
    <p style="margin:0 0 14px;font-size:15px;color:#4A546B;">
      ${escapeHtml(greeting)}, terima kasih sudah mendaftar di Kidomido Teman Parenting. Satu langkah singkat lagi agar akun <strong>${escapeHtml(params.to)}</strong> terverifikasi dan siap digunakan.
    </p>
    <div style="background:#D5F1E8;border-radius:14px;padding:14px 18px;margin:18px 0;font-size:13px;color:#0B6652;">
      Klik tombol di bawah untuk mengonfirmasi kepemilikan alamat email ini. Tautan verifikasi berlaku selama <strong>24 jam</strong>.
    </div>
    <div style="margin:24px 0;">
      <a href="${escapeHtml(params.verifyUrl)}" style="display:inline-block;background:#12977A;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:15px;padding:13px 24px;border-radius:12px;">
        Verifikasi Email Akun
      </a>
    </div>
    <p style="margin:0;font-size:12px;color:#5B6B8F;word-break:break-all;">
      Jika tombol tidak terbuka, salin tautan ini ke browser: <a href="${escapeHtml(params.verifyUrl)}" style="color:#0E7C64;">${escapeHtml(params.verifyUrl)}</a>
    </p>
    `,
    "Email otomatis dari Kidomido Teman Parenting. Jika Bunda tidak merasa mendaftar akun, silakan abaikan pesan ini.",
    cfg.supportEmail
  );

  const text = [
    `${greeting},`,
    `Terima kasih sudah mendaftar di Kidomido Teman Parenting.`,
    `Klik tautan berikut untuk memverifikasi alamat email ${params.to} (berlaku 24 jam):`,
    params.verifyUrl,
    `\nButuh bantuan? Hubungi ${cfg.supportEmail}.`,
  ].join("\n");

  return sendMailSafe({
    contextLabel: "verify-account",
    to: params.to,
    subject,
    html,
    text,
  });
}

/**
 * 2. Email tagihan persisten saat order dibuat (menunggu pembayaran).
 */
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
  const greeting = formatGreetingBunda(params.name);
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
      ${escapeHtml(greeting)}, pesanan kelas Bunda sudah kami catat dan siap diselesaikan. Gunakan tautan di bawah kapan saja untuk melanjutkan pembayaran atau mengecek status pesanan secara langsung.
    </p>
    <div style="background:#F6F7F4;border:1px solid #E7E5DD;border-radius:14px;padding:18px 20px;margin:18px 0;">
      <div style="font-size:12px;font-weight:600;color:#5B6B8F;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:10px;">Ringkasan Tagihan</div>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;color:#1A2744;border-collapse:collapse;">
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">No. Pesanan</td>
          <td style="padding:4px 0;text-align:right;font-family:monospace;font-weight:700;">${escapeHtml(params.orderId)}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">Paket Kelas</td>
          <td style="padding:4px 0;text-align:right;font-weight:600;">${escapeHtml(params.planLabel)}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">Total Tagihan</td>
          <td style="padding:4px 0;text-align:right;font-size:16px;font-weight:700;color:#0E7C64;">${amountText}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">Batas Waktu Bayar</td>
          <td style="padding:4px 0;text-align:right;font-weight:600;">${escapeHtml(deadlineText)}</td>
        </tr>
      </table>
    </div>
    <div style="margin:24px 0;">
      <a href="${escapeHtml(params.invoiceUrl)}" style="display:inline-block;background:#12977A;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:15px;padding:13px 24px;border-radius:12px;">
        Lanjutkan Pembayaran &amp; Cek Status
      </a>
    </div>
    <p style="margin:0 0 10px;font-size:13px;color:#5B6B8F;">
      Tautan ini bersifat pribadi dan tetap aktif untuk mengecek status pembayaran Bunda. Begitu pembayaran diterima Midtrans, email bukti pembayaran beserta detail akses ruang belajar akan langsung kami kirimkan.
    </p>
    <p style="margin:0;font-size:12px;color:#5B6B8F;word-break:break-all;">
      Atau salin tautan ini ke browser: <a href="${escapeHtml(params.invoiceUrl)}" style="color:#0E7C64;">${escapeHtml(params.invoiceUrl)}</a>
    </p>
    `,
    "Email tagihan otomatis dari Kidomido Teman Parenting. Jika Bunda sudah menyelesaikan pembayaran, klik tombol di atas untuk melihat konfirmasi status terbaru.",
    cfg.supportEmail
  );

  const text = [
    `${greeting},`,
    params.isSandbox ? "[MODE UJI COBA SANDBOX - BUKAN TRANSAKSI SUNGGUHAN]" : "",
    `Tagihan pesanan Kidomido Bunda siap diselesaikan:`,
    `No. Pesanan: ${params.orderId}`,
    `Paket Kelas: ${params.planLabel}`,
    `Total Tagihan: ${amountText}`,
    `Batas Waktu Bayar: ${deadlineText}`,
    `\nLanjutkan pembayaran atau cek status kapan saja di:\n${params.invoiceUrl}`,
    `\nBegitu pembayaran lunas, email bukti bayar dan tautan masuk ruang belajar otomatis dikirim ke email ini.`,
    `\nButuh bantuan? Hubungi ${cfg.supportEmail}.`,
  ]
    .filter(Boolean)
    .join("\n");

  return sendMailSafe({
    contextLabel: `invoice:${params.orderId}`,
    to: params.to,
    subject,
    html,
    text,
  });
}

/**
 * 3. Email bukti bayar resmi + detail kelas + tautan masuk LMS setelah Midtrans settlement.
 */
export async function sendPaymentReceiptEmail(params: {
  to: string;
  name: string;
  tempPassword?: string;
  isNewAccount: boolean;
  planLabel: string;
  orderId: string;
  amount: number;
  midtransTransactionId?: string;
  midtransPaymentType?: string;
  paidAtIso?: string;
  extraTools?: boolean;
  isSandbox?: boolean;
  lmsLoginUrl: string;
}): Promise<boolean> {
  const cfg = getServerConfig();
  const greeting = formatGreetingBunda(params.name);
  const amountText = "Rp " + params.amount.toLocaleString("id-ID");
  const paidTimeText = formatWibDateTime(params.paidAtIso || new Date().toISOString());
  const methodLabel = formatPaymentMethodLabel(params.midtransPaymentType);
  const envPrefix = params.isSandbox ? "[Uji Coba Sandbox] " : "";

  const subject = `${envPrefix}Bukti Pembayaran & Akses ${params.planLabel} (${params.orderId})`;

  const classDetailsHtml = params.extraTools
    ? `
      <li style="margin-bottom:4px;">5 Modul dan 21 Unit Belajar (11 Video Inti dan 10 Panduan Interaktif)</li>
      <li style="margin-bottom:4px;">6 Alat Praktik Harian di HP (Food Journal, Kalkulator Susu, Jadwal Makan, Red Flag Checker, Skala BAB, Food Chaining)</li>
      <li style="margin-bottom:4px;">4 Worksheet PDF A4 siap cetak, 106 referensi ilmiah WHO dan IDAI, kuis evaluasi, serta sertifikat</li>
      <li>Masa akses selamanya tanpa biaya langganan bulanan</li>
    `
    : `
      <li style="margin-bottom:4px;">5 Modul dan 21 Unit Belajar (11 Video Inti dan 10 Panduan Interaktif)</li>
      <li style="margin-bottom:4px;">106 referensi ilmiah terverifikasi (WHO, IDAI, AAP), kuis evaluasi, dan sertifikat kelulusan</li>
      <li>Masa akses selamanya tanpa biaya langganan bulanan</li>
    `;

  const credentialsBlock =
    params.isNewAccount && params.tempPassword
      ? `<div style="background:#F6F7F4;border:1px solid #E7E5DD;border-radius:14px;padding:18px 20px;margin:20px 0;">
          <div style="font-size:12px;font-weight:600;color:#5B6B8F;text-transform:uppercase;letter-spacing:0.08em;">Detail Masuk Sementara</div>
          <div style="margin-top:10px;font-size:14px;color:#1A2744;">
            <strong>Email:</strong> ${escapeHtml(params.to)}<br />
            <strong>Password Sementara:</strong>
            <span style="display:inline-block;margin-top:4px;padding:4px 10px;background:#FFFFFF;border:1px solid #D5F1E8;border-radius:8px;font-family:monospace;font-size:16px;font-weight:700;color:#0E7C64;letter-spacing:0.06em;">${escapeHtml(params.tempPassword)}</span>
          </div>
          <p style="margin:12px 0 0;font-size:13px;color:#5B6B8F;">
            Demi keamanan akun, saat login pertama Bunda akan langsung diminta membuat password pribadi yang baru.
          </p>
        </div>`
      : `<div style="background:#D5F1E8;border-radius:14px;padding:16px 20px;margin:20px 0;font-size:14px;color:#0B6652;">
          Akun email <strong>${escapeHtml(params.to)}</strong> sudah aktif sebelumnya. Silakan masuk menggunakan password akun Kidomido Bunda yang sudah dibuat (atau pakai menu <em>Lupa password</em> bila lupa).
        </div>`;

  const html = wrapEmailHtml(
    subject,
    `
    ${
      params.isSandbox
        ? `<div style="background:#FFF2C7;border:1px solid #F3D58D;border-radius:10px;padding:10px 14px;margin:0 0 16px;font-size:12px;font-weight:600;color:#8A5F00;">
            Mode Uji Coba Midtrans Sandbox (bukti bayar simulasi, bukan transaksi uang sungguhan)
          </div>`
        : ""
    }
    <h1 style="margin:0 0 12px;font-size:22px;color:#1A2744;line-height:1.3;">Pembayaran Diterima &amp; Akses Kelas Aktif</h1>
    <p style="margin:0 0 14px;font-size:15px;color:#4A546B;">
      ${escapeHtml(greeting)}, terima kasih sudah mempercayakan langkah belajar bersama Kidomido. Pembayaran Bunda telah terkonfirmasi lunas dan kelas sudah bisa langsung dibuka di ruang belajar LMS.
    </p>

    <div style="background:#F6F7F4;border:1px solid #E7E5DD;border-radius:14px;padding:18px 20px;margin:18px 0;">
      <div style="font-size:12px;font-weight:600;color:#0E7C64;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:10px;">Bukti Pembayaran Resmi</div>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;color:#1A2744;border-collapse:collapse;">
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">Status</td>
          <td style="padding:4px 0;text-align:right;font-weight:700;color:#0E7C64;">Lunas</td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">No. Pesanan</td>
          <td style="padding:4px 0;text-align:right;font-family:monospace;font-weight:700;">${escapeHtml(params.orderId)}</td>
        </tr>
        ${
          params.midtransTransactionId
            ? `<tr>
                <td style="padding:4px 0;color:#5B6B8F;">Ref. Midtrans</td>
                <td style="padding:4px 0;text-align:right;font-family:monospace;font-size:12px;">${escapeHtml(params.midtransTransactionId)}</td>
              </tr>`
            : ""
        }
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">Metode Pembayaran</td>
          <td style="padding:4px 0;text-align:right;font-weight:600;">${escapeHtml(methodLabel)}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#5B6B8F;">Waktu Bayar</td>
          <td style="padding:4px 0;text-align:right;">${escapeHtml(paidTimeText)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0 0;border-top:1px solid #E7E5DD;color:#1A2744;font-weight:700;">Total Dibayar</td>
          <td style="padding:8px 0 0;border-top:1px solid #E7E5DD;text-align:right;font-size:16px;font-weight:700;color:#0E7C64;">${amountText}</td>
        </tr>
      </table>
    </div>

    <div style="background:#FFFFFF;border:1px solid #E7E5DD;border-radius:14px;padding:18px 20px;margin:18px 0;">
      <div style="font-size:12px;font-weight:600;color:#5B6B8F;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;">Detail Kelas yang Aktif</div>
      <div style="font-size:15px;font-weight:700;color:#1A2744;margin-bottom:8px;">${escapeHtml(params.planLabel)}</div>
      <ul style="margin:0;padding-left:18px;font-size:13px;color:#4A546B;">
        ${classDetailsHtml}
      </ul>
    </div>

    ${credentialsBlock}

    <div style="margin:24px 0;">
      <a href="${escapeHtml(params.lmsLoginUrl)}" style="display:inline-block;background:#12977A;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:15px;padding:13px 24px;border-radius:12px;">
        Masuk ke Ruang Belajar LMS
      </a>
    </div>
    <p style="margin:0;font-size:12px;color:#5B6B8F;word-break:break-all;">
      Atau salin tautan ini ke browser: <a href="${escapeHtml(params.lmsLoginUrl)}" style="color:#0E7C64;">${escapeHtml(params.lmsLoginUrl)}</a>
    </p>
    `,
    "Simpan email ini sebagai bukti pembayaran resmi Kidomido Teman Parenting (PT Infinity Grup Indonesia). Garansi kepuasan 7 hari berlaku sesuai kebijakan pengembalian.",
    cfg.supportEmail
  );

  const text = [
    `${greeting},`,
    params.isSandbox ? "[MODE UJI COBA SANDBOX - BUKTI BAYAR SIMULASI]" : "",
    `Pembayaran Bunda telah kami terima dan akses kelas sudah aktif selamanya.`,
    `\nBUKTI PEMBAYARAN RESMI`,
    `Status: Lunas`,
    `No. Pesanan: ${params.orderId}`,
    params.midtransTransactionId ? `Ref. Midtrans: ${params.midtransTransactionId}` : "",
    `Paket Kelas: ${params.planLabel}`,
    `Metode: ${methodLabel}`,
    `Waktu Bayar: ${paidTimeText}`,
    `Total Dibayar: ${amountText}`,
    params.isNewAccount && params.tempPassword
      ? `\nDETAIL LOGIN SEMENTARA\nEmail: ${params.to}\nPassword Sementara: ${params.tempPassword}\nSaat login pertama, Bunda akan diminta membuat password pribadi yang baru.`
      : `\nSilakan masuk menggunakan email ${params.to} dan password akun Kidomido Bunda yang sudah ada.`,
    `\nMasuk ke Ruang Belajar LMS: ${params.lmsLoginUrl}`,
    `\nButuh bantuan? Hubungi ${cfg.supportEmail}.`,
  ]
    .filter(Boolean)
    .join("\n");

  return sendMailSafe({
    contextLabel: `receipt:${params.orderId}`,
    to: params.to,
    subject,
    html,
    text,
  });
}

// Backward-compatible alias
export const sendPurchaseWelcomeEmail = sendPaymentReceiptEmail;

/**
 * 4. Email reset password (pengirim noreply@kidomido.id).
 */
export async function sendPasswordResetEmail(params: {
  to: string;
  name: string;
  resetUrl: string;
}): Promise<boolean> {
  const cfg = getServerConfig();
  const greeting = formatGreetingBunda(params.name);
  const subject = "Atur Ulang Password Akun Kidomido";

  const html = wrapEmailHtml(
    subject,
    `
    <h1 style="margin:0 0 12px;font-size:22px;color:#1A2744;line-height:1.3;">Permintaan Atur Ulang Password</h1>
    <p style="margin:0 0 14px;font-size:15px;color:#4A546B;">
      ${escapeHtml(greeting)}, kami menerima permintaan untuk mengatur ulang password akun Kidomido untuk alamat email <strong>${escapeHtml(params.to)}</strong>.
    </p>
    <p style="margin:0 0 20px;font-size:14px;color:#5B6B8F;">
      Klik tombol di bawah untuk membuat password baru. Tautan ini hanya berlaku <strong>30 menit</strong> dan dapat digunakan <strong>1 kali</strong>.
    </p>
    <div style="margin:24px 0;">
      <a href="${escapeHtml(params.resetUrl)}" style="display:inline-block;background:#12977A;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:15px;padding:13px 24px;border-radius:12px;">
        Buat Password Baru
      </a>
    </div>
    <p style="margin:0;font-size:12px;color:#5B6B8F;word-break:break-all;">
      Atau salin tautan ini ke browser: <a href="${escapeHtml(params.resetUrl)}" style="color:#0E7C64;">${escapeHtml(params.resetUrl)}</a>
    </p>
    `,
    "Email otomatis dari Kidomido Teman Parenting. Jika Bunda tidak meminta atur ulang password, silakan abaikan pesan ini.",
    cfg.supportEmail
  );

  const text = [
    `${greeting},`,
    `Kami menerima permintaan atur ulang password akun Kidomido untuk ${params.to}.`,
    `Klik tautan berikut untuk membuat password baru (berlaku 30 menit, 1 kali pakai):`,
    params.resetUrl,
    `\nJika Bunda tidak meminta atur ulang password, abaikan pesan ini.`,
    `\nButuh bantuan? Hubungi ${cfg.supportEmail}.`,
  ].join("\n");

  return sendMailSafe({
    contextLabel: "reset-password",
    to: params.to,
    subject,
    html,
    text,
  });
}
