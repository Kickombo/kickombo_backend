import { env } from "@/config";
import { log } from "@/services/logger";
import { t } from "@/messages";
import { MailHealth, MailerFactory } from "@/shared/mail";

// `npm run mail:test -- someone@example.com`: sends one email with the current settings (default: to EMAIL_USER)
const main = async () => {
  const to = process.argv[2] || env.EMAIL_USER || "";
  const mailer = MailerFactory.create(env, log);
  if (!(await MailHealth.report(mailer, env, log))) process.exit(1);
  await mailer.send({ to, subject: t("mail.TEST_SUBJECT"), text: t("mail.TEST_BODY") });
  log.info(t("log.MAIL_TEST_SENT", { to }));
};

main().catch((err) => {
  log.error({ err }, t("log.MAIL_TEST_FAILED"));
  process.exit(1);
});
