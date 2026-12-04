import { TestServer } from "./TestServer";

export interface SignedIn {
  user: { id: string; email: string; username: string };
  access_token: string;
  refresh_token: string;
}

/** Shortcuts for the auth endpoints, as a client app would call them */
export class AuthClient {
  constructor(private server: TestServer) {}

  register(overrides: Partial<{ email: string; username: string; password: string; display_name: string }> = {}) {
    return this.server.http().post("/api/auth/register").send({
      email: "ada@kickombo.test",
      username: "ada",
      password: "correct-horse",
      display_name: "Ada",
      ...overrides,
    });
  }

  login(email = "ada@kickombo.test", password = "correct-horse", device = "Phone") {
    return this.server.http().post("/api/auth/login").set("User-Agent", device).send({ email, password });
  }

  async signIn(device = "Phone"): Promise<SignedIn> {
    const response = await this.login(undefined, undefined, device);
    if (response.status !== 200) throw new Error(`login failed: ${response.status} ${JSON.stringify(response.body)}`);
    return response.body.data;
  }

  verifyEmail(accessToken: string, code: string) {
    return this.server.http().post("/api/auth/email/verify").set("Authorization", `Bearer ${accessToken}`).send({ code });
  }

  resendVerification(accessToken: string) {
    return this.server.http().post("/api/auth/email/resend").set("Authorization", `Bearer ${accessToken}`);
  }

  forgotPassword(email = "ada@kickombo.test") {
    return this.server.http().post("/api/auth/password/forgot").send({ email });
  }

  resetPassword(code: string, password = "new-password-1", email = "ada@kickombo.test") {
    return this.server.http().post("/api/auth/password/reset").send({ email, code, password });
  }

  profile(accessToken: string) {
    return this.server.http().get("/api/users/profile").set("Authorization", `Bearer ${accessToken}`);
  }

  refresh(refreshToken: string) {
    return this.server.http().post("/api/auth/refresh").send({ refresh_token: refreshToken });
  }

  sessions(accessToken: string) {
    return this.server.http().get("/api/auth/sessions").set("Authorization", `Bearer ${accessToken}`);
  }

  logout(accessToken: string) {
    return this.server.http().post("/api/auth/logout").set("Authorization", `Bearer ${accessToken}`);
  }

  revoke(accessToken: string, sessionId: string) {
    return this.server.http().delete(`/api/auth/sessions/${sessionId}`).set("Authorization", `Bearer ${accessToken}`);
  }
}
