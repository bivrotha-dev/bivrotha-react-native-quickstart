// The calls the app makes (answer the consent question, track, flush), run in Node with in-memory storage and
// without the native modules. CI runs it against a sandbox property: `BIVROTHA_SANDBOX_PUBLIC_KEY=bvp_... node scripts/sandbox.mjs`.
import { Bivrotha } from "@bivrotha/react-native";

const store = new Map();
const storage = {
  getItem: async (k) => store.get(k) ?? null,
  setItem: async (k, v) => void store.set(k, v),
  removeItem: async (k) => void store.delete(k),
};

const bv = new Bivrotha({
  propertyKey: process.env.BIVROTHA_SANDBOX_PUBLIC_KEY ?? "bvp_...",
  storage,
  autoLifecycle: false,
});
await bv.track("cta_clicked", { place: "home" }); // held: consent is unknown
await bv.setConsent(["analytics"]); // the consent screen's answer: sends what was held
await bv.track("cta_clicked", { place: "home" });
const result = await bv.flush();
console.log("flushed", JSON.stringify(result));
bv.destroy();
