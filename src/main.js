import { serveSandstormApp } from "sandstorm-capnp-es/app";
import { createMainView } from "./main-view.js";

await serveSandstormApp({
  ...createMainView(),
  onBootstrapError(error) {
    console.warn("Could not bootstrap SandstormApi", error);
  },
});
