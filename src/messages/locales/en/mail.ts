// Email subjects and bodies, in the recipient's language
export const mail = {
  VERIFY_EMAIL_SUBJECT: "Your Kickombo verification code",
  VERIFY_EMAIL_BODY: "Hi {name},\n\nYour code to confirm this email address is {code}. It expires in {minutes} minutes.\n\nIf you didn't create a Kickombo account, you can ignore this email.",
  RESET_PASSWORD_SUBJECT: "Reset your Kickombo password",
  RESET_PASSWORD_BODY: "Hi {name},\n\nYour code to reset your password is {code}. It expires in {minutes} minutes.\n\nIf you didn't ask for this, you can ignore this email; your password stays the same.",
  TEST_SUBJECT: "Kickombo test email",
  TEST_BODY: "This is a test email from the Kickombo backend. If you can read it, email sending works.",
};
