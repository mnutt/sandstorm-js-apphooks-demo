import * as $ from "@mnutt/capnp-es";
import { StreamResult } from "@mnutt/capnp-es/capnp/stream";
import { type UiSession$Server$Target } from "./grain.js";
import { ByteStream$Client, Handle$Client, KeyValue, type ByteStream$Server$Target } from "./util.js";
export declare const _capnpFileId = 12162831913625938738n;
export declare class HttpStatusDescriptor extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "id";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint16";
      };
    }, {
      readonly name: "title";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  get id(): number;
  set id(value: number);
  get title(): string;
  set title(value: string);
  toString(): string;
}
/**
* Startup params for web sessions.  See `UiView.newSession()`.
*
*/
export declare class WebSession_Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "basePath";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "userAgent";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "acceptableLanguages";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "text";
        };
      };
    }];
  };
  /**
* HTTP URL of the application's root directory as seen by this user, e.g.
* "https://ioa5fiu34sm4w.example.com/i7efqesOldepw".  Never includes the trailing '/'.  Useful
* for constructing intra-app link URLs, although in general you should try to use relative URLs
* whenever possible.  Note that the URL can change from session to session and from user to
* user, hence it is only valid for the current session.
*
*/
  get basePath(): string;
  set basePath(value: string);
  get userAgent(): string;
  set userAgent(value: string);
  _adoptAcceptableLanguages(value: $.Orphan<$.List<string>>): void;
  _disownAcceptableLanguages(): $.Orphan<$.List<string>>;
  /**
* Content of User-Agent and Accept-Language headers.  The platform will start a new session if
* any of these change.
* TODO(soon):  Support utility factor (e.g. ";q=0.7").
*
*/
  get acceptableLanguages(): $.List<string>;
  _hasAcceptableLanguages(): boolean;
  _initAcceptableLanguages(length: number): $.List<string>;
  set acceptableLanguages(value: $.List<string>);
  toString(): string;
}
export declare class WebSession_Context_Header extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "name";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "value";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  /**
* lower-cased name
*
*/
  get name(): string;
  set name(value: string);
  get value(): string;
  set value(value: string);
  toString(): string;
}
export declare const WebSession_Context_ETagPrecondition_Which: {
  /**
* No precondition.
*
*/
  readonly NONE: 0;
  /**
* If-Match: *
*
*/
  readonly EXISTS: 1;
  /**
* If-None-Match: *
*
*/
  readonly DOESNT_EXIST: 4;
  /**
* If-Match
*
*/
  readonly MATCHES_ONE_OF: 2;
  /**
* If-None-Match
*
*/
  readonly MATCHES_NONE_OF: 3;
};
export type WebSession_Context_ETagPrecondition_Which = (typeof WebSession_Context_ETagPrecondition_Which)[keyof typeof WebSession_Context_ETagPrecondition_Which];
export declare class WebSession_Context_ETagPrecondition extends $.Struct {
  static readonly NONE: 0;
  static readonly EXISTS: 1;
  static readonly DOESNT_EXIST: 4;
  static readonly MATCHES_ONE_OF: 2;
  static readonly MATCHES_NONE_OF: 3;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "none";
      readonly codeOrder: 0;
      readonly ordinal: 4;
      readonly discriminantValue: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "void";
      };
    }, {
      readonly name: "exists";
      readonly codeOrder: 1;
      readonly ordinal: 5;
      readonly discriminantValue: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "void";
      };
    }, {
      readonly name: "doesntExist";
      readonly codeOrder: 2;
      readonly ordinal: 8;
      readonly discriminantValue: 4;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "void";
      };
    }, {
      readonly name: "matchesOneOf";
      readonly codeOrder: 3;
      readonly ordinal: 6;
      readonly discriminantValue: 2;
      readonly kind: "slot";
      readonly offset: 4;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 15144492728232011096n;
          readonly typeIdHex: "d22c0be5b9c16558";
          readonly displayName: "ETag";
        };
      };
    }, {
      readonly name: "matchesNoneOf";
      readonly codeOrder: 4;
      readonly ordinal: 7;
      readonly discriminantValue: 3;
      readonly kind: "slot";
      readonly offset: 4;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 15144492728232011096n;
          readonly typeIdHex: "d22c0be5b9c16558";
          readonly displayName: "ETag";
        };
      };
    }];
  };
  static _MatchesOneOf: $.ListCtor<WebSession_ETag>;
  static _MatchesNoneOf: $.ListCtor<WebSession_ETag>;
  get _isNone(): boolean;
  set none(_: true);
  get _isExists(): boolean;
  set exists(_: true);
  get _isDoesntExist(): boolean;
  set doesntExist(_: true);
  _adoptMatchesOneOf(value: $.Orphan<$.List<WebSession_ETag>>): void;
  _disownMatchesOneOf(): $.Orphan<$.List<WebSession_ETag>>;
  /**
* If-Match
*
*/
  get matchesOneOf(): $.List<WebSession_ETag>;
  _hasMatchesOneOf(): boolean;
  _initMatchesOneOf(length: number): $.List<WebSession_ETag>;
  get _isMatchesOneOf(): boolean;
  set matchesOneOf(value: $.List<WebSession_ETag>);
  _adoptMatchesNoneOf(value: $.Orphan<$.List<WebSession_ETag>>): void;
  _disownMatchesNoneOf(): $.Orphan<$.List<WebSession_ETag>>;
  /**
* If-None-Match
*
*/
  get matchesNoneOf(): $.List<WebSession_ETag>;
  _hasMatchesNoneOf(): boolean;
  _initMatchesNoneOf(length: number): $.List<WebSession_ETag>;
  get _isMatchesNoneOf(): boolean;
  set matchesNoneOf(value: $.List<WebSession_ETag>);
  toString(): string;
  which(): WebSession_Context_ETagPrecondition_Which;
}
/**
* Additional per-request context.
*
*/
export declare class WebSession_Context extends $.Struct {
  static readonly HEADER_WHITELIST: $.Pointer<$._Pointer>;
  static readonly Header: typeof WebSession_Context_Header;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cookies";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 10709702733020083236n;
          readonly typeIdHex: "94a081e4abb13424";
          readonly displayName: "KeyValue";
        };
      };
    }, {
      readonly name: "responseStream";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 14796357185202807647n;
        readonly typeIdHex: "cd57387729cfe35f";
        readonly displayName: "ByteStream";
      };
    }, {
      readonly name: "accept";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 12319880572288418297n;
          readonly typeIdHex: "aaf9021b627cc1f9";
          readonly displayName: "AcceptedType";
        };
      };
    }, {
      readonly name: "acceptEncoding";
      readonly codeOrder: 3;
      readonly ordinal: 9;
      readonly kind: "slot";
      readonly offset: 5;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 13665475703974250472n;
          readonly typeIdHex: "bda585bffe1dc7e8";
          readonly displayName: "AcceptedEncoding";
        };
      };
    }, {
      readonly name: "eTagPrecondition";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 10903117765385327678n;
        readonly typeIdHex: "974fa7d7260b143e";
        readonly displayName: "eTagPrecondition";
      };
    }, {
      readonly name: "additionalHeaders";
      readonly codeOrder: 5;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 13035093856917685289n;
          readonly typeIdHex: "b4e5f4cccb748429";
          readonly displayName: "Header";
        };
      };
    }];
  };
  static _Cookies: $.ListCtor<KeyValue>;
  static _Accept: $.ListCtor<WebSession_AcceptedType>;
  static _AcceptEncoding: $.ListCtor<WebSession_AcceptedEncoding>;
  static _AdditionalHeaders: $.ListCtor<WebSession_Context_Header>;
  _adoptCookies(value: $.Orphan<$.List<KeyValue>>): void;
  _disownCookies(): $.Orphan<$.List<KeyValue>>;
  get cookies(): $.List<KeyValue>;
  _hasCookies(): boolean;
  _initCookies(length: number): $.List<KeyValue>;
  set cookies(value: $.List<KeyValue>);
  /**
* Stream to which the app can optionally write the response body. This is only actually
* used in the case of a `content` response where the `body` union is set to `stream`. In that
* case, after returning from the HTTP method, the app begins writing bytes to `responseStream`.
*
* Since it's not guaranteed that `responseStream` will be used, and because it would be
* confusing to start receiving `write()` calls on it before receiving the HTTP response,
* callers should typically initialize this field with a promise. When the response indicates
* streaming, the caller can then resolve that promise and start receiving the content.
*
* Callers are required to provide this capability; apps need not handle it being null.
*
*/
  get responseStream(): ByteStream$Client;
  set responseStream(value: ByteStream$Client);
  _adoptAccept(value: $.Orphan<$.List<WebSession_AcceptedType>>): void;
  _disownAccept(): $.Orphan<$.List<WebSession_AcceptedType>>;
  /**
* This corresponds to the Accept header
*
*/
  get accept(): $.List<WebSession_AcceptedType>;
  _hasAccept(): boolean;
  _initAccept(length: number): $.List<WebSession_AcceptedType>;
  set accept(value: $.List<WebSession_AcceptedType>);
  _adoptAcceptEncoding(value: $.Orphan<$.List<WebSession_AcceptedEncoding>>): void;
  _disownAcceptEncoding(): $.Orphan<$.List<WebSession_AcceptedEncoding>>;
  /**
* This corresponds to the Accept-Encoding header
*
*/
  get acceptEncoding(): $.List<WebSession_AcceptedEncoding>;
  _hasAcceptEncoding(): boolean;
  _initAcceptEncoding(length: number): $.List<WebSession_AcceptedEncoding>;
  set acceptEncoding(value: $.List<WebSession_AcceptedEncoding>);
  get eTagPrecondition(): WebSession_Context_ETagPrecondition;
  _initETagPrecondition(): WebSession_Context_ETagPrecondition;
  _adoptAdditionalHeaders(value: $.Orphan<$.List<WebSession_Context_Header>>): void;
  _disownAdditionalHeaders(): $.Orphan<$.List<WebSession_Context_Header>>;
  /**
* Additional headers present in the request. Only whitelisted headers are
* permitted.
*
*/
  get additionalHeaders(): $.List<WebSession_Context_Header>;
  _hasAdditionalHeaders(): boolean;
  _initAdditionalHeaders(length: number): $.List<WebSession_Context_Header>;
  set additionalHeaders(value: $.List<WebSession_Context_Header>);
  toString(): string;
}
/**
* TODO(apibump): Rename this to just `Content` or maybe `RequestContent`.
*
*/
export declare class WebSession_PostContent extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "mimeType";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "content";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "data";
      };
    }, {
      readonly name: "encoding";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  get mimeType(): string;
  set mimeType(value: string);
  _adoptContent(value: $.Orphan<$.Data>): void;
  _disownContent(): $.Orphan<$.Data>;
  get content(): $.Data;
  _hasContent(): boolean;
  _initContent(length: number): $.Data;
  set content(value: $.Data);
  /**
* Content-Encoding header (optional).
*
*/
  get encoding(): string;
  set encoding(value: string);
  toString(): string;
}
/**
* TODO(apibump): Remove this and replace it with `PostContent` (renamed to `Content`).
*
*/
export declare class WebSession_PutContent extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "mimeType";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "content";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "data";
      };
    }, {
      readonly name: "encoding";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  get mimeType(): string;
  set mimeType(value: string);
  _adoptContent(value: $.Orphan<$.Data>): void;
  _disownContent(): $.Orphan<$.Data>;
  get content(): $.Data;
  _hasContent(): boolean;
  _initContent(length: number): $.Data;
  set content(value: $.Data);
  /**
* Content-Encoding header (optional).
*
*/
  get encoding(): string;
  set encoding(value: string);
  toString(): string;
}
export declare class WebSession_ETag extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "value";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "weak";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }];
  };
  /**
* does not include quotes
*
*/
  get value(): string;
  set value(value: string);
  /**
* denotes that the resource may not be byte-for-byte identical, but is
* semantically equivalent
*
*/
  get weak(): boolean;
  set weak(value: boolean);
  toString(): string;
}
export declare const WebSession_Cookie_Expires_Which: {
  readonly NONE: 0;
  /**
* Unix timestamp.
*
*/
  readonly ABSOLUTE: 1;
  /**
* Seconds relative to time of receipt.
*
*/
  readonly RELATIVE: 2;
};
export type WebSession_Cookie_Expires_Which = (typeof WebSession_Cookie_Expires_Which)[keyof typeof WebSession_Cookie_Expires_Which];
export declare class WebSession_Cookie_Expires extends $.Struct {
  static readonly NONE: 0;
  static readonly ABSOLUTE: 1;
  static readonly RELATIVE: 2;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "none";
      readonly codeOrder: 0;
      readonly ordinal: 2;
      readonly discriminantValue: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "void";
      };
    }, {
      readonly name: "absolute";
      readonly codeOrder: 1;
      readonly ordinal: 3;
      readonly discriminantValue: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "int64";
      };
    }, {
      readonly name: "relative";
      readonly codeOrder: 2;
      readonly ordinal: 4;
      readonly discriminantValue: 2;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "uint64";
      };
    }];
  };
  get _isNone(): boolean;
  set none(_: true);
  /**
* Unix timestamp.
*
*/
  get absolute(): bigint;
  get _isAbsolute(): boolean;
  set absolute(value: bigint);
  /**
* Seconds relative to time of receipt.
*
*/
  get relative(): bigint;
  get _isRelative(): boolean;
  set relative(value: bigint);
  toString(): string;
  which(): WebSession_Cookie_Expires_Which;
}
/**
* Strings here must not contain ';' nor ','. Also, `name` cannot contain '='.
*
*/
export declare class WebSession_Cookie extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "name";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "value";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "expires";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 13649103935543724151n;
        readonly typeIdHex: "bd6b5bb69c784877";
        readonly displayName: "expires";
      };
    }, {
      readonly name: "httpOnly";
      readonly codeOrder: 3;
      readonly ordinal: 5;
      readonly kind: "slot";
      readonly offset: 16;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "path";
      readonly codeOrder: 4;
      readonly ordinal: 6;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  get name(): string;
  set name(value: string);
  get value(): string;
  set value(value: string);
  get expires(): WebSession_Cookie_Expires;
  _initExpires(): WebSession_Cookie_Expires;
  get httpOnly(): boolean;
  set httpOnly(value: boolean);
  get path(): string;
  set path(value: string);
  toString(): string;
}
/**
* In the accept header, there is a list of these elements.
* The qValue is optional and defaults to 1.
*
* For example, the Accept header with value 'text/javascript; q=0.01' would have a mimeType of
* "text/javascript" and a qValue of .01.
*
*/
export declare class WebSession_AcceptedType extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "mimeType";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "qValue";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "float32";
      };
    }];
    defaultQValue: DataView<ArrayBufferLike>;
  };
  get mimeType(): string;
  set mimeType(value: string);
  get qValue(): number;
  set qValue(value: number);
  toString(): string;
}
/**
* The Accept-Encoding header contains a list of valid content codings.
* Each content coding could be "*", indicating an arbitrary encoding.
* Each content coding comes with a qValue, defaulting to 1.
* For example, gzip;q=0.5 indicates the "gzip" coding with qValue "0.5"
*
*/
export declare class WebSession_AcceptedEncoding extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "contentCoding";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "qValue";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "float32";
      };
    }];
    defaultQValue: DataView<ArrayBufferLike>;
  };
  get contentCoding(): string;
  set contentCoding(value: string);
  get qValue(): number;
  set qValue(value: number);
  toString(): string;
}
export declare const WebSession_Response_SuccessCode: {
  readonly OK: 0;
  readonly CREATED: 1;
  readonly ACCEPTED: 2;
  readonly NO_CONTENT: 3;
  readonly PARTIAL_CONTENT: 4;
  readonly MULTI_STATUS: 5;
  readonly NOT_MODIFIED: 6;
};
export type WebSession_Response_SuccessCode = (typeof WebSession_Response_SuccessCode)[keyof typeof WebSession_Response_SuccessCode];
export declare const WebSession_Response_ClientErrorCode: {
  readonly BAD_REQUEST: 0;
  readonly FORBIDDEN: 1;
  readonly NOT_FOUND: 2;
  readonly METHOD_NOT_ALLOWED: 3;
  readonly NOT_ACCEPTABLE: 4;
  readonly CONFLICT: 5;
  readonly GONE: 6;
  readonly PRECONDITION_FAILED: 11;
  readonly REQUEST_ENTITY_TOO_LARGE: 7;
  readonly REQUEST_URI_TOO_LONG: 8;
  readonly UNSUPPORTED_MEDIA_TYPE: 9;
  readonly IM_ATEAPOT: 10;
  readonly UNPROCESSABLE_ENTITY: 12;
};
export type WebSession_Response_ClientErrorCode = (typeof WebSession_Response_ClientErrorCode)[keyof typeof WebSession_Response_ClientErrorCode];
export declare class WebSession_Response_Header extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "name";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "value";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  /**
* lower-cased name
*
*/
  get name(): string;
  set name(value: string);
  get value(): string;
  set value(value: string);
  toString(): string;
}
export declare class WebSession_Response_ErrorBody extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "data";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "data";
      };
    }, {
      readonly name: "encoding";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "language";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "mimeType";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  _adoptData(value: $.Orphan<$.Data>): void;
  _disownData(): $.Orphan<$.Data>;
  get data(): $.Data;
  _hasData(): boolean;
  _initData(length: number): $.Data;
  set data(value: $.Data);
  /**
* Content-Encoding header (optional).
*
*/
  get encoding(): string;
  set encoding(value: string);
  /**
* Content-Language header (optional).
*
*/
  get language(): string;
  set language(value: string);
  /**
* Content-Type header.
*
*/
  get mimeType(): string;
  set mimeType(value: string);
  toString(): string;
}
export declare const WebSession_Response_Content_Body_Which: {
  readonly BYTES: 0;
  /**
* Indicates that the content will be streamed to the `responseStream` offered in the
* call's `Context`. The caller may cancel the stream by dropping the Handle.
*
* Note that to prevent a grain from being shut down in the middle of a large download,
* it is necessary to call ping() on this handle every 60 seconds.
*
*/
  readonly STREAM: 1;
};
export type WebSession_Response_Content_Body_Which = (typeof WebSession_Response_Content_Body_Which)[keyof typeof WebSession_Response_Content_Body_Which];
export declare class WebSession_Response_Content_Body extends $.Struct {
  static readonly BYTES: 0;
  static readonly STREAM: 1;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "bytes";
      readonly codeOrder: 0;
      readonly ordinal: 5;
      readonly discriminantValue: 0;
      readonly kind: "slot";
      readonly offset: 4;
      readonly type: {
        readonly kind: "data";
      };
    }, {
      readonly name: "stream";
      readonly codeOrder: 1;
      readonly ordinal: 6;
      readonly discriminantValue: 1;
      readonly kind: "slot";
      readonly offset: 4;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 11021474510852342496n;
        readonly typeIdHex: "98f424ac606042e0";
        readonly displayName: "Handle";
      };
    }];
  };
  _adoptBytes(value: $.Orphan<$.Data>): void;
  _disownBytes(): $.Orphan<$.Data>;
  get bytes(): $.Data;
  _hasBytes(): boolean;
  _initBytes(length: number): $.Data;
  get _isBytes(): boolean;
  set bytes(value: $.Data);
  /**
* Indicates that the content will be streamed to the `responseStream` offered in the
* call's `Context`. The caller may cancel the stream by dropping the Handle.
*
* Note that to prevent a grain from being shut down in the middle of a large download,
* it is necessary to call ping() on this handle every 60 seconds.
*
*/
  get stream(): Handle$Client;
  get _isStream(): boolean;
  set stream(value: Handle$Client);
  toString(): string;
  which(): WebSession_Response_Content_Body_Which;
}
export declare const WebSession_Response_Content_Disposition_Which: {
  readonly NORMAL: 0;
  /**
* Prompt user to save as given file name.
*
*/
  readonly DOWNLOAD: 1;
};
export type WebSession_Response_Content_Disposition_Which = (typeof WebSession_Response_Content_Disposition_Which)[keyof typeof WebSession_Response_Content_Disposition_Which];
export declare class WebSession_Response_Content_Disposition extends $.Struct {
  static readonly NORMAL: 0;
  static readonly DOWNLOAD: 1;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "normal";
      readonly codeOrder: 0;
      readonly ordinal: 13;
      readonly discriminantValue: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "void";
      };
    }, {
      readonly name: "download";
      readonly codeOrder: 1;
      readonly ordinal: 14;
      readonly discriminantValue: 1;
      readonly kind: "slot";
      readonly offset: 5;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  get _isNormal(): boolean;
  set normal(_: true);
  /**
* Prompt user to save as given file name.
*
*/
  get download(): string;
  get _isDownload(): boolean;
  set download(value: string);
  toString(): string;
  which(): WebSession_Response_Content_Disposition_Which;
}
/**
* Return content (status code 200, or perhaps 201 or 202).
*
*/
export declare class WebSession_Response_Content extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "statusCode";
      readonly codeOrder: 0;
      readonly ordinal: 10;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "enum";
        readonly typeId: 9372835282989254799n;
        readonly typeIdHex: "82130007ccd2888f";
        readonly displayName: "SuccessCode";
      };
    }, {
      readonly name: "encoding";
      readonly codeOrder: 1;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "language";
      readonly codeOrder: 2;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "mimeType";
      readonly codeOrder: 3;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "eTag";
      readonly codeOrder: 4;
      readonly ordinal: 17;
      readonly kind: "slot";
      readonly offset: 7;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 15144492728232011096n;
        readonly typeIdHex: "d22c0be5b9c16558";
        readonly displayName: "ETag";
      };
    }, {
      readonly name: "body";
      readonly codeOrder: 5;
      readonly ordinal: 3;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 17116505329947675074n;
        readonly typeIdHex: "ed8a0ae9139c89c2";
        readonly displayName: "body";
      };
    }, {
      readonly name: "disposition";
      readonly codeOrder: 6;
      readonly ordinal: 5;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 17810949246885477209n;
        readonly typeIdHex: "f72d33f93d1ebb59";
        readonly displayName: "disposition";
      };
    }];
  };
  get statusCode(): WebSession_Response_SuccessCode;
  set statusCode(value: WebSession_Response_SuccessCode);
  /**
* Content-Encoding header (optional).
*
*/
  get encoding(): string;
  set encoding(value: string);
  /**
* Content-Language header (optional).
*
*/
  get language(): string;
  set language(value: string);
  /**
* Content-Type header.
*
*/
  get mimeType(): string;
  set mimeType(value: string);
  _adoptETag(value: $.Orphan<WebSession_ETag>): void;
  _disownETag(): $.Orphan<WebSession_ETag>;
  /**
* Optional entity tag for this content. This can be used to express preconditions on future
* requests, useful for implementing, for example, cache validation (on GETs) and optimistic
* concurrency (on PUTs). See `eTagPrecondition` in `WebSession.Context`.
*
*/
  get eTag(): WebSession_ETag;
  _hasETag(): boolean;
  _initETag(): WebSession_ETag;
  set eTag(value: WebSession_ETag);
  get body(): WebSession_Response_Content_Body;
  _initBody(): WebSession_Response_Content_Body;
  get disposition(): WebSession_Response_Content_Disposition;
  _initDisposition(): WebSession_Response_Content_Disposition;
  toString(): string;
}
/**
* Return successful, but with no content (status codes 204 and 205)
*
*/
export declare class WebSession_Response_NoContent extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "shouldResetForm";
      readonly codeOrder: 0;
      readonly ordinal: 15;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "eTag";
      readonly codeOrder: 1;
      readonly ordinal: 19;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 15144492728232011096n;
        readonly typeIdHex: "d22c0be5b9c16558";
        readonly displayName: "ETag";
      };
    }];
  };
  /**
* If this is the response to a form submission, should the form be reset to empty?
* Distinguishes between HTTP response 204 (False) and 205 (True)
*
*/
  get shouldResetForm(): boolean;
  set shouldResetForm(value: boolean);
  _adoptETag(value: $.Orphan<WebSession_ETag>): void;
  _disownETag(): $.Orphan<WebSession_ETag>;
  /**
* Optional entity tag header. Server can send this in a response to a modifying request
* to indicate for example the new version of the modified resource.
*
*/
  get eTag(): WebSession_ETag;
  _hasETag(): boolean;
  _initETag(): WebSession_ETag;
  set eTag(value: WebSession_ETag);
  toString(): string;
}
/**
* One of the preconditions specified in the request context was not met.
*
* If the request was a GET or HEAD and the precodition was If-None-Match, then this response
* corresponds to HTTP 304 "Not Modified". In all other ctases, this response corresponds to
* HTTP 412 "Precondition Failed". (We unify these two HTTP status codes because they really
* mean the same thing and should be implemented by the same code.)
*
*/
export declare class WebSession_Response_PreconditionFailed extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "matchingETag";
      readonly codeOrder: 0;
      readonly ordinal: 18;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 15144492728232011096n;
        readonly typeIdHex: "d22c0be5b9c16558";
        readonly displayName: "ETag";
      };
    }];
  };
  _adoptMatchingETag(value: $.Orphan<WebSession_ETag>): void;
  _disownMatchingETag(): $.Orphan<WebSession_ETag>;
  /**
* If the precondition failed because the etag matched a tag specified in `matchesNoneOf`,
* this is the tag that it matched. For other types of preconditions, this is null.
*
* (This is in particular used for GET requests where the result is "304 not modified".)
*
*/
  get matchingETag(): WebSession_ETag;
  _hasMatchingETag(): boolean;
  _initMatchingETag(): WebSession_ETag;
  set matchingETag(value: WebSession_ETag);
  toString(): string;
}
/**
* Redirect to the given URL.
*
* Note that 3xx-level HTTP responses have specific semantic meanings, therefore we actually
* represent that meaning here rather than having a 3xx status code enum.  `redirect`
* covers only 301, 302 (treated as 303), 303, 307, and 308.  Other 3xx status codes
* need to be handled in a completely different way, since they are not redirects.
*
*/
export declare class WebSession_Response_Redirect extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "isPermanent";
      readonly codeOrder: 0;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "switchToGet";
      readonly codeOrder: 1;
      readonly ordinal: 12;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "location";
      readonly codeOrder: 2;
      readonly ordinal: 11;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  /**
* Is this a permanent (cacheable) redirect?
*
*/
  get isPermanent(): boolean;
  set isPermanent(value: boolean);
  /**
* Should the user-agent change the method to GET when accessing the new location?
* Otherwise, it should repeat the same method as was used for this request.
*
*/
  get switchToGet(): boolean;
  set switchToGet(value: boolean);
  /**
* New URL to which to redirect.
*
* TODO(security):  Supervisor should prohibit locations outside the app's host.
*
*/
  get location(): string;
  set location(value: string);
  toString(): string;
}
/**
* HTTP 4xx-level error.  The platform will generate a suitable error page.
*
*/
export declare class WebSession_Response_ClientError extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "statusCode";
      readonly codeOrder: 0;
      readonly ordinal: 7;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "enum";
        readonly typeId: 10278089403276742401n;
        readonly typeIdHex: "8ea31bdb4c044f01";
        readonly displayName: "ClientErrorCode";
      };
    }, {
      readonly name: "descriptionHtml";
      readonly codeOrder: 1;
      readonly ordinal: 8;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "nonHtmlBody";
      readonly codeOrder: 2;
      readonly ordinal: 21;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10707279781140507649n;
        readonly typeIdHex: "9497e63b399a2c01";
        readonly displayName: "ErrorBody";
      };
    }];
  };
  get statusCode(): WebSession_Response_ClientErrorCode;
  set statusCode(value: WebSession_Response_ClientErrorCode);
  /**
* Optional extended description of the error, as an HTML document.
*
* If the response is not text/html, use nonHtmlContent.
*
* TODO(apibump): Get rid of this and use only nonHtmlContent.
*
*/
  get descriptionHtml(): string;
  set descriptionHtml(value: string);
  _adoptNonHtmlBody(value: $.Orphan<WebSession_Response_ErrorBody>): void;
  _disownNonHtmlBody(): $.Orphan<WebSession_Response_ErrorBody>;
  /**
* Response body, of a type that isn't text/html. If present, descriptionHtml should be
* ignored. However, older programs only know about descriptionHtml.
*
*/
  get nonHtmlBody(): WebSession_Response_ErrorBody;
  _hasNonHtmlBody(): boolean;
  _initNonHtmlBody(): WebSession_Response_ErrorBody;
  set nonHtmlBody(value: WebSession_Response_ErrorBody);
  toString(): string;
}
/**
* HTTP 5xx-level error.  The platform will generate a suitable error page.
*
* We don't support status codes here because basically none of them are applicable anyway
* except 500.
*
*/
export declare class WebSession_Response_ServerError extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "descriptionHtml";
      readonly codeOrder: 0;
      readonly ordinal: 9;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "nonHtmlBody";
      readonly codeOrder: 1;
      readonly ordinal: 22;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10707279781140507649n;
        readonly typeIdHex: "9497e63b399a2c01";
        readonly displayName: "ErrorBody";
      };
    }];
  };
  /**
* Optional extended description of the error, as an HTML document.
*
* TODO(apibump): Get rid of this and use only nonHtmlContent.
*
*/
  get descriptionHtml(): string;
  set descriptionHtml(value: string);
  _adoptNonHtmlBody(value: $.Orphan<WebSession_Response_ErrorBody>): void;
  _disownNonHtmlBody(): $.Orphan<WebSession_Response_ErrorBody>;
  /**
* Response body, of a type that isn't text/html. If present, descriptionHtml should be
* ignored. However, older programs only know about descriptionHtml.
*
*/
  get nonHtmlBody(): WebSession_Response_ErrorBody;
  _hasNonHtmlBody(): boolean;
  _initNonHtmlBody(): WebSession_Response_ErrorBody;
  set nonHtmlBody(value: WebSession_Response_ErrorBody);
  toString(): string;
}
export declare const WebSession_Response_Which: {
  /**
* Redirect to the given URL.
*
* Note that 3xx-level HTTP responses have specific semantic meanings, therefore we actually
* represent that meaning here rather than having a 3xx status code enum.  `redirect`
* covers only 301, 302 (treated as 303), 303, 307, and 308.  Other 3xx status codes
* need to be handled in a completely different way, since they are not redirects.
*
*/
  readonly CONTENT: 1;
  /**
* HTTP 5xx-level error.  The platform will generate a suitable error page.
*
* We don't support status codes here because basically none of them are applicable anyway
* except 500.
*
*/
  readonly NO_CONTENT: 4;
  /**
* Return successful, but with no content (status codes 204 and 205)
*
*/
  readonly PRECONDITION_FAILED: 5;
  readonly REDIRECT: 0;
  /**
* Return content (status code 200, or perhaps 201 or 202).
*
*/
  readonly CLIENT_ERROR: 2;
  /**
* HTTP 4xx-level error.  The platform will generate a suitable error page.
*
*/
  readonly SERVER_ERROR: 3;
};
export type WebSession_Response_Which = (typeof WebSession_Response_Which)[keyof typeof WebSession_Response_Which];
export declare class WebSession_Response extends $.Struct {
  static readonly HEADER_WHITELIST: $.Pointer<$._Pointer>;
  static readonly CONTENT: 1;
  static readonly NO_CONTENT: 4;
  static readonly PRECONDITION_FAILED: 5;
  static readonly REDIRECT: 0;
  static readonly CLIENT_ERROR: 2;
  static readonly SERVER_ERROR: 3;
  static readonly SuccessCode: {
    readonly OK: 0;
    readonly CREATED: 1;
    readonly ACCEPTED: 2;
    readonly NO_CONTENT: 3;
    readonly PARTIAL_CONTENT: 4;
    readonly MULTI_STATUS: 5;
    readonly NOT_MODIFIED: 6;
  };
  static readonly ClientErrorCode: {
    readonly BAD_REQUEST: 0;
    readonly FORBIDDEN: 1;
    readonly NOT_FOUND: 2;
    readonly METHOD_NOT_ALLOWED: 3;
    readonly NOT_ACCEPTABLE: 4;
    readonly CONFLICT: 5;
    readonly GONE: 6;
    readonly PRECONDITION_FAILED: 11;
    readonly REQUEST_ENTITY_TOO_LARGE: 7;
    readonly REQUEST_URI_TOO_LONG: 8;
    readonly UNSUPPORTED_MEDIA_TYPE: 9;
    readonly IM_ATEAPOT: 10;
    readonly UNPROCESSABLE_ENTITY: 12;
  };
  static readonly Header: typeof WebSession_Response_Header;
  static readonly ErrorBody: typeof WebSession_Response_ErrorBody;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "setCookies";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 12140972040831500867n;
          readonly typeIdHex: "a87d65bed9b60243";
          readonly displayName: "Cookie";
        };
      };
    }, {
      readonly name: "cachePolicy";
      readonly codeOrder: 1;
      readonly ordinal: 16;
      readonly kind: "slot";
      readonly offset: 6;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 12932968013774604421n;
        readonly typeIdHex: "b37b21e300864885";
        readonly displayName: "CachePolicy";
      };
    }, {
      readonly name: "content";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly discriminantValue: 1;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 12377119591157595048n;
        readonly typeIdHex: "abc45cb0fd79fba8";
        readonly displayName: "content";
      };
    }, {
      readonly name: "noContent";
      readonly codeOrder: 3;
      readonly ordinal: 5;
      readonly discriminantValue: 4;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 9472396512764400847n;
        readonly typeIdHex: "8374b67102f894cf";
        readonly displayName: "noContent";
      };
    }, {
      readonly name: "preconditionFailed";
      readonly codeOrder: 4;
      readonly ordinal: 7;
      readonly discriminantValue: 5;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 17583723226064752399n;
        readonly typeIdHex: "f405ef1c8e600f0f";
        readonly displayName: "preconditionFailed";
      };
    }, {
      readonly name: "redirect";
      readonly codeOrder: 5;
      readonly ordinal: 1;
      readonly discriminantValue: 0;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 10082667362915196485n;
        readonly typeIdHex: "8becd48bdafc1e45";
        readonly displayName: "redirect";
      };
    }, {
      readonly name: "clientError";
      readonly codeOrder: 6;
      readonly ordinal: 3;
      readonly discriminantValue: 2;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 15672439173904644164n;
        readonly typeIdHex: "d97fb0647c80b844";
        readonly displayName: "clientError";
      };
    }, {
      readonly name: "serverError";
      readonly codeOrder: 7;
      readonly ordinal: 4;
      readonly discriminantValue: 3;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 17313896357347118537n;
        readonly typeIdHex: "f0475101099acdc9";
        readonly displayName: "serverError";
      };
    }, {
      readonly name: "additionalHeaders";
      readonly codeOrder: 8;
      readonly ordinal: 20;
      readonly kind: "slot";
      readonly offset: 8;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 13022284854337064542n;
          readonly typeIdHex: "b4b873147ab5ce5e";
          readonly displayName: "Header";
        };
      };
    }];
  };
  static _SetCookies: $.ListCtor<WebSession_Cookie>;
  static _AdditionalHeaders: $.ListCtor<WebSession_Response_Header>;
  _adoptSetCookies(value: $.Orphan<$.List<WebSession_Cookie>>): void;
  _disownSetCookies(): $.Orphan<$.List<WebSession_Cookie>>;
  get setCookies(): $.List<WebSession_Cookie>;
  _hasSetCookies(): boolean;
  _initSetCookies(length: number): $.List<WebSession_Cookie>;
  set setCookies(value: $.List<WebSession_Cookie>);
  _adoptCachePolicy(value: $.Orphan<WebSession_CachePolicy>): void;
  _disownCachePolicy(): $.Orphan<WebSession_CachePolicy>;
  get cachePolicy(): WebSession_CachePolicy;
  _hasCachePolicy(): boolean;
  _initCachePolicy(): WebSession_CachePolicy;
  set cachePolicy(value: WebSession_CachePolicy);
  /**
* Return content (status code 200, or perhaps 201 or 202).
*
*/
  get content(): WebSession_Response_Content;
  _initContent(): WebSession_Response_Content;
  get _isContent(): boolean;
  set content(_: true);
  /**
* Return successful, but with no content (status codes 204 and 205)
*
*/
  get noContent(): WebSession_Response_NoContent;
  _initNoContent(): WebSession_Response_NoContent;
  get _isNoContent(): boolean;
  set noContent(_: true);
  /**
* One of the preconditions specified in the request context was not met.
*
* If the request was a GET or HEAD and the precodition was If-None-Match, then this response
* corresponds to HTTP 304 "Not Modified". In all other ctases, this response corresponds to
* HTTP 412 "Precondition Failed". (We unify these two HTTP status codes because they really
* mean the same thing and should be implemented by the same code.)
*
*/
  get preconditionFailed(): WebSession_Response_PreconditionFailed;
  _initPreconditionFailed(): WebSession_Response_PreconditionFailed;
  get _isPreconditionFailed(): boolean;
  set preconditionFailed(_: true);
  /**
* Redirect to the given URL.
*
* Note that 3xx-level HTTP responses have specific semantic meanings, therefore we actually
* represent that meaning here rather than having a 3xx status code enum.  `redirect`
* covers only 301, 302 (treated as 303), 303, 307, and 308.  Other 3xx status codes
* need to be handled in a completely different way, since they are not redirects.
*
*/
  get redirect(): WebSession_Response_Redirect;
  _initRedirect(): WebSession_Response_Redirect;
  get _isRedirect(): boolean;
  set redirect(_: true);
  /**
* HTTP 4xx-level error.  The platform will generate a suitable error page.
*
*/
  get clientError(): WebSession_Response_ClientError;
  _initClientError(): WebSession_Response_ClientError;
  get _isClientError(): boolean;
  set clientError(_: true);
  /**
* HTTP 5xx-level error.  The platform will generate a suitable error page.
*
* We don't support status codes here because basically none of them are applicable anyway
* except 500.
*
*/
  get serverError(): WebSession_Response_ServerError;
  _initServerError(): WebSession_Response_ServerError;
  get _isServerError(): boolean;
  set serverError(_: true);
  _adoptAdditionalHeaders(value: $.Orphan<$.List<WebSession_Response_Header>>): void;
  _disownAdditionalHeaders(): $.Orphan<$.List<WebSession_Response_Header>>;
  /**
* Additional headers present in the reponse. Only whitelisted headers are
* permitted.
*
*/
  get additionalHeaders(): $.List<WebSession_Response_Header>;
  _hasAdditionalHeaders(): boolean;
  _initAdditionalHeaders(length: number): $.List<WebSession_Response_Header>;
  set additionalHeaders(value: $.List<WebSession_Response_Header>);
  toString(): string;
  which(): WebSession_Response_Which;
}
export declare class WebSession_RequestStream_GetResponse$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [];
  };
  toString(): string;
}
export declare class WebSession_Response$Promise {
  pipeline: $.Pipeline<any, any, WebSession_Response>;
  constructor(pipeline: $.Pipeline<any, any, WebSession_Response>);
  promise(): Promise<WebSession_Response>;
}
export declare class WebSession_RequestStream$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly ownMethods: [
    $.Method<WebSession_RequestStream_GetResponse$Params, WebSession_Response>
  ];
  static readonly methods: $.Method<any, any>[];
  write(...args: Parameters<ByteStream$Client["write"]>): ReturnType<ByteStream$Client["write"]>;
  done(...args: Parameters<ByteStream$Client["done"]>): ReturnType<ByteStream$Client["done"]>;
  expectSize(...args: Parameters<ByteStream$Client["expectSize"]>): ReturnType<ByteStream$Client["expectSize"]>;
  /**
* Get the final HTTP response. The caller should call this immediately, before it has actually
* written the request data.
*
* The method is allowed to return early, e.g. in order to start streaming the response while
* the request is still uploading. Thus, full-duplex streaming is supported. This is useful in
* some obscure cases. For example, an HTTP server that just encrypts the request could do so
* by streaming back the response as the request comes in so that it does not need to buffer the
* whole thing.
*
* If the response is completely transmitted before the request finishes uploading, the caller
* may cancel the upload stream by simply dropping the RequestStream object (without calling
* done()). Note that in the case of a streaming response, "completely transmitted" means that
* the response stream's done() method has been called, or the response stream itself has been
* dropped.
*
*/
  getResponse(paramsFunc?: (params: WebSession_RequestStream_GetResponse$Params) => void): WebSession_Response$Promise;
}
export interface WebSession_RequestStream$Server$Target extends ByteStream$Server$Target {
  getResponse(params: WebSession_RequestStream_GetResponse$Params, results: WebSession_Response): Promise<void>;
}
export declare class WebSession_RequestStream$Server extends $.Server {
  readonly target: WebSession_RequestStream$Server$Target;
  constructor(target: WebSession_RequestStream$Server$Target);
  client(): WebSession_RequestStream$Client;
}
/**
* A streaming request. The request body is streamed in via the methods of ByteStream.
*
*/
export declare class WebSession_RequestStream extends $.Interface {
  static readonly Client: typeof WebSession_RequestStream$Client;
  static readonly Server: typeof WebSession_RequestStream$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: $.Method<any, any>[];
  };
  toString(): string;
}
export declare class WebSession_WebSocketStream_SendBytes$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "message";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "data";
      };
    }];
  };
  _adoptMessage(value: $.Orphan<$.Data>): void;
  _disownMessage(): $.Orphan<$.Data>;
  get message(): $.Data;
  _hasMessage(): boolean;
  _initMessage(length: number): $.Data;
  set message(value: $.Data);
  toString(): string;
}
export declare class StreamResult$Promise {
  pipeline: $.Pipeline<any, any, StreamResult>;
  constructor(pipeline: $.Pipeline<any, any, StreamResult>);
  promise(): Promise<StreamResult>;
}
export declare class WebSession_WebSocketStream$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<WebSession_WebSocketStream_SendBytes$Params, StreamResult>
  ];
  /**
* Send some bytes.  WARNING:  At present, we just send the raw bytes of the WebSocket protocol.
* In the future, this will be replaced with a `sendMessage()` method that sends one WebSocket
* datagram at a time.
*
* TODO(apibump): Send whole WebSocket messages.
*
*/
  sendBytes(paramsFunc?: (params: WebSession_WebSocketStream_SendBytes$Params) => void): StreamResult$Promise;
}
export interface WebSession_WebSocketStream$Server$Target {
  sendBytes(params: WebSession_WebSocketStream_SendBytes$Params, results: StreamResult): Promise<void>;
}
export declare class WebSession_WebSocketStream$Server extends $.Server {
  readonly target: WebSession_WebSocketStream$Server$Target;
  constructor(target: WebSession_WebSocketStream$Server$Target);
  client(): WebSession_WebSocketStream$Client;
}
export declare class WebSession_WebSocketStream extends $.Interface {
  static readonly Client: typeof WebSession_WebSocketStream$Client;
  static readonly Server: typeof WebSession_WebSocketStream$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<WebSession_WebSocketStream_SendBytes$Params, StreamResult>];
  };
  toString(): string;
}
export declare const WebSession_CachePolicy_Scope: {
  /**
* This resource must not be stored in any cache.
*
*/
  readonly NONE: 0;
  /**
* Caching is allowed on a per-session basis.
*
*/
  readonly PER_SESSION: 1;
  /**
* Caching is allowed on a per-user basis (across multiple sessions).
*
*/
  readonly PER_USER: 2;
  /**
* Caching is allowed on a per-app-version basis (across all users). This is a
* Sandstorm-specific notion.
*
*/
  readonly PER_APP_VERSION: 3;
  /**
* Caching is allowed universally, across all users and versions of the app.
*
*/
  readonly UNIVERSAL: 4;
};
export type WebSession_CachePolicy_Scope = (typeof WebSession_CachePolicy_Scope)[keyof typeof WebSession_CachePolicy_Scope];
export declare class WebSession_CachePolicy extends $.Struct {
  static readonly Scope: {
    /**
  * This resource must not be stored in any cache.
  *
  */
    readonly NONE: 0;
    /**
  * Caching is allowed on a per-session basis.
  *
  */
    readonly PER_SESSION: 1;
    /**
  * Caching is allowed on a per-user basis (across multiple sessions).
  *
  */
    readonly PER_USER: 2;
    /**
  * Caching is allowed on a per-app-version basis (across all users). This is a
  * Sandstorm-specific notion.
  *
  */
    readonly PER_APP_VERSION: 3;
    /**
  * Caching is allowed universally, across all users and versions of the app.
  *
  */
    readonly UNIVERSAL: 4;
  };
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "withCheck";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "enum";
        readonly typeId: 9318885538050990120n;
        readonly typeIdHex: "81535505f60de028";
        readonly displayName: "Scope";
      };
    }, {
      readonly name: "permanent";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "enum";
        readonly typeId: 9318885538050990120n;
        readonly typeIdHex: "81535505f60de028";
        readonly displayName: "Scope";
      };
    }, {
      readonly name: "variesOnCookie";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 32;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "variesOnAccept";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 33;
      readonly type: {
        readonly kind: "bool";
      };
    }];
  };
  /**
* Within a cache serving this scope or a narrower scope, the resource may be stored in cache,
* but if a non-negligible amount of time has gone by since the resource was last validated then
* the client must check with the server that the resource hasn't changed (revalidate).
*
* "A non-negligible amount of time" means something on the order of the network latency between
* the client and the server. For example, there is obviously no point in re-validating a cached
* resource if it was last validated less than one network round trip ago. For optimization
* reasons, we allow this to be expanded a bit -- something like a 15s timeout is OK. Ultimately
* it is up to the infrastructure to decide, though; if an app is not OK with this, it should
* specify `withCheck` = `none`.
*
*/
  get withCheck(): WebSession_CachePolicy_Scope;
  set withCheck(value: WebSession_CachePolicy_Scope);
  /**
* Within a cache serving this scope or a narrower scope, the resource may be assumed never to
* change, and may be served directly from cache without checking with the server.
*
* Note that we do not allow specification of a cache duration other than "forever" because in
* practice if the resource is mutable at all, you almost certainly don't know when it will next
* change, and so setting a non-zero cache duration will lead to stale data bugs.
*
*/
  get permanent(): WebSession_CachePolicy_Scope;
  set permanent(value: WebSession_CachePolicy_Scope);
  get variesOnCookie(): boolean;
  set variesOnCookie(value: boolean);
  /**
* Indicates what inputs in `Context` would have caused a different response to be served.
* If these are false and caching is enabled, it is assumed the resource is identical regardless
* of these inputs.
*
*/
  get variesOnAccept(): boolean;
  set variesOnAccept(value: boolean);
  toString(): string;
}
export declare class WebSession_Options extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "davClass1";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "davClass2";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "davClass3";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "davExtensions";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "text";
        };
      };
    }];
    defaultDavClass1: DataView<ArrayBufferLike>;
    defaultDavClass2: DataView<ArrayBufferLike>;
    defaultDavClass3: DataView<ArrayBufferLike>;
  };
  get davClass1(): boolean;
  set davClass1(value: boolean);
  get davClass2(): boolean;
  set davClass2(value: boolean);
  get davClass3(): boolean;
  set davClass3(value: boolean);
  _adoptDavExtensions(value: $.Orphan<$.List<string>>): void;
  _disownDavExtensions(): $.Orphan<$.List<string>>;
  get davExtensions(): $.List<string>;
  _hasDavExtensions(): boolean;
  _initDavExtensions(length: number): $.List<string>;
  set davExtensions(value: $.List<string>);
  toString(): string;
}
export declare const WebSession_PropfindDepth: {
  /**
* INFINITY is a macro in C
*
*/
  readonly INFINITY: 0;
  readonly ZERO: 1;
  readonly ONE: 2;
};
export type WebSession_PropfindDepth = (typeof WebSession_PropfindDepth)[keyof typeof WebSession_PropfindDepth];
export declare class WebSession_Get$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }, {
      readonly name: "ignoreBody";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  get ignoreBody(): boolean;
  set ignoreBody(value: boolean);
  toString(): string;
}
export declare class WebSession_Post$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "content";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 13247389621277079102n;
        readonly typeIdHex: "b7d82eac416ab63e";
        readonly displayName: "PostContent";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  _adoptContent(value: $.Orphan<WebSession_PostContent>): void;
  _disownContent(): $.Orphan<WebSession_PostContent>;
  get content(): WebSession_PostContent;
  _hasContent(): boolean;
  _initContent(): WebSession_PostContent;
  set content(value: WebSession_PostContent);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_OpenWebSocket$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }, {
      readonly name: "protocol";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "text";
        };
      };
    }, {
      readonly name: "clientStream";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 17294381247146445319n;
        readonly typeIdHex: "f001fc1d5e574a07";
        readonly displayName: "WebSocketStream";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  _adoptProtocol(value: $.Orphan<$.List<string>>): void;
  _disownProtocol(): $.Orphan<$.List<string>>;
  get protocol(): $.List<string>;
  _hasProtocol(): boolean;
  _initProtocol(length: number): $.List<string>;
  set protocol(value: $.List<string>);
  get clientStream(): WebSession_WebSocketStream$Client;
  set clientStream(value: WebSession_WebSocketStream$Client);
  toString(): string;
}
export declare class WebSession_OpenWebSocket$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "protocol";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "text";
        };
      };
    }, {
      readonly name: "serverStream";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 17294381247146445319n;
        readonly typeIdHex: "f001fc1d5e574a07";
        readonly displayName: "WebSocketStream";
      };
    }];
  };
  _adoptProtocol(value: $.Orphan<$.List<string>>): void;
  _disownProtocol(): $.Orphan<$.List<string>>;
  get protocol(): $.List<string>;
  _hasProtocol(): boolean;
  _initProtocol(length: number): $.List<string>;
  set protocol(value: $.List<string>);
  get serverStream(): WebSession_WebSocketStream$Client;
  set serverStream(value: WebSession_WebSocketStream$Client);
  toString(): string;
}
export declare class WebSession_OpenWebSocket$Results$Promise {
  pipeline: $.Pipeline<any, any, WebSession_OpenWebSocket$Results>;
  constructor(pipeline: $.Pipeline<any, any, WebSession_OpenWebSocket$Results>);
  getServerStream(): WebSession_WebSocketStream$Client;
  promise(): Promise<WebSession_OpenWebSocket$Results>;
}
export declare class WebSession_Put$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "content";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 15541906913265815858n;
        readonly typeIdHex: "d7aff1fe39659132";
        readonly displayName: "PutContent";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  _adoptContent(value: $.Orphan<WebSession_PutContent>): void;
  _disownContent(): $.Orphan<WebSession_PutContent>;
  get content(): WebSession_PutContent;
  _hasContent(): boolean;
  _initContent(): WebSession_PutContent;
  set content(value: WebSession_PutContent);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Delete$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_PostStreaming$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "mimeType";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }, {
      readonly name: "encoding";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "expectedSize";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint64";
      };
    }];
    defaultExpectedSize: DataView<ArrayBufferLike>;
  };
  get path(): string;
  set path(value: string);
  get mimeType(): string;
  set mimeType(value: string);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  get encoding(): string;
  set encoding(value: string);
  get expectedSize(): bigint;
  set expectedSize(value: bigint);
  toString(): string;
}
export declare class WebSession_PostStreaming$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "stream";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 11096802359934347935n;
        readonly typeIdHex: "99ffc2f3f69a6a9f";
        readonly displayName: "RequestStream";
      };
    }];
  };
  get stream(): WebSession_RequestStream$Client;
  set stream(value: WebSession_RequestStream$Client);
  toString(): string;
}
export declare class WebSession_PostStreaming$Results$Promise {
  pipeline: $.Pipeline<any, any, WebSession_PostStreaming$Results>;
  constructor(pipeline: $.Pipeline<any, any, WebSession_PostStreaming$Results>);
  getStream(): WebSession_RequestStream$Client;
  promise(): Promise<WebSession_PostStreaming$Results>;
}
export declare class WebSession_PutStreaming$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "mimeType";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }, {
      readonly name: "encoding";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "expectedSize";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint64";
      };
    }];
    defaultExpectedSize: DataView<ArrayBufferLike>;
  };
  get path(): string;
  set path(value: string);
  get mimeType(): string;
  set mimeType(value: string);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  get encoding(): string;
  set encoding(value: string);
  get expectedSize(): bigint;
  set expectedSize(value: bigint);
  toString(): string;
}
export declare class WebSession_PutStreaming$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "stream";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 11096802359934347935n;
        readonly typeIdHex: "99ffc2f3f69a6a9f";
        readonly displayName: "RequestStream";
      };
    }];
  };
  get stream(): WebSession_RequestStream$Client;
  set stream(value: WebSession_RequestStream$Client);
  toString(): string;
}
export declare class WebSession_PutStreaming$Results$Promise {
  pipeline: $.Pipeline<any, any, WebSession_PutStreaming$Results>;
  constructor(pipeline: $.Pipeline<any, any, WebSession_PutStreaming$Results>);
  getStream(): WebSession_RequestStream$Client;
  promise(): Promise<WebSession_PutStreaming$Results>;
}
export declare class WebSession_Propfind$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "xmlContent";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "depth";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "enum";
        readonly typeId: 12942435232366437403n;
        readonly typeIdHex: "b39cc44599b3a41b";
        readonly displayName: "PropfindDepth";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  get xmlContent(): string;
  set xmlContent(value: string);
  get depth(): WebSession_PropfindDepth;
  set depth(value: WebSession_PropfindDepth);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Proppatch$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "xmlContent";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  get xmlContent(): string;
  set xmlContent(value: string);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Mkcol$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "content";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 13247389621277079102n;
        readonly typeIdHex: "b7d82eac416ab63e";
        readonly displayName: "PostContent";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  _adoptContent(value: $.Orphan<WebSession_PostContent>): void;
  _disownContent(): $.Orphan<WebSession_PostContent>;
  get content(): WebSession_PostContent;
  _hasContent(): boolean;
  _initContent(): WebSession_PostContent;
  set content(value: WebSession_PostContent);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Copy$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "destination";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "noOverwrite";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "shallow";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  get destination(): string;
  set destination(value: string);
  get noOverwrite(): boolean;
  set noOverwrite(value: boolean);
  get shallow(): boolean;
  set shallow(value: boolean);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Move$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "destination";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "noOverwrite";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  get destination(): string;
  set destination(value: string);
  get noOverwrite(): boolean;
  set noOverwrite(value: boolean);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Lock$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "xmlContent";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "shallow";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  get xmlContent(): string;
  set xmlContent(value: string);
  get shallow(): boolean;
  set shallow(value: boolean);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Unlock$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "lockToken";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  get lockToken(): string;
  set lockToken(value: string);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Acl$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "xmlContent";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  get xmlContent(): string;
  set xmlContent(value: string);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Report$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "content";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 13247389621277079102n;
        readonly typeIdHex: "b7d82eac416ab63e";
        readonly displayName: "PostContent";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  _adoptContent(value: $.Orphan<WebSession_PostContent>): void;
  _disownContent(): $.Orphan<WebSession_PostContent>;
  get content(): WebSession_PostContent;
  _hasContent(): boolean;
  _initContent(): WebSession_PostContent;
  set content(value: WebSession_PostContent);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Options$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession_Options$Promise {
  pipeline: $.Pipeline<any, any, WebSession_Options>;
  constructor(pipeline: $.Pipeline<any, any, WebSession_Options>);
  promise(): Promise<WebSession_Options>;
}
export declare class WebSession_Patch$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "path";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "content";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 13247389621277079102n;
        readonly typeIdHex: "b7d82eac416ab63e";
        readonly displayName: "PostContent";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17711220461404931943n;
        readonly typeIdHex: "f5cae52becabc767";
        readonly displayName: "Context";
      };
    }];
  };
  get path(): string;
  set path(value: string);
  _adoptContent(value: $.Orphan<WebSession_PostContent>): void;
  _disownContent(): $.Orphan<WebSession_PostContent>;
  get content(): WebSession_PostContent;
  _hasContent(): boolean;
  _initContent(): WebSession_PostContent;
  set content(value: WebSession_PostContent);
  _adoptContext(value: $.Orphan<WebSession_Context>): void;
  _disownContext(): $.Orphan<WebSession_Context>;
  get context(): WebSession_Context;
  _hasContext(): boolean;
  _initContext(): WebSession_Context;
  set context(value: WebSession_Context);
  toString(): string;
}
export declare class WebSession$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly ownMethods: [
    $.Method<WebSession_Get$Params, WebSession_Response>,
    $.Method<WebSession_Post$Params, WebSession_Response>,
    $.Method<WebSession_OpenWebSocket$Params, WebSession_OpenWebSocket$Results>,
    $.Method<WebSession_Put$Params, WebSession_Response>,
    $.Method<WebSession_Delete$Params, WebSession_Response>,
    $.Method<WebSession_PostStreaming$Params, WebSession_PostStreaming$Results>,
    $.Method<WebSession_PutStreaming$Params, WebSession_PutStreaming$Results>,
    $.Method<WebSession_Propfind$Params, WebSession_Response>,
    $.Method<WebSession_Proppatch$Params, WebSession_Response>,
    $.Method<WebSession_Mkcol$Params, WebSession_Response>,
    $.Method<WebSession_Copy$Params, WebSession_Response>,
    $.Method<WebSession_Move$Params, WebSession_Response>,
    $.Method<WebSession_Lock$Params, WebSession_Response>,
    $.Method<WebSession_Unlock$Params, WebSession_Response>,
    $.Method<WebSession_Acl$Params, WebSession_Response>,
    $.Method<WebSession_Report$Params, WebSession_Response>,
    $.Method<WebSession_Options$Params, WebSession_Options>,
    $.Method<WebSession_Patch$Params, WebSession_Response>
  ];
  static readonly methods: $.Method<any, any>[];
  /**
* GET or HEAD request.
*
* If `ignoreBody` is true, then the caller intends to ignore any content body returned. The
* caller may choose to return an empty body. (This is used e.g. for HEAD requests.)
*
*/
  get(paramsFunc?: (params: WebSession_Get$Params) => void): WebSession_Response$Promise;
  post(paramsFunc?: (params: WebSession_Post$Params) => void): WebSession_Response$Promise;
  /**
* Open a new WebSocket.  `protocol` corresponds to the `Sec-WebSocket-Protocol` header.
* `clientStream` is the capability which will receive server -> client messages, while
* serverStream represents client -> server.
*
*/
  openWebSocket(paramsFunc?: (params: WebSession_OpenWebSocket$Params) => void): WebSession_OpenWebSocket$Results$Promise;
  put(paramsFunc?: (params: WebSession_Put$Params) => void): WebSession_Response$Promise;
  delete(paramsFunc?: (params: WebSession_Delete$Params) => void): WebSession_Response$Promise;
  postStreaming(paramsFunc?: (params: WebSession_PostStreaming$Params) => void): WebSession_PostStreaming$Results$Promise;
  /**
* Streaming post/put requests, useful when the input is large. If these throw `unimplemented`
* exceptions, the caller should fall back to regular post() / put() on the assumption that the
* app doesn't implement streaming.
*
* The optional `encoding` field represents the Content-Encoding header.
* `expectedSize`, when non-zero, is the exact number of bytes that will be written to the stream.
*
*/
  putStreaming(paramsFunc?: (params: WebSession_PutStreaming$Params) => void): WebSession_PutStreaming$Results$Promise;
  propfind(paramsFunc?: (params: WebSession_Propfind$Params) => void): WebSession_Response$Promise;
  proppatch(paramsFunc?: (params: WebSession_Proppatch$Params) => void): WebSession_Response$Promise;
  mkcol(paramsFunc?: (params: WebSession_Mkcol$Params) => void): WebSession_Response$Promise;
  copy(paramsFunc?: (params: WebSession_Copy$Params) => void): WebSession_Response$Promise;
  move(paramsFunc?: (params: WebSession_Move$Params) => void): WebSession_Response$Promise;
  lock(paramsFunc?: (params: WebSession_Lock$Params) => void): WebSession_Response$Promise;
  unlock(paramsFunc?: (params: WebSession_Unlock$Params) => void): WebSession_Response$Promise;
  acl(paramsFunc?: (params: WebSession_Acl$Params) => void): WebSession_Response$Promise;
  /**
* WebDAV methods
*
* "destination" is a *path*, but *not* a URI -- the origin is stripped, and there is no leading
*   '/', just like with the `path` parameter.
* "shallow = true" means "Depth: 0"
* "noOverwrite = true" means "Overwrite: F"; note that this behaves a precondition -- if the
*   destination already exists then a preconditionFailed response is returned.
*
* (These boolean flags were intentionally chosen so that the spec-defined default values are
* false.)
*
*/
  report(paramsFunc?: (params: WebSession_Report$Params) => void): WebSession_Response$Promise;
  /**
* OPTIONS request.
*
*/
  options(paramsFunc?: (params: WebSession_Options$Params) => void): WebSession_Options$Promise;
  patch(paramsFunc?: (params: WebSession_Patch$Params) => void): WebSession_Response$Promise;
}
export interface WebSession$Server$Target extends UiSession$Server$Target {
  get(params: WebSession_Get$Params, results: WebSession_Response): Promise<void>;
  post(params: WebSession_Post$Params, results: WebSession_Response): Promise<void>;
  openWebSocket(params: WebSession_OpenWebSocket$Params, results: WebSession_OpenWebSocket$Results): Promise<void>;
  put(params: WebSession_Put$Params, results: WebSession_Response): Promise<void>;
  delete(params: WebSession_Delete$Params, results: WebSession_Response): Promise<void>;
  postStreaming(params: WebSession_PostStreaming$Params, results: WebSession_PostStreaming$Results): Promise<void>;
  putStreaming(params: WebSession_PutStreaming$Params, results: WebSession_PutStreaming$Results): Promise<void>;
  propfind(params: WebSession_Propfind$Params, results: WebSession_Response): Promise<void>;
  proppatch(params: WebSession_Proppatch$Params, results: WebSession_Response): Promise<void>;
  mkcol(params: WebSession_Mkcol$Params, results: WebSession_Response): Promise<void>;
  copy(params: WebSession_Copy$Params, results: WebSession_Response): Promise<void>;
  move(params: WebSession_Move$Params, results: WebSession_Response): Promise<void>;
  lock(params: WebSession_Lock$Params, results: WebSession_Response): Promise<void>;
  unlock(params: WebSession_Unlock$Params, results: WebSession_Response): Promise<void>;
  acl(params: WebSession_Acl$Params, results: WebSession_Response): Promise<void>;
  report(params: WebSession_Report$Params, results: WebSession_Response): Promise<void>;
  options(params: WebSession_Options$Params, results: WebSession_Options): Promise<void>;
  patch(params: WebSession_Patch$Params, results: WebSession_Response): Promise<void>;
}
export declare class WebSession$Server extends $.Server {
  readonly target: WebSession$Server$Target;
  constructor(target: WebSession$Server$Target);
  client(): WebSession$Client;
}
/**
* A UI session based on the web platform.  The user's browser communicates to the server through
* HTTP requests.
*
* Many of the details of HTTP are implemented by the platform and thus not exposed here.  For
* example, the platform may automatically set last-modified based on the last time the
* application's storage was written and may automatically implement etags based on hashing the
* content.
*
*/
export declare class WebSession extends $.Interface {
  static readonly Params: typeof WebSession_Params;
  static readonly Context: typeof WebSession_Context;
  static readonly PostContent: typeof WebSession_PostContent;
  static readonly PutContent: typeof WebSession_PutContent;
  static readonly ETag: typeof WebSession_ETag;
  static readonly Cookie: typeof WebSession_Cookie;
  static readonly AcceptedType: typeof WebSession_AcceptedType;
  static readonly AcceptedEncoding: typeof WebSession_AcceptedEncoding;
  static readonly Response: typeof WebSession_Response;
  static readonly RequestStream: typeof WebSession_RequestStream;
  static readonly WebSocketStream: typeof WebSession_WebSocketStream;
  static readonly CachePolicy: typeof WebSession_CachePolicy;
  static readonly Options: typeof WebSession_Options;
  static readonly PropfindDepth: {
    /**
  * INFINITY is a macro in C
  *
  */
    readonly INFINITY: 0;
    readonly ZERO: 1;
    readonly ONE: 2;
  };
  static readonly Client: typeof WebSession$Client;
  static readonly Server: typeof WebSession$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: $.Method<any, any>[];
  };
  toString(): string;
}
