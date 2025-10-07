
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
 * Model OwnershipTransferRequest
 * 
 */
export type OwnershipTransferRequest = $Result.DefaultSelection<Prisma.$OwnershipTransferRequestPayload>
/**
 * Model TransferApproval
 * 
 */
export type TransferApproval = $Result.DefaultSelection<Prisma.$TransferApprovalPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const TransferStatus: {
  INITIATED: 'INITIATED',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  COMPLETED: 'COMPLETED'
};

export type TransferStatus = (typeof TransferStatus)[keyof typeof TransferStatus]


export const TransferType: {
  SALE: 'SALE',
  GIFT: 'GIFT',
  INHERITANCE: 'INHERITANCE',
  BUSINESS_TRANSFER: 'BUSINESS_TRANSFER',
  INSURANCE_CLAIM: 'INSURANCE_CLAIM',
  AUCTION: 'AUCTION'
};

export type TransferType = (typeof TransferType)[keyof typeof TransferType]

}

export type TransferStatus = $Enums.TransferStatus

export const TransferStatus: typeof $Enums.TransferStatus

export type TransferType = $Enums.TransferType

export const TransferType: typeof $Enums.TransferType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more OwnershipTransferRequests
 * const ownershipTransferRequests = await prisma.ownershipTransferRequest.findMany()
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
   * // Fetch zero or more OwnershipTransferRequests
   * const ownershipTransferRequests = await prisma.ownershipTransferRequest.findMany()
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
   * `prisma.ownershipTransferRequest`: Exposes CRUD operations for the **OwnershipTransferRequest** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OwnershipTransferRequests
    * const ownershipTransferRequests = await prisma.ownershipTransferRequest.findMany()
    * ```
    */
  get ownershipTransferRequest(): Prisma.OwnershipTransferRequestDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transferApproval`: Exposes CRUD operations for the **TransferApproval** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TransferApprovals
    * const transferApprovals = await prisma.transferApproval.findMany()
    * ```
    */
  get transferApproval(): Prisma.TransferApprovalDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.12.0
   * Query Engine version: 8047c96bbd92db98a2abc7c9323ce77c02c89dbc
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
    OwnershipTransferRequest: 'OwnershipTransferRequest',
    TransferApproval: 'TransferApproval'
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
      modelProps: "ownershipTransferRequest" | "transferApproval"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      OwnershipTransferRequest: {
        payload: Prisma.$OwnershipTransferRequestPayload<ExtArgs>
        fields: Prisma.OwnershipTransferRequestFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OwnershipTransferRequestFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OwnershipTransferRequestFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload>
          }
          findFirst: {
            args: Prisma.OwnershipTransferRequestFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OwnershipTransferRequestFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload>
          }
          findMany: {
            args: Prisma.OwnershipTransferRequestFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload>[]
          }
          create: {
            args: Prisma.OwnershipTransferRequestCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload>
          }
          createMany: {
            args: Prisma.OwnershipTransferRequestCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OwnershipTransferRequestCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload>[]
          }
          delete: {
            args: Prisma.OwnershipTransferRequestDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload>
          }
          update: {
            args: Prisma.OwnershipTransferRequestUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload>
          }
          deleteMany: {
            args: Prisma.OwnershipTransferRequestDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OwnershipTransferRequestUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OwnershipTransferRequestUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload>[]
          }
          upsert: {
            args: Prisma.OwnershipTransferRequestUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnershipTransferRequestPayload>
          }
          aggregate: {
            args: Prisma.OwnershipTransferRequestAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOwnershipTransferRequest>
          }
          groupBy: {
            args: Prisma.OwnershipTransferRequestGroupByArgs<ExtArgs>
            result: $Utils.Optional<OwnershipTransferRequestGroupByOutputType>[]
          }
          count: {
            args: Prisma.OwnershipTransferRequestCountArgs<ExtArgs>
            result: $Utils.Optional<OwnershipTransferRequestCountAggregateOutputType> | number
          }
        }
      }
      TransferApproval: {
        payload: Prisma.$TransferApprovalPayload<ExtArgs>
        fields: Prisma.TransferApprovalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransferApprovalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransferApprovalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload>
          }
          findFirst: {
            args: Prisma.TransferApprovalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransferApprovalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload>
          }
          findMany: {
            args: Prisma.TransferApprovalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload>[]
          }
          create: {
            args: Prisma.TransferApprovalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload>
          }
          createMany: {
            args: Prisma.TransferApprovalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TransferApprovalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload>[]
          }
          delete: {
            args: Prisma.TransferApprovalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload>
          }
          update: {
            args: Prisma.TransferApprovalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload>
          }
          deleteMany: {
            args: Prisma.TransferApprovalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransferApprovalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TransferApprovalUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload>[]
          }
          upsert: {
            args: Prisma.TransferApprovalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransferApprovalPayload>
          }
          aggregate: {
            args: Prisma.TransferApprovalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransferApproval>
          }
          groupBy: {
            args: Prisma.TransferApprovalGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransferApprovalGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransferApprovalCountArgs<ExtArgs>
            result: $Utils.Optional<TransferApprovalCountAggregateOutputType> | number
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
    ownershipTransferRequest?: OwnershipTransferRequestOmit
    transferApproval?: TransferApprovalOmit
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
   * Count Type OwnershipTransferRequestCountOutputType
   */

  export type OwnershipTransferRequestCountOutputType = {
    approvals: number
  }

  export type OwnershipTransferRequestCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    approvals?: boolean | OwnershipTransferRequestCountOutputTypeCountApprovalsArgs
  }

  // Custom InputTypes
  /**
   * OwnershipTransferRequestCountOutputType without action
   */
  export type OwnershipTransferRequestCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequestCountOutputType
     */
    select?: OwnershipTransferRequestCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OwnershipTransferRequestCountOutputType without action
   */
  export type OwnershipTransferRequestCountOutputTypeCountApprovalsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransferApprovalWhereInput
  }


  /**
   * Models
   */

  /**
   * Model OwnershipTransferRequest
   */

  export type AggregateOwnershipTransferRequest = {
    _count: OwnershipTransferRequestCountAggregateOutputType | null
    _min: OwnershipTransferRequestMinAggregateOutputType | null
    _max: OwnershipTransferRequestMaxAggregateOutputType | null
  }

  export type OwnershipTransferRequestMinAggregateOutputType = {
    id: string | null
    vin: string | null
    currentOwnerNationalId: string | null
    transferType: $Enums.TransferType | null
    transferReason: string | null
    transferDate: Date | null
    status: $Enums.TransferStatus | null
    currentOwnerName: string | null
    currentOwnerPhone: string | null
    currentOwnerEmail: string | null
    newOwnerName: string | null
    newOwnerPhone: string | null
    newOwnerEmail: string | null
    newOwnerOccupation: string | null
    newOwnerDateOfBirth: Date | null
    newOwnerGender: string | null
    newOwnerNationality: string | null
    newOwnerIdType: string | null
    newOwnerDriversLicense: string | null
    newOwnerNationalId: string | null
    processedBy: string | null
    processedAt: Date | null
    rejectionReason: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OwnershipTransferRequestMaxAggregateOutputType = {
    id: string | null
    vin: string | null
    currentOwnerNationalId: string | null
    transferType: $Enums.TransferType | null
    transferReason: string | null
    transferDate: Date | null
    status: $Enums.TransferStatus | null
    currentOwnerName: string | null
    currentOwnerPhone: string | null
    currentOwnerEmail: string | null
    newOwnerName: string | null
    newOwnerPhone: string | null
    newOwnerEmail: string | null
    newOwnerOccupation: string | null
    newOwnerDateOfBirth: Date | null
    newOwnerGender: string | null
    newOwnerNationality: string | null
    newOwnerIdType: string | null
    newOwnerDriversLicense: string | null
    newOwnerNationalId: string | null
    processedBy: string | null
    processedAt: Date | null
    rejectionReason: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OwnershipTransferRequestCountAggregateOutputType = {
    id: number
    vin: number
    currentOwnerNationalId: number
    transferType: number
    transferReason: number
    transferDate: number
    status: number
    currentOwnerName: number
    currentOwnerPhone: number
    currentOwnerEmail: number
    newOwnerName: number
    newOwnerPhone: number
    newOwnerEmail: number
    newOwnerAddress: number
    newOwnerOccupation: number
    newOwnerDateOfBirth: number
    newOwnerGender: number
    newOwnerNationality: number
    newOwnerIdType: number
    newOwnerDriversLicense: number
    newOwnerResidentialAddress: number
    newOwnerNationalId: number
    processedBy: number
    processedAt: number
    rejectionReason: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OwnershipTransferRequestMinAggregateInputType = {
    id?: true
    vin?: true
    currentOwnerNationalId?: true
    transferType?: true
    transferReason?: true
    transferDate?: true
    status?: true
    currentOwnerName?: true
    currentOwnerPhone?: true
    currentOwnerEmail?: true
    newOwnerName?: true
    newOwnerPhone?: true
    newOwnerEmail?: true
    newOwnerOccupation?: true
    newOwnerDateOfBirth?: true
    newOwnerGender?: true
    newOwnerNationality?: true
    newOwnerIdType?: true
    newOwnerDriversLicense?: true
    newOwnerNationalId?: true
    processedBy?: true
    processedAt?: true
    rejectionReason?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OwnershipTransferRequestMaxAggregateInputType = {
    id?: true
    vin?: true
    currentOwnerNationalId?: true
    transferType?: true
    transferReason?: true
    transferDate?: true
    status?: true
    currentOwnerName?: true
    currentOwnerPhone?: true
    currentOwnerEmail?: true
    newOwnerName?: true
    newOwnerPhone?: true
    newOwnerEmail?: true
    newOwnerOccupation?: true
    newOwnerDateOfBirth?: true
    newOwnerGender?: true
    newOwnerNationality?: true
    newOwnerIdType?: true
    newOwnerDriversLicense?: true
    newOwnerNationalId?: true
    processedBy?: true
    processedAt?: true
    rejectionReason?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OwnershipTransferRequestCountAggregateInputType = {
    id?: true
    vin?: true
    currentOwnerNationalId?: true
    transferType?: true
    transferReason?: true
    transferDate?: true
    status?: true
    currentOwnerName?: true
    currentOwnerPhone?: true
    currentOwnerEmail?: true
    newOwnerName?: true
    newOwnerPhone?: true
    newOwnerEmail?: true
    newOwnerAddress?: true
    newOwnerOccupation?: true
    newOwnerDateOfBirth?: true
    newOwnerGender?: true
    newOwnerNationality?: true
    newOwnerIdType?: true
    newOwnerDriversLicense?: true
    newOwnerResidentialAddress?: true
    newOwnerNationalId?: true
    processedBy?: true
    processedAt?: true
    rejectionReason?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OwnershipTransferRequestAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OwnershipTransferRequest to aggregate.
     */
    where?: OwnershipTransferRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OwnershipTransferRequests to fetch.
     */
    orderBy?: OwnershipTransferRequestOrderByWithRelationInput | OwnershipTransferRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OwnershipTransferRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OwnershipTransferRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OwnershipTransferRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OwnershipTransferRequests
    **/
    _count?: true | OwnershipTransferRequestCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OwnershipTransferRequestMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OwnershipTransferRequestMaxAggregateInputType
  }

  export type GetOwnershipTransferRequestAggregateType<T extends OwnershipTransferRequestAggregateArgs> = {
        [P in keyof T & keyof AggregateOwnershipTransferRequest]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOwnershipTransferRequest[P]>
      : GetScalarType<T[P], AggregateOwnershipTransferRequest[P]>
  }




  export type OwnershipTransferRequestGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OwnershipTransferRequestWhereInput
    orderBy?: OwnershipTransferRequestOrderByWithAggregationInput | OwnershipTransferRequestOrderByWithAggregationInput[]
    by: OwnershipTransferRequestScalarFieldEnum[] | OwnershipTransferRequestScalarFieldEnum
    having?: OwnershipTransferRequestScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OwnershipTransferRequestCountAggregateInputType | true
    _min?: OwnershipTransferRequestMinAggregateInputType
    _max?: OwnershipTransferRequestMaxAggregateInputType
  }

  export type OwnershipTransferRequestGroupByOutputType = {
    id: string
    vin: string
    currentOwnerNationalId: string
    transferType: $Enums.TransferType
    transferReason: string
    transferDate: Date
    status: $Enums.TransferStatus
    currentOwnerName: string
    currentOwnerPhone: string
    currentOwnerEmail: string | null
    newOwnerName: string
    newOwnerPhone: string
    newOwnerEmail: string | null
    newOwnerAddress: JsonValue
    newOwnerOccupation: string | null
    newOwnerDateOfBirth: Date | null
    newOwnerGender: string | null
    newOwnerNationality: string | null
    newOwnerIdType: string | null
    newOwnerDriversLicense: string | null
    newOwnerResidentialAddress: JsonValue | null
    newOwnerNationalId: string
    processedBy: string | null
    processedAt: Date | null
    rejectionReason: string | null
    createdAt: Date
    updatedAt: Date
    _count: OwnershipTransferRequestCountAggregateOutputType | null
    _min: OwnershipTransferRequestMinAggregateOutputType | null
    _max: OwnershipTransferRequestMaxAggregateOutputType | null
  }

  type GetOwnershipTransferRequestGroupByPayload<T extends OwnershipTransferRequestGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OwnershipTransferRequestGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OwnershipTransferRequestGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OwnershipTransferRequestGroupByOutputType[P]>
            : GetScalarType<T[P], OwnershipTransferRequestGroupByOutputType[P]>
        }
      >
    >


  export type OwnershipTransferRequestSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vin?: boolean
    currentOwnerNationalId?: boolean
    transferType?: boolean
    transferReason?: boolean
    transferDate?: boolean
    status?: boolean
    currentOwnerName?: boolean
    currentOwnerPhone?: boolean
    currentOwnerEmail?: boolean
    newOwnerName?: boolean
    newOwnerPhone?: boolean
    newOwnerEmail?: boolean
    newOwnerAddress?: boolean
    newOwnerOccupation?: boolean
    newOwnerDateOfBirth?: boolean
    newOwnerGender?: boolean
    newOwnerNationality?: boolean
    newOwnerIdType?: boolean
    newOwnerDriversLicense?: boolean
    newOwnerResidentialAddress?: boolean
    newOwnerNationalId?: boolean
    processedBy?: boolean
    processedAt?: boolean
    rejectionReason?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    approvals?: boolean | OwnershipTransferRequest$approvalsArgs<ExtArgs>
    _count?: boolean | OwnershipTransferRequestCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ownershipTransferRequest"]>

  export type OwnershipTransferRequestSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vin?: boolean
    currentOwnerNationalId?: boolean
    transferType?: boolean
    transferReason?: boolean
    transferDate?: boolean
    status?: boolean
    currentOwnerName?: boolean
    currentOwnerPhone?: boolean
    currentOwnerEmail?: boolean
    newOwnerName?: boolean
    newOwnerPhone?: boolean
    newOwnerEmail?: boolean
    newOwnerAddress?: boolean
    newOwnerOccupation?: boolean
    newOwnerDateOfBirth?: boolean
    newOwnerGender?: boolean
    newOwnerNationality?: boolean
    newOwnerIdType?: boolean
    newOwnerDriversLicense?: boolean
    newOwnerResidentialAddress?: boolean
    newOwnerNationalId?: boolean
    processedBy?: boolean
    processedAt?: boolean
    rejectionReason?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["ownershipTransferRequest"]>

  export type OwnershipTransferRequestSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vin?: boolean
    currentOwnerNationalId?: boolean
    transferType?: boolean
    transferReason?: boolean
    transferDate?: boolean
    status?: boolean
    currentOwnerName?: boolean
    currentOwnerPhone?: boolean
    currentOwnerEmail?: boolean
    newOwnerName?: boolean
    newOwnerPhone?: boolean
    newOwnerEmail?: boolean
    newOwnerAddress?: boolean
    newOwnerOccupation?: boolean
    newOwnerDateOfBirth?: boolean
    newOwnerGender?: boolean
    newOwnerNationality?: boolean
    newOwnerIdType?: boolean
    newOwnerDriversLicense?: boolean
    newOwnerResidentialAddress?: boolean
    newOwnerNationalId?: boolean
    processedBy?: boolean
    processedAt?: boolean
    rejectionReason?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["ownershipTransferRequest"]>

  export type OwnershipTransferRequestSelectScalar = {
    id?: boolean
    vin?: boolean
    currentOwnerNationalId?: boolean
    transferType?: boolean
    transferReason?: boolean
    transferDate?: boolean
    status?: boolean
    currentOwnerName?: boolean
    currentOwnerPhone?: boolean
    currentOwnerEmail?: boolean
    newOwnerName?: boolean
    newOwnerPhone?: boolean
    newOwnerEmail?: boolean
    newOwnerAddress?: boolean
    newOwnerOccupation?: boolean
    newOwnerDateOfBirth?: boolean
    newOwnerGender?: boolean
    newOwnerNationality?: boolean
    newOwnerIdType?: boolean
    newOwnerDriversLicense?: boolean
    newOwnerResidentialAddress?: boolean
    newOwnerNationalId?: boolean
    processedBy?: boolean
    processedAt?: boolean
    rejectionReason?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OwnershipTransferRequestOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vin" | "currentOwnerNationalId" | "transferType" | "transferReason" | "transferDate" | "status" | "currentOwnerName" | "currentOwnerPhone" | "currentOwnerEmail" | "newOwnerName" | "newOwnerPhone" | "newOwnerEmail" | "newOwnerAddress" | "newOwnerOccupation" | "newOwnerDateOfBirth" | "newOwnerGender" | "newOwnerNationality" | "newOwnerIdType" | "newOwnerDriversLicense" | "newOwnerResidentialAddress" | "newOwnerNationalId" | "processedBy" | "processedAt" | "rejectionReason" | "createdAt" | "updatedAt", ExtArgs["result"]["ownershipTransferRequest"]>
  export type OwnershipTransferRequestInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    approvals?: boolean | OwnershipTransferRequest$approvalsArgs<ExtArgs>
    _count?: boolean | OwnershipTransferRequestCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OwnershipTransferRequestIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type OwnershipTransferRequestIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $OwnershipTransferRequestPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OwnershipTransferRequest"
    objects: {
      approvals: Prisma.$TransferApprovalPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      vin: string
      currentOwnerNationalId: string
      transferType: $Enums.TransferType
      transferReason: string
      transferDate: Date
      status: $Enums.TransferStatus
      currentOwnerName: string
      currentOwnerPhone: string
      currentOwnerEmail: string | null
      newOwnerName: string
      newOwnerPhone: string
      newOwnerEmail: string | null
      newOwnerAddress: Prisma.JsonValue
      newOwnerOccupation: string | null
      newOwnerDateOfBirth: Date | null
      newOwnerGender: string | null
      newOwnerNationality: string | null
      newOwnerIdType: string | null
      newOwnerDriversLicense: string | null
      newOwnerResidentialAddress: Prisma.JsonValue | null
      newOwnerNationalId: string
      processedBy: string | null
      processedAt: Date | null
      rejectionReason: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["ownershipTransferRequest"]>
    composites: {}
  }

  type OwnershipTransferRequestGetPayload<S extends boolean | null | undefined | OwnershipTransferRequestDefaultArgs> = $Result.GetResult<Prisma.$OwnershipTransferRequestPayload, S>

  type OwnershipTransferRequestCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OwnershipTransferRequestFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OwnershipTransferRequestCountAggregateInputType | true
    }

  export interface OwnershipTransferRequestDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OwnershipTransferRequest'], meta: { name: 'OwnershipTransferRequest' } }
    /**
     * Find zero or one OwnershipTransferRequest that matches the filter.
     * @param {OwnershipTransferRequestFindUniqueArgs} args - Arguments to find a OwnershipTransferRequest
     * @example
     * // Get one OwnershipTransferRequest
     * const ownershipTransferRequest = await prisma.ownershipTransferRequest.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OwnershipTransferRequestFindUniqueArgs>(args: SelectSubset<T, OwnershipTransferRequestFindUniqueArgs<ExtArgs>>): Prisma__OwnershipTransferRequestClient<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OwnershipTransferRequest that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OwnershipTransferRequestFindUniqueOrThrowArgs} args - Arguments to find a OwnershipTransferRequest
     * @example
     * // Get one OwnershipTransferRequest
     * const ownershipTransferRequest = await prisma.ownershipTransferRequest.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OwnershipTransferRequestFindUniqueOrThrowArgs>(args: SelectSubset<T, OwnershipTransferRequestFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OwnershipTransferRequestClient<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OwnershipTransferRequest that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnershipTransferRequestFindFirstArgs} args - Arguments to find a OwnershipTransferRequest
     * @example
     * // Get one OwnershipTransferRequest
     * const ownershipTransferRequest = await prisma.ownershipTransferRequest.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OwnershipTransferRequestFindFirstArgs>(args?: SelectSubset<T, OwnershipTransferRequestFindFirstArgs<ExtArgs>>): Prisma__OwnershipTransferRequestClient<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OwnershipTransferRequest that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnershipTransferRequestFindFirstOrThrowArgs} args - Arguments to find a OwnershipTransferRequest
     * @example
     * // Get one OwnershipTransferRequest
     * const ownershipTransferRequest = await prisma.ownershipTransferRequest.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OwnershipTransferRequestFindFirstOrThrowArgs>(args?: SelectSubset<T, OwnershipTransferRequestFindFirstOrThrowArgs<ExtArgs>>): Prisma__OwnershipTransferRequestClient<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OwnershipTransferRequests that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnershipTransferRequestFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OwnershipTransferRequests
     * const ownershipTransferRequests = await prisma.ownershipTransferRequest.findMany()
     * 
     * // Get first 10 OwnershipTransferRequests
     * const ownershipTransferRequests = await prisma.ownershipTransferRequest.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ownershipTransferRequestWithIdOnly = await prisma.ownershipTransferRequest.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OwnershipTransferRequestFindManyArgs>(args?: SelectSubset<T, OwnershipTransferRequestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OwnershipTransferRequest.
     * @param {OwnershipTransferRequestCreateArgs} args - Arguments to create a OwnershipTransferRequest.
     * @example
     * // Create one OwnershipTransferRequest
     * const OwnershipTransferRequest = await prisma.ownershipTransferRequest.create({
     *   data: {
     *     // ... data to create a OwnershipTransferRequest
     *   }
     * })
     * 
     */
    create<T extends OwnershipTransferRequestCreateArgs>(args: SelectSubset<T, OwnershipTransferRequestCreateArgs<ExtArgs>>): Prisma__OwnershipTransferRequestClient<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OwnershipTransferRequests.
     * @param {OwnershipTransferRequestCreateManyArgs} args - Arguments to create many OwnershipTransferRequests.
     * @example
     * // Create many OwnershipTransferRequests
     * const ownershipTransferRequest = await prisma.ownershipTransferRequest.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OwnershipTransferRequestCreateManyArgs>(args?: SelectSubset<T, OwnershipTransferRequestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OwnershipTransferRequests and returns the data saved in the database.
     * @param {OwnershipTransferRequestCreateManyAndReturnArgs} args - Arguments to create many OwnershipTransferRequests.
     * @example
     * // Create many OwnershipTransferRequests
     * const ownershipTransferRequest = await prisma.ownershipTransferRequest.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OwnershipTransferRequests and only return the `id`
     * const ownershipTransferRequestWithIdOnly = await prisma.ownershipTransferRequest.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OwnershipTransferRequestCreateManyAndReturnArgs>(args?: SelectSubset<T, OwnershipTransferRequestCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OwnershipTransferRequest.
     * @param {OwnershipTransferRequestDeleteArgs} args - Arguments to delete one OwnershipTransferRequest.
     * @example
     * // Delete one OwnershipTransferRequest
     * const OwnershipTransferRequest = await prisma.ownershipTransferRequest.delete({
     *   where: {
     *     // ... filter to delete one OwnershipTransferRequest
     *   }
     * })
     * 
     */
    delete<T extends OwnershipTransferRequestDeleteArgs>(args: SelectSubset<T, OwnershipTransferRequestDeleteArgs<ExtArgs>>): Prisma__OwnershipTransferRequestClient<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OwnershipTransferRequest.
     * @param {OwnershipTransferRequestUpdateArgs} args - Arguments to update one OwnershipTransferRequest.
     * @example
     * // Update one OwnershipTransferRequest
     * const ownershipTransferRequest = await prisma.ownershipTransferRequest.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OwnershipTransferRequestUpdateArgs>(args: SelectSubset<T, OwnershipTransferRequestUpdateArgs<ExtArgs>>): Prisma__OwnershipTransferRequestClient<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OwnershipTransferRequests.
     * @param {OwnershipTransferRequestDeleteManyArgs} args - Arguments to filter OwnershipTransferRequests to delete.
     * @example
     * // Delete a few OwnershipTransferRequests
     * const { count } = await prisma.ownershipTransferRequest.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OwnershipTransferRequestDeleteManyArgs>(args?: SelectSubset<T, OwnershipTransferRequestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OwnershipTransferRequests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnershipTransferRequestUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OwnershipTransferRequests
     * const ownershipTransferRequest = await prisma.ownershipTransferRequest.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OwnershipTransferRequestUpdateManyArgs>(args: SelectSubset<T, OwnershipTransferRequestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OwnershipTransferRequests and returns the data updated in the database.
     * @param {OwnershipTransferRequestUpdateManyAndReturnArgs} args - Arguments to update many OwnershipTransferRequests.
     * @example
     * // Update many OwnershipTransferRequests
     * const ownershipTransferRequest = await prisma.ownershipTransferRequest.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OwnershipTransferRequests and only return the `id`
     * const ownershipTransferRequestWithIdOnly = await prisma.ownershipTransferRequest.updateManyAndReturn({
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
    updateManyAndReturn<T extends OwnershipTransferRequestUpdateManyAndReturnArgs>(args: SelectSubset<T, OwnershipTransferRequestUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OwnershipTransferRequest.
     * @param {OwnershipTransferRequestUpsertArgs} args - Arguments to update or create a OwnershipTransferRequest.
     * @example
     * // Update or create a OwnershipTransferRequest
     * const ownershipTransferRequest = await prisma.ownershipTransferRequest.upsert({
     *   create: {
     *     // ... data to create a OwnershipTransferRequest
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OwnershipTransferRequest we want to update
     *   }
     * })
     */
    upsert<T extends OwnershipTransferRequestUpsertArgs>(args: SelectSubset<T, OwnershipTransferRequestUpsertArgs<ExtArgs>>): Prisma__OwnershipTransferRequestClient<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OwnershipTransferRequests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnershipTransferRequestCountArgs} args - Arguments to filter OwnershipTransferRequests to count.
     * @example
     * // Count the number of OwnershipTransferRequests
     * const count = await prisma.ownershipTransferRequest.count({
     *   where: {
     *     // ... the filter for the OwnershipTransferRequests we want to count
     *   }
     * })
    **/
    count<T extends OwnershipTransferRequestCountArgs>(
      args?: Subset<T, OwnershipTransferRequestCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OwnershipTransferRequestCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OwnershipTransferRequest.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnershipTransferRequestAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OwnershipTransferRequestAggregateArgs>(args: Subset<T, OwnershipTransferRequestAggregateArgs>): Prisma.PrismaPromise<GetOwnershipTransferRequestAggregateType<T>>

    /**
     * Group by OwnershipTransferRequest.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnershipTransferRequestGroupByArgs} args - Group by arguments.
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
      T extends OwnershipTransferRequestGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OwnershipTransferRequestGroupByArgs['orderBy'] }
        : { orderBy?: OwnershipTransferRequestGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OwnershipTransferRequestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOwnershipTransferRequestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OwnershipTransferRequest model
   */
  readonly fields: OwnershipTransferRequestFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OwnershipTransferRequest.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OwnershipTransferRequestClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    approvals<T extends OwnershipTransferRequest$approvalsArgs<ExtArgs> = {}>(args?: Subset<T, OwnershipTransferRequest$approvalsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the OwnershipTransferRequest model
   */
  interface OwnershipTransferRequestFieldRefs {
    readonly id: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly vin: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly currentOwnerNationalId: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly transferType: FieldRef<"OwnershipTransferRequest", 'TransferType'>
    readonly transferReason: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly transferDate: FieldRef<"OwnershipTransferRequest", 'DateTime'>
    readonly status: FieldRef<"OwnershipTransferRequest", 'TransferStatus'>
    readonly currentOwnerName: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly currentOwnerPhone: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly currentOwnerEmail: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly newOwnerName: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly newOwnerPhone: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly newOwnerEmail: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly newOwnerAddress: FieldRef<"OwnershipTransferRequest", 'Json'>
    readonly newOwnerOccupation: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly newOwnerDateOfBirth: FieldRef<"OwnershipTransferRequest", 'DateTime'>
    readonly newOwnerGender: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly newOwnerNationality: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly newOwnerIdType: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly newOwnerDriversLicense: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly newOwnerResidentialAddress: FieldRef<"OwnershipTransferRequest", 'Json'>
    readonly newOwnerNationalId: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly processedBy: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly processedAt: FieldRef<"OwnershipTransferRequest", 'DateTime'>
    readonly rejectionReason: FieldRef<"OwnershipTransferRequest", 'String'>
    readonly createdAt: FieldRef<"OwnershipTransferRequest", 'DateTime'>
    readonly updatedAt: FieldRef<"OwnershipTransferRequest", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OwnershipTransferRequest findUnique
   */
  export type OwnershipTransferRequestFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnershipTransferRequestInclude<ExtArgs> | null
    /**
     * Filter, which OwnershipTransferRequest to fetch.
     */
    where: OwnershipTransferRequestWhereUniqueInput
  }

  /**
   * OwnershipTransferRequest findUniqueOrThrow
   */
  export type OwnershipTransferRequestFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnershipTransferRequestInclude<ExtArgs> | null
    /**
     * Filter, which OwnershipTransferRequest to fetch.
     */
    where: OwnershipTransferRequestWhereUniqueInput
  }

  /**
   * OwnershipTransferRequest findFirst
   */
  export type OwnershipTransferRequestFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnershipTransferRequestInclude<ExtArgs> | null
    /**
     * Filter, which OwnershipTransferRequest to fetch.
     */
    where?: OwnershipTransferRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OwnershipTransferRequests to fetch.
     */
    orderBy?: OwnershipTransferRequestOrderByWithRelationInput | OwnershipTransferRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OwnershipTransferRequests.
     */
    cursor?: OwnershipTransferRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OwnershipTransferRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OwnershipTransferRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OwnershipTransferRequests.
     */
    distinct?: OwnershipTransferRequestScalarFieldEnum | OwnershipTransferRequestScalarFieldEnum[]
  }

  /**
   * OwnershipTransferRequest findFirstOrThrow
   */
  export type OwnershipTransferRequestFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnershipTransferRequestInclude<ExtArgs> | null
    /**
     * Filter, which OwnershipTransferRequest to fetch.
     */
    where?: OwnershipTransferRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OwnershipTransferRequests to fetch.
     */
    orderBy?: OwnershipTransferRequestOrderByWithRelationInput | OwnershipTransferRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OwnershipTransferRequests.
     */
    cursor?: OwnershipTransferRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OwnershipTransferRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OwnershipTransferRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OwnershipTransferRequests.
     */
    distinct?: OwnershipTransferRequestScalarFieldEnum | OwnershipTransferRequestScalarFieldEnum[]
  }

  /**
   * OwnershipTransferRequest findMany
   */
  export type OwnershipTransferRequestFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnershipTransferRequestInclude<ExtArgs> | null
    /**
     * Filter, which OwnershipTransferRequests to fetch.
     */
    where?: OwnershipTransferRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OwnershipTransferRequests to fetch.
     */
    orderBy?: OwnershipTransferRequestOrderByWithRelationInput | OwnershipTransferRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OwnershipTransferRequests.
     */
    cursor?: OwnershipTransferRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OwnershipTransferRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OwnershipTransferRequests.
     */
    skip?: number
    distinct?: OwnershipTransferRequestScalarFieldEnum | OwnershipTransferRequestScalarFieldEnum[]
  }

  /**
   * OwnershipTransferRequest create
   */
  export type OwnershipTransferRequestCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnershipTransferRequestInclude<ExtArgs> | null
    /**
     * The data needed to create a OwnershipTransferRequest.
     */
    data: XOR<OwnershipTransferRequestCreateInput, OwnershipTransferRequestUncheckedCreateInput>
  }

  /**
   * OwnershipTransferRequest createMany
   */
  export type OwnershipTransferRequestCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OwnershipTransferRequests.
     */
    data: OwnershipTransferRequestCreateManyInput | OwnershipTransferRequestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OwnershipTransferRequest createManyAndReturn
   */
  export type OwnershipTransferRequestCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * The data used to create many OwnershipTransferRequests.
     */
    data: OwnershipTransferRequestCreateManyInput | OwnershipTransferRequestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OwnershipTransferRequest update
   */
  export type OwnershipTransferRequestUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnershipTransferRequestInclude<ExtArgs> | null
    /**
     * The data needed to update a OwnershipTransferRequest.
     */
    data: XOR<OwnershipTransferRequestUpdateInput, OwnershipTransferRequestUncheckedUpdateInput>
    /**
     * Choose, which OwnershipTransferRequest to update.
     */
    where: OwnershipTransferRequestWhereUniqueInput
  }

  /**
   * OwnershipTransferRequest updateMany
   */
  export type OwnershipTransferRequestUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OwnershipTransferRequests.
     */
    data: XOR<OwnershipTransferRequestUpdateManyMutationInput, OwnershipTransferRequestUncheckedUpdateManyInput>
    /**
     * Filter which OwnershipTransferRequests to update
     */
    where?: OwnershipTransferRequestWhereInput
    /**
     * Limit how many OwnershipTransferRequests to update.
     */
    limit?: number
  }

  /**
   * OwnershipTransferRequest updateManyAndReturn
   */
  export type OwnershipTransferRequestUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * The data used to update OwnershipTransferRequests.
     */
    data: XOR<OwnershipTransferRequestUpdateManyMutationInput, OwnershipTransferRequestUncheckedUpdateManyInput>
    /**
     * Filter which OwnershipTransferRequests to update
     */
    where?: OwnershipTransferRequestWhereInput
    /**
     * Limit how many OwnershipTransferRequests to update.
     */
    limit?: number
  }

  /**
   * OwnershipTransferRequest upsert
   */
  export type OwnershipTransferRequestUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnershipTransferRequestInclude<ExtArgs> | null
    /**
     * The filter to search for the OwnershipTransferRequest to update in case it exists.
     */
    where: OwnershipTransferRequestWhereUniqueInput
    /**
     * In case the OwnershipTransferRequest found by the `where` argument doesn't exist, create a new OwnershipTransferRequest with this data.
     */
    create: XOR<OwnershipTransferRequestCreateInput, OwnershipTransferRequestUncheckedCreateInput>
    /**
     * In case the OwnershipTransferRequest was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OwnershipTransferRequestUpdateInput, OwnershipTransferRequestUncheckedUpdateInput>
  }

  /**
   * OwnershipTransferRequest delete
   */
  export type OwnershipTransferRequestDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnershipTransferRequestInclude<ExtArgs> | null
    /**
     * Filter which OwnershipTransferRequest to delete.
     */
    where: OwnershipTransferRequestWhereUniqueInput
  }

  /**
   * OwnershipTransferRequest deleteMany
   */
  export type OwnershipTransferRequestDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OwnershipTransferRequests to delete
     */
    where?: OwnershipTransferRequestWhereInput
    /**
     * Limit how many OwnershipTransferRequests to delete.
     */
    limit?: number
  }

  /**
   * OwnershipTransferRequest.approvals
   */
  export type OwnershipTransferRequest$approvalsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
    where?: TransferApprovalWhereInput
    orderBy?: TransferApprovalOrderByWithRelationInput | TransferApprovalOrderByWithRelationInput[]
    cursor?: TransferApprovalWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransferApprovalScalarFieldEnum | TransferApprovalScalarFieldEnum[]
  }

  /**
   * OwnershipTransferRequest without action
   */
  export type OwnershipTransferRequestDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnershipTransferRequest
     */
    select?: OwnershipTransferRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnershipTransferRequest
     */
    omit?: OwnershipTransferRequestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnershipTransferRequestInclude<ExtArgs> | null
  }


  /**
   * Model TransferApproval
   */

  export type AggregateTransferApproval = {
    _count: TransferApprovalCountAggregateOutputType | null
    _min: TransferApprovalMinAggregateOutputType | null
    _max: TransferApprovalMaxAggregateOutputType | null
  }

  export type TransferApprovalMinAggregateOutputType = {
    id: string | null
    transferRequestId: string | null
    approverRole: string | null
    approverId: string | null
    approverName: string | null
    approvalStatus: string | null
    approvalDate: Date | null
    comments: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransferApprovalMaxAggregateOutputType = {
    id: string | null
    transferRequestId: string | null
    approverRole: string | null
    approverId: string | null
    approverName: string | null
    approvalStatus: string | null
    approvalDate: Date | null
    comments: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransferApprovalCountAggregateOutputType = {
    id: number
    transferRequestId: number
    approverRole: number
    approverId: number
    approverName: number
    approvalStatus: number
    approvalDate: number
    comments: number
    documentsChecked: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TransferApprovalMinAggregateInputType = {
    id?: true
    transferRequestId?: true
    approverRole?: true
    approverId?: true
    approverName?: true
    approvalStatus?: true
    approvalDate?: true
    comments?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransferApprovalMaxAggregateInputType = {
    id?: true
    transferRequestId?: true
    approverRole?: true
    approverId?: true
    approverName?: true
    approvalStatus?: true
    approvalDate?: true
    comments?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransferApprovalCountAggregateInputType = {
    id?: true
    transferRequestId?: true
    approverRole?: true
    approverId?: true
    approverName?: true
    approvalStatus?: true
    approvalDate?: true
    comments?: true
    documentsChecked?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TransferApprovalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransferApproval to aggregate.
     */
    where?: TransferApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransferApprovals to fetch.
     */
    orderBy?: TransferApprovalOrderByWithRelationInput | TransferApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransferApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransferApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransferApprovals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TransferApprovals
    **/
    _count?: true | TransferApprovalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransferApprovalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransferApprovalMaxAggregateInputType
  }

  export type GetTransferApprovalAggregateType<T extends TransferApprovalAggregateArgs> = {
        [P in keyof T & keyof AggregateTransferApproval]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransferApproval[P]>
      : GetScalarType<T[P], AggregateTransferApproval[P]>
  }




  export type TransferApprovalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransferApprovalWhereInput
    orderBy?: TransferApprovalOrderByWithAggregationInput | TransferApprovalOrderByWithAggregationInput[]
    by: TransferApprovalScalarFieldEnum[] | TransferApprovalScalarFieldEnum
    having?: TransferApprovalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransferApprovalCountAggregateInputType | true
    _min?: TransferApprovalMinAggregateInputType
    _max?: TransferApprovalMaxAggregateInputType
  }

  export type TransferApprovalGroupByOutputType = {
    id: string
    transferRequestId: string
    approverRole: string
    approverId: string
    approverName: string
    approvalStatus: string
    approvalDate: Date | null
    comments: string | null
    documentsChecked: string[]
    createdAt: Date
    updatedAt: Date
    _count: TransferApprovalCountAggregateOutputType | null
    _min: TransferApprovalMinAggregateOutputType | null
    _max: TransferApprovalMaxAggregateOutputType | null
  }

  type GetTransferApprovalGroupByPayload<T extends TransferApprovalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransferApprovalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransferApprovalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransferApprovalGroupByOutputType[P]>
            : GetScalarType<T[P], TransferApprovalGroupByOutputType[P]>
        }
      >
    >


  export type TransferApprovalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transferRequestId?: boolean
    approverRole?: boolean
    approverId?: boolean
    approverName?: boolean
    approvalStatus?: boolean
    approvalDate?: boolean
    comments?: boolean
    documentsChecked?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    transferRequest?: boolean | OwnershipTransferRequestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transferApproval"]>

  export type TransferApprovalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transferRequestId?: boolean
    approverRole?: boolean
    approverId?: boolean
    approverName?: boolean
    approvalStatus?: boolean
    approvalDate?: boolean
    comments?: boolean
    documentsChecked?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    transferRequest?: boolean | OwnershipTransferRequestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transferApproval"]>

  export type TransferApprovalSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transferRequestId?: boolean
    approverRole?: boolean
    approverId?: boolean
    approverName?: boolean
    approvalStatus?: boolean
    approvalDate?: boolean
    comments?: boolean
    documentsChecked?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    transferRequest?: boolean | OwnershipTransferRequestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transferApproval"]>

  export type TransferApprovalSelectScalar = {
    id?: boolean
    transferRequestId?: boolean
    approverRole?: boolean
    approverId?: boolean
    approverName?: boolean
    approvalStatus?: boolean
    approvalDate?: boolean
    comments?: boolean
    documentsChecked?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TransferApprovalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "transferRequestId" | "approverRole" | "approverId" | "approverName" | "approvalStatus" | "approvalDate" | "comments" | "documentsChecked" | "createdAt" | "updatedAt", ExtArgs["result"]["transferApproval"]>
  export type TransferApprovalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transferRequest?: boolean | OwnershipTransferRequestDefaultArgs<ExtArgs>
  }
  export type TransferApprovalIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transferRequest?: boolean | OwnershipTransferRequestDefaultArgs<ExtArgs>
  }
  export type TransferApprovalIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transferRequest?: boolean | OwnershipTransferRequestDefaultArgs<ExtArgs>
  }

  export type $TransferApprovalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TransferApproval"
    objects: {
      transferRequest: Prisma.$OwnershipTransferRequestPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      transferRequestId: string
      approverRole: string
      approverId: string
      approverName: string
      approvalStatus: string
      approvalDate: Date | null
      comments: string | null
      documentsChecked: string[]
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["transferApproval"]>
    composites: {}
  }

  type TransferApprovalGetPayload<S extends boolean | null | undefined | TransferApprovalDefaultArgs> = $Result.GetResult<Prisma.$TransferApprovalPayload, S>

  type TransferApprovalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TransferApprovalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransferApprovalCountAggregateInputType | true
    }

  export interface TransferApprovalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TransferApproval'], meta: { name: 'TransferApproval' } }
    /**
     * Find zero or one TransferApproval that matches the filter.
     * @param {TransferApprovalFindUniqueArgs} args - Arguments to find a TransferApproval
     * @example
     * // Get one TransferApproval
     * const transferApproval = await prisma.transferApproval.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransferApprovalFindUniqueArgs>(args: SelectSubset<T, TransferApprovalFindUniqueArgs<ExtArgs>>): Prisma__TransferApprovalClient<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TransferApproval that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransferApprovalFindUniqueOrThrowArgs} args - Arguments to find a TransferApproval
     * @example
     * // Get one TransferApproval
     * const transferApproval = await prisma.transferApproval.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransferApprovalFindUniqueOrThrowArgs>(args: SelectSubset<T, TransferApprovalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransferApprovalClient<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TransferApproval that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransferApprovalFindFirstArgs} args - Arguments to find a TransferApproval
     * @example
     * // Get one TransferApproval
     * const transferApproval = await prisma.transferApproval.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransferApprovalFindFirstArgs>(args?: SelectSubset<T, TransferApprovalFindFirstArgs<ExtArgs>>): Prisma__TransferApprovalClient<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TransferApproval that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransferApprovalFindFirstOrThrowArgs} args - Arguments to find a TransferApproval
     * @example
     * // Get one TransferApproval
     * const transferApproval = await prisma.transferApproval.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransferApprovalFindFirstOrThrowArgs>(args?: SelectSubset<T, TransferApprovalFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransferApprovalClient<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TransferApprovals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransferApprovalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TransferApprovals
     * const transferApprovals = await prisma.transferApproval.findMany()
     * 
     * // Get first 10 TransferApprovals
     * const transferApprovals = await prisma.transferApproval.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transferApprovalWithIdOnly = await prisma.transferApproval.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TransferApprovalFindManyArgs>(args?: SelectSubset<T, TransferApprovalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TransferApproval.
     * @param {TransferApprovalCreateArgs} args - Arguments to create a TransferApproval.
     * @example
     * // Create one TransferApproval
     * const TransferApproval = await prisma.transferApproval.create({
     *   data: {
     *     // ... data to create a TransferApproval
     *   }
     * })
     * 
     */
    create<T extends TransferApprovalCreateArgs>(args: SelectSubset<T, TransferApprovalCreateArgs<ExtArgs>>): Prisma__TransferApprovalClient<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TransferApprovals.
     * @param {TransferApprovalCreateManyArgs} args - Arguments to create many TransferApprovals.
     * @example
     * // Create many TransferApprovals
     * const transferApproval = await prisma.transferApproval.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransferApprovalCreateManyArgs>(args?: SelectSubset<T, TransferApprovalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TransferApprovals and returns the data saved in the database.
     * @param {TransferApprovalCreateManyAndReturnArgs} args - Arguments to create many TransferApprovals.
     * @example
     * // Create many TransferApprovals
     * const transferApproval = await prisma.transferApproval.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TransferApprovals and only return the `id`
     * const transferApprovalWithIdOnly = await prisma.transferApproval.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TransferApprovalCreateManyAndReturnArgs>(args?: SelectSubset<T, TransferApprovalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TransferApproval.
     * @param {TransferApprovalDeleteArgs} args - Arguments to delete one TransferApproval.
     * @example
     * // Delete one TransferApproval
     * const TransferApproval = await prisma.transferApproval.delete({
     *   where: {
     *     // ... filter to delete one TransferApproval
     *   }
     * })
     * 
     */
    delete<T extends TransferApprovalDeleteArgs>(args: SelectSubset<T, TransferApprovalDeleteArgs<ExtArgs>>): Prisma__TransferApprovalClient<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TransferApproval.
     * @param {TransferApprovalUpdateArgs} args - Arguments to update one TransferApproval.
     * @example
     * // Update one TransferApproval
     * const transferApproval = await prisma.transferApproval.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransferApprovalUpdateArgs>(args: SelectSubset<T, TransferApprovalUpdateArgs<ExtArgs>>): Prisma__TransferApprovalClient<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TransferApprovals.
     * @param {TransferApprovalDeleteManyArgs} args - Arguments to filter TransferApprovals to delete.
     * @example
     * // Delete a few TransferApprovals
     * const { count } = await prisma.transferApproval.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransferApprovalDeleteManyArgs>(args?: SelectSubset<T, TransferApprovalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransferApprovals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransferApprovalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TransferApprovals
     * const transferApproval = await prisma.transferApproval.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransferApprovalUpdateManyArgs>(args: SelectSubset<T, TransferApprovalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransferApprovals and returns the data updated in the database.
     * @param {TransferApprovalUpdateManyAndReturnArgs} args - Arguments to update many TransferApprovals.
     * @example
     * // Update many TransferApprovals
     * const transferApproval = await prisma.transferApproval.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TransferApprovals and only return the `id`
     * const transferApprovalWithIdOnly = await prisma.transferApproval.updateManyAndReturn({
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
    updateManyAndReturn<T extends TransferApprovalUpdateManyAndReturnArgs>(args: SelectSubset<T, TransferApprovalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TransferApproval.
     * @param {TransferApprovalUpsertArgs} args - Arguments to update or create a TransferApproval.
     * @example
     * // Update or create a TransferApproval
     * const transferApproval = await prisma.transferApproval.upsert({
     *   create: {
     *     // ... data to create a TransferApproval
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TransferApproval we want to update
     *   }
     * })
     */
    upsert<T extends TransferApprovalUpsertArgs>(args: SelectSubset<T, TransferApprovalUpsertArgs<ExtArgs>>): Prisma__TransferApprovalClient<$Result.GetResult<Prisma.$TransferApprovalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TransferApprovals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransferApprovalCountArgs} args - Arguments to filter TransferApprovals to count.
     * @example
     * // Count the number of TransferApprovals
     * const count = await prisma.transferApproval.count({
     *   where: {
     *     // ... the filter for the TransferApprovals we want to count
     *   }
     * })
    **/
    count<T extends TransferApprovalCountArgs>(
      args?: Subset<T, TransferApprovalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransferApprovalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TransferApproval.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransferApprovalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TransferApprovalAggregateArgs>(args: Subset<T, TransferApprovalAggregateArgs>): Prisma.PrismaPromise<GetTransferApprovalAggregateType<T>>

    /**
     * Group by TransferApproval.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransferApprovalGroupByArgs} args - Group by arguments.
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
      T extends TransferApprovalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransferApprovalGroupByArgs['orderBy'] }
        : { orderBy?: TransferApprovalGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TransferApprovalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransferApprovalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TransferApproval model
   */
  readonly fields: TransferApprovalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TransferApproval.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransferApprovalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transferRequest<T extends OwnershipTransferRequestDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OwnershipTransferRequestDefaultArgs<ExtArgs>>): Prisma__OwnershipTransferRequestClient<$Result.GetResult<Prisma.$OwnershipTransferRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the TransferApproval model
   */
  interface TransferApprovalFieldRefs {
    readonly id: FieldRef<"TransferApproval", 'String'>
    readonly transferRequestId: FieldRef<"TransferApproval", 'String'>
    readonly approverRole: FieldRef<"TransferApproval", 'String'>
    readonly approverId: FieldRef<"TransferApproval", 'String'>
    readonly approverName: FieldRef<"TransferApproval", 'String'>
    readonly approvalStatus: FieldRef<"TransferApproval", 'String'>
    readonly approvalDate: FieldRef<"TransferApproval", 'DateTime'>
    readonly comments: FieldRef<"TransferApproval", 'String'>
    readonly documentsChecked: FieldRef<"TransferApproval", 'String[]'>
    readonly createdAt: FieldRef<"TransferApproval", 'DateTime'>
    readonly updatedAt: FieldRef<"TransferApproval", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TransferApproval findUnique
   */
  export type TransferApprovalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
    /**
     * Filter, which TransferApproval to fetch.
     */
    where: TransferApprovalWhereUniqueInput
  }

  /**
   * TransferApproval findUniqueOrThrow
   */
  export type TransferApprovalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
    /**
     * Filter, which TransferApproval to fetch.
     */
    where: TransferApprovalWhereUniqueInput
  }

  /**
   * TransferApproval findFirst
   */
  export type TransferApprovalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
    /**
     * Filter, which TransferApproval to fetch.
     */
    where?: TransferApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransferApprovals to fetch.
     */
    orderBy?: TransferApprovalOrderByWithRelationInput | TransferApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransferApprovals.
     */
    cursor?: TransferApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransferApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransferApprovals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransferApprovals.
     */
    distinct?: TransferApprovalScalarFieldEnum | TransferApprovalScalarFieldEnum[]
  }

  /**
   * TransferApproval findFirstOrThrow
   */
  export type TransferApprovalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
    /**
     * Filter, which TransferApproval to fetch.
     */
    where?: TransferApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransferApprovals to fetch.
     */
    orderBy?: TransferApprovalOrderByWithRelationInput | TransferApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransferApprovals.
     */
    cursor?: TransferApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransferApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransferApprovals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransferApprovals.
     */
    distinct?: TransferApprovalScalarFieldEnum | TransferApprovalScalarFieldEnum[]
  }

  /**
   * TransferApproval findMany
   */
  export type TransferApprovalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
    /**
     * Filter, which TransferApprovals to fetch.
     */
    where?: TransferApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransferApprovals to fetch.
     */
    orderBy?: TransferApprovalOrderByWithRelationInput | TransferApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TransferApprovals.
     */
    cursor?: TransferApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransferApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransferApprovals.
     */
    skip?: number
    distinct?: TransferApprovalScalarFieldEnum | TransferApprovalScalarFieldEnum[]
  }

  /**
   * TransferApproval create
   */
  export type TransferApprovalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
    /**
     * The data needed to create a TransferApproval.
     */
    data: XOR<TransferApprovalCreateInput, TransferApprovalUncheckedCreateInput>
  }

  /**
   * TransferApproval createMany
   */
  export type TransferApprovalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TransferApprovals.
     */
    data: TransferApprovalCreateManyInput | TransferApprovalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TransferApproval createManyAndReturn
   */
  export type TransferApprovalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * The data used to create many TransferApprovals.
     */
    data: TransferApprovalCreateManyInput | TransferApprovalCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TransferApproval update
   */
  export type TransferApprovalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
    /**
     * The data needed to update a TransferApproval.
     */
    data: XOR<TransferApprovalUpdateInput, TransferApprovalUncheckedUpdateInput>
    /**
     * Choose, which TransferApproval to update.
     */
    where: TransferApprovalWhereUniqueInput
  }

  /**
   * TransferApproval updateMany
   */
  export type TransferApprovalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TransferApprovals.
     */
    data: XOR<TransferApprovalUpdateManyMutationInput, TransferApprovalUncheckedUpdateManyInput>
    /**
     * Filter which TransferApprovals to update
     */
    where?: TransferApprovalWhereInput
    /**
     * Limit how many TransferApprovals to update.
     */
    limit?: number
  }

  /**
   * TransferApproval updateManyAndReturn
   */
  export type TransferApprovalUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * The data used to update TransferApprovals.
     */
    data: XOR<TransferApprovalUpdateManyMutationInput, TransferApprovalUncheckedUpdateManyInput>
    /**
     * Filter which TransferApprovals to update
     */
    where?: TransferApprovalWhereInput
    /**
     * Limit how many TransferApprovals to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TransferApproval upsert
   */
  export type TransferApprovalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
    /**
     * The filter to search for the TransferApproval to update in case it exists.
     */
    where: TransferApprovalWhereUniqueInput
    /**
     * In case the TransferApproval found by the `where` argument doesn't exist, create a new TransferApproval with this data.
     */
    create: XOR<TransferApprovalCreateInput, TransferApprovalUncheckedCreateInput>
    /**
     * In case the TransferApproval was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransferApprovalUpdateInput, TransferApprovalUncheckedUpdateInput>
  }

  /**
   * TransferApproval delete
   */
  export type TransferApprovalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
    /**
     * Filter which TransferApproval to delete.
     */
    where: TransferApprovalWhereUniqueInput
  }

  /**
   * TransferApproval deleteMany
   */
  export type TransferApprovalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransferApprovals to delete
     */
    where?: TransferApprovalWhereInput
    /**
     * Limit how many TransferApprovals to delete.
     */
    limit?: number
  }

  /**
   * TransferApproval without action
   */
  export type TransferApprovalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransferApproval
     */
    select?: TransferApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransferApproval
     */
    omit?: TransferApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransferApprovalInclude<ExtArgs> | null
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


  export const OwnershipTransferRequestScalarFieldEnum: {
    id: 'id',
    vin: 'vin',
    currentOwnerNationalId: 'currentOwnerNationalId',
    transferType: 'transferType',
    transferReason: 'transferReason',
    transferDate: 'transferDate',
    status: 'status',
    currentOwnerName: 'currentOwnerName',
    currentOwnerPhone: 'currentOwnerPhone',
    currentOwnerEmail: 'currentOwnerEmail',
    newOwnerName: 'newOwnerName',
    newOwnerPhone: 'newOwnerPhone',
    newOwnerEmail: 'newOwnerEmail',
    newOwnerAddress: 'newOwnerAddress',
    newOwnerOccupation: 'newOwnerOccupation',
    newOwnerDateOfBirth: 'newOwnerDateOfBirth',
    newOwnerGender: 'newOwnerGender',
    newOwnerNationality: 'newOwnerNationality',
    newOwnerIdType: 'newOwnerIdType',
    newOwnerDriversLicense: 'newOwnerDriversLicense',
    newOwnerResidentialAddress: 'newOwnerResidentialAddress',
    newOwnerNationalId: 'newOwnerNationalId',
    processedBy: 'processedBy',
    processedAt: 'processedAt',
    rejectionReason: 'rejectionReason',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OwnershipTransferRequestScalarFieldEnum = (typeof OwnershipTransferRequestScalarFieldEnum)[keyof typeof OwnershipTransferRequestScalarFieldEnum]


  export const TransferApprovalScalarFieldEnum: {
    id: 'id',
    transferRequestId: 'transferRequestId',
    approverRole: 'approverRole',
    approverId: 'approverId',
    approverName: 'approverName',
    approvalStatus: 'approvalStatus',
    approvalDate: 'approvalDate',
    comments: 'comments',
    documentsChecked: 'documentsChecked',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TransferApprovalScalarFieldEnum = (typeof TransferApprovalScalarFieldEnum)[keyof typeof TransferApprovalScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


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
   * Reference to a field of type 'TransferType'
   */
  export type EnumTransferTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TransferType'>
    


  /**
   * Reference to a field of type 'TransferType[]'
   */
  export type ListEnumTransferTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TransferType[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'TransferStatus'
   */
  export type EnumTransferStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TransferStatus'>
    


  /**
   * Reference to a field of type 'TransferStatus[]'
   */
  export type ListEnumTransferStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TransferStatus[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    
  /**
   * Deep Input Types
   */


  export type OwnershipTransferRequestWhereInput = {
    AND?: OwnershipTransferRequestWhereInput | OwnershipTransferRequestWhereInput[]
    OR?: OwnershipTransferRequestWhereInput[]
    NOT?: OwnershipTransferRequestWhereInput | OwnershipTransferRequestWhereInput[]
    id?: StringFilter<"OwnershipTransferRequest"> | string
    vin?: StringFilter<"OwnershipTransferRequest"> | string
    currentOwnerNationalId?: StringFilter<"OwnershipTransferRequest"> | string
    transferType?: EnumTransferTypeFilter<"OwnershipTransferRequest"> | $Enums.TransferType
    transferReason?: StringFilter<"OwnershipTransferRequest"> | string
    transferDate?: DateTimeFilter<"OwnershipTransferRequest"> | Date | string
    status?: EnumTransferStatusFilter<"OwnershipTransferRequest"> | $Enums.TransferStatus
    currentOwnerName?: StringFilter<"OwnershipTransferRequest"> | string
    currentOwnerPhone?: StringFilter<"OwnershipTransferRequest"> | string
    currentOwnerEmail?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerName?: StringFilter<"OwnershipTransferRequest"> | string
    newOwnerPhone?: StringFilter<"OwnershipTransferRequest"> | string
    newOwnerEmail?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerAddress?: JsonFilter<"OwnershipTransferRequest">
    newOwnerOccupation?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerDateOfBirth?: DateTimeNullableFilter<"OwnershipTransferRequest"> | Date | string | null
    newOwnerGender?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerNationality?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerIdType?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerDriversLicense?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerResidentialAddress?: JsonNullableFilter<"OwnershipTransferRequest">
    newOwnerNationalId?: StringFilter<"OwnershipTransferRequest"> | string
    processedBy?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    processedAt?: DateTimeNullableFilter<"OwnershipTransferRequest"> | Date | string | null
    rejectionReason?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    createdAt?: DateTimeFilter<"OwnershipTransferRequest"> | Date | string
    updatedAt?: DateTimeFilter<"OwnershipTransferRequest"> | Date | string
    approvals?: TransferApprovalListRelationFilter
  }

  export type OwnershipTransferRequestOrderByWithRelationInput = {
    id?: SortOrder
    vin?: SortOrder
    currentOwnerNationalId?: SortOrder
    transferType?: SortOrder
    transferReason?: SortOrder
    transferDate?: SortOrder
    status?: SortOrder
    currentOwnerName?: SortOrder
    currentOwnerPhone?: SortOrder
    currentOwnerEmail?: SortOrderInput | SortOrder
    newOwnerName?: SortOrder
    newOwnerPhone?: SortOrder
    newOwnerEmail?: SortOrderInput | SortOrder
    newOwnerAddress?: SortOrder
    newOwnerOccupation?: SortOrderInput | SortOrder
    newOwnerDateOfBirth?: SortOrderInput | SortOrder
    newOwnerGender?: SortOrderInput | SortOrder
    newOwnerNationality?: SortOrderInput | SortOrder
    newOwnerIdType?: SortOrderInput | SortOrder
    newOwnerDriversLicense?: SortOrderInput | SortOrder
    newOwnerResidentialAddress?: SortOrderInput | SortOrder
    newOwnerNationalId?: SortOrder
    processedBy?: SortOrderInput | SortOrder
    processedAt?: SortOrderInput | SortOrder
    rejectionReason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    approvals?: TransferApprovalOrderByRelationAggregateInput
  }

  export type OwnershipTransferRequestWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OwnershipTransferRequestWhereInput | OwnershipTransferRequestWhereInput[]
    OR?: OwnershipTransferRequestWhereInput[]
    NOT?: OwnershipTransferRequestWhereInput | OwnershipTransferRequestWhereInput[]
    vin?: StringFilter<"OwnershipTransferRequest"> | string
    currentOwnerNationalId?: StringFilter<"OwnershipTransferRequest"> | string
    transferType?: EnumTransferTypeFilter<"OwnershipTransferRequest"> | $Enums.TransferType
    transferReason?: StringFilter<"OwnershipTransferRequest"> | string
    transferDate?: DateTimeFilter<"OwnershipTransferRequest"> | Date | string
    status?: EnumTransferStatusFilter<"OwnershipTransferRequest"> | $Enums.TransferStatus
    currentOwnerName?: StringFilter<"OwnershipTransferRequest"> | string
    currentOwnerPhone?: StringFilter<"OwnershipTransferRequest"> | string
    currentOwnerEmail?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerName?: StringFilter<"OwnershipTransferRequest"> | string
    newOwnerPhone?: StringFilter<"OwnershipTransferRequest"> | string
    newOwnerEmail?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerAddress?: JsonFilter<"OwnershipTransferRequest">
    newOwnerOccupation?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerDateOfBirth?: DateTimeNullableFilter<"OwnershipTransferRequest"> | Date | string | null
    newOwnerGender?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerNationality?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerIdType?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerDriversLicense?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    newOwnerResidentialAddress?: JsonNullableFilter<"OwnershipTransferRequest">
    newOwnerNationalId?: StringFilter<"OwnershipTransferRequest"> | string
    processedBy?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    processedAt?: DateTimeNullableFilter<"OwnershipTransferRequest"> | Date | string | null
    rejectionReason?: StringNullableFilter<"OwnershipTransferRequest"> | string | null
    createdAt?: DateTimeFilter<"OwnershipTransferRequest"> | Date | string
    updatedAt?: DateTimeFilter<"OwnershipTransferRequest"> | Date | string
    approvals?: TransferApprovalListRelationFilter
  }, "id">

  export type OwnershipTransferRequestOrderByWithAggregationInput = {
    id?: SortOrder
    vin?: SortOrder
    currentOwnerNationalId?: SortOrder
    transferType?: SortOrder
    transferReason?: SortOrder
    transferDate?: SortOrder
    status?: SortOrder
    currentOwnerName?: SortOrder
    currentOwnerPhone?: SortOrder
    currentOwnerEmail?: SortOrderInput | SortOrder
    newOwnerName?: SortOrder
    newOwnerPhone?: SortOrder
    newOwnerEmail?: SortOrderInput | SortOrder
    newOwnerAddress?: SortOrder
    newOwnerOccupation?: SortOrderInput | SortOrder
    newOwnerDateOfBirth?: SortOrderInput | SortOrder
    newOwnerGender?: SortOrderInput | SortOrder
    newOwnerNationality?: SortOrderInput | SortOrder
    newOwnerIdType?: SortOrderInput | SortOrder
    newOwnerDriversLicense?: SortOrderInput | SortOrder
    newOwnerResidentialAddress?: SortOrderInput | SortOrder
    newOwnerNationalId?: SortOrder
    processedBy?: SortOrderInput | SortOrder
    processedAt?: SortOrderInput | SortOrder
    rejectionReason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OwnershipTransferRequestCountOrderByAggregateInput
    _max?: OwnershipTransferRequestMaxOrderByAggregateInput
    _min?: OwnershipTransferRequestMinOrderByAggregateInput
  }

  export type OwnershipTransferRequestScalarWhereWithAggregatesInput = {
    AND?: OwnershipTransferRequestScalarWhereWithAggregatesInput | OwnershipTransferRequestScalarWhereWithAggregatesInput[]
    OR?: OwnershipTransferRequestScalarWhereWithAggregatesInput[]
    NOT?: OwnershipTransferRequestScalarWhereWithAggregatesInput | OwnershipTransferRequestScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OwnershipTransferRequest"> | string
    vin?: StringWithAggregatesFilter<"OwnershipTransferRequest"> | string
    currentOwnerNationalId?: StringWithAggregatesFilter<"OwnershipTransferRequest"> | string
    transferType?: EnumTransferTypeWithAggregatesFilter<"OwnershipTransferRequest"> | $Enums.TransferType
    transferReason?: StringWithAggregatesFilter<"OwnershipTransferRequest"> | string
    transferDate?: DateTimeWithAggregatesFilter<"OwnershipTransferRequest"> | Date | string
    status?: EnumTransferStatusWithAggregatesFilter<"OwnershipTransferRequest"> | $Enums.TransferStatus
    currentOwnerName?: StringWithAggregatesFilter<"OwnershipTransferRequest"> | string
    currentOwnerPhone?: StringWithAggregatesFilter<"OwnershipTransferRequest"> | string
    currentOwnerEmail?: StringNullableWithAggregatesFilter<"OwnershipTransferRequest"> | string | null
    newOwnerName?: StringWithAggregatesFilter<"OwnershipTransferRequest"> | string
    newOwnerPhone?: StringWithAggregatesFilter<"OwnershipTransferRequest"> | string
    newOwnerEmail?: StringNullableWithAggregatesFilter<"OwnershipTransferRequest"> | string | null
    newOwnerAddress?: JsonWithAggregatesFilter<"OwnershipTransferRequest">
    newOwnerOccupation?: StringNullableWithAggregatesFilter<"OwnershipTransferRequest"> | string | null
    newOwnerDateOfBirth?: DateTimeNullableWithAggregatesFilter<"OwnershipTransferRequest"> | Date | string | null
    newOwnerGender?: StringNullableWithAggregatesFilter<"OwnershipTransferRequest"> | string | null
    newOwnerNationality?: StringNullableWithAggregatesFilter<"OwnershipTransferRequest"> | string | null
    newOwnerIdType?: StringNullableWithAggregatesFilter<"OwnershipTransferRequest"> | string | null
    newOwnerDriversLicense?: StringNullableWithAggregatesFilter<"OwnershipTransferRequest"> | string | null
    newOwnerResidentialAddress?: JsonNullableWithAggregatesFilter<"OwnershipTransferRequest">
    newOwnerNationalId?: StringWithAggregatesFilter<"OwnershipTransferRequest"> | string
    processedBy?: StringNullableWithAggregatesFilter<"OwnershipTransferRequest"> | string | null
    processedAt?: DateTimeNullableWithAggregatesFilter<"OwnershipTransferRequest"> | Date | string | null
    rejectionReason?: StringNullableWithAggregatesFilter<"OwnershipTransferRequest"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"OwnershipTransferRequest"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"OwnershipTransferRequest"> | Date | string
  }

  export type TransferApprovalWhereInput = {
    AND?: TransferApprovalWhereInput | TransferApprovalWhereInput[]
    OR?: TransferApprovalWhereInput[]
    NOT?: TransferApprovalWhereInput | TransferApprovalWhereInput[]
    id?: StringFilter<"TransferApproval"> | string
    transferRequestId?: StringFilter<"TransferApproval"> | string
    approverRole?: StringFilter<"TransferApproval"> | string
    approverId?: StringFilter<"TransferApproval"> | string
    approverName?: StringFilter<"TransferApproval"> | string
    approvalStatus?: StringFilter<"TransferApproval"> | string
    approvalDate?: DateTimeNullableFilter<"TransferApproval"> | Date | string | null
    comments?: StringNullableFilter<"TransferApproval"> | string | null
    documentsChecked?: StringNullableListFilter<"TransferApproval">
    createdAt?: DateTimeFilter<"TransferApproval"> | Date | string
    updatedAt?: DateTimeFilter<"TransferApproval"> | Date | string
    transferRequest?: XOR<OwnershipTransferRequestScalarRelationFilter, OwnershipTransferRequestWhereInput>
  }

  export type TransferApprovalOrderByWithRelationInput = {
    id?: SortOrder
    transferRequestId?: SortOrder
    approverRole?: SortOrder
    approverId?: SortOrder
    approverName?: SortOrder
    approvalStatus?: SortOrder
    approvalDate?: SortOrderInput | SortOrder
    comments?: SortOrderInput | SortOrder
    documentsChecked?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    transferRequest?: OwnershipTransferRequestOrderByWithRelationInput
  }

  export type TransferApprovalWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TransferApprovalWhereInput | TransferApprovalWhereInput[]
    OR?: TransferApprovalWhereInput[]
    NOT?: TransferApprovalWhereInput | TransferApprovalWhereInput[]
    transferRequestId?: StringFilter<"TransferApproval"> | string
    approverRole?: StringFilter<"TransferApproval"> | string
    approverId?: StringFilter<"TransferApproval"> | string
    approverName?: StringFilter<"TransferApproval"> | string
    approvalStatus?: StringFilter<"TransferApproval"> | string
    approvalDate?: DateTimeNullableFilter<"TransferApproval"> | Date | string | null
    comments?: StringNullableFilter<"TransferApproval"> | string | null
    documentsChecked?: StringNullableListFilter<"TransferApproval">
    createdAt?: DateTimeFilter<"TransferApproval"> | Date | string
    updatedAt?: DateTimeFilter<"TransferApproval"> | Date | string
    transferRequest?: XOR<OwnershipTransferRequestScalarRelationFilter, OwnershipTransferRequestWhereInput>
  }, "id">

  export type TransferApprovalOrderByWithAggregationInput = {
    id?: SortOrder
    transferRequestId?: SortOrder
    approverRole?: SortOrder
    approverId?: SortOrder
    approverName?: SortOrder
    approvalStatus?: SortOrder
    approvalDate?: SortOrderInput | SortOrder
    comments?: SortOrderInput | SortOrder
    documentsChecked?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TransferApprovalCountOrderByAggregateInput
    _max?: TransferApprovalMaxOrderByAggregateInput
    _min?: TransferApprovalMinOrderByAggregateInput
  }

  export type TransferApprovalScalarWhereWithAggregatesInput = {
    AND?: TransferApprovalScalarWhereWithAggregatesInput | TransferApprovalScalarWhereWithAggregatesInput[]
    OR?: TransferApprovalScalarWhereWithAggregatesInput[]
    NOT?: TransferApprovalScalarWhereWithAggregatesInput | TransferApprovalScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TransferApproval"> | string
    transferRequestId?: StringWithAggregatesFilter<"TransferApproval"> | string
    approverRole?: StringWithAggregatesFilter<"TransferApproval"> | string
    approverId?: StringWithAggregatesFilter<"TransferApproval"> | string
    approverName?: StringWithAggregatesFilter<"TransferApproval"> | string
    approvalStatus?: StringWithAggregatesFilter<"TransferApproval"> | string
    approvalDate?: DateTimeNullableWithAggregatesFilter<"TransferApproval"> | Date | string | null
    comments?: StringNullableWithAggregatesFilter<"TransferApproval"> | string | null
    documentsChecked?: StringNullableListFilter<"TransferApproval">
    createdAt?: DateTimeWithAggregatesFilter<"TransferApproval"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TransferApproval"> | Date | string
  }

  export type OwnershipTransferRequestCreateInput = {
    id?: string
    vin: string
    currentOwnerNationalId: string
    transferType: $Enums.TransferType
    transferReason: string
    transferDate?: Date | string
    status?: $Enums.TransferStatus
    currentOwnerName: string
    currentOwnerPhone: string
    currentOwnerEmail?: string | null
    newOwnerName: string
    newOwnerPhone: string
    newOwnerEmail?: string | null
    newOwnerAddress: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: string | null
    newOwnerDateOfBirth?: Date | string | null
    newOwnerGender?: string | null
    newOwnerNationality?: string | null
    newOwnerIdType?: string | null
    newOwnerDriversLicense?: string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId: string
    processedBy?: string | null
    processedAt?: Date | string | null
    rejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    approvals?: TransferApprovalCreateNestedManyWithoutTransferRequestInput
  }

  export type OwnershipTransferRequestUncheckedCreateInput = {
    id?: string
    vin: string
    currentOwnerNationalId: string
    transferType: $Enums.TransferType
    transferReason: string
    transferDate?: Date | string
    status?: $Enums.TransferStatus
    currentOwnerName: string
    currentOwnerPhone: string
    currentOwnerEmail?: string | null
    newOwnerName: string
    newOwnerPhone: string
    newOwnerEmail?: string | null
    newOwnerAddress: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: string | null
    newOwnerDateOfBirth?: Date | string | null
    newOwnerGender?: string | null
    newOwnerNationality?: string | null
    newOwnerIdType?: string | null
    newOwnerDriversLicense?: string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId: string
    processedBy?: string | null
    processedAt?: Date | string | null
    rejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    approvals?: TransferApprovalUncheckedCreateNestedManyWithoutTransferRequestInput
  }

  export type OwnershipTransferRequestUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    currentOwnerNationalId?: StringFieldUpdateOperationsInput | string
    transferType?: EnumTransferTypeFieldUpdateOperationsInput | $Enums.TransferType
    transferReason?: StringFieldUpdateOperationsInput | string
    transferDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus
    currentOwnerName?: StringFieldUpdateOperationsInput | string
    currentOwnerPhone?: StringFieldUpdateOperationsInput | string
    currentOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerName?: StringFieldUpdateOperationsInput | string
    newOwnerPhone?: StringFieldUpdateOperationsInput | string
    newOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerAddress?: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    newOwnerGender?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerNationality?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerIdType?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDriversLicense?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId?: StringFieldUpdateOperationsInput | string
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    approvals?: TransferApprovalUpdateManyWithoutTransferRequestNestedInput
  }

  export type OwnershipTransferRequestUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    currentOwnerNationalId?: StringFieldUpdateOperationsInput | string
    transferType?: EnumTransferTypeFieldUpdateOperationsInput | $Enums.TransferType
    transferReason?: StringFieldUpdateOperationsInput | string
    transferDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus
    currentOwnerName?: StringFieldUpdateOperationsInput | string
    currentOwnerPhone?: StringFieldUpdateOperationsInput | string
    currentOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerName?: StringFieldUpdateOperationsInput | string
    newOwnerPhone?: StringFieldUpdateOperationsInput | string
    newOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerAddress?: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    newOwnerGender?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerNationality?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerIdType?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDriversLicense?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId?: StringFieldUpdateOperationsInput | string
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    approvals?: TransferApprovalUncheckedUpdateManyWithoutTransferRequestNestedInput
  }

  export type OwnershipTransferRequestCreateManyInput = {
    id?: string
    vin: string
    currentOwnerNationalId: string
    transferType: $Enums.TransferType
    transferReason: string
    transferDate?: Date | string
    status?: $Enums.TransferStatus
    currentOwnerName: string
    currentOwnerPhone: string
    currentOwnerEmail?: string | null
    newOwnerName: string
    newOwnerPhone: string
    newOwnerEmail?: string | null
    newOwnerAddress: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: string | null
    newOwnerDateOfBirth?: Date | string | null
    newOwnerGender?: string | null
    newOwnerNationality?: string | null
    newOwnerIdType?: string | null
    newOwnerDriversLicense?: string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId: string
    processedBy?: string | null
    processedAt?: Date | string | null
    rejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OwnershipTransferRequestUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    currentOwnerNationalId?: StringFieldUpdateOperationsInput | string
    transferType?: EnumTransferTypeFieldUpdateOperationsInput | $Enums.TransferType
    transferReason?: StringFieldUpdateOperationsInput | string
    transferDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus
    currentOwnerName?: StringFieldUpdateOperationsInput | string
    currentOwnerPhone?: StringFieldUpdateOperationsInput | string
    currentOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerName?: StringFieldUpdateOperationsInput | string
    newOwnerPhone?: StringFieldUpdateOperationsInput | string
    newOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerAddress?: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    newOwnerGender?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerNationality?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerIdType?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDriversLicense?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId?: StringFieldUpdateOperationsInput | string
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OwnershipTransferRequestUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    currentOwnerNationalId?: StringFieldUpdateOperationsInput | string
    transferType?: EnumTransferTypeFieldUpdateOperationsInput | $Enums.TransferType
    transferReason?: StringFieldUpdateOperationsInput | string
    transferDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus
    currentOwnerName?: StringFieldUpdateOperationsInput | string
    currentOwnerPhone?: StringFieldUpdateOperationsInput | string
    currentOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerName?: StringFieldUpdateOperationsInput | string
    newOwnerPhone?: StringFieldUpdateOperationsInput | string
    newOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerAddress?: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    newOwnerGender?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerNationality?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerIdType?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDriversLicense?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId?: StringFieldUpdateOperationsInput | string
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransferApprovalCreateInput = {
    id?: string
    approverRole: string
    approverId: string
    approverName: string
    approvalStatus: string
    approvalDate?: Date | string | null
    comments?: string | null
    documentsChecked?: TransferApprovalCreatedocumentsCheckedInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
    transferRequest: OwnershipTransferRequestCreateNestedOneWithoutApprovalsInput
  }

  export type TransferApprovalUncheckedCreateInput = {
    id?: string
    transferRequestId: string
    approverRole: string
    approverId: string
    approverName: string
    approvalStatus: string
    approvalDate?: Date | string | null
    comments?: string | null
    documentsChecked?: TransferApprovalCreatedocumentsCheckedInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransferApprovalUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    approverRole?: StringFieldUpdateOperationsInput | string
    approverId?: StringFieldUpdateOperationsInput | string
    approverName?: StringFieldUpdateOperationsInput | string
    approvalStatus?: StringFieldUpdateOperationsInput | string
    approvalDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    documentsChecked?: TransferApprovalUpdatedocumentsCheckedInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transferRequest?: OwnershipTransferRequestUpdateOneRequiredWithoutApprovalsNestedInput
  }

  export type TransferApprovalUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    transferRequestId?: StringFieldUpdateOperationsInput | string
    approverRole?: StringFieldUpdateOperationsInput | string
    approverId?: StringFieldUpdateOperationsInput | string
    approverName?: StringFieldUpdateOperationsInput | string
    approvalStatus?: StringFieldUpdateOperationsInput | string
    approvalDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    documentsChecked?: TransferApprovalUpdatedocumentsCheckedInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransferApprovalCreateManyInput = {
    id?: string
    transferRequestId: string
    approverRole: string
    approverId: string
    approverName: string
    approvalStatus: string
    approvalDate?: Date | string | null
    comments?: string | null
    documentsChecked?: TransferApprovalCreatedocumentsCheckedInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransferApprovalUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    approverRole?: StringFieldUpdateOperationsInput | string
    approverId?: StringFieldUpdateOperationsInput | string
    approverName?: StringFieldUpdateOperationsInput | string
    approvalStatus?: StringFieldUpdateOperationsInput | string
    approvalDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    documentsChecked?: TransferApprovalUpdatedocumentsCheckedInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransferApprovalUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    transferRequestId?: StringFieldUpdateOperationsInput | string
    approverRole?: StringFieldUpdateOperationsInput | string
    approverId?: StringFieldUpdateOperationsInput | string
    approverName?: StringFieldUpdateOperationsInput | string
    approvalStatus?: StringFieldUpdateOperationsInput | string
    approvalDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    documentsChecked?: TransferApprovalUpdatedocumentsCheckedInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type EnumTransferTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.TransferType | EnumTransferTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TransferType[] | ListEnumTransferTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransferType[] | ListEnumTransferTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTransferTypeFilter<$PrismaModel> | $Enums.TransferType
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

  export type EnumTransferStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TransferStatus | EnumTransferStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransferStatus[] | ListEnumTransferStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransferStatus[] | ListEnumTransferStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransferStatusFilter<$PrismaModel> | $Enums.TransferStatus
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
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type TransferApprovalListRelationFilter = {
    every?: TransferApprovalWhereInput
    some?: TransferApprovalWhereInput
    none?: TransferApprovalWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type TransferApprovalOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OwnershipTransferRequestCountOrderByAggregateInput = {
    id?: SortOrder
    vin?: SortOrder
    currentOwnerNationalId?: SortOrder
    transferType?: SortOrder
    transferReason?: SortOrder
    transferDate?: SortOrder
    status?: SortOrder
    currentOwnerName?: SortOrder
    currentOwnerPhone?: SortOrder
    currentOwnerEmail?: SortOrder
    newOwnerName?: SortOrder
    newOwnerPhone?: SortOrder
    newOwnerEmail?: SortOrder
    newOwnerAddress?: SortOrder
    newOwnerOccupation?: SortOrder
    newOwnerDateOfBirth?: SortOrder
    newOwnerGender?: SortOrder
    newOwnerNationality?: SortOrder
    newOwnerIdType?: SortOrder
    newOwnerDriversLicense?: SortOrder
    newOwnerResidentialAddress?: SortOrder
    newOwnerNationalId?: SortOrder
    processedBy?: SortOrder
    processedAt?: SortOrder
    rejectionReason?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OwnershipTransferRequestMaxOrderByAggregateInput = {
    id?: SortOrder
    vin?: SortOrder
    currentOwnerNationalId?: SortOrder
    transferType?: SortOrder
    transferReason?: SortOrder
    transferDate?: SortOrder
    status?: SortOrder
    currentOwnerName?: SortOrder
    currentOwnerPhone?: SortOrder
    currentOwnerEmail?: SortOrder
    newOwnerName?: SortOrder
    newOwnerPhone?: SortOrder
    newOwnerEmail?: SortOrder
    newOwnerOccupation?: SortOrder
    newOwnerDateOfBirth?: SortOrder
    newOwnerGender?: SortOrder
    newOwnerNationality?: SortOrder
    newOwnerIdType?: SortOrder
    newOwnerDriversLicense?: SortOrder
    newOwnerNationalId?: SortOrder
    processedBy?: SortOrder
    processedAt?: SortOrder
    rejectionReason?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OwnershipTransferRequestMinOrderByAggregateInput = {
    id?: SortOrder
    vin?: SortOrder
    currentOwnerNationalId?: SortOrder
    transferType?: SortOrder
    transferReason?: SortOrder
    transferDate?: SortOrder
    status?: SortOrder
    currentOwnerName?: SortOrder
    currentOwnerPhone?: SortOrder
    currentOwnerEmail?: SortOrder
    newOwnerName?: SortOrder
    newOwnerPhone?: SortOrder
    newOwnerEmail?: SortOrder
    newOwnerOccupation?: SortOrder
    newOwnerDateOfBirth?: SortOrder
    newOwnerGender?: SortOrder
    newOwnerNationality?: SortOrder
    newOwnerIdType?: SortOrder
    newOwnerDriversLicense?: SortOrder
    newOwnerNationalId?: SortOrder
    processedBy?: SortOrder
    processedAt?: SortOrder
    rejectionReason?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type EnumTransferTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TransferType | EnumTransferTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TransferType[] | ListEnumTransferTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransferType[] | ListEnumTransferTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTransferTypeWithAggregatesFilter<$PrismaModel> | $Enums.TransferType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTransferTypeFilter<$PrismaModel>
    _max?: NestedEnumTransferTypeFilter<$PrismaModel>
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

  export type EnumTransferStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TransferStatus | EnumTransferStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransferStatus[] | ListEnumTransferStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransferStatus[] | ListEnumTransferStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransferStatusWithAggregatesFilter<$PrismaModel> | $Enums.TransferStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTransferStatusFilter<$PrismaModel>
    _max?: NestedEnumTransferStatusFilter<$PrismaModel>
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
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type OwnershipTransferRequestScalarRelationFilter = {
    is?: OwnershipTransferRequestWhereInput
    isNot?: OwnershipTransferRequestWhereInput
  }

  export type TransferApprovalCountOrderByAggregateInput = {
    id?: SortOrder
    transferRequestId?: SortOrder
    approverRole?: SortOrder
    approverId?: SortOrder
    approverName?: SortOrder
    approvalStatus?: SortOrder
    approvalDate?: SortOrder
    comments?: SortOrder
    documentsChecked?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransferApprovalMaxOrderByAggregateInput = {
    id?: SortOrder
    transferRequestId?: SortOrder
    approverRole?: SortOrder
    approverId?: SortOrder
    approverName?: SortOrder
    approvalStatus?: SortOrder
    approvalDate?: SortOrder
    comments?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransferApprovalMinOrderByAggregateInput = {
    id?: SortOrder
    transferRequestId?: SortOrder
    approverRole?: SortOrder
    approverId?: SortOrder
    approverName?: SortOrder
    approvalStatus?: SortOrder
    approvalDate?: SortOrder
    comments?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransferApprovalCreateNestedManyWithoutTransferRequestInput = {
    create?: XOR<TransferApprovalCreateWithoutTransferRequestInput, TransferApprovalUncheckedCreateWithoutTransferRequestInput> | TransferApprovalCreateWithoutTransferRequestInput[] | TransferApprovalUncheckedCreateWithoutTransferRequestInput[]
    connectOrCreate?: TransferApprovalCreateOrConnectWithoutTransferRequestInput | TransferApprovalCreateOrConnectWithoutTransferRequestInput[]
    createMany?: TransferApprovalCreateManyTransferRequestInputEnvelope
    connect?: TransferApprovalWhereUniqueInput | TransferApprovalWhereUniqueInput[]
  }

  export type TransferApprovalUncheckedCreateNestedManyWithoutTransferRequestInput = {
    create?: XOR<TransferApprovalCreateWithoutTransferRequestInput, TransferApprovalUncheckedCreateWithoutTransferRequestInput> | TransferApprovalCreateWithoutTransferRequestInput[] | TransferApprovalUncheckedCreateWithoutTransferRequestInput[]
    connectOrCreate?: TransferApprovalCreateOrConnectWithoutTransferRequestInput | TransferApprovalCreateOrConnectWithoutTransferRequestInput[]
    createMany?: TransferApprovalCreateManyTransferRequestInputEnvelope
    connect?: TransferApprovalWhereUniqueInput | TransferApprovalWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumTransferTypeFieldUpdateOperationsInput = {
    set?: $Enums.TransferType
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type EnumTransferStatusFieldUpdateOperationsInput = {
    set?: $Enums.TransferStatus
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type TransferApprovalUpdateManyWithoutTransferRequestNestedInput = {
    create?: XOR<TransferApprovalCreateWithoutTransferRequestInput, TransferApprovalUncheckedCreateWithoutTransferRequestInput> | TransferApprovalCreateWithoutTransferRequestInput[] | TransferApprovalUncheckedCreateWithoutTransferRequestInput[]
    connectOrCreate?: TransferApprovalCreateOrConnectWithoutTransferRequestInput | TransferApprovalCreateOrConnectWithoutTransferRequestInput[]
    upsert?: TransferApprovalUpsertWithWhereUniqueWithoutTransferRequestInput | TransferApprovalUpsertWithWhereUniqueWithoutTransferRequestInput[]
    createMany?: TransferApprovalCreateManyTransferRequestInputEnvelope
    set?: TransferApprovalWhereUniqueInput | TransferApprovalWhereUniqueInput[]
    disconnect?: TransferApprovalWhereUniqueInput | TransferApprovalWhereUniqueInput[]
    delete?: TransferApprovalWhereUniqueInput | TransferApprovalWhereUniqueInput[]
    connect?: TransferApprovalWhereUniqueInput | TransferApprovalWhereUniqueInput[]
    update?: TransferApprovalUpdateWithWhereUniqueWithoutTransferRequestInput | TransferApprovalUpdateWithWhereUniqueWithoutTransferRequestInput[]
    updateMany?: TransferApprovalUpdateManyWithWhereWithoutTransferRequestInput | TransferApprovalUpdateManyWithWhereWithoutTransferRequestInput[]
    deleteMany?: TransferApprovalScalarWhereInput | TransferApprovalScalarWhereInput[]
  }

  export type TransferApprovalUncheckedUpdateManyWithoutTransferRequestNestedInput = {
    create?: XOR<TransferApprovalCreateWithoutTransferRequestInput, TransferApprovalUncheckedCreateWithoutTransferRequestInput> | TransferApprovalCreateWithoutTransferRequestInput[] | TransferApprovalUncheckedCreateWithoutTransferRequestInput[]
    connectOrCreate?: TransferApprovalCreateOrConnectWithoutTransferRequestInput | TransferApprovalCreateOrConnectWithoutTransferRequestInput[]
    upsert?: TransferApprovalUpsertWithWhereUniqueWithoutTransferRequestInput | TransferApprovalUpsertWithWhereUniqueWithoutTransferRequestInput[]
    createMany?: TransferApprovalCreateManyTransferRequestInputEnvelope
    set?: TransferApprovalWhereUniqueInput | TransferApprovalWhereUniqueInput[]
    disconnect?: TransferApprovalWhereUniqueInput | TransferApprovalWhereUniqueInput[]
    delete?: TransferApprovalWhereUniqueInput | TransferApprovalWhereUniqueInput[]
    connect?: TransferApprovalWhereUniqueInput | TransferApprovalWhereUniqueInput[]
    update?: TransferApprovalUpdateWithWhereUniqueWithoutTransferRequestInput | TransferApprovalUpdateWithWhereUniqueWithoutTransferRequestInput[]
    updateMany?: TransferApprovalUpdateManyWithWhereWithoutTransferRequestInput | TransferApprovalUpdateManyWithWhereWithoutTransferRequestInput[]
    deleteMany?: TransferApprovalScalarWhereInput | TransferApprovalScalarWhereInput[]
  }

  export type TransferApprovalCreatedocumentsCheckedInput = {
    set: string[]
  }

  export type OwnershipTransferRequestCreateNestedOneWithoutApprovalsInput = {
    create?: XOR<OwnershipTransferRequestCreateWithoutApprovalsInput, OwnershipTransferRequestUncheckedCreateWithoutApprovalsInput>
    connectOrCreate?: OwnershipTransferRequestCreateOrConnectWithoutApprovalsInput
    connect?: OwnershipTransferRequestWhereUniqueInput
  }

  export type TransferApprovalUpdatedocumentsCheckedInput = {
    set?: string[]
    push?: string | string[]
  }

  export type OwnershipTransferRequestUpdateOneRequiredWithoutApprovalsNestedInput = {
    create?: XOR<OwnershipTransferRequestCreateWithoutApprovalsInput, OwnershipTransferRequestUncheckedCreateWithoutApprovalsInput>
    connectOrCreate?: OwnershipTransferRequestCreateOrConnectWithoutApprovalsInput
    upsert?: OwnershipTransferRequestUpsertWithoutApprovalsInput
    connect?: OwnershipTransferRequestWhereUniqueInput
    update?: XOR<XOR<OwnershipTransferRequestUpdateToOneWithWhereWithoutApprovalsInput, OwnershipTransferRequestUpdateWithoutApprovalsInput>, OwnershipTransferRequestUncheckedUpdateWithoutApprovalsInput>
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

  export type NestedEnumTransferTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.TransferType | EnumTransferTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TransferType[] | ListEnumTransferTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransferType[] | ListEnumTransferTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTransferTypeFilter<$PrismaModel> | $Enums.TransferType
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

  export type NestedEnumTransferStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TransferStatus | EnumTransferStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransferStatus[] | ListEnumTransferStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransferStatus[] | ListEnumTransferStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransferStatusFilter<$PrismaModel> | $Enums.TransferStatus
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

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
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

  export type NestedEnumTransferTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TransferType | EnumTransferTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TransferType[] | ListEnumTransferTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransferType[] | ListEnumTransferTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTransferTypeWithAggregatesFilter<$PrismaModel> | $Enums.TransferType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTransferTypeFilter<$PrismaModel>
    _max?: NestedEnumTransferTypeFilter<$PrismaModel>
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

  export type NestedEnumTransferStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TransferStatus | EnumTransferStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransferStatus[] | ListEnumTransferStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransferStatus[] | ListEnumTransferStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransferStatusWithAggregatesFilter<$PrismaModel> | $Enums.TransferStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTransferStatusFilter<$PrismaModel>
    _max?: NestedEnumTransferStatusFilter<$PrismaModel>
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
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type TransferApprovalCreateWithoutTransferRequestInput = {
    id?: string
    approverRole: string
    approverId: string
    approverName: string
    approvalStatus: string
    approvalDate?: Date | string | null
    comments?: string | null
    documentsChecked?: TransferApprovalCreatedocumentsCheckedInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransferApprovalUncheckedCreateWithoutTransferRequestInput = {
    id?: string
    approverRole: string
    approverId: string
    approverName: string
    approvalStatus: string
    approvalDate?: Date | string | null
    comments?: string | null
    documentsChecked?: TransferApprovalCreatedocumentsCheckedInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransferApprovalCreateOrConnectWithoutTransferRequestInput = {
    where: TransferApprovalWhereUniqueInput
    create: XOR<TransferApprovalCreateWithoutTransferRequestInput, TransferApprovalUncheckedCreateWithoutTransferRequestInput>
  }

  export type TransferApprovalCreateManyTransferRequestInputEnvelope = {
    data: TransferApprovalCreateManyTransferRequestInput | TransferApprovalCreateManyTransferRequestInput[]
    skipDuplicates?: boolean
  }

  export type TransferApprovalUpsertWithWhereUniqueWithoutTransferRequestInput = {
    where: TransferApprovalWhereUniqueInput
    update: XOR<TransferApprovalUpdateWithoutTransferRequestInput, TransferApprovalUncheckedUpdateWithoutTransferRequestInput>
    create: XOR<TransferApprovalCreateWithoutTransferRequestInput, TransferApprovalUncheckedCreateWithoutTransferRequestInput>
  }

  export type TransferApprovalUpdateWithWhereUniqueWithoutTransferRequestInput = {
    where: TransferApprovalWhereUniqueInput
    data: XOR<TransferApprovalUpdateWithoutTransferRequestInput, TransferApprovalUncheckedUpdateWithoutTransferRequestInput>
  }

  export type TransferApprovalUpdateManyWithWhereWithoutTransferRequestInput = {
    where: TransferApprovalScalarWhereInput
    data: XOR<TransferApprovalUpdateManyMutationInput, TransferApprovalUncheckedUpdateManyWithoutTransferRequestInput>
  }

  export type TransferApprovalScalarWhereInput = {
    AND?: TransferApprovalScalarWhereInput | TransferApprovalScalarWhereInput[]
    OR?: TransferApprovalScalarWhereInput[]
    NOT?: TransferApprovalScalarWhereInput | TransferApprovalScalarWhereInput[]
    id?: StringFilter<"TransferApproval"> | string
    transferRequestId?: StringFilter<"TransferApproval"> | string
    approverRole?: StringFilter<"TransferApproval"> | string
    approverId?: StringFilter<"TransferApproval"> | string
    approverName?: StringFilter<"TransferApproval"> | string
    approvalStatus?: StringFilter<"TransferApproval"> | string
    approvalDate?: DateTimeNullableFilter<"TransferApproval"> | Date | string | null
    comments?: StringNullableFilter<"TransferApproval"> | string | null
    documentsChecked?: StringNullableListFilter<"TransferApproval">
    createdAt?: DateTimeFilter<"TransferApproval"> | Date | string
    updatedAt?: DateTimeFilter<"TransferApproval"> | Date | string
  }

  export type OwnershipTransferRequestCreateWithoutApprovalsInput = {
    id?: string
    vin: string
    currentOwnerNationalId: string
    transferType: $Enums.TransferType
    transferReason: string
    transferDate?: Date | string
    status?: $Enums.TransferStatus
    currentOwnerName: string
    currentOwnerPhone: string
    currentOwnerEmail?: string | null
    newOwnerName: string
    newOwnerPhone: string
    newOwnerEmail?: string | null
    newOwnerAddress: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: string | null
    newOwnerDateOfBirth?: Date | string | null
    newOwnerGender?: string | null
    newOwnerNationality?: string | null
    newOwnerIdType?: string | null
    newOwnerDriversLicense?: string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId: string
    processedBy?: string | null
    processedAt?: Date | string | null
    rejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OwnershipTransferRequestUncheckedCreateWithoutApprovalsInput = {
    id?: string
    vin: string
    currentOwnerNationalId: string
    transferType: $Enums.TransferType
    transferReason: string
    transferDate?: Date | string
    status?: $Enums.TransferStatus
    currentOwnerName: string
    currentOwnerPhone: string
    currentOwnerEmail?: string | null
    newOwnerName: string
    newOwnerPhone: string
    newOwnerEmail?: string | null
    newOwnerAddress: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: string | null
    newOwnerDateOfBirth?: Date | string | null
    newOwnerGender?: string | null
    newOwnerNationality?: string | null
    newOwnerIdType?: string | null
    newOwnerDriversLicense?: string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId: string
    processedBy?: string | null
    processedAt?: Date | string | null
    rejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OwnershipTransferRequestCreateOrConnectWithoutApprovalsInput = {
    where: OwnershipTransferRequestWhereUniqueInput
    create: XOR<OwnershipTransferRequestCreateWithoutApprovalsInput, OwnershipTransferRequestUncheckedCreateWithoutApprovalsInput>
  }

  export type OwnershipTransferRequestUpsertWithoutApprovalsInput = {
    update: XOR<OwnershipTransferRequestUpdateWithoutApprovalsInput, OwnershipTransferRequestUncheckedUpdateWithoutApprovalsInput>
    create: XOR<OwnershipTransferRequestCreateWithoutApprovalsInput, OwnershipTransferRequestUncheckedCreateWithoutApprovalsInput>
    where?: OwnershipTransferRequestWhereInput
  }

  export type OwnershipTransferRequestUpdateToOneWithWhereWithoutApprovalsInput = {
    where?: OwnershipTransferRequestWhereInput
    data: XOR<OwnershipTransferRequestUpdateWithoutApprovalsInput, OwnershipTransferRequestUncheckedUpdateWithoutApprovalsInput>
  }

  export type OwnershipTransferRequestUpdateWithoutApprovalsInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    currentOwnerNationalId?: StringFieldUpdateOperationsInput | string
    transferType?: EnumTransferTypeFieldUpdateOperationsInput | $Enums.TransferType
    transferReason?: StringFieldUpdateOperationsInput | string
    transferDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus
    currentOwnerName?: StringFieldUpdateOperationsInput | string
    currentOwnerPhone?: StringFieldUpdateOperationsInput | string
    currentOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerName?: StringFieldUpdateOperationsInput | string
    newOwnerPhone?: StringFieldUpdateOperationsInput | string
    newOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerAddress?: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    newOwnerGender?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerNationality?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerIdType?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDriversLicense?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId?: StringFieldUpdateOperationsInput | string
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OwnershipTransferRequestUncheckedUpdateWithoutApprovalsInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    currentOwnerNationalId?: StringFieldUpdateOperationsInput | string
    transferType?: EnumTransferTypeFieldUpdateOperationsInput | $Enums.TransferType
    transferReason?: StringFieldUpdateOperationsInput | string
    transferDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus
    currentOwnerName?: StringFieldUpdateOperationsInput | string
    currentOwnerPhone?: StringFieldUpdateOperationsInput | string
    currentOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerName?: StringFieldUpdateOperationsInput | string
    newOwnerPhone?: StringFieldUpdateOperationsInput | string
    newOwnerEmail?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerAddress?: JsonNullValueInput | InputJsonValue
    newOwnerOccupation?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDateOfBirth?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    newOwnerGender?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerNationality?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerIdType?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerDriversLicense?: NullableStringFieldUpdateOperationsInput | string | null
    newOwnerResidentialAddress?: NullableJsonNullValueInput | InputJsonValue
    newOwnerNationalId?: StringFieldUpdateOperationsInput | string
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransferApprovalCreateManyTransferRequestInput = {
    id?: string
    approverRole: string
    approverId: string
    approverName: string
    approvalStatus: string
    approvalDate?: Date | string | null
    comments?: string | null
    documentsChecked?: TransferApprovalCreatedocumentsCheckedInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransferApprovalUpdateWithoutTransferRequestInput = {
    id?: StringFieldUpdateOperationsInput | string
    approverRole?: StringFieldUpdateOperationsInput | string
    approverId?: StringFieldUpdateOperationsInput | string
    approverName?: StringFieldUpdateOperationsInput | string
    approvalStatus?: StringFieldUpdateOperationsInput | string
    approvalDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    documentsChecked?: TransferApprovalUpdatedocumentsCheckedInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransferApprovalUncheckedUpdateWithoutTransferRequestInput = {
    id?: StringFieldUpdateOperationsInput | string
    approverRole?: StringFieldUpdateOperationsInput | string
    approverId?: StringFieldUpdateOperationsInput | string
    approverName?: StringFieldUpdateOperationsInput | string
    approvalStatus?: StringFieldUpdateOperationsInput | string
    approvalDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    documentsChecked?: TransferApprovalUpdatedocumentsCheckedInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransferApprovalUncheckedUpdateManyWithoutTransferRequestInput = {
    id?: StringFieldUpdateOperationsInput | string
    approverRole?: StringFieldUpdateOperationsInput | string
    approverId?: StringFieldUpdateOperationsInput | string
    approverName?: StringFieldUpdateOperationsInput | string
    approvalStatus?: StringFieldUpdateOperationsInput | string
    approvalDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    documentsChecked?: TransferApprovalUpdatedocumentsCheckedInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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