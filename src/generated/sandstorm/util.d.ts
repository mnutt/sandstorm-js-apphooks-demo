import * as $ from "@mnutt/capnp-es";
import { StreamResult } from "@mnutt/capnp-es/capnp/stream";
export declare const _capnpFileId = 17065561177074801042n;
export declare class KeyValue extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "key";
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
  get key(): string;
  set key(value: string);
  get value(): string;
  set value(value: string);
  toString(): string;
}
export declare class LocalizedText_Localization extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "locale";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "text";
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
* IETF BCP 47 locale, e.g. "en" or "en-US".
*
*/
  get locale(): string;
  set locale(value: string);
  /**
* Localized text.
*
*/
  get text(): string;
  set text(value: string);
  toString(): string;
}
/**
* Text intended to be displayed to a user.  May be localized to multiple languages.
*
* TODO(soon):  Maybe instead of packing all translations in here, we should have a message code
*   and parameter substitutions, with the (message code, locale) -> text map stored elsewhere?
*
*/
export declare class LocalizedText extends $.Struct {
  static readonly Localization: typeof LocalizedText_Localization;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "defaultText";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "localizations";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 11886598136016893841n;
          readonly typeIdHex: "a4f5ae06dd1b7791";
          readonly displayName: "Localization";
        };
      };
    }];
  };
  static _Localizations: $.ListCtor<LocalizedText_Localization>;
  /**
* What to display if no localization matching the user's preferences is available.
*
*/
  get defaultText(): string;
  set defaultText(value: string);
  _adoptLocalizations(value: $.Orphan<$.List<LocalizedText_Localization>>): void;
  _disownLocalizations(): $.Orphan<$.List<LocalizedText_Localization>>;
  /**
* Localized versions of the text.
*
*/
  get localizations(): $.List<LocalizedText_Localization>;
  _hasLocalizations(): boolean;
  _initLocalizations(length: number): $.List<LocalizedText_Localization>;
  set localizations(value: $.List<LocalizedText_Localization>);
  toString(): string;
}
export declare class Handle_Ping$Params extends $.Struct {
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
export declare class Handle_Ping$Results extends $.Struct {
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
export declare class Handle_Ping$Results$Promise {
  pipeline: $.Pipeline<any, any, Handle_Ping$Results>;
  constructor(pipeline: $.Pipeline<any, any, Handle_Ping$Results>);
  promise(): Promise<Handle_Ping$Results>;
}
export declare class Handle$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<Handle_Ping$Params, Handle_Ping$Results>
  ];
  /**
* Checks if the handle is still connected. Call this and check for a DISCONNECTED exception to
* see if the handle has been disconnected. Servers usually do not implement this method, so any
* other exception type should be considered to indicate that the handle is still live.
*
* This is particularly important when holding a handle to a Sandstorm grain where the handle
* represents some sort of long-running operation. The grain will shut down if it doesn't receive
* incoming calls at least every 60 seconds, so you may want to ping() it to keep it alive.
*
*/
  ping(paramsFunc?: (params: Handle_Ping$Params) => void): Handle_Ping$Results$Promise;
}
export interface Handle$Server$Target {
  ping(params: Handle_Ping$Params, results: Handle_Ping$Results): Promise<void>;
}
export declare class Handle$Server extends $.Server {
  readonly target: Handle$Server$Target;
  constructor(target: Handle$Server$Target);
  client(): Handle$Client;
}
/**
* Arbitrary handle to some resource provided by the platform. May or may not be persistent,
* depending on the use case.
*
* To "drop" a handle means to discard any references. The purpose of a handle is to detect when
* it has been dropped and to free the underlying resource and cancel any ongoing operation at
* that time.
*
* A handle can be persistent. Once you have called `save()` on it to obtain a SturdyRef, dropping
* the live reference will not cancel the operation. You must drop all live references *and*
* explicitly drop any SturdyRef. Every interface which supports restoring SturdyRefs also
* has a corresponding `drop()` method for this purpose.
*
* Unfortunately, there is no way to ensure that a SturdyRef will eventually be deleted. A grain
* could, for example, call `save()` and then simply fail to store the SturdyRef anywhere, causing
* it to be "leaked" until such a time as the grain itself is destroyed. Or worse, a whole server
* could be destroyed in a fire, leaking all SturdyRefs stored therein forever. Apps implementing
* persistent handles must be designed to account for this, probably by giving the owning user
* a way to inspect incoming references and remove them manually. Sandstorm automatically provides
* such an interface for all apps it hosts.
*
*/
export declare class Handle extends $.Interface {
  static readonly Client: typeof Handle$Client;
  static readonly Server: typeof Handle$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<Handle_Ping$Params, Handle_Ping$Results>];
  };
  toString(): string;
}
export declare class ByteStream_Write$Params extends $.Struct {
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
    }];
  };
  _adoptData(value: $.Orphan<$.Data>): void;
  _disownData(): $.Orphan<$.Data>;
  get data(): $.Data;
  _hasData(): boolean;
  _initData(length: number): $.Data;
  set data(value: $.Data);
  toString(): string;
}
export declare class StreamResult$Promise {
  pipeline: $.Pipeline<any, any, StreamResult>;
  constructor(pipeline: $.Pipeline<any, any, StreamResult>);
  promise(): Promise<StreamResult>;
}
export declare class ByteStream_Done$Params extends $.Struct {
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
export declare class ByteStream_Done$Results extends $.Struct {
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
export declare class ByteStream_Done$Results$Promise {
  pipeline: $.Pipeline<any, any, ByteStream_Done$Results>;
  constructor(pipeline: $.Pipeline<any, any, ByteStream_Done$Results>);
  promise(): Promise<ByteStream_Done$Results>;
}
export declare class ByteStream_ExpectSize$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "size";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint64";
      };
    }];
  };
  get size(): bigint;
  set size(value: bigint);
  toString(): string;
}
export declare class ByteStream_ExpectSize$Results extends $.Struct {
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
export declare class ByteStream_ExpectSize$Results$Promise {
  pipeline: $.Pipeline<any, any, ByteStream_ExpectSize$Results>;
  constructor(pipeline: $.Pipeline<any, any, ByteStream_ExpectSize$Results>);
  promise(): Promise<ByteStream_ExpectSize$Results>;
}
export declare class ByteStream$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<ByteStream_Write$Params, StreamResult>,
    $.Method<ByteStream_Done$Params, ByteStream_Done$Results>,
    $.Method<ByteStream_ExpectSize$Params, ByteStream_ExpectSize$Results>
  ];
  /**
* Add bytes.
*
* It's safe to make overlapping calls to `write()`, since Cap'n Proto enforces E-Order and so
* the calls will be delivered in order. However, it is a good idea to limit how much data is
* in-flight at a time, so that it doesn't fill up buffers and block other traffic. On the other
* hand, having only one `write()` in flight at a time will not fully utilize the available
* bandwidth if the connection has any significant latency, so parallelizing a few `write()`s is
* a good idea.
*
* Similarly, the implementation of `ByteStream` can delay returning from `write()` as a way to
* hint to the caller that it should hold off on further writes.
*
*/
  write(paramsFunc?: (params: ByteStream_Write$Params) => void): StreamResult$Promise;
  /**
* Call after the last write to indicate that there is no more data. If the `ByteStream` is
* discarded without a call to `done()`, the callee must assume that an error occurred and that
* the data is incomplete.
*
* This will not return until all bytes are successfully written to their final destination.
* It will throw an exception if any error occurs, including if the total number of bytes written
* did not match `expectSize()`.
*
*/
  done(paramsFunc?: (params: ByteStream_Done$Params) => void): ByteStream_Done$Results$Promise;
  /**
* Optionally called to let the receiver know exactly how much data will be written. This should
* normally be called before the first write(), but if called later, `size` indicates how many
* more bytes to expect _after_ the call. It is an error by the caller if more or fewer bytes are
* actually written before `done()`; this also implies that all calls to `expectSize()` must be
* consistent. The caller will ignore any exceptions thrown from this method, therefore it
* is not necessary for the callee to actually implement it.
*
*/
  expectSize(paramsFunc?: (params: ByteStream_ExpectSize$Params) => void): ByteStream_ExpectSize$Results$Promise;
}
export interface ByteStream$Server$Target {
  write(params: ByteStream_Write$Params, results: StreamResult): Promise<void>;
  done(params: ByteStream_Done$Params, results: ByteStream_Done$Results): Promise<void>;
  expectSize(params: ByteStream_ExpectSize$Params, results: ByteStream_ExpectSize$Results): Promise<void>;
}
export declare class ByteStream$Server extends $.Server {
  readonly target: ByteStream$Server$Target;
  constructor(target: ByteStream$Server$Target);
  client(): ByteStream$Client;
}
/**
* Represents a destination for a stream of bytes. The bytes are ordered, but boundaries between
* messages are not semantically important.
*
* Streams are push-oriented (traditionally, "output streams") rather than pull-oriented ("input
* streams") because this most easily allows multiple packets to be in-flight at once while
* allowing flow control at either end. If we tried to design a pull-oriented stream, it would
* suffer from problems:
* * If we used a naive read() method that returns a simple data blob, you would need to make
*   multiple simultaneous calls to deal with network latency. However, those calls could
*   potentially return in the wrong order. Although you could restore order by keeping track of
*   the order in which the calls were made, this would be a lot of work, and most callers would
*   probably fail to do it.
* * We could instead have a read() method that returns a blob as well as a capability to read the
*   next blob. You would then make multiple calls using pipelining. Even in this case, though,
*   an unpredictable event loop could schedule a pipelined call's return before the parent call.
*   Moreover, the interface would be awkward to use and implement. E.g. what happens if you call
*   read() twice on the same capability?
*
*/
export declare class ByteStream extends $.Interface {
  static readonly Client: typeof ByteStream$Client;
  static readonly Server: typeof ByteStream$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<ByteStream_Write$Params, StreamResult>, $.Method<ByteStream_Done$Params, ByteStream_Done$Results>, $.Method<ByteStream_ExpectSize$Params, ByteStream_ExpectSize$Results>];
  };
  toString(): string;
}
export declare class Blob_GetSize$Params extends $.Struct {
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
export declare class Blob_GetSize$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "size";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint64";
      };
    }];
  };
  get size(): bigint;
  set size(value: bigint);
  toString(): string;
}
export declare class Blob_GetSize$Results$Promise {
  pipeline: $.Pipeline<any, any, Blob_GetSize$Results>;
  constructor(pipeline: $.Pipeline<any, any, Blob_GetSize$Results>);
  promise(): Promise<Blob_GetSize$Results>;
}
export declare class Blob_WriteTo$Params extends $.Struct {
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
        readonly typeId: 14796357185202807647n;
        readonly typeIdHex: "cd57387729cfe35f";
        readonly displayName: "ByteStream";
      };
    }, {
      readonly name: "startAtOffset";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint64";
      };
    }];
    defaultStartAtOffset: DataView<ArrayBufferLike>;
  };
  get stream(): ByteStream$Client;
  set stream(value: ByteStream$Client);
  get startAtOffset(): bigint;
  set startAtOffset(value: bigint);
  toString(): string;
}
export declare class Blob_WriteTo$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "handle";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 11021474510852342496n;
        readonly typeIdHex: "98f424ac606042e0";
        readonly displayName: "Handle";
      };
    }];
  };
  get handle(): Handle$Client;
  set handle(value: Handle$Client);
  toString(): string;
}
export declare class Blob_WriteTo$Results$Promise {
  pipeline: $.Pipeline<any, any, Blob_WriteTo$Results>;
  constructor(pipeline: $.Pipeline<any, any, Blob_WriteTo$Results>);
  getHandle(): Handle$Client;
  promise(): Promise<Blob_WriteTo$Results>;
}
export declare class Blob_GetSlice$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "offset";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint64";
      };
    }, {
      readonly name: "size";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "uint32";
      };
    }];
  };
  get offset(): bigint;
  set offset(value: bigint);
  get size(): number;
  set size(value: number);
  toString(): string;
}
export declare class Blob_GetSlice$Results extends $.Struct {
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
    }];
  };
  _adoptData(value: $.Orphan<$.Data>): void;
  _disownData(): $.Orphan<$.Data>;
  get data(): $.Data;
  _hasData(): boolean;
  _initData(length: number): $.Data;
  set data(value: $.Data);
  toString(): string;
}
export declare class Blob_GetSlice$Results$Promise {
  pipeline: $.Pipeline<any, any, Blob_GetSlice$Results>;
  constructor(pipeline: $.Pipeline<any, any, Blob_GetSlice$Results>);
  promise(): Promise<Blob_GetSlice$Results>;
}
export declare class Blob$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<Blob_GetSize$Params, Blob_GetSize$Results>,
    $.Method<Blob_WriteTo$Params, Blob_WriteTo$Results>,
    $.Method<Blob_GetSlice$Params, Blob_GetSlice$Results>
  ];
  /**
* Get the total size of the blob. May block if the blob is still being uploaded and the size is
* not yet known.
*
*/
  getSize(paramsFunc?: (params: Blob_GetSize$Params) => void): Blob_GetSize$Results$Promise;
  /**
* Write the contents of the blob to `stream`.
*
*/
  writeTo(paramsFunc?: (params: Blob_WriteTo$Params) => void): Blob_WriteTo$Results$Promise;
  /**
* Read a slice of the blob starting at the given offset. `size` cannot be greater than Cap'n
* Proto's limit of 2^29-1, and reasonable servers will likely impose far lower limits. If the
* slice would cross past the end of the blob, it is truncated. Otherwise, `data` is always
* exactly `size` bytes (though the caller should check for security purposes).
*
* One technique that makes a lot of sense is to start off by calling e.g. `getSlice(0, 65536)`.
* If the returned data is less than 65536 bytes then you know you got the whole blob, otherwise
* you may want to switch to `writeTo`.
*
*/
  getSlice(paramsFunc?: (params: Blob_GetSlice$Params) => void): Blob_GetSlice$Results$Promise;
}
export interface Blob$Server$Target {
  getSize(params: Blob_GetSize$Params, results: Blob_GetSize$Results): Promise<void>;
  writeTo(params: Blob_WriteTo$Params, results: Blob_WriteTo$Results): Promise<void>;
  getSlice(params: Blob_GetSlice$Params, results: Blob_GetSlice$Results): Promise<void>;
}
export declare class Blob$Server extends $.Server {
  readonly target: Blob$Server$Target;
  constructor(target: Blob$Server$Target);
  client(): Blob$Client;
}
/**
* Represents a large byte blob.
*
*/
export declare class Blob extends $.Interface {
  static readonly Client: typeof Blob$Client;
  static readonly Server: typeof Blob$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<Blob_GetSize$Params, Blob_GetSize$Results>, $.Method<Blob_WriteTo$Params, Blob_WriteTo$Results>, $.Method<Blob_GetSlice$Params, Blob_GetSlice$Results>];
  };
  toString(): string;
}
export declare class Assignable_Getter_Get$Params extends $.Struct {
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
export declare class Assignable_Getter_Get$Results extends $.Struct {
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
        readonly kind: "anyPointer";
      };
    }];
  };
  _adoptValue(value: $.Orphan<$.Pointer>): void;
  _disownValue(): $.Orphan<$.Pointer>;
  get value(): $.Pointer;
  _hasValue(): boolean;
  set value(value: $.Pointer);
  toString(): string;
}
export declare class Assignable_Getter_Get$Results$Promise {
  pipeline: $.Pipeline<any, any, Assignable_Getter_Get$Results>;
  constructor(pipeline: $.Pipeline<any, any, Assignable_Getter_Get$Results>);
  promise(): Promise<Assignable_Getter_Get$Results>;
}
export declare class Assignable_Getter_Subscribe$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "setter";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 15358798925504486703n;
        readonly typeIdHex: "d5256a3f93589d2f";
        readonly displayName: "Setter";
      };
    }];
  };
  get setter(): Assignable_Setter$Client;
  set setter(value: Assignable_Setter$Client);
  toString(): string;
}
export declare class Assignable_Getter_Subscribe$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "handle";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 11021474510852342496n;
        readonly typeIdHex: "98f424ac606042e0";
        readonly displayName: "Handle";
      };
    }];
  };
  get handle(): Handle$Client;
  set handle(value: Handle$Client);
  toString(): string;
}
export declare class Assignable_Getter_Subscribe$Results$Promise {
  pipeline: $.Pipeline<any, any, Assignable_Getter_Subscribe$Results>;
  constructor(pipeline: $.Pipeline<any, any, Assignable_Getter_Subscribe$Results>);
  getHandle(): Handle$Client;
  promise(): Promise<Assignable_Getter_Subscribe$Results>;
}
export declare class Assignable_Getter$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<Assignable_Getter_Get$Params, Assignable_Getter_Get$Results>,
    $.Method<Assignable_Getter_Subscribe$Params, Assignable_Getter_Subscribe$Results>
  ];
  get(paramsFunc?: (params: Assignable_Getter_Get$Params) => void): Assignable_Getter_Get$Results$Promise;
  /**
* Subscribe to updates. Calls the given setter any time the assignable's value changes.  Drop
* the returned handle to stop receiving updates. If `setter` is persistent, `handle` will also
* be persistent.
*
*/
  subscribe(paramsFunc?: (params: Assignable_Getter_Subscribe$Params) => void): Assignable_Getter_Subscribe$Results$Promise;
}
export interface Assignable_Getter$Server$Target {
  get(params: Assignable_Getter_Get$Params, results: Assignable_Getter_Get$Results): Promise<void>;
  subscribe(params: Assignable_Getter_Subscribe$Params, results: Assignable_Getter_Subscribe$Results): Promise<void>;
}
export declare class Assignable_Getter$Server extends $.Server {
  readonly target: Assignable_Getter$Server$Target;
  constructor(target: Assignable_Getter$Server$Target);
  client(): Assignable_Getter$Client;
}
export declare class Assignable_Getter extends $.Interface {
  static readonly Client: typeof Assignable_Getter$Client;
  static readonly Server: typeof Assignable_Getter$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<Assignable_Getter_Get$Params, Assignable_Getter_Get$Results>, $.Method<Assignable_Getter_Subscribe$Params, Assignable_Getter_Subscribe$Results>];
  };
  toString(): string;
}
export declare class Assignable_Setter_Set$Params extends $.Struct {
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
        readonly kind: "anyPointer";
      };
    }];
  };
  _adoptValue(value: $.Orphan<$.Pointer>): void;
  _disownValue(): $.Orphan<$.Pointer>;
  get value(): $.Pointer;
  _hasValue(): boolean;
  set value(value: $.Pointer);
  toString(): string;
}
export declare class Assignable_Setter_Set$Results extends $.Struct {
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
export declare class Assignable_Setter_Set$Results$Promise {
  pipeline: $.Pipeline<any, any, Assignable_Setter_Set$Results>;
  constructor(pipeline: $.Pipeline<any, any, Assignable_Setter_Set$Results>);
  promise(): Promise<Assignable_Setter_Set$Results>;
}
export declare class Assignable_Setter$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<Assignable_Setter_Set$Params, Assignable_Setter_Set$Results>
  ];
  set(paramsFunc?: (params: Assignable_Setter_Set$Params) => void): Assignable_Setter_Set$Results$Promise;
}
export interface Assignable_Setter$Server$Target {
  set(params: Assignable_Setter_Set$Params, results: Assignable_Setter_Set$Results): Promise<void>;
}
export declare class Assignable_Setter$Server extends $.Server {
  readonly target: Assignable_Setter$Server$Target;
  constructor(target: Assignable_Setter$Server$Target);
  client(): Assignable_Setter$Client;
}
export declare class Assignable_Setter extends $.Interface {
  static readonly Client: typeof Assignable_Setter$Client;
  static readonly Server: typeof Assignable_Setter$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<Assignable_Setter_Set$Params, Assignable_Setter_Set$Results>];
  };
  toString(): string;
}
export declare class Assignable_Get$Params extends $.Struct {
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
export declare class Assignable_Get$Results extends $.Struct {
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
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "setter";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 15358798925504486703n;
        readonly typeIdHex: "d5256a3f93589d2f";
        readonly displayName: "Setter";
      };
    }];
  };
  _adoptValue(value: $.Orphan<$.Pointer>): void;
  _disownValue(): $.Orphan<$.Pointer>;
  get value(): $.Pointer;
  _hasValue(): boolean;
  set value(value: $.Pointer);
  get setter(): Assignable_Setter$Client;
  set setter(value: Assignable_Setter$Client);
  toString(): string;
}
export declare class Assignable_Get$Results$Promise {
  pipeline: $.Pipeline<any, any, Assignable_Get$Results>;
  constructor(pipeline: $.Pipeline<any, any, Assignable_Get$Results>);
  getSetter(): Assignable_Setter$Client;
  promise(): Promise<Assignable_Get$Results>;
}
export declare class Assignable_AsGetter$Params extends $.Struct {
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
export declare class Assignable_AsGetter$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "getter";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 9291759819186127396n;
        readonly typeIdHex: "80f2f65360d64224";
        readonly displayName: "Getter";
      };
    }];
  };
  get getter(): Assignable_Getter$Client;
  set getter(value: Assignable_Getter$Client);
  toString(): string;
}
export declare class Assignable_AsGetter$Results$Promise {
  pipeline: $.Pipeline<any, any, Assignable_AsGetter$Results>;
  constructor(pipeline: $.Pipeline<any, any, Assignable_AsGetter$Results>);
  getGetter(): Assignable_Getter$Client;
  promise(): Promise<Assignable_AsGetter$Results>;
}
export declare class Assignable_AsSetter$Params extends $.Struct {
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
export declare class Assignable_AsSetter$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "setter";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 15358798925504486703n;
        readonly typeIdHex: "d5256a3f93589d2f";
        readonly displayName: "Setter";
      };
    }];
  };
  get setter(): Assignable_Setter$Client;
  set setter(value: Assignable_Setter$Client);
  toString(): string;
}
export declare class Assignable_AsSetter$Results$Promise {
  pipeline: $.Pipeline<any, any, Assignable_AsSetter$Results>;
  constructor(pipeline: $.Pipeline<any, any, Assignable_AsSetter$Results>);
  getSetter(): Assignable_Setter$Client;
  promise(): Promise<Assignable_AsSetter$Results>;
}
export declare class Assignable$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<Assignable_Get$Params, Assignable_Get$Results>,
    $.Method<Assignable_AsGetter$Params, Assignable_AsGetter$Results>,
    $.Method<Assignable_AsSetter$Params, Assignable_AsSetter$Results>
  ];
  /**
* The returned setter functions the same as you'd get from `asSetter()` except that it will
* become disconnected the next time the Assignable is set by someone else. Thus, you may use this
* to implement optimistic concurrency control.
*
*/
  get(paramsFunc?: (params: Assignable_Get$Params) => void): Assignable_Get$Results$Promise;
  /**
* Return a read-only capability for this assignable, co-hosted with the assignable itself for
* performance.  If the assignable is persistent, the getter is as well.
*
*/
  asGetter(paramsFunc?: (params: Assignable_AsGetter$Params) => void): Assignable_AsGetter$Results$Promise;
  /**
* Return a write-only capability for this assignable, co-hosted with the assignable itself for
* performance.  If the assignable is persistent, the setter is as well.
*
*/
  asSetter(paramsFunc?: (params: Assignable_AsSetter$Params) => void): Assignable_AsSetter$Results$Promise;
}
export interface Assignable$Server$Target {
  get(params: Assignable_Get$Params, results: Assignable_Get$Results): Promise<void>;
  asGetter(params: Assignable_AsGetter$Params, results: Assignable_AsGetter$Results): Promise<void>;
  asSetter(params: Assignable_AsSetter$Params, results: Assignable_AsSetter$Results): Promise<void>;
}
export declare class Assignable$Server extends $.Server {
  readonly target: Assignable$Server$Target;
  constructor(target: Assignable$Server$Target);
  client(): Assignable$Client;
}
/**
* An "assignable" -- a mutable memory cell. Supports subscribing to updates.
*
*/
export declare class Assignable extends $.Interface {
  static readonly Getter: typeof Assignable_Getter;
  static readonly Setter: typeof Assignable_Setter;
  static readonly Client: typeof Assignable$Client;
  static readonly Server: typeof Assignable$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<Assignable_Get$Params, Assignable_Get$Results>, $.Method<Assignable_AsGetter$Params, Assignable_AsGetter$Results>, $.Method<Assignable_AsSetter$Params, Assignable_AsSetter$Results>];
  };
  toString(): string;
}
export declare const StaticAsset_Protocol: {
  readonly HTTPS: 0;
  readonly HTTP: 1;
};
export type StaticAsset_Protocol = (typeof StaticAsset_Protocol)[keyof typeof StaticAsset_Protocol];
export declare class StaticAsset_GetUrl$Params extends $.Struct {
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
export declare class StaticAsset_GetUrl$Results extends $.Struct {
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
        readonly kind: "enum";
        readonly typeId: 10886400370240130105n;
        readonly typeIdHex: "9714437546d80c39";
        readonly displayName: "Protocol";
      };
    }, {
      readonly name: "hostPath";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  get protocol(): StaticAsset_Protocol;
  set protocol(value: StaticAsset_Protocol);
  get hostPath(): string;
  set hostPath(value: string);
  toString(): string;
}
export declare class StaticAsset_GetUrl$Results$Promise {
  pipeline: $.Pipeline<any, any, StaticAsset_GetUrl$Results>;
  constructor(pipeline: $.Pipeline<any, any, StaticAsset_GetUrl$Results>);
  promise(): Promise<StaticAsset_GetUrl$Results>;
}
export declare class StaticAsset$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<StaticAsset_GetUrl$Params, StaticAsset_GetUrl$Results>
  ];
  /**
* To reconstruct the full URL from the return value, concatenate: `protocol + "://" + hostPath`.
*
*/
  getUrl(paramsFunc?: (params: StaticAsset_GetUrl$Params) => void): StaticAsset_GetUrl$Results$Promise;
}
export interface StaticAsset$Server$Target {
  getUrl(params: StaticAsset_GetUrl$Params, results: StaticAsset_GetUrl$Results): Promise<void>;
}
export declare class StaticAsset$Server extends $.Server {
  readonly target: StaticAsset$Server$Target;
  constructor(target: StaticAsset$Server$Target);
  client(): StaticAsset$Client;
}
/**
* A file served by the Sandstorm frontend, suitable for embedding e.g. in <img> elements
* inside of a grain iframe.
*
*/
export declare class StaticAsset extends $.Interface {
  static readonly Protocol: {
    readonly HTTPS: 0;
    readonly HTTP: 1;
  };
  static readonly Client: typeof StaticAsset$Client;
  static readonly Server: typeof StaticAsset$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<StaticAsset_GetUrl$Params, StaticAsset_GetUrl$Results>];
  };
  toString(): string;
}
