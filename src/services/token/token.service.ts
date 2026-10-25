import jwt, { SignOptions } from "jsonwebtoken";
import prisma from "@/prisma/client";
import { AuthUser } from "@/interfaces";
import { env } from "@/config";

type ExpiresIn = SignOptions["expiresIn"];

export class TokenService {
  // Generates an access token
  generateAccessToken = async (id: number | string, expiresIn: ExpiresIn = "7d") => {
    const token = jwt.sign({ id }, `${env.JWT_ACCESS_TOKEN_SECRET}`, {
      expiresIn: expiresIn,
    });
    return token;
  };

  // Generates a refresh token
  generateRefreshToken = async (id: number | string, expiresIn: ExpiresIn = "1y") => {
    const token = jwt.sign({ id }, `${env.JWT_REFRESH_TOKEN_SECRET}`, {
      expiresIn: expiresIn,
    });
    return token;
  };

  // Verifies an access token
  verifyAccessToken = async (token: string) => {
    const result: any = jwt.verify(token, `${env.JWT_ACCESS_TOKEN_SECRET}`);
    return this.findUser(result?.id);
  };

  // Verifies a refresh token
  verifyRefreshToken = async (token: string) => {
    const result: any = jwt.verify(token, `${env.JWT_REFRESH_TOKEN_SECRET}`);
    return this.findUser(result?.id);
  };

  /**
   * The user behind an "Authorization: Bearer <token>" value, or null when
   * it is missing, malformed, expired or its user no longer exists.
   */
  userFromBearer = async (header?: unknown): Promise<AuthUser | null> => {
    if (typeof header !== "string" || !header.startsWith("Bearer ")) return null;
    try {
      return await this.verifyAccessToken(header.slice("Bearer ".length));
    } catch {
      return null;
    }
  };

  private findUser = async (id: string): Promise<AuthUser | null> => {
    return prisma.user.findUnique({
      where: { id },
      omit: { password: true },
    });
  };
}
