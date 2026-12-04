import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { AuthClient, SignedIn } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { SocialGraph } from "../../support/SocialGraph";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
let auth: AuthClient;
let ada: SignedIn;

const deleteMe = (token: string, password?: string) =>
  server.http().delete("/api/users/me").set("Authorization", `Bearer ${token}`).send(password === undefined ? {} : { password });

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
  auth = new AuthClient(server);
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  await auth.register();
  ada = await auth.signIn();
});

describe("DELETE /api/users/me", () => {
  it("needs the password", async () => {
    expect((await deleteMe(ada.access_token)).status).toBe(422);
    const wrong = await deleteMe(ada.access_token, "wrong-password");
    expect(wrong.status).toBe(401);
    expect(wrong.body.code).toBe("AUTH_INVALID_CREDENTIALS");
    expect(await prisma.user.count({ where: { id: ada.user.id } })).toBe(1);
  });

  it("deletes the account, its sessions and its codes, and signs every device out", async () => {
    const laptop = await auth.signIn("Laptop");
    const response = await deleteMe(ada.access_token, "correct-horse");
    expect(response.status).toBe(200);
    expect(response.body.code).toBe("ACCOUNT_DELETED");

    expect(await prisma.user.count({ where: { id: ada.user.id } })).toBe(0);
    expect(await prisma.session.count({ where: { user_id: ada.user.id } })).toBe(0);
    expect(await prisma.verificationCode.count({ where: { user_id: ada.user.id } })).toBe(0);
    expect((await auth.sessions(laptop.access_token)).status).toBe(401);
    expect((await auth.refresh(laptop.refresh_token)).status).toBe(401);
    expect((await auth.login()).status).toBe(401);
  });

  it("deletes everything they made and keeps everyone else's counters true", async () => {
    const graph = await SocialGraph.around(ada.user.id);

    expect((await deleteMe(ada.access_token, "correct-horse")).status).toBe(200);

    const afterDelete = await SocialGraph.counters();
    await SocialGraph.recount();
    expect(afterDelete).toEqual(await SocialGraph.counters());

    // Spot checks, so the test also says what "true" means
    const bob = afterDelete.users.find((u) => u.id === graph.bob.id);
    expect(bob).toMatchObject({ followers_count: 1, following_count: 0 });
    const bobKick = afterDelete.kicks.find((k) => k.id === graph.bobKick.id);
    expect(bobKick).toMatchObject({ reaction_count: 1, rekick_count: 0, reply_count: 0, quote_count: 0 });
    expect(afterDelete.matches[0]).toMatchObject({ home_win_count: 1, draw_count: 1, away_win_count: 0 });
    expect(afterDelete.hashtags.find((h) => h.id === graph.derby.id)?.kick_count).toBe(1);
    expect(afterDelete.hashtags.find((h) => h.id === graph.tactics.id)?.kick_count).toBe(0);

    // Bob's reply to Ada's kick stays, detached from the deleted kick
    const orphan = await prisma.kick.findUnique({ where: { id: graph.bobReplyToAda.id } });
    expect(orphan?.reply_to_id).toBeNull();
    expect(await prisma.kick.count({ where: { author_id: ada.user.id } })).toBe(0);
  });
});
