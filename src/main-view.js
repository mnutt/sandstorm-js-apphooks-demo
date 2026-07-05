import { webSession } from "sandstorm-capnp-es/app";
import { createWebSessionHandlers } from "./web-session.js";

export function createMainView() {
  return {
    viewInfo: {
      permissions: [
        {
          name: "view",
          title: { defaultText: "view" },
          description: { defaultText: "allows opening this grain" },
        },
      ],
      roles: [
        {
          title: { defaultText: "viewer" },
          verbPhrase: { defaultText: "can view" },
          description: { defaultText: "can open and view the app" },
          permissions: [true],
          default: true,
        },
      ],
      deniedPermissions: [],
      matchRequests: [],
      matchOffers: [],
      appTitle: { defaultText: "Sandstorm JS AppHooks Demo" },
      eventTypes: [],
    },
    webSession: webSession(createWebSessionHandlers()),
  };
}
