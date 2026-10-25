import { Prisma } from "@/prisma/generated/client";
import { hashPassword } from "@/services/password";
import { exclude } from "@/utils/prisma";

export default Prisma.defineExtension((client) => {
  return client.$extends({
    model: {
      user: {
        async createUser<T, User extends Prisma.Args<T, "create">>(
          this: T,
          user: User
        ) {
          const context = Prisma.getExtensionContext(this);
          user.password = await hashPassword(user.password);
          const result: User = await (context as any).create({
            data: user,
          });

          return exclude(result, ["password"]);
        },
      },
    },
  });
});
