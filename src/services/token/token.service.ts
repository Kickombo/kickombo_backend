import jwt from "jsonwebtoken";
import prisma from "@/prisma/client";
import { User } from "@/interfaces";
import { env } from "@/config";

export class TokenService {
  // Generates an access token
  generateAccessToken = async (id: number | string, expiresIn = "7d") => {
    const token = jwt.sign({ id }, `${env.JWT_ACCESS_TOKEN_SECRET}`, {
      expiresIn: expiresIn,
    });
    return token;
  };

  // Generates a refresh token
  generateRefreshToken = async (id: number | string, expiresIn = "1y") => {
    const token = jwt.sign({ id }, `${env.JWT_REFRESH_TOKEN_SECRET}`, {
      expiresIn: expiresIn,
    });
    return token;
  };

  // Verifies an access token
  verifyAccessToken = async (token: string) => {
    const result: any = jwt.verify(token, `${env.JWT_ACCESS_TOKEN_SECRET}`);
    return (await prisma.user.findUnique({
      where: { id: result?.id! },
      include: {
        vendor: true,
        admin: true,
        customer: true,
        rider: true,
      },
    })) as unknown as User;
  };

  // Verifies a refresh token
  verifyRefreshToken = async (token: string) => {
    const result: any = jwt.verify(token, `${env.JWT_REFRESH_TOKEN_SECRET}`);
    return (await prisma.user.findUnique({
      where: { id: result?.id! },
      include: {
        vendor: true,
        admin: true,
        customer: true,
        rider: true,
      },
    })) as unknown as User;
  };
}
