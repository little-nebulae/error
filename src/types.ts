import type { JsonValue, UnknownRecord } from "type-fest";

export type BaseErrorMeta = UnknownRecord | null;

export interface BaseErrorType<
  TCode extends string,
  TCause = unknown,
  TMeta extends BaseErrorMeta = null,
> extends Error {
  cause: TCause;
  code: TCode;
  meta: TMeta;
}

export interface FlatError<
  TCode extends string = string,
  TMeta extends JsonValue = null,
> {
  code: TCode;
  message: string;
  meta: TMeta;
}
export type AnyFlatError = FlatError<string, JsonValue>;
