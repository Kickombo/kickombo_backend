
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Profile
 * 
 */
export type Profile = $Result.DefaultSelection<Prisma.$ProfilePayload>
/**
 * Model VerificationCode
 * 
 */
export type VerificationCode = $Result.DefaultSelection<Prisma.$VerificationCodePayload>
/**
 * Model Kick
 * 
 */
export type Kick = $Result.DefaultSelection<Prisma.$KickPayload>
/**
 * Model Rekick
 * 
 */
export type Rekick = $Result.DefaultSelection<Prisma.$RekickPayload>
/**
 * Model Match
 * 
 */
export type Match = $Result.DefaultSelection<Prisma.$MatchPayload>
/**
 * Model Team
 * 
 */
export type Team = $Result.DefaultSelection<Prisma.$TeamPayload>
/**
 * Model TeamUser
 * 
 */
export type TeamUser = $Result.DefaultSelection<Prisma.$TeamUserPayload>
/**
 * Model Prediction
 * 
 */
export type Prediction = $Result.DefaultSelection<Prisma.$PredictionPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  ADMIN: 'ADMIN',
  VERIFIED: 'VERIFIED',
  REGULAR: 'REGULAR'
};

export type Role = (typeof Role)[keyof typeof Role]


export const VerificationType: {
  EMAIL: 'EMAIL',
  PASSWORD: 'PASSWORD',
  PHONE: 'PHONE'
};

export type VerificationType = (typeof VerificationType)[keyof typeof VerificationType]


export const MatchStatus: {
  UPCOMING: 'UPCOMING',
  LIVE: 'LIVE',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED'
};

export type MatchStatus = (typeof MatchStatus)[keyof typeof MatchStatus]


export const PredictionOutcome: {
  HOME_WIN: 'HOME_WIN',
  AWAY_WIN: 'AWAY_WIN',
  DRAW: 'DRAW'
};

export type PredictionOutcome = (typeof PredictionOutcome)[keyof typeof PredictionOutcome]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type VerificationType = $Enums.VerificationType

export const VerificationType: typeof $Enums.VerificationType

export type MatchStatus = $Enums.MatchStatus

export const MatchStatus: typeof $Enums.MatchStatus

export type PredictionOutcome = $Enums.PredictionOutcome

