import { a as s } from "./chunk-FUQZY6JN.mjs";
import { a as n, b as a } from "./chunk-L3YVT7EC.mjs";
import { a as i } from "./chunk-K6L5GVTR.mjs";
import { v as r } from "./chunk-GD32T574.mjs";
function j(e, t = {}) {
  let o = e.space.scope !== "user" ? e.space.id : void 0,
    c;
  return (
    n(e) ? (c = "recent") : e.collection && (c = e.collection.id),
    a({ ...t, duplicateFrom: e.id, spaceId: o, collectionId: c })
  );
}
function m(e, t) {
  return r.put(`/web/v2/projects/${e}`, t);
}
function f(e, t, o) {
  return r.put(`/web/projects/${e}/favorite`, t, o);
}
async function b(e, t = !1) {
  let o = a(e);
  t ? i(o) : s(o);
}
async function v(e) {
  return r.delete(`/web/projects/${e}/acl/me`);
}
async function y(e) {
  return r.delete(`/web/projects/${e}`);
}
export { j as a, m as b, f as c, b as d, v as e, y as f };
//# sourceMappingURL=https://app.framerstatic.com/chunk-25R5TVFD.mjs.map
