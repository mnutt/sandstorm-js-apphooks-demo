import * as $ from "@mnutt/capnp-es";
import { LocalizedText, StaticAsset$Client } from "./util.js";
export declare const _capnpFileId = 14421107143232814373n;
/**
* Tag to be used in a `PowerboxDescriptor` to describe an `Identity`.
*
*/
export declare class Identity_PowerboxTag extends $.Struct {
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
          readonly kind: "bool";
        };
      };
    }];
  };
  _adoptPermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownPermissions(): $.Orphan<$.List<boolean>>;
  /**
* In a query, the permissions that the requester wishes to be held by the identity. When
* the powerbox UI asks the user to select a role, it hides any roles that do not provide all of
* these permissions.
*
* In a fulfillment, the current permissions actually held by the identity.
*
*/
  get permissions(): $.List<boolean>;
  _hasPermissions(): boolean;
  _initPermissions(length: number): $.List<boolean>;
  set permissions(value: $.List<boolean>);
  toString(): string;
}
export declare class Identity_GetProfile$Params extends $.Struct {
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
export declare class Identity_GetProfile$Results extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "profile";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "struct";
        readonly typeId: 15262913874551241967n;
        readonly typeIdHex: "d3d0c34d7201fcef";
        readonly displayName: "Profile";
      };
    }];
  };
  _adoptProfile(value: $.Orphan<Profile>): void;
  _disownProfile(): $.Orphan<Profile>;
  get profile(): Profile;
  _hasProfile(): boolean;
  _initProfile(): Profile;
  set profile(value: Profile);
  toString(): string;
}
export declare class Identity_GetProfile$Results$Promise {
  pipeline: $.Pipeline<any, any, Identity_GetProfile$Results>;
  constructor(pipeline: $.Pipeline<any, any, Identity_GetProfile$Results>);
  promise(): Promise<Identity_GetProfile$Results>;
}
export declare class Identity$Client {
  client: $.Client;
  static readonly interfaceId: bigint;
  constructor(client: $.Client);
  static readonly methods: [
    $.Method<Identity_GetProfile$Params, Identity_GetProfile$Results>
  ];
  /**
* Get the identity's current profile.
*
*/
  getProfile(paramsFunc?: (params: Identity_GetProfile$Params) => void): Identity_GetProfile$Results$Promise;
}
export interface Identity$Server$Target {
  getProfile(params: Identity_GetProfile$Params, results: Identity_GetProfile$Results): Promise<void>;
}
export declare class Identity$Server extends $.Server {
  readonly target: Identity$Server$Target;
  constructor(target: Identity$Server$Target);
  client(): Identity$Client;
}
/**
* Represents a user identity.
*
* Things you can do:
* - Mention the identity on activity events to send notifications. See ActivityEvent in
*   activity.capnp.
* - Powerbox-request an Identity to have the user choose from among their contacts. Note that the
*   user will be prompted to share the grain with the target identity.
* - offer() the identity to the user in order to let them see the identity's profile card and
*   choose to add the identity to their contacts. You could do this e.g. when the user clicks
*   on the identity's name in your app's UI. (TODO(someday): Not implemented yet.)
*
* This capability is always persistable.
*
*/
export declare class Identity extends $.Interface {
  static readonly PowerboxTag: typeof Identity_PowerboxTag;
  static readonly Client: typeof Identity$Client;
  static readonly Server: typeof Identity$Server;
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    methods: [$.Method<Identity_GetProfile$Params, Identity_GetProfile$Results>];
  };
  toString(): string;
}
export declare const Profile_Pronouns: {
  /**
* "they"
*
*/
  readonly NEUTRAL: 0;
  /**
* "he" / "him"
*
*/
  readonly MALE: 1;
  /**
* "she" / "her"
*
*/
  readonly FEMALE: 2;
  /**
* "it"
*
*/
  readonly ROBOT: 3;
};
export type Profile_Pronouns = (typeof Profile_Pronouns)[keyof typeof Profile_Pronouns];
/**
* Personal information provided by a user, intended to be displayed to other users when
* they come in contact.
*
*/
export declare class Profile extends $.Struct {
  static readonly Pronouns: {
    /**
  * "they"
  *
  */
    readonly NEUTRAL: 0;
    /**
  * "he" / "him"
  *
  */
    readonly MALE: 1;
    /**
  * "she" / "her"
  *
  */
    readonly FEMALE: 2;
    /**
  * "it"
  *
  */
    readonly ROBOT: 3;
  };
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "displayName";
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
      readonly name: "preferredHandle";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "picture";
      readonly codeOrder: 2;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 18067138105657893439n;
        readonly typeIdHex: "fabb5e621fa9a23f";
        readonly displayName: "StaticAsset";
      };
    }, {
      readonly name: "pronouns";
      readonly codeOrder: 3;
      readonly ordinal: 3;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "enum";
        readonly typeId: 9544585354598263553n;
        readonly typeIdHex: "84752dcf8539ab01";
        readonly displayName: "Pronouns";
      };
    }];
  };
  _adoptDisplayName(value: $.Orphan<LocalizedText>): void;
  _disownDisplayName(): $.Orphan<LocalizedText>;
  /**
* Name by which to identify this user within the user interface.  For example, if two users are
* editing a document simultaneously, the application may display each user's cursor position to
* the other, labeled with the respective display names.  As the users edit the document, the
* document's history may be annotated with the display name of the user who made each change.
* Display names are NOT unique nor stable:  two users could potentially have the same display
* name and a user's display name could change.
*
*/
  get displayName(): LocalizedText;
  _hasDisplayName(): boolean;
  _initDisplayName(): LocalizedText;
  set displayName(value: LocalizedText);
  /**
* The user's preferred "handle", as set in their account settings. This is guaranteed to be
* composed only of lowercase English letters, digits, and underscores, and will not start with
* a digit. It is NOT guaranteed to be unique; if your app dislikes duplicate handles, it must
* check for them and do something about them.
*
*/
  get preferredHandle(): string;
  set preferredHandle(value: string);
  /**
* The user's profile picture, appropriate for displaying in a 64x64 context.
*
*/
  get picture(): StaticAsset$Client;
  set picture(value: StaticAsset$Client);
  /**
* Indicates which pronouns the user prefers you use to refer to them.
*
*/
  get pronouns(): Profile_Pronouns;
  set pronouns(value: Profile_Pronouns);
  toString(): string;
}
/**
* Information about the user opening a new session, including a snapshot of the user's
* profile.
*
* TODO(soon):  More details:
* - Sharing/authority chain:  "Carol (via Bob, via Alice)"
*
*/
export declare class UserInfo extends $.Struct {
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "displayName";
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
      readonly name: "preferredHandle";
      readonly codeOrder: 1;
      readonly ordinal: 4;
      readonly kind: "slot";
      readonly offset: 4;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "pictureUrl";
      readonly codeOrder: 2;
      readonly ordinal: 6;
      readonly kind: "slot";
      readonly offset: 5;
      readonly type: {
        readonly kind: "text";
      };
    }, {
      readonly name: "pronouns";
      readonly codeOrder: 3;
      readonly ordinal: 5;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "enum";
        readonly typeId: 9544585354598263553n;
        readonly typeIdHex: "84752dcf8539ab01";
        readonly displayName: "Pronouns";
      };
    }, {
      readonly name: "deprecatedPermissionsBlob";
      readonly codeOrder: 4;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 1;
      readonly type: {
        readonly kind: "data";
      };
    }, {
      readonly name: "permissions";
      readonly codeOrder: 5;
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
      readonly name: "identityId";
      readonly codeOrder: 6;
      readonly ordinal: 2;
      readonly kind: "slot";
      readonly offset: 2;
      readonly type: {
        readonly kind: "data";
      };
    }, {
      readonly name: "identity";
      readonly codeOrder: 7;
      readonly ordinal: 7;
      readonly kind: "slot";
      readonly offset: 6;
      readonly type: {
        readonly kind: "interface";
        readonly typeId: 13872380404802116888n;
        readonly typeIdHex: "c084987aa951dd18";
        readonly displayName: "Identity";
      };
    }];
  };
  _adoptDisplayName(value: $.Orphan<LocalizedText>): void;
  _disownDisplayName(): $.Orphan<LocalizedText>;
  /**
* The current value of `identity.getProfile().displayName`, provided here for convenience.
*
*/
  get displayName(): LocalizedText;
  _hasDisplayName(): boolean;
  _initDisplayName(): LocalizedText;
  set displayName(value: LocalizedText);
  /**
* The current value of `identity.getProfile().preferredHandle`, provided here for convenience.
*
*/
  get preferredHandle(): string;
  set preferredHandle(value: string);
  /**
* The current value of `identity.getProfile().staticAsset.getUrl()`, provided here for
* convenience.
*
* TODO(security) TODO(apibump): If we allow UserInfo to come from untrusted sources then this
*   field is XSS-prone. Currently UserInfo only comes from the front-end.
*
*/
  get pictureUrl(): string;
  set pictureUrl(value: string);
  /**
* The current value of `identity.getProfile().pronouns`, provided here for convenience.
*
*/
  get pronouns(): Profile_Pronouns;
  set pronouns(value: Profile_Pronouns);
  _adoptDeprecatedPermissionsBlob(value: $.Orphan<$.Data>): void;
  _disownDeprecatedPermissionsBlob(): $.Orphan<$.Data>;
  get deprecatedPermissionsBlob(): $.Data;
  _hasDeprecatedPermissionsBlob(): boolean;
  _initDeprecatedPermissionsBlob(length: number): $.Data;
  set deprecatedPermissionsBlob(value: $.Data);
  _adoptPermissions(value: $.Orphan<$.List<boolean>>): void;
  _disownPermissions(): $.Orphan<$.List<boolean>>;
  /**
* Set of permissions which this user has.  The exact set might not correspond directly to any
* particular role for a number of reasons:
* - The sharer may have toggled individual permissions through the advanced settings.
* - If two different users share different roles to a third user, and neither of the roles is a
*   strict superset of the other, the user gets the union of the two permissions.
* - If Alice shares role A to Bob, and Bob further delegates role B to Carol, then Carol's
*   permissions are the intersection of those granted by roles A and B.
*
* That said, some combinations of permissions may not make sense.  For example, a document editor
* probably has no reasonable way to implement write permission without read permission.  It is up
* to the application to decide what to do in this case, but simply ignoring the nonsensical
* permissions is often a fine strategy.
*
* If the user's permissions are reduced while the session is opened, the session will be closed
* by the platform and the user forced to start a new one.  If the user's permissions are increased
* while the session is opened, the system will prompt them to start a new session to use the new
* permissions.  Either way, the application need not worry about permissions changing during a
* session.
*
*/
  get permissions(): $.List<boolean>;
  _hasPermissions(): boolean;
  _initPermissions(length: number): $.List<boolean>;
  set permissions(value: $.List<boolean>);
  _adoptIdentityId(value: $.Orphan<$.Data>): void;
  _disownIdentityId(): $.Orphan<$.Data>;
  /**
* A unique, stable identifier for the calling user. This is computed such that a user's ID will
* be the same across all Sandstorm servers, and will not collide with any other identity ID in the
* world. Therefore, grains transferred between servers can still count on the user IDs being the
* same and secure (unless the new host is itself malicious, of course, in which case all bets are
* off).
*
* The ID is actually a SHA-256 hash, therefore it is always exactly 32 bytes and the app can
* safely truncate it down to some shorter prefix according to its own security/storage trade-off
* needs.
*
* If the user is not logged in, `identityId` is null.
*
*/
  get identityId(): $.Data;
  _hasIdentityId(): boolean;
  _initIdentityId(length: number): $.Data;
  set identityId(value: $.Data);
  /**
* The identity capability for this user. null if the user is not logged in.
*
*/
  get identity(): Identity$Client;
  set identity(value: Identity$Client);
  toString(): string;
}
