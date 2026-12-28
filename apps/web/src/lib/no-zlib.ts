// Stands in for node:zlib in the browser bundle (see next.config.ts).
function missing(): never {
  throw new Error("gzip tools are not available in the practice shell");
}
export const constants = {};
export const gunzipSync = missing;
export const gzipSync = missing;
