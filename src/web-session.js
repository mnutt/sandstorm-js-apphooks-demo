import { CapnpRpcError } from "@mnutt/capnp-es";
import {
  WebSession_CachePolicy_Scope,
  WebSession_Response_ClientErrorCode,
} from "./generated/sandstorm/web-session.js";
import { readNotes, writeNotes } from "./notes.js";
import {
  acceptedEncodings,
  acceptedTypes,
  escapeHtml,
  etagFor,
  headersToObject,
  matchesNoneOf,
  methodNotAllowed,
  normalizePath,
  pairsToObject,
  readData,
  setClientError,
  setContent,
  setNoContent,
  setRedirect,
} from "./web-helpers.js";

function renderHome() {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Direct Cap'n Proto Sandstorm App</title>
    <style>
      :root { color-scheme: light dark; font-family: system-ui, sans-serif; }
      body { margin: 0; padding: 2rem; line-height: 1.5; }
      main { max-width: 820px; }
      code { background: color-mix(in srgb, CanvasText 8%, Canvas); padding: 0.1rem 0.25rem; }
      input, button { font: inherit; }
      form { display: flex; gap: 0.5rem; margin-block: 1rem; }
      input { flex: 1; min-width: 0; padding: 0.35rem 0.5rem; }
      button { padding: 0.35rem 0.75rem; }
      li { margin-block: 0.35rem; }
    </style>
  </head>
  <body>
    <main>
      <h1>Direct Cap'n Proto Sandstorm App</h1>
      <p>This page was served by a Node process exporting <code>Grain.MainView</code> and <code>WebSession</code> over fd 3.</p>
      <p>No <code>sandstorm-http-bridge</code> process is in the request path.</p>
      <form method="post" action="notes">
        <input name="text" placeholder="Add a persistent /var note">
        <button type="submit">Save</button>
      </form>
      <ul>
        <li><a href="notes">notes</a></li>
        <li><a href="inspect">inspect request/session context</a></li>
        <li><a href="etag">etag and cache-policy response</a></li>
        <li><a href="redirect">redirect response</a></li>
        <li><a href="download.txt">download disposition</a></li>
        <li><a href="cookie">set/read cookie response</a></li>
        <li><a href="status.json">status.json</a></li>
      </ul>
    </main>
  </body>
</html>`;
}

function renderNotes(notes) {
  const items = notes
    .map((note) => `<li><time>${escapeHtml(note.createdAt)}</time>: ${escapeHtml(note.text)}</li>`)
    .join("");
  return `<!doctype html>
<html>
  <head><meta charset="utf-8"><title>Notes</title></head>
  <body>
    <h1>Notes in /var</h1>
    <form method="post" action="notes">
      <input name="text" autofocus>
      <button type="submit">Save</button>
    </form>
    <ol>${items || "<li>No notes yet.</li>"}</ol>
    <p><a href=".">home</a></p>
  </body>
</html>`;
}

function inspectPayload(session, params) {
  const context = params.context;
  return {
    session: {
      basePath: session.basePath,
      userAgent: session.userAgent,
      acceptableLanguages: session.acceptableLanguages,
    },
    request: {
      path: params.path,
      ignoreBody: Boolean(params.ignoreBody),
      cookies: pairsToObject(context.cookies),
      accept: acceptedTypes(context.accept),
      acceptEncoding: acceptedEncodings(context.acceptEncoding),
      additionalHeaders: headersToObject(context.additionalHeaders),
    },
  };
}

function parseNoteText(params) {
  if (!params._hasContent?.()) return "";
  const body = readData(params.content.content);
  const mimeType = params.content.mimeType;
  if (mimeType === "application/json") {
    const parsed = JSON.parse(body);
    return String(parsed.text ?? "");
  }
  const form = new URLSearchParams(body);
  return form.get("text") ?? body;
}

export class DirectWebSession {
  constructor(params) {
    this.basePath = params.sessionParams?._hasBasePath?.()
      ? params.sessionParams.basePath
      : "";
    this.userAgent = params.sessionParams?.userAgent ?? "";
    this.acceptableLanguages = params.sessionParams?._hasAcceptableLanguages?.()
      ? params.sessionParams.acceptableLanguages.toArray()
      : [];
  }

  async get(params, results) {
    const path = normalizePath(params.path);
    if (path === "") {
      setContent(results, renderHome(), "text/html; charset=utf-8", {
        ignoreBody: params.ignoreBody,
      });
      return;
    }

    if (path === "status.json") {
      setContent(
        results,
        JSON.stringify(
          {
            ok: true,
            transport: "capnp-es",
            bootstrap: "sandstorm/grain.capnp:MainView",
            session: "sandstorm/web-session.capnp:WebSession",
            bridge: false,
          },
          null,
          2,
        ),
        "application/json; charset=utf-8",
        { ignoreBody: params.ignoreBody },
      );
      return;
    }

    if (path === "inspect") {
      setContent(
        results,
        JSON.stringify(inspectPayload(this, params), null, 2),
        "application/json; charset=utf-8",
        { ignoreBody: params.ignoreBody },
      );
      return;
    }

    if (path === "notes") {
      const notes = await readNotes();
      const body = renderNotes(notes);
      setContent(results, body, "text/html; charset=utf-8", {
        ignoreBody: params.ignoreBody,
        etag: etagFor(body),
      });
      return;
    }

    if (path === "etag") {
      const body = JSON.stringify({ resource: "etag", value: "stable" }, null, 2);
      const etag = etagFor(body);
      if (matchesNoneOf(params.context, etag)) {
        const precondition = results._initPreconditionFailed();
        const matching = precondition._initMatchingETag();
        matching.value = etag;
        matching.weak = false;
        return;
      }
      setContent(results, body, "application/json; charset=utf-8", {
        ignoreBody: params.ignoreBody,
        etag,
        cacheScope: WebSession_CachePolicy_Scope.PER_SESSION,
        headers: { "x-sandstorm-app-demo": "etag" },
      });
      return;
    }

    if (path === "redirect") {
      setRedirect(results, "status.json");
      return;
    }

    if (path === "download.txt") {
      setContent(results, "Downloaded through WebSession.content.disposition.\n", "text/plain; charset=utf-8", {
        ignoreBody: params.ignoreBody,
        download: "apphooks-demo.txt",
      });
      return;
    }

    if (path === "cookie") {
      const cookies = pairsToObject(params.context.cookies);
      setContent(
        results,
        JSON.stringify(
          {
            previousCookieValue: cookies.apphooksDemo ?? null,
            nextCookieValue: "seen",
          },
          null,
          2,
        ),
        "application/json; charset=utf-8",
        {
          ignoreBody: params.ignoreBody,
          cookies: [{ name: "apphooksDemo", value: "seen" }],
        },
      );
      return;
    }

    setClientError(
      results,
      WebSession_Response_ClientErrorCode.NOT_FOUND,
      "Not found.",
    );
  }

  async post(params, results) {
    const path = normalizePath(params.path);
    if (path !== "notes") {
      methodNotAllowed(results);
      return;
    }

    let text;
    try {
      text = parseNoteText(params).trim();
    } catch {
      setClientError(results, WebSession_Response_ClientErrorCode.BAD_REQUEST, "Could not parse note content.");
      return;
    }

    if (!text) {
      setClientError(results, WebSession_Response_ClientErrorCode.BAD_REQUEST, "Note text is required.");
      return;
    }

    const notes = await readNotes();
    notes.unshift({
      text,
      createdAt: new Date().toISOString(),
    });
    await writeNotes(notes.slice(0, 20));

    setNoContent(results, etagFor(JSON.stringify(notes)));
  }

  async put(_params, results) {
    methodNotAllowed(results);
  }

  async delete(_params, results) {
    methodNotAllowed(results);
  }

  async patch(_params, results) {
    methodNotAllowed(results);
  }

  async propfind(_params, results) {
    methodNotAllowed(results);
  }

  async proppatch(_params, results) {
    methodNotAllowed(results);
  }

  async mkcol(_params, results) {
    methodNotAllowed(results);
  }

  async copy(_params, results) {
    methodNotAllowed(results);
  }

  async move(_params, results) {
    methodNotAllowed(results);
  }

  async lock(_params, results) {
    methodNotAllowed(results);
  }

  async unlock(_params, results) {
    methodNotAllowed(results);
  }

  async acl(_params, results) {
    methodNotAllowed(results);
  }

  async report(_params, results) {
    methodNotAllowed(results);
  }

  async options(_params, results) {
    results.davClass1 = false;
    results.davClass2 = false;
    results.davClass3 = false;
    results._initDavExtensions(0);
  }

  async openWebSocket() {
    throw new CapnpRpcError("WebSocket support is not implemented", {
      code: "unimplemented",
    });
  }

  async postStreaming() {
    throw new CapnpRpcError("Streaming POST support is not implemented", {
      code: "unimplemented",
    });
  }

  async putStreaming() {
    throw new CapnpRpcError("Streaming PUT support is not implemented", {
      code: "unimplemented",
    });
  }
}
