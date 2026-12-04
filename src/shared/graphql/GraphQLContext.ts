import { Locale } from "@/messages";

/** The parts of the request context a module's resolvers may rely on */
export interface GraphQLContext {
  user?: { id: string; role: string };
  locale: Locale;
}
