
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
 * Model ServiceCenter
 * 
 */
export type ServiceCenter = $Result.DefaultSelection<Prisma.$ServiceCenterPayload>
/**
 * Model ServiceRecord
 * 
 */
export type ServiceRecord = $Result.DefaultSelection<Prisma.$ServiceRecordPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const ServiceCategory: {
  Routine: 'Routine',
  Repair: 'Repair',
  Emergency: 'Emergency',
  Upgrade: 'Upgrade'
};

export type ServiceCategory = (typeof ServiceCategory)[keyof typeof ServiceCategory]


export const ServiceCenterStatus: {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  SUSPENDED: 'SUSPENDED',
  REJECTED: 'REJECTED'
};

export type ServiceCenterStatus = (typeof ServiceCenterStatus)[keyof typeof ServiceCenterStatus]

}

export type ServiceCategory = $Enums.ServiceCategory

export const ServiceCategory: typeof $Enums.ServiceCategory

export type ServiceCenterStatus = $Enums.ServiceCenterStatus

export const ServiceCenterStatus: typeof $Enums.ServiceCenterStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more ServiceCenters
 * const serviceCenters = await prisma.serviceCenter.findMany()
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
   * // Fetch zero or more ServiceCenters
   * const serviceCenters = await prisma.serviceCenter.findMany()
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
   * `prisma.serviceCenter`: Exposes CRUD operations for the **ServiceCenter** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ServiceCenters
    * const serviceCenters = await prisma.serviceCenter.findMany()
    * ```
    */
  get serviceCenter(): Prisma.ServiceCenterDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.serviceRecord`: Exposes CRUD operations for the **ServiceRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ServiceRecords
    * const serviceRecords = await prisma.serviceRecord.findMany()
    * ```
    */
  get serviceRecord(): Prisma.ServiceRecordDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.10.1
   * Query Engine version: 9b628578b3b7cae625e8c927178f15a170e74a9c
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
    ServiceCenter: 'ServiceCenter',
    ServiceRecord: 'ServiceRecord'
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
      modelProps: "serviceCenter" | "serviceRecord"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      ServiceCenter: {
        payload: Prisma.$ServiceCenterPayload<ExtArgs>
        fields: Prisma.ServiceCenterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ServiceCenterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ServiceCenterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload>
          }
          findFirst: {
            args: Prisma.ServiceCenterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ServiceCenterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload>
          }
          findMany: {
            args: Prisma.ServiceCenterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload>[]
          }
          create: {
            args: Prisma.ServiceCenterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload>
          }
          createMany: {
            args: Prisma.ServiceCenterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ServiceCenterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload>[]
          }
          delete: {
            args: Prisma.ServiceCenterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload>
          }
          update: {
            args: Prisma.ServiceCenterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload>
          }
          deleteMany: {
            args: Prisma.ServiceCenterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ServiceCenterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ServiceCenterUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload>[]
          }
          upsert: {
            args: Prisma.ServiceCenterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCenterPayload>
          }
          aggregate: {
            args: Prisma.ServiceCenterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateServiceCenter>
          }
          groupBy: {
            args: Prisma.ServiceCenterGroupByArgs<ExtArgs>
            result: $Utils.Optional<ServiceCenterGroupByOutputType>[]
          }
          count: {
            args: Prisma.ServiceCenterCountArgs<ExtArgs>
            result: $Utils.Optional<ServiceCenterCountAggregateOutputType> | number
          }
        }
      }
      ServiceRecord: {
        payload: Prisma.$ServiceRecordPayload<ExtArgs>
        fields: Prisma.ServiceRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ServiceRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ServiceRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload>
          }
          findFirst: {
            args: Prisma.ServiceRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ServiceRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload>
          }
          findMany: {
            args: Prisma.ServiceRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload>[]
          }
          create: {
            args: Prisma.ServiceRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload>
          }
          createMany: {
            args: Prisma.ServiceRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ServiceRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload>[]
          }
          delete: {
            args: Prisma.ServiceRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload>
          }
          update: {
            args: Prisma.ServiceRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload>
          }
          deleteMany: {
            args: Prisma.ServiceRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ServiceRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ServiceRecordUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload>[]
          }
          upsert: {
            args: Prisma.ServiceRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceRecordPayload>
          }
          aggregate: {
            args: Prisma.ServiceRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateServiceRecord>
          }
          groupBy: {
            args: Prisma.ServiceRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<ServiceRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.ServiceRecordCountArgs<ExtArgs>
            result: $Utils.Optional<ServiceRecordCountAggregateOutputType> | number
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
    serviceCenter?: ServiceCenterOmit
    serviceRecord?: ServiceRecordOmit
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
   * Count Type ServiceCenterCountOutputType
   */

  export type ServiceCenterCountOutputType = {
    serviceRecords: number
  }

  export type ServiceCenterCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    serviceRecords?: boolean | ServiceCenterCountOutputTypeCountServiceRecordsArgs
  }

  // Custom InputTypes
  /**
   * ServiceCenterCountOutputType without action
   */
  export type ServiceCenterCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenterCountOutputType
     */
    select?: ServiceCenterCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ServiceCenterCountOutputType without action
   */
  export type ServiceCenterCountOutputTypeCountServiceRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ServiceRecordWhereInput
  }


  /**
   * Models
   */

  /**
   * Model ServiceCenter
   */

  export type AggregateServiceCenter = {
    _count: ServiceCenterCountAggregateOutputType | null
    _min: ServiceCenterMinAggregateOutputType | null
    _max: ServiceCenterMaxAggregateOutputType | null
  }

  export type ServiceCenterMinAggregateOutputType = {
    id: string | null
    businessName: string | null
    businessRegistrationNumber: string | null
    email: string | null
    phone: string | null
    region: string | null
    city: string | null
    address: string | null
    gpsCoordinates: string | null
    ownerName: string | null
    ghanaCardNumber: string | null
    licenseDocument: string | null
    preferredUsername: string | null
    portalEmail: string | null
    termsAccepted: boolean | null
    status: $Enums.ServiceCenterStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ServiceCenterMaxAggregateOutputType = {
    id: string | null
    businessName: string | null
    businessRegistrationNumber: string | null
    email: string | null
    phone: string | null
    region: string | null
    city: string | null
    address: string | null
    gpsCoordinates: string | null
    ownerName: string | null
    ghanaCardNumber: string | null
    licenseDocument: string | null
    preferredUsername: string | null
    portalEmail: string | null
    termsAccepted: boolean | null
    status: $Enums.ServiceCenterStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ServiceCenterCountAggregateOutputType = {
    id: number
    businessName: number
    businessRegistrationNumber: number
    email: number
    phone: number
    region: number
    city: number
    address: number
    gpsCoordinates: number
    ownerName: number
    ghanaCardNumber: number
    services: number
    licenseDocument: number
    preferredUsername: number
    portalEmail: number
    termsAccepted: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ServiceCenterMinAggregateInputType = {
    id?: true
    businessName?: true
    businessRegistrationNumber?: true
    email?: true
    phone?: true
    region?: true
    city?: true
    address?: true
    gpsCoordinates?: true
    ownerName?: true
    ghanaCardNumber?: true
    licenseDocument?: true
    preferredUsername?: true
    portalEmail?: true
    termsAccepted?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ServiceCenterMaxAggregateInputType = {
    id?: true
    businessName?: true
    businessRegistrationNumber?: true
    email?: true
    phone?: true
    region?: true
    city?: true
    address?: true
    gpsCoordinates?: true
    ownerName?: true
    ghanaCardNumber?: true
    licenseDocument?: true
    preferredUsername?: true
    portalEmail?: true
    termsAccepted?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ServiceCenterCountAggregateInputType = {
    id?: true
    businessName?: true
    businessRegistrationNumber?: true
    email?: true
    phone?: true
    region?: true
    city?: true
    address?: true
    gpsCoordinates?: true
    ownerName?: true
    ghanaCardNumber?: true
    services?: true
    licenseDocument?: true
    preferredUsername?: true
    portalEmail?: true
    termsAccepted?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ServiceCenterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ServiceCenter to aggregate.
     */
    where?: ServiceCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceCenters to fetch.
     */
    orderBy?: ServiceCenterOrderByWithRelationInput | ServiceCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ServiceCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceCenters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ServiceCenters
    **/
    _count?: true | ServiceCenterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ServiceCenterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ServiceCenterMaxAggregateInputType
  }

  export type GetServiceCenterAggregateType<T extends ServiceCenterAggregateArgs> = {
        [P in keyof T & keyof AggregateServiceCenter]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateServiceCenter[P]>
      : GetScalarType<T[P], AggregateServiceCenter[P]>
  }




  export type ServiceCenterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ServiceCenterWhereInput
    orderBy?: ServiceCenterOrderByWithAggregationInput | ServiceCenterOrderByWithAggregationInput[]
    by: ServiceCenterScalarFieldEnum[] | ServiceCenterScalarFieldEnum
    having?: ServiceCenterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ServiceCenterCountAggregateInputType | true
    _min?: ServiceCenterMinAggregateInputType
    _max?: ServiceCenterMaxAggregateInputType
  }

  export type ServiceCenterGroupByOutputType = {
    id: string
    businessName: string
    businessRegistrationNumber: string
    email: string
    phone: string
    region: string
    city: string
    address: string
    gpsCoordinates: string | null
    ownerName: string
    ghanaCardNumber: string
    services: string[]
    licenseDocument: string | null
    preferredUsername: string
    portalEmail: string
    termsAccepted: boolean
    status: $Enums.ServiceCenterStatus
    createdAt: Date
    updatedAt: Date
    _count: ServiceCenterCountAggregateOutputType | null
    _min: ServiceCenterMinAggregateOutputType | null
    _max: ServiceCenterMaxAggregateOutputType | null
  }

  type GetServiceCenterGroupByPayload<T extends ServiceCenterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ServiceCenterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ServiceCenterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ServiceCenterGroupByOutputType[P]>
            : GetScalarType<T[P], ServiceCenterGroupByOutputType[P]>
        }
      >
    >


  export type ServiceCenterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessName?: boolean
    businessRegistrationNumber?: boolean
    email?: boolean
    phone?: boolean
    region?: boolean
    city?: boolean
    address?: boolean
    gpsCoordinates?: boolean
    ownerName?: boolean
    ghanaCardNumber?: boolean
    services?: boolean
    licenseDocument?: boolean
    preferredUsername?: boolean
    portalEmail?: boolean
    termsAccepted?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    serviceRecords?: boolean | ServiceCenter$serviceRecordsArgs<ExtArgs>
    _count?: boolean | ServiceCenterCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["serviceCenter"]>

  export type ServiceCenterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessName?: boolean
    businessRegistrationNumber?: boolean
    email?: boolean
    phone?: boolean
    region?: boolean
    city?: boolean
    address?: boolean
    gpsCoordinates?: boolean
    ownerName?: boolean
    ghanaCardNumber?: boolean
    services?: boolean
    licenseDocument?: boolean
    preferredUsername?: boolean
    portalEmail?: boolean
    termsAccepted?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["serviceCenter"]>

  export type ServiceCenterSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessName?: boolean
    businessRegistrationNumber?: boolean
    email?: boolean
    phone?: boolean
    region?: boolean
    city?: boolean
    address?: boolean
    gpsCoordinates?: boolean
    ownerName?: boolean
    ghanaCardNumber?: boolean
    services?: boolean
    licenseDocument?: boolean
    preferredUsername?: boolean
    portalEmail?: boolean
    termsAccepted?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["serviceCenter"]>

  export type ServiceCenterSelectScalar = {
    id?: boolean
    businessName?: boolean
    businessRegistrationNumber?: boolean
    email?: boolean
    phone?: boolean
    region?: boolean
    city?: boolean
    address?: boolean
    gpsCoordinates?: boolean
    ownerName?: boolean
    ghanaCardNumber?: boolean
    services?: boolean
    licenseDocument?: boolean
    preferredUsername?: boolean
    portalEmail?: boolean
    termsAccepted?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ServiceCenterOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "businessName" | "businessRegistrationNumber" | "email" | "phone" | "region" | "city" | "address" | "gpsCoordinates" | "ownerName" | "ghanaCardNumber" | "services" | "licenseDocument" | "preferredUsername" | "portalEmail" | "termsAccepted" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["serviceCenter"]>
  export type ServiceCenterInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    serviceRecords?: boolean | ServiceCenter$serviceRecordsArgs<ExtArgs>
    _count?: boolean | ServiceCenterCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ServiceCenterIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ServiceCenterIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ServiceCenterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ServiceCenter"
    objects: {
      serviceRecords: Prisma.$ServiceRecordPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      businessName: string
      businessRegistrationNumber: string
      email: string
      phone: string
      region: string
      city: string
      address: string
      gpsCoordinates: string | null
      ownerName: string
      ghanaCardNumber: string
      services: string[]
      licenseDocument: string | null
      preferredUsername: string
      portalEmail: string
      termsAccepted: boolean
      status: $Enums.ServiceCenterStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["serviceCenter"]>
    composites: {}
  }

  type ServiceCenterGetPayload<S extends boolean | null | undefined | ServiceCenterDefaultArgs> = $Result.GetResult<Prisma.$ServiceCenterPayload, S>

  type ServiceCenterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ServiceCenterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ServiceCenterCountAggregateInputType | true
    }

  export interface ServiceCenterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ServiceCenter'], meta: { name: 'ServiceCenter' } }
    /**
     * Find zero or one ServiceCenter that matches the filter.
     * @param {ServiceCenterFindUniqueArgs} args - Arguments to find a ServiceCenter
     * @example
     * // Get one ServiceCenter
     * const serviceCenter = await prisma.serviceCenter.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ServiceCenterFindUniqueArgs>(args: SelectSubset<T, ServiceCenterFindUniqueArgs<ExtArgs>>): Prisma__ServiceCenterClient<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ServiceCenter that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ServiceCenterFindUniqueOrThrowArgs} args - Arguments to find a ServiceCenter
     * @example
     * // Get one ServiceCenter
     * const serviceCenter = await prisma.serviceCenter.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ServiceCenterFindUniqueOrThrowArgs>(args: SelectSubset<T, ServiceCenterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ServiceCenterClient<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ServiceCenter that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCenterFindFirstArgs} args - Arguments to find a ServiceCenter
     * @example
     * // Get one ServiceCenter
     * const serviceCenter = await prisma.serviceCenter.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ServiceCenterFindFirstArgs>(args?: SelectSubset<T, ServiceCenterFindFirstArgs<ExtArgs>>): Prisma__ServiceCenterClient<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ServiceCenter that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCenterFindFirstOrThrowArgs} args - Arguments to find a ServiceCenter
     * @example
     * // Get one ServiceCenter
     * const serviceCenter = await prisma.serviceCenter.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ServiceCenterFindFirstOrThrowArgs>(args?: SelectSubset<T, ServiceCenterFindFirstOrThrowArgs<ExtArgs>>): Prisma__ServiceCenterClient<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ServiceCenters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCenterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ServiceCenters
     * const serviceCenters = await prisma.serviceCenter.findMany()
     * 
     * // Get first 10 ServiceCenters
     * const serviceCenters = await prisma.serviceCenter.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const serviceCenterWithIdOnly = await prisma.serviceCenter.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ServiceCenterFindManyArgs>(args?: SelectSubset<T, ServiceCenterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ServiceCenter.
     * @param {ServiceCenterCreateArgs} args - Arguments to create a ServiceCenter.
     * @example
     * // Create one ServiceCenter
     * const ServiceCenter = await prisma.serviceCenter.create({
     *   data: {
     *     // ... data to create a ServiceCenter
     *   }
     * })
     * 
     */
    create<T extends ServiceCenterCreateArgs>(args: SelectSubset<T, ServiceCenterCreateArgs<ExtArgs>>): Prisma__ServiceCenterClient<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ServiceCenters.
     * @param {ServiceCenterCreateManyArgs} args - Arguments to create many ServiceCenters.
     * @example
     * // Create many ServiceCenters
     * const serviceCenter = await prisma.serviceCenter.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ServiceCenterCreateManyArgs>(args?: SelectSubset<T, ServiceCenterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ServiceCenters and returns the data saved in the database.
     * @param {ServiceCenterCreateManyAndReturnArgs} args - Arguments to create many ServiceCenters.
     * @example
     * // Create many ServiceCenters
     * const serviceCenter = await prisma.serviceCenter.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ServiceCenters and only return the `id`
     * const serviceCenterWithIdOnly = await prisma.serviceCenter.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ServiceCenterCreateManyAndReturnArgs>(args?: SelectSubset<T, ServiceCenterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ServiceCenter.
     * @param {ServiceCenterDeleteArgs} args - Arguments to delete one ServiceCenter.
     * @example
     * // Delete one ServiceCenter
     * const ServiceCenter = await prisma.serviceCenter.delete({
     *   where: {
     *     // ... filter to delete one ServiceCenter
     *   }
     * })
     * 
     */
    delete<T extends ServiceCenterDeleteArgs>(args: SelectSubset<T, ServiceCenterDeleteArgs<ExtArgs>>): Prisma__ServiceCenterClient<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ServiceCenter.
     * @param {ServiceCenterUpdateArgs} args - Arguments to update one ServiceCenter.
     * @example
     * // Update one ServiceCenter
     * const serviceCenter = await prisma.serviceCenter.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ServiceCenterUpdateArgs>(args: SelectSubset<T, ServiceCenterUpdateArgs<ExtArgs>>): Prisma__ServiceCenterClient<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ServiceCenters.
     * @param {ServiceCenterDeleteManyArgs} args - Arguments to filter ServiceCenters to delete.
     * @example
     * // Delete a few ServiceCenters
     * const { count } = await prisma.serviceCenter.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ServiceCenterDeleteManyArgs>(args?: SelectSubset<T, ServiceCenterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ServiceCenters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCenterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ServiceCenters
     * const serviceCenter = await prisma.serviceCenter.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ServiceCenterUpdateManyArgs>(args: SelectSubset<T, ServiceCenterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ServiceCenters and returns the data updated in the database.
     * @param {ServiceCenterUpdateManyAndReturnArgs} args - Arguments to update many ServiceCenters.
     * @example
     * // Update many ServiceCenters
     * const serviceCenter = await prisma.serviceCenter.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ServiceCenters and only return the `id`
     * const serviceCenterWithIdOnly = await prisma.serviceCenter.updateManyAndReturn({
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
    updateManyAndReturn<T extends ServiceCenterUpdateManyAndReturnArgs>(args: SelectSubset<T, ServiceCenterUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ServiceCenter.
     * @param {ServiceCenterUpsertArgs} args - Arguments to update or create a ServiceCenter.
     * @example
     * // Update or create a ServiceCenter
     * const serviceCenter = await prisma.serviceCenter.upsert({
     *   create: {
     *     // ... data to create a ServiceCenter
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ServiceCenter we want to update
     *   }
     * })
     */
    upsert<T extends ServiceCenterUpsertArgs>(args: SelectSubset<T, ServiceCenterUpsertArgs<ExtArgs>>): Prisma__ServiceCenterClient<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ServiceCenters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCenterCountArgs} args - Arguments to filter ServiceCenters to count.
     * @example
     * // Count the number of ServiceCenters
     * const count = await prisma.serviceCenter.count({
     *   where: {
     *     // ... the filter for the ServiceCenters we want to count
     *   }
     * })
    **/
    count<T extends ServiceCenterCountArgs>(
      args?: Subset<T, ServiceCenterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ServiceCenterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ServiceCenter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCenterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ServiceCenterAggregateArgs>(args: Subset<T, ServiceCenterAggregateArgs>): Prisma.PrismaPromise<GetServiceCenterAggregateType<T>>

    /**
     * Group by ServiceCenter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCenterGroupByArgs} args - Group by arguments.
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
      T extends ServiceCenterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ServiceCenterGroupByArgs['orderBy'] }
        : { orderBy?: ServiceCenterGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ServiceCenterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetServiceCenterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ServiceCenter model
   */
  readonly fields: ServiceCenterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ServiceCenter.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ServiceCenterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    serviceRecords<T extends ServiceCenter$serviceRecordsArgs<ExtArgs> = {}>(args?: Subset<T, ServiceCenter$serviceRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the ServiceCenter model
   */
  interface ServiceCenterFieldRefs {
    readonly id: FieldRef<"ServiceCenter", 'String'>
    readonly businessName: FieldRef<"ServiceCenter", 'String'>
    readonly businessRegistrationNumber: FieldRef<"ServiceCenter", 'String'>
    readonly email: FieldRef<"ServiceCenter", 'String'>
    readonly phone: FieldRef<"ServiceCenter", 'String'>
    readonly region: FieldRef<"ServiceCenter", 'String'>
    readonly city: FieldRef<"ServiceCenter", 'String'>
    readonly address: FieldRef<"ServiceCenter", 'String'>
    readonly gpsCoordinates: FieldRef<"ServiceCenter", 'String'>
    readonly ownerName: FieldRef<"ServiceCenter", 'String'>
    readonly ghanaCardNumber: FieldRef<"ServiceCenter", 'String'>
    readonly services: FieldRef<"ServiceCenter", 'String[]'>
    readonly licenseDocument: FieldRef<"ServiceCenter", 'String'>
    readonly preferredUsername: FieldRef<"ServiceCenter", 'String'>
    readonly portalEmail: FieldRef<"ServiceCenter", 'String'>
    readonly termsAccepted: FieldRef<"ServiceCenter", 'Boolean'>
    readonly status: FieldRef<"ServiceCenter", 'ServiceCenterStatus'>
    readonly createdAt: FieldRef<"ServiceCenter", 'DateTime'>
    readonly updatedAt: FieldRef<"ServiceCenter", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ServiceCenter findUnique
   */
  export type ServiceCenterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCenterInclude<ExtArgs> | null
    /**
     * Filter, which ServiceCenter to fetch.
     */
    where: ServiceCenterWhereUniqueInput
  }

  /**
   * ServiceCenter findUniqueOrThrow
   */
  export type ServiceCenterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCenterInclude<ExtArgs> | null
    /**
     * Filter, which ServiceCenter to fetch.
     */
    where: ServiceCenterWhereUniqueInput
  }

  /**
   * ServiceCenter findFirst
   */
  export type ServiceCenterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCenterInclude<ExtArgs> | null
    /**
     * Filter, which ServiceCenter to fetch.
     */
    where?: ServiceCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceCenters to fetch.
     */
    orderBy?: ServiceCenterOrderByWithRelationInput | ServiceCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ServiceCenters.
     */
    cursor?: ServiceCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceCenters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ServiceCenters.
     */
    distinct?: ServiceCenterScalarFieldEnum | ServiceCenterScalarFieldEnum[]
  }

  /**
   * ServiceCenter findFirstOrThrow
   */
  export type ServiceCenterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCenterInclude<ExtArgs> | null
    /**
     * Filter, which ServiceCenter to fetch.
     */
    where?: ServiceCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceCenters to fetch.
     */
    orderBy?: ServiceCenterOrderByWithRelationInput | ServiceCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ServiceCenters.
     */
    cursor?: ServiceCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceCenters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ServiceCenters.
     */
    distinct?: ServiceCenterScalarFieldEnum | ServiceCenterScalarFieldEnum[]
  }

  /**
   * ServiceCenter findMany
   */
  export type ServiceCenterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCenterInclude<ExtArgs> | null
    /**
     * Filter, which ServiceCenters to fetch.
     */
    where?: ServiceCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceCenters to fetch.
     */
    orderBy?: ServiceCenterOrderByWithRelationInput | ServiceCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ServiceCenters.
     */
    cursor?: ServiceCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceCenters.
     */
    skip?: number
    distinct?: ServiceCenterScalarFieldEnum | ServiceCenterScalarFieldEnum[]
  }

  /**
   * ServiceCenter create
   */
  export type ServiceCenterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCenterInclude<ExtArgs> | null
    /**
     * The data needed to create a ServiceCenter.
     */
    data: XOR<ServiceCenterCreateInput, ServiceCenterUncheckedCreateInput>
  }

  /**
   * ServiceCenter createMany
   */
  export type ServiceCenterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ServiceCenters.
     */
    data: ServiceCenterCreateManyInput | ServiceCenterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ServiceCenter createManyAndReturn
   */
  export type ServiceCenterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * The data used to create many ServiceCenters.
     */
    data: ServiceCenterCreateManyInput | ServiceCenterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ServiceCenter update
   */
  export type ServiceCenterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCenterInclude<ExtArgs> | null
    /**
     * The data needed to update a ServiceCenter.
     */
    data: XOR<ServiceCenterUpdateInput, ServiceCenterUncheckedUpdateInput>
    /**
     * Choose, which ServiceCenter to update.
     */
    where: ServiceCenterWhereUniqueInput
  }

  /**
   * ServiceCenter updateMany
   */
  export type ServiceCenterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ServiceCenters.
     */
    data: XOR<ServiceCenterUpdateManyMutationInput, ServiceCenterUncheckedUpdateManyInput>
    /**
     * Filter which ServiceCenters to update
     */
    where?: ServiceCenterWhereInput
    /**
     * Limit how many ServiceCenters to update.
     */
    limit?: number
  }

  /**
   * ServiceCenter updateManyAndReturn
   */
  export type ServiceCenterUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * The data used to update ServiceCenters.
     */
    data: XOR<ServiceCenterUpdateManyMutationInput, ServiceCenterUncheckedUpdateManyInput>
    /**
     * Filter which ServiceCenters to update
     */
    where?: ServiceCenterWhereInput
    /**
     * Limit how many ServiceCenters to update.
     */
    limit?: number
  }

  /**
   * ServiceCenter upsert
   */
  export type ServiceCenterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCenterInclude<ExtArgs> | null
    /**
     * The filter to search for the ServiceCenter to update in case it exists.
     */
    where: ServiceCenterWhereUniqueInput
    /**
     * In case the ServiceCenter found by the `where` argument doesn't exist, create a new ServiceCenter with this data.
     */
    create: XOR<ServiceCenterCreateInput, ServiceCenterUncheckedCreateInput>
    /**
     * In case the ServiceCenter was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ServiceCenterUpdateInput, ServiceCenterUncheckedUpdateInput>
  }

  /**
   * ServiceCenter delete
   */
  export type ServiceCenterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCenterInclude<ExtArgs> | null
    /**
     * Filter which ServiceCenter to delete.
     */
    where: ServiceCenterWhereUniqueInput
  }

  /**
   * ServiceCenter deleteMany
   */
  export type ServiceCenterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ServiceCenters to delete
     */
    where?: ServiceCenterWhereInput
    /**
     * Limit how many ServiceCenters to delete.
     */
    limit?: number
  }

  /**
   * ServiceCenter.serviceRecords
   */
  export type ServiceCenter$serviceRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
    where?: ServiceRecordWhereInput
    orderBy?: ServiceRecordOrderByWithRelationInput | ServiceRecordOrderByWithRelationInput[]
    cursor?: ServiceRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ServiceRecordScalarFieldEnum | ServiceRecordScalarFieldEnum[]
  }

  /**
   * ServiceCenter without action
   */
  export type ServiceCenterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCenter
     */
    select?: ServiceCenterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCenter
     */
    omit?: ServiceCenterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCenterInclude<ExtArgs> | null
  }


  /**
   * Model ServiceRecord
   */

  export type AggregateServiceRecord = {
    _count: ServiceRecordCountAggregateOutputType | null
    _min: ServiceRecordMinAggregateOutputType | null
    _max: ServiceRecordMaxAggregateOutputType | null
  }

  export type ServiceRecordMinAggregateOutputType = {
    id: string | null
    vin: string | null
    serviceCenterId: string | null
    dateOfService: Date | null
    category: $Enums.ServiceCategory | null
    odometerReading: string | null
    mechanicName: string | null
    remarks: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ServiceRecordMaxAggregateOutputType = {
    id: string | null
    vin: string | null
    serviceCenterId: string | null
    dateOfService: Date | null
    category: $Enums.ServiceCategory | null
    odometerReading: string | null
    mechanicName: string | null
    remarks: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ServiceRecordCountAggregateOutputType = {
    id: number
    vin: number
    serviceCenterId: number
    dateOfService: number
    category: number
    serviceTypes: number
    checklistItems: number
    diagnosticCodes: number
    partsReplaced: number
    odometerReading: number
    mechanicName: number
    imageURL: number
    remarks: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ServiceRecordMinAggregateInputType = {
    id?: true
    vin?: true
    serviceCenterId?: true
    dateOfService?: true
    category?: true
    odometerReading?: true
    mechanicName?: true
    remarks?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ServiceRecordMaxAggregateInputType = {
    id?: true
    vin?: true
    serviceCenterId?: true
    dateOfService?: true
    category?: true
    odometerReading?: true
    mechanicName?: true
    remarks?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ServiceRecordCountAggregateInputType = {
    id?: true
    vin?: true
    serviceCenterId?: true
    dateOfService?: true
    category?: true
    serviceTypes?: true
    checklistItems?: true
    diagnosticCodes?: true
    partsReplaced?: true
    odometerReading?: true
    mechanicName?: true
    imageURL?: true
    remarks?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ServiceRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ServiceRecord to aggregate.
     */
    where?: ServiceRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceRecords to fetch.
     */
    orderBy?: ServiceRecordOrderByWithRelationInput | ServiceRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ServiceRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ServiceRecords
    **/
    _count?: true | ServiceRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ServiceRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ServiceRecordMaxAggregateInputType
  }

  export type GetServiceRecordAggregateType<T extends ServiceRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateServiceRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateServiceRecord[P]>
      : GetScalarType<T[P], AggregateServiceRecord[P]>
  }




  export type ServiceRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ServiceRecordWhereInput
    orderBy?: ServiceRecordOrderByWithAggregationInput | ServiceRecordOrderByWithAggregationInput[]
    by: ServiceRecordScalarFieldEnum[] | ServiceRecordScalarFieldEnum
    having?: ServiceRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ServiceRecordCountAggregateInputType | true
    _min?: ServiceRecordMinAggregateInputType
    _max?: ServiceRecordMaxAggregateInputType
  }

  export type ServiceRecordGroupByOutputType = {
    id: string
    vin: string
    serviceCenterId: string
    dateOfService: Date
    category: $Enums.ServiceCategory | null
    serviceTypes: string[]
    checklistItems: string[]
    diagnosticCodes: string[]
    partsReplaced: string[]
    odometerReading: string
    mechanicName: string
    imageURL: string[]
    remarks: string | null
    createdAt: Date
    updatedAt: Date
    _count: ServiceRecordCountAggregateOutputType | null
    _min: ServiceRecordMinAggregateOutputType | null
    _max: ServiceRecordMaxAggregateOutputType | null
  }

  type GetServiceRecordGroupByPayload<T extends ServiceRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ServiceRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ServiceRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ServiceRecordGroupByOutputType[P]>
            : GetScalarType<T[P], ServiceRecordGroupByOutputType[P]>
        }
      >
    >


  export type ServiceRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vin?: boolean
    serviceCenterId?: boolean
    dateOfService?: boolean
    category?: boolean
    serviceTypes?: boolean
    checklistItems?: boolean
    diagnosticCodes?: boolean
    partsReplaced?: boolean
    odometerReading?: boolean
    mechanicName?: boolean
    imageURL?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    serviceCenter?: boolean | ServiceCenterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["serviceRecord"]>

  export type ServiceRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vin?: boolean
    serviceCenterId?: boolean
    dateOfService?: boolean
    category?: boolean
    serviceTypes?: boolean
    checklistItems?: boolean
    diagnosticCodes?: boolean
    partsReplaced?: boolean
    odometerReading?: boolean
    mechanicName?: boolean
    imageURL?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    serviceCenter?: boolean | ServiceCenterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["serviceRecord"]>

  export type ServiceRecordSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vin?: boolean
    serviceCenterId?: boolean
    dateOfService?: boolean
    category?: boolean
    serviceTypes?: boolean
    checklistItems?: boolean
    diagnosticCodes?: boolean
    partsReplaced?: boolean
    odometerReading?: boolean
    mechanicName?: boolean
    imageURL?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    serviceCenter?: boolean | ServiceCenterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["serviceRecord"]>

  export type ServiceRecordSelectScalar = {
    id?: boolean
    vin?: boolean
    serviceCenterId?: boolean
    dateOfService?: boolean
    category?: boolean
    serviceTypes?: boolean
    checklistItems?: boolean
    diagnosticCodes?: boolean
    partsReplaced?: boolean
    odometerReading?: boolean
    mechanicName?: boolean
    imageURL?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ServiceRecordOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vin" | "serviceCenterId" | "dateOfService" | "category" | "serviceTypes" | "checklistItems" | "diagnosticCodes" | "partsReplaced" | "odometerReading" | "mechanicName" | "imageURL" | "remarks" | "createdAt" | "updatedAt", ExtArgs["result"]["serviceRecord"]>
  export type ServiceRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    serviceCenter?: boolean | ServiceCenterDefaultArgs<ExtArgs>
  }
  export type ServiceRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    serviceCenter?: boolean | ServiceCenterDefaultArgs<ExtArgs>
  }
  export type ServiceRecordIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    serviceCenter?: boolean | ServiceCenterDefaultArgs<ExtArgs>
  }

  export type $ServiceRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ServiceRecord"
    objects: {
      serviceCenter: Prisma.$ServiceCenterPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      vin: string
      serviceCenterId: string
      dateOfService: Date
      category: $Enums.ServiceCategory | null
      serviceTypes: string[]
      checklistItems: string[]
      diagnosticCodes: string[]
      partsReplaced: string[]
      odometerReading: string
      mechanicName: string
      imageURL: string[]
      remarks: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["serviceRecord"]>
    composites: {}
  }

  type ServiceRecordGetPayload<S extends boolean | null | undefined | ServiceRecordDefaultArgs> = $Result.GetResult<Prisma.$ServiceRecordPayload, S>

  type ServiceRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ServiceRecordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ServiceRecordCountAggregateInputType | true
    }

  export interface ServiceRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ServiceRecord'], meta: { name: 'ServiceRecord' } }
    /**
     * Find zero or one ServiceRecord that matches the filter.
     * @param {ServiceRecordFindUniqueArgs} args - Arguments to find a ServiceRecord
     * @example
     * // Get one ServiceRecord
     * const serviceRecord = await prisma.serviceRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ServiceRecordFindUniqueArgs>(args: SelectSubset<T, ServiceRecordFindUniqueArgs<ExtArgs>>): Prisma__ServiceRecordClient<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ServiceRecord that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ServiceRecordFindUniqueOrThrowArgs} args - Arguments to find a ServiceRecord
     * @example
     * // Get one ServiceRecord
     * const serviceRecord = await prisma.serviceRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ServiceRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, ServiceRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ServiceRecordClient<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ServiceRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceRecordFindFirstArgs} args - Arguments to find a ServiceRecord
     * @example
     * // Get one ServiceRecord
     * const serviceRecord = await prisma.serviceRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ServiceRecordFindFirstArgs>(args?: SelectSubset<T, ServiceRecordFindFirstArgs<ExtArgs>>): Prisma__ServiceRecordClient<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ServiceRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceRecordFindFirstOrThrowArgs} args - Arguments to find a ServiceRecord
     * @example
     * // Get one ServiceRecord
     * const serviceRecord = await prisma.serviceRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ServiceRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, ServiceRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__ServiceRecordClient<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ServiceRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ServiceRecords
     * const serviceRecords = await prisma.serviceRecord.findMany()
     * 
     * // Get first 10 ServiceRecords
     * const serviceRecords = await prisma.serviceRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const serviceRecordWithIdOnly = await prisma.serviceRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ServiceRecordFindManyArgs>(args?: SelectSubset<T, ServiceRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ServiceRecord.
     * @param {ServiceRecordCreateArgs} args - Arguments to create a ServiceRecord.
     * @example
     * // Create one ServiceRecord
     * const ServiceRecord = await prisma.serviceRecord.create({
     *   data: {
     *     // ... data to create a ServiceRecord
     *   }
     * })
     * 
     */
    create<T extends ServiceRecordCreateArgs>(args: SelectSubset<T, ServiceRecordCreateArgs<ExtArgs>>): Prisma__ServiceRecordClient<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ServiceRecords.
     * @param {ServiceRecordCreateManyArgs} args - Arguments to create many ServiceRecords.
     * @example
     * // Create many ServiceRecords
     * const serviceRecord = await prisma.serviceRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ServiceRecordCreateManyArgs>(args?: SelectSubset<T, ServiceRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ServiceRecords and returns the data saved in the database.
     * @param {ServiceRecordCreateManyAndReturnArgs} args - Arguments to create many ServiceRecords.
     * @example
     * // Create many ServiceRecords
     * const serviceRecord = await prisma.serviceRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ServiceRecords and only return the `id`
     * const serviceRecordWithIdOnly = await prisma.serviceRecord.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ServiceRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, ServiceRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ServiceRecord.
     * @param {ServiceRecordDeleteArgs} args - Arguments to delete one ServiceRecord.
     * @example
     * // Delete one ServiceRecord
     * const ServiceRecord = await prisma.serviceRecord.delete({
     *   where: {
     *     // ... filter to delete one ServiceRecord
     *   }
     * })
     * 
     */
    delete<T extends ServiceRecordDeleteArgs>(args: SelectSubset<T, ServiceRecordDeleteArgs<ExtArgs>>): Prisma__ServiceRecordClient<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ServiceRecord.
     * @param {ServiceRecordUpdateArgs} args - Arguments to update one ServiceRecord.
     * @example
     * // Update one ServiceRecord
     * const serviceRecord = await prisma.serviceRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ServiceRecordUpdateArgs>(args: SelectSubset<T, ServiceRecordUpdateArgs<ExtArgs>>): Prisma__ServiceRecordClient<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ServiceRecords.
     * @param {ServiceRecordDeleteManyArgs} args - Arguments to filter ServiceRecords to delete.
     * @example
     * // Delete a few ServiceRecords
     * const { count } = await prisma.serviceRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ServiceRecordDeleteManyArgs>(args?: SelectSubset<T, ServiceRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ServiceRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ServiceRecords
     * const serviceRecord = await prisma.serviceRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ServiceRecordUpdateManyArgs>(args: SelectSubset<T, ServiceRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ServiceRecords and returns the data updated in the database.
     * @param {ServiceRecordUpdateManyAndReturnArgs} args - Arguments to update many ServiceRecords.
     * @example
     * // Update many ServiceRecords
     * const serviceRecord = await prisma.serviceRecord.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ServiceRecords and only return the `id`
     * const serviceRecordWithIdOnly = await prisma.serviceRecord.updateManyAndReturn({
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
    updateManyAndReturn<T extends ServiceRecordUpdateManyAndReturnArgs>(args: SelectSubset<T, ServiceRecordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ServiceRecord.
     * @param {ServiceRecordUpsertArgs} args - Arguments to update or create a ServiceRecord.
     * @example
     * // Update or create a ServiceRecord
     * const serviceRecord = await prisma.serviceRecord.upsert({
     *   create: {
     *     // ... data to create a ServiceRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ServiceRecord we want to update
     *   }
     * })
     */
    upsert<T extends ServiceRecordUpsertArgs>(args: SelectSubset<T, ServiceRecordUpsertArgs<ExtArgs>>): Prisma__ServiceRecordClient<$Result.GetResult<Prisma.$ServiceRecordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ServiceRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceRecordCountArgs} args - Arguments to filter ServiceRecords to count.
     * @example
     * // Count the number of ServiceRecords
     * const count = await prisma.serviceRecord.count({
     *   where: {
     *     // ... the filter for the ServiceRecords we want to count
     *   }
     * })
    **/
    count<T extends ServiceRecordCountArgs>(
      args?: Subset<T, ServiceRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ServiceRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ServiceRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ServiceRecordAggregateArgs>(args: Subset<T, ServiceRecordAggregateArgs>): Prisma.PrismaPromise<GetServiceRecordAggregateType<T>>

    /**
     * Group by ServiceRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceRecordGroupByArgs} args - Group by arguments.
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
      T extends ServiceRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ServiceRecordGroupByArgs['orderBy'] }
        : { orderBy?: ServiceRecordGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ServiceRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetServiceRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ServiceRecord model
   */
  readonly fields: ServiceRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ServiceRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ServiceRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    serviceCenter<T extends ServiceCenterDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ServiceCenterDefaultArgs<ExtArgs>>): Prisma__ServiceCenterClient<$Result.GetResult<Prisma.$ServiceCenterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ServiceRecord model
   */
  interface ServiceRecordFieldRefs {
    readonly id: FieldRef<"ServiceRecord", 'String'>
    readonly vin: FieldRef<"ServiceRecord", 'String'>
    readonly serviceCenterId: FieldRef<"ServiceRecord", 'String'>
    readonly dateOfService: FieldRef<"ServiceRecord", 'DateTime'>
    readonly category: FieldRef<"ServiceRecord", 'ServiceCategory'>
    readonly serviceTypes: FieldRef<"ServiceRecord", 'String[]'>
    readonly checklistItems: FieldRef<"ServiceRecord", 'String[]'>
    readonly diagnosticCodes: FieldRef<"ServiceRecord", 'String[]'>
    readonly partsReplaced: FieldRef<"ServiceRecord", 'String[]'>
    readonly odometerReading: FieldRef<"ServiceRecord", 'String'>
    readonly mechanicName: FieldRef<"ServiceRecord", 'String'>
    readonly imageURL: FieldRef<"ServiceRecord", 'String[]'>
    readonly remarks: FieldRef<"ServiceRecord", 'String'>
    readonly createdAt: FieldRef<"ServiceRecord", 'DateTime'>
    readonly updatedAt: FieldRef<"ServiceRecord", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ServiceRecord findUnique
   */
  export type ServiceRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
    /**
     * Filter, which ServiceRecord to fetch.
     */
    where: ServiceRecordWhereUniqueInput
  }

  /**
   * ServiceRecord findUniqueOrThrow
   */
  export type ServiceRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
    /**
     * Filter, which ServiceRecord to fetch.
     */
    where: ServiceRecordWhereUniqueInput
  }

  /**
   * ServiceRecord findFirst
   */
  export type ServiceRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
    /**
     * Filter, which ServiceRecord to fetch.
     */
    where?: ServiceRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceRecords to fetch.
     */
    orderBy?: ServiceRecordOrderByWithRelationInput | ServiceRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ServiceRecords.
     */
    cursor?: ServiceRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ServiceRecords.
     */
    distinct?: ServiceRecordScalarFieldEnum | ServiceRecordScalarFieldEnum[]
  }

  /**
   * ServiceRecord findFirstOrThrow
   */
  export type ServiceRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
    /**
     * Filter, which ServiceRecord to fetch.
     */
    where?: ServiceRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceRecords to fetch.
     */
    orderBy?: ServiceRecordOrderByWithRelationInput | ServiceRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ServiceRecords.
     */
    cursor?: ServiceRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ServiceRecords.
     */
    distinct?: ServiceRecordScalarFieldEnum | ServiceRecordScalarFieldEnum[]
  }

  /**
   * ServiceRecord findMany
   */
  export type ServiceRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
    /**
     * Filter, which ServiceRecords to fetch.
     */
    where?: ServiceRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceRecords to fetch.
     */
    orderBy?: ServiceRecordOrderByWithRelationInput | ServiceRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ServiceRecords.
     */
    cursor?: ServiceRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceRecords.
     */
    skip?: number
    distinct?: ServiceRecordScalarFieldEnum | ServiceRecordScalarFieldEnum[]
  }

  /**
   * ServiceRecord create
   */
  export type ServiceRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a ServiceRecord.
     */
    data: XOR<ServiceRecordCreateInput, ServiceRecordUncheckedCreateInput>
  }

  /**
   * ServiceRecord createMany
   */
  export type ServiceRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ServiceRecords.
     */
    data: ServiceRecordCreateManyInput | ServiceRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ServiceRecord createManyAndReturn
   */
  export type ServiceRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * The data used to create many ServiceRecords.
     */
    data: ServiceRecordCreateManyInput | ServiceRecordCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ServiceRecord update
   */
  export type ServiceRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a ServiceRecord.
     */
    data: XOR<ServiceRecordUpdateInput, ServiceRecordUncheckedUpdateInput>
    /**
     * Choose, which ServiceRecord to update.
     */
    where: ServiceRecordWhereUniqueInput
  }

  /**
   * ServiceRecord updateMany
   */
  export type ServiceRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ServiceRecords.
     */
    data: XOR<ServiceRecordUpdateManyMutationInput, ServiceRecordUncheckedUpdateManyInput>
    /**
     * Filter which ServiceRecords to update
     */
    where?: ServiceRecordWhereInput
    /**
     * Limit how many ServiceRecords to update.
     */
    limit?: number
  }

  /**
   * ServiceRecord updateManyAndReturn
   */
  export type ServiceRecordUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * The data used to update ServiceRecords.
     */
    data: XOR<ServiceRecordUpdateManyMutationInput, ServiceRecordUncheckedUpdateManyInput>
    /**
     * Filter which ServiceRecords to update
     */
    where?: ServiceRecordWhereInput
    /**
     * Limit how many ServiceRecords to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ServiceRecord upsert
   */
  export type ServiceRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the ServiceRecord to update in case it exists.
     */
    where: ServiceRecordWhereUniqueInput
    /**
     * In case the ServiceRecord found by the `where` argument doesn't exist, create a new ServiceRecord with this data.
     */
    create: XOR<ServiceRecordCreateInput, ServiceRecordUncheckedCreateInput>
    /**
     * In case the ServiceRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ServiceRecordUpdateInput, ServiceRecordUncheckedUpdateInput>
  }

  /**
   * ServiceRecord delete
   */
  export type ServiceRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
    /**
     * Filter which ServiceRecord to delete.
     */
    where: ServiceRecordWhereUniqueInput
  }

  /**
   * ServiceRecord deleteMany
   */
  export type ServiceRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ServiceRecords to delete
     */
    where?: ServiceRecordWhereInput
    /**
     * Limit how many ServiceRecords to delete.
     */
    limit?: number
  }

  /**
   * ServiceRecord without action
   */
  export type ServiceRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceRecord
     */
    select?: ServiceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceRecord
     */
    omit?: ServiceRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceRecordInclude<ExtArgs> | null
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


  export const ServiceCenterScalarFieldEnum: {
    id: 'id',
    businessName: 'businessName',
    businessRegistrationNumber: 'businessRegistrationNumber',
    email: 'email',
    phone: 'phone',
    region: 'region',
    city: 'city',
    address: 'address',
    gpsCoordinates: 'gpsCoordinates',
    ownerName: 'ownerName',
    ghanaCardNumber: 'ghanaCardNumber',
    services: 'services',
    licenseDocument: 'licenseDocument',
    preferredUsername: 'preferredUsername',
    portalEmail: 'portalEmail',
    termsAccepted: 'termsAccepted',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ServiceCenterScalarFieldEnum = (typeof ServiceCenterScalarFieldEnum)[keyof typeof ServiceCenterScalarFieldEnum]


  export const ServiceRecordScalarFieldEnum: {
    id: 'id',
    vin: 'vin',
    serviceCenterId: 'serviceCenterId',
    dateOfService: 'dateOfService',
    category: 'category',
    serviceTypes: 'serviceTypes',
    checklistItems: 'checklistItems',
    diagnosticCodes: 'diagnosticCodes',
    partsReplaced: 'partsReplaced',
    odometerReading: 'odometerReading',
    mechanicName: 'mechanicName',
    imageURL: 'imageURL',
    remarks: 'remarks',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ServiceRecordScalarFieldEnum = (typeof ServiceRecordScalarFieldEnum)[keyof typeof ServiceRecordScalarFieldEnum]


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
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'ServiceCenterStatus'
   */
  export type EnumServiceCenterStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ServiceCenterStatus'>
    


  /**
   * Reference to a field of type 'ServiceCenterStatus[]'
   */
  export type ListEnumServiceCenterStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ServiceCenterStatus[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'ServiceCategory'
   */
  export type EnumServiceCategoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ServiceCategory'>
    


  /**
   * Reference to a field of type 'ServiceCategory[]'
   */
  export type ListEnumServiceCategoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ServiceCategory[]'>
    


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


  export type ServiceCenterWhereInput = {
    AND?: ServiceCenterWhereInput | ServiceCenterWhereInput[]
    OR?: ServiceCenterWhereInput[]
    NOT?: ServiceCenterWhereInput | ServiceCenterWhereInput[]
    id?: StringFilter<"ServiceCenter"> | string
    businessName?: StringFilter<"ServiceCenter"> | string
    businessRegistrationNumber?: StringFilter<"ServiceCenter"> | string
    email?: StringFilter<"ServiceCenter"> | string
    phone?: StringFilter<"ServiceCenter"> | string
    region?: StringFilter<"ServiceCenter"> | string
    city?: StringFilter<"ServiceCenter"> | string
    address?: StringFilter<"ServiceCenter"> | string
    gpsCoordinates?: StringNullableFilter<"ServiceCenter"> | string | null
    ownerName?: StringFilter<"ServiceCenter"> | string
    ghanaCardNumber?: StringFilter<"ServiceCenter"> | string
    services?: StringNullableListFilter<"ServiceCenter">
    licenseDocument?: StringNullableFilter<"ServiceCenter"> | string | null
    preferredUsername?: StringFilter<"ServiceCenter"> | string
    portalEmail?: StringFilter<"ServiceCenter"> | string
    termsAccepted?: BoolFilter<"ServiceCenter"> | boolean
    status?: EnumServiceCenterStatusFilter<"ServiceCenter"> | $Enums.ServiceCenterStatus
    createdAt?: DateTimeFilter<"ServiceCenter"> | Date | string
    updatedAt?: DateTimeFilter<"ServiceCenter"> | Date | string
    serviceRecords?: ServiceRecordListRelationFilter
  }

  export type ServiceCenterOrderByWithRelationInput = {
    id?: SortOrder
    businessName?: SortOrder
    businessRegistrationNumber?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    region?: SortOrder
    city?: SortOrder
    address?: SortOrder
    gpsCoordinates?: SortOrderInput | SortOrder
    ownerName?: SortOrder
    ghanaCardNumber?: SortOrder
    services?: SortOrder
    licenseDocument?: SortOrderInput | SortOrder
    preferredUsername?: SortOrder
    portalEmail?: SortOrder
    termsAccepted?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    serviceRecords?: ServiceRecordOrderByRelationAggregateInput
  }

  export type ServiceCenterWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    businessRegistrationNumber?: string
    preferredUsername?: string
    portalEmail?: string
    AND?: ServiceCenterWhereInput | ServiceCenterWhereInput[]
    OR?: ServiceCenterWhereInput[]
    NOT?: ServiceCenterWhereInput | ServiceCenterWhereInput[]
    businessName?: StringFilter<"ServiceCenter"> | string
    email?: StringFilter<"ServiceCenter"> | string
    phone?: StringFilter<"ServiceCenter"> | string
    region?: StringFilter<"ServiceCenter"> | string
    city?: StringFilter<"ServiceCenter"> | string
    address?: StringFilter<"ServiceCenter"> | string
    gpsCoordinates?: StringNullableFilter<"ServiceCenter"> | string | null
    ownerName?: StringFilter<"ServiceCenter"> | string
    ghanaCardNumber?: StringFilter<"ServiceCenter"> | string
    services?: StringNullableListFilter<"ServiceCenter">
    licenseDocument?: StringNullableFilter<"ServiceCenter"> | string | null
    termsAccepted?: BoolFilter<"ServiceCenter"> | boolean
    status?: EnumServiceCenterStatusFilter<"ServiceCenter"> | $Enums.ServiceCenterStatus
    createdAt?: DateTimeFilter<"ServiceCenter"> | Date | string
    updatedAt?: DateTimeFilter<"ServiceCenter"> | Date | string
    serviceRecords?: ServiceRecordListRelationFilter
  }, "id" | "businessRegistrationNumber" | "preferredUsername" | "portalEmail">

  export type ServiceCenterOrderByWithAggregationInput = {
    id?: SortOrder
    businessName?: SortOrder
    businessRegistrationNumber?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    region?: SortOrder
    city?: SortOrder
    address?: SortOrder
    gpsCoordinates?: SortOrderInput | SortOrder
    ownerName?: SortOrder
    ghanaCardNumber?: SortOrder
    services?: SortOrder
    licenseDocument?: SortOrderInput | SortOrder
    preferredUsername?: SortOrder
    portalEmail?: SortOrder
    termsAccepted?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ServiceCenterCountOrderByAggregateInput
    _max?: ServiceCenterMaxOrderByAggregateInput
    _min?: ServiceCenterMinOrderByAggregateInput
  }

  export type ServiceCenterScalarWhereWithAggregatesInput = {
    AND?: ServiceCenterScalarWhereWithAggregatesInput | ServiceCenterScalarWhereWithAggregatesInput[]
    OR?: ServiceCenterScalarWhereWithAggregatesInput[]
    NOT?: ServiceCenterScalarWhereWithAggregatesInput | ServiceCenterScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ServiceCenter"> | string
    businessName?: StringWithAggregatesFilter<"ServiceCenter"> | string
    businessRegistrationNumber?: StringWithAggregatesFilter<"ServiceCenter"> | string
    email?: StringWithAggregatesFilter<"ServiceCenter"> | string
    phone?: StringWithAggregatesFilter<"ServiceCenter"> | string
    region?: StringWithAggregatesFilter<"ServiceCenter"> | string
    city?: StringWithAggregatesFilter<"ServiceCenter"> | string
    address?: StringWithAggregatesFilter<"ServiceCenter"> | string
    gpsCoordinates?: StringNullableWithAggregatesFilter<"ServiceCenter"> | string | null
    ownerName?: StringWithAggregatesFilter<"ServiceCenter"> | string
    ghanaCardNumber?: StringWithAggregatesFilter<"ServiceCenter"> | string
    services?: StringNullableListFilter<"ServiceCenter">
    licenseDocument?: StringNullableWithAggregatesFilter<"ServiceCenter"> | string | null
    preferredUsername?: StringWithAggregatesFilter<"ServiceCenter"> | string
    portalEmail?: StringWithAggregatesFilter<"ServiceCenter"> | string
    termsAccepted?: BoolWithAggregatesFilter<"ServiceCenter"> | boolean
    status?: EnumServiceCenterStatusWithAggregatesFilter<"ServiceCenter"> | $Enums.ServiceCenterStatus
    createdAt?: DateTimeWithAggregatesFilter<"ServiceCenter"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ServiceCenter"> | Date | string
  }

  export type ServiceRecordWhereInput = {
    AND?: ServiceRecordWhereInput | ServiceRecordWhereInput[]
    OR?: ServiceRecordWhereInput[]
    NOT?: ServiceRecordWhereInput | ServiceRecordWhereInput[]
    id?: StringFilter<"ServiceRecord"> | string
    vin?: StringFilter<"ServiceRecord"> | string
    serviceCenterId?: StringFilter<"ServiceRecord"> | string
    dateOfService?: DateTimeFilter<"ServiceRecord"> | Date | string
    category?: EnumServiceCategoryNullableFilter<"ServiceRecord"> | $Enums.ServiceCategory | null
    serviceTypes?: StringNullableListFilter<"ServiceRecord">
    checklistItems?: StringNullableListFilter<"ServiceRecord">
    diagnosticCodes?: StringNullableListFilter<"ServiceRecord">
    partsReplaced?: StringNullableListFilter<"ServiceRecord">
    odometerReading?: StringFilter<"ServiceRecord"> | string
    mechanicName?: StringFilter<"ServiceRecord"> | string
    imageURL?: StringNullableListFilter<"ServiceRecord">
    remarks?: StringNullableFilter<"ServiceRecord"> | string | null
    createdAt?: DateTimeFilter<"ServiceRecord"> | Date | string
    updatedAt?: DateTimeFilter<"ServiceRecord"> | Date | string
    serviceCenter?: XOR<ServiceCenterScalarRelationFilter, ServiceCenterWhereInput>
  }

  export type ServiceRecordOrderByWithRelationInput = {
    id?: SortOrder
    vin?: SortOrder
    serviceCenterId?: SortOrder
    dateOfService?: SortOrder
    category?: SortOrderInput | SortOrder
    serviceTypes?: SortOrder
    checklistItems?: SortOrder
    diagnosticCodes?: SortOrder
    partsReplaced?: SortOrder
    odometerReading?: SortOrder
    mechanicName?: SortOrder
    imageURL?: SortOrder
    remarks?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    serviceCenter?: ServiceCenterOrderByWithRelationInput
  }

  export type ServiceRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ServiceRecordWhereInput | ServiceRecordWhereInput[]
    OR?: ServiceRecordWhereInput[]
    NOT?: ServiceRecordWhereInput | ServiceRecordWhereInput[]
    vin?: StringFilter<"ServiceRecord"> | string
    serviceCenterId?: StringFilter<"ServiceRecord"> | string
    dateOfService?: DateTimeFilter<"ServiceRecord"> | Date | string
    category?: EnumServiceCategoryNullableFilter<"ServiceRecord"> | $Enums.ServiceCategory | null
    serviceTypes?: StringNullableListFilter<"ServiceRecord">
    checklistItems?: StringNullableListFilter<"ServiceRecord">
    diagnosticCodes?: StringNullableListFilter<"ServiceRecord">
    partsReplaced?: StringNullableListFilter<"ServiceRecord">
    odometerReading?: StringFilter<"ServiceRecord"> | string
    mechanicName?: StringFilter<"ServiceRecord"> | string
    imageURL?: StringNullableListFilter<"ServiceRecord">
    remarks?: StringNullableFilter<"ServiceRecord"> | string | null
    createdAt?: DateTimeFilter<"ServiceRecord"> | Date | string
    updatedAt?: DateTimeFilter<"ServiceRecord"> | Date | string
    serviceCenter?: XOR<ServiceCenterScalarRelationFilter, ServiceCenterWhereInput>
  }, "id">

  export type ServiceRecordOrderByWithAggregationInput = {
    id?: SortOrder
    vin?: SortOrder
    serviceCenterId?: SortOrder
    dateOfService?: SortOrder
    category?: SortOrderInput | SortOrder
    serviceTypes?: SortOrder
    checklistItems?: SortOrder
    diagnosticCodes?: SortOrder
    partsReplaced?: SortOrder
    odometerReading?: SortOrder
    mechanicName?: SortOrder
    imageURL?: SortOrder
    remarks?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ServiceRecordCountOrderByAggregateInput
    _max?: ServiceRecordMaxOrderByAggregateInput
    _min?: ServiceRecordMinOrderByAggregateInput
  }

  export type ServiceRecordScalarWhereWithAggregatesInput = {
    AND?: ServiceRecordScalarWhereWithAggregatesInput | ServiceRecordScalarWhereWithAggregatesInput[]
    OR?: ServiceRecordScalarWhereWithAggregatesInput[]
    NOT?: ServiceRecordScalarWhereWithAggregatesInput | ServiceRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ServiceRecord"> | string
    vin?: StringWithAggregatesFilter<"ServiceRecord"> | string
    serviceCenterId?: StringWithAggregatesFilter<"ServiceRecord"> | string
    dateOfService?: DateTimeWithAggregatesFilter<"ServiceRecord"> | Date | string
    category?: EnumServiceCategoryNullableWithAggregatesFilter<"ServiceRecord"> | $Enums.ServiceCategory | null
    serviceTypes?: StringNullableListFilter<"ServiceRecord">
    checklistItems?: StringNullableListFilter<"ServiceRecord">
    diagnosticCodes?: StringNullableListFilter<"ServiceRecord">
    partsReplaced?: StringNullableListFilter<"ServiceRecord">
    odometerReading?: StringWithAggregatesFilter<"ServiceRecord"> | string
    mechanicName?: StringWithAggregatesFilter<"ServiceRecord"> | string
    imageURL?: StringNullableListFilter<"ServiceRecord">
    remarks?: StringNullableWithAggregatesFilter<"ServiceRecord"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ServiceRecord"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ServiceRecord"> | Date | string
  }

  export type ServiceCenterCreateInput = {
    id?: string
    businessName: string
    businessRegistrationNumber: string
    email: string
    phone: string
    region: string
    city: string
    address: string
    gpsCoordinates?: string | null
    ownerName: string
    ghanaCardNumber: string
    services?: ServiceCenterCreateservicesInput | string[]
    licenseDocument?: string | null
    preferredUsername: string
    portalEmail: string
    termsAccepted?: boolean
    status?: $Enums.ServiceCenterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    serviceRecords?: ServiceRecordCreateNestedManyWithoutServiceCenterInput
  }

  export type ServiceCenterUncheckedCreateInput = {
    id?: string
    businessName: string
    businessRegistrationNumber: string
    email: string
    phone: string
    region: string
    city: string
    address: string
    gpsCoordinates?: string | null
    ownerName: string
    ghanaCardNumber: string
    services?: ServiceCenterCreateservicesInput | string[]
    licenseDocument?: string | null
    preferredUsername: string
    portalEmail: string
    termsAccepted?: boolean
    status?: $Enums.ServiceCenterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    serviceRecords?: ServiceRecordUncheckedCreateNestedManyWithoutServiceCenterInput
  }

  export type ServiceCenterUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    businessRegistrationNumber?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    region?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    gpsCoordinates?: NullableStringFieldUpdateOperationsInput | string | null
    ownerName?: StringFieldUpdateOperationsInput | string
    ghanaCardNumber?: StringFieldUpdateOperationsInput | string
    services?: ServiceCenterUpdateservicesInput | string[]
    licenseDocument?: NullableStringFieldUpdateOperationsInput | string | null
    preferredUsername?: StringFieldUpdateOperationsInput | string
    portalEmail?: StringFieldUpdateOperationsInput | string
    termsAccepted?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumServiceCenterStatusFieldUpdateOperationsInput | $Enums.ServiceCenterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    serviceRecords?: ServiceRecordUpdateManyWithoutServiceCenterNestedInput
  }

  export type ServiceCenterUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    businessRegistrationNumber?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    region?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    gpsCoordinates?: NullableStringFieldUpdateOperationsInput | string | null
    ownerName?: StringFieldUpdateOperationsInput | string
    ghanaCardNumber?: StringFieldUpdateOperationsInput | string
    services?: ServiceCenterUpdateservicesInput | string[]
    licenseDocument?: NullableStringFieldUpdateOperationsInput | string | null
    preferredUsername?: StringFieldUpdateOperationsInput | string
    portalEmail?: StringFieldUpdateOperationsInput | string
    termsAccepted?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumServiceCenterStatusFieldUpdateOperationsInput | $Enums.ServiceCenterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    serviceRecords?: ServiceRecordUncheckedUpdateManyWithoutServiceCenterNestedInput
  }

  export type ServiceCenterCreateManyInput = {
    id?: string
    businessName: string
    businessRegistrationNumber: string
    email: string
    phone: string
    region: string
    city: string
    address: string
    gpsCoordinates?: string | null
    ownerName: string
    ghanaCardNumber: string
    services?: ServiceCenterCreateservicesInput | string[]
    licenseDocument?: string | null
    preferredUsername: string
    portalEmail: string
    termsAccepted?: boolean
    status?: $Enums.ServiceCenterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceCenterUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    businessRegistrationNumber?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    region?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    gpsCoordinates?: NullableStringFieldUpdateOperationsInput | string | null
    ownerName?: StringFieldUpdateOperationsInput | string
    ghanaCardNumber?: StringFieldUpdateOperationsInput | string
    services?: ServiceCenterUpdateservicesInput | string[]
    licenseDocument?: NullableStringFieldUpdateOperationsInput | string | null
    preferredUsername?: StringFieldUpdateOperationsInput | string
    portalEmail?: StringFieldUpdateOperationsInput | string
    termsAccepted?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumServiceCenterStatusFieldUpdateOperationsInput | $Enums.ServiceCenterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceCenterUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    businessRegistrationNumber?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    region?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    gpsCoordinates?: NullableStringFieldUpdateOperationsInput | string | null
    ownerName?: StringFieldUpdateOperationsInput | string
    ghanaCardNumber?: StringFieldUpdateOperationsInput | string
    services?: ServiceCenterUpdateservicesInput | string[]
    licenseDocument?: NullableStringFieldUpdateOperationsInput | string | null
    preferredUsername?: StringFieldUpdateOperationsInput | string
    portalEmail?: StringFieldUpdateOperationsInput | string
    termsAccepted?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumServiceCenterStatusFieldUpdateOperationsInput | $Enums.ServiceCenterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceRecordCreateInput = {
    id?: string
    vin: string
    dateOfService: Date | string
    category?: $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordCreateserviceTypesInput | string[]
    checklistItems?: ServiceRecordCreatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordCreatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordCreatepartsReplacedInput | string[]
    odometerReading: string
    mechanicName: string
    imageURL?: ServiceRecordCreateimageURLInput | string[]
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    serviceCenter: ServiceCenterCreateNestedOneWithoutServiceRecordsInput
  }

  export type ServiceRecordUncheckedCreateInput = {
    id?: string
    vin: string
    serviceCenterId: string
    dateOfService: Date | string
    category?: $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordCreateserviceTypesInput | string[]
    checklistItems?: ServiceRecordCreatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordCreatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordCreatepartsReplacedInput | string[]
    odometerReading: string
    mechanicName: string
    imageURL?: ServiceRecordCreateimageURLInput | string[]
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    dateOfService?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: NullableEnumServiceCategoryFieldUpdateOperationsInput | $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordUpdateserviceTypesInput | string[]
    checklistItems?: ServiceRecordUpdatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordUpdatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordUpdatepartsReplacedInput | string[]
    odometerReading?: StringFieldUpdateOperationsInput | string
    mechanicName?: StringFieldUpdateOperationsInput | string
    imageURL?: ServiceRecordUpdateimageURLInput | string[]
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    serviceCenter?: ServiceCenterUpdateOneRequiredWithoutServiceRecordsNestedInput
  }

  export type ServiceRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    serviceCenterId?: StringFieldUpdateOperationsInput | string
    dateOfService?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: NullableEnumServiceCategoryFieldUpdateOperationsInput | $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordUpdateserviceTypesInput | string[]
    checklistItems?: ServiceRecordUpdatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordUpdatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordUpdatepartsReplacedInput | string[]
    odometerReading?: StringFieldUpdateOperationsInput | string
    mechanicName?: StringFieldUpdateOperationsInput | string
    imageURL?: ServiceRecordUpdateimageURLInput | string[]
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceRecordCreateManyInput = {
    id?: string
    vin: string
    serviceCenterId: string
    dateOfService: Date | string
    category?: $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordCreateserviceTypesInput | string[]
    checklistItems?: ServiceRecordCreatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordCreatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordCreatepartsReplacedInput | string[]
    odometerReading: string
    mechanicName: string
    imageURL?: ServiceRecordCreateimageURLInput | string[]
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    dateOfService?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: NullableEnumServiceCategoryFieldUpdateOperationsInput | $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordUpdateserviceTypesInput | string[]
    checklistItems?: ServiceRecordUpdatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordUpdatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordUpdatepartsReplacedInput | string[]
    odometerReading?: StringFieldUpdateOperationsInput | string
    mechanicName?: StringFieldUpdateOperationsInput | string
    imageURL?: ServiceRecordUpdateimageURLInput | string[]
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    serviceCenterId?: StringFieldUpdateOperationsInput | string
    dateOfService?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: NullableEnumServiceCategoryFieldUpdateOperationsInput | $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordUpdateserviceTypesInput | string[]
    checklistItems?: ServiceRecordUpdatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordUpdatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordUpdatepartsReplacedInput | string[]
    odometerReading?: StringFieldUpdateOperationsInput | string
    mechanicName?: StringFieldUpdateOperationsInput | string
    imageURL?: ServiceRecordUpdateimageURLInput | string[]
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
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

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type EnumServiceCenterStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ServiceCenterStatus | EnumServiceCenterStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ServiceCenterStatus[] | ListEnumServiceCenterStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ServiceCenterStatus[] | ListEnumServiceCenterStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumServiceCenterStatusFilter<$PrismaModel> | $Enums.ServiceCenterStatus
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

  export type ServiceRecordListRelationFilter = {
    every?: ServiceRecordWhereInput
    some?: ServiceRecordWhereInput
    none?: ServiceRecordWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ServiceRecordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ServiceCenterCountOrderByAggregateInput = {
    id?: SortOrder
    businessName?: SortOrder
    businessRegistrationNumber?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    region?: SortOrder
    city?: SortOrder
    address?: SortOrder
    gpsCoordinates?: SortOrder
    ownerName?: SortOrder
    ghanaCardNumber?: SortOrder
    services?: SortOrder
    licenseDocument?: SortOrder
    preferredUsername?: SortOrder
    portalEmail?: SortOrder
    termsAccepted?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceCenterMaxOrderByAggregateInput = {
    id?: SortOrder
    businessName?: SortOrder
    businessRegistrationNumber?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    region?: SortOrder
    city?: SortOrder
    address?: SortOrder
    gpsCoordinates?: SortOrder
    ownerName?: SortOrder
    ghanaCardNumber?: SortOrder
    licenseDocument?: SortOrder
    preferredUsername?: SortOrder
    portalEmail?: SortOrder
    termsAccepted?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceCenterMinOrderByAggregateInput = {
    id?: SortOrder
    businessName?: SortOrder
    businessRegistrationNumber?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    region?: SortOrder
    city?: SortOrder
    address?: SortOrder
    gpsCoordinates?: SortOrder
    ownerName?: SortOrder
    ghanaCardNumber?: SortOrder
    licenseDocument?: SortOrder
    preferredUsername?: SortOrder
    portalEmail?: SortOrder
    termsAccepted?: SortOrder
    status?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumServiceCenterStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ServiceCenterStatus | EnumServiceCenterStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ServiceCenterStatus[] | ListEnumServiceCenterStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ServiceCenterStatus[] | ListEnumServiceCenterStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumServiceCenterStatusWithAggregatesFilter<$PrismaModel> | $Enums.ServiceCenterStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumServiceCenterStatusFilter<$PrismaModel>
    _max?: NestedEnumServiceCenterStatusFilter<$PrismaModel>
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

  export type EnumServiceCategoryNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.ServiceCategory | EnumServiceCategoryFieldRefInput<$PrismaModel> | null
    in?: $Enums.ServiceCategory[] | ListEnumServiceCategoryFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.ServiceCategory[] | ListEnumServiceCategoryFieldRefInput<$PrismaModel> | null
    not?: NestedEnumServiceCategoryNullableFilter<$PrismaModel> | $Enums.ServiceCategory | null
  }

  export type ServiceCenterScalarRelationFilter = {
    is?: ServiceCenterWhereInput
    isNot?: ServiceCenterWhereInput
  }

  export type ServiceRecordCountOrderByAggregateInput = {
    id?: SortOrder
    vin?: SortOrder
    serviceCenterId?: SortOrder
    dateOfService?: SortOrder
    category?: SortOrder
    serviceTypes?: SortOrder
    checklistItems?: SortOrder
    diagnosticCodes?: SortOrder
    partsReplaced?: SortOrder
    odometerReading?: SortOrder
    mechanicName?: SortOrder
    imageURL?: SortOrder
    remarks?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    vin?: SortOrder
    serviceCenterId?: SortOrder
    dateOfService?: SortOrder
    category?: SortOrder
    odometerReading?: SortOrder
    mechanicName?: SortOrder
    remarks?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceRecordMinOrderByAggregateInput = {
    id?: SortOrder
    vin?: SortOrder
    serviceCenterId?: SortOrder
    dateOfService?: SortOrder
    category?: SortOrder
    odometerReading?: SortOrder
    mechanicName?: SortOrder
    remarks?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumServiceCategoryNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ServiceCategory | EnumServiceCategoryFieldRefInput<$PrismaModel> | null
    in?: $Enums.ServiceCategory[] | ListEnumServiceCategoryFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.ServiceCategory[] | ListEnumServiceCategoryFieldRefInput<$PrismaModel> | null
    not?: NestedEnumServiceCategoryNullableWithAggregatesFilter<$PrismaModel> | $Enums.ServiceCategory | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumServiceCategoryNullableFilter<$PrismaModel>
    _max?: NestedEnumServiceCategoryNullableFilter<$PrismaModel>
  }

  export type ServiceCenterCreateservicesInput = {
    set: string[]
  }

  export type ServiceRecordCreateNestedManyWithoutServiceCenterInput = {
    create?: XOR<ServiceRecordCreateWithoutServiceCenterInput, ServiceRecordUncheckedCreateWithoutServiceCenterInput> | ServiceRecordCreateWithoutServiceCenterInput[] | ServiceRecordUncheckedCreateWithoutServiceCenterInput[]
    connectOrCreate?: ServiceRecordCreateOrConnectWithoutServiceCenterInput | ServiceRecordCreateOrConnectWithoutServiceCenterInput[]
    createMany?: ServiceRecordCreateManyServiceCenterInputEnvelope
    connect?: ServiceRecordWhereUniqueInput | ServiceRecordWhereUniqueInput[]
  }

  export type ServiceRecordUncheckedCreateNestedManyWithoutServiceCenterInput = {
    create?: XOR<ServiceRecordCreateWithoutServiceCenterInput, ServiceRecordUncheckedCreateWithoutServiceCenterInput> | ServiceRecordCreateWithoutServiceCenterInput[] | ServiceRecordUncheckedCreateWithoutServiceCenterInput[]
    connectOrCreate?: ServiceRecordCreateOrConnectWithoutServiceCenterInput | ServiceRecordCreateOrConnectWithoutServiceCenterInput[]
    createMany?: ServiceRecordCreateManyServiceCenterInputEnvelope
    connect?: ServiceRecordWhereUniqueInput | ServiceRecordWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type ServiceCenterUpdateservicesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type EnumServiceCenterStatusFieldUpdateOperationsInput = {
    set?: $Enums.ServiceCenterStatus
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ServiceRecordUpdateManyWithoutServiceCenterNestedInput = {
    create?: XOR<ServiceRecordCreateWithoutServiceCenterInput, ServiceRecordUncheckedCreateWithoutServiceCenterInput> | ServiceRecordCreateWithoutServiceCenterInput[] | ServiceRecordUncheckedCreateWithoutServiceCenterInput[]
    connectOrCreate?: ServiceRecordCreateOrConnectWithoutServiceCenterInput | ServiceRecordCreateOrConnectWithoutServiceCenterInput[]
    upsert?: ServiceRecordUpsertWithWhereUniqueWithoutServiceCenterInput | ServiceRecordUpsertWithWhereUniqueWithoutServiceCenterInput[]
    createMany?: ServiceRecordCreateManyServiceCenterInputEnvelope
    set?: ServiceRecordWhereUniqueInput | ServiceRecordWhereUniqueInput[]
    disconnect?: ServiceRecordWhereUniqueInput | ServiceRecordWhereUniqueInput[]
    delete?: ServiceRecordWhereUniqueInput | ServiceRecordWhereUniqueInput[]
    connect?: ServiceRecordWhereUniqueInput | ServiceRecordWhereUniqueInput[]
    update?: ServiceRecordUpdateWithWhereUniqueWithoutServiceCenterInput | ServiceRecordUpdateWithWhereUniqueWithoutServiceCenterInput[]
    updateMany?: ServiceRecordUpdateManyWithWhereWithoutServiceCenterInput | ServiceRecordUpdateManyWithWhereWithoutServiceCenterInput[]
    deleteMany?: ServiceRecordScalarWhereInput | ServiceRecordScalarWhereInput[]
  }

  export type ServiceRecordUncheckedUpdateManyWithoutServiceCenterNestedInput = {
    create?: XOR<ServiceRecordCreateWithoutServiceCenterInput, ServiceRecordUncheckedCreateWithoutServiceCenterInput> | ServiceRecordCreateWithoutServiceCenterInput[] | ServiceRecordUncheckedCreateWithoutServiceCenterInput[]
    connectOrCreate?: ServiceRecordCreateOrConnectWithoutServiceCenterInput | ServiceRecordCreateOrConnectWithoutServiceCenterInput[]
    upsert?: ServiceRecordUpsertWithWhereUniqueWithoutServiceCenterInput | ServiceRecordUpsertWithWhereUniqueWithoutServiceCenterInput[]
    createMany?: ServiceRecordCreateManyServiceCenterInputEnvelope
    set?: ServiceRecordWhereUniqueInput | ServiceRecordWhereUniqueInput[]
    disconnect?: ServiceRecordWhereUniqueInput | ServiceRecordWhereUniqueInput[]
    delete?: ServiceRecordWhereUniqueInput | ServiceRecordWhereUniqueInput[]
    connect?: ServiceRecordWhereUniqueInput | ServiceRecordWhereUniqueInput[]
    update?: ServiceRecordUpdateWithWhereUniqueWithoutServiceCenterInput | ServiceRecordUpdateWithWhereUniqueWithoutServiceCenterInput[]
    updateMany?: ServiceRecordUpdateManyWithWhereWithoutServiceCenterInput | ServiceRecordUpdateManyWithWhereWithoutServiceCenterInput[]
    deleteMany?: ServiceRecordScalarWhereInput | ServiceRecordScalarWhereInput[]
  }

  export type ServiceRecordCreateserviceTypesInput = {
    set: string[]
  }

  export type ServiceRecordCreatechecklistItemsInput = {
    set: string[]
  }

  export type ServiceRecordCreatediagnosticCodesInput = {
    set: string[]
  }

  export type ServiceRecordCreatepartsReplacedInput = {
    set: string[]
  }

  export type ServiceRecordCreateimageURLInput = {
    set: string[]
  }

  export type ServiceCenterCreateNestedOneWithoutServiceRecordsInput = {
    create?: XOR<ServiceCenterCreateWithoutServiceRecordsInput, ServiceCenterUncheckedCreateWithoutServiceRecordsInput>
    connectOrCreate?: ServiceCenterCreateOrConnectWithoutServiceRecordsInput
    connect?: ServiceCenterWhereUniqueInput
  }

  export type NullableEnumServiceCategoryFieldUpdateOperationsInput = {
    set?: $Enums.ServiceCategory | null
  }

  export type ServiceRecordUpdateserviceTypesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type ServiceRecordUpdatechecklistItemsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type ServiceRecordUpdatediagnosticCodesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type ServiceRecordUpdatepartsReplacedInput = {
    set?: string[]
    push?: string | string[]
  }

  export type ServiceRecordUpdateimageURLInput = {
    set?: string[]
    push?: string | string[]
  }

  export type ServiceCenterUpdateOneRequiredWithoutServiceRecordsNestedInput = {
    create?: XOR<ServiceCenterCreateWithoutServiceRecordsInput, ServiceCenterUncheckedCreateWithoutServiceRecordsInput>
    connectOrCreate?: ServiceCenterCreateOrConnectWithoutServiceRecordsInput
    upsert?: ServiceCenterUpsertWithoutServiceRecordsInput
    connect?: ServiceCenterWhereUniqueInput
    update?: XOR<XOR<ServiceCenterUpdateToOneWithWhereWithoutServiceRecordsInput, ServiceCenterUpdateWithoutServiceRecordsInput>, ServiceCenterUncheckedUpdateWithoutServiceRecordsInput>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumServiceCenterStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ServiceCenterStatus | EnumServiceCenterStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ServiceCenterStatus[] | ListEnumServiceCenterStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ServiceCenterStatus[] | ListEnumServiceCenterStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumServiceCenterStatusFilter<$PrismaModel> | $Enums.ServiceCenterStatus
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumServiceCenterStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ServiceCenterStatus | EnumServiceCenterStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ServiceCenterStatus[] | ListEnumServiceCenterStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ServiceCenterStatus[] | ListEnumServiceCenterStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumServiceCenterStatusWithAggregatesFilter<$PrismaModel> | $Enums.ServiceCenterStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumServiceCenterStatusFilter<$PrismaModel>
    _max?: NestedEnumServiceCenterStatusFilter<$PrismaModel>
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

  export type NestedEnumServiceCategoryNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.ServiceCategory | EnumServiceCategoryFieldRefInput<$PrismaModel> | null
    in?: $Enums.ServiceCategory[] | ListEnumServiceCategoryFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.ServiceCategory[] | ListEnumServiceCategoryFieldRefInput<$PrismaModel> | null
    not?: NestedEnumServiceCategoryNullableFilter<$PrismaModel> | $Enums.ServiceCategory | null
  }

  export type NestedEnumServiceCategoryNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ServiceCategory | EnumServiceCategoryFieldRefInput<$PrismaModel> | null
    in?: $Enums.ServiceCategory[] | ListEnumServiceCategoryFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.ServiceCategory[] | ListEnumServiceCategoryFieldRefInput<$PrismaModel> | null
    not?: NestedEnumServiceCategoryNullableWithAggregatesFilter<$PrismaModel> | $Enums.ServiceCategory | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumServiceCategoryNullableFilter<$PrismaModel>
    _max?: NestedEnumServiceCategoryNullableFilter<$PrismaModel>
  }

  export type ServiceRecordCreateWithoutServiceCenterInput = {
    id?: string
    vin: string
    dateOfService: Date | string
    category?: $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordCreateserviceTypesInput | string[]
    checklistItems?: ServiceRecordCreatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordCreatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordCreatepartsReplacedInput | string[]
    odometerReading: string
    mechanicName: string
    imageURL?: ServiceRecordCreateimageURLInput | string[]
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceRecordUncheckedCreateWithoutServiceCenterInput = {
    id?: string
    vin: string
    dateOfService: Date | string
    category?: $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordCreateserviceTypesInput | string[]
    checklistItems?: ServiceRecordCreatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordCreatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordCreatepartsReplacedInput | string[]
    odometerReading: string
    mechanicName: string
    imageURL?: ServiceRecordCreateimageURLInput | string[]
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceRecordCreateOrConnectWithoutServiceCenterInput = {
    where: ServiceRecordWhereUniqueInput
    create: XOR<ServiceRecordCreateWithoutServiceCenterInput, ServiceRecordUncheckedCreateWithoutServiceCenterInput>
  }

  export type ServiceRecordCreateManyServiceCenterInputEnvelope = {
    data: ServiceRecordCreateManyServiceCenterInput | ServiceRecordCreateManyServiceCenterInput[]
    skipDuplicates?: boolean
  }

  export type ServiceRecordUpsertWithWhereUniqueWithoutServiceCenterInput = {
    where: ServiceRecordWhereUniqueInput
    update: XOR<ServiceRecordUpdateWithoutServiceCenterInput, ServiceRecordUncheckedUpdateWithoutServiceCenterInput>
    create: XOR<ServiceRecordCreateWithoutServiceCenterInput, ServiceRecordUncheckedCreateWithoutServiceCenterInput>
  }

  export type ServiceRecordUpdateWithWhereUniqueWithoutServiceCenterInput = {
    where: ServiceRecordWhereUniqueInput
    data: XOR<ServiceRecordUpdateWithoutServiceCenterInput, ServiceRecordUncheckedUpdateWithoutServiceCenterInput>
  }

  export type ServiceRecordUpdateManyWithWhereWithoutServiceCenterInput = {
    where: ServiceRecordScalarWhereInput
    data: XOR<ServiceRecordUpdateManyMutationInput, ServiceRecordUncheckedUpdateManyWithoutServiceCenterInput>
  }

  export type ServiceRecordScalarWhereInput = {
    AND?: ServiceRecordScalarWhereInput | ServiceRecordScalarWhereInput[]
    OR?: ServiceRecordScalarWhereInput[]
    NOT?: ServiceRecordScalarWhereInput | ServiceRecordScalarWhereInput[]
    id?: StringFilter<"ServiceRecord"> | string
    vin?: StringFilter<"ServiceRecord"> | string
    serviceCenterId?: StringFilter<"ServiceRecord"> | string
    dateOfService?: DateTimeFilter<"ServiceRecord"> | Date | string
    category?: EnumServiceCategoryNullableFilter<"ServiceRecord"> | $Enums.ServiceCategory | null
    serviceTypes?: StringNullableListFilter<"ServiceRecord">
    checklistItems?: StringNullableListFilter<"ServiceRecord">
    diagnosticCodes?: StringNullableListFilter<"ServiceRecord">
    partsReplaced?: StringNullableListFilter<"ServiceRecord">
    odometerReading?: StringFilter<"ServiceRecord"> | string
    mechanicName?: StringFilter<"ServiceRecord"> | string
    imageURL?: StringNullableListFilter<"ServiceRecord">
    remarks?: StringNullableFilter<"ServiceRecord"> | string | null
    createdAt?: DateTimeFilter<"ServiceRecord"> | Date | string
    updatedAt?: DateTimeFilter<"ServiceRecord"> | Date | string
  }

  export type ServiceCenterCreateWithoutServiceRecordsInput = {
    id?: string
    businessName: string
    businessRegistrationNumber: string
    email: string
    phone: string
    region: string
    city: string
    address: string
    gpsCoordinates?: string | null
    ownerName: string
    ghanaCardNumber: string
    services?: ServiceCenterCreateservicesInput | string[]
    licenseDocument?: string | null
    preferredUsername: string
    portalEmail: string
    termsAccepted?: boolean
    status?: $Enums.ServiceCenterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceCenterUncheckedCreateWithoutServiceRecordsInput = {
    id?: string
    businessName: string
    businessRegistrationNumber: string
    email: string
    phone: string
    region: string
    city: string
    address: string
    gpsCoordinates?: string | null
    ownerName: string
    ghanaCardNumber: string
    services?: ServiceCenterCreateservicesInput | string[]
    licenseDocument?: string | null
    preferredUsername: string
    portalEmail: string
    termsAccepted?: boolean
    status?: $Enums.ServiceCenterStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceCenterCreateOrConnectWithoutServiceRecordsInput = {
    where: ServiceCenterWhereUniqueInput
    create: XOR<ServiceCenterCreateWithoutServiceRecordsInput, ServiceCenterUncheckedCreateWithoutServiceRecordsInput>
  }

  export type ServiceCenterUpsertWithoutServiceRecordsInput = {
    update: XOR<ServiceCenterUpdateWithoutServiceRecordsInput, ServiceCenterUncheckedUpdateWithoutServiceRecordsInput>
    create: XOR<ServiceCenterCreateWithoutServiceRecordsInput, ServiceCenterUncheckedCreateWithoutServiceRecordsInput>
    where?: ServiceCenterWhereInput
  }

  export type ServiceCenterUpdateToOneWithWhereWithoutServiceRecordsInput = {
    where?: ServiceCenterWhereInput
    data: XOR<ServiceCenterUpdateWithoutServiceRecordsInput, ServiceCenterUncheckedUpdateWithoutServiceRecordsInput>
  }

  export type ServiceCenterUpdateWithoutServiceRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    businessRegistrationNumber?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    region?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    gpsCoordinates?: NullableStringFieldUpdateOperationsInput | string | null
    ownerName?: StringFieldUpdateOperationsInput | string
    ghanaCardNumber?: StringFieldUpdateOperationsInput | string
    services?: ServiceCenterUpdateservicesInput | string[]
    licenseDocument?: NullableStringFieldUpdateOperationsInput | string | null
    preferredUsername?: StringFieldUpdateOperationsInput | string
    portalEmail?: StringFieldUpdateOperationsInput | string
    termsAccepted?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumServiceCenterStatusFieldUpdateOperationsInput | $Enums.ServiceCenterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceCenterUncheckedUpdateWithoutServiceRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    businessRegistrationNumber?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    region?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    gpsCoordinates?: NullableStringFieldUpdateOperationsInput | string | null
    ownerName?: StringFieldUpdateOperationsInput | string
    ghanaCardNumber?: StringFieldUpdateOperationsInput | string
    services?: ServiceCenterUpdateservicesInput | string[]
    licenseDocument?: NullableStringFieldUpdateOperationsInput | string | null
    preferredUsername?: StringFieldUpdateOperationsInput | string
    portalEmail?: StringFieldUpdateOperationsInput | string
    termsAccepted?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumServiceCenterStatusFieldUpdateOperationsInput | $Enums.ServiceCenterStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceRecordCreateManyServiceCenterInput = {
    id?: string
    vin: string
    dateOfService: Date | string
    category?: $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordCreateserviceTypesInput | string[]
    checklistItems?: ServiceRecordCreatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordCreatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordCreatepartsReplacedInput | string[]
    odometerReading: string
    mechanicName: string
    imageURL?: ServiceRecordCreateimageURLInput | string[]
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceRecordUpdateWithoutServiceCenterInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    dateOfService?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: NullableEnumServiceCategoryFieldUpdateOperationsInput | $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordUpdateserviceTypesInput | string[]
    checklistItems?: ServiceRecordUpdatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordUpdatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordUpdatepartsReplacedInput | string[]
    odometerReading?: StringFieldUpdateOperationsInput | string
    mechanicName?: StringFieldUpdateOperationsInput | string
    imageURL?: ServiceRecordUpdateimageURLInput | string[]
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceRecordUncheckedUpdateWithoutServiceCenterInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    dateOfService?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: NullableEnumServiceCategoryFieldUpdateOperationsInput | $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordUpdateserviceTypesInput | string[]
    checklistItems?: ServiceRecordUpdatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordUpdatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordUpdatepartsReplacedInput | string[]
    odometerReading?: StringFieldUpdateOperationsInput | string
    mechanicName?: StringFieldUpdateOperationsInput | string
    imageURL?: ServiceRecordUpdateimageURLInput | string[]
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceRecordUncheckedUpdateManyWithoutServiceCenterInput = {
    id?: StringFieldUpdateOperationsInput | string
    vin?: StringFieldUpdateOperationsInput | string
    dateOfService?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: NullableEnumServiceCategoryFieldUpdateOperationsInput | $Enums.ServiceCategory | null
    serviceTypes?: ServiceRecordUpdateserviceTypesInput | string[]
    checklistItems?: ServiceRecordUpdatechecklistItemsInput | string[]
    diagnosticCodes?: ServiceRecordUpdatediagnosticCodesInput | string[]
    partsReplaced?: ServiceRecordUpdatepartsReplacedInput | string[]
    odometerReading?: StringFieldUpdateOperationsInput | string
    mechanicName?: StringFieldUpdateOperationsInput | string
    imageURL?: ServiceRecordUpdateimageURLInput | string[]
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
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