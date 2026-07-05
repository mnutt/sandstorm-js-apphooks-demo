import * as $ from "@mnutt/capnp-es";
import { Identity$Client } from "./identity.js";
import { Handle$Client, LocalizedText } from "./util.js";
export declare const _capnpFileId = 11880497830467417082n;
export declare class ActivityEvent_ThreadInfo extends $.Struct {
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
      readonly name: "title";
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
  /**
* Like ActivityEvent.path, but identifies the path to the thread in general. For subscription
* purposes, a thread must be uniquely identified by its path.
*
*/
  get path(): string;
  set path(value: string);
  _adoptTitle(value: $.Orphan<LocalizedText>): void;
  _disownTitle(): $.Orphan<LocalizedText>;
  /**
* The title of the thread, e.g. for use in an email subject line. Note that if a thread's title
* changes, it may cause email notifications related to the therad to form a new thread, since
* email clients commonly create email threads based on subject line.
*
*/
  get title(): LocalizedText;
  _hasTitle(): boolean;
  _initTitle(): LocalizedText;
  set title(value: LocalizedText);
  toString(): string;
}
/**
* Information about a specific user's relationship with this event. At least one of the fields
* other than `identityId` should be non-default, otherwise listing the user has no purpose.
*
*/
export declare class ActivityEvent_User extends $.Struct {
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
    }, {
      readonly name: "mentioned";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "subscribed";
      readonly codeOrder: 2;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "canView";
      readonly codeOrder: 3;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "bool";
      };
    }];
  };
  get identity(): Identity$Client;
  set identity(value: Identity$Client);
  /**
* This user is explicitly "mentioned" by this event, e.g. like an @-mention on Twitter or
* GitHub. In the activity log, the event may explicitly show who was mentioned, and mentioned
* users may be notified even if they are not explicitly subscribed to the event.
*
* Note that if you want a user to be notified but they *aren't* actually "mentioned" by the
* event, you may want to use `subscribed`, below, instead. As a rule of thumb, think about
* how to complete this sentence: "You received this notification because _______" If the blank
* should say "you were mentioned", then set `mentioned = true`. If it would say "you are
* subscribed to this thread" (or something like that), set `subscribed = true`.
*
*/
  get mentioned(): boolean;
  set mentioned(value: boolean);
  /**
* Set true if the application manages a concept of "subscriptions" internally (rather than
* letting Sandstorm do it), and that according to this internal computation, the user is
* "subscribed" to this event. The effect of this is that the user will be notified of the
* event even though it doesn't specifically "mention" them. The user may be informed that they
* are being notified because they are subscribed.
*
* Generally, an app should *not* use this field if it uses `autoSubscribeToThread`,
* `autoSubscribeToGrain`, or the Sandstorm APIs for notification subscriptions. Only use this
* field if your app is implementing its own notion of subscriptions.
*
*/
  get subscribed(): boolean;
  set subscribed(value: boolean);
  /**
* This user can view this event *even if* they do not meet the `requiredPermission` in the
* type definition. (However, if the user has no access to the grain at all, they still will
* not see the event.) This flag is useful when the app is doing its own internal access control
* rather than relying strictly on Sandstorm permissions.
*
*/
  get canView(): boolean;
  set canView(value: boolean);
  toString(): string;
}
/**
* Describes an event in a grain's activity feed / log.
*
* Call SessionContext.activity() to post new activity. The activity is attributed to the user
* whose SessionContext was used.
*
*/
export declare class ActivityEvent extends $.Struct {
  static readonly ThreadInfo: typeof ActivityEvent_ThreadInfo;
  static readonly User: typeof ActivityEvent_User;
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
      readonly name: "thread";
      readonly codeOrder: 1;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 3;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 17550575415674780228n;
        readonly typeIdHex: "f3902b5a86ffba44";
        readonly displayName: "ThreadInfo";
      };
    }, {
      readonly name: "notification";
      readonly codeOrder: 2;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 15256492163212834691n;
        readonly typeIdHex: "d3b9f2ca42d4f783";
        readonly displayName: "NotificationDisplayInfo";
      };
    }, {
      readonly name: "type";
      readonly codeOrder: 3;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "uint16";
      };
    }, {
      readonly name: "users";
      readonly codeOrder: 4;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 13496463018885158519n;
          readonly typeIdHex: "bb4d119bbcd89677";
          readonly displayName: "User";
        };
      };
    }];
  };
  static _Users: $.ListCtor<ActivityEvent_User>;
  /**
* Path (as in, URL) within the grain where the user can see this activity. Users inspecting the
* event will be linked to this location. Visiting this path implicitly marks the event as "read".
*
* This should NOT include a leading '/'. (So, an empty string -- the default -- goes to the grain
* root).
*
*/
  get path(): string;
  set path(value: string);
  _adoptThread(value: $.Orphan<ActivityEvent_ThreadInfo>): void;
  _disownThread(): $.Orphan<ActivityEvent_ThreadInfo>;
  /**
* If this event is a member of a "thread", information about that thread. For example, in an
* issue tracker app, all comments on an issue would be part of the same "thread". Threads are
* important for deciding who gets notified and for grouping those notifications: a user might
* subscribe to a particular thread, and e.g. email notifications related to a thread may be
* designed to appear as a single email thread.
*
*/
  get thread(): ActivityEvent_ThreadInfo;
  _hasThread(): boolean;
  _initThread(): ActivityEvent_ThreadInfo;
  set thread(value: ActivityEvent_ThreadInfo);
  _adoptNotification(value: $.Orphan<NotificationDisplayInfo>): void;
  _disownNotification(): $.Orphan<NotificationDisplayInfo>;
  /**
* Optional metadata used to render a notification about this event. This metadata is not stored
* in the activity log long-term. It is used e.g. to construct a notification email message or
* to display in the notification "bell" menu (discarded once the notification is dismissed).
*
* It is OK to leave this null for simple events, especially events that don't by default send
* notifications.
*
*/
  get notification(): NotificationDisplayInfo;
  _hasNotification(): boolean;
  _initNotification(): NotificationDisplayInfo;
  set notification(value: NotificationDisplayInfo);
  /**
* Event type; index into UiView.ViewInfo.eventTypes. Users are able to choose which types of
* events should notify them.
*
*/
  get type(): number;
  set type(value: number);
  _adoptUsers(value: $.Orphan<$.List<ActivityEvent_User>>): void;
  _disownUsers(): $.Orphan<$.List<ActivityEvent_User>>;
  /**
* List of user identities connected to this event.
*
*/
  get users(): $.List<ActivityEvent_User>;
  _hasUsers(): boolean;
  _initUsers(length: number): $.List<ActivityEvent_User>;
  set users(value: $.List<ActivityEvent_User>);
  toString(): string;
}
export declare const ActivityTypeDef_RequiredPermission_Which: {
  /**
* All users who have any access to this grain are allowed to observe this event.
*
*/
  readonly EVERYONE: 0;
  /**
* Users who have the given permission are allowed to observe this event.
*
*/
  readonly PERMISSION_INDEX: 1;
  /**
* Only users explicitly listed.
*
*/
  readonly EXPLICIT_LIST: 2;
};
export type ActivityTypeDef_RequiredPermission_Which = (typeof ActivityTypeDef_RequiredPermission_Which)[keyof typeof ActivityTypeDef_RequiredPermission_Which];
/**
* Who is allowed to observe events of this type?
*
*/
export declare class ActivityTypeDef_RequiredPermission extends $.Struct {
  static readonly EVERYONE: 0;
  static readonly PERMISSION_INDEX: 1;
  static readonly EXPLICIT_LIST: 2;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "everyone";
      readonly codeOrder: 0;
      readonly ordinal: 3;
      readonly discriminantValue: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "void";
      };
    }, {
      readonly name: "permissionIndex";
      readonly codeOrder: 1;
      readonly ordinal: 4;
      readonly discriminantValue: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "uint16";
      };
    }, {
      readonly name: "explicitList";
      readonly codeOrder: 2;
      readonly ordinal: 5;
      readonly discriminantValue: 2;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "void";
      };
    }];
  };
  get _isEveryone(): boolean;
  set everyone(_: true);
  /**
* Users who have the given permission are allowed to observe this event.
*
*/
  get permissionIndex(): number;
  get _isPermissionIndex(): boolean;
  set permissionIndex(value: number);
  get _isExplicitList(): boolean;
  set explicitList(_: true);
  toString(): string;
  which(): ActivityTypeDef_RequiredPermission_Which;
}
export declare class ActivityTypeDef extends $.Struct {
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
      readonly name: "requiredPermission";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "group";
      readonly type: {
        readonly kind: "group";
        readonly typeId: 11066872903540891855n;
        readonly typeIdHex: "99956e455df360cf";
        readonly displayName: "requiredPermission";
      };
    }, {
      readonly name: "obsolete";
      readonly codeOrder: 4;
      readonly ordinal: 6;
      readonly kind: "slot";
      readonly offset: 32;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "notifySubscribers";
      readonly codeOrder: 5;
      readonly ordinal: 7;
      readonly kind: "slot";
      readonly offset: 33;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "autoSubscribeToThread";
      readonly codeOrder: 6;
      readonly ordinal: 8;
      readonly kind: "slot";
      readonly offset: 34;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "autoSubscribeToGrain";
      readonly codeOrder: 7;
      readonly ordinal: 9;
      readonly kind: "slot";
      readonly offset: 35;
      readonly type: {
        readonly kind: "bool";
      };
    }, {
      readonly name: "suppressUnread";
      readonly codeOrder: 8;
      readonly ordinal: 10;
      readonly kind: "slot";
      readonly offset: 36;
      readonly type: {
        readonly kind: "bool";
      };
    }];
    defaultObsolete: DataView<ArrayBufferLike>;
  };
  /**
* Name of the type, used as an identifier for the type in cases where string names
* are preferred. These names will never be used in Cap'n Proto interfaces, but could show up in
* HTTP or JSON translations.
*
* The name must be a valid identifier (alphanumerics only, starting with a letter) and must be
* unique among all types defined for a particular UiView.
*
*/
  get name(): string;
  set name(value: string);
  _adoptVerbPhrase(value: $.Orphan<LocalizedText>): void;
  _disownVerbPhrase(): $.Orphan<LocalizedText>;
  /**
* Text of a verb phrase describing what the acting user did, e.g.:
* * "edited document"
* * "created new comment"
* * "replied to comment"
*
* The activity log, when displayed, may contain text like:
*
*     Kenton Varda - 3 hours ago
*     * edited document x13
*     * created new comment
*     * replied to comment x2
*     Jade Wang - 2 hours ago
*     * replied to comment x3
*     * edited document x5
*
*/
  get verbPhrase(): LocalizedText;
  _hasVerbPhrase(): boolean;
  _initVerbPhrase(): LocalizedText;
  set verbPhrase(value: LocalizedText);
  _adoptDescription(value: $.Orphan<LocalizedText>): void;
  _disownDescription(): $.Orphan<LocalizedText>;
  /**
* Prose describing what this activity type means, suitable for a tool tip or similar help text.
* Optional.
*
*/
  get description(): LocalizedText;
  _hasDescription(): boolean;
  _initDescription(): LocalizedText;
  set description(value: LocalizedText);
  /**
* Who is allowed to observe events of this type?
*
*/
  get requiredPermission(): ActivityTypeDef_RequiredPermission;
  _initRequiredPermission(): ActivityTypeDef_RequiredPermission;
  /**
* If true, this activity type was relevant in a previous version of the application but is no
* longer used. The activity type will be hidden from the notification settings (and any events
* of this type will not generate notifications).
*
*/
  get obsolete(): boolean;
  set obsolete(value: boolean);
  /**
* Should subscribers to this event (including subscribers to the event's thread, if any, and
* subscribers to the event's grain) receive a notification of this event, by default?
*
* Note that when the user explicitly subscribes through the UI, they will have the opportunity
* to choose exactly which event types they want to produce notifications. Moreover, when an app
* provides a "subscribe" button in its own UI, and the user clicks it, the app can specify
* different defaults that should apply to that button.
*
* Therefore, the `notifySubscribers` bit primarily serves two purposes:
* - It applies to auto-subscriptions as created due to the `autoSubscribeToThread` or
*   `autoSubscribeToGrain` bits (below).
* - It applies when an update to the app defines a new type of event. Users who are subscribed
*   to other kinds of notifications will be subscribed to the new notification type if and only
*   if it has `notifySubscribers = true`.
*
*/
  get notifySubscribers(): boolean;
  set notifySubscribers(value: boolean);
  /**
* Should the author of this event automatically become subscribed to the thread of which it is
* a part? (If the event has no threadPath, this option has no effect.)
*
* Such an automatic subscription specifically subscribes the user to events which have
* `notifySubscribers = true` (above).
*
*/
  get autoSubscribeToThread(): boolean;
  set autoSubscribeToThread(value: boolean);
  /**
* Should the author of this event automatically become subscribed to the grain?
*
* Such an automatic subscription specifically subscribes the user to events which have
* `notifySubscribers = true` (above).
*
*/
  get autoSubscribeToGrain(): boolean;
  set autoSubscribeToGrain(value: boolean);
  /**
* If true, this kind of activity does not cause the grain to be marked "unread". This is useful
* for activities that should be logged but don't need attention.
*
*/
  get suppressUnread(): boolean;
  set suppressUnread(value: boolean);
  toString(): string;
}
export declare class NotificationDisplayInfo extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "caption";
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
    }];
  };
  _adoptCaption(value: $.Orphan<LocalizedText>): void;
  _disownCaption(): $.Orphan<LocalizedText>;
  /**
* Text to display inside the notification box.
*
*/
  get caption(): LocalizedText;
  _hasCaption(): boolean;
  _initCaption(): LocalizedText;
  set caption(value: LocalizedText);
  toString(): string;
}
export declare class NotificationTarget_AddOngoing$Params extends $.Struct {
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
export declare class NotificationTarget_AddOngoing$Results extends $.Struct {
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
export declare class NotificationTarget_AddOngoing$Results$Promise {
  pipeline: $.Pipeline<any, any, NotificationTarget_AddOngoing$Results>;
  constructor(pipeline: $.Pipeline<any, any, NotificationTarget_AddOngoing$Results>);
  getHandle(): Handle$Client;
  promise(): Promise<NotificationTarget_AddOngoing$Results>;
}
export declare class NotificationTarget$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<NotificationTarget_AddOngoing$Params, NotificationTarget_AddOngoing$Results>
  ];
  /**
* Sends an ongoing notification to the notification target. `notification` must be persistent.
* The notification is removed when the returned `handle` is dropped. The handle is persistent.
*
*/
  addOngoing(paramsFunc?: (params: NotificationTarget_AddOngoing$Params) => void): NotificationTarget_AddOngoing$Results$Promise;
}
export interface NotificationTarget$Server$Target {
  addOngoing(params: NotificationTarget_AddOngoing$Params, results: NotificationTarget_AddOngoing$Results): Promise<void>;
}
export declare class NotificationTarget$Server extends $.Server {
  readonly target: NotificationTarget$Server$Target;
  constructor(target: NotificationTarget$Server$Target);
  client(): NotificationTarget$Client;
}
/**
* Represents a destination for notifications; usually, a user.
*
* TODO(someday): Expand on this and move it into `grain.capnp` when notifications are
*   fully-implemented.
*
*/
export declare class NotificationTarget extends $.Interface {
  static readonly Client: typeof NotificationTarget$Client;
  static readonly Server: typeof NotificationTarget$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<NotificationTarget_AddOngoing$Params, NotificationTarget_AddOngoing$Results>];
  };
  toString(): string;
}
export declare class OngoingNotification_Cancel$Params extends $.Struct {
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
export declare class OngoingNotification_Cancel$Results extends $.Struct {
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
export declare class OngoingNotification_Cancel$Results$Promise {
  pipeline: $.Pipeline<any, any, OngoingNotification_Cancel$Results>;
  constructor(pipeline: $.Pipeline<any, any, OngoingNotification_Cancel$Results>);
  promise(): Promise<OngoingNotification_Cancel$Results>;
}
export declare class OngoingNotification$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<OngoingNotification_Cancel$Params, OngoingNotification_Cancel$Results>
  ];
  /**
* Informs the notification creator that the user has requested cancellation of the task
* underlying this notification.
*
* In the case of a `SandstormApi.stayAwake()` notification, after `cancel()` is called, the app
* will no longer be held awake, so should prepare for shutdown.
*
* TODO(someday): We could allow the app to return some text to display to the user asking if
*   they really want to shut down.
*
*/
  cancel(paramsFunc?: (params: OngoingNotification_Cancel$Params) => void): OngoingNotification_Cancel$Results$Promise;
}
export interface OngoingNotification$Server$Target {
  cancel(params: OngoingNotification_Cancel$Params, results: OngoingNotification_Cancel$Results): Promise<void>;
}
export declare class OngoingNotification$Server extends $.Server {
  readonly target: OngoingNotification$Server$Target;
  constructor(target: OngoingNotification$Server$Target);
  client(): OngoingNotification$Client;
}
/**
* Callback interface passed to the platform when registering a persistent notification.
*
*/
export declare class OngoingNotification extends $.Interface {
  static readonly Client: typeof OngoingNotification$Client;
  static readonly Server: typeof OngoingNotification$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<OngoingNotification_Cancel$Params, OngoingNotification_Cancel$Results>];
  };
  toString(): string;
}
