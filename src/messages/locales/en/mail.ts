// Email wording, in the recipient's language. The layout (src/shared/mail/templates) adds the brand and footer
export const mail = {
  BRAND: "Kickombo",
  FOOTER: "You're getting this email because this address was used on Kickombo, where football fans talk the game.",

  VERIFY_EMAIL_SUBJECT: "{code} is your Kickombo verification code",
  VERIFY_EMAIL_PREVIEW: "Your code is {code}. It expires in {minutes} minutes.",
  VERIFY_EMAIL_HEADING: "Confirm your email",
  VERIFY_EMAIL_INTRO: "Hi {name}, enter this code in Kickombo to confirm your email address:",
  VERIFY_EMAIL_EXPIRY: "It expires in {minutes} minutes.",
  VERIFY_EMAIL_IGNORE: "If you didn't create a Kickombo account, you can ignore this email.",

  RESET_PASSWORD_SUBJECT: "{code} is your Kickombo password reset code",
  RESET_PASSWORD_PREVIEW: "Your reset code is {code}. It expires in {minutes} minutes.",
  RESET_PASSWORD_HEADING: "Reset your password",
  RESET_PASSWORD_INTRO: "Hi {name}, enter this code in Kickombo to choose a new password:",
  RESET_PASSWORD_EXPIRY: "It expires in {minutes} minutes.",
  RESET_PASSWORD_IGNORE: "If you didn't ask for this, you can ignore this email; your password stays the same.",

  TEST_SUBJECT: "{code} is your Kickombo test code",
  TEST_PREVIEW: "Email sending works.",
  TEST_HEADING: "Email works",
  TEST_BODY: "This is a test email from the Kickombo backend. If you can read it, email sending works.",
  TEST_CODE_NOTE: "Below is a sample code, to show how codes look:",
};
