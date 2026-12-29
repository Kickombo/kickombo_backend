import { GraphQLError, GraphQLFormattedError } from "graphql";
import { ApolloServerErrorCode } from "@apollo/server/errors";
import { AppError, ErrorNormalizer } from "@/errors";
import { env } from "@/config";
import { Locale, t } from "@/messages";
import { log } from "@/services/logger";

/**
 * Formats GraphQL errors like REST errors: `extensions.code` carries the
 * same ErrorCode and the message comes from the vault in the caller's locale.
 * Errors Apollo already classified (invalid query, bad variables) are a
 * developer's mistake, not the user's: they keep Apollo's code and text.
 */
export class GraphQLErrorFormatter {
  format(error: GraphQLError, locale: Locale): GraphQLFormattedError {
    if (this.isApolloClassified(error)) return error.toJSON();

    const appError = ErrorNormalizer.normalize(error.originalError);
    if (appError.isUnexpected) {
      log.error({ err: appError.cause ?? appError }, t("log.GRAPHQL_FAILED", { operation: String(error.path ?? "") }));
    }

    return {
      message: t(`error.${appError.code}`, appError.params, locale),
      locations: error.locations,
      path: error.path,
      extensions: {
        code: appError.code,
        ...(appError.details !== undefined && { details: appError.details }),
        ...(env.NODE_ENV !== "production" && appError.isUnexpected && { stack: appError.stack }),
      },
    };
  }

  /**
   * Formats anything Apollo hands to formatError. Checks the shape, not
   * `instanceof GraphQLError`: when the graphql package is loaded twice
   * (ESM and CommonJS, as under the test runner) the class check fails.
   */
  formatAny(formatted: GraphQLFormattedError, error: unknown, locale: Locale): GraphQLFormattedError {
    return GraphQLErrorFormatter.isGraphQLError(error) ? this.format(error, locale) : formatted;
  }

  static isGraphQLError(error: unknown): error is GraphQLError {
    return typeof error === "object" && error !== null && "extensions" in error && "path" in error && "locations" in error;
  }

  private isApolloClassified(error: GraphQLError): boolean {
    if (error.originalError instanceof AppError) return false;
    const code = error.extensions?.code;
    if (!error.originalError) return true;
    return typeof code === "string" && code !== ApolloServerErrorCode.INTERNAL_SERVER_ERROR;
  }
}
