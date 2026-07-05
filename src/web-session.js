import { createHash } from "node:crypto";
import {
  clientError,
  download,
  escapeHtml,
  html,
  json,
  methodNotAllowed,
  noContent,
  preconditionFailed,
  redirect,
} from "sandstorm-capnp-es/web";
import { readNotes, writeNotes } from "./notes.js";

function etagFor(body) {
  return createHash("sha256").update(body).digest("base64url");
}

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

function inspectPayload(request) {
  return {
    session: request.session,
    request: {
      path: request.rawPath,
      normalizedPath: request.path,
      ignoreBody: request.ignoreBody,
      cookies: request.cookies,
      accept: request.accept,
      acceptEncoding: request.acceptEncoding,
      additionalHeaders: request.headers,
    },
  };
}

function parseNoteText(request) {
  if (!request.hasBody) return "";
  const mimeType = request.content?.mimeType;
  if (mimeType === "application/json") {
    const parsed = request.json();
    return String(parsed.text ?? "");
  }
  const body = request.text();
  return request.formData().get("text") ?? body;
}

export function createWebSessionHandlers() {
  return {
    async get(request) {
      const path = request.path;
      if (path === "") {
        return html(renderHome(), {
          ignoreBody: request.ignoreBody,
        });
      }

      if (path === "status.json") {
        return json(
          {
            ok: true,
            transport: "capnp-es",
            bootstrap: "sandstorm/grain.capnp:MainView",
            session: "sandstorm/web-session.capnp:WebSession",
            bridge: false,
          },
          { ignoreBody: request.ignoreBody, pretty: true },
        );
      }

      if (path === "inspect") {
        return json(inspectPayload(request), {
          ignoreBody: request.ignoreBody,
          pretty: true,
        });
      }

      if (path === "notes") {
        const notes = await readNotes();
        const body = renderNotes(notes);
        return html(body, {
          ignoreBody: request.ignoreBody,
          etag: etagFor(body),
        });
      }

      if (path === "etag") {
        const payload = { resource: "etag", value: "stable" };
        const body = JSON.stringify(payload, null, 2);
        const etag = etagFor(body);
        if (request.matchesNoneOf(etag)) {
          return preconditionFailed(etag);
        }
        return json(payload, {
          ignoreBody: request.ignoreBody,
          pretty: true,
          etag,
          cacheScope: "perSession",
          headers: { "x-sandstorm-app-demo": "etag" },
        });
      }

      if (path === "redirect") {
        return redirect("status.json");
      }

      if (path === "download.txt") {
        return download(
          "Downloaded through WebSession.content.disposition.\n",
          "apphooks-demo.txt",
          {
            ignoreBody: request.ignoreBody,
            mimeType: "text/plain; charset=utf-8",
          },
        );
      }

      if (path === "cookie") {
        return json(
          {
            previousCookieValue: request.cookies.apphooksDemo ?? null,
            nextCookieValue: "seen",
          },
          {
            ignoreBody: request.ignoreBody,
            pretty: true,
            cookies: [{ name: "apphooksDemo", value: "seen" }],
          },
        );
      }

      return clientError("notFound", "Not found.");
    },

    async post(request) {
      if (request.path !== "notes") {
        return methodNotAllowed();
      }

      let text;
      try {
        text = parseNoteText(request).trim();
      } catch {
        return clientError("badRequest", "Could not parse note content.");
      }

      if (!text) {
        return clientError("badRequest", "Note text is required.");
      }

      const notes = await readNotes();
      notes.unshift({
        text,
        createdAt: new Date().toISOString(),
      });
      await writeNotes(notes.slice(0, 20));

      return noContent({ etag: etagFor(JSON.stringify(notes)) });
    },
  };
}
