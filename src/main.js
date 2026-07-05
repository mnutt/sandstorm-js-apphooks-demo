import { connectNodeRpc } from "@mnutt/capnp-es/node";
import { MainView, SandstormApi } from "./generated/sandstorm/grain.js";
import { createMainView } from "./main-view.js";

const conn = await connectNodeRpc({ fd: 3 });
conn.initMain(MainView, createMainView());
conn.onError = (error) => {
  if (error) {
    console.error(error);
  }
};

try {
  conn.bootstrap(SandstormApi);
} catch (error) {
  console.warn("Could not bootstrap SandstormApi", error);
}
