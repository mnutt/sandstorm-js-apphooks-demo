import * as $ from "@mnutt/capnp-es";
import { ActivityEvent, ActivityTypeDef, NotificationDisplayInfo, OngoingNotification$Client } from "./activity.js";
import { Identity$Client, Profile, UserInfo } from "./identity.js";
import { PowerboxDescriptor, PowerboxDisplayInfo } from "./powerbox.js";
import { Assignable$Client, Assignable_Getter$Client, Handle$Client, LocalizedText, StaticAsset$Client } from "./util.js";
export declare const _capnpFileId = 14472621296451910474n;
export declare class SandstormApi_DeprecatedPublish$Params extends $.Struct {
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
export declare class SandstormApi_DeprecatedPublish$Results extends $.Struct {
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
export declare class SandstormApi_DeprecatedPublish$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_DeprecatedPublish$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_DeprecatedPublish$Results>);
  promise(): Promise<SandstormApi_DeprecatedPublish$Results>;
}
export declare class SandstormApi_DeprecatedRegisterAction$Params extends $.Struct {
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
export declare class SandstormApi_DeprecatedRegisterAction$Results extends $.Struct {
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
export declare class SandstormApi_DeprecatedRegisterAction$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_DeprecatedRegisterAction$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_DeprecatedRegisterAction$Results>);
  promise(): Promise<SandstormApi_DeprecatedRegisterAction$Results>;
}
export declare class SandstormApi_ShareCap$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "displayInfo";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 11913043602066058220n;
        readonly typeIdHex: "a553a209bee32bec";
        readonly displayName: "PowerboxDisplayInfo";
      };
    }];
  };
  _adoptCap(value: $.Orphan<$.Pointer>): void;
  _disownCap(): $.Orphan<$.Pointer>;
  get cap(): $.Pointer;
  _hasCap(): boolean;
  set cap(value: $.Pointer);
  _adoptDisplayInfo(value: $.Orphan<PowerboxDisplayInfo>): void;
  _disownDisplayInfo(): $.Orphan<PowerboxDisplayInfo>;
  get displayInfo(): PowerboxDisplayInfo;
  _hasDisplayInfo(): boolean;
  _initDisplayInfo(): PowerboxDisplayInfo;
  set displayInfo(value: PowerboxDisplayInfo);
  toString(): string;
}
export declare class SandstormApi_ShareCap$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "sharedCap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "link";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 13859019478925920979n;
        readonly typeIdHex: "c05520c9b0994ad3";
        readonly displayName: "SharingLink";
      };
    }];
  };
  _adoptSharedCap(value: $.Orphan<$.Pointer>): void;
  _disownSharedCap(): $.Orphan<$.Pointer>;
  get sharedCap(): $.Pointer;
  _hasSharedCap(): boolean;
  set sharedCap(value: $.Pointer);
  get link(): SharingLink$Client;
  set link(value: SharingLink$Client);
  toString(): string;
}
export declare class SandstormApi_ShareCap$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_ShareCap$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_ShareCap$Results>);
  getLink(): SharingLink$Client;
  promise(): Promise<SandstormApi_ShareCap$Results>;
}
export declare class SandstormApi_ShareView$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "view";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 15831515641881813735n;
        readonly typeIdHex: "dbb4d798ea67e2e7";
        readonly displayName: "UiView";
      };
    }];
  };
  get view(): UiView$Client;
  set view(value: UiView$Client);
  toString(): string;
}
export declare class SandstormApi_ShareView$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "sharedView";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 15831515641881813735n;
        readonly typeIdHex: "dbb4d798ea67e2e7";
        readonly displayName: "UiView";
      };
    }, {
      readonly name: "link";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 11887303401601761000n;
        readonly typeIdHex: "a4f82f764dc3fee8";
        readonly displayName: "ViewSharingLink";
      };
    }];
  };
  get sharedView(): UiView$Client;
  set sharedView(value: UiView$Client);
  get link(): ViewSharingLink$Client;
  set link(value: ViewSharingLink$Client);
  toString(): string;
}
export declare class SandstormApi_ShareView$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_ShareView$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_ShareView$Results>);
  getSharedView(): UiView$Client;
  getLink(): ViewSharingLink$Client;
  promise(): Promise<SandstormApi_ShareView$Results>;
}
export declare class SandstormApi_Restore$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "token";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "data";
      };
    }];
  };
  _adoptToken(value: $.Orphan<$.Data>): void;
  _disownToken(): $.Orphan<$.Data>;
  get token(): $.Data;
  _hasToken(): boolean;
  _initToken(length: number): $.Data;
  set token(value: $.Data);
  toString(): string;
}
export declare class SandstormApi_Restore$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }];
  };
  _adoptCap(value: $.Orphan<$.Pointer>): void;
  _disownCap(): $.Orphan<$.Pointer>;
  get cap(): $.Pointer;
  _hasCap(): boolean;
  set cap(value: $.Pointer);
  toString(): string;
}
export declare class SandstormApi_Restore$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_Restore$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_Restore$Results>);
  promise(): Promise<SandstormApi_Restore$Results>;
}
export declare class SandstormApi_Drop$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "token";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "data";
      };
    }];
  };
  _adoptToken(value: $.Orphan<$.Data>): void;
  _disownToken(): $.Orphan<$.Data>;
  get token(): $.Data;
  _hasToken(): boolean;
  _initToken(length: number): $.Data;
  set token(value: $.Data);
  toString(): string;
}
export declare class SandstormApi_Drop$Results extends $.Struct {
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
export declare class SandstormApi_Drop$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_Drop$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_Drop$Results>);
  promise(): Promise<SandstormApi_Drop$Results>;
}
export declare class SandstormApi_Deleted$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "ref";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }];
  };
  _adoptRef(value: $.Orphan<$.Pointer>): void;
  _disownRef(): $.Orphan<$.Pointer>;
  get ref(): $.Pointer;
  _hasRef(): boolean;
  set ref(value: $.Pointer);
  toString(): string;
}
export declare class SandstormApi_Deleted$Results extends $.Struct {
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
export declare class SandstormApi_Deleted$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_Deleted$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_Deleted$Results>);
  promise(): Promise<SandstormApi_Deleted$Results>;
}
export declare class SandstormApi_StayAwake$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "displayInfo";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 15256492163212834691n;
        readonly typeIdHex: "d3b9f2ca42d4f783";
        readonly displayName: "NotificationDisplayInfo";
      };
    }, {
      readonly name: "notification";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 18340097887067259085n;
        readonly typeIdHex: "fe851ddbb88940cd";
        readonly displayName: "OngoingNotification";
      };
    }];
  };
  _adoptDisplayInfo(value: $.Orphan<NotificationDisplayInfo>): void;
  _disownDisplayInfo(): $.Orphan<NotificationDisplayInfo>;
  get displayInfo(): NotificationDisplayInfo;
  _hasDisplayInfo(): boolean;
  _initDisplayInfo(): NotificationDisplayInfo;
  set displayInfo(value: NotificationDisplayInfo);
  get notification(): OngoingNotification$Client;
  set notification(value: OngoingNotification$Client);
  toString(): string;
}
export declare class SandstormApi_StayAwake$Results extends $.Struct {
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
export declare class SandstormApi_StayAwake$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_StayAwake$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_StayAwake$Results>);
  getHandle(): Handle$Client;
  promise(): Promise<SandstormApi_StayAwake$Results>;
}
export declare class SandstormApi_Save$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "label";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10042384445291094601n;
        readonly typeIdHex: "8b5db772377be249";
        readonly displayName: "LocalizedText";
      };
    }];
  };
  _adoptCap(value: $.Orphan<$.Pointer>): void;
  _disownCap(): $.Orphan<$.Pointer>;
  get cap(): $.Pointer;
  _hasCap(): boolean;
  set cap(value: $.Pointer);
  _adoptLabel(value: $.Orphan<LocalizedText>): void;
  _disownLabel(): $.Orphan<LocalizedText>;
  get label(): LocalizedText;
  _hasLabel(): boolean;
  _initLabel(): LocalizedText;
  set label(value: LocalizedText);
  toString(): string;
}
export declare class SandstormApi_Save$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "token";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "data";
      };
    }];
  };
  _adoptToken(value: $.Orphan<$.Data>): void;
  _disownToken(): $.Orphan<$.Data>;
  get token(): $.Data;
  _hasToken(): boolean;
  _initToken(length: number): $.Data;
  set token(value: $.Data);
  toString(): string;
}
export declare class SandstormApi_Save$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_Save$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_Save$Results>);
  promise(): Promise<SandstormApi_Save$Results>;
}
export declare class SandstormApi_BackgroundActivity$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "event";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 12087862518845566027n;
        readonly typeIdHex: "a7c0b6eaa98c6c4b";
        readonly displayName: "ActivityEvent";
      };
    }];
  };
  _adoptEvent(value: $.Orphan<ActivityEvent>): void;
  _disownEvent(): $.Orphan<ActivityEvent>;
  get event(): ActivityEvent;
  _hasEvent(): boolean;
  _initEvent(): ActivityEvent;
  set event(value: ActivityEvent);
  toString(): string;
}
export declare class SandstormApi_BackgroundActivity$Results extends $.Struct {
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
export declare class SandstormApi_BackgroundActivity$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_BackgroundActivity$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_BackgroundActivity$Results>);
  promise(): Promise<SandstormApi_BackgroundActivity$Results>;
}
export declare class SandstormApi_GetIdentityId$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "identity";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 13872380404802116888n;
        readonly typeIdHex: "c084987aa951dd18";
        readonly displayName: "Identity";
      };
    }];
  };
  get identity(): Identity$Client;
  set identity(value: Identity$Client);
  toString(): string;
}
export declare class SandstormApi_GetIdentityId$Results extends $.Struct {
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
        readonly kind: "data";
      };
    }];
  };
  _adoptId(value: $.Orphan<$.Data>): void;
  _disownId(): $.Orphan<$.Data>;
  get id(): $.Data;
  _hasId(): boolean;
  _initId(length: number): $.Data;
  set id(value: $.Data);
  toString(): string;
}
export declare class SandstormApi_GetIdentityId$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_GetIdentityId$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_GetIdentityId$Results>);
  promise(): Promise<SandstormApi_GetIdentityId$Results>;
}
export declare class ScheduledJob_Callback_Run$Params extends $.Struct {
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
export declare class ScheduledJob_Callback_Run$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cancelFutureRuns";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }];
    defaultCancelFutureRuns: DataView<ArrayBufferLike>;
  };
  get cancelFutureRuns(): boolean;
  set cancelFutureRuns(value: boolean);
  toString(): string;
}
export declare class ScheduledJob_Callback_Run$Results$Promise {
  pipeline: $.Pipeline<any, any, ScheduledJob_Callback_Run$Results>;
  constructor(pipeline: $.Pipeline<any, any, ScheduledJob_Callback_Run$Results>);
  promise(): Promise<ScheduledJob_Callback_Run$Results>;
}
export declare class ScheduledJob_Callback$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<ScheduledJob_Callback_Run$Params, ScheduledJob_Callback_Run$Results>
  ];
  /**
* Run the job. If the return value has `cancelFutureRuns = true` and this is a periodic job,
* the job will be cancelled and will not be run again.
*
*/
  run(paramsFunc?: (params: ScheduledJob_Callback_Run$Params) => void): ScheduledJob_Callback_Run$Results$Promise;
}
export interface ScheduledJob_Callback$Server$Target {
  run(params: ScheduledJob_Callback_Run$Params, results: ScheduledJob_Callback_Run$Results): Promise<void>;
}
export declare class ScheduledJob_Callback$Server extends $.Server {
  readonly target: ScheduledJob_Callback$Server$Target;
  constructor(target: ScheduledJob_Callback$Server$Target);
  client(): ScheduledJob_Callback$Client;
}
export declare class ScheduledJob_Callback extends $.Interface {
  static readonly Client: typeof ScheduledJob_Callback$Client;
  static readonly Server: typeof ScheduledJob_Callback$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<ScheduledJob_Callback_Run$Params, ScheduledJob_Callback_Run$Results>];
  };
  toString(): string;
}
/**
* Run the job exactly once.
*
*/
export declare class ScheduledJob_Schedule_OneShot extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "when";
      readonly codeOrder: 0;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "int64";
      };
    }, {
      readonly name: "slack";
      readonly codeOrder: 1;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "uint64";
      };
    }];
  };
  /**
* The time at which the job should be run.
*
*/
  get when(): bigint;
  set when(value: bigint);
  /**
* In order to improve resource utilization, Sandstorm prefers imprecise
* scheduling -- this allows it to choose a time of low activity to invoke
* the callback. The `slack` field tells Sandstorm how much freedom it
* has -- it may schedule the task any time between `when` and `when +
* slack`. A value of zero for `slack` is special: it is equivalent to
* 1/8th of the difference between now and `when` -- this sets the window
* adaptively, such that the further in the future the event is scheduled,
* the more slack it has. You must explicitly set a non-zero value if you
* need better precision. Additionally, the value must be greater than
* `minimumSchedulingSlack`, or an exception will be thrown. If you need
* better precision than this, you should schedule a callback for slightly
* before the target time, then countdown the remaining time in-process.
*
*/
  get slack(): bigint;
  set slack(value: bigint);
  toString(): string;
}
export declare const ScheduledJob_Schedule_Which: {
  /**
* Run the job exactly once.
*
*/
  readonly ONE_SHOT: 0;
  /**
* Run the job on a regular interval.
*
* In order to improve resource utilization, Sandstorm prefers imprecise
* scheduling -- this allows it to choose a time of low activity to
* invoke the callback. Therefore, Sandstorm guarantees that the callback
* will be called once per scheduling period, but does not make any guarantees
* about exactly when in that period the call will occur. If you need more
* precise scheduling, you will need to use `oneShot`, and schedule the next
* occurance from the callback itself, before returning.
*
*/
  readonly PERIODIC: 1;
};
export type ScheduledJob_Schedule_Which = (typeof ScheduledJob_Schedule_Which)[keyof typeof ScheduledJob_Schedule_Which];
/**
* The actual schedule of the job.
*
*/
export declare class ScheduledJob_Schedule extends $.Struct {
  static readonly ONE_SHOT: 0;
  static readonly PERIODIC: 1;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "oneShot";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly discriminantValue: 0;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 10118521642800996900n;
        readonly typeIdHex: "8c6c35d2eb416224";
        readonly displayName: "oneShot";
      };
    }, {
      readonly name: "periodic";
      readonly codeOrder: 1;
      readonly ordinal: 4;
      readonly discriminantValue: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "enum";
        readonly typeId: 9545559174261653661n;
        readonly typeIdHex: "8478a37e9456409d";
        readonly displayName: "SchedulingPeriod";
      };
    }];
  };
  /**
* Run the job exactly once.
*
*/
  get oneShot(): ScheduledJob_Schedule_OneShot;
  _initOneShot(): ScheduledJob_Schedule_OneShot;
  get _isOneShot(): boolean;
  set oneShot(_: true);
  /**
* Run the job on a regular interval.
*
* In order to improve resource utilization, Sandstorm prefers imprecise
* scheduling -- this allows it to choose a time of low activity to
* invoke the callback. Therefore, Sandstorm guarantees that the callback
* will be called once per scheduling period, but does not make any guarantees
* about exactly when in that period the call will occur. If you need more
* precise scheduling, you will need to use `oneShot`, and schedule the next
* occurance from the callback itself, before returning.
*
*/
  get periodic(): SchedulingPeriod;
  get _isPeriodic(): boolean;
  set periodic(value: SchedulingPeriod);
  toString(): string;
  which(): ScheduledJob_Schedule_Which;
}
/**
* A job to be scheduled by `SandstormApi.schedule()`.
*
*/
export declare class ScheduledJob extends $.Struct {
  static readonly Callback: typeof ScheduledJob_Callback;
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
        readonly kind: "struct";
        readonly typeId: 10042384445291094601n;
        readonly typeIdHex: "8b5db772377be249";
        readonly displayName: "LocalizedText";
      };
    }, {
      readonly name: "callback";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 12349321895680376337n;
        readonly typeIdHex: "ab619ad5a8fb7e11";
        readonly displayName: "Callback";
      };
    }, {
      readonly name: "schedule";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 13558209314212932993n;
        readonly typeIdHex: "bc286f896c0ded81";
        readonly displayName: "schedule";
      };
    }];
  };
  _adoptName(value: $.Orphan<LocalizedText>): void;
  _disownName(): $.Orphan<LocalizedText>;
  /**
* A name for the job. This will be used to describe the job to the user.
*
*/
  get name(): LocalizedText;
  _hasName(): boolean;
  _initName(): LocalizedText;
  set name(value: LocalizedText);
  /**
* A callback to actually execute when it is time to run the job.
*
* In addition to implementing the `Callback` interface below, this must also
* implement `AppPersistent`. When a request to schedule the job is made, Sandstorm
* will `save()` the callback, and then later `restore()` it when it is time to
* run the job. See `AppPersistent` for more details on how this works.
*
* Note that, in some circumstances, the app may need to save some information
* locally to recognize the task. There is a possibility that between scheduling
* the job and actually saving the information, The app may be killed, the server
* may crash, or some other failure may occur that prevents the app from saving
* the information. We recommend dealing with this in one of the following ways:
*
* - Where possible, save all needed information in the `objectId` returned
*   by `AppPersistent.save()`; this avoids the race condition entirely.
* - Otherwise, in your implementation of `MainView.restore()`, if you are asked
*   to restore a callback you don't recognize, return a dummy callback that does
*   nothing, and returns `cancelFutureRuns = true`. This will cause Sandstorm to
*   cancel and delete the unknown job.
*
* When the callback is called, Sandstorm will avoid killing the grain until the callback returns.
* If the callback throws a "disconnected" exception, or if Sandstorm is forced to kill the
* grain for some reason, the callback will be retried. After a limited number of failed retries,
* Sandstorm may alert the owner to a problem and stop retrying.
*
*/
  get callback(): ScheduledJob_Callback$Client;
  set callback(value: ScheduledJob_Callback$Client);
  /**
* The actual schedule of the job.
*
*/
  get schedule(): ScheduledJob_Schedule;
  _initSchedule(): ScheduledJob_Schedule;
  toString(): string;
}
export declare class SandstormApi_Schedule$Results extends $.Struct {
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
export declare class SandstormApi_Schedule$Results$Promise {
  pipeline: $.Pipeline<any, any, SandstormApi_Schedule$Results>;
  constructor(pipeline: $.Pipeline<any, any, SandstormApi_Schedule$Results>);
  promise(): Promise<SandstormApi_Schedule$Results>;
}
export declare class SandstormApi$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<SandstormApi_DeprecatedPublish$Params, SandstormApi_DeprecatedPublish$Results>,
    $.Method<SandstormApi_DeprecatedRegisterAction$Params, SandstormApi_DeprecatedRegisterAction$Results>,
    $.Method<SandstormApi_ShareCap$Params, SandstormApi_ShareCap$Results>,
    $.Method<SandstormApi_ShareView$Params, SandstormApi_ShareView$Results>,
    $.Method<SandstormApi_Restore$Params, SandstormApi_Restore$Results>,
    $.Method<SandstormApi_Drop$Params, SandstormApi_Drop$Results>,
    $.Method<SandstormApi_Deleted$Params, SandstormApi_Deleted$Results>,
    $.Method<SandstormApi_StayAwake$Params, SandstormApi_StayAwake$Results>,
    $.Method<SandstormApi_Save$Params, SandstormApi_Save$Results>,
    $.Method<SandstormApi_BackgroundActivity$Params, SandstormApi_BackgroundActivity$Results>,
    $.Method<SandstormApi_GetIdentityId$Params, SandstormApi_GetIdentityId$Results>,
    $.Method<ScheduledJob, SandstormApi_Schedule$Results>
  ];
  deprecatedPublish(paramsFunc?: (params: SandstormApi_DeprecatedPublish$Params) => void): SandstormApi_DeprecatedPublish$Results$Promise;
  /**
* These powerbox-related methods were never implemented. Eventually it was decided that they
* specified the wrong model.
*
*/
  deprecatedRegisterAction(paramsFunc?: (params: SandstormApi_DeprecatedRegisterAction$Params) => void): SandstormApi_DeprecatedRegisterAction$Results$Promise;
  /**
* Share a capability, so that it may safely be sent to another user.  `sharedCap` is a wrapper
* (membrane) around `cap` which can have a petname assigned and can be revoked via `link`.  The
* share is automatically revoked if `link` is discarded.  If `cap` is persistable, then both
* `sharedCap` and `link` also are.
*
* This method is intended to be used by programs that actually implement a communications link
* over which a capability could be sent from one user to another.  For example, a chat app would
* use this to prepare a capability to be embedded into a message.  In these cases, capabilities
* may be shared without going through the system sharing UI, and therefore the application must
* set up the sharing link itself.
*
* In general, you should NOT call this on a capability that you will then pass to
* `SessionContext.offer()`.
*
*/
  shareCap(paramsFunc?: (params: SandstormApi_ShareCap$Params) => void): SandstormApi_ShareCap$Results$Promise;
  /**
* Like `shareCap` but with extra options for sharing a UiView, such as setting a role and
* permissions.
*
*/
  shareView(paramsFunc?: (params: SandstormApi_ShareView$Params) => void): SandstormApi_ShareView$Results$Promise;
  /**
* Given a token previously returned by `save()`, get the capability it pointed to. The returned
* capability should implement the same interfaces as the one you saved originally, so you can
* downcast it as appropriate.
*
*/
  restore(paramsFunc?: (params: SandstormApi_Restore$Params) => void): SandstormApi_Restore$Results$Promise;
  /**
* Deletes the token and frees any resources being held with it. Once drop()ed, you can no longer
* restore() the token. This call is idempotent: it is not an error to `drop()` a token that has
* already been dropped.
*
*/
  drop(paramsFunc?: (params: SandstormApi_Drop$Params) => void): SandstormApi_Drop$Results$Promise;
  /**
* Notifies the supervisor that an object hosted by this application has been deleted, and
* therefore all references to it may as well be dropped. This affects *incoming* references,
* whereas `drop()` affects *outgoing*.
*
*/
  deleted(paramsFunc?: (params: SandstormApi_Deleted$Params) => void): SandstormApi_Deleted$Results$Promise;
  /**
* Requests that the app be allowed to continue running in the background, even if no user has it
* open in their browser. An ongoing notification is delivered to the user who owns the grain to
* let them know of this. The user may cancel the notification, in which case the app will no
* longer be kept awake. If not canceled, the app remains awake at least until it drops `handle`.
*
* Unlike other ongoing notifications, `notification` in this case need not be persistent (since
* the whole point is to prevent the app from restarting), and `handle` is not persistent.
*
* WARNING: A machine failure or similar situation can still cause the app to shut down at any
*   time. Currently, the app will NOT be restarted after such a failure.
*
* TODO(someday): We could make `handle` be persistent. If the app persists it -- and if
*   `notification` is persistent -- we would automatically restart the app after an unexpected
*   failure.
*
*/
  stayAwake(paramsFunc?: (params: SandstormApi_StayAwake$Params) => void): SandstormApi_StayAwake$Results$Promise;
  /**
* Saves a persistent capability and returns a token which can be used to restore it later
* (including in a future run of the app) via `restore()` (below). Not all capabilities can be
* saved -- check the documentation for the capability you are using to see if it is described as
* "persistent".
*
* The grain owner will be able to inspect saved capabilities via the UI. `label` will be shown
* there and should briefly describe what this capability is used for.
*
* To see how to make your own app's objects persistent, see the `AppPersistent` interface defined
* later in this file. Note that it's perfectly valid to pass your app's own capabilities to
* `save()`, if they are persistent in this way.
*
* (Under the hood, `SandstormApi.save()` calls the capability's `AppPersistent.save()` method,
* then stores the result in a table indexed by the new randomly-generated token. The app CANNOT
* call `AppPersistent.save()` on external capabilities itself; such calls will be blocked by the
* supervisor (and the result would be useless to you anyway, because you have no way to restore
* it). You must use `SandstormApi.save()` so that saved capabilities can be inspected by the
* user.)
*
*/
  save(paramsFunc?: (params: SandstormApi_Save$Params) => void): SandstormApi_Save$Results$Promise;
  /**
* Post an activity event to the grain's activity log that was *not* initiated by any particular
* user. For activity that should be attributed to a user, use SessionContext.activity().
*
*/
  backgroundActivity(paramsFunc?: (params: SandstormApi_BackgroundActivity$Params) => void): SandstormApi_BackgroundActivity$Results$Promise;
  /**
* Gets the ID of the identity, as it would appear in UserInfo.identityId.
*
* This method is here on `SandstormApi` rather than on `Identity` in order to ease a possible
* future transition to a model where identity IDs are not globally stable and each grain has a
* separate (possibly incompatible) map from identity ID to account ID.
*
*/
  getIdentityId(paramsFunc?: (params: SandstormApi_GetIdentityId$Params) => void): SandstormApi_GetIdentityId$Results$Promise;
  /**
* Schedule a callback to be executed in the future.
*
* The job may be scheduled to execute once at a specific time, or periodically. See
* `ScheduledJob` for more information.
*
* When this method returns, the job will have been scheduled.
*
*/
  schedule(paramsFunc?: (params: ScheduledJob) => void): SandstormApi_Schedule$Results$Promise;
}
export interface SandstormApi$Server$Target {
  deprecatedPublish(params: SandstormApi_DeprecatedPublish$Params, results: SandstormApi_DeprecatedPublish$Results): Promise<void>;
  deprecatedRegisterAction(params: SandstormApi_DeprecatedRegisterAction$Params, results: SandstormApi_DeprecatedRegisterAction$Results): Promise<void>;
  shareCap(params: SandstormApi_ShareCap$Params, results: SandstormApi_ShareCap$Results): Promise<void>;
  shareView(params: SandstormApi_ShareView$Params, results: SandstormApi_ShareView$Results): Promise<void>;
  restore(params: SandstormApi_Restore$Params, results: SandstormApi_Restore$Results): Promise<void>;
  drop(params: SandstormApi_Drop$Params, results: SandstormApi_Drop$Results): Promise<void>;
  deleted(params: SandstormApi_Deleted$Params, results: SandstormApi_Deleted$Results): Promise<void>;
  stayAwake(params: SandstormApi_StayAwake$Params, results: SandstormApi_StayAwake$Results): Promise<void>;
  save(params: SandstormApi_Save$Params, results: SandstormApi_Save$Results): Promise<void>;
  backgroundActivity(params: SandstormApi_BackgroundActivity$Params, results: SandstormApi_BackgroundActivity$Results): Promise<void>;
  getIdentityId(params: SandstormApi_GetIdentityId$Params, results: SandstormApi_GetIdentityId$Results): Promise<void>;
  schedule(params: ScheduledJob, results: SandstormApi_Schedule$Results): Promise<void>;
}
export declare class SandstormApi$Server extends $.Server {
  readonly target: SandstormApi$Server$Target;
  constructor(target: SandstormApi$Server$Target);
  client(): SandstormApi$Client;
}
/**
* The Sandstorm platform API, exposed as the default capability over the two-way RPC connection
* formed with the application instance.  This object specifically represents the supervisor
* for this application instance -- two different application instances (grains) never share a
* supervisor.
*
* `AppObjectId` is the format in which the application identifies its persistent objects which
* can be saved from the outside; see `AppPersistent`, below.
*
*/
export declare class SandstormApi extends $.Interface {
  static readonly Client: typeof SandstormApi$Client;
  static readonly Server: typeof SandstormApi$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<SandstormApi_DeprecatedPublish$Params, SandstormApi_DeprecatedPublish$Results>, $.Method<SandstormApi_DeprecatedRegisterAction$Params, SandstormApi_DeprecatedRegisterAction$Results>, $.Method<SandstormApi_ShareCap$Params, SandstormApi_ShareCap$Results>, $.Method<SandstormApi_ShareView$Params, SandstormApi_ShareView$Results>, $.Method<SandstormApi_Restore$Params, SandstormApi_Restore$Results>, $.Method<SandstormApi_Drop$Params, SandstormApi_Drop$Results>, $.Method<SandstormApi_Deleted$Params, SandstormApi_Deleted$Results>, $.Method<SandstormApi_StayAwake$Params, SandstormApi_StayAwake$Results>, $.Method<SandstormApi_Save$Params, SandstormApi_Save$Results>, $.Method<SandstormApi_BackgroundActivity$Params, SandstormApi_BackgroundActivity$Results>, $.Method<SandstormApi_GetIdentityId$Params, SandstormApi_GetIdentityId$Results>, $.Method<ScheduledJob, SandstormApi_Schedule$Results>];
  };
  toString(): string;
}
export declare const SchedulingPeriod: {
  readonly ANNUALLY: 3;
  readonly MONTHLY: 2;
  readonly WEEKLY: 4;
  readonly DAILY: 1;
  readonly HOURLY: 0;
};
export type SchedulingPeriod = (typeof SchedulingPeriod)[keyof typeof SchedulingPeriod];
export declare class UiView_ViewInfo extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "permissions";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 17385202866813786875n;
          readonly typeIdHex: "f144a5e58889dafb";
          readonly displayName: "PermissionDef";
        };
      };
    }, {
      readonly name: "roles";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 14645548091972050010n;
          readonly typeIdHex: "cb3f7064eae4dc5a";
          readonly displayName: "RoleDef";
        };
      };
    }, {
      readonly name: "deniedPermissions";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "bool";
        };
      };
    }, {
      readonly name: "matchRequests";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 17135932303139609688n;
          readonly typeIdHex: "edcf0fa3bfc71c58";
          readonly displayName: "PowerboxDescriptor";
        };
      };
    }, {
      readonly name: "matchOffers";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 4;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 17135932303139609688n;
          readonly typeIdHex: "edcf0fa3bfc71c58";
          readonly displayName: "PowerboxDescriptor";
        };
      };
    }, {
      readonly name: "appTitle";
      readonly codeOrder: 5;
      readonly ordinal: 5;
      readonly kind: "slot";
      readonly offset: 5;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10042384445291094601n;
        readonly typeIdHex: "8b5db772377be249";
        readonly displayName: "LocalizedText";
      };
    }, {
      readonly name: "grainIcon";
      readonly codeOrder: 6;
      readonly ordinal: 6;
      readonly kind: "slot";
      readonly offset: 6;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 18067138105657893439n;
        readonly typeIdHex: "fabb5e621fa9a23f";
        readonly displayName: "StaticAsset";
      };
    }, {
      readonly name: "eventTypes";
      readonly codeOrder: 7;
      readonly ordinal: 7;
      readonly kind: "slot";
      readonly offset: 7;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 16589253365570509355n;
          readonly typeIdHex: "e638de0ad7c89a2b";
          readonly displayName: "ActivityTypeDef";
        };
      };
    }];
  };
  static _Permissions: $.ListCtor<PermissionDef>;
  static _Roles: $.ListCtor<RoleDef>;
  static _MatchRequests: $.ListCtor<PowerboxDescriptor>;
  static _MatchOffers: $.ListCtor<PowerboxDescriptor>;
  static _EventTypes: $.ListCtor<ActivityTypeDef>;
  _adoptPermissions(value: $.Orphan<$.List<PermissionDef>>): void;
  _disownPermissions(): $.Orphan<$.List<PermissionDef>>;
  /**
* List of permission bits which apply to this view.  Permissions typically include things like
* "read" and "write".  When sharing a view, the sending user may select a set of permissions to
* grant to the receiving user, and may modify this set later on.  When a new user interface
* session is initiated, the platform indicates which permissions the user currently has.
*
* The grain's owner always has all permissions.
*
* It is important that new versions of the app only add new permissions, never remove existing
* ones, since permission IDs are indexes into the list and persist through upgrades.
*
* In a true capability system, permissions would normally be implemented by wrapping the main
* view in filters that prohibit disallowed actions.  For example, to give a user read-only
* access to a grain, you might wrap its UiView in a wrapper that checks all incoming requests
* and disallows the ones that would modify the content.  However, this approach does not work
* terribly well for UiView for a few reasons:
*
* - For complex UIs, HTTP is often the wrong level of abstraction for this kind of filtering.
*   It _may_ work for modern apps that push all UI logic into static client-side Javascript and
*   only serve RPCs over dynamic HTTP, but it won't work well for many legacy apps, and we want
*   to be able to port some of those apps to Sandstorm.
*
* - If a UiView is reshared several times, each time adding a new filtering wrapper, then
*   requests could get slow as they have to pass through all the separate filters.  This would
*   be especially bad if some of the filters live in other grains, as those grains would have
*   to spin up whenever the resulting view is used.
*
* - Compared to computers, humans are relatively less likely to be vulnerable to confused
*   deputy attacks and relatively more likely to be confused by the concept of having multiple
*   capabilities to the same object that provide different access levels.  For example, say
*   Alice and Bob both share the same document to Carol, but Alice only grants read access
*   while Bob gives read/write.  Carol should only see one instance of the document in her
*   grain list and she should see the read/write interface when she opens it.  But this instance
*   isn't simply the one she got from Bob -- if Bob revokes his share but Alice continues to
*   share read rights, Carol should now see the read-only interface when she opens the same
*   grain.
*
* To solve all three problems, we have permission bits that are processed when creating a new
* session.  Instead of filtering individual requests, wrappers of UiView only need to filter
* calls to `newSession()` in order to restrict the permission set as appropriate.  Once a
* session is thus created, it represents a direct link to the target grain.  Also, the platform
* can implement special handling of sharing and permission bits that allow it to recognize when
* two UiViews are really the same view with different permissions applied, and can then combine
* them in the UI as appropriate.
*
* Implementation-wise, in addition to the permissions enumerated here, there is an additional
* "is human" pseudopermission provided by the Sandstorm platform, which is invisible to apps,
* but affects how UiView capabilities may be used.  In particular, all users are said to possess
* the "is human" pseudopermission, whereas all other ApiTokenOwners do not, and by default, the
* privilege is not passed on.  All method calls on UiView require that the caller have the "is
* human" permission.  In practical terms, this means that grains can pass around UiView
* capabilities, but only users can actually use them to open sessions.
*
* It is actually entirely possible to implement a traditional filtering membrane around a
* UiView, perhaps to implement a kind of access that can't be expressed using the permission
* bits defined by the app.  But doing so will be awkward, slow, and confusing for all the
* reasons listed above.
*
*/
  get permissions(): $.List<PermissionDef>;
  _hasPermissions(): boolean;
  _initPermissions(length: number): $.List<PermissionDef>;
  set permissions(value: $.List<PermissionDef>);
  _adoptRoles(value: $.Orphan<$.List<RoleDef>>): void;
  _disownRoles(): $.Orphan<$.List<RoleDef>>;
  /**
* Choosing individual permissions is not very intuitive for most users.  Therefore, the sharing
* interface prefers to offer the user a list of "roles" to assign to each recipient.  For
* example, a document might have roles like "editor" and "viewer".  Each role corresponds to
* some list of permissions.  The application may define a set of roles to offer via this list.
*
* In addition to the roles in this list, the sharing interface will always offer a "full access"
* or "same as me" option.  So, it only makes sense to define roles that represent less than
* "full access", and leaving the role list entirely empty is reasonable if there are no such
* restrictions to offer.
*
* It is important that new versions of the app only add new roles, never remove existing ones,
* since role IDs are indexes into the list and persist through upgrades.
*
*/
  get roles(): $.List<RoleDef>;
  _hasRoles(): boolean;
  _initRoles(length: number): $.List<RoleDef>;
  set roles(value: $.List<RoleDef>);
  _adoptDeniedPermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownDeniedPermissions(): $.Orphan<$.List<boolean>>;
  /**
* Set of permissions which will be removed from the permission set when creating a new session
* though this object.  This set should be empty for the grain's main UiView, but when that view
* is shared with less than full access, recipients will get a proxy UiView which has a non-empty
* `deniedPermissions` set.
*
* It is not the caller's responsibility to enforce this set.  It is provided mainly so that the
* sharing UI can avoid offering options to the user that don't make sense.  For instance, if
* Alice has read-only access to a document and wishes to share the document to Bob, the sharing
* UI should not offer Alice the ability to share write access, because she doesn't have it in
* the first place.  The sharing UI figures out what Alice has by examining `deniedPermissions`.
*
*/
  get deniedPermissions(): $.List<boolean>;
  _hasDeniedPermissions(): boolean;
  _initDeniedPermissions(length: number): $.List<boolean>;
  set deniedPermissions(value: $.List<boolean>);
  _adoptMatchRequests(value: $.Orphan<$.List<PowerboxDescriptor>>): void;
  _disownMatchRequests(): $.Orphan<$.List<PowerboxDescriptor>>;
  /**
* Indicates what kinds of powerbox requests this grain may be able to fulfill. If the grain
* is chosen by the user during a powerbox request, then `newRequestSession()` will be called
* to set up the embedded UI session.
*
*/
  get matchRequests(): $.List<PowerboxDescriptor>;
  _hasMatchRequests(): boolean;
  _initMatchRequests(length: number): $.List<PowerboxDescriptor>;
  set matchRequests(value: $.List<PowerboxDescriptor>);
  _adoptMatchOffers(value: $.Orphan<$.List<PowerboxDescriptor>>): void;
  _disownMatchOffers(): $.Orphan<$.List<PowerboxDescriptor>>;
  /**
* Indicates what kinds of powerbox offers this grain is interested in accepting. If the grain
* is chosen by the user during a powerbox offer, then `newOfferSession()` will be called
* to start a session around this.
*
*/
  get matchOffers(): $.List<PowerboxDescriptor>;
  _hasMatchOffers(): boolean;
  _initMatchOffers(length: number): $.List<PowerboxDescriptor>;
  set matchOffers(value: $.List<PowerboxDescriptor>);
  _adoptAppTitle(value: $.Orphan<LocalizedText>): void;
  _disownAppTitle(): $.Orphan<LocalizedText>;
  /**
* Title for the app of which this grain is an instance.
*
*/
  get appTitle(): LocalizedText;
  _hasAppTitle(): boolean;
  _initAppTitle(): LocalizedText;
  set appTitle(value: LocalizedText);
  /**
* Icon for the app of which this grain is an instance, suitable for display in a grain list.
*
*/
  get grainIcon(): StaticAsset$Client;
  set grainIcon(value: StaticAsset$Client);
  _adoptEventTypes(value: $.Orphan<$.List<ActivityTypeDef>>): void;
  _disownEventTypes(): $.Orphan<$.List<ActivityTypeDef>>;
  /**
* Definitions of activity event types generated by this grain. Each activity event is tagged
* with one of these types. Typed events potentially allow for advanced filtering options and
* compact activity summaries.
*
*/
  get eventTypes(): $.List<ActivityTypeDef>;
  _hasEventTypes(): boolean;
  _initEventTypes(length: number): $.List<ActivityTypeDef>;
  set eventTypes(value: $.List<ActivityTypeDef>);
  toString(): string;
}
/**
* Tag to be used in a `PowerboxDescriptor` to describe a `UiView`.
*
*/
export declare class UiView_PowerboxTag extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "title";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  /**
* The title of the `UiView` as chosen by the introducer identity.
*
*/
  get title(): string;
  set title(value: string);
  toString(): string;
}
export declare class UiView_GetViewInfo$Params extends $.Struct {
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
export declare class UiView_ViewInfo$Promise {
  pipeline: $.Pipeline<any, any, UiView_ViewInfo>;
  constructor(pipeline: $.Pipeline<any, any, UiView_ViewInfo>);
  getGrainIcon(): StaticAsset$Client;
  promise(): Promise<UiView_ViewInfo>;
}
export declare class UiView_NewSession$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "userInfo";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10716827615741415891n;
        readonly typeIdHex: "94b9d1efb35d11d3";
        readonly displayName: "UserInfo";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 13780522404615025462n;
        readonly typeIdHex: "bf3e401d5a63f336";
        readonly displayName: "SessionContext";
      };
    }, {
      readonly name: "sessionType";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint64";
      };
    }, {
      readonly name: "sessionParams";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "tabId";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "data";
      };
    }];
  };
  _adoptUserInfo(value: $.Orphan<UserInfo>): void;
  _disownUserInfo(): $.Orphan<UserInfo>;
  get userInfo(): UserInfo;
  _hasUserInfo(): boolean;
  _initUserInfo(): UserInfo;
  set userInfo(value: UserInfo);
  get context(): SessionContext$Client;
  set context(value: SessionContext$Client);
  get sessionType(): bigint;
  set sessionType(value: bigint);
  _adoptSessionParams(value: $.Orphan<$.Pointer>): void;
  _disownSessionParams(): $.Orphan<$.Pointer>;
  get sessionParams(): $.Pointer;
  _hasSessionParams(): boolean;
  set sessionParams(value: $.Pointer);
  _adoptTabId(value: $.Orphan<$.Data>): void;
  _disownTabId(): $.Orphan<$.Data>;
  get tabId(): $.Data;
  _hasTabId(): boolean;
  _initTabId(length: number): $.Data;
  set tabId(value: $.Data);
  toString(): string;
}
export declare class UiView_NewSession$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "session";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 17740314374112089711n;
        readonly typeIdHex: "f63241ee58b5166f";
        readonly displayName: "UiSession";
      };
    }];
  };
  get session(): UiSession$Client;
  set session(value: UiSession$Client);
  toString(): string;
}
export declare class UiView_NewSession$Results$Promise {
  pipeline: $.Pipeline<any, any, UiView_NewSession$Results>;
  constructor(pipeline: $.Pipeline<any, any, UiView_NewSession$Results>);
  getSession(): UiSession$Client;
  promise(): Promise<UiView_NewSession$Results>;
}
export declare class UiView_NewRequestSession$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "userInfo";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10716827615741415891n;
        readonly typeIdHex: "94b9d1efb35d11d3";
        readonly displayName: "UserInfo";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 13780522404615025462n;
        readonly typeIdHex: "bf3e401d5a63f336";
        readonly displayName: "SessionContext";
      };
    }, {
      readonly name: "sessionType";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint64";
      };
    }, {
      readonly name: "sessionParams";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "requestInfo";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 17135932303139609688n;
          readonly typeIdHex: "edcf0fa3bfc71c58";
          readonly displayName: "PowerboxDescriptor";
        };
      };
    }, {
      readonly name: "tabId";
      readonly codeOrder: 5;
      readonly ordinal: 5;
      readonly kind: "slot";
      readonly offset: 4;
      readonly type: {
        readonly kind: "data";
      };
    }];
  };
  static _RequestInfo: $.ListCtor<PowerboxDescriptor>;
  _adoptUserInfo(value: $.Orphan<UserInfo>): void;
  _disownUserInfo(): $.Orphan<UserInfo>;
  get userInfo(): UserInfo;
  _hasUserInfo(): boolean;
  _initUserInfo(): UserInfo;
  set userInfo(value: UserInfo);
  get context(): SessionContext$Client;
  set context(value: SessionContext$Client);
  get sessionType(): bigint;
  set sessionType(value: bigint);
  _adoptSessionParams(value: $.Orphan<$.Pointer>): void;
  _disownSessionParams(): $.Orphan<$.Pointer>;
  get sessionParams(): $.Pointer;
  _hasSessionParams(): boolean;
  set sessionParams(value: $.Pointer);
  _adoptRequestInfo(value: $.Orphan<$.List<PowerboxDescriptor>>): void;
  _disownRequestInfo(): $.Orphan<$.List<PowerboxDescriptor>>;
  get requestInfo(): $.List<PowerboxDescriptor>;
  _hasRequestInfo(): boolean;
  _initRequestInfo(length: number): $.List<PowerboxDescriptor>;
  set requestInfo(value: $.List<PowerboxDescriptor>);
  _adoptTabId(value: $.Orphan<$.Data>): void;
  _disownTabId(): $.Orphan<$.Data>;
  get tabId(): $.Data;
  _hasTabId(): boolean;
  _initTabId(length: number): $.Data;
  set tabId(value: $.Data);
  toString(): string;
}
export declare class UiView_NewRequestSession$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "session";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 17740314374112089711n;
        readonly typeIdHex: "f63241ee58b5166f";
        readonly displayName: "UiSession";
      };
    }];
  };
  get session(): UiSession$Client;
  set session(value: UiSession$Client);
  toString(): string;
}
export declare class UiView_NewRequestSession$Results$Promise {
  pipeline: $.Pipeline<any, any, UiView_NewRequestSession$Results>;
  constructor(pipeline: $.Pipeline<any, any, UiView_NewRequestSession$Results>);
  getSession(): UiSession$Client;
  promise(): Promise<UiView_NewRequestSession$Results>;
}
export declare class UiView_NewOfferSession$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "userInfo";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10716827615741415891n;
        readonly typeIdHex: "94b9d1efb35d11d3";
        readonly displayName: "UserInfo";
      };
    }, {
      readonly name: "context";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 13780522404615025462n;
        readonly typeIdHex: "bf3e401d5a63f336";
        readonly displayName: "SessionContext";
      };
    }, {
      readonly name: "sessionType";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint64";
      };
    }, {
      readonly name: "sessionParams";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "offer";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "descriptor";
      readonly codeOrder: 5;
      readonly ordinal: 5;
      readonly kind: "slot";
      readonly offset: 4;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17135932303139609688n;
        readonly typeIdHex: "edcf0fa3bfc71c58";
        readonly displayName: "PowerboxDescriptor";
      };
    }, {
      readonly name: "tabId";
      readonly codeOrder: 6;
      readonly ordinal: 6;
      readonly kind: "slot";
      readonly offset: 5;
      readonly type: {
        readonly kind: "data";
      };
    }];
  };
  _adoptUserInfo(value: $.Orphan<UserInfo>): void;
  _disownUserInfo(): $.Orphan<UserInfo>;
  get userInfo(): UserInfo;
  _hasUserInfo(): boolean;
  _initUserInfo(): UserInfo;
  set userInfo(value: UserInfo);
  get context(): SessionContext$Client;
  set context(value: SessionContext$Client);
  get sessionType(): bigint;
  set sessionType(value: bigint);
  _adoptSessionParams(value: $.Orphan<$.Pointer>): void;
  _disownSessionParams(): $.Orphan<$.Pointer>;
  get sessionParams(): $.Pointer;
  _hasSessionParams(): boolean;
  set sessionParams(value: $.Pointer);
  _adoptOffer(value: $.Orphan<$.Pointer>): void;
  _disownOffer(): $.Orphan<$.Pointer>;
  get offer(): $.Pointer;
  _hasOffer(): boolean;
  set offer(value: $.Pointer);
  _adoptDescriptor(value: $.Orphan<PowerboxDescriptor>): void;
  _disownDescriptor(): $.Orphan<PowerboxDescriptor>;
  get descriptor(): PowerboxDescriptor;
  _hasDescriptor(): boolean;
  _initDescriptor(): PowerboxDescriptor;
  set descriptor(value: PowerboxDescriptor);
  _adoptTabId(value: $.Orphan<$.Data>): void;
  _disownTabId(): $.Orphan<$.Data>;
  get tabId(): $.Data;
  _hasTabId(): boolean;
  _initTabId(length: number): $.Data;
  set tabId(value: $.Data);
  toString(): string;
}
export declare class UiView_NewOfferSession$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "session";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 17740314374112089711n;
        readonly typeIdHex: "f63241ee58b5166f";
        readonly displayName: "UiSession";
      };
    }];
  };
  get session(): UiSession$Client;
  set session(value: UiSession$Client);
  toString(): string;
}
export declare class UiView_NewOfferSession$Results$Promise {
  pipeline: $.Pipeline<any, any, UiView_NewOfferSession$Results>;
  constructor(pipeline: $.Pipeline<any, any, UiView_NewOfferSession$Results>);
  getSession(): UiSession$Client;
  promise(): Promise<UiView_NewOfferSession$Results>;
}
export declare class UiView$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<UiView_GetViewInfo$Params, UiView_ViewInfo>,
    $.Method<UiView_NewSession$Params, UiView_NewSession$Results>,
    $.Method<UiView_NewRequestSession$Params, UiView_NewRequestSession$Results>,
    $.Method<UiView_NewOfferSession$Params, UiView_NewOfferSession$Results>
  ];
  /**
* Get metadata about the view, especially relating to sharing.
*
*/
  getViewInfo(paramsFunc?: (params: UiView_GetViewInfo$Params) => void): UiView_ViewInfo$Promise;
  /**
* Start a new user interface session.  This happens when a user first opens the view, or when
* the user returns to a tab that has been inactive long enough that the server was killed off in
* the meantime.
*
* `userInfo` specifies the user's display name and permissions, as authenticated by the system.
*
* `context` contains callbacks that can be used to invoke system functionality in the context of
* the session, such as displaying the powerbox.
*
* `sessionType` is the type ID specifying the interface which the returned `session` should
* implement.  All views should support the `WebSession` interface to support opening the view
* in a browser.  Other session types might be useful for e.g. desktop and mobile apps.
*
* `sessionParams` is a struct whose type is specified by the session type.  By convention, this
* struct should be defined nested in the session interface type with name "Params", e.g.
* `WebSession.Params`.  This struct contains some arbitrary startup information.
*
* `tabId` is a stable identifier for the "tab" (as in, Sandstorm sidebar tab) in which the grain
* is being displayed. A single tab may span multiple UiSessions, for instance if the user
* suspends their laptop and then restores later, or if the grain crashes. More importantly,
* `tabId` allows multiple grains being composed in the same tab to coordinate. For example, when
* a grain is embedded in the powerbox UI to respond to a request, it sees the same `tabId` as
* the requesting grain. Similarly, when a grain embeds other grains within iframes within its
* own UI, they will all see the same `tabId`. One particular case where `tabId` is useful is
* in implementing an `EmailVerifier` that cannot be MITM'd. NOTE: `tabId` should NOT be presumed
* to be a secret, although no two tabs in all of time will have the same `tabId`.
*
* For API requests, `tabId` uniquely identifies the token, and so can be used to correlate
* multiple requests from the same client.
*
*/
  newSession(paramsFunc?: (params: UiView_NewSession$Params) => void): UiView_NewSession$Results$Promise;
  /**
* Creates a new session based on a powerbox request. `requestInfo` is the subset of the original
* request description which matched descriptors that this grain indicated it provides via
* `ViewInfo.matchRequests`. The list is also sorted with the "best match" first, such that
* it is reasonable for a grain to ignore all descriptors other than the first.
*
* Keep in mind that, as with any other session, the UiSession capability could become
* disconnected randomly and the front-end will then reconnect by calling `newRequestSession()`
* again with the same parameters. Generally, apps should avoid storing any session-related state
* on the server side; it's easy to use client-side sessionStorage instead.
*
* The `tabId` passed here identifies the requesting tab; see docs under `newSession()`.
*
*/
  newRequestSession(paramsFunc?: (params: UiView_NewRequestSession$Params) => void): UiView_NewRequestSession$Results$Promise;
  /**
* Creates a new session based on a powerbox offer. `offer` is the capability being offered and
* `descriptor` describes it.
*
* By default, an "offer" session is displayed embedded in the powerbox much like a "request"
* session is. If the the session implements a quick action -- say "share to friend by email" --
* then it may make sense for it to remain embedded, returning the user to the offering app when
* done. The app may call `SessionContext.close()` to indicate that it's time to close. However,
* in some cases it makes a lot of sense for the app to become "full-frame", for example a
* document editor app accepting a document offer may want to then open the editor for long-term
* use. Such apps should call `SessionContext.openView()` to move on to a full-fledged session.
* Finally, some apps will take an offer, wrap it in some filter, and then make a new offer of the
* wrapped capability. To that end, calling `SessionContext.offer()` will end the offer session
* but immediately start a new offer interaction in its place using the new capability.
*
* Keep in mind that, as with any other session, the UiSession capability could become
* disconnected randomly and the front-end will then reconnect by calling `newOfferSession()`
* again with the same parameters. Generally, apps should avoid storing any session-related state
* on the server side; it's easy to use client-side sessionStorage instead. (Of course, if the
* session calls `SessionContext.openView()`, the new view will be opened as a regular session,
* not an offer session.)
*
* The `tabId` passed here identifies the offering tab; see docs under `newSession()`.
*
*/
  newOfferSession(paramsFunc?: (params: UiView_NewOfferSession$Params) => void): UiView_NewOfferSession$Results$Promise;
}
export interface UiView$Server$Target {
  getViewInfo(params: UiView_GetViewInfo$Params, results: UiView_ViewInfo): Promise<void>;
  newSession(params: UiView_NewSession$Params, results: UiView_NewSession$Results): Promise<void>;
  newRequestSession(params: UiView_NewRequestSession$Params, results: UiView_NewRequestSession$Results): Promise<void>;
  newOfferSession(params: UiView_NewOfferSession$Params, results: UiView_NewOfferSession$Results): Promise<void>;
}
export declare class UiView$Server extends $.Server {
  readonly target: UiView$Server$Target;
  constructor(target: UiView$Server$Target);
  client(): UiView$Client;
}
/**
* Implements a user interface with which a user can interact with the grain.  We call this a
* "view" because a single grain may actually have multiple "views" that provide different
* functionality or represent multiple logical objects in the same physical grain.
*
* When an application starts up, it must export an instance of UiView as its starting
* capability on the Cap'n Proto two-party connection.  This represents the grain's main view and
* is what the user will see when they open the grain.
*
* It is possible for a grain to export additional views via the usual powerbox mechanisms.  For
* instance, a spreadsheet app might let the user create a "view" of a few cells of the
* spreadsheet, allowing them to share those cells to another user without sharing the entire
* sheet.  To accomplish this, the app would create an alternate UiView object that implements
* an interface just to those cells, and then would use `UiSession.offer()` to offer this object
* to the user.  The user could then choose to open it, share it, save it for later, etc.
*
* TODO(apibump): Parameterize UiView on:
* - A struct type representing permissions, which must have only boolean fields, each annotated
*   with a PermissionDef. Replace all istances of PermissionSet with this.
* - An enum type representing roles, each annotated with its permission set and a RoleDef.
*   (Requires Cap'n Proto changes to allow parametirizing on enum types, I guess...)
* - An enum type representing activity event types, each annotated with an ActivityTypeDef.
*
*/
export declare class UiView extends $.Interface {
  static readonly ViewInfo: typeof UiView_ViewInfo;
  static readonly PowerboxTag: typeof UiView_PowerboxTag;
  static readonly Client: typeof UiView$Client;
  static readonly Server: typeof UiView$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<UiView_GetViewInfo$Params, UiView_ViewInfo>, $.Method<UiView_NewSession$Params, UiView_NewSession$Results>, $.Method<UiView_NewRequestSession$Params, UiView_NewRequestSession$Results>, $.Method<UiView_NewOfferSession$Params, UiView_NewOfferSession$Results>];
  };
  toString(): string;
}
export declare class UiSession$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
  ];
}
export interface UiSession$Server$Target {
}
export declare class UiSession$Server extends $.Server {
  readonly target: UiSession$Server$Target;
  constructor(target: UiSession$Server$Target);
  client(): UiSession$Client;
}
/**
* Base interface for UI sessions.  The most common subclass is `WebSession`.
*
*/
export declare class UiSession extends $.Interface {
  static readonly Client: typeof UiSession$Client;
  static readonly Server: typeof UiSession$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [];
  };
  toString(): string;
}
export declare class SessionContext_GetSharedPermissions$Params extends $.Struct {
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
export declare class SessionContext_GetSharedPermissions$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "var";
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
  get var(): Assignable_Getter$Client;
  set var(value: Assignable_Getter$Client);
  toString(): string;
}
export declare class SessionContext_GetSharedPermissions$Results$Promise {
  pipeline: $.Pipeline<any, any, SessionContext_GetSharedPermissions$Results>;
  constructor(pipeline: $.Pipeline<any, any, SessionContext_GetSharedPermissions$Results>);
  getVar(): Assignable_Getter$Client;
  promise(): Promise<SessionContext_GetSharedPermissions$Results>;
}
export declare class SessionContext_TieToUser$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "requiredPermissions";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "bool";
        };
      };
    }, {
      readonly name: "displayInfo";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 11913043602066058220n;
        readonly typeIdHex: "a553a209bee32bec";
        readonly displayName: "PowerboxDisplayInfo";
      };
    }];
  };
  _adoptCap(value: $.Orphan<$.Pointer>): void;
  _disownCap(): $.Orphan<$.Pointer>;
  get cap(): $.Pointer;
  _hasCap(): boolean;
  set cap(value: $.Pointer);
  _adoptRequiredPermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownRequiredPermissions(): $.Orphan<$.List<boolean>>;
  get requiredPermissions(): $.List<boolean>;
  _hasRequiredPermissions(): boolean;
  _initRequiredPermissions(length: number): $.List<boolean>;
  set requiredPermissions(value: $.List<boolean>);
  _adoptDisplayInfo(value: $.Orphan<PowerboxDisplayInfo>): void;
  _disownDisplayInfo(): $.Orphan<PowerboxDisplayInfo>;
  get displayInfo(): PowerboxDisplayInfo;
  _hasDisplayInfo(): boolean;
  _initDisplayInfo(): PowerboxDisplayInfo;
  set displayInfo(value: PowerboxDisplayInfo);
  toString(): string;
}
export declare class SessionContext_TieToUser$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "tiedCap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }];
  };
  _adoptTiedCap(value: $.Orphan<$.Pointer>): void;
  _disownTiedCap(): $.Orphan<$.Pointer>;
  get tiedCap(): $.Pointer;
  _hasTiedCap(): boolean;
  set tiedCap(value: $.Pointer);
  toString(): string;
}
export declare class SessionContext_TieToUser$Results$Promise {
  pipeline: $.Pipeline<any, any, SessionContext_TieToUser$Results>;
  constructor(pipeline: $.Pipeline<any, any, SessionContext_TieToUser$Results>);
  promise(): Promise<SessionContext_TieToUser$Results>;
}
export declare class SessionContext_Offer$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "requiredPermissions";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "bool";
        };
      };
    }, {
      readonly name: "descriptor";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17135932303139609688n;
        readonly typeIdHex: "edcf0fa3bfc71c58";
        readonly displayName: "PowerboxDescriptor";
      };
    }, {
      readonly name: "displayInfo";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 11913043602066058220n;
        readonly typeIdHex: "a553a209bee32bec";
        readonly displayName: "PowerboxDisplayInfo";
      };
    }];
  };
  _adoptCap(value: $.Orphan<$.Pointer>): void;
  _disownCap(): $.Orphan<$.Pointer>;
  get cap(): $.Pointer;
  _hasCap(): boolean;
  set cap(value: $.Pointer);
  _adoptRequiredPermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownRequiredPermissions(): $.Orphan<$.List<boolean>>;
  get requiredPermissions(): $.List<boolean>;
  _hasRequiredPermissions(): boolean;
  _initRequiredPermissions(length: number): $.List<boolean>;
  set requiredPermissions(value: $.List<boolean>);
  _adoptDescriptor(value: $.Orphan<PowerboxDescriptor>): void;
  _disownDescriptor(): $.Orphan<PowerboxDescriptor>;
  get descriptor(): PowerboxDescriptor;
  _hasDescriptor(): boolean;
  _initDescriptor(): PowerboxDescriptor;
  set descriptor(value: PowerboxDescriptor);
  _adoptDisplayInfo(value: $.Orphan<PowerboxDisplayInfo>): void;
  _disownDisplayInfo(): $.Orphan<PowerboxDisplayInfo>;
  get displayInfo(): PowerboxDisplayInfo;
  _hasDisplayInfo(): boolean;
  _initDisplayInfo(): PowerboxDisplayInfo;
  set displayInfo(value: PowerboxDisplayInfo);
  toString(): string;
}
export declare class SessionContext_Offer$Results extends $.Struct {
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
export declare class SessionContext_Offer$Results$Promise {
  pipeline: $.Pipeline<any, any, SessionContext_Offer$Results>;
  constructor(pipeline: $.Pipeline<any, any, SessionContext_Offer$Results>);
  promise(): Promise<SessionContext_Offer$Results>;
}
export declare class SessionContext_Request$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "query";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 17135932303139609688n;
          readonly typeIdHex: "edcf0fa3bfc71c58";
          readonly displayName: "PowerboxDescriptor";
        };
      };
    }, {
      readonly name: "requiredPermissions";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "bool";
        };
      };
    }];
  };
  static _Query: $.ListCtor<PowerboxDescriptor>;
  _adoptQuery(value: $.Orphan<$.List<PowerboxDescriptor>>): void;
  _disownQuery(): $.Orphan<$.List<PowerboxDescriptor>>;
  get query(): $.List<PowerboxDescriptor>;
  _hasQuery(): boolean;
  _initQuery(length: number): $.List<PowerboxDescriptor>;
  set query(value: $.List<PowerboxDescriptor>);
  _adoptRequiredPermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownRequiredPermissions(): $.Orphan<$.List<boolean>>;
  get requiredPermissions(): $.List<boolean>;
  _hasRequiredPermissions(): boolean;
  _initRequiredPermissions(length: number): $.List<boolean>;
  set requiredPermissions(value: $.List<boolean>);
  toString(): string;
}
export declare class SessionContext_Request$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "descriptor";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17135932303139609688n;
        readonly typeIdHex: "edcf0fa3bfc71c58";
        readonly displayName: "PowerboxDescriptor";
      };
    }];
  };
  _adoptCap(value: $.Orphan<$.Pointer>): void;
  _disownCap(): $.Orphan<$.Pointer>;
  get cap(): $.Pointer;
  _hasCap(): boolean;
  set cap(value: $.Pointer);
  _adoptDescriptor(value: $.Orphan<PowerboxDescriptor>): void;
  _disownDescriptor(): $.Orphan<PowerboxDescriptor>;
  get descriptor(): PowerboxDescriptor;
  _hasDescriptor(): boolean;
  _initDescriptor(): PowerboxDescriptor;
  set descriptor(value: PowerboxDescriptor);
  toString(): string;
}
export declare class SessionContext_Request$Results$Promise {
  pipeline: $.Pipeline<any, any, SessionContext_Request$Results>;
  constructor(pipeline: $.Pipeline<any, any, SessionContext_Request$Results>);
  promise(): Promise<SessionContext_Request$Results>;
}
export declare class SessionContext_FulfillRequest$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "requiredPermissions";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "bool";
        };
      };
    }, {
      readonly name: "descriptor";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17135932303139609688n;
        readonly typeIdHex: "edcf0fa3bfc71c58";
        readonly displayName: "PowerboxDescriptor";
      };
    }, {
      readonly name: "displayInfo";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 11913043602066058220n;
        readonly typeIdHex: "a553a209bee32bec";
        readonly displayName: "PowerboxDisplayInfo";
      };
    }];
  };
  _adoptCap(value: $.Orphan<$.Pointer>): void;
  _disownCap(): $.Orphan<$.Pointer>;
  get cap(): $.Pointer;
  _hasCap(): boolean;
  set cap(value: $.Pointer);
  _adoptRequiredPermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownRequiredPermissions(): $.Orphan<$.List<boolean>>;
  get requiredPermissions(): $.List<boolean>;
  _hasRequiredPermissions(): boolean;
  _initRequiredPermissions(length: number): $.List<boolean>;
  set requiredPermissions(value: $.List<boolean>);
  _adoptDescriptor(value: $.Orphan<PowerboxDescriptor>): void;
  _disownDescriptor(): $.Orphan<PowerboxDescriptor>;
  get descriptor(): PowerboxDescriptor;
  _hasDescriptor(): boolean;
  _initDescriptor(): PowerboxDescriptor;
  set descriptor(value: PowerboxDescriptor);
  _adoptDisplayInfo(value: $.Orphan<PowerboxDisplayInfo>): void;
  _disownDisplayInfo(): $.Orphan<PowerboxDisplayInfo>;
  get displayInfo(): PowerboxDisplayInfo;
  _hasDisplayInfo(): boolean;
  _initDisplayInfo(): PowerboxDisplayInfo;
  set displayInfo(value: PowerboxDisplayInfo);
  toString(): string;
}
export declare class SessionContext_FulfillRequest$Results extends $.Struct {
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
export declare class SessionContext_FulfillRequest$Results$Promise {
  pipeline: $.Pipeline<any, any, SessionContext_FulfillRequest$Results>;
  constructor(pipeline: $.Pipeline<any, any, SessionContext_FulfillRequest$Results>);
  promise(): Promise<SessionContext_FulfillRequest$Results>;
}
export declare class SessionContext_Close$Params extends $.Struct {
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
export declare class SessionContext_Close$Results extends $.Struct {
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
export declare class SessionContext_Close$Results$Promise {
  pipeline: $.Pipeline<any, any, SessionContext_Close$Results>;
  constructor(pipeline: $.Pipeline<any, any, SessionContext_Close$Results>);
  promise(): Promise<SessionContext_Close$Results>;
}
export declare class SessionContext_OpenView$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "view";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 15831515641881813735n;
        readonly typeIdHex: "dbb4d798ea67e2e7";
        readonly displayName: "UiView";
      };
    }, {
      readonly name: "path";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "newTab";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }];
    defaultPath: string;
    defaultNewTab: DataView<ArrayBufferLike>;
  };
  get view(): UiView$Client;
  set view(value: UiView$Client);
  get path(): string;
  set path(value: string);
  get newTab(): boolean;
  set newTab(value: boolean);
  toString(): string;
}
export declare class SessionContext_OpenView$Results extends $.Struct {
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
export declare class SessionContext_OpenView$Results$Promise {
  pipeline: $.Pipeline<any, any, SessionContext_OpenView$Results>;
  constructor(pipeline: $.Pipeline<any, any, SessionContext_OpenView$Results>);
  promise(): Promise<SessionContext_OpenView$Results>;
}
export declare class SessionContext_ClaimRequest$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "requestToken";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "requiredPermissions";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "bool";
        };
      };
    }];
  };
  get requestToken(): string;
  set requestToken(value: string);
  _adoptRequiredPermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownRequiredPermissions(): $.Orphan<$.List<boolean>>;
  get requiredPermissions(): $.List<boolean>;
  _hasRequiredPermissions(): boolean;
  _initRequiredPermissions(length: number): $.List<boolean>;
  set requiredPermissions(value: $.List<boolean>);
  toString(): string;
}
export declare class SessionContext_ClaimRequest$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }];
  };
  _adoptCap(value: $.Orphan<$.Pointer>): void;
  _disownCap(): $.Orphan<$.Pointer>;
  get cap(): $.Pointer;
  _hasCap(): boolean;
  set cap(value: $.Pointer);
  toString(): string;
}
export declare class SessionContext_ClaimRequest$Results$Promise {
  pipeline: $.Pipeline<any, any, SessionContext_ClaimRequest$Results>;
  constructor(pipeline: $.Pipeline<any, any, SessionContext_ClaimRequest$Results>);
  promise(): Promise<SessionContext_ClaimRequest$Results>;
}
export declare class SessionContext_Activity$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "event";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 12087862518845566027n;
        readonly typeIdHex: "a7c0b6eaa98c6c4b";
        readonly displayName: "ActivityEvent";
      };
    }];
  };
  _adoptEvent(value: $.Orphan<ActivityEvent>): void;
  _disownEvent(): $.Orphan<ActivityEvent>;
  get event(): ActivityEvent;
  _hasEvent(): boolean;
  _initEvent(): ActivityEvent;
  set event(value: ActivityEvent);
  toString(): string;
}
export declare class SessionContext_Activity$Results extends $.Struct {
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
export declare class SessionContext_Activity$Results$Promise {
  pipeline: $.Pipeline<any, any, SessionContext_Activity$Results>;
  constructor(pipeline: $.Pipeline<any, any, SessionContext_Activity$Results>);
  promise(): Promise<SessionContext_Activity$Results>;
}
export declare class SessionContext$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<SessionContext_GetSharedPermissions$Params, SessionContext_GetSharedPermissions$Results>,
    $.Method<SessionContext_TieToUser$Params, SessionContext_TieToUser$Results>,
    $.Method<SessionContext_Offer$Params, SessionContext_Offer$Results>,
    $.Method<SessionContext_Request$Params, SessionContext_Request$Results>,
    $.Method<SessionContext_FulfillRequest$Params, SessionContext_FulfillRequest$Results>,
    $.Method<SessionContext_Close$Params, SessionContext_Close$Results>,
    $.Method<SessionContext_OpenView$Params, SessionContext_OpenView$Results>,
    $.Method<SessionContext_ClaimRequest$Params, SessionContext_ClaimRequest$Results>,
    $.Method<SessionContext_Activity$Params, SessionContext_Activity$Results>
  ];
  /**
* Returns an observer on the permissions held by the user of this session.
* This observer can be persisted beyond the end of the session.  This is useful for detecting if
* the user later loses their access and auto-revoking things in that case.  See also `tieToUser()`
* for an easier way to make a particular capability auto-revoke if the user's permissions change.
*
*/
  getSharedPermissions(paramsFunc?: (params: SessionContext_GetSharedPermissions$Params) => void): SessionContext_GetSharedPermissions$Results$Promise;
  /**
* Create a version of `cap` which will automatically stop working if the user no longer holds the
* permissions indicated by `requiredPermissions` (and starts working again if the user regains
* those permissions).  The capability also appears connected to the user in the sharing
* visualization.
*
* Keep in mind that, security-wise, calling this also implies exposing `tiedCap` to the user, as
* anyone with a UiView capability can always initiate a session and pass in their own
* `SessionContext`.  If you need to auto-revoke a capability based on the user's permissions
* _without_ actually passing that capability to the user, use `getSharedPermissions()` to detect
* when the user's permissions change and implement it yourself.
*
*/
  tieToUser(paramsFunc?: (params: SessionContext_TieToUser$Params) => void): SessionContext_TieToUser$Results$Promise;
  /**
* Offer a capability to the user.  A dialog box will ask the user what they want to do with it.
* Depending on the type of capability (as indicated by `descriptor`), different options may be
* provided.  All capabilities will offer the user the option to save the capability to their
* capability/grain store.  Other type-specific actions may be offered by the platform or by other
* applications.
*
* For example, offering a UiView will give the user options like "open in new tab", "save to
* grain list", and "share with another user".
*
* The capability is implicitly tied to the user as if via `tieToUser()`.
*
*/
  offer(paramsFunc?: (params: SessionContext_Offer$Params) => void): SessionContext_Offer$Results$Promise;
  /**
* Although this method exists, it is unimplemented and currently you are meant to use the
* postMessage api to get a temporary token and then restore it with claimRequest().
*
* The postMessage api is an rpc interface so you will have to listen for a `message` callback
* after sending a postMessage. The postMessage object should have the following form:
*
* powerboxRequest:
*   rpcId: A unique string that should identify this rpc message to the app. You will receive this
*          id in the callback to verify which message it is referring to.
*   query: A list of PowerboxDescriptor objects, serialized as a Javascript array of
*          base64-encoded packed powerbox query descriptors created using the `spk query` tool.
*   saveLabel: A petname to give this label. This will be displayed to the user as the name
*          for this capability.
*
* e.g.:
*   window.parent.postMessage({
*     powerboxRequest: {
*       rpcId: myRpcId,
*       query: [
*         // encoded/packed/base64url of (tags = [(id = 15831515641881813735)])
*         "EAZQAQEAABEBF1EEAQH_5-Jn6pjXtNsAAAA",
*       ],
*       saveLabel: { defaultText: "Linked grain" },
*     },
*   }, "*");
*
* The postMessage searches for capabilities in the user's powerbox matching the given query and
* displays a selection UI to the user.
* This will then initiate a powerbox interaction with the user, and when it is done, a postMessage
* callback to the grain will occur. You can listen for such a message like so:
* window.addEventListener("message", function (event) {
*   if (event.data.rpcId === myRpcId && !event.data.error) {
*     // Pass `event.data.token` to your app's server and call SessionContext.claimRequest() with
*     // it. The token is guaranteed to be a URL-safe string. That is, passing it through
*     // encodeURIComponent() should be a no-op.
*   }
* }, false)
*
*/
  request(paramsFunc?: (params: SessionContext_Request$Params) => void): SessionContext_Request$Results$Promise;
  /**
* For sessions started with `newRequestSession()`, fulfills the original request. If only one
* capability was requested, the powerbox will close upon `fulfillRequest()` being called. If
* multiple capabilities were requested, then the powerbox remains open and `fulfillRequest()` may
* be called repeatedly.
*
* If the session was not started with `newRequestSession()`, this method is equivalent to
* `offer()`. This can be helpful when building a UI that can be used both embedded in the
* powerbox and stand-alone.
*
*/
  fulfillRequest(paramsFunc?: (params: SessionContext_FulfillRequest$Params) => void): SessionContext_FulfillRequest$Results$Promise;
  /**
* Closes the session.
* - For regular sessions, the user will be returned to the home screen.
* - For powerbox "request" sessions, the user will be returned to the main grain selection list.
* - For powerbox "offer" sessions, the powerbox will be closed and the user will return to the
*   offering app.
*
* Note that in some cases it is possible for the user to return by clicking "back", so the app
* should not assume that no further requests will happen.
*
*/
  close(paramsFunc?: (params: SessionContext_Close$Params) => void): SessionContext_Close$Results$Promise;
  /**
* Navigates the user to some other UiView (from the same grain or another), closing the current
* session. If `view` is null, navigates back to the the current view, in a new session.
*
* `path` is an optional path to jump directly to within the new session. For WebSessions, this
* is appended to the URL, and may include query (search) and fragment (hash) components, but
* should never start with '/'. Example: "foo/bar?baz=qux#corge"
*
* If `newTab` is true, the new session is opened in a new tab.
*
* If the current session is a powerbox session, `openView()` affects the top-level tab, thereby
* closing the powerbox and the app that initiated the powerbox (unless `newTab` is true).
*
*/
  openView(paramsFunc?: (params: SessionContext_OpenView$Params) => void): SessionContext_OpenView$Results$Promise;
  /**
* When a powerbox request is initiated client-side via the postMessage API and the user completes
* the request flow, the Sandstorm shell responds to the requesting app with a token. This token
* itself is not a SturdyRef, but can be exchanged server-side for a capability which in turn
* can be save()d to produce a SturdyRef. `claimRequest()` is the method to call to exchange the
* token for a capability. It must be called within a short period after the powerbox request
* completes; we recommend that the app immediately send the token up to its server to claim
* the capability.
*
* If you are familiar with OAuth, the `requestToken` can be compared to an OAuth "authorization
* code", whereas a SturdyRef is like an "access token". The authorization code must be exchanged
* for an access token in a server-to-server interaction.
*
* You might consider an alternative approach in which the client-side response includes a
* newly-minted SturdyRef directly, avoiding the need for a server-side exchange. The problem with
* that approach is that it makes SturdyRef leaks more dangerous. If an application leaks one of
* its SturdyRefs to an attacker, the attacker may then initiate a powerbox request on the client
* side in which the attacker spoofs the response from the Sandstorm shell to inject the leaked
* SturdyRef. The app likely will not realize that this SturdyRef was not newly-minted and may
* then use it in a context where it was not intended. Adding the claimRequest() requirement makes
* a leaked SturdyRef less likely to be useful to an attacker since the attacker cannot usefully
* inject the SturdyRef into a subsequent spoofed powerbox response, since a SturdyRef is not
* usable as a `requestToken`.
*
* `requiredPermissions` specifies permissions which must be held on *this* grain by the user
* who completed the powerbox interaction. (The implicit "can access the grain at all" permission
* is always treated as a required permission, even if `requiredPermissions` is null or empty.)
* This way, if a user of a grain connects the grain to other resources, but later has their access
* to the grain revoked, these connections are revoked as well.
*
* Consider this example: Alice owns a grain which implements a discussion forum. At some point,
* Alice invites Dave to participate in the forum, and she gives him moderator permissions. As
* part of being a moderator, Dave arranges to have a notification emailed to him whenever a post
* is flagged for moderation. To set this up, the forum app makes a powerbox request for an email
* send capability directed to his email address. Later on, Alice decides to demote Dave from
* "moderator" status to "participant". At this point, Dave should stop receiving email
* notifications; the capability he introduced in the powerbox request should be revoked. Alice
* actually has no idea that Dave set up to receive these notifications, so she does not know
* to revoke it manually; we want it to happen automatically, or at least we want to be able to
* call Alice's attention to it.
*
* To this end, after the Powerbox request is made through Dave and he chooses a capability, the
* app will call `claimRequest()` and indicate in `requiredPermissions` that Dave must have
* "moderator" permission. The app then `save()`s the capability. In the future, if Dave has lost
* this permission, then attempts to `restore()` the SturdyRef will fail.
*
*/
  claimRequest(paramsFunc?: (params: SessionContext_ClaimRequest$Params) => void): SessionContext_ClaimRequest$Results$Promise;
  /**
* Call each time the user performs some activity that should be logged.
*
*/
  activity(paramsFunc?: (params: SessionContext_Activity$Params) => void): SessionContext_Activity$Results$Promise;
}
export interface SessionContext$Server$Target {
  getSharedPermissions(params: SessionContext_GetSharedPermissions$Params, results: SessionContext_GetSharedPermissions$Results): Promise<void>;
  tieToUser(params: SessionContext_TieToUser$Params, results: SessionContext_TieToUser$Results): Promise<void>;
  offer(params: SessionContext_Offer$Params, results: SessionContext_Offer$Results): Promise<void>;
  request(params: SessionContext_Request$Params, results: SessionContext_Request$Results): Promise<void>;
  fulfillRequest(params: SessionContext_FulfillRequest$Params, results: SessionContext_FulfillRequest$Results): Promise<void>;
  close(params: SessionContext_Close$Params, results: SessionContext_Close$Results): Promise<void>;
  openView(params: SessionContext_OpenView$Params, results: SessionContext_OpenView$Results): Promise<void>;
  claimRequest(params: SessionContext_ClaimRequest$Params, results: SessionContext_ClaimRequest$Results): Promise<void>;
  activity(params: SessionContext_Activity$Params, results: SessionContext_Activity$Results): Promise<void>;
}
export declare class SessionContext$Server extends $.Server {
  readonly target: SessionContext$Server$Target;
  constructor(target: SessionContext$Server$Target);
  client(): SessionContext$Client;
}
/**
* Interface that the application can use to call back to the platform in the context of a
* particular session.  This can be used e.g. to ask the platform to present certain system
* dialogs to the user.
*
*/
export declare class SessionContext extends $.Interface {
  static readonly Client: typeof SessionContext$Client;
  static readonly Server: typeof SessionContext$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<SessionContext_GetSharedPermissions$Params, SessionContext_GetSharedPermissions$Results>, $.Method<SessionContext_TieToUser$Params, SessionContext_TieToUser$Results>, $.Method<SessionContext_Offer$Params, SessionContext_Offer$Results>, $.Method<SessionContext_Request$Params, SessionContext_Request$Results>, $.Method<SessionContext_FulfillRequest$Params, SessionContext_FulfillRequest$Results>, $.Method<SessionContext_Close$Params, SessionContext_Close$Results>, $.Method<SessionContext_OpenView$Params, SessionContext_OpenView$Results>, $.Method<SessionContext_ClaimRequest$Params, SessionContext_ClaimRequest$Results>, $.Method<SessionContext_Activity$Params, SessionContext_Activity$Results>];
  };
  toString(): string;
}
/**
* Metadata describing a permission bit.
*
*/
export declare class PermissionDef extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "name";
      readonly codeOrder: 0;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "title";
      readonly codeOrder: 1;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10042384445291094601n;
        readonly typeIdHex: "8b5db772377be249";
        readonly displayName: "LocalizedText";
      };
    }, {
      readonly name: "description";
      readonly codeOrder: 2;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10042384445291094601n;
        readonly typeIdHex: "8b5db772377be249";
        readonly displayName: "LocalizedText";
      };
    }, {
      readonly name: "obsolete";
      readonly codeOrder: 3;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }];
    defaultObsolete: DataView<ArrayBufferLike>;
  };
  /**
* Name of the permission, used as an identifier for the permission in cases where string names
* are preferred. These names will never be used in Cap'n Proto interfaces, but could show up in
* HTTP or JSON translations, such as in sandstorm-http-bridge's X-Sandstorm-Permissions header.
*
* The name must be a valid identifier (alphanumerics only, starting with a letter) and must be
* unique among all permissions defined for a particular UiView.
*
*/
  get name(): string;
  set name(value: string);
  _adoptTitle(value: $.Orphan<LocalizedText>): void;
  _disownTitle(): $.Orphan<LocalizedText>;
  /**
* Display name of the permission, e.g. to display in a checklist of permissions that may be
* assigned when sharing.
*
*/
  get title(): LocalizedText;
  _hasTitle(): boolean;
  _initTitle(): LocalizedText;
  set title(value: LocalizedText);
  _adoptDescription(value: $.Orphan<LocalizedText>): void;
  _disownDescription(): $.Orphan<LocalizedText>;
  /**
* Prose describing what this permission means, suitable for a tool tip or similar help text.
*
*/
  get description(): LocalizedText;
  _hasDescription(): boolean;
  _initDescription(): LocalizedText;
  set description(value: LocalizedText);
  /**
* If true, this permission was relevant in a previous version of the application but should no
* longer be offered to the user in future sharing actions.
*
*/
  get obsolete(): boolean;
  set obsolete(value: boolean);
  toString(): string;
}
/**
* Metadata describing a shareable role.
*
*/
export declare class RoleDef extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "title";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10042384445291094601n;
        readonly typeIdHex: "8b5db772377be249";
        readonly displayName: "LocalizedText";
      };
    }, {
      readonly name: "verbPhrase";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10042384445291094601n;
        readonly typeIdHex: "8b5db772377be249";
        readonly displayName: "LocalizedText";
      };
    }, {
      readonly name: "description";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10042384445291094601n;
        readonly typeIdHex: "8b5db772377be249";
        readonly displayName: "LocalizedText";
      };
    }, {
      readonly name: "permissions";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "bool";
        };
      };
    }, {
      readonly name: "obsolete";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "default";
      readonly codeOrder: 5;
      readonly ordinal: 5;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "bool";
      };
    }];
    defaultObsolete: DataView<ArrayBufferLike>;
    defaultDefault: DataView<ArrayBufferLike>;
  };
  _adoptTitle(value: $.Orphan<LocalizedText>): void;
  _disownTitle(): $.Orphan<LocalizedText>;
  /**
* Name of the role, e.g. "editor" or "viewer".
*
*/
  get title(): LocalizedText;
  _hasTitle(): boolean;
  _initTitle(): LocalizedText;
  set title(value: LocalizedText);
  _adoptVerbPhrase(value: $.Orphan<LocalizedText>): void;
  _disownVerbPhrase(): $.Orphan<LocalizedText>;
  /**
* Verb phrase describing what users in this role can do with the grain.  Should be something
* like "can edit" or "can view".  When the user shares the view with others, these verb phrases
* will be used to populate a drop-list of roles for the user to select.
*
*/
  get verbPhrase(): LocalizedText;
  _hasVerbPhrase(): boolean;
  _initVerbPhrase(): LocalizedText;
  set verbPhrase(value: LocalizedText);
  _adoptDescription(value: $.Orphan<LocalizedText>): void;
  _disownDescription(): $.Orphan<LocalizedText>;
  /**
* Prose describing what this role means, suitable for a tool tip or similar help text.
*
*/
  get description(): LocalizedText;
  _hasDescription(): boolean;
  _initDescription(): LocalizedText;
  set description(value: LocalizedText);
  _adoptPermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownPermissions(): $.Orphan<$.List<boolean>>;
  /**
* Permissions which make up this role.  For example, the "editor" role on a document would
* typically include "read" and "write" permissions.
*
*/
  get permissions(): $.List<boolean>;
  _hasPermissions(): boolean;
  _initPermissions(length: number): $.List<boolean>;
  set permissions(value: $.List<boolean>);
  /**
* If true, this role was relevant in a previous version of the application but should no longer
* be offered to the user in future sharing actions.  The role may still be displayed if it was
* used to share the view while still running the old version.
*
*/
  get obsolete(): boolean;
  set obsolete(value: boolean);
  /**
* If true, this role should be used for any sharing actions that took place using a previous
* version of the app that did not define any roles. This allows you to seamlessly add roles to
* an already-deployed app without breaking existing shares. If you do not mark any roles as
* "default", then such sharing actions will be treated as having an empty permissions set (the
* user can open the grain, but the grain is told that the user has no permissions).
*
* See also `ViewSharingLink.RoleAssignment.none`, below.
*
*/
  get default(): boolean;
  set default(value: boolean);
  toString(): string;
}
export declare class SharingLink_GetPetname$Params extends $.Struct {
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
export declare class SharingLink_GetPetname$Results extends $.Struct {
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
        readonly kind: "interface";
        readonly typeId: 16929688183373992345n;
        readonly typeIdHex: "eaf255b498229199";
        readonly displayName: "Assignable";
      };
    }];
  };
  get name(): Assignable$Client;
  set name(value: Assignable$Client);
  toString(): string;
}
export declare class SharingLink_GetPetname$Results$Promise {
  pipeline: $.Pipeline<any, any, SharingLink_GetPetname$Results>;
  constructor(pipeline: $.Pipeline<any, any, SharingLink_GetPetname$Results>);
  getName(): Assignable$Client;
  promise(): Promise<SharingLink_GetPetname$Results>;
}
export declare class SharingLink$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<SharingLink_GetPetname$Params, SharingLink_GetPetname$Results>
  ];
  /**
* Name assigned by the sharer to the recipient.
*
*/
  getPetname(paramsFunc?: (params: SharingLink_GetPetname$Params) => void): SharingLink_GetPetname$Results$Promise;
}
export interface SharingLink$Server$Target {
  getPetname(params: SharingLink_GetPetname$Params, results: SharingLink_GetPetname$Results): Promise<void>;
}
export declare class SharingLink$Server extends $.Server {
  readonly target: SharingLink$Server$Target;
  constructor(target: SharingLink$Server$Target);
  client(): SharingLink$Client;
}
/**
* Represents one link in the sharing graph.
*
*/
export declare class SharingLink extends $.Interface {
  static readonly Client: typeof SharingLink$Client;
  static readonly Server: typeof SharingLink$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<SharingLink_GetPetname$Params, SharingLink_GetPetname$Results>];
  };
  toString(): string;
}
export declare const ViewSharingLink_RoleAssignment_Which: {
  /**
* No role was explicitly chosen. The main case where this happens is when an app defining
* no roles is shared. Note that "none" means "no role", but does NOT necessarily mean
* "no permissions". If a default role is defined (see `RoleDef.default`), that will be used.
*
*/
  readonly NONE: 0;
  /**
* Grant all permissions.
*
*/
  readonly ALL_ACCESS: 1;
  /**
* Grant permissions for the given role.
*
*/
  readonly ROLE_ID: 2;
};
export type ViewSharingLink_RoleAssignment_Which = (typeof ViewSharingLink_RoleAssignment_Which)[keyof typeof ViewSharingLink_RoleAssignment_Which];
export declare class ViewSharingLink_RoleAssignment extends $.Struct {
  static readonly NONE: 0;
  static readonly ALL_ACCESS: 1;
  static readonly ROLE_ID: 2;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "none";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly discriminantValue: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "void";
      };
    }, {
      readonly name: "allAccess";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly discriminantValue: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "void";
      };
    }, {
      readonly name: "roleId";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly discriminantValue: 2;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "uint16";
      };
    }, {
      readonly name: "addPermissions";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "bool";
        };
      };
    }, {
      readonly name: "removePermissions";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "bool";
        };
      };
    }];
  };
  get _isNone(): boolean;
  set none(_: true);
  get _isAllAccess(): boolean;
  set allAccess(_: true);
  /**
* Grant permissions for the given role.
*
*/
  get roleId(): number;
  get _isRoleId(): boolean;
  set roleId(value: number);
  _adoptAddPermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownAddPermissions(): $.Orphan<$.List<boolean>>;
  /**
* Permissions to add on top of those granted above.
*
*/
  get addPermissions(): $.List<boolean>;
  _hasAddPermissions(): boolean;
  _initAddPermissions(length: number): $.List<boolean>;
  set addPermissions(value: $.List<boolean>);
  _adoptRemovePermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownRemovePermissions(): $.Orphan<$.List<boolean>>;
  /**
* Permissions to remove from those granted above.
*
*/
  get removePermissions(): $.List<boolean>;
  _hasRemovePermissions(): boolean;
  _initRemovePermissions(length: number): $.List<boolean>;
  set removePermissions(value: $.List<boolean>);
  toString(): string;
  which(): ViewSharingLink_RoleAssignment_Which;
}
export declare class ViewSharingLink_GetRoleAssignment$Params extends $.Struct {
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
export declare class ViewSharingLink_GetRoleAssignment$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "var";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 16929688183373992345n;
        readonly typeIdHex: "eaf255b498229199";
        readonly displayName: "Assignable";
      };
    }];
  };
  get var(): Assignable$Client;
  set var(value: Assignable$Client);
  toString(): string;
}
export declare class ViewSharingLink_GetRoleAssignment$Results$Promise {
  pipeline: $.Pipeline<any, any, ViewSharingLink_GetRoleAssignment$Results>;
  constructor(pipeline: $.Pipeline<any, any, ViewSharingLink_GetRoleAssignment$Results>);
  getVar(): Assignable$Client;
  promise(): Promise<ViewSharingLink_GetRoleAssignment$Results>;
}
export declare class ViewSharingLink$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly ownMethods: [
    $.Method<ViewSharingLink_GetRoleAssignment$Params, ViewSharingLink_GetRoleAssignment$Results>
  ];
  static readonly methods: $.Method<any, any>[];
  getPetname(...args: Parameters<SharingLink$Client["getPetname"]>): ReturnType<SharingLink$Client["getPetname"]>;
  /**
* Returns an Assignable containing a RoleAssignment.
*
*/
  getRoleAssignment(paramsFunc?: (params: ViewSharingLink_GetRoleAssignment$Params) => void): ViewSharingLink_GetRoleAssignment$Results$Promise;
}
export interface ViewSharingLink$Server$Target extends SharingLink$Server$Target {
  getRoleAssignment(params: ViewSharingLink_GetRoleAssignment$Params, results: ViewSharingLink_GetRoleAssignment$Results): Promise<void>;
}
export declare class ViewSharingLink$Server extends $.Server {
  readonly target: ViewSharingLink$Server$Target;
  constructor(target: ViewSharingLink$Server$Target);
  client(): ViewSharingLink$Client;
}
/**
* A SharingLink for a UiView. These links can be attenuated with permissions.
*
*/
export declare class ViewSharingLink extends $.Interface {
  static readonly RoleAssignment: typeof ViewSharingLink_RoleAssignment;
  static readonly Client: typeof ViewSharingLink$Client;
  static readonly Server: typeof ViewSharingLink$Server;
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
export declare class GrainInfo_User extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "identityId";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "credentialIds";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "text";
        };
      };
    }, {
      readonly name: "profile";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 15262913874551241967n;
        readonly typeIdHex: "d3d0c34d7201fcef";
        readonly displayName: "Profile";
      };
    }];
  };
  /**
* Identity ID of this user within the app.
*
*/
  get identityId(): string;
  set identityId(value: string);
  _adoptCredentialIds(value: $.Orphan<$.List<string>>): void;
  _disownCredentialIds(): $.Orphan<$.List<string>>;
  /**
* The user's login credential IDs. If a user with a matching credential visits the restored
* grain, they will regain the same identity. Credential IDs are consistent across differnt
* Sandstorm servers (as long as the same authentication mechanisms are used), so this can allow
* identities to be restored even on a new server.
*
* Non-login credentials are not included because those credentials could be shared by multiple
* users. However, non-login credentials could be used for matching when restoring identities
* later.
*
*/
  get credentialIds(): $.List<string>;
  _hasCredentialIds(): boolean;
  _initCredentialIds(length: number): $.List<string>;
  set credentialIds(value: $.List<string>);
  _adoptProfile(value: $.Orphan<Profile>): void;
  _disownProfile(): $.Orphan<Profile>;
  /**
* User's profile. Could be useful to allow the human owner of the restored grain to manually
* remap identities.
*
*/
  get profile(): Profile;
  _hasProfile(): boolean;
  _initProfile(): Profile;
  set profile(value: Profile);
  toString(): string;
}
/**
* Format of metadata file stored in grain backups.
*
*/
export declare class GrainInfo extends $.Struct {
  static readonly User: typeof GrainInfo_User;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "appId";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "appVersion";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint32";
      };
    }, {
      readonly name: "title";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "ownerIdentityId";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "users";
      readonly codeOrder: 4;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 11459329370430787104n;
          readonly typeIdHex: "9f07b75928ba4e20";
          readonly displayName: "User";
        };
      };
    }, {
      readonly name: "originalGrainId";
      readonly codeOrder: 5;
      readonly ordinal: 5;
      readonly kind: "slot";
      readonly offset: 4;
      readonly type: {
        readonly kind: "text";
      };
    }];
  };
  static _Users: $.ListCtor<GrainInfo_User>;
  get appId(): string;
  set appId(value: string);
  get appVersion(): number;
  set appVersion(value: number);
  get title(): string;
  set title(value: string);
  get ownerIdentityId(): string;
  set ownerIdentityId(value: string);
  _adoptUsers(value: $.Orphan<$.List<GrainInfo_User>>): void;
  _disownUsers(): $.Orphan<$.List<GrainInfo_User>>;
  /**
* Record of users with who had accessed this grain. This can be used to ensure that if a restored
* grain is shared with the same users, they receive the same identities, rather than appearing
* to be new people.
*
*/
  get users(): $.List<GrainInfo_User>;
  _hasUsers(): boolean;
  _initUsers(length: number): $.List<GrainInfo_User>;
  set users(value: $.List<GrainInfo_User>);
  /**
* The grain's original ID. With admin approval, grains could be allowed to receive the same IDs
* when restored on a new server.
*
*/
  get originalGrainId(): string;
  set originalGrainId(value: string);
  toString(): string;
}
export declare class AppPersistent_Save$Params extends $.Struct {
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
export declare class AppPersistent_Save$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "objectId";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }, {
      readonly name: "label";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 10042384445291094601n;
        readonly typeIdHex: "8b5db772377be249";
        readonly displayName: "LocalizedText";
      };
    }];
  };
  _adoptObjectId(value: $.Orphan<$.Pointer>): void;
  _disownObjectId(): $.Orphan<$.Pointer>;
  get objectId(): $.Pointer;
  _hasObjectId(): boolean;
  set objectId(value: $.Pointer);
  _adoptLabel(value: $.Orphan<LocalizedText>): void;
  _disownLabel(): $.Orphan<LocalizedText>;
  get label(): LocalizedText;
  _hasLabel(): boolean;
  _initLabel(): LocalizedText;
  set label(value: LocalizedText);
  toString(): string;
}
export declare class AppPersistent_Save$Results$Promise {
  pipeline: $.Pipeline<any, any, AppPersistent_Save$Results>;
  constructor(pipeline: $.Pipeline<any, any, AppPersistent_Save$Results>);
  promise(): Promise<AppPersistent_Save$Results>;
}
export declare class AppPersistent$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<AppPersistent_Save$Params, AppPersistent_Save$Results>
  ];
  /**
* Saves the capability to disk (if it isn't there already) and then returns the object ID which
* can be passed to `MainView.restore()` to restore it later.
*
* The grain owner will be able to inspect externally-held capabilities via the UI. `label` will
* be shown there and should briefly describe what this capability represents.
*
* Note that Sandstorm compares all object IDs your app produces for equality (using Cap'n Proto
* canonicalization rules) so that it can recognize when the same object is saved multiple times.
* `MainView.drop()` will be called when all such references have been dropped by their respective
* clients.
*
* TODO(cleanup): How does `label` here relate to `PowerboxDisplayInfo` on `offer()` and
*   `fulfillRequest()`? Maybe `label` here should actually be `PowerboxDisplayInfo` and those
*   other methods shouldn't take that parameter?
*
*/
  save(paramsFunc?: (params: AppPersistent_Save$Params) => void): AppPersistent_Save$Results$Promise;
}
export interface AppPersistent$Server$Target {
  save(params: AppPersistent_Save$Params, results: AppPersistent_Save$Results): Promise<void>;
}
export declare class AppPersistent$Server extends $.Server {
  readonly target: AppPersistent$Server$Target;
  constructor(target: AppPersistent$Server$Target);
  client(): AppPersistent$Client;
}
/**
* To make an object implemented by your own app persistent, implement this interface.
*
* `AppObjectId` is a structure like a URL which identifies a specific object within your app.
* You may define this structure any way you want. For example, it could literally be a string
* URL, or it could be a database ID, or it could actually be a serialized representation of an
* object that isn't actually stored anywhere (like a "data URL").
*
* Other apps and external clients will never actually see your `AppObjectId`; it is stored by
* Sandstorm itself, and clients only see an opaque token. Therefore, you need not encrypt, sign,
* authenticate, or obfuscate this structure. Moreover, Sandstorm will ensure that only clients
* who previously saved the object are able to restore it.
*
* Note: This interface is called `AppPersistent` rather than just `Persistent` to distinguish it
*   from Cap'n Proto's `Persistent` interface, which is a more general (and more confusing)
*   version of this concept. Many things that the general Cap'n Proto `Persistent` must deal
*   with are handled by Sandstorm, so Sandstorm apps need not think about them. Cap'n Proto
*   also uses the term `SturdyRef` rather than `ObjectId` -- the major difference is that
*   `SturdyRef` is cryptographically secure whereas `ObjectId` need not be because it is
*   protected by the platform.
*
* TODO(cleanup): Consider eliminating Cap'n Proto's `Persistent` interface in favor of having
*   every realm define their own interface. Might actually be less confusing.
*
*/
export declare class AppPersistent extends $.Interface {
  static readonly Client: typeof AppPersistent$Client;
  static readonly Server: typeof AppPersistent$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<AppPersistent_Save$Params, AppPersistent_Save$Results>];
  };
  toString(): string;
}
export declare class MainView_Restore$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "objectId";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }];
  };
  _adoptObjectId(value: $.Orphan<$.Pointer>): void;
  _disownObjectId(): $.Orphan<$.Pointer>;
  get objectId(): $.Pointer;
  _hasObjectId(): boolean;
  set objectId(value: $.Pointer);
  toString(): string;
}
export declare class MainView_Restore$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "cap";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }];
  };
  _adoptCap(value: $.Orphan<$.Pointer>): void;
  _disownCap(): $.Orphan<$.Pointer>;
  get cap(): $.Pointer;
  _hasCap(): boolean;
  set cap(value: $.Pointer);
  toString(): string;
}
export declare class MainView_Restore$Results$Promise {
  pipeline: $.Pipeline<any, any, MainView_Restore$Results>;
  constructor(pipeline: $.Pipeline<any, any, MainView_Restore$Results>);
  promise(): Promise<MainView_Restore$Results>;
}
export declare class MainView_Drop$Params extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "objectId";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }];
  };
  _adoptObjectId(value: $.Orphan<$.Pointer>): void;
  _disownObjectId(): $.Orphan<$.Pointer>;
  get objectId(): $.Pointer;
  _hasObjectId(): boolean;
  set objectId(value: $.Pointer);
  toString(): string;
}
export declare class MainView_Drop$Results extends $.Struct {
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
export declare class MainView_Drop$Results$Promise {
  pipeline: $.Pipeline<any, any, MainView_Drop$Results>;
  constructor(pipeline: $.Pipeline<any, any, MainView_Drop$Results>);
  promise(): Promise<MainView_Drop$Results>;
}
export declare class MainView$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly ownMethods: [
    $.Method<MainView_Restore$Params, MainView_Restore$Results>,
    $.Method<MainView_Drop$Params, MainView_Drop$Results>
  ];
  static readonly methods: $.Method<any, any>[];
  getViewInfo(...args: Parameters<UiView$Client["getViewInfo"]>): ReturnType<UiView$Client["getViewInfo"]>;
  newSession(...args: Parameters<UiView$Client["newSession"]>): ReturnType<UiView$Client["newSession"]>;
  newRequestSession(...args: Parameters<UiView$Client["newRequestSession"]>): ReturnType<UiView$Client["newRequestSession"]>;
  newOfferSession(...args: Parameters<UiView$Client["newOfferSession"]>): ReturnType<UiView$Client["newOfferSession"]>;
  /**
* Restore a live object corresponding to an `AppObjectId`. See `AppPersistent`, above.
*
* Apps only need to implement this if they publish persistent capabilities (not including the
* main UiView).
*
*/
  restore(paramsFunc?: (params: MainView_Restore$Params) => void): MainView_Restore$Results$Promise;
  /**
* Indicates that all external persistent references to the given persistent object have been
* dropped. Depending on the nature of the underlying object, the app may wish to delete it at
* this point.
*
* Note that this method is unreliable. Drop notifications rely on cooperation from the client,
* who has to explicitly call `drop()` on their end when they discard the reference. Buggy clients
* may forget to do this. Clients that are destroyed in a fire may have no opportunity to do this.
* (This differs from live capabilities, which are tied to an ephemeral connection and implicitly
* dropped when that connection is closed.)
*
* That said, Sandstorm gives the grain owner the ability to inspect incoming refs and revoke them
* explicitly. If all refs to this object are revoked, then Sandstorm will call `drop()`.
*
* In some rare cases, `drop()` may be called more than once on the same object. The app should
* make sure `drop()` is idempotent.
*
*/
  drop(paramsFunc?: (params: MainView_Drop$Params) => void): MainView_Drop$Results$Promise;
}
export interface MainView$Server$Target extends UiView$Server$Target {
  restore(params: MainView_Restore$Params, results: MainView_Restore$Results): Promise<void>;
  drop(params: MainView_Drop$Params, results: MainView_Drop$Results): Promise<void>;
}
export declare class MainView$Server extends $.Server {
  readonly target: MainView$Server$Target;
  constructor(target: MainView$Server$Target);
  client(): MainView$Client;
}
/**
* The default (bootstrap) interface exported by a grain to the supervisor when it comes up is
* actually `MainView`. Only the Supervisor sees this interface. It proxies the `UiView` subset
* of the interface to the rest of the world, and automatically makes that capability persistent,
* so that a simple app can completely avoid implementing persistence.
*
* `AppObjectId` is a structure type defined by the app which identifies persistent objects
* within the app, like a URL. See `AppPersistent`, above.
*
*/
export declare class MainView extends $.Interface {
  static readonly Client: typeof MainView$Client;
  static readonly Server: typeof MainView$Server;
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
