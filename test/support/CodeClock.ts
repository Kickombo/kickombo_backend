import prisma from "@/prisma/client";

/** Makes every issued code look older, to step past the resend cooldown without waiting */
export const ageCodes = (seconds: number) =>
  prisma.$executeRaw`UPDATE verification_codes SET created_at = created_at - make_interval(secs => ${seconds})`;
