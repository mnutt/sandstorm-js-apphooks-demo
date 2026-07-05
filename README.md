# Direct Cap'n Proto Sandstorm Node App

This is a classic Sandstorm app scaffold that does not run
`sandstorm-http-bridge`.

The app process is launched directly by the grain supervisor. It speaks Cap'n
Proto RPC over the descriptor passed as fd 3, exports
`sandstorm/grain.capnp:MainView`, and serves browser requests by returning a
`sandstorm/web-session.capnp:WebSession`.

## Regenerate Sandstorm Stubs

The checked-in stubs were generated with the installed `@mnutt/capnp-es`
binary:

```sh
npm run generate:sandstorm
```

The script currently reads schemas from `/home/ubuntu/p/src/sandstorm/src`.

## Demo Routes

The app exercises these direct `WebSession` behaviors:

- `/` serves HTML without `sandstorm-http-bridge`.
- `/status.json` returns a simple JSON status payload.
- `/inspect` echoes session params and request context, including base path,
  user agent, languages, cookies, accept headers, and whitelisted headers.
- `/notes` reads persistent notes from `/var/apphooks-test/notes.json`.
- `POST /notes` accepts form or JSON content and writes persistent `/var`
  state.
- `/etag` returns an ETag, a per-session cache policy, and a whitelisted
  `x-sandstorm-app-demo` response header.
- `/redirect` returns a `WebSession.Response.redirect`.
- `/download.txt` returns content with download disposition.
- `/cookie` sets and reads a Sandstorm-managed cookie.

## Source Layout

- `src/main.js` connects to fd 3 and exports `MainView`.
- `src/main-view.js` implements the Sandstorm `MainView` hooks.
- `src/web-session.js` implements `WebSession` routes.
- `src/web-helpers.js` contains Cap'n Proto response and request helpers.
- `src/notes.js` owns `/var` note persistence.

## Sandstorm

Bootstrap files were created with:

```sh
spktool setupvm node --provider lima
```

The normal first full run from here is:

```sh
spktool vm create
spktool init
spktool dev
```

`spktool init` should replace the development package id in
`.sandstorm/sandstorm-pkgdef.capnp` with a real app id/keypair.

Build a package with:

```sh
spktool build
spktool pack /tmp/sandstorm-js-apphooks-test.spk
```
