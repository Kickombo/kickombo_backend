import { env } from "@/config";
import { log } from "@/services/logger";
import { DEFAULT_LOCALE, t } from "@/messages";
import { EmailTemplate, MailerFactory } from "@/shared/mail";

// `npm run mail:test -- someone@example.com`: sends one email in the real layout with the current settings (default: to EMAIL_USER).
// A failed sign-in fails the send, with the server's reason in the log
const SAMPLE_CODE = "123456";

const main = async () => {
  const to = process.argv[2] || env.EMAIL_USER || "";
  const mailer = MailerFactory.create(env, log);
  const email = EmailTemplate.render(
    {
      subject: t("mail.TEST_SUBJECT", { code: SAMPLE_CODE }),
      preview: t("mail.TEST_PREVIEW"),
      heading: t("mail.TEST_HEADING"),
      intro: [t("mail.TEST_BODY"), t("mail.TEST_CODE_NOTE")],
      code: SAMPLE_CODE,
      outro: [],
    },
    DEFAULT_LOCALE
  );
  await mailer.send({ to, ...email });
  log.info(t("log.MAIL_TEST_SENT", { to }));
  // The SMTP pool keeps its connection open; the command is done
  process.exit(0);
};

main().catch((err) => {
  log.error({ err }, t("log.MAIL_TEST_FAILED"));
  process.exit(1);
});
