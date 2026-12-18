import "server-only";

function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

export type MidtransEnvMode = "sandbox" | "production";

export interface ServerConfig {
  appEnv: string;
  isProd: boolean;
  marketingUrl: string;
  lmsUrl: string;
  cookieDomain: string | undefined;
  databaseUrl: string;
  sessionSecret: string;
  checkoutEnabled: boolean;
  midtransEnv: MidtransEnvMode;
  midtransServerKey: string;
  midtransClientKey: string;
  midtransMerchantId: string;
  midtransApiBase: string;
  midtransSnapBase: string;
  midtransLinkBasic: string;
  midtransLinkExtra: string;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  smtpPass: string;
  smtpFrom: string;
  supportEmail: string;
  metaPixelId: string;
  metaCapiToken: string;
  metaTestEventCode: string;
}

export function getServerConfig(): ServerConfig {
  const appEnv = clean(process.env.APP_ENV) || clean(process.env.NODE_ENV) || "development";
  const isProd = appEnv === "production";

  const marketingUrl = (
    clean(process.env.MARKETING_URL) ||
    clean(process.env.BASE_URL) ||
    clean(process.env.NEXT_PUBLIC_MARKETING_URL) ||
    "https://kidomido.id"
  ).replace(/\/+$/, "");

  const lmsUrl = (
    clean(process.env.LMS_URL) ||
    clean(process.env.NEXT_PUBLIC_LMS_URL) ||
    "https://learn.kidomido.id"
  ).replace(/\/+$/, "");

  const explicitCookieDomain = clean(process.env.COOKIE_DOMAIN);
  const cookieDomain =
    explicitCookieDomain ||
    (isProd && marketingUrl.includes("kidomido.id") ? ".kidomido.id" : undefined);

  // Midtrans env selection: supports both isolated MIDTRANS_PRODUCTION_* / MIDTRANS_SANDBOX_*
  // (from kidomido-setup-mac) and direct MIDTRANS_SERVER_KEY overrides.
  const rawMidEnv = clean(process.env.MIDTRANS_ENV).toLowerCase();
  const midtransEnv: MidtransEnvMode =
    rawMidEnv === "production" || (!rawMidEnv && isProd) ? "production" : "sandbox";

  const isMidProd = midtransEnv === "production";
  const midtransServerKey = isMidProd
    ? clean(process.env.MIDTRANS_PRODUCTION_SERVER_KEY) || clean(process.env.MIDTRANS_SERVER_KEY)
    : clean(process.env.MIDTRANS_SANDBOX_SERVER_KEY) || clean(process.env.MIDTRANS_SERVER_KEY);

  const midtransClientKey = isMidProd
    ? clean(process.env.MIDTRANS_PRODUCTION_CLIENT_KEY) || clean(process.env.MIDTRANS_CLIENT_KEY)
    : clean(process.env.MIDTRANS_SANDBOX_CLIENT_KEY) || clean(process.env.MIDTRANS_CLIENT_KEY);

  const midtransMerchantId = isMidProd
    ? clean(process.env.MIDTRANS_PRODUCTION_MERCHANT_ID) ||
      clean(process.env.MIDTRANS_MERCHANT_ID) ||
      "G363883267"
    : clean(process.env.MIDTRANS_SANDBOX_MERCHANT_ID) ||
      clean(process.env.MIDTRANS_MERCHANT_ID) ||
      "G363883267";

  const midtransApiBase = isMidProd
    ? "https://api.midtrans.com"
    : "https://api.sandbox.midtrans.com";

  const midtransSnapBase = isMidProd
    ? "https://app.midtrans.com"
    : "https://app.sandbox.midtrans.com";

  // Verified persistent Midtrans Payment Link IDs for live price synchronization
  const midtransLinkBasic = isMidProd
    ? clean(process.env.MIDTRANS_PRODUCTION_LINK_BASIC) ||
      "c13f1497-378a-4109-8295-34383b1d0905-rRtGuO9W"
    : clean(process.env.MIDTRANS_SANDBOX_LINK_BASIC);

  const midtransLinkExtra = isMidProd
    ? clean(process.env.MIDTRANS_PRODUCTION_LINK_EXTRA) ||
      "b0ad66ea-59c8-4ffc-92fe-b50efd453e15-4GZgwPJg"
    : clean(process.env.MIDTRANS_SANDBOX_LINK_EXTRA);

  const checkoutFlag = clean(process.env.CHECKOUT_ENABLED).toLowerCase();
  const checkoutEnabled =
    checkoutFlag === "false" ? false : Boolean(midtransServerKey);

  const mailHost = clean(process.env.KIDOMIDO_MAIL_SMTP_HOST) || clean(process.env.SMTP_HOST) || "mail.aitaadev.biz.id";
  const smtpPort =
    Number.parseInt(
      clean(process.env.KIDOMIDO_MAIL_SMTP_PORT) || clean(process.env.SMTP_PORT) || "465",
      10
    ) || 465;
  const rawMailSecure = clean(process.env.KIDOMIDO_MAIL_SMTP_SECURE).toLowerCase();
  const smtpSecurity = clean(process.env.SMTP_SECURITY).toLowerCase();
  const smtpSecure = rawMailSecure
    ? rawMailSecure === "true" || rawMailSecure === "1"
    : smtpSecurity
      ? smtpSecurity === "tls" || smtpSecurity === "ssl"
      : smtpPort === 465;

  const hasKidomidoNoreply = Boolean(
    clean(process.env.KIDOMIDO_NOREPLY_EMAIL) && clean(process.env.KIDOMIDO_NOREPLY_EMAIL_PASSWORD)
  );
  const smtpUser = hasKidomidoNoreply
    ? clean(process.env.KIDOMIDO_NOREPLY_EMAIL)
    : clean(process.env.SMTP_USERNAME);
  const smtpPass = hasKidomidoNoreply
    ? clean(process.env.KIDOMIDO_NOREPLY_EMAIL_PASSWORD)
    : clean(process.env.SMTP_PASSWORD);
  const smtpFrom =
    clean(process.env.KIDOMIDO_NOREPLY_EMAIL) ||
    clean(process.env.SMTP_FROM) ||
    clean(process.env.EMAIL_FROM) ||
    "noreply@kidomido.id";
  const supportEmail = clean(process.env.KIDOMIDO_CS_EMAIL) || "cs@kidomido.id";

  return {
    appEnv,
    isProd,
    marketingUrl,
    lmsUrl,
    cookieDomain,
    databaseUrl: clean(process.env.DATABASE_URL),
    sessionSecret: clean(process.env.SESSION_SECRET) || "dev-insecure-session-secret-change-in-prod",
    checkoutEnabled,
    midtransEnv,
    midtransServerKey,
    midtransClientKey,
    midtransMerchantId,
    midtransApiBase,
    midtransSnapBase,
    midtransLinkBasic,
    midtransLinkExtra,
    smtpHost: mailHost,
    smtpPort,
    smtpSecure,
    smtpUser,
    smtpPass,
    smtpFrom,
    supportEmail,
    metaPixelId: clean(process.env.META_PIXEL_ID) || clean(process.env.NEXT_PUBLIC_META_PIXEL_ID),
    metaCapiToken: clean(process.env.META_CAPI_ACCESS_TOKEN),
    metaTestEventCode: clean(process.env.META_TEST_EVENT_CODE),
  };
}
