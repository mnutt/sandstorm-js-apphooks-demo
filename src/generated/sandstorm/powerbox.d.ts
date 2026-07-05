import * as $ from "@mnutt/capnp-es";
import { LocalizedText } from "./util.js";
export declare const _capnpFileId = 17780775013600547812n;
export declare class PowerboxDescriptor_Tag extends $.Struct {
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
        readonly kind: "uint64";
      };
    }, {
      readonly name: "value";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "anyPointer";
      };
    }];
  };
  /**
* A unique ID naming the tag. All such IDs should be created using `capnp id`.
*
* It is up to the developer who creates a new ID to decide what type the tag's `value` should
* have (if any). This should be documented where the ID is defined, e.g.:
*
*     const preferredFrobberTag :UInt64 = 0xa170f46ec4b17829;
*     # The value should be of type `Text` naming the object's preferred frobber.
*
* By convention, however, a tag ID is *usually* a Cap'n Proto type ID, with the following
* meanings:
*
* * If `id` is the Cap'n Proto type ID of an interface, it indicates that the described
*   powerbox capability will implement this interface. The interface's documentation may define
*   what `value` should be in this case; otherwise, it should be null. (For example, a "file"
*   interface might define that the `value` should be some sort of type descriptor, such as a
*   MIME type. Most interfaces, however, will not define any `value`; the mere fact that the
*   object implements the interface is the important part.)
*
* * If `id` is the type ID of a struct type, then `value` is an instance of that struct type.
*   The struct type's documentation describes how the tag is to be interpreted.
*
* Note that these are merely conventions; nothing in the system actually expects tag IDs to
* match Cap'n Proto type IDs, except possibly debugging tools.
*
*/
  get id(): bigint;
  set id(value: bigint);
  _adoptValue(value: $.Orphan<$.Pointer>): void;
  _disownValue(): $.Orphan<$.Pointer>;
  /**
* An arbitrary value expressing additional metadata related to the tag.
*
* This is optional. "Boolean" tags (where all that matters is that they are present or
* absent) -- including tags that merely indicate that an interface is implemented -- may leave
* this field null.
*
* When "matching" two descriptors (one of which is a "query", and the other of which describes
* a "provision"), the following algorithm is used to decide if they match:
*
* * A null pointer matches any value (essentially, null = wildcard).
* * Pointers pointing to different object types (e.g. struct vs. list) do not match.
* * Two struct pointers match if the primitive fields in both structs have identical values
*   (bit for bit) and the corresponding pointer fields match by applying this algorithm
*   recursively.
* * Two lists of non-struct elements match if their contents match exactly.
* * Lists of structs are treated as *sets*. They match if every element in the query list
*   matches at least one element in the provider list. Order of elements is irrelevant.
*
* The above algorithm may appear quirky, but is designed to cover common use cases while being
* relatively simple to implement. Consider, for example, a powerbox query seeking to match
* "video files". All "files" are just byte blobs; file managers probably don't implement
* different interfaces for different file types. So, you will want to use tags here. For
* example, a MIME type tag might be defined as:
*
*     struct MimeType {
*       category @0 :Text;
*       subtype @1 :Text;
*       tree @2 :Text;    // e.g. "vnd"
*       suffix @3 :Text;  // e.g. "xml"
*       params @4 :List(Param);
*       struct Param {
*         name @0 :Text;
*         value @1 :Text;
*       }
*     }
*
* You might then express your query with a tag with `id` = MimeType's type ID and value =
* `(category = "video")`, which effectively translates to a query for "video/*". (Your query
* descriptor would have a second tag to indicate what Cap'n Proto interface the resulting
* capability should implement.)
*
*/
  get value(): $.Pointer;
  _hasValue(): boolean;
  set value(value: $.Pointer);
  toString(): string;
}
export declare const PowerboxDescriptor_MatchQuality: {
  /**
* Indicates that this match should be preferred over other options. The powerbox UI may
* encourage the user to choose preferred options. For example, a document editor that uses
* the powerbox to import document files might indicate that it accepts docx format but prefers
* odf, perhaps because its importer for the latter is higher-quality. Similarly, it might
* publish powerbox capabilities to export as either format, but again mark odf as preferred.
*
* Note `preferred` is only meaningful if the descriptor list contains other descriptors that
* are marked `acceptable`. An app cannot promote itself over other apps by marking its
* provisions as `preferred`. (A requesting app could indicate a preference for a particular
* providing app, though, if the providing app provides a unique tag that the requestor can
* mark as preferred.)
*
*/
  readonly PREFERRED: 1;
  /**
* Indicates that this is a fine match which should be offered to the user as a regular option.
* This is the default.
*
*/
  readonly ACCEPTABLE: 0;
  /**
* "Unacceptable" matches are expected *not* to work and therefore will not be offered to the
* user.
*
* Note that `unacceptable` can be used to filter out a subset of matches of a broader
* descriptor by taking advantage of the fact that the powerbox prefers more-specific matches
* over less-specific ones. For instance, you could query for "files except video files" by
* specifying a query with two descriptors: a descriptor for "implements File" with quality
* "acceptable" and a second descriptor for "implements File with type = video" with quality
* "unacceptable".
*
*/
  readonly UNACCEPTABLE: 2;
};
export type PowerboxDescriptor_MatchQuality = (typeof PowerboxDescriptor_MatchQuality)[keyof typeof PowerboxDescriptor_MatchQuality];
/**
* Describes properties of capabilities exported by the powerbox, or capabilities requested
* through the powerbox.
*
* A PowerboxDescriptor specified individually describes the properties of a single object or
* capability. It is a conjunction of "tags" describing different aspects of the object, such as
* which interfaces it implements.
*
* Often, descriptors come in a list, i.e. List(PowerboxDescriptor). Such a list is usually a
* disjunction describing one of two things:
* - A powerbox "query" is a list of descriptors used in a request to indicate what kinds of
*   objects the requesting app is looking for. (In a powerbox "offer" interaction, the "query"
*   is the list of descriptors that the accepting app indicated it accepts in its `ViewInfo`.)
* - A powerbox "provision" is a list of descriptors used to describe what kinds of objects an
*   app provides, which can be requested by other apps. (In a powerbox "offer" interaction, the
*   "provision" consists of the single descriptor that the offering app passed to `offer()`.)
*
* For a query to match a provision, at least one descriptor in the query must match at least one
* descriptor in the provision (with an acceptable `matchQuality`; see below).
*
* Note that, in some use cases, where the "object" being granted is in fact just static data,
* that data may be entirely encoded in tags, and the object itself may be a null capability.
* For example, a powerbox request for a "contact" may result in a null capability with a tag
* containing the contact details. Apps are free to define such conventions as they see fit; it
* makes no difference to the system.
*
*/
export declare class PowerboxDescriptor extends $.Struct {
  static readonly Tag: typeof PowerboxDescriptor_Tag;
  static readonly MatchQuality: {
    /**
  * Indicates that this match should be preferred over other options. The powerbox UI may
  * encourage the user to choose preferred options. For example, a document editor that uses
  * the powerbox to import document files might indicate that it accepts docx format but prefers
  * odf, perhaps because its importer for the latter is higher-quality. Similarly, it might
  * publish powerbox capabilities to export as either format, but again mark odf as preferred.
  *
  * Note `preferred` is only meaningful if the descriptor list contains other descriptors that
  * are marked `acceptable`. An app cannot promote itself over other apps by marking its
  * provisions as `preferred`. (A requesting app could indicate a preference for a particular
  * providing app, though, if the providing app provides a unique tag that the requestor can
  * mark as preferred.)
  *
  */
    readonly PREFERRED: 1;
    /**
  * Indicates that this is a fine match which should be offered to the user as a regular option.
  * This is the default.
  *
  */
    readonly ACCEPTABLE: 0;
    /**
  * "Unacceptable" matches are expected *not* to work and therefore will not be offered to the
  * user.
  *
  * Note that `unacceptable` can be used to filter out a subset of matches of a broader
  * descriptor by taking advantage of the fact that the powerbox prefers more-specific matches
  * over less-specific ones. For instance, you could query for "files except video files" by
  * specifying a query with two descriptors: a descriptor for "implements File" with quality
  * "acceptable" and a second descriptor for "implements File with type = video" with quality
  * "unacceptable".
  *
  */
    readonly UNACCEPTABLE: 2;
  };
  static readonly _capnp: {
    displayName: string;
    id: string;
    typeId: bigint;
    typeIdHex: string;
    size: $.ObjectSize;
    fields: readonly [{
      readonly name: "tags";
      readonly codeOrder: 0;
      readonly ordinal: 0;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "list";
        readonly elementType: {
          readonly kind: "struct";
          readonly typeId: 13708137755337540632n;
          readonly typeIdHex: "be3d16a8df03c418";
          readonly displayName: "Tag";
        };
      };
    }, {
      readonly name: "quality";
      readonly codeOrder: 1;
      readonly ordinal: 1;
      readonly kind: "slot";
      readonly offset: 0;
      readonly type: {
        readonly kind: "enum";
        readonly typeId: 13482363612275992798n;
        readonly typeIdHex: "bb1afa45d25ce8de";
        readonly displayName: "MatchQuality";
      };
    }];
    defaultQuality: DataView<ArrayBufferLike>;
  };
  static _Tags: $.ListCtor<PowerboxDescriptor_Tag>;
  _adoptTags(value: $.Orphan<$.List<PowerboxDescriptor_Tag>>): void;
  _disownTags(): $.Orphan<$.List<PowerboxDescriptor_Tag>>;
  /**
* List of tags. For a query descriptor to match a provision descriptor, every tag in the query
* must be matched by at least one tag in the provision. If the query tags list is empty, then
* the query is asking for any capability at all; this occasionally makes sense in "meta" apps
* that organize or communicate general capabilities.
*
*/
  get tags(): $.List<PowerboxDescriptor_Tag>;
  _hasTags(): boolean;
  _initTags(length: number): $.List<PowerboxDescriptor_Tag>;
  set tags(value: $.List<PowerboxDescriptor_Tag>);
  /**
* Use to indicate a preference or anti-preference for this descriptor compared to others in the
* same list.
*
* When a descriptor in the query matches multiple descriptors in the provision, or vice versa,
* exactly one of the matches is chosen to decide the overall `matchQuality`, as follows:
* - If one matching descriptor is strictly less-specific than some other in the match set, it is
*   discarded. (A descriptor A is strictly less-specific than a descriptor B if every possible
*   match for B would also match A.)
* - Once all less-specific descriptors are eliminated, of those that remains, the descriptor with
*   the best `matchQuality` is chosen.
*
*/
  get quality(): PowerboxDescriptor_MatchQuality;
  set quality(value: PowerboxDescriptor_MatchQuality);
  toString(): string;
}
/**
* Information about a powerbox link (i.e., the result of a powerbox interaction) which could be
* displayed to the user when auditing powerbox-granted capabilities.
*
*/
export declare class PowerboxDisplayInfo extends $.Struct {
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
    }];
  };
  _adoptTitle(value: $.Orphan<LocalizedText>): void;
  _disownTitle(): $.Orphan<LocalizedText>;
  /**
* A short, human-readable noun phrase describing the object this capability represents. If null,
* the grain's title will be used -- this is appropriate if the capability effectively represents
* the whole grain.
*
* The title is used, for example, when the user is selecting multiple capabilities, building a
* list.
*
*/
  get title(): LocalizedText;
  _hasTitle(): boolean;
  _initTitle(): LocalizedText;
  set title(value: LocalizedText);
  _adoptVerbPhrase(value: $.Orphan<LocalizedText>): void;
  _disownVerbPhrase(): $.Orphan<LocalizedText>;
  /**
* Verb phrase describing what the holder of this capability can do to the grain, e.g.
* "can edit".  This may be displayed in the sharing UI to describe a connection between two
* grains.
*
*/
  get verbPhrase(): LocalizedText;
  _hasVerbPhrase(): boolean;
  _initVerbPhrase(): LocalizedText;
  set verbPhrase(value: LocalizedText);
  _adoptDescription(value: $.Orphan<LocalizedText>): void;
  _disownDescription(): $.Orphan<LocalizedText>;
  /**
* Long-form description of what the capability represents.  Should be roughly a paragraph that
* could be displayed e.g. in a tooltip.
*
*/
  get description(): LocalizedText;
  _hasDescription(): boolean;
  _initDescription(): LocalizedText;
  set description(value: LocalizedText);
  toString(): string;
}
