import { createHash } from "node:crypto";
import {
  WebSession_CachePolicy_Scope,
  WebSession_Response_ClientErrorCode,
  WebSession_Response_SuccessCode,
} from "./generated/sandstorm/web-session.js";

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export function writeData(data, bytes) {
  data.copyBuffer(bytes instanceof Uint8Array ? bytes : encoder.encode(bytes));
}

export function readData(data) {
  return decoder.decode(data.toUint8Array());
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function listToArray(list) {
  return list ? list.toArray() : [];
}

export function pairsToObject(list) {
  const result = {};
  for (const pair of listToArray(list)) {
    result[pair.key] = pair.value;
  }
  return result;
}

export function headersToObject(list) {
  const result = {};
  for (const header of listToArray(list)) {
    result[header.name] = header.value;
  }
  return result;
}

export function acceptedTypes(list) {
  return listToArray(list).map((item) => ({
    mimeType: item.mimeType,
    qValue: item.qValue,
  }));
}

export function acceptedEncodings(list) {
  return listToArray(list).map((item) => ({
    contentCoding: item.contentCoding,
    qValue: item.qValue,
  }));
}

export function etagFor(body) {
  return createHash("sha256").update(body).digest("base64url");
}

function setEtag(target, value) {
  const tag = target._initETag();
  tag.value = value;
  tag.weak = false;
}

export function matchesNoneOf(context, etag) {
  if (!context) return false;
  const precondition = context.eTagPrecondition;
  if (!precondition._isMatchesNoneOf) return false;
  return listToArray(precondition.matchesNoneOf).some((tag) => tag.value === etag);
}

export function setContent(results, body, mimeType, options = {}) {
  const {
    ignoreBody = false,
    statusCode = WebSession_Response_SuccessCode.OK,
    etag,
    cacheScope = WebSession_CachePolicy_Scope.NONE,
    headers = {},
    download,
    cookies = [],
  } = options;
  const content = results._initContent();
  content.statusCode = statusCode;
  content.mimeType = mimeType;
  if (download) {
    content.disposition.download = download;
  } else {
    content.disposition.normal = true;
  }
  if (etag) {
    setEtag(content, etag);
  }
  if (!ignoreBody) {
    writeData(content.body._initBytes(encoder.encode(body).byteLength), body);
  }

  const cachePolicy = results._initCachePolicy();
  cachePolicy.withCheck = cacheScope;
  cachePolicy.permanent = WebSession_CachePolicy_Scope.NONE;
  cachePolicy.variesOnCookie = false;
  cachePolicy.variesOnAccept = false;

  const headerEntries = Object.entries(headers);
  const additionalHeaders = results._initAdditionalHeaders(headerEntries.length);
  headerEntries.forEach(([name, value], index) => {
    const header = additionalHeaders.get(index);
    header.name = name;
    header.value = value;
  });

  const setCookies = results._initSetCookies(cookies.length);
  cookies.forEach((cookieSpec, index) => {
    const cookie = setCookies.get(index);
    cookie.name = cookieSpec.name;
    cookie.value = cookieSpec.value;
    cookie.path = cookieSpec.path ?? "/";
    cookie.httpOnly = cookieSpec.httpOnly ?? true;
    cookie.expires.relative = BigInt(cookieSpec.maxAgeSeconds ?? 3600);
  });
}

export function setClientError(results, statusCode, message) {
  const error = results._initClientError();
  error.statusCode = statusCode;
  error.descriptionHtml = `<!doctype html><title>Error</title><p>${escapeHtml(message)}</p>`;
}

export function setNoContent(results, etag) {
  const noContent = results._initNoContent();
  noContent.shouldResetForm = false;
  if (etag) {
    setEtag(noContent, etag);
  }
}

export function setRedirect(results, location) {
  const redirect = results._initRedirect();
  redirect.isPermanent = false;
  redirect.switchToGet = true;
  redirect.location = location;
}

export function methodNotAllowed(results) {
  setClientError(
    results,
    WebSession_Response_ClientErrorCode.METHOD_NOT_ALLOWED,
    "Method not allowed.",
  );
}

export function normalizePath(path) {
  return path.replace(/^\/+/, "").replace(/\/+$/, "");
}