export const PredictionOutcome: typeof $Enums.PredictionOutcome

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.profile`: Exposes CRUD operations for the **Profile** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Profiles
    * const profiles = await prisma.profile.findMany()
    * ```
    */
  get profile(): Prisma.ProfileDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.verificationCode`: Exposes CRUD operations for the **VerificationCode** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VerificationCodes
    * const verificationCodes = await prisma.verificationCode.findMany()
    * ```
    */
  get verificationCode(): Prisma.VerificationCodeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.kick`: Exposes CRUD operations for the **Kick** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Kicks
    * const kicks = await prisma.kick.findMany()
    * ```
    */
  get kick(): Prisma.KickDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rekick`: Exposes CRUD operations for the **Rekick** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Rekicks
    * const rekicks = await prisma.rekick.findMany()
    * ```
    */
  get rekick(): Prisma.RekickDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.match`: Exposes CRUD operations for the **Match** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Matches
    * const matches = await prisma.match.findMany()
    * ```
    */
  get match(): Prisma.MatchDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.team`: Exposes CRUD operations for the **Team** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Teams
    * const teams = await prisma.team.findMany()
    * ```
    */
  get team(): Prisma.TeamDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.teamUser`: Exposes CRUD operations for the **TeamUser** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TeamUsers
    * const teamUsers = await prisma.teamUser.findMany()
    * ```
    */
  get teamUser(): Prisma.TeamUserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.prediction`: Exposes CRUD operations for the **Prediction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Predictions
    * const predictions = await prisma.prediction.findMany()
    * ```
    */
  get prediction(): Prisma.PredictionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.7.0
   * Query Engine version: 3cff47a7f5d65c3ea74883f1d736e41d68ce91ed
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Profile: 'Profile',
    VerificationCode: 'VerificationCode',
    Kick: 'Kick',
    Rekick: 'Rekick',
    Match: 'Match',
    Team: 'Team',
    TeamUser: 'TeamUser',
    Prediction: 'Prediction'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "profile" | "verificationCode" | "kick" | "rekick" | "match" | "team" | "teamUser" | "prediction"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Profile: {
        payload: Prisma.$ProfilePayload<ExtArgs>
        fields: Prisma.ProfileFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProfileFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProfileFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          findFirst: {
            args: Prisma.ProfileFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProfileFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          findMany: {
            args: Prisma.ProfileFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>[]
          }
          create: {
            args: Prisma.ProfileCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          createMany: {
            args: Prisma.ProfileCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProfileCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>[]
          }
          delete: {
            args: Prisma.ProfileDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          update: {
            args: Prisma.ProfileUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          deleteMany: {
            args: Prisma.ProfileDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProfileUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProfileUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>[]
          }
          upsert: {
            args: Prisma.ProfileUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          aggregate: {
            args: Prisma.ProfileAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProfile>
          }
          groupBy: {
            args: Prisma.ProfileGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProfileGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProfileCountArgs<ExtArgs>
            result: $Utils.Optional<ProfileCountAggregateOutputType> | number
          }
        }
      }
      VerificationCode: {
        payload: Prisma.$VerificationCodePayload<ExtArgs>
        fields: Prisma.VerificationCodeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VerificationCodeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VerificationCodeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload>
          }
          findFirst: {
            args: Prisma.VerificationCodeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VerificationCodeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload>
          }
          findMany: {
            args: Prisma.VerificationCodeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload>[]
          }
          create: {
            args: Prisma.VerificationCodeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload>
          }
          createMany: {
            args: Prisma.VerificationCodeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VerificationCodeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload>[]
          }
          delete: {
            args: Prisma.VerificationCodeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload>
          }
          update: {
            args: Prisma.VerificationCodeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload>
          }
          deleteMany: {
            args: Prisma.VerificationCodeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VerificationCodeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VerificationCodeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload>[]
          }
          upsert: {
            args: Prisma.VerificationCodeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationCodePayload>
          }
          aggregate: {
            args: Prisma.VerificationCodeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVerificationCode>
          }
          groupBy: {
            args: Prisma.VerificationCodeGroupByArgs<ExtArgs>
            result: $Utils.Optional<VerificationCodeGroupByOutputType>[]
          }
          count: {
            args: Prisma.VerificationCodeCountArgs<ExtArgs>
            result: $Utils.Optional<VerificationCodeCountAggregateOutputType> | number
          }
        }
      }
      Kick: {
        payload: Prisma.$KickPayload<ExtArgs>
        fields: Prisma.KickFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KickFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KickFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload>
          }
          findFirst: {
            args: Prisma.KickFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KickFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload>
          }
          findMany: {
            args: Prisma.KickFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload>[]
          }
          create: {
            args: Prisma.KickCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload>
          }
          createMany: {
            args: Prisma.KickCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.KickCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload>[]
          }
          delete: {
            args: Prisma.KickDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload>
          }
          update: {
            args: Prisma.KickUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload>
          }
          deleteMany: {
            args: Prisma.KickDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KickUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.KickUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload>[]
          }
          upsert: {
            args: Prisma.KickUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KickPayload>
          }
          aggregate: {
            args: Prisma.KickAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKick>
          }
          groupBy: {
            args: Prisma.KickGroupByArgs<ExtArgs>
            result: $Utils.Optional<KickGroupByOutputType>[]
          }
          count: {
            args: Prisma.KickCountArgs<ExtArgs>
            result: $Utils.Optional<KickCountAggregateOutputType> | number
          }
        }
      }
      Rekick: {
        payload: Prisma.$RekickPayload<ExtArgs>
        fields: Prisma.RekickFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RekickFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RekickFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload>
          }
          findFirst: {
            args: Prisma.RekickFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RekickFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload>
          }
          findMany: {
            args: Prisma.RekickFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload>[]
          }
          create: {
            args: Prisma.RekickCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload>
          }
          createMany: {
            args: Prisma.RekickCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RekickCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload>[]
          }
          delete: {
            args: Prisma.RekickDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload>
          }
          update: {
            args: Prisma.RekickUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload>
          }
          deleteMany: {
            args: Prisma.RekickDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RekickUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RekickUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload>[]
          }
          upsert: {
            args: Prisma.RekickUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RekickPayload>
          }
          aggregate: {
            args: Prisma.RekickAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRekick>
          }
          groupBy: {
            args: Prisma.RekickGroupByArgs<ExtArgs>
            result: $Utils.Optional<RekickGroupByOutputType>[]
          }
          count: {
            args: Prisma.RekickCountArgs<ExtArgs>
            result: $Utils.Optional<RekickCountAggregateOutputType> | number
          }
        }
      }
      Match: {
        payload: Prisma.$MatchPayload<ExtArgs>
        fields: Prisma.MatchFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MatchFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MatchFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload>
          }
          findFirst: {
            args: Prisma.MatchFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MatchFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload>
          }
          findMany: {
            args: Prisma.MatchFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload>[]
          }
          create: {
            args: Prisma.MatchCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload>
          }
          createMany: {
            args: Prisma.MatchCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MatchCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload>[]
          }
          delete: {
            args: Prisma.MatchDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload>
          }
          update: {
            args: Prisma.MatchUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload>
          }
          deleteMany: {
            args: Prisma.MatchDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MatchUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MatchUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload>[]
          }
          upsert: {
            args: Prisma.MatchUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatchPayload>
          }
          aggregate: {
            args: Prisma.MatchAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMatch>
          }
          groupBy: {
            args: Prisma.MatchGroupByArgs<ExtArgs>
            result: $Utils.Optional<MatchGroupByOutputType>[]
          }
          count: {
            args: Prisma.MatchCountArgs<ExtArgs>
            result: $Utils.Optional<MatchCountAggregateOutputType> | number
          }
        }
      }
      Team: {
        payload: Prisma.$TeamPayload<ExtArgs>
        fields: Prisma.TeamFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TeamFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TeamFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          findFirst: {
            args: Prisma.TeamFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TeamFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          findMany: {
            args: Prisma.TeamFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>[]
          }
          create: {
            args: Prisma.TeamCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          createMany: {
            args: Prisma.TeamCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TeamCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>[]
          }
          delete: {
            args: Prisma.TeamDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          update: {
            args: Prisma.TeamUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          deleteMany: {
            args: Prisma.TeamDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TeamUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TeamUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>[]
          }
          upsert: {
            args: Prisma.TeamUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          aggregate: {
            args: Prisma.TeamAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTeam>
          }
          groupBy: {
            args: Prisma.TeamGroupByArgs<ExtArgs>
            result: $Utils.Optional<TeamGroupByOutputType>[]
          }
          count: {
            args: Prisma.TeamCountArgs<ExtArgs>
            result: $Utils.Optional<TeamCountAggregateOutputType> | number
          }
        }
      }
      TeamUser: {
        payload: Prisma.$TeamUserPayload<ExtArgs>
        fields: Prisma.TeamUserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TeamUserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TeamUserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload>
          }
          findFirst: {
            args: Prisma.TeamUserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TeamUserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload>
          }
          findMany: {
            args: Prisma.TeamUserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload>[]
          }
          create: {
            args: Prisma.TeamUserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload>
          }
          createMany: {
            args: Prisma.TeamUserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TeamUserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload>[]
          }
          delete: {
            args: Prisma.TeamUserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload>
          }
          update: {
            args: Prisma.TeamUserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload>
          }
          deleteMany: {
            args: Prisma.TeamUserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TeamUserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TeamUserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload>[]
          }
          upsert: {
            args: Prisma.TeamUserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamUserPayload>
          }
          aggregate: {
            args: Prisma.TeamUserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTeamUser>
          }
          groupBy: {
            args: Prisma.TeamUserGroupByArgs<ExtArgs>
            result: $Utils.Optional<TeamUserGroupByOutputType>[]
          }
          count: {
            args: Prisma.TeamUserCountArgs<ExtArgs>
            result: $Utils.Optional<TeamUserCountAggregateOutputType> | number
          }
        }
      }
      Prediction: {
        payload: Prisma.$PredictionPayload<ExtArgs>
        fields: Prisma.PredictionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PredictionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PredictionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload>
          }
          findFirst: {
            args: Prisma.PredictionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PredictionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload>
          }
          findMany: {
            args: Prisma.PredictionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload>[]
          }
          create: {
            args: Prisma.PredictionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload>
          }
          createMany: {
            args: Prisma.PredictionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PredictionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload>[]
          }
          delete: {
            args: Prisma.PredictionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload>
          }
          update: {
            args: Prisma.PredictionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload>
          }
          deleteMany: {
            args: Prisma.PredictionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PredictionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PredictionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload>[]
          }
          upsert: {
            args: Prisma.PredictionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PredictionPayload>
          }
          aggregate: {
            args: Prisma.PredictionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePrediction>
          }
          groupBy: {
            args: Prisma.PredictionGroupByArgs<ExtArgs>
            result: $Utils.Optional<PredictionGroupByOutputType>[]
          }
          count: {
            args: Prisma.PredictionCountArgs<ExtArgs>
            result: $Utils.Optional<PredictionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    profile?: ProfileOmit
    verificationCode?: VerificationCodeOmit
    kick?: KickOmit
    rekick?: RekickOmit
    match?: MatchOmit
    team?: TeamOmit
    teamUser?: TeamUserOmit
    prediction?: PredictionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    verification_codes: number
    kicks: number
    rekicks: number
    predictions: number
    favorite_teams: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    verification_codes?: boolean | UserCountOutputTypeCountVerification_codesArgs
    kicks?: boolean | UserCountOutputTypeCountKicksArgs
    rekicks?: boolean | UserCountOutputTypeCountRekicksArgs
    predictions?: boolean | UserCountOutputTypeCountPredictionsArgs
    favorite_teams?: boolean | UserCountOutputTypeCountFavorite_teamsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountVerification_codesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VerificationCodeWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountKicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KickWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRekicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RekickWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPredictionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PredictionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountFavorite_teamsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamUserWhereInput
  }


  /**
   * Count Type KickCountOutputType
   */

  export type KickCountOutputType = {
    rekicks: number
  }

  export type KickCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rekicks?: boolean | KickCountOutputTypeCountRekicksArgs
  }

  // Custom InputTypes
  /**
   * KickCountOutputType without action
   */
  export type KickCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KickCountOutputType
     */
    select?: KickCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * KickCountOutputType without action
   */
  export type KickCountOutputTypeCountRekicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RekickWhereInput
  }


  /**
   * Count Type MatchCountOutputType
   */

  export type MatchCountOutputType = {
    predictions: number
    kicks: number
  }

  export type MatchCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    predictions?: boolean | MatchCountOutputTypeCountPredictionsArgs
    kicks?: boolean | MatchCountOutputTypeCountKicksArgs
  }

  // Custom InputTypes
  /**
   * MatchCountOutputType without action
   */
  export type MatchCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MatchCountOutputType
     */
    select?: MatchCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MatchCountOutputType without action
   */
  export type MatchCountOutputTypeCountPredictionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PredictionWhereInput
  }

  /**
   * MatchCountOutputType without action
   */
  export type MatchCountOutputTypeCountKicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KickWhereInput
  }


  /**
   * Count Type TeamCountOutputType
   */

  export type TeamCountOutputType = {
    home_matches: number
    away_matches: number
    fans: number
  }

  export type TeamCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    home_matches?: boolean | TeamCountOutputTypeCountHome_matchesArgs
    away_matches?: boolean | TeamCountOutputTypeCountAway_matchesArgs
    fans?: boolean | TeamCountOutputTypeCountFansArgs
  }

  // Custom InputTypes
  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamCountOutputType
     */
    select?: TeamCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeCountHome_matchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MatchWhereInput
  }

  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeCountAway_matchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MatchWhereInput
  }

  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeCountFansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamUserWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    credibility_score: number | null
  }

  export type UserSumAggregateOutputType = {
    credibility_score: number | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    phone: string | null
    username: string | null
    password: string | null
    role: $Enums.Role | null
    is_verified: boolean | null
    created_at: Date | null
    updated_at: Date | null
    credibility_score: number | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    phone: string | null
    username: string | null
    password: string | null
    role: $Enums.Role | null
    is_verified: boolean | null
    created_at: Date | null
    updated_at: Date | null
    credibility_score: number | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    phone: number
    username: number
    password: number
    role: number
    is_verified: number
    created_at: number
    updated_at: number
    credibility_score: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    credibility_score?: true
  }

  export type UserSumAggregateInputType = {
    credibility_score?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    phone?: true
    username?: true
    password?: true
    role?: true
    is_verified?: true
    created_at?: true
    updated_at?: true
    credibility_score?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    phone?: true
    username?: true
    password?: true
    role?: true
    is_verified?: true
    created_at?: true
    updated_at?: true
    credibility_score?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    phone?: true
    username?: true
    password?: true
    role?: true
    is_verified?: true
    created_at?: true
    updated_at?: true
    credibility_score?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    phone: string | null
    username: string
    password: string
    role: $Enums.Role
    is_verified: boolean
    created_at: Date
    updated_at: Date
    credibility_score: number
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    phone?: boolean
    username?: boolean
    password?: boolean
    role?: boolean
    is_verified?: boolean
    created_at?: boolean
    updated_at?: boolean
    credibility_score?: boolean
    profile?: boolean | User$profileArgs<ExtArgs>
    verification_codes?: boolean | User$verification_codesArgs<ExtArgs>
    kicks?: boolean | User$kicksArgs<ExtArgs>
    rekicks?: boolean | User$rekicksArgs<ExtArgs>
    predictions?: boolean | User$predictionsArgs<ExtArgs>
    favorite_teams?: boolean | User$favorite_teamsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    phone?: boolean
    username?: boolean
    password?: boolean
    role?: boolean
    is_verified?: boolean
    created_at?: boolean
    updated_at?: boolean
    credibility_score?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    phone?: boolean
    username?: boolean
    password?: boolean
    role?: boolean
    is_verified?: boolean
    created_at?: boolean
    updated_at?: boolean
    credibility_score?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    phone?: boolean
    username?: boolean
    password?: boolean
    role?: boolean
    is_verified?: boolean
    created_at?: boolean
    updated_at?: boolean
    credibility_score?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "phone" | "username" | "password" | "role" | "is_verified" | "created_at" | "updated_at" | "credibility_score", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    profile?: boolean | User$profileArgs<ExtArgs>
    verification_codes?: boolean | User$verification_codesArgs<ExtArgs>
    kicks?: boolean | User$kicksArgs<ExtArgs>
    rekicks?: boolean | User$rekicksArgs<ExtArgs>
    predictions?: boolean | User$predictionsArgs<ExtArgs>
    favorite_teams?: boolean | User$favorite_teamsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      profile: Prisma.$ProfilePayload<ExtArgs> | null
      verification_codes: Prisma.$VerificationCodePayload<ExtArgs>[]
      kicks: Prisma.$KickPayload<ExtArgs>[]
      rekicks: Prisma.$RekickPayload<ExtArgs>[]
      predictions: Prisma.$PredictionPayload<ExtArgs>[]
      favorite_teams: Prisma.$TeamUserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      phone: string | null
      username: string
      password: string
      role: $Enums.Role
      is_verified: boolean
      created_at: Date
      updated_at: Date
      credibility_score: number
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    profile<T extends User$profileArgs<ExtArgs> = {}>(args?: Subset<T, User$profileArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    verification_codes<T extends User$verification_codesArgs<ExtArgs> = {}>(args?: Subset<T, User$verification_codesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    kicks<T extends User$kicksArgs<ExtArgs> = {}>(args?: Subset<T, User$kicksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    rekicks<T extends User$rekicksArgs<ExtArgs> = {}>(args?: Subset<T, User$rekicksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    predictions<T extends User$predictionsArgs<ExtArgs> = {}>(args?: Subset<T, User$predictionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    favorite_teams<T extends User$favorite_teamsArgs<ExtArgs> = {}>(args?: Subset<T, User$favorite_teamsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly phone: FieldRef<"User", 'String'>
    readonly username: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'Role'>
    readonly is_verified: FieldRef<"User", 'Boolean'>
    readonly created_at: FieldRef<"User", 'DateTime'>
    readonly updated_at: FieldRef<"User", 'DateTime'>
    readonly credibility_score: FieldRef<"User", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.profile
   */
  export type User$profileArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    where?: ProfileWhereInput
  }

  /**
   * User.verification_codes
   */
  export type User$verification_codesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
    where?: VerificationCodeWhereInput
    orderBy?: VerificationCodeOrderByWithRelationInput | VerificationCodeOrderByWithRelationInput[]
    cursor?: VerificationCodeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VerificationCodeScalarFieldEnum | VerificationCodeScalarFieldEnum[]
  }

  /**
   * User.kicks
   */
  export type User$kicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    where?: KickWhereInput
    orderBy?: KickOrderByWithRelationInput | KickOrderByWithRelationInput[]
    cursor?: KickWhereUniqueInput
    take?: number
    skip?: number
    distinct?: KickScalarFieldEnum | KickScalarFieldEnum[]
  }

  /**
   * User.rekicks
   */
  export type User$rekicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    where?: RekickWhereInput
    orderBy?: RekickOrderByWithRelationInput | RekickOrderByWithRelationInput[]
    cursor?: RekickWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RekickScalarFieldEnum | RekickScalarFieldEnum[]
  }

  /**
   * User.predictions
   */
  export type User$predictionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    where?: PredictionWhereInput
    orderBy?: PredictionOrderByWithRelationInput | PredictionOrderByWithRelationInput[]
    cursor?: PredictionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PredictionScalarFieldEnum | PredictionScalarFieldEnum[]
  }

  /**
   * User.favorite_teams
   */
  export type User$favorite_teamsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    where?: TeamUserWhereInput
    orderBy?: TeamUserOrderByWithRelationInput | TeamUserOrderByWithRelationInput[]
    cursor?: TeamUserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TeamUserScalarFieldEnum | TeamUserScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Profile
   */

  export type AggregateProfile = {
    _count: ProfileCountAggregateOutputType | null
    _min: ProfileMinAggregateOutputType | null
    _max: ProfileMaxAggregateOutputType | null
  }

  export type ProfileMinAggregateOutputType = {
    id: string | null
    user_id: string | null
    bio: string | null
    avatar_url: string | null
    cover_url: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type ProfileMaxAggregateOutputType = {
    id: string | null
    user_id: string | null
    bio: string | null
    avatar_url: string | null
    cover_url: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type ProfileCountAggregateOutputType = {
    id: number
    user_id: number
    bio: number
    avatar_url: number
    cover_url: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type ProfileMinAggregateInputType = {
    id?: true
    user_id?: true
    bio?: true
    avatar_url?: true
    cover_url?: true
    created_at?: true
    updated_at?: true
  }

  export type ProfileMaxAggregateInputType = {
    id?: true
    user_id?: true
    bio?: true
    avatar_url?: true
    cover_url?: true
    created_at?: true
    updated_at?: true
  }

  export type ProfileCountAggregateInputType = {
    id?: true
    user_id?: true
    bio?: true
    avatar_url?: true
    cover_url?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type ProfileAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Profile to aggregate.
     */
    where?: ProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Profiles to fetch.
     */
    orderBy?: ProfileOrderByWithRelationInput | ProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Profiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Profiles
    **/
    _count?: true | ProfileCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProfileMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProfileMaxAggregateInputType
  }

  export type GetProfileAggregateType<T extends ProfileAggregateArgs> = {
        [P in keyof T & keyof AggregateProfile]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProfile[P]>
      : GetScalarType<T[P], AggregateProfile[P]>
  }




  export type ProfileGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProfileWhereInput
    orderBy?: ProfileOrderByWithAggregationInput | ProfileOrderByWithAggregationInput[]
    by: ProfileScalarFieldEnum[] | ProfileScalarFieldEnum
    having?: ProfileScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProfileCountAggregateInputType | true
    _min?: ProfileMinAggregateInputType
    _max?: ProfileMaxAggregateInputType
  }

  export type ProfileGroupByOutputType = {
    id: string
    user_id: string
    bio: string | null
    avatar_url: string | null
    cover_url: string | null
    created_at: Date
    updated_at: Date
    _count: ProfileCountAggregateOutputType | null
    _min: ProfileMinAggregateOutputType | null
    _max: ProfileMaxAggregateOutputType | null
  }

  type GetProfileGroupByPayload<T extends ProfileGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProfileGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProfileGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProfileGroupByOutputType[P]>
            : GetScalarType<T[P], ProfileGroupByOutputType[P]>
        }
      >
    >


  export type ProfileSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    bio?: boolean
    avatar_url?: boolean
    cover_url?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["profile"]>

  export type ProfileSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    bio?: boolean
    avatar_url?: boolean
    cover_url?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["profile"]>

  export type ProfileSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    bio?: boolean
    avatar_url?: boolean
    cover_url?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["profile"]>

  export type ProfileSelectScalar = {
    id?: boolean
    user_id?: boolean
    bio?: boolean
    avatar_url?: boolean
    cover_url?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type ProfileOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "bio" | "avatar_url" | "cover_url" | "created_at" | "updated_at", ExtArgs["result"]["profile"]>
  export type ProfileInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ProfileIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ProfileIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ProfilePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Profile"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: string
      bio: string | null
      avatar_url: string | null
      cover_url: string | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["profile"]>
    composites: {}
  }

  type ProfileGetPayload<S extends boolean | null | undefined | ProfileDefaultArgs> = $Result.GetResult<Prisma.$ProfilePayload, S>

  type ProfileCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProfileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProfileCountAggregateInputType | true
    }

  export interface ProfileDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Profile'], meta: { name: 'Profile' } }
    /**
     * Find zero or one Profile that matches the filter.
     * @param {ProfileFindUniqueArgs} args - Arguments to find a Profile
     * @example
     * // Get one Profile
     * const profile = await prisma.profile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProfileFindUniqueArgs>(args: SelectSubset<T, ProfileFindUniqueArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Profile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProfileFindUniqueOrThrowArgs} args - Arguments to find a Profile
     * @example
     * // Get one Profile
     * const profile = await prisma.profile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProfileFindUniqueOrThrowArgs>(args: SelectSubset<T, ProfileFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Profile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileFindFirstArgs} args - Arguments to find a Profile
     * @example
     * // Get one Profile
     * const profile = await prisma.profile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProfileFindFirstArgs>(args?: SelectSubset<T, ProfileFindFirstArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Profile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileFindFirstOrThrowArgs} args - Arguments to find a Profile
     * @example
     * // Get one Profile
     * const profile = await prisma.profile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProfileFindFirstOrThrowArgs>(args?: SelectSubset<T, ProfileFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Profiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Profiles
     * const profiles = await prisma.profile.findMany()
     * 
     * // Get first 10 Profiles
     * const profiles = await prisma.profile.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const profileWithIdOnly = await prisma.profile.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProfileFindManyArgs>(args?: SelectSubset<T, ProfileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Profile.
     * @param {ProfileCreateArgs} args - Arguments to create a Profile.
     * @example
     * // Create one Profile
     * const Profile = await prisma.profile.create({
     *   data: {
     *     // ... data to create a Profile
     *   }
     * })
     * 
     */
    create<T extends ProfileCreateArgs>(args: SelectSubset<T, ProfileCreateArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Profiles.
     * @param {ProfileCreateManyArgs} args - Arguments to create many Profiles.
     * @example
     * // Create many Profiles
     * const profile = await prisma.profile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProfileCreateManyArgs>(args?: SelectSubset<T, ProfileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Profiles and returns the data saved in the database.
     * @param {ProfileCreateManyAndReturnArgs} args - Arguments to create many Profiles.
     * @example
     * // Create many Profiles
     * const profile = await prisma.profile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Profiles and only return the `id`
     * const profileWithIdOnly = await prisma.profile.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProfileCreateManyAndReturnArgs>(args?: SelectSubset<T, ProfileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Profile.
     * @param {ProfileDeleteArgs} args - Arguments to delete one Profile.
     * @example
     * // Delete one Profile
     * const Profile = await prisma.profile.delete({
     *   where: {
     *     // ... filter to delete one Profile
     *   }
     * })
     * 
     */
    delete<T extends ProfileDeleteArgs>(args: SelectSubset<T, ProfileDeleteArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Profile.
     * @param {ProfileUpdateArgs} args - Arguments to update one Profile.
     * @example
     * // Update one Profile
     * const profile = await prisma.profile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProfileUpdateArgs>(args: SelectSubset<T, ProfileUpdateArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Profiles.
     * @param {ProfileDeleteManyArgs} args - Arguments to filter Profiles to delete.
     * @example
     * // Delete a few Profiles
     * const { count } = await prisma.profile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProfileDeleteManyArgs>(args?: SelectSubset<T, ProfileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Profiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Profiles
     * const profile = await prisma.profile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProfileUpdateManyArgs>(args: SelectSubset<T, ProfileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Profiles and returns the data updated in the database.
     * @param {ProfileUpdateManyAndReturnArgs} args - Arguments to update many Profiles.
     * @example
     * // Update many Profiles
     * const profile = await prisma.profile.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Profiles and only return the `id`
     * const profileWithIdOnly = await prisma.profile.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProfileUpdateManyAndReturnArgs>(args: SelectSubset<T, ProfileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Profile.
     * @param {ProfileUpsertArgs} args - Arguments to update or create a Profile.
     * @example
     * // Update or create a Profile
     * const profile = await prisma.profile.upsert({
     *   create: {
     *     // ... data to create a Profile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Profile we want to update
     *   }
     * })
     */
    upsert<T extends ProfileUpsertArgs>(args: SelectSubset<T, ProfileUpsertArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Profiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileCountArgs} args - Arguments to filter Profiles to count.
     * @example
     * // Count the number of Profiles
     * const count = await prisma.profile.count({
     *   where: {
     *     // ... the filter for the Profiles we want to count
     *   }
     * })
    **/
    count<T extends ProfileCountArgs>(
      args?: Subset<T, ProfileCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProfileCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Profile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProfileAggregateArgs>(args: Subset<T, ProfileAggregateArgs>): Prisma.PrismaPromise<GetProfileAggregateType<T>>

    /**
     * Group by Profile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProfileGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProfileGroupByArgs['orderBy'] }
        : { orderBy?: ProfileGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProfileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProfileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Profile model
   */
  readonly fields: ProfileFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Profile.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProfileClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Profile model
   */
  interface ProfileFieldRefs {
    readonly id: FieldRef<"Profile", 'String'>
    readonly user_id: FieldRef<"Profile", 'String'>
    readonly bio: FieldRef<"Profile", 'String'>
    readonly avatar_url: FieldRef<"Profile", 'String'>
    readonly cover_url: FieldRef<"Profile", 'String'>
    readonly created_at: FieldRef<"Profile", 'DateTime'>
    readonly updated_at: FieldRef<"Profile", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Profile findUnique
   */
  export type ProfileFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter, which Profile to fetch.
     */
    where: ProfileWhereUniqueInput
  }

  /**
   * Profile findUniqueOrThrow
   */
  export type ProfileFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter, which Profile to fetch.
     */
    where: ProfileWhereUniqueInput
  }

  /**
   * Profile findFirst
   */
  export type ProfileFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter, which Profile to fetch.
     */
    where?: ProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Profiles to fetch.
     */
    orderBy?: ProfileOrderByWithRelationInput | ProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Profiles.
     */
    cursor?: ProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Profiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Profiles.
     */
    distinct?: ProfileScalarFieldEnum | ProfileScalarFieldEnum[]
  }

  /**
   * Profile findFirstOrThrow
   */
  export type ProfileFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter, which Profile to fetch.
     */
    where?: ProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Profiles to fetch.
     */
    orderBy?: ProfileOrderByWithRelationInput | ProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Profiles.
     */
    cursor?: ProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Profiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Profiles.
     */
    distinct?: ProfileScalarFieldEnum | ProfileScalarFieldEnum[]
  }

  /**
   * Profile findMany
   */
  export type ProfileFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter, which Profiles to fetch.
     */
    where?: ProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Profiles to fetch.
     */
    orderBy?: ProfileOrderByWithRelationInput | ProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Profiles.
     */
    cursor?: ProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Profiles.
     */
    skip?: number
    distinct?: ProfileScalarFieldEnum | ProfileScalarFieldEnum[]
  }

  /**
   * Profile create
   */
  export type ProfileCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * The data needed to create a Profile.
     */
    data: XOR<ProfileCreateInput, ProfileUncheckedCreateInput>
  }

  /**
   * Profile createMany
   */
  export type ProfileCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Profiles.
     */
    data: ProfileCreateManyInput | ProfileCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Profile createManyAndReturn
   */
  export type ProfileCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * The data used to create many Profiles.
     */
    data: ProfileCreateManyInput | ProfileCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Profile update
   */
  export type ProfileUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * The data needed to update a Profile.
     */
    data: XOR<ProfileUpdateInput, ProfileUncheckedUpdateInput>
    /**
     * Choose, which Profile to update.
     */
    where: ProfileWhereUniqueInput
  }

  /**
   * Profile updateMany
   */
  export type ProfileUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Profiles.
     */
    data: XOR<ProfileUpdateManyMutationInput, ProfileUncheckedUpdateManyInput>
    /**
     * Filter which Profiles to update
     */
    where?: ProfileWhereInput
    /**
     * Limit how many Profiles to update.
     */
    limit?: number
  }

  /**
   * Profile updateManyAndReturn
   */
  export type ProfileUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * The data used to update Profiles.
     */
    data: XOR<ProfileUpdateManyMutationInput, ProfileUncheckedUpdateManyInput>
    /**
     * Filter which Profiles to update
     */
    where?: ProfileWhereInput
    /**
     * Limit how many Profiles to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Profile upsert
   */
  export type ProfileUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * The filter to search for the Profile to update in case it exists.
     */
    where: ProfileWhereUniqueInput
    /**
     * In case the Profile found by the `where` argument doesn't exist, create a new Profile with this data.
     */
    create: XOR<ProfileCreateInput, ProfileUncheckedCreateInput>
    /**
     * In case the Profile was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProfileUpdateInput, ProfileUncheckedUpdateInput>
  }

  /**
   * Profile delete
   */
  export type ProfileDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter which Profile to delete.
     */
    where: ProfileWhereUniqueInput
  }

  /**
   * Profile deleteMany
   */
  export type ProfileDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Profiles to delete
     */
    where?: ProfileWhereInput
    /**
     * Limit how many Profiles to delete.
     */
    limit?: number
  }

  /**
   * Profile without action
   */
  export type ProfileDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
  }


  /**
   * Model VerificationCode
   */

  export type AggregateVerificationCode = {
    _count: VerificationCodeCountAggregateOutputType | null
    _min: VerificationCodeMinAggregateOutputType | null
    _max: VerificationCodeMaxAggregateOutputType | null
  }

  export type VerificationCodeMinAggregateOutputType = {
    id: string | null
    code: string | null
    user_id: string | null
    type: $Enums.VerificationType | null
    expires_at: Date | null
    created_at: Date | null
    is_used: boolean | null
  }

  export type VerificationCodeMaxAggregateOutputType = {
    id: string | null
    code: string | null
    user_id: string | null
    type: $Enums.VerificationType | null
    expires_at: Date | null
    created_at: Date | null
    is_used: boolean | null
  }

  export type VerificationCodeCountAggregateOutputType = {
    id: number
    code: number
    user_id: number
    type: number
    expires_at: number
    created_at: number
    is_used: number
    _all: number
  }


  export type VerificationCodeMinAggregateInputType = {
    id?: true
    code?: true
    user_id?: true
    type?: true
    expires_at?: true
    created_at?: true
    is_used?: true
  }

  export type VerificationCodeMaxAggregateInputType = {
    id?: true
    code?: true
    user_id?: true
    type?: true
    expires_at?: true
    created_at?: true
    is_used?: true
  }

  export type VerificationCodeCountAggregateInputType = {
    id?: true
    code?: true
    user_id?: true
    type?: true
    expires_at?: true
    created_at?: true
    is_used?: true
    _all?: true
  }

  export type VerificationCodeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VerificationCode to aggregate.
     */
    where?: VerificationCodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationCodes to fetch.
     */
    orderBy?: VerificationCodeOrderByWithRelationInput | VerificationCodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VerificationCodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationCodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationCodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VerificationCodes
    **/
    _count?: true | VerificationCodeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VerificationCodeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VerificationCodeMaxAggregateInputType
  }

  export type GetVerificationCodeAggregateType<T extends VerificationCodeAggregateArgs> = {
        [P in keyof T & keyof AggregateVerificationCode]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVerificationCode[P]>
      : GetScalarType<T[P], AggregateVerificationCode[P]>
  }




  export type VerificationCodeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VerificationCodeWhereInput
    orderBy?: VerificationCodeOrderByWithAggregationInput | VerificationCodeOrderByWithAggregationInput[]
    by: VerificationCodeScalarFieldEnum[] | VerificationCodeScalarFieldEnum
    having?: VerificationCodeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VerificationCodeCountAggregateInputType | true
    _min?: VerificationCodeMinAggregateInputType
    _max?: VerificationCodeMaxAggregateInputType
  }

  export type VerificationCodeGroupByOutputType = {
    id: string
    code: string
    user_id: string
    type: $Enums.VerificationType
    expires_at: Date
    created_at: Date
    is_used: boolean
    _count: VerificationCodeCountAggregateOutputType | null
    _min: VerificationCodeMinAggregateOutputType | null
    _max: VerificationCodeMaxAggregateOutputType | null
  }

  type GetVerificationCodeGroupByPayload<T extends VerificationCodeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VerificationCodeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VerificationCodeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VerificationCodeGroupByOutputType[P]>
            : GetScalarType<T[P], VerificationCodeGroupByOutputType[P]>
        }
      >
    >


  export type VerificationCodeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    user_id?: boolean
    type?: boolean
    expires_at?: boolean
    created_at?: boolean
    is_used?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["verificationCode"]>

  export type VerificationCodeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    user_id?: boolean
    type?: boolean
    expires_at?: boolean
    created_at?: boolean
    is_used?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["verificationCode"]>

  export type VerificationCodeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    user_id?: boolean
    type?: boolean
    expires_at?: boolean
    created_at?: boolean
    is_used?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["verificationCode"]>

  export type VerificationCodeSelectScalar = {
    id?: boolean
    code?: boolean
    user_id?: boolean
    type?: boolean
    expires_at?: boolean
    created_at?: boolean
    is_used?: boolean
  }

  export type VerificationCodeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "user_id" | "type" | "expires_at" | "created_at" | "is_used", ExtArgs["result"]["verificationCode"]>
  export type VerificationCodeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type VerificationCodeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type VerificationCodeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $VerificationCodePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VerificationCode"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      user_id: string
      type: $Enums.VerificationType
      expires_at: Date
      created_at: Date
      is_used: boolean
    }, ExtArgs["result"]["verificationCode"]>
    composites: {}
  }

  type VerificationCodeGetPayload<S extends boolean | null | undefined | VerificationCodeDefaultArgs> = $Result.GetResult<Prisma.$VerificationCodePayload, S>

  type VerificationCodeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VerificationCodeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VerificationCodeCountAggregateInputType | true
    }

  export interface VerificationCodeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VerificationCode'], meta: { name: 'VerificationCode' } }
    /**
     * Find zero or one VerificationCode that matches the filter.
     * @param {VerificationCodeFindUniqueArgs} args - Arguments to find a VerificationCode
     * @example
     * // Get one VerificationCode
     * const verificationCode = await prisma.verificationCode.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VerificationCodeFindUniqueArgs>(args: SelectSubset<T, VerificationCodeFindUniqueArgs<ExtArgs>>): Prisma__VerificationCodeClient<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VerificationCode that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VerificationCodeFindUniqueOrThrowArgs} args - Arguments to find a VerificationCode
     * @example
     * // Get one VerificationCode
     * const verificationCode = await prisma.verificationCode.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VerificationCodeFindUniqueOrThrowArgs>(args: SelectSubset<T, VerificationCodeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VerificationCodeClient<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VerificationCode that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationCodeFindFirstArgs} args - Arguments to find a VerificationCode
     * @example
     * // Get one VerificationCode
     * const verificationCode = await prisma.verificationCode.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VerificationCodeFindFirstArgs>(args?: SelectSubset<T, VerificationCodeFindFirstArgs<ExtArgs>>): Prisma__VerificationCodeClient<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VerificationCode that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationCodeFindFirstOrThrowArgs} args - Arguments to find a VerificationCode
     * @example
     * // Get one VerificationCode
     * const verificationCode = await prisma.verificationCode.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VerificationCodeFindFirstOrThrowArgs>(args?: SelectSubset<T, VerificationCodeFindFirstOrThrowArgs<ExtArgs>>): Prisma__VerificationCodeClient<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VerificationCodes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationCodeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VerificationCodes
     * const verificationCodes = await prisma.verificationCode.findMany()
     * 
     * // Get first 10 VerificationCodes
     * const verificationCodes = await prisma.verificationCode.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const verificationCodeWithIdOnly = await prisma.verificationCode.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VerificationCodeFindManyArgs>(args?: SelectSubset<T, VerificationCodeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VerificationCode.
     * @param {VerificationCodeCreateArgs} args - Arguments to create a VerificationCode.
     * @example
     * // Create one VerificationCode
     * const VerificationCode = await prisma.verificationCode.create({
     *   data: {
     *     // ... data to create a VerificationCode
     *   }
     * })
     * 
     */
    create<T extends VerificationCodeCreateArgs>(args: SelectSubset<T, VerificationCodeCreateArgs<ExtArgs>>): Prisma__VerificationCodeClient<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VerificationCodes.
     * @param {VerificationCodeCreateManyArgs} args - Arguments to create many VerificationCodes.
     * @example
     * // Create many VerificationCodes
     * const verificationCode = await prisma.verificationCode.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VerificationCodeCreateManyArgs>(args?: SelectSubset<T, VerificationCodeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VerificationCodes and returns the data saved in the database.
     * @param {VerificationCodeCreateManyAndReturnArgs} args - Arguments to create many VerificationCodes.
     * @example
     * // Create many VerificationCodes
     * const verificationCode = await prisma.verificationCode.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VerificationCodes and only return the `id`
     * const verificationCodeWithIdOnly = await prisma.verificationCode.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VerificationCodeCreateManyAndReturnArgs>(args?: SelectSubset<T, VerificationCodeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VerificationCode.
     * @param {VerificationCodeDeleteArgs} args - Arguments to delete one VerificationCode.
     * @example
     * // Delete one VerificationCode
     * const VerificationCode = await prisma.verificationCode.delete({
     *   where: {
     *     // ... filter to delete one VerificationCode
     *   }
     * })
     * 
     */
    delete<T extends VerificationCodeDeleteArgs>(args: SelectSubset<T, VerificationCodeDeleteArgs<ExtArgs>>): Prisma__VerificationCodeClient<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VerificationCode.
     * @param {VerificationCodeUpdateArgs} args - Arguments to update one VerificationCode.
     * @example
     * // Update one VerificationCode
     * const verificationCode = await prisma.verificationCode.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VerificationCodeUpdateArgs>(args: SelectSubset<T, VerificationCodeUpdateArgs<ExtArgs>>): Prisma__VerificationCodeClient<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VerificationCodes.
     * @param {VerificationCodeDeleteManyArgs} args - Arguments to filter VerificationCodes to delete.
     * @example
     * // Delete a few VerificationCodes
     * const { count } = await prisma.verificationCode.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VerificationCodeDeleteManyArgs>(args?: SelectSubset<T, VerificationCodeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VerificationCodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationCodeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VerificationCodes
     * const verificationCode = await prisma.verificationCode.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VerificationCodeUpdateManyArgs>(args: SelectSubset<T, VerificationCodeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VerificationCodes and returns the data updated in the database.
     * @param {VerificationCodeUpdateManyAndReturnArgs} args - Arguments to update many VerificationCodes.
     * @example
     * // Update many VerificationCodes
     * const verificationCode = await prisma.verificationCode.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VerificationCodes and only return the `id`
     * const verificationCodeWithIdOnly = await prisma.verificationCode.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VerificationCodeUpdateManyAndReturnArgs>(args: SelectSubset<T, VerificationCodeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VerificationCode.
     * @param {VerificationCodeUpsertArgs} args - Arguments to update or create a VerificationCode.
     * @example
     * // Update or create a VerificationCode
     * const verificationCode = await prisma.verificationCode.upsert({
     *   create: {
     *     // ... data to create a VerificationCode
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VerificationCode we want to update
     *   }
     * })
     */
    upsert<T extends VerificationCodeUpsertArgs>(args: SelectSubset<T, VerificationCodeUpsertArgs<ExtArgs>>): Prisma__VerificationCodeClient<$Result.GetResult<Prisma.$VerificationCodePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VerificationCodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationCodeCountArgs} args - Arguments to filter VerificationCodes to count.
     * @example
     * // Count the number of VerificationCodes
     * const count = await prisma.verificationCode.count({
     *   where: {
     *     // ... the filter for the VerificationCodes we want to count
     *   }
     * })
    **/
    count<T extends VerificationCodeCountArgs>(
      args?: Subset<T, VerificationCodeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VerificationCodeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VerificationCode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationCodeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VerificationCodeAggregateArgs>(args: Subset<T, VerificationCodeAggregateArgs>): Prisma.PrismaPromise<GetVerificationCodeAggregateType<T>>

    /**
     * Group by VerificationCode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationCodeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VerificationCodeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VerificationCodeGroupByArgs['orderBy'] }
        : { orderBy?: VerificationCodeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VerificationCodeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVerificationCodeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VerificationCode model
   */
  readonly fields: VerificationCodeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VerificationCode.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VerificationCodeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VerificationCode model
   */
  interface VerificationCodeFieldRefs {
    readonly id: FieldRef<"VerificationCode", 'String'>
    readonly code: FieldRef<"VerificationCode", 'String'>
    readonly user_id: FieldRef<"VerificationCode", 'String'>
    readonly type: FieldRef<"VerificationCode", 'VerificationType'>
    readonly expires_at: FieldRef<"VerificationCode", 'DateTime'>
    readonly created_at: FieldRef<"VerificationCode", 'DateTime'>
    readonly is_used: FieldRef<"VerificationCode", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * VerificationCode findUnique
   */
  export type VerificationCodeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
    /**
     * Filter, which VerificationCode to fetch.
     */
    where: VerificationCodeWhereUniqueInput
  }

  /**
   * VerificationCode findUniqueOrThrow
   */
  export type VerificationCodeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
    /**
     * Filter, which VerificationCode to fetch.
     */
    where: VerificationCodeWhereUniqueInput
  }

  /**
   * VerificationCode findFirst
   */
  export type VerificationCodeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
    /**
     * Filter, which VerificationCode to fetch.
     */
    where?: VerificationCodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationCodes to fetch.
     */
    orderBy?: VerificationCodeOrderByWithRelationInput | VerificationCodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VerificationCodes.
     */
    cursor?: VerificationCodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationCodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationCodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VerificationCodes.
     */
    distinct?: VerificationCodeScalarFieldEnum | VerificationCodeScalarFieldEnum[]
  }

  /**
   * VerificationCode findFirstOrThrow
   */
  export type VerificationCodeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
    /**
     * Filter, which VerificationCode to fetch.
     */
    where?: VerificationCodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationCodes to fetch.
     */
    orderBy?: VerificationCodeOrderByWithRelationInput | VerificationCodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VerificationCodes.
     */
    cursor?: VerificationCodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationCodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationCodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VerificationCodes.
     */
    distinct?: VerificationCodeScalarFieldEnum | VerificationCodeScalarFieldEnum[]
  }

  /**
   * VerificationCode findMany
   */
  export type VerificationCodeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
    /**
     * Filter, which VerificationCodes to fetch.
     */
    where?: VerificationCodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationCodes to fetch.
     */
    orderBy?: VerificationCodeOrderByWithRelationInput | VerificationCodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VerificationCodes.
     */
    cursor?: VerificationCodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationCodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationCodes.
     */
    skip?: number
    distinct?: VerificationCodeScalarFieldEnum | VerificationCodeScalarFieldEnum[]
  }

  /**
   * VerificationCode create
   */
  export type VerificationCodeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
    /**
     * The data needed to create a VerificationCode.
     */
    data: XOR<VerificationCodeCreateInput, VerificationCodeUncheckedCreateInput>
  }

  /**
   * VerificationCode createMany
   */
  export type VerificationCodeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VerificationCodes.
     */
    data: VerificationCodeCreateManyInput | VerificationCodeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VerificationCode createManyAndReturn
   */
  export type VerificationCodeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * The data used to create many VerificationCodes.
     */
    data: VerificationCodeCreateManyInput | VerificationCodeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VerificationCode update
   */
  export type VerificationCodeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
    /**
     * The data needed to update a VerificationCode.
     */
    data: XOR<VerificationCodeUpdateInput, VerificationCodeUncheckedUpdateInput>
    /**
     * Choose, which VerificationCode to update.
     */
    where: VerificationCodeWhereUniqueInput
  }

  /**
   * VerificationCode updateMany
   */
  export type VerificationCodeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VerificationCodes.
     */
    data: XOR<VerificationCodeUpdateManyMutationInput, VerificationCodeUncheckedUpdateManyInput>
    /**
     * Filter which VerificationCodes to update
     */
    where?: VerificationCodeWhereInput
    /**
     * Limit how many VerificationCodes to update.
     */
    limit?: number
  }

  /**
   * VerificationCode updateManyAndReturn
   */
  export type VerificationCodeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * The data used to update VerificationCodes.
     */
    data: XOR<VerificationCodeUpdateManyMutationInput, VerificationCodeUncheckedUpdateManyInput>
    /**
     * Filter which VerificationCodes to update
     */
    where?: VerificationCodeWhereInput
    /**
     * Limit how many VerificationCodes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VerificationCode upsert
   */
  export type VerificationCodeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
    /**
     * The filter to search for the VerificationCode to update in case it exists.
     */
    where: VerificationCodeWhereUniqueInput
    /**
     * In case the VerificationCode found by the `where` argument doesn't exist, create a new VerificationCode with this data.
     */
    create: XOR<VerificationCodeCreateInput, VerificationCodeUncheckedCreateInput>
    /**
     * In case the VerificationCode was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VerificationCodeUpdateInput, VerificationCodeUncheckedUpdateInput>
  }

  /**
   * VerificationCode delete
   */
  export type VerificationCodeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
    /**
     * Filter which VerificationCode to delete.
     */
    where: VerificationCodeWhereUniqueInput
  }

  /**
   * VerificationCode deleteMany
   */
  export type VerificationCodeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VerificationCodes to delete
     */
    where?: VerificationCodeWhereInput
    /**
     * Limit how many VerificationCodes to delete.
     */
    limit?: number
  }

  /**
   * VerificationCode without action
   */
  export type VerificationCodeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationCode
     */
    select?: VerificationCodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationCode
     */
    omit?: VerificationCodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VerificationCodeInclude<ExtArgs> | null
  }


  /**
   * Model Kick
   */

  export type AggregateKick = {
    _count: KickCountAggregateOutputType | null
    _min: KickMinAggregateOutputType | null
    _max: KickMaxAggregateOutputType | null
  }

  export type KickMinAggregateOutputType = {
    id: string | null
    content: string | null
    author_id: string | null
    created_at: Date | null
    updated_at: Date | null
    is_prediction: boolean | null
    match_id: string | null
  }

  export type KickMaxAggregateOutputType = {
    id: string | null
    content: string | null
    author_id: string | null
    created_at: Date | null
    updated_at: Date | null
    is_prediction: boolean | null
    match_id: string | null
  }

  export type KickCountAggregateOutputType = {
    id: number
    content: number
    author_id: number
    media_urls: number
    hashtags: number
    created_at: number
    updated_at: number
    is_prediction: number
    match_id: number
    _all: number
  }


  export type KickMinAggregateInputType = {
    id?: true
    content?: true
    author_id?: true
    created_at?: true
    updated_at?: true
    is_prediction?: true
    match_id?: true
  }

  export type KickMaxAggregateInputType = {
    id?: true
    content?: true
    author_id?: true
    created_at?: true
    updated_at?: true
    is_prediction?: true
    match_id?: true
  }

  export type KickCountAggregateInputType = {
    id?: true
    content?: true
    author_id?: true
    media_urls?: true
    hashtags?: true
    created_at?: true
    updated_at?: true
    is_prediction?: true
    match_id?: true
    _all?: true
  }

  export type KickAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Kick to aggregate.
     */
    where?: KickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kicks to fetch.
     */
    orderBy?: KickOrderByWithRelationInput | KickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Kicks
    **/
    _count?: true | KickCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KickMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KickMaxAggregateInputType
  }

  export type GetKickAggregateType<T extends KickAggregateArgs> = {
        [P in keyof T & keyof AggregateKick]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKick[P]>
      : GetScalarType<T[P], AggregateKick[P]>
  }




  export type KickGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KickWhereInput
    orderBy?: KickOrderByWithAggregationInput | KickOrderByWithAggregationInput[]
    by: KickScalarFieldEnum[] | KickScalarFieldEnum
    having?: KickScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KickCountAggregateInputType | true
    _min?: KickMinAggregateInputType
    _max?: KickMaxAggregateInputType
  }

  export type KickGroupByOutputType = {
    id: string
    content: string
    author_id: string
    media_urls: string[]
    hashtags: string[]
    created_at: Date
    updated_at: Date
    is_prediction: boolean
    match_id: string | null
    _count: KickCountAggregateOutputType | null
    _min: KickMinAggregateOutputType | null
    _max: KickMaxAggregateOutputType | null
  }

  type GetKickGroupByPayload<T extends KickGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KickGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KickGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KickGroupByOutputType[P]>
            : GetScalarType<T[P], KickGroupByOutputType[P]>
        }
      >
    >


  export type KickSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    content?: boolean
    author_id?: boolean
    media_urls?: boolean
    hashtags?: boolean
    created_at?: boolean
    updated_at?: boolean
    is_prediction?: boolean
    match_id?: boolean
    author?: boolean | UserDefaultArgs<ExtArgs>
    rekicks?: boolean | Kick$rekicksArgs<ExtArgs>
    match?: boolean | Kick$matchArgs<ExtArgs>
    _count?: boolean | KickCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["kick"]>

  export type KickSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    content?: boolean
    author_id?: boolean
    media_urls?: boolean
    hashtags?: boolean
    created_at?: boolean
    updated_at?: boolean
    is_prediction?: boolean
    match_id?: boolean
    author?: boolean | UserDefaultArgs<ExtArgs>
    match?: boolean | Kick$matchArgs<ExtArgs>
  }, ExtArgs["result"]["kick"]>

  export type KickSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    content?: boolean
    author_id?: boolean
    media_urls?: boolean
    hashtags?: boolean
    created_at?: boolean
    updated_at?: boolean
    is_prediction?: boolean
    match_id?: boolean
    author?: boolean | UserDefaultArgs<ExtArgs>
    match?: boolean | Kick$matchArgs<ExtArgs>
  }, ExtArgs["result"]["kick"]>

  export type KickSelectScalar = {
    id?: boolean
    content?: boolean
    author_id?: boolean
    media_urls?: boolean
    hashtags?: boolean
    created_at?: boolean
    updated_at?: boolean
    is_prediction?: boolean
    match_id?: boolean
  }

  export type KickOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "content" | "author_id" | "media_urls" | "hashtags" | "created_at" | "updated_at" | "is_prediction" | "match_id", ExtArgs["result"]["kick"]>
  export type KickInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | UserDefaultArgs<ExtArgs>
    rekicks?: boolean | Kick$rekicksArgs<ExtArgs>
    match?: boolean | Kick$matchArgs<ExtArgs>
    _count?: boolean | KickCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type KickIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | UserDefaultArgs<ExtArgs>
    match?: boolean | Kick$matchArgs<ExtArgs>
  }
  export type KickIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | UserDefaultArgs<ExtArgs>
    match?: boolean | Kick$matchArgs<ExtArgs>
  }

  export type $KickPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Kick"
    objects: {
      author: Prisma.$UserPayload<ExtArgs>
      rekicks: Prisma.$RekickPayload<ExtArgs>[]
      match: Prisma.$MatchPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      content: string
      author_id: string
      media_urls: string[]
      hashtags: string[]
      created_at: Date
      updated_at: Date
      is_prediction: boolean
      match_id: string | null
    }, ExtArgs["result"]["kick"]>
    composites: {}
  }

  type KickGetPayload<S extends boolean | null | undefined | KickDefaultArgs> = $Result.GetResult<Prisma.$KickPayload, S>

  type KickCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KickFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KickCountAggregateInputType | true
    }

  export interface KickDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Kick'], meta: { name: 'Kick' } }
    /**
     * Find zero or one Kick that matches the filter.
     * @param {KickFindUniqueArgs} args - Arguments to find a Kick
     * @example
     * // Get one Kick
     * const kick = await prisma.kick.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KickFindUniqueArgs>(args: SelectSubset<T, KickFindUniqueArgs<ExtArgs>>): Prisma__KickClient<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Kick that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KickFindUniqueOrThrowArgs} args - Arguments to find a Kick
     * @example
     * // Get one Kick
     * const kick = await prisma.kick.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KickFindUniqueOrThrowArgs>(args: SelectSubset<T, KickFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KickClient<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Kick that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KickFindFirstArgs} args - Arguments to find a Kick
     * @example
     * // Get one Kick
     * const kick = await prisma.kick.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KickFindFirstArgs>(args?: SelectSubset<T, KickFindFirstArgs<ExtArgs>>): Prisma__KickClient<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Kick that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KickFindFirstOrThrowArgs} args - Arguments to find a Kick
     * @example
     * // Get one Kick
     * const kick = await prisma.kick.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KickFindFirstOrThrowArgs>(args?: SelectSubset<T, KickFindFirstOrThrowArgs<ExtArgs>>): Prisma__KickClient<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Kicks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KickFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Kicks
     * const kicks = await prisma.kick.findMany()
     * 
     * // Get first 10 Kicks
     * const kicks = await prisma.kick.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const kickWithIdOnly = await prisma.kick.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KickFindManyArgs>(args?: SelectSubset<T, KickFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Kick.
     * @param {KickCreateArgs} args - Arguments to create a Kick.
     * @example
     * // Create one Kick
     * const Kick = await prisma.kick.create({
     *   data: {
     *     // ... data to create a Kick
     *   }
     * })
     * 
     */
    create<T extends KickCreateArgs>(args: SelectSubset<T, KickCreateArgs<ExtArgs>>): Prisma__KickClient<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Kicks.
     * @param {KickCreateManyArgs} args - Arguments to create many Kicks.
     * @example
     * // Create many Kicks
     * const kick = await prisma.kick.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KickCreateManyArgs>(args?: SelectSubset<T, KickCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Kicks and returns the data saved in the database.
     * @param {KickCreateManyAndReturnArgs} args - Arguments to create many Kicks.
     * @example
     * // Create many Kicks
     * const kick = await prisma.kick.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Kicks and only return the `id`
     * const kickWithIdOnly = await prisma.kick.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends KickCreateManyAndReturnArgs>(args?: SelectSubset<T, KickCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Kick.
     * @param {KickDeleteArgs} args - Arguments to delete one Kick.
     * @example
     * // Delete one Kick
     * const Kick = await prisma.kick.delete({
     *   where: {
     *     // ... filter to delete one Kick
     *   }
     * })
     * 
     */
    delete<T extends KickDeleteArgs>(args: SelectSubset<T, KickDeleteArgs<ExtArgs>>): Prisma__KickClient<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Kick.
     * @param {KickUpdateArgs} args - Arguments to update one Kick.
     * @example
     * // Update one Kick
     * const kick = await prisma.kick.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KickUpdateArgs>(args: SelectSubset<T, KickUpdateArgs<ExtArgs>>): Prisma__KickClient<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Kicks.
     * @param {KickDeleteManyArgs} args - Arguments to filter Kicks to delete.
     * @example
     * // Delete a few Kicks
     * const { count } = await prisma.kick.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KickDeleteManyArgs>(args?: SelectSubset<T, KickDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Kicks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KickUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Kicks
     * const kick = await prisma.kick.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KickUpdateManyArgs>(args: SelectSubset<T, KickUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Kicks and returns the data updated in the database.
     * @param {KickUpdateManyAndReturnArgs} args - Arguments to update many Kicks.
     * @example
     * // Update many Kicks
     * const kick = await prisma.kick.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Kicks and only return the `id`
     * const kickWithIdOnly = await prisma.kick.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends KickUpdateManyAndReturnArgs>(args: SelectSubset<T, KickUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Kick.
     * @param {KickUpsertArgs} args - Arguments to update or create a Kick.
     * @example
     * // Update or create a Kick
     * const kick = await prisma.kick.upsert({
     *   create: {
     *     // ... data to create a Kick
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Kick we want to update
     *   }
     * })
     */
    upsert<T extends KickUpsertArgs>(args: SelectSubset<T, KickUpsertArgs<ExtArgs>>): Prisma__KickClient<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Kicks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KickCountArgs} args - Arguments to filter Kicks to count.
     * @example
     * // Count the number of Kicks
     * const count = await prisma.kick.count({
     *   where: {
     *     // ... the filter for the Kicks we want to count
     *   }
     * })
    **/
    count<T extends KickCountArgs>(
      args?: Subset<T, KickCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KickCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Kick.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KickAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends KickAggregateArgs>(args: Subset<T, KickAggregateArgs>): Prisma.PrismaPromise<GetKickAggregateType<T>>

    /**
     * Group by Kick.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KickGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends KickGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KickGroupByArgs['orderBy'] }
        : { orderBy?: KickGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, KickGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKickGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Kick model
   */
  readonly fields: KickFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Kick.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KickClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    author<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    rekicks<T extends Kick$rekicksArgs<ExtArgs> = {}>(args?: Subset<T, Kick$rekicksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    match<T extends Kick$matchArgs<ExtArgs> = {}>(args?: Subset<T, Kick$matchArgs<ExtArgs>>): Prisma__MatchClient<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Kick model
   */
  interface KickFieldRefs {
    readonly id: FieldRef<"Kick", 'String'>
    readonly content: FieldRef<"Kick", 'String'>
    readonly author_id: FieldRef<"Kick", 'String'>
    readonly media_urls: FieldRef<"Kick", 'String[]'>
    readonly hashtags: FieldRef<"Kick", 'String[]'>
    readonly created_at: FieldRef<"Kick", 'DateTime'>
    readonly updated_at: FieldRef<"Kick", 'DateTime'>
    readonly is_prediction: FieldRef<"Kick", 'Boolean'>
    readonly match_id: FieldRef<"Kick", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Kick findUnique
   */
  export type KickFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    /**
     * Filter, which Kick to fetch.
     */
    where: KickWhereUniqueInput
  }

  /**
   * Kick findUniqueOrThrow
   */
  export type KickFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    /**
     * Filter, which Kick to fetch.
     */
    where: KickWhereUniqueInput
  }

  /**
   * Kick findFirst
   */
  export type KickFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    /**
     * Filter, which Kick to fetch.
     */
    where?: KickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kicks to fetch.
     */
    orderBy?: KickOrderByWithRelationInput | KickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Kicks.
     */
    cursor?: KickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Kicks.
     */
    distinct?: KickScalarFieldEnum | KickScalarFieldEnum[]
  }

  /**
   * Kick findFirstOrThrow
   */
  export type KickFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    /**
     * Filter, which Kick to fetch.
     */
    where?: KickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kicks to fetch.
     */
    orderBy?: KickOrderByWithRelationInput | KickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Kicks.
     */
    cursor?: KickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Kicks.
     */
    distinct?: KickScalarFieldEnum | KickScalarFieldEnum[]
  }

  /**
   * Kick findMany
   */
  export type KickFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    /**
     * Filter, which Kicks to fetch.
     */
    where?: KickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kicks to fetch.
     */
    orderBy?: KickOrderByWithRelationInput | KickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Kicks.
     */
    cursor?: KickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kicks.
     */
    skip?: number
    distinct?: KickScalarFieldEnum | KickScalarFieldEnum[]
  }

  /**
   * Kick create
   */
  export type KickCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    /**
     * The data needed to create a Kick.
     */
    data: XOR<KickCreateInput, KickUncheckedCreateInput>
  }

  /**
   * Kick createMany
   */
  export type KickCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Kicks.
     */
    data: KickCreateManyInput | KickCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Kick createManyAndReturn
   */
  export type KickCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * The data used to create many Kicks.
     */
    data: KickCreateManyInput | KickCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Kick update
   */
  export type KickUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    /**
     * The data needed to update a Kick.
     */
    data: XOR<KickUpdateInput, KickUncheckedUpdateInput>
    /**
     * Choose, which Kick to update.
     */
    where: KickWhereUniqueInput
  }

  /**
   * Kick updateMany
   */
  export type KickUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Kicks.
     */
    data: XOR<KickUpdateManyMutationInput, KickUncheckedUpdateManyInput>
    /**
     * Filter which Kicks to update
     */
    where?: KickWhereInput
    /**
     * Limit how many Kicks to update.
     */
    limit?: number
  }

  /**
   * Kick updateManyAndReturn
   */
  export type KickUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * The data used to update Kicks.
     */
    data: XOR<KickUpdateManyMutationInput, KickUncheckedUpdateManyInput>
    /**
     * Filter which Kicks to update
     */
    where?: KickWhereInput
    /**
     * Limit how many Kicks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Kick upsert
   */
  export type KickUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    /**
     * The filter to search for the Kick to update in case it exists.
     */
    where: KickWhereUniqueInput
    /**
     * In case the Kick found by the `where` argument doesn't exist, create a new Kick with this data.
     */
    create: XOR<KickCreateInput, KickUncheckedCreateInput>
    /**
     * In case the Kick was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KickUpdateInput, KickUncheckedUpdateInput>
  }

  /**
   * Kick delete
   */
  export type KickDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    /**
     * Filter which Kick to delete.
     */
    where: KickWhereUniqueInput
  }

  /**
   * Kick deleteMany
   */
  export type KickDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Kicks to delete
     */
    where?: KickWhereInput
    /**
     * Limit how many Kicks to delete.
     */
    limit?: number
  }

  /**
   * Kick.rekicks
   */
  export type Kick$rekicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    where?: RekickWhereInput
    orderBy?: RekickOrderByWithRelationInput | RekickOrderByWithRelationInput[]
    cursor?: RekickWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RekickScalarFieldEnum | RekickScalarFieldEnum[]
  }

  /**
   * Kick.match
   */
  export type Kick$matchArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    where?: MatchWhereInput
  }

  /**
   * Kick without action
   */
  export type KickDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
  }


  /**
   * Model Rekick
   */

  export type AggregateRekick = {
    _count: RekickCountAggregateOutputType | null
    _min: RekickMinAggregateOutputType | null
    _max: RekickMaxAggregateOutputType | null
  }

  export type RekickMinAggregateOutputType = {
    id: string | null
    kick_id: string | null
    user_id: string | null
    comment: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type RekickMaxAggregateOutputType = {
    id: string | null
    kick_id: string | null
    user_id: string | null
    comment: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type RekickCountAggregateOutputType = {
    id: number
    kick_id: number
    user_id: number
    comment: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type RekickMinAggregateInputType = {
    id?: true
    kick_id?: true
    user_id?: true
    comment?: true
    created_at?: true
    updated_at?: true
  }

  export type RekickMaxAggregateInputType = {
    id?: true
    kick_id?: true
    user_id?: true
    comment?: true
    created_at?: true
    updated_at?: true
  }

  export type RekickCountAggregateInputType = {
    id?: true
    kick_id?: true
    user_id?: true
    comment?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type RekickAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Rekick to aggregate.
     */
    where?: RekickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rekicks to fetch.
     */
    orderBy?: RekickOrderByWithRelationInput | RekickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RekickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rekicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rekicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Rekicks
    **/
    _count?: true | RekickCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RekickMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RekickMaxAggregateInputType
  }

  export type GetRekickAggregateType<T extends RekickAggregateArgs> = {
        [P in keyof T & keyof AggregateRekick]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRekick[P]>
      : GetScalarType<T[P], AggregateRekick[P]>
  }




  export type RekickGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RekickWhereInput
    orderBy?: RekickOrderByWithAggregationInput | RekickOrderByWithAggregationInput[]
    by: RekickScalarFieldEnum[] | RekickScalarFieldEnum
    having?: RekickScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RekickCountAggregateInputType | true
    _min?: RekickMinAggregateInputType
    _max?: RekickMaxAggregateInputType
  }

  export type RekickGroupByOutputType = {
    id: string
    kick_id: string
    user_id: string
    comment: string | null
    created_at: Date
    updated_at: Date
    _count: RekickCountAggregateOutputType | null
    _min: RekickMinAggregateOutputType | null
    _max: RekickMaxAggregateOutputType | null
  }

  type GetRekickGroupByPayload<T extends RekickGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RekickGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RekickGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RekickGroupByOutputType[P]>
            : GetScalarType<T[P], RekickGroupByOutputType[P]>
        }
      >
    >


  export type RekickSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kick_id?: boolean
    user_id?: boolean
    comment?: boolean
    created_at?: boolean
    updated_at?: boolean
    kick?: boolean | KickDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rekick"]>

  export type RekickSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kick_id?: boolean
    user_id?: boolean
    comment?: boolean
    created_at?: boolean
    updated_at?: boolean
    kick?: boolean | KickDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rekick"]>

  export type RekickSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kick_id?: boolean
    user_id?: boolean
    comment?: boolean
    created_at?: boolean
    updated_at?: boolean
    kick?: boolean | KickDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rekick"]>

  export type RekickSelectScalar = {
    id?: boolean
    kick_id?: boolean
    user_id?: boolean
    comment?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type RekickOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kick_id" | "user_id" | "comment" | "created_at" | "updated_at", ExtArgs["result"]["rekick"]>
  export type RekickInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kick?: boolean | KickDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type RekickIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kick?: boolean | KickDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type RekickIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kick?: boolean | KickDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $RekickPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Rekick"
    objects: {
      kick: Prisma.$KickPayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      kick_id: string
      user_id: string
      comment: string | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["rekick"]>
    composites: {}
  }

  type RekickGetPayload<S extends boolean | null | undefined | RekickDefaultArgs> = $Result.GetResult<Prisma.$RekickPayload, S>

  type RekickCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RekickFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RekickCountAggregateInputType | true
    }

  export interface RekickDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Rekick'], meta: { name: 'Rekick' } }
    /**
     * Find zero or one Rekick that matches the filter.
     * @param {RekickFindUniqueArgs} args - Arguments to find a Rekick
     * @example
     * // Get one Rekick
     * const rekick = await prisma.rekick.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RekickFindUniqueArgs>(args: SelectSubset<T, RekickFindUniqueArgs<ExtArgs>>): Prisma__RekickClient<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Rekick that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RekickFindUniqueOrThrowArgs} args - Arguments to find a Rekick
     * @example
     * // Get one Rekick
     * const rekick = await prisma.rekick.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RekickFindUniqueOrThrowArgs>(args: SelectSubset<T, RekickFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RekickClient<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rekick that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RekickFindFirstArgs} args - Arguments to find a Rekick
     * @example
     * // Get one Rekick
     * const rekick = await prisma.rekick.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RekickFindFirstArgs>(args?: SelectSubset<T, RekickFindFirstArgs<ExtArgs>>): Prisma__RekickClient<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rekick that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RekickFindFirstOrThrowArgs} args - Arguments to find a Rekick
     * @example
     * // Get one Rekick
     * const rekick = await prisma.rekick.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RekickFindFirstOrThrowArgs>(args?: SelectSubset<T, RekickFindFirstOrThrowArgs<ExtArgs>>): Prisma__RekickClient<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Rekicks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RekickFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rekicks
     * const rekicks = await prisma.rekick.findMany()
     * 
     * // Get first 10 Rekicks
     * const rekicks = await prisma.rekick.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rekickWithIdOnly = await prisma.rekick.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RekickFindManyArgs>(args?: SelectSubset<T, RekickFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Rekick.
     * @param {RekickCreateArgs} args - Arguments to create a Rekick.
     * @example
     * // Create one Rekick
     * const Rekick = await prisma.rekick.create({
     *   data: {
     *     // ... data to create a Rekick
     *   }
     * })
     * 
     */
    create<T extends RekickCreateArgs>(args: SelectSubset<T, RekickCreateArgs<ExtArgs>>): Prisma__RekickClient<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Rekicks.
     * @param {RekickCreateManyArgs} args - Arguments to create many Rekicks.
     * @example
     * // Create many Rekicks
     * const rekick = await prisma.rekick.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RekickCreateManyArgs>(args?: SelectSubset<T, RekickCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Rekicks and returns the data saved in the database.
     * @param {RekickCreateManyAndReturnArgs} args - Arguments to create many Rekicks.
     * @example
     * // Create many Rekicks
     * const rekick = await prisma.rekick.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Rekicks and only return the `id`
     * const rekickWithIdOnly = await prisma.rekick.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RekickCreateManyAndReturnArgs>(args?: SelectSubset<T, RekickCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Rekick.
     * @param {RekickDeleteArgs} args - Arguments to delete one Rekick.
     * @example
     * // Delete one Rekick
     * const Rekick = await prisma.rekick.delete({
     *   where: {
     *     // ... filter to delete one Rekick
     *   }
     * })
     * 
     */
    delete<T extends RekickDeleteArgs>(args: SelectSubset<T, RekickDeleteArgs<ExtArgs>>): Prisma__RekickClient<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Rekick.
     * @param {RekickUpdateArgs} args - Arguments to update one Rekick.
     * @example
     * // Update one Rekick
     * const rekick = await prisma.rekick.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RekickUpdateArgs>(args: SelectSubset<T, RekickUpdateArgs<ExtArgs>>): Prisma__RekickClient<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Rekicks.
     * @param {RekickDeleteManyArgs} args - Arguments to filter Rekicks to delete.
     * @example
     * // Delete a few Rekicks
     * const { count } = await prisma.rekick.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RekickDeleteManyArgs>(args?: SelectSubset<T, RekickDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rekicks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RekickUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rekicks
     * const rekick = await prisma.rekick.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RekickUpdateManyArgs>(args: SelectSubset<T, RekickUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rekicks and returns the data updated in the database.
     * @param {RekickUpdateManyAndReturnArgs} args - Arguments to update many Rekicks.
     * @example
     * // Update many Rekicks
     * const rekick = await prisma.rekick.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Rekicks and only return the `id`
     * const rekickWithIdOnly = await prisma.rekick.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RekickUpdateManyAndReturnArgs>(args: SelectSubset<T, RekickUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Rekick.
     * @param {RekickUpsertArgs} args - Arguments to update or create a Rekick.
     * @example
     * // Update or create a Rekick
     * const rekick = await prisma.rekick.upsert({
     *   create: {
     *     // ... data to create a Rekick
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Rekick we want to update
     *   }
     * })
     */
    upsert<T extends RekickUpsertArgs>(args: SelectSubset<T, RekickUpsertArgs<ExtArgs>>): Prisma__RekickClient<$Result.GetResult<Prisma.$RekickPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Rekicks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RekickCountArgs} args - Arguments to filter Rekicks to count.
     * @example
     * // Count the number of Rekicks
     * const count = await prisma.rekick.count({
     *   where: {
     *     // ... the filter for the Rekicks we want to count
     *   }
     * })
    **/
    count<T extends RekickCountArgs>(
      args?: Subset<T, RekickCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RekickCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Rekick.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RekickAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RekickAggregateArgs>(args: Subset<T, RekickAggregateArgs>): Prisma.PrismaPromise<GetRekickAggregateType<T>>

    /**
     * Group by Rekick.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RekickGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RekickGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RekickGroupByArgs['orderBy'] }
        : { orderBy?: RekickGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RekickGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRekickGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Rekick model
   */
  readonly fields: RekickFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Rekick.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RekickClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    kick<T extends KickDefaultArgs<ExtArgs> = {}>(args?: Subset<T, KickDefaultArgs<ExtArgs>>): Prisma__KickClient<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Rekick model
   */
  interface RekickFieldRefs {
    readonly id: FieldRef<"Rekick", 'String'>
    readonly kick_id: FieldRef<"Rekick", 'String'>
    readonly user_id: FieldRef<"Rekick", 'String'>
    readonly comment: FieldRef<"Rekick", 'String'>
    readonly created_at: FieldRef<"Rekick", 'DateTime'>
    readonly updated_at: FieldRef<"Rekick", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Rekick findUnique
   */
  export type RekickFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    /**
     * Filter, which Rekick to fetch.
     */
    where: RekickWhereUniqueInput
  }

  /**
   * Rekick findUniqueOrThrow
   */
  export type RekickFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    /**
     * Filter, which Rekick to fetch.
     */
    where: RekickWhereUniqueInput
  }

  /**
   * Rekick findFirst
   */
  export type RekickFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    /**
     * Filter, which Rekick to fetch.
     */
    where?: RekickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rekicks to fetch.
     */
    orderBy?: RekickOrderByWithRelationInput | RekickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rekicks.
     */
    cursor?: RekickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rekicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rekicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rekicks.
     */
    distinct?: RekickScalarFieldEnum | RekickScalarFieldEnum[]
  }

  /**
   * Rekick findFirstOrThrow
   */
  export type RekickFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    /**
     * Filter, which Rekick to fetch.
     */
    where?: RekickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rekicks to fetch.
     */
    orderBy?: RekickOrderByWithRelationInput | RekickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rekicks.
     */
    cursor?: RekickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rekicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rekicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rekicks.
     */
    distinct?: RekickScalarFieldEnum | RekickScalarFieldEnum[]
  }

  /**
   * Rekick findMany
   */
  export type RekickFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    /**
     * Filter, which Rekicks to fetch.
     */
    where?: RekickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rekicks to fetch.
     */
    orderBy?: RekickOrderByWithRelationInput | RekickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Rekicks.
     */
    cursor?: RekickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rekicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rekicks.
     */
    skip?: number
    distinct?: RekickScalarFieldEnum | RekickScalarFieldEnum[]
  }

  /**
   * Rekick create
   */
  export type RekickCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    /**
     * The data needed to create a Rekick.
     */
    data: XOR<RekickCreateInput, RekickUncheckedCreateInput>
  }

  /**
   * Rekick createMany
   */
  export type RekickCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Rekicks.
     */
    data: RekickCreateManyInput | RekickCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Rekick createManyAndReturn
   */
  export type RekickCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * The data used to create many Rekicks.
     */
    data: RekickCreateManyInput | RekickCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Rekick update
   */
  export type RekickUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    /**
     * The data needed to update a Rekick.
     */
    data: XOR<RekickUpdateInput, RekickUncheckedUpdateInput>
    /**
     * Choose, which Rekick to update.
     */
    where: RekickWhereUniqueInput
  }

  /**
   * Rekick updateMany
   */
  export type RekickUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Rekicks.
     */
    data: XOR<RekickUpdateManyMutationInput, RekickUncheckedUpdateManyInput>
    /**
     * Filter which Rekicks to update
     */
    where?: RekickWhereInput
    /**
     * Limit how many Rekicks to update.
     */
    limit?: number
  }

  /**
   * Rekick updateManyAndReturn
   */
  export type RekickUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * The data used to update Rekicks.
     */
    data: XOR<RekickUpdateManyMutationInput, RekickUncheckedUpdateManyInput>
    /**
     * Filter which Rekicks to update
     */
    where?: RekickWhereInput
    /**
     * Limit how many Rekicks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Rekick upsert
   */
  export type RekickUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    /**
     * The filter to search for the Rekick to update in case it exists.
     */
    where: RekickWhereUniqueInput
    /**
     * In case the Rekick found by the `where` argument doesn't exist, create a new Rekick with this data.
     */
    create: XOR<RekickCreateInput, RekickUncheckedCreateInput>
    /**
     * In case the Rekick was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RekickUpdateInput, RekickUncheckedUpdateInput>
  }

  /**
   * Rekick delete
   */
  export type RekickDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
    /**
     * Filter which Rekick to delete.
     */
    where: RekickWhereUniqueInput
  }

  /**
   * Rekick deleteMany
   */
  export type RekickDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Rekicks to delete
     */
    where?: RekickWhereInput
    /**
     * Limit how many Rekicks to delete.
     */
    limit?: number
  }

  /**
   * Rekick without action
   */
  export type RekickDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rekick
     */
    select?: RekickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rekick
     */
    omit?: RekickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RekickInclude<ExtArgs> | null
  }


  /**
   * Model Match
   */

  export type AggregateMatch = {
    _count: MatchCountAggregateOutputType | null
    _avg: MatchAvgAggregateOutputType | null
    _sum: MatchSumAggregateOutputType | null
    _min: MatchMinAggregateOutputType | null
    _max: MatchMaxAggregateOutputType | null
  }

  export type MatchAvgAggregateOutputType = {
    home_score: number | null
    away_score: number | null
  }

  export type MatchSumAggregateOutputType = {
    home_score: number | null
    away_score: number | null
  }

  export type MatchMinAggregateOutputType = {
    id: string | null
    external_id: string | null
    home_team_id: string | null
    away_team_id: string | null
    start_time: Date | null
    status: $Enums.MatchStatus | null
    home_score: number | null
    away_score: number | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type MatchMaxAggregateOutputType = {
    id: string | null
    external_id: string | null
    home_team_id: string | null
    away_team_id: string | null
    start_time: Date | null
    status: $Enums.MatchStatus | null
    home_score: number | null
    away_score: number | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type MatchCountAggregateOutputType = {
    id: number
    external_id: number
    home_team_id: number
    away_team_id: number
    start_time: number
    status: number
    home_score: number
    away_score: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type MatchAvgAggregateInputType = {
    home_score?: true
    away_score?: true
  }

  export type MatchSumAggregateInputType = {
    home_score?: true
    away_score?: true
  }

  export type MatchMinAggregateInputType = {
    id?: true
    external_id?: true
    home_team_id?: true
    away_team_id?: true
    start_time?: true
    status?: true
    home_score?: true
    away_score?: true
    created_at?: true
    updated_at?: true
  }

  export type MatchMaxAggregateInputType = {
    id?: true
    external_id?: true
    home_team_id?: true
    away_team_id?: true
    start_time?: true
    status?: true
    home_score?: true
    away_score?: true
    created_at?: true
    updated_at?: true
  }

  export type MatchCountAggregateInputType = {
    id?: true
    external_id?: true
    home_team_id?: true
    away_team_id?: true
    start_time?: true
    status?: true
    home_score?: true
    away_score?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type MatchAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Match to aggregate.
     */
    where?: MatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Matches to fetch.
     */
    orderBy?: MatchOrderByWithRelationInput | MatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Matches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Matches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Matches
    **/
    _count?: true | MatchCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MatchAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MatchSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MatchMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MatchMaxAggregateInputType
  }

  export type GetMatchAggregateType<T extends MatchAggregateArgs> = {
        [P in keyof T & keyof AggregateMatch]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMatch[P]>
      : GetScalarType<T[P], AggregateMatch[P]>
  }




  export type MatchGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MatchWhereInput
    orderBy?: MatchOrderByWithAggregationInput | MatchOrderByWithAggregationInput[]
    by: MatchScalarFieldEnum[] | MatchScalarFieldEnum
    having?: MatchScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MatchCountAggregateInputType | true
    _avg?: MatchAvgAggregateInputType
    _sum?: MatchSumAggregateInputType
    _min?: MatchMinAggregateInputType
    _max?: MatchMaxAggregateInputType
  }

  export type MatchGroupByOutputType = {
    id: string
    external_id: string | null
    home_team_id: string
    away_team_id: string
    start_time: Date
    status: $Enums.MatchStatus
    home_score: number | null
    away_score: number | null
    created_at: Date
    updated_at: Date
    _count: MatchCountAggregateOutputType | null
    _avg: MatchAvgAggregateOutputType | null
    _sum: MatchSumAggregateOutputType | null
    _min: MatchMinAggregateOutputType | null
    _max: MatchMaxAggregateOutputType | null
  }

  type GetMatchGroupByPayload<T extends MatchGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MatchGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MatchGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MatchGroupByOutputType[P]>
            : GetScalarType<T[P], MatchGroupByOutputType[P]>
        }
      >
    >


  export type MatchSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    external_id?: boolean
    home_team_id?: boolean
    away_team_id?: boolean
    start_time?: boolean
    status?: boolean
    home_score?: boolean
    away_score?: boolean
    created_at?: boolean
    updated_at?: boolean
    home_team?: boolean | TeamDefaultArgs<ExtArgs>
    away_team?: boolean | TeamDefaultArgs<ExtArgs>
    predictions?: boolean | Match$predictionsArgs<ExtArgs>
    kicks?: boolean | Match$kicksArgs<ExtArgs>
    _count?: boolean | MatchCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["match"]>

  export type MatchSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    external_id?: boolean
    home_team_id?: boolean
    away_team_id?: boolean
    start_time?: boolean
    status?: boolean
    home_score?: boolean
    away_score?: boolean
    created_at?: boolean
    updated_at?: boolean
    home_team?: boolean | TeamDefaultArgs<ExtArgs>
    away_team?: boolean | TeamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["match"]>

  export type MatchSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    external_id?: boolean
    home_team_id?: boolean
    away_team_id?: boolean
    start_time?: boolean
    status?: boolean
    home_score?: boolean
    away_score?: boolean
    created_at?: boolean
    updated_at?: boolean
    home_team?: boolean | TeamDefaultArgs<ExtArgs>
    away_team?: boolean | TeamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["match"]>

  export type MatchSelectScalar = {
    id?: boolean
    external_id?: boolean
    home_team_id?: boolean
    away_team_id?: boolean
    start_time?: boolean
    status?: boolean
    home_score?: boolean
    away_score?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type MatchOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "external_id" | "home_team_id" | "away_team_id" | "start_time" | "status" | "home_score" | "away_score" | "created_at" | "updated_at", ExtArgs["result"]["match"]>
  export type MatchInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    home_team?: boolean | TeamDefaultArgs<ExtArgs>
    away_team?: boolean | TeamDefaultArgs<ExtArgs>
    predictions?: boolean | Match$predictionsArgs<ExtArgs>
    kicks?: boolean | Match$kicksArgs<ExtArgs>
    _count?: boolean | MatchCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MatchIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    home_team?: boolean | TeamDefaultArgs<ExtArgs>
    away_team?: boolean | TeamDefaultArgs<ExtArgs>
  }
  export type MatchIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    home_team?: boolean | TeamDefaultArgs<ExtArgs>
    away_team?: boolean | TeamDefaultArgs<ExtArgs>
  }

  export type $MatchPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Match"
    objects: {
      home_team: Prisma.$TeamPayload<ExtArgs>
      away_team: Prisma.$TeamPayload<ExtArgs>
      predictions: Prisma.$PredictionPayload<ExtArgs>[]
      kicks: Prisma.$KickPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      external_id: string | null
      home_team_id: string
      away_team_id: string
      start_time: Date
      status: $Enums.MatchStatus
      home_score: number | null
      away_score: number | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["match"]>
    composites: {}
  }

  type MatchGetPayload<S extends boolean | null | undefined | MatchDefaultArgs> = $Result.GetResult<Prisma.$MatchPayload, S>

  type MatchCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MatchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MatchCountAggregateInputType | true
    }

  export interface MatchDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Match'], meta: { name: 'Match' } }
    /**
     * Find zero or one Match that matches the filter.
     * @param {MatchFindUniqueArgs} args - Arguments to find a Match
     * @example
     * // Get one Match
     * const match = await prisma.match.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MatchFindUniqueArgs>(args: SelectSubset<T, MatchFindUniqueArgs<ExtArgs>>): Prisma__MatchClient<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Match that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MatchFindUniqueOrThrowArgs} args - Arguments to find a Match
     * @example
     * // Get one Match
     * const match = await prisma.match.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MatchFindUniqueOrThrowArgs>(args: SelectSubset<T, MatchFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MatchClient<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Match that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatchFindFirstArgs} args - Arguments to find a Match
     * @example
     * // Get one Match
     * const match = await prisma.match.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MatchFindFirstArgs>(args?: SelectSubset<T, MatchFindFirstArgs<ExtArgs>>): Prisma__MatchClient<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Match that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatchFindFirstOrThrowArgs} args - Arguments to find a Match
     * @example
     * // Get one Match
     * const match = await prisma.match.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MatchFindFirstOrThrowArgs>(args?: SelectSubset<T, MatchFindFirstOrThrowArgs<ExtArgs>>): Prisma__MatchClient<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Matches that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatchFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Matches
     * const matches = await prisma.match.findMany()
     * 
     * // Get first 10 Matches
     * const matches = await prisma.match.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const matchWithIdOnly = await prisma.match.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MatchFindManyArgs>(args?: SelectSubset<T, MatchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Match.
     * @param {MatchCreateArgs} args - Arguments to create a Match.
     * @example
     * // Create one Match
     * const Match = await prisma.match.create({
     *   data: {
     *     // ... data to create a Match
     *   }
     * })
     * 
     */
    create<T extends MatchCreateArgs>(args: SelectSubset<T, MatchCreateArgs<ExtArgs>>): Prisma__MatchClient<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Matches.
     * @param {MatchCreateManyArgs} args - Arguments to create many Matches.
     * @example
     * // Create many Matches
     * const match = await prisma.match.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MatchCreateManyArgs>(args?: SelectSubset<T, MatchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Matches and returns the data saved in the database.
     * @param {MatchCreateManyAndReturnArgs} args - Arguments to create many Matches.
     * @example
     * // Create many Matches
     * const match = await prisma.match.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Matches and only return the `id`
     * const matchWithIdOnly = await prisma.match.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MatchCreateManyAndReturnArgs>(args?: SelectSubset<T, MatchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Match.
     * @param {MatchDeleteArgs} args - Arguments to delete one Match.
     * @example
     * // Delete one Match
     * const Match = await prisma.match.delete({
     *   where: {
     *     // ... filter to delete one Match
     *   }
     * })
     * 
     */
    delete<T extends MatchDeleteArgs>(args: SelectSubset<T, MatchDeleteArgs<ExtArgs>>): Prisma__MatchClient<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Match.
     * @param {MatchUpdateArgs} args - Arguments to update one Match.
     * @example
     * // Update one Match
     * const match = await prisma.match.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MatchUpdateArgs>(args: SelectSubset<T, MatchUpdateArgs<ExtArgs>>): Prisma__MatchClient<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Matches.
     * @param {MatchDeleteManyArgs} args - Arguments to filter Matches to delete.
     * @example
     * // Delete a few Matches
     * const { count } = await prisma.match.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MatchDeleteManyArgs>(args?: SelectSubset<T, MatchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Matches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatchUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Matches
     * const match = await prisma.match.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MatchUpdateManyArgs>(args: SelectSubset<T, MatchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Matches and returns the data updated in the database.
     * @param {MatchUpdateManyAndReturnArgs} args - Arguments to update many Matches.
     * @example
     * // Update many Matches
     * const match = await prisma.match.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Matches and only return the `id`
     * const matchWithIdOnly = await prisma.match.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MatchUpdateManyAndReturnArgs>(args: SelectSubset<T, MatchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Match.
     * @param {MatchUpsertArgs} args - Arguments to update or create a Match.
     * @example
     * // Update or create a Match
     * const match = await prisma.match.upsert({
     *   create: {
     *     // ... data to create a Match
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Match we want to update
     *   }
     * })
     */
    upsert<T extends MatchUpsertArgs>(args: SelectSubset<T, MatchUpsertArgs<ExtArgs>>): Prisma__MatchClient<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Matches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatchCountArgs} args - Arguments to filter Matches to count.
     * @example
     * // Count the number of Matches
     * const count = await prisma.match.count({
     *   where: {
     *     // ... the filter for the Matches we want to count
     *   }
     * })
    **/
    count<T extends MatchCountArgs>(
      args?: Subset<T, MatchCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MatchCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Match.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatchAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MatchAggregateArgs>(args: Subset<T, MatchAggregateArgs>): Prisma.PrismaPromise<GetMatchAggregateType<T>>

    /**
     * Group by Match.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatchGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MatchGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MatchGroupByArgs['orderBy'] }
        : { orderBy?: MatchGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MatchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMatchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Match model
   */
  readonly fields: MatchFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Match.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MatchClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    home_team<T extends TeamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TeamDefaultArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    away_team<T extends TeamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TeamDefaultArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    predictions<T extends Match$predictionsArgs<ExtArgs> = {}>(args?: Subset<T, Match$predictionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    kicks<T extends Match$kicksArgs<ExtArgs> = {}>(args?: Subset<T, Match$kicksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Match model
   */
  interface MatchFieldRefs {
    readonly id: FieldRef<"Match", 'String'>
    readonly external_id: FieldRef<"Match", 'String'>
    readonly home_team_id: FieldRef<"Match", 'String'>
    readonly away_team_id: FieldRef<"Match", 'String'>
    readonly start_time: FieldRef<"Match", 'DateTime'>
    readonly status: FieldRef<"Match", 'MatchStatus'>
    readonly home_score: FieldRef<"Match", 'Int'>
    readonly away_score: FieldRef<"Match", 'Int'>
    readonly created_at: FieldRef<"Match", 'DateTime'>
    readonly updated_at: FieldRef<"Match", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Match findUnique
   */
  export type MatchFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    /**
     * Filter, which Match to fetch.
     */
    where: MatchWhereUniqueInput
  }

  /**
   * Match findUniqueOrThrow
   */
  export type MatchFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    /**
     * Filter, which Match to fetch.
     */
    where: MatchWhereUniqueInput
  }

  /**
   * Match findFirst
   */
  export type MatchFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    /**
     * Filter, which Match to fetch.
     */
    where?: MatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Matches to fetch.
     */
    orderBy?: MatchOrderByWithRelationInput | MatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Matches.
     */
    cursor?: MatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Matches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Matches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Matches.
     */
    distinct?: MatchScalarFieldEnum | MatchScalarFieldEnum[]
  }

  /**
   * Match findFirstOrThrow
   */
  export type MatchFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    /**
     * Filter, which Match to fetch.
     */
    where?: MatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Matches to fetch.
     */
    orderBy?: MatchOrderByWithRelationInput | MatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Matches.
     */
    cursor?: MatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Matches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Matches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Matches.
     */
    distinct?: MatchScalarFieldEnum | MatchScalarFieldEnum[]
  }

  /**
   * Match findMany
   */
  export type MatchFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    /**
     * Filter, which Matches to fetch.
     */
    where?: MatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Matches to fetch.
     */
    orderBy?: MatchOrderByWithRelationInput | MatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Matches.
     */
    cursor?: MatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Matches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Matches.
     */
    skip?: number
    distinct?: MatchScalarFieldEnum | MatchScalarFieldEnum[]
  }

  /**
   * Match create
   */
  export type MatchCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    /**
     * The data needed to create a Match.
     */
    data: XOR<MatchCreateInput, MatchUncheckedCreateInput>
  }

  /**
   * Match createMany
   */
  export type MatchCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Matches.
     */
    data: MatchCreateManyInput | MatchCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Match createManyAndReturn
   */
  export type MatchCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * The data used to create many Matches.
     */
    data: MatchCreateManyInput | MatchCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Match update
   */
  export type MatchUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    /**
     * The data needed to update a Match.
     */
    data: XOR<MatchUpdateInput, MatchUncheckedUpdateInput>
    /**
     * Choose, which Match to update.
     */
    where: MatchWhereUniqueInput
  }

  /**
   * Match updateMany
   */
  export type MatchUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Matches.
     */
    data: XOR<MatchUpdateManyMutationInput, MatchUncheckedUpdateManyInput>
    /**
     * Filter which Matches to update
     */
    where?: MatchWhereInput
    /**
     * Limit how many Matches to update.
     */
    limit?: number
  }

  /**
   * Match updateManyAndReturn
   */
  export type MatchUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * The data used to update Matches.
     */
    data: XOR<MatchUpdateManyMutationInput, MatchUncheckedUpdateManyInput>
    /**
     * Filter which Matches to update
     */
    where?: MatchWhereInput
    /**
     * Limit how many Matches to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Match upsert
   */
  export type MatchUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    /**
     * The filter to search for the Match to update in case it exists.
     */
    where: MatchWhereUniqueInput
    /**
     * In case the Match found by the `where` argument doesn't exist, create a new Match with this data.
     */
    create: XOR<MatchCreateInput, MatchUncheckedCreateInput>
    /**
     * In case the Match was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MatchUpdateInput, MatchUncheckedUpdateInput>
  }

  /**
   * Match delete
   */
  export type MatchDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    /**
     * Filter which Match to delete.
     */
    where: MatchWhereUniqueInput
  }

  /**
   * Match deleteMany
   */
  export type MatchDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Matches to delete
     */
    where?: MatchWhereInput
    /**
     * Limit how many Matches to delete.
     */
    limit?: number
  }

  /**
   * Match.predictions
   */
  export type Match$predictionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    where?: PredictionWhereInput
    orderBy?: PredictionOrderByWithRelationInput | PredictionOrderByWithRelationInput[]
    cursor?: PredictionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PredictionScalarFieldEnum | PredictionScalarFieldEnum[]
  }

  /**
   * Match.kicks
   */
  export type Match$kicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kick
     */
    select?: KickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kick
     */
    omit?: KickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KickInclude<ExtArgs> | null
    where?: KickWhereInput
    orderBy?: KickOrderByWithRelationInput | KickOrderByWithRelationInput[]
    cursor?: KickWhereUniqueInput
    take?: number
    skip?: number
    distinct?: KickScalarFieldEnum | KickScalarFieldEnum[]
  }

  /**
   * Match without action
   */
  export type MatchDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
  }


  /**
   * Model Team
   */

  export type AggregateTeam = {
    _count: TeamCountAggregateOutputType | null
    _min: TeamMinAggregateOutputType | null
    _max: TeamMaxAggregateOutputType | null
  }

  export type TeamMinAggregateOutputType = {
    id: string | null
    name: string | null
    logo_url: string | null
    external_id: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type TeamMaxAggregateOutputType = {
    id: string | null
    name: string | null
    logo_url: string | null
    external_id: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type TeamCountAggregateOutputType = {
    id: number
    name: number
    logo_url: number
    external_id: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type TeamMinAggregateInputType = {
    id?: true
    name?: true
    logo_url?: true
    external_id?: true
    created_at?: true
    updated_at?: true
  }

  export type TeamMaxAggregateInputType = {
    id?: true
    name?: true
    logo_url?: true
    external_id?: true
    created_at?: true
    updated_at?: true
  }

  export type TeamCountAggregateInputType = {
    id?: true
    name?: true
    logo_url?: true
    external_id?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type TeamAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Team to aggregate.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Teams
    **/
    _count?: true | TeamCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TeamMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TeamMaxAggregateInputType
  }

  export type GetTeamAggregateType<T extends TeamAggregateArgs> = {
        [P in keyof T & keyof AggregateTeam]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTeam[P]>
      : GetScalarType<T[P], AggregateTeam[P]>
  }




  export type TeamGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamWhereInput
    orderBy?: TeamOrderByWithAggregationInput | TeamOrderByWithAggregationInput[]
    by: TeamScalarFieldEnum[] | TeamScalarFieldEnum
    having?: TeamScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TeamCountAggregateInputType | true
    _min?: TeamMinAggregateInputType
    _max?: TeamMaxAggregateInputType
  }

  export type TeamGroupByOutputType = {
    id: string
    name: string
    logo_url: string | null
    external_id: string | null
    created_at: Date
    updated_at: Date
    _count: TeamCountAggregateOutputType | null
    _min: TeamMinAggregateOutputType | null
    _max: TeamMaxAggregateOutputType | null
  }

  type GetTeamGroupByPayload<T extends TeamGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TeamGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TeamGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TeamGroupByOutputType[P]>
            : GetScalarType<T[P], TeamGroupByOutputType[P]>
        }
      >
    >


  export type TeamSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    logo_url?: boolean
    external_id?: boolean
    created_at?: boolean
    updated_at?: boolean
    home_matches?: boolean | Team$home_matchesArgs<ExtArgs>
    away_matches?: boolean | Team$away_matchesArgs<ExtArgs>
    fans?: boolean | Team$fansArgs<ExtArgs>
    _count?: boolean | TeamCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["team"]>

  export type TeamSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    logo_url?: boolean
    external_id?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["team"]>

  export type TeamSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    logo_url?: boolean
    external_id?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["team"]>

  export type TeamSelectScalar = {
    id?: boolean
    name?: boolean
    logo_url?: boolean
    external_id?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type TeamOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "logo_url" | "external_id" | "created_at" | "updated_at", ExtArgs["result"]["team"]>
  export type TeamInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    home_matches?: boolean | Team$home_matchesArgs<ExtArgs>
    away_matches?: boolean | Team$away_matchesArgs<ExtArgs>
    fans?: boolean | Team$fansArgs<ExtArgs>
    _count?: boolean | TeamCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TeamIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TeamIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TeamPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Team"
    objects: {
      home_matches: Prisma.$MatchPayload<ExtArgs>[]
      away_matches: Prisma.$MatchPayload<ExtArgs>[]
      fans: Prisma.$TeamUserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      logo_url: string | null
      external_id: string | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["team"]>
    composites: {}
  }

  type TeamGetPayload<S extends boolean | null | undefined | TeamDefaultArgs> = $Result.GetResult<Prisma.$TeamPayload, S>

  type TeamCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TeamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TeamCountAggregateInputType | true
    }

  export interface TeamDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Team'], meta: { name: 'Team' } }
    /**
     * Find zero or one Team that matches the filter.
     * @param {TeamFindUniqueArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeamFindUniqueArgs>(args: SelectSubset<T, TeamFindUniqueArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Team that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeamFindUniqueOrThrowArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeamFindUniqueOrThrowArgs>(args: SelectSubset<T, TeamFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Team that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindFirstArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeamFindFirstArgs>(args?: SelectSubset<T, TeamFindFirstArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Team that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindFirstOrThrowArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeamFindFirstOrThrowArgs>(args?: SelectSubset<T, TeamFindFirstOrThrowArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Teams that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Teams
     * const teams = await prisma.team.findMany()
     * 
     * // Get first 10 Teams
     * const teams = await prisma.team.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const teamWithIdOnly = await prisma.team.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TeamFindManyArgs>(args?: SelectSubset<T, TeamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Team.
     * @param {TeamCreateArgs} args - Arguments to create a Team.
     * @example
     * // Create one Team
     * const Team = await prisma.team.create({
     *   data: {
     *     // ... data to create a Team
     *   }
     * })
     * 
     */
    create<T extends TeamCreateArgs>(args: SelectSubset<T, TeamCreateArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Teams.
     * @param {TeamCreateManyArgs} args - Arguments to create many Teams.
     * @example
     * // Create many Teams
     * const team = await prisma.team.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TeamCreateManyArgs>(args?: SelectSubset<T, TeamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Teams and returns the data saved in the database.
     * @param {TeamCreateManyAndReturnArgs} args - Arguments to create many Teams.
     * @example
     * // Create many Teams
     * const team = await prisma.team.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Teams and only return the `id`
     * const teamWithIdOnly = await prisma.team.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TeamCreateManyAndReturnArgs>(args?: SelectSubset<T, TeamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Team.
     * @param {TeamDeleteArgs} args - Arguments to delete one Team.
     * @example
     * // Delete one Team
     * const Team = await prisma.team.delete({
     *   where: {
     *     // ... filter to delete one Team
     *   }
     * })
     * 
     */
    delete<T extends TeamDeleteArgs>(args: SelectSubset<T, TeamDeleteArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Team.
     * @param {TeamUpdateArgs} args - Arguments to update one Team.
     * @example
     * // Update one Team
     * const team = await prisma.team.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TeamUpdateArgs>(args: SelectSubset<T, TeamUpdateArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Teams.
     * @param {TeamDeleteManyArgs} args - Arguments to filter Teams to delete.
     * @example
     * // Delete a few Teams
     * const { count } = await prisma.team.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TeamDeleteManyArgs>(args?: SelectSubset<T, TeamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Teams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Teams
     * const team = await prisma.team.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TeamUpdateManyArgs>(args: SelectSubset<T, TeamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Teams and returns the data updated in the database.
     * @param {TeamUpdateManyAndReturnArgs} args - Arguments to update many Teams.
     * @example
     * // Update many Teams
     * const team = await prisma.team.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Teams and only return the `id`
     * const teamWithIdOnly = await prisma.team.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TeamUpdateManyAndReturnArgs>(args: SelectSubset<T, TeamUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Team.
     * @param {TeamUpsertArgs} args - Arguments to update or create a Team.
     * @example
     * // Update or create a Team
     * const team = await prisma.team.upsert({
     *   create: {
     *     // ... data to create a Team
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Team we want to update
     *   }
     * })
     */
    upsert<T extends TeamUpsertArgs>(args: SelectSubset<T, TeamUpsertArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Teams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamCountArgs} args - Arguments to filter Teams to count.
     * @example
     * // Count the number of Teams
     * const count = await prisma.team.count({
     *   where: {
     *     // ... the filter for the Teams we want to count
     *   }
     * })
    **/
    count<T extends TeamCountArgs>(
      args?: Subset<T, TeamCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TeamCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Team.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TeamAggregateArgs>(args: Subset<T, TeamAggregateArgs>): Prisma.PrismaPromise<GetTeamAggregateType<T>>

    /**
     * Group by Team.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TeamGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TeamGroupByArgs['orderBy'] }
        : { orderBy?: TeamGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TeamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Team model
   */
  readonly fields: TeamFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Team.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TeamClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    home_matches<T extends Team$home_matchesArgs<ExtArgs> = {}>(args?: Subset<T, Team$home_matchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    away_matches<T extends Team$away_matchesArgs<ExtArgs> = {}>(args?: Subset<T, Team$away_matchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    fans<T extends Team$fansArgs<ExtArgs> = {}>(args?: Subset<T, Team$fansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Team model
   */
  interface TeamFieldRefs {
    readonly id: FieldRef<"Team", 'String'>
    readonly name: FieldRef<"Team", 'String'>
    readonly logo_url: FieldRef<"Team", 'String'>
    readonly external_id: FieldRef<"Team", 'String'>
    readonly created_at: FieldRef<"Team", 'DateTime'>
    readonly updated_at: FieldRef<"Team", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Team findUnique
   */
  export type TeamFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team findUniqueOrThrow
   */
  export type TeamFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team findFirst
   */
  export type TeamFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Teams.
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Teams.
     */
    distinct?: TeamScalarFieldEnum | TeamScalarFieldEnum[]
  }

  /**
   * Team findFirstOrThrow
   */
  export type TeamFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Teams.
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Teams.
     */
    distinct?: TeamScalarFieldEnum | TeamScalarFieldEnum[]
  }

  /**
   * Team findMany
   */
  export type TeamFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Teams to fetch.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Teams.
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    distinct?: TeamScalarFieldEnum | TeamScalarFieldEnum[]
  }

  /**
   * Team create
   */
  export type TeamCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * The data needed to create a Team.
     */
    data: XOR<TeamCreateInput, TeamUncheckedCreateInput>
  }

  /**
   * Team createMany
   */
  export type TeamCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Teams.
     */
    data: TeamCreateManyInput | TeamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Team createManyAndReturn
   */
  export type TeamCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * The data used to create many Teams.
     */
    data: TeamCreateManyInput | TeamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Team update
   */
  export type TeamUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * The data needed to update a Team.
     */
    data: XOR<TeamUpdateInput, TeamUncheckedUpdateInput>
    /**
     * Choose, which Team to update.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team updateMany
   */
  export type TeamUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Teams.
     */
    data: XOR<TeamUpdateManyMutationInput, TeamUncheckedUpdateManyInput>
    /**
     * Filter which Teams to update
     */
    where?: TeamWhereInput
    /**
     * Limit how many Teams to update.
     */
    limit?: number
  }

  /**
   * Team updateManyAndReturn
   */
  export type TeamUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * The data used to update Teams.
     */
    data: XOR<TeamUpdateManyMutationInput, TeamUncheckedUpdateManyInput>
    /**
     * Filter which Teams to update
     */
    where?: TeamWhereInput
    /**
     * Limit how many Teams to update.
     */
    limit?: number
  }

  /**
   * Team upsert
   */
  export type TeamUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * The filter to search for the Team to update in case it exists.
     */
    where: TeamWhereUniqueInput
    /**
     * In case the Team found by the `where` argument doesn't exist, create a new Team with this data.
     */
    create: XOR<TeamCreateInput, TeamUncheckedCreateInput>
    /**
     * In case the Team was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TeamUpdateInput, TeamUncheckedUpdateInput>
  }

  /**
   * Team delete
   */
  export type TeamDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter which Team to delete.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team deleteMany
   */
  export type TeamDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Teams to delete
     */
    where?: TeamWhereInput
    /**
     * Limit how many Teams to delete.
     */
    limit?: number
  }

  /**
   * Team.home_matches
   */
  export type Team$home_matchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    where?: MatchWhereInput
    orderBy?: MatchOrderByWithRelationInput | MatchOrderByWithRelationInput[]
    cursor?: MatchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MatchScalarFieldEnum | MatchScalarFieldEnum[]
  }

  /**
   * Team.away_matches
   */
  export type Team$away_matchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Match
     */
    select?: MatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Match
     */
    omit?: MatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatchInclude<ExtArgs> | null
    where?: MatchWhereInput
    orderBy?: MatchOrderByWithRelationInput | MatchOrderByWithRelationInput[]
    cursor?: MatchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MatchScalarFieldEnum | MatchScalarFieldEnum[]
  }

  /**
   * Team.fans
   */
  export type Team$fansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    where?: TeamUserWhereInput
    orderBy?: TeamUserOrderByWithRelationInput | TeamUserOrderByWithRelationInput[]
    cursor?: TeamUserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TeamUserScalarFieldEnum | TeamUserScalarFieldEnum[]
  }

  /**
   * Team without action
   */
  export type TeamDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
  }


  /**
   * Model TeamUser
   */

  export type AggregateTeamUser = {
    _count: TeamUserCountAggregateOutputType | null
    _min: TeamUserMinAggregateOutputType | null
    _max: TeamUserMaxAggregateOutputType | null
  }

  export type TeamUserMinAggregateOutputType = {
    team_id: string | null
    user_id: string | null
    created_at: Date | null
  }

  export type TeamUserMaxAggregateOutputType = {
    team_id: string | null
    user_id: string | null
    created_at: Date | null
  }

  export type TeamUserCountAggregateOutputType = {
    team_id: number
    user_id: number
    created_at: number
    _all: number
  }


  export type TeamUserMinAggregateInputType = {
    team_id?: true
    user_id?: true
    created_at?: true
  }

  export type TeamUserMaxAggregateInputType = {
    team_id?: true
    user_id?: true
    created_at?: true
  }

  export type TeamUserCountAggregateInputType = {
    team_id?: true
    user_id?: true
    created_at?: true
    _all?: true
  }

  export type TeamUserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TeamUser to aggregate.
     */
    where?: TeamUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamUsers to fetch.
     */
    orderBy?: TeamUserOrderByWithRelationInput | TeamUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TeamUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TeamUsers
    **/
    _count?: true | TeamUserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TeamUserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TeamUserMaxAggregateInputType
  }

  export type GetTeamUserAggregateType<T extends TeamUserAggregateArgs> = {
        [P in keyof T & keyof AggregateTeamUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTeamUser[P]>
      : GetScalarType<T[P], AggregateTeamUser[P]>
  }




  export type TeamUserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamUserWhereInput
    orderBy?: TeamUserOrderByWithAggregationInput | TeamUserOrderByWithAggregationInput[]
    by: TeamUserScalarFieldEnum[] | TeamUserScalarFieldEnum
    having?: TeamUserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TeamUserCountAggregateInputType | true
    _min?: TeamUserMinAggregateInputType
    _max?: TeamUserMaxAggregateInputType
  }

  export type TeamUserGroupByOutputType = {
    team_id: string
    user_id: string
    created_at: Date
    _count: TeamUserCountAggregateOutputType | null
    _min: TeamUserMinAggregateOutputType | null
    _max: TeamUserMaxAggregateOutputType | null
  }

  type GetTeamUserGroupByPayload<T extends TeamUserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TeamUserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TeamUserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TeamUserGroupByOutputType[P]>
            : GetScalarType<T[P], TeamUserGroupByOutputType[P]>
        }
      >
    >


  export type TeamUserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    team_id?: boolean
    user_id?: boolean
    created_at?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teamUser"]>

  export type TeamUserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    team_id?: boolean
    user_id?: boolean
    created_at?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teamUser"]>

  export type TeamUserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    team_id?: boolean
    user_id?: boolean
    created_at?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teamUser"]>

  export type TeamUserSelectScalar = {
    team_id?: boolean
    user_id?: boolean
    created_at?: boolean
  }

  export type TeamUserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"team_id" | "user_id" | "created_at", ExtArgs["result"]["teamUser"]>
  export type TeamUserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type TeamUserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type TeamUserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $TeamUserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TeamUser"
    objects: {
      team: Prisma.$TeamPayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      team_id: string
      user_id: string
      created_at: Date
    }, ExtArgs["result"]["teamUser"]>
    composites: {}
  }

  type TeamUserGetPayload<S extends boolean | null | undefined | TeamUserDefaultArgs> = $Result.GetResult<Prisma.$TeamUserPayload, S>

  type TeamUserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TeamUserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TeamUserCountAggregateInputType | true
    }

  export interface TeamUserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TeamUser'], meta: { name: 'TeamUser' } }
    /**
     * Find zero or one TeamUser that matches the filter.
     * @param {TeamUserFindUniqueArgs} args - Arguments to find a TeamUser
     * @example
     * // Get one TeamUser
     * const teamUser = await prisma.teamUser.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeamUserFindUniqueArgs>(args: SelectSubset<T, TeamUserFindUniqueArgs<ExtArgs>>): Prisma__TeamUserClient<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TeamUser that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeamUserFindUniqueOrThrowArgs} args - Arguments to find a TeamUser
     * @example
     * // Get one TeamUser
     * const teamUser = await prisma.teamUser.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeamUserFindUniqueOrThrowArgs>(args: SelectSubset<T, TeamUserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TeamUserClient<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TeamUser that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUserFindFirstArgs} args - Arguments to find a TeamUser
     * @example
     * // Get one TeamUser
     * const teamUser = await prisma.teamUser.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeamUserFindFirstArgs>(args?: SelectSubset<T, TeamUserFindFirstArgs<ExtArgs>>): Prisma__TeamUserClient<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TeamUser that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUserFindFirstOrThrowArgs} args - Arguments to find a TeamUser
     * @example
     * // Get one TeamUser
     * const teamUser = await prisma.teamUser.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeamUserFindFirstOrThrowArgs>(args?: SelectSubset<T, TeamUserFindFirstOrThrowArgs<ExtArgs>>): Prisma__TeamUserClient<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TeamUsers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TeamUsers
     * const teamUsers = await prisma.teamUser.findMany()
     * 
     * // Get first 10 TeamUsers
     * const teamUsers = await prisma.teamUser.findMany({ take: 10 })
     * 
     * // Only select the `team_id`
     * const teamUserWithTeam_idOnly = await prisma.teamUser.findMany({ select: { team_id: true } })
     * 
     */
    findMany<T extends TeamUserFindManyArgs>(args?: SelectSubset<T, TeamUserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TeamUser.
     * @param {TeamUserCreateArgs} args - Arguments to create a TeamUser.
     * @example
     * // Create one TeamUser
     * const TeamUser = await prisma.teamUser.create({
     *   data: {
     *     // ... data to create a TeamUser
     *   }
     * })
     * 
     */
    create<T extends TeamUserCreateArgs>(args: SelectSubset<T, TeamUserCreateArgs<ExtArgs>>): Prisma__TeamUserClient<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TeamUsers.
     * @param {TeamUserCreateManyArgs} args - Arguments to create many TeamUsers.
     * @example
     * // Create many TeamUsers
     * const teamUser = await prisma.teamUser.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TeamUserCreateManyArgs>(args?: SelectSubset<T, TeamUserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TeamUsers and returns the data saved in the database.
     * @param {TeamUserCreateManyAndReturnArgs} args - Arguments to create many TeamUsers.
     * @example
     * // Create many TeamUsers
     * const teamUser = await prisma.teamUser.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TeamUsers and only return the `team_id`
     * const teamUserWithTeam_idOnly = await prisma.teamUser.createManyAndReturn({
     *   select: { team_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TeamUserCreateManyAndReturnArgs>(args?: SelectSubset<T, TeamUserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TeamUser.
     * @param {TeamUserDeleteArgs} args - Arguments to delete one TeamUser.
     * @example
     * // Delete one TeamUser
     * const TeamUser = await prisma.teamUser.delete({
     *   where: {
     *     // ... filter to delete one TeamUser
     *   }
     * })
     * 
     */
    delete<T extends TeamUserDeleteArgs>(args: SelectSubset<T, TeamUserDeleteArgs<ExtArgs>>): Prisma__TeamUserClient<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TeamUser.
     * @param {TeamUserUpdateArgs} args - Arguments to update one TeamUser.
     * @example
     * // Update one TeamUser
     * const teamUser = await prisma.teamUser.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TeamUserUpdateArgs>(args: SelectSubset<T, TeamUserUpdateArgs<ExtArgs>>): Prisma__TeamUserClient<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TeamUsers.
     * @param {TeamUserDeleteManyArgs} args - Arguments to filter TeamUsers to delete.
     * @example
     * // Delete a few TeamUsers
     * const { count } = await prisma.teamUser.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TeamUserDeleteManyArgs>(args?: SelectSubset<T, TeamUserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TeamUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TeamUsers
     * const teamUser = await prisma.teamUser.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TeamUserUpdateManyArgs>(args: SelectSubset<T, TeamUserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TeamUsers and returns the data updated in the database.
     * @param {TeamUserUpdateManyAndReturnArgs} args - Arguments to update many TeamUsers.
     * @example
     * // Update many TeamUsers
     * const teamUser = await prisma.teamUser.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TeamUsers and only return the `team_id`
     * const teamUserWithTeam_idOnly = await prisma.teamUser.updateManyAndReturn({
     *   select: { team_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TeamUserUpdateManyAndReturnArgs>(args: SelectSubset<T, TeamUserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TeamUser.
     * @param {TeamUserUpsertArgs} args - Arguments to update or create a TeamUser.
     * @example
     * // Update or create a TeamUser
     * const teamUser = await prisma.teamUser.upsert({
     *   create: {
     *     // ... data to create a TeamUser
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TeamUser we want to update
     *   }
     * })
     */
    upsert<T extends TeamUserUpsertArgs>(args: SelectSubset<T, TeamUserUpsertArgs<ExtArgs>>): Prisma__TeamUserClient<$Result.GetResult<Prisma.$TeamUserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TeamUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUserCountArgs} args - Arguments to filter TeamUsers to count.
     * @example
     * // Count the number of TeamUsers
     * const count = await prisma.teamUser.count({
     *   where: {
     *     // ... the filter for the TeamUsers we want to count
     *   }
     * })
    **/
    count<T extends TeamUserCountArgs>(
      args?: Subset<T, TeamUserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TeamUserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TeamUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TeamUserAggregateArgs>(args: Subset<T, TeamUserAggregateArgs>): Prisma.PrismaPromise<GetTeamUserAggregateType<T>>

    /**
     * Group by TeamUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TeamUserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TeamUserGroupByArgs['orderBy'] }
        : { orderBy?: TeamUserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TeamUserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeamUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TeamUser model
   */
  readonly fields: TeamUserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TeamUser.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TeamUserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    team<T extends TeamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TeamDefaultArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TeamUser model
   */
  interface TeamUserFieldRefs {
    readonly team_id: FieldRef<"TeamUser", 'String'>
    readonly user_id: FieldRef<"TeamUser", 'String'>
    readonly created_at: FieldRef<"TeamUser", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TeamUser findUnique
   */
  export type TeamUserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    /**
     * Filter, which TeamUser to fetch.
     */
    where: TeamUserWhereUniqueInput
  }

  /**
   * TeamUser findUniqueOrThrow
   */
  export type TeamUserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    /**
     * Filter, which TeamUser to fetch.
     */
    where: TeamUserWhereUniqueInput
  }

  /**
   * TeamUser findFirst
   */
  export type TeamUserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    /**
     * Filter, which TeamUser to fetch.
     */
    where?: TeamUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamUsers to fetch.
     */
    orderBy?: TeamUserOrderByWithRelationInput | TeamUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TeamUsers.
     */
    cursor?: TeamUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TeamUsers.
     */
    distinct?: TeamUserScalarFieldEnum | TeamUserScalarFieldEnum[]
  }

  /**
   * TeamUser findFirstOrThrow
   */
  export type TeamUserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    /**
     * Filter, which TeamUser to fetch.
     */
    where?: TeamUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamUsers to fetch.
     */
    orderBy?: TeamUserOrderByWithRelationInput | TeamUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TeamUsers.
     */
    cursor?: TeamUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TeamUsers.
     */
    distinct?: TeamUserScalarFieldEnum | TeamUserScalarFieldEnum[]
  }

  /**
   * TeamUser findMany
   */
  export type TeamUserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    /**
     * Filter, which TeamUsers to fetch.
     */
    where?: TeamUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamUsers to fetch.
     */
    orderBy?: TeamUserOrderByWithRelationInput | TeamUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TeamUsers.
     */
    cursor?: TeamUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamUsers.
     */
    skip?: number
    distinct?: TeamUserScalarFieldEnum | TeamUserScalarFieldEnum[]
  }

  /**
   * TeamUser create
   */
  export type TeamUserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    /**
     * The data needed to create a TeamUser.
     */
    data: XOR<TeamUserCreateInput, TeamUserUncheckedCreateInput>
  }

  /**
   * TeamUser createMany
   */
  export type TeamUserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TeamUsers.
     */
    data: TeamUserCreateManyInput | TeamUserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TeamUser createManyAndReturn
   */
  export type TeamUserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * The data used to create many TeamUsers.
     */
    data: TeamUserCreateManyInput | TeamUserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TeamUser update
   */
  export type TeamUserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    /**
     * The data needed to update a TeamUser.
     */
    data: XOR<TeamUserUpdateInput, TeamUserUncheckedUpdateInput>
    /**
     * Choose, which TeamUser to update.
     */
    where: TeamUserWhereUniqueInput
  }

  /**
   * TeamUser updateMany
   */
  export type TeamUserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TeamUsers.
     */
    data: XOR<TeamUserUpdateManyMutationInput, TeamUserUncheckedUpdateManyInput>
    /**
     * Filter which TeamUsers to update
     */
    where?: TeamUserWhereInput
    /**
     * Limit how many TeamUsers to update.
     */
    limit?: number
  }

  /**
   * TeamUser updateManyAndReturn
   */
  export type TeamUserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * The data used to update TeamUsers.
     */
    data: XOR<TeamUserUpdateManyMutationInput, TeamUserUncheckedUpdateManyInput>
    /**
     * Filter which TeamUsers to update
     */
    where?: TeamUserWhereInput
    /**
     * Limit how many TeamUsers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TeamUser upsert
   */
  export type TeamUserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    /**
     * The filter to search for the TeamUser to update in case it exists.
     */
    where: TeamUserWhereUniqueInput
    /**
     * In case the TeamUser found by the `where` argument doesn't exist, create a new TeamUser with this data.
     */
    create: XOR<TeamUserCreateInput, TeamUserUncheckedCreateInput>
    /**
     * In case the TeamUser was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TeamUserUpdateInput, TeamUserUncheckedUpdateInput>
  }

  /**
   * TeamUser delete
   */
  export type TeamUserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
    /**
     * Filter which TeamUser to delete.
     */
    where: TeamUserWhereUniqueInput
  }

  /**
   * TeamUser deleteMany
   */
  export type TeamUserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TeamUsers to delete
     */
    where?: TeamUserWhereInput
    /**
     * Limit how many TeamUsers to delete.
     */
    limit?: number
  }

  /**
   * TeamUser without action
   */
  export type TeamUserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamUser
     */
    select?: TeamUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamUser
     */
    omit?: TeamUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamUserInclude<ExtArgs> | null
  }


  /**
   * Model Prediction
   */

  export type AggregatePrediction = {
    _count: PredictionCountAggregateOutputType | null
    _avg: PredictionAvgAggregateOutputType | null
    _sum: PredictionSumAggregateOutputType | null
    _min: PredictionMinAggregateOutputType | null
    _max: PredictionMaxAggregateOutputType | null
  }

  export type PredictionAvgAggregateOutputType = {
    confidence: number | null
  }

  export type PredictionSumAggregateOutputType = {
    confidence: number | null
  }

  export type PredictionMinAggregateOutputType = {
    id: string | null
    user_id: string | null
    match_id: string | null
    outcome: $Enums.PredictionOutcome | null
    confidence: number | null
    is_correct: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type PredictionMaxAggregateOutputType = {
    id: string | null
    user_id: string | null
    match_id: string | null
    outcome: $Enums.PredictionOutcome | null
    confidence: number | null
    is_correct: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type PredictionCountAggregateOutputType = {
    id: number
    user_id: number
    match_id: number
    outcome: number
    confidence: number
    is_correct: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type PredictionAvgAggregateInputType = {
    confidence?: true
  }

  export type PredictionSumAggregateInputType = {
    confidence?: true
  }

  export type PredictionMinAggregateInputType = {
    id?: true
    user_id?: true
    match_id?: true
    outcome?: true
    confidence?: true
    is_correct?: true
    created_at?: true
    updated_at?: true
  }

  export type PredictionMaxAggregateInputType = {
    id?: true
    user_id?: true
    match_id?: true
    outcome?: true
    confidence?: true
    is_correct?: true
    created_at?: true
    updated_at?: true
  }

  export type PredictionCountAggregateInputType = {
    id?: true
    user_id?: true
    match_id?: true
    outcome?: true
    confidence?: true
    is_correct?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type PredictionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Prediction to aggregate.
     */
    where?: PredictionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Predictions to fetch.
     */
    orderBy?: PredictionOrderByWithRelationInput | PredictionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PredictionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Predictions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Predictions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Predictions
    **/
    _count?: true | PredictionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PredictionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PredictionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PredictionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PredictionMaxAggregateInputType
  }

  export type GetPredictionAggregateType<T extends PredictionAggregateArgs> = {
        [P in keyof T & keyof AggregatePrediction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePrediction[P]>
      : GetScalarType<T[P], AggregatePrediction[P]>
  }




  export type PredictionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PredictionWhereInput
    orderBy?: PredictionOrderByWithAggregationInput | PredictionOrderByWithAggregationInput[]
    by: PredictionScalarFieldEnum[] | PredictionScalarFieldEnum
    having?: PredictionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PredictionCountAggregateInputType | true
    _avg?: PredictionAvgAggregateInputType
    _sum?: PredictionSumAggregateInputType
    _min?: PredictionMinAggregateInputType
    _max?: PredictionMaxAggregateInputType
  }

  export type PredictionGroupByOutputType = {
    id: string
    user_id: string
    match_id: string
    outcome: $Enums.PredictionOutcome
    confidence: number
    is_correct: boolean | null
    created_at: Date
    updated_at: Date
    _count: PredictionCountAggregateOutputType | null
    _avg: PredictionAvgAggregateOutputType | null
    _sum: PredictionSumAggregateOutputType | null
    _min: PredictionMinAggregateOutputType | null
    _max: PredictionMaxAggregateOutputType | null
  }

  type GetPredictionGroupByPayload<T extends PredictionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PredictionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PredictionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PredictionGroupByOutputType[P]>
            : GetScalarType<T[P], PredictionGroupByOutputType[P]>
        }
      >
    >


  export type PredictionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    match_id?: boolean
    outcome?: boolean
    confidence?: boolean
    is_correct?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    match?: boolean | MatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["prediction"]>

  export type PredictionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    match_id?: boolean
    outcome?: boolean
    confidence?: boolean
    is_correct?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    match?: boolean | MatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["prediction"]>

  export type PredictionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    match_id?: boolean
    outcome?: boolean
    confidence?: boolean
    is_correct?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    match?: boolean | MatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["prediction"]>

  export type PredictionSelectScalar = {
    id?: boolean
    user_id?: boolean
    match_id?: boolean
    outcome?: boolean
    confidence?: boolean
    is_correct?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type PredictionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "match_id" | "outcome" | "confidence" | "is_correct" | "created_at" | "updated_at", ExtArgs["result"]["prediction"]>
  export type PredictionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    match?: boolean | MatchDefaultArgs<ExtArgs>
  }
  export type PredictionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    match?: boolean | MatchDefaultArgs<ExtArgs>
  }
  export type PredictionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    match?: boolean | MatchDefaultArgs<ExtArgs>
  }

  export type $PredictionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Prediction"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      match: Prisma.$MatchPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: string
      match_id: string
      outcome: $Enums.PredictionOutcome
      confidence: number
      is_correct: boolean | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["prediction"]>
    composites: {}
  }

  type PredictionGetPayload<S extends boolean | null | undefined | PredictionDefaultArgs> = $Result.GetResult<Prisma.$PredictionPayload, S>

  type PredictionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PredictionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PredictionCountAggregateInputType | true
    }

  export interface PredictionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Prediction'], meta: { name: 'Prediction' } }
    /**
     * Find zero or one Prediction that matches the filter.
     * @param {PredictionFindUniqueArgs} args - Arguments to find a Prediction
     * @example
     * // Get one Prediction
     * const prediction = await prisma.prediction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PredictionFindUniqueArgs>(args: SelectSubset<T, PredictionFindUniqueArgs<ExtArgs>>): Prisma__PredictionClient<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Prediction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PredictionFindUniqueOrThrowArgs} args - Arguments to find a Prediction
     * @example
     * // Get one Prediction
     * const prediction = await prisma.prediction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PredictionFindUniqueOrThrowArgs>(args: SelectSubset<T, PredictionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PredictionClient<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Prediction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PredictionFindFirstArgs} args - Arguments to find a Prediction
     * @example
     * // Get one Prediction
     * const prediction = await prisma.prediction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PredictionFindFirstArgs>(args?: SelectSubset<T, PredictionFindFirstArgs<ExtArgs>>): Prisma__PredictionClient<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Prediction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PredictionFindFirstOrThrowArgs} args - Arguments to find a Prediction
     * @example
     * // Get one Prediction
     * const prediction = await prisma.prediction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PredictionFindFirstOrThrowArgs>(args?: SelectSubset<T, PredictionFindFirstOrThrowArgs<ExtArgs>>): Prisma__PredictionClient<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Predictions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PredictionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Predictions
     * const predictions = await prisma.prediction.findMany()
     * 
     * // Get first 10 Predictions
     * const predictions = await prisma.prediction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const predictionWithIdOnly = await prisma.prediction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PredictionFindManyArgs>(args?: SelectSubset<T, PredictionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Prediction.
     * @param {PredictionCreateArgs} args - Arguments to create a Prediction.
     * @example
     * // Create one Prediction
     * const Prediction = await prisma.prediction.create({
     *   data: {
     *     // ... data to create a Prediction
     *   }
     * })
     * 
     */
    create<T extends PredictionCreateArgs>(args: SelectSubset<T, PredictionCreateArgs<ExtArgs>>): Prisma__PredictionClient<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Predictions.
     * @param {PredictionCreateManyArgs} args - Arguments to create many Predictions.
     * @example
     * // Create many Predictions
     * const prediction = await prisma.prediction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PredictionCreateManyArgs>(args?: SelectSubset<T, PredictionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Predictions and returns the data saved in the database.
     * @param {PredictionCreateManyAndReturnArgs} args - Arguments to create many Predictions.
     * @example
     * // Create many Predictions
     * const prediction = await prisma.prediction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Predictions and only return the `id`
     * const predictionWithIdOnly = await prisma.prediction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PredictionCreateManyAndReturnArgs>(args?: SelectSubset<T, PredictionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Prediction.
     * @param {PredictionDeleteArgs} args - Arguments to delete one Prediction.
     * @example
     * // Delete one Prediction
     * const Prediction = await prisma.prediction.delete({
     *   where: {
     *     // ... filter to delete one Prediction
     *   }
     * })
     * 
     */
    delete<T extends PredictionDeleteArgs>(args: SelectSubset<T, PredictionDeleteArgs<ExtArgs>>): Prisma__PredictionClient<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Prediction.
     * @param {PredictionUpdateArgs} args - Arguments to update one Prediction.
     * @example
     * // Update one Prediction
     * const prediction = await prisma.prediction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PredictionUpdateArgs>(args: SelectSubset<T, PredictionUpdateArgs<ExtArgs>>): Prisma__PredictionClient<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Predictions.
     * @param {PredictionDeleteManyArgs} args - Arguments to filter Predictions to delete.
     * @example
     * // Delete a few Predictions
     * const { count } = await prisma.prediction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PredictionDeleteManyArgs>(args?: SelectSubset<T, PredictionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Predictions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PredictionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Predictions
     * const prediction = await prisma.prediction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PredictionUpdateManyArgs>(args: SelectSubset<T, PredictionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Predictions and returns the data updated in the database.
     * @param {PredictionUpdateManyAndReturnArgs} args - Arguments to update many Predictions.
     * @example
     * // Update many Predictions
     * const prediction = await prisma.prediction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Predictions and only return the `id`
     * const predictionWithIdOnly = await prisma.prediction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PredictionUpdateManyAndReturnArgs>(args: SelectSubset<T, PredictionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Prediction.
     * @param {PredictionUpsertArgs} args - Arguments to update or create a Prediction.
     * @example
     * // Update or create a Prediction
     * const prediction = await prisma.prediction.upsert({
     *   create: {
     *     // ... data to create a Prediction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Prediction we want to update
     *   }
     * })
     */
    upsert<T extends PredictionUpsertArgs>(args: SelectSubset<T, PredictionUpsertArgs<ExtArgs>>): Prisma__PredictionClient<$Result.GetResult<Prisma.$PredictionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Predictions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PredictionCountArgs} args - Arguments to filter Predictions to count.
     * @example
     * // Count the number of Predictions
     * const count = await prisma.prediction.count({
     *   where: {
     *     // ... the filter for the Predictions we want to count
     *   }
     * })
    **/
    count<T extends PredictionCountArgs>(
      args?: Subset<T, PredictionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PredictionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Prediction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PredictionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PredictionAggregateArgs>(args: Subset<T, PredictionAggregateArgs>): Prisma.PrismaPromise<GetPredictionAggregateType<T>>

    /**
     * Group by Prediction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PredictionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PredictionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PredictionGroupByArgs['orderBy'] }
        : { orderBy?: PredictionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PredictionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPredictionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Prediction model
   */
  readonly fields: PredictionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Prediction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PredictionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    match<T extends MatchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MatchDefaultArgs<ExtArgs>>): Prisma__MatchClient<$Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Prediction model
   */
  interface PredictionFieldRefs {
    readonly id: FieldRef<"Prediction", 'String'>
    readonly user_id: FieldRef<"Prediction", 'String'>
    readonly match_id: FieldRef<"Prediction", 'String'>
    readonly outcome: FieldRef<"Prediction", 'PredictionOutcome'>
    readonly confidence: FieldRef<"Prediction", 'Float'>
    readonly is_correct: FieldRef<"Prediction", 'Boolean'>
    readonly created_at: FieldRef<"Prediction", 'DateTime'>
    readonly updated_at: FieldRef<"Prediction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Prediction findUnique
   */
  export type PredictionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    /**
     * Filter, which Prediction to fetch.
     */
    where: PredictionWhereUniqueInput
  }

  /**
   * Prediction findUniqueOrThrow
   */
  export type PredictionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    /**
     * Filter, which Prediction to fetch.
     */
    where: PredictionWhereUniqueInput
  }

  /**
   * Prediction findFirst
   */
  export type PredictionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    /**
     * Filter, which Prediction to fetch.
     */
    where?: PredictionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Predictions to fetch.
     */
    orderBy?: PredictionOrderByWithRelationInput | PredictionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Predictions.
     */
    cursor?: PredictionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Predictions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Predictions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Predictions.
     */
    distinct?: PredictionScalarFieldEnum | PredictionScalarFieldEnum[]
  }

  /**
   * Prediction findFirstOrThrow
   */
  export type PredictionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    /**
     * Filter, which Prediction to fetch.
     */
    where?: PredictionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Predictions to fetch.
     */
    orderBy?: PredictionOrderByWithRelationInput | PredictionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Predictions.
     */
    cursor?: PredictionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Predictions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Predictions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Predictions.
     */
    distinct?: PredictionScalarFieldEnum | PredictionScalarFieldEnum[]
  }

  /**
   * Prediction findMany
   */
  export type PredictionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    /**
     * Filter, which Predictions to fetch.
     */
    where?: PredictionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Predictions to fetch.
     */
    orderBy?: PredictionOrderByWithRelationInput | PredictionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Predictions.
     */
    cursor?: PredictionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Predictions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Predictions.
     */
    skip?: number
    distinct?: PredictionScalarFieldEnum | PredictionScalarFieldEnum[]
  }

  /**
   * Prediction create
   */
  export type PredictionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    /**
     * The data needed to create a Prediction.
     */
    data: XOR<PredictionCreateInput, PredictionUncheckedCreateInput>
  }

  /**
   * Prediction createMany
   */
  export type PredictionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Predictions.
     */
    data: PredictionCreateManyInput | PredictionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Prediction createManyAndReturn
   */
  export type PredictionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * The data used to create many Predictions.
     */
    data: PredictionCreateManyInput | PredictionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Prediction update
   */
  export type PredictionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    /**
     * The data needed to update a Prediction.
     */
    data: XOR<PredictionUpdateInput, PredictionUncheckedUpdateInput>
    /**
     * Choose, which Prediction to update.
     */
    where: PredictionWhereUniqueInput
  }

  /**
   * Prediction updateMany
   */
  export type PredictionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Predictions.
     */
    data: XOR<PredictionUpdateManyMutationInput, PredictionUncheckedUpdateManyInput>
    /**
     * Filter which Predictions to update
     */
    where?: PredictionWhereInput
    /**
     * Limit how many Predictions to update.
     */
    limit?: number
  }

  /**
   * Prediction updateManyAndReturn
   */
  export type PredictionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * The data used to update Predictions.
     */
    data: XOR<PredictionUpdateManyMutationInput, PredictionUncheckedUpdateManyInput>
    /**
     * Filter which Predictions to update
     */
    where?: PredictionWhereInput
    /**
     * Limit how many Predictions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Prediction upsert
   */
  export type PredictionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    /**
     * The filter to search for the Prediction to update in case it exists.
     */
    where: PredictionWhereUniqueInput
    /**
     * In case the Prediction found by the `where` argument doesn't exist, create a new Prediction with this data.
     */
    create: XOR<PredictionCreateInput, PredictionUncheckedCreateInput>
    /**
     * In case the Prediction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PredictionUpdateInput, PredictionUncheckedUpdateInput>
  }

  /**
   * Prediction delete
   */
  export type PredictionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
    /**
     * Filter which Prediction to delete.
     */
    where: PredictionWhereUniqueInput
  }

  /**
   * Prediction deleteMany
   */
  export type PredictionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Predictions to delete
     */
    where?: PredictionWhereInput
    /**
     * Limit how many Predictions to delete.
     */
    limit?: number
  }

  /**
   * Prediction without action
   */
  export type PredictionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prediction
     */
    select?: PredictionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Prediction
     */
    omit?: PredictionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PredictionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    phone: 'phone',
    username: 'username',
    password: 'password',
    role: 'role',
    is_verified: 'is_verified',
    created_at: 'created_at',
    updated_at: 'updated_at',
    credibility_score: 'credibility_score'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ProfileScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    bio: 'bio',
    avatar_url: 'avatar_url',
    cover_url: 'cover_url',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type ProfileScalarFieldEnum = (typeof ProfileScalarFieldEnum)[keyof typeof ProfileScalarFieldEnum]


  export const VerificationCodeScalarFieldEnum: {
    id: 'id',
    code: 'code',
    user_id: 'user_id',
    type: 'type',
    expires_at: 'expires_at',
    created_at: 'created_at',
    is_used: 'is_used'
  };

  export type VerificationCodeScalarFieldEnum = (typeof VerificationCodeScalarFieldEnum)[keyof typeof VerificationCodeScalarFieldEnum]


  export const KickScalarFieldEnum: {
    id: 'id',
    content: 'content',
    author_id: 'author_id',
    media_urls: 'media_urls',
    hashtags: 'hashtags',
    created_at: 'created_at',
    updated_at: 'updated_at',
    is_prediction: 'is_prediction',
    match_id: 'match_id'
  };

  export type KickScalarFieldEnum = (typeof KickScalarFieldEnum)[keyof typeof KickScalarFieldEnum]


  export const RekickScalarFieldEnum: {
    id: 'id',
    kick_id: 'kick_id',
    user_id: 'user_id',
    comment: 'comment',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type RekickScalarFieldEnum = (typeof RekickScalarFieldEnum)[keyof typeof RekickScalarFieldEnum]


  export const MatchScalarFieldEnum: {
    id: 'id',
    external_id: 'external_id',
    home_team_id: 'home_team_id',
    away_team_id: 'away_team_id',
    start_time: 'start_time',
    status: 'status',
    home_score: 'home_score',
    away_score: 'away_score',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type MatchScalarFieldEnum = (typeof MatchScalarFieldEnum)[keyof typeof MatchScalarFieldEnum]


  export const TeamScalarFieldEnum: {
    id: 'id',
    name: 'name',
    logo_url: 'logo_url',
    external_id: 'external_id',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type TeamScalarFieldEnum = (typeof TeamScalarFieldEnum)[keyof typeof TeamScalarFieldEnum]


  export const TeamUserScalarFieldEnum: {
    team_id: 'team_id',
    user_id: 'user_id',
    created_at: 'created_at'
  };

  export type TeamUserScalarFieldEnum = (typeof TeamUserScalarFieldEnum)[keyof typeof TeamUserScalarFieldEnum]


  export const PredictionScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    match_id: 'match_id',
    outcome: 'outcome',
    confidence: 'confidence',
    is_correct: 'is_correct',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type PredictionScalarFieldEnum = (typeof PredictionScalarFieldEnum)[keyof typeof PredictionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'Role[]'
   */
  export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'VerificationType'
   */
  export type EnumVerificationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VerificationType'>
    


  /**
   * Reference to a field of type 'VerificationType[]'
   */
  export type ListEnumVerificationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VerificationType[]'>
    


  /**
   * Reference to a field of type 'MatchStatus'
   */
  export type EnumMatchStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MatchStatus'>
    


  /**
   * Reference to a field of type 'MatchStatus[]'
   */
  export type ListEnumMatchStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MatchStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'PredictionOutcome'
   */
  export type EnumPredictionOutcomeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PredictionOutcome'>
    


  /**
   * Reference to a field of type 'PredictionOutcome[]'
   */
  export type ListEnumPredictionOutcomeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PredictionOutcome[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    username?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    is_verified?: BoolFilter<"User"> | boolean
    created_at?: DateTimeFilter<"User"> | Date | string
    updated_at?: DateTimeFilter<"User"> | Date | string
    credibility_score?: FloatFilter<"User"> | number
    profile?: XOR<ProfileNullableScalarRelationFilter, ProfileWhereInput> | null
    verification_codes?: VerificationCodeListRelationFilter
    kicks?: KickListRelationFilter
    rekicks?: RekickListRelationFilter
    predictions?: PredictionListRelationFilter
    favorite_teams?: TeamUserListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    phone?: SortOrderInput | SortOrder
    username?: SortOrder
    password?: SortOrder
    role?: SortOrder
    is_verified?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    credibility_score?: SortOrder
    profile?: ProfileOrderByWithRelationInput
    verification_codes?: VerificationCodeOrderByRelationAggregateInput
    kicks?: KickOrderByRelationAggregateInput
    rekicks?: RekickOrderByRelationAggregateInput
    predictions?: PredictionOrderByRelationAggregateInput
    favorite_teams?: TeamUserOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    phone?: string
    username?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    is_verified?: BoolFilter<"User"> | boolean
    created_at?: DateTimeFilter<"User"> | Date | string
    updated_at?: DateTimeFilter<"User"> | Date | string
    credibility_score?: FloatFilter<"User"> | number
    profile?: XOR<ProfileNullableScalarRelationFilter, ProfileWhereInput> | null
    verification_codes?: VerificationCodeListRelationFilter
    kicks?: KickListRelationFilter
    rekicks?: RekickListRelationFilter
    predictions?: PredictionListRelationFilter
    favorite_teams?: TeamUserListRelationFilter
  }, "id" | "email" | "phone" | "username">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    phone?: SortOrderInput | SortOrder
    username?: SortOrder
    password?: SortOrder
    role?: SortOrder
    is_verified?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    credibility_score?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    phone?: StringNullableWithAggregatesFilter<"User"> | string | null
    username?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    role?: EnumRoleWithAggregatesFilter<"User"> | $Enums.Role
    is_verified?: BoolWithAggregatesFilter<"User"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"User"> | Date | string
    credibility_score?: FloatWithAggregatesFilter<"User"> | number
  }

  export type ProfileWhereInput = {
    AND?: ProfileWhereInput | ProfileWhereInput[]
    OR?: ProfileWhereInput[]
    NOT?: ProfileWhereInput | ProfileWhereInput[]
    id?: StringFilter<"Profile"> | string
    user_id?: StringFilter<"Profile"> | string
    bio?: StringNullableFilter<"Profile"> | string | null
    avatar_url?: StringNullableFilter<"Profile"> | string | null
    cover_url?: StringNullableFilter<"Profile"> | string | null
    created_at?: DateTimeFilter<"Profile"> | Date | string
    updated_at?: DateTimeFilter<"Profile"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type ProfileOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    bio?: SortOrderInput | SortOrder
    avatar_url?: SortOrderInput | SortOrder
    cover_url?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type ProfileWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    user_id?: string
    AND?: ProfileWhereInput | ProfileWhereInput[]
    OR?: ProfileWhereInput[]
    NOT?: ProfileWhereInput | ProfileWhereInput[]
    bio?: StringNullableFilter<"Profile"> | string | null
    avatar_url?: StringNullableFilter<"Profile"> | string | null
    cover_url?: StringNullableFilter<"Profile"> | string | null
    created_at?: DateTimeFilter<"Profile"> | Date | string
    updated_at?: DateTimeFilter<"Profile"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "user_id">

  export type ProfileOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    bio?: SortOrderInput | SortOrder
    avatar_url?: SortOrderInput | SortOrder
    cover_url?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: ProfileCountOrderByAggregateInput
    _max?: ProfileMaxOrderByAggregateInput
    _min?: ProfileMinOrderByAggregateInput
  }

  export type ProfileScalarWhereWithAggregatesInput = {
    AND?: ProfileScalarWhereWithAggregatesInput | ProfileScalarWhereWithAggregatesInput[]
    OR?: ProfileScalarWhereWithAggregatesInput[]
    NOT?: ProfileScalarWhereWithAggregatesInput | ProfileScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Profile"> | string
    user_id?: StringWithAggregatesFilter<"Profile"> | string
    bio?: StringNullableWithAggregatesFilter<"Profile"> | string | null
    avatar_url?: StringNullableWithAggregatesFilter<"Profile"> | string | null
    cover_url?: StringNullableWithAggregatesFilter<"Profile"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"Profile"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Profile"> | Date | string
  }

  export type VerificationCodeWhereInput = {
    AND?: VerificationCodeWhereInput | VerificationCodeWhereInput[]
    OR?: VerificationCodeWhereInput[]
    NOT?: VerificationCodeWhereInput | VerificationCodeWhereInput[]
    id?: StringFilter<"VerificationCode"> | string
    code?: StringFilter<"VerificationCode"> | string
    user_id?: StringFilter<"VerificationCode"> | string
    type?: EnumVerificationTypeFilter<"VerificationCode"> | $Enums.VerificationType
    expires_at?: DateTimeFilter<"VerificationCode"> | Date | string
    created_at?: DateTimeFilter<"VerificationCode"> | Date | string
    is_used?: BoolFilter<"VerificationCode"> | boolean
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type VerificationCodeOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    user_id?: SortOrder
    type?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    is_used?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type VerificationCodeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VerificationCodeWhereInput | VerificationCodeWhereInput[]
    OR?: VerificationCodeWhereInput[]
    NOT?: VerificationCodeWhereInput | VerificationCodeWhereInput[]
    code?: StringFilter<"VerificationCode"> | string
    user_id?: StringFilter<"VerificationCode"> | string
    type?: EnumVerificationTypeFilter<"VerificationCode"> | $Enums.VerificationType
    expires_at?: DateTimeFilter<"VerificationCode"> | Date | string
    created_at?: DateTimeFilter<"VerificationCode"> | Date | string
    is_used?: BoolFilter<"VerificationCode"> | boolean
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type VerificationCodeOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    user_id?: SortOrder
    type?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    is_used?: SortOrder
    _count?: VerificationCodeCountOrderByAggregateInput
    _max?: VerificationCodeMaxOrderByAggregateInput
    _min?: VerificationCodeMinOrderByAggregateInput
  }

  export type VerificationCodeScalarWhereWithAggregatesInput = {
    AND?: VerificationCodeScalarWhereWithAggregatesInput | VerificationCodeScalarWhereWithAggregatesInput[]
    OR?: VerificationCodeScalarWhereWithAggregatesInput[]
    NOT?: VerificationCodeScalarWhereWithAggregatesInput | VerificationCodeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VerificationCode"> | string
    code?: StringWithAggregatesFilter<"VerificationCode"> | string
    user_id?: StringWithAggregatesFilter<"VerificationCode"> | string
    type?: EnumVerificationTypeWithAggregatesFilter<"VerificationCode"> | $Enums.VerificationType
    expires_at?: DateTimeWithAggregatesFilter<"VerificationCode"> | Date | string
    created_at?: DateTimeWithAggregatesFilter<"VerificationCode"> | Date | string
    is_used?: BoolWithAggregatesFilter<"VerificationCode"> | boolean
  }

  export type KickWhereInput = {
    AND?: KickWhereInput | KickWhereInput[]
    OR?: KickWhereInput[]
    NOT?: KickWhereInput | KickWhereInput[]
    id?: StringFilter<"Kick"> | string
    content?: StringFilter<"Kick"> | string
    author_id?: StringFilter<"Kick"> | string
    media_urls?: StringNullableListFilter<"Kick">
    hashtags?: StringNullableListFilter<"Kick">
    created_at?: DateTimeFilter<"Kick"> | Date | string
    updated_at?: DateTimeFilter<"Kick"> | Date | string
    is_prediction?: BoolFilter<"Kick"> | boolean
    match_id?: StringNullableFilter<"Kick"> | string | null
    author?: XOR<UserScalarRelationFilter, UserWhereInput>
    rekicks?: RekickListRelationFilter
    match?: XOR<MatchNullableScalarRelationFilter, MatchWhereInput> | null
  }

  export type KickOrderByWithRelationInput = {
    id?: SortOrder
    content?: SortOrder
    author_id?: SortOrder
    media_urls?: SortOrder
    hashtags?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    is_prediction?: SortOrder
    match_id?: SortOrderInput | SortOrder
    author?: UserOrderByWithRelationInput
    rekicks?: RekickOrderByRelationAggregateInput
    match?: MatchOrderByWithRelationInput
  }

  export type KickWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: KickWhereInput | KickWhereInput[]
    OR?: KickWhereInput[]
    NOT?: KickWhereInput | KickWhereInput[]
    content?: StringFilter<"Kick"> | string
    author_id?: StringFilter<"Kick"> | string
    media_urls?: StringNullableListFilter<"Kick">
    hashtags?: StringNullableListFilter<"Kick">
    created_at?: DateTimeFilter<"Kick"> | Date | string
    updated_at?: DateTimeFilter<"Kick"> | Date | string
    is_prediction?: BoolFilter<"Kick"> | boolean
    match_id?: StringNullableFilter<"Kick"> | string | null
    author?: XOR<UserScalarRelationFilter, UserWhereInput>
    rekicks?: RekickListRelationFilter
    match?: XOR<MatchNullableScalarRelationFilter, MatchWhereInput> | null
  }, "id">

  export type KickOrderByWithAggregationInput = {
    id?: SortOrder
    content?: SortOrder
    author_id?: SortOrder
    media_urls?: SortOrder
    hashtags?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    is_prediction?: SortOrder
    match_id?: SortOrderInput | SortOrder
    _count?: KickCountOrderByAggregateInput
    _max?: KickMaxOrderByAggregateInput
    _min?: KickMinOrderByAggregateInput
  }

  export type KickScalarWhereWithAggregatesInput = {
    AND?: KickScalarWhereWithAggregatesInput | KickScalarWhereWithAggregatesInput[]
    OR?: KickScalarWhereWithAggregatesInput[]
    NOT?: KickScalarWhereWithAggregatesInput | KickScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Kick"> | string
    content?: StringWithAggregatesFilter<"Kick"> | string
    author_id?: StringWithAggregatesFilter<"Kick"> | string
    media_urls?: StringNullableListFilter<"Kick">
    hashtags?: StringNullableListFilter<"Kick">
    created_at?: DateTimeWithAggregatesFilter<"Kick"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Kick"> | Date | string
    is_prediction?: BoolWithAggregatesFilter<"Kick"> | boolean
    match_id?: StringNullableWithAggregatesFilter<"Kick"> | string | null
  }

  export type RekickWhereInput = {
    AND?: RekickWhereInput | RekickWhereInput[]
    OR?: RekickWhereInput[]
    NOT?: RekickWhereInput | RekickWhereInput[]
    id?: StringFilter<"Rekick"> | string
    kick_id?: StringFilter<"Rekick"> | string
    user_id?: StringFilter<"Rekick"> | string
    comment?: StringNullableFilter<"Rekick"> | string | null
    created_at?: DateTimeFilter<"Rekick"> | Date | string
    updated_at?: DateTimeFilter<"Rekick"> | Date | string
    kick?: XOR<KickScalarRelationFilter, KickWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type RekickOrderByWithRelationInput = {
    id?: SortOrder
    kick_id?: SortOrder
    user_id?: SortOrder
    comment?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    kick?: KickOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
  }

  export type RekickWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RekickWhereInput | RekickWhereInput[]
    OR?: RekickWhereInput[]
    NOT?: RekickWhereInput | RekickWhereInput[]
    kick_id?: StringFilter<"Rekick"> | string
    user_id?: StringFilter<"Rekick"> | string
    comment?: StringNullableFilter<"Rekick"> | string | null
    created_at?: DateTimeFilter<"Rekick"> | Date | string
    updated_at?: DateTimeFilter<"Rekick"> | Date | string
    kick?: XOR<KickScalarRelationFilter, KickWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type RekickOrderByWithAggregationInput = {
    id?: SortOrder
    kick_id?: SortOrder
    user_id?: SortOrder
    comment?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: RekickCountOrderByAggregateInput
    _max?: RekickMaxOrderByAggregateInput
    _min?: RekickMinOrderByAggregateInput
  }

  export type RekickScalarWhereWithAggregatesInput = {
    AND?: RekickScalarWhereWithAggregatesInput | RekickScalarWhereWithAggregatesInput[]
    OR?: RekickScalarWhereWithAggregatesInput[]
    NOT?: RekickScalarWhereWithAggregatesInput | RekickScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Rekick"> | string
    kick_id?: StringWithAggregatesFilter<"Rekick"> | string
    user_id?: StringWithAggregatesFilter<"Rekick"> | string
    comment?: StringNullableWithAggregatesFilter<"Rekick"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"Rekick"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Rekick"> | Date | string
  }

  export type MatchWhereInput = {
    AND?: MatchWhereInput | MatchWhereInput[]
    OR?: MatchWhereInput[]
    NOT?: MatchWhereInput | MatchWhereInput[]
    id?: StringFilter<"Match"> | string
    external_id?: StringNullableFilter<"Match"> | string | null
    home_team_id?: StringFilter<"Match"> | string
    away_team_id?: StringFilter<"Match"> | string
    start_time?: DateTimeFilter<"Match"> | Date | string
    status?: EnumMatchStatusFilter<"Match"> | $Enums.MatchStatus
    home_score?: IntNullableFilter<"Match"> | number | null
    away_score?: IntNullableFilter<"Match"> | number | null
    created_at?: DateTimeFilter<"Match"> | Date | string
    updated_at?: DateTimeFilter<"Match"> | Date | string
    home_team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    away_team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    predictions?: PredictionListRelationFilter
    kicks?: KickListRelationFilter
  }

  export type MatchOrderByWithRelationInput = {
    id?: SortOrder
    external_id?: SortOrderInput | SortOrder
    home_team_id?: SortOrder
    away_team_id?: SortOrder
    start_time?: SortOrder
    status?: SortOrder
    home_score?: SortOrderInput | SortOrder
    away_score?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    home_team?: TeamOrderByWithRelationInput
    away_team?: TeamOrderByWithRelationInput
    predictions?: PredictionOrderByRelationAggregateInput
    kicks?: KickOrderByRelationAggregateInput
  }

  export type MatchWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    external_id?: string
    AND?: MatchWhereInput | MatchWhereInput[]
    OR?: MatchWhereInput[]
    NOT?: MatchWhereInput | MatchWhereInput[]
    home_team_id?: StringFilter<"Match"> | string
    away_team_id?: StringFilter<"Match"> | string
    start_time?: DateTimeFilter<"Match"> | Date | string
    status?: EnumMatchStatusFilter<"Match"> | $Enums.MatchStatus
    home_score?: IntNullableFilter<"Match"> | number | null
    away_score?: IntNullableFilter<"Match"> | number | null
    created_at?: DateTimeFilter<"Match"> | Date | string
    updated_at?: DateTimeFilter<"Match"> | Date | string
    home_team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    away_team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    predictions?: PredictionListRelationFilter
    kicks?: KickListRelationFilter
  }, "id" | "external_id">

  export type MatchOrderByWithAggregationInput = {
    id?: SortOrder
    external_id?: SortOrderInput | SortOrder
    home_team_id?: SortOrder
    away_team_id?: SortOrder
    start_time?: SortOrder
    status?: SortOrder
    home_score?: SortOrderInput | SortOrder
    away_score?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: MatchCountOrderByAggregateInput
    _avg?: MatchAvgOrderByAggregateInput
    _max?: MatchMaxOrderByAggregateInput
    _min?: MatchMinOrderByAggregateInput
    _sum?: MatchSumOrderByAggregateInput
  }

  export type MatchScalarWhereWithAggregatesInput = {
    AND?: MatchScalarWhereWithAggregatesInput | MatchScalarWhereWithAggregatesInput[]
    OR?: MatchScalarWhereWithAggregatesInput[]
    NOT?: MatchScalarWhereWithAggregatesInput | MatchScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Match"> | string
    external_id?: StringNullableWithAggregatesFilter<"Match"> | string | null
    home_team_id?: StringWithAggregatesFilter<"Match"> | string
    away_team_id?: StringWithAggregatesFilter<"Match"> | string
    start_time?: DateTimeWithAggregatesFilter<"Match"> | Date | string
    status?: EnumMatchStatusWithAggregatesFilter<"Match"> | $Enums.MatchStatus
    home_score?: IntNullableWithAggregatesFilter<"Match"> | number | null
    away_score?: IntNullableWithAggregatesFilter<"Match"> | number | null
    created_at?: DateTimeWithAggregatesFilter<"Match"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Match"> | Date | string
  }

  export type TeamWhereInput = {
    AND?: TeamWhereInput | TeamWhereInput[]
    OR?: TeamWhereInput[]
    NOT?: TeamWhereInput | TeamWhereInput[]
    id?: StringFilter<"Team"> | string
    name?: StringFilter<"Team"> | string
    logo_url?: StringNullableFilter<"Team"> | string | null
    external_id?: StringNullableFilter<"Team"> | string | null
    created_at?: DateTimeFilter<"Team"> | Date | string
    updated_at?: DateTimeFilter<"Team"> | Date | string
    home_matches?: MatchListRelationFilter
    away_matches?: MatchListRelationFilter
    fans?: TeamUserListRelationFilter
  }

  export type TeamOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    logo_url?: SortOrderInput | SortOrder
    external_id?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    home_matches?: MatchOrderByRelationAggregateInput
    away_matches?: MatchOrderByRelationAggregateInput
    fans?: TeamUserOrderByRelationAggregateInput
  }

  export type TeamWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    external_id?: string
    AND?: TeamWhereInput | TeamWhereInput[]
    OR?: TeamWhereInput[]
    NOT?: TeamWhereInput | TeamWhereInput[]
    name?: StringFilter<"Team"> | string
    logo_url?: StringNullableFilter<"Team"> | string | null
    created_at?: DateTimeFilter<"Team"> | Date | string
    updated_at?: DateTimeFilter<"Team"> | Date | string
    home_matches?: MatchListRelationFilter
    away_matches?: MatchListRelationFilter
    fans?: TeamUserListRelationFilter
  }, "id" | "external_id">

  export type TeamOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    logo_url?: SortOrderInput | SortOrder
    external_id?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: TeamCountOrderByAggregateInput
    _max?: TeamMaxOrderByAggregateInput
    _min?: TeamMinOrderByAggregateInput
  }

  export type TeamScalarWhereWithAggregatesInput = {
    AND?: TeamScalarWhereWithAggregatesInput | TeamScalarWhereWithAggregatesInput[]
    OR?: TeamScalarWhereWithAggregatesInput[]
    NOT?: TeamScalarWhereWithAggregatesInput | TeamScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Team"> | string
    name?: StringWithAggregatesFilter<"Team"> | string
    logo_url?: StringNullableWithAggregatesFilter<"Team"> | string | null
    external_id?: StringNullableWithAggregatesFilter<"Team"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"Team"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Team"> | Date | string
  }

  export type TeamUserWhereInput = {
    AND?: TeamUserWhereInput | TeamUserWhereInput[]
    OR?: TeamUserWhereInput[]
    NOT?: TeamUserWhereInput | TeamUserWhereInput[]
    team_id?: StringFilter<"TeamUser"> | string
    user_id?: StringFilter<"TeamUser"> | string
    created_at?: DateTimeFilter<"TeamUser"> | Date | string
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type TeamUserOrderByWithRelationInput = {
    team_id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    team?: TeamOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
  }

  export type TeamUserWhereUniqueInput = Prisma.AtLeast<{
    team_id_user_id?: TeamUserTeam_idUser_idCompoundUniqueInput
    AND?: TeamUserWhereInput | TeamUserWhereInput[]
    OR?: TeamUserWhereInput[]
    NOT?: TeamUserWhereInput | TeamUserWhereInput[]
    team_id?: StringFilter<"TeamUser"> | string
    user_id?: StringFilter<"TeamUser"> | string
    created_at?: DateTimeFilter<"TeamUser"> | Date | string
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "team_id_user_id">

  export type TeamUserOrderByWithAggregationInput = {
    team_id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    _count?: TeamUserCountOrderByAggregateInput
    _max?: TeamUserMaxOrderByAggregateInput
    _min?: TeamUserMinOrderByAggregateInput
  }

  export type TeamUserScalarWhereWithAggregatesInput = {
    AND?: TeamUserScalarWhereWithAggregatesInput | TeamUserScalarWhereWithAggregatesInput[]
    OR?: TeamUserScalarWhereWithAggregatesInput[]
    NOT?: TeamUserScalarWhereWithAggregatesInput | TeamUserScalarWhereWithAggregatesInput[]
    team_id?: StringWithAggregatesFilter<"TeamUser"> | string
    user_id?: StringWithAggregatesFilter<"TeamUser"> | string
    created_at?: DateTimeWithAggregatesFilter<"TeamUser"> | Date | string
  }

  export type PredictionWhereInput = {
    AND?: PredictionWhereInput | PredictionWhereInput[]
    OR?: PredictionWhereInput[]
    NOT?: PredictionWhereInput | PredictionWhereInput[]
    id?: StringFilter<"Prediction"> | string
    user_id?: StringFilter<"Prediction"> | string
    match_id?: StringFilter<"Prediction"> | string
    outcome?: EnumPredictionOutcomeFilter<"Prediction"> | $Enums.PredictionOutcome
    confidence?: FloatFilter<"Prediction"> | number
    is_correct?: BoolNullableFilter<"Prediction"> | boolean | null
    created_at?: DateTimeFilter<"Prediction"> | Date | string
    updated_at?: DateTimeFilter<"Prediction"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    match?: XOR<MatchScalarRelationFilter, MatchWhereInput>
  }

  export type PredictionOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    match_id?: SortOrder
    outcome?: SortOrder
    confidence?: SortOrder
    is_correct?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user?: UserOrderByWithRelationInput
    match?: MatchOrderByWithRelationInput
  }

  export type PredictionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PredictionWhereInput | PredictionWhereInput[]
    OR?: PredictionWhereInput[]
    NOT?: PredictionWhereInput | PredictionWhereInput[]
    user_id?: StringFilter<"Prediction"> | string
    match_id?: StringFilter<"Prediction"> | string
    outcome?: EnumPredictionOutcomeFilter<"Prediction"> | $Enums.PredictionOutcome
    confidence?: FloatFilter<"Prediction"> | number
    is_correct?: BoolNullableFilter<"Prediction"> | boolean | null
    created_at?: DateTimeFilter<"Prediction"> | Date | string
    updated_at?: DateTimeFilter<"Prediction"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    match?: XOR<MatchScalarRelationFilter, MatchWhereInput>
  }, "id">

  export type PredictionOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    match_id?: SortOrder
    outcome?: SortOrder
    confidence?: SortOrder
    is_correct?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: PredictionCountOrderByAggregateInput
    _avg?: PredictionAvgOrderByAggregateInput
    _max?: PredictionMaxOrderByAggregateInput
    _min?: PredictionMinOrderByAggregateInput
    _sum?: PredictionSumOrderByAggregateInput
  }

  export type PredictionScalarWhereWithAggregatesInput = {
    AND?: PredictionScalarWhereWithAggregatesInput | PredictionScalarWhereWithAggregatesInput[]
    OR?: PredictionScalarWhereWithAggregatesInput[]
    NOT?: PredictionScalarWhereWithAggregatesInput | PredictionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Prediction"> | string
    user_id?: StringWithAggregatesFilter<"Prediction"> | string
    match_id?: StringWithAggregatesFilter<"Prediction"> | string
    outcome?: EnumPredictionOutcomeWithAggregatesFilter<"Prediction"> | $Enums.PredictionOutcome
    confidence?: FloatWithAggregatesFilter<"Prediction"> | number
    is_correct?: BoolNullableWithAggregatesFilter<"Prediction"> | boolean | null
    created_at?: DateTimeWithAggregatesFilter<"Prediction"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Prediction"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileCreateNestedOneWithoutUserInput
    verification_codes?: VerificationCodeCreateNestedManyWithoutUserInput
    kicks?: KickCreateNestedManyWithoutAuthorInput
    rekicks?: RekickCreateNestedManyWithoutUserInput
    predictions?: PredictionCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileUncheckedCreateNestedOneWithoutUserInput
    verification_codes?: VerificationCodeUncheckedCreateNestedManyWithoutUserInput
    kicks?: KickUncheckedCreateNestedManyWithoutAuthorInput
    rekicks?: RekickUncheckedCreateNestedManyWithoutUserInput
    predictions?: PredictionUncheckedCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUpdateOneWithoutUserNestedInput
    verification_codes?: VerificationCodeUpdateManyWithoutUserNestedInput
    kicks?: KickUpdateManyWithoutAuthorNestedInput
    rekicks?: RekickUpdateManyWithoutUserNestedInput
    predictions?: PredictionUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUncheckedUpdateOneWithoutUserNestedInput
    verification_codes?: VerificationCodeUncheckedUpdateManyWithoutUserNestedInput
    kicks?: KickUncheckedUpdateManyWithoutAuthorNestedInput
    rekicks?: RekickUncheckedUpdateManyWithoutUserNestedInput
    predictions?: PredictionUncheckedUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
  }

  export type ProfileCreateInput = {
    id?: string
    bio?: string | null
    avatar_url?: string | null
    cover_url?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutProfileInput
  }

  export type ProfileUncheckedCreateInput = {
    id?: string
    user_id: string
    bio?: string | null
    avatar_url?: string | null
    cover_url?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ProfileUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    cover_url?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutProfileNestedInput
  }

  export type ProfileUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    cover_url?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProfileCreateManyInput = {
    id?: string
    user_id: string
    bio?: string | null
    avatar_url?: string | null
    cover_url?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ProfileUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    cover_url?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProfileUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    cover_url?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationCodeCreateInput = {
    id?: string
    code: string
    type: $Enums.VerificationType
    expires_at: Date | string
    created_at?: Date | string
    is_used?: boolean
    user: UserCreateNestedOneWithoutVerification_codesInput
  }

  export type VerificationCodeUncheckedCreateInput = {
    id?: string
    code: string
    user_id: string
    type: $Enums.VerificationType
    expires_at: Date | string
    created_at?: Date | string
    is_used?: boolean
  }

  export type VerificationCodeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    type?: EnumVerificationTypeFieldUpdateOperationsInput | $Enums.VerificationType
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_used?: BoolFieldUpdateOperationsInput | boolean
    user?: UserUpdateOneRequiredWithoutVerification_codesNestedInput
  }

  export type VerificationCodeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    type?: EnumVerificationTypeFieldUpdateOperationsInput | $Enums.VerificationType
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_used?: BoolFieldUpdateOperationsInput | boolean
  }

  export type VerificationCodeCreateManyInput = {
    id?: string
    code: string
    user_id: string
    type: $Enums.VerificationType
    expires_at: Date | string
    created_at?: Date | string
    is_used?: boolean
  }

  export type VerificationCodeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    type?: EnumVerificationTypeFieldUpdateOperationsInput | $Enums.VerificationType
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_used?: BoolFieldUpdateOperationsInput | boolean
  }

  export type VerificationCodeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    type?: EnumVerificationTypeFieldUpdateOperationsInput | $Enums.VerificationType
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_used?: BoolFieldUpdateOperationsInput | boolean
  }

  export type KickCreateInput = {
    id?: string
    content: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
    author: UserCreateNestedOneWithoutKicksInput
    rekicks?: RekickCreateNestedManyWithoutKickInput
    match?: MatchCreateNestedOneWithoutKicksInput
  }

  export type KickUncheckedCreateInput = {
    id?: string
    content: string
    author_id: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
    match_id?: string | null
    rekicks?: RekickUncheckedCreateNestedManyWithoutKickInput
  }

  export type KickUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
    author?: UserUpdateOneRequiredWithoutKicksNestedInput
    rekicks?: RekickUpdateManyWithoutKickNestedInput
    match?: MatchUpdateOneWithoutKicksNestedInput
  }

  export type KickUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    author_id?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
    match_id?: NullableStringFieldUpdateOperationsInput | string | null
    rekicks?: RekickUncheckedUpdateManyWithoutKickNestedInput
  }

  export type KickCreateManyInput = {
    id?: string
    content: string
    author_id: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
    match_id?: string | null
  }

  export type KickUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
  }

  export type KickUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    author_id?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
    match_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RekickCreateInput = {
    id?: string
    comment?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    kick: KickCreateNestedOneWithoutRekicksInput
    user: UserCreateNestedOneWithoutRekicksInput
  }

  export type RekickUncheckedCreateInput = {
    id?: string
    kick_id: string
    user_id: string
    comment?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type RekickUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    comment?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    kick?: KickUpdateOneRequiredWithoutRekicksNestedInput
    user?: UserUpdateOneRequiredWithoutRekicksNestedInput
  }

  export type RekickUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kick_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    comment?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RekickCreateManyInput = {
    id?: string
    kick_id: string
    user_id: string
    comment?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type RekickUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    comment?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RekickUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    kick_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    comment?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MatchCreateInput = {
    id?: string
    external_id?: string | null
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
    home_team: TeamCreateNestedOneWithoutHome_matchesInput
    away_team: TeamCreateNestedOneWithoutAway_matchesInput
    predictions?: PredictionCreateNestedManyWithoutMatchInput
    kicks?: KickCreateNestedManyWithoutMatchInput
  }

  export type MatchUncheckedCreateInput = {
    id?: string
    external_id?: string | null
    home_team_id: string
    away_team_id: string
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
    predictions?: PredictionUncheckedCreateNestedManyWithoutMatchInput
    kicks?: KickUncheckedCreateNestedManyWithoutMatchInput
  }

  export type MatchUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    home_team?: TeamUpdateOneRequiredWithoutHome_matchesNestedInput
    away_team?: TeamUpdateOneRequiredWithoutAway_matchesNestedInput
    predictions?: PredictionUpdateManyWithoutMatchNestedInput
    kicks?: KickUpdateManyWithoutMatchNestedInput
  }

  export type MatchUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    home_team_id?: StringFieldUpdateOperationsInput | string
    away_team_id?: StringFieldUpdateOperationsInput | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    predictions?: PredictionUncheckedUpdateManyWithoutMatchNestedInput
    kicks?: KickUncheckedUpdateManyWithoutMatchNestedInput
  }

  export type MatchCreateManyInput = {
    id?: string
    external_id?: string | null
    home_team_id: string
    away_team_id: string
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type MatchUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MatchUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    home_team_id?: StringFieldUpdateOperationsInput | string
    away_team_id?: StringFieldUpdateOperationsInput | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamCreateInput = {
    id?: string
    name: string
    logo_url?: string | null
    external_id?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    home_matches?: MatchCreateNestedManyWithoutHome_teamInput
    away_matches?: MatchCreateNestedManyWithoutAway_teamInput
    fans?: TeamUserCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateInput = {
    id?: string
    name: string
    logo_url?: string | null
    external_id?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    home_matches?: MatchUncheckedCreateNestedManyWithoutHome_teamInput
    away_matches?: MatchUncheckedCreateNestedManyWithoutAway_teamInput
    fans?: TeamUserUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logo_url?: NullableStringFieldUpdateOperationsInput | string | null
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    home_matches?: MatchUpdateManyWithoutHome_teamNestedInput
    away_matches?: MatchUpdateManyWithoutAway_teamNestedInput
    fans?: TeamUserUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logo_url?: NullableStringFieldUpdateOperationsInput | string | null
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    home_matches?: MatchUncheckedUpdateManyWithoutHome_teamNestedInput
    away_matches?: MatchUncheckedUpdateManyWithoutAway_teamNestedInput
    fans?: TeamUserUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type TeamCreateManyInput = {
    id?: string
    name: string
    logo_url?: string | null
    external_id?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type TeamUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logo_url?: NullableStringFieldUpdateOperationsInput | string | null
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logo_url?: NullableStringFieldUpdateOperationsInput | string | null
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamUserCreateInput = {
    created_at?: Date | string
    team: TeamCreateNestedOneWithoutFansInput
    user: UserCreateNestedOneWithoutFavorite_teamsInput
  }

  export type TeamUserUncheckedCreateInput = {
    team_id: string
    user_id: string
    created_at?: Date | string
  }

  export type TeamUserUpdateInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneRequiredWithoutFansNestedInput
    user?: UserUpdateOneRequiredWithoutFavorite_teamsNestedInput
  }

  export type TeamUserUncheckedUpdateInput = {
    team_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamUserCreateManyInput = {
    team_id: string
    user_id: string
    created_at?: Date | string
  }

  export type TeamUserUpdateManyMutationInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamUserUncheckedUpdateManyInput = {
    team_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PredictionCreateInput = {
    id?: string
    outcome: $Enums.PredictionOutcome
    confidence?: number
    is_correct?: boolean | null
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutPredictionsInput
    match: MatchCreateNestedOneWithoutPredictionsInput
  }

  export type PredictionUncheckedCreateInput = {
    id?: string
    user_id: string
    match_id: string
    outcome: $Enums.PredictionOutcome
    confidence?: number
    is_correct?: boolean | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type PredictionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    outcome?: EnumPredictionOutcomeFieldUpdateOperationsInput | $Enums.PredictionOutcome
    confidence?: FloatFieldUpdateOperationsInput | number
    is_correct?: NullableBoolFieldUpdateOperationsInput | boolean | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPredictionsNestedInput
    match?: MatchUpdateOneRequiredWithoutPredictionsNestedInput
  }

  export type PredictionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    match_id?: StringFieldUpdateOperationsInput | string
    outcome?: EnumPredictionOutcomeFieldUpdateOperationsInput | $Enums.PredictionOutcome
    confidence?: FloatFieldUpdateOperationsInput | number
    is_correct?: NullableBoolFieldUpdateOperationsInput | boolean | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PredictionCreateManyInput = {
    id?: string
    user_id: string
    match_id: string
    outcome: $Enums.PredictionOutcome
    confidence?: number
    is_correct?: boolean | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type PredictionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    outcome?: EnumPredictionOutcomeFieldUpdateOperationsInput | $Enums.PredictionOutcome
    confidence?: FloatFieldUpdateOperationsInput | number
    is_correct?: NullableBoolFieldUpdateOperationsInput | boolean | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PredictionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    match_id?: StringFieldUpdateOperationsInput | string
    outcome?: EnumPredictionOutcomeFieldUpdateOperationsInput | $Enums.PredictionOutcome
    confidence?: FloatFieldUpdateOperationsInput | number
    is_correct?: NullableBoolFieldUpdateOperationsInput | boolean | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type ProfileNullableScalarRelationFilter = {
    is?: ProfileWhereInput | null
    isNot?: ProfileWhereInput | null
  }

  export type VerificationCodeListRelationFilter = {
    every?: VerificationCodeWhereInput
    some?: VerificationCodeWhereInput
    none?: VerificationCodeWhereInput
  }

  export type KickListRelationFilter = {
    every?: KickWhereInput
    some?: KickWhereInput
    none?: KickWhereInput
  }

  export type RekickListRelationFilter = {
    every?: RekickWhereInput
    some?: RekickWhereInput
    none?: RekickWhereInput
  }

  export type PredictionListRelationFilter = {
    every?: PredictionWhereInput
    some?: PredictionWhereInput
    none?: PredictionWhereInput
  }

  export type TeamUserListRelationFilter = {
    every?: TeamUserWhereInput
    some?: TeamUserWhereInput
    none?: TeamUserWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type VerificationCodeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type KickOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RekickOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PredictionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TeamUserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    username?: SortOrder
    password?: SortOrder
    role?: SortOrder
    is_verified?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    credibility_score?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    credibility_score?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    username?: SortOrder
    password?: SortOrder
    role?: SortOrder
    is_verified?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    credibility_score?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    username?: SortOrder
    password?: SortOrder
    role?: SortOrder
    is_verified?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    credibility_score?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    credibility_score?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ProfileCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    bio?: SortOrder
    avatar_url?: SortOrder
    cover_url?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ProfileMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    bio?: SortOrder
    avatar_url?: SortOrder
    cover_url?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ProfileMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    bio?: SortOrder
    avatar_url?: SortOrder
    cover_url?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type EnumVerificationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.VerificationType | EnumVerificationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.VerificationType[] | ListEnumVerificationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.VerificationType[] | ListEnumVerificationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumVerificationTypeFilter<$PrismaModel> | $Enums.VerificationType
  }

  export type VerificationCodeCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    user_id?: SortOrder
    type?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    is_used?: SortOrder
  }

  export type VerificationCodeMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    user_id?: SortOrder
    type?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    is_used?: SortOrder
  }

  export type VerificationCodeMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    user_id?: SortOrder
    type?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    is_used?: SortOrder
  }

  export type EnumVerificationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VerificationType | EnumVerificationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.VerificationType[] | ListEnumVerificationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.VerificationType[] | ListEnumVerificationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumVerificationTypeWithAggregatesFilter<$PrismaModel> | $Enums.VerificationType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVerificationTypeFilter<$PrismaModel>
    _max?: NestedEnumVerificationTypeFilter<$PrismaModel>
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type MatchNullableScalarRelationFilter = {
    is?: MatchWhereInput | null
    isNot?: MatchWhereInput | null
  }

  export type KickCountOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    author_id?: SortOrder
    media_urls?: SortOrder
    hashtags?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    is_prediction?: SortOrder
    match_id?: SortOrder
  }

  export type KickMaxOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    author_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    is_prediction?: SortOrder
    match_id?: SortOrder
  }

  export type KickMinOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    author_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    is_prediction?: SortOrder
    match_id?: SortOrder
  }

  export type KickScalarRelationFilter = {
    is?: KickWhereInput
    isNot?: KickWhereInput
  }

  export type RekickCountOrderByAggregateInput = {
    id?: SortOrder
    kick_id?: SortOrder
    user_id?: SortOrder
    comment?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type RekickMaxOrderByAggregateInput = {
    id?: SortOrder
    kick_id?: SortOrder
    user_id?: SortOrder
    comment?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type RekickMinOrderByAggregateInput = {
    id?: SortOrder
    kick_id?: SortOrder
    user_id?: SortOrder
    comment?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type EnumMatchStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MatchStatus | EnumMatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MatchStatus[] | ListEnumMatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MatchStatus[] | ListEnumMatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMatchStatusFilter<$PrismaModel> | $Enums.MatchStatus
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type TeamScalarRelationFilter = {
    is?: TeamWhereInput
    isNot?: TeamWhereInput
  }

  export type MatchCountOrderByAggregateInput = {
    id?: SortOrder
    external_id?: SortOrder
    home_team_id?: SortOrder
    away_team_id?: SortOrder
    start_time?: SortOrder
    status?: SortOrder
    home_score?: SortOrder
    away_score?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type MatchAvgOrderByAggregateInput = {
    home_score?: SortOrder
    away_score?: SortOrder
  }

  export type MatchMaxOrderByAggregateInput = {
    id?: SortOrder
    external_id?: SortOrder
    home_team_id?: SortOrder
    away_team_id?: SortOrder
    start_time?: SortOrder
    status?: SortOrder
    home_score?: SortOrder
    away_score?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type MatchMinOrderByAggregateInput = {
    id?: SortOrder
    external_id?: SortOrder
    home_team_id?: SortOrder
    away_team_id?: SortOrder
    start_time?: SortOrder
    status?: SortOrder
    home_score?: SortOrder
    away_score?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type MatchSumOrderByAggregateInput = {
    home_score?: SortOrder
    away_score?: SortOrder
  }

  export type EnumMatchStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MatchStatus | EnumMatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MatchStatus[] | ListEnumMatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MatchStatus[] | ListEnumMatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMatchStatusWithAggregatesFilter<$PrismaModel> | $Enums.MatchStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMatchStatusFilter<$PrismaModel>
    _max?: NestedEnumMatchStatusFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type MatchListRelationFilter = {
    every?: MatchWhereInput
    some?: MatchWhereInput
    none?: MatchWhereInput
  }

  export type MatchOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TeamCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    logo_url?: SortOrder
    external_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type TeamMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    logo_url?: SortOrder
    external_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type TeamMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    logo_url?: SortOrder
    external_id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type TeamUserTeam_idUser_idCompoundUniqueInput = {
    team_id: string
    user_id: string
  }

  export type TeamUserCountOrderByAggregateInput = {
    team_id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
  }

  export type TeamUserMaxOrderByAggregateInput = {
    team_id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
  }

  export type TeamUserMinOrderByAggregateInput = {
    team_id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
  }

  export type EnumPredictionOutcomeFilter<$PrismaModel = never> = {
    equals?: $Enums.PredictionOutcome | EnumPredictionOutcomeFieldRefInput<$PrismaModel>
    in?: $Enums.PredictionOutcome[] | ListEnumPredictionOutcomeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PredictionOutcome[] | ListEnumPredictionOutcomeFieldRefInput<$PrismaModel>
    not?: NestedEnumPredictionOutcomeFilter<$PrismaModel> | $Enums.PredictionOutcome
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type MatchScalarRelationFilter = {
    is?: MatchWhereInput
    isNot?: MatchWhereInput
  }

  export type PredictionCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    match_id?: SortOrder
    outcome?: SortOrder
    confidence?: SortOrder
    is_correct?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type PredictionAvgOrderByAggregateInput = {
    confidence?: SortOrder
  }

  export type PredictionMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    match_id?: SortOrder
    outcome?: SortOrder
    confidence?: SortOrder
    is_correct?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type PredictionMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    match_id?: SortOrder
    outcome?: SortOrder
    confidence?: SortOrder
    is_correct?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type PredictionSumOrderByAggregateInput = {
    confidence?: SortOrder
  }

  export type EnumPredictionOutcomeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PredictionOutcome | EnumPredictionOutcomeFieldRefInput<$PrismaModel>
    in?: $Enums.PredictionOutcome[] | ListEnumPredictionOutcomeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PredictionOutcome[] | ListEnumPredictionOutcomeFieldRefInput<$PrismaModel>
    not?: NestedEnumPredictionOutcomeWithAggregatesFilter<$PrismaModel> | $Enums.PredictionOutcome
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPredictionOutcomeFilter<$PrismaModel>
    _max?: NestedEnumPredictionOutcomeFilter<$PrismaModel>
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type ProfileCreateNestedOneWithoutUserInput = {
    create?: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: ProfileCreateOrConnectWithoutUserInput
    connect?: ProfileWhereUniqueInput
  }

  export type VerificationCodeCreateNestedManyWithoutUserInput = {
    create?: XOR<VerificationCodeCreateWithoutUserInput, VerificationCodeUncheckedCreateWithoutUserInput> | VerificationCodeCreateWithoutUserInput[] | VerificationCodeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VerificationCodeCreateOrConnectWithoutUserInput | VerificationCodeCreateOrConnectWithoutUserInput[]
    createMany?: VerificationCodeCreateManyUserInputEnvelope
    connect?: VerificationCodeWhereUniqueInput | VerificationCodeWhereUniqueInput[]
  }

  export type KickCreateNestedManyWithoutAuthorInput = {
    create?: XOR<KickCreateWithoutAuthorInput, KickUncheckedCreateWithoutAuthorInput> | KickCreateWithoutAuthorInput[] | KickUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: KickCreateOrConnectWithoutAuthorInput | KickCreateOrConnectWithoutAuthorInput[]
    createMany?: KickCreateManyAuthorInputEnvelope
    connect?: KickWhereUniqueInput | KickWhereUniqueInput[]
  }

  export type RekickCreateNestedManyWithoutUserInput = {
    create?: XOR<RekickCreateWithoutUserInput, RekickUncheckedCreateWithoutUserInput> | RekickCreateWithoutUserInput[] | RekickUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RekickCreateOrConnectWithoutUserInput | RekickCreateOrConnectWithoutUserInput[]
    createMany?: RekickCreateManyUserInputEnvelope
    connect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
  }

  export type PredictionCreateNestedManyWithoutUserInput = {
    create?: XOR<PredictionCreateWithoutUserInput, PredictionUncheckedCreateWithoutUserInput> | PredictionCreateWithoutUserInput[] | PredictionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PredictionCreateOrConnectWithoutUserInput | PredictionCreateOrConnectWithoutUserInput[]
    createMany?: PredictionCreateManyUserInputEnvelope
    connect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
  }

  export type TeamUserCreateNestedManyWithoutUserInput = {
    create?: XOR<TeamUserCreateWithoutUserInput, TeamUserUncheckedCreateWithoutUserInput> | TeamUserCreateWithoutUserInput[] | TeamUserUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TeamUserCreateOrConnectWithoutUserInput | TeamUserCreateOrConnectWithoutUserInput[]
    createMany?: TeamUserCreateManyUserInputEnvelope
    connect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
  }

  export type ProfileUncheckedCreateNestedOneWithoutUserInput = {
    create?: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: ProfileCreateOrConnectWithoutUserInput
    connect?: ProfileWhereUniqueInput
  }

  export type VerificationCodeUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<VerificationCodeCreateWithoutUserInput, VerificationCodeUncheckedCreateWithoutUserInput> | VerificationCodeCreateWithoutUserInput[] | VerificationCodeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VerificationCodeCreateOrConnectWithoutUserInput | VerificationCodeCreateOrConnectWithoutUserInput[]
    createMany?: VerificationCodeCreateManyUserInputEnvelope
    connect?: VerificationCodeWhereUniqueInput | VerificationCodeWhereUniqueInput[]
  }

  export type KickUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: XOR<KickCreateWithoutAuthorInput, KickUncheckedCreateWithoutAuthorInput> | KickCreateWithoutAuthorInput[] | KickUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: KickCreateOrConnectWithoutAuthorInput | KickCreateOrConnectWithoutAuthorInput[]
    createMany?: KickCreateManyAuthorInputEnvelope
    connect?: KickWhereUniqueInput | KickWhereUniqueInput[]
  }

  export type RekickUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<RekickCreateWithoutUserInput, RekickUncheckedCreateWithoutUserInput> | RekickCreateWithoutUserInput[] | RekickUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RekickCreateOrConnectWithoutUserInput | RekickCreateOrConnectWithoutUserInput[]
    createMany?: RekickCreateManyUserInputEnvelope
    connect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
  }

  export type PredictionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<PredictionCreateWithoutUserInput, PredictionUncheckedCreateWithoutUserInput> | PredictionCreateWithoutUserInput[] | PredictionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PredictionCreateOrConnectWithoutUserInput | PredictionCreateOrConnectWithoutUserInput[]
    createMany?: PredictionCreateManyUserInputEnvelope
    connect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
  }

  export type TeamUserUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TeamUserCreateWithoutUserInput, TeamUserUncheckedCreateWithoutUserInput> | TeamUserCreateWithoutUserInput[] | TeamUserUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TeamUserCreateOrConnectWithoutUserInput | TeamUserCreateOrConnectWithoutUserInput[]
    createMany?: TeamUserCreateManyUserInputEnvelope
    connect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProfileUpdateOneWithoutUserNestedInput = {
    create?: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: ProfileCreateOrConnectWithoutUserInput
    upsert?: ProfileUpsertWithoutUserInput
    disconnect?: ProfileWhereInput | boolean
    delete?: ProfileWhereInput | boolean
    connect?: ProfileWhereUniqueInput
    update?: XOR<XOR<ProfileUpdateToOneWithWhereWithoutUserInput, ProfileUpdateWithoutUserInput>, ProfileUncheckedUpdateWithoutUserInput>
  }

  export type VerificationCodeUpdateManyWithoutUserNestedInput = {
    create?: XOR<VerificationCodeCreateWithoutUserInput, VerificationCodeUncheckedCreateWithoutUserInput> | VerificationCodeCreateWithoutUserInput[] | VerificationCodeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VerificationCodeCreateOrConnectWithoutUserInput | VerificationCodeCreateOrConnectWithoutUserInput[]
    upsert?: VerificationCodeUpsertWithWhereUniqueWithoutUserInput | VerificationCodeUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: VerificationCodeCreateManyUserInputEnvelope
    set?: VerificationCodeWhereUniqueInput | VerificationCodeWhereUniqueInput[]
    disconnect?: VerificationCodeWhereUniqueInput | VerificationCodeWhereUniqueInput[]
    delete?: VerificationCodeWhereUniqueInput | VerificationCodeWhereUniqueInput[]
    connect?: VerificationCodeWhereUniqueInput | VerificationCodeWhereUniqueInput[]
    update?: VerificationCodeUpdateWithWhereUniqueWithoutUserInput | VerificationCodeUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: VerificationCodeUpdateManyWithWhereWithoutUserInput | VerificationCodeUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: VerificationCodeScalarWhereInput | VerificationCodeScalarWhereInput[]
  }

  export type KickUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<KickCreateWithoutAuthorInput, KickUncheckedCreateWithoutAuthorInput> | KickCreateWithoutAuthorInput[] | KickUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: KickCreateOrConnectWithoutAuthorInput | KickCreateOrConnectWithoutAuthorInput[]
    upsert?: KickUpsertWithWhereUniqueWithoutAuthorInput | KickUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: KickCreateManyAuthorInputEnvelope
    set?: KickWhereUniqueInput | KickWhereUniqueInput[]
    disconnect?: KickWhereUniqueInput | KickWhereUniqueInput[]
    delete?: KickWhereUniqueInput | KickWhereUniqueInput[]
    connect?: KickWhereUniqueInput | KickWhereUniqueInput[]
    update?: KickUpdateWithWhereUniqueWithoutAuthorInput | KickUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: KickUpdateManyWithWhereWithoutAuthorInput | KickUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: KickScalarWhereInput | KickScalarWhereInput[]
  }

  export type RekickUpdateManyWithoutUserNestedInput = {
    create?: XOR<RekickCreateWithoutUserInput, RekickUncheckedCreateWithoutUserInput> | RekickCreateWithoutUserInput[] | RekickUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RekickCreateOrConnectWithoutUserInput | RekickCreateOrConnectWithoutUserInput[]
    upsert?: RekickUpsertWithWhereUniqueWithoutUserInput | RekickUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RekickCreateManyUserInputEnvelope
    set?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    disconnect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    delete?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    connect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    update?: RekickUpdateWithWhereUniqueWithoutUserInput | RekickUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RekickUpdateManyWithWhereWithoutUserInput | RekickUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RekickScalarWhereInput | RekickScalarWhereInput[]
  }

  export type PredictionUpdateManyWithoutUserNestedInput = {
    create?: XOR<PredictionCreateWithoutUserInput, PredictionUncheckedCreateWithoutUserInput> | PredictionCreateWithoutUserInput[] | PredictionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PredictionCreateOrConnectWithoutUserInput | PredictionCreateOrConnectWithoutUserInput[]
    upsert?: PredictionUpsertWithWhereUniqueWithoutUserInput | PredictionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PredictionCreateManyUserInputEnvelope
    set?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    disconnect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    delete?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    connect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    update?: PredictionUpdateWithWhereUniqueWithoutUserInput | PredictionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PredictionUpdateManyWithWhereWithoutUserInput | PredictionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PredictionScalarWhereInput | PredictionScalarWhereInput[]
  }

  export type TeamUserUpdateManyWithoutUserNestedInput = {
    create?: XOR<TeamUserCreateWithoutUserInput, TeamUserUncheckedCreateWithoutUserInput> | TeamUserCreateWithoutUserInput[] | TeamUserUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TeamUserCreateOrConnectWithoutUserInput | TeamUserCreateOrConnectWithoutUserInput[]
    upsert?: TeamUserUpsertWithWhereUniqueWithoutUserInput | TeamUserUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TeamUserCreateManyUserInputEnvelope
    set?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    disconnect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    delete?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    connect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    update?: TeamUserUpdateWithWhereUniqueWithoutUserInput | TeamUserUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TeamUserUpdateManyWithWhereWithoutUserInput | TeamUserUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TeamUserScalarWhereInput | TeamUserScalarWhereInput[]
  }

  export type ProfileUncheckedUpdateOneWithoutUserNestedInput = {
    create?: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: ProfileCreateOrConnectWithoutUserInput
    upsert?: ProfileUpsertWithoutUserInput
    disconnect?: ProfileWhereInput | boolean
    delete?: ProfileWhereInput | boolean
    connect?: ProfileWhereUniqueInput
    update?: XOR<XOR<ProfileUpdateToOneWithWhereWithoutUserInput, ProfileUpdateWithoutUserInput>, ProfileUncheckedUpdateWithoutUserInput>
  }

  export type VerificationCodeUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<VerificationCodeCreateWithoutUserInput, VerificationCodeUncheckedCreateWithoutUserInput> | VerificationCodeCreateWithoutUserInput[] | VerificationCodeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VerificationCodeCreateOrConnectWithoutUserInput | VerificationCodeCreateOrConnectWithoutUserInput[]
    upsert?: VerificationCodeUpsertWithWhereUniqueWithoutUserInput | VerificationCodeUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: VerificationCodeCreateManyUserInputEnvelope
    set?: VerificationCodeWhereUniqueInput | VerificationCodeWhereUniqueInput[]
    disconnect?: VerificationCodeWhereUniqueInput | VerificationCodeWhereUniqueInput[]
    delete?: VerificationCodeWhereUniqueInput | VerificationCodeWhereUniqueInput[]
    connect?: VerificationCodeWhereUniqueInput | VerificationCodeWhereUniqueInput[]
    update?: VerificationCodeUpdateWithWhereUniqueWithoutUserInput | VerificationCodeUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: VerificationCodeUpdateManyWithWhereWithoutUserInput | VerificationCodeUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: VerificationCodeScalarWhereInput | VerificationCodeScalarWhereInput[]
  }

  export type KickUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<KickCreateWithoutAuthorInput, KickUncheckedCreateWithoutAuthorInput> | KickCreateWithoutAuthorInput[] | KickUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: KickCreateOrConnectWithoutAuthorInput | KickCreateOrConnectWithoutAuthorInput[]
    upsert?: KickUpsertWithWhereUniqueWithoutAuthorInput | KickUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: KickCreateManyAuthorInputEnvelope
    set?: KickWhereUniqueInput | KickWhereUniqueInput[]
    disconnect?: KickWhereUniqueInput | KickWhereUniqueInput[]
    delete?: KickWhereUniqueInput | KickWhereUniqueInput[]
    connect?: KickWhereUniqueInput | KickWhereUniqueInput[]
    update?: KickUpdateWithWhereUniqueWithoutAuthorInput | KickUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: KickUpdateManyWithWhereWithoutAuthorInput | KickUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: KickScalarWhereInput | KickScalarWhereInput[]
  }

  export type RekickUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<RekickCreateWithoutUserInput, RekickUncheckedCreateWithoutUserInput> | RekickCreateWithoutUserInput[] | RekickUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RekickCreateOrConnectWithoutUserInput | RekickCreateOrConnectWithoutUserInput[]
    upsert?: RekickUpsertWithWhereUniqueWithoutUserInput | RekickUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RekickCreateManyUserInputEnvelope
    set?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    disconnect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    delete?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    connect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    update?: RekickUpdateWithWhereUniqueWithoutUserInput | RekickUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RekickUpdateManyWithWhereWithoutUserInput | RekickUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RekickScalarWhereInput | RekickScalarWhereInput[]
  }

  export type PredictionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<PredictionCreateWithoutUserInput, PredictionUncheckedCreateWithoutUserInput> | PredictionCreateWithoutUserInput[] | PredictionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PredictionCreateOrConnectWithoutUserInput | PredictionCreateOrConnectWithoutUserInput[]
    upsert?: PredictionUpsertWithWhereUniqueWithoutUserInput | PredictionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PredictionCreateManyUserInputEnvelope
    set?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    disconnect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    delete?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    connect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    update?: PredictionUpdateWithWhereUniqueWithoutUserInput | PredictionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PredictionUpdateManyWithWhereWithoutUserInput | PredictionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PredictionScalarWhereInput | PredictionScalarWhereInput[]
  }

  export type TeamUserUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<TeamUserCreateWithoutUserInput, TeamUserUncheckedCreateWithoutUserInput> | TeamUserCreateWithoutUserInput[] | TeamUserUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TeamUserCreateOrConnectWithoutUserInput | TeamUserCreateOrConnectWithoutUserInput[]
    upsert?: TeamUserUpsertWithWhereUniqueWithoutUserInput | TeamUserUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TeamUserCreateManyUserInputEnvelope
    set?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    disconnect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    delete?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    connect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    update?: TeamUserUpdateWithWhereUniqueWithoutUserInput | TeamUserUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TeamUserUpdateManyWithWhereWithoutUserInput | TeamUserUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TeamUserScalarWhereInput | TeamUserScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutProfileInput = {
    create?: XOR<UserCreateWithoutProfileInput, UserUncheckedCreateWithoutProfileInput>
    connectOrCreate?: UserCreateOrConnectWithoutProfileInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutProfileNestedInput = {
    create?: XOR<UserCreateWithoutProfileInput, UserUncheckedCreateWithoutProfileInput>
    connectOrCreate?: UserCreateOrConnectWithoutProfileInput
    upsert?: UserUpsertWithoutProfileInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutProfileInput, UserUpdateWithoutProfileInput>, UserUncheckedUpdateWithoutProfileInput>
  }

  export type UserCreateNestedOneWithoutVerification_codesInput = {
    create?: XOR<UserCreateWithoutVerification_codesInput, UserUncheckedCreateWithoutVerification_codesInput>
    connectOrCreate?: UserCreateOrConnectWithoutVerification_codesInput
    connect?: UserWhereUniqueInput
  }

  export type EnumVerificationTypeFieldUpdateOperationsInput = {
    set?: $Enums.VerificationType
  }

  export type UserUpdateOneRequiredWithoutVerification_codesNestedInput = {
    create?: XOR<UserCreateWithoutVerification_codesInput, UserUncheckedCreateWithoutVerification_codesInput>
    connectOrCreate?: UserCreateOrConnectWithoutVerification_codesInput
    upsert?: UserUpsertWithoutVerification_codesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutVerification_codesInput, UserUpdateWithoutVerification_codesInput>, UserUncheckedUpdateWithoutVerification_codesInput>
  }

  export type KickCreatemedia_urlsInput = {
    set: string[]
  }

  export type KickCreatehashtagsInput = {
    set: string[]
  }

  export type UserCreateNestedOneWithoutKicksInput = {
    create?: XOR<UserCreateWithoutKicksInput, UserUncheckedCreateWithoutKicksInput>
    connectOrCreate?: UserCreateOrConnectWithoutKicksInput
    connect?: UserWhereUniqueInput
  }

  export type RekickCreateNestedManyWithoutKickInput = {
    create?: XOR<RekickCreateWithoutKickInput, RekickUncheckedCreateWithoutKickInput> | RekickCreateWithoutKickInput[] | RekickUncheckedCreateWithoutKickInput[]
    connectOrCreate?: RekickCreateOrConnectWithoutKickInput | RekickCreateOrConnectWithoutKickInput[]
    createMany?: RekickCreateManyKickInputEnvelope
    connect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
  }

  export type MatchCreateNestedOneWithoutKicksInput = {
    create?: XOR<MatchCreateWithoutKicksInput, MatchUncheckedCreateWithoutKicksInput>
    connectOrCreate?: MatchCreateOrConnectWithoutKicksInput
    connect?: MatchWhereUniqueInput
  }

  export type RekickUncheckedCreateNestedManyWithoutKickInput = {
    create?: XOR<RekickCreateWithoutKickInput, RekickUncheckedCreateWithoutKickInput> | RekickCreateWithoutKickInput[] | RekickUncheckedCreateWithoutKickInput[]
    connectOrCreate?: RekickCreateOrConnectWithoutKickInput | RekickCreateOrConnectWithoutKickInput[]
    createMany?: RekickCreateManyKickInputEnvelope
    connect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
  }

  export type KickUpdatemedia_urlsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type KickUpdatehashtagsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type UserUpdateOneRequiredWithoutKicksNestedInput = {
    create?: XOR<UserCreateWithoutKicksInput, UserUncheckedCreateWithoutKicksInput>
    connectOrCreate?: UserCreateOrConnectWithoutKicksInput
    upsert?: UserUpsertWithoutKicksInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutKicksInput, UserUpdateWithoutKicksInput>, UserUncheckedUpdateWithoutKicksInput>
  }

  export type RekickUpdateManyWithoutKickNestedInput = {
    create?: XOR<RekickCreateWithoutKickInput, RekickUncheckedCreateWithoutKickInput> | RekickCreateWithoutKickInput[] | RekickUncheckedCreateWithoutKickInput[]
    connectOrCreate?: RekickCreateOrConnectWithoutKickInput | RekickCreateOrConnectWithoutKickInput[]
    upsert?: RekickUpsertWithWhereUniqueWithoutKickInput | RekickUpsertWithWhereUniqueWithoutKickInput[]
    createMany?: RekickCreateManyKickInputEnvelope
    set?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    disconnect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    delete?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    connect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    update?: RekickUpdateWithWhereUniqueWithoutKickInput | RekickUpdateWithWhereUniqueWithoutKickInput[]
    updateMany?: RekickUpdateManyWithWhereWithoutKickInput | RekickUpdateManyWithWhereWithoutKickInput[]
    deleteMany?: RekickScalarWhereInput | RekickScalarWhereInput[]
  }

  export type MatchUpdateOneWithoutKicksNestedInput = {
    create?: XOR<MatchCreateWithoutKicksInput, MatchUncheckedCreateWithoutKicksInput>
    connectOrCreate?: MatchCreateOrConnectWithoutKicksInput
    upsert?: MatchUpsertWithoutKicksInput
    disconnect?: MatchWhereInput | boolean
    delete?: MatchWhereInput | boolean
    connect?: MatchWhereUniqueInput
    update?: XOR<XOR<MatchUpdateToOneWithWhereWithoutKicksInput, MatchUpdateWithoutKicksInput>, MatchUncheckedUpdateWithoutKicksInput>
  }

  export type RekickUncheckedUpdateManyWithoutKickNestedInput = {
    create?: XOR<RekickCreateWithoutKickInput, RekickUncheckedCreateWithoutKickInput> | RekickCreateWithoutKickInput[] | RekickUncheckedCreateWithoutKickInput[]
    connectOrCreate?: RekickCreateOrConnectWithoutKickInput | RekickCreateOrConnectWithoutKickInput[]
    upsert?: RekickUpsertWithWhereUniqueWithoutKickInput | RekickUpsertWithWhereUniqueWithoutKickInput[]
    createMany?: RekickCreateManyKickInputEnvelope
    set?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    disconnect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    delete?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    connect?: RekickWhereUniqueInput | RekickWhereUniqueInput[]
    update?: RekickUpdateWithWhereUniqueWithoutKickInput | RekickUpdateWithWhereUniqueWithoutKickInput[]
    updateMany?: RekickUpdateManyWithWhereWithoutKickInput | RekickUpdateManyWithWhereWithoutKickInput[]
    deleteMany?: RekickScalarWhereInput | RekickScalarWhereInput[]
  }

  export type KickCreateNestedOneWithoutRekicksInput = {
    create?: XOR<KickCreateWithoutRekicksInput, KickUncheckedCreateWithoutRekicksInput>
    connectOrCreate?: KickCreateOrConnectWithoutRekicksInput
    connect?: KickWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutRekicksInput = {
    create?: XOR<UserCreateWithoutRekicksInput, UserUncheckedCreateWithoutRekicksInput>
    connectOrCreate?: UserCreateOrConnectWithoutRekicksInput
    connect?: UserWhereUniqueInput
  }

  export type KickUpdateOneRequiredWithoutRekicksNestedInput = {
    create?: XOR<KickCreateWithoutRekicksInput, KickUncheckedCreateWithoutRekicksInput>
    connectOrCreate?: KickCreateOrConnectWithoutRekicksInput
    upsert?: KickUpsertWithoutRekicksInput
    connect?: KickWhereUniqueInput
    update?: XOR<XOR<KickUpdateToOneWithWhereWithoutRekicksInput, KickUpdateWithoutRekicksInput>, KickUncheckedUpdateWithoutRekicksInput>
  }

  export type UserUpdateOneRequiredWithoutRekicksNestedInput = {
    create?: XOR<UserCreateWithoutRekicksInput, UserUncheckedCreateWithoutRekicksInput>
    connectOrCreate?: UserCreateOrConnectWithoutRekicksInput
    upsert?: UserUpsertWithoutRekicksInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutRekicksInput, UserUpdateWithoutRekicksInput>, UserUncheckedUpdateWithoutRekicksInput>
  }

  export type TeamCreateNestedOneWithoutHome_matchesInput = {
    create?: XOR<TeamCreateWithoutHome_matchesInput, TeamUncheckedCreateWithoutHome_matchesInput>
    connectOrCreate?: TeamCreateOrConnectWithoutHome_matchesInput
    connect?: TeamWhereUniqueInput
  }

  export type TeamCreateNestedOneWithoutAway_matchesInput = {
    create?: XOR<TeamCreateWithoutAway_matchesInput, TeamUncheckedCreateWithoutAway_matchesInput>
    connectOrCreate?: TeamCreateOrConnectWithoutAway_matchesInput
    connect?: TeamWhereUniqueInput
  }

  export type PredictionCreateNestedManyWithoutMatchInput = {
    create?: XOR<PredictionCreateWithoutMatchInput, PredictionUncheckedCreateWithoutMatchInput> | PredictionCreateWithoutMatchInput[] | PredictionUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: PredictionCreateOrConnectWithoutMatchInput | PredictionCreateOrConnectWithoutMatchInput[]
    createMany?: PredictionCreateManyMatchInputEnvelope
    connect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
  }

  export type KickCreateNestedManyWithoutMatchInput = {
    create?: XOR<KickCreateWithoutMatchInput, KickUncheckedCreateWithoutMatchInput> | KickCreateWithoutMatchInput[] | KickUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: KickCreateOrConnectWithoutMatchInput | KickCreateOrConnectWithoutMatchInput[]
    createMany?: KickCreateManyMatchInputEnvelope
    connect?: KickWhereUniqueInput | KickWhereUniqueInput[]
  }

  export type PredictionUncheckedCreateNestedManyWithoutMatchInput = {
    create?: XOR<PredictionCreateWithoutMatchInput, PredictionUncheckedCreateWithoutMatchInput> | PredictionCreateWithoutMatchInput[] | PredictionUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: PredictionCreateOrConnectWithoutMatchInput | PredictionCreateOrConnectWithoutMatchInput[]
    createMany?: PredictionCreateManyMatchInputEnvelope
    connect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
  }

  export type KickUncheckedCreateNestedManyWithoutMatchInput = {
    create?: XOR<KickCreateWithoutMatchInput, KickUncheckedCreateWithoutMatchInput> | KickCreateWithoutMatchInput[] | KickUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: KickCreateOrConnectWithoutMatchInput | KickCreateOrConnectWithoutMatchInput[]
    createMany?: KickCreateManyMatchInputEnvelope
    connect?: KickWhereUniqueInput | KickWhereUniqueInput[]
  }

  export type EnumMatchStatusFieldUpdateOperationsInput = {
    set?: $Enums.MatchStatus
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type TeamUpdateOneRequiredWithoutHome_matchesNestedInput = {
    create?: XOR<TeamCreateWithoutHome_matchesInput, TeamUncheckedCreateWithoutHome_matchesInput>
    connectOrCreate?: TeamCreateOrConnectWithoutHome_matchesInput
    upsert?: TeamUpsertWithoutHome_matchesInput
    connect?: TeamWhereUniqueInput
    update?: XOR<XOR<TeamUpdateToOneWithWhereWithoutHome_matchesInput, TeamUpdateWithoutHome_matchesInput>, TeamUncheckedUpdateWithoutHome_matchesInput>
  }

  export type TeamUpdateOneRequiredWithoutAway_matchesNestedInput = {
    create?: XOR<TeamCreateWithoutAway_matchesInput, TeamUncheckedCreateWithoutAway_matchesInput>
    connectOrCreate?: TeamCreateOrConnectWithoutAway_matchesInput
    upsert?: TeamUpsertWithoutAway_matchesInput
    connect?: TeamWhereUniqueInput
    update?: XOR<XOR<TeamUpdateToOneWithWhereWithoutAway_matchesInput, TeamUpdateWithoutAway_matchesInput>, TeamUncheckedUpdateWithoutAway_matchesInput>
  }

  export type PredictionUpdateManyWithoutMatchNestedInput = {
    create?: XOR<PredictionCreateWithoutMatchInput, PredictionUncheckedCreateWithoutMatchInput> | PredictionCreateWithoutMatchInput[] | PredictionUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: PredictionCreateOrConnectWithoutMatchInput | PredictionCreateOrConnectWithoutMatchInput[]
    upsert?: PredictionUpsertWithWhereUniqueWithoutMatchInput | PredictionUpsertWithWhereUniqueWithoutMatchInput[]
    createMany?: PredictionCreateManyMatchInputEnvelope
    set?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    disconnect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    delete?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    connect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    update?: PredictionUpdateWithWhereUniqueWithoutMatchInput | PredictionUpdateWithWhereUniqueWithoutMatchInput[]
    updateMany?: PredictionUpdateManyWithWhereWithoutMatchInput | PredictionUpdateManyWithWhereWithoutMatchInput[]
    deleteMany?: PredictionScalarWhereInput | PredictionScalarWhereInput[]
  }

  export type KickUpdateManyWithoutMatchNestedInput = {
    create?: XOR<KickCreateWithoutMatchInput, KickUncheckedCreateWithoutMatchInput> | KickCreateWithoutMatchInput[] | KickUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: KickCreateOrConnectWithoutMatchInput | KickCreateOrConnectWithoutMatchInput[]
    upsert?: KickUpsertWithWhereUniqueWithoutMatchInput | KickUpsertWithWhereUniqueWithoutMatchInput[]
    createMany?: KickCreateManyMatchInputEnvelope
    set?: KickWhereUniqueInput | KickWhereUniqueInput[]
    disconnect?: KickWhereUniqueInput | KickWhereUniqueInput[]
    delete?: KickWhereUniqueInput | KickWhereUniqueInput[]
    connect?: KickWhereUniqueInput | KickWhereUniqueInput[]
    update?: KickUpdateWithWhereUniqueWithoutMatchInput | KickUpdateWithWhereUniqueWithoutMatchInput[]
    updateMany?: KickUpdateManyWithWhereWithoutMatchInput | KickUpdateManyWithWhereWithoutMatchInput[]
    deleteMany?: KickScalarWhereInput | KickScalarWhereInput[]
  }

  export type PredictionUncheckedUpdateManyWithoutMatchNestedInput = {
    create?: XOR<PredictionCreateWithoutMatchInput, PredictionUncheckedCreateWithoutMatchInput> | PredictionCreateWithoutMatchInput[] | PredictionUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: PredictionCreateOrConnectWithoutMatchInput | PredictionCreateOrConnectWithoutMatchInput[]
    upsert?: PredictionUpsertWithWhereUniqueWithoutMatchInput | PredictionUpsertWithWhereUniqueWithoutMatchInput[]
    createMany?: PredictionCreateManyMatchInputEnvelope
    set?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    disconnect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    delete?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    connect?: PredictionWhereUniqueInput | PredictionWhereUniqueInput[]
    update?: PredictionUpdateWithWhereUniqueWithoutMatchInput | PredictionUpdateWithWhereUniqueWithoutMatchInput[]
    updateMany?: PredictionUpdateManyWithWhereWithoutMatchInput | PredictionUpdateManyWithWhereWithoutMatchInput[]
    deleteMany?: PredictionScalarWhereInput | PredictionScalarWhereInput[]
  }

  export type KickUncheckedUpdateManyWithoutMatchNestedInput = {
    create?: XOR<KickCreateWithoutMatchInput, KickUncheckedCreateWithoutMatchInput> | KickCreateWithoutMatchInput[] | KickUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: KickCreateOrConnectWithoutMatchInput | KickCreateOrConnectWithoutMatchInput[]
    upsert?: KickUpsertWithWhereUniqueWithoutMatchInput | KickUpsertWithWhereUniqueWithoutMatchInput[]
    createMany?: KickCreateManyMatchInputEnvelope
    set?: KickWhereUniqueInput | KickWhereUniqueInput[]
    disconnect?: KickWhereUniqueInput | KickWhereUniqueInput[]
    delete?: KickWhereUniqueInput | KickWhereUniqueInput[]
    connect?: KickWhereUniqueInput | KickWhereUniqueInput[]
    update?: KickUpdateWithWhereUniqueWithoutMatchInput | KickUpdateWithWhereUniqueWithoutMatchInput[]
    updateMany?: KickUpdateManyWithWhereWithoutMatchInput | KickUpdateManyWithWhereWithoutMatchInput[]
    deleteMany?: KickScalarWhereInput | KickScalarWhereInput[]
  }

  export type MatchCreateNestedManyWithoutHome_teamInput = {
    create?: XOR<MatchCreateWithoutHome_teamInput, MatchUncheckedCreateWithoutHome_teamInput> | MatchCreateWithoutHome_teamInput[] | MatchUncheckedCreateWithoutHome_teamInput[]
    connectOrCreate?: MatchCreateOrConnectWithoutHome_teamInput | MatchCreateOrConnectWithoutHome_teamInput[]
    createMany?: MatchCreateManyHome_teamInputEnvelope
    connect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
  }

  export type MatchCreateNestedManyWithoutAway_teamInput = {
    create?: XOR<MatchCreateWithoutAway_teamInput, MatchUncheckedCreateWithoutAway_teamInput> | MatchCreateWithoutAway_teamInput[] | MatchUncheckedCreateWithoutAway_teamInput[]
    connectOrCreate?: MatchCreateOrConnectWithoutAway_teamInput | MatchCreateOrConnectWithoutAway_teamInput[]
    createMany?: MatchCreateManyAway_teamInputEnvelope
    connect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
  }

  export type TeamUserCreateNestedManyWithoutTeamInput = {
    create?: XOR<TeamUserCreateWithoutTeamInput, TeamUserUncheckedCreateWithoutTeamInput> | TeamUserCreateWithoutTeamInput[] | TeamUserUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamUserCreateOrConnectWithoutTeamInput | TeamUserCreateOrConnectWithoutTeamInput[]
    createMany?: TeamUserCreateManyTeamInputEnvelope
    connect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
  }

  export type MatchUncheckedCreateNestedManyWithoutHome_teamInput = {
    create?: XOR<MatchCreateWithoutHome_teamInput, MatchUncheckedCreateWithoutHome_teamInput> | MatchCreateWithoutHome_teamInput[] | MatchUncheckedCreateWithoutHome_teamInput[]
    connectOrCreate?: MatchCreateOrConnectWithoutHome_teamInput | MatchCreateOrConnectWithoutHome_teamInput[]
    createMany?: MatchCreateManyHome_teamInputEnvelope
    connect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
  }

  export type MatchUncheckedCreateNestedManyWithoutAway_teamInput = {
    create?: XOR<MatchCreateWithoutAway_teamInput, MatchUncheckedCreateWithoutAway_teamInput> | MatchCreateWithoutAway_teamInput[] | MatchUncheckedCreateWithoutAway_teamInput[]
    connectOrCreate?: MatchCreateOrConnectWithoutAway_teamInput | MatchCreateOrConnectWithoutAway_teamInput[]
    createMany?: MatchCreateManyAway_teamInputEnvelope
    connect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
  }

  export type TeamUserUncheckedCreateNestedManyWithoutTeamInput = {
    create?: XOR<TeamUserCreateWithoutTeamInput, TeamUserUncheckedCreateWithoutTeamInput> | TeamUserCreateWithoutTeamInput[] | TeamUserUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamUserCreateOrConnectWithoutTeamInput | TeamUserCreateOrConnectWithoutTeamInput[]
    createMany?: TeamUserCreateManyTeamInputEnvelope
    connect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
  }

  export type MatchUpdateManyWithoutHome_teamNestedInput = {
    create?: XOR<MatchCreateWithoutHome_teamInput, MatchUncheckedCreateWithoutHome_teamInput> | MatchCreateWithoutHome_teamInput[] | MatchUncheckedCreateWithoutHome_teamInput[]
    connectOrCreate?: MatchCreateOrConnectWithoutHome_teamInput | MatchCreateOrConnectWithoutHome_teamInput[]
    upsert?: MatchUpsertWithWhereUniqueWithoutHome_teamInput | MatchUpsertWithWhereUniqueWithoutHome_teamInput[]
    createMany?: MatchCreateManyHome_teamInputEnvelope
    set?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    disconnect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    delete?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    connect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    update?: MatchUpdateWithWhereUniqueWithoutHome_teamInput | MatchUpdateWithWhereUniqueWithoutHome_teamInput[]
    updateMany?: MatchUpdateManyWithWhereWithoutHome_teamInput | MatchUpdateManyWithWhereWithoutHome_teamInput[]
    deleteMany?: MatchScalarWhereInput | MatchScalarWhereInput[]
  }

  export type MatchUpdateManyWithoutAway_teamNestedInput = {
    create?: XOR<MatchCreateWithoutAway_teamInput, MatchUncheckedCreateWithoutAway_teamInput> | MatchCreateWithoutAway_teamInput[] | MatchUncheckedCreateWithoutAway_teamInput[]
    connectOrCreate?: MatchCreateOrConnectWithoutAway_teamInput | MatchCreateOrConnectWithoutAway_teamInput[]
    upsert?: MatchUpsertWithWhereUniqueWithoutAway_teamInput | MatchUpsertWithWhereUniqueWithoutAway_teamInput[]
    createMany?: MatchCreateManyAway_teamInputEnvelope
    set?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    disconnect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    delete?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    connect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    update?: MatchUpdateWithWhereUniqueWithoutAway_teamInput | MatchUpdateWithWhereUniqueWithoutAway_teamInput[]
    updateMany?: MatchUpdateManyWithWhereWithoutAway_teamInput | MatchUpdateManyWithWhereWithoutAway_teamInput[]
    deleteMany?: MatchScalarWhereInput | MatchScalarWhereInput[]
  }

  export type TeamUserUpdateManyWithoutTeamNestedInput = {
    create?: XOR<TeamUserCreateWithoutTeamInput, TeamUserUncheckedCreateWithoutTeamInput> | TeamUserCreateWithoutTeamInput[] | TeamUserUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamUserCreateOrConnectWithoutTeamInput | TeamUserCreateOrConnectWithoutTeamInput[]
    upsert?: TeamUserUpsertWithWhereUniqueWithoutTeamInput | TeamUserUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: TeamUserCreateManyTeamInputEnvelope
    set?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    disconnect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    delete?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    connect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    update?: TeamUserUpdateWithWhereUniqueWithoutTeamInput | TeamUserUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: TeamUserUpdateManyWithWhereWithoutTeamInput | TeamUserUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: TeamUserScalarWhereInput | TeamUserScalarWhereInput[]
  }

  export type MatchUncheckedUpdateManyWithoutHome_teamNestedInput = {
    create?: XOR<MatchCreateWithoutHome_teamInput, MatchUncheckedCreateWithoutHome_teamInput> | MatchCreateWithoutHome_teamInput[] | MatchUncheckedCreateWithoutHome_teamInput[]
    connectOrCreate?: MatchCreateOrConnectWithoutHome_teamInput | MatchCreateOrConnectWithoutHome_teamInput[]
    upsert?: MatchUpsertWithWhereUniqueWithoutHome_teamInput | MatchUpsertWithWhereUniqueWithoutHome_teamInput[]
    createMany?: MatchCreateManyHome_teamInputEnvelope
    set?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    disconnect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    delete?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    connect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    update?: MatchUpdateWithWhereUniqueWithoutHome_teamInput | MatchUpdateWithWhereUniqueWithoutHome_teamInput[]
    updateMany?: MatchUpdateManyWithWhereWithoutHome_teamInput | MatchUpdateManyWithWhereWithoutHome_teamInput[]
    deleteMany?: MatchScalarWhereInput | MatchScalarWhereInput[]
  }

  export type MatchUncheckedUpdateManyWithoutAway_teamNestedInput = {
    create?: XOR<MatchCreateWithoutAway_teamInput, MatchUncheckedCreateWithoutAway_teamInput> | MatchCreateWithoutAway_teamInput[] | MatchUncheckedCreateWithoutAway_teamInput[]
    connectOrCreate?: MatchCreateOrConnectWithoutAway_teamInput | MatchCreateOrConnectWithoutAway_teamInput[]
    upsert?: MatchUpsertWithWhereUniqueWithoutAway_teamInput | MatchUpsertWithWhereUniqueWithoutAway_teamInput[]
    createMany?: MatchCreateManyAway_teamInputEnvelope
    set?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    disconnect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    delete?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    connect?: MatchWhereUniqueInput | MatchWhereUniqueInput[]
    update?: MatchUpdateWithWhereUniqueWithoutAway_teamInput | MatchUpdateWithWhereUniqueWithoutAway_teamInput[]
    updateMany?: MatchUpdateManyWithWhereWithoutAway_teamInput | MatchUpdateManyWithWhereWithoutAway_teamInput[]
    deleteMany?: MatchScalarWhereInput | MatchScalarWhereInput[]
  }

  export type TeamUserUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: XOR<TeamUserCreateWithoutTeamInput, TeamUserUncheckedCreateWithoutTeamInput> | TeamUserCreateWithoutTeamInput[] | TeamUserUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamUserCreateOrConnectWithoutTeamInput | TeamUserCreateOrConnectWithoutTeamInput[]
    upsert?: TeamUserUpsertWithWhereUniqueWithoutTeamInput | TeamUserUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: TeamUserCreateManyTeamInputEnvelope
    set?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    disconnect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    delete?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    connect?: TeamUserWhereUniqueInput | TeamUserWhereUniqueInput[]
    update?: TeamUserUpdateWithWhereUniqueWithoutTeamInput | TeamUserUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: TeamUserUpdateManyWithWhereWithoutTeamInput | TeamUserUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: TeamUserScalarWhereInput | TeamUserScalarWhereInput[]
  }

  export type TeamCreateNestedOneWithoutFansInput = {
    create?: XOR<TeamCreateWithoutFansInput, TeamUncheckedCreateWithoutFansInput>
    connectOrCreate?: TeamCreateOrConnectWithoutFansInput
    connect?: TeamWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutFavorite_teamsInput = {
    create?: XOR<UserCreateWithoutFavorite_teamsInput, UserUncheckedCreateWithoutFavorite_teamsInput>
    connectOrCreate?: UserCreateOrConnectWithoutFavorite_teamsInput
    connect?: UserWhereUniqueInput
  }

  export type TeamUpdateOneRequiredWithoutFansNestedInput = {
    create?: XOR<TeamCreateWithoutFansInput, TeamUncheckedCreateWithoutFansInput>
    connectOrCreate?: TeamCreateOrConnectWithoutFansInput
    upsert?: TeamUpsertWithoutFansInput
    connect?: TeamWhereUniqueInput
    update?: XOR<XOR<TeamUpdateToOneWithWhereWithoutFansInput, TeamUpdateWithoutFansInput>, TeamUncheckedUpdateWithoutFansInput>
  }

  export type UserUpdateOneRequiredWithoutFavorite_teamsNestedInput = {
    create?: XOR<UserCreateWithoutFavorite_teamsInput, UserUncheckedCreateWithoutFavorite_teamsInput>
    connectOrCreate?: UserCreateOrConnectWithoutFavorite_teamsInput
    upsert?: UserUpsertWithoutFavorite_teamsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutFavorite_teamsInput, UserUpdateWithoutFavorite_teamsInput>, UserUncheckedUpdateWithoutFavorite_teamsInput>
  }

  export type UserCreateNestedOneWithoutPredictionsInput = {
    create?: XOR<UserCreateWithoutPredictionsInput, UserUncheckedCreateWithoutPredictionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPredictionsInput
    connect?: UserWhereUniqueInput
  }

  export type MatchCreateNestedOneWithoutPredictionsInput = {
    create?: XOR<MatchCreateWithoutPredictionsInput, MatchUncheckedCreateWithoutPredictionsInput>
    connectOrCreate?: MatchCreateOrConnectWithoutPredictionsInput
    connect?: MatchWhereUniqueInput
  }

  export type EnumPredictionOutcomeFieldUpdateOperationsInput = {
    set?: $Enums.PredictionOutcome
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type UserUpdateOneRequiredWithoutPredictionsNestedInput = {
    create?: XOR<UserCreateWithoutPredictionsInput, UserUncheckedCreateWithoutPredictionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPredictionsInput
    upsert?: UserUpsertWithoutPredictionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPredictionsInput, UserUpdateWithoutPredictionsInput>, UserUncheckedUpdateWithoutPredictionsInput>
  }

  export type MatchUpdateOneRequiredWithoutPredictionsNestedInput = {
    create?: XOR<MatchCreateWithoutPredictionsInput, MatchUncheckedCreateWithoutPredictionsInput>
    connectOrCreate?: MatchCreateOrConnectWithoutPredictionsInput
    upsert?: MatchUpsertWithoutPredictionsInput
    connect?: MatchWhereUniqueInput
    update?: XOR<XOR<MatchUpdateToOneWithWhereWithoutPredictionsInput, MatchUpdateWithoutPredictionsInput>, MatchUncheckedUpdateWithoutPredictionsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedEnumVerificationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.VerificationType | EnumVerificationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.VerificationType[] | ListEnumVerificationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.VerificationType[] | ListEnumVerificationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumVerificationTypeFilter<$PrismaModel> | $Enums.VerificationType
  }

  export type NestedEnumVerificationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VerificationType | EnumVerificationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.VerificationType[] | ListEnumVerificationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.VerificationType[] | ListEnumVerificationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumVerificationTypeWithAggregatesFilter<$PrismaModel> | $Enums.VerificationType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVerificationTypeFilter<$PrismaModel>
    _max?: NestedEnumVerificationTypeFilter<$PrismaModel>
  }

  export type NestedEnumMatchStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MatchStatus | EnumMatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MatchStatus[] | ListEnumMatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MatchStatus[] | ListEnumMatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMatchStatusFilter<$PrismaModel> | $Enums.MatchStatus
  }

  export type NestedEnumMatchStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MatchStatus | EnumMatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MatchStatus[] | ListEnumMatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MatchStatus[] | ListEnumMatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMatchStatusWithAggregatesFilter<$PrismaModel> | $Enums.MatchStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMatchStatusFilter<$PrismaModel>
    _max?: NestedEnumMatchStatusFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumPredictionOutcomeFilter<$PrismaModel = never> = {
    equals?: $Enums.PredictionOutcome | EnumPredictionOutcomeFieldRefInput<$PrismaModel>
    in?: $Enums.PredictionOutcome[] | ListEnumPredictionOutcomeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PredictionOutcome[] | ListEnumPredictionOutcomeFieldRefInput<$PrismaModel>
    not?: NestedEnumPredictionOutcomeFilter<$PrismaModel> | $Enums.PredictionOutcome
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type NestedEnumPredictionOutcomeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PredictionOutcome | EnumPredictionOutcomeFieldRefInput<$PrismaModel>
    in?: $Enums.PredictionOutcome[] | ListEnumPredictionOutcomeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PredictionOutcome[] | ListEnumPredictionOutcomeFieldRefInput<$PrismaModel>
    not?: NestedEnumPredictionOutcomeWithAggregatesFilter<$PrismaModel> | $Enums.PredictionOutcome
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPredictionOutcomeFilter<$PrismaModel>
    _max?: NestedEnumPredictionOutcomeFilter<$PrismaModel>
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type ProfileCreateWithoutUserInput = {
    id?: string
    bio?: string | null
    avatar_url?: string | null
    cover_url?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ProfileUncheckedCreateWithoutUserInput = {
    id?: string
    bio?: string | null
    avatar_url?: string | null
    cover_url?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ProfileCreateOrConnectWithoutUserInput = {
    where: ProfileWhereUniqueInput
    create: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
  }

  export type VerificationCodeCreateWithoutUserInput = {
    id?: string
    code: string
    type: $Enums.VerificationType
    expires_at: Date | string
    created_at?: Date | string
    is_used?: boolean
  }

  export type VerificationCodeUncheckedCreateWithoutUserInput = {
    id?: string
    code: string
    type: $Enums.VerificationType
    expires_at: Date | string
    created_at?: Date | string
    is_used?: boolean
  }

  export type VerificationCodeCreateOrConnectWithoutUserInput = {
    where: VerificationCodeWhereUniqueInput
    create: XOR<VerificationCodeCreateWithoutUserInput, VerificationCodeUncheckedCreateWithoutUserInput>
  }

  export type VerificationCodeCreateManyUserInputEnvelope = {
    data: VerificationCodeCreateManyUserInput | VerificationCodeCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type KickCreateWithoutAuthorInput = {
    id?: string
    content: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
    rekicks?: RekickCreateNestedManyWithoutKickInput
    match?: MatchCreateNestedOneWithoutKicksInput
  }

  export type KickUncheckedCreateWithoutAuthorInput = {
    id?: string
    content: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
    match_id?: string | null
    rekicks?: RekickUncheckedCreateNestedManyWithoutKickInput
  }

  export type KickCreateOrConnectWithoutAuthorInput = {
    where: KickWhereUniqueInput
    create: XOR<KickCreateWithoutAuthorInput, KickUncheckedCreateWithoutAuthorInput>
  }

  export type KickCreateManyAuthorInputEnvelope = {
    data: KickCreateManyAuthorInput | KickCreateManyAuthorInput[]
    skipDuplicates?: boolean
  }

  export type RekickCreateWithoutUserInput = {
    id?: string
    comment?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    kick: KickCreateNestedOneWithoutRekicksInput
  }

  export type RekickUncheckedCreateWithoutUserInput = {
    id?: string
    kick_id: string
    comment?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type RekickCreateOrConnectWithoutUserInput = {
    where: RekickWhereUniqueInput
    create: XOR<RekickCreateWithoutUserInput, RekickUncheckedCreateWithoutUserInput>
  }

  export type RekickCreateManyUserInputEnvelope = {
    data: RekickCreateManyUserInput | RekickCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type PredictionCreateWithoutUserInput = {
    id?: string
    outcome: $Enums.PredictionOutcome
    confidence?: number
    is_correct?: boolean | null
    created_at?: Date | string
    updated_at?: Date | string
    match: MatchCreateNestedOneWithoutPredictionsInput
  }

  export type PredictionUncheckedCreateWithoutUserInput = {
    id?: string
    match_id: string
    outcome: $Enums.PredictionOutcome
    confidence?: number
    is_correct?: boolean | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type PredictionCreateOrConnectWithoutUserInput = {
    where: PredictionWhereUniqueInput
    create: XOR<PredictionCreateWithoutUserInput, PredictionUncheckedCreateWithoutUserInput>
  }

  export type PredictionCreateManyUserInputEnvelope = {
    data: PredictionCreateManyUserInput | PredictionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type TeamUserCreateWithoutUserInput = {
    created_at?: Date | string
    team: TeamCreateNestedOneWithoutFansInput
  }

  export type TeamUserUncheckedCreateWithoutUserInput = {
    team_id: string
    created_at?: Date | string
  }

  export type TeamUserCreateOrConnectWithoutUserInput = {
    where: TeamUserWhereUniqueInput
    create: XOR<TeamUserCreateWithoutUserInput, TeamUserUncheckedCreateWithoutUserInput>
  }

  export type TeamUserCreateManyUserInputEnvelope = {
    data: TeamUserCreateManyUserInput | TeamUserCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ProfileUpsertWithoutUserInput = {
    update: XOR<ProfileUpdateWithoutUserInput, ProfileUncheckedUpdateWithoutUserInput>
    create: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
    where?: ProfileWhereInput
  }

  export type ProfileUpdateToOneWithWhereWithoutUserInput = {
    where?: ProfileWhereInput
    data: XOR<ProfileUpdateWithoutUserInput, ProfileUncheckedUpdateWithoutUserInput>
  }

  export type ProfileUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    cover_url?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProfileUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    cover_url?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationCodeUpsertWithWhereUniqueWithoutUserInput = {
    where: VerificationCodeWhereUniqueInput
    update: XOR<VerificationCodeUpdateWithoutUserInput, VerificationCodeUncheckedUpdateWithoutUserInput>
    create: XOR<VerificationCodeCreateWithoutUserInput, VerificationCodeUncheckedCreateWithoutUserInput>
  }

  export type VerificationCodeUpdateWithWhereUniqueWithoutUserInput = {
    where: VerificationCodeWhereUniqueInput
    data: XOR<VerificationCodeUpdateWithoutUserInput, VerificationCodeUncheckedUpdateWithoutUserInput>
  }

  export type VerificationCodeUpdateManyWithWhereWithoutUserInput = {
    where: VerificationCodeScalarWhereInput
    data: XOR<VerificationCodeUpdateManyMutationInput, VerificationCodeUncheckedUpdateManyWithoutUserInput>
  }

  export type VerificationCodeScalarWhereInput = {
    AND?: VerificationCodeScalarWhereInput | VerificationCodeScalarWhereInput[]
    OR?: VerificationCodeScalarWhereInput[]
    NOT?: VerificationCodeScalarWhereInput | VerificationCodeScalarWhereInput[]
    id?: StringFilter<"VerificationCode"> | string
    code?: StringFilter<"VerificationCode"> | string
    user_id?: StringFilter<"VerificationCode"> | string
    type?: EnumVerificationTypeFilter<"VerificationCode"> | $Enums.VerificationType
    expires_at?: DateTimeFilter<"VerificationCode"> | Date | string
    created_at?: DateTimeFilter<"VerificationCode"> | Date | string
    is_used?: BoolFilter<"VerificationCode"> | boolean
  }

  export type KickUpsertWithWhereUniqueWithoutAuthorInput = {
    where: KickWhereUniqueInput
    update: XOR<KickUpdateWithoutAuthorInput, KickUncheckedUpdateWithoutAuthorInput>
    create: XOR<KickCreateWithoutAuthorInput, KickUncheckedCreateWithoutAuthorInput>
  }

  export type KickUpdateWithWhereUniqueWithoutAuthorInput = {
    where: KickWhereUniqueInput
    data: XOR<KickUpdateWithoutAuthorInput, KickUncheckedUpdateWithoutAuthorInput>
  }

  export type KickUpdateManyWithWhereWithoutAuthorInput = {
    where: KickScalarWhereInput
    data: XOR<KickUpdateManyMutationInput, KickUncheckedUpdateManyWithoutAuthorInput>
  }

  export type KickScalarWhereInput = {
    AND?: KickScalarWhereInput | KickScalarWhereInput[]
    OR?: KickScalarWhereInput[]
    NOT?: KickScalarWhereInput | KickScalarWhereInput[]
    id?: StringFilter<"Kick"> | string
    content?: StringFilter<"Kick"> | string
    author_id?: StringFilter<"Kick"> | string
    media_urls?: StringNullableListFilter<"Kick">
    hashtags?: StringNullableListFilter<"Kick">
    created_at?: DateTimeFilter<"Kick"> | Date | string
    updated_at?: DateTimeFilter<"Kick"> | Date | string
    is_prediction?: BoolFilter<"Kick"> | boolean
    match_id?: StringNullableFilter<"Kick"> | string | null
  }

  export type RekickUpsertWithWhereUniqueWithoutUserInput = {
    where: RekickWhereUniqueInput
    update: XOR<RekickUpdateWithoutUserInput, RekickUncheckedUpdateWithoutUserInput>
    create: XOR<RekickCreateWithoutUserInput, RekickUncheckedCreateWithoutUserInput>
  }

  export type RekickUpdateWithWhereUniqueWithoutUserInput = {
    where: RekickWhereUniqueInput
    data: XOR<RekickUpdateWithoutUserInput, RekickUncheckedUpdateWithoutUserInput>
  }

  export type RekickUpdateManyWithWhereWithoutUserInput = {
    where: RekickScalarWhereInput
    data: XOR<RekickUpdateManyMutationInput, RekickUncheckedUpdateManyWithoutUserInput>
  }

  export type RekickScalarWhereInput = {
    AND?: RekickScalarWhereInput | RekickScalarWhereInput[]
    OR?: RekickScalarWhereInput[]
    NOT?: RekickScalarWhereInput | RekickScalarWhereInput[]
    id?: StringFilter<"Rekick"> | string
    kick_id?: StringFilter<"Rekick"> | string
    user_id?: StringFilter<"Rekick"> | string
    comment?: StringNullableFilter<"Rekick"> | string | null
    created_at?: DateTimeFilter<"Rekick"> | Date | string
    updated_at?: DateTimeFilter<"Rekick"> | Date | string
  }

  export type PredictionUpsertWithWhereUniqueWithoutUserInput = {
    where: PredictionWhereUniqueInput
    update: XOR<PredictionUpdateWithoutUserInput, PredictionUncheckedUpdateWithoutUserInput>
    create: XOR<PredictionCreateWithoutUserInput, PredictionUncheckedCreateWithoutUserInput>
  }

  export type PredictionUpdateWithWhereUniqueWithoutUserInput = {
    where: PredictionWhereUniqueInput
    data: XOR<PredictionUpdateWithoutUserInput, PredictionUncheckedUpdateWithoutUserInput>
  }

  export type PredictionUpdateManyWithWhereWithoutUserInput = {
    where: PredictionScalarWhereInput
    data: XOR<PredictionUpdateManyMutationInput, PredictionUncheckedUpdateManyWithoutUserInput>
  }

  export type PredictionScalarWhereInput = {
    AND?: PredictionScalarWhereInput | PredictionScalarWhereInput[]
    OR?: PredictionScalarWhereInput[]
    NOT?: PredictionScalarWhereInput | PredictionScalarWhereInput[]
    id?: StringFilter<"Prediction"> | string
    user_id?: StringFilter<"Prediction"> | string
    match_id?: StringFilter<"Prediction"> | string
    outcome?: EnumPredictionOutcomeFilter<"Prediction"> | $Enums.PredictionOutcome
    confidence?: FloatFilter<"Prediction"> | number
    is_correct?: BoolNullableFilter<"Prediction"> | boolean | null
    created_at?: DateTimeFilter<"Prediction"> | Date | string
    updated_at?: DateTimeFilter<"Prediction"> | Date | string
  }

  export type TeamUserUpsertWithWhereUniqueWithoutUserInput = {
    where: TeamUserWhereUniqueInput
    update: XOR<TeamUserUpdateWithoutUserInput, TeamUserUncheckedUpdateWithoutUserInput>
    create: XOR<TeamUserCreateWithoutUserInput, TeamUserUncheckedCreateWithoutUserInput>
  }

  export type TeamUserUpdateWithWhereUniqueWithoutUserInput = {
    where: TeamUserWhereUniqueInput
    data: XOR<TeamUserUpdateWithoutUserInput, TeamUserUncheckedUpdateWithoutUserInput>
  }

  export type TeamUserUpdateManyWithWhereWithoutUserInput = {
    where: TeamUserScalarWhereInput
    data: XOR<TeamUserUpdateManyMutationInput, TeamUserUncheckedUpdateManyWithoutUserInput>
  }

  export type TeamUserScalarWhereInput = {
    AND?: TeamUserScalarWhereInput | TeamUserScalarWhereInput[]
    OR?: TeamUserScalarWhereInput[]
    NOT?: TeamUserScalarWhereInput | TeamUserScalarWhereInput[]
    team_id?: StringFilter<"TeamUser"> | string
    user_id?: StringFilter<"TeamUser"> | string
    created_at?: DateTimeFilter<"TeamUser"> | Date | string
  }

  export type UserCreateWithoutProfileInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    verification_codes?: VerificationCodeCreateNestedManyWithoutUserInput
    kicks?: KickCreateNestedManyWithoutAuthorInput
    rekicks?: RekickCreateNestedManyWithoutUserInput
    predictions?: PredictionCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutProfileInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    verification_codes?: VerificationCodeUncheckedCreateNestedManyWithoutUserInput
    kicks?: KickUncheckedCreateNestedManyWithoutAuthorInput
    rekicks?: RekickUncheckedCreateNestedManyWithoutUserInput
    predictions?: PredictionUncheckedCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutProfileInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutProfileInput, UserUncheckedCreateWithoutProfileInput>
  }

  export type UserUpsertWithoutProfileInput = {
    update: XOR<UserUpdateWithoutProfileInput, UserUncheckedUpdateWithoutProfileInput>
    create: XOR<UserCreateWithoutProfileInput, UserUncheckedCreateWithoutProfileInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutProfileInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutProfileInput, UserUncheckedUpdateWithoutProfileInput>
  }

  export type UserUpdateWithoutProfileInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    verification_codes?: VerificationCodeUpdateManyWithoutUserNestedInput
    kicks?: KickUpdateManyWithoutAuthorNestedInput
    rekicks?: RekickUpdateManyWithoutUserNestedInput
    predictions?: PredictionUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutProfileInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    verification_codes?: VerificationCodeUncheckedUpdateManyWithoutUserNestedInput
    kicks?: KickUncheckedUpdateManyWithoutAuthorNestedInput
    rekicks?: RekickUncheckedUpdateManyWithoutUserNestedInput
    predictions?: PredictionUncheckedUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutVerification_codesInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileCreateNestedOneWithoutUserInput
    kicks?: KickCreateNestedManyWithoutAuthorInput
    rekicks?: RekickCreateNestedManyWithoutUserInput
    predictions?: PredictionCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutVerification_codesInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileUncheckedCreateNestedOneWithoutUserInput
    kicks?: KickUncheckedCreateNestedManyWithoutAuthorInput
    rekicks?: RekickUncheckedCreateNestedManyWithoutUserInput
    predictions?: PredictionUncheckedCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutVerification_codesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutVerification_codesInput, UserUncheckedCreateWithoutVerification_codesInput>
  }

  export type UserUpsertWithoutVerification_codesInput = {
    update: XOR<UserUpdateWithoutVerification_codesInput, UserUncheckedUpdateWithoutVerification_codesInput>
    create: XOR<UserCreateWithoutVerification_codesInput, UserUncheckedCreateWithoutVerification_codesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutVerification_codesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutVerification_codesInput, UserUncheckedUpdateWithoutVerification_codesInput>
  }

  export type UserUpdateWithoutVerification_codesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUpdateOneWithoutUserNestedInput
    kicks?: KickUpdateManyWithoutAuthorNestedInput
    rekicks?: RekickUpdateManyWithoutUserNestedInput
    predictions?: PredictionUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutVerification_codesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUncheckedUpdateOneWithoutUserNestedInput
    kicks?: KickUncheckedUpdateManyWithoutAuthorNestedInput
    rekicks?: RekickUncheckedUpdateManyWithoutUserNestedInput
    predictions?: PredictionUncheckedUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutKicksInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileCreateNestedOneWithoutUserInput
    verification_codes?: VerificationCodeCreateNestedManyWithoutUserInput
    rekicks?: RekickCreateNestedManyWithoutUserInput
    predictions?: PredictionCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutKicksInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileUncheckedCreateNestedOneWithoutUserInput
    verification_codes?: VerificationCodeUncheckedCreateNestedManyWithoutUserInput
    rekicks?: RekickUncheckedCreateNestedManyWithoutUserInput
    predictions?: PredictionUncheckedCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutKicksInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutKicksInput, UserUncheckedCreateWithoutKicksInput>
  }

  export type RekickCreateWithoutKickInput = {
    id?: string
    comment?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutRekicksInput
  }

  export type RekickUncheckedCreateWithoutKickInput = {
    id?: string
    user_id: string
    comment?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type RekickCreateOrConnectWithoutKickInput = {
    where: RekickWhereUniqueInput
    create: XOR<RekickCreateWithoutKickInput, RekickUncheckedCreateWithoutKickInput>
  }

  export type RekickCreateManyKickInputEnvelope = {
    data: RekickCreateManyKickInput | RekickCreateManyKickInput[]
    skipDuplicates?: boolean
  }

  export type MatchCreateWithoutKicksInput = {
    id?: string
    external_id?: string | null
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
    home_team: TeamCreateNestedOneWithoutHome_matchesInput
    away_team: TeamCreateNestedOneWithoutAway_matchesInput
    predictions?: PredictionCreateNestedManyWithoutMatchInput
  }

  export type MatchUncheckedCreateWithoutKicksInput = {
    id?: string
    external_id?: string | null
    home_team_id: string
    away_team_id: string
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
    predictions?: PredictionUncheckedCreateNestedManyWithoutMatchInput
  }

  export type MatchCreateOrConnectWithoutKicksInput = {
    where: MatchWhereUniqueInput
    create: XOR<MatchCreateWithoutKicksInput, MatchUncheckedCreateWithoutKicksInput>
  }

  export type UserUpsertWithoutKicksInput = {
    update: XOR<UserUpdateWithoutKicksInput, UserUncheckedUpdateWithoutKicksInput>
    create: XOR<UserCreateWithoutKicksInput, UserUncheckedCreateWithoutKicksInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutKicksInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutKicksInput, UserUncheckedUpdateWithoutKicksInput>
  }

  export type UserUpdateWithoutKicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUpdateOneWithoutUserNestedInput
    verification_codes?: VerificationCodeUpdateManyWithoutUserNestedInput
    rekicks?: RekickUpdateManyWithoutUserNestedInput
    predictions?: PredictionUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutKicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUncheckedUpdateOneWithoutUserNestedInput
    verification_codes?: VerificationCodeUncheckedUpdateManyWithoutUserNestedInput
    rekicks?: RekickUncheckedUpdateManyWithoutUserNestedInput
    predictions?: PredictionUncheckedUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUncheckedUpdateManyWithoutUserNestedInput
  }

  export type RekickUpsertWithWhereUniqueWithoutKickInput = {
    where: RekickWhereUniqueInput
    update: XOR<RekickUpdateWithoutKickInput, RekickUncheckedUpdateWithoutKickInput>
    create: XOR<RekickCreateWithoutKickInput, RekickUncheckedCreateWithoutKickInput>
  }

  export type RekickUpdateWithWhereUniqueWithoutKickInput = {
    where: RekickWhereUniqueInput
    data: XOR<RekickUpdateWithoutKickInput, RekickUncheckedUpdateWithoutKickInput>
  }

  export type RekickUpdateManyWithWhereWithoutKickInput = {
    where: RekickScalarWhereInput
    data: XOR<RekickUpdateManyMutationInput, RekickUncheckedUpdateManyWithoutKickInput>
  }

  export type MatchUpsertWithoutKicksInput = {
    update: XOR<MatchUpdateWithoutKicksInput, MatchUncheckedUpdateWithoutKicksInput>
    create: XOR<MatchCreateWithoutKicksInput, MatchUncheckedCreateWithoutKicksInput>
    where?: MatchWhereInput
  }

  export type MatchUpdateToOneWithWhereWithoutKicksInput = {
    where?: MatchWhereInput
    data: XOR<MatchUpdateWithoutKicksInput, MatchUncheckedUpdateWithoutKicksInput>
  }

  export type MatchUpdateWithoutKicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    home_team?: TeamUpdateOneRequiredWithoutHome_matchesNestedInput
    away_team?: TeamUpdateOneRequiredWithoutAway_matchesNestedInput
    predictions?: PredictionUpdateManyWithoutMatchNestedInput
  }

  export type MatchUncheckedUpdateWithoutKicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    home_team_id?: StringFieldUpdateOperationsInput | string
    away_team_id?: StringFieldUpdateOperationsInput | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    predictions?: PredictionUncheckedUpdateManyWithoutMatchNestedInput
  }

  export type KickCreateWithoutRekicksInput = {
    id?: string
    content: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
    author: UserCreateNestedOneWithoutKicksInput
    match?: MatchCreateNestedOneWithoutKicksInput
  }

  export type KickUncheckedCreateWithoutRekicksInput = {
    id?: string
    content: string
    author_id: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
    match_id?: string | null
  }

  export type KickCreateOrConnectWithoutRekicksInput = {
    where: KickWhereUniqueInput
    create: XOR<KickCreateWithoutRekicksInput, KickUncheckedCreateWithoutRekicksInput>
  }

  export type UserCreateWithoutRekicksInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileCreateNestedOneWithoutUserInput
    verification_codes?: VerificationCodeCreateNestedManyWithoutUserInput
    kicks?: KickCreateNestedManyWithoutAuthorInput
    predictions?: PredictionCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutRekicksInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileUncheckedCreateNestedOneWithoutUserInput
    verification_codes?: VerificationCodeUncheckedCreateNestedManyWithoutUserInput
    kicks?: KickUncheckedCreateNestedManyWithoutAuthorInput
    predictions?: PredictionUncheckedCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutRekicksInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRekicksInput, UserUncheckedCreateWithoutRekicksInput>
  }

  export type KickUpsertWithoutRekicksInput = {
    update: XOR<KickUpdateWithoutRekicksInput, KickUncheckedUpdateWithoutRekicksInput>
    create: XOR<KickCreateWithoutRekicksInput, KickUncheckedCreateWithoutRekicksInput>
    where?: KickWhereInput
  }

  export type KickUpdateToOneWithWhereWithoutRekicksInput = {
    where?: KickWhereInput
    data: XOR<KickUpdateWithoutRekicksInput, KickUncheckedUpdateWithoutRekicksInput>
  }

  export type KickUpdateWithoutRekicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
    author?: UserUpdateOneRequiredWithoutKicksNestedInput
    match?: MatchUpdateOneWithoutKicksNestedInput
  }

  export type KickUncheckedUpdateWithoutRekicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    author_id?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
    match_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserUpsertWithoutRekicksInput = {
    update: XOR<UserUpdateWithoutRekicksInput, UserUncheckedUpdateWithoutRekicksInput>
    create: XOR<UserCreateWithoutRekicksInput, UserUncheckedCreateWithoutRekicksInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutRekicksInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutRekicksInput, UserUncheckedUpdateWithoutRekicksInput>
  }

  export type UserUpdateWithoutRekicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUpdateOneWithoutUserNestedInput
    verification_codes?: VerificationCodeUpdateManyWithoutUserNestedInput
    kicks?: KickUpdateManyWithoutAuthorNestedInput
    predictions?: PredictionUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutRekicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUncheckedUpdateOneWithoutUserNestedInput
    verification_codes?: VerificationCodeUncheckedUpdateManyWithoutUserNestedInput
    kicks?: KickUncheckedUpdateManyWithoutAuthorNestedInput
    predictions?: PredictionUncheckedUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUncheckedUpdateManyWithoutUserNestedInput
  }

  export type TeamCreateWithoutHome_matchesInput = {
    id?: string
    name: string
    logo_url?: string | null
    external_id?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    away_matches?: MatchCreateNestedManyWithoutAway_teamInput
    fans?: TeamUserCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutHome_matchesInput = {
    id?: string
    name: string
    logo_url?: string | null
    external_id?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    away_matches?: MatchUncheckedCreateNestedManyWithoutAway_teamInput
    fans?: TeamUserUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamCreateOrConnectWithoutHome_matchesInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutHome_matchesInput, TeamUncheckedCreateWithoutHome_matchesInput>
  }

  export type TeamCreateWithoutAway_matchesInput = {
    id?: string
    name: string
    logo_url?: string | null
    external_id?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    home_matches?: MatchCreateNestedManyWithoutHome_teamInput
    fans?: TeamUserCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutAway_matchesInput = {
    id?: string
    name: string
    logo_url?: string | null
    external_id?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    home_matches?: MatchUncheckedCreateNestedManyWithoutHome_teamInput
    fans?: TeamUserUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamCreateOrConnectWithoutAway_matchesInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutAway_matchesInput, TeamUncheckedCreateWithoutAway_matchesInput>
  }

  export type PredictionCreateWithoutMatchInput = {
    id?: string
    outcome: $Enums.PredictionOutcome
    confidence?: number
    is_correct?: boolean | null
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutPredictionsInput
  }

  export type PredictionUncheckedCreateWithoutMatchInput = {
    id?: string
    user_id: string
    outcome: $Enums.PredictionOutcome
    confidence?: number
    is_correct?: boolean | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type PredictionCreateOrConnectWithoutMatchInput = {
    where: PredictionWhereUniqueInput
    create: XOR<PredictionCreateWithoutMatchInput, PredictionUncheckedCreateWithoutMatchInput>
  }

  export type PredictionCreateManyMatchInputEnvelope = {
    data: PredictionCreateManyMatchInput | PredictionCreateManyMatchInput[]
    skipDuplicates?: boolean
  }

  export type KickCreateWithoutMatchInput = {
    id?: string
    content: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
    author: UserCreateNestedOneWithoutKicksInput
    rekicks?: RekickCreateNestedManyWithoutKickInput
  }

  export type KickUncheckedCreateWithoutMatchInput = {
    id?: string
    content: string
    author_id: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
    rekicks?: RekickUncheckedCreateNestedManyWithoutKickInput
  }

  export type KickCreateOrConnectWithoutMatchInput = {
    where: KickWhereUniqueInput
    create: XOR<KickCreateWithoutMatchInput, KickUncheckedCreateWithoutMatchInput>
  }

  export type KickCreateManyMatchInputEnvelope = {
    data: KickCreateManyMatchInput | KickCreateManyMatchInput[]
    skipDuplicates?: boolean
  }

  export type TeamUpsertWithoutHome_matchesInput = {
    update: XOR<TeamUpdateWithoutHome_matchesInput, TeamUncheckedUpdateWithoutHome_matchesInput>
    create: XOR<TeamCreateWithoutHome_matchesInput, TeamUncheckedCreateWithoutHome_matchesInput>
    where?: TeamWhereInput
  }

  export type TeamUpdateToOneWithWhereWithoutHome_matchesInput = {
    where?: TeamWhereInput
    data: XOR<TeamUpdateWithoutHome_matchesInput, TeamUncheckedUpdateWithoutHome_matchesInput>
  }

  export type TeamUpdateWithoutHome_matchesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logo_url?: NullableStringFieldUpdateOperationsInput | string | null
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    away_matches?: MatchUpdateManyWithoutAway_teamNestedInput
    fans?: TeamUserUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutHome_matchesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logo_url?: NullableStringFieldUpdateOperationsInput | string | null
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    away_matches?: MatchUncheckedUpdateManyWithoutAway_teamNestedInput
    fans?: TeamUserUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type TeamUpsertWithoutAway_matchesInput = {
    update: XOR<TeamUpdateWithoutAway_matchesInput, TeamUncheckedUpdateWithoutAway_matchesInput>
    create: XOR<TeamCreateWithoutAway_matchesInput, TeamUncheckedCreateWithoutAway_matchesInput>
    where?: TeamWhereInput
  }

  export type TeamUpdateToOneWithWhereWithoutAway_matchesInput = {
    where?: TeamWhereInput
    data: XOR<TeamUpdateWithoutAway_matchesInput, TeamUncheckedUpdateWithoutAway_matchesInput>
  }

  export type TeamUpdateWithoutAway_matchesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logo_url?: NullableStringFieldUpdateOperationsInput | string | null
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    home_matches?: MatchUpdateManyWithoutHome_teamNestedInput
    fans?: TeamUserUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutAway_matchesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logo_url?: NullableStringFieldUpdateOperationsInput | string | null
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    home_matches?: MatchUncheckedUpdateManyWithoutHome_teamNestedInput
    fans?: TeamUserUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type PredictionUpsertWithWhereUniqueWithoutMatchInput = {
    where: PredictionWhereUniqueInput
    update: XOR<PredictionUpdateWithoutMatchInput, PredictionUncheckedUpdateWithoutMatchInput>
    create: XOR<PredictionCreateWithoutMatchInput, PredictionUncheckedCreateWithoutMatchInput>
  }

  export type PredictionUpdateWithWhereUniqueWithoutMatchInput = {
    where: PredictionWhereUniqueInput
    data: XOR<PredictionUpdateWithoutMatchInput, PredictionUncheckedUpdateWithoutMatchInput>
  }

  export type PredictionUpdateManyWithWhereWithoutMatchInput = {
    where: PredictionScalarWhereInput
    data: XOR<PredictionUpdateManyMutationInput, PredictionUncheckedUpdateManyWithoutMatchInput>
  }

  export type KickUpsertWithWhereUniqueWithoutMatchInput = {
    where: KickWhereUniqueInput
    update: XOR<KickUpdateWithoutMatchInput, KickUncheckedUpdateWithoutMatchInput>
    create: XOR<KickCreateWithoutMatchInput, KickUncheckedCreateWithoutMatchInput>
  }

  export type KickUpdateWithWhereUniqueWithoutMatchInput = {
    where: KickWhereUniqueInput
    data: XOR<KickUpdateWithoutMatchInput, KickUncheckedUpdateWithoutMatchInput>
  }

  export type KickUpdateManyWithWhereWithoutMatchInput = {
    where: KickScalarWhereInput
    data: XOR<KickUpdateManyMutationInput, KickUncheckedUpdateManyWithoutMatchInput>
  }

  export type MatchCreateWithoutHome_teamInput = {
    id?: string
    external_id?: string | null
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
    away_team: TeamCreateNestedOneWithoutAway_matchesInput
    predictions?: PredictionCreateNestedManyWithoutMatchInput
    kicks?: KickCreateNestedManyWithoutMatchInput
  }

  export type MatchUncheckedCreateWithoutHome_teamInput = {
    id?: string
    external_id?: string | null
    away_team_id: string
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
    predictions?: PredictionUncheckedCreateNestedManyWithoutMatchInput
    kicks?: KickUncheckedCreateNestedManyWithoutMatchInput
  }

  export type MatchCreateOrConnectWithoutHome_teamInput = {
    where: MatchWhereUniqueInput
    create: XOR<MatchCreateWithoutHome_teamInput, MatchUncheckedCreateWithoutHome_teamInput>
  }

  export type MatchCreateManyHome_teamInputEnvelope = {
    data: MatchCreateManyHome_teamInput | MatchCreateManyHome_teamInput[]
    skipDuplicates?: boolean
  }

  export type MatchCreateWithoutAway_teamInput = {
    id?: string
    external_id?: string | null
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
    home_team: TeamCreateNestedOneWithoutHome_matchesInput
    predictions?: PredictionCreateNestedManyWithoutMatchInput
    kicks?: KickCreateNestedManyWithoutMatchInput
  }

  export type MatchUncheckedCreateWithoutAway_teamInput = {
    id?: string
    external_id?: string | null
    home_team_id: string
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
    predictions?: PredictionUncheckedCreateNestedManyWithoutMatchInput
    kicks?: KickUncheckedCreateNestedManyWithoutMatchInput
  }

  export type MatchCreateOrConnectWithoutAway_teamInput = {
    where: MatchWhereUniqueInput
    create: XOR<MatchCreateWithoutAway_teamInput, MatchUncheckedCreateWithoutAway_teamInput>
  }

  export type MatchCreateManyAway_teamInputEnvelope = {
    data: MatchCreateManyAway_teamInput | MatchCreateManyAway_teamInput[]
    skipDuplicates?: boolean
  }

  export type TeamUserCreateWithoutTeamInput = {
    created_at?: Date | string
    user: UserCreateNestedOneWithoutFavorite_teamsInput
  }

  export type TeamUserUncheckedCreateWithoutTeamInput = {
    user_id: string
    created_at?: Date | string
  }

  export type TeamUserCreateOrConnectWithoutTeamInput = {
    where: TeamUserWhereUniqueInput
    create: XOR<TeamUserCreateWithoutTeamInput, TeamUserUncheckedCreateWithoutTeamInput>
  }

  export type TeamUserCreateManyTeamInputEnvelope = {
    data: TeamUserCreateManyTeamInput | TeamUserCreateManyTeamInput[]
    skipDuplicates?: boolean
  }

  export type MatchUpsertWithWhereUniqueWithoutHome_teamInput = {
    where: MatchWhereUniqueInput
    update: XOR<MatchUpdateWithoutHome_teamInput, MatchUncheckedUpdateWithoutHome_teamInput>
    create: XOR<MatchCreateWithoutHome_teamInput, MatchUncheckedCreateWithoutHome_teamInput>
  }

  export type MatchUpdateWithWhereUniqueWithoutHome_teamInput = {
    where: MatchWhereUniqueInput
    data: XOR<MatchUpdateWithoutHome_teamInput, MatchUncheckedUpdateWithoutHome_teamInput>
  }

  export type MatchUpdateManyWithWhereWithoutHome_teamInput = {
    where: MatchScalarWhereInput
    data: XOR<MatchUpdateManyMutationInput, MatchUncheckedUpdateManyWithoutHome_teamInput>
  }

  export type MatchScalarWhereInput = {
    AND?: MatchScalarWhereInput | MatchScalarWhereInput[]
    OR?: MatchScalarWhereInput[]
    NOT?: MatchScalarWhereInput | MatchScalarWhereInput[]
    id?: StringFilter<"Match"> | string
    external_id?: StringNullableFilter<"Match"> | string | null
    home_team_id?: StringFilter<"Match"> | string
    away_team_id?: StringFilter<"Match"> | string
    start_time?: DateTimeFilter<"Match"> | Date | string
    status?: EnumMatchStatusFilter<"Match"> | $Enums.MatchStatus
    home_score?: IntNullableFilter<"Match"> | number | null
    away_score?: IntNullableFilter<"Match"> | number | null
    created_at?: DateTimeFilter<"Match"> | Date | string
    updated_at?: DateTimeFilter<"Match"> | Date | string
  }

  export type MatchUpsertWithWhereUniqueWithoutAway_teamInput = {
    where: MatchWhereUniqueInput
    update: XOR<MatchUpdateWithoutAway_teamInput, MatchUncheckedUpdateWithoutAway_teamInput>
    create: XOR<MatchCreateWithoutAway_teamInput, MatchUncheckedCreateWithoutAway_teamInput>
  }

  export type MatchUpdateWithWhereUniqueWithoutAway_teamInput = {
    where: MatchWhereUniqueInput
    data: XOR<MatchUpdateWithoutAway_teamInput, MatchUncheckedUpdateWithoutAway_teamInput>
  }

  export type MatchUpdateManyWithWhereWithoutAway_teamInput = {
    where: MatchScalarWhereInput
    data: XOR<MatchUpdateManyMutationInput, MatchUncheckedUpdateManyWithoutAway_teamInput>
  }

  export type TeamUserUpsertWithWhereUniqueWithoutTeamInput = {
    where: TeamUserWhereUniqueInput
    update: XOR<TeamUserUpdateWithoutTeamInput, TeamUserUncheckedUpdateWithoutTeamInput>
    create: XOR<TeamUserCreateWithoutTeamInput, TeamUserUncheckedCreateWithoutTeamInput>
  }

  export type TeamUserUpdateWithWhereUniqueWithoutTeamInput = {
    where: TeamUserWhereUniqueInput
    data: XOR<TeamUserUpdateWithoutTeamInput, TeamUserUncheckedUpdateWithoutTeamInput>
  }

  export type TeamUserUpdateManyWithWhereWithoutTeamInput = {
    where: TeamUserScalarWhereInput
    data: XOR<TeamUserUpdateManyMutationInput, TeamUserUncheckedUpdateManyWithoutTeamInput>
  }

  export type TeamCreateWithoutFansInput = {
    id?: string
    name: string
    logo_url?: string | null
    external_id?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    home_matches?: MatchCreateNestedManyWithoutHome_teamInput
    away_matches?: MatchCreateNestedManyWithoutAway_teamInput
  }

  export type TeamUncheckedCreateWithoutFansInput = {
    id?: string
    name: string
    logo_url?: string | null
    external_id?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    home_matches?: MatchUncheckedCreateNestedManyWithoutHome_teamInput
    away_matches?: MatchUncheckedCreateNestedManyWithoutAway_teamInput
  }

  export type TeamCreateOrConnectWithoutFansInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutFansInput, TeamUncheckedCreateWithoutFansInput>
  }

  export type UserCreateWithoutFavorite_teamsInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileCreateNestedOneWithoutUserInput
    verification_codes?: VerificationCodeCreateNestedManyWithoutUserInput
    kicks?: KickCreateNestedManyWithoutAuthorInput
    rekicks?: RekickCreateNestedManyWithoutUserInput
    predictions?: PredictionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutFavorite_teamsInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileUncheckedCreateNestedOneWithoutUserInput
    verification_codes?: VerificationCodeUncheckedCreateNestedManyWithoutUserInput
    kicks?: KickUncheckedCreateNestedManyWithoutAuthorInput
    rekicks?: RekickUncheckedCreateNestedManyWithoutUserInput
    predictions?: PredictionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutFavorite_teamsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutFavorite_teamsInput, UserUncheckedCreateWithoutFavorite_teamsInput>
  }

  export type TeamUpsertWithoutFansInput = {
    update: XOR<TeamUpdateWithoutFansInput, TeamUncheckedUpdateWithoutFansInput>
    create: XOR<TeamCreateWithoutFansInput, TeamUncheckedCreateWithoutFansInput>
    where?: TeamWhereInput
  }

  export type TeamUpdateToOneWithWhereWithoutFansInput = {
    where?: TeamWhereInput
    data: XOR<TeamUpdateWithoutFansInput, TeamUncheckedUpdateWithoutFansInput>
  }

  export type TeamUpdateWithoutFansInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logo_url?: NullableStringFieldUpdateOperationsInput | string | null
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    home_matches?: MatchUpdateManyWithoutHome_teamNestedInput
    away_matches?: MatchUpdateManyWithoutAway_teamNestedInput
  }

  export type TeamUncheckedUpdateWithoutFansInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logo_url?: NullableStringFieldUpdateOperationsInput | string | null
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    home_matches?: MatchUncheckedUpdateManyWithoutHome_teamNestedInput
    away_matches?: MatchUncheckedUpdateManyWithoutAway_teamNestedInput
  }

  export type UserUpsertWithoutFavorite_teamsInput = {
    update: XOR<UserUpdateWithoutFavorite_teamsInput, UserUncheckedUpdateWithoutFavorite_teamsInput>
    create: XOR<UserCreateWithoutFavorite_teamsInput, UserUncheckedCreateWithoutFavorite_teamsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutFavorite_teamsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutFavorite_teamsInput, UserUncheckedUpdateWithoutFavorite_teamsInput>
  }

  export type UserUpdateWithoutFavorite_teamsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUpdateOneWithoutUserNestedInput
    verification_codes?: VerificationCodeUpdateManyWithoutUserNestedInput
    kicks?: KickUpdateManyWithoutAuthorNestedInput
    rekicks?: RekickUpdateManyWithoutUserNestedInput
    predictions?: PredictionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutFavorite_teamsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUncheckedUpdateOneWithoutUserNestedInput
    verification_codes?: VerificationCodeUncheckedUpdateManyWithoutUserNestedInput
    kicks?: KickUncheckedUpdateManyWithoutAuthorNestedInput
    rekicks?: RekickUncheckedUpdateManyWithoutUserNestedInput
    predictions?: PredictionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutPredictionsInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileCreateNestedOneWithoutUserInput
    verification_codes?: VerificationCodeCreateNestedManyWithoutUserInput
    kicks?: KickCreateNestedManyWithoutAuthorInput
    rekicks?: RekickCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPredictionsInput = {
    id?: string
    email: string
    phone?: string | null
    username: string
    password: string
    role?: $Enums.Role
    is_verified?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    credibility_score?: number
    profile?: ProfileUncheckedCreateNestedOneWithoutUserInput
    verification_codes?: VerificationCodeUncheckedCreateNestedManyWithoutUserInput
    kicks?: KickUncheckedCreateNestedManyWithoutAuthorInput
    rekicks?: RekickUncheckedCreateNestedManyWithoutUserInput
    favorite_teams?: TeamUserUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPredictionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPredictionsInput, UserUncheckedCreateWithoutPredictionsInput>
  }

  export type MatchCreateWithoutPredictionsInput = {
    id?: string
    external_id?: string | null
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
    home_team: TeamCreateNestedOneWithoutHome_matchesInput
    away_team: TeamCreateNestedOneWithoutAway_matchesInput
    kicks?: KickCreateNestedManyWithoutMatchInput
  }

  export type MatchUncheckedCreateWithoutPredictionsInput = {
    id?: string
    external_id?: string | null
    home_team_id: string
    away_team_id: string
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
    kicks?: KickUncheckedCreateNestedManyWithoutMatchInput
  }

  export type MatchCreateOrConnectWithoutPredictionsInput = {
    where: MatchWhereUniqueInput
    create: XOR<MatchCreateWithoutPredictionsInput, MatchUncheckedCreateWithoutPredictionsInput>
  }

  export type UserUpsertWithoutPredictionsInput = {
    update: XOR<UserUpdateWithoutPredictionsInput, UserUncheckedUpdateWithoutPredictionsInput>
    create: XOR<UserCreateWithoutPredictionsInput, UserUncheckedCreateWithoutPredictionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPredictionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPredictionsInput, UserUncheckedUpdateWithoutPredictionsInput>
  }

  export type UserUpdateWithoutPredictionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUpdateOneWithoutUserNestedInput
    verification_codes?: VerificationCodeUpdateManyWithoutUserNestedInput
    kicks?: KickUpdateManyWithoutAuthorNestedInput
    rekicks?: RekickUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPredictionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    credibility_score?: FloatFieldUpdateOperationsInput | number
    profile?: ProfileUncheckedUpdateOneWithoutUserNestedInput
    verification_codes?: VerificationCodeUncheckedUpdateManyWithoutUserNestedInput
    kicks?: KickUncheckedUpdateManyWithoutAuthorNestedInput
    rekicks?: RekickUncheckedUpdateManyWithoutUserNestedInput
    favorite_teams?: TeamUserUncheckedUpdateManyWithoutUserNestedInput
  }

  export type MatchUpsertWithoutPredictionsInput = {
    update: XOR<MatchUpdateWithoutPredictionsInput, MatchUncheckedUpdateWithoutPredictionsInput>
    create: XOR<MatchCreateWithoutPredictionsInput, MatchUncheckedCreateWithoutPredictionsInput>
    where?: MatchWhereInput
  }

  export type MatchUpdateToOneWithWhereWithoutPredictionsInput = {
    where?: MatchWhereInput
    data: XOR<MatchUpdateWithoutPredictionsInput, MatchUncheckedUpdateWithoutPredictionsInput>
  }

  export type MatchUpdateWithoutPredictionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    home_team?: TeamUpdateOneRequiredWithoutHome_matchesNestedInput
    away_team?: TeamUpdateOneRequiredWithoutAway_matchesNestedInput
    kicks?: KickUpdateManyWithoutMatchNestedInput
  }

  export type MatchUncheckedUpdateWithoutPredictionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    home_team_id?: StringFieldUpdateOperationsInput | string
    away_team_id?: StringFieldUpdateOperationsInput | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    kicks?: KickUncheckedUpdateManyWithoutMatchNestedInput
  }

  export type VerificationCodeCreateManyUserInput = {
    id?: string
    code: string
    type: $Enums.VerificationType
    expires_at: Date | string
    created_at?: Date | string
    is_used?: boolean
  }

  export type KickCreateManyAuthorInput = {
    id?: string
    content: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
    match_id?: string | null
  }

  export type RekickCreateManyUserInput = {
    id?: string
    kick_id: string
    comment?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type PredictionCreateManyUserInput = {
    id?: string
    match_id: string
    outcome: $Enums.PredictionOutcome
    confidence?: number
    is_correct?: boolean | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type TeamUserCreateManyUserInput = {
    team_id: string
    created_at?: Date | string
  }

  export type VerificationCodeUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    type?: EnumVerificationTypeFieldUpdateOperationsInput | $Enums.VerificationType
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_used?: BoolFieldUpdateOperationsInput | boolean
  }

  export type VerificationCodeUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    type?: EnumVerificationTypeFieldUpdateOperationsInput | $Enums.VerificationType
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_used?: BoolFieldUpdateOperationsInput | boolean
  }

  export type VerificationCodeUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    type?: EnumVerificationTypeFieldUpdateOperationsInput | $Enums.VerificationType
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_used?: BoolFieldUpdateOperationsInput | boolean
  }

  export type KickUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
    rekicks?: RekickUpdateManyWithoutKickNestedInput
    match?: MatchUpdateOneWithoutKicksNestedInput
  }

  export type KickUncheckedUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
    match_id?: NullableStringFieldUpdateOperationsInput | string | null
    rekicks?: RekickUncheckedUpdateManyWithoutKickNestedInput
  }

  export type KickUncheckedUpdateManyWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
    match_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RekickUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    comment?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    kick?: KickUpdateOneRequiredWithoutRekicksNestedInput
  }

  export type RekickUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    kick_id?: StringFieldUpdateOperationsInput | string
    comment?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RekickUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    kick_id?: StringFieldUpdateOperationsInput | string
    comment?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PredictionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    outcome?: EnumPredictionOutcomeFieldUpdateOperationsInput | $Enums.PredictionOutcome
    confidence?: FloatFieldUpdateOperationsInput | number
    is_correct?: NullableBoolFieldUpdateOperationsInput | boolean | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    match?: MatchUpdateOneRequiredWithoutPredictionsNestedInput
  }

  export type PredictionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    match_id?: StringFieldUpdateOperationsInput | string
    outcome?: EnumPredictionOutcomeFieldUpdateOperationsInput | $Enums.PredictionOutcome
    confidence?: FloatFieldUpdateOperationsInput | number
    is_correct?: NullableBoolFieldUpdateOperationsInput | boolean | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PredictionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    match_id?: StringFieldUpdateOperationsInput | string
    outcome?: EnumPredictionOutcomeFieldUpdateOperationsInput | $Enums.PredictionOutcome
    confidence?: FloatFieldUpdateOperationsInput | number
    is_correct?: NullableBoolFieldUpdateOperationsInput | boolean | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamUserUpdateWithoutUserInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneRequiredWithoutFansNestedInput
  }

  export type TeamUserUncheckedUpdateWithoutUserInput = {
    team_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamUserUncheckedUpdateManyWithoutUserInput = {
    team_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RekickCreateManyKickInput = {
    id?: string
    user_id: string
    comment?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type RekickUpdateWithoutKickInput = {
    id?: StringFieldUpdateOperationsInput | string
    comment?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutRekicksNestedInput
  }

  export type RekickUncheckedUpdateWithoutKickInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    comment?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RekickUncheckedUpdateManyWithoutKickInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    comment?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PredictionCreateManyMatchInput = {
    id?: string
    user_id: string
    outcome: $Enums.PredictionOutcome
    confidence?: number
    is_correct?: boolean | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type KickCreateManyMatchInput = {
    id?: string
    content: string
    author_id: string
    media_urls?: KickCreatemedia_urlsInput | string[]
    hashtags?: KickCreatehashtagsInput | string[]
    created_at?: Date | string
    updated_at?: Date | string
    is_prediction?: boolean
  }

  export type PredictionUpdateWithoutMatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    outcome?: EnumPredictionOutcomeFieldUpdateOperationsInput | $Enums.PredictionOutcome
    confidence?: FloatFieldUpdateOperationsInput | number
    is_correct?: NullableBoolFieldUpdateOperationsInput | boolean | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPredictionsNestedInput
  }

  export type PredictionUncheckedUpdateWithoutMatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    outcome?: EnumPredictionOutcomeFieldUpdateOperationsInput | $Enums.PredictionOutcome
    confidence?: FloatFieldUpdateOperationsInput | number
    is_correct?: NullableBoolFieldUpdateOperationsInput | boolean | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PredictionUncheckedUpdateManyWithoutMatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    outcome?: EnumPredictionOutcomeFieldUpdateOperationsInput | $Enums.PredictionOutcome
    confidence?: FloatFieldUpdateOperationsInput | number
    is_correct?: NullableBoolFieldUpdateOperationsInput | boolean | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KickUpdateWithoutMatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
    author?: UserUpdateOneRequiredWithoutKicksNestedInput
    rekicks?: RekickUpdateManyWithoutKickNestedInput
  }

  export type KickUncheckedUpdateWithoutMatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    author_id?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
    rekicks?: RekickUncheckedUpdateManyWithoutKickNestedInput
  }

  export type KickUncheckedUpdateManyWithoutMatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    author_id?: StringFieldUpdateOperationsInput | string
    media_urls?: KickUpdatemedia_urlsInput | string[]
    hashtags?: KickUpdatehashtagsInput | string[]
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    is_prediction?: BoolFieldUpdateOperationsInput | boolean
  }

  export type MatchCreateManyHome_teamInput = {
    id?: string
    external_id?: string | null
    away_team_id: string
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type MatchCreateManyAway_teamInput = {
    id?: string
    external_id?: string | null
    home_team_id: string
    start_time: Date | string
    status?: $Enums.MatchStatus
    home_score?: number | null
    away_score?: number | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type TeamUserCreateManyTeamInput = {
    user_id: string
    created_at?: Date | string
  }

  export type MatchUpdateWithoutHome_teamInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    away_team?: TeamUpdateOneRequiredWithoutAway_matchesNestedInput
    predictions?: PredictionUpdateManyWithoutMatchNestedInput
    kicks?: KickUpdateManyWithoutMatchNestedInput
  }

  export type MatchUncheckedUpdateWithoutHome_teamInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    away_team_id?: StringFieldUpdateOperationsInput | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    predictions?: PredictionUncheckedUpdateManyWithoutMatchNestedInput
    kicks?: KickUncheckedUpdateManyWithoutMatchNestedInput
  }

  export type MatchUncheckedUpdateManyWithoutHome_teamInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    away_team_id?: StringFieldUpdateOperationsInput | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MatchUpdateWithoutAway_teamInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    home_team?: TeamUpdateOneRequiredWithoutHome_matchesNestedInput
    predictions?: PredictionUpdateManyWithoutMatchNestedInput
    kicks?: KickUpdateManyWithoutMatchNestedInput
  }

  export type MatchUncheckedUpdateWithoutAway_teamInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    home_team_id?: StringFieldUpdateOperationsInput | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    predictions?: PredictionUncheckedUpdateManyWithoutMatchNestedInput
    kicks?: KickUncheckedUpdateManyWithoutMatchNestedInput
  }

  export type MatchUncheckedUpdateManyWithoutAway_teamInput = {
    id?: StringFieldUpdateOperationsInput | string
    external_id?: NullableStringFieldUpdateOperationsInput | string | null
    home_team_id?: StringFieldUpdateOperationsInput | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumMatchStatusFieldUpdateOperationsInput | $Enums.MatchStatus
    home_score?: NullableIntFieldUpdateOperationsInput | number | null
    away_score?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamUserUpdateWithoutTeamInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutFavorite_teamsNestedInput
  }

  export type TeamUserUncheckedUpdateWithoutTeamInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamUserUncheckedUpdateManyWithoutTeamInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}