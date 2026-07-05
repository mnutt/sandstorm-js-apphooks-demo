import { CapnpRpcError } from "@mnutt/capnp-es";
import { WebSession } from "./generated/sandstorm/web-session.js";
import { DirectWebSession } from "./web-session.js";

function localized(target, text) {
  target.defaultText = text;
}

export function createMainView() {
  return {
    async getViewInfo(_params, results) {
      const permissions = results._initPermissions(1);
      const view = permissions.get(0);
      view.name = "view";
      localized(view._initTitle(), "view");
      localized(view._initDescription(), "allows opening this grain");

      const roles = results._initRoles(1);
      const viewer = roles.get(0);
      localized(viewer._initTitle(), "viewer");
      localized(viewer._initVerbPhrase(), "can view");
      localized(viewer._initDescription(), "can open and view the app");
      viewer.default = true;
      viewer._initPermissions(1).set(0, true);

      localized(results._initAppTitle(), "Direct Cap'n Proto Node");
      results._initDeniedPermissions(0);
      results._initMatchRequests(0);
      results._initMatchOffers(0);
      results._initEventTypes(0);
    },

    async newSession(params, results) {
      if (params.sessionType !== WebSession._capnp.typeId) {
        throw new CapnpRpcError("Only WebSession is supported", {
          code: "unimplemented",
        });
      }
      results.session = new WebSession.Server(new DirectWebSession(params)).client();
    },

    async newRequestSession(params, results) {
      return this.newSession(params, results);
    },

    async newOfferSession(params, results) {
      return this.newSession(params, results);
    },

    async restore() {
      throw new CapnpRpcError("No app-owned persistent objects yet", {
        code: "unimplemented",
      });
    },

    async drop() {
      // Idempotent by design; this scaffold does not create app-owned refs yet.
    },
  };
}
