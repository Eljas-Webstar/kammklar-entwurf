var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn2, res, err2) => function __init() {
  if (err2) throw err2[0];
  try {
    return fn2 && (res = (0, fn2[__getOwnPropNames(fn2)[0]])(fn2 = 0)), res;
  } catch (e) {
    throw err2 = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/@electric-sql/pglite/dist/chunk-QYLHZBC4.js
var p, i, c, f, l, s, a, _, d, D, F, g, L, P, n, h, R, x, T, U, u;
var init_chunk_QYLHZBC4 = __esm({
  "node_modules/@electric-sql/pglite/dist/chunk-QYLHZBC4.js"() {
    p = Object.create;
    i = Object.defineProperty;
    c = Object.getOwnPropertyDescriptor;
    f = Object.getOwnPropertyNames;
    l = Object.getPrototypeOf;
    s = Object.prototype.hasOwnProperty;
    a = (t2) => {
      throw TypeError(t2);
    };
    _ = (t2, e, o4) => e in t2 ? i(t2, e, { enumerable: true, configurable: true, writable: true, value: o4 }) : t2[e] = o4;
    d = (t2, e) => () => (t2 && (e = t2(t2 = 0)), e);
    D = (t2, e) => () => (e || t2((e = { exports: {} }).exports, e), e.exports);
    F = (t2, e) => {
      for (var o4 in e) i(t2, o4, { get: e[o4], enumerable: true });
    };
    g = (t2, e, o4, m8) => {
      if (e && typeof e == "object" || typeof e == "function") for (let r3 of f(e)) !s.call(t2, r3) && r3 !== o4 && i(t2, r3, { get: () => e[r3], enumerable: !(m8 = c(e, r3)) || m8.enumerable });
      return t2;
    };
    L = (t2, e, o4) => (o4 = t2 != null ? p(l(t2)) : {}, g(e || !t2 || !t2.__esModule ? i(o4, "default", { value: t2, enumerable: true }) : o4, t2));
    P = (t2, e, o4) => _(t2, typeof e != "symbol" ? e + "" : e, o4);
    n = (t2, e, o4) => e.has(t2) || a("Cannot " + o4);
    h = (t2, e, o4) => (n(t2, e, "read from private field"), o4 ? o4.call(t2) : e.get(t2));
    R = (t2, e, o4) => e.has(t2) ? a("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t2) : e.set(t2, o4);
    x = (t2, e, o4, m8) => (n(t2, e, "write to private field"), m8 ? m8.call(t2, o4) : e.set(t2, o4), o4);
    T = (t2, e, o4) => (n(t2, e, "access private method"), o4);
    U = (t2, e, o4, m8) => ({ set _(r3) {
      x(t2, e, r3, o4);
    }, get _() {
      return h(t2, e, m8);
    } });
    u = d(() => {
      "use strict";
    });
  }
});

// (disabled):fs/promises
var require_promises = __commonJS({
  "(disabled):fs/promises"() {
  }
});

// node_modules/@electric-sql/pglite/dist/chunk-I3XONW5N.js
function b2() {
  let t2 = process.type;
  return t2 === "renderer" || t2 === "worker" || t2 === "service-worker";
}
async function d2(t2) {
  u3 || l2.has(t2.toString()) || l2.set(t2.toString(), fetch(t2));
}
async function v2(t2, e) {
  if (typeof e != "function") return { instance: await WebAssembly.instantiate(e, t2), module: e };
  let r3 = e();
  if (m3.has(r3.toString())) {
    let n3 = m3.get(r3.toString());
    return { instance: await WebAssembly.instantiate(n3, t2), module: n3 };
  }
  if (u3) {
    let n3 = await (await Promise.resolve().then(() => __toESM(require_promises(), 1))).readFile(r3), { module: i2, instance: o4 } = await WebAssembly.instantiate(n3, t2);
    return m3.set(r3.toString(), i2), { instance: o4, module: i2 };
  } else {
    l2.has(r3.toString()) || d2(r3);
    let n3 = await l2.get(r3.toString()), { module: i2, instance: o4 } = await WebAssembly.instantiateStreaming(n3.clone(), t2);
    return m3.set(r3.toString(), i2), { instance: o4, module: i2 };
  }
}
async function k2(t2) {
  return u3 ? (await (await Promise.resolve().then(() => __toESM(require_promises(), 1))).readFile(t2)).buffer : (d2(t2), (await l2.get(t2.toString())).clone().arrayBuffer());
}
function W2(t2) {
  let e;
  return t2.startsWith('"') && t2.endsWith('"') ? e = t2.substring(1, t2.length - 1) : e = t2.toLowerCase(), e;
}
function g4(t2, e) {
  try {
    let r3 = t2.readdir(e).filter((n3) => n3 !== "." && n3 !== "..");
    for (let n3 of r3) {
      let i2 = e + "/" + n3;
      try {
        t2.readdir(i2), g4(t2, i2);
      } catch {
        t2.unlink(i2);
      }
    }
    t2.rmdir(e);
  } catch {
    try {
      t2.unlink(e);
    } catch {
    }
  }
}
function j2(t2, e) {
  try {
    return t2.stat(e), true;
  } catch (r3) {
    if (r3.name === "ErrnoError" && r3.errno === 44) return false;
    throw r3;
  }
}
function p3(t2, e, r3, n3 = true) {
  let i2 = t2.stat(e);
  if (!t2.isDir(i2.mode)) throw new Error(`copyDir: '${e}' is not a directory`);
  t2.mkdirTree(r3, i2.mode);
  for (let o4 of t2.readdir(e)) {
    if (o4 === "." || o4 === "..") continue;
    let c3 = `${e}/${o4}`, s3 = `${r3}/${o4}`, a2 = t2.lstat(c3);
    if (t2.isDir(a2.mode)) n3 && p3(t2, c3, s3, true);
    else if (t2.isLink(a2.mode)) {
      try {
        t2.unlink(s3);
      } catch {
      }
      t2.symlink(t2.readlink(c3), s3);
    } else t2.isFile(a2.mode) && (t2.writeFile(s3, t2.readFile(c3), { mode: a2.mode, canOwn: true }), t2.utime(s3, a2.atime.getTime(), a2.mtime.getTime()));
  }
  t2.utime(r3, i2.atime.getTime(), i2.mtime.getTime());
}
var y2, h2, w2, u3, S2, T3, l2, m3, D4;
var init_chunk_I3XONW5N = __esm({
  "node_modules/@electric-sql/pglite/dist/chunk-I3XONW5N.js"() {
    init_chunk_QYLHZBC4();
    u();
    y2 = Object.defineProperty;
    h2 = (t2, e) => {
      for (var r3 in e) y2(t2, r3, { get: e[r3], enumerable: true });
    };
    w2 = {};
    h2(w2, { IN_NODE: () => u3, WASM_PREFIX: () => S2, copyDir: () => p3, getFsBundle: () => k2, instantiateWasm: () => v2, pathExists: () => j2, pgliteProc: () => T3, rmdirRecursive: () => g4, startArtifactDownload: () => d2, toPostgresName: () => W2, uuid: () => D4 });
    u3 = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string" && !b2();
    S2 = "/pglite";
    T3 = globalThis && typeof globalThis.process < "u" ? globalThis.process : { exitCode: void 0 };
    l2 = /* @__PURE__ */ new Map();
    m3 = /* @__PURE__ */ new Map();
    D4 = () => {
      if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
      let t2 = new Uint8Array(16);
      if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(t2);
      else for (let r3 = 0; r3 < t2.length; r3++) t2[r3] = Math.floor(Math.random() * 256);
      t2[6] = t2[6] & 15 | 64, t2[8] = t2[8] & 63 | 128;
      let e = [];
      return t2.forEach((r3) => {
        e.push(r3.toString(16).padStart(2, "0"));
      }), e.slice(0, 4).join("") + "-" + e.slice(4, 6).join("") + "-" + e.slice(6, 8).join("") + "-" + e.slice(8, 10).join("") + "-" + e.slice(10).join("");
    };
  }
});

// leer:leer
var require_leer = __commonJS({
  "leer:leer"(exports, module2) {
    module2.exports = {};
  }
});

// (disabled):zlib
var require_zlib = __commonJS({
  "(disabled):zlib"() {
  }
});

// node_modules/@electric-sql/pglite/dist/chunk-7UUTIDJI.js
async function ne2(e, r3, t2 = "pgdata", n3 = "auto") {
  let o4 = vr(e, r3), [i2, a2] = await gr(o4, n3), s3 = t2 + (a2 ? ".tar.gz" : ".tar"), l3 = a2 ? "application/x-gzip" : "application/x-tar";
  return typeof File < "u" ? new File([i2], s3, { type: l3 }) : new Blob([i2], { type: l3 });
}
async function $r(e, r3, t2) {
  let n3 = new Uint8Array(await r3.arrayBuffer()), o4 = typeof File < "u" && r3 instanceof File ? r3.name : void 0;
  (pr.includes(r3.type) || o4?.endsWith(".tgz") || o4?.endsWith(".tar.gz")) && (n3 = await be2(n3));
  let a2;
  try {
    a2 = (0, O2.untar)(n3);
  } catch (c3) {
    if (c3 instanceof Error && c3.message.includes("File is corrupted")) n3 = await be2(n3), a2 = (0, O2.untar)(n3);
    else throw c3;
  }
  let s3 = /* @__PURE__ */ new Set(), l3 = (c3) => {
    let u4 = c3.replace(/\/+$/, "");
    u4.length && !s3.has(u4) && (e.mkdirTree(u4), s3.add(u4));
  };
  for (let c3 of a2) {
    let u4 = `${t2}/${c3.name}`;
    if (l3(u4.split("/").slice(0, -1).join("/")), c3.type === O2.REGTYPE) {
      e.writeFile(u4, c3.data);
      let d5 = wr(c3.modifyTime);
      e.utime(u4, d5, d5);
    } else c3.type === O2.DIRTYPE && l3(u4);
  }
}
function Sr(e, r3) {
  let t2 = [], n3 = (o4) => {
    e.readdir(o4).forEach((a2) => {
      if (a2 === "." || a2 === "..") return;
      let s3 = o4 + "/" + a2, l3 = e.stat(s3), c3 = e.isFile(l3.mode) ? e.readFile(s3, { encoding: "binary" }) : new Uint8Array(0);
      t2.push({ name: s3.substring(r3.length), mode: l3.mode, size: l3.size, type: e.isFile(l3.mode) ? O2.REGTYPE : O2.DIRTYPE, modifyTime: l3.mtime, data: c3 }), e.isDir(l3.mode) && n3(s3);
    });
  };
  return n3(r3), t2;
}
function vr(e, r3) {
  let t2 = Sr(e, r3);
  return (0, O2.tar)(t2);
}
async function gr(e, r3 = "auto") {
  if (r3 === "none") return [e, false];
  if (typeof CompressionStream < "u") return [await Er(e), true];
  if (typeof process < "u" && process.versions && process.versions.node) return [await Fr(e), true];
  if (r3 === "auto") return [e, false];
  throw new Error("Compression not supported in this environment");
}
async function Er(e) {
  let r3 = new CompressionStream("gzip"), t2 = r3.writable.getWriter(), n3 = r3.readable.getReader();
  t2.write(e), t2.close();
  let o4 = [];
  for (; ; ) {
    let { value: s3, done: l3 } = await n3.read();
    if (l3) break;
    s3 && o4.push(s3);
  }
  let i2 = new Uint8Array(o4.reduce((s3, l3) => s3 + l3.length, 0)), a2 = 0;
  return o4.forEach((s3) => {
    i2.set(s3, a2), a2 += s3.length;
  }), i2;
}
async function Fr(e) {
  let { promisify: r3 } = await Promise.resolve().then(() => __toESM(require_leer(), 1)), { gzip: t2 } = await Promise.resolve().then(() => __toESM(require_zlib(), 1));
  return await r3(t2)(e);
}
async function be2(e) {
  if (typeof CompressionStream < "u") return await yr(e);
  if (typeof process < "u" && process.versions && process.versions.node) return await hr(e);
  throw new Error("Unsupported environment for decompression");
}
async function yr(e) {
  let r3 = new DecompressionStream("gzip"), t2 = r3.writable.getWriter(), n3 = r3.readable.getReader();
  t2.write(e), t2.close();
  let o4 = [];
  for (; ; ) {
    let { value: s3, done: l3 } = await n3.read();
    if (l3) break;
    s3 && o4.push(s3);
  }
  let i2 = new Uint8Array(o4.reduce((s3, l3) => s3 + l3.length, 0)), a2 = 0;
  return o4.forEach((s3) => {
    i2.set(s3, a2), a2 += s3.length;
  }), i2;
}
async function hr(e) {
  let { promisify: r3 } = await Promise.resolve().then(() => __toESM(require_leer(), 1)), { gunzip: t2 } = await Promise.resolve().then(() => __toESM(require_zlib(), 1));
  return await r3(t2)(e);
}
function wr(e) {
  return e ? typeof e == "number" ? e * 1e3 : e.getTime() : Date.now();
}
async function Ar(moduleArg = {}) {
  var Module = moduleArg, ENVIRONMENT_IS_WEB = !!globalThis.window, ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope, ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != "renderer";
  if (ENVIRONMENT_IS_NODE) {
    let { createRequire: e } = await Promise.resolve().then(() => __toESM(require_leer(), 1));
    var require = e(import.meta.url);
  }
  var programArgs = [], thisProgram = "./this.program", quit_ = (e, r3) => {
    throw r3;
  }, _scriptName = import.meta.url, scriptDirectory = "";
  function locateFile(e) {
    return Module.locateFile ? Module.locateFile(e, scriptDirectory) : scriptDirectory + e;
  }
  var readAsync, readBinary;
  if (ENVIRONMENT_IS_NODE) {
    var fs = require("node:fs");
    _scriptName.startsWith("file:") && (scriptDirectory = require("node:path").dirname(require("node:url").fileURLToPath(_scriptName)) + "/"), readBinary = (e) => {
      e = isFileURI(e) ? new URL(e) : e;
      var r3 = fs.readFileSync(e);
      return r3;
    }, readAsync = async (e, r3 = true) => {
      e = isFileURI(e) ? new URL(e) : e;
      var t2 = fs.readFileSync(e, r3 ? void 0 : "utf8");
      return t2;
    }, process.argv.length > 1 && (thisProgram = process.argv[1].replace(/\\/g, "/")), programArgs = process.argv.slice(2), quit_ = (e, r3) => {
      throw process.exitCode = e, r3;
    };
  } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
    try {
      scriptDirectory = new URL(".", _scriptName).href;
    } catch {
    }
    ENVIRONMENT_IS_WORKER && (readBinary = (e) => {
      var r3 = new XMLHttpRequest();
      return r3.open("GET", e, false), r3.responseType = "arraybuffer", r3.send(null), new Uint8Array(r3.response);
    }), readAsync = async (e) => {
      var r3 = await fetch(e, { credentials: "same-origin" });
      if (r3.ok) return r3.arrayBuffer();
      throw new Error(r3.status + " : " + r3.url);
    };
  }
  var out = console.log.bind(console), err = console.error.bind(console), dynamicLibraries = [], wasmBinary, ABORT = false, EXITSTATUS, isFileURI = (e) => e.startsWith("file://");
  class EmscriptenEH {
  }
  class EmscriptenSjLj extends EmscriptenEH {
  }
  var runtimeInitialized = false, runtimeExited = false;
  function getMemoryBuffer() {
    return wasmMemory.buffer;
  }
  function updateMemoryViews() {
    if (!HEAP8?.buffer?.resizable) {
      var e = getMemoryBuffer();
      HEAP8 = new Int8Array(e), HEAP16 = new Int16Array(e), Module.HEAPU8 = HEAPU8 = new Uint8Array(e), HEAPU16 = new Uint16Array(e), HEAP32 = new Int32Array(e), HEAPU32 = new Uint32Array(e), HEAPF32 = new Float32Array(e), HEAPF64 = new Float64Array(e), HEAP64 = new BigInt64Array(e), HEAPU64 = new BigUint64Array(e);
    }
  }
  function initMemory() {
    if (Module.wasmMemory) wasmMemory = Module.wasmMemory;
    else {
      var e = Module.INITIAL_MEMORY || 18874368;
      wasmMemory = new WebAssembly.Memory({ initial: e / 65536, maximum: 32768 });
    }
    updateMemoryViews();
  }
  var __RELOC_FUNCS__ = [];
  function preRun() {
    var e = Module.preRun;
    e && (typeof e == "function" && (e = [e]), onPreRuns.push(...e)), callRuntimeCallbacks(onPreRuns);
  }
  function initRuntime() {
    runtimeInitialized = true, callRuntimeCallbacks(__RELOC_FUNCS__), !Module.noFSInit && !FS.initialized && FS.init(), TTY.init(), SOCKFS.root = FS.mount(SOCKFS, {}, null), wasmExports.__wasm_call_ctors(), callRuntimeCallbacks(onPostCtors), FS.ignorePermissions = false;
  }
  function exitRuntime() {
    ___funcs_on_exit(), FS.quit(), TTY.shutdown(), clearTimers(), runtimeExited = true;
  }
  function postRun() {
    var e = Module.postRun;
    e && (typeof e == "function" && (e = [e]), onPostRuns.push(...e)), callRuntimeCallbacks(onPostRuns);
  }
  function abort(e) {
    throw Module.onAbort?.(e), e = `Aborted(${e})`, err(e), ABORT = true, e += ". Build with -sASSERTIONS for more info.", new WebAssembly.RuntimeError(e);
  }
  var wasmBinaryFile;
  function findWasmBinary() {
    return Module.locateFile ? locateFile("initdb.wasm") : new URL("initdb.wasm", import.meta.url).href;
  }
  function getBinarySync(e) {
    if (readBinary) return readBinary(e);
    throw "both async and sync fetching of the wasm failed";
  }
  async function getWasmBinary(e) {
    if (!wasmBinary) try {
      var r3 = await readAsync(e);
      return new Uint8Array(r3);
    } catch {
    }
    return getBinarySync(e);
  }
  async function instantiateArrayBuffer(e, r3) {
    try {
      var t2 = await getWasmBinary(e), n3 = await WebAssembly.instantiate(t2, r3);
      return n3;
    } catch (o4) {
      err(`failed to asynchronously prepare wasm: ${o4}`), abort(o4);
    }
  }
  async function instantiateAsync(e, r3, t2) {
    if (!e && !ENVIRONMENT_IS_NODE) try {
      var n3 = fetch(r3, { credentials: "same-origin" }), o4 = await WebAssembly.instantiateStreaming(n3, t2);
      return o4;
    } catch (i2) {
      err(`wasm streaming compile failed: ${i2}`), err("falling back to ArrayBuffer instantiation");
    }
    return instantiateArrayBuffer(r3, t2);
  }
  function getWasmImports() {
    var e = new Proxy(/* @__PURE__ */ new Set([]), GOTHandler), r3 = { env: wasmImports, wasi_snapshot_preview1: wasmImports, "GOT.mem": e, "GOT.func": e };
    return r3;
  }
  async function createWasm() {
    async function e(i2, a2) {
      wasmExports = i2.exports;
      var s3 = wasmExports;
      mergeLibSymbols(wasmExports, "main");
      var l3 = getDylinkMetadata(a2);
      return l3.neededDynlibs && (dynamicLibraries = l3.neededDynlibs.concat(dynamicLibraries)), assignWasmExports(wasmExports), updateGOT(s3), LDSO.init(), await loadDylibs(), wasmExports;
    }
    var r3 = getWasmImports(), t2 = Module.instantiateWasm;
    if (t2) return new Promise((i2) => {
      t2(r3, (a2, s3) => i2(e(a2, s3)));
    });
    wasmBinaryFile ?? (wasmBinaryFile = findWasmBinary());
    var n3 = await instantiateAsync(wasmBinary, wasmBinaryFile, r3), o4 = await (function(i2) {
      return e(i2.instance, i2.module);
    })(n3);
    return o4;
  }
  class ExitStatus {
    constructor(r3) {
      P(this, "name", "ExitStatus");
      this.message = `Program terminated with exit(${r3})`, this.status = r3;
    }
  }
  var GOT = {}, GOTHandler = { get(e, r3) {
    var t2 = GOT[r3];
    return t2 || (t2 = GOT[r3] = new WebAssembly.Global({ value: "i32", mutable: true }, -1)), e.has(r3) || (t2.required = true), t2;
  } }, HEAP16, HEAP32, HEAP64, HEAP8, HEAPF32, HEAPF64, HEAPU16, HEAPU32, HEAPU64, HEAPU8, callRuntimeCallbacks = (e) => {
    for (; e.length > 0; ) e.shift()(Module);
  }, onPostRuns = [], onPreRuns = [], UTF8Decoder = globalThis.TextDecoder && new TextDecoder(), findStringEnd = (e, r3, t2, n3) => {
    var o4 = r3 + t2;
    if (n3) return o4;
    for (; e[r3] && !(r3 >= o4); ) ++r3;
    return r3;
  }, UTF8ArrayToString = (e, r3 = 0, t2, n3) => {
    var o4 = findStringEnd(e, r3, t2, n3);
    if (o4 - r3 > 16 && e.buffer && UTF8Decoder) return UTF8Decoder.decode(e.subarray(r3, o4));
    for (var i2 = ""; r3 < o4; ) {
      var a2 = e[r3++];
      if (!(a2 & 128)) {
        i2 += String.fromCharCode(a2);
        continue;
      }
      var s3 = e[r3++] & 63;
      if ((a2 & 224) == 192) {
        i2 += String.fromCharCode((a2 & 31) << 6 | s3);
        continue;
      }
      var l3 = e[r3++] & 63;
      if ((a2 & 240) == 224 ? a2 = (a2 & 15) << 12 | s3 << 6 | l3 : a2 = (a2 & 7) << 18 | s3 << 12 | l3 << 6 | e[r3++] & 63, a2 < 65536) i2 += String.fromCharCode(a2);
      else {
        var c3 = a2 - 65536;
        i2 += String.fromCharCode(55296 | c3 >> 10, 56320 | c3 & 1023);
      }
    }
    return i2;
  }, getDylinkMetadata = (e) => {
    var r3 = 0, t2 = 0;
    function n3() {
      return e[r3++];
    }
    function o4() {
      for (var S4 = 0, y6 = 1; ; ) {
        var E4 = e[r3++];
        if (S4 += (E4 & 127) * y6, y6 *= 128, !(E4 & 128)) break;
      }
      return S4;
    }
    function i2() {
      var S4 = o4();
      return r3 += S4, UTF8ArrayToString(e, r3 - S4, S4);
    }
    function a2() {
      for (var S4 = o4(), y6 = []; S4--; ) y6.push(i2());
      return y6;
    }
    function s3(S4, y6) {
      if (S4) throw new Error(y6);
    }
    if (e instanceof WebAssembly.Module) {
      var l3 = WebAssembly.Module.customSections(e, "dylink.0");
      s3(!l3.length, "need dylink section"), e = new Uint8Array(l3[0]), t2 = e.length;
    } else {
      var c3 = new Uint32Array(new Uint8Array(e.subarray(0, 24)).buffer), u4 = c3[0] == 1836278016;
      s3(!u4, "need to see wasm magic number"), s3(e[8], "need the dylink section to be first"), r3 = 9;
      var d5 = o4();
      t2 = r3 + d5;
      var f3 = i2();
      s3(f3 !== "dylink.0");
    }
    for (var _3 = { neededDynlibs: [], tlsExports: /* @__PURE__ */ new Set(), weakImports: /* @__PURE__ */ new Set(), runtimePaths: [] }; r3 < t2; ) {
      var m8 = n3(), F6 = o4();
      if (m8 === 1) _3.memorySize = o4(), _3.memoryAlign = o4(), _3.tableSize = o4(), _3.tableAlign = o4();
      else if (m8 === 2) _3.neededDynlibs = a2();
      else if (m8 === 3) for (var v5 = o4(); v5--; ) {
        var g7 = i2(), h4 = o4();
        h4 & 256 && _3.tlsExports.add(g7);
      }
      else if (m8 === 4) for (v5 = o4(); v5--; ) i2(), g7 = i2(), h4 = o4(), (h4 & 3) == 1 && _3.weakImports.add(g7);
      else if (m8 === 5) _3.runtimePaths = a2();
      else if (m8 === 6) {
        var p5 = i2();
        s3(p5 !== "wasm32", `incorrect architecture (${p5} vs wasm32)`);
      } else r3 += F6;
    }
    return _3;
  }, newDSO = (e, r3, t2) => {
    var n3 = { refcount: 1 / 0, name: e, exports: t2, global: true };
    return LDSO.loadedLibsByName[e] = n3, r3 != null && (LDSO.loadedLibsByHandle[r3] = n3), n3;
  }, LDSO = { loadedLibsByName: {}, loadedLibsByHandle: {}, init() {
    newDSO("__main__", 0, wasmImports);
  } }, alignMemory = (e, r3) => Math.ceil(e / r3) * r3, getMemory = (e) => {
    if (runtimeInitialized) return _calloc(e, 1);
    var r3 = ___heap_base, t2 = r3 + alignMemory(e, 16);
    ___heap_base = t2;
    var n3 = _emscripten_get_sbrk_ptr();
    return HEAPU32[n3 >> 2] = t2, r3;
  }, isInternalSym = (e) => ["memory", "__memory_base", "__table_base", "__stack_pointer", "__indirect_function_table", "__cpp_exception", "__c_longjmp", "__wasm_apply_data_relocs", "__dso_handle", "__tls_size", "__tls_align", "__set_stack_limits", "_emscripten_tls_init", "__wasm_init_tls", "__wasm_call_ctors", "__start_em_asm", "__stop_em_asm", "__start_em_js", "__stop_em_js"].includes(e) || e.startsWith("__em_js__"), wasmTableMirror = [], getWasmTableEntry = (e) => {
    var r3 = wasmTableMirror[e];
    return r3 || (wasmTableMirror[e] = r3 = wasmTable.get(e)), r3;
  }, updateTableMap = (e, r3) => {
    if (functionsInTableMap) for (var t2 = e; t2 < e + r3; t2++) {
      var n3 = getWasmTableEntry(t2);
      n3 && functionsInTableMap.set(n3, t2);
    }
  }, functionsInTableMap, getFunctionAddress = (e) => (functionsInTableMap || (functionsInTableMap = /* @__PURE__ */ new WeakMap(), updateTableMap(0, wasmTable.length)), functionsInTableMap.get(e) || 0), freeTableIndexes = [], getEmptyTableSlot = () => freeTableIndexes.length ? freeTableIndexes.pop() : wasmTable.grow(1), setWasmTableEntry = (e, r3) => {
    wasmTable.set(e, r3), wasmTableMirror[e] = wasmTable.get(e);
  }, uleb128EncodeWithLen = (e) => {
    let r3 = e.length;
    return [r3 % 128 | 128, r3 >> 7, ...e];
  }, wasmTypeCodes = { i: 127, p: 127, j: 126, f: 125, d: 124, e: 111 }, generateTypePack = (e) => uleb128EncodeWithLen(Array.from(e, (r3) => {
    var t2 = wasmTypeCodes[r3];
    return t2;
  })), convertJsFunctionToWasm = (e, r3) => {
    var t2 = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, ...uleb128EncodeWithLen([1, 96, ...generateTypePack(r3.slice(1)), ...generateTypePack(r3[0] === "v" ? "" : r3[0])]), 2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0), n3 = new WebAssembly.Module(t2), o4 = new WebAssembly.Instance(n3, { e: { f: e } }), i2 = o4.exports.f;
    return i2;
  }, addFunction = (e, r3) => {
    var t2 = getFunctionAddress(e);
    if (t2) return t2;
    var n3 = getEmptyTableSlot();
    try {
      setWasmTableEntry(n3, e);
    } catch (i2) {
      if (!(i2 instanceof TypeError)) throw i2;
      var o4 = convertJsFunctionToWasm(e, r3);
      setWasmTableEntry(n3, o4);
    }
    return functionsInTableMap.set(e, n3), n3;
  }, updateGOT = (e, r3) => {
    for (var t2 in e) if (!isInternalSym(t2)) {
      var n3 = e[t2], o4 = GOT[t2] && GOT[t2].value != -1;
      if (r3 || !o4) {
        var i2;
        if (typeof n3 == "function") i2 = addFunction(n3);
        else if (typeof n3.value == "number") i2 = n3;
        else continue;
        GOT[t2] ?? (GOT[t2] = new WebAssembly.Global({ value: "i32", mutable: true })), GOT[t2].value = i2;
      }
    }
  }, isImmutableGlobal = (e) => {
    if (e instanceof WebAssembly.Global) try {
      e.value = e.value;
    } catch {
      return true;
    }
    return false;
  }, relocateExports = (e, r3 = 0) => {
    function t2(i2, a2) {
      return isImmutableGlobal(a2) ? new WebAssembly.Global({ value: "i32" }, a2.value + r3) : a2;
    }
    var n3 = {};
    for (var o4 in e) n3[o4] = t2(0, e[o4]);
    return n3;
  }, isSymbolDefined = (e) => {
    var r3 = wasmImports[e];
    return !(!r3 || r3.stub);
  }, createNamedFunction = (e, r3) => Object.defineProperty(r3, "name", { value: e }), dynCall = (e, r3, t2 = []) => {
    var n3 = getWasmTableEntry(r3), o4 = n3(...t2);
    return /* @__PURE__ */ (function(i2) {
      return i2;
    })(o4);
  }, stackSave = () => _emscripten_stack_get_current(), stackRestore = (e) => __emscripten_stack_restore(e), createInvokeFunction = (e) => (r3, ...t2) => {
    var n3 = stackSave();
    try {
      return dynCall(e, r3, t2);
    } catch (o4) {
      if (stackRestore(n3), !(o4 instanceof EmscriptenEH)) throw o4;
      if (_setThrew(1, 0), e[0] == "j") return 0n;
    }
  }, resolveGlobalSymbol = (e) => {
    var r3;
    return isSymbolDefined(e) ? r3 = wasmImports[e] : e.startsWith("invoke_") && (r3 = wasmImports[e] = createNamedFunction(e, createInvokeFunction(e.split("_")[1]))), { sym: r3, name: e };
  }, onPostCtors = [], addOnPostCtor = (e) => {
    onPostCtors.push(e);
  }, UTF8ToString = (e, r3, t2) => e ? UTF8ArrayToString(HEAPU8, e, r3, t2) : "", loadWebAssemblyModule = (binary, flags, libName, localScope, handle) => {
    var metadata = getDylinkMetadata(binary);
    function loadModule() {
      var memAlign = Math.pow(2, metadata.memoryAlign), memoryBase = metadata.memorySize ? alignMemory(getMemory(metadata.memorySize + memAlign), memAlign) : 0, tableBase = metadata.tableSize ? wasmTable.length : 0;
      handle && (HEAP8[handle + 8] = 1, HEAPU32[handle + 12 >> 2] = memoryBase, HEAP32[handle + 16 >> 2] = metadata.memorySize, HEAPU32[handle + 20 >> 2] = tableBase, HEAP32[handle + 24 >> 2] = metadata.tableSize), metadata.tableSize && wasmTable.grow(metadata.tableSize);
      var moduleExports;
      function resolveSymbol(e) {
        var r3 = resolveGlobalSymbol(e).sym;
        return !r3 && localScope && (r3 = localScope[e]), r3 || (r3 = moduleExports[e]), r3;
      }
      var proxyHandler = { get(e, r3) {
        switch (r3) {
          case "__memory_base":
            return memoryBase;
          case "__table_base":
            return tableBase;
        }
        if (r3 in wasmImports && !wasmImports[r3].stub) {
          var t2 = wasmImports[r3];
          return t2;
        }
        if (!(r3 in e)) {
          var n3;
          e[r3] = (...o4) => (n3 || (n3 = resolveSymbol(r3)), n3(...o4));
        }
        return e[r3];
      } }, proxy = new Proxy({}, proxyHandler), GOTProxy = new Proxy(metadata.weakImports, GOTHandler), info = { "GOT.mem": GOTProxy, "GOT.func": GOTProxy, env: proxy, wasi_snapshot_preview1: proxy };
      function postInstantiation(module, instance) {
        updateTableMap(tableBase, metadata.tableSize), moduleExports = relocateExports(instance.exports, memoryBase), updateGOT(moduleExports), flags.allowUndefined || reportUndefinedSymbols();
        function addEmAsm(addr, body) {
          for (var args = [], arity = 0; ; arity++) {
            var argName = "$" + arity;
            if (!body.includes(argName)) break;
            args.push(argName);
          }
          args = args.join();
          var func = `(${args}) => { ${body} };`;
          ASM_CONSTS[start] = eval(func);
        }
        if ("__start_em_asm" in moduleExports) for (var start = moduleExports.__start_em_asm.value, stop = moduleExports.__stop_em_asm.value; start < stop; ) {
          var jsString = UTF8ToString(start);
          addEmAsm(start, jsString), start = HEAPU8.indexOf(0, start) + 1;
        }
        function addEmJs(name, cSig, body) {
          var jsArgs = [];
          if (cSig = cSig.slice(1, -1), cSig != "void") {
            cSig = cSig.split(",");
            for (var arg of cSig) {
              var jsArg = arg.split(" ").pop();
              jsArgs.push(jsArg.replaceAll("*", ""));
            }
          }
          var func = `(${jsArgs}) => ${body};`;
          moduleExports[name] = eval(func);
        }
        for (var name in moduleExports) if (name.startsWith("__em_js__")) {
          var start = moduleExports[name].value, jsString = UTF8ToString(start), [sig, body] = jsString.split("<::>");
          addEmJs(name.replace("__em_js__", ""), sig, body), delete moduleExports[name];
        }
        var applyRelocs = moduleExports.__wasm_apply_data_relocs;
        applyRelocs && (runtimeInitialized ? applyRelocs() : __RELOC_FUNCS__.push(applyRelocs));
        var init = moduleExports.__wasm_call_ctors;
        return init && (runtimeInitialized ? init() : addOnPostCtor(init)), moduleExports;
      }
      if (flags.loadAsync) return (async () => {
        var e;
        return binary instanceof WebAssembly.Module ? e = new WebAssembly.Instance(binary, info) : { module: binary, instance: e } = await WebAssembly.instantiate(binary, info), postInstantiation(binary, e);
      })();
      var module = binary instanceof WebAssembly.Module ? binary : new WebAssembly.Module(binary), instance = new WebAssembly.Instance(module, info);
      return postInstantiation(module, instance);
    }
    if (flags = { ...flags, rpath: { parentLibPath: libName, paths: metadata.runtimePaths } }, flags.loadAsync) return metadata.neededDynlibs.reduce((e, r3) => e.then(() => (r3 = findLibraryFS(r3, flags.rpath) ?? r3, loadDynamicLibrary(r3, flags, localScope))), Promise.resolve()).then(loadModule);
    for (var needed of metadata.neededDynlibs) needed = findLibraryFS(needed, flags.rpath) ?? needed, loadDynamicLibrary(needed, flags, localScope);
    return loadModule();
  }, mergeLibSymbols = (e) => {
    for (var [r3, t2] of Object.entries(e)) {
      let n3 = (i2) => {
        isSymbolDefined(i2) || (wasmImports[i2] = t2);
      };
      n3(r3);
      let o4 = "__main_argc_argv";
      r3 == "main" && n3(o4), r3 == o4 && n3("main");
    }
  }, asyncLoad = async (e) => {
    var r3 = await readAsync(e);
    return new Uint8Array(r3);
  }, preloadPlugins = [], registerWasmPlugin = () => {
    var e = { canHandle: (r3) => !Module.noWasmDecoding && r3.endsWith(".so"), handle: async (r3, t2) => {
      try {
        var n3 = await loadWebAssemblyModule(r3, { loadAsync: true, nodelete: true }, t2, {});
      } catch (o4) {
        throw new Error(`failed to instantiate wasm: ${t2}: ${o4}`);
      }
      return preloadedWasm[t2] = n3, r3;
    } };
    preloadPlugins.push(e);
  }, preloadedWasm = {}, PATH = { isAbs: (e) => e.charAt(0) === "/", splitPath: (e) => /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1), normalizeArray: (e, r3) => {
    for (var t2 = 0, n3 = e.length - 1; n3 >= 0; n3--) {
      var o4 = e[n3];
      o4 === "." ? e.splice(n3, 1) : o4 === ".." ? (e.splice(n3, 1), t2++) : t2 && (e.splice(n3, 1), t2--);
    }
    if (r3) for (; t2; t2--) e.unshift("..");
    return e;
  }, normalize: (e) => {
    var r3 = PATH.isAbs(e), t2 = e.slice(-1) === "/";
    return e = PATH.normalizeArray(e.split("/").filter((n3) => !!n3), !r3).join("/"), !e && !r3 && (e = "."), e && t2 && (e += "/"), (r3 ? "/" : "") + e;
  }, dirname: (e) => {
    var r3 = PATH.splitPath(e), t2 = r3[0], n3 = r3[1];
    return !t2 && !n3 ? "." : (n3 && (n3 = n3.slice(0, -1)), t2 + n3);
  }, basename: (e) => e && e.match(/([^\/]+|\/)\/*$/)[1], join: (...e) => PATH.normalize(e.join("/")), join2: (e, r3) => PATH.normalize(e + "/" + r3) }, replaceORIGIN = (e, r3) => {
    if (r3.startsWith("$ORIGIN")) {
      var t2 = PATH.dirname(e);
      return r3.replace("$ORIGIN", t2);
    }
    return r3;
  }, withStackSave = (e) => {
    var r3 = stackSave(), t2 = e();
    return stackRestore(r3), t2;
  }, stackAlloc = (e) => __emscripten_stack_alloc(e), lengthBytesUTF8 = (e) => {
    for (var r3 = 0, t2 = 0; t2 < e.length; ++t2) {
      var n3 = e.charCodeAt(t2);
      n3 <= 127 ? r3++ : n3 <= 2047 ? r3 += 2 : n3 >= 55296 && n3 <= 57343 ? (r3 += 4, ++t2) : r3 += 3;
    }
    return r3;
  }, stringToUTF8Array = (e, r3, t2, n3) => {
    if (!(n3 > 0)) return 0;
    for (var o4 = t2, i2 = t2 + n3 - 1, a2 = 0; a2 < e.length; ++a2) {
      var s3 = e.codePointAt(a2);
      if (s3 <= 127) {
        if (t2 >= i2) break;
        r3[t2++] = s3;
      } else if (s3 <= 2047) {
        if (t2 + 1 >= i2) break;
        r3[t2++] = 192 | s3 >> 6, r3[t2++] = 128 | s3 & 63;
      } else if (s3 <= 65535) {
        if (t2 + 2 >= i2) break;
        r3[t2++] = 224 | s3 >> 12, r3[t2++] = 128 | s3 >> 6 & 63, r3[t2++] = 128 | s3 & 63;
      } else {
        if (t2 + 3 >= i2) break;
        r3[t2++] = 240 | s3 >> 18, r3[t2++] = 128 | s3 >> 12 & 63, r3[t2++] = 128 | s3 >> 6 & 63, r3[t2++] = 128 | s3 & 63, a2++;
      }
    }
    return r3[t2] = 0, t2 - o4;
  }, stringToUTF8 = (e, r3, t2) => stringToUTF8Array(e, HEAPU8, r3, t2), stringToUTF8OnStack = (e) => {
    var r3 = lengthBytesUTF8(e) + 1, t2 = stackAlloc(r3);
    return stringToUTF8(e, t2, r3), t2;
  }, initRandomFill = () => {
    if (ENVIRONMENT_IS_NODE) {
      var e = require("node:crypto");
      return (r3) => (e.randomFillSync(r3), 0);
    }
    return (r3) => (crypto.getRandomValues(r3), 0);
  }, randomFill = (e) => (randomFill = initRandomFill())(e), PATH_FS = { resolve: (...e) => {
    for (var r3 = "", t2 = false, n3 = e.length - 1; n3 >= -1 && !t2; n3--) {
      var o4 = n3 >= 0 ? e[n3] : FS.cwd();
      if (typeof o4 != "string") throw new TypeError("Arguments to path.resolve must be strings");
      if (!o4) return "";
      r3 = o4 + "/" + r3, t2 = PATH.isAbs(o4);
    }
    return r3 = PATH.normalizeArray(r3.split("/").filter((i2) => !!i2), !t2).join("/"), (t2 ? "/" : "") + r3 || ".";
  }, relative: (e, r3) => {
    e = PATH_FS.resolve(e).slice(1), r3 = PATH_FS.resolve(r3).slice(1);
    function t2(c3) {
      for (var u4 = 0; u4 < c3.length && c3[u4] === ""; u4++) ;
      for (var d5 = c3.length - 1; d5 >= 0 && c3[d5] === ""; d5--) ;
      return u4 > d5 ? [] : c3.slice(u4, d5 - u4 + 1);
    }
    for (var n3 = t2(e.split("/")), o4 = t2(r3.split("/")), i2 = Math.min(n3.length, o4.length), a2 = i2, s3 = 0; s3 < i2; s3++) if (n3[s3] !== o4[s3]) {
      a2 = s3;
      break;
    }
    var l3 = [];
    for (s3 = a2; s3 < n3.length; s3++) l3.push("..");
    return l3 = l3.concat(o4.slice(a2)), l3.join("/");
  } }, FS_stdin_getChar_buffer = [], intArrayFromString = (e, r3, t2) => {
    var n3 = t2 > 0 ? t2 : lengthBytesUTF8(e) + 1, o4 = new Array(n3), i2 = stringToUTF8Array(e, o4, 0, o4.length);
    return r3 && (o4.length = i2), o4;
  }, FS_stdin_getChar = () => {
    if (!FS_stdin_getChar_buffer.length) {
      var e = null;
      if (ENVIRONMENT_IS_NODE) {
        var r3 = Buffer.alloc(256), t2 = 0;
        try {
          t2 = fs.readSync(process.stdin.fd, r3, 0, 256);
        } catch (n3) {
          if (n3.toString().includes("EOF")) t2 = 0;
          else throw n3;
        }
        t2 > 0 && (e = r3.toString("utf-8", 0, t2));
      } else globalThis.window?.prompt && (e = window.prompt("Input: "), e !== null && (e += `
`));
      if (!e) return null;
      FS_stdin_getChar_buffer = intArrayFromString(e, true);
    }
    return FS_stdin_getChar_buffer.shift();
  }, TTY = { ttys: [], init() {
  }, shutdown() {
  }, register(e, r3) {
    TTY.ttys[e] = { input: [], output: [], ops: r3 }, FS.registerDevice(e, TTY.stream_ops);
  }, stream_ops: { open(e) {
    var r3 = TTY.ttys[e.node.rdev];
    if (!r3) throw new FS.ErrnoError(43);
    e.tty = r3, e.seekable = false;
  }, close(e) {
    e.tty.ops.fsync(e.tty);
  }, fsync(e) {
    e.tty.ops.fsync(e.tty);
  }, read(e, r3, t2, n3, o4) {
    if (!e.tty || !e.tty.ops.get_char) throw new FS.ErrnoError(60);
    for (var i2 = 0, a2 = 0; a2 < n3; a2++) {
      var s3;
      try {
        s3 = e.tty.ops.get_char(e.tty);
      } catch {
        throw new FS.ErrnoError(29);
      }
      if (s3 === void 0 && !i2) throw new FS.ErrnoError(6);
      if (s3 == null || (i2++, r3[t2 + a2] = s3, s3 === 10)) break;
    }
    return i2 && (e.node.atime = Date.now()), i2;
  }, write(e, r3, t2, n3, o4) {
    if (!e.tty || !e.tty.ops.put_char) throw new FS.ErrnoError(60);
    try {
      for (var i2 = 0; i2 < n3; i2++) e.tty.ops.put_char(e.tty, r3[t2 + i2]);
    } catch {
      throw new FS.ErrnoError(29);
    }
    return n3 && (e.node.mtime = e.node.ctime = Date.now()), i2;
  } }, default_tty_ops: { get_char(e) {
    return FS_stdin_getChar();
  }, put_char(e, r3) {
    r3 === null || r3 === 10 ? (out(UTF8ArrayToString(e.output)), e.output = []) : r3 != 0 && e.output.push(r3);
  }, fsync(e) {
    e.output?.length > 0 && (out(UTF8ArrayToString(e.output)), e.output = []);
  }, ioctl_tcgets(e) {
    return { c_iflag: 25856, c_oflag: 5, c_cflag: 191, c_lflag: 35387, c_cc: [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  }, ioctl_tcsets(e, r3, t2) {
    return 0;
  }, ioctl_tiocgwinsz(e) {
    return [24, 80];
  } }, default_tty1_ops: { put_char(e, r3) {
    r3 === null || r3 === 10 ? (err(UTF8ArrayToString(e.output)), e.output = []) : r3 != 0 && e.output.push(r3);
  }, fsync(e) {
    e.output?.length > 0 && (err(UTF8ArrayToString(e.output)), e.output = []);
  } } }, zeroMemory = (e, r3) => HEAPU8.fill(0, e, e + r3), mmapAlloc = (e) => {
    e = alignMemory(e, 65536);
    var r3 = _emscripten_builtin_memalign(65536, e);
    return r3 && zeroMemory(r3, e), r3;
  }, MEMFS = { ops_table: null, mount(e) {
    return MEMFS.createNode(null, "/", 16895, 0);
  }, createNode(e, r3, t2, n3) {
    if (FS.isBlkdev(t2) || FS.isFIFO(t2)) throw new FS.ErrnoError(63);
    MEMFS.ops_table || (MEMFS.ops_table = { dir: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, lookup: MEMFS.node_ops.lookup, mknod: MEMFS.node_ops.mknod, rename: MEMFS.node_ops.rename, unlink: MEMFS.node_ops.unlink, rmdir: MEMFS.node_ops.rmdir, readdir: MEMFS.node_ops.readdir, symlink: MEMFS.node_ops.symlink }, stream: { llseek: MEMFS.stream_ops.llseek } }, file: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: { llseek: MEMFS.stream_ops.llseek, read: MEMFS.stream_ops.read, write: MEMFS.stream_ops.write, mmap: MEMFS.stream_ops.mmap, msync: MEMFS.stream_ops.msync } }, link: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, readlink: MEMFS.node_ops.readlink }, stream: {} }, chrdev: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: FS.chrdev_stream_ops } });
    var o4 = FS.createNode(e, r3, t2, n3);
    return FS.isDir(o4.mode) ? (o4.node_ops = MEMFS.ops_table.dir.node, o4.stream_ops = MEMFS.ops_table.dir.stream, o4.contents = {}) : FS.isFile(o4.mode) ? (o4.node_ops = MEMFS.ops_table.file.node, o4.stream_ops = MEMFS.ops_table.file.stream, o4.usedBytes = 0, o4.contents = MEMFS.emptyFileContents ?? (MEMFS.emptyFileContents = new Uint8Array(0))) : FS.isLink(o4.mode) ? (o4.node_ops = MEMFS.ops_table.link.node, o4.stream_ops = MEMFS.ops_table.link.stream) : FS.isChrdev(o4.mode) && (o4.node_ops = MEMFS.ops_table.chrdev.node, o4.stream_ops = MEMFS.ops_table.chrdev.stream), o4.atime = o4.mtime = o4.ctime = Date.now(), e && (e.contents[r3] = o4, e.atime = e.mtime = e.ctime = o4.atime), o4;
  }, getFileDataAsTypedArray(e) {
    return e.contents.subarray(0, e.usedBytes);
  }, expandFileStorage(e, r3) {
    var t2 = e.contents.length;
    if (!(t2 >= r3)) {
      r3 = Math.max(r3, t2 * (t2 < 1048576 ? 2 : 1.125) >>> 0), t2 && (r3 = Math.max(r3, 256));
      var n3 = MEMFS.getFileDataAsTypedArray(e);
      e.contents = new Uint8Array(r3), e.contents.set(n3);
    }
  }, resizeFileStorage(e, r3) {
    if (e.usedBytes != r3) {
      var t2 = e.contents;
      e.contents = new Uint8Array(r3), e.contents.set(t2.subarray(0, Math.min(r3, e.usedBytes))), e.usedBytes = r3;
    }
  }, node_ops: { getattr(e) {
    var r3 = {};
    return r3.dev = FS.isChrdev(e.mode) ? e.id : 1, r3.ino = e.id, r3.mode = e.mode, r3.nlink = 1, r3.uid = 0, r3.gid = 0, r3.rdev = e.rdev, FS.isDir(e.mode) ? r3.size = 4096 : FS.isFile(e.mode) ? r3.size = e.usedBytes : FS.isLink(e.mode) ? r3.size = e.link.length : r3.size = 0, r3.atime = new Date(e.atime), r3.mtime = new Date(e.mtime), r3.ctime = new Date(e.ctime), r3.blksize = 4096, r3.blocks = Math.ceil(r3.size / r3.blksize), r3;
  }, setattr(e, r3) {
    for (let t2 of ["mode", "atime", "mtime", "ctime"]) r3[t2] != null && (e[t2] = r3[t2]);
    r3.size !== void 0 && MEMFS.resizeFileStorage(e, r3.size);
  }, lookup(e, r3) {
    throw MEMFS.doesNotExistError || (MEMFS.doesNotExistError = new FS.ErrnoError(44), MEMFS.doesNotExistError.stack = "<generic error, no stack>"), MEMFS.doesNotExistError;
  }, mknod(e, r3, t2, n3) {
    return MEMFS.createNode(e, r3, t2, n3);
  }, rename(e, r3, t2) {
    var n3;
    try {
      n3 = FS.lookupNode(r3, t2);
    } catch {
    }
    if (n3 && FS.isDir(e.mode)) for (var o4 in n3.contents) throw new FS.ErrnoError(55);
    delete e.parent.contents[e.name], r3.contents[t2] = e, e.name = t2, r3.ctime = r3.mtime = e.parent.ctime = e.parent.mtime = Date.now();
  }, unlink(e, r3) {
    delete e.contents[r3], e.ctime = e.mtime = Date.now();
  }, rmdir(e, r3) {
    var t2 = FS.lookupNode(e, r3);
    for (var n3 in t2.contents) throw new FS.ErrnoError(55);
    delete e.contents[r3], e.ctime = e.mtime = Date.now();
  }, readdir(e) {
    return [".", "..", ...Object.keys(e.contents)];
  }, symlink(e, r3, t2) {
    var n3 = MEMFS.createNode(e, r3, 41471, 0);
    return n3.link = t2, n3;
  }, readlink(e) {
    if (!FS.isLink(e.mode)) throw new FS.ErrnoError(28);
    return e.link;
  } }, stream_ops: { read(e, r3, t2, n3, o4) {
    var i2 = e.node.contents;
    if (o4 >= e.node.usedBytes) return 0;
    var a2 = Math.min(e.node.usedBytes - o4, n3);
    return r3.set(i2.subarray(o4, o4 + a2), t2), a2;
  }, write(e, r3, t2, n3, o4, i2) {
    if (r3.buffer === HEAP8.buffer && (i2 = false), !n3) return 0;
    var a2 = e.node;
    return a2.mtime = a2.ctime = Date.now(), i2 ? (a2.contents = r3.subarray(t2, t2 + n3), a2.usedBytes = n3) : !a2.usedBytes && !o4 ? (a2.contents = r3.slice(t2, t2 + n3), a2.usedBytes = n3) : (MEMFS.expandFileStorage(a2, o4 + n3), a2.contents.set(r3.subarray(t2, t2 + n3), o4), a2.usedBytes = Math.max(a2.usedBytes, o4 + n3)), n3;
  }, llseek(e, r3, t2) {
    var n3 = r3;
    if (t2 === 1 ? n3 += e.position : t2 === 2 && FS.isFile(e.node.mode) && (n3 += e.node.usedBytes), n3 < 0) throw new FS.ErrnoError(28);
    return n3;
  }, mmap(e, r3, t2, n3, o4) {
    if (!FS.isFile(e.node.mode)) throw new FS.ErrnoError(43);
    var i2, a2, s3 = e.node.contents;
    if (!(o4 & 2) && s3.buffer === HEAP8.buffer) a2 = false, i2 = s3.byteOffset;
    else {
      if (a2 = true, i2 = mmapAlloc(r3), !i2) throw new FS.ErrnoError(48);
      s3 && ((t2 > 0 || t2 + r3 < s3.length) && (s3.subarray ? s3 = s3.subarray(t2, t2 + r3) : s3 = Array.prototype.slice.call(s3, t2, t2 + r3)), HEAP8.set(s3, i2));
    }
    return { ptr: i2, allocated: a2 };
  }, msync(e, r3, t2, n3, o4) {
    return MEMFS.stream_ops.write(e, r3, 0, n3, t2, false), 0;
  } } }, FS_modeStringToFlags = (e) => {
    if (typeof e != "string") return e;
    var r3 = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 }[e];
    if (typeof r3 > "u") throw new Error(`Unknown file open mode: ${e}`);
    return r3;
  }, FS_fileDataToTypedArray = (e) => (typeof e == "string" && (e = intArrayFromString(e, true)), e.subarray || (e = new Uint8Array(e)), e), FS_getMode = (e, r3) => {
    var t2 = 0;
    return e && (t2 |= 365), r3 && (t2 |= 146), t2;
  }, ERRNO_CODES = { EPERM: 63, ENOENT: 44, ESRCH: 71, EINTR: 27, EIO: 29, ENXIO: 60, E2BIG: 1, ENOEXEC: 45, EBADF: 8, ECHILD: 12, EAGAIN: 6, EWOULDBLOCK: 6, ENOMEM: 48, EACCES: 2, EFAULT: 21, ENOTBLK: 105, EBUSY: 10, EEXIST: 20, EXDEV: 75, ENODEV: 43, ENOTDIR: 54, EISDIR: 31, EINVAL: 28, ENFILE: 41, EMFILE: 33, ENOTTY: 59, ETXTBSY: 74, EFBIG: 22, ENOSPC: 51, ESPIPE: 70, EROFS: 69, EMLINK: 34, EPIPE: 64, EDOM: 18, ERANGE: 68, ENOMSG: 49, EIDRM: 24, ECHRNG: 106, EL2NSYNC: 156, EL3HLT: 107, EL3RST: 108, ELNRNG: 109, EUNATCH: 110, ENOCSI: 111, EL2HLT: 112, EDEADLK: 16, ENOLCK: 46, EBADE: 113, EBADR: 114, EXFULL: 115, ENOANO: 104, EBADRQC: 103, EBADSLT: 102, EDEADLOCK: 16, EBFONT: 101, ENOSTR: 100, ENODATA: 116, ETIME: 117, ENOSR: 118, ENONET: 119, ENOPKG: 120, EREMOTE: 121, ENOLINK: 47, EADV: 122, ESRMNT: 123, ECOMM: 124, EPROTO: 65, EMULTIHOP: 36, EDOTDOT: 125, EBADMSG: 9, ENOTUNIQ: 126, EBADFD: 127, EREMCHG: 128, ELIBACC: 129, ELIBBAD: 130, ELIBSCN: 131, ELIBMAX: 132, ELIBEXEC: 133, ENOSYS: 52, ENOTEMPTY: 55, ENAMETOOLONG: 37, ELOOP: 32, EOPNOTSUPP: 138, EPFNOSUPPORT: 139, ECONNRESET: 15, ENOBUFS: 42, EAFNOSUPPORT: 5, EPROTOTYPE: 67, ENOTSOCK: 57, ENOPROTOOPT: 50, ESHUTDOWN: 140, ECONNREFUSED: 14, EADDRINUSE: 3, ECONNABORTED: 13, ENETUNREACH: 40, ENETDOWN: 38, ETIMEDOUT: 73, EHOSTDOWN: 142, EHOSTUNREACH: 23, EINPROGRESS: 26, EALREADY: 7, EDESTADDRREQ: 17, EMSGSIZE: 35, EPROTONOSUPPORT: 66, ESOCKTNOSUPPORT: 137, EADDRNOTAVAIL: 4, ENETRESET: 39, EISCONN: 30, ENOTCONN: 53, ETOOMANYREFS: 141, EUSERS: 136, EDQUOT: 19, ESTALE: 72, ENOTSUP: 138, ENOMEDIUM: 148, EILSEQ: 25, EOVERFLOW: 61, ECANCELED: 11, ENOTRECOVERABLE: 56, EOWNERDEAD: 62, ESTRPIPE: 135 }, PROXYFS = { mount(e) {
    return PROXYFS.createNode(null, "/", e.opts.fs.lstat(e.opts.root).mode, 0);
  }, createNode(e, r3, t2, n3) {
    if (!FS.isDir(t2) && !FS.isFile(t2) && !FS.isLink(t2)) throw new FS.ErrnoError(ERRNO_CODES.EINVAL);
    var o4 = FS.createNode(e, r3, t2);
    return o4.node_ops = PROXYFS.node_ops, o4.stream_ops = PROXYFS.stream_ops, o4;
  }, realPath(e) {
    for (var r3 = []; e.parent !== e; ) r3.push(e.name), e = e.parent;
    return r3.push(e.mount.opts.root), r3.reverse(), PATH.join(...r3);
  }, node_ops: { getattr(e) {
    var r3 = PROXYFS.realPath(e), t2;
    try {
      t2 = e.mount.opts.fs.lstat(r3);
    } catch (n3) {
      throw n3.code ? new FS.ErrnoError(ERRNO_CODES[n3.code]) : n3;
    }
    return { dev: t2.dev, ino: t2.ino, mode: t2.mode, nlink: t2.nlink, uid: t2.uid, gid: t2.gid, rdev: t2.rdev, size: t2.size, atime: t2.atime, mtime: t2.mtime, ctime: t2.ctime, blksize: t2.blksize, blocks: t2.blocks };
  }, setattr(e, r3) {
    var t2 = PROXYFS.realPath(e);
    try {
      if (r3.mode !== void 0 && (e.mount.opts.fs.chmod(t2, r3.mode), e.mode = r3.mode), r3.atime || r3.mtime) {
        var n3 = new Date(r3.atime || r3.mtime), o4 = new Date(r3.mtime || r3.atime);
        e.mount.opts.fs.utime(t2, n3, o4);
      }
      r3.size !== void 0 && e.mount.opts.fs.truncate(t2, r3.size);
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
  }, lookup(e, r3) {
    try {
      var t2 = PATH.join2(PROXYFS.realPath(e), r3), n3 = e.mount.opts.fs.lstat(t2).mode, o4 = PROXYFS.createNode(e, r3, n3);
      return o4;
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
  }, mknod(e, r3, t2, n3) {
    var o4 = PROXYFS.createNode(e, r3, t2, n3), i2 = PROXYFS.realPath(o4);
    try {
      FS.isDir(o4.mode) ? o4.mount.opts.fs.mkdir(i2, o4.mode) : o4.mount.opts.fs.writeFile(i2, "", { mode: o4.mode });
    } catch (a2) {
      throw a2.code ? new FS.ErrnoError(ERRNO_CODES[a2.code]) : a2;
    }
    return o4;
  }, rename(e, r3, t2) {
    var n3 = PROXYFS.realPath(e), o4 = PATH.join2(PROXYFS.realPath(r3), t2);
    try {
      e.mount.opts.fs.rename(n3, o4), e.name = t2;
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
  }, unlink(e, r3) {
    var t2 = PATH.join2(PROXYFS.realPath(e), r3);
    try {
      e.mount.opts.fs.unlink(t2);
    } catch (n3) {
      throw n3.code ? new FS.ErrnoError(ERRNO_CODES[n3.code]) : n3;
    }
  }, rmdir(e, r3) {
    var t2 = PATH.join2(PROXYFS.realPath(e), r3);
    try {
      e.mount.opts.fs.rmdir(t2);
    } catch (n3) {
      throw n3.code ? new FS.ErrnoError(ERRNO_CODES[n3.code]) : n3;
    }
  }, readdir(e) {
    var r3 = PROXYFS.realPath(e);
    try {
      return e.mount.opts.fs.readdir(r3);
    } catch (t2) {
      throw t2.code ? new FS.ErrnoError(ERRNO_CODES[t2.code]) : t2;
    }
  }, symlink(e, r3, t2) {
    var n3 = PATH.join2(PROXYFS.realPath(e), r3);
    try {
      e.mount.opts.fs.symlink(t2, n3);
    } catch (o4) {
      throw o4.code ? new FS.ErrnoError(ERRNO_CODES[o4.code]) : o4;
    }
  }, readlink(e) {
    var r3 = PROXYFS.realPath(e);
    try {
      return e.mount.opts.fs.readlink(r3);
    } catch (t2) {
      throw t2.code ? new FS.ErrnoError(ERRNO_CODES[t2.code]) : t2;
    }
  } }, stream_ops: { open(e) {
    var r3 = PROXYFS.realPath(e.node);
    try {
      e.nfd = e.node.mount.opts.fs.open(r3, e.flags);
    } catch (t2) {
      throw t2.code ? new FS.ErrnoError(ERRNO_CODES[t2.code]) : t2;
    }
  }, close(e) {
    try {
      e.node.mount.opts.fs.close(e.nfd);
    } catch (r3) {
      throw r3.code ? new FS.ErrnoError(ERRNO_CODES[r3.code]) : r3;
    }
  }, read(e, r3, t2, n3, o4) {
    try {
      return e.node.mount.opts.fs.read(e.nfd, r3, t2, n3, o4);
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
  }, write(e, r3, t2, n3, o4) {
    try {
      return e.node.mount.opts.fs.write(e.nfd, r3, t2, n3, o4);
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
  }, llseek(e, r3, t2) {
    var n3 = r3;
    if (t2 === 1) n3 += e.position;
    else if (t2 === 2 && FS.isFile(e.node.mode)) try {
      var o4 = e.node.node_ops.getattr(e.node);
      n3 += o4.size;
    } catch (i2) {
      throw new FS.ErrnoError(ERRNO_CODES[i2.code]);
    }
    if (n3 < 0) throw new FS.ErrnoError(ERRNO_CODES.EINVAL);
    return n3;
  } } }, FS_createDataFile = (...e) => FS.createDataFile(...e), getUniqueRunDependency = (e) => e, dependenciesPromise = null, resolveRunDependencies = async () => dependenciesPromise, runDependencies = 0, dependenciesPromiseResolve = null, removeRunDependency = () => {
    runDependencies--, runDependencies || dependenciesPromiseResolve();
  }, addRunDependency = () => {
    runDependencies || (dependenciesPromise = new Promise((e) => dependenciesPromiseResolve = e)), runDependencies++;
  }, FS_handledByPreloadPlugin = async (e, r3) => {
    typeof Browser < "u" && Browser.init();
    for (var t2 of preloadPlugins) if (t2.canHandle(r3)) return t2.handle(e, r3);
    return e;
  }, FS_preloadFile = async (e, r3, t2, n3, o4, i2, a2, s3) => {
    var l3 = r3 ? PATH_FS.resolve(PATH.join2(e, r3)) : e, c3 = getUniqueRunDependency(`cp ${l3}`);
    addRunDependency(c3);
    try {
      var u4 = t2;
      typeof t2 == "string" && (u4 = await asyncLoad(t2)), u4 = await FS_handledByPreloadPlugin(u4, l3), s3?.(), i2 || FS_createDataFile(e, r3, u4, n3, o4, a2);
    } finally {
      removeRunDependency(c3);
    }
  }, FS_createPreloadedFile = (e, r3, t2, n3, o4, i2, a2, s3, l3, c3) => {
    FS_preloadFile(e, r3, t2, n3, o4, s3, l3, c3).then(i2).catch(a2);
  }, FS = { root: null, mounts: [], devices: {}, streams: [], nextInode: 1, nameTable: [], currentPath: "/", initialized: false, ignorePermissions: true, syncFSRequests: 0, ErrnoError: class {
    constructor(e) {
      P(this, "name", "ErrnoError");
      this.errno = e;
    }
  }, FSStream: class {
    constructor() {
      P(this, "shared", {});
    }
    get object() {
      return this.node;
    }
    set object(e) {
      this.node = e;
    }
    get isRead() {
      return (this.flags & 2097155) !== 1;
    }
    get isWrite() {
      return (this.flags & 2097155) !== 0;
    }
    get isAppend() {
      return this.flags & 1024;
    }
    get flags() {
      return this.shared.flags;
    }
    set flags(e) {
      this.shared.flags = e;
    }
    get position() {
      return this.shared.position;
    }
    set position(e) {
      this.shared.position = e;
    }
  }, FSNode: class {
    constructor(e, r3, t2, n3) {
      P(this, "node_ops", {});
      P(this, "stream_ops", {});
      P(this, "readMode", 365);
      P(this, "writeMode", 146);
      P(this, "mounted", null);
      e || (e = this), this.parent = e, this.mount = e.mount, this.id = FS.nextInode++, this.name = r3, this.mode = t2, this.rdev = n3, this.atime = this.mtime = this.ctime = Date.now();
    }
    get read() {
      return (this.mode & this.readMode) === this.readMode;
    }
    set read(e) {
      e ? this.mode |= this.readMode : this.mode &= ~this.readMode;
    }
    get write() {
      return (this.mode & this.writeMode) === this.writeMode;
    }
    set write(e) {
      e ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
    }
    get isFolder() {
      return FS.isDir(this.mode);
    }
    get isDevice() {
      return FS.isChrdev(this.mode);
    }
    addListener(e, r3 = false) {
      var t2 = { cb: e, exclusive: r3 }, n3 = this.listeners ?? (this.listeners = /* @__PURE__ */ new Set());
      return n3.add(t2), { listeners: n3, entry: t2 };
    }
    notifyListeners(e) {
      if (this.listeners) {
        var r3;
        for (var t2 of this.listeners) t2.exclusive ? (r3 || (r3 = [])).push(t2) : t2.cb(e);
        if (r3) {
          var n3 = (this.exclTurn || 0) % r3.length;
          this.exclTurn = n3 + 1, r3[n3].cb(e);
        }
      }
    }
  }, lookupPath(e, r3 = {}) {
    if (!e) throw new FS.ErrnoError(44);
    r3.follow_mount ?? (r3.follow_mount = true), PATH.isAbs(e) || (e = FS.cwd() + "/" + e);
    e: for (var t2 = 0; t2 < 40; t2++) {
      for (var n3 = e.split("/").filter((c3) => !!c3), o4 = FS.root, i2 = "/", a2 = 0; a2 < n3.length; a2++) {
        var s3 = a2 === n3.length - 1;
        if (s3 && r3.parent) break;
        if (n3[a2] !== ".") {
          if (n3[a2] === "..") {
            if (i2 = PATH.dirname(i2), FS.isRoot(o4)) {
              e = i2 + "/" + n3.slice(a2 + 1).join("/"), t2--;
              continue e;
            } else o4 = o4.parent;
            continue;
          }
          i2 = PATH.join2(i2, n3[a2]);
          try {
            o4 = FS.lookupNode(o4, n3[a2]);
          } catch (c3) {
            if (c3?.errno === 44 && s3 && r3.noent_okay) return { path: i2 };
            throw c3;
          }
          if (FS.isMountpoint(o4) && (!s3 || r3.follow_mount) && (o4 = o4.mounted.root), FS.isLink(o4.mode) && (!s3 || r3.follow)) {
            if (!o4.node_ops.readlink) throw new FS.ErrnoError(52);
            var l3 = o4.node_ops.readlink(o4);
            PATH.isAbs(l3) || (l3 = PATH.dirname(i2) + "/" + l3), e = l3 + "/" + n3.slice(a2 + 1).join("/");
            continue e;
          }
        }
      }
      return { path: i2, node: o4 };
    }
    throw new FS.ErrnoError(32);
  }, getPath(e) {
    for (var r3; ; ) {
      if (FS.isRoot(e)) {
        var t2 = e.mount.mountpoint;
        return r3 ? t2[t2.length - 1] !== "/" ? `${t2}/${r3}` : t2 + r3 : t2;
      }
      r3 = r3 ? `${e.name}/${r3}` : e.name, e = e.parent;
    }
  }, hashName(e, r3) {
    for (var t2 = 0, n3 = 0; n3 < r3.length; n3++) t2 = (t2 << 5) - t2 + r3.charCodeAt(n3) | 0;
    return (e + t2 >>> 0) % FS.nameTable.length;
  }, hashAddNode(e) {
    var r3 = FS.hashName(e.parent.id, e.name);
    e.name_next = FS.nameTable[r3], FS.nameTable[r3] = e;
  }, hashRemoveNode(e) {
    var r3 = FS.hashName(e.parent.id, e.name);
    if (FS.nameTable[r3] === e) FS.nameTable[r3] = e.name_next;
    else for (var t2 = FS.nameTable[r3]; t2; ) {
      if (t2.name_next === e) {
        t2.name_next = e.name_next;
        break;
      }
      t2 = t2.name_next;
    }
  }, lookupNode(e, r3) {
    var t2 = FS.mayLookup(e);
    if (t2) throw new FS.ErrnoError(t2);
    for (var n3 = FS.hashName(e.id, r3), o4 = FS.nameTable[n3]; o4; o4 = o4.name_next) {
      var i2 = o4.name;
      if (o4.parent.id === e.id && i2 === r3) return o4;
    }
    return FS.lookup(e, r3);
  }, createNode(e, r3, t2, n3) {
    var o4 = new FS.FSNode(e, r3, t2, n3);
    return FS.hashAddNode(o4), o4;
  }, destroyNode(e) {
    FS.hashRemoveNode(e);
  }, isRoot(e) {
    return e === e.parent;
  }, isMountpoint(e) {
    return !!e.mounted;
  }, isFile(e) {
    return (e & 61440) === 32768;
  }, isDir(e) {
    return (e & 61440) === 16384;
  }, isLink(e) {
    return (e & 61440) === 40960;
  }, isChrdev(e) {
    return (e & 61440) === 8192;
  }, isBlkdev(e) {
    return (e & 61440) === 24576;
  }, isFIFO(e) {
    return (e & 61440) === 4096;
  }, isSocket(e) {
    return (e & 49152) === 49152;
  }, flagsToPermissionString(e) {
    var r3 = ["r", "w", "rw"][e & 3];
    return e & 512 && (r3 += "w"), r3;
  }, nodePermissions(e, r3) {
    return FS.ignorePermissions ? 0 : r3.includes("r") && !(e.mode & 292) || r3.includes("w") && !(e.mode & 146) || r3.includes("x") && !(e.mode & 73) ? 2 : 0;
  }, mayLookup(e) {
    if (!FS.isDir(e.mode)) return 54;
    var r3 = FS.nodePermissions(e, "x");
    return r3 || (e.node_ops.lookup ? 0 : 2);
  }, mayCreate(e, r3) {
    if (!FS.isDir(e.mode)) return 54;
    try {
      return FS.lookupNode(e, r3), 20;
    } catch {
    }
    return FS.nodePermissions(e, "wx");
  }, mayDelete(e, r3, t2) {
    var n3;
    try {
      n3 = FS.lookupNode(e, r3);
    } catch (i2) {
      return i2.errno;
    }
    var o4 = FS.nodePermissions(e, "wx");
    if (o4) return o4;
    if (t2) {
      if (!FS.isDir(n3.mode)) return 54;
      if (FS.isRoot(n3) || FS.getPath(n3) === FS.cwd()) return 10;
    } else if (FS.isDir(n3.mode)) return 31;
    return 0;
  }, mayOpen(e, r3) {
    if (!e) return 44;
    if (FS.isLink(e.mode)) return 32;
    var t2 = FS.flagsToPermissionString(r3);
    return FS.isDir(e.mode) && (t2 !== "r" || r3 & 576) ? 31 : FS.nodePermissions(e, t2);
  }, checkOpExists(e, r3) {
    if (!e) throw new FS.ErrnoError(r3);
    return e;
  }, MAX_OPEN_FDS: 4096, nextfd() {
    for (var e = 0; e <= FS.MAX_OPEN_FDS; e++) if (!FS.streams[e]) return e;
    throw new FS.ErrnoError(33);
  }, getStreamChecked(e) {
    var r3 = FS.getStream(e);
    if (!r3) throw new FS.ErrnoError(8);
    return r3;
  }, getStream: (e) => FS.streams[e], createStream(e, r3 = -1) {
    return e = Object.assign(new FS.FSStream(), e), r3 == -1 && (r3 = FS.nextfd()), e.fd = r3, FS.streams[r3] = e, e;
  }, closeStream(e) {
    FS.streams[e] = null;
  }, dupStream(e, r3 = -1) {
    var t2 = FS.createStream(e, r3);
    return t2.stream_ops?.dup?.(t2), t2;
  }, doSetAttr(e, r3, t2) {
    var n3 = e?.stream_ops.setattr, o4 = n3 ? e : r3;
    n3 ?? (n3 = r3.node_ops.setattr), FS.checkOpExists(n3, 63);
    try {
      n3(o4, t2);
    } catch (i2) {
      throw i2 instanceof RangeError ? new FS.ErrnoError(22) : i2;
    }
  }, chrdev_stream_ops: { open(e) {
    var r3 = FS.getDevice(e.node.rdev);
    e.stream_ops = r3.stream_ops, e.stream_ops.open?.(e);
  }, llseek() {
    throw new FS.ErrnoError(70);
  } }, major: (e) => e >> 8, minor: (e) => e & 255, makedev: (e, r3) => e << 8 | r3, registerDevice(e, r3) {
    FS.devices[e] = { stream_ops: r3 };
  }, getDevice: (e) => FS.devices[e], getMounts(e) {
    for (var r3 = [], t2 = [e]; t2.length; ) {
      var n3 = t2.pop();
      r3.push(n3), t2.push(...n3.mounts);
    }
    return r3;
  }, syncfs(e, r3) {
    typeof e == "function" && (r3 = e, e = false), FS.syncFSRequests++, FS.syncFSRequests > 1 && err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
    var t2 = FS.getMounts(FS.root.mount), n3 = 0;
    function o4(s3) {
      return FS.syncFSRequests--, r3(s3);
    }
    function i2(s3) {
      if (s3) return i2.errored ? void 0 : (i2.errored = true, o4(s3));
      ++n3 >= t2.length && o4(null);
    }
    for (var a2 of t2) a2.type.syncfs ? a2.type.syncfs(a2, e, i2) : i2(null);
  }, mount(e, r3, t2) {
    var n3 = t2 === "/", o4 = !t2, i2;
    if (n3 && FS.root) throw new FS.ErrnoError(10);
    if (!n3 && !o4) {
      var a2 = FS.lookupPath(t2, { follow_mount: false });
      if (t2 = a2.path, i2 = a2.node, FS.isMountpoint(i2)) throw new FS.ErrnoError(10);
      if (!FS.isDir(i2.mode)) throw new FS.ErrnoError(54);
    }
    var s3 = { type: e, opts: r3, mountpoint: t2, mounts: [] }, l3 = e.mount(s3);
    return l3.mount = s3, s3.root = l3, n3 ? FS.root = l3 : i2 && (i2.mounted = s3, i2.mount && i2.mount.mounts.push(s3)), l3;
  }, unmount(e) {
    var r3 = FS.lookupPath(e, { follow_mount: false });
    if (!FS.isMountpoint(r3.node)) throw new FS.ErrnoError(28);
    var t2 = r3.node, n3 = t2.mounted, o4 = FS.getMounts(n3);
    for (var [i2, a2] of Object.entries(FS.nameTable)) for (; a2; ) {
      var s3 = a2.name_next;
      o4.includes(a2.mount) && FS.destroyNode(a2), a2 = s3;
    }
    t2.mounted = null;
    var l3 = t2.mount.mounts.indexOf(n3);
    t2.mount.mounts.splice(l3, 1);
  }, lookup(e, r3) {
    return e.node_ops.lookup(e, r3);
  }, mknod(e, r3, t2) {
    var n3 = FS.lookupPath(e, { parent: true }), o4 = n3.node, i2 = PATH.basename(e);
    if (!i2) throw new FS.ErrnoError(28);
    if (i2 === "." || i2 === "..") throw new FS.ErrnoError(20);
    var a2 = FS.mayCreate(o4, i2);
    if (a2) throw new FS.ErrnoError(a2);
    if (!o4.node_ops.mknod) throw new FS.ErrnoError(63);
    return o4.node_ops.mknod(o4, i2, r3, t2);
  }, statfs(e) {
    return FS.statfsNode(FS.lookupPath(e, { follow: true }).node);
  }, statfsStream(e) {
    return FS.statfsNode(e.node);
  }, statfsNode(e) {
    var r3 = { bsize: 4096, frsize: 4096, blocks: 1e6, bfree: 5e5, bavail: 5e5, files: FS.nextInode, ffree: FS.nextInode - 1, fsid: 42, flags: 2, namelen: 255 };
    return e.node_ops.statfs && Object.assign(r3, e.node_ops.statfs(e.mount.opts.root)), r3;
  }, create(e, r3 = 438) {
    return r3 &= 4095, r3 |= 32768, FS.mknod(e, r3, 0);
  }, mkdir(e, r3 = 511) {
    return r3 &= 1023, r3 |= 16384, FS.mknod(e, r3, 0);
  }, mkdirTree(e, r3 = 511) {
    var t2 = e.split("/"), n3 = "";
    for (var o4 of t2) if (o4) {
      (n3 || PATH.isAbs(e)) && (n3 += "/"), n3 += o4;
      try {
        FS.mkdir(n3, r3);
      } catch (i2) {
        if (i2.errno != 20) throw i2;
      }
    }
  }, mkdev(e, r3, t2) {
    return typeof t2 > "u" && (t2 = r3, r3 = 438), r3 |= 8192, FS.mknod(e, r3, t2);
  }, symlink(e, r3) {
    if (!PATH_FS.resolve(e)) throw new FS.ErrnoError(44);
    var t2 = FS.lookupPath(r3, { parent: true }), n3 = t2.node;
    if (!n3) throw new FS.ErrnoError(44);
    var o4 = PATH.basename(r3), i2 = FS.mayCreate(n3, o4);
    if (i2) throw new FS.ErrnoError(i2);
    if (!n3.node_ops.symlink) throw new FS.ErrnoError(63);
    return n3.node_ops.symlink(n3, o4, e);
  }, link(e, r3, t2) {
    var n3 = FS.lookupPath(r3, { parent: true }), o4 = n3.node;
    if (!o4) throw new FS.ErrnoError(44);
    var i2 = PATH.basename(r3), a2 = FS.mayCreate(o4, i2);
    if (a2) throw new FS.ErrnoError(a2);
    if (!o4.node_ops.link) throw new FS.ErrnoError(34);
    return o4.node_ops.link(o4, i2, e, t2);
  }, rename(e, r3) {
    var t2 = PATH.dirname(e), n3 = PATH.dirname(r3), o4 = PATH.basename(e), i2 = PATH.basename(r3), a2, s3, l3;
    if (a2 = FS.lookupPath(e, { parent: true }), s3 = a2.node, a2 = FS.lookupPath(r3, { parent: true }), l3 = a2.node, !s3 || !l3) throw new FS.ErrnoError(44);
    if (s3.mount !== l3.mount) throw new FS.ErrnoError(75);
    var c3 = FS.lookupNode(s3, o4), u4 = PATH_FS.relative(e, n3);
    if (u4.charAt(0) !== ".") throw new FS.ErrnoError(28);
    if (u4 = PATH_FS.relative(r3, t2), u4.charAt(0) !== ".") throw new FS.ErrnoError(55);
    var d5;
    try {
      d5 = FS.lookupNode(l3, i2);
    } catch {
    }
    if (c3 !== d5) {
      var f3 = FS.isDir(c3.mode), _3 = FS.mayDelete(s3, o4, f3);
      if (_3) throw new FS.ErrnoError(_3);
      if (_3 = d5 ? FS.mayDelete(l3, i2, f3) : FS.mayCreate(l3, i2), _3) throw new FS.ErrnoError(_3);
      if (!s3.node_ops.rename) throw new FS.ErrnoError(63);
      if (FS.isMountpoint(c3) || d5 && FS.isMountpoint(d5)) throw new FS.ErrnoError(10);
      if (l3 !== s3 && (_3 = FS.nodePermissions(s3, "w"), _3)) throw new FS.ErrnoError(_3);
      FS.hashRemoveNode(c3);
      try {
        s3.node_ops.rename(c3, l3, i2), d5 && FS.hashRemoveNode(d5), c3.parent = l3;
      } catch (m8) {
        throw m8;
      } finally {
        FS.hashAddNode(c3);
      }
    }
  }, rmdir(e) {
    var r3 = FS.lookupPath(e, { parent: true }), t2 = r3.node, n3 = PATH.basename(e), o4 = FS.lookupNode(t2, n3), i2 = FS.mayDelete(t2, n3, true);
    if (i2) throw new FS.ErrnoError(i2);
    if (!t2.node_ops.rmdir) throw new FS.ErrnoError(63);
    if (FS.isMountpoint(o4)) throw new FS.ErrnoError(10);
    t2.node_ops.rmdir(t2, n3), FS.destroyNode(o4);
  }, readdir(e) {
    var r3 = FS.lookupPath(e, { follow: true }), t2 = r3.node, n3 = FS.checkOpExists(t2.node_ops.readdir, 54);
    return n3(t2);
  }, unlink(e) {
    var r3 = FS.lookupPath(e, { parent: true }), t2 = r3.node;
    if (!t2) throw new FS.ErrnoError(44);
    var n3 = PATH.basename(e), o4 = FS.lookupNode(t2, n3), i2 = FS.mayDelete(t2, n3, false);
    if (i2) throw new FS.ErrnoError(i2);
    if (!t2.node_ops.unlink) throw new FS.ErrnoError(63);
    if (FS.isMountpoint(o4)) throw new FS.ErrnoError(10);
    t2.node_ops.unlink(t2, n3), FS.destroyNode(o4);
  }, readlink(e) {
    var r3 = FS.lookupPath(e), t2 = r3.node;
    if (!t2) throw new FS.ErrnoError(44);
    if (!t2.node_ops.readlink) throw new FS.ErrnoError(28);
    return t2.node_ops.readlink(t2);
  }, stat(e, r3 = false) {
    var t2 = FS.lookupPath(e, { follow: !r3 }), n3 = t2.node, o4 = FS.checkOpExists(n3.node_ops.getattr, 63);
    return o4(n3);
  }, fstat(e) {
    var r3 = FS.getStreamChecked(e), t2 = r3.node, n3 = r3.stream_ops.getattr, o4 = n3 ? r3 : t2;
    return n3 ?? (n3 = t2.node_ops.getattr), FS.checkOpExists(n3, 63), n3(o4);
  }, lstat(e) {
    return FS.stat(e, true);
  }, doChmod(e, r3, t2, n3 = false) {
    FS.doSetAttr(e, r3, { mode: t2 & 4095 | r3.mode & -4096, ctime: Date.now(), dontFollow: n3 });
  }, chmod(e, r3, t2 = false) {
    var n3;
    if (typeof e == "string") {
      var o4 = FS.lookupPath(e, { follow: !t2 });
      n3 = o4.node;
    } else n3 = e;
    FS.doChmod(null, n3, r3, t2);
  }, lchmod(e, r3) {
    FS.chmod(e, r3, true);
  }, fchmod(e, r3) {
    var t2 = FS.getStreamChecked(e);
    FS.doChmod(t2, t2.node, r3, false);
  }, doChown(e, r3, t2 = false) {
    FS.doSetAttr(e, r3, { timestamp: Date.now(), dontFollow: t2 });
  }, chown(e, r3, t2, n3 = false) {
    var o4;
    if (typeof e == "string") {
      var i2 = FS.lookupPath(e, { follow: !n3 });
      o4 = i2.node;
    } else o4 = e;
    FS.doChown(null, o4, n3);
  }, lchown(e, r3, t2) {
    FS.chown(e, r3, t2, true);
  }, fchown(e, r3, t2) {
    var n3 = FS.getStreamChecked(e);
    FS.doChown(n3, n3.node, false);
  }, doTruncate(e, r3, t2) {
    if (FS.isDir(r3.mode)) throw new FS.ErrnoError(31);
    if (!FS.isFile(r3.mode)) throw new FS.ErrnoError(28);
    var n3 = FS.nodePermissions(r3, "w");
    if (n3) throw new FS.ErrnoError(n3);
    FS.doSetAttr(e, r3, { size: t2, timestamp: Date.now() });
  }, truncate(e, r3) {
    if (r3 < 0) throw new FS.ErrnoError(28);
    var t2;
    if (typeof e == "string") {
      var n3 = FS.lookupPath(e, { follow: true });
      t2 = n3.node;
    } else t2 = e;
    FS.doTruncate(null, t2, r3);
  }, ftruncate(e, r3) {
    var t2 = FS.getStreamChecked(e);
    if (r3 < 0 || (t2.flags & 2097155) === 0) throw new FS.ErrnoError(28);
    FS.doTruncate(t2, t2.node, r3);
  }, utime(e, r3, t2, n3 = false) {
    var o4 = FS.lookupPath(e, { follow: !n3 });
    FS.doSetAttr(null, o4.node, { atime: r3, mtime: t2, dontFollow: n3 });
  }, open(e, r3, t2 = 438) {
    if (e === "") throw new FS.ErrnoError(44);
    r3 = FS_modeStringToFlags(r3), r3 & 64 ? t2 = t2 & 4095 | 32768 : t2 = 0;
    var n3, o4;
    if (typeof e == "object") n3 = e;
    else {
      o4 = e.endsWith("/");
      var i2 = FS.lookupPath(e, { follow: !(r3 & 131072), noent_okay: true });
      n3 = i2.node, e = i2.path;
    }
    var a2 = false;
    if (r3 & 64) if (n3) {
      if (r3 & 128) throw new FS.ErrnoError(20);
    } else {
      if (o4) throw new FS.ErrnoError(31);
      n3 = FS.mknod(e, t2 | 511, 0), a2 = true;
    }
    if (!n3) throw new FS.ErrnoError(44);
    if (FS.isChrdev(n3.mode) && (r3 &= -513), r3 & 65536 && !FS.isDir(n3.mode)) throw new FS.ErrnoError(54);
    if (!a2) {
      var s3 = FS.mayOpen(n3, r3);
      if (s3) throw new FS.ErrnoError(s3);
    }
    r3 & 512 && !a2 && FS.truncate(n3, 0), r3 &= -131713;
    var l3 = FS.createStream({ node: n3, path: FS.getPath(n3), flags: r3, seekable: true, position: 0, stream_ops: n3.stream_ops, ungotten: [], error: false });
    return l3.stream_ops.open && l3.stream_ops.open(l3), a2 && FS.chmod(n3, t2 & 511), l3;
  }, close(e) {
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    e.getdents && (e.getdents = null), e.node?.notifyListeners(32);
    try {
      e.stream_ops.close && e.stream_ops.close(e);
    } catch (r3) {
      throw r3;
    } finally {
      FS.closeStream(e.fd);
    }
    e.fd = null;
  }, isClosed(e) {
    return e.fd === null;
  }, llseek(e, r3, t2) {
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if (!e.seekable || !e.stream_ops.llseek) throw new FS.ErrnoError(70);
    if (t2 != 0 && t2 != 1 && t2 != 2) throw new FS.ErrnoError(28);
    return e.position = e.stream_ops.llseek(e, r3, t2), e.ungotten = [], e.position;
  }, read(e, r3, t2, n3, o4) {
    if (n3 < 0 || o4 < 0) throw new FS.ErrnoError(28);
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if ((e.flags & 2097155) === 1) throw new FS.ErrnoError(8);
    if (FS.isDir(e.node.mode)) throw new FS.ErrnoError(31);
    if (!e.stream_ops.read) throw new FS.ErrnoError(28);
    var i2 = typeof o4 < "u";
    if (!i2) o4 = e.position;
    else if (!e.seekable) throw new FS.ErrnoError(70);
    var a2 = e.stream_ops.read(e, r3, t2, n3, o4);
    return i2 || (e.position += a2), a2;
  }, write(e, r3, t2, n3, o4, i2) {
    if (n3 < 0 || o4 < 0) throw new FS.ErrnoError(28);
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if ((e.flags & 2097155) === 0) throw new FS.ErrnoError(8);
    if (FS.isDir(e.node.mode)) throw new FS.ErrnoError(31);
    if (!e.stream_ops.write) throw new FS.ErrnoError(28);
    e.seekable && e.flags & 1024 && FS.llseek(e, 0, 2);
    var a2 = typeof o4 < "u";
    if (!a2) o4 = e.position;
    else if (!e.seekable) throw new FS.ErrnoError(70);
    var s3 = e.stream_ops.write(e, r3, t2, n3, o4, i2);
    return a2 || (e.position += s3), s3;
  }, mmap(e, r3, t2, n3, o4) {
    if (n3 & 2 && !(o4 & 2) && (e.flags & 2097155) !== 2) throw new FS.ErrnoError(2);
    if ((e.flags & 2097155) === 1) throw new FS.ErrnoError(2);
    if (!e.stream_ops.mmap) throw new FS.ErrnoError(43);
    if (!r3) throw new FS.ErrnoError(28);
    return e.stream_ops.mmap(e, r3, t2, n3, o4);
  }, msync(e, r3, t2, n3, o4) {
    return e.stream_ops.msync ? e.stream_ops.msync(e, r3, t2, n3, o4) : 0;
  }, ioctl(e, r3, t2) {
    if (!e.stream_ops.ioctl) throw new FS.ErrnoError(59);
    return e.stream_ops.ioctl(e, r3, t2);
  }, readFile(e, r3 = {}) {
    r3.flags ?? (r3.flags = 0), r3.encoding ?? (r3.encoding = "binary"), r3.encoding !== "utf8" && r3.encoding !== "binary" && abort(`Invalid encoding type "${r3.encoding}"`);
    var t2 = FS.open(e, r3.flags), n3 = FS.stat(e), o4 = n3.size, i2 = new Uint8Array(o4);
    return FS.read(t2, i2, 0, o4, 0), r3.encoding === "utf8" && (i2 = UTF8ArrayToString(i2)), FS.close(t2), i2;
  }, writeFile(e, r3, t2 = {}) {
    t2.flags ?? (t2.flags = 577);
    var n3 = FS.open(e, t2.flags, t2.mode);
    r3 = FS_fileDataToTypedArray(r3), FS.write(n3, r3, 0, r3.byteLength, void 0, t2.canOwn), FS.close(n3);
  }, cwd: () => FS.currentPath, chdir(e) {
    var r3 = FS.lookupPath(e, { follow: true });
    if (r3.node === null) throw new FS.ErrnoError(44);
    if (!FS.isDir(r3.node.mode)) throw new FS.ErrnoError(54);
    var t2 = FS.nodePermissions(r3.node, "x");
    if (t2) throw new FS.ErrnoError(t2);
    FS.currentPath = r3.path;
  }, createDefaultDirectories() {
    FS.mkdir("/tmp"), FS.mkdir("/home"), FS.mkdir("/home/web_user");
  }, createDefaultDevices() {
    FS.mkdir("/dev"), FS.registerDevice(FS.makedev(1, 3), { read: () => 0, write: (n3, o4, i2, a2) => a2, llseek: () => 0 }), FS.mkdev("/dev/null", FS.makedev(1, 3)), TTY.register(FS.makedev(5, 0), TTY.default_tty_ops), TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops), FS.mkdev("/dev/tty", FS.makedev(5, 0)), FS.mkdev("/dev/tty1", FS.makedev(6, 0));
    var e = new Uint8Array(1024), r3 = 0, t2 = () => (r3 || (randomFill(e), r3 = e.byteLength), e[--r3]);
    FS.createDevice("/dev", "random", t2), FS.createDevice("/dev", "urandom", t2), FS.mkdir("/dev/shm"), FS.mkdir("/dev/shm/tmp");
  }, createSpecialDirectories() {
    FS.mkdir("/proc");
    var e = FS.mkdir("/proc/self");
    FS.mkdir("/proc/self/fd"), FS.mount({ mount() {
      var r3 = FS.createNode(e, "fd", 16895, 73);
      return r3.stream_ops = { llseek: MEMFS.stream_ops.llseek }, r3.node_ops = { lookup(t2, n3) {
        var o4 = +n3, i2 = FS.getStreamChecked(o4), a2 = { parent: null, mount: { mountpoint: "fake" }, node_ops: { readlink: () => i2.path }, id: o4 + 1 };
        return a2.parent = a2, a2;
      }, readdir() {
        return Array.from(FS.streams.entries()).filter(([t2, n3]) => n3).map(([t2, n3]) => t2.toString());
      } }, r3;
    } }, {}, "/proc/self/fd");
  }, createStandardStreams(e, r3, t2) {
    e ? FS.createDevice("/dev", "stdin", e) : FS.symlink("/dev/tty", "/dev/stdin"), r3 ? FS.createDevice("/dev", "stdout", null, r3) : FS.symlink("/dev/tty", "/dev/stdout"), t2 ? FS.createDevice("/dev", "stderr", null, t2) : FS.symlink("/dev/tty1", "/dev/stderr"), FS.open("/dev/stdin", 0), FS.open("/dev/stdout", 1), FS.open("/dev/stderr", 1);
  }, staticInit() {
    FS.nameTable.length = 4096, FS.mount(MEMFS, {}, "/"), FS.createDefaultDirectories(), FS.createDefaultDevices(), FS.createSpecialDirectories();
  }, init(e, r3, t2) {
    FS.initialized = true, e ?? (e = Module.stdin), r3 ?? (r3 = Module.stdout), FS.createStandardStreams(e, r3, t2);
  }, quit() {
    FS.initialized = false, _fflush(0);
    for (var e of FS.streams) e && FS.close(e);
  }, analyzePath(e, r3 = false) {
    try {
      var t2 = FS.lookupPath(e, { follow: !r3 });
      e = t2.path;
    } catch {
    }
    var n3 = { isRoot: false, exists: false, error: 0, name: null, path: null, object: null, parentExists: false, parentPath: null, parentObject: null };
    try {
      t2 = FS.lookupPath(e, { parent: true }), n3.parentExists = true, n3.parentPath = t2.path, n3.parentObject = t2.node, n3.name = PATH.basename(e), t2 = FS.lookupPath(e, { follow: !r3 }), n3.exists = true, n3.path = t2.path, n3.object = t2.node, n3.name = t2.node.name, n3.isRoot = t2.path === "/";
    } catch (o4) {
      n3.error = o4.errno;
    }
    return n3;
  }, createPath(e, r3, t2, n3) {
    e = typeof e == "string" ? e : FS.getPath(e);
    for (var o4 = r3.split("/").reverse(); o4.length; ) {
      var i2 = o4.pop();
      if (i2) {
        var a2 = PATH.join2(e, i2);
        try {
          FS.mkdir(a2);
        } catch (s3) {
          if (s3.errno != 20) throw s3;
        }
        e = a2;
      }
    }
    return a2;
  }, createFile(e, r3, t2, n3, o4) {
    var i2 = PATH.join2(typeof e == "string" ? e : FS.getPath(e), r3), a2 = FS_getMode(n3, o4);
    return FS.create(i2, a2);
  }, createDataFile(e, r3, t2, n3, o4, i2) {
    var a2 = r3;
    e && (e = typeof e == "string" ? e : FS.getPath(e), a2 = r3 ? PATH.join2(e, r3) : e);
    var s3 = FS_getMode(n3, o4), l3 = FS.create(a2, s3);
    if (t2) {
      t2 = FS_fileDataToTypedArray(t2), FS.chmod(l3, s3 | 146);
      var c3 = FS.open(l3, 577);
      FS.write(c3, t2, 0, t2.length, 0, i2), FS.close(c3), FS.chmod(l3, s3);
    }
  }, createDevice(e, r3, t2, n3) {
    var s3;
    var o4 = PATH.join2(typeof e == "string" ? e : FS.getPath(e), r3), i2 = FS_getMode(!!t2, !!n3);
    (s3 = FS.createDevice).major ?? (s3.major = 64);
    var a2 = FS.makedev(FS.createDevice.major++, 0);
    return FS.registerDevice(a2, { open(l3) {
      l3.seekable = false;
    }, close(l3) {
      n3?.buffer?.length && n3(10);
    }, read(l3, c3, u4, d5, f3) {
      for (var _3 = 0, m8 = 0; m8 < d5; m8++) {
        var F6;
        try {
          F6 = t2();
        } catch {
          throw new FS.ErrnoError(29);
        }
        if (F6 === void 0 && !_3) throw new FS.ErrnoError(6);
        if (F6 == null) break;
        _3++, c3[u4 + m8] = F6;
      }
      return _3 && (l3.node.atime = Date.now()), _3;
    }, write(l3, c3, u4, d5, f3) {
      for (var _3 = 0; _3 < d5; _3++) try {
        n3(c3[u4 + _3]);
      } catch {
        throw new FS.ErrnoError(29);
      }
      return d5 && (l3.node.mtime = l3.node.ctime = Date.now()), _3;
    } }), FS.mkdev(o4, i2, a2);
  }, forceLoadFile(e) {
    if (e.isDevice || e.isFolder || e.link || e.contents) return true;
    if (globalThis.XMLHttpRequest) abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
    else try {
      e.contents = readBinary(e.url);
    } catch {
      throw new FS.ErrnoError(29);
    }
  }, createLazyFile(e, r3, t2, n3, o4) {
    class i2 {
      constructor() {
        P(this, "lengthKnown", false);
        P(this, "chunks", []);
      }
      get(f3) {
        if (!(f3 > this.length - 1 || f3 < 0)) {
          var _3 = f3 % this.chunkSize, m8 = f3 / this.chunkSize | 0;
          return this.getter(m8)[_3];
        }
      }
      setDataGetter(f3) {
        this.getter = f3;
      }
      cacheLength() {
        var f3 = new XMLHttpRequest();
        f3.open("HEAD", t2, false), f3.send(null), f3.status >= 200 && f3.status < 300 || f3.status === 304 || abort(`Couldn't load ${t2}. Status: ${f3.status}`);
        var _3 = Number(f3.getResponseHeader("Content-length")), m8, F6 = (m8 = f3.getResponseHeader("Accept-Ranges")) && m8 === "bytes", v5 = (m8 = f3.getResponseHeader("Content-Encoding")) && m8 === "gzip", g7 = 1048576;
        F6 || (g7 = _3);
        var h4 = (S4, y6) => {
          S4 > y6 && abort(`invalid range (${S4}, ${y6}) or no bytes requested!`), y6 > _3 - 1 && abort(`only ${_3} bytes available! programmer error!`);
          var E4 = new XMLHttpRequest();
          return E4.open("GET", t2, false), _3 !== g7 && E4.setRequestHeader("Range", `bytes=${S4}-${y6}`), E4.responseType = "arraybuffer", E4.overrideMimeType && E4.overrideMimeType("text/plain; charset=x-user-defined"), E4.send(null), E4.status >= 200 && E4.status < 300 || E4.status === 304 || abort(`Couldn't load ${t2}. Status: ${E4.status}`), E4.response !== void 0 ? new Uint8Array(E4.response || []) : intArrayFromString(E4.responseText ?? "", true);
        }, p5 = this;
        p5.setDataGetter((S4) => {
          var y6 = S4 * g7, E4 = (S4 + 1) * g7 - 1;
          return E4 = Math.min(E4, _3 - 1), typeof p5.chunks[S4] > "u" && (p5.chunks[S4] = h4(y6, E4)), typeof p5.chunks[S4] > "u" && abort("doXHR failed!"), p5.chunks[S4];
        }), (v5 || !_3) && (g7 = _3 = 1, _3 = this.getter(0).length, g7 = _3, out("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = _3, this._chunkSize = g7, this.lengthKnown = true;
      }
      get length() {
        return this.lengthKnown || this.cacheLength(), this._length;
      }
      get chunkSize() {
        return this.lengthKnown || this.cacheLength(), this._chunkSize;
      }
    }
    if (globalThis.XMLHttpRequest) {
      ENVIRONMENT_IS_WORKER || abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
      var a2 = new i2(), s3 = { isDevice: false, contents: a2 };
    } else s3 = { isDevice: false, url: t2 };
    var l3 = FS.createFile(e, r3, s3, n3, o4);
    s3.contents ? l3.contents = s3.contents : s3.url && (l3.contents = null, l3.url = s3.url), Object.defineProperties(l3, { usedBytes: { get: function() {
      return this.contents.length;
    } } });
    var c3 = {};
    for (let [d5, f3] of Object.entries(l3.stream_ops)) c3[d5] = (..._3) => (FS.forceLoadFile(l3), f3(..._3));
    function u4(d5, f3, _3, m8, F6) {
      var v5 = d5.node.contents;
      if (F6 >= v5.length) return 0;
      var g7 = Math.min(v5.length - F6, m8);
      if (v5.slice) for (var h4 = 0; h4 < g7; h4++) f3[_3 + h4] = v5[F6 + h4];
      else for (h4 = 0; h4 < g7; h4++) f3[_3 + h4] = v5.get(F6 + h4);
      return g7;
    }
    return c3.read = (d5, f3, _3, m8, F6) => (FS.forceLoadFile(l3), u4(d5, f3, _3, m8, F6)), c3.mmap = (d5, f3, _3) => {
      FS.forceLoadFile(l3);
      var m8 = mmapAlloc(f3);
      if (!m8) throw new FS.ErrnoError(48);
      return u4(d5, HEAP8, m8, f3, _3), { ptr: m8, allocated: true };
    }, l3.stream_ops = c3, l3;
  } }, findLibraryFS = (e, r3) => {
    if (runtimeInitialized) {
      if (PATH.isAbs(e)) try {
        return FS.lookupPath(e), e;
      } catch {
        return;
      }
      var t2 = (r3?.paths || []).map((n3) => replaceORIGIN(r3?.parentLibPath, n3));
      return withStackSave(() => {
        var n3 = stackAlloc(512), o4 = stringToUTF8OnStack(t2.join(":")), i2 = stringToUTF8OnStack(e), a2 = __emscripten_find_dylib(n3, o4, i2, 512);
        return a2 ? UTF8ToString(a2) : void 0;
      });
    }
  };
  function loadDynamicLibrary(e, r3 = { global: true, nodelete: true }, t2, n3) {
    var o4 = LDSO.loadedLibsByName[e];
    if (o4) return r3.global ? o4.global || (o4.global = true, mergeLibSymbols(o4.exports, e)) : t2 && Object.assign(t2, o4.exports), r3.nodelete && o4.refcount !== 1 / 0 && (o4.refcount = 1 / 0), o4.refcount++, n3 && (LDSO.loadedLibsByHandle[n3] = o4), r3.loadAsync ? Promise.resolve(true) : true;
    o4 = newDSO(e, n3, "loading"), o4.refcount = r3.nodelete ? 1 / 0 : 1, o4.global = r3.global;
    function i2() {
      if (n3) {
        var l3 = HEAPU32[n3 + 28 >> 2], c3 = HEAPU32[n3 + 32 >> 2];
        if (l3 && c3) {
          var u4 = HEAP8.slice(l3, l3 + c3);
          return r3.loadAsync ? Promise.resolve(u4) : u4;
        }
      }
      var d5 = findLibraryFS(e, r3.rpath);
      if (d5) return u4 = FS.readFile(d5, { encoding: "binary" }), r3.loadAsync ? Promise.resolve(u4) : u4;
      var f3 = locateFile(e);
      if (r3.loadAsync) return asyncLoad(f3);
      if (!readBinary) throw new Error(`${f3}: file not found, and synchronous loading of external files is not available`);
      return readBinary(f3);
    }
    function a2() {
      var l3 = preloadedWasm[e];
      return l3 ? r3.loadAsync ? Promise.resolve(l3) : l3 : r3.loadAsync ? i2().then((c3) => loadWebAssemblyModule(c3, r3, e, t2, n3)) : loadWebAssemblyModule(i2(), r3, e, t2, n3);
    }
    function s3(l3) {
      o4.global ? mergeLibSymbols(l3, e) : t2 && Object.assign(t2, l3), o4.exports = l3;
    }
    return r3.loadAsync ? a2().then((l3) => (s3(l3), true)) : (s3(a2()), true);
  }
  var reportUndefinedSymbols = () => {
    for (var [e, r3] of Object.entries(GOT)) if (r3.value == -1) {
      var t2 = resolveGlobalSymbol(e, true).sym;
      if (!t2 && !r3.required) {
        r3.value = 0;
        continue;
      }
      if (typeof t2 == "function") r3.value = addFunction(t2, t2.sig);
      else if (typeof t2 == "number") r3.value = t2;
      else if (typeof t2.value == "number") r3.value = t2;
      else throw new Error(`bad export type for '${e}': ${typeof t2} (${t2})`);
    }
  }, loadDylibs = async () => {
    if (!dynamicLibraries.length) {
      reportUndefinedSymbols();
      return;
    }
    for (var e of dynamicLibraries) await loadDynamicLibrary(e, { loadAsync: true, global: true, nodelete: true, allowUndefined: true });
    reportUndefinedSymbols();
  }, noExitRuntime = false, wasmMemory, ___call_sighandler = (e, r3) => getWasmTableEntry(e)(r3);
  ___call_sighandler.sig = "vpi";
  var SYSCALLS = { currentUmask: 18, calculateAt(e, r3, t2 = false) {
    if (PATH.isAbs(r3)) return r3;
    var n3;
    if (e === -100) n3 = FS.cwd();
    else {
      var o4 = SYSCALLS.getStreamFromFD(e);
      n3 = o4.path;
    }
    if (r3.length == 0) {
      if (!t2) throw new FS.ErrnoError(44);
      return n3;
    }
    return n3 + "/" + r3;
  }, writeStat(e, r3) {
    HEAPU32[e >> 2] = r3.dev, HEAPU32[e + 4 >> 2] = r3.mode, HEAPU32[e + 8 >> 2] = r3.nlink, HEAPU32[e + 12 >> 2] = r3.uid, HEAPU32[e + 16 >> 2] = r3.gid, HEAPU32[e + 20 >> 2] = r3.rdev, HEAP64[e + 24 >> 3] = BigInt(r3.size), HEAP32[e + 32 >> 2] = 4096, HEAP32[e + 36 >> 2] = r3.blocks;
    var t2 = r3.atime.getTime(), n3 = r3.mtime.getTime(), o4 = r3.ctime.getTime();
    return HEAP64[e + 40 >> 3] = BigInt(Math.floor(t2 / 1e3)), HEAPU32[e + 48 >> 2] = t2 % 1e3 * 1e3 * 1e3, HEAP64[e + 56 >> 3] = BigInt(Math.floor(n3 / 1e3)), HEAPU32[e + 64 >> 2] = n3 % 1e3 * 1e3 * 1e3, HEAP64[e + 72 >> 3] = BigInt(Math.floor(o4 / 1e3)), HEAPU32[e + 80 >> 2] = o4 % 1e3 * 1e3 * 1e3, HEAP64[e + 88 >> 3] = BigInt(r3.ino), 0;
  }, writeStatFs(e, r3) {
    HEAPU32[e + 4 >> 2] = r3.bsize, HEAPU32[e + 60 >> 2] = r3.bsize, HEAP64[e + 8 >> 3] = BigInt(r3.blocks), HEAP64[e + 16 >> 3] = BigInt(r3.bfree), HEAP64[e + 24 >> 3] = BigInt(r3.bavail), HEAP64[e + 32 >> 3] = BigInt(r3.files), HEAP64[e + 40 >> 3] = BigInt(r3.ffree), HEAPU32[e + 48 >> 2] = r3.fsid, HEAPU32[e + 64 >> 2] = r3.flags, HEAPU32[e + 56 >> 2] = r3.namelen;
  }, doMsync(e, r3, t2, n3, o4) {
    if (!FS.isFile(r3.node.mode)) throw new FS.ErrnoError(43);
    if (n3 & 2) return 0;
    var i2 = HEAPU8.subarray(e, e + t2);
    FS.msync(r3, i2, o4, t2, n3);
  }, getStreamFromFD(e) {
    var r3 = FS.getStreamChecked(e);
    return r3;
  }, varargs: void 0, getStr(e) {
    var r3 = UTF8ToString(e);
    return r3;
  } };
  function ___syscall_chmod(e, r3) {
    try {
      return e = SYSCALLS.getStr(e), FS.chmod(e, r3), 0;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_chmod.sig = "ipi";
  var SOCKFS = { callbacks: {}, on(e, r3) {
    SOCKFS.callbacks[e] = r3;
  }, emit(e, r3) {
    SOCKFS.callbacks[e]?.(r3);
    var t2 = e === "error" ? r3[0] : r3, n3 = { message: 65, open: 4, connection: 65, close: 17, error: 8 }[e];
    n3 && FS.getStream(t2)?.node.notifyListeners(n3);
  }, mount(e) {
    return FS.createNode(null, "/", 16895, 0);
  }, createSocket(e, r3, t2) {
    if (e != 2) throw new FS.ErrnoError(5);
    if (r3 &= -526337, r3 != 1 && r3 != 2) throw new FS.ErrnoError(28);
    var n3 = r3 == 1;
    if (n3 && t2 && t2 != 6) throw new FS.ErrnoError(66);
    var o4 = { family: e, type: r3, protocol: t2, server: null, error: null, peers: {}, pending: [], recv_queue: [], sock_ops: SOCKFS.websocket_sock_ops }, i2 = SOCKFS.nextname(), a2 = FS.createNode(SOCKFS.root, i2, 49152, 0);
    a2.sock = o4;
    var s3 = FS.createStream({ path: i2, node: a2, flags: 2, seekable: false, stream_ops: SOCKFS.stream_ops });
    return o4.stream = s3, o4;
  }, getSocket(e) {
    var r3 = FS.getStream(e);
    return !r3 || !FS.isSocket(r3.node.mode) ? null : r3.node.sock;
  }, stream_ops: { getattr(e) {
    var r3 = e.node;
    return { dev: 1, ino: r3.id, mode: 49663, nlink: 1, uid: 0, gid: 0, rdev: 0, size: 0, atime: /* @__PURE__ */ new Date(0), mtime: /* @__PURE__ */ new Date(0), ctime: /* @__PURE__ */ new Date(0), blksize: 4096, blocks: 0 };
  }, poll(e) {
    var r3 = e.node.sock;
    return r3.sock_ops.poll(r3);
  }, ioctl(e, r3, t2) {
    var n3 = e.node.sock;
    return n3.sock_ops.ioctl(n3, r3, t2);
  }, read(e, r3, t2, n3, o4) {
    var i2 = e.node.sock, a2 = i2.sock_ops.recvmsg(i2, n3);
    return a2 ? (r3.set(a2.buffer, t2), a2.buffer.length) : 0;
  }, write(e, r3, t2, n3, o4) {
    var i2 = e.node.sock;
    return i2.sock_ops.sendmsg(i2, r3, t2, n3);
  }, close(e) {
    var r3 = e.node.sock;
    r3.sock_ops.close(r3);
  } }, nextname() {
    return SOCKFS.nextname.current || (SOCKFS.nextname.current = 0), `socket[${SOCKFS.nextname.current++}]`;
  }, websocket_sock_ops: { createPeer(e, r3, t2) {
    var n3;
    if (typeof r3 == "object" && (n3 = r3, r3 = null, t2 = null), n3) if (n3._socket) r3 = n3._socket.remoteAddress, t2 = n3._socket.remotePort;
    else {
      var o4 = /ws[s]?:\/\/([^:]+):(\d+)/.exec(n3.url);
      if (!o4) throw new Error("WebSocket URL must be in the format ws(s)://address:port");
      r3 = o4[1], t2 = parseInt(o4[2], 10);
    }
    else try {
      var i2 = "ws://".replace("#", "//"), a2 = "binary", s3 = void 0;
      if (i2 === "ws://" || i2 === "wss://") {
        var l3 = r3.split("/");
        i2 = i2 + l3[0] + ":" + t2 + "/" + l3.slice(1).join("/");
      }
      a2 !== "null" && (a2 = a2.replace(/^ +| +$/g, "").split(/ *, */), s3 = a2);
      var c3;
      ENVIRONMENT_IS_NODE ? c3 = require("ws") : c3 = WebSocket, n3 = new c3(i2, s3), n3.binaryType = "arraybuffer";
    } catch {
      throw new FS.ErrnoError(23);
    }
    var u4 = { addr: r3, port: t2, socket: n3, msg_send_queue: [] };
    return SOCKFS.websocket_sock_ops.addPeer(e, u4), SOCKFS.websocket_sock_ops.handlePeerEvents(e, u4), e.type === 2 && typeof e.sport < "u" && u4.msg_send_queue.push(new Uint8Array([255, 255, 255, 255, 112, 111, 114, 116, (e.sport & 65280) >> 8, e.sport & 255])), u4;
  }, getPeer(e, r3, t2) {
    return e.peers[r3 + ":" + t2];
  }, addPeer(e, r3) {
    e.peers[r3.addr + ":" + r3.port] = r3;
  }, removePeer(e, r3) {
    delete e.peers[r3.addr + ":" + r3.port];
  }, handlePeerEvents(e, r3) {
    var t2 = true;
    function n3() {
      e.connecting = false, SOCKFS.emit("open", e.stream.fd);
      try {
        for (var i2 = r3.msg_send_queue.shift(); i2; ) r3.socket.send(i2), i2 = r3.msg_send_queue.shift();
      } catch {
        r3.socket.close();
      }
    }
    function o4(i2) {
      if (typeof i2 == "string") {
        var a2 = new TextEncoder();
        i2 = a2.encode(i2);
      } else {
        if (i2.byteLength == 0) return;
        i2 = new Uint8Array(i2);
      }
      var s3 = t2;
      if (t2 = false, s3 && i2.length === 10 && i2[0] === 255 && i2[1] === 255 && i2[2] === 255 && i2[3] === 255 && i2[4] === 112 && i2[5] === 111 && i2[6] === 114 && i2[7] === 116) {
        var l3 = i2[8] << 8 | i2[9];
        SOCKFS.websocket_sock_ops.removePeer(e, r3), r3.port = l3, SOCKFS.websocket_sock_ops.addPeer(e, r3);
        return;
      }
      e.recv_queue.push({ addr: r3.addr, port: r3.port, data: i2 }), SOCKFS.emit("message", e.stream.fd);
    }
    if (ENVIRONMENT_IS_NODE) {
      r3.socket.on("open", n3), r3.socket.on("message", (i2, a2) => {
        a2 && o4(new Uint8Array(i2).buffer);
      }), r3.socket.on("close", () => SOCKFS.emit("close", e.stream.fd)), r3.socket.on("error", () => {
        e.error = 14, SOCKFS.emit("error", [e.stream.fd, e.error, "ECONNREFUSED: Connection refused"]);
      });
      return;
    }
    r3.socket.onopen = n3, r3.socket.onclose = () => SOCKFS.emit("close", e.stream.fd), r3.socket.onmessage = (i2) => o4(i2.data), r3.socket.onerror = () => {
      e.error = 14, SOCKFS.emit("error", [e.stream.fd, e.error, "ECONNREFUSED: Connection refused"]);
    };
  }, poll(e) {
    if (e.type === 1 && (e.server || e.listening)) return e.error ? 8 : e.server ? e.pending.length ? 65 : 0 : 16;
    var r3 = 0;
    e.error && (r3 |= 8);
    var t2 = e.type === 1 ? SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport) : null;
    return (e.recv_queue.length || !t2 || t2 && t2.socket.readyState === t2.socket.CLOSING || t2 && t2.socket.readyState === t2.socket.CLOSED) && (r3 |= 65), (!t2 || t2 && t2.socket.readyState === t2.socket.OPEN) && (r3 |= 4), (t2 && t2.socket.readyState === t2.socket.CLOSING || t2 && t2.socket.readyState === t2.socket.CLOSED) && (e.connecting ? r3 |= 4 : r3 |= 8208), r3;
  }, ioctl(e, r3, t2) {
    switch (r3) {
      case 21531:
        var n3 = 0;
        return e.recv_queue.length && (n3 = e.recv_queue[0].data.length), HEAP32[t2 >> 2] = n3, 0;
      case 21537:
        var o4 = HEAP32[t2 >> 2];
        return o4 ? e.stream.flags |= 2048 : e.stream.flags &= -2049, 0;
      default:
        return 28;
    }
  }, close(e) {
    if (e.listening = false, e.server) {
      try {
        e.server.close();
      } catch {
      }
      e.server = null;
    }
    for (var r3 of Object.values(e.peers)) {
      try {
        r3.socket.close();
      } catch {
      }
      SOCKFS.websocket_sock_ops.removePeer(e, r3);
    }
    return 0;
  }, bind(e, r3, t2) {
    if (typeof e.saddr < "u" || typeof e.sport < "u") throw new FS.ErrnoError(28);
    if (e.saddr = r3, e.sport = t2, e.type === 2) {
      e.server && (e.server.close(), e.server = null);
      try {
        e.sock_ops.listen(e, 0);
      } catch (n3) {
        if (n3.name !== "ErrnoError" || n3.errno !== 138) throw n3;
      }
    }
  }, connect(e, r3, t2) {
    if (e.server) throw new FS.ErrnoError(138);
    if (typeof e.daddr < "u" && typeof e.dport < "u") {
      var n3 = SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport);
      if (n3) throw n3.socket.readyState === n3.socket.CONNECTING ? new FS.ErrnoError(7) : new FS.ErrnoError(30);
    }
    var o4 = SOCKFS.websocket_sock_ops.createPeer(e, r3, t2);
    e.daddr = o4.addr, e.dport = o4.port, e.connecting = true;
  }, listen(e, r3) {
    if (!ENVIRONMENT_IS_NODE) throw new FS.ErrnoError(138);
    if (e.server || e.listening) throw new FS.ErrnoError(28);
    var t2 = require("ws").Server, n3 = e.saddr;
    e.server = new t2({ host: n3, port: e.sport }), e.listening = true, SOCKFS.emit("listen", e.stream.fd), e.server.on("connection", (o4) => {
      if (e.type === 1) {
        var i2 = SOCKFS.createSocket(e.family, e.type, e.protocol), a2 = SOCKFS.websocket_sock_ops.createPeer(i2, o4);
        i2.daddr = a2.addr, i2.dport = a2.port, e.pending.push(i2), SOCKFS.emit("connection", i2.stream.fd), e.stream.node.notifyListeners(65);
      } else SOCKFS.websocket_sock_ops.createPeer(e, o4), SOCKFS.emit("connection", e.stream.fd);
    }), e.server.on("close", () => {
      SOCKFS.emit("close", e.stream.fd), e.server = null;
    }), e.server.on("error", (o4) => {
      if (e.error = o4.code && ERRNO_CODES[o4.code] || 29, SOCKFS.emit("error", [e.stream.fd, e.error, o4.message || o4.code || "Server error"]), e.server) {
        try {
          e.server.close();
        } catch {
        }
        e.server = null;
      }
    });
  }, accept(e) {
    if (e.error) {
      var r3 = e.error;
      throw e.error = null, new FS.ErrnoError(r3);
    }
    if (!e.server || !e.pending.length) throw new FS.ErrnoError(28);
    var t2 = e.pending.shift();
    return t2.stream.flags = e.stream.flags, t2;
  }, getname(e, r3) {
    var t2, n3;
    if (r3) {
      if (e.daddr === void 0 || e.dport === void 0) throw new FS.ErrnoError(53);
      t2 = e.daddr, n3 = e.dport;
    } else t2 = e.saddr || 0, n3 = e.sport || 0;
    return { addr: t2, port: n3 };
  }, sendmsg(e, r3, t2, n3, o4, i2) {
    if (e.type === 2) {
      if ((o4 === void 0 || i2 === void 0) && (o4 = e.daddr, i2 = e.dport), o4 === void 0 || i2 === void 0) throw new FS.ErrnoError(17);
    } else o4 = e.daddr, i2 = e.dport;
    var a2 = SOCKFS.websocket_sock_ops.getPeer(e, o4, i2);
    if (e.type === 1 && (!a2 || a2.socket.readyState === a2.socket.CLOSING || a2.socket.readyState === a2.socket.CLOSED)) throw new FS.ErrnoError(53);
    ArrayBuffer.isView(r3) && (t2 += r3.byteOffset, r3 = r3.buffer);
    var s3 = r3.slice(t2, t2 + n3);
    if (!a2 || a2.socket.readyState !== a2.socket.OPEN) return e.type === 2 && (!a2 || a2.socket.readyState === a2.socket.CLOSING || a2.socket.readyState === a2.socket.CLOSED) && (a2 = SOCKFS.websocket_sock_ops.createPeer(e, o4, i2)), a2.msg_send_queue.push(s3), n3;
    try {
      return a2.socket.send(s3), n3;
    } catch {
      throw new FS.ErrnoError(28);
    }
  }, recvmsg(e, r3, t2) {
    if (e.type === 1 && e.server) throw new FS.ErrnoError(53);
    var n3 = t2 & 2, o4 = e.recv_queue[0];
    if (!o4) {
      if (e.type === 1) {
        var i2 = SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport);
        if (!i2) throw new FS.ErrnoError(53);
        if (i2.socket.readyState === i2.socket.CLOSING || i2.socket.readyState === i2.socket.CLOSED) return null;
        throw new FS.ErrnoError(6);
      }
      throw new FS.ErrnoError(6);
    }
    var a2 = o4.data.byteLength || o4.data.length, s3 = o4.data.byteOffset || 0, l3 = o4.data.buffer || o4.data, c3 = Math.min(r3, a2), u4 = { buffer: new Uint8Array(l3, s3, c3), addr: o4.addr, port: o4.port };
    if (n3) return u4;
    if (e.recv_queue.shift(), e.type === 1 && c3 < a2) {
      var d5 = a2 - c3;
      o4.data = new Uint8Array(l3, s3 + c3, d5), e.recv_queue.unshift(o4);
    }
    return u4;
  } } }, getSocketFromFD = (e) => {
    var r3 = SOCKFS.getSocket(e);
    if (!r3) throw new FS.ErrnoError(8);
    return r3;
  }, inetNtop4 = (e) => (e & 255) + "." + (e >> 8 & 255) + "." + (e >> 16 & 255) + "." + (e >> 24 & 255), inetNtop6 = (e) => {
    var r3 = "", t2 = 0, n3 = 0, o4 = 0, i2 = 0, a2 = 0, s3 = 0, l3 = [e[0] & 65535, e[0] >> 16, e[1] & 65535, e[1] >> 16, e[2] & 65535, e[2] >> 16, e[3] & 65535, e[3] >> 16], c3 = true, u4 = "";
    for (s3 = 0; s3 < 5; s3++) if (l3[s3]) {
      c3 = false;
      break;
    }
    if (c3) {
      if (u4 = inetNtop4(l3[6] | l3[7] << 16), l3[5] === -1) return r3 = "::ffff:", r3 += u4, r3;
      if (!l3[5]) return r3 = "::", u4 === "0.0.0.0" && (u4 = ""), u4 === "0.0.0.1" && (u4 = "1"), r3 += u4, r3;
    }
    for (t2 = 0; t2 < 8; t2++) l3[t2] || (t2 - o4 > 1 && (a2 = 0), o4 = t2, a2++), a2 > n3 && (n3 = a2, i2 = t2 - n3 + 1);
    for (t2 = 0; t2 < 8; t2++) {
      if (n3 > 1 && !l3[t2] && t2 >= i2 && t2 < i2 + n3) {
        t2 === i2 && (r3 += ":", i2 || (r3 += ":"));
        continue;
      }
      r3 += Number(_ntohs(l3[t2] & 65535)).toString(16), r3 += t2 < 7 ? ":" : "";
    }
    return r3;
  }, readSockaddr = (e, r3) => {
    var t2 = HEAP16[e >> 1], n3 = _ntohs(HEAPU16[e + 2 >> 1]), o4;
    switch (t2) {
      case 2:
        if (r3 !== 16) return { errno: 28 };
        o4 = HEAP32[e + 4 >> 2], o4 = inetNtop4(o4);
        break;
      case 10:
        if (r3 !== 28) return { errno: 28 };
        o4 = [HEAP32[e + 8 >> 2], HEAP32[e + 12 >> 2], HEAP32[e + 16 >> 2], HEAP32[e + 20 >> 2]], o4 = inetNtop6(o4);
        break;
      default:
        return { errno: 5 };
    }
    return { family: t2, addr: o4, port: n3 };
  }, inetPton4 = (e) => {
    for (var r3 = e.split("."), t2 = 0; t2 < 4; t2++) {
      var n3 = Number(r3[t2]);
      if (isNaN(n3)) return null;
      r3[t2] = n3;
    }
    return (r3[0] | r3[1] << 8 | r3[2] << 16 | r3[3] << 24) >>> 0;
  }, inetPton6 = (e) => {
    var r3, t2, n3, o4, i2 = [];
    if (!/^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i.test(e)) return null;
    if (e === "::") return [0, 0, 0, 0, 0, 0, 0, 0];
    for (e.startsWith("::") ? e = e.replace("::", "Z:") : e = e.replace("::", ":Z:"), e.indexOf(".") > 0 ? (e = e.replace(new RegExp("[.]", "g"), ":"), r3 = e.split(":"), r3[r3.length - 4] = Number(r3[r3.length - 4]) + Number(r3[r3.length - 3]) * 256, r3[r3.length - 3] = Number(r3[r3.length - 2]) + Number(r3[r3.length - 1]) * 256, r3 = r3.slice(0, r3.length - 2)) : r3 = e.split(":"), n3 = 0, o4 = 0, t2 = 0; t2 < r3.length; t2++) if (typeof r3[t2] == "string") if (r3[t2] === "Z") {
      for (o4 = 0; o4 < 8 - r3.length + 1; o4++) i2[t2 + o4] = 0;
      n3 = o4 - 1;
    } else i2[t2 + n3] = _htons(parseInt(r3[t2], 16));
    else i2[t2 + n3] = r3[t2];
    return [i2[1] << 16 | i2[0], i2[3] << 16 | i2[2], i2[5] << 16 | i2[4], i2[7] << 16 | i2[6]];
  }, DNS = { address_map: { id: 1, addrs: {}, names: {} }, lookup_name(e) {
    var r3 = inetPton4(e);
    if (r3 !== null || (r3 = inetPton6(e), r3 !== null)) return e;
    var t2;
    if (DNS.address_map.addrs[e]) t2 = DNS.address_map.addrs[e];
    else {
      var n3 = DNS.address_map.id++;
      t2 = "172.29." + (n3 & 255) + "." + (n3 & 65280), DNS.address_map.names[t2] = e, DNS.address_map.addrs[e] = t2;
    }
    return t2;
  }, lookup_addr(e) {
    return DNS.address_map.names[e] ? DNS.address_map.names[e] : null;
  } }, getSocketAddress = (e, r3) => {
    var t2 = readSockaddr(e, r3);
    if (t2.errno) throw new FS.ErrnoError(t2.errno);
    return t2.addr = DNS.lookup_addr(t2.addr) || t2.addr, t2;
  };
  function ___syscall_connect(e, r3, t2) {
    try {
      var n3 = getSocketFromFD(e), o4 = getSocketAddress(r3, t2);
      return n3.sock_ops.connect(n3, o4.addr, o4.port), 0;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_connect.sig = "iipiiii";
  function ___syscall_dup3(e, r3, t2) {
    try {
      if (e === r3 || t2 & -524289) return -28;
      var n3 = SYSCALLS.getStreamFromFD(e);
      if (r3 < 0 || r3 >= FS.MAX_OPEN_FDS) return -8;
      var o4 = FS.getStream(r3);
      o4 && FS.close(o4);
      var i2 = FS.dupStream(n3, r3);
      return t2 & 524288 && (i2.flags |= 524288), i2.fd;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_dup3.sig = "iiii";
  function ___syscall_faccessat(e, r3, t2) {
    try {
      if (r3 = SYSCALLS.getStr(r3), r3 = SYSCALLS.calculateAt(e, r3), t2 & -8) return -28;
      var n3 = FS.lookupPath(r3, { follow: true }), o4 = n3.node;
      if (!o4) return -44;
      var i2 = "";
      return t2 & 4 && (i2 += "r"), t2 & 2 && (i2 += "w"), t2 & 1 && (i2 += "x"), i2 && FS.nodePermissions(o4, i2) ? -2 : 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_faccessat.sig = "iipii";
  var INT53_MAX = 9007199254740992, INT53_MIN = -9007199254740992, bigintToI53Checked = (e) => e < INT53_MIN || e > INT53_MAX ? NaN : Number(e);
  function ___syscall_fadvise64(e, r3, t2) {
    r3 = bigintToI53Checked(r3), t2 = bigintToI53Checked(t2);
    try {
      return SYSCALLS.getStreamFromFD(e).seekable ? 0 : -70;
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return -n3.errno;
    }
  }
  ___syscall_fadvise64.sig = "iijji";
  var syscallGetVarargI = () => {
    var e = HEAP32[+SYSCALLS.varargs >> 2];
    return SYSCALLS.varargs += 4, e;
  }, syscallGetVarargP = syscallGetVarargI;
  function ___syscall_fcntl64(e, r3, t2) {
    SYSCALLS.varargs = t2;
    try {
      var n3 = SYSCALLS.getStreamFromFD(e);
      switch (r3) {
        case 0:
          var o4 = syscallGetVarargI();
          if (o4 < 0) return -28;
          for (; FS.streams[o4]; ) o4++;
          var i2;
          return i2 = FS.dupStream(n3, o4), i2.fd;
        case 1:
        case 2:
          return 0;
        case 3:
          return n3.flags;
        case 4:
          return o4 = syscallGetVarargI(), n3.flags = n3.flags & -289793 | o4 & 289792, 0;
        case 12:
          return o4 = syscallGetVarargP(), HEAP16[o4 + 0 >> 1] = 2, 0;
        case 13:
        case 14:
          return 0;
      }
      return -28;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_fcntl64.sig = "iiip";
  function ___syscall_fstat64(e, r3) {
    try {
      return SYSCALLS.writeStat(r3, FS.fstat(e));
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_fstat64.sig = "iip";
  function ___syscall_getcwd(e, r3) {
    try {
      if (!r3) return -28;
      var t2 = FS.cwd(), n3 = lengthBytesUTF8(t2) + 1;
      return r3 < n3 ? -68 : (stringToUTF8(t2, e, r3), n3);
    } catch (o4) {
      if (typeof FS > "u" || o4.name !== "ErrnoError") throw o4;
      return -o4.errno;
    }
  }
  ___syscall_getcwd.sig = "ipp";
  function ___syscall_getdents64(e, r3, t2) {
    try {
      var n3 = SYSCALLS.getStreamFromFD(e);
      n3.getdents || (n3.getdents = FS.readdir(n3.path));
      for (var o4 = 0, i2 = FS.llseek(n3, 0, 1), a2 = Math.floor(i2 / 280), s3 = Math.min(n3.getdents.length, a2 + Math.floor(t2 / 280)), l3 = a2; l3 < s3; l3++) {
        var c3, u4, d5 = n3.getdents[l3];
        if (d5 === ".") c3 = n3.node.id, u4 = 4;
        else if (d5 === "..") {
          var f3 = FS.lookupPath(n3.path, { parent: true });
          c3 = f3.node.id, u4 = 4;
        } else {
          var _3;
          try {
            _3 = FS.lookupNode(n3.node, d5);
          } catch (m8) {
            if (m8?.errno === 28) continue;
            throw m8;
          }
          c3 = _3.id, u4 = FS.isChrdev(_3.mode) ? 2 : FS.isDir(_3.mode) ? 4 : FS.isLink(_3.mode) ? 10 : 8;
        }
        HEAP64[r3 + o4 >> 3] = BigInt(c3), HEAP64[r3 + o4 + 8 >> 3] = BigInt((l3 + 1) * 280), HEAP16[r3 + o4 + 16 >> 1] = 280, HEAP8[r3 + o4 + 18] = u4, stringToUTF8(d5, r3 + o4 + 19, 256), o4 += 280;
      }
      return FS.llseek(n3, l3 * 280, 0), o4;
    } catch (m8) {
      if (typeof FS > "u" || m8.name !== "ErrnoError") throw m8;
      return -m8.errno;
    }
  }
  ___syscall_getdents64.sig = "iipp";
  var writeSockaddr = (e, r3, t2, n3, o4) => {
    switch (r3) {
      case 2:
        t2 = inetPton4(DNS.lookup_name(t2)), zeroMemory(e, 16), o4 && (HEAP32[o4 >> 2] = 16), HEAP16[e >> 1] = r3, HEAP32[e + 4 >> 2] = t2, HEAP16[e + 2 >> 1] = _htons(n3);
        break;
      case 10:
        t2 = inetPton6(DNS.lookup_name(t2)), zeroMemory(e, 28), o4 && (HEAP32[o4 >> 2] = 28), HEAP32[e >> 2] = r3, HEAP32[e + 8 >> 2] = t2[0], HEAP32[e + 12 >> 2] = t2[1], HEAP32[e + 16 >> 2] = t2[2], HEAP32[e + 20 >> 2] = t2[3], HEAP16[e + 2 >> 1] = _htons(n3);
        break;
      default:
        return 5;
    }
    return 0;
  };
  function ___syscall_getsockname(e, r3, t2) {
    try {
      var n3 = getSocketFromFD(e);
      return writeSockaddr(r3, n3.family, n3.saddr || "0.0.0.0", n3.sport, t2), 0;
    } catch (o4) {
      if (typeof FS > "u" || o4.name !== "ErrnoError") throw o4;
      return -o4.errno;
    }
  }
  ___syscall_getsockname.sig = "iippiii";
  function ___syscall_getsockopt(e, r3, t2, n3, o4) {
    try {
      var i2 = getSocketFromFD(e);
      return r3 === 1 && t2 === 4 ? (HEAP32[n3 >> 2] = i2.error, HEAP32[o4 >> 2] = 4, i2.error = null, 0) : -50;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_getsockopt.sig = "iiiippi";
  function ___syscall_ioctl(e, r3, t2) {
    SYSCALLS.varargs = t2;
    try {
      var n3 = SYSCALLS.getStreamFromFD(e);
      switch (r3) {
        case 21509:
          return n3.tty ? 0 : -59;
        case 21505:
          if (!n3.tty) return -59;
          if (n3.tty.ops.ioctl_tcgets) {
            var o4 = n3.tty.ops.ioctl_tcgets(n3), i2 = syscallGetVarargP();
            HEAP32[i2 >> 2] = o4.c_iflag || 0, HEAP32[i2 + 4 >> 2] = o4.c_oflag || 0, HEAP32[i2 + 8 >> 2] = o4.c_cflag || 0, HEAP32[i2 + 12 >> 2] = o4.c_lflag || 0;
            for (var a2 = 0; a2 < 32; a2++) HEAP8[i2 + a2 + 17] = o4.c_cc[a2] || 0;
            return 0;
          }
          return 0;
        case 21510:
        case 21511:
        case 21512:
          return n3.tty ? 0 : -59;
        case 21506:
        case 21507:
        case 21508:
          if (!n3.tty) return -59;
          if (n3.tty.ops.ioctl_tcsets) {
            i2 = syscallGetVarargP();
            var s3 = HEAP32[i2 >> 2], l3 = HEAP32[i2 + 4 >> 2], c3 = HEAP32[i2 + 8 >> 2], u4 = HEAP32[i2 + 12 >> 2], d5 = [];
            for (a2 = 0; a2 < 32; a2++) d5.push(HEAP8[i2 + a2 + 17]);
            return n3.tty.ops.ioctl_tcsets(n3.tty, r3, { c_iflag: s3, c_oflag: l3, c_cflag: c3, c_lflag: u4, c_cc: d5 });
          }
          return 0;
        case 21519:
          return n3.tty ? (i2 = syscallGetVarargP(), HEAP32[i2 >> 2] = 0, 0) : -59;
        case 21520:
          return n3.tty ? -28 : -59;
        case 21537:
        case 21531:
          return i2 = syscallGetVarargP(), FS.ioctl(n3, r3, i2);
        case 21523:
          if (!n3.tty) return -59;
          if (n3.tty.ops.ioctl_tiocgwinsz) {
            var f3 = n3.tty.ops.ioctl_tiocgwinsz(n3.tty);
            i2 = syscallGetVarargP(), HEAP16[i2 >> 1] = f3[0], HEAP16[i2 + 2 >> 1] = f3[1];
          }
          return 0;
        case 21524:
          return n3.tty ? 0 : -59;
        case 21515:
          return n3.tty ? 0 : -59;
        default:
          return -28;
      }
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_ioctl.sig = "iiip";
  function ___syscall_lstat64(e, r3) {
    try {
      return e = SYSCALLS.getStr(e), SYSCALLS.writeStat(r3, FS.lstat(e));
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_lstat64.sig = "ipp";
  function ___syscall_mkdirat(e, r3, t2) {
    try {
      return r3 = SYSCALLS.getStr(r3), r3 = SYSCALLS.calculateAt(e, r3), t2 &= ~SYSCALLS.currentUmask, FS.mkdir(r3, t2), 0;
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return -n3.errno;
    }
  }
  ___syscall_mkdirat.sig = "iipi";
  function ___syscall_newfstatat(e, r3, t2, n3) {
    try {
      r3 = SYSCALLS.getStr(r3);
      var o4 = n3 & 256, i2 = n3 & 4096;
      return n3 &= -6401, r3 = SYSCALLS.calculateAt(e, r3, i2), SYSCALLS.writeStat(t2, o4 ? FS.lstat(r3) : FS.stat(r3));
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_newfstatat.sig = "iippi";
  function ___syscall_openat(e, r3, t2, n3) {
    SYSCALLS.varargs = n3;
    try {
      r3 = SYSCALLS.getStr(r3), r3 = SYSCALLS.calculateAt(e, r3);
      var o4 = n3 ? syscallGetVarargI() : 0;
      return t2 & 64 && (o4 &= ~SYSCALLS.currentUmask), FS.open(r3, t2, o4).fd;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_openat.sig = "iipip";
  var pollOne = (e, r3) => {
    var t2 = FS.getStream(e);
    if (!t2) return 32;
    var n3 = t2.stream_ops?.poll?.(t2) ?? 5;
    return n3 & (56 | r3);
  }, doPollSync = (e, r3) => {
    for (var t2 = 0, n3 = 0, o4 = e; n3 < r3; n3++, o4 += 8) {
      var i2 = pollOne(HEAP32[o4 >> 2], HEAP16[o4 + 4 >> 1]);
      i2 && t2++, HEAP16[o4 + 6 >> 1] = i2;
    }
    return t2;
  };
  function ___syscall_poll(e, r3) {
    try {
      var t2 = doPollSync(e, r3);
      return t2;
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return -n3.errno;
    }
  }
  ___syscall_poll.sig = "ipii";
  function ___syscall_poll_nonblocking(e, r3) {
    try {
      return doPollSync(e, r3);
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_poll_nonblocking.sig = "ipi";
  function ___syscall_readlinkat(e, r3, t2, n3) {
    try {
      if (r3 = SYSCALLS.getStr(r3), r3 = SYSCALLS.calculateAt(e, r3), n3 <= 0) return -28;
      var o4 = FS.readlink(r3), i2 = Math.min(n3, lengthBytesUTF8(o4)), a2 = HEAP8[t2 + i2];
      return stringToUTF8(o4, t2, n3 + 1), HEAP8[t2 + i2] = a2, i2;
    } catch (s3) {
      if (typeof FS > "u" || s3.name !== "ErrnoError") throw s3;
      return -s3.errno;
    }
  }
  ___syscall_readlinkat.sig = "iippp";
  function ___syscall_recvfrom(e, r3, t2, n3, o4, i2) {
    try {
      var a2 = getSocketFromFD(e), s3 = a2.sock_ops.recvmsg(a2, t2, n3);
      return s3 ? (o4 && writeSockaddr(o4, a2.family, s3.addr, s3.port, i2), HEAPU8.set(s3.buffer, r3), s3.buffer.byteLength) : 0;
    } catch (l3) {
      if (typeof FS > "u" || l3.name !== "ErrnoError") throw l3;
      return -l3.errno;
    }
  }
  ___syscall_recvfrom.sig = "iippipp";
  function ___syscall_rmdir(e) {
    try {
      return e = SYSCALLS.getStr(e), FS.rmdir(e), 0;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_rmdir.sig = "ip";
  function ___syscall_sendto(e, r3, t2, n3, o4, i2) {
    try {
      var a2 = getSocketFromFD(e);
      if (!o4) return FS.write(a2.stream, HEAP8, r3, t2);
      var s3 = getSocketAddress(o4, i2);
      return a2.sock_ops.sendmsg(a2, HEAP8, r3, t2, s3.addr, s3.port);
    } catch (l3) {
      if (typeof FS > "u" || l3.name !== "ErrnoError") throw l3;
      return -l3.errno;
    }
  }
  ___syscall_sendto.sig = "iippipi";
  function ___syscall_setsockopt(e) {
    try {
      return getSocketFromFD(e), -50;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_setsockopt.sig = "iiiipii";
  function ___syscall_stat64(e, r3) {
    try {
      return e = SYSCALLS.getStr(e), SYSCALLS.writeStat(r3, FS.stat(e));
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_stat64.sig = "ipp";
  function ___syscall_symlinkat(e, r3, t2) {
    try {
      return e = SYSCALLS.getStr(e), t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(r3, t2), FS.symlink(e, t2), 0;
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return -n3.errno;
    }
  }
  ___syscall_symlinkat.sig = "ipip";
  function ___syscall_umask(e) {
    try {
      var r3 = SYSCALLS.currentUmask;
      return SYSCALLS.currentUmask = e, r3;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_umask.sig = "ii";
  function ___syscall_unlinkat(e, r3, t2) {
    try {
      if (r3 = SYSCALLS.getStr(r3), r3 = SYSCALLS.calculateAt(e, r3), !t2) FS.unlink(r3);
      else if (t2 === 512) FS.rmdir(r3);
      else return -28;
      return 0;
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return -n3.errno;
    }
  }
  ___syscall_unlinkat.sig = "iipi";
  var __abort_js = () => abort("");
  __abort_js.sig = "v";
  var runtimeKeepaliveCounter = 0, __emscripten_runtime_keepalive_clear = () => {
    noExitRuntime = false, runtimeKeepaliveCounter = 0;
  };
  __emscripten_runtime_keepalive_clear.sig = "v";
  var __emscripten_throw_longjmp = () => {
    throw new EmscriptenSjLj();
  };
  __emscripten_throw_longjmp.sig = "v";
  var isLeapYear = (e) => e % 4 === 0 && (e % 100 !== 0 || e % 400 === 0), MONTH_DAYS_LEAP_CUMULATIVE = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], MONTH_DAYS_REGULAR_CUMULATIVE = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334], ydayFromDate = (e) => {
    var r3 = isLeapYear(e.getFullYear()), t2 = r3 ? MONTH_DAYS_LEAP_CUMULATIVE : MONTH_DAYS_REGULAR_CUMULATIVE, n3 = t2[e.getMonth()] + e.getDate() - 1;
    return n3;
  };
  function __localtime_js(e, r3) {
    e = bigintToI53Checked(e);
    var t2 = new Date(e * 1e3);
    if (isNaN(t2.getTime())) return 1;
    HEAP32[r3 >> 2] = t2.getSeconds(), HEAP32[r3 + 4 >> 2] = t2.getMinutes(), HEAP32[r3 + 8 >> 2] = t2.getHours(), HEAP32[r3 + 12 >> 2] = t2.getDate(), HEAP32[r3 + 16 >> 2] = t2.getMonth(), HEAP32[r3 + 20 >> 2] = t2.getFullYear() - 1900, HEAP32[r3 + 24 >> 2] = t2.getDay();
    var n3 = ydayFromDate(t2) | 0;
    HEAP32[r3 + 28 >> 2] = n3, HEAP32[r3 + 36 >> 2] = -t2.getTimezoneOffset() * 60;
    var o4 = new Date(t2.getFullYear(), 0, 1), i2 = new Date(t2.getFullYear(), 6, 1).getTimezoneOffset(), a2 = o4.getTimezoneOffset(), s3 = (i2 != a2 && t2.getTimezoneOffset() == Math.min(a2, i2)) | 0;
    return HEAP32[r3 + 32 >> 2] = s3, 0;
  }
  __localtime_js.sig = "ijp";
  var __mktime_js = function(e) {
    var r3 = (() => {
      var t2 = new Date(HEAP32[e + 20 >> 2] + 1900, HEAP32[e + 16 >> 2], HEAP32[e + 12 >> 2], HEAP32[e + 8 >> 2], HEAP32[e + 4 >> 2], HEAP32[e >> 2], 0);
      if (isNaN(t2.getTime())) return -1;
      var n3 = HEAP32[e + 32 >> 2], o4 = t2.getTimezoneOffset(), i2 = new Date(t2.getFullYear(), 0, 1), a2 = new Date(t2.getFullYear(), 6, 1).getTimezoneOffset(), s3 = i2.getTimezoneOffset(), l3 = Math.min(s3, a2);
      if (n3 < 0) n3 = +(a2 != s3 && l3 == o4);
      else if (n3 > 0 != (l3 == o4)) {
        var c3 = Math.max(s3, a2), u4 = n3 > 0 ? l3 : c3;
        if (t2.setTime(t2.getTime() + 6e4 * (u4 - o4)), isNaN(t2.getTime())) return -1;
      }
      HEAP32[e + 32 >> 2] = n3, HEAP32[e + 24 >> 2] = t2.getDay();
      var d5 = ydayFromDate(t2) | 0;
      return HEAP32[e + 28 >> 2] = d5, HEAP32[e >> 2] = t2.getSeconds(), HEAP32[e + 4 >> 2] = t2.getMinutes(), HEAP32[e + 8 >> 2] = t2.getHours(), HEAP32[e + 12 >> 2] = t2.getDate(), HEAP32[e + 16 >> 2] = t2.getMonth(), HEAP32[e + 20 >> 2] = t2.getYear(), t2.getTime() / 1e3;
    })();
    return BigInt(r3);
  };
  __mktime_js.sig = "jp";
  function __mmap_js(e, r3, t2, n3, o4, i2, a2) {
    o4 = bigintToI53Checked(o4);
    try {
      var s3 = SYSCALLS.getStreamFromFD(n3), l3 = FS.mmap(s3, e, o4, r3, t2), c3 = l3.ptr;
      return HEAP32[i2 >> 2] = l3.allocated, HEAPU32[a2 >> 2] = c3, 0;
    } catch (u4) {
      if (typeof FS > "u" || u4.name !== "ErrnoError") throw u4;
      return -u4.errno;
    }
  }
  __mmap_js.sig = "ipiiijpp";
  function __munmap_js(e, r3, t2, n3, o4, i2) {
    i2 = bigintToI53Checked(i2);
    try {
      var a2 = SYSCALLS.getStreamFromFD(o4);
      t2 & 2 && SYSCALLS.doMsync(e, a2, r3, n3, i2);
    } catch (s3) {
      if (typeof FS > "u" || s3.name !== "ErrnoError") throw s3;
      return -s3.errno;
    }
  }
  __munmap_js.sig = "ippiiij";
  var timers = {}, clearTimers = () => {
    for (var e of Object.values(timers)) clearTimeout(e.id);
  }, handleException = (e) => {
    if (e instanceof ExitStatus || e == "unwind") return EXITSTATUS;
    quit_(1, e);
  }, keepRuntimeAlive = () => noExitRuntime || runtimeKeepaliveCounter > 0, _proc_exit = (e) => {
    EXITSTATUS = e, keepRuntimeAlive() || (ABORT = true), quit_(e, new ExitStatus(e));
  };
  _proc_exit.sig = "vi";
  var exitJS = (e) => {
    EXITSTATUS = e, keepRuntimeAlive() || exitRuntime(), _proc_exit(e);
  }, _exit = exitJS;
  _exit.sig = "vi";
  var maybeExit = () => {
    if (!runtimeExited && !keepRuntimeAlive()) try {
      _exit(EXITSTATUS);
    } catch (e) {
      handleException(e);
    }
  }, callUserCallback = (e, ...r3) => {
    if (!(runtimeExited || ABORT)) try {
      return e(...r3);
    } catch (t2) {
      handleException(t2);
    } finally {
      maybeExit();
    }
  }, _emscripten_get_now = () => performance.now();
  _emscripten_get_now.sig = "d";
  var __setitimer_js = (e, r3) => {
    if (timers[e] && (clearTimeout(timers[e].id), delete timers[e]), !r3) return 0;
    var t2 = setTimeout(() => {
      delete timers[e], callUserCallback(__emscripten_timeout, e, _emscripten_get_now());
    }, r3);
    return timers[e] = { id: t2, timeout_ms: r3 }, 0;
  };
  __setitimer_js.sig = "iid";
  var __tzset_js = (e, r3, t2, n3) => {
    var o4 = (/* @__PURE__ */ new Date()).getFullYear(), i2 = new Date(o4, 0, 1), a2 = new Date(o4, 6, 1), s3 = i2.getTimezoneOffset(), l3 = a2.getTimezoneOffset(), c3 = Math.max(s3, l3);
    HEAPU32[e >> 2] = c3 * 60, HEAP32[r3 >> 2] = +(s3 != l3);
    var u4 = (_3) => {
      var m8 = _3 >= 0 ? "-" : "+", F6 = Math.abs(_3), v5 = String(Math.floor(F6 / 60)).padStart(2, "0"), g7 = String(F6 % 60).padStart(2, "0");
      return `UTC${m8}${v5}${g7}`;
    }, d5 = u4(s3), f3 = u4(l3);
    l3 < s3 ? (stringToUTF8(d5, t2, 17), stringToUTF8(f3, n3, 17)) : (stringToUTF8(d5, n3, 17), stringToUTF8(f3, t2, 17));
  };
  __tzset_js.sig = "vpppp";
  var _emscripten_date_now = () => Date.now();
  _emscripten_date_now.sig = "d";
  var getHeapMax = () => 2147483648, growMemory = (e) => {
    var r3 = wasmMemory.buffer.byteLength, t2 = (e - r3 + 65535) / 65536 | 0;
    try {
      return wasmMemory.grow(t2), updateMemoryViews(), 1;
    } catch {
    }
  }, _emscripten_resize_heap = (e) => {
    var r3 = HEAPU8.length;
    e >>>= 0;
    var t2 = getHeapMax();
    if (e > t2) return false;
    for (var n3 = 1; n3 <= 4; n3 *= 2) {
      var o4 = r3 * (1 + 0.2 / n3);
      o4 = Math.min(o4, e + 100663296);
      var i2 = Math.min(t2, alignMemory(Math.max(e, o4), 65536)), a2 = growMemory(i2);
      if (a2) return true;
    }
    return false;
  };
  _emscripten_resize_heap.sig = "ip";
  var ENV = {}, getExecutableName = () => thisProgram, getEnvStrings = () => {
    if (!getEnvStrings.strings) {
      var e = (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8", r3 = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: e, _: getExecutableName() };
      for (var t2 in ENV) ENV[t2] === void 0 ? delete r3[t2] : r3[t2] = ENV[t2];
      var n3 = [];
      for (var t2 in r3) n3.push(`${t2}=${r3[t2]}`);
      getEnvStrings.strings = n3;
    }
    return getEnvStrings.strings;
  }, _environ_get = (e, r3) => {
    var t2 = 0, n3 = 0;
    for (var o4 of getEnvStrings()) {
      var i2 = r3 + t2;
      HEAPU32[e + n3 >> 2] = i2, t2 += stringToUTF8(o4, i2, 1 / 0) + 1, n3 += 4;
    }
    return 0;
  };
  _environ_get.sig = "ipp";
  var _environ_sizes_get = (e, r3) => {
    var t2 = getEnvStrings();
    HEAPU32[e >> 2] = t2.length;
    var n3 = 0;
    for (var o4 of t2) n3 += lengthBytesUTF8(o4) + 1;
    return HEAPU32[r3 >> 2] = n3, 0;
  };
  _environ_sizes_get.sig = "ipp";
  function _fd_close(e) {
    try {
      var r3 = SYSCALLS.getStreamFromFD(e);
      return FS.close(r3), 0;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return t2.errno;
    }
  }
  _fd_close.sig = "ii";
  function _fd_fdstat_get(e, r3) {
    try {
      var t2 = SYSCALLS.getStreamFromFD(e), n3 = t2.tty ? 2 : FS.isDir(t2.mode) ? 3 : FS.isLink(t2.mode) ? 7 : 4;
      return HEAP8[r3] = n3, HEAP16[r3 + 2 >> 1] = 0, HEAP64[r3 + 8 >> 3] = BigInt(0), HEAP64[r3 + 16 >> 3] = BigInt(0), 0;
    } catch (o4) {
      if (typeof FS > "u" || o4.name !== "ErrnoError") throw o4;
      return o4.errno;
    }
  }
  _fd_fdstat_get.sig = "iip";
  var doReadv = (e, r3, t2, n3) => {
    for (var o4 = 0, i2 = 0; i2 < t2; i2++) {
      var a2 = HEAPU32[r3 >> 2], s3 = HEAPU32[r3 + 4 >> 2];
      r3 += 8;
      try {
        var l3 = FS.read(e, HEAP8, a2, s3, n3);
      } catch (c3) {
        if (o4 > 0 && c3 instanceof FS.ErrnoError && (c3.errno == 6 || c3.errno == 6)) break;
        throw c3;
      }
      if (l3 < 0) return -1;
      if (o4 += l3, l3 < s3) break;
      typeof n3 < "u" && (n3 += l3);
    }
    return o4;
  };
  function _fd_read(e, r3, t2, n3) {
    try {
      var o4 = SYSCALLS.getStreamFromFD(e), i2 = doReadv(o4, r3, t2);
      return HEAPU32[n3 >> 2] = i2, 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return a2.errno;
    }
  }
  _fd_read.sig = "iippp";
  function _fd_seek(e, r3, t2, n3) {
    r3 = bigintToI53Checked(r3);
    try {
      if (isNaN(r3)) return 22;
      var o4 = SYSCALLS.getStreamFromFD(e);
      return FS.llseek(o4, r3, t2), HEAP64[n3 >> 3] = BigInt(o4.position), o4.getdents && !r3 && t2 === 0 && (o4.getdents = null), 0;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return i2.errno;
    }
  }
  _fd_seek.sig = "iijip";
  function _fd_sync(e) {
    try {
      var r3 = SYSCALLS.getStreamFromFD(e), t2 = r3.stream_ops?.fsync?.(r3);
      return t2;
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return n3.errno;
    }
  }
  _fd_sync.sig = "ii";
  var doWritev = (e, r3, t2, n3) => {
    if (t2 == 1) return FS.write(e, HEAP8, HEAPU32[r3 >> 2], HEAPU32[r3 + 4 >> 2], n3);
    for (var o4 = 0, i2 = 0, a2 = r3; i2 < t2; i2++, a2 += 8) o4 += HEAPU32[a2 + 4 >> 2];
    var s3 = new Uint8Array(o4), l3 = 0;
    for (i2 = 0; i2 < t2; i2++, r3 += 8) {
      var c3 = HEAPU32[r3 >> 2], u4 = HEAPU32[r3 + 4 >> 2];
      s3.set(HEAPU8.subarray(c3, c3 + u4), l3), l3 += u4;
    }
    return FS.write(e, s3, 0, o4, n3);
  };
  function _fd_write(e, r3, t2, n3) {
    try {
      var o4 = SYSCALLS.getStreamFromFD(e), i2 = doWritev(o4, r3, t2);
      return HEAPU32[n3 >> 2] = i2, 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return a2.errno;
    }
  }
  _fd_write.sig = "iippp";
  var _getaddrinfo = (e, r3, t2, n3) => {
    var o4 = 0, i2 = 0, a2 = 0, s3 = 0, l3 = 0, c3 = 0, u4;
    function d5(f3, _3, m8, F6, v5, g7) {
      var h4, p5, S4;
      return p5 = f3 === 10 ? 28 : 16, v5 = f3 === 10 ? inetNtop6(v5) : inetNtop4(v5), h4 = _malloc(p5), writeSockaddr(h4, f3, v5, g7), S4 = _malloc(32), HEAP32[S4 + 4 >> 2] = f3, HEAP32[S4 + 8 >> 2] = _3, HEAP32[S4 + 12 >> 2] = m8, HEAPU32[S4 + 24 >> 2] = F6, HEAPU32[S4 + 20 >> 2] = h4, f3 === 10 ? HEAP32[S4 + 16 >> 2] = 28 : HEAP32[S4 + 16 >> 2] = 16, HEAP32[S4 + 28 >> 2] = 0, S4;
    }
    if (t2 && (a2 = HEAP32[t2 >> 2], s3 = HEAP32[t2 + 4 >> 2], l3 = HEAP32[t2 + 8 >> 2], c3 = HEAP32[t2 + 12 >> 2]), l3 && !c3 && (c3 = l3 === 2 ? 17 : 6), !l3 && c3 && (l3 = c3 === 17 ? 2 : 1), c3 || (c3 = 6), l3 || (l3 = 1), !e && !r3) return -2;
    if (a2 & -1088 || t2 && HEAP32[t2 >> 2] & 2 && !e) return -1;
    if (a2 & 32) return -2;
    if (l3 && l3 !== 1 && l3 !== 2) return -7;
    if (s3 !== 0 && s3 !== 2 && s3 !== 10) return -6;
    if (r3 && (r3 = UTF8ToString(r3), i2 = parseInt(r3, 10), isNaN(i2))) return a2 & 1024 ? -2 : -8;
    if (!e) return s3 === 0 && (s3 = 2), a2 & 1 || (s3 === 2 ? o4 = _htonl(2130706433) : o4 = [0, 0, 0, _htonl(1)]), u4 = d5(s3, l3, c3, null, o4, i2), HEAPU32[n3 >> 2] = u4, 0;
    if (e = UTF8ToString(e), o4 = inetPton4(e), o4 !== null) if (s3 === 0 || s3 === 2) s3 = 2;
    else if (s3 === 10 && a2 & 8) o4 = [0, 0, _htonl(65535), o4], s3 = 10;
    else return -2;
    else if (o4 = inetPton6(e), o4 !== null) if (s3 === 0 || s3 === 10) s3 = 10;
    else return -2;
    return o4 != null ? (u4 = d5(s3, l3, c3, e, o4, i2), HEAPU32[n3 >> 2] = u4, 0) : a2 & 4 ? -2 : (e = DNS.lookup_name(e), o4 = inetPton4(e), s3 === 0 ? s3 = 2 : s3 === 10 && (o4 = [0, 0, _htonl(65535), o4]), u4 = d5(s3, l3, c3, null, o4, i2), HEAPU32[n3 >> 2] = u4, 0);
  };
  _getaddrinfo.sig = "ipppp";
  var removeFunction = (e) => {
    functionsInTableMap.delete(getWasmTableEntry(e)), setWasmTableEntry(e, null), freeTableIndexes.push(e);
  }, stringToNewUTF8 = (e) => {
    var r3 = lengthBytesUTF8(e) + 1, t2 = _malloc(r3);
    return t2 && stringToUTF8(e, t2, r3), t2;
  }, FS_createPath = (...e) => FS.createPath(...e), FS_unlink = (...e) => FS.unlink(...e), FS_createLazyFile = (...e) => FS.createLazyFile(...e), FS_createDevice = (...e) => FS.createDevice(...e);
  registerWasmPlugin(), FS.createPreloadedFile = FS_createPreloadedFile, FS.preloadFile = FS_preloadFile, FS.staticInit(), initMemory(), Module.noExitRuntime && (noExitRuntime = Module.noExitRuntime), Module.print && (out = Module.print), Module.printErr && (err = Module.printErr), Module.arguments && (programArgs = Module.arguments), Module.thisProgram && (thisProgram = Module.thisProgram);
  var preInit = Module.preInit;
  if (preInit) for (typeof preInit == "function" && (Module.preInit = preInit = [preInit]); preInit.length > 0; ) preInit.shift()();
  Module.callMain = callMain, Module.stackSave = stackSave, Module.stackRestore = stackRestore, Module.ENV = ENV, Module.addRunDependency = addRunDependency, Module.removeRunDependency = removeRunDependency, Module.addFunction = addFunction, Module.removeFunction = removeFunction, Module.UTF8ToString = UTF8ToString, Module.stringToNewUTF8 = stringToNewUTF8, Module.stringToUTF8OnStack = stringToUTF8OnStack, Module.FS_preloadFile = FS_preloadFile, Module.FS_unlink = FS_unlink, Module.FS_createPath = FS_createPath, Module.FS_createDevice = FS_createDevice, Module.FS = FS, Module.FS_createDataFile = FS_createDataFile, Module.FS_createLazyFile = FS_createLazyFile, Module.MEMFS = MEMFS, Module.PROXYFS = PROXYFS;
  var ASM_CONSTS = {}, _pgl_exit, ___errno_location, _fflush, _fopen, _fclose, _pgl_popen, _fputs, _main, _pgl_atexit, _pgl_geteuid, _pgl_system, _malloc, _calloc, _pgl_setsockopt, _pgl_connect, _pgl_send, _pgl_recv, _fgets, _pgl_getsockopt, _pgl_getsockname, _pgl_poll, _clear_setitimer, _pgl_longjmp, _pgl_siglongjmp, _pgl_set_system_fn, _pgl_set_popen_fn, _pgl_set_pclose_fn, _pgl_pclose, _pclose, _pgl_getuid, _pgl_getpwuid, _pgl_run_atexit_funcs, _pgl_freopen, _pgl_shmget, _pgl_shmat, _pgl_shmdt, _pgl_shmctl, _pgl_munmap, _pgl_set_use_native_sockets, _pgl_set_rw_cbs, _pgl_fcntl, ___funcs_on_exit, ___dl_seterr, __emscripten_find_dylib, _htonl, _htons, _emscripten_builtin_memalign, _ntohs, __emscripten_timeout, _strerror, _emscripten_get_sbrk_ptr, _setThrew, __emscripten_stack_restore, __emscripten_stack_alloc, _emscripten_stack_get_current, ___stack_pointer, __indirect_function_table, ___heap_base, wasmTable;
  function assignWasmExports(e) {
    _pgl_exit = Module._pgl_exit = e.pgl_exit, ___errno_location = Module.___errno_location = e.__errno_location, _fflush = Module._fflush = e.fflush, _fopen = Module._fopen = e.fopen, _fclose = Module._fclose = e.fclose, _pgl_popen = Module._pgl_popen = e.pgl_popen, _fputs = Module._fputs = e.fputs, _main = Module._main = e.__main_argc_argv, _pgl_atexit = Module._pgl_atexit = e.pgl_atexit, _pgl_geteuid = Module._pgl_geteuid = e.pgl_geteuid, _pgl_system = Module._pgl_system = e.pgl_system, _malloc = e.malloc, _calloc = e.calloc, _pgl_setsockopt = Module._pgl_setsockopt = e.pgl_setsockopt, _pgl_connect = Module._pgl_connect = e.pgl_connect, _pgl_send = Module._pgl_send = e.pgl_send, _pgl_recv = Module._pgl_recv = e.pgl_recv, _fgets = Module._fgets = e.fgets, _pgl_getsockopt = Module._pgl_getsockopt = e.pgl_getsockopt, _pgl_getsockname = Module._pgl_getsockname = e.pgl_getsockname, _pgl_poll = Module._pgl_poll = e.pgl_poll, _clear_setitimer = Module._clear_setitimer = e.clear_setitimer, _pgl_longjmp = Module._pgl_longjmp = e.pgl_longjmp, _pgl_siglongjmp = Module._pgl_siglongjmp = e.pgl_siglongjmp, _pgl_set_system_fn = Module._pgl_set_system_fn = e.pgl_set_system_fn, _pgl_set_popen_fn = Module._pgl_set_popen_fn = e.pgl_set_popen_fn, _pgl_set_pclose_fn = Module._pgl_set_pclose_fn = e.pgl_set_pclose_fn, _pgl_pclose = Module._pgl_pclose = e.pgl_pclose, _pclose = Module._pclose = e.pclose, _pgl_getuid = Module._pgl_getuid = e.pgl_getuid, _pgl_getpwuid = Module._pgl_getpwuid = e.pgl_getpwuid, _pgl_run_atexit_funcs = Module._pgl_run_atexit_funcs = e.pgl_run_atexit_funcs, _pgl_freopen = Module._pgl_freopen = e.pgl_freopen, _pgl_shmget = Module._pgl_shmget = e.pgl_shmget, _pgl_shmat = Module._pgl_shmat = e.pgl_shmat, _pgl_shmdt = Module._pgl_shmdt = e.pgl_shmdt, _pgl_shmctl = Module._pgl_shmctl = e.pgl_shmctl, _pgl_munmap = Module._pgl_munmap = e.pgl_munmap, _pgl_set_use_native_sockets = Module._pgl_set_use_native_sockets = e.pgl_set_use_native_sockets, _pgl_set_rw_cbs = Module._pgl_set_rw_cbs = e.pgl_set_rw_cbs, _pgl_fcntl = Module._pgl_fcntl = e.pgl_fcntl, ___funcs_on_exit = e.__funcs_on_exit, ___dl_seterr = e.__dl_seterr, __emscripten_find_dylib = e._emscripten_find_dylib, _htonl = e.htonl, _htons = e.htons, _emscripten_builtin_memalign = e.emscripten_builtin_memalign, _ntohs = e.ntohs, __emscripten_timeout = e._emscripten_timeout, _strerror = Module._strerror = e.strerror, _emscripten_get_sbrk_ptr = e.emscripten_get_sbrk_ptr, _setThrew = e.setThrew, __emscripten_stack_restore = e._emscripten_stack_restore, __emscripten_stack_alloc = e._emscripten_stack_alloc, _emscripten_stack_get_current = e.emscripten_stack_get_current, ___stack_pointer = e.__stack_pointer, __indirect_function_table = wasmTable = e.__indirect_function_table, ___heap_base = e.__heap_base.value;
  }
  var wasmImports = { __call_sighandler: ___call_sighandler, __syscall_chmod: ___syscall_chmod, __syscall_connect: ___syscall_connect, __syscall_dup3: ___syscall_dup3, __syscall_faccessat: ___syscall_faccessat, __syscall_fadvise64: ___syscall_fadvise64, __syscall_fcntl64: ___syscall_fcntl64, __syscall_fstat64: ___syscall_fstat64, __syscall_getcwd: ___syscall_getcwd, __syscall_getdents64: ___syscall_getdents64, __syscall_getsockname: ___syscall_getsockname, __syscall_getsockopt: ___syscall_getsockopt, __syscall_ioctl: ___syscall_ioctl, __syscall_lstat64: ___syscall_lstat64, __syscall_mkdirat: ___syscall_mkdirat, __syscall_newfstatat: ___syscall_newfstatat, __syscall_openat: ___syscall_openat, __syscall_poll: ___syscall_poll, __syscall_poll_nonblocking: ___syscall_poll_nonblocking, __syscall_readlinkat: ___syscall_readlinkat, __syscall_recvfrom: ___syscall_recvfrom, __syscall_rmdir: ___syscall_rmdir, __syscall_sendto: ___syscall_sendto, __syscall_setsockopt: ___syscall_setsockopt, __syscall_stat64: ___syscall_stat64, __syscall_symlinkat: ___syscall_symlinkat, __syscall_umask: ___syscall_umask, __syscall_unlinkat: ___syscall_unlinkat, _abort_js: __abort_js, _emscripten_runtime_keepalive_clear: __emscripten_runtime_keepalive_clear, _emscripten_throw_longjmp: __emscripten_throw_longjmp, _localtime_js: __localtime_js, _mktime_js: __mktime_js, _mmap_js: __mmap_js, _munmap_js: __munmap_js, _setitimer_js: __setitimer_js, _tzset_js: __tzset_js, emscripten_date_now: _emscripten_date_now, emscripten_get_now: _emscripten_get_now, emscripten_resize_heap: _emscripten_resize_heap, environ_get: _environ_get, environ_sizes_get: _environ_sizes_get, exit: _exit, fd_close: _fd_close, fd_fdstat_get: _fd_fdstat_get, fd_read: _fd_read, fd_seek: _fd_seek, fd_sync: _fd_sync, fd_write: _fd_write, getaddrinfo: _getaddrinfo, invoke_ii, invoke_iiii, invoke_vii, memory: wasmMemory, proc_exit: _proc_exit };
  function invoke_iiii(e, r3, t2, n3) {
    var o4 = stackSave();
    try {
      return getWasmTableEntry(e)(r3, t2, n3);
    } catch (i2) {
      if (stackRestore(o4), !(i2 instanceof EmscriptenEH)) throw i2;
      _setThrew(1, 0);
    }
  }
  function invoke_ii(e, r3) {
    var t2 = stackSave();
    try {
      return getWasmTableEntry(e)(r3);
    } catch (n3) {
      if (stackRestore(t2), !(n3 instanceof EmscriptenEH)) throw n3;
      _setThrew(1, 0);
    }
  }
  function invoke_vii(e, r3, t2) {
    var n3 = stackSave();
    try {
      getWasmTableEntry(e)(r3, t2);
    } catch (o4) {
      if (stackRestore(n3), !(o4 instanceof EmscriptenEH)) throw o4;
      _setThrew(1, 0);
    }
  }
  function callMain(e = []) {
    var r3 = resolveGlobalSymbol("main").sym;
    if (r3) {
      e.unshift(thisProgram);
      var t2 = e.length, n3 = stackAlloc((t2 + 1) * 4), o4 = n3;
      for (var i2 of e) HEAPU32[o4 >> 2] = stringToUTF8OnStack(i2), o4 += 4;
      HEAPU32[o4 >> 2] = 0;
      try {
        var a2 = r3(t2, n3);
        return exitJS(a2, true), a2;
      } catch (s3) {
        return handleException(s3);
      }
    }
  }
  async function run(e = programArgs) {
    if (preRun(), runDependencies && await resolveRunDependencies(), !ABORT) {
      initRuntime(), Module.onRuntimeInitialized?.();
      var r3 = Module.noInitialRun || true;
      r3 || callMain(e), postRun();
    }
  }
  var wasmExports;
  return wasmExports = await createWasm(), await run(), quit_ = (e, r3) => {
    throw r3;
  }, Module;
}
function Or(e, r3) {
  let t2 = r3.lastIndex, n3 = [], o4;
  for (; o4 = r3.exec(e); ) n3.push(o4), r3.lastIndex === o4.index && (r3.lastIndex += 1);
  return r3.lastIndex = t2, n3;
}
function Nr(e, r3, t2) {
  let n3 = typeof e == "function" ? e(t2) : e[t2];
  return typeof n3 > "u" && t2 !== "" ? n3 = "" : typeof n3 > "u" && (n3 = "$"), typeof n3 == "object" ? r3 + U3 + JSON.stringify(n3) + U3 : r3 + n3;
}
function Dr(e, r3, t2) {
  t2 || (t2 = {});
  let n3 = t2.escape || "\\", o4 = "(\\" + n3 + `['"` + Me2 + `]|[^\\s'"` + Me2 + "])+", i2 = new RegExp(["(" + De2 + ")", "(" + o4 + "|" + br + "|" + Tr + ")+"].join("|"), "g"), a2 = Or(e, i2);
  if (a2.length === 0) return [];
  r3 || (r3 = {});
  let s3 = false;
  return a2.map(function(l3) {
    let c3 = l3[0];
    if (!c3 || s3) return;
    if (ke2.test(c3)) return { op: c3 };
    let u4 = false, d5 = false, f3 = "", _3 = false, m8;
    function F6() {
      m8 += 1;
      let v5, g7, h4 = c3.charAt(m8);
      if (h4 === "{") {
        if (m8 += 1, c3.charAt(m8) === "}") throw new Error("Bad substitution: " + c3.slice(m8 - 2, m8 + 1));
        if (v5 = c3.indexOf("}", m8), v5 < 0) throw new Error("Bad substitution: " + c3.slice(m8));
        g7 = c3.slice(m8, v5), m8 = v5;
      } else if (/[*@#?$!_-]/.test(h4)) g7 = h4, m8 += 1;
      else {
        let p5 = c3.slice(m8), S4 = p5.match(/[^\w\d_]/);
        S4 ? (g7 = p5.slice(0, S4.index), m8 += S4.index - 1) : (g7 = p5, m8 = c3.length);
      }
      return Nr(r3, "", g7);
    }
    for (m8 = 0; m8 < c3.length; m8++) {
      let v5 = c3.charAt(m8);
      if (_3 = _3 || !u4 && (v5 === "*" || v5 === "?"), d5) f3 += v5, d5 = false;
      else if (u4) v5 === u4 ? u4 = false : u4 === Oe2 ? f3 += v5 : v5 === n3 ? (m8 += 1, v5 = c3.charAt(m8), v5 === Ne2 || v5 === n3 || v5 === oe2 ? f3 += v5 : f3 += n3 + v5) : v5 === oe2 ? f3 += F6() : f3 += v5;
      else if (v5 === Ne2 || v5 === Oe2) u4 = v5;
      else {
        if (ke2.test(v5)) return { op: c3 };
        if (Pr.test(v5)) {
          s3 = true;
          let g7 = { comment: e.slice(l3.index + m8 + 1) };
          return f3.length ? [f3, g7] : [g7];
        } else v5 === n3 ? d5 = true : v5 === oe2 ? f3 += F6() : f3 += v5;
      }
    }
    return _3 ? { op: "glob", pattern: f3 } : f3;
  }).reduce(function(l3, c3) {
    return typeof c3 > "u" ? l3 : l3.concat(c3);
  }, []);
}
function ie2(e, r3, t2) {
  let n3 = Dr(e, r3, t2);
  return typeof r3 != "function" ? n3 : n3.reduce(function(o4, i2) {
    if (typeof i2 == "object") return o4.concat(i2);
    let a2 = i2.split(RegExp("(" + U3 + ".*?" + U3 + ")", "g"));
    return a2.length === 1 ? o4.concat(a2[0]) : o4.concat(a2.filter(Boolean).map(function(s3) {
      return Mr.test(s3) ? JSON.parse(s3.split(U3)[1]) : s3;
    }));
  }, []);
}
function Rr(e, r3) {
  if (!e) throw new Error(r3 ?? "Assertion failed");
}
function z3(e, ...r3) {
  e && e > 0 && console.log("initdb: ", ...r3);
}
async function Ur({ pg: e, debug: r3, args: t2, wasmModule: n3 }) {
  let o4, i2, a2, s3 = false, l3 = [], c3 = 0, u4 = -1, d5 = -1, f3 = "", _3 = "", m8 = (p5) => {
    let S4 = p5.shift();
    z3(r3, "initdb: firstArg", S4), Rr(S4 === "/pglite/bin/postgres", `trying to execute ${S4}`), e.Module.HEAPU8.set(F6), z3(r3, "executing pg main with", p5);
    let y6 = e.callMain(p5);
    return z3(r3, y6), l3 = [], y6;
  }, F6 = e.Module.HEAPU8.slice(), g7 = await Pe2({ arguments: t2, noExitRuntime: false, thisProgram: Hr, stdin: () => null, print: (p5) => {
    _3 += p5, z3(r3, "initdbout", p5);
  }, printErr: (p5) => {
    f3 += p5, z3(r3, "initdberr", p5);
  }, instantiateWasm: (p5, S4) => (w2.instantiateWasm(p5, n3 ?? (() => new URL("./initdb.wasm", import.meta.url))).then(({ instance: y6, module: E4 }) => {
    S4(y6, E4);
  }), {}), locateFile: (p5, S4) => p5.endsWith(".so") ? "/pglite/lib/" + p5 : S4 + p5, preRun: [(p5) => {
    p5.ENV.PGDATA = L3, p5.ENV.HOME = "/home/postgres", p5.ENV.USER = "postgres", p5.ENV.LOGNAME = "postgres", p5.ENV.ICU_DATA = Cr, p5.ENV.TZ = "UTC";
  }, (p5) => {
    p5.FS.mkdirTree(R3), p5.FS.mount(p5.PROXYFS, { root: R3, fs: e.Module.FS }, R3);
  }, (p5) => {
    p5.onRuntimeInitialized = () => {
      o4 = p5.addFunction((S4) => (l3 = He2(p5.UTF8ToString(S4)), m8(l3)), "pi"), p5._pgl_set_system_fn(o4), i2 = p5.addFunction((S4, y6) => {
        let E4 = p5.UTF8ToString(y6);
        if (l3 = He2(p5.UTF8ToString(S4)), E4 === "r") return c3 = m8(l3), u4;
        if (E4 === "w") return s3 = true, d5;
        throw `Unexpected popen mode value ${E4}`;
      }, "ppi"), p5._pgl_set_popen_fn(i2), a2 = p5.addFunction((S4) => S4 === u4 || S4 === d5 ? (s3 && (s3 = false, c3 = m8(l3)), c3) : p5._pclose(S4), "pi"), p5._pgl_set_pclose_fn(a2);
      {
        let S4 = e.Module.stringToUTF8OnStack(Ce2), y6 = e.Module.stringToUTF8OnStack("r");
        e.Module._pgl_freopen(S4, y6, 0);
        let E4 = e.Module.stringToUTF8OnStack(Re2), X2 = e.Module.stringToUTF8OnStack("w");
        e.Module._pgl_freopen(E4, X2, 1);
      }
      {
        let S4 = p5.stringToUTF8OnStack(Re2), y6 = p5.stringToUTF8OnStack("r");
        u4 = p5._fopen(S4, y6);
        let E4 = p5.stringToUTF8OnStack(Ce2), X2 = p5.stringToUTF8OnStack("w");
        d5 = p5._fopen(E4, X2);
      }
    };
  }] });
  return z3(r3, "calling initdb.main with", t2), { exitCode: g7.callMain(t2), stderr: f3, stdout: _3, dataFolder: L3 };
}
function He2(e) {
  let r3 = [], t2 = ie2(e);
  for (let n3 = 0; n3 < t2.length; n3++) {
    let o4 = t2[n3];
    if (typeof o4 == "object" && "op" in o4) break;
    typeof o4 == "string" && r3.push(o4);
  }
  return r3;
}
async function pt2({ pg: e, debug: r3, args: t2, wasmModule: n3 }) {
  return await Ur({ pg: e, debug: r3, args: ["--allow-group-access", "--encoding", "UTF8", "--locale=C.UTF-8", "--locale-provider=libc", "--auth=trust", ...t2 ?? []], wasmModule: n3 });
}
var B2, j3, ee2, Fe2, he2, Ae2, O2, pr, Te2, Pe2, De2, ke2, Me2, br, Tr, Pr, Oe2, Ne2, oe2, U3, kr, Mr, R3, L3, Cr, Hr, mt2, Re2, Ce2, Ue2, Le2, Ie2, Lr;
var init_chunk_7UUTIDJI = __esm({
  "node_modules/@electric-sql/pglite/dist/chunk-7UUTIDJI.js"() {
    init_chunk_I3XONW5N();
    init_chunk_QYLHZBC4();
    B2 = D((Ir, b4) => {
      "use strict";
      u();
      var se2 = 9007199254740991, le3 = /* @__PURE__ */ (function(e) {
        return e;
      })();
      function ze2(e) {
        return e === le3;
      }
      function ce3(e) {
        return typeof e == "string" || Object.prototype.toString.call(e) == "[object String]";
      }
      function Be3(e) {
        return Object.prototype.toString.call(e) == "[object Date]";
      }
      function G3(e) {
        return e !== null && typeof e == "object";
      }
      function W5(e) {
        return typeof e == "function";
      }
      function je3(e) {
        return typeof e == "number" && e > -1 && e % 1 == 0 && e <= se2;
      }
      function Ye3(e) {
        return Object.prototype.toString.call(e) == "[object Array]";
      }
      function ue3(e) {
        return G3(e) && !W5(e) && je3(e.length);
      }
      function $5(e) {
        return Object.prototype.toString.call(e) == "[object ArrayBuffer]";
      }
      function Ge3(e, r3) {
        return Array.prototype.map.call(e, r3);
      }
      function We3(e, r3) {
        var t2 = le3;
        return W5(r3) && Array.prototype.every.call(e, function(n3, o4, i2) {
          var a2 = r3(n3, o4, i2);
          return a2 && (t2 = n3), !a2;
        }), t2;
      }
      function Ke3(e) {
        return Object.assign.apply(null, arguments);
      }
      function de3(e) {
        var r3, t2, n3;
        if (ce3(e)) {
          for (t2 = e.length, n3 = new Uint8Array(t2), r3 = 0; r3 < t2; r3++) n3[r3] = e.charCodeAt(r3) & 255;
          return n3;
        }
        return $5(e) ? new Uint8Array(e) : G3(e) && $5(e.buffer) ? new Uint8Array(e.buffer) : ue3(e) ? new Uint8Array(e) : G3(e) && W5(e.toString) ? de3(e.toString()) : new Uint8Array();
      }
      b4.exports.MAX_SAFE_INTEGER = se2;
      b4.exports.isUndefined = ze2;
      b4.exports.isString = ce3;
      b4.exports.isObject = G3;
      b4.exports.isDateTime = Be3;
      b4.exports.isFunction = W5;
      b4.exports.isArray = Ye3;
      b4.exports.isArrayLike = ue3;
      b4.exports.isArrayBuffer = $5;
      b4.exports.map = Ge3;
      b4.exports.find = We3;
      b4.exports.extend = Ke3;
      b4.exports.toUint8Array = de3;
    });
    j3 = D((zr, _e2) => {
      "use strict";
      u();
      var J4 = "\0";
      _e2.exports = { NULL_CHAR: J4, TMAGIC: "ustar" + J4 + "00", OLDGNU_MAGIC: "ustar  " + J4, REGTYPE: 0, LNKTYPE: 1, SYMTYPE: 2, CHRTYPE: 3, BLKTYPE: 4, DIRTYPE: 5, FIFOTYPE: 6, CONTTYPE: 7, TSUID: parseInt("4000", 8), TSGID: parseInt("2000", 8), TSVTX: parseInt("1000", 8), TUREAD: parseInt("0400", 8), TUWRITE: parseInt("0200", 8), TUEXEC: parseInt("0100", 8), TGREAD: parseInt("0040", 8), TGWRITE: parseInt("0020", 8), TGEXEC: parseInt("0010", 8), TOREAD: parseInt("0004", 8), TOWRITE: parseInt("0002", 8), TOEXEC: parseInt("0001", 8), TPERMALL: parseInt("0777", 8), TPERMMASK: parseInt("0777", 8) };
    });
    ee2 = D((jr, T6) => {
      "use strict";
      u();
      var fe2 = B2(), A4 = j3(), Ve3 = 512, Q4 = A4.TPERMALL, me2 = 0, pe3 = 0, Z3 = [["name", 100, 0, function(e, r3) {
        return Y2(e[r3[0]], r3[1]);
      }, function(e, r3, t2) {
        return H4(e.slice(r3, r3 + t2[1]));
      }], ["mode", 8, 100, function(e, r3) {
        var t2 = e[r3[0]] || Q4;
        return t2 = t2 & A4.TPERMMASK, x7(t2, r3[1], Q4);
      }, function(e, r3, t2) {
        var n3 = D9(e.slice(r3, r3 + t2[1]));
        return n3 &= A4.TPERMMASK, n3;
      }], ["uid", 8, 108, function(e, r3) {
        return x7(e[r3[0]], r3[1], me2);
      }, function(e, r3, t2) {
        return D9(e.slice(r3, r3 + t2[1]));
      }], ["gid", 8, 116, function(e, r3) {
        return x7(e[r3[0]], r3[1], pe3);
      }, function(e, r3, t2) {
        return D9(e.slice(r3, r3 + t2[1]));
      }], ["size", 12, 124, function(e, r3) {
        return x7(e.data.length, r3[1]);
      }, function(e, r3, t2) {
        return D9(e.slice(r3, r3 + t2[1]));
      }], ["modifyTime", 12, 136, function(e, r3) {
        return K4(e[r3[0]], r3[1]);
      }, function(e, r3, t2) {
        return V3(e.slice(r3, r3 + t2[1]));
      }], ["checksum", 8, 148, function(e, r3) {
        return "        ";
      }, function(e, r3, t2) {
        return D9(e.slice(r3, r3 + t2[1]));
      }], ["type", 1, 156, function(e, r3) {
        return "" + (parseInt(e[r3[0]], 10) || 0) % 8;
      }, function(e, r3, t2) {
        return (parseInt(String.fromCharCode(e[r3]), 10) || 0) % 8;
      }], ["linkName", 100, 157, function(e, r3) {
        return "";
      }, function(e, r3, t2) {
        return H4(e.slice(r3, r3 + t2[1]));
      }], ["ustar", 8, 257, function(e, r3) {
        return A4.TMAGIC;
      }, function(e, r3, t2) {
        return qe2(H4(e.slice(r3, r3 + t2[1]), true));
      }, function(e, r3) {
        return e[r3[0]] == A4.TMAGIC || e[r3[0]] == A4.OLDGNU_MAGIC;
      }], ["owner", 32, 265, function(e, r3) {
        return Y2(e[r3[0]], r3[1]);
      }, function(e, r3, t2) {
        return H4(e.slice(r3, r3 + t2[1]));
      }], ["group", 32, 297, function(e, r3) {
        return Y2(e[r3[0]], r3[1]);
      }, function(e, r3, t2) {
        return H4(e.slice(r3, r3 + t2[1]));
      }], ["majorNumber", 8, 329, function(e, r3) {
        return "";
      }, function(e, r3, t2) {
        return D9(e.slice(r3, r3 + t2[1]));
      }], ["minorNumber", 8, 337, function(e, r3) {
        return "";
      }, function(e, r3, t2) {
        return D9(e.slice(r3, r3 + t2[1]));
      }], ["prefix", 131, 345, function(e, r3) {
        return Y2(e[r3[0]], r3[1]);
      }, function(e, r3, t2) {
        return H4(e.slice(r3, r3 + t2[1]));
      }], ["accessTime", 12, 476, function(e, r3) {
        return K4(e[r3[0]], r3[1]);
      }, function(e, r3, t2) {
        return V3(e.slice(r3, r3 + t2[1]));
      }], ["createTime", 12, 488, function(e, r3) {
        return K4(e[r3[0]], r3[1]);
      }, function(e, r3, t2) {
        return V3(e.slice(r3, r3 + t2[1]));
      }]], Se2 = (function(e) {
        var r3 = e[e.length - 1];
        return r3[2] + r3[1];
      })(Z3);
      function qe2(e) {
        if (e.length == 8) {
          var r3 = e.split("");
          if (r3[5] == A4.NULL_CHAR) return (r3[6] == " " || r3[6] == A4.NULL_CHAR) && (r3[6] = "0"), (r3[7] == " " || r3[7] == A4.NULL_CHAR) && (r3[7] = "0"), r3 = r3.join(""), r3 == A4.TMAGIC ? r3 : e;
          if (r3[7] == A4.NULL_CHAR) return r3[5] == A4.NULL_CHAR && (r3[5] = " "), r3[6] == A4.NULL_CHAR && (r3[6] = " "), r3 == A4.OLDGNU_MAGIC ? r3 : e;
        }
        return e;
      }
      function Y2(e, r3) {
        return r3 -= 1, fe2.isUndefined(e) && (e = ""), e = ("" + e).substr(0, r3), e + A4.NULL_CHAR;
      }
      function x7(e, r3, t2) {
        for (t2 = parseInt(t2) || 0, r3 -= 1, e = (parseInt(e) || t2).toString(8).substr(-r3, r3); e.length < r3; ) e = "0" + e;
        return e + A4.NULL_CHAR;
      }
      function K4(e, r3) {
        if (fe2.isDateTime(e)) e = Math.floor(1 * e / 1e3);
        else if (e = parseInt(e, 10), isFinite(e)) {
          if (e <= 0) return "";
        } else e = Math.floor(1 * /* @__PURE__ */ new Date() / 1e3);
        return x7(e, r3, 0);
      }
      function H4(e, r3) {
        var t2 = String.fromCharCode.apply(null, e);
        if (r3) return t2;
        var n3 = t2.indexOf(A4.NULL_CHAR);
        return n3 >= 0 ? t2.substr(0, n3) : t2;
      }
      function D9(e) {
        var r3 = String.fromCharCode.apply(null, e);
        return parseInt(r3.replace(/^0+$/g, ""), 8) || 0;
      }
      function V3(e) {
        return e.length == 0 || e[0] == 0 ? null : new Date(1e3 * D9(e));
      }
      function Xe3(e, r3, t2) {
        var n3 = parseInt(r3, 10) || 0, o4 = Math.min(n3 + Se2, e.length), i2 = 0, a2 = 0, s3 = 0;
        t2 && Z3.every(function(d5) {
          return d5[0] == "checksum" ? (a2 = n3 + d5[2], s3 = a2 + d5[1], false) : true;
        });
        for (var l3 = 32, c3 = n3; c3 < o4; c3++) {
          var u4 = c3 >= a2 && c3 < s3 ? l3 : e[c3];
          i2 = (i2 + u4) % 262144;
        }
        return i2;
      }
      T6.exports.recordSize = Ve3;
      T6.exports.defaultFileMode = Q4;
      T6.exports.defaultUid = me2;
      T6.exports.defaultGid = pe3;
      T6.exports.posixHeader = Z3;
      T6.exports.effectiveHeaderSize = Se2;
      T6.exports.calculateChecksum = Xe3;
      T6.exports.formatTarString = Y2;
      T6.exports.formatTarNumber = x7;
      T6.exports.formatTarDateTime = K4;
      T6.exports.parseTarString = H4;
      T6.exports.parseTarNumber = D9;
      T6.exports.parseTarDateTime = V3;
    });
    Fe2 = D((Gr, Ee3) => {
      "use strict";
      u();
      var $e3 = j3(), q3 = B2(), C4 = ee2();
      function ve3(e) {
        return C4.recordSize;
      }
      function ge3(e) {
        return Math.ceil(e.data.length / C4.recordSize) * C4.recordSize;
      }
      function Je3(e) {
        var r3 = 0;
        return e.forEach(function(t2) {
          r3 += ve3(t2) + ge3(t2);
        }), r3 += C4.recordSize * 2, new Uint8Array(r3);
      }
      function Qe3(e, r3, t2) {
        t2 = parseInt(t2) || 0;
        var n3 = t2;
        C4.posixHeader.forEach(function(l3) {
          for (var c3 = l3[3](r3, l3), u4 = c3.length, d5 = 0; d5 < u4; d5 += 1) e[n3 + d5] = c3.charCodeAt(d5) & 255;
          n3 += l3[1];
        });
        var o4 = q3.find(C4.posixHeader, function(l3) {
          return l3[0] == "checksum";
        });
        if (o4) {
          var i2 = C4.calculateChecksum(e, t2, true), a2 = C4.formatTarNumber(i2, o4[1] - 2) + $e3.NULL_CHAR + " ";
          n3 = t2 + o4[2];
          for (var s3 = 0; s3 < a2.length; s3 += 1) e[n3] = a2.charCodeAt(s3) & 255, n3++;
        }
        return t2 + ve3(r3);
      }
      function Ze3(e, r3, t2) {
        return t2 = parseInt(t2, 10) || 0, e.set(r3.data, t2), t2 + ge3(r3);
      }
      function er(e) {
        e = q3.map(e, function(n3) {
          return q3.extend({}, n3, { data: q3.toUint8Array(n3.data) });
        });
        var r3 = Je3(e), t2 = 0;
        return e.forEach(function(n3) {
          t2 = Qe3(r3, n3, t2), t2 = Ze3(r3, n3, t2);
        }), r3;
      }
      Ee3.exports.tar = er;
    });
    he2 = D((Kr, ye2) => {
      "use strict";
      u();
      var rr = j3(), te3 = B2(), N5 = ee2(), tr = { extractData: true, checkHeader: true, checkChecksum: true, checkFileSize: true }, nr = { size: true, checksum: true, ustar: true }, re2 = { unexpectedEndOfFile: "Unexpected end of file.", fileCorrupted: "File is corrupted.", checksumCheckFailed: "Checksum check failed." };
      function or(e) {
        return N5.recordSize;
      }
      function ir(e) {
        return Math.ceil(e / N5.recordSize) * N5.recordSize;
      }
      function ar(e, r3) {
        for (var t2 = r3, n3 = Math.min(e.length, r3 + N5.recordSize * 2), o4 = t2; o4 < n3; o4++) if (e[o4] != 0) return false;
        return true;
      }
      function sr(e, r3, t2) {
        if (e.length - r3 < N5.recordSize) {
          if (t2.checkFileSize) throw new Error(re2.unexpectedEndOfFile);
          return null;
        }
        r3 = parseInt(r3) || 0;
        var n3 = {}, o4 = r3;
        if (N5.posixHeader.forEach(function(s3) {
          n3[s3[0]] = s3[4](e, o4, s3), o4 += s3[1];
        }), n3.type != 0 && (n3.size = 0), t2.checkHeader && N5.posixHeader.forEach(function(s3) {
          if (te3.isFunction(s3[5]) && !s3[5](n3, s3)) {
            var l3 = new Error(re2.fileCorrupted);
            throw l3.data = { offset: r3 + s3[2], field: s3[0] }, l3;
          }
        }), t2.checkChecksum) {
          var i2 = N5.calculateChecksum(e, r3, true);
          if (i2 != n3.checksum) {
            var a2 = new Error(re2.checksumCheckFailed);
            throw a2.data = { offset: r3, header: n3, checksum: i2 }, a2;
          }
        }
        return n3;
      }
      function lr(e, r3, t2, n3) {
        return n3.extractData ? t2.size <= 0 ? new Uint8Array() : e.slice(r3, r3 + t2.size) : null;
      }
      function cr(e, r3) {
        var t2 = {};
        return N5.posixHeader.forEach(function(n3) {
          var o4 = n3[0];
          nr[o4] || (t2[o4] = e[o4]);
        }), t2.isOldGNUFormat = e.ustar == rr.OLDGNU_MAGIC, r3 && (t2.data = r3), t2;
      }
      function ur(e, r3) {
        r3 = te3.extend({}, tr, r3);
        for (var t2 = [], n3 = 0, o4 = e.length; o4 - n3 >= N5.recordSize; ) {
          e = te3.toUint8Array(e);
          var i2 = sr(e, n3, r3);
          if (!i2) break;
          n3 += or(i2);
          var a2 = lr(e, n3, i2, r3);
          if (t2.push(cr(i2, a2)), n3 += ir(i2.size), ar(e, n3)) break;
        }
        return t2;
      }
      ye2.exports.untar = ur;
    });
    Ae2 = D((qr, we3) => {
      "use strict";
      u();
      var dr = B2(), _r = j3(), fr = Fe2(), mr = he2();
      dr.extend(we3.exports, fr, mr, _r);
    });
    u();
    u();
    O2 = L(Ae2(), 1);
    pr = ["application/x-gtar", "application/x-tar+gzip", "application/x-gzip", "application/gzip"];
    u();
    u();
    u();
    Te2 = Ar;
    Pe2 = Te2;
    u();
    De2 = "(?:" + ["\\|\\|", "\\&\\&", ";;", "\\|\\&", "\\<\\(", "\\<\\<\\<", ">>", ">\\&", "<\\&", "[&;()|<>]"].join("|") + ")";
    ke2 = new RegExp("^" + De2 + "$");
    Me2 = "|&;()<> \\t";
    br = '"((\\\\"|[^"])*?)"';
    Tr = "'((\\\\'|[^'])*?)'";
    Pr = /^#$/;
    Oe2 = "'";
    Ne2 = '"';
    oe2 = "$";
    U3 = "";
    kr = 4294967296;
    for (let e = 0; e < 4; e++) U3 += (kr * Math.random()).toString(16);
    Mr = new RegExp("^" + U3);
    R3 = "/pglite";
    L3 = R3 + "/data";
    Cr = R3 + "/icu";
    Hr = R3 + "/bin/initdb";
    mt2 = R3 + "/bin/postgres";
    Re2 = R3 + "/pgstdout";
    Ce2 = R3 + "/pgstdin";
    Ue2 = class {
      constructor(r3) {
        this.dataDir = r3;
      }
      async init(r3, t2) {
        return this.pg = r3, { emscriptenOpts: t2 };
      }
      async syncToFs(r3) {
      }
      async initialSyncFs() {
      }
      async closeFs() {
      }
      async dumpTar(r3, t2) {
        return ne2(this.pg.Module.FS, L3, r3, t2);
      }
    };
    Le2 = class {
      constructor(r3, { debug: t2 = false } = {}) {
        this.dataDir = r3, this.debug = t2;
      }
      async syncToFs(r3) {
      }
      async initialSyncFs() {
      }
      async closeFs() {
      }
      async dumpTar(r3, t2) {
        return ne2(this.pg.Module.FS, L3, r3, t2);
      }
      async init(r3, t2) {
        return this.pg = r3, { emscriptenOpts: { ...t2, preRun: [...t2.preRun || [], (o4) => {
          let i2 = Lr(o4, this);
          o4.FS.mkdirTree(L3), o4.FS.mount(i2, {}, L3);
        }] } };
      }
    };
    Ie2 = { EBADF: 8, EBADFD: 127, EEXIST: 20, EINVAL: 28, EISDIR: 31, ENODEV: 43, ENOENT: 44, ENOTDIR: 54, ENOTEMPTY: 55 };
    Lr = (e, r3) => {
      let t2 = e.FS, n3 = r3.debug ? console.log : null, o4 = { tryFSOperation(i2) {
        try {
          return i2();
        } catch (a2) {
          throw a2.code ? a2.code === "UNKNOWN" ? new t2.ErrnoError(Ie2.EINVAL) : new t2.ErrnoError(a2.code) : a2;
        }
      }, mount(i2) {
        return o4.createNode(null, "/", 16895, 0);
      }, syncfs(i2, a2, s3) {
      }, createNode(i2, a2, s3, l3) {
        if (!t2.isDir(s3) && !t2.isFile(s3)) throw new t2.ErrnoError(28);
        let c3 = t2.createNode(i2, a2, s3);
        return c3.node_ops = o4.node_ops, c3.stream_ops = o4.stream_ops, c3;
      }, getMode: function(i2) {
        return n3?.("getMode", i2), o4.tryFSOperation(() => r3.lstat(i2).mode);
      }, realPath: function(i2) {
        let a2 = [];
        for (; i2.parent !== i2; ) a2.push(i2.name), i2 = i2.parent;
        return a2.push(i2.mount.opts.root), a2.reverse(), a2.join("/");
      }, node_ops: { getattr(i2) {
        n3?.("getattr", o4.realPath(i2));
        let a2 = o4.realPath(i2);
        return o4.tryFSOperation(() => {
          let s3 = r3.lstat(a2);
          return { ...s3, dev: 0, ino: i2.id, nlink: 1, rdev: i2.rdev, atime: new Date(s3.atime), mtime: new Date(s3.mtime), ctime: new Date(s3.ctime) };
        });
      }, setattr(i2, a2) {
        n3?.("setattr", o4.realPath(i2), a2);
        let s3 = o4.realPath(i2);
        o4.tryFSOperation(() => {
          if (a2.mode !== void 0 && r3.chmod(s3, a2.mode), a2.size !== void 0 && r3.truncate(s3, a2.size), a2.timestamp !== void 0 && r3.utimes(s3, a2.timestamp, a2.timestamp), a2.atime || a2.mtime) {
            let l3 = new Date(a2.atime || a2.mtime).getTime(), c3 = new Date(a2.mtime || a2.atime).getTime();
            r3.utimes(s3, l3, c3);
          }
          a2.size !== void 0 && r3.truncate(s3, a2.size);
        });
      }, lookup(i2, a2) {
        n3?.("lookup", o4.realPath(i2), a2);
        let s3 = [o4.realPath(i2), a2].join("/"), l3 = o4.getMode(s3);
        return o4.createNode(i2, a2, l3);
      }, mknod(i2, a2, s3, l3) {
        n3?.("mknod", o4.realPath(i2), a2, s3, l3);
        let c3 = o4.createNode(i2, a2, s3, l3), u4 = o4.realPath(c3);
        return o4.tryFSOperation(() => (t2.isDir(c3.mode) ? r3.mkdir(u4, { mode: s3 }) : r3.writeFile(u4, "", { mode: s3 }), c3));
      }, rename(i2, a2, s3) {
        n3?.("rename", o4.realPath(i2), o4.realPath(a2), s3);
        let l3 = o4.realPath(i2), c3 = [o4.realPath(a2), s3].join("/");
        o4.tryFSOperation(() => {
          r3.rename(l3, c3);
        }), i2.name = s3;
      }, unlink(i2, a2) {
        n3?.("unlink", o4.realPath(i2), a2);
        let s3 = [o4.realPath(i2), a2].join("/");
        try {
          r3.unlink(s3);
        } catch {
        }
      }, rmdir(i2, a2) {
        n3?.("rmdir", o4.realPath(i2), a2);
        let s3 = [o4.realPath(i2), a2].join("/");
        return o4.tryFSOperation(() => {
          r3.rmdir(s3);
        });
      }, readdir(i2) {
        n3?.("readdir", o4.realPath(i2));
        let a2 = o4.realPath(i2);
        return o4.tryFSOperation(() => r3.readdir(a2));
      }, symlink(i2, a2, s3) {
        throw n3?.("symlink", o4.realPath(i2), a2, s3), new t2.ErrnoError(63);
      }, readlink(i2) {
        throw n3?.("readlink", o4.realPath(i2)), new t2.ErrnoError(63);
      } }, stream_ops: { open(i2) {
        n3?.("open stream", o4.realPath(i2.node));
        let a2 = o4.realPath(i2.node);
        return o4.tryFSOperation(() => {
          t2.isFile(i2.node.mode) && (i2.shared.refcount = 1, i2.nfd = r3.open(a2));
        });
      }, close(i2) {
        return n3?.("close stream", o4.realPath(i2.node)), o4.tryFSOperation(() => {
          t2.isFile(i2.node.mode) && i2.nfd && --i2.shared.refcount === 0 && r3.close(i2.nfd);
        });
      }, dup(i2) {
        n3?.("dup stream", o4.realPath(i2.node)), i2.shared.refcount++;
      }, read(i2, a2, s3, l3, c3) {
        return n3?.("read stream", o4.realPath(i2.node), s3, l3, c3), l3 === 0 ? 0 : o4.tryFSOperation(() => r3.read(i2.nfd, a2, s3, l3, c3));
      }, write(i2, a2, s3, l3, c3) {
        return n3?.("write stream", o4.realPath(i2.node), s3, l3, c3), o4.tryFSOperation(() => r3.write(i2.nfd, a2.buffer, s3, l3, c3));
      }, llseek(i2, a2, s3) {
        n3?.("llseek stream", o4.realPath(i2.node), a2, s3);
        let l3 = a2;
        if (s3 === 1 ? l3 += i2.position : s3 === 2 && t2.isFile(i2.node.mode) && o4.tryFSOperation(() => {
          let c3 = r3.fstat(i2.nfd);
          l3 += c3.size;
        }), l3 < 0) throw new t2.ErrnoError(28);
        return l3;
      }, mmap(i2, a2, s3, l3, c3) {
        if (n3?.("mmap stream", o4.realPath(i2.node), a2, s3, l3, c3), !t2.isFile(i2.node.mode)) throw new t2.ErrnoError(Ie2.ENODEV);
        let u4 = e.mmapAlloc(a2);
        return o4.stream_ops.read(i2, e.HEAPU8, u4, a2, s3), { ptr: u4, allocated: true };
      }, msync(i2, a2, s3, l3, c3) {
        return n3?.("msync stream", o4.realPath(i2.node), s3, l3, c3), o4.stream_ops.write(i2, a2, 0, l3, s3), 0;
      } } };
      return o4;
    };
  }
});

// (disabled):stream
var require_stream = __commonJS({
  "(disabled):stream"() {
  }
});

// (disabled):stream/promises
var require_promises2 = __commonJS({
  "(disabled):stream/promises"() {
  }
});

// node_modules/@electric-sql/pglite/dist/fs/nodefs.js
var nodefs_exports = {};
__export(nodefs_exports, {
  NodeFS: () => m4
});
var o3, r, m4;
var init_nodefs = __esm({
  "node_modules/@electric-sql/pglite/dist/fs/nodefs.js"() {
    init_chunk_7UUTIDJI();
    init_chunk_I3XONW5N();
    init_chunk_QYLHZBC4();
    o3 = __toESM(require_leer(), 1);
    r = __toESM(require_leer(), 1);
    u();
    m4 = class extends Ue2 {
      constructor(t2) {
        super(t2), this.rootDir = r.resolve(t2), o3.existsSync(r.join(this.rootDir)) || o3.mkdirSync(this.rootDir);
      }
      async init(t2, e) {
        return this.pg = t2, { emscriptenOpts: { ...e, preRun: [...e.preRun || [], (s3) => {
          let c3 = s3.NODEFS;
          s3.FS.mkdirTree(L3), s3.FS.mount(c3, { root: this.rootDir }, L3);
        }] } };
      }
      async closeFs() {
        this.pg.Module.FS.quit();
      }
    };
  }
});

// node_modules/@electric-sql/pglite/dist/fs/opfs-ahp.js
var opfs_ahp_exports = {};
__export(opfs_ahp_exports, {
  OpfsAhpFS: () => z4
});
var U4, $2, M2, I, k3, N2, H2, y3, f2, x3, F4, P4, S3, r2, L4, D5, E, w3, m5, A2, C, T4, z4, d3;
var init_opfs_ahp = __esm({
  "node_modules/@electric-sql/pglite/dist/fs/opfs-ahp.js"() {
    init_chunk_7UUTIDJI();
    init_chunk_I3XONW5N();
    init_chunk_QYLHZBC4();
    u();
    U4 = "state.txt";
    $2 = "data";
    M2 = { DIR: 16384, FILE: 32768 };
    z4 = class extends Le2 {
      constructor(e, { initialPoolSize: t2 = 1e3, maintainedPoolSize: s3 = 100, debug: i2 = false } = {}) {
        super(e, { debug: i2 });
        R(this, r2);
        R(this, I);
        R(this, k3);
        R(this, N2);
        R(this, H2);
        R(this, y3);
        R(this, f2, /* @__PURE__ */ new Map());
        R(this, x3, 0);
        R(this, F4, /* @__PURE__ */ new Map());
        R(this, P4, /* @__PURE__ */ new Map());
        this.lastCheckpoint = 0;
        this.checkpointInterval = 1e3 * 60;
        this.poolCounter = 0;
        R(this, S3, /* @__PURE__ */ new Set());
        this.initialPoolSize = t2, this.maintainedPoolSize = s3;
      }
      async init(e, t2) {
        return await T(this, r2, L4).call(this), super.init(e, t2);
      }
      async syncToFs(e = false) {
        await this.maybeCheckpointState(), await this.maintainPool(), e || this.flush();
      }
      async closeFs() {
        for (let e of h(this, f2).values()) e.sh.close();
        h(this, y3).flush(), h(this, y3).close(), this.pg.Module.FS.quit();
      }
      async maintainPool(e) {
        e = e || this.maintainedPoolSize;
        let t2 = e - this.state.pool.length, s3 = [];
        for (let i2 = 0; i2 < t2; i2++) s3.push(new Promise(async (a2) => {
          ++this.poolCounter;
          let c3 = `${(Date.now() - 1704063600).toString(16).padStart(8, "0")}-${this.poolCounter.toString(16).padStart(8, "0")}`, h4 = await h(this, N2).getFileHandle(c3, { create: true }), p5 = await h4.createSyncAccessHandle();
          h(this, f2).set(c3, { fh: h4, sh: p5 }), T(this, r2, E).call(this, { opp: "createPoolFile", args: [c3] }), this.state.pool.push(c3), a2();
        }));
        for (let i2 = 0; i2 > t2; i2--) s3.push(new Promise(async (a2) => {
          let c3 = this.state.pool.pop();
          T(this, r2, E).call(this, { opp: "deletePoolFile", args: [c3] });
          let h4 = h(this, f2).get(c3);
          h4?.sh?.close(), await h(this, N2).removeEntry(h4.fh.name), h(this, f2).delete(c3), a2();
        }));
        await Promise.all(s3);
      }
      _createPoolFileState(e) {
        this.state.pool.push(e);
      }
      _deletePoolFileState(e) {
        let t2 = this.state.pool.indexOf(e);
        t2 > -1 && this.state.pool.splice(t2, 1);
      }
      async maybeCheckpointState() {
        Date.now() - this.lastCheckpoint > this.checkpointInterval && await this.checkpointState();
      }
      async checkpointState() {
        let e = new TextEncoder().encode(JSON.stringify(this.state));
        h(this, y3).truncate(0), h(this, y3).write(e, { at: 0 }), h(this, y3).flush(), this.lastCheckpoint = Date.now();
      }
      flush() {
        for (let e of h(this, S3)) try {
          e.flush();
        } catch {
        }
        h(this, S3).clear();
      }
      chmod(e, t2) {
        T(this, r2, D5).call(this, { opp: "chmod", args: [e, t2] }, () => {
          this._chmodState(e, t2);
        });
      }
      _chmodState(e, t2) {
        let s3 = T(this, r2, m5).call(this, e);
        s3.mode = t2;
      }
      close(e) {
        let t2 = T(this, r2, A2).call(this, e);
        h(this, F4).delete(e), h(this, P4).delete(t2);
      }
      fstat(e) {
        let t2 = T(this, r2, A2).call(this, e);
        return this.lstat(t2);
      }
      lstat(e) {
        let t2 = T(this, r2, m5).call(this, e), s3 = t2.type === "file" ? h(this, f2).get(t2.backingFilename).sh.getSize() : 0, i2 = 4096;
        return { dev: 0, ino: 0, mode: t2.mode, nlink: 1, uid: 0, gid: 0, rdev: 0, size: s3, blksize: i2, blocks: Math.ceil(s3 / i2), atime: t2.lastModified, mtime: t2.lastModified, ctime: t2.lastModified };
      }
      mkdir(e, t2) {
        T(this, r2, D5).call(this, { opp: "mkdir", args: [e, t2] }, () => {
          this._mkdirState(e, t2);
        });
      }
      _mkdirState(e, t2) {
        let s3 = T(this, r2, w3).call(this, e), i2 = s3.pop(), a2 = [], c3 = this.state.root;
        for (let p5 of s3) {
          if (a2.push(e), !Object.prototype.hasOwnProperty.call(c3.children, p5)) if (t2?.recursive) this.mkdir(a2.join("/"));
          else throw new d3("ENOENT", "No such file or directory");
          if (c3.children[p5].type !== "directory") throw new d3("ENOTDIR", "Not a directory");
          c3 = c3.children[p5];
        }
        if (Object.prototype.hasOwnProperty.call(c3.children, i2)) throw new d3("EEXIST", "File exists");
        let h4 = { type: "directory", lastModified: Date.now(), mode: t2?.mode || M2.DIR, children: {} };
        c3.children[i2] = h4;
      }
      open(e, t2, s3) {
        if (T(this, r2, m5).call(this, e).type !== "file") throw new d3("EISDIR", "Is a directory");
        let a2 = T(this, r2, C).call(this);
        return h(this, F4).set(a2, e), h(this, P4).set(e, a2), a2;
      }
      readdir(e) {
        let t2 = T(this, r2, m5).call(this, e);
        if (t2.type !== "directory") throw new d3("ENOTDIR", "Not a directory");
        return Object.keys(t2.children);
      }
      read(e, t2, s3, i2, a2) {
        let c3 = T(this, r2, A2).call(this, e), h4 = T(this, r2, m5).call(this, c3);
        if (h4.type !== "file") throw new d3("EISDIR", "Is a directory");
        return h(this, f2).get(h4.backingFilename).sh.read(new Uint8Array(t2.buffer, s3, i2), { at: a2 });
      }
      rename(e, t2) {
        T(this, r2, D5).call(this, { opp: "rename", args: [e, t2] }, () => {
          this._renameState(e, t2, true);
        });
      }
      _renameState(e, t2, s3 = false) {
        let i2 = T(this, r2, w3).call(this, e), a2 = i2.pop(), c3 = T(this, r2, m5).call(this, i2.join("/"));
        if (!Object.prototype.hasOwnProperty.call(c3.children, a2)) throw new d3("ENOENT", "No such file or directory");
        let h4 = T(this, r2, w3).call(this, t2), p5 = h4.pop(), l3 = T(this, r2, m5).call(this, h4.join("/"));
        if (s3 && Object.prototype.hasOwnProperty.call(l3.children, p5)) {
          let u4 = l3.children[p5];
          h(this, f2).get(u4.backingFilename).sh.truncate(0), this.state.pool.push(u4.backingFilename);
        }
        l3.children[p5] = c3.children[a2], delete c3.children[a2];
      }
      rmdir(e) {
        T(this, r2, D5).call(this, { opp: "rmdir", args: [e] }, () => {
          this._rmdirState(e);
        });
      }
      _rmdirState(e) {
        let t2 = T(this, r2, w3).call(this, e), s3 = t2.pop(), i2 = T(this, r2, m5).call(this, t2.join("/"));
        if (!Object.prototype.hasOwnProperty.call(i2.children, s3)) throw new d3("ENOENT", "No such file or directory");
        let a2 = i2.children[s3];
        if (a2.type !== "directory") throw new d3("ENOTDIR", "Not a directory");
        if (Object.keys(a2.children).length > 0) throw new d3("ENOTEMPTY", "Directory not empty");
        delete i2.children[s3];
      }
      truncate(e, t2 = 0) {
        let s3 = T(this, r2, m5).call(this, e);
        if (s3.type !== "file") throw new d3("EISDIR", "Is a directory");
        let i2 = h(this, f2).get(s3.backingFilename)?.sh;
        if (!i2) throw new d3("ENOENT", "No such file or directory");
        i2.truncate(t2), h(this, S3).add(i2);
      }
      unlink(e) {
        T(this, r2, D5).call(this, { opp: "unlink", args: [e] }, () => {
          this._unlinkState(e, true);
        });
      }
      _unlinkState(e, t2 = false) {
        let s3 = T(this, r2, w3).call(this, e), i2 = s3.pop(), a2 = T(this, r2, m5).call(this, s3.join("/"));
        if (!Object.prototype.hasOwnProperty.call(a2.children, i2)) throw new d3("ENOENT", "No such file or directory");
        let c3 = a2.children[i2];
        if (c3.type !== "file") throw new d3("EISDIR", "Is a directory");
        if (delete a2.children[i2], t2) {
          let h4 = h(this, f2).get(c3.backingFilename).sh;
          h4?.truncate(0), h(this, S3).add(h4), h(this, P4).has(e) && (h(this, F4).delete(h(this, P4).get(e)), h(this, P4).delete(e));
        }
        this.state.pool.push(c3.backingFilename);
      }
      utimes(e, t2, s3) {
        T(this, r2, D5).call(this, { opp: "utimes", args: [e, t2, s3] }, () => {
          this._utimesState(e, t2, s3);
        });
      }
      _utimesState(e, t2, s3) {
        let i2 = T(this, r2, m5).call(this, e);
        i2.lastModified = s3;
      }
      writeFile(e, t2, s3) {
        let i2 = T(this, r2, w3).call(this, e), a2 = i2.pop(), c3 = T(this, r2, m5).call(this, i2.join("/"));
        if (Object.prototype.hasOwnProperty.call(c3.children, a2)) {
          let l3 = c3.children[a2];
          l3.lastModified = Date.now(), T(this, r2, E).call(this, { opp: "setLastModified", args: [e, l3.lastModified] });
        } else {
          if (this.state.pool.length === 0) throw new Error("No more file handles available in the pool");
          let l3 = { type: "file", lastModified: Date.now(), mode: s3?.mode || M2.FILE, backingFilename: this.state.pool.pop() };
          c3.children[a2] = l3, T(this, r2, E).call(this, { opp: "createFileNode", args: [e, l3] });
        }
        let h4 = c3.children[a2], p5 = h(this, f2).get(h4.backingFilename).sh;
        t2.length > 0 && (p5.write(typeof t2 == "string" ? new TextEncoder().encode(t2) : new Uint8Array(t2), { at: 0 }), e.startsWith("/pg_wal") && h(this, S3).add(p5));
      }
      _createFileNodeState(e, t2) {
        let s3 = T(this, r2, w3).call(this, e), i2 = s3.pop(), a2 = T(this, r2, m5).call(this, s3.join("/"));
        a2.children[i2] = t2;
        let c3 = this.state.pool.indexOf(t2.backingFilename);
        return c3 > -1 && this.state.pool.splice(c3, 1), t2;
      }
      _setLastModifiedState(e, t2) {
        let s3 = T(this, r2, m5).call(this, e);
        s3.lastModified = t2;
      }
      write(e, t2, s3, i2, a2) {
        let c3 = T(this, r2, A2).call(this, e), h4 = T(this, r2, m5).call(this, c3);
        if (h4.type !== "file") throw new d3("EISDIR", "Is a directory");
        let p5 = h(this, f2).get(h4.backingFilename)?.sh;
        if (!p5) throw new d3("EBADF", "Bad file descriptor");
        let l3 = p5.write(new Uint8Array(t2, s3, i2), { at: a2 });
        return c3.startsWith("/pg_wal") && h(this, S3).add(p5), l3;
      }
    };
    I = /* @__PURE__ */ new WeakMap(), k3 = /* @__PURE__ */ new WeakMap(), N2 = /* @__PURE__ */ new WeakMap(), H2 = /* @__PURE__ */ new WeakMap(), y3 = /* @__PURE__ */ new WeakMap(), f2 = /* @__PURE__ */ new WeakMap(), x3 = /* @__PURE__ */ new WeakMap(), F4 = /* @__PURE__ */ new WeakMap(), P4 = /* @__PURE__ */ new WeakMap(), S3 = /* @__PURE__ */ new WeakMap(), r2 = /* @__PURE__ */ new WeakSet(), L4 = async function() {
      x(this, I, await navigator.storage.getDirectory()), x(this, k3, await T(this, r2, T4).call(this, this.dataDir, { create: true })), x(this, N2, await T(this, r2, T4).call(this, $2, { from: h(this, k3), create: true })), x(this, H2, await h(this, k3).getFileHandle(U4, { create: true })), x(this, y3, await h(this, H2).createSyncAccessHandle());
      let e = new ArrayBuffer(h(this, y3).getSize());
      h(this, y3).read(e, { at: 0 });
      let t2, s3 = new TextDecoder().decode(e).split(`
`), i2 = false;
      try {
        t2 = JSON.parse(s3[0]);
      } catch {
        t2 = { root: { type: "directory", lastModified: Date.now(), mode: M2.DIR, children: {} }, pool: [] }, h(this, y3).truncate(0), h(this, y3).write(new TextEncoder().encode(JSON.stringify(t2)), { at: 0 }), i2 = true;
      }
      this.state = t2;
      let a2 = s3.slice(1).filter(Boolean).map((l3) => JSON.parse(l3));
      for (let l3 of a2) {
        let u4 = `_${l3.opp}State`;
        if (typeof this[u4] == "function") try {
          this[u4].bind(this)(...l3.args);
        } catch (b4) {
          console.warn("Error applying OPFS AHP WAL entry", l3, b4);
        }
      }
      let c3 = [], h4 = async (l3) => {
        if (l3.type === "file") try {
          let u4 = await h(this, N2).getFileHandle(l3.backingFilename), b4 = await u4.createSyncAccessHandle();
          h(this, f2).set(l3.backingFilename, { sh: b4, fh: u4 });
        } catch (u4) {
          console.error("Error opening file handle for node", l3, u4);
        }
        else for (let u4 of Object.values(l3.children)) c3.push(h4(u4));
      };
      await h4(this.state.root);
      let p5 = [];
      for (let l3 of this.state.pool) p5.push(new Promise(async (u4) => {
        h(this, f2).has(l3) && console.warn("File handle already exists for pool file", l3);
        let b4 = await h(this, N2).getFileHandle(l3), J4 = await b4.createSyncAccessHandle();
        h(this, f2).set(l3, { fh: b4, sh: J4 }), u4();
      }));
      await Promise.all([...c3, ...p5]), await this.maintainPool(i2 ? this.initialPoolSize : this.maintainedPoolSize);
    }, D5 = function(e, t2) {
      let s3 = T(this, r2, E).call(this, e);
      try {
        t2();
      } catch (i2) {
        throw h(this, y3).truncate(s3), i2;
      }
    }, E = function(e) {
      let t2 = JSON.stringify(e), s3 = new TextEncoder().encode(`
${t2}`), i2 = h(this, y3).getSize();
      return h(this, y3).write(s3, { at: i2 }), h(this, S3).add(h(this, y3)), i2;
    }, w3 = function(e) {
      return e.split("/").filter(Boolean);
    }, m5 = function(e, t2) {
      let s3 = T(this, r2, w3).call(this, e), i2 = t2 || this.state.root;
      for (let a2 of s3) {
        if (i2.type !== "directory") throw new d3("ENOTDIR", "Not a directory");
        if (!Object.prototype.hasOwnProperty.call(i2.children, a2)) throw new d3("ENOENT", "No such file or directory");
        i2 = i2.children[a2];
      }
      return i2;
    }, A2 = function(e) {
      let t2 = h(this, F4).get(e);
      if (!t2) throw new d3("EBADF", "Bad file descriptor");
      return t2;
    }, C = function() {
      let e = ++U(this, x3)._;
      for (; h(this, F4).has(e); ) U(this, x3)._++;
      return e;
    }, T4 = async function(e, t2) {
      let s3 = T(this, r2, w3).call(this, e), i2 = t2?.from || h(this, I);
      for (let a2 of s3) i2 = await i2.getDirectoryHandle(a2, { create: t2?.create });
      return i2;
    };
    d3 = class extends Error {
      constructor(v5, e) {
        super(e), typeof v5 == "number" ? this.code = v5 : typeof v5 == "string" && (this.code = Ie2[v5]);
      }
    };
  }
});

// node_modules/@electric-sql/pglite/dist/chunk-YUK7XDDU.js
function R4(S4) {
  let N5 = [...S4].sort((t2, r3) => t2[0] - r3[0]), e = [];
  for (let [t2, r3] of N5) {
    let s3 = e[e.length - 1];
    s3 && t2 <= s3[1] ? s3[1] = Math.max(s3[1], r3) : e.push([t2, r3]);
  }
  return e;
}
function Q2(S4, N5, e) {
  return S4 ? new Uint8Array(S4.subarray ? S4.subarray(N5, e) : S4.slice(N5, e)) : new Uint8Array(e - N5);
}
var K2, A3, F5, g5, m6, y4, E2, v3, n2, J2, H3, j4, z5, B3, T5, x4, D6, q2, I2, L5, U5, w4, C2, $3;
var init_chunk_YUK7XDDU = __esm({
  "node_modules/@electric-sql/pglite/dist/chunk-YUK7XDDU.js"() {
    init_chunk_7UUTIDJI();
    init_chunk_QYLHZBC4();
    u();
    K2 = 1024;
    $3 = class extends Ue2 {
      constructor(e, { debug: t2 = false } = {}) {
        super();
        R(this, n2);
        R(this, A3);
        R(this, F5);
        R(this, g5, true);
        R(this, m6, []);
        R(this, y4, /* @__PURE__ */ new Map());
        R(this, E2, Promise.resolve());
        R(this, v3, false);
        this.backend = e, this.debug = t2;
      }
      async init(e, t2) {
        return this.pg = e, await this.backend.init(), { emscriptenOpts: { ...t2, preRun: [...t2.preRun || [], (s3) => {
          s3.FS.mkdirTree(L3), s3.FS.mount(T(this, n2, J2).call(this, s3), {}, L3);
        }] } };
      }
      async initialSyncFs() {
        let e = this.pg.Module.FS;
        x(this, g5, false);
        try {
          for await (let t2 of this.backend.load()) {
            let r3 = L3 + t2.path;
            t2.kind === "dir" ? e.mkdirTree(r3, 448) : (e.writeFile(r3, t2.data, { mode: 384, canOwn: true }), t2.mtime !== void 0 && e.utime(r3, t2.mtime, t2.mtime));
          }
        } finally {
          x(this, g5, true);
        }
      }
      async syncToFs(e = false) {
        let t2 = h(this, E2).then(() => T(this, n2, q2).call(this, e));
        x(this, E2, t2.catch(() => {
        })), await t2;
      }
      async closeFs() {
        await this.syncToFs(), await this.backend.close(), this.pg.Module.FS.quit();
      }
    };
    A3 = /* @__PURE__ */ new WeakMap(), F5 = /* @__PURE__ */ new WeakMap(), g5 = /* @__PURE__ */ new WeakMap(), m6 = /* @__PURE__ */ new WeakMap(), y4 = /* @__PURE__ */ new WeakMap(), E2 = /* @__PURE__ */ new WeakMap(), v3 = /* @__PURE__ */ new WeakMap(), n2 = /* @__PURE__ */ new WeakSet(), J2 = function(e) {
      let t2 = e.MEMFS;
      return { mount: (r3) => {
        let s3 = t2.mount(r3);
        return h(this, F5) ?? x(this, F5, T(this, n2, H3).call(this, e, t2.ops_table)), T(this, n2, j4).call(this, e, s3), x(this, A3, s3), s3;
      }, syncfs: (r3, s3, u4) => {
        u4(null);
      } };
    }, H3 = function(e, t2) {
      let r3 = e.FS, s3 = t2.dir.node, u4 = t2.file.node, l3 = t2.file.stream, M3 = (i2, h4) => {
        u4.setattr(i2, h4), h4.size !== void 0 && r3.isFile(i2.mode) && T(this, n2, T5).call(this, i2);
      };
      return { dir: { node: { ...s3, setattr: M3, mknod: (i2, h4, d5, c3) => {
        let f3 = s3.mknod(i2, h4, d5, c3);
        return T(this, n2, j4).call(this, e, f3), T(this, n2, D6).call(this, e, f3), f3;
      }, rename: (i2, h4, d5) => {
        let c3 = T(this, n2, w4).call(this, e, i2);
        s3.rename(i2, h4, d5), T(this, n2, x4).call(this, c3), T(this, n2, D6).call(this, e, i2);
      }, unlink: (i2, h4) => {
        s3.unlink(i2, h4), T(this, n2, x4).call(this, T(this, n2, C2).call(this, T(this, n2, w4).call(this, e, i2), h4));
      }, rmdir: (i2, h4) => {
        s3.rmdir(i2, h4), T(this, n2, x4).call(this, T(this, n2, C2).call(this, T(this, n2, w4).call(this, e, i2), h4));
      }, symlink: (i2, h4, d5) => (h(this, g5) && !h(this, v3) && (x(this, v3, true), console.warn("MEMFS frontend: symlinks are not persisted")), s3.symlink(i2, h4, d5)) }, stream: t2.dir.stream }, file: { node: { ...u4, setattr: M3 }, stream: { ...l3, write: (i2, h4, d5, c3, f3, k5) => {
        let _3 = l3.write(i2, h4, d5, c3, f3, k5);
        return T(this, n2, B3).call(this, i2.node, f3, f3 + _3), _3;
      }, msync: (i2, h4, d5, c3, f3) => {
        let k5 = l3.msync(i2, h4, d5, c3, f3);
        return T(this, n2, B3).call(this, i2.node, d5, d5 + c3), k5;
      }, allocate: (i2, h4, d5) => {
        l3.allocate(i2, h4, d5), T(this, n2, T5).call(this, i2.node);
      } } } };
    }, j4 = function(e, t2) {
      let r3 = e.FS;
      r3.isDir(t2.mode) ? (t2.node_ops = h(this, F5).dir.node, t2.stream_ops = h(this, F5).dir.stream) : r3.isFile(t2.mode) && (t2.node_ops = h(this, F5).file.node, t2.stream_ops = h(this, F5).file.stream);
    }, z5 = function(e) {
      let t2 = h(this, y4).get(e);
      return t2 || (t2 = { full: false, resized: false, ranges: [] }, h(this, y4).set(e, t2)), t2;
    }, B3 = function(e, t2, r3) {
      if (!h(this, g5) || r3 <= t2) return;
      let s3 = T(this, n2, z5).call(this, e);
      if (s3.full) return;
      let u4 = s3.ranges, l3 = u4[u4.length - 1];
      l3 && t2 <= l3[1] && r3 >= l3[0] ? (l3[0] = Math.min(l3[0], t2), l3[1] = Math.max(l3[1], r3)) : (u4.push([t2, r3]), u4.length > K2 && (s3.ranges = R4(u4)));
    }, T5 = function(e) {
      h(this, g5) && (T(this, n2, z5).call(this, e).resized = true);
    }, x4 = function(e) {
      h(this, g5) && h(this, m6).push({ op: "remove", path: e });
    }, D6 = function(e, t2) {
      if (!h(this, g5)) return;
      let r3 = e.FS;
      if (r3.isDir(t2.mode)) {
        h(this, m6).push({ op: "mkdir", node: t2 });
        for (let s3 of Object.values(t2.contents)) T(this, n2, D6).call(this, e, s3);
      } else if (r3.isFile(t2.mode)) {
        let s3 = T(this, n2, z5).call(this, t2);
        s3.full = true, s3.ranges = [];
      }
    }, q2 = async function(e) {
      if (h(this, m6).length === 0 && h(this, y4).size === 0) return;
      let t2 = T(this, n2, I2).call(this);
      try {
        await this.backend.apply(t2.changes, { relaxedDurability: e });
      } catch (r3) {
        throw T(this, n2, L5).call(this, t2), r3;
      }
      if (this.debug) {
        let { ops: r3, files: s3 } = t2.changes, u4 = s3.wal.length + s3.data.length + s3.control.length;
        console.log(`MEMFS frontend: flushed ${r3.length} ops, ${u4} files`);
      }
    }, I2 = function() {
      let e = this.pg.Module, t2 = e.FS, r3 = [];
      for (let l3 of h(this, m6)) l3.op === "remove" ? r3.push(l3) : t2.isDir(l3.node.mode) && T(this, n2, U5).call(this, l3.node) && r3.push({ op: "mkdir", path: T(this, n2, w4).call(this, e, l3.node) });
      let s3 = { wal: [], data: [], control: [] };
      for (let [l3, M3] of h(this, y4)) {
        if (!t2.isFile(l3.mode) || !T(this, n2, U5).call(this, l3)) continue;
        let i2 = l3.usedBytes, h4 = M3.full ? [[0, i2]] : R4(M3.ranges), d5 = [];
        for (let [k5, _3] of h4) {
          let W5 = Math.min(_3, i2);
          k5 >= W5 || d5.push({ at: k5, data: Q2(l3.contents, k5, W5) });
        }
        let c3 = T(this, n2, w4).call(this, e, l3);
        (c3.startsWith("/pg_wal/") ? s3.wal : c3 === "/global/pg_control" ? s3.control : s3.data).push({ path: c3, size: i2, full: M3.full, truncate: M3.full || M3.resized, chunks: d5 });
      }
      let u4 = { changes: { ops: r3, files: s3 }, journal: h(this, m6), dirty: h(this, y4) };
      return x(this, m6, []), x(this, y4, /* @__PURE__ */ new Map()), u4;
    }, L5 = function(e) {
      x(this, m6, [...e.journal, ...h(this, m6)]);
      for (let [t2, r3] of e.dirty) {
        let s3 = h(this, y4).get(t2);
        s3 ? (s3.full || (s3.full = r3.full), s3.resized || (s3.resized = r3.resized), s3.ranges = s3.full ? [] : R4([...r3.ranges, ...s3.ranges])) : h(this, y4).set(t2, r3);
      }
    }, U5 = function(e) {
      for (; e.parent !== e; ) {
        if (e.parent.contents?.[e.name] !== e) return false;
        e = e.parent;
      }
      return e === h(this, A3);
    }, w4 = function(e, t2) {
      return e.FS.getPath(t2).slice(L3.length);
    }, C2 = function(e, t2) {
      return `${e}/${t2}`;
    };
  }
});

// node_modules/@electric-sql/pglite/dist/fs/memfs2opfs.js
var memfs2opfs_exports = {};
__export(memfs2opfs_exports, {
  Memfs2OpfsFS: () => D7,
  OpfsBackend: () => p4
});
async function* E3(n3, t2) {
  for await (let [r3, e] of n3.entries()) {
    let s3 = `${t2}/${r3}`;
    if (e.kind === "directory") yield { kind: "dir", path: s3 }, yield* E3(e, s3);
    else {
      let u4 = await e.getFile();
      yield { kind: "file", path: s3, data: new Uint8Array(await u4.arrayBuffer()), mtime: u4.lastModified };
    }
  }
}
function g6(n3) {
  return n3.split("/").filter(Boolean);
}
async function b3(n3, t2, r3) {
  if ("createSyncAccessHandle" in n3) {
    let e = await n3.createSyncAccessHandle();
    try {
      C3(e, t2, r3);
    } finally {
      e.close();
    }
  } else {
    let e = await n3.createWritable({ keepExistingData: !t2.full });
    try {
      t2.truncate && !t2.full && await e.truncate(t2.size);
      for (let s3 of t2.chunks) await e.write({ type: "write", position: s3.at, data: s3.data });
      await e.close();
    } catch (s3) {
      throw await e.abort().catch(() => {
      }), s3;
    }
  }
}
function C3(n3, t2, r3) {
  t2.truncate && n3.truncate(t2.size);
  for (let e of t2.chunks) n3.write(e.data, { at: e.at });
  r3 || n3.flush();
}
function W3(n3) {
  try {
    n3.close();
  } catch {
  }
}
async function k4(n3, t2, r3) {
  let e = 0, s3 = async () => {
    for (; e < n3.length; ) await r3(n3[e++]);
  };
  await Promise.all(Array.from({ length: Math.min(t2, n3.length) }, s3));
}
var B4, N3, m7, y5, d4, P5, w5, x5, p4, D7;
var init_memfs2opfs = __esm({
  "node_modules/@electric-sql/pglite/dist/fs/memfs2opfs.js"() {
    init_chunk_YUK7XDDU();
    init_chunk_7UUTIDJI();
    init_chunk_I3XONW5N();
    init_chunk_QYLHZBC4();
    u();
    B4 = 2;
    N3 = /^\/pg_wal\/[0-9A-F]{24}$/;
    p4 = class {
      constructor(t2, { maxConcurrentWrites: r3 = 16 } = {}) {
        R(this, d4);
        R(this, m7);
        R(this, y5, /* @__PURE__ */ new Map());
        this.dataDir = t2, this.maxConcurrentWrites = r3;
      }
      async init() {
        x(this, m7, await T(this, d4, x5).call(this, this.dataDir, { from: await navigator.storage.getDirectory(), create: true }));
      }
      load() {
        return E3(h(this, m7), "");
      }
      async apply(t2, { relaxedDurability: r3 }) {
        let e = /* @__PURE__ */ new Map(), s3 = (a2) => {
          let i2 = a2.join("/"), c3 = e.get(i2);
          if (!c3) {
            let o4 = a2.length ? s3(a2.slice(0, -1)).then((z8) => z8.getDirectoryHandle(a2[a2.length - 1], { create: true })) : Promise.resolve(h(this, m7));
            e.set(i2, o4), o4.catch(() => e.delete(i2)), c3 = o4;
          }
          return c3;
        };
        for (let a2 of t2.ops) {
          let i2 = g6(a2.path);
          if (a2.op === "mkdir") {
            await s3(i2);
            continue;
          }
          T(this, d4, w5).call(this, a2.path);
          let c3 = i2.join("/");
          for (let o4 of [...e.keys()]) (o4 === c3 || o4.startsWith(c3 + "/")) && e.delete(o4);
          try {
            await (await s3(i2.slice(0, -1))).removeEntry(i2[i2.length - 1], { recursive: true });
          } catch (o4) {
            if (o4?.name !== "NotFoundError") throw o4;
          }
        }
        let u4 = async (a2) => {
          let i2 = g6(a2);
          return (await s3(i2.slice(0, -1))).getFileHandle(i2[i2.length - 1], { create: true });
        }, S4 = async (a2) => {
          await b3(await u4(a2.path), a2, r3);
        }, v5 = async (a2) => {
          if (!N3.test(a2.path)) return S4(a2);
          let i2 = h(this, y5).get(a2.path);
          if (!i2) {
            let c3 = await u4(a2.path);
            if (!("createSyncAccessHandle" in c3)) return b3(c3, a2, r3);
            i2 = await c3.createSyncAccessHandle();
          }
          h(this, y5).delete(a2.path), h(this, y5).set(a2.path, i2);
          try {
            C3(i2, a2, r3);
          } catch (c3) {
            throw T(this, d4, w5).call(this, a2.path), c3;
          }
        }, { wal: M3, data: O4, control: _3 } = t2.files;
        await k4(M3, this.maxConcurrentWrites, v5), T(this, d4, P5).call(this);
        for (let a2 of [O4, _3]) await k4(a2, this.maxConcurrentWrites, S4);
      }
      async close() {
        T(this, d4, w5).call(this);
      }
    };
    m7 = /* @__PURE__ */ new WeakMap(), y5 = /* @__PURE__ */ new WeakMap(), d4 = /* @__PURE__ */ new WeakSet(), P5 = function() {
      for (let [t2, r3] of h(this, y5)) {
        if (h(this, y5).size <= B4) break;
        h(this, y5).delete(t2), W3(r3);
      }
    }, w5 = function(t2) {
      for (let [r3, e] of h(this, y5)) t2 && r3 !== t2 && !r3.startsWith(t2 + "/") || (h(this, y5).delete(r3), W3(e));
    }, x5 = async function(t2, r3) {
      let e = r3.from;
      for (let s3 of g6(t2)) e = await e.getDirectoryHandle(s3, { create: r3.create });
      return e;
    };
    D7 = class extends $3 {
      constructor(t2, r3 = {}) {
        super(new p4(t2, r3), { debug: r3.debug }), this.dataDir = t2;
      }
    };
  }
});

// node_modules/@electric-sql/pglite/dist/chunk-BVTJVUF5.js
init_chunk_QYLHZBC4();
var yn = {};
F(yn, { ABSTIME: () => Rt, ACLITEM: () => Ot, BIT: () => Gt, BOOL: () => me, BPCHAR: () => _e, BYTEA: () => ye, CHAR: () => ht, CID: () => At, CIDR: () => xt, CIRCLE: () => Tt, DATE: () => He, FLOAT4: () => Ge, FLOAT8: () => Qe, GTSVECTOR: () => tn, INET: () => Lt, INT2: () => ke, INT4: () => Ve, INT8: () => he, INTERVAL: () => Vt, JSON: () => ge, JSONB: () => qe, MACADDR: () => Ut, MACADDR8: () => Nt, MONEY: () => Pt, NUMERIC: () => _t, OID: () => Fe, PATH: () => It, PG_DEPENDENCIES: () => Xt, PG_LSN: () => Jt, PG_NDISTINCT: () => $t, PG_NODE_TREE: () => Bt, POLYGON: () => Mt, REFCURSOR: () => vt, REGCLASS: () => Yt, REGCONFIG: () => nn, REGDICTIONARY: () => rn, REGNAMESPACE: () => sn, REGOPER: () => zt, REGOPERATOR: () => qt, REGPROC: () => bt, REGPROCEDURE: () => Ht, REGROLE: () => an, REGTYPE: () => jt, RELTIME: () => Et, SMGR: () => Dt, TEXT: () => be, TID: () => gt, TIME: () => kt, TIMESTAMP: () => ze, TIMESTAMPTZ: () => we, TIMETZ: () => Ft, TINTERVAL: () => Ct, TSQUERY: () => en, TSVECTOR: () => Zt, TXID_SNAPSHOT: () => Kt, UUID: () => Wt, VARBIT: () => Qt, VARCHAR: () => ve, XID: () => wt, XML: () => St, arrayParser: () => mn, arraySerializer: () => je, parseType: () => ie, parsers: () => on, serializers: () => un, types: () => Ye });
u();
var mt = globalThis.JSON.parse;
var yt = globalThis.JSON.stringify;
var me = 16;
var ye = 17;
var ht = 18;
var he = 20;
var ke = 21;
var Ve = 23;
var bt = 24;
var be = 25;
var Fe = 26;
var gt = 27;
var wt = 28;
var At = 29;
var ge = 114;
var St = 142;
var Bt = 194;
var Dt = 210;
var It = 602;
var Mt = 604;
var xt = 650;
var Ge = 700;
var Qe = 701;
var Rt = 702;
var Et = 703;
var Ct = 704;
var Tt = 718;
var Nt = 774;
var Pt = 790;
var Ut = 829;
var Lt = 869;
var Ot = 1033;
var _e = 1042;
var ve = 1043;
var He = 1082;
var kt = 1083;
var ze = 1114;
var we = 1184;
var Vt = 1186;
var Ft = 1266;
var Gt = 1560;
var Qt = 1562;
var _t = 1700;
var vt = 1790;
var Ht = 2202;
var zt = 2203;
var qt = 2204;
var Yt = 2205;
var jt = 2206;
var Wt = 2950;
var Kt = 2970;
var Jt = 3220;
var $t = 3361;
var Xt = 3402;
var Zt = 3614;
var en = 3615;
var tn = 3642;
var nn = 3734;
var rn = 3769;
var qe = 3802;
var sn = 4089;
var an = 4096;
var Ye = { string: { to: be, from: [be, ve, _e], serialize: (e) => e instanceof Date ? e.toISOString() : e.toString(), parse: (e) => e }, number: { to: 0, from: [ke, Ve, Fe, Ge, Qe], serialize: (e) => e.toString(), parse: (e) => +e }, bigint: { to: he, from: [he], serialize: (e) => e.toString(), parse: (e) => {
  let t2 = BigInt(e);
  return t2 < Number.MIN_SAFE_INTEGER || t2 > Number.MAX_SAFE_INTEGER ? t2 : Number(t2);
} }, json: { to: ge, from: [ge, qe], serialize: (e) => typeof e == "string" ? e : yt(e, (t2, n3) => typeof n3 == "bigint" ? n3.toString() : n3), parse: (e) => mt(e) }, boolean: { to: me, from: [me], serialize: (e) => {
  if (typeof e == "boolean") return e ? "t" : "f";
  if (typeof e == "number") {
    if (e === 1) return "t";
    if (e === 0) return "f";
  } else if (typeof e == "string") {
    let t2 = e.trim().toLowerCase();
    if (["true", "t", "yes", "y", "on", "1"].includes(t2)) return "t";
    if (["false", "f", "no", "n", "off", "0"].includes(t2)) return "f";
  }
  throw new Error("Invalid input for boolean type");
}, parse: (e) => e === "t" }, date: { to: we, from: [He, ze, we], serialize: (e) => {
  if (typeof e == "string") return e;
  if (e === 1 / 0) return "infinity";
  if (e === -1 / 0) return "-infinity";
  if (typeof e == "number") return new Date(e).toISOString();
  if (e instanceof Date) return e.toISOString();
  throw new Error("Invalid input for date type");
}, parse: (e) => e === "infinity" ? 1 / 0 : e === "-infinity" ? -1 / 0 : new Date(e) }, bytea: { to: ye, from: [ye], serialize: (e) => {
  if (!(e instanceof Uint8Array)) throw new Error("Invalid input for bytea type");
  return "\\x" + Array.from(e).map((t2) => t2.toString(16).padStart(2, "0")).join("");
}, parse: (e) => {
  let t2 = e.slice(2);
  return Uint8Array.from({ length: t2.length / 2 }, (n3, s3) => parseInt(t2.substring(s3 * 2, (s3 + 1) * 2), 16));
} } };
var Ae = cn(Ye);
var on = Ae.parsers;
var un = Ae.serializers;
function ie(e, t2, n3) {
  if (e === null) return null;
  let s3 = n3?.[t2] ?? Ae.parsers[t2];
  return s3 ? s3(e, t2) : e;
}
function cn(e) {
  return Object.keys(e).reduce(({ parsers: t2, serializers: n3 }, s3) => {
    let { to: i2, from: a2, serialize: u4, parse: f3 } = e[s3];
    return n3[i2] = u4, n3[s3] = u4, t2[s3] = f3, Array.isArray(a2) ? a2.forEach((p5) => {
      t2[p5] = f3, n3[p5] = u4;
    }) : (t2[a2] = f3, n3[a2] = u4), { parsers: t2, serializers: n3 };
  }, { parsers: {}, serializers: {} });
}
var ln = /\\/g;
var pn = /"/g;
function dn(e) {
  return e.replace(ln, "\\\\").replace(pn, '\\"');
}
function je(e, t2, n3) {
  if (Array.isArray(e) === false) return e;
  if (!e.length) return "{}";
  let s3 = e[0], i2 = n3 === 1020 ? ";" : ",";
  return Array.isArray(s3) ? `{${e.map((a2) => je(a2, t2, n3)).join(i2)}}` : `{${e.map((a2) => (a2 === void 0 && (a2 = null), a2 === null ? "null" : '"' + dn(t2 ? t2(a2) : a2.toString()) + '"')).join(i2)}}`;
}
var fn = { i: 0, char: null, str: "", quoted: false, last: 0, p: null };
function mn(e, t2, n3) {
  return We({ ...fn }, e, t2, n3)[0];
}
function We(e, t2, n3, s3) {
  let i2 = [], a2 = s3 === 1020 ? ";" : ",";
  for (; e.i < t2.length; e.i++) {
    if (e.char = t2[e.i], e.quoted) e.char === "\\" ? e.str += t2[++e.i] : e.char === '"' ? (i2.push(n3 ? n3(e.str) : e.str), e.str = "", e.quoted = t2[e.i + 1] === '"', e.last = e.i + 2) : e.str += e.char;
    else if (e.char === '"') e.quoted = true;
    else if (e.char === "{") e.last = ++e.i, i2.push(We(e, t2, n3, s3));
    else if (e.char === "}") {
      if (e.last < e.i) {
        let u4 = t2.slice(e.last, e.i);
        u4 === "NULL" && !e.quoted ? i2.push(null) : i2.push(n3 ? n3(u4) : u4);
      }
      e.quoted = false, e.last = e.i + 1;
      break;
    } else if (e.char === a2 && e.p !== "}" && e.p !== '"') {
      let u4 = t2.slice(e.last, e.i);
      u4 === "NULL" && !e.quoted ? i2.push(null) : i2.push(n3 ? n3(u4) : u4), e.last = e.i + 1;
    }
    e.p = e.char;
  }
  return e.last < e.i && i2.push(n3 ? n3(t2.slice(e.last, e.i + 1)) : t2.slice(e.last, e.i + 1)), i2;
}
var gn = {};
F(gn, { parseDescribeStatementResults: () => bn, parseResults: () => hn });
u();
function hn(e, t2, n3, s3) {
  let i2 = [], a2 = { rows: [], fields: [] }, u4 = 0, f3 = n3?.parsers;
  return e.forEach((p5) => {
    switch (p5.name) {
      case "rowDescription": {
        let C4 = p5;
        a2.fields = C4.fields.map((I4) => ({ name: I4.name, dataTypeID: I4.dataTypeID }));
        break;
      }
      case "dataRow": {
        if (!a2) break;
        let C4 = p5;
        n3?.rowMode === "array" ? a2.rows.push(C4.fields.map((I4, T6) => {
          let x7 = a2.fields[T6].dataTypeID;
          return ie(I4, x7, f3?.[x7] ? f3 : t2);
        })) : a2.rows.push(Object.fromEntries(C4.fields.map((I4, T6) => {
          let x7 = a2.fields[T6].dataTypeID;
          return [a2.fields[T6].name, ie(I4, x7, f3?.[x7] ? f3 : t2)];
        })));
        break;
      }
      case "commandComplete": {
        let I4 = p5.text.split(" "), T6 = I4[0], x7 = parseInt(I4[I4.length - 1], 10);
        switch (T6) {
          case "INSERT":
          case "UPDATE":
          case "DELETE":
          case "COPY":
          case "MERGE":
            u4 += x7;
            break;
        }
        let fe2 = { ...a2, command: T6, affectedRows: u4 };
        Number.isNaN(x7) || (fe2.rowCount = x7), s3 && (fe2.blob = s3), i2.push(fe2), a2 = { rows: [], fields: [] };
        break;
      }
    }
  }), i2.length === 0 && i2.push({ affectedRows: 0, rows: [], fields: [] }), i2;
}
function bn(e) {
  let t2 = e.find((n3) => n3.name === "parameterDescription");
  return t2 ? t2.dataTypeIDs : [];
}
u();
u();
u();
function L2(e) {
  let t2 = e.length;
  for (let n3 = e.length - 1; n3 >= 0; n3--) {
    let s3 = e.charCodeAt(n3);
    s3 > 127 && s3 <= 2047 ? t2++ : s3 > 2047 && s3 <= 65535 && (t2 += 2), s3 >= 56320 && s3 <= 57343 && n3--;
  }
  return t2;
}
var g2;
var b;
var P2;
var oe;
var O;
var A;
var ae;
var N;
var Ke;
var U2 = class {
  constructor(t2 = 256) {
    this.size = t2;
    R(this, A);
    R(this, g2);
    R(this, b, 5);
    R(this, P2, false);
    R(this, oe, new TextEncoder());
    R(this, O, 0);
    x(this, g2, T(this, A, ae).call(this, t2));
  }
  addInt32(t2) {
    return T(this, A, N).call(this, 4), h(this, g2).setInt32(h(this, b), t2, h(this, P2)), x(this, b, h(this, b) + 4), this;
  }
  addInt16(t2) {
    return T(this, A, N).call(this, 2), h(this, g2).setInt16(h(this, b), t2, h(this, P2)), x(this, b, h(this, b) + 2), this;
  }
  addUint16(t2) {
    return T(this, A, N).call(this, 2), h(this, g2).setUint16(h(this, b), t2, h(this, P2)), x(this, b, h(this, b) + 2), this;
  }
  addCString(t2) {
    return t2 && this.addString(t2), T(this, A, N).call(this, 1), h(this, g2).setUint8(h(this, b), 0), U(this, b)._++, this;
  }
  addString(t2 = "") {
    let n3 = L2(t2);
    return T(this, A, N).call(this, n3), h(this, oe).encodeInto(t2, new Uint8Array(h(this, g2).buffer, h(this, b))), x(this, b, h(this, b) + n3), this;
  }
  add(t2) {
    return T(this, A, N).call(this, t2.byteLength), new Uint8Array(h(this, g2).buffer).set(new Uint8Array(t2), h(this, b)), x(this, b, h(this, b) + t2.byteLength), this;
  }
  flush(t2) {
    let n3 = T(this, A, Ke).call(this, t2);
    return x(this, b, 5), x(this, g2, T(this, A, ae).call(this, this.size)), new Uint8Array(n3);
  }
};
g2 = /* @__PURE__ */ new WeakMap(), b = /* @__PURE__ */ new WeakMap(), P2 = /* @__PURE__ */ new WeakMap(), oe = /* @__PURE__ */ new WeakMap(), O = /* @__PURE__ */ new WeakMap(), A = /* @__PURE__ */ new WeakSet(), ae = function(t2) {
  return new DataView(new ArrayBuffer(t2));
}, N = function(t2) {
  if (h(this, g2).byteLength - h(this, b) < t2) {
    let s3 = h(this, g2).buffer, i2 = s3.byteLength + (s3.byteLength >> 1) + t2;
    x(this, g2, T(this, A, ae).call(this, i2)), new Uint8Array(h(this, g2).buffer).set(new Uint8Array(s3));
  }
}, Ke = function(t2) {
  if (t2) {
    h(this, g2).setUint8(h(this, O), t2);
    let n3 = h(this, b) - (h(this, O) + 1);
    h(this, g2).setInt32(h(this, O) + 1, n3, h(this, P2));
  }
  return h(this, g2).buffer.slice(t2 ? 0 : 5, h(this, b));
};
var m = new U2();
var wn = (e) => {
  m.addInt16(3).addInt16(0);
  for (let s3 of Object.keys(e)) m.addCString(s3).addCString(e[s3]);
  m.addCString("client_encoding").addCString("UTF8");
  let t2 = m.addCString("").flush(), n3 = t2.byteLength + 4;
  return new U2().addInt32(n3).add(t2).flush();
};
var An = () => {
  let e = new DataView(new ArrayBuffer(8));
  return e.setInt32(0, 8, false), e.setInt32(4, 80877103, false), new Uint8Array(e.buffer);
};
var Sn = (e) => m.addCString(e).flush(112);
var Bn = (e, t2) => (m.addCString(e).addInt32(L2(t2)).addString(t2), m.flush(112));
var Dn = (e) => m.addString(e).flush(112);
var In = (e) => m.addCString(e).flush(81);
var Mn = [];
var xn = (e) => {
  let t2 = e.name ?? "";
  t2.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", t2, t2.length), console.error("This can cause conflicts and silent errors executing queries"));
  let n3 = m.addCString(t2).addCString(e.text).addInt16(e.types?.length ?? 0);
  return e.types?.forEach((s3) => n3.addInt32(s3)), m.flush(80);
};
var k = new U2();
var Rn = (e, t2) => {
  for (let n3 = 0; n3 < e.length; n3++) {
    let s3 = t2 ? t2(e[n3], n3) : e[n3];
    if (s3 === null) m.addInt16(0), k.addInt32(-1);
    else if (s3 instanceof ArrayBuffer || ArrayBuffer.isView(s3)) {
      let i2 = ArrayBuffer.isView(s3) ? s3.buffer.slice(s3.byteOffset, s3.byteOffset + s3.byteLength) : s3;
      m.addInt16(1), k.addInt32(i2.byteLength), k.add(i2);
    } else m.addInt16(0), k.addInt32(L2(s3)), k.addString(s3);
  }
};
var En = (e = {}) => {
  let t2 = e.portal ?? "", n3 = e.statement ?? "", s3 = e.binary ?? false, i2 = e.values ?? Mn, a2 = i2.length;
  return m.addCString(t2).addCString(n3), m.addUint16(a2), Rn(i2, e.valueMapper), m.addUint16(a2), m.add(k.flush()), m.addInt16(s3 ? 1 : 0), m.flush(66);
};
var Cn = new Uint8Array([69, 0, 0, 0, 9, 0, 0, 0, 0, 0]);
var Tn = (e) => {
  if (!e || !e.portal && !e.rows) return Cn;
  let t2 = e.portal ?? "", n3 = e.rows ?? 0, s3 = L2(t2), i2 = 4 + s3 + 1 + 4, a2 = new DataView(new ArrayBuffer(1 + i2));
  return a2.setUint8(0, 69), a2.setInt32(1, i2, false), new TextEncoder().encodeInto(t2, new Uint8Array(a2.buffer, 5)), a2.setUint8(s3 + 5, 0), a2.setUint32(a2.byteLength - 4, n3, false), new Uint8Array(a2.buffer);
};
var Nn = (e, t2) => {
  let n3 = new DataView(new ArrayBuffer(16));
  return n3.setInt32(0, 16, false), n3.setInt16(4, 1234, false), n3.setInt16(6, 5678, false), n3.setInt32(8, e, false), n3.setInt32(12, t2, false), new Uint8Array(n3.buffer);
};
var Se = (e, t2) => {
  let n3 = new U2();
  return n3.addCString(t2), n3.flush(e);
};
var Pn = m.addCString("P").flush(68);
var Un = m.addCString("S").flush(68);
var Ln = (e) => e.name ? Se(68, `${e.type}${e.name ?? ""}`) : e.type === "P" ? Pn : Un;
var On = (e) => {
  let t2 = `${e.type}${e.name ?? ""}`;
  return Se(67, t2);
};
var kn = (e) => m.add(e).flush(100);
var Vn = (e) => Se(102, e);
var ue = (e) => new Uint8Array([e, 0, 0, 0, 4]);
var Fn = ue(72);
var Gn = ue(83);
var Qn = ue(88);
var _n = ue(99);
var Je = { startup: wn, password: Sn, requestSsl: An, sendSASLInitialResponseMessage: Bn, sendSCRAMClientFinalMessage: Dn, query: In, parse: xn, bind: En, execute: Tn, describe: Ln, close: On, flush: () => Fn, sync: () => Gn, end: () => Qn, copyData: kn, copyDone: () => _n, copyFail: Vn, cancel: Nn };
var Te = {};
F(Te, { AuthenticationCleartextPassword: () => Q, AuthenticationMD5Password: () => _2, AuthenticationOk: () => G, AuthenticationSASL: () => v, AuthenticationSASLContinue: () => H, AuthenticationSASLFinal: () => z, BackendKeyDataMessage: () => $, CommandCompleteMessage: () => ee, CopyDataMessage: () => q, CopyResponse: () => Y, DataRowMessage: () => te, DatabaseError: () => V, Field: () => j, NoticeMessage: () => ne, NotificationResponseMessage: () => X, ParameterDescriptionMessage: () => K, ParameterStatusMessage: () => J, ReadyForQueryMessage: () => Z, RowDescriptionMessage: () => W, bindComplete: () => De, closeComplete: () => Ie, copyDone: () => Ce, emptyQuery: () => Ee, noData: () => Me, parseComplete: () => Be, portalSuspended: () => xe, replicationStart: () => Re });
u();
var Be = { name: "parseComplete", length: 5 };
var De = { name: "bindComplete", length: 5 };
var Ie = { name: "closeComplete", length: 5 };
var Me = { name: "noData", length: 5 };
var xe = { name: "portalSuspended", length: 5 };
var Re = { name: "replicationStart", length: 4 };
var Ee = { name: "emptyQuery", length: 4 };
var Ce = { name: "copyDone", length: 4 };
var G = class {
  constructor(t2) {
    this.length = t2;
    this.name = "authenticationOk";
  }
};
var Q = class {
  constructor(t2) {
    this.length = t2;
    this.name = "authenticationCleartextPassword";
  }
};
var _2 = class {
  constructor(t2, n3) {
    this.length = t2;
    this.salt = n3;
    this.name = "authenticationMD5Password";
  }
};
var v = class {
  constructor(t2, n3) {
    this.length = t2;
    this.mechanisms = n3;
    this.name = "authenticationSASL";
  }
};
var H = class {
  constructor(t2, n3) {
    this.length = t2;
    this.data = n3;
    this.name = "authenticationSASLContinue";
  }
};
var z = class {
  constructor(t2, n3) {
    this.length = t2;
    this.data = n3;
    this.name = "authenticationSASLFinal";
  }
};
var V = class extends Error {
  constructor(n3, s3, i2) {
    super(n3);
    this.length = s3;
    this.name = i2;
  }
};
var q = class {
  constructor(t2, n3) {
    this.length = t2;
    this.chunk = n3;
    this.name = "copyData";
  }
};
var Y = class {
  constructor(t2, n3, s3, i2) {
    this.length = t2;
    this.name = n3;
    this.binary = s3;
    this.columnTypes = new Array(i2);
  }
};
var j = class {
  constructor(t2, n3, s3, i2, a2, u4, f3) {
    this.name = t2;
    this.tableID = n3;
    this.columnID = s3;
    this.dataTypeID = i2;
    this.dataTypeSize = a2;
    this.dataTypeModifier = u4;
    this.format = f3;
  }
};
var W = class {
  constructor(t2, n3) {
    this.length = t2;
    this.fieldCount = n3;
    this.name = "rowDescription";
    this.fields = new Array(this.fieldCount);
  }
};
var K = class {
  constructor(t2, n3) {
    this.length = t2;
    this.parameterCount = n3;
    this.name = "parameterDescription";
    this.dataTypeIDs = new Array(this.parameterCount);
  }
};
var J = class {
  constructor(t2, n3, s3) {
    this.length = t2;
    this.parameterName = n3;
    this.parameterValue = s3;
    this.name = "parameterStatus";
  }
};
var $ = class {
  constructor(t2, n3, s3) {
    this.length = t2;
    this.processID = n3;
    this.secretKey = s3;
    this.name = "backendKeyData";
  }
};
var X = class {
  constructor(t2, n3, s3, i2) {
    this.length = t2;
    this.processId = n3;
    this.channel = s3;
    this.payload = i2;
    this.name = "notification";
  }
};
var Z = class {
  constructor(t2, n3) {
    this.length = t2;
    this.status = n3;
    this.name = "readyForQuery";
  }
};
var ee = class {
  constructor(t2, n3) {
    this.length = t2;
    this.text = n3;
    this.name = "commandComplete";
  }
};
var te = class {
  constructor(t2, n3) {
    this.length = t2;
    this.fields = n3;
    this.name = "dataRow";
    this.fieldCount = n3.length;
  }
};
var ne = class {
  constructor(t2, n3) {
    this.length = t2;
    this.message = n3;
    this.name = "notice";
  }
};
var zn = {};
F(zn, { Parser: () => de, messages: () => Te, serialize: () => Je });
u();
u();
u();
var Ne = { text: 0, binary: 1 };
u();
var vn = new ArrayBuffer(0);
var M;
var w;
var le;
var pe;
var F2;
var ce = class {
  constructor(t2 = 0) {
    R(this, M, new DataView(vn));
    R(this, w);
    R(this, le, "utf-8");
    R(this, pe, new TextDecoder(h(this, le), { ignoreBOM: true }));
    R(this, F2, false);
    x(this, w, t2);
  }
  setBuffer(t2, n3) {
    x(this, w, t2), x(this, M, new DataView(n3));
  }
  int16() {
    let t2 = h(this, M).getInt16(h(this, w), h(this, F2));
    return x(this, w, h(this, w) + 2), t2;
  }
  uint16() {
    let t2 = h(this, M).getUint16(h(this, w), h(this, F2));
    return x(this, w, h(this, w) + 2), t2;
  }
  byte() {
    let t2 = h(this, M).getUint8(h(this, w));
    return U(this, w)._++, t2;
  }
  int32() {
    let t2 = h(this, M).getInt32(h(this, w), h(this, F2));
    return x(this, w, h(this, w) + 4), t2;
  }
  string(t2) {
    return h(this, pe).decode(this.bytes(t2));
  }
  cstring() {
    let t2 = h(this, w), n3 = t2;
    for (; h(this, M).getUint8(n3++) !== 0; ) ;
    let s3 = this.string(n3 - t2 - 1);
    return x(this, w, n3), s3;
  }
  bytes(t2) {
    let n3 = h(this, M).buffer.slice(h(this, w), h(this, w) + t2);
    return x(this, w, h(this, w) + t2), new Uint8Array(n3);
  }
};
M = /* @__PURE__ */ new WeakMap(), w = /* @__PURE__ */ new WeakMap(), le = /* @__PURE__ */ new WeakMap(), pe = /* @__PURE__ */ new WeakMap(), F2 = /* @__PURE__ */ new WeakMap();
var Pe = 1;
var Hn = 4;
var $e = Pe + Hn;
var Xe = new ArrayBuffer(0);
var S;
var B;
var D2;
var o;
var c2;
var Ue;
var Ze;
var et;
var tt;
var nt;
var rt;
var st;
var it;
var Le;
var at;
var ot;
var ut;
var ct;
var lt;
var pt;
var dt;
var ft;
var Oe;
var de = class {
  constructor() {
    R(this, c2);
    R(this, S, new DataView(Xe));
    R(this, B, 0);
    R(this, D2, 0);
    R(this, o, new ce());
  }
  parse(t2, n3) {
    T(this, c2, Ze).call(this, ArrayBuffer.isView(t2) ? t2.buffer.slice(t2.byteOffset, t2.byteOffset + t2.byteLength) : t2);
    let s3 = h(this, D2) + h(this, B), i2 = h(this, D2);
    for (; i2 + $e <= s3; ) {
      let a2 = h(this, S).getUint8(i2), u4 = h(this, S).getUint32(i2 + Pe, false), f3 = Pe + u4;
      if (f3 + i2 <= s3 && u4 > 0) {
        let p5;
        try {
          p5 = T(this, c2, et).call(this, i2 + $e, a2, u4, h(this, S).buffer);
        } catch (C4) {
          throw T(this, c2, Ue).call(this), C4;
        }
        n3(p5), i2 += f3;
      } else break;
    }
    i2 === s3 ? T(this, c2, Ue).call(this) : (x(this, B, s3 - i2), x(this, D2, i2));
  }
};
S = /* @__PURE__ */ new WeakMap(), B = /* @__PURE__ */ new WeakMap(), D2 = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), c2 = /* @__PURE__ */ new WeakSet(), Ue = function() {
  x(this, S, new DataView(Xe)), x(this, B, 0), x(this, D2, 0);
}, Ze = function(t2) {
  if (h(this, B) > 0) {
    let n3 = h(this, B) + t2.byteLength;
    if (n3 + h(this, D2) > h(this, S).byteLength) {
      let i2;
      if (n3 <= h(this, S).byteLength && h(this, D2) >= h(this, B)) i2 = h(this, S).buffer;
      else {
        let a2 = h(this, S).byteLength * 2;
        for (; n3 >= a2; ) a2 *= 2;
        i2 = new ArrayBuffer(a2);
      }
      new Uint8Array(i2).set(new Uint8Array(h(this, S).buffer, h(this, D2), h(this, B))), x(this, S, new DataView(i2)), x(this, D2, 0);
    }
    new Uint8Array(h(this, S).buffer).set(new Uint8Array(t2), h(this, D2) + h(this, B)), x(this, B, n3);
  } else x(this, S, new DataView(t2)), x(this, D2, 0), x(this, B, t2.byteLength);
}, et = function(t2, n3, s3, i2) {
  switch (n3) {
    case 50:
      return De;
    case 49:
      return Be;
    case 51:
      return Ie;
    case 110:
      return Me;
    case 115:
      return xe;
    case 99:
      return Ce;
    case 87:
      return Re;
    case 73:
      return Ee;
    case 68:
      return T(this, c2, lt).call(this, t2, s3, i2);
    case 67:
      return T(this, c2, nt).call(this, t2, s3, i2);
    case 90:
      return T(this, c2, tt).call(this, t2, s3, i2);
    case 65:
      return T(this, c2, at).call(this, t2, s3, i2);
    case 82:
      return T(this, c2, ft).call(this, t2, s3, i2);
    case 83:
      return T(this, c2, pt).call(this, t2, s3, i2);
    case 75:
      return T(this, c2, dt).call(this, t2, s3, i2);
    case 69:
      return T(this, c2, Oe).call(this, t2, s3, i2, "error");
    case 78:
      return T(this, c2, Oe).call(this, t2, s3, i2, "notice");
    case 84:
      return T(this, c2, ot).call(this, t2, s3, i2);
    case 116:
      return T(this, c2, ct).call(this, t2, s3, i2);
    case 71:
      return T(this, c2, st).call(this, t2, s3, i2);
    case 72:
      return T(this, c2, it).call(this, t2, s3, i2);
    case 100:
      return T(this, c2, rt).call(this, t2, s3, i2);
    default:
      return new V("received invalid response: " + n3.toString(16), s3, "error");
  }
}, tt = function(t2, n3, s3) {
  h(this, o).setBuffer(t2, s3);
  let i2 = h(this, o).string(1);
  return new Z(n3, i2);
}, nt = function(t2, n3, s3) {
  h(this, o).setBuffer(t2, s3);
  let i2 = h(this, o).cstring();
  return new ee(n3, i2);
}, rt = function(t2, n3, s3) {
  let i2 = s3.slice(t2, t2 + (n3 - 4));
  return new q(n3, new Uint8Array(i2));
}, st = function(t2, n3, s3) {
  return T(this, c2, Le).call(this, t2, n3, s3, "copyInResponse");
}, it = function(t2, n3, s3) {
  return T(this, c2, Le).call(this, t2, n3, s3, "copyOutResponse");
}, Le = function(t2, n3, s3, i2) {
  h(this, o).setBuffer(t2, s3);
  let a2 = h(this, o).byte() !== 0, u4 = h(this, o).int16(), f3 = new Y(n3, i2, a2, u4);
  for (let p5 = 0; p5 < u4; p5++) f3.columnTypes[p5] = h(this, o).int16();
  return f3;
}, at = function(t2, n3, s3) {
  h(this, o).setBuffer(t2, s3);
  let i2 = h(this, o).int32(), a2 = h(this, o).cstring(), u4 = h(this, o).cstring();
  return new X(n3, i2, a2, u4);
}, ot = function(t2, n3, s3) {
  h(this, o).setBuffer(t2, s3);
  let i2 = h(this, o).int16(), a2 = new W(n3, i2);
  for (let u4 = 0; u4 < i2; u4++) a2.fields[u4] = T(this, c2, ut).call(this);
  return a2;
}, ut = function() {
  let t2 = h(this, o).cstring(), n3 = h(this, o).int32(), s3 = h(this, o).int16(), i2 = h(this, o).int32(), a2 = h(this, o).int16(), u4 = h(this, o).int32(), f3 = h(this, o).int16() === 0 ? Ne.text : Ne.binary;
  return new j(t2, n3, s3, i2, a2, u4, f3);
}, ct = function(t2, n3, s3) {
  h(this, o).setBuffer(t2, s3);
  let i2 = h(this, o).uint16(), a2 = new K(n3, i2);
  for (let u4 = 0; u4 < i2; u4++) a2.dataTypeIDs[u4] = h(this, o).int32();
  return a2;
}, lt = function(t2, n3, s3) {
  h(this, o).setBuffer(t2, s3);
  let i2 = h(this, o).int16(), a2 = new Array(i2);
  for (let u4 = 0; u4 < i2; u4++) {
    let f3 = h(this, o).int32();
    a2[u4] = f3 === -1 ? null : h(this, o).string(f3);
  }
  return new te(n3, a2);
}, pt = function(t2, n3, s3) {
  h(this, o).setBuffer(t2, s3);
  let i2 = h(this, o).cstring(), a2 = h(this, o).cstring();
  return new J(n3, i2, a2);
}, dt = function(t2, n3, s3) {
  h(this, o).setBuffer(t2, s3);
  let i2 = h(this, o).int32(), a2 = h(this, o).int32();
  return new $(n3, i2, a2);
}, ft = function(t2, n3, s3) {
  h(this, o).setBuffer(t2, s3);
  let i2 = h(this, o).int32();
  switch (i2) {
    case 0:
      return new G(n3);
    case 3:
      return new Q(n3);
    case 5:
      return new _2(n3, h(this, o).bytes(4));
    case 10: {
      let a2 = [];
      for (; ; ) {
        let u4 = h(this, o).cstring();
        if (u4.length === 0) return new v(n3, a2);
        a2.push(u4);
      }
    }
    case 11:
      return new H(n3, h(this, o).string(n3 - 8));
    case 12:
      return new z(n3, h(this, o).string(n3 - 8));
    default:
      throw new Error("Unknown authenticationOk message type " + i2);
  }
}, Oe = function(t2, n3, s3, i2) {
  h(this, o).setBuffer(t2, s3);
  let a2 = {}, u4 = h(this, o).string(1);
  for (; u4 !== "\0"; ) a2[u4] = h(this, o).cstring(), u4 = h(this, o).string(1);
  let f3 = a2.M, p5 = i2 === "notice" ? new ne(n3, f3) : new V(f3, n3, i2);
  return p5.severity = a2.S, p5.code = a2.C, p5.detail = a2.D, p5.hint = a2.H, p5.position = a2.P, p5.internalPosition = a2.p, p5.internalQuery = a2.q, p5.where = a2.W, p5.schema = a2.s, p5.table = a2.t, p5.column = a2.c, p5.dataType = a2.d, p5.constraint = a2.n, p5.file = a2.F, p5.line = a2.L, p5.routine = a2.R, p5;
};

// node_modules/@electric-sql/pglite/dist/chunk-M6BQQ6KB.js
init_chunk_QYLHZBC4();
u();

// node_modules/@electric-sql/pglite/dist/chunk-TOAXALXS.js
init_chunk_QYLHZBC4();
u();
var o2 = { part: "part", container: "container" };
function s2(t2, r3, ...e) {
  let a2 = t2.length - 1, p5 = e.length - 1;
  if (p5 !== -1) {
    if (p5 === 0) {
      t2[a2] = t2[a2] + e[0] + r3;
      return;
    }
    t2[a2] = t2[a2] + e[0], t2.push(...e.slice(1, p5)), t2.push(e[p5] + r3);
  }
}
function y(t2, ...r3) {
  let e = [t2[0]];
  e.raw = [t2.raw[0]];
  let a2 = [];
  for (let p5 = 0; p5 < r3.length; p5++) {
    let n3 = r3[p5], i2 = p5 + 1;
    if (n3?._templateType === o2.part) {
      s2(e, t2[i2], n3.str), s2(e.raw, t2.raw[i2], n3.str);
      continue;
    }
    if (n3?._templateType === o2.container) {
      s2(e, t2[i2], ...n3.strings), s2(e.raw, t2.raw[i2], ...n3.strings.raw), a2.push(...n3.values);
      continue;
    }
    e.push(t2[i2]), e.raw.push(t2.raw[i2]), a2.push(n3);
  }
  return { _templateType: "container", strings: e, values: a2 };
}
function g3(t2, ...r3) {
  let { strings: e, values: a2 } = y(t2, ...r3);
  return { query: [e[0], ...a2.flatMap((p5, n3) => [`$${n3 + 1}`, e[n3 + 1]])].join(""), params: a2 };
}

// node_modules/@electric-sql/pglite/dist/chunk-3LNCYGQA.js
init_chunk_QYLHZBC4();
u();
var x2 = class extends V {
  constructor() {
    super("Transaction was rolled back instead of committed", 0, "error"), this.severity = "ERROR", this.code = "25P02";
  }
};
function P3(h4) {
  let s3 = h4.e;
  return s3.query = h4.query, s3.params = h4.params, s3.queryOptions = h4.options, s3;
}
u();
var T2;
var p2;
var t;
var u2;
var R2;
var m2;
var F3;
var D3;
var z2 = class {
  constructor() {
    R(this, t);
    this.serializers = { ...un };
    this.parsers = { ...on };
    R(this, T2, false);
    R(this, p2, false);
  }
  async _initArrayTypes({ force: s3 = false } = {}) {
    if (h(this, T2) && !s3) return;
    x(this, T2, true);
    let e = await this.query(`
      SELECT b.oid, b.typarray
      FROM pg_catalog.pg_type a
      LEFT JOIN pg_catalog.pg_type b ON b.oid = a.typelem
      WHERE a.typcategory = 'A'
      GROUP BY b.oid, b.typarray
      ORDER BY b.oid
    `);
    for (let r3 of e.rows) this.serializers[r3.typarray] = (c3) => je(c3, this.serializers[r3.oid], r3.typarray), this.parsers[r3.typarray] = (c3) => mn(c3, this.parsers[r3.oid], r3.typarray);
  }
  async refreshArrayTypes() {
    await this._initArrayTypes({ force: true });
  }
  async query(s3, e, r3) {
    return await this._checkReady(), await this._runExclusiveTransaction(async () => await T(this, t, R2).call(this, s3, e, r3));
  }
  async sql(s3, ...e) {
    let { query: r3, params: c3 } = g3(s3, ...e);
    return await this.query(r3, c3);
  }
  async exec(s3, e) {
    return await this._checkReady(), await this._runExclusiveTransaction(async () => await T(this, t, m2).call(this, s3, e));
  }
  async describeQuery(s3, e) {
    return await this._checkReady(), await this._runExclusiveTransaction(() => this._runExclusiveQuery(() => T(this, t, F3).call(this, s3, e)));
  }
  async transaction(s3) {
    return await this._checkReady(), await this._runExclusiveTransaction(async () => {
      await T(this, t, m2).call(this, "BEGIN"), x(this, p2, true);
      let e = false, r3 = () => {
        if (e) throw new Error("Transaction is closed");
      }, c3 = { query: async (i2, n3, y6) => (r3(), await T(this, t, R2).call(this, i2, n3, y6)), sql: async (i2, ...n3) => {
        r3();
        let { query: y6, params: o4 } = g3(i2, ...n3);
        return await T(this, t, R2).call(this, y6, o4);
      }, exec: async (i2, n3) => (r3(), await T(this, t, m2).call(this, i2, n3)), rollback: async () => {
        r3(), e = true, await T(this, t, m2).call(this, "ROLLBACK");
      }, listen: async (i2, n3) => (r3(), await this.listen(i2, n3, c3)), get closed() {
        return e;
      } };
      try {
        let i2 = await s3(c3);
        if (!e) {
          e = true;
          let [n3] = await T(this, t, m2).call(this, "COMMIT");
          if (n3.command === "ROLLBACK") throw P3({ e: new x2(), query: "COMMIT", params: void 0, options: void 0 });
        }
        return x(this, p2, false), i2;
      } catch (i2) {
        throw e || (e = true, await T(this, t, m2).call(this, "ROLLBACK")), x(this, p2, false), i2;
      }
    });
  }
  async runExclusive(s3) {
    return await this._runExclusiveQuery(s3);
  }
};
T2 = /* @__PURE__ */ new WeakMap(), p2 = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakSet(), u2 = async function(s3, e = {}) {
  return await this.execProtocolStream(s3, { ...e, syncToFs: false });
}, R2 = async function(s3, e = [], r3) {
  return await this._runExclusiveQuery(async () => {
    T(this, t, D3).call(this, "runQuery", s3, e, r3), await this._handleBlob(r3?.blob);
    let c3 = [];
    try {
      let n3 = await T(this, t, u2).call(this, Je.parse({ text: s3, types: r3?.paramTypes }), r3), y6 = bn(await T(this, t, u2).call(this, Je.describe({ type: "S" }), r3)), o4 = e.map((b4, M3) => {
        let Q4 = y6[M3];
        if (b4 == null) return null;
        let v5 = r3?.serializers?.[Q4] ?? this.serializers[Q4];
        return v5 ? v5(b4) : b4.toString();
      });
      c3 = [...n3, ...await T(this, t, u2).call(this, Je.bind({ values: o4 }), r3), ...await T(this, t, u2).call(this, Je.describe({ type: "P" }), r3), ...await T(this, t, u2).call(this, Je.execute({}), r3)];
    } catch (n3) {
      throw n3 instanceof V ? P3({ e: n3, options: r3, params: e, query: s3 }) : n3;
    } finally {
      c3.push(...await T(this, t, u2).call(this, Je.sync(), r3));
    }
    await this._cleanupBlob(), h(this, p2) || await this.syncToFs();
    let i2 = await this._getWrittenBlob();
    return hn(c3, this.parsers, r3, i2)[0];
  });
}, m2 = async function(s3, e) {
  return await this._runExclusiveQuery(async () => {
    T(this, t, D3).call(this, "runExec", s3, e), await this._handleBlob(e?.blob);
    let r3 = [];
    try {
      r3 = await T(this, t, u2).call(this, Je.query(s3), e);
    } catch (i2) {
      throw i2 instanceof V ? P3({ e: i2, options: e, params: void 0, query: s3 }) : i2;
    } finally {
      r3.push(...await T(this, t, u2).call(this, Je.sync(), e));
    }
    this._cleanupBlob(), h(this, p2) || await this.syncToFs();
    let c3 = await this._getWrittenBlob();
    return hn(r3, this.parsers, e, c3);
  });
}, F3 = async function(s3, e) {
  let r3 = [];
  try {
    await T(this, t, u2).call(this, Je.parse({ text: s3, types: e?.paramTypes }), e), r3 = await T(this, t, u2).call(this, Je.describe({ type: "S" }), e);
  } catch (o4) {
    throw o4 instanceof V ? P3({ e: o4, options: e, params: void 0, query: s3 }) : o4;
  } finally {
    r3.push(...await T(this, t, u2).call(this, Je.sync(), e));
  }
  let c3 = r3.find((o4) => o4.name === "parameterDescription"), i2 = r3.find((o4) => o4.name === "rowDescription"), n3 = c3?.dataTypeIDs.map((o4) => ({ dataTypeID: o4, serializer: this.serializers[o4] })) ?? [], y6 = i2?.fields.map((o4) => ({ name: o4.name, dataTypeID: o4.dataTypeID, parser: this.parsers[o4.dataTypeID] })) ?? [];
  return { queryParams: n3, resultFields: y6 };
}, D3 = function(...s3) {
  this.debug > 0 && console.log(...s3);
};

// node_modules/@electric-sql/pglite/dist/chunk-CN4FP43F.js
init_chunk_7UUTIDJI();
init_chunk_I3XONW5N();
init_chunk_QYLHZBC4();
u();
var st2 = new Error("timeout while waiting for mutex to become available");
var dt2 = new Error("mutex already locked");
var rt2 = new Error("request for lock canceled");
var nt2 = function(e, t2, _3, r3) {
  function n3(a2) {
    return a2 instanceof _3 ? a2 : new _3(function(i2) {
      i2(a2);
    });
  }
  return new (_3 || (_3 = Promise))(function(a2, i2) {
    function l3(c3) {
      try {
        s3(r3.next(c3));
      } catch (p5) {
        i2(p5);
      }
    }
    function o4(c3) {
      try {
        s3(r3.throw(c3));
      } catch (p5) {
        i2(p5);
      }
    }
    function s3(c3) {
      c3.done ? a2(c3.value) : n3(c3.value).then(l3, o4);
    }
    s3((r3 = r3.apply(e, t2 || [])).next());
  });
};
var Te3 = class {
  constructor(t2, _3 = rt2) {
    this._value = t2, this._cancelError = _3, this._weightedQueues = [], this._weightedWaiters = [];
  }
  acquire(t2 = 1) {
    if (t2 <= 0) throw new Error(`invalid weight ${t2}: must be positive`);
    return new Promise((_3, r3) => {
      this._weightedQueues[t2 - 1] || (this._weightedQueues[t2 - 1] = []), this._weightedQueues[t2 - 1].push({ resolve: _3, reject: r3 }), this._dispatch();
    });
  }
  runExclusive(t2, _3 = 1) {
    return nt2(this, void 0, void 0, function* () {
      let [r3, n3] = yield this.acquire(_3);
      try {
        return yield t2(r3);
      } finally {
        n3();
      }
    });
  }
  waitForUnlock(t2 = 1) {
    if (t2 <= 0) throw new Error(`invalid weight ${t2}: must be positive`);
    return new Promise((_3) => {
      this._weightedWaiters[t2 - 1] || (this._weightedWaiters[t2 - 1] = []), this._weightedWaiters[t2 - 1].push(_3), this._dispatch();
    });
  }
  isLocked() {
    return this._value <= 0;
  }
  getValue() {
    return this._value;
  }
  setValue(t2) {
    this._value = t2, this._dispatch();
  }
  release(t2 = 1) {
    if (t2 <= 0) throw new Error(`invalid weight ${t2}: must be positive`);
    this._value += t2, this._dispatch();
  }
  cancel() {
    this._weightedQueues.forEach((t2) => t2.forEach((_3) => _3.reject(this._cancelError))), this._weightedQueues = [];
  }
  _dispatch() {
    var t2;
    for (let _3 = this._value; _3 > 0; _3--) {
      let r3 = (t2 = this._weightedQueues[_3 - 1]) === null || t2 === void 0 ? void 0 : t2.shift();
      if (!r3) continue;
      let n3 = this._value, a2 = _3;
      this._value -= _3, _3 = this._value + 1, r3.resolve([n3, this._newReleaser(a2)]);
    }
    this._drainUnlockWaiters();
  }
  _newReleaser(t2) {
    let _3 = false;
    return () => {
      _3 || (_3 = true, this.release(t2));
    };
  }
  _drainUnlockWaiters() {
    for (let t2 = this._value; t2 > 0; t2--) this._weightedWaiters[t2 - 1] && (this._weightedWaiters[t2 - 1].forEach((_3) => _3()), this._weightedWaiters[t2 - 1] = []);
  }
};
var at2 = function(e, t2, _3, r3) {
  function n3(a2) {
    return a2 instanceof _3 ? a2 : new _3(function(i2) {
      i2(a2);
    });
  }
  return new (_3 || (_3 = Promise))(function(a2, i2) {
    function l3(c3) {
      try {
        s3(r3.next(c3));
      } catch (p5) {
        i2(p5);
      }
    }
    function o4(c3) {
      try {
        s3(r3.throw(c3));
      } catch (p5) {
        i2(p5);
      }
    }
    function s3(c3) {
      c3.done ? a2(c3.value) : n3(c3.value).then(l3, o4);
    }
    s3((r3 = r3.apply(e, t2 || [])).next());
  });
};
var V2 = class {
  constructor(t2) {
    this._semaphore = new Te3(1, t2);
  }
  acquire() {
    return at2(this, void 0, void 0, function* () {
      let [, t2] = yield this._semaphore.acquire();
      return t2;
    });
  }
  runExclusive(t2) {
    return this._semaphore.runExclusive(() => t2());
  }
  isLocked() {
    return this._semaphore.isLocked();
  }
  waitForUnlock() {
    return this._semaphore.waitForUnlock();
  }
  release() {
    this._semaphore.isLocked() && this._semaphore.release();
  }
  cancel() {
    return this._semaphore.cancel();
  }
};
u();
var Me3 = class extends Ue2 {
  async init(t2, _3) {
    return this.pg = t2, { emscriptenOpts: { ..._3, preRun: [..._3.preRun || [], (n3) => {
      let a2 = n3.IDBFS;
      n3.FS.mkdirTree(`${R3}/${this.dataDir}`);
      let i2 = n3.FS.doTruncate;
      typeof i2 == "function" && (n3.FS.doTruncate = (l3, o4, s3) => {
        i2.call(n3.FS, l3, o4, s3), o4.mtime = o4.ctime = Date.now();
      }), n3.FS.mount(a2, {}, `${R3}/${this.dataDir}`), n3.FS.symlink(`${R3}/${this.dataDir}`, L3);
    }] } };
  }
  initialSyncFs() {
    return new Promise((t2, _3) => {
      this.pg.Module.FS.syncfs(true, (r3) => {
        r3 ? _3(r3) : t2();
      });
    });
  }
  syncToFs(t2) {
    return new Promise((_3, r3) => {
      this.pg.Module.FS.syncfs(false, (n3) => {
        n3 ? r3(n3) : _3();
      });
    });
  }
  async closeFs() {
    let t2 = this.pg.Module.IDBFS.dbs[this.dataDir];
    t2 && t2.close(), this.pg.Module.FS.quit();
  }
};
u();
var re = class extends Ue2 {
  async closeFs() {
    this.pg.Module.FS.quit();
  }
};
u();
u();
var Be2 = L(Ae2(), 1);
async function Pe3(e) {
  if (w2.IN_NODE) {
    let t2 = await Promise.resolve().then(() => __toESM(require_leer(), 1)), _3 = await Promise.resolve().then(() => __toESM(require_zlib(), 1)), { Writable: r3 } = await Promise.resolve().then(() => __toESM(require_stream(), 1)), { pipeline: n3 } = await Promise.resolve().then(() => __toESM(require_promises2(), 1));
    if (!t2.existsSync(e)) throw new Error(`Extension bundle not found: ${e}`);
    let a2 = _3.createGunzip(), i2 = [];
    return await n3(t2.createReadStream(e), a2, new r3({ write(l3, o4, s3) {
      i2.push(l3), s3();
    } })), new Blob(i2);
  } else {
    let t2 = await fetch(e.toString());
    if (!t2.ok || !t2.body) return null;
    if (t2.headers.get("Content-Encoding") === "gzip") return t2.blob();
    {
      let _3 = new DecompressionStream("gzip");
      return new Response(t2.body.pipeThrough(_3)).blob();
    }
  }
}
async function Ge2(e, t2) {
  for (let _3 in e.pg_extensions) {
    let r3;
    try {
      r3 = await e.pg_extensions[_3];
    } catch (n3) {
      console.error("Failed to fetch extension:", _3, n3);
      continue;
    }
    if (r3) {
      let n3 = new Uint8Array(await r3.arrayBuffer());
      await it2(e, _3, n3, t2);
    } else console.error("Could not get binary data for extension:", _3);
  }
}
function it2(e, t2, _3, r3) {
  let n3 = new Promise((i2) => i2());
  return Be2.default.untar(_3).sort((i2, l3) => i2.name > l3.name ? 1 : i2.name < l3.name ? -1 : 0).forEach((i2) => {
    if (i2.name.endsWith("/")) {
      let l3 = `${e.WASM_PREFIX}/${i2.name}`;
      e.FS.mkdirTree(l3);
    } else if (!i2.name.startsWith(".")) {
      let l3 = e.WASM_PREFIX + "/" + i2.name;
      if (i2.name.endsWith(".so")) {
        r3(`pgfs:ext preloading ${l3}`);
        let o4 = i2.name.split("/").pop(), s3 = lt2(l3);
        n3 = n3.then(() => new Promise((c3, p5) => {
          let d5 = (...f3) => {
            r3("pgfs:ext OK", l3, f3), c3();
          }, u4 = (...f3) => {
            r3("pgfs:ext FAIL", l3, f3), ce2(e.FS, l3, i2.data), c3();
          };
          e.FS.createPreloadedFile(s3, o4, i2.data, true, true, d5, u4, false);
        }));
      } else ce2(e.FS, l3, i2.data);
    }
  }), n3;
}
function ce2(e, t2, _3, r3) {
  try {
    let n3 = t2.substring(0, t2.lastIndexOf("/"));
    e.mkdirTree(n3), e.writeFile(t2, _3), r3 && e.chmod(t2, r3);
  } catch (n3) {
    throw console.error(`Error writing file ${t2}`, n3), n3;
  }
}
function lt2(e) {
  let t2 = e.lastIndexOf("/");
  return t2 > 0 ? e.slice(0, t2) : e;
}
u();
function Ue3(e) {
  let t2;
  if (e?.startsWith("file://")) {
    if (e = e.slice(7), !e) throw new Error("Invalid dataDir, must be a valid path");
    t2 = "nodefs";
  } else e?.startsWith("idb://") ? (e = e.slice(6), t2 = "idbfs") : e?.startsWith("opfs-ahp://") ? (e = e.slice(11), t2 = "opfs-ahp") : e?.startsWith("memfs2opfs://") ? (e = e.slice(13), t2 = "memfs2opfs") : !e || e?.startsWith("memory://") ? t2 = "memoryfs" : t2 = "nodefs";
  return { dataDir: e, fsType: t2 };
}
async function He3(e, t2) {
  let _3;
  if (e && t2 === "nodefs") {
    let { NodeFS: r3 } = await Promise.resolve().then(() => (init_nodefs(), nodefs_exports));
    _3 = new r3(e);
  } else if (e && t2 === "idbfs") _3 = new Me3(e);
  else if (e && t2 === "opfs-ahp") {
    let { OpfsAhpFS: r3 } = await Promise.resolve().then(() => (init_opfs_ahp(), opfs_ahp_exports));
    _3 = new r3(e);
  } else if (e && t2 === "memfs2opfs") {
    let { Memfs2OpfsFS: r3 } = await Promise.resolve().then(() => (init_memfs2opfs(), memfs2opfs_exports));
    _3 = new r3(e);
  } else _3 = new re();
  return _3;
}
u();
u();
async function ot2(moduleArg = {}) {
  var Module = moduleArg, ENVIRONMENT_IS_WEB = !!globalThis.window, ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope, ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != "renderer";
  if (ENVIRONMENT_IS_NODE) {
    let { createRequire: e } = await Promise.resolve().then(() => __toESM(require_leer(), 1));
    var require = e(import.meta.url);
  }
  Module.expectedDataFileDownloads || (Module.expectedDataFileDownloads = 0), Module.expectedDataFileDownloads++, (() => {
    var e = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, t2 = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
    if (!(e || t2)) {
      var _3 = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      (async function(r3) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var n3 = Module.locateFile ? Module.locateFile("pglite.data", "") : "pglite.data", a2 = r3.remote_package_size, i2, l3 = Module.getPreloadedPackage && Module.getPreloadedPackage(n3, a2);
        l3 || (i2 = (async function(s3, c3) {
          if (_3) {
            var p5 = require("fs").readFileSync(s3);
            return new Uint8Array(p5).buffer;
          }
          Module.dataFileDownloads || (Module.dataFileDownloads = {});
          try {
            var d5 = await fetch(s3);
          } catch (v5) {
            throw new Error(`Network Error: ${s3}`, { e: v5 });
          }
          if (!d5.ok) throw new Error(`${d5.status}: ${d5.url}`);
          let u4 = [], f3 = d5.headers, m8 = Number(f3.get("Content-Length") || c3), S4 = 0;
          Module.setStatus && Module.setStatus("Downloading data...");
          let b4 = d5.body.getReader();
          for (; ; ) {
            var { done: k5, value: P6 } = await b4.read();
            if (k5) break;
            u4.push(P6), S4 += P6.length, Module.dataFileDownloads[s3] = { loaded: S4, total: m8 };
            let v5 = 0, H4 = 0;
            for (let qe2 of Object.values(Module.dataFileDownloads)) v5 += qe2.loaded, H4 += qe2.total;
            Module.setStatus && Module.setStatus(`Downloading data... (${v5}/${H4})`);
          }
          let M3 = new Uint8Array(u4.map((v5) => v5.length).reduce((v5, H4) => v5 + H4, 0)), C4 = 0;
          for (let v5 of u4) M3.set(v5, C4), C4 += v5.length;
          return M3.buffer;
        })(n3, a2));
        async function o4(s3) {
          function c3(p5, d5) {
            if (!p5) throw new Error(d5);
          }
          s3.FS_createPath("/", "home", true, true), s3.FS_createPath("/home", "postgres", true, true), s3.FS_createPath("/", "pglite", true, true), s3.FS_createPath("/pglite", "bin", true, true), s3.FS_createPath("/pglite", "icu", true, true), s3.FS_createPath("/pglite/icu", "icudt76l", true, true), s3.FS_createPath("/pglite/icu/icudt76l", "coll", true, true), s3.FS_createPath("/pglite", "lib", true, true), s3.FS_createPath("/pglite/lib", "postgresql", true, true), s3.FS_createPath("/pglite/lib/postgresql", "pgxs", true, true), s3.FS_createPath("/pglite/lib/postgresql/pgxs", "config", true, true), s3.FS_createPath("/pglite/lib/postgresql/pgxs", "src", true, true), s3.FS_createPath("/pglite/lib/postgresql/pgxs/src", "makefiles", true, true), s3.FS_createPath("/pglite/lib/postgresql/pgxs/src", "test", true, true), s3.FS_createPath("/pglite/lib/postgresql/pgxs/src/test", "isolation", true, true), s3.FS_createPath("/pglite/lib/postgresql/pgxs/src/test", "regress", true, true), s3.FS_createPath("/pglite", "share", true, true), s3.FS_createPath("/pglite/share", "postgresql", true, true), s3.FS_createPath("/pglite/share/postgresql", "extension", true, true), s3.FS_createPath("/pglite/share/postgresql", "timezone", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Africa", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "America", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone/America", "Argentina", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone/America", "Indiana", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone/America", "Kentucky", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone/America", "North_Dakota", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Antarctica", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Arctic", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Asia", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Atlantic", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Australia", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Brazil", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Canada", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Chile", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Etc", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Europe", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Indian", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Mexico", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "Pacific", true, true), s3.FS_createPath("/pglite/share/postgresql/timezone", "US", true, true), s3.FS_createPath("/pglite/share/postgresql", "timezonesets", true, true), s3.FS_createPath("/pglite/share/postgresql", "tsearch_data", true, true), s3.addRunDependency("datafile_pglite.data"), s3.preloadResults || (s3.preloadResults = {}), s3.preloadResults["pglite.data"] = { fromCache: false }, l3 || (l3 = await i2), await (async function(p5) {
            c3(p5, "Loading data file failed."), c3(p5.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + p5.constructor.name);
            var d5 = new Uint8Array(p5);
            for (var u4 of r3.files) {
              var f3 = u4.filename, m8 = d5.subarray(u4.start, u4.end);
              s3.FS_createDataFile(f3, null, m8, true, true, true);
            }
            s3.removeRunDependency("datafile_pglite.data");
          })(l3);
        }
        Module.FS_createPath ? o4(Module) : (Module.preRun || (Module.preRun = []), Module.preRun.push(o4));
      })({ files: [{ filename: "/home/postgres/.pgpass", start: 0, end: 204 }, { filename: "/pglite/bin/initdb", start: 204, end: 223 }, { filename: "/pglite/bin/pg_dump", start: 223, end: 242 }, { filename: "/pglite/bin/postgres", start: 242, end: 261 }, { filename: "/pglite/icu/LICENSE", start: 261, end: 26748 }, { filename: "/pglite/icu/icudt76l/coll/root.res", start: 26748, end: 365756 }, { filename: "/pglite/icu/icudt76l/coll/ucadata.icu", start: 365756, end: 943260 }, { filename: "/pglite/lib/postgresql/cyrillic.so", start: 943260, end: 946763 }, { filename: "/pglite/lib/postgresql/dict_snowball.so", start: 946763, end: 1577201 }, { filename: "/pglite/lib/postgresql/euc2004_sjis2004.so", start: 1577201, end: 1579374 }, { filename: "/pglite/lib/postgresql/euc_jp_and_sjis.so", start: 1579374, end: 1584445 }, { filename: "/pglite/lib/postgresql/euc_tw_and_big5.so", start: 1584445, end: 1587472 }, { filename: "/pglite/lib/postgresql/latin2_and_win1250.so", start: 1587472, end: 1588377 }, { filename: "/pglite/lib/postgresql/libpqwalreceiver.so", start: 1588377, end: 1729963 }, { filename: "/pglite/lib/postgresql/pgoutput.so", start: 1729963, end: 1744356 }, { filename: "/pglite/lib/postgresql/pgrepack.so", start: 1744356, end: 1746491 }, { filename: "/pglite/lib/postgresql/pgxs/config/install-sh", start: 1746491, end: 1760488 }, { filename: "/pglite/lib/postgresql/pgxs/config/missing", start: 1760488, end: 1761836 }, { filename: "/pglite/lib/postgresql/pgxs/src/Makefile.global", start: 1761836, end: 1800373 }, { filename: "/pglite/lib/postgresql/pgxs/src/Makefile.port", start: 1800373, end: 1801567 }, { filename: "/pglite/lib/postgresql/pgxs/src/Makefile.shlib", start: 1801567, end: 1817321 }, { filename: "/pglite/lib/postgresql/pgxs/src/makefiles/pgxs.mk", start: 1817321, end: 1833533 }, { filename: "/pglite/lib/postgresql/pgxs/src/nls-global.mk", start: 1833533, end: 1840597 }, { filename: "/pglite/lib/postgresql/pgxs/src/test/isolation/isolationtester.js", start: 1840597, end: 1952363 }, { filename: "/pglite/lib/postgresql/pgxs/src/test/isolation/pg_isolation_regress.js", start: 1952363, end: 2068494 }, { filename: "/pglite/lib/postgresql/pgxs/src/test/regress/pg_regress.js", start: 2068494, end: 2184048 }, { filename: "/pglite/lib/postgresql/plpgsql.so", start: 2184048, end: 2342128 }, { filename: "/pglite/lib/postgresql/utf8_and_big5.so", start: 2342128, end: 2456958 }, { filename: "/pglite/lib/postgresql/utf8_and_cyrillic.so", start: 2456958, end: 2463015 }, { filename: "/pglite/lib/postgresql/utf8_and_euc2004.so", start: 2463015, end: 2668029 }, { filename: "/pglite/lib/postgresql/utf8_and_euc_cn.so", start: 2668029, end: 2743291 }, { filename: "/pglite/lib/postgresql/utf8_and_euc_jp.so", start: 2743291, end: 2894601 }, { filename: "/pglite/lib/postgresql/utf8_and_euc_kr.so", start: 2894601, end: 2997539 }, { filename: "/pglite/lib/postgresql/utf8_and_euc_tw.so", start: 2997539, end: 3197177 }, { filename: "/pglite/lib/postgresql/utf8_and_gb18030.so", start: 3197177, end: 3460581 }, { filename: "/pglite/lib/postgresql/utf8_and_gbk.so", start: 3460581, end: 3607195 }, { filename: "/pglite/lib/postgresql/utf8_and_iso8859.so", start: 3607195, end: 3630686 }, { filename: "/pglite/lib/postgresql/utf8_and_iso8859_1.so", start: 3630686, end: 3631779 }, { filename: "/pglite/lib/postgresql/utf8_and_johab.so", start: 3631779, end: 3793565 }, { filename: "/pglite/lib/postgresql/utf8_and_sjis.so", start: 3793565, end: 3875307 }, { filename: "/pglite/lib/postgresql/utf8_and_sjis2004.so", start: 3875307, end: 4002021 }, { filename: "/pglite/lib/postgresql/utf8_and_uhc.so", start: 4002021, end: 4169375 }, { filename: "/pglite/lib/postgresql/utf8_and_win.so", start: 4169375, end: 4195827 }, { filename: "/pglite/locale-a", start: 4195827, end: 4195852 }, { filename: "/pglite/password", start: 4195852, end: 4195860 }, { filename: "/pglite/pgstdin", start: 4195860, end: 4195879 }, { filename: "/pglite/pgstdout", start: 4195879, end: 4195898 }, { filename: "/pglite/share/postgresql/errcodes.txt", start: 4195898, end: 4229737 }, { filename: "/pglite/share/postgresql/extension/plpgsql--1.0.sql", start: 4229737, end: 4230395 }, { filename: "/pglite/share/postgresql/extension/plpgsql.control", start: 4230395, end: 4230588 }, { filename: "/pglite/share/postgresql/information_schema.sql", start: 4230588, end: 4344585 }, { filename: "/pglite/share/postgresql/pg_hba.conf.sample", start: 4344585, end: 4350134 }, { filename: "/pglite/share/postgresql/pg_hosts.conf.sample", start: 4350134, end: 4350328 }, { filename: "/pglite/share/postgresql/pg_ident.conf.sample", start: 4350328, end: 4353009 }, { filename: "/pglite/share/postgresql/pg_service.conf.sample", start: 4353009, end: 4353613 }, { filename: "/pglite/share/postgresql/postgres.bki", start: 4353613, end: 5331015 }, { filename: "/pglite/share/postgresql/postgresql.conf.sample", start: 5331015, end: 5377207 }, { filename: "/pglite/share/postgresql/psqlrc.sample", start: 5377207, end: 5377485 }, { filename: "/pglite/share/postgresql/snowball_create.sql", start: 5377485, end: 5426249 }, { filename: "/pglite/share/postgresql/sql_features.txt", start: 5426249, end: 5462011 }, { filename: "/pglite/share/postgresql/system_constraints.sql", start: 5462011, end: 5470906 }, { filename: "/pglite/share/postgresql/system_functions.sql", start: 5470906, end: 5481349 }, { filename: "/pglite/share/postgresql/system_views.sql", start: 5481349, end: 5539641 }, { filename: "/pglite/share/postgresql/timezone/Africa/Abidjan", start: 5539641, end: 5539789 }, { filename: "/pglite/share/postgresql/timezone/Africa/Accra", start: 5539789, end: 5539937 }, { filename: "/pglite/share/postgresql/timezone/Africa/Addis_Ababa", start: 5539937, end: 5540202 }, { filename: "/pglite/share/postgresql/timezone/Africa/Algiers", start: 5540202, end: 5540937 }, { filename: "/pglite/share/postgresql/timezone/Africa/Asmara", start: 5540937, end: 5541202 }, { filename: "/pglite/share/postgresql/timezone/Africa/Asmera", start: 5541202, end: 5541467 }, { filename: "/pglite/share/postgresql/timezone/Africa/Bamako", start: 5541467, end: 5541615 }, { filename: "/pglite/share/postgresql/timezone/Africa/Bangui", start: 5541615, end: 5541850 }, { filename: "/pglite/share/postgresql/timezone/Africa/Banjul", start: 5541850, end: 5541998 }, { filename: "/pglite/share/postgresql/timezone/Africa/Bissau", start: 5541998, end: 5542192 }, { filename: "/pglite/share/postgresql/timezone/Africa/Blantyre", start: 5542192, end: 5542341 }, { filename: "/pglite/share/postgresql/timezone/Africa/Brazzaville", start: 5542341, end: 5542576 }, { filename: "/pglite/share/postgresql/timezone/Africa/Bujumbura", start: 5542576, end: 5542725 }, { filename: "/pglite/share/postgresql/timezone/Africa/Cairo", start: 5542725, end: 5545124 }, { filename: "/pglite/share/postgresql/timezone/Africa/Casablanca", start: 5545124, end: 5546338 }, { filename: "/pglite/share/postgresql/timezone/Africa/Ceuta", start: 5546338, end: 5548390 }, { filename: "/pglite/share/postgresql/timezone/Africa/Conakry", start: 5548390, end: 5548538 }, { filename: "/pglite/share/postgresql/timezone/Africa/Dakar", start: 5548538, end: 5548686 }, { filename: "/pglite/share/postgresql/timezone/Africa/Dar_es_Salaam", start: 5548686, end: 5548951 }, { filename: "/pglite/share/postgresql/timezone/Africa/Djibouti", start: 5548951, end: 5549216 }, { filename: "/pglite/share/postgresql/timezone/Africa/Douala", start: 5549216, end: 5549451 }, { filename: "/pglite/share/postgresql/timezone/Africa/El_Aaiun", start: 5549451, end: 5550531 }, { filename: "/pglite/share/postgresql/timezone/Africa/Freetown", start: 5550531, end: 5550679 }, { filename: "/pglite/share/postgresql/timezone/Africa/Gaborone", start: 5550679, end: 5550828 }, { filename: "/pglite/share/postgresql/timezone/Africa/Harare", start: 5550828, end: 5550977 }, { filename: "/pglite/share/postgresql/timezone/Africa/Johannesburg", start: 5550977, end: 5551223 }, { filename: "/pglite/share/postgresql/timezone/Africa/Juba", start: 5551223, end: 5551902 }, { filename: "/pglite/share/postgresql/timezone/Africa/Kampala", start: 5551902, end: 5552167 }, { filename: "/pglite/share/postgresql/timezone/Africa/Khartoum", start: 5552167, end: 5552846 }, { filename: "/pglite/share/postgresql/timezone/Africa/Kigali", start: 5552846, end: 5552995 }, { filename: "/pglite/share/postgresql/timezone/Africa/Kinshasa", start: 5552995, end: 5553230 }, { filename: "/pglite/share/postgresql/timezone/Africa/Lagos", start: 5553230, end: 5553465 }, { filename: "/pglite/share/postgresql/timezone/Africa/Libreville", start: 5553465, end: 5553700 }, { filename: "/pglite/share/postgresql/timezone/Africa/Lome", start: 5553700, end: 5553848 }, { filename: "/pglite/share/postgresql/timezone/Africa/Luanda", start: 5553848, end: 5554083 }, { filename: "/pglite/share/postgresql/timezone/Africa/Lubumbashi", start: 5554083, end: 5554232 }, { filename: "/pglite/share/postgresql/timezone/Africa/Lusaka", start: 5554232, end: 5554381 }, { filename: "/pglite/share/postgresql/timezone/Africa/Malabo", start: 5554381, end: 5554616 }, { filename: "/pglite/share/postgresql/timezone/Africa/Maputo", start: 5554616, end: 5554765 }, { filename: "/pglite/share/postgresql/timezone/Africa/Maseru", start: 5554765, end: 5555011 }, { filename: "/pglite/share/postgresql/timezone/Africa/Mbabane", start: 5555011, end: 5555257 }, { filename: "/pglite/share/postgresql/timezone/Africa/Mogadishu", start: 5555257, end: 5555522 }, { filename: "/pglite/share/postgresql/timezone/Africa/Monrovia", start: 5555522, end: 5555730 }, { filename: "/pglite/share/postgresql/timezone/Africa/Nairobi", start: 5555730, end: 5555995 }, { filename: "/pglite/share/postgresql/timezone/Africa/Ndjamena", start: 5555995, end: 5556194 }, { filename: "/pglite/share/postgresql/timezone/Africa/Niamey", start: 5556194, end: 5556429 }, { filename: "/pglite/share/postgresql/timezone/Africa/Nouakchott", start: 5556429, end: 5556577 }, { filename: "/pglite/share/postgresql/timezone/Africa/Ouagadougou", start: 5556577, end: 5556725 }, { filename: "/pglite/share/postgresql/timezone/Africa/Porto-Novo", start: 5556725, end: 5556960 }, { filename: "/pglite/share/postgresql/timezone/Africa/Sao_Tome", start: 5556960, end: 5557214 }, { filename: "/pglite/share/postgresql/timezone/Africa/Timbuktu", start: 5557214, end: 5557362 }, { filename: "/pglite/share/postgresql/timezone/Africa/Tripoli", start: 5557362, end: 5557987 }, { filename: "/pglite/share/postgresql/timezone/Africa/Tunis", start: 5557987, end: 5558676 }, { filename: "/pglite/share/postgresql/timezone/Africa/Windhoek", start: 5558676, end: 5559631 }, { filename: "/pglite/share/postgresql/timezone/America/Adak", start: 5559631, end: 5561987 }, { filename: "/pglite/share/postgresql/timezone/America/Anchorage", start: 5561987, end: 5564358 }, { filename: "/pglite/share/postgresql/timezone/America/Anguilla", start: 5564358, end: 5564604 }, { filename: "/pglite/share/postgresql/timezone/America/Antigua", start: 5564604, end: 5564850 }, { filename: "/pglite/share/postgresql/timezone/America/Araguaina", start: 5564850, end: 5565734 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Buenos_Aires", start: 5565734, end: 5566810 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Catamarca", start: 5566810, end: 5567886 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/ComodRivadavia", start: 5567886, end: 5568962 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Cordoba", start: 5568962, end: 5570038 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Jujuy", start: 5570038, end: 5571086 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/La_Rioja", start: 5571086, end: 5572176 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Mendoza", start: 5572176, end: 5573252 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Rio_Gallegos", start: 5573252, end: 5574328 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Salta", start: 5574328, end: 5575376 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/San_Juan", start: 5575376, end: 5576466 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/San_Luis", start: 5576466, end: 5577568 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Tucuman", start: 5577568, end: 5578672 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Ushuaia", start: 5578672, end: 5579748 }, { filename: "/pglite/share/postgresql/timezone/America/Aruba", start: 5579748, end: 5579994 }, { filename: "/pglite/share/postgresql/timezone/America/Asuncion", start: 5579994, end: 5581652 }, { filename: "/pglite/share/postgresql/timezone/America/Atikokan", start: 5581652, end: 5581834 }, { filename: "/pglite/share/postgresql/timezone/America/Atka", start: 5581834, end: 5584190 }, { filename: "/pglite/share/postgresql/timezone/America/Bahia", start: 5584190, end: 5585214 }, { filename: "/pglite/share/postgresql/timezone/America/Bahia_Banderas", start: 5585214, end: 5586314 }, { filename: "/pglite/share/postgresql/timezone/America/Barbados", start: 5586314, end: 5586750 }, { filename: "/pglite/share/postgresql/timezone/America/Belem", start: 5586750, end: 5587326 }, { filename: "/pglite/share/postgresql/timezone/America/Belize", start: 5587326, end: 5588940 }, { filename: "/pglite/share/postgresql/timezone/America/Blanc-Sablon", start: 5588940, end: 5589186 }, { filename: "/pglite/share/postgresql/timezone/America/Boa_Vista", start: 5589186, end: 5589818 }, { filename: "/pglite/share/postgresql/timezone/America/Bogota", start: 5589818, end: 5590064 }, { filename: "/pglite/share/postgresql/timezone/America/Boise", start: 5590064, end: 5592474 }, { filename: "/pglite/share/postgresql/timezone/America/Buenos_Aires", start: 5592474, end: 5593550 }, { filename: "/pglite/share/postgresql/timezone/America/Cambridge_Bay", start: 5593550, end: 5595804 }, { filename: "/pglite/share/postgresql/timezone/America/Campo_Grande", start: 5595804, end: 5597248 }, { filename: "/pglite/share/postgresql/timezone/America/Cancun", start: 5597248, end: 5598112 }, { filename: "/pglite/share/postgresql/timezone/America/Caracas", start: 5598112, end: 5598376 }, { filename: "/pglite/share/postgresql/timezone/America/Catamarca", start: 5598376, end: 5599452 }, { filename: "/pglite/share/postgresql/timezone/America/Cayenne", start: 5599452, end: 5599650 }, { filename: "/pglite/share/postgresql/timezone/America/Cayman", start: 5599650, end: 5599832 }, { filename: "/pglite/share/postgresql/timezone/America/Chicago", start: 5599832, end: 5603424 }, { filename: "/pglite/share/postgresql/timezone/America/Chihuahua", start: 5603424, end: 5604526 }, { filename: "/pglite/share/postgresql/timezone/America/Ciudad_Juarez", start: 5604526, end: 5606064 }, { filename: "/pglite/share/postgresql/timezone/America/Coral_Harbour", start: 5606064, end: 5606246 }, { filename: "/pglite/share/postgresql/timezone/America/Cordoba", start: 5606246, end: 5607322 }, { filename: "/pglite/share/postgresql/timezone/America/Costa_Rica", start: 5607322, end: 5607638 }, { filename: "/pglite/share/postgresql/timezone/America/Coyhaique", start: 5607638, end: 5609778 }, { filename: "/pglite/share/postgresql/timezone/America/Creston", start: 5609778, end: 5610138 }, { filename: "/pglite/share/postgresql/timezone/America/Cuiaba", start: 5610138, end: 5611554 }, { filename: "/pglite/share/postgresql/timezone/America/Curacao", start: 5611554, end: 5611800 }, { filename: "/pglite/share/postgresql/timezone/America/Danmarkshavn", start: 5611800, end: 5612498 }, { filename: "/pglite/share/postgresql/timezone/America/Dawson", start: 5612498, end: 5614112 }, { filename: "/pglite/share/postgresql/timezone/America/Dawson_Creek", start: 5614112, end: 5615162 }, { filename: "/pglite/share/postgresql/timezone/America/Denver", start: 5615162, end: 5617622 }, { filename: "/pglite/share/postgresql/timezone/America/Detroit", start: 5617622, end: 5619852 }, { filename: "/pglite/share/postgresql/timezone/America/Dominica", start: 5619852, end: 5620098 }, { filename: "/pglite/share/postgresql/timezone/America/Edmonton", start: 5620098, end: 5622128 }, { filename: "/pglite/share/postgresql/timezone/America/Eirunepe", start: 5622128, end: 5622784 }, { filename: "/pglite/share/postgresql/timezone/America/El_Salvador", start: 5622784, end: 5623008 }, { filename: "/pglite/share/postgresql/timezone/America/Ensenada", start: 5623008, end: 5625914 }, { filename: "/pglite/share/postgresql/timezone/America/Fort_Nelson", start: 5625914, end: 5628154 }, { filename: "/pglite/share/postgresql/timezone/America/Fort_Wayne", start: 5628154, end: 5629836 }, { filename: "/pglite/share/postgresql/timezone/America/Fortaleza", start: 5629836, end: 5630552 }, { filename: "/pglite/share/postgresql/timezone/America/Glace_Bay", start: 5630552, end: 5632744 }, { filename: "/pglite/share/postgresql/timezone/America/Godthab", start: 5632744, end: 5634647 }, { filename: "/pglite/share/postgresql/timezone/America/Goose_Bay", start: 5634647, end: 5637857 }, { filename: "/pglite/share/postgresql/timezone/America/Grand_Turk", start: 5637857, end: 5639691 }, { filename: "/pglite/share/postgresql/timezone/America/Grenada", start: 5639691, end: 5639937 }, { filename: "/pglite/share/postgresql/timezone/America/Guadeloupe", start: 5639937, end: 5640183 }, { filename: "/pglite/share/postgresql/timezone/America/Guatemala", start: 5640183, end: 5640463 }, { filename: "/pglite/share/postgresql/timezone/America/Guayaquil", start: 5640463, end: 5640709 }, { filename: "/pglite/share/postgresql/timezone/America/Guyana", start: 5640709, end: 5640971 }, { filename: "/pglite/share/postgresql/timezone/America/Halifax", start: 5640971, end: 5644395 }, { filename: "/pglite/share/postgresql/timezone/America/Havana", start: 5644395, end: 5646783 }, { filename: "/pglite/share/postgresql/timezone/America/Hermosillo", start: 5646783, end: 5647171 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Indianapolis", start: 5647171, end: 5648853 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Knox", start: 5648853, end: 5651297 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Marengo", start: 5651297, end: 5653035 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Petersburg", start: 5653035, end: 5654955 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Tell_City", start: 5654955, end: 5656655 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Vevay", start: 5656655, end: 5658085 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Vincennes", start: 5658085, end: 5659795 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Winamac", start: 5659795, end: 5661589 }, { filename: "/pglite/share/postgresql/timezone/America/Indianapolis", start: 5661589, end: 5663271 }, { filename: "/pglite/share/postgresql/timezone/America/Inuvik", start: 5663271, end: 5665039 }, { filename: "/pglite/share/postgresql/timezone/America/Iqaluit", start: 5665039, end: 5667241 }, { filename: "/pglite/share/postgresql/timezone/America/Jamaica", start: 5667241, end: 5667723 }, { filename: "/pglite/share/postgresql/timezone/America/Jujuy", start: 5667723, end: 5668771 }, { filename: "/pglite/share/postgresql/timezone/America/Juneau", start: 5668771, end: 5671124 }, { filename: "/pglite/share/postgresql/timezone/America/Kentucky/Louisville", start: 5671124, end: 5673912 }, { filename: "/pglite/share/postgresql/timezone/America/Kentucky/Monticello", start: 5673912, end: 5676280 }, { filename: "/pglite/share/postgresql/timezone/America/Knox_IN", start: 5676280, end: 5678724 }, { filename: "/pglite/share/postgresql/timezone/America/Kralendijk", start: 5678724, end: 5678970 }, { filename: "/pglite/share/postgresql/timezone/America/La_Paz", start: 5678970, end: 5679202 }, { filename: "/pglite/share/postgresql/timezone/America/Lima", start: 5679202, end: 5679608 }, { filename: "/pglite/share/postgresql/timezone/America/Los_Angeles", start: 5679608, end: 5682460 }, { filename: "/pglite/share/postgresql/timezone/America/Louisville", start: 5682460, end: 5685248 }, { filename: "/pglite/share/postgresql/timezone/America/Lower_Princes", start: 5685248, end: 5685494 }, { filename: "/pglite/share/postgresql/timezone/America/Maceio", start: 5685494, end: 5686238 }, { filename: "/pglite/share/postgresql/timezone/America/Managua", start: 5686238, end: 5686668 }, { filename: "/pglite/share/postgresql/timezone/America/Manaus", start: 5686668, end: 5687272 }, { filename: "/pglite/share/postgresql/timezone/America/Marigot", start: 5687272, end: 5687518 }, { filename: "/pglite/share/postgresql/timezone/America/Martinique", start: 5687518, end: 5687750 }, { filename: "/pglite/share/postgresql/timezone/America/Matamoros", start: 5687750, end: 5689168 }, { filename: "/pglite/share/postgresql/timezone/America/Mazatlan", start: 5689168, end: 5690228 }, { filename: "/pglite/share/postgresql/timezone/America/Mendoza", start: 5690228, end: 5691304 }, { filename: "/pglite/share/postgresql/timezone/America/Menominee", start: 5691304, end: 5693578 }, { filename: "/pglite/share/postgresql/timezone/America/Merida", start: 5693578, end: 5694582 }, { filename: "/pglite/share/postgresql/timezone/America/Metlakatla", start: 5694582, end: 5696005 }, { filename: "/pglite/share/postgresql/timezone/America/Mexico_City", start: 5696005, end: 5697227 }, { filename: "/pglite/share/postgresql/timezone/America/Miquelon", start: 5697227, end: 5698893 }, { filename: "/pglite/share/postgresql/timezone/America/Moncton", start: 5698893, end: 5702047 }, { filename: "/pglite/share/postgresql/timezone/America/Monterrey", start: 5702047, end: 5703161 }, { filename: "/pglite/share/postgresql/timezone/America/Montevideo", start: 5703161, end: 5704671 }, { filename: "/pglite/share/postgresql/timezone/America/Montreal", start: 5704671, end: 5708165 }, { filename: "/pglite/share/postgresql/timezone/America/Montserrat", start: 5708165, end: 5708411 }, { filename: "/pglite/share/postgresql/timezone/America/Nassau", start: 5708411, end: 5711905 }, { filename: "/pglite/share/postgresql/timezone/America/New_York", start: 5711905, end: 5715457 }, { filename: "/pglite/share/postgresql/timezone/America/Nipigon", start: 5715457, end: 5718951 }, { filename: "/pglite/share/postgresql/timezone/America/Nome", start: 5718951, end: 5721318 }, { filename: "/pglite/share/postgresql/timezone/America/Noronha", start: 5721318, end: 5722034 }, { filename: "/pglite/share/postgresql/timezone/America/North_Dakota/Beulah", start: 5722034, end: 5724430 }, { filename: "/pglite/share/postgresql/timezone/America/North_Dakota/Center", start: 5724430, end: 5726826 }, { filename: "/pglite/share/postgresql/timezone/America/North_Dakota/New_Salem", start: 5726826, end: 5729222 }, { filename: "/pglite/share/postgresql/timezone/America/Nuuk", start: 5729222, end: 5731125 }, { filename: "/pglite/share/postgresql/timezone/America/Ojinaga", start: 5731125, end: 5732649 }, { filename: "/pglite/share/postgresql/timezone/America/Panama", start: 5732649, end: 5732831 }, { filename: "/pglite/share/postgresql/timezone/America/Pangnirtung", start: 5732831, end: 5735033 }, { filename: "/pglite/share/postgresql/timezone/America/Paramaribo", start: 5735033, end: 5735295 }, { filename: "/pglite/share/postgresql/timezone/America/Phoenix", start: 5735295, end: 5735655 }, { filename: "/pglite/share/postgresql/timezone/America/Port-au-Prince", start: 5735655, end: 5737089 }, { filename: "/pglite/share/postgresql/timezone/America/Port_of_Spain", start: 5737089, end: 5737335 }, { filename: "/pglite/share/postgresql/timezone/America/Porto_Acre", start: 5737335, end: 5737963 }, { filename: "/pglite/share/postgresql/timezone/America/Porto_Velho", start: 5737963, end: 5738539 }, { filename: "/pglite/share/postgresql/timezone/America/Puerto_Rico", start: 5738539, end: 5738785 }, { filename: "/pglite/share/postgresql/timezone/America/Punta_Arenas", start: 5738785, end: 5740701 }, { filename: "/pglite/share/postgresql/timezone/America/Rainy_River", start: 5740701, end: 5743267 }, { filename: "/pglite/share/postgresql/timezone/America/Rankin_Inlet", start: 5743267, end: 5745333 }, { filename: "/pglite/share/postgresql/timezone/America/Recife", start: 5745333, end: 5746049 }, { filename: "/pglite/share/postgresql/timezone/America/Regina", start: 5746049, end: 5747029 }, { filename: "/pglite/share/postgresql/timezone/America/Resolute", start: 5747029, end: 5749095 }, { filename: "/pglite/share/postgresql/timezone/America/Rio_Branco", start: 5749095, end: 5749723 }, { filename: "/pglite/share/postgresql/timezone/America/Rosario", start: 5749723, end: 5750799 }, { filename: "/pglite/share/postgresql/timezone/America/Santa_Isabel", start: 5750799, end: 5753705 }, { filename: "/pglite/share/postgresql/timezone/America/Santarem", start: 5753705, end: 5754307 }, { filename: "/pglite/share/postgresql/timezone/America/Santiago", start: 5754307, end: 5756836 }, { filename: "/pglite/share/postgresql/timezone/America/Santo_Domingo", start: 5756836, end: 5757294 }, { filename: "/pglite/share/postgresql/timezone/America/Sao_Paulo", start: 5757294, end: 5758738 }, { filename: "/pglite/share/postgresql/timezone/America/Scoresbysund", start: 5758738, end: 5760687 }, { filename: "/pglite/share/postgresql/timezone/America/Shiprock", start: 5760687, end: 5763147 }, { filename: "/pglite/share/postgresql/timezone/America/Sitka", start: 5763147, end: 5765476 }, { filename: "/pglite/share/postgresql/timezone/America/St_Barthelemy", start: 5765476, end: 5765722 }, { filename: "/pglite/share/postgresql/timezone/America/St_Johns", start: 5765722, end: 5769377 }, { filename: "/pglite/share/postgresql/timezone/America/St_Kitts", start: 5769377, end: 5769623 }, { filename: "/pglite/share/postgresql/timezone/America/St_Lucia", start: 5769623, end: 5769869 }, { filename: "/pglite/share/postgresql/timezone/America/St_Thomas", start: 5769869, end: 5770115 }, { filename: "/pglite/share/postgresql/timezone/America/St_Vincent", start: 5770115, end: 5770361 }, { filename: "/pglite/share/postgresql/timezone/America/Swift_Current", start: 5770361, end: 5770921 }, { filename: "/pglite/share/postgresql/timezone/America/Tegucigalpa", start: 5770921, end: 5771173 }, { filename: "/pglite/share/postgresql/timezone/America/Thule", start: 5771173, end: 5772675 }, { filename: "/pglite/share/postgresql/timezone/America/Thunder_Bay", start: 5772675, end: 5776169 }, { filename: "/pglite/share/postgresql/timezone/America/Tijuana", start: 5776169, end: 5779075 }, { filename: "/pglite/share/postgresql/timezone/America/Toronto", start: 5779075, end: 5782569 }, { filename: "/pglite/share/postgresql/timezone/America/Tortola", start: 5782569, end: 5782815 }, { filename: "/pglite/share/postgresql/timezone/America/Vancouver", start: 5782815, end: 5785405 }, { filename: "/pglite/share/postgresql/timezone/America/Virgin", start: 5785405, end: 5785651 }, { filename: "/pglite/share/postgresql/timezone/America/Whitehorse", start: 5785651, end: 5787265 }, { filename: "/pglite/share/postgresql/timezone/America/Winnipeg", start: 5787265, end: 5789831 }, { filename: "/pglite/share/postgresql/timezone/America/Yakutat", start: 5789831, end: 5792136 }, { filename: "/pglite/share/postgresql/timezone/America/Yellowknife", start: 5792136, end: 5794166 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Casey", start: 5794166, end: 5794603 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Davis", start: 5794603, end: 5794900 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/DumontDUrville", start: 5794900, end: 5795086 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Macquarie", start: 5795086, end: 5797346 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Mawson", start: 5797346, end: 5797545 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/McMurdo", start: 5797545, end: 5799982 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Palmer", start: 5799982, end: 5801400 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Rothera", start: 5801400, end: 5801564 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/South_Pole", start: 5801564, end: 5804001 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Syowa", start: 5804001, end: 5804166 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Troll", start: 5804166, end: 5805328 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Vostok", start: 5805328, end: 5805555 }, { filename: "/pglite/share/postgresql/timezone/Arctic/Longyearbyen", start: 5805555, end: 5807853 }, { filename: "/pglite/share/postgresql/timezone/Asia/Aden", start: 5807853, end: 5808018 }, { filename: "/pglite/share/postgresql/timezone/Asia/Almaty", start: 5808018, end: 5809015 }, { filename: "/pglite/share/postgresql/timezone/Asia/Amman", start: 5809015, end: 5810462 }, { filename: "/pglite/share/postgresql/timezone/Asia/Anadyr", start: 5810462, end: 5811650 }, { filename: "/pglite/share/postgresql/timezone/Asia/Aqtau", start: 5811650, end: 5812633 }, { filename: "/pglite/share/postgresql/timezone/Asia/Aqtobe", start: 5812633, end: 5813644 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ashgabat", start: 5813644, end: 5814263 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ashkhabad", start: 5814263, end: 5814882 }, { filename: "/pglite/share/postgresql/timezone/Asia/Atyrau", start: 5814882, end: 5815873 }, { filename: "/pglite/share/postgresql/timezone/Asia/Baghdad", start: 5815873, end: 5816856 }, { filename: "/pglite/share/postgresql/timezone/Asia/Bahrain", start: 5816856, end: 5817055 }, { filename: "/pglite/share/postgresql/timezone/Asia/Baku", start: 5817055, end: 5818282 }, { filename: "/pglite/share/postgresql/timezone/Asia/Bangkok", start: 5818282, end: 5818481 }, { filename: "/pglite/share/postgresql/timezone/Asia/Barnaul", start: 5818481, end: 5819702 }, { filename: "/pglite/share/postgresql/timezone/Asia/Beirut", start: 5819702, end: 5821856 }, { filename: "/pglite/share/postgresql/timezone/Asia/Bishkek", start: 5821856, end: 5822839 }, { filename: "/pglite/share/postgresql/timezone/Asia/Brunei", start: 5822839, end: 5823322 }, { filename: "/pglite/share/postgresql/timezone/Asia/Calcutta", start: 5823322, end: 5823607 }, { filename: "/pglite/share/postgresql/timezone/Asia/Chita", start: 5823607, end: 5824828 }, { filename: "/pglite/share/postgresql/timezone/Asia/Choibalsan", start: 5824828, end: 5825719 }, { filename: "/pglite/share/postgresql/timezone/Asia/Chongqing", start: 5825719, end: 5826280 }, { filename: "/pglite/share/postgresql/timezone/Asia/Chungking", start: 5826280, end: 5826841 }, { filename: "/pglite/share/postgresql/timezone/Asia/Colombo", start: 5826841, end: 5827213 }, { filename: "/pglite/share/postgresql/timezone/Asia/Dacca", start: 5827213, end: 5827550 }, { filename: "/pglite/share/postgresql/timezone/Asia/Damascus", start: 5827550, end: 5829437 }, { filename: "/pglite/share/postgresql/timezone/Asia/Dhaka", start: 5829437, end: 5829774 }, { filename: "/pglite/share/postgresql/timezone/Asia/Dili", start: 5829774, end: 5830045 }, { filename: "/pglite/share/postgresql/timezone/Asia/Dubai", start: 5830045, end: 5830210 }, { filename: "/pglite/share/postgresql/timezone/Asia/Dushanbe", start: 5830210, end: 5830801 }, { filename: "/pglite/share/postgresql/timezone/Asia/Famagusta", start: 5830801, end: 5832829 }, { filename: "/pglite/share/postgresql/timezone/Asia/Gaza", start: 5832829, end: 5836673 }, { filename: "/pglite/share/postgresql/timezone/Asia/Harbin", start: 5836673, end: 5837234 }, { filename: "/pglite/share/postgresql/timezone/Asia/Hebron", start: 5837234, end: 5841106 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ho_Chi_Minh", start: 5841106, end: 5841457 }, { filename: "/pglite/share/postgresql/timezone/Asia/Hong_Kong", start: 5841457, end: 5842690 }, { filename: "/pglite/share/postgresql/timezone/Asia/Hovd", start: 5842690, end: 5843581 }, { filename: "/pglite/share/postgresql/timezone/Asia/Irkutsk", start: 5843581, end: 5844824 }, { filename: "/pglite/share/postgresql/timezone/Asia/Istanbul", start: 5844824, end: 5846771 }, { filename: "/pglite/share/postgresql/timezone/Asia/Jakarta", start: 5846771, end: 5847154 }, { filename: "/pglite/share/postgresql/timezone/Asia/Jayapura", start: 5847154, end: 5847375 }, { filename: "/pglite/share/postgresql/timezone/Asia/Jerusalem", start: 5847375, end: 5849763 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kabul", start: 5849763, end: 5849971 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kamchatka", start: 5849971, end: 5851137 }, { filename: "/pglite/share/postgresql/timezone/Asia/Karachi", start: 5851137, end: 5851516 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kashgar", start: 5851516, end: 5851681 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kathmandu", start: 5851681, end: 5851893 }, { filename: "/pglite/share/postgresql/timezone/Asia/Katmandu", start: 5851893, end: 5852105 }, { filename: "/pglite/share/postgresql/timezone/Asia/Khandyga", start: 5852105, end: 5853376 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kolkata", start: 5853376, end: 5853661 }, { filename: "/pglite/share/postgresql/timezone/Asia/Krasnoyarsk", start: 5853661, end: 5854868 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kuala_Lumpur", start: 5854868, end: 5855283 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kuching", start: 5855283, end: 5855766 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kuwait", start: 5855766, end: 5855931 }, { filename: "/pglite/share/postgresql/timezone/Asia/Macao", start: 5855931, end: 5857158 }, { filename: "/pglite/share/postgresql/timezone/Asia/Macau", start: 5857158, end: 5858385 }, { filename: "/pglite/share/postgresql/timezone/Asia/Magadan", start: 5858385, end: 5859607 }, { filename: "/pglite/share/postgresql/timezone/Asia/Makassar", start: 5859607, end: 5859861 }, { filename: "/pglite/share/postgresql/timezone/Asia/Manila", start: 5859861, end: 5860283 }, { filename: "/pglite/share/postgresql/timezone/Asia/Muscat", start: 5860283, end: 5860448 }, { filename: "/pglite/share/postgresql/timezone/Asia/Nicosia", start: 5860448, end: 5862450 }, { filename: "/pglite/share/postgresql/timezone/Asia/Novokuznetsk", start: 5862450, end: 5863615 }, { filename: "/pglite/share/postgresql/timezone/Asia/Novosibirsk", start: 5863615, end: 5864836 }, { filename: "/pglite/share/postgresql/timezone/Asia/Omsk", start: 5864836, end: 5866043 }, { filename: "/pglite/share/postgresql/timezone/Asia/Oral", start: 5866043, end: 5867048 }, { filename: "/pglite/share/postgresql/timezone/Asia/Phnom_Penh", start: 5867048, end: 5867247 }, { filename: "/pglite/share/postgresql/timezone/Asia/Pontianak", start: 5867247, end: 5867600 }, { filename: "/pglite/share/postgresql/timezone/Asia/Pyongyang", start: 5867600, end: 5867837 }, { filename: "/pglite/share/postgresql/timezone/Asia/Qatar", start: 5867837, end: 5868036 }, { filename: "/pglite/share/postgresql/timezone/Asia/Qostanay", start: 5868036, end: 5869075 }, { filename: "/pglite/share/postgresql/timezone/Asia/Qyzylorda", start: 5869075, end: 5870100 }, { filename: "/pglite/share/postgresql/timezone/Asia/Rangoon", start: 5870100, end: 5870368 }, { filename: "/pglite/share/postgresql/timezone/Asia/Riyadh", start: 5870368, end: 5870533 }, { filename: "/pglite/share/postgresql/timezone/Asia/Saigon", start: 5870533, end: 5870884 }, { filename: "/pglite/share/postgresql/timezone/Asia/Sakhalin", start: 5870884, end: 5872086 }, { filename: "/pglite/share/postgresql/timezone/Asia/Samarkand", start: 5872086, end: 5872663 }, { filename: "/pglite/share/postgresql/timezone/Asia/Seoul", start: 5872663, end: 5873280 }, { filename: "/pglite/share/postgresql/timezone/Asia/Shanghai", start: 5873280, end: 5873841 }, { filename: "/pglite/share/postgresql/timezone/Asia/Singapore", start: 5873841, end: 5874256 }, { filename: "/pglite/share/postgresql/timezone/Asia/Srednekolymsk", start: 5874256, end: 5875464 }, { filename: "/pglite/share/postgresql/timezone/Asia/Taipei", start: 5875464, end: 5876225 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tashkent", start: 5876225, end: 5876816 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tbilisi", start: 5876816, end: 5877851 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tehran", start: 5877851, end: 5879113 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tel_Aviv", start: 5879113, end: 5881501 }, { filename: "/pglite/share/postgresql/timezone/Asia/Thimbu", start: 5881501, end: 5881704 }, { filename: "/pglite/share/postgresql/timezone/Asia/Thimphu", start: 5881704, end: 5881907 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tokyo", start: 5881907, end: 5882216 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tomsk", start: 5882216, end: 5883437 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ujung_Pandang", start: 5883437, end: 5883691 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ulaanbaatar", start: 5883691, end: 5884582 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ulan_Bator", start: 5884582, end: 5885473 }, { filename: "/pglite/share/postgresql/timezone/Asia/Urumqi", start: 5885473, end: 5885638 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ust-Nera", start: 5885638, end: 5886890 }, { filename: "/pglite/share/postgresql/timezone/Asia/Vientiane", start: 5886890, end: 5887089 }, { filename: "/pglite/share/postgresql/timezone/Asia/Vladivostok", start: 5887089, end: 5888297 }, { filename: "/pglite/share/postgresql/timezone/Asia/Yakutsk", start: 5888297, end: 5889504 }, { filename: "/pglite/share/postgresql/timezone/Asia/Yangon", start: 5889504, end: 5889772 }, { filename: "/pglite/share/postgresql/timezone/Asia/Yekaterinburg", start: 5889772, end: 5891015 }, { filename: "/pglite/share/postgresql/timezone/Asia/Yerevan", start: 5891015, end: 5892166 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Azores", start: 5892166, end: 5895622 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Bermuda", start: 5895622, end: 5898018 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Canary", start: 5898018, end: 5899915 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Cape_Verde", start: 5899915, end: 5900185 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Faeroe", start: 5900185, end: 5902e3 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Faroe", start: 5902e3, end: 5903815 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Jan_Mayen", start: 5903815, end: 5906113 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Madeira", start: 5906113, end: 5909490 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Reykjavik", start: 5909490, end: 5909638 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/South_Georgia", start: 5909638, end: 5909802 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/St_Helena", start: 5909802, end: 5909950 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Stanley", start: 5909950, end: 5911164 }, { filename: "/pglite/share/postgresql/timezone/Australia/ACT", start: 5911164, end: 5913354 }, { filename: "/pglite/share/postgresql/timezone/Australia/Adelaide", start: 5913354, end: 5915562 }, { filename: "/pglite/share/postgresql/timezone/Australia/Brisbane", start: 5915562, end: 5915981 }, { filename: "/pglite/share/postgresql/timezone/Australia/Broken_Hill", start: 5915981, end: 5918210 }, { filename: "/pglite/share/postgresql/timezone/Australia/Canberra", start: 5918210, end: 5920400 }, { filename: "/pglite/share/postgresql/timezone/Australia/Currie", start: 5920400, end: 5922758 }, { filename: "/pglite/share/postgresql/timezone/Australia/Darwin", start: 5922758, end: 5923083 }, { filename: "/pglite/share/postgresql/timezone/Australia/Eucla", start: 5923083, end: 5923553 }, { filename: "/pglite/share/postgresql/timezone/Australia/Hobart", start: 5923553, end: 5925911 }, { filename: "/pglite/share/postgresql/timezone/Australia/LHI", start: 5925911, end: 5927771 }, { filename: "/pglite/share/postgresql/timezone/Australia/Lindeman", start: 5927771, end: 5928246 }, { filename: "/pglite/share/postgresql/timezone/Australia/Lord_Howe", start: 5928246, end: 5930106 }, { filename: "/pglite/share/postgresql/timezone/Australia/Melbourne", start: 5930106, end: 5932296 }, { filename: "/pglite/share/postgresql/timezone/Australia/NSW", start: 5932296, end: 5934486 }, { filename: "/pglite/share/postgresql/timezone/Australia/North", start: 5934486, end: 5934811 }, { filename: "/pglite/share/postgresql/timezone/Australia/Perth", start: 5934811, end: 5935257 }, { filename: "/pglite/share/postgresql/timezone/Australia/Queensland", start: 5935257, end: 5935676 }, { filename: "/pglite/share/postgresql/timezone/Australia/South", start: 5935676, end: 5937884 }, { filename: "/pglite/share/postgresql/timezone/Australia/Sydney", start: 5937884, end: 5940074 }, { filename: "/pglite/share/postgresql/timezone/Australia/Tasmania", start: 5940074, end: 5942432 }, { filename: "/pglite/share/postgresql/timezone/Australia/Victoria", start: 5942432, end: 5944622 }, { filename: "/pglite/share/postgresql/timezone/Australia/West", start: 5944622, end: 5945068 }, { filename: "/pglite/share/postgresql/timezone/Australia/Yancowinna", start: 5945068, end: 5947297 }, { filename: "/pglite/share/postgresql/timezone/Brazil/Acre", start: 5947297, end: 5947925 }, { filename: "/pglite/share/postgresql/timezone/Brazil/DeNoronha", start: 5947925, end: 5948641 }, { filename: "/pglite/share/postgresql/timezone/Brazil/East", start: 5948641, end: 5950085 }, { filename: "/pglite/share/postgresql/timezone/Brazil/West", start: 5950085, end: 5950689 }, { filename: "/pglite/share/postgresql/timezone/CET", start: 5950689, end: 5953622 }, { filename: "/pglite/share/postgresql/timezone/CST6CDT", start: 5953622, end: 5955870 }, { filename: "/pglite/share/postgresql/timezone/Canada/Atlantic", start: 5955870, end: 5959294 }, { filename: "/pglite/share/postgresql/timezone/Canada/Central", start: 5959294, end: 5961860 }, { filename: "/pglite/share/postgresql/timezone/Canada/Eastern", start: 5961860, end: 5965354 }, { filename: "/pglite/share/postgresql/timezone/Canada/Mountain", start: 5965354, end: 5967384 }, { filename: "/pglite/share/postgresql/timezone/Canada/Newfoundland", start: 5967384, end: 5971039 }, { filename: "/pglite/share/postgresql/timezone/Canada/Pacific", start: 5971039, end: 5973629 }, { filename: "/pglite/share/postgresql/timezone/Canada/Saskatchewan", start: 5973629, end: 5974609 }, { filename: "/pglite/share/postgresql/timezone/Canada/Yukon", start: 5974609, end: 5976223 }, { filename: "/pglite/share/postgresql/timezone/Chile/Continental", start: 5976223, end: 5978752 }, { filename: "/pglite/share/postgresql/timezone/Chile/EasterIsland", start: 5978752, end: 5980985 }, { filename: "/pglite/share/postgresql/timezone/Cuba", start: 5980985, end: 5983373 }, { filename: "/pglite/share/postgresql/timezone/EET", start: 5983373, end: 5985635 }, { filename: "/pglite/share/postgresql/timezone/EST", start: 5985635, end: 5985817 }, { filename: "/pglite/share/postgresql/timezone/EST5EDT", start: 5985817, end: 5988065 }, { filename: "/pglite/share/postgresql/timezone/Egypt", start: 5988065, end: 5990464 }, { filename: "/pglite/share/postgresql/timezone/Eire", start: 5990464, end: 5993956 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT", start: 5993956, end: 5994070 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+0", start: 5994070, end: 5994184 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+1", start: 5994184, end: 5994300 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+10", start: 5994300, end: 5994417 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+11", start: 5994417, end: 5994534 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+12", start: 5994534, end: 5994651 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+2", start: 5994651, end: 5994767 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+3", start: 5994767, end: 5994883 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+4", start: 5994883, end: 5994999 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+5", start: 5994999, end: 5995115 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+6", start: 5995115, end: 5995231 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+7", start: 5995231, end: 5995347 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+8", start: 5995347, end: 5995463 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+9", start: 5995463, end: 5995579 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-0", start: 5995579, end: 5995693 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-1", start: 5995693, end: 5995810 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-10", start: 5995810, end: 5995928 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-11", start: 5995928, end: 5996046 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-12", start: 5996046, end: 5996164 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-13", start: 5996164, end: 5996282 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-14", start: 5996282, end: 5996400 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-2", start: 5996400, end: 5996517 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-3", start: 5996517, end: 5996634 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-4", start: 5996634, end: 5996751 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-5", start: 5996751, end: 5996868 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-6", start: 5996868, end: 5996985 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-7", start: 5996985, end: 5997102 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-8", start: 5997102, end: 5997219 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-9", start: 5997219, end: 5997336 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT0", start: 5997336, end: 5997450 }, { filename: "/pglite/share/postgresql/timezone/Etc/Greenwich", start: 5997450, end: 5997564 }, { filename: "/pglite/share/postgresql/timezone/Etc/UCT", start: 5997564, end: 5997678 }, { filename: "/pglite/share/postgresql/timezone/Etc/UTC", start: 5997678, end: 5997792 }, { filename: "/pglite/share/postgresql/timezone/Etc/Universal", start: 5997792, end: 5997906 }, { filename: "/pglite/share/postgresql/timezone/Etc/Zulu", start: 5997906, end: 5998020 }, { filename: "/pglite/share/postgresql/timezone/Europe/Amsterdam", start: 5998020, end: 6000953 }, { filename: "/pglite/share/postgresql/timezone/Europe/Andorra", start: 6000953, end: 6002695 }, { filename: "/pglite/share/postgresql/timezone/Europe/Astrakhan", start: 6002695, end: 6003860 }, { filename: "/pglite/share/postgresql/timezone/Europe/Athens", start: 6003860, end: 6006122 }, { filename: "/pglite/share/postgresql/timezone/Europe/Belfast", start: 6006122, end: 6009786 }, { filename: "/pglite/share/postgresql/timezone/Europe/Belgrade", start: 6009786, end: 6011706 }, { filename: "/pglite/share/postgresql/timezone/Europe/Berlin", start: 6011706, end: 6014004 }, { filename: "/pglite/share/postgresql/timezone/Europe/Bratislava", start: 6014004, end: 6016305 }, { filename: "/pglite/share/postgresql/timezone/Europe/Brussels", start: 6016305, end: 6019238 }, { filename: "/pglite/share/postgresql/timezone/Europe/Bucharest", start: 6019238, end: 6021422 }, { filename: "/pglite/share/postgresql/timezone/Europe/Budapest", start: 6021422, end: 6023790 }, { filename: "/pglite/share/postgresql/timezone/Europe/Busingen", start: 6023790, end: 6025699 }, { filename: "/pglite/share/postgresql/timezone/Europe/Chisinau", start: 6025699, end: 6028123 }, { filename: "/pglite/share/postgresql/timezone/Europe/Copenhagen", start: 6028123, end: 6030421 }, { filename: "/pglite/share/postgresql/timezone/Europe/Dublin", start: 6030421, end: 6033913 }, { filename: "/pglite/share/postgresql/timezone/Europe/Gibraltar", start: 6033913, end: 6036981 }, { filename: "/pglite/share/postgresql/timezone/Europe/Guernsey", start: 6036981, end: 6040645 }, { filename: "/pglite/share/postgresql/timezone/Europe/Helsinki", start: 6040645, end: 6042545 }, { filename: "/pglite/share/postgresql/timezone/Europe/Isle_of_Man", start: 6042545, end: 6046209 }, { filename: "/pglite/share/postgresql/timezone/Europe/Istanbul", start: 6046209, end: 6048156 }, { filename: "/pglite/share/postgresql/timezone/Europe/Jersey", start: 6048156, end: 6051820 }, { filename: "/pglite/share/postgresql/timezone/Europe/Kaliningrad", start: 6051820, end: 6053313 }, { filename: "/pglite/share/postgresql/timezone/Europe/Kiev", start: 6053313, end: 6055433 }, { filename: "/pglite/share/postgresql/timezone/Europe/Kirov", start: 6055433, end: 6056618 }, { filename: "/pglite/share/postgresql/timezone/Europe/Kyiv", start: 6056618, end: 6058738 }, { filename: "/pglite/share/postgresql/timezone/Europe/Lisbon", start: 6058738, end: 6062265 }, { filename: "/pglite/share/postgresql/timezone/Europe/Ljubljana", start: 6062265, end: 6064185 }, { filename: "/pglite/share/postgresql/timezone/Europe/London", start: 6064185, end: 6067849 }, { filename: "/pglite/share/postgresql/timezone/Europe/Luxembourg", start: 6067849, end: 6070782 }, { filename: "/pglite/share/postgresql/timezone/Europe/Madrid", start: 6070782, end: 6073396 }, { filename: "/pglite/share/postgresql/timezone/Europe/Malta", start: 6073396, end: 6076016 }, { filename: "/pglite/share/postgresql/timezone/Europe/Mariehamn", start: 6076016, end: 6077916 }, { filename: "/pglite/share/postgresql/timezone/Europe/Minsk", start: 6077916, end: 6079237 }, { filename: "/pglite/share/postgresql/timezone/Europe/Monaco", start: 6079237, end: 6082199 }, { filename: "/pglite/share/postgresql/timezone/Europe/Moscow", start: 6082199, end: 6083734 }, { filename: "/pglite/share/postgresql/timezone/Europe/Nicosia", start: 6083734, end: 6085736 }, { filename: "/pglite/share/postgresql/timezone/Europe/Oslo", start: 6085736, end: 6088034 }, { filename: "/pglite/share/postgresql/timezone/Europe/Paris", start: 6088034, end: 6090996 }, { filename: "/pglite/share/postgresql/timezone/Europe/Podgorica", start: 6090996, end: 6092916 }, { filename: "/pglite/share/postgresql/timezone/Europe/Prague", start: 6092916, end: 6095217 }, { filename: "/pglite/share/postgresql/timezone/Europe/Riga", start: 6095217, end: 6097415 }, { filename: "/pglite/share/postgresql/timezone/Europe/Rome", start: 6097415, end: 6100056 }, { filename: "/pglite/share/postgresql/timezone/Europe/Samara", start: 6100056, end: 6101271 }, { filename: "/pglite/share/postgresql/timezone/Europe/San_Marino", start: 6101271, end: 6103912 }, { filename: "/pglite/share/postgresql/timezone/Europe/Sarajevo", start: 6103912, end: 6105832 }, { filename: "/pglite/share/postgresql/timezone/Europe/Saratov", start: 6105832, end: 6107015 }, { filename: "/pglite/share/postgresql/timezone/Europe/Simferopol", start: 6107015, end: 6108484 }, { filename: "/pglite/share/postgresql/timezone/Europe/Skopje", start: 6108484, end: 6110404 }, { filename: "/pglite/share/postgresql/timezone/Europe/Sofia", start: 6110404, end: 6112481 }, { filename: "/pglite/share/postgresql/timezone/Europe/Stockholm", start: 6112481, end: 6114779 }, { filename: "/pglite/share/postgresql/timezone/Europe/Tallinn", start: 6114779, end: 6116927 }, { filename: "/pglite/share/postgresql/timezone/Europe/Tirane", start: 6116927, end: 6119011 }, { filename: "/pglite/share/postgresql/timezone/Europe/Tiraspol", start: 6119011, end: 6121435 }, { filename: "/pglite/share/postgresql/timezone/Europe/Ulyanovsk", start: 6121435, end: 6122702 }, { filename: "/pglite/share/postgresql/timezone/Europe/Uzhgorod", start: 6122702, end: 6124822 }, { filename: "/pglite/share/postgresql/timezone/Europe/Vaduz", start: 6124822, end: 6126731 }, { filename: "/pglite/share/postgresql/timezone/Europe/Vatican", start: 6126731, end: 6129372 }, { filename: "/pglite/share/postgresql/timezone/Europe/Vienna", start: 6129372, end: 6131572 }, { filename: "/pglite/share/postgresql/timezone/Europe/Vilnius", start: 6131572, end: 6133734 }, { filename: "/pglite/share/postgresql/timezone/Europe/Volgograd", start: 6133734, end: 6134927 }, { filename: "/pglite/share/postgresql/timezone/Europe/Warsaw", start: 6134927, end: 6137581 }, { filename: "/pglite/share/postgresql/timezone/Europe/Zagreb", start: 6137581, end: 6139501 }, { filename: "/pglite/share/postgresql/timezone/Europe/Zaporozhye", start: 6139501, end: 6141621 }, { filename: "/pglite/share/postgresql/timezone/Europe/Zurich", start: 6141621, end: 6143530 }, { filename: "/pglite/share/postgresql/timezone/Factory", start: 6143530, end: 6143646 }, { filename: "/pglite/share/postgresql/timezone/GB", start: 6143646, end: 6147310 }, { filename: "/pglite/share/postgresql/timezone/GB-Eire", start: 6147310, end: 6150974 }, { filename: "/pglite/share/postgresql/timezone/GMT", start: 6150974, end: 6151088 }, { filename: "/pglite/share/postgresql/timezone/GMT+0", start: 6151088, end: 6151202 }, { filename: "/pglite/share/postgresql/timezone/GMT-0", start: 6151202, end: 6151316 }, { filename: "/pglite/share/postgresql/timezone/GMT0", start: 6151316, end: 6151430 }, { filename: "/pglite/share/postgresql/timezone/Greenwich", start: 6151430, end: 6151544 }, { filename: "/pglite/share/postgresql/timezone/HST", start: 6151544, end: 6151873 }, { filename: "/pglite/share/postgresql/timezone/Hongkong", start: 6151873, end: 6153106 }, { filename: "/pglite/share/postgresql/timezone/Iceland", start: 6153106, end: 6153254 }, { filename: "/pglite/share/postgresql/timezone/Indian/Antananarivo", start: 6153254, end: 6153519 }, { filename: "/pglite/share/postgresql/timezone/Indian/Chagos", start: 6153519, end: 6153718 }, { filename: "/pglite/share/postgresql/timezone/Indian/Christmas", start: 6153718, end: 6153917 }, { filename: "/pglite/share/postgresql/timezone/Indian/Cocos", start: 6153917, end: 6154185 }, { filename: "/pglite/share/postgresql/timezone/Indian/Comoro", start: 6154185, end: 6154450 }, { filename: "/pglite/share/postgresql/timezone/Indian/Kerguelen", start: 6154450, end: 6154649 }, { filename: "/pglite/share/postgresql/timezone/Indian/Mahe", start: 6154649, end: 6154814 }, { filename: "/pglite/share/postgresql/timezone/Indian/Maldives", start: 6154814, end: 6155013 }, { filename: "/pglite/share/postgresql/timezone/Indian/Mauritius", start: 6155013, end: 6155254 }, { filename: "/pglite/share/postgresql/timezone/Indian/Mayotte", start: 6155254, end: 6155519 }, { filename: "/pglite/share/postgresql/timezone/Indian/Reunion", start: 6155519, end: 6155684 }, { filename: "/pglite/share/postgresql/timezone/Iran", start: 6155684, end: 6156946 }, { filename: "/pglite/share/postgresql/timezone/Israel", start: 6156946, end: 6159334 }, { filename: "/pglite/share/postgresql/timezone/Jamaica", start: 6159334, end: 6159816 }, { filename: "/pglite/share/postgresql/timezone/Japan", start: 6159816, end: 6160125 }, { filename: "/pglite/share/postgresql/timezone/Kwajalein", start: 6160125, end: 6160441 }, { filename: "/pglite/share/postgresql/timezone/Libya", start: 6160441, end: 6161066 }, { filename: "/pglite/share/postgresql/timezone/MET", start: 6161066, end: 6163999 }, { filename: "/pglite/share/postgresql/timezone/MST", start: 6163999, end: 6164359 }, { filename: "/pglite/share/postgresql/timezone/MST7MDT", start: 6164359, end: 6166607 }, { filename: "/pglite/share/postgresql/timezone/Mexico/BajaNorte", start: 6166607, end: 6169513 }, { filename: "/pglite/share/postgresql/timezone/Mexico/BajaSur", start: 6169513, end: 6170573 }, { filename: "/pglite/share/postgresql/timezone/Mexico/General", start: 6170573, end: 6171795 }, { filename: "/pglite/share/postgresql/timezone/NZ", start: 6171795, end: 6174232 }, { filename: "/pglite/share/postgresql/timezone/NZ-CHAT", start: 6174232, end: 6176300 }, { filename: "/pglite/share/postgresql/timezone/Navajo", start: 6176300, end: 6178760 }, { filename: "/pglite/share/postgresql/timezone/PRC", start: 6178760, end: 6179321 }, { filename: "/pglite/share/postgresql/timezone/PST8PDT", start: 6179321, end: 6181569 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Apia", start: 6181569, end: 6182181 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Auckland", start: 6182181, end: 6184618 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Bougainville", start: 6184618, end: 6184886 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Chatham", start: 6184886, end: 6186954 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Chuuk", start: 6186954, end: 6187140 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Easter", start: 6187140, end: 6189373 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Efate", start: 6189373, end: 6189911 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Enderbury", start: 6189911, end: 6190145 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Fakaofo", start: 6190145, end: 6190345 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Fiji", start: 6190345, end: 6190923 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Funafuti", start: 6190923, end: 6191089 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Galapagos", start: 6191089, end: 6191327 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Gambier", start: 6191327, end: 6191491 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Guadalcanal", start: 6191491, end: 6191657 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Guam", start: 6191657, end: 6192151 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Honolulu", start: 6192151, end: 6192480 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Johnston", start: 6192480, end: 6192809 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Kanton", start: 6192809, end: 6193043 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Kiritimati", start: 6193043, end: 6193281 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Kosrae", start: 6193281, end: 6193632 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Kwajalein", start: 6193632, end: 6193948 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Majuro", start: 6193948, end: 6194114 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Marquesas", start: 6194114, end: 6194287 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Midway", start: 6194287, end: 6194462 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Nauru", start: 6194462, end: 6194714 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Niue", start: 6194714, end: 6194917 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Norfolk", start: 6194917, end: 6195797 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Noumea", start: 6195797, end: 6196101 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Pago_Pago", start: 6196101, end: 6196276 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Palau", start: 6196276, end: 6196456 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Pitcairn", start: 6196456, end: 6196658 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Pohnpei", start: 6196658, end: 6196824 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Ponape", start: 6196824, end: 6196990 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Port_Moresby", start: 6196990, end: 6197176 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Rarotonga", start: 6197176, end: 6197779 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Saipan", start: 6197779, end: 6198273 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Samoa", start: 6198273, end: 6198448 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Tahiti", start: 6198448, end: 6198613 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Tarawa", start: 6198613, end: 6198779 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Tongatapu", start: 6198779, end: 6199151 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Truk", start: 6199151, end: 6199337 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Wake", start: 6199337, end: 6199503 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Wallis", start: 6199503, end: 6199669 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Yap", start: 6199669, end: 6199855 }, { filename: "/pglite/share/postgresql/timezone/Poland", start: 6199855, end: 6202509 }, { filename: "/pglite/share/postgresql/timezone/Portugal", start: 6202509, end: 6206036 }, { filename: "/pglite/share/postgresql/timezone/ROC", start: 6206036, end: 6206797 }, { filename: "/pglite/share/postgresql/timezone/ROK", start: 6206797, end: 6207414 }, { filename: "/pglite/share/postgresql/timezone/Singapore", start: 6207414, end: 6207829 }, { filename: "/pglite/share/postgresql/timezone/Turkey", start: 6207829, end: 6209776 }, { filename: "/pglite/share/postgresql/timezone/UCT", start: 6209776, end: 6209890 }, { filename: "/pglite/share/postgresql/timezone/US/Alaska", start: 6209890, end: 6212261 }, { filename: "/pglite/share/postgresql/timezone/US/Aleutian", start: 6212261, end: 6214617 }, { filename: "/pglite/share/postgresql/timezone/US/Arizona", start: 6214617, end: 6214977 }, { filename: "/pglite/share/postgresql/timezone/US/Central", start: 6214977, end: 6218569 }, { filename: "/pglite/share/postgresql/timezone/US/East-Indiana", start: 6218569, end: 6220251 }, { filename: "/pglite/share/postgresql/timezone/US/Eastern", start: 6220251, end: 6223803 }, { filename: "/pglite/share/postgresql/timezone/US/Hawaii", start: 6223803, end: 6224132 }, { filename: "/pglite/share/postgresql/timezone/US/Indiana-Starke", start: 6224132, end: 6226576 }, { filename: "/pglite/share/postgresql/timezone/US/Michigan", start: 6226576, end: 6228806 }, { filename: "/pglite/share/postgresql/timezone/US/Mountain", start: 6228806, end: 6231266 }, { filename: "/pglite/share/postgresql/timezone/US/Pacific", start: 6231266, end: 6234118 }, { filename: "/pglite/share/postgresql/timezone/US/Samoa", start: 6234118, end: 6234293 }, { filename: "/pglite/share/postgresql/timezone/UTC", start: 6234293, end: 6234407 }, { filename: "/pglite/share/postgresql/timezone/Universal", start: 6234407, end: 6234521 }, { filename: "/pglite/share/postgresql/timezone/W-SU", start: 6234521, end: 6236056 }, { filename: "/pglite/share/postgresql/timezone/WET", start: 6236056, end: 6239583 }, { filename: "/pglite/share/postgresql/timezone/Zulu", start: 6239583, end: 6239697 }, { filename: "/pglite/share/postgresql/timezonesets/Africa.txt", start: 6239697, end: 6246670 }, { filename: "/pglite/share/postgresql/timezonesets/America.txt", start: 6246670, end: 6257677 }, { filename: "/pglite/share/postgresql/timezonesets/Antarctica.txt", start: 6257677, end: 6258811 }, { filename: "/pglite/share/postgresql/timezonesets/Asia.txt", start: 6258811, end: 6267122 }, { filename: "/pglite/share/postgresql/timezonesets/Atlantic.txt", start: 6267122, end: 6270655 }, { filename: "/pglite/share/postgresql/timezonesets/Australia", start: 6270655, end: 6271790 }, { filename: "/pglite/share/postgresql/timezonesets/Australia.txt", start: 6271790, end: 6275174 }, { filename: "/pglite/share/postgresql/timezonesets/Default", start: 6275174, end: 6302388 }, { filename: "/pglite/share/postgresql/timezonesets/Etc.txt", start: 6302388, end: 6303638 }, { filename: "/pglite/share/postgresql/timezonesets/Europe.txt", start: 6303638, end: 6312384 }, { filename: "/pglite/share/postgresql/timezonesets/India", start: 6312384, end: 6312977 }, { filename: "/pglite/share/postgresql/timezonesets/Indian.txt", start: 6312977, end: 6314238 }, { filename: "/pglite/share/postgresql/timezonesets/Pacific.txt", start: 6314238, end: 6318006 }, { filename: "/pglite/share/postgresql/tsearch_data/danish.stop", start: 6318006, end: 6318430 }, { filename: "/pglite/share/postgresql/tsearch_data/dutch.stop", start: 6318430, end: 6318883 }, { filename: "/pglite/share/postgresql/tsearch_data/english.stop", start: 6318883, end: 6319505 }, { filename: "/pglite/share/postgresql/tsearch_data/finnish.stop", start: 6319505, end: 6321084 }, { filename: "/pglite/share/postgresql/tsearch_data/french.stop", start: 6321084, end: 6321889 }, { filename: "/pglite/share/postgresql/tsearch_data/german.stop", start: 6321889, end: 6323238 }, { filename: "/pglite/share/postgresql/tsearch_data/hungarian.stop", start: 6323238, end: 6324465 }, { filename: "/pglite/share/postgresql/tsearch_data/hunspell_sample.affix", start: 6324465, end: 6324708 }, { filename: "/pglite/share/postgresql/tsearch_data/hunspell_sample_long.affix", start: 6324708, end: 6325341 }, { filename: "/pglite/share/postgresql/tsearch_data/hunspell_sample_long.dict", start: 6325341, end: 6325439 }, { filename: "/pglite/share/postgresql/tsearch_data/hunspell_sample_num.affix", start: 6325439, end: 6325901 }, { filename: "/pglite/share/postgresql/tsearch_data/hunspell_sample_num.dict", start: 6325901, end: 6326030 }, { filename: "/pglite/share/postgresql/tsearch_data/ispell_sample.affix", start: 6326030, end: 6326495 }, { filename: "/pglite/share/postgresql/tsearch_data/ispell_sample.dict", start: 6326495, end: 6326576 }, { filename: "/pglite/share/postgresql/tsearch_data/italian.stop", start: 6326576, end: 6328230 }, { filename: "/pglite/share/postgresql/tsearch_data/nepali.stop", start: 6328230, end: 6332491 }, { filename: "/pglite/share/postgresql/tsearch_data/norwegian.stop", start: 6332491, end: 6333342 }, { filename: "/pglite/share/postgresql/tsearch_data/portuguese.stop", start: 6333342, end: 6334609 }, { filename: "/pglite/share/postgresql/tsearch_data/russian.stop", start: 6334609, end: 6335844 }, { filename: "/pglite/share/postgresql/tsearch_data/spanish.stop", start: 6335844, end: 6338022 }, { filename: "/pglite/share/postgresql/tsearch_data/swedish.stop", start: 6338022, end: 6338581 }, { filename: "/pglite/share/postgresql/tsearch_data/synonym_sample.syn", start: 6338581, end: 6338654 }, { filename: "/pglite/share/postgresql/tsearch_data/thesaurus_sample.ths", start: 6338654, end: 6339127 }, { filename: "/pglite/share/postgresql/tsearch_data/turkish.stop", start: 6339127, end: 6339387 }], remote_package_size: 6339387 });
    }
  })();
  var programArgs = [], thisProgram = "./this.program", quit_ = (e, t2) => {
    throw t2;
  }, _scriptName = import.meta.url, scriptDirectory = "";
  function locateFile(e) {
    return Module.locateFile ? Module.locateFile(e, scriptDirectory) : scriptDirectory + e;
  }
  var readAsync, readBinary;
  if (ENVIRONMENT_IS_NODE) {
    var fs = require("node:fs");
    _scriptName.startsWith("file:") && (scriptDirectory = require("node:path").dirname(require("node:url").fileURLToPath(_scriptName)) + "/"), readBinary = (e) => {
      e = isFileURI(e) ? new URL(e) : e;
      var t2 = fs.readFileSync(e);
      return t2;
    }, readAsync = async (e, t2 = true) => {
      e = isFileURI(e) ? new URL(e) : e;
      var _3 = fs.readFileSync(e, t2 ? void 0 : "utf8");
      return _3;
    }, process.argv.length > 1 && (thisProgram = process.argv[1].replace(/\\/g, "/")), programArgs = process.argv.slice(2), quit_ = (e, t2) => {
      throw process.exitCode = e, t2;
    };
  } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
    try {
      scriptDirectory = new URL(".", _scriptName).href;
    } catch {
    }
    ENVIRONMENT_IS_WORKER && (readBinary = (e) => {
      var t2 = new XMLHttpRequest();
      return t2.open("GET", e, false), t2.responseType = "arraybuffer", t2.send(null), new Uint8Array(t2.response);
    }), readAsync = async (e) => {
      var t2 = await fetch(e, { credentials: "same-origin" });
      if (t2.ok) return t2.arrayBuffer();
      throw new Error(t2.status + " : " + t2.url);
    };
  }
  var out = console.log.bind(console), err = console.error.bind(console), dynamicLibraries = [], wasmBinary, ABORT = false, EXITSTATUS, isFileURI = (e) => e.startsWith("file://");
  class EmscriptenEH {
  }
  class EmscriptenSjLj extends EmscriptenEH {
  }
  var runtimeInitialized = false, runtimeExited = false;
  function getMemoryBuffer() {
    return wasmMemory.buffer;
  }
  function updateMemoryViews() {
    if (!HEAP8?.buffer?.resizable) {
      var e = getMemoryBuffer();
      HEAP8 = new Int8Array(e), HEAP16 = new Int16Array(e), Module.HEAPU8 = HEAPU8 = new Uint8Array(e), HEAPU16 = new Uint16Array(e), HEAP32 = new Int32Array(e), HEAPU32 = new Uint32Array(e), HEAPF32 = new Float32Array(e), HEAPF64 = new Float64Array(e), HEAP64 = new BigInt64Array(e), HEAPU64 = new BigUint64Array(e);
    }
  }
  function initMemory() {
    if (Module.wasmMemory) wasmMemory = Module.wasmMemory;
    else {
      var e = Module.INITIAL_MEMORY || 134217728;
      wasmMemory = new WebAssembly.Memory({ initial: e / 65536, maximum: 32768 });
    }
    updateMemoryViews();
  }
  var __RELOC_FUNCS__ = [];
  function preRun() {
    var e = Module.preRun;
    e && (typeof e == "function" && (e = [e]), onPreRuns.push(...e)), callRuntimeCallbacks(onPreRuns);
  }
  function initRuntime() {
    runtimeInitialized = true, callRuntimeCallbacks(__RELOC_FUNCS__), !Module.noFSInit && !FS.initialized && FS.init(), TTY.init(), SOCKFS.root = FS.mount(SOCKFS, {}, null), PIPEFS.root = FS.mount(PIPEFS, {}, null), wasmExports.__wasm_call_ctors(), callRuntimeCallbacks(onPostCtors), FS.ignorePermissions = false;
  }
  function exitRuntime() {
    ___funcs_on_exit(), FS.quit(), TTY.shutdown(), IDBFS.quit(), clearTimers(), runtimeExited = true;
  }
  function postRun() {
    var e = Module.postRun;
    e && (typeof e == "function" && (e = [e]), onPostRuns.push(...e)), callRuntimeCallbacks(onPostRuns);
  }
  function abort(e) {
    throw Module.onAbort?.(e), e = `Aborted(${e})`, err(e), ABORT = true, e += ". Build with -sASSERTIONS for more info.", new WebAssembly.RuntimeError(e);
  }
  var wasmBinaryFile;
  function findWasmBinary() {
    return Module.locateFile ? locateFile("pglite.wasm") : new URL("pglite.wasm", import.meta.url).href;
  }
  function getBinarySync(e) {
    if (readBinary) return readBinary(e);
    throw "both async and sync fetching of the wasm failed";
  }
  async function getWasmBinary(e) {
    if (!wasmBinary) try {
      var t2 = await readAsync(e);
      return new Uint8Array(t2);
    } catch {
    }
    return getBinarySync(e);
  }
  async function instantiateArrayBuffer(e, t2) {
    try {
      var _3 = await getWasmBinary(e), r3 = await WebAssembly.instantiate(_3, t2);
      return r3;
    } catch (n3) {
      err(`failed to asynchronously prepare wasm: ${n3}`), abort(n3);
    }
  }
  async function instantiateAsync(e, t2, _3) {
    if (!e && !ENVIRONMENT_IS_NODE) try {
      var r3 = fetch(t2, { credentials: "same-origin" }), n3 = await WebAssembly.instantiateStreaming(r3, _3);
      return n3;
    } catch (a2) {
      err(`wasm streaming compile failed: ${a2}`), err("falling back to ArrayBuffer instantiation");
    }
    return instantiateArrayBuffer(t2, _3);
  }
  function getWasmImports() {
    var e = new Proxy(/* @__PURE__ */ new Set([]), GOTHandler), t2 = { env: wasmImports, wasi_snapshot_preview1: wasmImports, "GOT.mem": e, "GOT.func": e };
    return t2;
  }
  async function createWasm() {
    async function e(a2, i2) {
      wasmExports = a2.exports;
      var l3 = wasmExports;
      mergeLibSymbols(wasmExports, "main");
      var o4 = getDylinkMetadata(i2);
      return o4.neededDynlibs && (dynamicLibraries = o4.neededDynlibs.concat(dynamicLibraries)), assignWasmExports(wasmExports), updateGOT(l3), LDSO.init(), await loadDylibs(), wasmExports;
    }
    var t2 = getWasmImports(), _3 = Module.instantiateWasm;
    if (_3) return new Promise((a2) => {
      _3(t2, (i2, l3) => a2(e(i2, l3)));
    });
    wasmBinaryFile ?? (wasmBinaryFile = findWasmBinary());
    var r3 = await instantiateAsync(wasmBinary, wasmBinaryFile, t2), n3 = await (function(a2) {
      return e(a2.instance, a2.module);
    })(r3);
    return n3;
  }
  class ExitStatus {
    constructor(t2) {
      P(this, "name", "ExitStatus");
      this.message = `Program terminated with exit(${t2})`, this.status = t2;
    }
  }
  var GOT = {}, GOTHandler = { get(e, t2) {
    var _3 = GOT[t2];
    return _3 || (_3 = GOT[t2] = new WebAssembly.Global({ value: "i32", mutable: true }, -1)), e.has(t2) || (_3.required = true), _3;
  } }, HEAP16, HEAP32, HEAP64, HEAP8, HEAPF32, HEAPF64, HEAPU16, HEAPU32, HEAPU64, HEAPU8, callRuntimeCallbacks = (e) => {
    for (; e.length > 0; ) e.shift()(Module);
  }, onPostRuns = [], onPreRuns = [], UTF8Decoder = globalThis.TextDecoder && new TextDecoder(), findStringEnd = (e, t2, _3, r3) => {
    var n3 = t2 + _3;
    if (r3) return n3;
    for (; e[t2] && !(t2 >= n3); ) ++t2;
    return t2;
  }, UTF8ArrayToString = (e, t2 = 0, _3, r3) => {
    var n3 = findStringEnd(e, t2, _3, r3);
    if (n3 - t2 > 16 && e.buffer && UTF8Decoder) return UTF8Decoder.decode(e.subarray(t2, n3));
    for (var a2 = ""; t2 < n3; ) {
      var i2 = e[t2++];
      if (!(i2 & 128)) {
        a2 += String.fromCharCode(i2);
        continue;
      }
      var l3 = e[t2++] & 63;
      if ((i2 & 224) == 192) {
        a2 += String.fromCharCode((i2 & 31) << 6 | l3);
        continue;
      }
      var o4 = e[t2++] & 63;
      if ((i2 & 240) == 224 ? i2 = (i2 & 15) << 12 | l3 << 6 | o4 : i2 = (i2 & 7) << 18 | l3 << 12 | o4 << 6 | e[t2++] & 63, i2 < 65536) a2 += String.fromCharCode(i2);
      else {
        var s3 = i2 - 65536;
        a2 += String.fromCharCode(55296 | s3 >> 10, 56320 | s3 & 1023);
      }
    }
    return a2;
  }, getDylinkMetadata = (e) => {
    var t2 = 0, _3 = 0;
    function r3() {
      return e[t2++];
    }
    function n3() {
      for (var M3 = 0, C4 = 1; ; ) {
        var v5 = e[t2++];
        if (M3 += (v5 & 127) * C4, C4 *= 128, !(v5 & 128)) break;
      }
      return M3;
    }
    function a2() {
      var M3 = n3();
      return t2 += M3, UTF8ArrayToString(e, t2 - M3, M3);
    }
    function i2() {
      for (var M3 = n3(), C4 = []; M3--; ) C4.push(a2());
      return C4;
    }
    function l3(M3, C4) {
      if (M3) throw new Error(C4);
    }
    if (e instanceof WebAssembly.Module) {
      var o4 = WebAssembly.Module.customSections(e, "dylink.0");
      l3(!o4.length, "need dylink section"), e = new Uint8Array(o4[0]), _3 = e.length;
    } else {
      var s3 = new Uint32Array(new Uint8Array(e.subarray(0, 24)).buffer), c3 = s3[0] == 1836278016;
      l3(!c3, "need to see wasm magic number"), l3(e[8], "need the dylink section to be first"), t2 = 9;
      var p5 = n3();
      _3 = t2 + p5;
      var d5 = a2();
      l3(d5 !== "dylink.0");
    }
    for (var u4 = { neededDynlibs: [], tlsExports: /* @__PURE__ */ new Set(), weakImports: /* @__PURE__ */ new Set(), runtimePaths: [] }; t2 < _3; ) {
      var f3 = r3(), m8 = n3();
      if (f3 === 1) u4.memorySize = n3(), u4.memoryAlign = n3(), u4.tableSize = n3(), u4.tableAlign = n3();
      else if (f3 === 2) u4.neededDynlibs = i2();
      else if (f3 === 3) for (var S4 = n3(); S4--; ) {
        var b4 = a2(), k5 = n3();
        k5 & 256 && u4.tlsExports.add(b4);
      }
      else if (f3 === 4) for (S4 = n3(); S4--; ) a2(), b4 = a2(), k5 = n3(), (k5 & 3) == 1 && u4.weakImports.add(b4);
      else if (f3 === 5) u4.runtimePaths = i2();
      else if (f3 === 6) {
        var P6 = a2();
        l3(P6 !== "wasm32", `incorrect architecture (${P6} vs wasm32)`);
      } else t2 += m8;
    }
    return u4;
  };
  function getValue(e, t2 = "i8") {
    switch (t2.endsWith("*") && (t2 = "*"), t2) {
      case "i1":
        return HEAP8[e];
      case "i8":
        return HEAP8[e];
      case "i16":
        return HEAP16[e >> 1];
      case "i32":
        return HEAP32[e >> 2];
      case "i64":
        return HEAP64[e >> 3];
      case "float":
        return HEAPF32[e >> 2];
      case "double":
        return HEAPF64[e >> 3];
      case "*":
        return HEAPU32[e >> 2];
      default:
        abort(`invalid type for getValue: ${t2}`);
    }
  }
  var newDSO = (e, t2, _3) => {
    var r3 = { refcount: 1 / 0, name: e, exports: _3, global: true };
    return LDSO.loadedLibsByName[e] = r3, t2 != null && (LDSO.loadedLibsByHandle[t2] = r3), r3;
  }, LDSO = { loadedLibsByName: {}, loadedLibsByHandle: {}, init() {
    newDSO("__main__", 0, wasmImports);
  } }, alignMemory = (e, t2) => Math.ceil(e / t2) * t2, getMemory = (e) => {
    if (runtimeInitialized) return _calloc(e, 1);
    var t2 = ___heap_base, _3 = t2 + alignMemory(e, 16);
    ___heap_base = _3;
    var r3 = _emscripten_get_sbrk_ptr();
    return HEAPU32[r3 >> 2] = _3, t2;
  }, isInternalSym = (e) => ["memory", "__memory_base", "__table_base", "__stack_pointer", "__indirect_function_table", "__cpp_exception", "__c_longjmp", "__wasm_apply_data_relocs", "__dso_handle", "__tls_size", "__tls_align", "__set_stack_limits", "_emscripten_tls_init", "__wasm_init_tls", "__wasm_call_ctors", "__start_em_asm", "__stop_em_asm", "__start_em_js", "__stop_em_js"].includes(e) || e.startsWith("__em_js__"), wasmTableMirror = [], getWasmTableEntry = (e) => {
    var t2 = wasmTableMirror[e];
    return t2 || (wasmTableMirror[e] = t2 = wasmTable.get(e)), t2;
  }, updateTableMap = (e, t2) => {
    if (functionsInTableMap) for (var _3 = e; _3 < e + t2; _3++) {
      var r3 = getWasmTableEntry(_3);
      r3 && functionsInTableMap.set(r3, _3);
    }
  }, functionsInTableMap, getFunctionAddress = (e) => (functionsInTableMap || (functionsInTableMap = /* @__PURE__ */ new WeakMap(), updateTableMap(0, wasmTable.length)), functionsInTableMap.get(e) || 0), freeTableIndexes = [], getEmptyTableSlot = () => freeTableIndexes.length ? freeTableIndexes.pop() : wasmTable.grow(1), setWasmTableEntry = (e, t2) => {
    wasmTable.set(e, t2), wasmTableMirror[e] = wasmTable.get(e);
  }, uleb128EncodeWithLen = (e) => {
    let t2 = e.length;
    return [t2 % 128 | 128, t2 >> 7, ...e];
  }, wasmTypeCodes = { i: 127, p: 127, j: 126, f: 125, d: 124, e: 111 }, generateTypePack = (e) => uleb128EncodeWithLen(Array.from(e, (t2) => {
    var _3 = wasmTypeCodes[t2];
    return _3;
  })), convertJsFunctionToWasm = (e, t2) => {
    var _3 = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, ...uleb128EncodeWithLen([1, 96, ...generateTypePack(t2.slice(1)), ...generateTypePack(t2[0] === "v" ? "" : t2[0])]), 2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0), r3 = new WebAssembly.Module(_3), n3 = new WebAssembly.Instance(r3, { e: { f: e } }), a2 = n3.exports.f;
    return a2;
  }, addFunction = (e, t2) => {
    var _3 = getFunctionAddress(e);
    if (_3) return _3;
    var r3 = getEmptyTableSlot();
    try {
      setWasmTableEntry(r3, e);
    } catch (a2) {
      if (!(a2 instanceof TypeError)) throw a2;
      var n3 = convertJsFunctionToWasm(e, t2);
      setWasmTableEntry(r3, n3);
    }
    return functionsInTableMap.set(e, r3), r3;
  }, updateGOT = (e, t2) => {
    for (var _3 in e) if (!isInternalSym(_3)) {
      var r3 = e[_3], n3 = GOT[_3] && GOT[_3].value != -1;
      if (t2 || !n3) {
        var a2;
        if (typeof r3 == "function") a2 = addFunction(r3);
        else if (typeof r3.value == "number") a2 = r3;
        else continue;
        GOT[_3] ?? (GOT[_3] = new WebAssembly.Global({ value: "i32", mutable: true })), GOT[_3].value = a2;
      }
    }
  }, isImmutableGlobal = (e) => {
    if (e instanceof WebAssembly.Global) try {
      e.value = e.value;
    } catch {
      return true;
    }
    return false;
  }, relocateExports = (e, t2 = 0) => {
    function _3(a2, i2) {
      return isImmutableGlobal(i2) ? new WebAssembly.Global({ value: "i32" }, i2.value + t2) : i2;
    }
    var r3 = {};
    for (var n3 in e) r3[n3] = _3(0, e[n3]);
    return r3;
  }, isSymbolDefined = (e) => {
    var t2 = wasmImports[e];
    return !(!t2 || t2.stub);
  }, createNamedFunction = (e, t2) => Object.defineProperty(t2, "name", { value: e }), dynCall = (e, t2, _3 = []) => {
    var r3 = getWasmTableEntry(t2), n3 = r3(..._3);
    return /* @__PURE__ */ (function(a2) {
      return a2;
    })(n3);
  }, stackSave = () => _emscripten_stack_get_current(), stackRestore = (e) => __emscripten_stack_restore(e), createInvokeFunction = (e) => (t2, ..._3) => {
    var r3 = stackSave();
    try {
      return dynCall(e, t2, _3);
    } catch (n3) {
      if (stackRestore(r3), !(n3 instanceof EmscriptenEH)) throw n3;
      if (_setThrew(1, 0), e[0] == "j") return 0n;
    }
  }, resolveGlobalSymbol = (e) => {
    var t2;
    return isSymbolDefined(e) ? t2 = wasmImports[e] : e.startsWith("invoke_") && (t2 = wasmImports[e] = createNamedFunction(e, createInvokeFunction(e.split("_")[1]))), { sym: t2, name: e };
  }, onPostCtors = [], addOnPostCtor = (e) => {
    onPostCtors.push(e);
  }, UTF8ToString = (e, t2, _3) => e ? UTF8ArrayToString(HEAPU8, e, t2, _3) : "", loadWebAssemblyModule = (binary, flags, libName, localScope, handle) => {
    var metadata = getDylinkMetadata(binary);
    function loadModule() {
      var memAlign = Math.pow(2, metadata.memoryAlign), memoryBase = metadata.memorySize ? alignMemory(getMemory(metadata.memorySize + memAlign), memAlign) : 0, tableBase = metadata.tableSize ? wasmTable.length : 0;
      handle && (HEAP8[handle + 8] = 1, HEAPU32[handle + 12 >> 2] = memoryBase, HEAP32[handle + 16 >> 2] = metadata.memorySize, HEAPU32[handle + 20 >> 2] = tableBase, HEAP32[handle + 24 >> 2] = metadata.tableSize), metadata.tableSize && wasmTable.grow(metadata.tableSize);
      var moduleExports;
      function resolveSymbol(e) {
        var t2 = resolveGlobalSymbol(e).sym;
        return !t2 && localScope && (t2 = localScope[e]), t2 || (t2 = moduleExports[e]), t2;
      }
      var proxyHandler = { get(e, t2) {
        switch (t2) {
          case "__memory_base":
            return memoryBase;
          case "__table_base":
            return tableBase;
        }
        if (t2 in wasmImports && !wasmImports[t2].stub) {
          var _3 = wasmImports[t2];
          return _3;
        }
        if (!(t2 in e)) {
          var r3;
          e[t2] = (...n3) => (r3 || (r3 = resolveSymbol(t2)), r3(...n3));
        }
        return e[t2];
      } }, proxy = new Proxy({}, proxyHandler), GOTProxy = new Proxy(metadata.weakImports, GOTHandler), info = { "GOT.mem": GOTProxy, "GOT.func": GOTProxy, env: proxy, wasi_snapshot_preview1: proxy };
      function postInstantiation(module, instance) {
        updateTableMap(tableBase, metadata.tableSize), moduleExports = relocateExports(instance.exports, memoryBase), updateGOT(moduleExports), flags.allowUndefined || reportUndefinedSymbols();
        function addEmAsm(addr, body) {
          for (var args = [], arity = 0; ; arity++) {
            var argName = "$" + arity;
            if (!body.includes(argName)) break;
            args.push(argName);
          }
          args = args.join();
          var func = `(${args}) => { ${body} };`;
          ASM_CONSTS[start] = eval(func);
        }
        if ("__start_em_asm" in moduleExports) for (var start = moduleExports.__start_em_asm.value, stop = moduleExports.__stop_em_asm.value; start < stop; ) {
          var jsString = UTF8ToString(start);
          addEmAsm(start, jsString), start = HEAPU8.indexOf(0, start) + 1;
        }
        function addEmJs(name, cSig, body) {
          var jsArgs = [];
          if (cSig = cSig.slice(1, -1), cSig != "void") {
            cSig = cSig.split(",");
            for (var arg of cSig) {
              var jsArg = arg.split(" ").pop();
              jsArgs.push(jsArg.replaceAll("*", ""));
            }
          }
          var func = `(${jsArgs}) => ${body};`;
          moduleExports[name] = eval(func);
        }
        for (var name in moduleExports) if (name.startsWith("__em_js__")) {
          var start = moduleExports[name].value, jsString = UTF8ToString(start), [sig, body] = jsString.split("<::>");
          addEmJs(name.replace("__em_js__", ""), sig, body), delete moduleExports[name];
        }
        var applyRelocs = moduleExports.__wasm_apply_data_relocs;
        applyRelocs && (runtimeInitialized ? applyRelocs() : __RELOC_FUNCS__.push(applyRelocs));
        var init = moduleExports.__wasm_call_ctors;
        return init && (runtimeInitialized ? init() : addOnPostCtor(init)), moduleExports;
      }
      if (flags.loadAsync) return (async () => {
        var e;
        return binary instanceof WebAssembly.Module ? e = new WebAssembly.Instance(binary, info) : { module: binary, instance: e } = await WebAssembly.instantiate(binary, info), postInstantiation(binary, e);
      })();
      var module = binary instanceof WebAssembly.Module ? binary : new WebAssembly.Module(binary), instance = new WebAssembly.Instance(module, info);
      return postInstantiation(module, instance);
    }
    if (flags = { ...flags, rpath: { parentLibPath: libName, paths: metadata.runtimePaths } }, flags.loadAsync) return metadata.neededDynlibs.reduce((e, t2) => e.then(() => (t2 = findLibraryFS(t2, flags.rpath) ?? t2, loadDynamicLibrary(t2, flags, localScope))), Promise.resolve()).then(loadModule);
    for (var needed of metadata.neededDynlibs) needed = findLibraryFS(needed, flags.rpath) ?? needed, loadDynamicLibrary(needed, flags, localScope);
    return loadModule();
  }, mergeLibSymbols = (e) => {
    for (var [t2, _3] of Object.entries(e)) {
      let r3 = (a2) => {
        isSymbolDefined(a2) || (wasmImports[a2] = _3);
      };
      r3(t2);
      let n3 = "__main_argc_argv";
      t2 == "main" && r3(n3), t2 == n3 && r3("main");
    }
  }, asyncLoad = async (e) => {
    var t2 = await readAsync(e);
    return new Uint8Array(t2);
  }, preloadPlugins = [], registerWasmPlugin = () => {
    var e = { canHandle: (t2) => !Module.noWasmDecoding && t2.endsWith(".so"), handle: async (t2, _3) => {
      try {
        var r3 = await loadWebAssemblyModule(t2, { loadAsync: true, nodelete: true }, _3, {});
      } catch (n3) {
        throw new Error(`failed to instantiate wasm: ${_3}: ${n3}`);
      }
      return preloadedWasm[_3] = r3, t2;
    } };
    preloadPlugins.push(e);
  }, preloadedWasm = {}, PATH = { isAbs: (e) => e.charAt(0) === "/", splitPath: (e) => /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1), normalizeArray: (e, t2) => {
    for (var _3 = 0, r3 = e.length - 1; r3 >= 0; r3--) {
      var n3 = e[r3];
      n3 === "." ? e.splice(r3, 1) : n3 === ".." ? (e.splice(r3, 1), _3++) : _3 && (e.splice(r3, 1), _3--);
    }
    if (t2) for (; _3; _3--) e.unshift("..");
    return e;
  }, normalize: (e) => {
    var t2 = PATH.isAbs(e), _3 = e.slice(-1) === "/";
    return e = PATH.normalizeArray(e.split("/").filter((r3) => !!r3), !t2).join("/"), !e && !t2 && (e = "."), e && _3 && (e += "/"), (t2 ? "/" : "") + e;
  }, dirname: (e) => {
    var t2 = PATH.splitPath(e), _3 = t2[0], r3 = t2[1];
    return !_3 && !r3 ? "." : (r3 && (r3 = r3.slice(0, -1)), _3 + r3);
  }, basename: (e) => e && e.match(/([^\/]+|\/)\/*$/)[1], join: (...e) => PATH.normalize(e.join("/")), join2: (e, t2) => PATH.normalize(e + "/" + t2) }, replaceORIGIN = (e, t2) => {
    if (t2.startsWith("$ORIGIN")) {
      var _3 = PATH.dirname(e);
      return t2.replace("$ORIGIN", _3);
    }
    return t2;
  }, withStackSave = (e) => {
    var t2 = stackSave(), _3 = e();
    return stackRestore(t2), _3;
  }, stackAlloc = (e) => __emscripten_stack_alloc(e), lengthBytesUTF8 = (e) => {
    for (var t2 = 0, _3 = 0; _3 < e.length; ++_3) {
      var r3 = e.charCodeAt(_3);
      r3 <= 127 ? t2++ : r3 <= 2047 ? t2 += 2 : r3 >= 55296 && r3 <= 57343 ? (t2 += 4, ++_3) : t2 += 3;
    }
    return t2;
  }, stringToUTF8Array = (e, t2, _3, r3) => {
    if (!(r3 > 0)) return 0;
    for (var n3 = _3, a2 = _3 + r3 - 1, i2 = 0; i2 < e.length; ++i2) {
      var l3 = e.codePointAt(i2);
      if (l3 <= 127) {
        if (_3 >= a2) break;
        t2[_3++] = l3;
      } else if (l3 <= 2047) {
        if (_3 + 1 >= a2) break;
        t2[_3++] = 192 | l3 >> 6, t2[_3++] = 128 | l3 & 63;
      } else if (l3 <= 65535) {
        if (_3 + 2 >= a2) break;
        t2[_3++] = 224 | l3 >> 12, t2[_3++] = 128 | l3 >> 6 & 63, t2[_3++] = 128 | l3 & 63;
      } else {
        if (_3 + 3 >= a2) break;
        t2[_3++] = 240 | l3 >> 18, t2[_3++] = 128 | l3 >> 12 & 63, t2[_3++] = 128 | l3 >> 6 & 63, t2[_3++] = 128 | l3 & 63, i2++;
      }
    }
    return t2[_3] = 0, _3 - n3;
  }, stringToUTF8 = (e, t2, _3) => stringToUTF8Array(e, HEAPU8, t2, _3), stringToUTF8OnStack = (e) => {
    var t2 = lengthBytesUTF8(e) + 1, _3 = stackAlloc(t2);
    return stringToUTF8(e, _3, t2), _3;
  }, initRandomFill = () => {
    if (ENVIRONMENT_IS_NODE) {
      var e = require("node:crypto");
      return (t2) => (e.randomFillSync(t2), 0);
    }
    return (t2) => (crypto.getRandomValues(t2), 0);
  }, randomFill = (e) => (randomFill = initRandomFill())(e), PATH_FS = { resolve: (...e) => {
    for (var t2 = "", _3 = false, r3 = e.length - 1; r3 >= -1 && !_3; r3--) {
      var n3 = r3 >= 0 ? e[r3] : FS.cwd();
      if (typeof n3 != "string") throw new TypeError("Arguments to path.resolve must be strings");
      if (!n3) return "";
      t2 = n3 + "/" + t2, _3 = PATH.isAbs(n3);
    }
    return t2 = PATH.normalizeArray(t2.split("/").filter((a2) => !!a2), !_3).join("/"), (_3 ? "/" : "") + t2 || ".";
  }, relative: (e, t2) => {
    e = PATH_FS.resolve(e).slice(1), t2 = PATH_FS.resolve(t2).slice(1);
    function _3(s3) {
      for (var c3 = 0; c3 < s3.length && s3[c3] === ""; c3++) ;
      for (var p5 = s3.length - 1; p5 >= 0 && s3[p5] === ""; p5--) ;
      return c3 > p5 ? [] : s3.slice(c3, p5 - c3 + 1);
    }
    for (var r3 = _3(e.split("/")), n3 = _3(t2.split("/")), a2 = Math.min(r3.length, n3.length), i2 = a2, l3 = 0; l3 < a2; l3++) if (r3[l3] !== n3[l3]) {
      i2 = l3;
      break;
    }
    var o4 = [];
    for (l3 = i2; l3 < r3.length; l3++) o4.push("..");
    return o4 = o4.concat(n3.slice(i2)), o4.join("/");
  } }, FS_stdin_getChar_buffer = [], intArrayFromString = (e, t2, _3) => {
    var r3 = _3 > 0 ? _3 : lengthBytesUTF8(e) + 1, n3 = new Array(r3), a2 = stringToUTF8Array(e, n3, 0, n3.length);
    return t2 && (n3.length = a2), n3;
  }, FS_stdin_getChar = () => {
    if (!FS_stdin_getChar_buffer.length) {
      var e = null;
      if (ENVIRONMENT_IS_NODE) {
        var t2 = Buffer.alloc(256), _3 = 0;
        try {
          _3 = fs.readSync(process.stdin.fd, t2, 0, 256);
        } catch (r3) {
          if (r3.toString().includes("EOF")) _3 = 0;
          else throw r3;
        }
        _3 > 0 && (e = t2.toString("utf-8", 0, _3));
      } else globalThis.window?.prompt && (e = window.prompt("Input: "), e !== null && (e += `
`));
      if (!e) return null;
      FS_stdin_getChar_buffer = intArrayFromString(e, true);
    }
    return FS_stdin_getChar_buffer.shift();
  }, TTY = { ttys: [], init() {
  }, shutdown() {
  }, register(e, t2) {
    TTY.ttys[e] = { input: [], output: [], ops: t2 }, FS.registerDevice(e, TTY.stream_ops);
  }, stream_ops: { open(e) {
    var t2 = TTY.ttys[e.node.rdev];
    if (!t2) throw new FS.ErrnoError(43);
    e.tty = t2, e.seekable = false;
  }, close(e) {
    e.tty.ops.fsync(e.tty);
  }, fsync(e) {
    e.tty.ops.fsync(e.tty);
  }, read(e, t2, _3, r3, n3) {
    if (!e.tty || !e.tty.ops.get_char) throw new FS.ErrnoError(60);
    for (var a2 = 0, i2 = 0; i2 < r3; i2++) {
      var l3;
      try {
        l3 = e.tty.ops.get_char(e.tty);
      } catch {
        throw new FS.ErrnoError(29);
      }
      if (l3 === void 0 && !a2) throw new FS.ErrnoError(6);
      if (l3 == null || (a2++, t2[_3 + i2] = l3, l3 === 10)) break;
    }
    return a2 && (e.node.atime = Date.now()), a2;
  }, write(e, t2, _3, r3, n3) {
    if (!e.tty || !e.tty.ops.put_char) throw new FS.ErrnoError(60);
    try {
      for (var a2 = 0; a2 < r3; a2++) e.tty.ops.put_char(e.tty, t2[_3 + a2]);
    } catch {
      throw new FS.ErrnoError(29);
    }
    return r3 && (e.node.mtime = e.node.ctime = Date.now()), a2;
  } }, default_tty_ops: { get_char(e) {
    return FS_stdin_getChar();
  }, put_char(e, t2) {
    t2 === null || t2 === 10 ? (out(UTF8ArrayToString(e.output)), e.output = []) : t2 != 0 && e.output.push(t2);
  }, fsync(e) {
    e.output?.length > 0 && (out(UTF8ArrayToString(e.output)), e.output = []);
  }, ioctl_tcgets(e) {
    return { c_iflag: 25856, c_oflag: 5, c_cflag: 191, c_lflag: 35387, c_cc: [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  }, ioctl_tcsets(e, t2, _3) {
    return 0;
  }, ioctl_tiocgwinsz(e) {
    return [24, 80];
  } }, default_tty1_ops: { put_char(e, t2) {
    t2 === null || t2 === 10 ? (err(UTF8ArrayToString(e.output)), e.output = []) : t2 != 0 && e.output.push(t2);
  }, fsync(e) {
    e.output?.length > 0 && (err(UTF8ArrayToString(e.output)), e.output = []);
  } } }, zeroMemory = (e, t2) => HEAPU8.fill(0, e, e + t2), mmapAlloc = (e) => {
    e = alignMemory(e, 65536);
    var t2 = _emscripten_builtin_memalign(65536, e);
    return t2 && zeroMemory(t2, e), t2;
  }, MEMFS = { ops_table: null, mount(e) {
    return MEMFS.createNode(null, "/", 16895, 0);
  }, createNode(e, t2, _3, r3) {
    if (FS.isBlkdev(_3) || FS.isFIFO(_3)) throw new FS.ErrnoError(63);
    MEMFS.ops_table || (MEMFS.ops_table = { dir: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, lookup: MEMFS.node_ops.lookup, mknod: MEMFS.node_ops.mknod, rename: MEMFS.node_ops.rename, unlink: MEMFS.node_ops.unlink, rmdir: MEMFS.node_ops.rmdir, readdir: MEMFS.node_ops.readdir, symlink: MEMFS.node_ops.symlink }, stream: { llseek: MEMFS.stream_ops.llseek } }, file: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: { llseek: MEMFS.stream_ops.llseek, read: MEMFS.stream_ops.read, write: MEMFS.stream_ops.write, mmap: MEMFS.stream_ops.mmap, msync: MEMFS.stream_ops.msync } }, link: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, readlink: MEMFS.node_ops.readlink }, stream: {} }, chrdev: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: FS.chrdev_stream_ops } });
    var n3 = FS.createNode(e, t2, _3, r3);
    return FS.isDir(n3.mode) ? (n3.node_ops = MEMFS.ops_table.dir.node, n3.stream_ops = MEMFS.ops_table.dir.stream, n3.contents = {}) : FS.isFile(n3.mode) ? (n3.node_ops = MEMFS.ops_table.file.node, n3.stream_ops = MEMFS.ops_table.file.stream, n3.usedBytes = 0, n3.contents = MEMFS.emptyFileContents ?? (MEMFS.emptyFileContents = new Uint8Array(0))) : FS.isLink(n3.mode) ? (n3.node_ops = MEMFS.ops_table.link.node, n3.stream_ops = MEMFS.ops_table.link.stream) : FS.isChrdev(n3.mode) && (n3.node_ops = MEMFS.ops_table.chrdev.node, n3.stream_ops = MEMFS.ops_table.chrdev.stream), n3.atime = n3.mtime = n3.ctime = Date.now(), e && (e.contents[t2] = n3, e.atime = e.mtime = e.ctime = n3.atime), n3;
  }, getFileDataAsTypedArray(e) {
    return e.contents.subarray(0, e.usedBytes);
  }, expandFileStorage(e, t2) {
    var _3 = e.contents.length;
    if (!(_3 >= t2)) {
      t2 = Math.max(t2, _3 * (_3 < 1048576 ? 2 : 1.125) >>> 0), _3 && (t2 = Math.max(t2, 256));
      var r3 = MEMFS.getFileDataAsTypedArray(e);
      e.contents = new Uint8Array(t2), e.contents.set(r3);
    }
  }, resizeFileStorage(e, t2) {
    if (e.usedBytes != t2) {
      var _3 = e.contents;
      e.contents = new Uint8Array(t2), e.contents.set(_3.subarray(0, Math.min(t2, e.usedBytes))), e.usedBytes = t2;
    }
  }, node_ops: { getattr(e) {
    var t2 = {};
    return t2.dev = FS.isChrdev(e.mode) ? e.id : 1, t2.ino = e.id, t2.mode = e.mode, t2.nlink = 1, t2.uid = 0, t2.gid = 0, t2.rdev = e.rdev, FS.isDir(e.mode) ? t2.size = 4096 : FS.isFile(e.mode) ? t2.size = e.usedBytes : FS.isLink(e.mode) ? t2.size = e.link.length : t2.size = 0, t2.atime = new Date(e.atime), t2.mtime = new Date(e.mtime), t2.ctime = new Date(e.ctime), t2.blksize = 4096, t2.blocks = Math.ceil(t2.size / t2.blksize), t2;
  }, setattr(e, t2) {
    for (let _3 of ["mode", "atime", "mtime", "ctime"]) t2[_3] != null && (e[_3] = t2[_3]);
    t2.size !== void 0 && MEMFS.resizeFileStorage(e, t2.size);
  }, lookup(e, t2) {
    throw MEMFS.doesNotExistError || (MEMFS.doesNotExistError = new FS.ErrnoError(44), MEMFS.doesNotExistError.stack = "<generic error, no stack>"), MEMFS.doesNotExistError;
  }, mknod(e, t2, _3, r3) {
    return MEMFS.createNode(e, t2, _3, r3);
  }, rename(e, t2, _3) {
    var r3;
    try {
      r3 = FS.lookupNode(t2, _3);
    } catch {
    }
    if (r3 && FS.isDir(e.mode)) for (var n3 in r3.contents) throw new FS.ErrnoError(55);
    delete e.parent.contents[e.name], t2.contents[_3] = e, e.name = _3, t2.ctime = t2.mtime = e.parent.ctime = e.parent.mtime = Date.now();
  }, unlink(e, t2) {
    delete e.contents[t2], e.ctime = e.mtime = Date.now();
  }, rmdir(e, t2) {
    var _3 = FS.lookupNode(e, t2);
    for (var r3 in _3.contents) throw new FS.ErrnoError(55);
    delete e.contents[t2], e.ctime = e.mtime = Date.now();
  }, readdir(e) {
    return [".", "..", ...Object.keys(e.contents)];
  }, symlink(e, t2, _3) {
    var r3 = MEMFS.createNode(e, t2, 41471, 0);
    return r3.link = _3, r3;
  }, readlink(e) {
    if (!FS.isLink(e.mode)) throw new FS.ErrnoError(28);
    return e.link;
  } }, stream_ops: { read(e, t2, _3, r3, n3) {
    var a2 = e.node.contents;
    if (n3 >= e.node.usedBytes) return 0;
    var i2 = Math.min(e.node.usedBytes - n3, r3);
    return t2.set(a2.subarray(n3, n3 + i2), _3), i2;
  }, write(e, t2, _3, r3, n3, a2) {
    if (t2.buffer === HEAP8.buffer && (a2 = false), !r3) return 0;
    var i2 = e.node;
    return i2.mtime = i2.ctime = Date.now(), a2 ? (i2.contents = t2.subarray(_3, _3 + r3), i2.usedBytes = r3) : !i2.usedBytes && !n3 ? (i2.contents = t2.slice(_3, _3 + r3), i2.usedBytes = r3) : (MEMFS.expandFileStorage(i2, n3 + r3), i2.contents.set(t2.subarray(_3, _3 + r3), n3), i2.usedBytes = Math.max(i2.usedBytes, n3 + r3)), r3;
  }, llseek(e, t2, _3) {
    var r3 = t2;
    if (_3 === 1 ? r3 += e.position : _3 === 2 && FS.isFile(e.node.mode) && (r3 += e.node.usedBytes), r3 < 0) throw new FS.ErrnoError(28);
    return r3;
  }, mmap(e, t2, _3, r3, n3) {
    if (!FS.isFile(e.node.mode)) throw new FS.ErrnoError(43);
    var a2, i2, l3 = e.node.contents;
    if (!(n3 & 2) && l3.buffer === HEAP8.buffer) i2 = false, a2 = l3.byteOffset;
    else {
      if (i2 = true, a2 = mmapAlloc(t2), !a2) throw new FS.ErrnoError(48);
      l3 && ((_3 > 0 || _3 + t2 < l3.length) && (l3.subarray ? l3 = l3.subarray(_3, _3 + t2) : l3 = Array.prototype.slice.call(l3, _3, _3 + t2)), HEAP8.set(l3, a2));
    }
    return { ptr: a2, allocated: i2 };
  }, msync(e, t2, _3, r3, n3) {
    return MEMFS.stream_ops.write(e, t2, 0, r3, _3, false), 0;
  } } }, FS_modeStringToFlags = (e) => {
    if (typeof e != "string") return e;
    var t2 = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 }[e];
    if (typeof t2 > "u") throw new Error(`Unknown file open mode: ${e}`);
    return t2;
  }, FS_fileDataToTypedArray = (e) => (typeof e == "string" && (e = intArrayFromString(e, true)), e.subarray || (e = new Uint8Array(e)), e), FS_getMode = (e, t2) => {
    var _3 = 0;
    return e && (_3 |= 365), t2 && (_3 |= 146), _3;
  }, IDBFS = { dbs: {}, indexedDB: () => indexedDB, DB_VERSION: 21, DB_STORE_NAME: "FILE_DATA", queuePersist: (e) => {
    function t2() {
      e.idbPersistState === "again" ? _3() : (e.idbPersistState = 0, IDBFS.onAutoPersistStateChanged?.(false));
    }
    function _3() {
      e.idbPersistState = "idb", IDBFS.onAutoPersistStateChanged?.(true), IDBFS.syncfs(e, false, t2);
    }
    e.idbPersistState ? e.idbPersistState === "idb" && (e.idbPersistState = "again") : e.idbPersistState = setTimeout(_3, 0);
  }, mount: (e) => {
    var t2 = MEMFS.mount(e);
    if (e?.opts?.autoPersist) {
      e.idbPersistState = 0;
      var _3 = t2.node_ops;
      t2.node_ops = { ...t2.node_ops }, t2.node_ops.mknod = (r3, n3, a2, i2) => {
        var l3 = _3.mknod(r3, n3, a2, i2);
        return l3.node_ops = t2.node_ops, l3.idbfs_mount = t2.mount, l3.memfs_stream_ops = l3.stream_ops, l3.stream_ops = { ...l3.stream_ops }, l3.stream_ops.write = (o4, s3, c3, p5, d5, u4) => (o4.node.isModified = true, l3.memfs_stream_ops.write(o4, s3, c3, p5, d5, u4)), l3.stream_ops.close = (o4) => {
          var s3 = o4.node;
          if (s3.isModified && (IDBFS.queuePersist(s3.idbfs_mount), s3.isModified = false), s3.memfs_stream_ops.close) return s3.memfs_stream_ops.close(o4);
        }, IDBFS.queuePersist(t2.mount), l3;
      }, t2.node_ops.rmdir = (...r3) => (IDBFS.queuePersist(t2.mount), _3.rmdir(...r3)), t2.node_ops.symlink = (...r3) => (IDBFS.queuePersist(t2.mount), _3.symlink(...r3)), t2.node_ops.unlink = (...r3) => (IDBFS.queuePersist(t2.mount), _3.unlink(...r3)), t2.node_ops.rename = (...r3) => (IDBFS.queuePersist(t2.mount), _3.rename(...r3));
    }
    return t2;
  }, syncfs: (e, t2, _3) => {
    IDBFS.getLocalSet(e, (r3, n3) => {
      if (r3) return _3(r3);
      IDBFS.getRemoteSet(e, (a2, i2) => {
        if (a2) return _3(a2);
        var l3 = t2 ? i2 : n3, o4 = t2 ? n3 : i2;
        IDBFS.reconcile(l3, o4, _3);
      });
    });
  }, quit: () => {
    for (var e of Object.values(IDBFS.dbs)) e.close();
    IDBFS.dbs = {};
  }, getDB: (e, t2) => {
    var _3 = IDBFS.dbs[e];
    if (_3) return t2(null, _3);
    var r3;
    try {
      r3 = IDBFS.indexedDB().open(e, IDBFS.DB_VERSION);
    } catch (n3) {
      return t2(n3);
    }
    if (!r3) return t2("Unable to connect to IndexedDB");
    r3.onupgradeneeded = (n3) => {
      var a2 = n3.target.result, i2 = n3.target.transaction, l3;
      a2.objectStoreNames.contains(IDBFS.DB_STORE_NAME) ? l3 = i2.objectStore(IDBFS.DB_STORE_NAME) : l3 = a2.createObjectStore(IDBFS.DB_STORE_NAME), l3.indexNames.contains("timestamp") || l3.createIndex("timestamp", "timestamp", { unique: false });
    }, r3.onsuccess = () => {
      _3 = r3.result, IDBFS.dbs[e] = _3, t2(null, _3);
    }, r3.onerror = (n3) => {
      t2(n3.target.error), n3.preventDefault();
    };
  }, getLocalSet: (e, t2) => {
    var _3 = {};
    function r3(o4) {
      return o4 !== "." && o4 !== "..";
    }
    function n3(o4) {
      return (s3) => PATH.join2(o4, s3);
    }
    for (var a2 = FS.readdir(e.mountpoint).filter(r3).map(n3(e.mountpoint)); a2.length; ) {
      var i2 = a2.pop(), l3;
      try {
        l3 = FS.lstat(i2);
      } catch (o4) {
        return t2(o4);
      }
      FS.isDir(l3.mode) && a2.push(...FS.readdir(i2).filter(r3).map(n3(i2))), _3[i2] = { timestamp: l3.mtime };
    }
    return t2(null, { type: "local", entries: _3 });
  }, getRemoteSet: (e, t2) => {
    var _3 = {};
    IDBFS.getDB(e.mountpoint, (r3, n3) => {
      if (r3) return t2(r3);
      try {
        var a2 = n3.transaction([IDBFS.DB_STORE_NAME], "readonly");
        a2.onerror = (o4) => {
          t2(o4.target.error), o4.preventDefault();
        };
        var i2 = a2.objectStore(IDBFS.DB_STORE_NAME), l3 = i2.index("timestamp");
        l3.openKeyCursor().onsuccess = (o4) => {
          var s3 = o4.target.result;
          if (!s3) return t2(null, { type: "remote", db: n3, entries: _3 });
          _3[s3.primaryKey] = { timestamp: s3.key }, s3.continue();
        };
      } catch (o4) {
        return t2(o4);
      }
    });
  }, loadLocalEntry: (e, t2) => {
    var _3, r3;
    try {
      var n3 = FS.lookupPath(e);
      r3 = n3.node, _3 = FS.lstat(e);
    } catch (a2) {
      return t2(a2);
    }
    return FS.isDir(_3.mode) ? t2(null, { timestamp: _3.mtime, mode: _3.mode }) : FS.isLink(_3.mode) ? t2(null, { timestamp: _3.mtime, mode: _3.mode, link: r3.link }) : FS.isFile(_3.mode) ? (r3.contents = MEMFS.getFileDataAsTypedArray(r3), t2(null, { timestamp: _3.mtime, mode: _3.mode, contents: r3.contents })) : t2(new Error("node type not supported"));
  }, storeLocalEntry: (e, t2, _3) => {
    try {
      if (FS.isDir(t2.mode)) FS.mkdirTree(e, t2.mode);
      else if (FS.isLink(t2.mode)) FS.symlink(t2.link, e);
      else if (FS.isFile(t2.mode)) FS.writeFile(e, t2.contents, { canOwn: true });
      else return _3(new Error("node type not supported"));
      FS.chmod(e, t2.mode), FS.utime(e, t2.timestamp, t2.timestamp);
    } catch (r3) {
      return _3(r3);
    }
    _3(null);
  }, removeLocalEntry: (e, t2) => {
    try {
      var _3 = FS.lstat(e);
      FS.isDir(_3.mode) ? FS.rmdir(e) : FS.unlink(e);
    } catch (r3) {
      return t2(r3);
    }
    t2(null);
  }, loadRemoteEntry: (e, t2, _3) => {
    var r3 = e.get(t2);
    r3.onsuccess = (n3) => _3(null, n3.target.result), r3.onerror = (n3) => {
      _3(n3.target.error), n3.preventDefault();
    };
  }, storeRemoteEntry: (e, t2, _3, r3) => {
    try {
      var n3 = e.put(_3, t2);
    } catch (a2) {
      r3(a2);
      return;
    }
    n3.onsuccess = () => r3(), n3.onerror = (a2) => {
      r3(a2.target.error), a2.preventDefault();
    };
  }, removeRemoteEntry: (e, t2, _3) => {
    var r3 = e.delete(t2);
    r3.onsuccess = () => _3(), r3.onerror = (n3) => {
      _3(n3.target.error), n3.preventDefault();
    };
  }, reconcile: (e, t2, _3) => {
    var r3 = 0, n3 = [];
    for (var [a2, i2] of Object.entries(e.entries)) {
      var l3 = t2.entries[a2];
      (!l3 || i2.timestamp.getTime() != l3.timestamp.getTime()) && (n3.push(a2), r3++);
    }
    var o4 = [];
    for (var a2 of Object.keys(t2.entries)) e.entries[a2] || (o4.push(a2), r3++);
    if (!r3) return _3(null);
    var s3 = false, c3 = e.type === "remote" ? e.db : t2.db, p5 = c3.transaction([IDBFS.DB_STORE_NAME], "readwrite"), d5 = p5.objectStore(IDBFS.DB_STORE_NAME);
    function u4(m8) {
      if (m8 && !s3) return s3 = true, _3(m8);
    }
    p5.onerror = p5.onabort = (m8) => {
      u4(m8.target.error), m8.preventDefault();
    }, p5.oncomplete = () => {
      s3 || _3(null);
    };
    for (let m8 of n3.sort()) t2.type === "local" ? IDBFS.loadRemoteEntry(d5, m8, (S4, b4) => {
      if (S4) return u4(S4);
      IDBFS.storeLocalEntry(m8, b4, u4);
    }) : IDBFS.loadLocalEntry(m8, (S4, b4) => {
      if (S4) return u4(S4);
      IDBFS.storeRemoteEntry(d5, m8, b4, u4);
    });
    for (var f3 of o4.sort().reverse()) t2.type === "local" ? IDBFS.removeLocalEntry(f3, u4) : IDBFS.removeRemoteEntry(d5, f3, u4);
  } }, ERRNO_CODES = { EPERM: 63, ENOENT: 44, ESRCH: 71, EINTR: 27, EIO: 29, ENXIO: 60, E2BIG: 1, ENOEXEC: 45, EBADF: 8, ECHILD: 12, EAGAIN: 6, EWOULDBLOCK: 6, ENOMEM: 48, EACCES: 2, EFAULT: 21, ENOTBLK: 105, EBUSY: 10, EEXIST: 20, EXDEV: 75, ENODEV: 43, ENOTDIR: 54, EISDIR: 31, EINVAL: 28, ENFILE: 41, EMFILE: 33, ENOTTY: 59, ETXTBSY: 74, EFBIG: 22, ENOSPC: 51, ESPIPE: 70, EROFS: 69, EMLINK: 34, EPIPE: 64, EDOM: 18, ERANGE: 68, ENOMSG: 49, EIDRM: 24, ECHRNG: 106, EL2NSYNC: 156, EL3HLT: 107, EL3RST: 108, ELNRNG: 109, EUNATCH: 110, ENOCSI: 111, EL2HLT: 112, EDEADLK: 16, ENOLCK: 46, EBADE: 113, EBADR: 114, EXFULL: 115, ENOANO: 104, EBADRQC: 103, EBADSLT: 102, EDEADLOCK: 16, EBFONT: 101, ENOSTR: 100, ENODATA: 116, ETIME: 117, ENOSR: 118, ENONET: 119, ENOPKG: 120, EREMOTE: 121, ENOLINK: 47, EADV: 122, ESRMNT: 123, ECOMM: 124, EPROTO: 65, EMULTIHOP: 36, EDOTDOT: 125, EBADMSG: 9, ENOTUNIQ: 126, EBADFD: 127, EREMCHG: 128, ELIBACC: 129, ELIBBAD: 130, ELIBSCN: 131, ELIBMAX: 132, ELIBEXEC: 133, ENOSYS: 52, ENOTEMPTY: 55, ENAMETOOLONG: 37, ELOOP: 32, EOPNOTSUPP: 138, EPFNOSUPPORT: 139, ECONNRESET: 15, ENOBUFS: 42, EAFNOSUPPORT: 5, EPROTOTYPE: 67, ENOTSOCK: 57, ENOPROTOOPT: 50, ESHUTDOWN: 140, ECONNREFUSED: 14, EADDRINUSE: 3, ECONNABORTED: 13, ENETUNREACH: 40, ENETDOWN: 38, ETIMEDOUT: 73, EHOSTDOWN: 142, EHOSTUNREACH: 23, EINPROGRESS: 26, EALREADY: 7, EDESTADDRREQ: 17, EMSGSIZE: 35, EPROTONOSUPPORT: 66, ESOCKTNOSUPPORT: 137, EADDRNOTAVAIL: 4, ENETRESET: 39, EISCONN: 30, ENOTCONN: 53, ETOOMANYREFS: 141, EUSERS: 136, EDQUOT: 19, ESTALE: 72, ENOTSUP: 138, ENOMEDIUM: 148, EILSEQ: 25, EOVERFLOW: 61, ECANCELED: 11, ENOTRECOVERABLE: 56, EOWNERDEAD: 62, ESTRPIPE: 135 }, NODEFS = { isWindows: false, staticInit() {
    NODEFS.isWindows = !!process.platform.match(/^win/);
    var e = { fs: require("fs").constants }.fs;
    NODEFS.flagsForNodeMap = { 1024: e.O_APPEND, 64: e.O_CREAT, 128: e.O_EXCL, 256: e.O_NOCTTY, 0: e.O_RDONLY, 2: e.O_RDWR, 4096: e.O_SYNC, 512: e.O_TRUNC, 1: e.O_WRONLY, 131072: e.O_NOFOLLOW };
  }, convertNodeCode(e) {
    var t2 = e.code;
    return ERRNO_CODES[t2];
  }, tryFSOperation(e) {
    try {
      return e();
    } catch (t2) {
      throw t2.code ? t2.code === "UNKNOWN" ? new FS.ErrnoError(28) : new FS.ErrnoError(NODEFS.convertNodeCode(t2)) : t2;
    }
  }, mount(e) {
    return NODEFS.createNode(null, "/", NODEFS.getMode(e.opts.root), 0);
  }, createNode(e, t2, _3, r3) {
    if (!FS.isDir(_3) && !FS.isFile(_3) && !FS.isLink(_3)) throw new FS.ErrnoError(28);
    var n3 = FS.createNode(e, t2, _3);
    return n3.node_ops = NODEFS.node_ops, n3.stream_ops = NODEFS.stream_ops, n3;
  }, getMode(e) {
    return NODEFS.tryFSOperation(() => {
      var t2 = fs.lstatSync(e).mode;
      return NODEFS.isWindows && (t2 |= (t2 & 292) >> 2), t2;
    });
  }, realPath(e) {
    for (var t2 = []; e.parent !== e; ) t2.push(e.name), e = e.parent;
    return t2.push(e.mount.opts.root), t2.reverse(), PATH.join(...t2);
  }, flagsForNode(e) {
    e &= -2097153, e &= -2049, e &= -32769, e &= -524289, e &= -65537;
    var t2 = 0;
    for (var _3 in NODEFS.flagsForNodeMap) e & _3 && (t2 |= NODEFS.flagsForNodeMap[_3], e ^= _3);
    if (e) throw new FS.ErrnoError(28);
    return t2;
  }, doGetAttr(e, t2) {
    var _3 = NODEFS.tryFSOperation(e);
    return NODEFS.isWindows && (_3.blksize || (_3.blksize = 4096), _3.blocks || (_3.blocks = (_3.size + _3.blksize - 1) / _3.blksize | 0), _3.mode |= (_3.mode & 292) >> 2), { dev: _3.dev, ino: t2.id, mode: _3.mode, nlink: _3.nlink, uid: _3.uid, gid: _3.gid, rdev: _3.rdev, size: _3.size, atime: _3.atime, mtime: _3.mtime, ctime: _3.ctime, blksize: _3.blksize, blocks: _3.blocks };
  }, doSetAttr(e, t2, _3, r3, n3, a2, i2) {
    NODEFS.tryFSOperation(() => {
      if (_3.mode !== void 0) {
        var l3 = _3.mode;
        NODEFS.isWindows && (l3 &= 384), r3(e, l3), t2.mode = _3.mode;
      }
      if (typeof (_3.atime ?? _3.mtime) == "number") {
        var o4 = _3.atime, s3 = _3.mtime;
        if (o4 == null || s3 == null) {
          var c3 = i2(e);
          o4 ?? (o4 = c3.atimeMs), s3 ?? (s3 = c3.mtimeMs);
        }
        n3(e, o4 / 1e3, s3 / 1e3);
      }
      _3.size !== void 0 && a2(e, _3.size);
    });
  }, node_ops: { getattr(e) {
    var t2 = NODEFS.realPath(e);
    return NODEFS.doGetAttr(() => fs.lstatSync(t2), e);
  }, setattr(e, t2) {
    var _3 = NODEFS.realPath(e);
    if (t2.mode != null && t2.dontFollow) throw new FS.ErrnoError(52);
    var r3 = t2.dontFollow ? fs.lutimesSync : fs.utimesSync;
    NODEFS.doSetAttr(_3, e, t2, fs.chmodSync, r3, fs.truncateSync, fs.lstatSync);
  }, lookup(e, t2) {
    var _3 = PATH.join2(NODEFS.realPath(e), t2), r3 = NODEFS.getMode(_3);
    return NODEFS.createNode(e, t2, r3);
  }, mknod(e, t2, _3, r3) {
    var n3 = NODEFS.createNode(e, t2, _3, r3), a2 = NODEFS.realPath(n3);
    return NODEFS.tryFSOperation(() => {
      FS.isDir(n3.mode) ? fs.mkdirSync(a2, n3.mode) : fs.writeFileSync(a2, "", { mode: n3.mode });
    }), n3;
  }, rename(e, t2, _3) {
    var r3 = NODEFS.realPath(e), n3 = PATH.join2(NODEFS.realPath(t2), _3);
    NODEFS.tryFSOperation(() => fs.renameSync(r3, n3)), e.name = _3;
  }, unlink(e, t2) {
    var _3 = PATH.join2(NODEFS.realPath(e), t2);
    NODEFS.tryFSOperation(() => fs.unlinkSync(_3));
  }, rmdir(e, t2) {
    var _3 = PATH.join2(NODEFS.realPath(e), t2);
    NODEFS.tryFSOperation(() => fs.rmdirSync(_3));
  }, readdir(e) {
    var t2 = NODEFS.realPath(e);
    return NODEFS.tryFSOperation(() => fs.readdirSync(t2));
  }, symlink(e, t2, _3) {
    var r3 = PATH.join2(NODEFS.realPath(e), t2);
    NODEFS.tryFSOperation(() => fs.symlinkSync(_3, r3));
  }, readlink(e) {
    var t2 = NODEFS.realPath(e);
    return NODEFS.tryFSOperation(() => fs.readlinkSync(t2));
  }, statfs(e) {
    var t2 = NODEFS.tryFSOperation(() => fs.statfsSync(e));
    return t2.frsize = t2.bsize, t2;
  } }, stream_ops: { getattr(e) {
    return NODEFS.doGetAttr(() => fs.fstatSync(e.nfd), e.node);
  }, setattr(e, t2) {
    NODEFS.doSetAttr(e.nfd, e.node, t2, fs.fchmodSync, fs.futimesSync, fs.ftruncateSync, fs.fstatSync);
  }, open(e) {
    var t2 = NODEFS.realPath(e.node);
    NODEFS.tryFSOperation(() => {
      e.shared.refcount = 1, e.nfd = fs.openSync(t2, NODEFS.flagsForNode(e.flags));
    });
  }, close(e) {
    NODEFS.tryFSOperation(() => {
      e.nfd && !--e.shared.refcount && fs.closeSync(e.nfd);
    });
  }, dup(e) {
    e.shared.refcount++;
  }, read(e, t2, _3, r3, n3) {
    return NODEFS.tryFSOperation(() => fs.readSync(e.nfd, t2, _3, r3, n3));
  }, write(e, t2, _3, r3, n3) {
    return NODEFS.tryFSOperation(() => fs.writeSync(e.nfd, t2, _3, r3, n3));
  }, llseek(e, t2, _3) {
    var r3 = t2;
    if (_3 === 1 ? r3 += e.position : _3 === 2 && FS.isFile(e.node.mode) && NODEFS.tryFSOperation(() => {
      var n3 = fs.fstatSync(e.nfd);
      r3 += n3.size;
    }), r3 < 0) throw new FS.ErrnoError(28);
    return r3;
  }, mmap(e, t2, _3, r3, n3) {
    if (!FS.isFile(e.node.mode)) throw new FS.ErrnoError(43);
    var a2 = mmapAlloc(t2);
    return NODEFS.stream_ops.read(e, HEAP8, a2, t2, _3), { ptr: a2, allocated: true };
  }, msync(e, t2, _3, r3, n3) {
    return NODEFS.stream_ops.write(e, t2, 0, r3, _3), 0;
  } } }, PROXYFS = { mount(e) {
    return PROXYFS.createNode(null, "/", e.opts.fs.lstat(e.opts.root).mode, 0);
  }, createNode(e, t2, _3, r3) {
    if (!FS.isDir(_3) && !FS.isFile(_3) && !FS.isLink(_3)) throw new FS.ErrnoError(ERRNO_CODES.EINVAL);
    var n3 = FS.createNode(e, t2, _3);
    return n3.node_ops = PROXYFS.node_ops, n3.stream_ops = PROXYFS.stream_ops, n3;
  }, realPath(e) {
    for (var t2 = []; e.parent !== e; ) t2.push(e.name), e = e.parent;
    return t2.push(e.mount.opts.root), t2.reverse(), PATH.join(...t2);
  }, node_ops: { getattr(e) {
    var t2 = PROXYFS.realPath(e), _3;
    try {
      _3 = e.mount.opts.fs.lstat(t2);
    } catch (r3) {
      throw r3.code ? new FS.ErrnoError(ERRNO_CODES[r3.code]) : r3;
    }
    return { dev: _3.dev, ino: _3.ino, mode: _3.mode, nlink: _3.nlink, uid: _3.uid, gid: _3.gid, rdev: _3.rdev, size: _3.size, atime: _3.atime, mtime: _3.mtime, ctime: _3.ctime, blksize: _3.blksize, blocks: _3.blocks };
  }, setattr(e, t2) {
    var _3 = PROXYFS.realPath(e);
    try {
      if (t2.mode !== void 0 && (e.mount.opts.fs.chmod(_3, t2.mode), e.mode = t2.mode), t2.atime || t2.mtime) {
        var r3 = new Date(t2.atime || t2.mtime), n3 = new Date(t2.mtime || t2.atime);
        e.mount.opts.fs.utime(_3, r3, n3);
      }
      t2.size !== void 0 && e.mount.opts.fs.truncate(_3, t2.size);
    } catch (a2) {
      throw a2.code ? new FS.ErrnoError(ERRNO_CODES[a2.code]) : a2;
    }
  }, lookup(e, t2) {
    try {
      var _3 = PATH.join2(PROXYFS.realPath(e), t2), r3 = e.mount.opts.fs.lstat(_3).mode, n3 = PROXYFS.createNode(e, t2, r3);
      return n3;
    } catch (a2) {
      throw a2.code ? new FS.ErrnoError(ERRNO_CODES[a2.code]) : a2;
    }
  }, mknod(e, t2, _3, r3) {
    var n3 = PROXYFS.createNode(e, t2, _3, r3), a2 = PROXYFS.realPath(n3);
    try {
      FS.isDir(n3.mode) ? n3.mount.opts.fs.mkdir(a2, n3.mode) : n3.mount.opts.fs.writeFile(a2, "", { mode: n3.mode });
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
    return n3;
  }, rename(e, t2, _3) {
    var r3 = PROXYFS.realPath(e), n3 = PATH.join2(PROXYFS.realPath(t2), _3);
    try {
      e.mount.opts.fs.rename(r3, n3), e.name = _3;
    } catch (a2) {
      throw a2.code ? new FS.ErrnoError(ERRNO_CODES[a2.code]) : a2;
    }
  }, unlink(e, t2) {
    var _3 = PATH.join2(PROXYFS.realPath(e), t2);
    try {
      e.mount.opts.fs.unlink(_3);
    } catch (r3) {
      throw r3.code ? new FS.ErrnoError(ERRNO_CODES[r3.code]) : r3;
    }
  }, rmdir(e, t2) {
    var _3 = PATH.join2(PROXYFS.realPath(e), t2);
    try {
      e.mount.opts.fs.rmdir(_3);
    } catch (r3) {
      throw r3.code ? new FS.ErrnoError(ERRNO_CODES[r3.code]) : r3;
    }
  }, readdir(e) {
    var t2 = PROXYFS.realPath(e);
    try {
      return e.mount.opts.fs.readdir(t2);
    } catch (_3) {
      throw _3.code ? new FS.ErrnoError(ERRNO_CODES[_3.code]) : _3;
    }
  }, symlink(e, t2, _3) {
    var r3 = PATH.join2(PROXYFS.realPath(e), t2);
    try {
      e.mount.opts.fs.symlink(_3, r3);
    } catch (n3) {
      throw n3.code ? new FS.ErrnoError(ERRNO_CODES[n3.code]) : n3;
    }
  }, readlink(e) {
    var t2 = PROXYFS.realPath(e);
    try {
      return e.mount.opts.fs.readlink(t2);
    } catch (_3) {
      throw _3.code ? new FS.ErrnoError(ERRNO_CODES[_3.code]) : _3;
    }
  } }, stream_ops: { open(e) {
    var t2 = PROXYFS.realPath(e.node);
    try {
      e.nfd = e.node.mount.opts.fs.open(t2, e.flags);
    } catch (_3) {
      throw _3.code ? new FS.ErrnoError(ERRNO_CODES[_3.code]) : _3;
    }
  }, close(e) {
    try {
      e.node.mount.opts.fs.close(e.nfd);
    } catch (t2) {
      throw t2.code ? new FS.ErrnoError(ERRNO_CODES[t2.code]) : t2;
    }
  }, read(e, t2, _3, r3, n3) {
    try {
      return e.node.mount.opts.fs.read(e.nfd, t2, _3, r3, n3);
    } catch (a2) {
      throw a2.code ? new FS.ErrnoError(ERRNO_CODES[a2.code]) : a2;
    }
  }, write(e, t2, _3, r3, n3) {
    try {
      return e.node.mount.opts.fs.write(e.nfd, t2, _3, r3, n3);
    } catch (a2) {
      throw a2.code ? new FS.ErrnoError(ERRNO_CODES[a2.code]) : a2;
    }
  }, llseek(e, t2, _3) {
    var r3 = t2;
    if (_3 === 1) r3 += e.position;
    else if (_3 === 2 && FS.isFile(e.node.mode)) try {
      var n3 = e.node.node_ops.getattr(e.node);
      r3 += n3.size;
    } catch (a2) {
      throw new FS.ErrnoError(ERRNO_CODES[a2.code]);
    }
    if (r3 < 0) throw new FS.ErrnoError(ERRNO_CODES.EINVAL);
    return r3;
  } } }, FS_createDataFile = (...e) => FS.createDataFile(...e), getUniqueRunDependency = (e) => e, dependenciesPromise = null, resolveRunDependencies = async () => dependenciesPromise, runDependencies = 0, dependenciesPromiseResolve = null, removeRunDependency = () => {
    runDependencies--, runDependencies || dependenciesPromiseResolve();
  }, addRunDependency = () => {
    runDependencies || (dependenciesPromise = new Promise((e) => dependenciesPromiseResolve = e)), runDependencies++;
  }, FS_handledByPreloadPlugin = async (e, t2) => {
    typeof Browser < "u" && Browser.init();
    for (var _3 of preloadPlugins) if (_3.canHandle(t2)) return _3.handle(e, t2);
    return e;
  }, FS_preloadFile = async (e, t2, _3, r3, n3, a2, i2, l3) => {
    var o4 = t2 ? PATH_FS.resolve(PATH.join2(e, t2)) : e, s3 = getUniqueRunDependency(`cp ${o4}`);
    addRunDependency(s3);
    try {
      var c3 = _3;
      typeof _3 == "string" && (c3 = await asyncLoad(_3)), c3 = await FS_handledByPreloadPlugin(c3, o4), l3?.(), a2 || FS_createDataFile(e, t2, c3, r3, n3, i2);
    } finally {
      removeRunDependency(s3);
    }
  }, FS_createPreloadedFile = (e, t2, _3, r3, n3, a2, i2, l3, o4, s3) => {
    FS_preloadFile(e, t2, _3, r3, n3, l3, o4, s3).then(a2).catch(i2);
  }, FS = { root: null, mounts: [], devices: {}, streams: [], nextInode: 1, nameTable: [], currentPath: "/", initialized: false, ignorePermissions: true, syncFSRequests: 0, ErrnoError: class {
    constructor(e) {
      P(this, "name", "ErrnoError");
      this.errno = e;
    }
  }, FSStream: class {
    constructor() {
      P(this, "shared", {});
    }
    get object() {
      return this.node;
    }
    set object(e) {
      this.node = e;
    }
    get isRead() {
      return (this.flags & 2097155) !== 1;
    }
    get isWrite() {
      return (this.flags & 2097155) !== 0;
    }
    get isAppend() {
      return this.flags & 1024;
    }
    get flags() {
      return this.shared.flags;
    }
    set flags(e) {
      this.shared.flags = e;
    }
    get position() {
      return this.shared.position;
    }
    set position(e) {
      this.shared.position = e;
    }
  }, FSNode: class {
    constructor(e, t2, _3, r3) {
      P(this, "node_ops", {});
      P(this, "stream_ops", {});
      P(this, "readMode", 365);
      P(this, "writeMode", 146);
      P(this, "mounted", null);
      e || (e = this), this.parent = e, this.mount = e.mount, this.id = FS.nextInode++, this.name = t2, this.mode = _3, this.rdev = r3, this.atime = this.mtime = this.ctime = Date.now();
    }
    get read() {
      return (this.mode & this.readMode) === this.readMode;
    }
    set read(e) {
      e ? this.mode |= this.readMode : this.mode &= ~this.readMode;
    }
    get write() {
      return (this.mode & this.writeMode) === this.writeMode;
    }
    set write(e) {
      e ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
    }
    get isFolder() {
      return FS.isDir(this.mode);
    }
    get isDevice() {
      return FS.isChrdev(this.mode);
    }
    addListener(e, t2 = false) {
      var _3 = { cb: e, exclusive: t2 }, r3 = this.listeners ?? (this.listeners = /* @__PURE__ */ new Set());
      return r3.add(_3), { listeners: r3, entry: _3 };
    }
    notifyListeners(e) {
      if (this.listeners) {
        var t2;
        for (var _3 of this.listeners) _3.exclusive ? (t2 || (t2 = [])).push(_3) : _3.cb(e);
        if (t2) {
          var r3 = (this.exclTurn || 0) % t2.length;
          this.exclTurn = r3 + 1, t2[r3].cb(e);
        }
      }
    }
  }, lookupPath(e, t2 = {}) {
    if (!e) throw new FS.ErrnoError(44);
    t2.follow_mount ?? (t2.follow_mount = true), PATH.isAbs(e) || (e = FS.cwd() + "/" + e);
    e: for (var _3 = 0; _3 < 40; _3++) {
      for (var r3 = e.split("/").filter((s3) => !!s3), n3 = FS.root, a2 = "/", i2 = 0; i2 < r3.length; i2++) {
        var l3 = i2 === r3.length - 1;
        if (l3 && t2.parent) break;
        if (r3[i2] !== ".") {
          if (r3[i2] === "..") {
            if (a2 = PATH.dirname(a2), FS.isRoot(n3)) {
              e = a2 + "/" + r3.slice(i2 + 1).join("/"), _3--;
              continue e;
            } else n3 = n3.parent;
            continue;
          }
          a2 = PATH.join2(a2, r3[i2]);
          try {
            n3 = FS.lookupNode(n3, r3[i2]);
          } catch (s3) {
            if (s3?.errno === 44 && l3 && t2.noent_okay) return { path: a2 };
            throw s3;
          }
          if (FS.isMountpoint(n3) && (!l3 || t2.follow_mount) && (n3 = n3.mounted.root), FS.isLink(n3.mode) && (!l3 || t2.follow)) {
            if (!n3.node_ops.readlink) throw new FS.ErrnoError(52);
            var o4 = n3.node_ops.readlink(n3);
            PATH.isAbs(o4) || (o4 = PATH.dirname(a2) + "/" + o4), e = o4 + "/" + r3.slice(i2 + 1).join("/");
            continue e;
          }
        }
      }
      return { path: a2, node: n3 };
    }
    throw new FS.ErrnoError(32);
  }, getPath(e) {
    for (var t2; ; ) {
      if (FS.isRoot(e)) {
        var _3 = e.mount.mountpoint;
        return t2 ? _3[_3.length - 1] !== "/" ? `${_3}/${t2}` : _3 + t2 : _3;
      }
      t2 = t2 ? `${e.name}/${t2}` : e.name, e = e.parent;
    }
  }, hashName(e, t2) {
    for (var _3 = 0, r3 = 0; r3 < t2.length; r3++) _3 = (_3 << 5) - _3 + t2.charCodeAt(r3) | 0;
    return (e + _3 >>> 0) % FS.nameTable.length;
  }, hashAddNode(e) {
    var t2 = FS.hashName(e.parent.id, e.name);
    e.name_next = FS.nameTable[t2], FS.nameTable[t2] = e;
  }, hashRemoveNode(e) {
    var t2 = FS.hashName(e.parent.id, e.name);
    if (FS.nameTable[t2] === e) FS.nameTable[t2] = e.name_next;
    else for (var _3 = FS.nameTable[t2]; _3; ) {
      if (_3.name_next === e) {
        _3.name_next = e.name_next;
        break;
      }
      _3 = _3.name_next;
    }
  }, lookupNode(e, t2) {
    var _3 = FS.mayLookup(e);
    if (_3) throw new FS.ErrnoError(_3);
    for (var r3 = FS.hashName(e.id, t2), n3 = FS.nameTable[r3]; n3; n3 = n3.name_next) {
      var a2 = n3.name;
      if (n3.parent.id === e.id && a2 === t2) return n3;
    }
    return FS.lookup(e, t2);
  }, createNode(e, t2, _3, r3) {
    var n3 = new FS.FSNode(e, t2, _3, r3);
    return FS.hashAddNode(n3), n3;
  }, destroyNode(e) {
    FS.hashRemoveNode(e);
  }, isRoot(e) {
    return e === e.parent;
  }, isMountpoint(e) {
    return !!e.mounted;
  }, isFile(e) {
    return (e & 61440) === 32768;
  }, isDir(e) {
    return (e & 61440) === 16384;
  }, isLink(e) {
    return (e & 61440) === 40960;
  }, isChrdev(e) {
    return (e & 61440) === 8192;
  }, isBlkdev(e) {
    return (e & 61440) === 24576;
  }, isFIFO(e) {
    return (e & 61440) === 4096;
  }, isSocket(e) {
    return (e & 49152) === 49152;
  }, flagsToPermissionString(e) {
    var t2 = ["r", "w", "rw"][e & 3];
    return e & 512 && (t2 += "w"), t2;
  }, nodePermissions(e, t2) {
    return FS.ignorePermissions ? 0 : t2.includes("r") && !(e.mode & 292) || t2.includes("w") && !(e.mode & 146) || t2.includes("x") && !(e.mode & 73) ? 2 : 0;
  }, mayLookup(e) {
    if (!FS.isDir(e.mode)) return 54;
    var t2 = FS.nodePermissions(e, "x");
    return t2 || (e.node_ops.lookup ? 0 : 2);
  }, mayCreate(e, t2) {
    if (!FS.isDir(e.mode)) return 54;
    try {
      return FS.lookupNode(e, t2), 20;
    } catch {
    }
    return FS.nodePermissions(e, "wx");
  }, mayDelete(e, t2, _3) {
    var r3;
    try {
      r3 = FS.lookupNode(e, t2);
    } catch (a2) {
      return a2.errno;
    }
    var n3 = FS.nodePermissions(e, "wx");
    if (n3) return n3;
    if (_3) {
      if (!FS.isDir(r3.mode)) return 54;
      if (FS.isRoot(r3) || FS.getPath(r3) === FS.cwd()) return 10;
    } else if (FS.isDir(r3.mode)) return 31;
    return 0;
  }, mayOpen(e, t2) {
    if (!e) return 44;
    if (FS.isLink(e.mode)) return 32;
    var _3 = FS.flagsToPermissionString(t2);
    return FS.isDir(e.mode) && (_3 !== "r" || t2 & 576) ? 31 : FS.nodePermissions(e, _3);
  }, checkOpExists(e, t2) {
    if (!e) throw new FS.ErrnoError(t2);
    return e;
  }, MAX_OPEN_FDS: 4096, nextfd() {
    for (var e = 0; e <= FS.MAX_OPEN_FDS; e++) if (!FS.streams[e]) return e;
    throw new FS.ErrnoError(33);
  }, getStreamChecked(e) {
    var t2 = FS.getStream(e);
    if (!t2) throw new FS.ErrnoError(8);
    return t2;
  }, getStream: (e) => FS.streams[e], createStream(e, t2 = -1) {
    return e = Object.assign(new FS.FSStream(), e), t2 == -1 && (t2 = FS.nextfd()), e.fd = t2, FS.streams[t2] = e, e;
  }, closeStream(e) {
    FS.streams[e] = null;
  }, dupStream(e, t2 = -1) {
    var _3 = FS.createStream(e, t2);
    return _3.stream_ops?.dup?.(_3), _3;
  }, doSetAttr(e, t2, _3) {
    var r3 = e?.stream_ops.setattr, n3 = r3 ? e : t2;
    r3 ?? (r3 = t2.node_ops.setattr), FS.checkOpExists(r3, 63);
    try {
      r3(n3, _3);
    } catch (a2) {
      throw a2 instanceof RangeError ? new FS.ErrnoError(22) : a2;
    }
  }, chrdev_stream_ops: { open(e) {
    var t2 = FS.getDevice(e.node.rdev);
    e.stream_ops = t2.stream_ops, e.stream_ops.open?.(e);
  }, llseek() {
    throw new FS.ErrnoError(70);
  } }, major: (e) => e >> 8, minor: (e) => e & 255, makedev: (e, t2) => e << 8 | t2, registerDevice(e, t2) {
    FS.devices[e] = { stream_ops: t2 };
  }, getDevice: (e) => FS.devices[e], getMounts(e) {
    for (var t2 = [], _3 = [e]; _3.length; ) {
      var r3 = _3.pop();
      t2.push(r3), _3.push(...r3.mounts);
    }
    return t2;
  }, syncfs(e, t2) {
    typeof e == "function" && (t2 = e, e = false), FS.syncFSRequests++, FS.syncFSRequests > 1 && err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
    var _3 = FS.getMounts(FS.root.mount), r3 = 0;
    function n3(l3) {
      return FS.syncFSRequests--, t2(l3);
    }
    function a2(l3) {
      if (l3) return a2.errored ? void 0 : (a2.errored = true, n3(l3));
      ++r3 >= _3.length && n3(null);
    }
    for (var i2 of _3) i2.type.syncfs ? i2.type.syncfs(i2, e, a2) : a2(null);
  }, mount(e, t2, _3) {
    var r3 = _3 === "/", n3 = !_3, a2;
    if (r3 && FS.root) throw new FS.ErrnoError(10);
    if (!r3 && !n3) {
      var i2 = FS.lookupPath(_3, { follow_mount: false });
      if (_3 = i2.path, a2 = i2.node, FS.isMountpoint(a2)) throw new FS.ErrnoError(10);
      if (!FS.isDir(a2.mode)) throw new FS.ErrnoError(54);
    }
    var l3 = { type: e, opts: t2, mountpoint: _3, mounts: [] }, o4 = e.mount(l3);
    return o4.mount = l3, l3.root = o4, r3 ? FS.root = o4 : a2 && (a2.mounted = l3, a2.mount && a2.mount.mounts.push(l3)), o4;
  }, unmount(e) {
    var t2 = FS.lookupPath(e, { follow_mount: false });
    if (!FS.isMountpoint(t2.node)) throw new FS.ErrnoError(28);
    var _3 = t2.node, r3 = _3.mounted, n3 = FS.getMounts(r3);
    for (var [a2, i2] of Object.entries(FS.nameTable)) for (; i2; ) {
      var l3 = i2.name_next;
      n3.includes(i2.mount) && FS.destroyNode(i2), i2 = l3;
    }
    _3.mounted = null;
    var o4 = _3.mount.mounts.indexOf(r3);
    _3.mount.mounts.splice(o4, 1);
  }, lookup(e, t2) {
    return e.node_ops.lookup(e, t2);
  }, mknod(e, t2, _3) {
    var r3 = FS.lookupPath(e, { parent: true }), n3 = r3.node, a2 = PATH.basename(e);
    if (!a2) throw new FS.ErrnoError(28);
    if (a2 === "." || a2 === "..") throw new FS.ErrnoError(20);
    var i2 = FS.mayCreate(n3, a2);
    if (i2) throw new FS.ErrnoError(i2);
    if (!n3.node_ops.mknod) throw new FS.ErrnoError(63);
    return n3.node_ops.mknod(n3, a2, t2, _3);
  }, statfs(e) {
    return FS.statfsNode(FS.lookupPath(e, { follow: true }).node);
  }, statfsStream(e) {
    return FS.statfsNode(e.node);
  }, statfsNode(e) {
    var t2 = { bsize: 4096, frsize: 4096, blocks: 1e6, bfree: 5e5, bavail: 5e5, files: FS.nextInode, ffree: FS.nextInode - 1, fsid: 42, flags: 2, namelen: 255 };
    return e.node_ops.statfs && Object.assign(t2, e.node_ops.statfs(e.mount.opts.root)), t2;
  }, create(e, t2 = 438) {
    return t2 &= 4095, t2 |= 32768, FS.mknod(e, t2, 0);
  }, mkdir(e, t2 = 511) {
    return t2 &= 1023, t2 |= 16384, FS.mknod(e, t2, 0);
  }, mkdirTree(e, t2 = 511) {
    var _3 = e.split("/"), r3 = "";
    for (var n3 of _3) if (n3) {
      (r3 || PATH.isAbs(e)) && (r3 += "/"), r3 += n3;
      try {
        FS.mkdir(r3, t2);
      } catch (a2) {
        if (a2.errno != 20) throw a2;
      }
    }
  }, mkdev(e, t2, _3) {
    return typeof _3 > "u" && (_3 = t2, t2 = 438), t2 |= 8192, FS.mknod(e, t2, _3);
  }, symlink(e, t2) {
    if (!PATH_FS.resolve(e)) throw new FS.ErrnoError(44);
    var _3 = FS.lookupPath(t2, { parent: true }), r3 = _3.node;
    if (!r3) throw new FS.ErrnoError(44);
    var n3 = PATH.basename(t2), a2 = FS.mayCreate(r3, n3);
    if (a2) throw new FS.ErrnoError(a2);
    if (!r3.node_ops.symlink) throw new FS.ErrnoError(63);
    return r3.node_ops.symlink(r3, n3, e);
  }, link(e, t2, _3) {
    var r3 = FS.lookupPath(t2, { parent: true }), n3 = r3.node;
    if (!n3) throw new FS.ErrnoError(44);
    var a2 = PATH.basename(t2), i2 = FS.mayCreate(n3, a2);
    if (i2) throw new FS.ErrnoError(i2);
    if (!n3.node_ops.link) throw new FS.ErrnoError(34);
    return n3.node_ops.link(n3, a2, e, _3);
  }, rename(e, t2) {
    var _3 = PATH.dirname(e), r3 = PATH.dirname(t2), n3 = PATH.basename(e), a2 = PATH.basename(t2), i2, l3, o4;
    if (i2 = FS.lookupPath(e, { parent: true }), l3 = i2.node, i2 = FS.lookupPath(t2, { parent: true }), o4 = i2.node, !l3 || !o4) throw new FS.ErrnoError(44);
    if (l3.mount !== o4.mount) throw new FS.ErrnoError(75);
    var s3 = FS.lookupNode(l3, n3), c3 = PATH_FS.relative(e, r3);
    if (c3.charAt(0) !== ".") throw new FS.ErrnoError(28);
    if (c3 = PATH_FS.relative(t2, _3), c3.charAt(0) !== ".") throw new FS.ErrnoError(55);
    var p5;
    try {
      p5 = FS.lookupNode(o4, a2);
    } catch {
    }
    if (s3 !== p5) {
      var d5 = FS.isDir(s3.mode), u4 = FS.mayDelete(l3, n3, d5);
      if (u4) throw new FS.ErrnoError(u4);
      if (u4 = p5 ? FS.mayDelete(o4, a2, d5) : FS.mayCreate(o4, a2), u4) throw new FS.ErrnoError(u4);
      if (!l3.node_ops.rename) throw new FS.ErrnoError(63);
      if (FS.isMountpoint(s3) || p5 && FS.isMountpoint(p5)) throw new FS.ErrnoError(10);
      if (o4 !== l3 && (u4 = FS.nodePermissions(l3, "w"), u4)) throw new FS.ErrnoError(u4);
      FS.hashRemoveNode(s3);
      try {
        l3.node_ops.rename(s3, o4, a2), p5 && FS.hashRemoveNode(p5), s3.parent = o4;
      } catch (f3) {
        throw f3;
      } finally {
        FS.hashAddNode(s3);
      }
    }
  }, rmdir(e) {
    var t2 = FS.lookupPath(e, { parent: true }), _3 = t2.node, r3 = PATH.basename(e), n3 = FS.lookupNode(_3, r3), a2 = FS.mayDelete(_3, r3, true);
    if (a2) throw new FS.ErrnoError(a2);
    if (!_3.node_ops.rmdir) throw new FS.ErrnoError(63);
    if (FS.isMountpoint(n3)) throw new FS.ErrnoError(10);
    _3.node_ops.rmdir(_3, r3), FS.destroyNode(n3);
  }, readdir(e) {
    var t2 = FS.lookupPath(e, { follow: true }), _3 = t2.node, r3 = FS.checkOpExists(_3.node_ops.readdir, 54);
    return r3(_3);
  }, unlink(e) {
    var t2 = FS.lookupPath(e, { parent: true }), _3 = t2.node;
    if (!_3) throw new FS.ErrnoError(44);
    var r3 = PATH.basename(e), n3 = FS.lookupNode(_3, r3), a2 = FS.mayDelete(_3, r3, false);
    if (a2) throw new FS.ErrnoError(a2);
    if (!_3.node_ops.unlink) throw new FS.ErrnoError(63);
    if (FS.isMountpoint(n3)) throw new FS.ErrnoError(10);
    _3.node_ops.unlink(_3, r3), FS.destroyNode(n3);
  }, readlink(e) {
    var t2 = FS.lookupPath(e), _3 = t2.node;
    if (!_3) throw new FS.ErrnoError(44);
    if (!_3.node_ops.readlink) throw new FS.ErrnoError(28);
    return _3.node_ops.readlink(_3);
  }, stat(e, t2 = false) {
    var _3 = FS.lookupPath(e, { follow: !t2 }), r3 = _3.node, n3 = FS.checkOpExists(r3.node_ops.getattr, 63);
    return n3(r3);
  }, fstat(e) {
    var t2 = FS.getStreamChecked(e), _3 = t2.node, r3 = t2.stream_ops.getattr, n3 = r3 ? t2 : _3;
    return r3 ?? (r3 = _3.node_ops.getattr), FS.checkOpExists(r3, 63), r3(n3);
  }, lstat(e) {
    return FS.stat(e, true);
  }, doChmod(e, t2, _3, r3 = false) {
    FS.doSetAttr(e, t2, { mode: _3 & 4095 | t2.mode & -4096, ctime: Date.now(), dontFollow: r3 });
  }, chmod(e, t2, _3 = false) {
    var r3;
    if (typeof e == "string") {
      var n3 = FS.lookupPath(e, { follow: !_3 });
      r3 = n3.node;
    } else r3 = e;
    FS.doChmod(null, r3, t2, _3);
  }, lchmod(e, t2) {
    FS.chmod(e, t2, true);
  }, fchmod(e, t2) {
    var _3 = FS.getStreamChecked(e);
    FS.doChmod(_3, _3.node, t2, false);
  }, doChown(e, t2, _3 = false) {
    FS.doSetAttr(e, t2, { timestamp: Date.now(), dontFollow: _3 });
  }, chown(e, t2, _3, r3 = false) {
    var n3;
    if (typeof e == "string") {
      var a2 = FS.lookupPath(e, { follow: !r3 });
      n3 = a2.node;
    } else n3 = e;
    FS.doChown(null, n3, r3);
  }, lchown(e, t2, _3) {
    FS.chown(e, t2, _3, true);
  }, fchown(e, t2, _3) {
    var r3 = FS.getStreamChecked(e);
    FS.doChown(r3, r3.node, false);
  }, doTruncate(e, t2, _3) {
    if (FS.isDir(t2.mode)) throw new FS.ErrnoError(31);
    if (!FS.isFile(t2.mode)) throw new FS.ErrnoError(28);
    var r3 = FS.nodePermissions(t2, "w");
    if (r3) throw new FS.ErrnoError(r3);
    FS.doSetAttr(e, t2, { size: _3, timestamp: Date.now() });
  }, truncate(e, t2) {
    if (t2 < 0) throw new FS.ErrnoError(28);
    var _3;
    if (typeof e == "string") {
      var r3 = FS.lookupPath(e, { follow: true });
      _3 = r3.node;
    } else _3 = e;
    FS.doTruncate(null, _3, t2);
  }, ftruncate(e, t2) {
    var _3 = FS.getStreamChecked(e);
    if (t2 < 0 || (_3.flags & 2097155) === 0) throw new FS.ErrnoError(28);
    FS.doTruncate(_3, _3.node, t2);
  }, utime(e, t2, _3, r3 = false) {
    var n3 = FS.lookupPath(e, { follow: !r3 });
    FS.doSetAttr(null, n3.node, { atime: t2, mtime: _3, dontFollow: r3 });
  }, open(e, t2, _3 = 438) {
    if (e === "") throw new FS.ErrnoError(44);
    t2 = FS_modeStringToFlags(t2), t2 & 64 ? _3 = _3 & 4095 | 32768 : _3 = 0;
    var r3, n3;
    if (typeof e == "object") r3 = e;
    else {
      n3 = e.endsWith("/");
      var a2 = FS.lookupPath(e, { follow: !(t2 & 131072), noent_okay: true });
      r3 = a2.node, e = a2.path;
    }
    var i2 = false;
    if (t2 & 64) if (r3) {
      if (t2 & 128) throw new FS.ErrnoError(20);
    } else {
      if (n3) throw new FS.ErrnoError(31);
      r3 = FS.mknod(e, _3 | 511, 0), i2 = true;
    }
    if (!r3) throw new FS.ErrnoError(44);
    if (FS.isChrdev(r3.mode) && (t2 &= -513), t2 & 65536 && !FS.isDir(r3.mode)) throw new FS.ErrnoError(54);
    if (!i2) {
      var l3 = FS.mayOpen(r3, t2);
      if (l3) throw new FS.ErrnoError(l3);
    }
    t2 & 512 && !i2 && FS.truncate(r3, 0), t2 &= -131713;
    var o4 = FS.createStream({ node: r3, path: FS.getPath(r3), flags: t2, seekable: true, position: 0, stream_ops: r3.stream_ops, ungotten: [], error: false });
    return o4.stream_ops.open && o4.stream_ops.open(o4), i2 && FS.chmod(r3, _3 & 511), o4;
  }, close(e) {
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    e.getdents && (e.getdents = null), e.node?.notifyListeners(32);
    try {
      e.stream_ops.close && e.stream_ops.close(e);
    } catch (t2) {
      throw t2;
    } finally {
      FS.closeStream(e.fd);
    }
    e.fd = null;
  }, isClosed(e) {
    return e.fd === null;
  }, llseek(e, t2, _3) {
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if (!e.seekable || !e.stream_ops.llseek) throw new FS.ErrnoError(70);
    if (_3 != 0 && _3 != 1 && _3 != 2) throw new FS.ErrnoError(28);
    return e.position = e.stream_ops.llseek(e, t2, _3), e.ungotten = [], e.position;
  }, read(e, t2, _3, r3, n3) {
    if (r3 < 0 || n3 < 0) throw new FS.ErrnoError(28);
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if ((e.flags & 2097155) === 1) throw new FS.ErrnoError(8);
    if (FS.isDir(e.node.mode)) throw new FS.ErrnoError(31);
    if (!e.stream_ops.read) throw new FS.ErrnoError(28);
    var a2 = typeof n3 < "u";
    if (!a2) n3 = e.position;
    else if (!e.seekable) throw new FS.ErrnoError(70);
    var i2 = e.stream_ops.read(e, t2, _3, r3, n3);
    return a2 || (e.position += i2), i2;
  }, write(e, t2, _3, r3, n3, a2) {
    if (r3 < 0 || n3 < 0) throw new FS.ErrnoError(28);
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if ((e.flags & 2097155) === 0) throw new FS.ErrnoError(8);
    if (FS.isDir(e.node.mode)) throw new FS.ErrnoError(31);
    if (!e.stream_ops.write) throw new FS.ErrnoError(28);
    e.seekable && e.flags & 1024 && FS.llseek(e, 0, 2);
    var i2 = typeof n3 < "u";
    if (!i2) n3 = e.position;
    else if (!e.seekable) throw new FS.ErrnoError(70);
    var l3 = e.stream_ops.write(e, t2, _3, r3, n3, a2);
    return i2 || (e.position += l3), l3;
  }, mmap(e, t2, _3, r3, n3) {
    if (r3 & 2 && !(n3 & 2) && (e.flags & 2097155) !== 2) throw new FS.ErrnoError(2);
    if ((e.flags & 2097155) === 1) throw new FS.ErrnoError(2);
    if (!e.stream_ops.mmap) throw new FS.ErrnoError(43);
    if (!t2) throw new FS.ErrnoError(28);
    return e.stream_ops.mmap(e, t2, _3, r3, n3);
  }, msync(e, t2, _3, r3, n3) {
    return e.stream_ops.msync ? e.stream_ops.msync(e, t2, _3, r3, n3) : 0;
  }, ioctl(e, t2, _3) {
    if (!e.stream_ops.ioctl) throw new FS.ErrnoError(59);
    return e.stream_ops.ioctl(e, t2, _3);
  }, readFile(e, t2 = {}) {
    t2.flags ?? (t2.flags = 0), t2.encoding ?? (t2.encoding = "binary"), t2.encoding !== "utf8" && t2.encoding !== "binary" && abort(`Invalid encoding type "${t2.encoding}"`);
    var _3 = FS.open(e, t2.flags), r3 = FS.stat(e), n3 = r3.size, a2 = new Uint8Array(n3);
    return FS.read(_3, a2, 0, n3, 0), t2.encoding === "utf8" && (a2 = UTF8ArrayToString(a2)), FS.close(_3), a2;
  }, writeFile(e, t2, _3 = {}) {
    _3.flags ?? (_3.flags = 577);
    var r3 = FS.open(e, _3.flags, _3.mode);
    t2 = FS_fileDataToTypedArray(t2), FS.write(r3, t2, 0, t2.byteLength, void 0, _3.canOwn), FS.close(r3);
  }, cwd: () => FS.currentPath, chdir(e) {
    var t2 = FS.lookupPath(e, { follow: true });
    if (t2.node === null) throw new FS.ErrnoError(44);
    if (!FS.isDir(t2.node.mode)) throw new FS.ErrnoError(54);
    var _3 = FS.nodePermissions(t2.node, "x");
    if (_3) throw new FS.ErrnoError(_3);
    FS.currentPath = t2.path;
  }, createDefaultDirectories() {
    FS.mkdir("/tmp"), FS.mkdir("/home"), FS.mkdir("/home/web_user");
  }, createDefaultDevices() {
    FS.mkdir("/dev"), FS.registerDevice(FS.makedev(1, 3), { read: () => 0, write: (r3, n3, a2, i2) => i2, llseek: () => 0 }), FS.mkdev("/dev/null", FS.makedev(1, 3)), TTY.register(FS.makedev(5, 0), TTY.default_tty_ops), TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops), FS.mkdev("/dev/tty", FS.makedev(5, 0)), FS.mkdev("/dev/tty1", FS.makedev(6, 0));
    var e = new Uint8Array(1024), t2 = 0, _3 = () => (t2 || (randomFill(e), t2 = e.byteLength), e[--t2]);
    FS.createDevice("/dev", "random", _3), FS.createDevice("/dev", "urandom", _3), FS.mkdir("/dev/shm"), FS.mkdir("/dev/shm/tmp");
  }, createSpecialDirectories() {
    FS.mkdir("/proc");
    var e = FS.mkdir("/proc/self");
    FS.mkdir("/proc/self/fd"), FS.mount({ mount() {
      var t2 = FS.createNode(e, "fd", 16895, 73);
      return t2.stream_ops = { llseek: MEMFS.stream_ops.llseek }, t2.node_ops = { lookup(_3, r3) {
        var n3 = +r3, a2 = FS.getStreamChecked(n3), i2 = { parent: null, mount: { mountpoint: "fake" }, node_ops: { readlink: () => a2.path }, id: n3 + 1 };
        return i2.parent = i2, i2;
      }, readdir() {
        return Array.from(FS.streams.entries()).filter(([_3, r3]) => r3).map(([_3, r3]) => _3.toString());
      } }, t2;
    } }, {}, "/proc/self/fd");
  }, createStandardStreams(e, t2, _3) {
    e ? FS.createDevice("/dev", "stdin", e) : FS.symlink("/dev/tty", "/dev/stdin"), t2 ? FS.createDevice("/dev", "stdout", null, t2) : FS.symlink("/dev/tty", "/dev/stdout"), _3 ? FS.createDevice("/dev", "stderr", null, _3) : FS.symlink("/dev/tty1", "/dev/stderr"), FS.open("/dev/stdin", 0), FS.open("/dev/stdout", 1), FS.open("/dev/stderr", 1);
  }, staticInit() {
    FS.nameTable.length = 4096, FS.mount(MEMFS, {}, "/"), FS.createDefaultDirectories(), FS.createDefaultDevices(), FS.createSpecialDirectories();
  }, init(e, t2, _3) {
    FS.initialized = true, e ?? (e = Module.stdin), t2 ?? (t2 = Module.stdout), FS.createStandardStreams(e, t2, _3);
  }, quit() {
    FS.initialized = false, _fflush(0);
    for (var e of FS.streams) e && FS.close(e);
  }, analyzePath(e, t2 = false) {
    try {
      var _3 = FS.lookupPath(e, { follow: !t2 });
      e = _3.path;
    } catch {
    }
    var r3 = { isRoot: false, exists: false, error: 0, name: null, path: null, object: null, parentExists: false, parentPath: null, parentObject: null };
    try {
      _3 = FS.lookupPath(e, { parent: true }), r3.parentExists = true, r3.parentPath = _3.path, r3.parentObject = _3.node, r3.name = PATH.basename(e), _3 = FS.lookupPath(e, { follow: !t2 }), r3.exists = true, r3.path = _3.path, r3.object = _3.node, r3.name = _3.node.name, r3.isRoot = _3.path === "/";
    } catch (n3) {
      r3.error = n3.errno;
    }
    return r3;
  }, createPath(e, t2, _3, r3) {
    e = typeof e == "string" ? e : FS.getPath(e);
    for (var n3 = t2.split("/").reverse(); n3.length; ) {
      var a2 = n3.pop();
      if (a2) {
        var i2 = PATH.join2(e, a2);
        try {
          FS.mkdir(i2);
        } catch (l3) {
          if (l3.errno != 20) throw l3;
        }
        e = i2;
      }
    }
    return i2;
  }, createFile(e, t2, _3, r3, n3) {
    var a2 = PATH.join2(typeof e == "string" ? e : FS.getPath(e), t2), i2 = FS_getMode(r3, n3);
    return FS.create(a2, i2);
  }, createDataFile(e, t2, _3, r3, n3, a2) {
    var i2 = t2;
    e && (e = typeof e == "string" ? e : FS.getPath(e), i2 = t2 ? PATH.join2(e, t2) : e);
    var l3 = FS_getMode(r3, n3), o4 = FS.create(i2, l3);
    if (_3) {
      _3 = FS_fileDataToTypedArray(_3), FS.chmod(o4, l3 | 146);
      var s3 = FS.open(o4, 577);
      FS.write(s3, _3, 0, _3.length, 0, a2), FS.close(s3), FS.chmod(o4, l3);
    }
  }, createDevice(e, t2, _3, r3) {
    var l3;
    var n3 = PATH.join2(typeof e == "string" ? e : FS.getPath(e), t2), a2 = FS_getMode(!!_3, !!r3);
    (l3 = FS.createDevice).major ?? (l3.major = 64);
    var i2 = FS.makedev(FS.createDevice.major++, 0);
    return FS.registerDevice(i2, { open(o4) {
      o4.seekable = false;
    }, close(o4) {
      r3?.buffer?.length && r3(10);
    }, read(o4, s3, c3, p5, d5) {
      for (var u4 = 0, f3 = 0; f3 < p5; f3++) {
        var m8;
        try {
          m8 = _3();
        } catch {
          throw new FS.ErrnoError(29);
        }
        if (m8 === void 0 && !u4) throw new FS.ErrnoError(6);
        if (m8 == null) break;
        u4++, s3[c3 + f3] = m8;
      }
      return u4 && (o4.node.atime = Date.now()), u4;
    }, write(o4, s3, c3, p5, d5) {
      for (var u4 = 0; u4 < p5; u4++) try {
        r3(s3[c3 + u4]);
      } catch {
        throw new FS.ErrnoError(29);
      }
      return p5 && (o4.node.mtime = o4.node.ctime = Date.now()), u4;
    } }), FS.mkdev(n3, a2, i2);
  }, forceLoadFile(e) {
    if (e.isDevice || e.isFolder || e.link || e.contents) return true;
    if (globalThis.XMLHttpRequest) abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
    else try {
      e.contents = readBinary(e.url);
    } catch {
      throw new FS.ErrnoError(29);
    }
  }, createLazyFile(e, t2, _3, r3, n3) {
    class a2 {
      constructor() {
        P(this, "lengthKnown", false);
        P(this, "chunks", []);
      }
      get(d5) {
        if (!(d5 > this.length - 1 || d5 < 0)) {
          var u4 = d5 % this.chunkSize, f3 = d5 / this.chunkSize | 0;
          return this.getter(f3)[u4];
        }
      }
      setDataGetter(d5) {
        this.getter = d5;
      }
      cacheLength() {
        var d5 = new XMLHttpRequest();
        d5.open("HEAD", _3, false), d5.send(null), d5.status >= 200 && d5.status < 300 || d5.status === 304 || abort(`Couldn't load ${_3}. Status: ${d5.status}`);
        var u4 = Number(d5.getResponseHeader("Content-length")), f3, m8 = (f3 = d5.getResponseHeader("Accept-Ranges")) && f3 === "bytes", S4 = (f3 = d5.getResponseHeader("Content-Encoding")) && f3 === "gzip", b4 = 1048576;
        m8 || (b4 = u4);
        var k5 = (M3, C4) => {
          M3 > C4 && abort(`invalid range (${M3}, ${C4}) or no bytes requested!`), C4 > u4 - 1 && abort(`only ${u4} bytes available! programmer error!`);
          var v5 = new XMLHttpRequest();
          return v5.open("GET", _3, false), u4 !== b4 && v5.setRequestHeader("Range", `bytes=${M3}-${C4}`), v5.responseType = "arraybuffer", v5.overrideMimeType && v5.overrideMimeType("text/plain; charset=x-user-defined"), v5.send(null), v5.status >= 200 && v5.status < 300 || v5.status === 304 || abort(`Couldn't load ${_3}. Status: ${v5.status}`), v5.response !== void 0 ? new Uint8Array(v5.response || []) : intArrayFromString(v5.responseText ?? "", true);
        }, P6 = this;
        P6.setDataGetter((M3) => {
          var C4 = M3 * b4, v5 = (M3 + 1) * b4 - 1;
          return v5 = Math.min(v5, u4 - 1), typeof P6.chunks[M3] > "u" && (P6.chunks[M3] = k5(C4, v5)), typeof P6.chunks[M3] > "u" && abort("doXHR failed!"), P6.chunks[M3];
        }), (S4 || !u4) && (b4 = u4 = 1, u4 = this.getter(0).length, b4 = u4, out("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = u4, this._chunkSize = b4, this.lengthKnown = true;
      }
      get length() {
        return this.lengthKnown || this.cacheLength(), this._length;
      }
      get chunkSize() {
        return this.lengthKnown || this.cacheLength(), this._chunkSize;
      }
    }
    if (globalThis.XMLHttpRequest) {
      ENVIRONMENT_IS_WORKER || abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
      var i2 = new a2(), l3 = { isDevice: false, contents: i2 };
    } else l3 = { isDevice: false, url: _3 };
    var o4 = FS.createFile(e, t2, l3, r3, n3);
    l3.contents ? o4.contents = l3.contents : l3.url && (o4.contents = null, o4.url = l3.url), Object.defineProperties(o4, { usedBytes: { get: function() {
      return this.contents.length;
    } } });
    var s3 = {};
    for (let [p5, d5] of Object.entries(o4.stream_ops)) s3[p5] = (...u4) => (FS.forceLoadFile(o4), d5(...u4));
    function c3(p5, d5, u4, f3, m8) {
      var S4 = p5.node.contents;
      if (m8 >= S4.length) return 0;
      var b4 = Math.min(S4.length - m8, f3);
      if (S4.slice) for (var k5 = 0; k5 < b4; k5++) d5[u4 + k5] = S4[m8 + k5];
      else for (k5 = 0; k5 < b4; k5++) d5[u4 + k5] = S4.get(m8 + k5);
      return b4;
    }
    return s3.read = (p5, d5, u4, f3, m8) => (FS.forceLoadFile(o4), c3(p5, d5, u4, f3, m8)), s3.mmap = (p5, d5, u4) => {
      FS.forceLoadFile(o4);
      var f3 = mmapAlloc(d5);
      if (!f3) throw new FS.ErrnoError(48);
      return c3(p5, HEAP8, f3, d5, u4), { ptr: f3, allocated: true };
    }, o4.stream_ops = s3, o4;
  } }, findLibraryFS = (e, t2) => {
    if (runtimeInitialized) {
      if (PATH.isAbs(e)) try {
        return FS.lookupPath(e), e;
      } catch {
        return;
      }
      var _3 = (t2?.paths || []).map((r3) => replaceORIGIN(t2?.parentLibPath, r3));
      return withStackSave(() => {
        var r3 = stackAlloc(512), n3 = stringToUTF8OnStack(_3.join(":")), a2 = stringToUTF8OnStack(e), i2 = __emscripten_find_dylib(r3, n3, a2, 512);
        return i2 ? UTF8ToString(i2) : void 0;
      });
    }
  };
  function loadDynamicLibrary(e, t2 = { global: true, nodelete: true }, _3, r3) {
    var n3 = LDSO.loadedLibsByName[e];
    if (n3) return t2.global ? n3.global || (n3.global = true, mergeLibSymbols(n3.exports, e)) : _3 && Object.assign(_3, n3.exports), t2.nodelete && n3.refcount !== 1 / 0 && (n3.refcount = 1 / 0), n3.refcount++, r3 && (LDSO.loadedLibsByHandle[r3] = n3), t2.loadAsync ? Promise.resolve(true) : true;
    n3 = newDSO(e, r3, "loading"), n3.refcount = t2.nodelete ? 1 / 0 : 1, n3.global = t2.global;
    function a2() {
      if (r3) {
        var o4 = HEAPU32[r3 + 28 >> 2], s3 = HEAPU32[r3 + 32 >> 2];
        if (o4 && s3) {
          var c3 = HEAP8.slice(o4, o4 + s3);
          return t2.loadAsync ? Promise.resolve(c3) : c3;
        }
      }
      var p5 = findLibraryFS(e, t2.rpath);
      if (p5) return c3 = FS.readFile(p5, { encoding: "binary" }), t2.loadAsync ? Promise.resolve(c3) : c3;
      var d5 = locateFile(e);
      if (t2.loadAsync) return asyncLoad(d5);
      if (!readBinary) throw new Error(`${d5}: file not found, and synchronous loading of external files is not available`);
      return readBinary(d5);
    }
    function i2() {
      var o4 = preloadedWasm[e];
      return o4 ? t2.loadAsync ? Promise.resolve(o4) : o4 : t2.loadAsync ? a2().then((s3) => loadWebAssemblyModule(s3, t2, e, _3, r3)) : loadWebAssemblyModule(a2(), t2, e, _3, r3);
    }
    function l3(o4) {
      n3.global ? mergeLibSymbols(o4, e) : _3 && Object.assign(_3, o4), n3.exports = o4;
    }
    return t2.loadAsync ? i2().then((o4) => (l3(o4), true)) : (l3(i2()), true);
  }
  var reportUndefinedSymbols = () => {
    for (var [e, t2] of Object.entries(GOT)) if (t2.value == -1) {
      var _3 = resolveGlobalSymbol(e, true).sym;
      if (!_3 && !t2.required) {
        t2.value = 0;
        continue;
      }
      if (typeof _3 == "function") t2.value = addFunction(_3, _3.sig);
      else if (typeof _3 == "number") t2.value = _3;
      else if (typeof _3.value == "number") t2.value = _3;
      else throw new Error(`bad export type for '${e}': ${typeof _3} (${_3})`);
    }
  }, loadDylibs = async () => {
    if (!dynamicLibraries.length) {
      reportUndefinedSymbols();
      return;
    }
    for (var e of dynamicLibraries) await loadDynamicLibrary(e, { loadAsync: true, global: true, nodelete: true, allowUndefined: true });
    reportUndefinedSymbols();
  }, noExitRuntime = false;
  function setValue(e, t2, _3 = "i8") {
    switch (_3.endsWith("*") && (_3 = "*"), _3) {
      case "i1":
        HEAP8[e] = t2;
        break;
      case "i8":
        HEAP8[e] = t2;
        break;
      case "i16":
        HEAP16[e >> 1] = t2;
        break;
      case "i32":
        HEAP32[e >> 2] = t2;
        break;
      case "i64":
        HEAP64[e >> 3] = BigInt(t2);
        break;
      case "float":
        HEAPF32[e >> 2] = t2;
        break;
      case "double":
        HEAPF64[e >> 3] = t2;
        break;
      case "*":
        HEAPU32[e >> 2] = t2;
        break;
      default:
        abort(`invalid type for setValue: ${_3}`);
    }
  }
  var wasmMemory, ___assert_fail = (e, t2, _3, r3) => abort(`Assertion failed: ${UTF8ToString(e)}, at: ` + [t2 ? UTF8ToString(t2) : "unknown filename", _3, r3 ? UTF8ToString(r3) : "unknown function"]);
  ___assert_fail.sig = "vppip";
  var ___call_sighandler = (e, t2) => getWasmTableEntry(e)(t2);
  ___call_sighandler.sig = "vpi";
  var SOCKFS = { callbacks: {}, on(e, t2) {
    SOCKFS.callbacks[e] = t2;
  }, emit(e, t2) {
    SOCKFS.callbacks[e]?.(t2);
    var _3 = e === "error" ? t2[0] : t2, r3 = { message: 65, open: 4, connection: 65, close: 17, error: 8 }[e];
    r3 && FS.getStream(_3)?.node.notifyListeners(r3);
  }, mount(e) {
    return FS.createNode(null, "/", 16895, 0);
  }, createSocket(e, t2, _3) {
    if (e != 2) throw new FS.ErrnoError(5);
    if (t2 &= -526337, t2 != 1 && t2 != 2) throw new FS.ErrnoError(28);
    var r3 = t2 == 1;
    if (r3 && _3 && _3 != 6) throw new FS.ErrnoError(66);
    var n3 = { family: e, type: t2, protocol: _3, server: null, error: null, peers: {}, pending: [], recv_queue: [], sock_ops: SOCKFS.websocket_sock_ops }, a2 = SOCKFS.nextname(), i2 = FS.createNode(SOCKFS.root, a2, 49152, 0);
    i2.sock = n3;
    var l3 = FS.createStream({ path: a2, node: i2, flags: 2, seekable: false, stream_ops: SOCKFS.stream_ops });
    return n3.stream = l3, n3;
  }, getSocket(e) {
    var t2 = FS.getStream(e);
    return !t2 || !FS.isSocket(t2.node.mode) ? null : t2.node.sock;
  }, stream_ops: { getattr(e) {
    var t2 = e.node;
    return { dev: 1, ino: t2.id, mode: 49663, nlink: 1, uid: 0, gid: 0, rdev: 0, size: 0, atime: /* @__PURE__ */ new Date(0), mtime: /* @__PURE__ */ new Date(0), ctime: /* @__PURE__ */ new Date(0), blksize: 4096, blocks: 0 };
  }, poll(e) {
    var t2 = e.node.sock;
    return t2.sock_ops.poll(t2);
  }, ioctl(e, t2, _3) {
    var r3 = e.node.sock;
    return r3.sock_ops.ioctl(r3, t2, _3);
  }, read(e, t2, _3, r3, n3) {
    var a2 = e.node.sock, i2 = a2.sock_ops.recvmsg(a2, r3);
    return i2 ? (t2.set(i2.buffer, _3), i2.buffer.length) : 0;
  }, write(e, t2, _3, r3, n3) {
    var a2 = e.node.sock;
    return a2.sock_ops.sendmsg(a2, t2, _3, r3);
  }, close(e) {
    var t2 = e.node.sock;
    t2.sock_ops.close(t2);
  } }, nextname() {
    return SOCKFS.nextname.current || (SOCKFS.nextname.current = 0), `socket[${SOCKFS.nextname.current++}]`;
  }, websocket_sock_ops: { createPeer(e, t2, _3) {
    var r3;
    if (typeof t2 == "object" && (r3 = t2, t2 = null, _3 = null), r3) if (r3._socket) t2 = r3._socket.remoteAddress, _3 = r3._socket.remotePort;
    else {
      var n3 = /ws[s]?:\/\/([^:]+):(\d+)/.exec(r3.url);
      if (!n3) throw new Error("WebSocket URL must be in the format ws(s)://address:port");
      t2 = n3[1], _3 = parseInt(n3[2], 10);
    }
    else try {
      var a2 = "ws://".replace("#", "//"), i2 = "binary", l3 = void 0;
      if (a2 === "ws://" || a2 === "wss://") {
        var o4 = t2.split("/");
        a2 = a2 + o4[0] + ":" + _3 + "/" + o4.slice(1).join("/");
      }
      i2 !== "null" && (i2 = i2.replace(/^ +| +$/g, "").split(/ *, */), l3 = i2);
      var s3;
      ENVIRONMENT_IS_NODE ? s3 = require("ws") : s3 = WebSocket, r3 = new s3(a2, l3), r3.binaryType = "arraybuffer";
    } catch {
      throw new FS.ErrnoError(23);
    }
    var c3 = { addr: t2, port: _3, socket: r3, msg_send_queue: [] };
    return SOCKFS.websocket_sock_ops.addPeer(e, c3), SOCKFS.websocket_sock_ops.handlePeerEvents(e, c3), e.type === 2 && typeof e.sport < "u" && c3.msg_send_queue.push(new Uint8Array([255, 255, 255, 255, 112, 111, 114, 116, (e.sport & 65280) >> 8, e.sport & 255])), c3;
  }, getPeer(e, t2, _3) {
    return e.peers[t2 + ":" + _3];
  }, addPeer(e, t2) {
    e.peers[t2.addr + ":" + t2.port] = t2;
  }, removePeer(e, t2) {
    delete e.peers[t2.addr + ":" + t2.port];
  }, handlePeerEvents(e, t2) {
    var _3 = true;
    function r3() {
      e.connecting = false, SOCKFS.emit("open", e.stream.fd);
      try {
        for (var a2 = t2.msg_send_queue.shift(); a2; ) t2.socket.send(a2), a2 = t2.msg_send_queue.shift();
      } catch {
        t2.socket.close();
      }
    }
    function n3(a2) {
      if (typeof a2 == "string") {
        var i2 = new TextEncoder();
        a2 = i2.encode(a2);
      } else {
        if (a2.byteLength == 0) return;
        a2 = new Uint8Array(a2);
      }
      var l3 = _3;
      if (_3 = false, l3 && a2.length === 10 && a2[0] === 255 && a2[1] === 255 && a2[2] === 255 && a2[3] === 255 && a2[4] === 112 && a2[5] === 111 && a2[6] === 114 && a2[7] === 116) {
        var o4 = a2[8] << 8 | a2[9];
        SOCKFS.websocket_sock_ops.removePeer(e, t2), t2.port = o4, SOCKFS.websocket_sock_ops.addPeer(e, t2);
        return;
      }
      e.recv_queue.push({ addr: t2.addr, port: t2.port, data: a2 }), SOCKFS.emit("message", e.stream.fd);
    }
    if (ENVIRONMENT_IS_NODE) {
      t2.socket.on("open", r3), t2.socket.on("message", (a2, i2) => {
        i2 && n3(new Uint8Array(a2).buffer);
      }), t2.socket.on("close", () => SOCKFS.emit("close", e.stream.fd)), t2.socket.on("error", () => {
        e.error = 14, SOCKFS.emit("error", [e.stream.fd, e.error, "ECONNREFUSED: Connection refused"]);
      });
      return;
    }
    t2.socket.onopen = r3, t2.socket.onclose = () => SOCKFS.emit("close", e.stream.fd), t2.socket.onmessage = (a2) => n3(a2.data), t2.socket.onerror = () => {
      e.error = 14, SOCKFS.emit("error", [e.stream.fd, e.error, "ECONNREFUSED: Connection refused"]);
    };
  }, poll(e) {
    if (e.type === 1 && (e.server || e.listening)) return e.error ? 8 : e.server ? e.pending.length ? 65 : 0 : 16;
    var t2 = 0;
    e.error && (t2 |= 8);
    var _3 = e.type === 1 ? SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport) : null;
    return (e.recv_queue.length || !_3 || _3 && _3.socket.readyState === _3.socket.CLOSING || _3 && _3.socket.readyState === _3.socket.CLOSED) && (t2 |= 65), (!_3 || _3 && _3.socket.readyState === _3.socket.OPEN) && (t2 |= 4), (_3 && _3.socket.readyState === _3.socket.CLOSING || _3 && _3.socket.readyState === _3.socket.CLOSED) && (e.connecting ? t2 |= 4 : t2 |= 8208), t2;
  }, ioctl(e, t2, _3) {
    switch (t2) {
      case 21531:
        var r3 = 0;
        return e.recv_queue.length && (r3 = e.recv_queue[0].data.length), HEAP32[_3 >> 2] = r3, 0;
      case 21537:
        var n3 = HEAP32[_3 >> 2];
        return n3 ? e.stream.flags |= 2048 : e.stream.flags &= -2049, 0;
      default:
        return 28;
    }
  }, close(e) {
    if (e.listening = false, e.server) {
      try {
        e.server.close();
      } catch {
      }
      e.server = null;
    }
    for (var t2 of Object.values(e.peers)) {
      try {
        t2.socket.close();
      } catch {
      }
      SOCKFS.websocket_sock_ops.removePeer(e, t2);
    }
    return 0;
  }, bind(e, t2, _3) {
    if (typeof e.saddr < "u" || typeof e.sport < "u") throw new FS.ErrnoError(28);
    if (e.saddr = t2, e.sport = _3, e.type === 2) {
      e.server && (e.server.close(), e.server = null);
      try {
        e.sock_ops.listen(e, 0);
      } catch (r3) {
        if (r3.name !== "ErrnoError" || r3.errno !== 138) throw r3;
      }
    }
  }, connect(e, t2, _3) {
    if (e.server) throw new FS.ErrnoError(138);
    if (typeof e.daddr < "u" && typeof e.dport < "u") {
      var r3 = SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport);
      if (r3) throw r3.socket.readyState === r3.socket.CONNECTING ? new FS.ErrnoError(7) : new FS.ErrnoError(30);
    }
    var n3 = SOCKFS.websocket_sock_ops.createPeer(e, t2, _3);
    e.daddr = n3.addr, e.dport = n3.port, e.connecting = true;
  }, listen(e, t2) {
    if (!ENVIRONMENT_IS_NODE) throw new FS.ErrnoError(138);
    if (e.server || e.listening) throw new FS.ErrnoError(28);
    var _3 = require("ws").Server, r3 = e.saddr;
    e.server = new _3({ host: r3, port: e.sport }), e.listening = true, SOCKFS.emit("listen", e.stream.fd), e.server.on("connection", (n3) => {
      if (e.type === 1) {
        var a2 = SOCKFS.createSocket(e.family, e.type, e.protocol), i2 = SOCKFS.websocket_sock_ops.createPeer(a2, n3);
        a2.daddr = i2.addr, a2.dport = i2.port, e.pending.push(a2), SOCKFS.emit("connection", a2.stream.fd), e.stream.node.notifyListeners(65);
      } else SOCKFS.websocket_sock_ops.createPeer(e, n3), SOCKFS.emit("connection", e.stream.fd);
    }), e.server.on("close", () => {
      SOCKFS.emit("close", e.stream.fd), e.server = null;
    }), e.server.on("error", (n3) => {
      if (e.error = n3.code && ERRNO_CODES[n3.code] || 29, SOCKFS.emit("error", [e.stream.fd, e.error, n3.message || n3.code || "Server error"]), e.server) {
        try {
          e.server.close();
        } catch {
        }
        e.server = null;
      }
    });
  }, accept(e) {
    if (e.error) {
      var t2 = e.error;
      throw e.error = null, new FS.ErrnoError(t2);
    }
    if (!e.server || !e.pending.length) throw new FS.ErrnoError(28);
    var _3 = e.pending.shift();
    return _3.stream.flags = e.stream.flags, _3;
  }, getname(e, t2) {
    var _3, r3;
    if (t2) {
      if (e.daddr === void 0 || e.dport === void 0) throw new FS.ErrnoError(53);
      _3 = e.daddr, r3 = e.dport;
    } else _3 = e.saddr || 0, r3 = e.sport || 0;
    return { addr: _3, port: r3 };
  }, sendmsg(e, t2, _3, r3, n3, a2) {
    if (e.type === 2) {
      if ((n3 === void 0 || a2 === void 0) && (n3 = e.daddr, a2 = e.dport), n3 === void 0 || a2 === void 0) throw new FS.ErrnoError(17);
    } else n3 = e.daddr, a2 = e.dport;
    var i2 = SOCKFS.websocket_sock_ops.getPeer(e, n3, a2);
    if (e.type === 1 && (!i2 || i2.socket.readyState === i2.socket.CLOSING || i2.socket.readyState === i2.socket.CLOSED)) throw new FS.ErrnoError(53);
    ArrayBuffer.isView(t2) && (_3 += t2.byteOffset, t2 = t2.buffer);
    var l3 = t2.slice(_3, _3 + r3);
    if (!i2 || i2.socket.readyState !== i2.socket.OPEN) return e.type === 2 && (!i2 || i2.socket.readyState === i2.socket.CLOSING || i2.socket.readyState === i2.socket.CLOSED) && (i2 = SOCKFS.websocket_sock_ops.createPeer(e, n3, a2)), i2.msg_send_queue.push(l3), r3;
    try {
      return i2.socket.send(l3), r3;
    } catch {
      throw new FS.ErrnoError(28);
    }
  }, recvmsg(e, t2, _3) {
    if (e.type === 1 && e.server) throw new FS.ErrnoError(53);
    var r3 = _3 & 2, n3 = e.recv_queue[0];
    if (!n3) {
      if (e.type === 1) {
        var a2 = SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport);
        if (!a2) throw new FS.ErrnoError(53);
        if (a2.socket.readyState === a2.socket.CLOSING || a2.socket.readyState === a2.socket.CLOSED) return null;
        throw new FS.ErrnoError(6);
      }
      throw new FS.ErrnoError(6);
    }
    var i2 = n3.data.byteLength || n3.data.length, l3 = n3.data.byteOffset || 0, o4 = n3.data.buffer || n3.data, s3 = Math.min(t2, i2), c3 = { buffer: new Uint8Array(o4, l3, s3), addr: n3.addr, port: n3.port };
    if (r3) return c3;
    if (e.recv_queue.shift(), e.type === 1 && s3 < i2) {
      var p5 = i2 - s3;
      n3.data = new Uint8Array(o4, l3 + s3, p5), e.recv_queue.unshift(n3);
    }
    return c3;
  } } }, getSocketFromFD = (e) => {
    var t2 = SOCKFS.getSocket(e);
    if (!t2) throw new FS.ErrnoError(8);
    return t2;
  }, inetPton4 = (e) => {
    for (var t2 = e.split("."), _3 = 0; _3 < 4; _3++) {
      var r3 = Number(t2[_3]);
      if (isNaN(r3)) return null;
      t2[_3] = r3;
    }
    return (t2[0] | t2[1] << 8 | t2[2] << 16 | t2[3] << 24) >>> 0;
  }, inetPton6 = (e) => {
    var t2, _3, r3, n3, a2 = [];
    if (!/^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i.test(e)) return null;
    if (e === "::") return [0, 0, 0, 0, 0, 0, 0, 0];
    for (e.startsWith("::") ? e = e.replace("::", "Z:") : e = e.replace("::", ":Z:"), e.indexOf(".") > 0 ? (e = e.replace(new RegExp("[.]", "g"), ":"), t2 = e.split(":"), t2[t2.length - 4] = Number(t2[t2.length - 4]) + Number(t2[t2.length - 3]) * 256, t2[t2.length - 3] = Number(t2[t2.length - 2]) + Number(t2[t2.length - 1]) * 256, t2 = t2.slice(0, t2.length - 2)) : t2 = e.split(":"), r3 = 0, n3 = 0, _3 = 0; _3 < t2.length; _3++) if (typeof t2[_3] == "string") if (t2[_3] === "Z") {
      for (n3 = 0; n3 < 8 - t2.length + 1; n3++) a2[_3 + n3] = 0;
      r3 = n3 - 1;
    } else a2[_3 + r3] = _htons(parseInt(t2[_3], 16));
    else a2[_3 + r3] = t2[_3];
    return [a2[1] << 16 | a2[0], a2[3] << 16 | a2[2], a2[5] << 16 | a2[4], a2[7] << 16 | a2[6]];
  }, DNS = { address_map: { id: 1, addrs: {}, names: {} }, lookup_name(e) {
    var t2 = inetPton4(e);
    if (t2 !== null || (t2 = inetPton6(e), t2 !== null)) return e;
    var _3;
    if (DNS.address_map.addrs[e]) _3 = DNS.address_map.addrs[e];
    else {
      var r3 = DNS.address_map.id++;
      _3 = "172.29." + (r3 & 255) + "." + (r3 & 65280), DNS.address_map.names[_3] = e, DNS.address_map.addrs[e] = _3;
    }
    return _3;
  }, lookup_addr(e) {
    return DNS.address_map.names[e] ? DNS.address_map.names[e] : null;
  } }, writeSockaddr = (e, t2, _3, r3, n3) => {
    switch (t2) {
      case 2:
        _3 = inetPton4(DNS.lookup_name(_3)), zeroMemory(e, 16), n3 && (HEAP32[n3 >> 2] = 16), HEAP16[e >> 1] = t2, HEAP32[e + 4 >> 2] = _3, HEAP16[e + 2 >> 1] = _htons(r3);
        break;
      case 10:
        _3 = inetPton6(DNS.lookup_name(_3)), zeroMemory(e, 28), n3 && (HEAP32[n3 >> 2] = 28), HEAP32[e >> 2] = t2, HEAP32[e + 8 >> 2] = _3[0], HEAP32[e + 12 >> 2] = _3[1], HEAP32[e + 16 >> 2] = _3[2], HEAP32[e + 20 >> 2] = _3[3], HEAP16[e + 2 >> 1] = _htons(r3);
        break;
      default:
        return 5;
    }
    return 0;
  };
  function ___syscall_accept4(e, t2, _3) {
    try {
      var r3 = getSocketFromFD(e), n3 = r3.sock_ops.accept(r3);
      return t2 && writeSockaddr(t2, n3.family, n3.daddr, n3.dport, _3), n3.stream.fd;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_accept4.sig = "iippiii";
  var inetNtop4 = (e) => (e & 255) + "." + (e >> 8 & 255) + "." + (e >> 16 & 255) + "." + (e >> 24 & 255), inetNtop6 = (e) => {
    var t2 = "", _3 = 0, r3 = 0, n3 = 0, a2 = 0, i2 = 0, l3 = 0, o4 = [e[0] & 65535, e[0] >> 16, e[1] & 65535, e[1] >> 16, e[2] & 65535, e[2] >> 16, e[3] & 65535, e[3] >> 16], s3 = true, c3 = "";
    for (l3 = 0; l3 < 5; l3++) if (o4[l3]) {
      s3 = false;
      break;
    }
    if (s3) {
      if (c3 = inetNtop4(o4[6] | o4[7] << 16), o4[5] === -1) return t2 = "::ffff:", t2 += c3, t2;
      if (!o4[5]) return t2 = "::", c3 === "0.0.0.0" && (c3 = ""), c3 === "0.0.0.1" && (c3 = "1"), t2 += c3, t2;
    }
    for (_3 = 0; _3 < 8; _3++) o4[_3] || (_3 - n3 > 1 && (i2 = 0), n3 = _3, i2++), i2 > r3 && (r3 = i2, a2 = _3 - r3 + 1);
    for (_3 = 0; _3 < 8; _3++) {
      if (r3 > 1 && !o4[_3] && _3 >= a2 && _3 < a2 + r3) {
        _3 === a2 && (t2 += ":", a2 || (t2 += ":"));
        continue;
      }
      t2 += Number(_ntohs(o4[_3] & 65535)).toString(16), t2 += _3 < 7 ? ":" : "";
    }
    return t2;
  }, readSockaddr = (e, t2) => {
    var _3 = HEAP16[e >> 1], r3 = _ntohs(HEAPU16[e + 2 >> 1]), n3;
    switch (_3) {
      case 2:
        if (t2 !== 16) return { errno: 28 };
        n3 = HEAP32[e + 4 >> 2], n3 = inetNtop4(n3);
        break;
      case 10:
        if (t2 !== 28) return { errno: 28 };
        n3 = [HEAP32[e + 8 >> 2], HEAP32[e + 12 >> 2], HEAP32[e + 16 >> 2], HEAP32[e + 20 >> 2]], n3 = inetNtop6(n3);
        break;
      default:
        return { errno: 5 };
    }
    return { family: _3, addr: n3, port: r3 };
  }, getSocketAddress = (e, t2) => {
    var _3 = readSockaddr(e, t2);
    if (_3.errno) throw new FS.ErrnoError(_3.errno);
    return _3.addr = DNS.lookup_addr(_3.addr) || _3.addr, _3;
  };
  function ___syscall_bind(e, t2, _3) {
    try {
      var r3 = getSocketFromFD(e), n3 = getSocketAddress(t2, _3);
      return r3.sock_ops.bind(r3, n3.addr, n3.port), 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_bind.sig = "iipiiii";
  var SYSCALLS = { currentUmask: 18, calculateAt(e, t2, _3 = false) {
    if (PATH.isAbs(t2)) return t2;
    var r3;
    if (e === -100) r3 = FS.cwd();
    else {
      var n3 = SYSCALLS.getStreamFromFD(e);
      r3 = n3.path;
    }
    if (t2.length == 0) {
      if (!_3) throw new FS.ErrnoError(44);
      return r3;
    }
    return r3 + "/" + t2;
  }, writeStat(e, t2) {
    HEAPU32[e >> 2] = t2.dev, HEAPU32[e + 4 >> 2] = t2.mode, HEAPU32[e + 8 >> 2] = t2.nlink, HEAPU32[e + 12 >> 2] = t2.uid, HEAPU32[e + 16 >> 2] = t2.gid, HEAPU32[e + 20 >> 2] = t2.rdev, HEAP64[e + 24 >> 3] = BigInt(t2.size), HEAP32[e + 32 >> 2] = 4096, HEAP32[e + 36 >> 2] = t2.blocks;
    var _3 = t2.atime.getTime(), r3 = t2.mtime.getTime(), n3 = t2.ctime.getTime();
    return HEAP64[e + 40 >> 3] = BigInt(Math.floor(_3 / 1e3)), HEAPU32[e + 48 >> 2] = _3 % 1e3 * 1e3 * 1e3, HEAP64[e + 56 >> 3] = BigInt(Math.floor(r3 / 1e3)), HEAPU32[e + 64 >> 2] = r3 % 1e3 * 1e3 * 1e3, HEAP64[e + 72 >> 3] = BigInt(Math.floor(n3 / 1e3)), HEAPU32[e + 80 >> 2] = n3 % 1e3 * 1e3 * 1e3, HEAP64[e + 88 >> 3] = BigInt(t2.ino), 0;
  }, writeStatFs(e, t2) {
    HEAPU32[e + 4 >> 2] = t2.bsize, HEAPU32[e + 60 >> 2] = t2.bsize, HEAP64[e + 8 >> 3] = BigInt(t2.blocks), HEAP64[e + 16 >> 3] = BigInt(t2.bfree), HEAP64[e + 24 >> 3] = BigInt(t2.bavail), HEAP64[e + 32 >> 3] = BigInt(t2.files), HEAP64[e + 40 >> 3] = BigInt(t2.ffree), HEAPU32[e + 48 >> 2] = t2.fsid, HEAPU32[e + 64 >> 2] = t2.flags, HEAPU32[e + 56 >> 2] = t2.namelen;
  }, doMsync(e, t2, _3, r3, n3) {
    if (!FS.isFile(t2.node.mode)) throw new FS.ErrnoError(43);
    if (r3 & 2) return 0;
    var a2 = HEAPU8.subarray(e, e + _3);
    FS.msync(t2, a2, n3, _3, r3);
  }, getStreamFromFD(e) {
    var t2 = FS.getStreamChecked(e);
    return t2;
  }, varargs: void 0, getStr(e) {
    var t2 = UTF8ToString(e);
    return t2;
  } };
  function ___syscall_chdir(e) {
    try {
      return e = SYSCALLS.getStr(e), FS.chdir(e), 0;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_chdir.sig = "ip";
  function ___syscall_chmod(e, t2) {
    try {
      return e = SYSCALLS.getStr(e), FS.chmod(e, t2), 0;
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_chmod.sig = "ipi";
  function ___syscall_connect(e, t2, _3) {
    try {
      var r3 = getSocketFromFD(e), n3 = getSocketAddress(t2, _3);
      return r3.sock_ops.connect(r3, n3.addr, n3.port), 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_connect.sig = "iipiiii";
  function ___syscall_dup(e) {
    try {
      var t2 = SYSCALLS.getStreamFromFD(e);
      return FS.dupStream(t2).fd;
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_dup.sig = "ii";
  function ___syscall_dup3(e, t2, _3) {
    try {
      if (e === t2 || _3 & -524289) return -28;
      var r3 = SYSCALLS.getStreamFromFD(e);
      if (t2 < 0 || t2 >= FS.MAX_OPEN_FDS) return -8;
      var n3 = FS.getStream(t2);
      n3 && FS.close(n3);
      var a2 = FS.dupStream(r3, t2);
      return _3 & 524288 && (a2.flags |= 524288), a2.fd;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_dup3.sig = "iiii";
  function ___syscall_faccessat(e, t2, _3) {
    try {
      if (t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2), _3 & -8) return -28;
      var r3 = FS.lookupPath(t2, { follow: true }), n3 = r3.node;
      if (!n3) return -44;
      var a2 = "";
      return _3 & 4 && (a2 += "r"), _3 & 2 && (a2 += "w"), _3 & 1 && (a2 += "x"), a2 && FS.nodePermissions(n3, a2) ? -2 : 0;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_faccessat.sig = "iipii";
  var INT53_MAX = 9007199254740992, INT53_MIN = -9007199254740992, bigintToI53Checked = (e) => e < INT53_MIN || e > INT53_MAX ? NaN : Number(e);
  function ___syscall_fadvise64(e, t2, _3) {
    t2 = bigintToI53Checked(t2), _3 = bigintToI53Checked(_3);
    try {
      return SYSCALLS.getStreamFromFD(e).seekable ? 0 : -70;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_fadvise64.sig = "iijji";
  function ___syscall_fallocate(e, t2, _3, r3) {
    _3 = bigintToI53Checked(_3), r3 = bigintToI53Checked(r3);
    try {
      if (isNaN(_3) || isNaN(r3)) return -22;
      if (t2 != 0) return -138;
      if (_3 < 0 || r3 < 0) return -28;
      if (!SYSCALLS.getStreamFromFD(e).seekable) return -70;
      var n3 = FS.fstat(e).size, a2 = _3 + r3;
      return a2 > n3 && FS.ftruncate(e, a2), 0;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_fallocate.sig = "iiijj";
  function ___syscall_fchmod(e, t2) {
    try {
      return FS.fchmod(e, t2), 0;
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_fchmod.sig = "iii";
  function ___syscall_fchmodat2(e, t2, _3, r3) {
    try {
      var n3 = r3 & 256;
      return t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2), FS.chmod(t2, _3, n3), 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_fchmodat2.sig = "iipii";
  function ___syscall_fchown32(e, t2, _3) {
    try {
      return FS.fchown(e, t2, _3), 0;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_fchown32.sig = "iiii";
  function ___syscall_fchownat(e, t2, _3, r3, n3) {
    try {
      t2 = SYSCALLS.getStr(t2);
      var a2 = n3 & 256;
      return n3 &= -257, t2 = SYSCALLS.calculateAt(e, t2), (a2 ? FS.lchown : FS.chown)(t2, _3, r3), 0;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_fchownat.sig = "iipiii";
  var syscallGetVarargI = () => {
    var e = HEAP32[+SYSCALLS.varargs >> 2];
    return SYSCALLS.varargs += 4, e;
  }, syscallGetVarargP = syscallGetVarargI;
  function ___syscall_fcntl64(e, t2, _3) {
    SYSCALLS.varargs = _3;
    try {
      var r3 = SYSCALLS.getStreamFromFD(e);
      switch (t2) {
        case 0:
          var n3 = syscallGetVarargI();
          if (n3 < 0) return -28;
          for (; FS.streams[n3]; ) n3++;
          var a2;
          return a2 = FS.dupStream(r3, n3), a2.fd;
        case 1:
        case 2:
          return 0;
        case 3:
          return r3.flags;
        case 4:
          return n3 = syscallGetVarargI(), r3.flags = r3.flags & -289793 | n3 & 289792, 0;
        case 12:
          return n3 = syscallGetVarargP(), HEAP16[n3 + 0 >> 1] = 2, 0;
        case 13:
        case 14:
          return 0;
      }
      return -28;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_fcntl64.sig = "iiip";
  function ___syscall_fdatasync(e) {
    try {
      return SYSCALLS.getStreamFromFD(e), 0;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_fdatasync.sig = "ii";
  function ___syscall_fstat64(e, t2) {
    try {
      return SYSCALLS.writeStat(t2, FS.fstat(e));
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_fstat64.sig = "iip";
  function ___syscall_ftruncate64(e, t2) {
    t2 = bigintToI53Checked(t2);
    try {
      return isNaN(t2) ? -22 : (FS.ftruncate(e, t2), 0);
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_ftruncate64.sig = "iij";
  function ___syscall_getcwd(e, t2) {
    try {
      if (!t2) return -28;
      var _3 = FS.cwd(), r3 = lengthBytesUTF8(_3) + 1;
      return t2 < r3 ? -68 : (stringToUTF8(_3, e, t2), r3);
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return -n3.errno;
    }
  }
  ___syscall_getcwd.sig = "ipp";
  function ___syscall_getdents64(e, t2, _3) {
    try {
      var r3 = SYSCALLS.getStreamFromFD(e);
      r3.getdents || (r3.getdents = FS.readdir(r3.path));
      for (var n3 = 0, a2 = FS.llseek(r3, 0, 1), i2 = Math.floor(a2 / 280), l3 = Math.min(r3.getdents.length, i2 + Math.floor(_3 / 280)), o4 = i2; o4 < l3; o4++) {
        var s3, c3, p5 = r3.getdents[o4];
        if (p5 === ".") s3 = r3.node.id, c3 = 4;
        else if (p5 === "..") {
          var d5 = FS.lookupPath(r3.path, { parent: true });
          s3 = d5.node.id, c3 = 4;
        } else {
          var u4;
          try {
            u4 = FS.lookupNode(r3.node, p5);
          } catch (f3) {
            if (f3?.errno === 28) continue;
            throw f3;
          }
          s3 = u4.id, c3 = FS.isChrdev(u4.mode) ? 2 : FS.isDir(u4.mode) ? 4 : FS.isLink(u4.mode) ? 10 : 8;
        }
        HEAP64[t2 + n3 >> 3] = BigInt(s3), HEAP64[t2 + n3 + 8 >> 3] = BigInt((o4 + 1) * 280), HEAP16[t2 + n3 + 16 >> 1] = 280, HEAP8[t2 + n3 + 18] = c3, stringToUTF8(p5, t2 + n3 + 19, 256), n3 += 280;
      }
      return FS.llseek(r3, o4 * 280, 0), n3;
    } catch (f3) {
      if (typeof FS > "u" || f3.name !== "ErrnoError") throw f3;
      return -f3.errno;
    }
  }
  ___syscall_getdents64.sig = "iipp";
  var ___syscall_getegid32 = () => 0;
  ___syscall_getegid32.sig = "i";
  var ___syscall_geteuid32 = () => 0;
  ___syscall_geteuid32.sig = "i";
  var ___syscall_getgid32 = () => 0;
  ___syscall_getgid32.sig = "i";
  function ___syscall_getsockname(e, t2, _3) {
    try {
      var r3 = getSocketFromFD(e);
      return writeSockaddr(t2, r3.family, r3.saddr || "0.0.0.0", r3.sport, _3), 0;
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return -n3.errno;
    }
  }
  ___syscall_getsockname.sig = "iippiii";
  function ___syscall_getsockopt(e, t2, _3, r3, n3) {
    try {
      var a2 = getSocketFromFD(e);
      return t2 === 1 && _3 === 4 ? (HEAP32[r3 >> 2] = a2.error, HEAP32[n3 >> 2] = 4, a2.error = null, 0) : -50;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_getsockopt.sig = "iiiippi";
  var ___syscall_getuid32 = () => 0;
  ___syscall_getuid32.sig = "i";
  function ___syscall_ioctl(e, t2, _3) {
    SYSCALLS.varargs = _3;
    try {
      var r3 = SYSCALLS.getStreamFromFD(e);
      switch (t2) {
        case 21509:
          return r3.tty ? 0 : -59;
        case 21505:
          if (!r3.tty) return -59;
          if (r3.tty.ops.ioctl_tcgets) {
            var n3 = r3.tty.ops.ioctl_tcgets(r3), a2 = syscallGetVarargP();
            HEAP32[a2 >> 2] = n3.c_iflag || 0, HEAP32[a2 + 4 >> 2] = n3.c_oflag || 0, HEAP32[a2 + 8 >> 2] = n3.c_cflag || 0, HEAP32[a2 + 12 >> 2] = n3.c_lflag || 0;
            for (var i2 = 0; i2 < 32; i2++) HEAP8[a2 + i2 + 17] = n3.c_cc[i2] || 0;
            return 0;
          }
          return 0;
        case 21510:
        case 21511:
        case 21512:
          return r3.tty ? 0 : -59;
        case 21506:
        case 21507:
        case 21508:
          if (!r3.tty) return -59;
          if (r3.tty.ops.ioctl_tcsets) {
            a2 = syscallGetVarargP();
            var l3 = HEAP32[a2 >> 2], o4 = HEAP32[a2 + 4 >> 2], s3 = HEAP32[a2 + 8 >> 2], c3 = HEAP32[a2 + 12 >> 2], p5 = [];
            for (i2 = 0; i2 < 32; i2++) p5.push(HEAP8[a2 + i2 + 17]);
            return r3.tty.ops.ioctl_tcsets(r3.tty, t2, { c_iflag: l3, c_oflag: o4, c_cflag: s3, c_lflag: c3, c_cc: p5 });
          }
          return 0;
        case 21519:
          return r3.tty ? (a2 = syscallGetVarargP(), HEAP32[a2 >> 2] = 0, 0) : -59;
        case 21520:
          return r3.tty ? -28 : -59;
        case 21537:
        case 21531:
          return a2 = syscallGetVarargP(), FS.ioctl(r3, t2, a2);
        case 21523:
          if (!r3.tty) return -59;
          if (r3.tty.ops.ioctl_tiocgwinsz) {
            var d5 = r3.tty.ops.ioctl_tiocgwinsz(r3.tty);
            a2 = syscallGetVarargP(), HEAP16[a2 >> 1] = d5[0], HEAP16[a2 + 2 >> 1] = d5[1];
          }
          return 0;
        case 21524:
          return r3.tty ? 0 : -59;
        case 21515:
          return r3.tty ? 0 : -59;
        default:
          return -28;
      }
    } catch (u4) {
      if (typeof FS > "u" || u4.name !== "ErrnoError") throw u4;
      return -u4.errno;
    }
  }
  ___syscall_ioctl.sig = "iiip";
  function ___syscall_linkat(e, t2, _3, r3, n3) {
    try {
      return t2 = SYSCALLS.getStr(t2), r3 = SYSCALLS.getStr(r3), t2 = SYSCALLS.calculateAt(e, t2), r3 = SYSCALLS.calculateAt(_3, r3), FS.link(t2, r3, n3), 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_linkat.sig = "iipipi";
  function ___syscall_listen(e, t2) {
    try {
      var _3 = getSocketFromFD(e);
      return _3.sock_ops.listen(_3, t2), 0;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_listen.sig = "iiiiiii";
  function ___syscall_lstat64(e, t2) {
    try {
      return e = SYSCALLS.getStr(e), SYSCALLS.writeStat(t2, FS.lstat(e));
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_lstat64.sig = "ipp";
  function ___syscall_mkdirat(e, t2, _3) {
    try {
      return t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2), _3 &= ~SYSCALLS.currentUmask, FS.mkdir(t2, _3), 0;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_mkdirat.sig = "iipi";
  function ___syscall_newfstatat(e, t2, _3, r3) {
    try {
      t2 = SYSCALLS.getStr(t2);
      var n3 = r3 & 256, a2 = r3 & 4096;
      return r3 &= -6401, t2 = SYSCALLS.calculateAt(e, t2, a2), SYSCALLS.writeStat(_3, n3 ? FS.lstat(t2) : FS.stat(t2));
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_newfstatat.sig = "iippi";
  function ___syscall_openat(e, t2, _3, r3) {
    SYSCALLS.varargs = r3;
    try {
      t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2);
      var n3 = r3 ? syscallGetVarargI() : 0;
      return _3 & 64 && (n3 &= ~SYSCALLS.currentUmask), FS.open(t2, _3, n3).fd;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_openat.sig = "iipip";
  var PIPEFS = { BUCKET_BUFFER_SIZE: 8192, mount(e) {
    return FS.createNode(null, "/", 16895, 0);
  }, createPipe() {
    var e = { buckets: [], writerCount: 1, writeClosed: false, readerCount: 1, readClosed: false, timestamp: /* @__PURE__ */ new Date() };
    e.buckets.push({ buffer: new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE), offset: 0, roffset: 0 });
    var t2 = PIPEFS.nextname(), _3 = PIPEFS.nextname(), r3 = FS.createNode(PIPEFS.root, t2, 4096, 0), n3 = FS.createNode(PIPEFS.root, _3, 4096, 0);
    r3.pipe = e, n3.pipe = e, e.readNode = r3, e.writeNode = n3;
    var a2 = FS.createStream({ path: t2, node: r3, flags: 0, seekable: false, stream_ops: PIPEFS.stream_ops });
    r3.stream = a2;
    var i2 = FS.createStream({ path: _3, node: n3, flags: 1, seekable: false, stream_ops: PIPEFS.stream_ops });
    return n3.stream = i2, { readable_fd: a2.fd, writable_fd: i2.fd };
  }, stream_ops: { getattr(e) {
    var t2 = e.node, _3 = t2.pipe.timestamp;
    return { dev: 14, ino: t2.id, mode: 4480, nlink: 1, uid: 0, gid: 0, rdev: 0, size: 0, atime: _3, mtime: _3, ctime: _3, blksize: 4096, blocks: 0 };
  }, poll(e) {
    var t2 = e.node.pipe;
    if ((e.flags & 2097155) === 1) {
      var _3 = 260;
      return t2.readClosed && (_3 |= 8), _3;
    }
    _3 = 0;
    for (var r3 of t2.buckets) if (r3.offset - r3.roffset > 0) {
      _3 = 65;
      break;
    }
    return t2.writeClosed && (_3 |= 17), _3;
  }, dup(e) {
    var t2 = e.node.pipe;
    (e.flags & 2097155) === 1 ? t2.writerCount++ : t2.readerCount++;
  }, ioctl(e, t2, _3) {
    if (t2 == 21531) {
      var r3 = e.node.pipe, n3 = 0;
      for (var a2 of r3.buckets) n3 += a2.offset - a2.roffset;
      return HEAP32[_3 >> 2] = n3, 0;
    }
    return 28;
  }, fsync(e) {
    return 28;
  }, read(e, t2, _3, r3, n3) {
    var a2 = e.node.pipe, i2 = 0;
    for (var l3 of a2.buckets) i2 += l3.offset - l3.roffset;
    var o4 = t2.subarray(_3, _3 + r3);
    if (r3 <= 0) return 0;
    if (i2 == 0) throw new FS.ErrnoError(6);
    var s3 = Math.min(i2, r3), c3 = s3, p5 = 0;
    for (var l3 of a2.buckets) {
      var d5 = l3.offset - l3.roffset;
      if (s3 <= d5) {
        var u4 = l3.buffer.subarray(l3.roffset, l3.offset);
        s3 < d5 ? (u4 = u4.subarray(0, s3), l3.roffset += s3) : p5++, o4.set(u4);
        break;
      } else u4 = l3.buffer.subarray(l3.roffset, l3.offset), o4.set(u4), o4 = o4.subarray(u4.byteLength), s3 -= u4.byteLength, p5++;
    }
    return p5 && p5 == a2.buckets.length && (p5--, a2.buckets[p5].offset = 0, a2.buckets[p5].roffset = 0), a2.buckets.splice(0, p5), c3;
  }, write(e, t2, _3, r3, n3) {
    var a2 = e.node.pipe, i2 = t2.subarray(_3, _3 + r3), l3 = i2.byteLength;
    if (l3 <= 0) return 0;
    var o4 = null;
    a2.buckets.length == 0 ? (o4 = { buffer: new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE), offset: 0, roffset: 0 }, a2.buckets.push(o4)) : o4 = a2.buckets[a2.buckets.length - 1];
    var s3 = PIPEFS.BUCKET_BUFFER_SIZE - o4.offset;
    if (s3 >= l3) return o4.buffer.set(i2, o4.offset), o4.offset += l3, a2.readNode.notifyListeners(65), l3;
    s3 > 0 && (o4.buffer.set(i2.subarray(0, s3), o4.offset), o4.offset += s3, i2 = i2.subarray(s3, i2.byteLength));
    for (var c3 = i2.byteLength / PIPEFS.BUCKET_BUFFER_SIZE | 0, p5 = i2.byteLength % PIPEFS.BUCKET_BUFFER_SIZE, d5 = 0; d5 < c3; d5++) {
      var u4 = { buffer: new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE), offset: PIPEFS.BUCKET_BUFFER_SIZE, roffset: 0 };
      a2.buckets.push(u4), u4.buffer.set(i2.subarray(0, PIPEFS.BUCKET_BUFFER_SIZE)), i2 = i2.subarray(PIPEFS.BUCKET_BUFFER_SIZE, i2.byteLength);
    }
    return p5 > 0 && (u4 = { buffer: new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE), offset: i2.byteLength, roffset: 0 }, a2.buckets.push(u4), u4.buffer.set(i2)), a2.readNode.notifyListeners(65), l3;
  }, close(e) {
    var t2 = e.node.pipe;
    (e.flags & 2097155) === 1 ? --t2.writerCount || (t2.writeClosed = true, t2.readNode.notifyListeners(81)) : --t2.readerCount || (t2.readClosed = true, t2.writeNode.notifyListeners(268)), !t2.readerCount && !t2.writerCount && (t2.buckets = null);
  } }, nextname() {
    return PIPEFS.nextname.current || (PIPEFS.nextname.current = 0), "pipe[" + PIPEFS.nextname.current++ + "]";
  } };
  function ___syscall_pipe2(e, t2) {
    try {
      if (e == 0) throw new FS.ErrnoError(21);
      if (t2 & -526337) throw new FS.ErrnoError(138);
      var _3 = PIPEFS.createPipe();
      return t2 & 2048 && (FS.getStream(_3.readable_fd).flags |= 2048, FS.getStream(_3.writable_fd).flags |= 2048), HEAP32[e >> 2] = _3.readable_fd, HEAP32[e + 4 >> 2] = _3.writable_fd, 0;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_pipe2.sig = "ipi";
  var pollOne = (e, t2) => {
    var _3 = FS.getStream(e);
    if (!_3) return 32;
    var r3 = _3.stream_ops?.poll?.(_3) ?? 5;
    return r3 & (56 | t2);
  }, doPollSync = (e, t2) => {
    for (var _3 = 0, r3 = 0, n3 = e; r3 < t2; r3++, n3 += 8) {
      var a2 = pollOne(HEAP32[n3 >> 2], HEAP16[n3 + 4 >> 1]);
      a2 && _3++, HEAP16[n3 + 6 >> 1] = a2;
    }
    return _3;
  };
  function ___syscall_poll(e, t2) {
    try {
      var _3 = doPollSync(e, t2);
      return _3;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_poll.sig = "ipii";
  function ___syscall_poll_nonblocking(e, t2) {
    try {
      return doPollSync(e, t2);
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_poll_nonblocking.sig = "ipi";
  function ___syscall_readlinkat(e, t2, _3, r3) {
    try {
      if (t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2), r3 <= 0) return -28;
      var n3 = FS.readlink(t2), a2 = Math.min(r3, lengthBytesUTF8(n3)), i2 = HEAP8[_3 + a2];
      return stringToUTF8(n3, _3, r3 + 1), HEAP8[_3 + a2] = i2, a2;
    } catch (l3) {
      if (typeof FS > "u" || l3.name !== "ErrnoError") throw l3;
      return -l3.errno;
    }
  }
  ___syscall_readlinkat.sig = "iippp";
  function ___syscall_recvfrom(e, t2, _3, r3, n3, a2) {
    try {
      var i2 = getSocketFromFD(e), l3 = i2.sock_ops.recvmsg(i2, _3, r3);
      return l3 ? (n3 && writeSockaddr(n3, i2.family, l3.addr, l3.port, a2), HEAPU8.set(l3.buffer, t2), l3.buffer.byteLength) : 0;
    } catch (o4) {
      if (typeof FS > "u" || o4.name !== "ErrnoError") throw o4;
      return -o4.errno;
    }
  }
  ___syscall_recvfrom.sig = "iippipp";
  function ___syscall_renameat(e, t2, _3, r3) {
    try {
      return t2 = SYSCALLS.getStr(t2), r3 = SYSCALLS.getStr(r3), t2 = SYSCALLS.calculateAt(e, t2), r3 = SYSCALLS.calculateAt(_3, r3), FS.rename(t2, r3), 0;
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return -n3.errno;
    }
  }
  ___syscall_renameat.sig = "iipip";
  function ___syscall_rmdir(e) {
    try {
      return e = SYSCALLS.getStr(e), FS.rmdir(e), 0;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_rmdir.sig = "ip";
  function ___syscall_sendto(e, t2, _3, r3, n3, a2) {
    try {
      var i2 = getSocketFromFD(e);
      if (!n3) return FS.write(i2.stream, HEAP8, t2, _3);
      var l3 = getSocketAddress(n3, a2);
      return i2.sock_ops.sendmsg(i2, HEAP8, t2, _3, l3.addr, l3.port);
    } catch (o4) {
      if (typeof FS > "u" || o4.name !== "ErrnoError") throw o4;
      return -o4.errno;
    }
  }
  ___syscall_sendto.sig = "iippipi";
  function ___syscall_setsockopt(e) {
    try {
      return getSocketFromFD(e), -50;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_setsockopt.sig = "iiiipii";
  function ___syscall_socket(e, t2, _3) {
    try {
      var r3 = SOCKFS.createSocket(e, t2, _3);
      return r3.stream.fd;
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return -n3.errno;
    }
  }
  ___syscall_socket.sig = "iiiiiii";
  function ___syscall_stat64(e, t2) {
    try {
      return e = SYSCALLS.getStr(e), SYSCALLS.writeStat(t2, FS.stat(e));
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_stat64.sig = "ipp";
  function ___syscall_statfs64(e, t2, _3) {
    try {
      return SYSCALLS.writeStatFs(_3, FS.statfs(SYSCALLS.getStr(e))), 0;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_statfs64.sig = "ippp";
  function ___syscall_symlinkat(e, t2, _3) {
    try {
      return e = SYSCALLS.getStr(e), _3 = SYSCALLS.getStr(_3), _3 = SYSCALLS.calculateAt(t2, _3), FS.symlink(e, _3), 0;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_symlinkat.sig = "ipip";
  function ___syscall_truncate64(e, t2) {
    t2 = bigintToI53Checked(t2);
    try {
      return isNaN(t2) ? -22 : (e = SYSCALLS.getStr(e), FS.truncate(e, t2), 0);
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_truncate64.sig = "ipj";
  function ___syscall_umask(e) {
    try {
      var t2 = SYSCALLS.currentUmask;
      return SYSCALLS.currentUmask = e, t2;
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return -_3.errno;
    }
  }
  ___syscall_umask.sig = "ii";
  function ___syscall_unlinkat(e, t2, _3) {
    try {
      if (t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2), !_3) FS.unlink(t2);
      else if (_3 === 512) FS.rmdir(t2);
      else return -28;
      return 0;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return -r3.errno;
    }
  }
  ___syscall_unlinkat.sig = "iipi";
  var readI53FromI64 = (e) => HEAPU32[e >> 2] + HEAP32[e + 4 >> 2] * 4294967296;
  function ___syscall_utimensat(e, t2, _3, r3) {
    try {
      var n3 = r3 & 256;
      t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2, true);
      var a2, i2, l3 = Date.now();
      if (!_3) a2 = l3, i2 = l3;
      else {
        let s3 = function(c3) {
          var p5 = HEAP32[c3 + 8 >> 2];
          if (p5 == 1073741823) return l3;
          if (p5 == 1073741822) return null;
          var d5 = readI53FromI64(c3);
          return d5 * 1e3 + Math.floor(p5 / 1e6);
        };
        var o4 = s3;
        a2 = s3(_3), i2 = s3(_3 + 16);
      }
      return (i2 ?? a2) !== null && FS.utime(t2, a2, i2, n3), 0;
    } catch (s3) {
      if (typeof FS > "u" || s3.name !== "ErrnoError") throw s3;
      return -s3.errno;
    }
  }
  ___syscall_utimensat.sig = "iippi";
  var __abort_js = () => abort("");
  __abort_js.sig = "v";
  var dlSetError = (e) => {
    var t2 = stackSave(), _3 = stringToUTF8OnStack(e);
    ___dl_seterr(_3, 0), stackRestore(t2);
  }, dlopenInternal = (e, t2) => {
    var _3 = UTF8ToString(e + 36), r3 = HEAP32[e + 4 >> 2];
    _3 = PATH.normalize(_3);
    var n3 = !!(r3 & 256), a2 = n3 ? null : {}, i2 = { global: n3, nodelete: !!(r3 & 4096), loadAsync: t2.loadAsync };
    if (t2.loadAsync) return loadDynamicLibrary(_3, i2, a2, e);
    try {
      return loadDynamicLibrary(_3, i2, a2, e);
    } catch (l3) {
      return dlSetError(`could not load dynamic lib: ${_3}
${l3}`), 0;
    }
  }, __dlopen_js = (e) => dlopenInternal(e, { loadAsync: false });
  __dlopen_js.sig = "pp";
  var __dlsym_js = (e, t2, _3) => {
    t2 = UTF8ToString(t2);
    var r3, n3, a2 = LDSO.loadedLibsByHandle[e];
    if (n3 = Object.keys(a2.exports).indexOf(t2), n3 == -1 || a2.exports[t2].stub) return dlSetError(`Tried to lookup unknown symbol "${t2}" in dynamic lib: ${a2.name}`), 0;
    if (r3 = a2.exports[t2], typeof r3 == "function") {
      var i2 = getFunctionAddress(r3);
      i2 ? r3 = i2 : (r3 = addFunction(r3, r3.sig), HEAPU32[_3 >> 2] = n3);
    }
    return r3;
  };
  __dlsym_js.sig = "pppp";
  var runtimeKeepaliveCounter = 0, __emscripten_runtime_keepalive_clear = () => {
    noExitRuntime = false, runtimeKeepaliveCounter = 0;
  };
  __emscripten_runtime_keepalive_clear.sig = "v";
  var __emscripten_throw_longjmp = () => {
    throw new EmscriptenSjLj();
  };
  __emscripten_throw_longjmp.sig = "v";
  function __gmtime_js(e, t2) {
    e = bigintToI53Checked(e);
    var _3 = new Date(e * 1e3);
    if (isNaN(_3.getTime())) return 1;
    HEAP32[t2 >> 2] = _3.getUTCSeconds(), HEAP32[t2 + 4 >> 2] = _3.getUTCMinutes(), HEAP32[t2 + 8 >> 2] = _3.getUTCHours(), HEAP32[t2 + 12 >> 2] = _3.getUTCDate(), HEAP32[t2 + 16 >> 2] = _3.getUTCMonth(), HEAP32[t2 + 20 >> 2] = _3.getUTCFullYear() - 1900, HEAP32[t2 + 24 >> 2] = _3.getUTCDay();
    var r3 = Date.UTC(_3.getUTCFullYear(), 0, 1, 0, 0, 0, 0), n3 = (_3.getTime() - r3) / 864e5 | 0;
    return HEAP32[t2 + 28 >> 2] = n3, 0;
  }
  __gmtime_js.sig = "ijp";
  var isLeapYear = (e) => e % 4 === 0 && (e % 100 !== 0 || e % 400 === 0), MONTH_DAYS_LEAP_CUMULATIVE = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], MONTH_DAYS_REGULAR_CUMULATIVE = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334], ydayFromDate = (e) => {
    var t2 = isLeapYear(e.getFullYear()), _3 = t2 ? MONTH_DAYS_LEAP_CUMULATIVE : MONTH_DAYS_REGULAR_CUMULATIVE, r3 = _3[e.getMonth()] + e.getDate() - 1;
    return r3;
  };
  function __localtime_js(e, t2) {
    e = bigintToI53Checked(e);
    var _3 = new Date(e * 1e3);
    if (isNaN(_3.getTime())) return 1;
    HEAP32[t2 >> 2] = _3.getSeconds(), HEAP32[t2 + 4 >> 2] = _3.getMinutes(), HEAP32[t2 + 8 >> 2] = _3.getHours(), HEAP32[t2 + 12 >> 2] = _3.getDate(), HEAP32[t2 + 16 >> 2] = _3.getMonth(), HEAP32[t2 + 20 >> 2] = _3.getFullYear() - 1900, HEAP32[t2 + 24 >> 2] = _3.getDay();
    var r3 = ydayFromDate(_3) | 0;
    HEAP32[t2 + 28 >> 2] = r3, HEAP32[t2 + 36 >> 2] = -_3.getTimezoneOffset() * 60;
    var n3 = new Date(_3.getFullYear(), 0, 1), a2 = new Date(_3.getFullYear(), 6, 1).getTimezoneOffset(), i2 = n3.getTimezoneOffset(), l3 = (a2 != i2 && _3.getTimezoneOffset() == Math.min(i2, a2)) | 0;
    return HEAP32[t2 + 32 >> 2] = l3, 0;
  }
  __localtime_js.sig = "ijp";
  function __mmap_js(e, t2, _3, r3, n3, a2, i2) {
    n3 = bigintToI53Checked(n3);
    try {
      var l3 = SYSCALLS.getStreamFromFD(r3), o4 = FS.mmap(l3, e, n3, t2, _3), s3 = o4.ptr;
      return HEAP32[a2 >> 2] = o4.allocated, HEAPU32[i2 >> 2] = s3, 0;
    } catch (c3) {
      if (typeof FS > "u" || c3.name !== "ErrnoError") throw c3;
      return -c3.errno;
    }
  }
  __mmap_js.sig = "ipiiijpp";
  function __munmap_js(e, t2, _3, r3, n3, a2) {
    a2 = bigintToI53Checked(a2);
    try {
      var i2 = SYSCALLS.getStreamFromFD(n3);
      _3 & 2 && SYSCALLS.doMsync(e, i2, t2, r3, a2);
    } catch (l3) {
      if (typeof FS > "u" || l3.name !== "ErrnoError") throw l3;
      return -l3.errno;
    }
  }
  __munmap_js.sig = "ippiiij";
  var timers = {}, clearTimers = () => {
    for (var e of Object.values(timers)) clearTimeout(e.id);
  }, handleException = (e) => {
    if (e instanceof ExitStatus || e == "unwind") return EXITSTATUS;
    quit_(1, e);
  }, keepRuntimeAlive = () => noExitRuntime || runtimeKeepaliveCounter > 0, _proc_exit = (e) => {
    EXITSTATUS = e, keepRuntimeAlive() || (ABORT = true), quit_(e, new ExitStatus(e));
  };
  _proc_exit.sig = "vi";
  var exitJS = (e) => {
    EXITSTATUS = e, keepRuntimeAlive() || exitRuntime(), _proc_exit(e);
  }, _exit = exitJS;
  _exit.sig = "vi";
  var maybeExit = () => {
    if (!runtimeExited && !keepRuntimeAlive()) try {
      _exit(EXITSTATUS);
    } catch (e) {
      handleException(e);
    }
  }, callUserCallback = (e, ...t2) => {
    if (!(runtimeExited || ABORT)) try {
      return e(...t2);
    } catch (_3) {
      handleException(_3);
    } finally {
      maybeExit();
    }
  }, _emscripten_get_now = () => performance.now();
  _emscripten_get_now.sig = "d";
  var __setitimer_js = (e, t2) => {
    if (timers[e] && (clearTimeout(timers[e].id), delete timers[e]), !t2) return 0;
    var _3 = setTimeout(() => {
      delete timers[e], callUserCallback(__emscripten_timeout, e, _emscripten_get_now());
    }, t2);
    return timers[e] = { id: _3, timeout_ms: t2 }, 0;
  };
  __setitimer_js.sig = "iid";
  var __tzset_js = (e, t2, _3, r3) => {
    var n3 = (/* @__PURE__ */ new Date()).getFullYear(), a2 = new Date(n3, 0, 1), i2 = new Date(n3, 6, 1), l3 = a2.getTimezoneOffset(), o4 = i2.getTimezoneOffset(), s3 = Math.max(l3, o4);
    HEAPU32[e >> 2] = s3 * 60, HEAP32[t2 >> 2] = +(l3 != o4);
    var c3 = (u4) => {
      var f3 = u4 >= 0 ? "-" : "+", m8 = Math.abs(u4), S4 = String(Math.floor(m8 / 60)).padStart(2, "0"), b4 = String(m8 % 60).padStart(2, "0");
      return `UTC${f3}${S4}${b4}`;
    }, p5 = c3(l3), d5 = c3(o4);
    o4 < l3 ? (stringToUTF8(p5, _3, 17), stringToUTF8(d5, r3, 17)) : (stringToUTF8(p5, r3, 17), stringToUTF8(d5, _3, 17));
  };
  __tzset_js.sig = "vpppp";
  var _emscripten_date_now = () => Date.now();
  _emscripten_date_now.sig = "d";
  var nowIsMonotonic = 1, checkWasiClock = (e) => e >= 0 && e <= 3;
  function _clock_time_get(e, t2, _3) {
    if (t2 = bigintToI53Checked(t2), !checkWasiClock(e)) return 28;
    var r3;
    if (e === 0) r3 = _emscripten_date_now();
    else if (nowIsMonotonic) r3 = _emscripten_get_now();
    else return 52;
    var n3 = Math.round(r3 * 1e6);
    return HEAP64[_3 >> 3] = BigInt(n3), 0;
  }
  _clock_time_get.sig = "iijp";
  var getHeapMax = () => 2147483648, _emscripten_get_heap_max = () => getHeapMax();
  _emscripten_get_heap_max.sig = "p";
  var growMemory = (e) => {
    var t2 = wasmMemory.buffer.byteLength, _3 = (e - t2 + 65535) / 65536 | 0;
    try {
      return wasmMemory.grow(_3), updateMemoryViews(), 1;
    } catch {
    }
  }, _emscripten_resize_heap = (e) => {
    var t2 = HEAPU8.length;
    e >>>= 0;
    var _3 = getHeapMax();
    if (e > _3) return false;
    for (var r3 = 1; r3 <= 4; r3 *= 2) {
      var n3 = t2 * (1 + 0.2 / r3);
      n3 = Math.min(n3, e + 100663296);
      var a2 = Math.min(_3, alignMemory(Math.max(e, n3), 65536)), i2 = growMemory(a2);
      if (i2) return true;
    }
    return false;
  };
  _emscripten_resize_heap.sig = "ip";
  var ENV = {}, getExecutableName = () => thisProgram, getEnvStrings = () => {
    if (!getEnvStrings.strings) {
      var e = (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8", t2 = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: e, _: getExecutableName() };
      for (var _3 in ENV) ENV[_3] === void 0 ? delete t2[_3] : t2[_3] = ENV[_3];
      var r3 = [];
      for (var _3 in t2) r3.push(`${_3}=${t2[_3]}`);
      getEnvStrings.strings = r3;
    }
    return getEnvStrings.strings;
  }, _environ_get = (e, t2) => {
    var _3 = 0, r3 = 0;
    for (var n3 of getEnvStrings()) {
      var a2 = t2 + _3;
      HEAPU32[e + r3 >> 2] = a2, _3 += stringToUTF8(n3, a2, 1 / 0) + 1, r3 += 4;
    }
    return 0;
  };
  _environ_get.sig = "ipp";
  var _environ_sizes_get = (e, t2) => {
    var _3 = getEnvStrings();
    HEAPU32[e >> 2] = _3.length;
    var r3 = 0;
    for (var n3 of _3) r3 += lengthBytesUTF8(n3) + 1;
    return HEAPU32[t2 >> 2] = r3, 0;
  };
  _environ_sizes_get.sig = "ipp";
  function _fd_close(e) {
    try {
      var t2 = SYSCALLS.getStreamFromFD(e);
      return FS.close(t2), 0;
    } catch (_3) {
      if (typeof FS > "u" || _3.name !== "ErrnoError") throw _3;
      return _3.errno;
    }
  }
  _fd_close.sig = "ii";
  function _fd_fdstat_get(e, t2) {
    try {
      var _3 = SYSCALLS.getStreamFromFD(e), r3 = _3.tty ? 2 : FS.isDir(_3.mode) ? 3 : FS.isLink(_3.mode) ? 7 : 4;
      return HEAP8[t2] = r3, HEAP16[t2 + 2 >> 1] = 0, HEAP64[t2 + 8 >> 3] = BigInt(0), HEAP64[t2 + 16 >> 3] = BigInt(0), 0;
    } catch (n3) {
      if (typeof FS > "u" || n3.name !== "ErrnoError") throw n3;
      return n3.errno;
    }
  }
  _fd_fdstat_get.sig = "iip";
  var doReadv = (e, t2, _3, r3) => {
    for (var n3 = 0, a2 = 0; a2 < _3; a2++) {
      var i2 = HEAPU32[t2 >> 2], l3 = HEAPU32[t2 + 4 >> 2];
      t2 += 8;
      try {
        var o4 = FS.read(e, HEAP8, i2, l3, r3);
      } catch (s3) {
        if (n3 > 0 && s3 instanceof FS.ErrnoError && (s3.errno == 6 || s3.errno == 6)) break;
        throw s3;
      }
      if (o4 < 0) return -1;
      if (n3 += o4, o4 < l3) break;
      typeof r3 < "u" && (r3 += o4);
    }
    return n3;
  };
  function _fd_pread(e, t2, _3, r3, n3) {
    r3 = bigintToI53Checked(r3);
    try {
      if (isNaN(r3)) return 22;
      var a2 = SYSCALLS.getStreamFromFD(e), i2 = doReadv(a2, t2, _3, r3);
      return HEAPU32[n3 >> 2] = i2, 0;
    } catch (l3) {
      if (typeof FS > "u" || l3.name !== "ErrnoError") throw l3;
      return l3.errno;
    }
  }
  _fd_pread.sig = "iippjp";
  var doWritev = (e, t2, _3, r3) => {
    if (_3 == 1) return FS.write(e, HEAP8, HEAPU32[t2 >> 2], HEAPU32[t2 + 4 >> 2], r3);
    for (var n3 = 0, a2 = 0, i2 = t2; a2 < _3; a2++, i2 += 8) n3 += HEAPU32[i2 + 4 >> 2];
    var l3 = new Uint8Array(n3), o4 = 0;
    for (a2 = 0; a2 < _3; a2++, t2 += 8) {
      var s3 = HEAPU32[t2 >> 2], c3 = HEAPU32[t2 + 4 >> 2];
      l3.set(HEAPU8.subarray(s3, s3 + c3), o4), o4 += c3;
    }
    return FS.write(e, l3, 0, n3, r3);
  };
  function _fd_pwrite(e, t2, _3, r3, n3) {
    r3 = bigintToI53Checked(r3);
    try {
      if (isNaN(r3)) return 22;
      var a2 = SYSCALLS.getStreamFromFD(e), i2 = doWritev(a2, t2, _3, r3);
      return HEAPU32[n3 >> 2] = i2, 0;
    } catch (l3) {
      if (typeof FS > "u" || l3.name !== "ErrnoError") throw l3;
      return l3.errno;
    }
  }
  _fd_pwrite.sig = "iippjp";
  function _fd_read(e, t2, _3, r3) {
    try {
      var n3 = SYSCALLS.getStreamFromFD(e), a2 = doReadv(n3, t2, _3);
      return HEAPU32[r3 >> 2] = a2, 0;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return i2.errno;
    }
  }
  _fd_read.sig = "iippp";
  function _fd_seek(e, t2, _3, r3) {
    t2 = bigintToI53Checked(t2);
    try {
      if (isNaN(t2)) return 22;
      var n3 = SYSCALLS.getStreamFromFD(e);
      return FS.llseek(n3, t2, _3), HEAP64[r3 >> 3] = BigInt(n3.position), n3.getdents && !t2 && _3 === 0 && (n3.getdents = null), 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return a2.errno;
    }
  }
  _fd_seek.sig = "iijip";
  function _fd_sync(e) {
    try {
      var t2 = SYSCALLS.getStreamFromFD(e), _3 = t2.stream_ops?.fsync?.(t2);
      return _3;
    } catch (r3) {
      if (typeof FS > "u" || r3.name !== "ErrnoError") throw r3;
      return r3.errno;
    }
  }
  _fd_sync.sig = "ii";
  function _fd_write(e, t2, _3, r3) {
    try {
      var n3 = SYSCALLS.getStreamFromFD(e), a2 = doWritev(n3, t2, _3);
      return HEAPU32[r3 >> 2] = a2, 0;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return i2.errno;
    }
  }
  _fd_write.sig = "iippp";
  var _getaddrinfo = (e, t2, _3, r3) => {
    var n3 = 0, a2 = 0, i2 = 0, l3 = 0, o4 = 0, s3 = 0, c3;
    function p5(d5, u4, f3, m8, S4, b4) {
      var k5, P6, M3;
      return P6 = d5 === 10 ? 28 : 16, S4 = d5 === 10 ? inetNtop6(S4) : inetNtop4(S4), k5 = _malloc(P6), writeSockaddr(k5, d5, S4, b4), M3 = _malloc(32), HEAP32[M3 + 4 >> 2] = d5, HEAP32[M3 + 8 >> 2] = u4, HEAP32[M3 + 12 >> 2] = f3, HEAPU32[M3 + 24 >> 2] = m8, HEAPU32[M3 + 20 >> 2] = k5, d5 === 10 ? HEAP32[M3 + 16 >> 2] = 28 : HEAP32[M3 + 16 >> 2] = 16, HEAP32[M3 + 28 >> 2] = 0, M3;
    }
    if (_3 && (i2 = HEAP32[_3 >> 2], l3 = HEAP32[_3 + 4 >> 2], o4 = HEAP32[_3 + 8 >> 2], s3 = HEAP32[_3 + 12 >> 2]), o4 && !s3 && (s3 = o4 === 2 ? 17 : 6), !o4 && s3 && (o4 = s3 === 17 ? 2 : 1), s3 || (s3 = 6), o4 || (o4 = 1), !e && !t2) return -2;
    if (i2 & -1088 || _3 && HEAP32[_3 >> 2] & 2 && !e) return -1;
    if (i2 & 32) return -2;
    if (o4 && o4 !== 1 && o4 !== 2) return -7;
    if (l3 !== 0 && l3 !== 2 && l3 !== 10) return -6;
    if (t2 && (t2 = UTF8ToString(t2), a2 = parseInt(t2, 10), isNaN(a2))) return i2 & 1024 ? -2 : -8;
    if (!e) return l3 === 0 && (l3 = 2), i2 & 1 || (l3 === 2 ? n3 = _htonl(2130706433) : n3 = [0, 0, 0, _htonl(1)]), c3 = p5(l3, o4, s3, null, n3, a2), HEAPU32[r3 >> 2] = c3, 0;
    if (e = UTF8ToString(e), n3 = inetPton4(e), n3 !== null) if (l3 === 0 || l3 === 2) l3 = 2;
    else if (l3 === 10 && i2 & 8) n3 = [0, 0, _htonl(65535), n3], l3 = 10;
    else return -2;
    else if (n3 = inetPton6(e), n3 !== null) if (l3 === 0 || l3 === 10) l3 = 10;
    else return -2;
    return n3 != null ? (c3 = p5(l3, o4, s3, e, n3, a2), HEAPU32[r3 >> 2] = c3, 0) : i2 & 4 ? -2 : (e = DNS.lookup_name(e), n3 = inetPton4(e), l3 === 0 ? l3 = 2 : l3 === 10 && (n3 = [0, 0, _htonl(65535), n3]), c3 = p5(l3, o4, s3, null, n3, a2), HEAPU32[r3 >> 2] = c3, 0);
  };
  _getaddrinfo.sig = "ipppp";
  var _getnameinfo = (e, t2, _3, r3, n3, a2, i2) => {
    var l3 = readSockaddr(e, t2);
    if (l3.errno) return -6;
    var o4 = l3.port, s3 = l3.addr;
    function c3(p5) {
      var d5 = false;
      if (_3 && r3) {
        if (p5) s3 = p5;
        else if (i2 & 8) return -2;
        var u4 = stringToUTF8(s3, _3, r3);
        u4 + 1 >= r3 && (d5 = true);
      }
      return n3 && a2 && (o4 = "" + o4, u4 = stringToUTF8(o4, n3, a2), u4 + 1 >= a2 && (d5 = true)), d5 ? -12 : 0;
    }
    return _3 && r3 && !(i2 & 1) ? c3(DNS.lookup_addr(s3)) : c3(null);
  };
  _getnameinfo.sig = "ipipipii";
  var _random_get = (e, t2) => randomFill(HEAPU8.subarray(e, e + t2));
  _random_get.sig = "ipp";
  var stringToNewUTF8 = (e) => {
    var t2 = lengthBytesUTF8(e) + 1, _3 = _malloc(t2);
    return _3 && stringToUTF8(e, _3, t2), _3;
  }, removeFunction = (e) => {
    functionsInTableMap.delete(getWasmTableEntry(e)), setWasmTableEntry(e, null), freeTableIndexes.push(e);
  }, FS_createPath = (...e) => FS.createPath(...e), FS_unlink = (...e) => FS.unlink(...e), FS_createLazyFile = (...e) => FS.createLazyFile(...e), FS_createDevice = (...e) => FS.createDevice(...e), setTempRet0 = (e) => __emscripten_tempret_set(e), _setTempRet0 = setTempRet0, getTempRet0 = () => __emscripten_tempret_get(), _getTempRet0 = getTempRet0, _emscripten_force_exit = (e) => {
    __emscripten_runtime_keepalive_clear(), _exit(e);
  };
  _emscripten_force_exit.sig = "vi";
  var _sched_yield = () => 0;
  _sched_yield.sig = "i";
  var findMatchingCatch = () => (setTempRet0(0), 0), ___cxa_find_matching_catch_2 = () => findMatchingCatch([]);
  ___cxa_find_matching_catch_2.sig = "p";
  var ___cxa_find_matching_catch_3 = (e) => findMatchingCatch([e]);
  ___cxa_find_matching_catch_3.sig = "pp";
  class ExceptionInfo {
    constructor(t2) {
      this.excPtr = t2, this.ptr = t2 - 24;
    }
    set_type(t2) {
      HEAPU32[this.ptr + 4 >> 2] = t2;
    }
    get_type() {
      return HEAPU32[this.ptr + 4 >> 2];
    }
    set_destructor(t2) {
      HEAPU32[this.ptr + 8 >> 2] = t2;
    }
    get_destructor() {
      return HEAPU32[this.ptr + 8 >> 2];
    }
    set_caught(t2) {
      t2 = t2 ? 1 : 0, HEAP8[this.ptr + 12] = t2;
    }
    get_caught() {
      return HEAP8[this.ptr + 12] != 0;
    }
    set_rethrown(t2) {
      t2 = t2 ? 1 : 0, HEAP8[this.ptr + 13] = t2;
    }
    get_rethrown() {
      return HEAP8[this.ptr + 13] != 0;
    }
    init(t2, _3) {
      this.set_adjusted_ptr(0), this.set_type(t2), this.set_destructor(_3);
    }
    set_adjusted_ptr(t2) {
      HEAPU32[this.ptr + 16 >> 2] = t2;
    }
    get_adjusted_ptr() {
      return HEAPU32[this.ptr + 16 >> 2];
    }
  }
  var uncaughtExceptionCount = 0, __Unwind_RaiseException = () => {
    abort();
  }, ___cxa_throw = (e, t2, _3) => {
    var r3 = new ExceptionInfo(e);
    r3.init(t2, _3), uncaughtExceptionCount++, __Unwind_RaiseException(e);
  };
  ___cxa_throw.sig = "vppp";
  var exceptionCaught = [], ___cxa_rethrow = () => {
    exceptionCaught.length || abort("no exception to throw");
    var e = exceptionCaught.at(-1), t2 = e.excPtr;
    e.set_rethrown(true), e.set_caught(false), uncaughtExceptionCount++, __Unwind_RaiseException(t2);
  };
  ___cxa_rethrow.sig = "v";
  var ___cxa_begin_catch = (e) => {
    var t2 = new ExceptionInfo(e);
    return t2.get_caught() || (t2.set_caught(true), uncaughtExceptionCount--), t2.set_rethrown(false), exceptionCaught.push(t2), ___cxa_get_exception_ptr(e);
  };
  ___cxa_begin_catch.sig = "pp";
  var ___cxa_end_catch = () => {
    _setThrew(0, 0);
    var e = exceptionCaught.pop();
    ___cxa_decrement_exception_refcount(e.excPtr);
  };
  ___cxa_end_catch.sig = "v";
  var ___cxa_uncaught_exceptions = () => uncaughtExceptionCount;
  ___cxa_uncaught_exceptions.sig = "i";
  var ___cxa_current_primary_exception = () => {
    if (!exceptionCaught.length) return 0;
    var e = exceptionCaught[exceptionCaught.length - 1];
    return ___cxa_increment_exception_refcount(e.excPtr), e.excPtr;
  };
  ___cxa_current_primary_exception.sig = "p";
  var ___cxa_rethrow_primary_exception = (e) => {
    if (e) {
      var t2 = new ExceptionInfo(e);
      t2.set_rethrown(true), t2.set_caught(false), uncaughtExceptionCount++, __Unwind_RaiseException(e);
    }
  };
  ___cxa_rethrow_primary_exception.sig = "vp";
  var __Unwind_Resume = () => {
    abort();
  }, ___resumeException = (e) => {
    __Unwind_Resume(e);
  };
  ___resumeException.sig = "vp", registerWasmPlugin(), FS.createPreloadedFile = FS_createPreloadedFile, FS.preloadFile = FS_preloadFile, FS.staticInit(), ENVIRONMENT_IS_NODE && NODEFS.staticInit(), initMemory(), Module.noExitRuntime && (noExitRuntime = Module.noExitRuntime), Module.print && (out = Module.print), Module.printErr && (err = Module.printErr), Module.arguments && (programArgs = Module.arguments), Module.thisProgram && (thisProgram = Module.thisProgram);
  var preInit = Module.preInit;
  if (preInit) for (typeof preInit == "function" && (Module.preInit = preInit = [preInit]); preInit.length > 0; ) preInit.shift()();
  Module.callMain = callMain, Module.stackSave = stackSave, Module.stackRestore = stackRestore, Module.ENV = ENV, Module.addRunDependency = addRunDependency, Module.removeRunDependency = removeRunDependency, Module.addFunction = addFunction, Module.removeFunction = removeFunction, Module.setValue = setValue, Module.getValue = getValue, Module.UTF8ToString = UTF8ToString, Module.stringToNewUTF8 = stringToNewUTF8, Module.stringToUTF8OnStack = stringToUTF8OnStack, Module.FS_preloadFile = FS_preloadFile, Module.FS_unlink = FS_unlink, Module.FS_createPath = FS_createPath, Module.FS_createDevice = FS_createDevice, Module.FS = FS, Module.FS_createDataFile = FS_createDataFile, Module.FS_createLazyFile = FS_createLazyFile, Module.MEMFS = MEMFS, Module.PROXYFS = PROXYFS, Module.NODEFS = NODEFS, Module.IDBFS = IDBFS, Module._exit = _exit, Module._setTempRet0 = _setTempRet0, Module._getTempRet0 = _getTempRet0, Module._emscripten_force_exit = _emscripten_force_exit, Module._sched_yield = _sched_yield, Module.___cxa_find_matching_catch_2 = ___cxa_find_matching_catch_2, Module.___cxa_find_matching_catch_3 = ___cxa_find_matching_catch_3, Module.___cxa_throw = ___cxa_throw, Module.___cxa_rethrow = ___cxa_rethrow, Module.___cxa_begin_catch = ___cxa_begin_catch, Module.___cxa_end_catch = ___cxa_end_catch, Module.___cxa_uncaught_exceptions = ___cxa_uncaught_exceptions, Module.___cxa_current_primary_exception = ___cxa_current_primary_exception, Module.___cxa_rethrow_primary_exception = ___cxa_rethrow_primary_exception, Module.___resumeException = ___resumeException;
  var ASM_CONSTS = {}, _RelationGetNumberOfBlocksInFork, _ExtendBufferedRel, _MarkBufferDirty, _XLogBeginInsert, _XLogRegisterData, _XLogRegisterBuffer, _XLogInsert, _UnlockReleaseBuffer, _palloc, _brin_build_desc, _palloc0, _EnterParallelMode, _CreateParallelContext, _GetTransactionSnapshot, _RegisterSnapshot, _table_parallelscan_estimate, _add_size, _tuplesort_estimate_shared, _mul_size, _strlen, _InitializeParallelDSM, _UnregisterSnapshot, _DestroyParallelContext, _ExitParallelMode, _shm_toc_allocate, _pgstat_get_my_query_id, _ConditionVariableInit, _table_parallelscan_initialize, _tuplesort_initialize_shared, _shm_toc_insert, _LaunchParallelWorkers, _WaitForParallelWorkersToAttach, _s_lock, _ConditionVariableSleep, _ConditionVariableCancelSleep, _tuplesort_performsort, _AllocSetContextCreateInternal, _tuplesort_end, _MemoryContextReset, _brin_deform_tuple, _pfree, _MemoryContextDelete, _errstart_cold, _errmsg_internal, _errfinish, _log_newpage_buffer, _ProcessInterrupts, _errstart, _errcode, _errmsg, _UnlockBuffer, _ReleaseBuffer, _IndexGetRelation, _table_open, _block_range_read_stream_cb, _read_stream_begin_relation, _read_stream_next_buffer, _read_stream_end, _FreeSpaceMapVacuum, _table_close, _build_reloptions, _RelationGetIndexScan, _pgstat_assoc_relation, _palloc0_mul, _index_getprocinfo, _fmgr_info_copy, _FunctionCall4Coll, _palloc_mul, _FunctionCall1Coll, _brin_free_desc, _WaitForParallelWorkersToFinish, _InstrAccumParallelQuery, _PageGetFreeSpace, _BufferGetBlockNumber, _RecordPageWithFreeSpace, _BuildIndexInfo, _DirectFunctionCall2Coll, _RecoveryInProgress, _GetUserIdAndSecContext, _SetUserIdAndSecContext, _NewGUCNestLevel, _RestrictSearchPath, _index_open, _object_ownercheck, _aclcheck_error, _AtEOXact_GUC, _index_close, _errhint, _GetUserId, _ReadBuffer, _LockBufferInternal, _shm_toc_lookup, _pgstat_report_activity, _pgstat_report_query_id, _tuplesort_attach_shared, _InstrStartParallelQuery, _InstrEndParallelQuery, _table_beginscan_parallel, _ConditionVariableSignal, _datumCopy, _lookup_type_cache, _get_fn_opclass_options, _log, _pg_detoast_datum, _index_getprocid, _errdetail_internal, _pg_popcount_optimized, _init_local_reloptions, _initStringInfo, _appendStringInfoChar, _appendStringInfo, _FunctionCall2Coll, _SearchSysCache4, _SysCacheGetAttrNotNull, _ReleaseSysCache, _get_opcode, _fmgr_info_cxt, _numeric_is_nan, _numeric_float8_no_overflow, _DirectFunctionCall1Coll, _pg_detoast_datum_packed, _pg_qsort, _get_typbyval, _get_typlen, _qsort_arg, _add_local_int_reloption, _getTypeOutputInfo, _fmgr_info, _OutputFunctionCall, _cstring_to_text_with_len, _accumArrayResult, _makeArrayResult, _OidOutputFunctionCall, _cstring_to_text, _PageGetExactFreeSpace, _PageIndexTupleOverwrite, _PageInit, _PageAddItemExtended, _GetPageWithFreeSpace, _LockRelationForExtension, _UnlockRelationForExtension, _smgropen, _smgrpin, _ItemPointerEquals, _detoast_external_attr, _CreateTemplateTupleDesc, _TupleDescInitEntry, _TupleDescFinalize, _repalloc, _memcmp, _SearchSysCache1, _get_opfamily_name, _SearchSysCacheList, _check_amproc_signature, _check_amoptsproc_signature, _format_procedure, _format_operator, _check_amop_signature, _identify_opfamily_groups, _format_type_be, _ReleaseCatCacheList, _format_type_with_typemod, _errdetail, _strcmp, _DatumGetEOHP, _EOH_get_flat_size, _EOH_flatten_into, _toast_raw_datum_size, _getmissingattr, _hash_create, _hash_search, _nocachegetattr, _heap_getsysattr, _heap_datum_check, _heap_datum_update_type, _heap_form_tuple, _heap_modify_tuple, _heap_deform_tuple, _heap_modify_tuple_by_cols, _lookup_rowtype_tupdesc, _DecrTupleDescRefCount, _DatumGetHeapTupleHeader, _pg_detoast_datum_copy, _heap_freetuple, _hash_bytes, _index_form_tuple, _MemoryContextAllocZero, _nocache_index_getattr, _index_deform_tuple, _CopyIndexTuple, _CreateTupleDescTruncatedCopy, _enlargeStringInfo, _pg_lltoa, _pg_ltoa, _pq_sendbytes, _pg_printf, _relation_open, _LockRelationOid, _RelationIdGetRelation, _try_relation_open, _SearchSysCacheExists, _UnlockRelationOid, _relation_openrv, _AcceptInvalidationMessages, _RangeVarGetRelidExtended, _relation_close, _RelationClose, _add_reloption_kind, _register_reloptions_validator, _lappend, _pstrdup, _add_int_reloption, _add_real_reloption, _add_enum_reloption, _add_string_reloption, _strdup, _MemoryContextStrdup, _transformRelOptions, _deconstruct_array_builtin, _strncmp, _defGetString, _strchr, _defGetBoolean, _pg_sprintf, _untransformRelOptions, _text_to_cstring, _makeString, _makeDefElem, ___errno_location, _strtoull, _psprintf, _list_make1_impl, _heap_reloptions, _index_reloptions, _strcpy, _MemoryContextAlloc, _parse_bool, _parse_int, _parse_real, _pg_strcasecmp, _ScanKeyInit, _dsm_segment_handle, _dsm_create, _dsm_segment_address, _dsa_pin_mapping, _dsm_attach, _dsm_detach, _ShmemRequestStructWithOpts, _LWLockAcquire, _LWLockRelease, _LWLockConditionalAcquire, _dsa_create_ext, _dsa_allocate_extended, _dsa_get_address, _LWLockInitialize, _dsa_attach, _dsa_free, _dsa_get_total_size, _MemoryContextMemAllocated, _check_stack_depth, _GetCurrentCommandId, _toast_open_indexes, _GetNewOidWithIndex, _heap_insert, _RelationGetIndexList, _list_free, _systable_beginscan, _systable_getnext, _systable_endscan, _toast_close_indexes, _systable_beginscan_ordered, _systable_getnext_ordered, _systable_endscan_ordered, _get_toast_snapshot, _convert_tuples_by_position, _execute_attr_map_tuple, _ExecStoreVirtualTuple, _bms_is_member, _bms_add_member, _free_conversion_map, _CreateTupleDescCopy, _FreeTupleDesc, _ResourceOwnerEnlarge, _ResourceOwnerRemember, _ResourceOwnerForget, _datumIsEqual, _equalRowTypes, _hashRowType, _namestrcpy, _TupleDescInitEntryCollation, _BuildDescFromLists, _stringToNode, _get_typlenbyvalalign, _deconstruct_array, _repalloc_huge, _GinDataLeafPageGetItems, _tbm_add_tuples, _ginPostingListDecode, _ItemPointerCompare, _gintuple_get_attrnum, _gintuple_get_key, _LockPage, _UnlockPage, _vacuum_delay_point, _RecordFreeIndexPage, _IndexFreeSpaceMapVacuum, _repalloc_mul, _initGinState, _pg_prng_double, _pgstat_progress_update_param, _log_newpage_range, _GetFreeIndexPage, _ConditionalLockBuffer, _ReadBufferExtended, _LockBufferForCleanup, _ReadNextFullTransactionId, _PageIndexMultiDelete, _list_delete_first, _lcons, _pow, _smgrnblocks, _list_free_deep, _BufFileCreateTemp, _BufFileWrite, _BufFileReadExact, _BufFileClose, _pairingheap_remove_first, _pairingheap_add, _float8_cmp_internal, _float_overflow_error, _float_underflow_error, _DirectFunctionCall5Coll, _pairingheap_allocate, _get_func_rettype, _OidFunctionCall1Coll, _GenerationContextCreate, _opfamily_can_sort_type, _estimate_rel_size, __hash_spareindex, __hash_getbuf, __hash_relbuf, __hash_get_indextuple_hashkey, _hashcharextended, _hashint8, _hashint8extended, _hash_bytes_extended, _hashfloat8, _hashfloat8extended, __hash_ovflblkno_to_bitno, __hash_get_totalbuckets, _hash_destroy, _list_append_unique_oid, _list_member_oid, _CommandCounterIncrement, _get_opclass_input_type, _list_concat_copy, _GetAccessStrategy, _FreeAccessStrategy, _heap_getnext, _HeapTupleSatisfiesVisibility, _ExecStoreBufferHeapTuple, _heap_fetch, _HeapTupleSatisfiesVacuum, _GetMultiXactIdMembers, _GetBulkInsertState, _FreeBulkInsertState, _visibilitymap_clear, _pgstat_count_heap_insert, _heap_multi_insert, _ExecFetchSlotHeapTuple, _heap_delete, _IsInParallelMode, _visibilitymap_pin, _HeapTupleSatisfiesUpdate, _TransactionIdIsCurrentTransactionId, _TransactionIdDidCommit, _UnlockTuple, _TransactionIdIsInProgress, _bms_free, _bms_add_members, _bms_next_member, _bms_overlap, _HeapTupleGetUpdateXid, _heap_lock_tuple, _heap_tuple_needs_eventual_freeze, _PrefetchBuffer, _RelationTruncate, _FlushRelationBuffers, _smgrexists, _index_beginscan, _index_rescan, _table_slot_create, _index_getnext_slot, _index_endscan, _ExecDropSingleTupleTableSlot, _CreateExecutorState, _MakePerTupleExprContext, _ExecPrepareQual, _GetOldestNonRemovableTransactionId, _FormIndexDatum, _FreeExecutorState, _MakeSingleTupleTableSlot, _tuplesort_getdatum, _ExecStoreHeapTuple, _XidInMVCCSnapshot, _bsearch, _XLogRecGetBlockTagExtended, _visibilitymap_get_status, _set_errcontext_domain, _errcontext_msg, _hash_seq_init, _hash_seq_search, _errcode_for_file_access, _pg_snprintf, _OpenTransientFile, _ftruncate, _pwrite, _CloseTransientFile, _sscanf, _unlink, _fsync_fname, _GetCurrentTimestamp, _get_database_name, _get_namespace_name, _visibilitymap_count, _pg_prng_uint32, _GetRecordedFreeSpace, _vac_estimate_reltuples, _WaitLatch, _ResetLatch, _clock_gettime, _WalUsageAccumDiff, _BufferUsageAccumDiff, _appendStringInfoString, _visibilitymap_prepare_truncate, _GetIndexAmRoutine, _check_enable_rls, _pg_class_aclcheck, _pg_attribute_aclcheck, _try_index_open, _btboolcmp, _btint2cmp, _btint4cmp, _btint8cmp, _btint48cmp, _btint84cmp, _btint24cmp, _btint42cmp, _btint28cmp, _btint82cmp, _btoidcmp, _btcharcmp, __bt_form_posting, __bt_mkscankey, __bt_checkpage, __bt_compare, __bt_relbuf, __bt_search, __bt_binsrch_insert, __bt_metaversion, _get_opfamily_member, _OidFunctionCall2Coll, __bt_allequalimage, ___wasm_setjmp_test, _before_shmem_exit, ___wasm_setjmp, _cancel_before_shmem_exit, _pg_re_throw, _emscripten_longjmp, _ConditionVariableBroadcast, _time, _datum_image_eq, __bt_check_natts, _strlcpy, _strncpy, _timestamptz_to_str, _XLogRecGetBlockRefInfo, _hypot, _varstr_cmp, _get_atttype, _getBaseType, _exprType, _GetActiveSnapshot, _errdetail_relkind_not_supported, _table_slot_callbacks, _clamp_row_est, _pre_format_elog_string, _format_elog_string, _IsTransactionState, _estimate_expression_value, _GetTsmRoutine, _SetConfigOption, _XLogFlush, _get_call_result_type, _HeapTupleHeaderGetDatum, _GenericXLogStart, _GenericXLogRegisterBuffer, _GenericXLogFinish, _GenericXLogAbort, _errmsg_plural, _ReadNextMultiXactId, _ReadMultiXactIdRange, _GetCurrentSubTransactionId, _GetSessionUserId, _WaitForBackgroundWorkerShutdown, _RegisterDynamicBackgroundWorker, _appendBinaryStringInfo, _pq_getmsgbyte, _ThrowErrorData, _pq_getmsgint, _pq_getmsgint64, _BackgroundWorkerUnblockSignals, _load_external_function, _BackgroundWorkerInitializeConnectionByOid, _GetDatabaseEncoding, _StartTransactionCommand, _CommitTransactionCommand, _PushActiveSnapshot, _PopActiveSnapshot, _RmgrNotFound, _InitMaterializedSRF, _tuplestore_putvalues, _LWLockNewTrancheId, _pread, _lseek, _strspn, _strtoll, _AllocateFile, _fgets, _ferror, _FreeFile, _getpid, _read, _write, _durable_rename, _init_MultiFuncCall, _BlessTupleDesc, _per_MultiFuncCall, _end_MultiFuncCall, _fstat, _superuser_arg, _wal_segment_close, _wal_segment_open, _XLogReaderAllocate, _XLogReadRecord, _XLogReaderFree, _rename, _access, _IsAbortedTransactionBlockState, _GetTopFullTransactionId, _GetCurrentFullTransactionId, _GetCurrentTransactionNestLevel, _GetTopReadOnlyTransactionNestLevel, _ResourceOwnerCreate, _message_level_is_interesting, _AbortCurrentTransaction, _PreventInTransactionBlock, _IsTransactionBlock, _RegisterXactCallback, _UnregisterXactCallback, _RegisterSubXactCallback, _BeginInternalSubTransaction, _ReleaseCurrentSubTransaction, _ResourceOwnerDelete, _RollbackAndReleaseCurrentSubTransaction, _pg_usleep, _close, _ReleaseExternalFD, _GetDefaultCharSignedness, _SplitIdentifierString, _guc_malloc, _find_option, _gettimeofday, _pg_strong_random, _stat, _GetFlushRecPtr, _GetXLogReplayRecPtr, _TimestampDifferenceMilliseconds, _strtoul, _readlink, _pg_fprintf, _fflush, _pgl_system, _wait_result_to_str, _replace_percent_placeholders, _makeStringInfo, _numeric_in, _DirectFunctionCall3Coll, _has_privs_of_role, _palloc_extended, _pg_vsnprintf, _XLogFindNextRecord, _RestoreBlockImage, _timestamptz_in, _fscanf, _symlink, _ConditionVariableTimedSleep, _GUC_check_errcode, _ParseDateTime, _DecodeDateTime, _tm2timestamp, _XLogRecStoreStats, _hash_get_num_entries, _read_local_xlog_page_no_wait, _pairingheap_first, _on_shmem_exit, _escape_json_with_len, _BufFileSeek, _list_sort, _lstat, _pgl_geteuid, _getegid, _pg_checksum_page, _CreateDestReceiver, _bbsink_forward_end_archive, _bbsink_forward_begin_manifest, _bbsink_forward_end_manifest, _bbsink_forward_end_backup, _MemoryContextAllocExtended, _appendStringInfoVA, _list_concat, _strrchr, _bbsink_forward_begin_backup, _bbsink_forward_archive_contents, _bbsink_forward_cleanup, _bbsink_forward_begin_archive, _bbsink_forward_manifest_contents, _BaseBackupAddTarget, _list_copy, _tuplestore_puttuple, _isatty, _makeRangeVar, _DefineIndex, _getc, _fread, _clearerr, _pqsignal_be, _OidInputFunctionCall, _makeConst, _nodeToString, _copyObjectImpl, _lappend_oid, _get_object_address, _makeTypeNameFromNameList, _get_rolespec_oid, _SearchSysCacheLocked1, _SearchSysCache2, _SysCacheGetAttr, _CatalogTupleUpdate, _get_attnum, _get_rel_name, _CatalogTupleDelete, _get_namespace_oid, _SearchSysCache3, _performDeletion, _CatalogTupleInsert, _recordDependencyOn, _RunObjectPostAlterHook, _aclcheck_error_col, _get_element_type, _object_aclcheck, _isTempNamespace, _pg_attribute_aclcheck_all, _IsToastNamespace, _IsCatalogNamespace, _superuser, _SearchSysCacheAttName, _LockDatabaseObject, _new_object_addresses, _UnlockDatabaseObject, _free_object_addresses, _performMultipleDeletions, _recordDependencyOnExpr, _get_typ_typrelid, _query_tree_walker_impl, _expression_tree_walker_impl, _add_exact_object_address, _isAnyTempNamespace, _get_rel_relkind, _SystemAttributeDefinition, _get_typtype, _list_delete_last, _type_is_collatable, _CatalogOpenIndexes, _CatalogCloseIndexes, _get_relname_relid, _GetSysCacheOid, _SearchSysCacheCopy, _CheckTableNotInUse, _RelationForgetRelation, _CacheInvalidateRelcacheByRelid, _construct_array, _make_parsestate, _addRangeTableEntryForRelation, _addNSItemToQuery, _transformExpr, _coerce_to_boolean, _assign_expr_collations, _pull_var_clause, _get_attname, _equal, _coerce_to_target_type, _list_delete_nth_cell, _lappend_int, _CatalogTupleInsertWithInfo, _heap_truncate_find_FKs, _list_oid_cmp, _buildint2vector, _buildoidvector, _parser_errposition, _check_functions_in_node, _exprLocation, _exprTypmod, _get_base_element_type, _make_ands_explicit, _SystemFuncName, _CreateTrigger, _plan_create_index_workers, _GetLatestSnapshot, _make_ands_implicit, _RelationGetIndexPredicate, _get_rel_relispartition, _get_partition_ancestors, _tuplesort_begin_datum, _tuplesort_putdatum, _list_delete_oid, _get_rel_namespace, _ExecOpenIndices, _ExecCloseIndices, _CatalogTupleUpdateWithInfo, _ConditionalLockRelationOid, _RelnameGetRelid, _get_relkind_objtype, _RelationIsVisible, _TypenameGetTypid, _FuncnameGetCandidates, _DeconstructQualifiedName, _get_func_arg_info, _NameListToString, _OpernameGetOprid, _OpclassnameGetOpcid, _OpclassIsVisible, _get_ts_config_oid, _makeRangeVarFromNameList, _quote_identifier, _atoi, _GetSearchPathMatcher, _SearchPathMatchesCurrentEnvironment, _get_collation_oid, _GetDatabaseEncodingName, _CacheRegisterSyscacheCallback, _fetch_search_path, _list_copy_head, _get_extension_oid, _get_tablespace_oid, _get_role_oid, _get_language_oid, _get_am_oid, _get_index_am_oid, _GetForeignServerByName, _typeStringToTypeName, _makeFloat, _list_make2_impl, _check_object_ownership, _GetUserNameFromId, _format_type_extended, _quote_qualified_identifier, _get_tablespace_name, _GetForeignServerExtended, _GetForeignServer, _get_extension_name, _construct_empty_array, _format_type_be_qualified, _get_namespace_name_or_temp, _list_make3_impl, _get_am_name, _construct_md_array, _pull_varattnos, _makeBoolExpr, _eval_const_expressions, _get_func_name, _construct_array_builtin, _makeObjectName, _get_primary_key_attnos, _check_functional_grouping, _bms_is_subset, _ProcessGUCArray, _LockHeldByMe, _CheckRelationOidLockedByMe, _getExtensionOfObject, _deleteDependencyRecordsFor, _find_inheritance_children, _ActiveSnapshotSet, _find_all_inheritors, _has_superclass, _get_opname, _strstr, _memchr, _build_function_result_tupdesc_t, _CheckFunctionValidatorAccess, _AcquireRewriteLocks, _pg_parse_query, _get_func_result_type, _function_parse_error_transpose, _geterrposition, _getinternalerrposition, _pg_mblen_cstr, _pg_mbstrlen_with_len, _errposition, _internalerrposition, _internalerrquery, _bms_num_members, _list_concat_unique_oid, _ATExecChangeOwner, _quote_literal_cstr, _get_array_type, _pnstrdup, _pg_mbcliplen, _smgrtruncate, _smgrreadv, _NewRelationCreateToastTable, _parse_analyze_fixedparams, _transformStmt, _free_parsestate, _makeFromExpr, _assign_query_collations, _makeTargetEntry, _ParseFuncOrColumn, _select_common_type, _coerce_to_common_type, _select_common_collation, _contain_vars_of_level, _expandNSItemAttrs, _transformSortClause, _addRangeTableEntryForSubquery, _assign_list_collations, _expandNSItemVars, _makeAlias, _exprCollation, _markTargetListOrigins, _transformDistinctClause, _addRangeTableEntryForJoin, _list_truncate, _makeVar, _analyze_requires_snapshot, _get_tle_by_resno, _makeNullConst, _get_sort_group_operators, _refnameNamespaceItem, _getRTEPermissionInfo, _locate_var_of_level, _setup_parser_errposition_callback, _cancel_parser_errposition_callback, _makeBoolean, _makeInteger, _defGetInt32, _makeSimpleA_Expr, _makeTypeName, _SystemTypeName, _makeFuncCall, _makeA_Expr, _list_make4_impl, _addTargetToSortList, _locate_agg_of_level, _list_intersection_int, _get_sortgroupclause_tle, _list_member_int, _list_union_int, _makeFuncExpr, _get_rte_attribute_name, _expression_tree_mutator_impl, _IncrementVarSublevelsUp, _checkNameSpaceConflicts, _addRangeTableEntryForENR, _addRangeTableEntry, _FigureColname, _addRangeTableEntryForFunction, _coerce_to_specific_type, _typenameTypeIdAndMod, _get_typcollation, _markNullableIfNeeded, _markVarForSelectPriv, _coerce_type, _LookupFuncName, _parserOpenTable, _strip_implicit_coercions, _colNameToVar, _op_hashjoinable, _get_commutator, _get_ordering_op_properties, _can_coerce_type, _get_sortgroupref_tle, _assignSortGroupRef, _targetIsInSortList, _contain_aggs_of_level, _find_coercion_pathway, _typeidType, _typeTypeCollation, _typeLen, _typeByVal, _get_type_category_preferred, _type_is_enum, _verify_common_type, _type_is_range, _bms_del_member, _list_member, _raw_expression_tree_walker_impl, _type_is_rowtype, _scanNSItemForColumn, _make_op, _make_scalar_array_op, _makeBoolConst, _count_nonjunk_tlist_entries, _getTypeInputInfo, _get_typlenbyval, _makeWholeRowVar, _expandRTE, _contain_var_clause, _jsonb_in, _get_func_prokind, _escape_json, _geterrcode, _bit_in, _repalloc0, _bms_union, _varstr_levenshtein_less_equal, _get_atttypetypmodcoll, _raw_parser, _errsave_start, _errsave_finish, _makeColumnDef, _GetDefaultOpClass, _transformIndexStmt, _ChooseRelationName, _deparse_context_for, _deparse_expression, _expression_planner, _scanner_init, _scanner_finish, _core_yylex, _isxdigit, _scanner_isspace, _truncate_identifier, _ScanKeywordLookup, _pg_verifymbstr, _downcase_truncate_identifier, _pg_strtoint32_safe, _downcase_identifier, _pg_database_encoding_max_length, _RenameSchema, _check_can_set_role, _namein, _BlockSampler_Init, _reservoir_init_selection_state, _reservoir_get_next_S, _sampler_random_fract, _pgstat_report_analyze, _attribute_is_analyzable, _std_typanalyze, _BlockSampler_HasMore, _BlockSampler_Next, _Async_Notify, _dsa_pin, _dshash_create, _dsa_get_handle, _dshash_get_hash_table_handle, _dshash_attach, _dshash_find_or_insert_extended, _dshash_release_lock, _dshash_find, _dshash_delete_entry, _dshash_seq_init, _dshash_seq_next, _dshash_delete_current, _dshash_seq_term, _dshash_memcmp, _dshash_memcpy, _OpenPipeStream, _pg_is_ascii, _ClosePipeStream, _fix_opfuncids, _PreventCommandIfReadOnly, _BeginCopyFrom, _EndCopyFrom, _ProcessCopyOptions, _pg_strtoint64, _CopyFromErrorCallback, _bms_make_singleton, _ExecInitRangeTable, _ExecInitResultRelation, _ExecInitQual, _contain_volatile_functions, _NextCopyFrom, _ExecCloseResultRelations, _ExecCloseRangeTableRelations, _ExecComputeStoredGenerated, _ExecConstraints, _ExecInsertIndexTuples, _build_column_default, _ExecInitExpr, _fileno, _NextCopyFromRawFields, _resetStringInfo, _pq_copymsgbytes, _pg_encoding_max_length, _pg_plan_query, _PushCopiedSnapshot, _UpdateActiveSnapshotCommandId, _CreateQueryDesc, _ExecutorStart, _ExecutorFinish, _ExecutorEnd, _FreeQueryDesc, _ExecutorRun, _pg_server_to_any, _fwrite, _composite_to_json, _CreateTableAsRelExists, _QueryRewrite, _DefineRelation, _strpbrk, _rmdir, _atof, _int8in, _oidin, _GetCommandTagEnum, _CreateCommandTag, _GetCommandTagName, _NewExplainState, _ExplainBeginOutput, _ExplainEndOutput, _ExplainOpenGroup, _ExplainPrintPlan, _ExplainIndentText, _ExplainPropertyInteger, _ExplainCloseGroup, _ExplainPropertyFloat, _ExplainPrintTriggers, _ExplainPropertyUInteger, _ExplainPropertyText, _GetConfigOptionByName, _ExplainPrintJITSummary, _ExplainPropertyBool, _appendStringInfoSpaces, _ExplainQueryText, _ExplainQueryParameters, _get_func_namespace, _escape_xml, _ApplyExtensionExplainOption, _GetExplainExtensionId, _GetExplainExtensionState, _SetExplainExtensionState, _RegisterExtensionExplainOption, _GUCCheckExplainExtensionOption, _GUCCheckBooleanExplainOption, _strtol, _get_extension_schema, _get_function_sibling_type, _GetSysCacheHashValue, _CreateSchemaCommand, _get_rel_type_id, _set_config_option, _pg_any_to_server, _DirectFunctionCall4Coll, _replace_text, _ProcessUtility, _CleanQuerytext, _GetForeignDataWrapper, _CreateExprContext, _EnsurePortalSnapshotExists, _CheckIndexCompatible, _op_input_types, _ResolveOpClass, _get_opclass_family, _get_opfamily_member_for_cmptype, _RangeVarCallbackMaintainsTable, _make_new_heap, _finish_heap_swap, _pgstat_count_truncate, _SPI_connect, _SPI_exec, _SPI_execute, _SPI_getvalue, _generate_operator_clause, _SPI_finish, _CreateTransientRelDestReceiver, _MemoryContextSetIdentifier, _checkExprHasSubLink, _MemoryContextSetParent, _copyParamList, _SetTuplestoreDestReceiverParams, _tuplestore_rescan, _MemoryContextDeleteChildren, _GetCachedPlan, _makeParamList, _ReleaseCachedPlan, _bms_equal, _func_volatile, _SharedFileSetInit, _ConditionVariablePrepareToSleep, _BufFileOpenFileSet, _InitResultRelInfo, _RenameRelationInternal, _ExecForceStoreHeapTuple, _SharedFileSetAttach, _BufFileCreateFileSet, _register_label_provider, _DefineSequence, _AlterSequence, _RangeVarCallbackOwnsRelation, _nextval, _textToQualifiedNameList, _nextval_internal, _setval_oid, _tuplestore_gettupleslot, _list_delete, _tuplestore_end, _list_append_unique, _get_rel_relam, _contain_mutable_functions, _RemoveRelations, _ExecuteTruncateGuts, _AlterTableLookupRelation, _AlterTable, _AlterTableInternal, _AlterTableGetLockLevel, _pg_get_indexdef_string, _ExecStoreAllNullTuple, _chmod, _ChangeVarNodes, _tuplestore_begin_heap, _tuplestore_puttupleslot, _ExecUpdateLockMode, _bms_copy, _strtoint, _strtod, _plain_crypt_verify, _ProcessConfigFile, _pgl_exit, _pg_strncasecmp, _guc_free, _ExecReScan, _ExecAsyncResponse, _ExecAsyncRequestDone, _ExecAsyncRequestPending, _ExprEvalPushStep, _lookup_rowtype_tupdesc_copy, _ExecInitExprWithParams, _ExecInitExprList, _ExecGetResultType, _ExecInitExtraTupleSlot, _MakeExpandedObjectReadOnlyInternal, _tuplesort_puttupleslot, _ArrayGetNItems, _expanded_record_fetch_field, _json_validate, _JsonbValueToJsonb, _numeric_out, _boolout, _bool_int4, _lookup_rowtype_tupdesc_domain, _MemoryContextGetParent, _DeleteExpandedObject, _CreateStandaloneExprContext, _ExecFindJunkAttributeInTlist, _standard_ExecutorStart, _ExecInitNode, _standard_ExecutorRun, _standard_ExecutorFinish, _standard_ExecutorEnd, _ExecEndNode, _MakeTupleTableSlot, _ExecWithCheckOptions, _ExecInitScanTupleSlot, _TupleDescGetAttInMetadata, _BuildTupleFromCStrings, _InputFunctionCall, _list_delete_ptr, _FreeExprContext, _ExecAssignExprContext, _ExecAssignProjectionInfo, _ExecOpenScanRelation, _bms_intersect, _GetAttributeByName, _GetAttributeByNum, _ExecGetReturningSlot, _ExecGetResultRelCheckAsUser, _MemoryContextRegisterResetCallback, _cached_function_compile, _CommandIsReadOnly, _InstrUpdateTupleCount, _tuplesort_begin_heap, _AggCheckCallContext, _tuplesort_gettupleslot, _bms_del_members, _AddWaitEventToSet, _GetNumRegisteredWaitEvents, _tuplestore_clear, _get_attstatsslot, _free_attstatsslot, _tuplesort_reset, _bms_nonempty_difference, _datum_image_hash, _tuplesort_rescan, _WinGetPartitionLocalMemory, _WinGetCurrentPosition, _WinGetPartitionRowCount, _WinGetFuncArgInPartition, _WinGetFuncArgCurrent, _SPI_connect_ext, _SPI_commit, _CopyErrorData, _FlushErrorState, _ReThrowError, _SPI_commit_and_chain, _SPI_rollback, _SPI_rollback_and_chain, _SPI_freetuptable, _SPI_execute_extended, _SPI_execute_plan, _SPI_execp, _SPI_execute_plan_extended, _SPI_execute_plan_with_paramlist, _SPI_execute_with_args, _SPI_prepare, _SPI_prepare_extended, _SPI_keepplan, _SPI_saveplan, _SPI_freeplan, _SPI_copytuple, _SPI_returntuple, _SPI_modifytuple, _SPI_fnumber, _SPI_fname, _SPI_getbinval, _SPI_gettype, _SPI_gettypeid, _SPI_getrelname, _SPI_palloc, _SPI_repalloc, _SPI_pfree, _SPI_datumTransfer, _datumTransfer, _SPI_cursor_open_with_args, _SPI_cursor_open_with_paramlist, _SPI_cursor_parse_open, _SPI_cursor_find, _SPI_cursor_fetch, _SPI_scroll_cursor_fetch, _SPI_scroll_cursor_move, _SPI_cursor_close, _SPI_plan_is_valid, _SPI_result_code_string, _SPI_plan_get_plan_sources, _SPI_plan_get_cached_plan, _SPI_register_relation, _create_queryEnv, _register_ENR, _SPI_register_trigger_data, _tuplestore_tuple_count, _GetUserMapping, _GetForeignTable, _GetForeignColumnOptions, _initClosestMatch, _updateClosestMatch, _getClosestMatch, _GetExistingLocalJoinPath, _pathkeys_contained_in, _bloom_create, _bloom_free, _bloom_add_element, _bloom_lacks_element, _bloom_prop_bits_set, _dshash_detach, _dshash_destroy, _dshash_delete_key, _dshash_memhash, _tag_hash, _dshash_strcmp, _dshash_strhash, _dshash_strcpy, _ldexp, _pg_b64_enc_len, _pg_b64_encode, _gai_strerror, _bind, _pgl_connect, _pgl_send, _pgl_recv, _libpqsrv_is_valid_proxy_option, _be_lo_unlink, _text_to_cstring_buffer, _feof, _pg_mb2wchar_with_len, _pg_regcomp, _pg_regerror, _freeaddrinfo, _pgl_getsockname, _pgl_setsockopt, _pgl_fcntl, _listen, _accept, _utime, _pq_buffer_remaining_data, _pgl_getsockopt, _pq_sendtext, _pq_sendfloat4, _pq_sendfloat8, _pq_begintypsend, _pq_endtypsend, _pq_getmsgfloat4, _pq_getmsgfloat8, _pq_getmsgtext, _pg_strtoint32, _main, _pgl_getuid, _getenv, _bms_subset_compare, _bms_singleton_member, _bms_get_singleton_member, _bms_membership, _RegisterExtensibleNodeMethods, _list_make5_impl, _GetMemoryChunkContext, _list_insert_nth, _list_member_ptr, _list_delete_int, _list_intersection, _list_append_unique_ptr, _list_append_unique_int, _list_concat_unique_int, _make_opclause, _exprIsLengthCoercion, _outToken, _outBitmapset, _outNode, _appendStringInfoStringQuoted, _EnableQueryId, _ComputeConstantLengths, _nodeRead, _pg_strtok, _debackslash, _GetPlannerExtensionId, _exp2, _find_base_rel, _add_path, _create_sort_path, _get_agg_clause_costs, _grouping_is_sortable, _estimate_num_groups, _create_projection_path, _set_baserel_size_estimates, _get_func_support, _clauselist_selectivity, _get_tablespace_page_costs, _cost_qual_eval, _pull_varnos, _cost_sort, _get_sortgrouplist_exprs, _get_attavgwidth, _make_restrictinfo, _setup_eclass_member_iterator, _eclass_member_iterator_next, _remove_nulling_relids, _get_mergejoin_opfamilies, _generate_implied_equalities_for_column, _eclass_useful_for_merging, _join_clause_is_movable_to, _get_plan_rowmark, _is_pseudo_constant_for_index, _update_mergeclause_eclasses, _pull_vars_of_level, _find_join_rel, _make_canonical_pathkey, _get_sortgroupref_clause_noerr, _get_relids_in_jointree, _op_mergejoinable, _extract_actual_clauses, _tlist_member, _change_plan_targetlist, _make_foreignscan, _find_nonnullable_rels, _setup_simple_rel_arrays, _standard_planner, _flatten_join_alias_vars, _SS_process_sublinks, _add_new_columns_to_pathtarget, _copy_pathtarget, _contain_nonstrict_functions, _get_translated_update_targetlist, _add_row_identity_var, _SetPlannerGlobalExtensionState, _SetRelOptInfoExtensionState, _get_rel_all_updated_cols, _get_baserel_parampathinfo, _create_foreignscan_path, _create_foreign_join_path, _create_foreign_upper_path, _adjust_limit_rows_costs, _add_to_flat_tlist, _get_fn_expr_variadic, _get_fn_expr_argtype, _pgl_shmdt, _pgl_shmctl, _pgl_shmat, _mmap, _pgl_shmget, _pgl_munmap, _SignalHandlerForConfigReload, _SignalHandlerForShutdownRequest, _procsignal_sigusr1_handler, _die, _ConditionalLockDatabaseObject, _pgstat_beinit, _pgstat_bestart_initial, _pgstat_bestart_final, _RegisterBackgroundWorker, _WaitForBackgroundWorkerStartup, _open, _GetConfigOption, _puts, _fopen, _fclose, _fputc, _ftello, _malloc, _free, _realloc, _pg_reg_getinitialstate, _pg_reg_getfinalstate, _pg_reg_getnumoutarcs, _pg_reg_getoutarcs, _pg_reg_getnumcolors, _pg_reg_colorisbegin, _pg_reg_colorisend, _pg_reg_getnumcharacters, _pg_reg_getcharacters, _OutputPluginPrepareWrite, _OutputPluginWrite, _array_contains_nulls, _CacheRegisterRelcacheCallback, _hash_seq_term, _FreeErrorData, _RelidByRelfilenumber, _GetRunningTransactionData, _SnapBuildRestoreSnapshot, _destroyStringInfo, _WaitLatchOrSocket, _BufFileTell, _get_row_security_policies, _import_attribute_statistics, _delete_attribute_statistics, _HasRelationExtStatistics, _int4in, _import_relation_statistics, _extract_variadic_args, _errhidestmt, _errhidecontext, _read_stream_pause, _read_stream_resume, _ShmemRequestHashWithOpts, _hash_search_with_hash_value, _LockBufHdr, _EvictUnpinnedBuffer, _EvictAllUnpinnedBuffers, _EvictRelUnpinnedBuffers, _MarkDirtyUnpinnedBuffer, _MarkDirtyRelUnpinnedBuffers, _MarkDirtyAllUnpinnedBuffers, _calloc, _BufFileExportFileSet, _BufFileRead, _copy_file, _fdatasync, _truncate, _dup, _AcquireExternalFD, _mkdir, _pgl_popen, _pgl_pclose, _closedir, _opendir, _readdir, _GetNamedDSMSegment, _pgl_atexit, _RequestAddinShmemSpace, _RegisterShmemCallbacks, _BackendXidGetPid, _hash_estimate_size, _ShmemInitStruct, _pg_numa_init, _sysconf, _pg_numa_query_pages, _pg_get_shmem_pagesize, _ShmemInitHash, _LockAcquire, _LockRelease, _pgl_poll, _GetLockmodeName, _GetNamedLWLockTranche, _RequestNamedLWLockTranche, _LWLockHeldByMe, _LWLockHeldByMeInMode, _ProcessStartupPacket, _pg_ulltoa_n, _htons, _htonl, _pgl_startPGlite, _pgl_pq_flush, _pgl_getMyProcPort, _pgl_sendConnData, _PostgresMainLongJmp, _PostgresMainLoopOnce, _PostgresSendReadyForQueryIfNecessary, _GetCommandLogLevel, _standard_ProcessUtility, _lookup_ts_dictionary_cache, _get_tsearch_config_filename, _str_tolower, _readstoplist, _searchstoplist, _tsearch_readline_begin, _tsearch_readline, _tsearch_readline_end, _stringToQualifiedNameList, _getTSCurrentConfig, _to_tsvector_byid, _t_isalnum_with_len, _pg_database_locale, _t_isalnum_cstr, _pg_mblen_unbounded, _get_restriction_variable, _pg_mblen_range, _MemoryContextAllocHuge, _fseek, _WaitEventExtensionNew, _isalnum, _regprocedurein, _is_member_of_role, _expand_array, _exp, _arraycontsel, _arraycontjoinsel, _initArrayResult, _array_create_iterator, _array_iterate, _array_free_iterator, _ArrayGetIntegerTypmods, _boolin, _pg_detoast_datum_slice, _byteaeq, _bytealt, _byteale, _byteagt, _byteage, _byteacmp, ___multi3, _cash_cmp, _int64_to_numeric, _numeric_div, _numeric_round, _j2date, _EncodeDateOnly, _EncodeSpecialDate, _date_eq, _date_lt, _date_le, _date_gt, _date_ge, _date_cmp, _date_mi, _date2timestamp_safe, _date2timestamptz_safe, _date_cmp_timestamp, _date_cmp_timestamptz, _timestamp_cmp_date, _timestamptz_cmp_date, _timestamp2date_safe, _timestamp2tm, _timestamptz2date_safe, _time2tm, _EncodeTimeOnly, _time_eq, _time_lt, _time_le, _time_gt, _time_ge, _time_cmp, _time_mi_time, _timetz2tm, _timetz_cmp, _pg_tolower, _pg_toupper, _EncodeDateTime, _TransferExpandedObject, _forkname_to_number, _numeric_abs, _numeric_lt, _numeric_ge, _numeric_add, _numeric_sub, _numeric_mul, _numeric_int8, _err_generic_string, _domain_check, _enum_lt, _enum_le, _enum_ge, _enum_gt, _enum_cmp, _make_expanded_record_from_typeid, _make_expanded_record_from_tupdesc, _make_expanded_record_from_exprecord, _expanded_record_set_tuple, _expanded_record_fetch_tupdesc, _expanded_record_get_tuple, _deconstruct_expanded_record, _expanded_record_lookup_field, _expanded_record_set_field_internal, _expanded_record_set_fields, _float4in_internal, _strtof, _float_to_shortest_decimal_buf, _float8in, _float8in_internal, _float8out, _float8out_internal, _float8pl, _float4_cmp_internal, _btfloat4cmp, _btfloat8cmp, _btfloat48cmp, _btfloat84cmp, _dtoi4, _dtoi2, _cbrt, _dexp, _log10, _dacos, _acos, _dasin, _asin, _datan, _atan, _datan2, _atan2, _dcos, _cos, _dcot, _tan, _dsin, _sin, _dtan, _fmod, _degrees, _dpi, _radians, _sinh, _cosh, _tanh, _asinh, _acosh, _atanh, _float8_accum, _float8_stddev_pop, _float8_stddev_samp, _frexp, _strcat, _asc_tolower, _str_toupper, _pg_strfold, _numeric_power, _dtoi8, _int8out, _fseeko, _int4_bool, _int8pl, _int84, _int82, _json_in, _EncodeSpecialTimestamp, _pushJsonbValue, _numeric_int2, _numeric_int4, _numeric_float4, _numeric_float8, _numeric_normalize, _numeric_cmp, _numeric_eq, _hash_numeric, _hash_numeric_extended, _int2_numeric, _int4_numeric, _int8_numeric, _float4_numeric, _float8_numeric, _numeric_uminus, _ltrim1, _rtrim1, _btrim1, _numeric_ceil, _numeric_floor, _timestamp_cmp, _timestamp_cmp_timestamptz_internal, _pg_wchar2mb_with_len, _macaddr_cmp, _macaddr_lt, _macaddr_le, _macaddr_eq, _macaddr_ge, _macaddr_gt, _macaddr8_cmp, _macaddr8_lt, _macaddr8_le, _macaddr8_eq, _macaddr8_ge, _macaddr8_gt, _current_query, _generate_collation_name, _get_fn_expr_arg_stable, _unpack_sql_state, _get_fn_expr_rettype, _btnamecmp, _inet_in, _network_cmp, _convert_network_to_scalar, _numeric_sign, _numeric_gt, _numeric_le, _numeric_mod, _numeric_sqrt, ___divti3, _numeric_exp, _numeric_ln, _numeric_log, _oidout, _tuplesort_skiptuples, _interval_mi, _setlocale, _newlocale, _strftime_l, _freelocale, _pg_utf_mblen_private, _uselocale, _strcoll_l, _strxfrm_l, _towlower_l, _towupper_l, _iswdigit_l, _iswalpha_l, _iswupper_l, _iswlower_l, _iswprint_l, _iswpunct_l, _iswspace_l, _iswxdigit_l, _isdigit_l, _isxdigit_l, _toupper_l, _tolower_l, _drandom, _quote_ident, _textregexeq, _text_substr, _regexp_split_to_array, _regclassin, _regtypeout, _regconfigout, _pg_get_indexdef_columns_extended, _pg_get_querydef, _strcspn, _generic_restriction_selectivity, _genericcostestimate, _tidin, _tidout, _timestamp_in, _timestamp2timestamptz_safe, _timestamptz2timestamp_safe, _timestamp_eq, _timestamp_lt, _timestamp_gt, _timestamp_le, _timestamp_ge, _timestamp_cmp_timestamptz, _timestamptz_cmp_timestamp, _interval_eq, _interval_lt, _interval_gt, _interval_le, _interval_ge, _interval_cmp, _timestamp_mi, _interval_um, _tsquery_requires_match, _TS_execute_ternary, _has_fn_opclass_options, _uuid_in, _uuid_out, _uuid_cmp, _gen_random_uuid, _varbit_in, _biteq, _bitlt, _bitle, _bitgt, _bitge, _bitcmp, _bitlength, _bpchareq, _bpcharlt, _bpcharle, _bpchargt, _bpcharge, _bpcharcmp, _text_substr_no_len, _texteq, _text_lt, _text_le, _text_gt, _text_ge, _bttextcmp, _btnametextcmp, _bttextnamecmp, _scan_identifier, _to_hex32, _text_left, _text_right, _text_reverse, _varstr_levenshtein, _wcslen, _pg_xml_init, _xml_ereport, _pg_xml_done, _pg_do_encoding_conversion, _pg_xml_error_occurred, _CreateCacheMemoryContext, _cfunc_resolve_polymorphic_argtypes, _get_typsubscript, _CachedPlanAllowsSimpleValidityCheck, _CachedPlanIsSimplyValid, _GetCachedExpression, _FreeCachedExpression, _ReleaseAllPlanCacheRefsInOwner, _SearchSysCache, _lookup_rowtype_tupdesc_noerror, _abort, _in_error_recursion_trouble, _pg_vfprintf, _pgl_longjmp, _openlog, _syslog, _GetErrorContextStack, _initStringInfoExt, _closelog, _dlsym, _dlopen, _dlerror, _dlclose, _find_rendezvous_variable, _CallerFInfoFunctionCall1, _CallerFInfoFunctionCall2, _FunctionCall0Coll, _RelationNameGetTupleDesc, _memcpy, _hash_freeze, _chdir, _InitializeSessionUserIdStandalone, _pg_bindtextdomain, _pg_mblen, _check_encoding_conversion_args, _DefineCustomBoolVariable, _DefineCustomIntVariable, _DefineCustomRealVariable, _DefineCustomStringVariable, _DefineCustomEnumVariable, _MarkGUCPrefixReserved, _sampler_random_init_state, _dsa_trim, _MemoryContextUnregisterResetCallback, _pchomp, _PinPortal, _UnpinPortal, ___lshrti3, _realpath, _float_to_shortest_decimal_bufn, _IsValidJsonNumber, _pg_prng_uint64, _makeStringInfoExt, _pgl_getpwuid, _getcwd, _pthread_mutex_lock, _localeconv, _pthread_mutex_unlock, _nanosleep, _sigaction, _strchrnul, _snprintf, _strerror_r, _clear_setitimer, _pgl_setPGliteActive, _pgl_siglongjmp, _pgl_set_system_fn, _pgl_set_popen_fn, _pgl_set_pclose_fn, _pgl_run_atexit_funcs, _pgl_freopen, _fiprintf, _pgl_set_use_native_sockets, _socket, _pgl_set_rw_cbs, _fcntl, _connect, _vfprintf, _pthread_key_create, _pthread_getspecific, _pthread_key_delete, _pthread_setspecific, _toupper, _iconv_open, _iconv_close, _iconv, _pthread_mutex_init, _pthread_mutex_destroy, _pthread_cond_init, _pthread_cond_destroy, _pthread_self, _pthread_cond_wait, _pthread_cond_signal, _pthread_once, ___cxa_atexit, _fputs, _vsnprintf, ___small_fprintf, _zcalloc, _zcfree, ___dynamic_cast, ___cxa_pure_virtual, _modf, _localtime_r, _strncat, _munmap, ___ctype_get_mb_cur_max, ___ctype_tolower_loc, ___ctype_toupper_loc, _fdopen, _sqrt, _acosl, _aligned_alloc, _atan2l, ___funcs_on_exit, _atexit, ___cxa_finalize, _btowc, _clock, _scalbn, _cosl, _dladdr, ___dl_seterr, _duplocale, __emscripten_find_dylib, _memmove, _memset, _fchmod, _fchmodat, _fchown, _fdopendir, _fma, _fmax, _fmin, _fputwc, _ftell, _getentropy, _geteuid, _getgid, _mbtowc, _getuid, _getwc, _gmtime, _mbrtowc, _ioctl, _isalpha, _isgraph, _isspace, _iswblank_l, _iswcntrl_l, _pthread_cond_broadcast, _pthread_atfork, _pthread_mutex_trylock, _pthread_create, _pthread_join, _pthread_cond_timedwait, _pthread_detach, _link, _llround, _localtime, _log2, _logb, _lround, _mbrlen, _mbsnrtowcs, _mbsrtowcs, _memmem, _memrchr, _emscripten_builtin_memalign, _nextafter, _nextafterf, _ntohs, _openat, _pathconf, _perror, _iprintf, ___small_printf, _pthread_mutexattr_getprotocol, _pthread_mutexattr_getpshared, _pthread_mutexattr_getrobust, _pthread_mutexattr_gettype, _pthread_mutexattr_destroy, _pthread_mutexattr_init, _pthread_mutexattr_setprotocol, _pthread_mutexattr_setpshared, _pthread_mutexattr_settype, _putchar, _qsort, _srand, _rand, _remainder, _remove, _remquo, _round, _roundf, _select, __emscripten_timeout, _sinl, _siprintf, _sqrtl, _vsscanf, _statvfs, _strcasecmp, _strerror, _strftime, _strncasecmp, ___floatsitf, ___multf3, ___addtf3, ___extenddftf2, ___getf2, ___subtf3, ___divtf3, ___eqtf2, ___letf2, ___trunctfdf2, _strtold, _strtof_l, _strtod_l, _strtold_l, _strtok, _strtoull_l, _strtoll_l, _swprintf, _tolower, _trunc, _ungetc, _ungetwc, _unlinkat, _usleep, _utimensat, _vasprintf, _wcrtomb, _wcscoll_l, _wcsnrtombs, _wcstof, _wcstod, _wcstold, _wcstoull, _wcstoll, _wcstoul, _wcstol, _wcsxfrm_l, _wctob, _wmemchr, _wmemcmp, _emscripten_get_sbrk_ptr, ___ashlti3, ___lttf2, _setThrew, __emscripten_tempret_set, __emscripten_tempret_get, ___fixtfsi, __emscripten_stack_restore, __emscripten_stack_alloc, _emscripten_stack_get_current, ___cxa_decrement_exception_refcount, ___cxa_increment_exception_refcount, ___cxa_bad_cast, ___cxa_bad_typeid, ___cxa_allocate_exception, ___cxa_free_exception, ___cxa_init_primary_exception, ___cxa_get_exception_ptr, _recvfrom, _sendto, ___stack_pointer, ___memory_base, _LocalBufferBlockPointers, _BufferBlocks, _wal_level, _CurrentMemoryContext, _SnapshotAnyData, _debug_query_string, _maintenance_work_mem, ___table_base, __indirect_function_table, _CritSectionCount, _InterruptPending, _ParallelWorkerNumber, _pg_number_of_ones, _TopMemoryContext, _MainLWLockArray, _CurrentResourceOwner, _MyBackendType, _work_mem, _pg_global_prng_state, _NBuffers, _XactIsoLevel, _MyDatabaseId, _MyDatabaseTableSpace, _TTSOpsBufferHeapTuple, _RecentXmin, _bsysscan, _CheckXidAlive, _TTSOpsHeapTuple, _pgWalUsage, _pgBufferUsage, _error_context_stack, _MyLatch, _SnapshotSelfData, ___THREW__, ___threwValue, _PG_exception_stack, _TTSOpsVirtual, _GUC_check_errdetail_string, _MyProc, _TransamVariables, _TopTransactionContext, _InterruptHoldoffCount, _MyProcPid, _RmgrTable, _process_shared_preload_libraries_in_progress, _wal_segment_size, _XactReadOnly, _XactDeferrable, _TopTransactionResourceOwner, _IsBinaryUpgrade, _arch_module_check_errdetail_string, _stdout, _stdin, _creating_extension, _object_access_hook, _InvalidObjectAddress, _check_function_bodies, _post_parse_analyze_hook, _ScanKeywords, _None_Receiver, _explain_per_plan_hook, _explain_get_index_name_hook, _explain_per_node_hook, _CacheMemoryContext, _SPI_processed, _SPI_tuptable, _TTSOpsMinimalTuple, _check_password_hook, _ConfigReloadPending, _max_parallel_maintenance_workers, _DateStyle, _ExecutorStart_hook, _ExecutorRun_hook, _ExecutorFinish_hook, _ExecutorEnd_hook, _ExecutorCheckPerms_hook, _SPI_result, _stderr, _MyProcPort, _ClientAuthentication_hook, _set_rel_pathlist_hook, _cpu_tuple_cost, _cpu_operator_cost, _seq_page_cost, _enable_seqscan, _join_path_setup_hook, _planner_hook, _planner_setup_hook, _planner_shutdown_hook, _build_simple_rel_hook, _joinrel_setup_hook, _QueryCancelPending, _ShutdownRequestPending, _MyStartTime, _cluster_name, _ProcDiePending, _application_name, _row_security_policy_hook_restrictive, _row_security_policy_hook_permissive, _BufferDescriptors, _shmem_startup_hook, _ProcessUtility_hook, _IntervalStyle, _extra_float_digits, _ScanKeywordCategories, _pg_crc32_table, _shmem_request_hook, _z_errmsg, __length_code, __dist_code, ___heap_base, wasmTable;
  function assignWasmExports(e) {
    _RelationGetNumberOfBlocksInFork = Module._RelationGetNumberOfBlocksInFork = e.RelationGetNumberOfBlocksInFork, _ExtendBufferedRel = Module._ExtendBufferedRel = e.ExtendBufferedRel, _MarkBufferDirty = Module._MarkBufferDirty = e.MarkBufferDirty, _XLogBeginInsert = Module._XLogBeginInsert = e.XLogBeginInsert, _XLogRegisterData = Module._XLogRegisterData = e.XLogRegisterData, _XLogRegisterBuffer = Module._XLogRegisterBuffer = e.XLogRegisterBuffer, _XLogInsert = Module._XLogInsert = e.XLogInsert, _UnlockReleaseBuffer = Module._UnlockReleaseBuffer = e.UnlockReleaseBuffer, _palloc = Module._palloc = e.palloc, _brin_build_desc = Module._brin_build_desc = e.brin_build_desc, _palloc0 = Module._palloc0 = e.palloc0, _EnterParallelMode = Module._EnterParallelMode = e.EnterParallelMode, _CreateParallelContext = Module._CreateParallelContext = e.CreateParallelContext, _GetTransactionSnapshot = Module._GetTransactionSnapshot = e.GetTransactionSnapshot, _RegisterSnapshot = Module._RegisterSnapshot = e.RegisterSnapshot, _table_parallelscan_estimate = Module._table_parallelscan_estimate = e.table_parallelscan_estimate, _add_size = Module._add_size = e.add_size, _tuplesort_estimate_shared = Module._tuplesort_estimate_shared = e.tuplesort_estimate_shared, _mul_size = Module._mul_size = e.mul_size, _strlen = Module._strlen = e.strlen, _InitializeParallelDSM = Module._InitializeParallelDSM = e.InitializeParallelDSM, _UnregisterSnapshot = Module._UnregisterSnapshot = e.UnregisterSnapshot, _DestroyParallelContext = Module._DestroyParallelContext = e.DestroyParallelContext, _ExitParallelMode = Module._ExitParallelMode = e.ExitParallelMode, _shm_toc_allocate = Module._shm_toc_allocate = e.shm_toc_allocate, _pgstat_get_my_query_id = Module._pgstat_get_my_query_id = e.pgstat_get_my_query_id, _ConditionVariableInit = Module._ConditionVariableInit = e.ConditionVariableInit, _table_parallelscan_initialize = Module._table_parallelscan_initialize = e.table_parallelscan_initialize, _tuplesort_initialize_shared = Module._tuplesort_initialize_shared = e.tuplesort_initialize_shared, _shm_toc_insert = Module._shm_toc_insert = e.shm_toc_insert, _LaunchParallelWorkers = Module._LaunchParallelWorkers = e.LaunchParallelWorkers, _WaitForParallelWorkersToAttach = Module._WaitForParallelWorkersToAttach = e.WaitForParallelWorkersToAttach, _s_lock = Module._s_lock = e.s_lock, _ConditionVariableSleep = Module._ConditionVariableSleep = e.ConditionVariableSleep, _ConditionVariableCancelSleep = Module._ConditionVariableCancelSleep = e.ConditionVariableCancelSleep, _tuplesort_performsort = Module._tuplesort_performsort = e.tuplesort_performsort, _AllocSetContextCreateInternal = Module._AllocSetContextCreateInternal = e.AllocSetContextCreateInternal, _tuplesort_end = Module._tuplesort_end = e.tuplesort_end, _MemoryContextReset = Module._MemoryContextReset = e.MemoryContextReset, _brin_deform_tuple = Module._brin_deform_tuple = e.brin_deform_tuple, _pfree = Module._pfree = e.pfree, _MemoryContextDelete = Module._MemoryContextDelete = e.MemoryContextDelete, _errstart_cold = Module._errstart_cold = e.errstart_cold, _errmsg_internal = Module._errmsg_internal = e.errmsg_internal, _errfinish = Module._errfinish = e.errfinish, _log_newpage_buffer = Module._log_newpage_buffer = e.log_newpage_buffer, _ProcessInterrupts = Module._ProcessInterrupts = e.ProcessInterrupts, _errstart = Module._errstart = e.errstart, _errcode = Module._errcode = e.errcode, _errmsg = Module._errmsg = e.errmsg, _UnlockBuffer = Module._UnlockBuffer = e.UnlockBuffer, _ReleaseBuffer = Module._ReleaseBuffer = e.ReleaseBuffer, _IndexGetRelation = Module._IndexGetRelation = e.IndexGetRelation, _table_open = Module._table_open = e.table_open, _block_range_read_stream_cb = Module._block_range_read_stream_cb = e.block_range_read_stream_cb, _read_stream_begin_relation = Module._read_stream_begin_relation = e.read_stream_begin_relation, _read_stream_next_buffer = Module._read_stream_next_buffer = e.read_stream_next_buffer, _read_stream_end = Module._read_stream_end = e.read_stream_end, _FreeSpaceMapVacuum = Module._FreeSpaceMapVacuum = e.FreeSpaceMapVacuum, _table_close = Module._table_close = e.table_close, _build_reloptions = Module._build_reloptions = e.build_reloptions, _RelationGetIndexScan = Module._RelationGetIndexScan = e.RelationGetIndexScan, _pgstat_assoc_relation = Module._pgstat_assoc_relation = e.pgstat_assoc_relation, _palloc0_mul = Module._palloc0_mul = e.palloc0_mul, _index_getprocinfo = Module._index_getprocinfo = e.index_getprocinfo, _fmgr_info_copy = Module._fmgr_info_copy = e.fmgr_info_copy, _FunctionCall4Coll = Module._FunctionCall4Coll = e.FunctionCall4Coll, _palloc_mul = Module._palloc_mul = e.palloc_mul, _FunctionCall1Coll = Module._FunctionCall1Coll = e.FunctionCall1Coll, _brin_free_desc = Module._brin_free_desc = e.brin_free_desc, _WaitForParallelWorkersToFinish = Module._WaitForParallelWorkersToFinish = e.WaitForParallelWorkersToFinish, _InstrAccumParallelQuery = Module._InstrAccumParallelQuery = e.InstrAccumParallelQuery, _PageGetFreeSpace = Module._PageGetFreeSpace = e.PageGetFreeSpace, _BufferGetBlockNumber = Module._BufferGetBlockNumber = e.BufferGetBlockNumber, _RecordPageWithFreeSpace = Module._RecordPageWithFreeSpace = e.RecordPageWithFreeSpace, _BuildIndexInfo = Module._BuildIndexInfo = e.BuildIndexInfo, _DirectFunctionCall2Coll = Module._DirectFunctionCall2Coll = e.DirectFunctionCall2Coll, _RecoveryInProgress = Module._RecoveryInProgress = e.RecoveryInProgress, _GetUserIdAndSecContext = Module._GetUserIdAndSecContext = e.GetUserIdAndSecContext, _SetUserIdAndSecContext = Module._SetUserIdAndSecContext = e.SetUserIdAndSecContext, _NewGUCNestLevel = Module._NewGUCNestLevel = e.NewGUCNestLevel, _RestrictSearchPath = Module._RestrictSearchPath = e.RestrictSearchPath, _index_open = Module._index_open = e.index_open, _object_ownercheck = Module._object_ownercheck = e.object_ownercheck, _aclcheck_error = Module._aclcheck_error = e.aclcheck_error, _AtEOXact_GUC = Module._AtEOXact_GUC = e.AtEOXact_GUC, _index_close = Module._index_close = e.index_close, _errhint = Module._errhint = e.errhint, _GetUserId = Module._GetUserId = e.GetUserId, _ReadBuffer = Module._ReadBuffer = e.ReadBuffer, _LockBufferInternal = Module._LockBufferInternal = e.LockBufferInternal, _shm_toc_lookup = Module._shm_toc_lookup = e.shm_toc_lookup, _pgstat_report_activity = Module._pgstat_report_activity = e.pgstat_report_activity, _pgstat_report_query_id = Module._pgstat_report_query_id = e.pgstat_report_query_id, _tuplesort_attach_shared = Module._tuplesort_attach_shared = e.tuplesort_attach_shared, _InstrStartParallelQuery = Module._InstrStartParallelQuery = e.InstrStartParallelQuery, _InstrEndParallelQuery = Module._InstrEndParallelQuery = e.InstrEndParallelQuery, _table_beginscan_parallel = Module._table_beginscan_parallel = e.table_beginscan_parallel, _ConditionVariableSignal = Module._ConditionVariableSignal = e.ConditionVariableSignal, _datumCopy = Module._datumCopy = e.datumCopy, _lookup_type_cache = Module._lookup_type_cache = e.lookup_type_cache, _get_fn_opclass_options = Module._get_fn_opclass_options = e.get_fn_opclass_options, _log = Module._log = e.log, _pg_detoast_datum = Module._pg_detoast_datum = e.pg_detoast_datum, _index_getprocid = Module._index_getprocid = e.index_getprocid, _errdetail_internal = Module._errdetail_internal = e.errdetail_internal, _pg_popcount_optimized = Module._pg_popcount_optimized = e.pg_popcount_optimized, _init_local_reloptions = Module._init_local_reloptions = e.init_local_reloptions, _initStringInfo = Module._initStringInfo = e.initStringInfo, _appendStringInfoChar = Module._appendStringInfoChar = e.appendStringInfoChar, _appendStringInfo = Module._appendStringInfo = e.appendStringInfo, _FunctionCall2Coll = Module._FunctionCall2Coll = e.FunctionCall2Coll, _SearchSysCache4 = Module._SearchSysCache4 = e.SearchSysCache4, _SysCacheGetAttrNotNull = Module._SysCacheGetAttrNotNull = e.SysCacheGetAttrNotNull, _ReleaseSysCache = Module._ReleaseSysCache = e.ReleaseSysCache, _get_opcode = Module._get_opcode = e.get_opcode, _fmgr_info_cxt = Module._fmgr_info_cxt = e.fmgr_info_cxt, _numeric_is_nan = Module._numeric_is_nan = e.numeric_is_nan, _numeric_float8_no_overflow = Module._numeric_float8_no_overflow = e.numeric_float8_no_overflow, _DirectFunctionCall1Coll = Module._DirectFunctionCall1Coll = e.DirectFunctionCall1Coll, _pg_detoast_datum_packed = Module._pg_detoast_datum_packed = e.pg_detoast_datum_packed, _pg_qsort = Module._pg_qsort = e.pg_qsort, _get_typbyval = Module._get_typbyval = e.get_typbyval, _get_typlen = Module._get_typlen = e.get_typlen, _qsort_arg = Module._qsort_arg = e.qsort_arg, _add_local_int_reloption = Module._add_local_int_reloption = e.add_local_int_reloption, _getTypeOutputInfo = Module._getTypeOutputInfo = e.getTypeOutputInfo, _fmgr_info = Module._fmgr_info = e.fmgr_info, _OutputFunctionCall = Module._OutputFunctionCall = e.OutputFunctionCall, _cstring_to_text_with_len = Module._cstring_to_text_with_len = e.cstring_to_text_with_len, _accumArrayResult = Module._accumArrayResult = e.accumArrayResult, _makeArrayResult = Module._makeArrayResult = e.makeArrayResult, _OidOutputFunctionCall = Module._OidOutputFunctionCall = e.OidOutputFunctionCall, _cstring_to_text = Module._cstring_to_text = e.cstring_to_text, _PageGetExactFreeSpace = Module._PageGetExactFreeSpace = e.PageGetExactFreeSpace, _PageIndexTupleOverwrite = Module._PageIndexTupleOverwrite = e.PageIndexTupleOverwrite, _PageInit = Module._PageInit = e.PageInit, _PageAddItemExtended = Module._PageAddItemExtended = e.PageAddItemExtended, _GetPageWithFreeSpace = Module._GetPageWithFreeSpace = e.GetPageWithFreeSpace, _LockRelationForExtension = Module._LockRelationForExtension = e.LockRelationForExtension, _UnlockRelationForExtension = Module._UnlockRelationForExtension = e.UnlockRelationForExtension, _smgropen = Module._smgropen = e.smgropen, _smgrpin = Module._smgrpin = e.smgrpin, _ItemPointerEquals = Module._ItemPointerEquals = e.ItemPointerEquals, _detoast_external_attr = Module._detoast_external_attr = e.detoast_external_attr, _CreateTemplateTupleDesc = Module._CreateTemplateTupleDesc = e.CreateTemplateTupleDesc, _TupleDescInitEntry = Module._TupleDescInitEntry = e.TupleDescInitEntry, _TupleDescFinalize = Module._TupleDescFinalize = e.TupleDescFinalize, _repalloc = Module._repalloc = e.repalloc, _memcmp = Module._memcmp = e.memcmp, _SearchSysCache1 = Module._SearchSysCache1 = e.SearchSysCache1, _get_opfamily_name = Module._get_opfamily_name = e.get_opfamily_name, _SearchSysCacheList = Module._SearchSysCacheList = e.SearchSysCacheList, _check_amproc_signature = Module._check_amproc_signature = e.check_amproc_signature, _check_amoptsproc_signature = Module._check_amoptsproc_signature = e.check_amoptsproc_signature, _format_procedure = Module._format_procedure = e.format_procedure, _format_operator = Module._format_operator = e.format_operator, _check_amop_signature = Module._check_amop_signature = e.check_amop_signature, _identify_opfamily_groups = Module._identify_opfamily_groups = e.identify_opfamily_groups, _format_type_be = Module._format_type_be = e.format_type_be, _ReleaseCatCacheList = Module._ReleaseCatCacheList = e.ReleaseCatCacheList, _format_type_with_typemod = Module._format_type_with_typemod = e.format_type_with_typemod, _errdetail = Module._errdetail = e.errdetail, _strcmp = Module._strcmp = e.strcmp, _DatumGetEOHP = Module._DatumGetEOHP = e.DatumGetEOHP, _EOH_get_flat_size = Module._EOH_get_flat_size = e.EOH_get_flat_size, _EOH_flatten_into = Module._EOH_flatten_into = e.EOH_flatten_into, _toast_raw_datum_size = Module._toast_raw_datum_size = e.toast_raw_datum_size, _getmissingattr = Module._getmissingattr = e.getmissingattr, _hash_create = Module._hash_create = e.hash_create, _hash_search = Module._hash_search = e.hash_search, _nocachegetattr = Module._nocachegetattr = e.nocachegetattr, _heap_getsysattr = Module._heap_getsysattr = e.heap_getsysattr, _heap_datum_check = Module._heap_datum_check = e.heap_datum_check, _heap_datum_update_type = Module._heap_datum_update_type = e.heap_datum_update_type, _heap_form_tuple = Module._heap_form_tuple = e.heap_form_tuple, _heap_modify_tuple = Module._heap_modify_tuple = e.heap_modify_tuple, _heap_deform_tuple = Module._heap_deform_tuple = e.heap_deform_tuple, _heap_modify_tuple_by_cols = Module._heap_modify_tuple_by_cols = e.heap_modify_tuple_by_cols, _lookup_rowtype_tupdesc = Module._lookup_rowtype_tupdesc = e.lookup_rowtype_tupdesc, _DecrTupleDescRefCount = Module._DecrTupleDescRefCount = e.DecrTupleDescRefCount, _DatumGetHeapTupleHeader = Module._DatumGetHeapTupleHeader = e.DatumGetHeapTupleHeader, _pg_detoast_datum_copy = Module._pg_detoast_datum_copy = e.pg_detoast_datum_copy, _heap_freetuple = Module._heap_freetuple = e.heap_freetuple, _hash_bytes = Module._hash_bytes = e.hash_bytes, _index_form_tuple = Module._index_form_tuple = e.index_form_tuple, _MemoryContextAllocZero = Module._MemoryContextAllocZero = e.MemoryContextAllocZero, _nocache_index_getattr = Module._nocache_index_getattr = e.nocache_index_getattr, _index_deform_tuple = Module._index_deform_tuple = e.index_deform_tuple, _CopyIndexTuple = Module._CopyIndexTuple = e.CopyIndexTuple, _CreateTupleDescTruncatedCopy = Module._CreateTupleDescTruncatedCopy = e.CreateTupleDescTruncatedCopy, _enlargeStringInfo = Module._enlargeStringInfo = e.enlargeStringInfo, _pg_lltoa = Module._pg_lltoa = e.pg_lltoa, _pg_ltoa = Module._pg_ltoa = e.pg_ltoa, _pq_sendbytes = Module._pq_sendbytes = e.pq_sendbytes, _pg_printf = Module._pg_printf = e.pg_printf, _relation_open = Module._relation_open = e.relation_open, _LockRelationOid = Module._LockRelationOid = e.LockRelationOid, _RelationIdGetRelation = Module._RelationIdGetRelation = e.RelationIdGetRelation, _try_relation_open = Module._try_relation_open = e.try_relation_open, _SearchSysCacheExists = Module._SearchSysCacheExists = e.SearchSysCacheExists, _UnlockRelationOid = Module._UnlockRelationOid = e.UnlockRelationOid, _relation_openrv = Module._relation_openrv = e.relation_openrv, _AcceptInvalidationMessages = Module._AcceptInvalidationMessages = e.AcceptInvalidationMessages, _RangeVarGetRelidExtended = Module._RangeVarGetRelidExtended = e.RangeVarGetRelidExtended, _relation_close = Module._relation_close = e.relation_close, _RelationClose = Module._RelationClose = e.RelationClose, _add_reloption_kind = Module._add_reloption_kind = e.add_reloption_kind, _register_reloptions_validator = Module._register_reloptions_validator = e.register_reloptions_validator, _lappend = Module._lappend = e.lappend, _pstrdup = Module._pstrdup = e.pstrdup, _add_int_reloption = Module._add_int_reloption = e.add_int_reloption, _add_real_reloption = Module._add_real_reloption = e.add_real_reloption, _add_enum_reloption = Module._add_enum_reloption = e.add_enum_reloption, _add_string_reloption = Module._add_string_reloption = e.add_string_reloption, _strdup = Module._strdup = e.strdup, _MemoryContextStrdup = Module._MemoryContextStrdup = e.MemoryContextStrdup, _transformRelOptions = Module._transformRelOptions = e.transformRelOptions, _deconstruct_array_builtin = Module._deconstruct_array_builtin = e.deconstruct_array_builtin, _strncmp = Module._strncmp = e.strncmp, _defGetString = Module._defGetString = e.defGetString, _strchr = Module._strchr = e.strchr, _defGetBoolean = Module._defGetBoolean = e.defGetBoolean, _pg_sprintf = Module._pg_sprintf = e.pg_sprintf, _untransformRelOptions = Module._untransformRelOptions = e.untransformRelOptions, _text_to_cstring = Module._text_to_cstring = e.text_to_cstring, _makeString = Module._makeString = e.makeString, _makeDefElem = Module._makeDefElem = e.makeDefElem, ___errno_location = Module.___errno_location = e.__errno_location, _strtoull = Module._strtoull = e.strtoull, _psprintf = Module._psprintf = e.psprintf, _list_make1_impl = Module._list_make1_impl = e.list_make1_impl, _heap_reloptions = Module._heap_reloptions = e.heap_reloptions, _index_reloptions = Module._index_reloptions = e.index_reloptions, _strcpy = Module._strcpy = e.strcpy, _MemoryContextAlloc = Module._MemoryContextAlloc = e.MemoryContextAlloc, _parse_bool = Module._parse_bool = e.parse_bool, _parse_int = Module._parse_int = e.parse_int, _parse_real = Module._parse_real = e.parse_real, _pg_strcasecmp = Module._pg_strcasecmp = e.pg_strcasecmp, _ScanKeyInit = Module._ScanKeyInit = e.ScanKeyInit, _dsm_segment_handle = Module._dsm_segment_handle = e.dsm_segment_handle, _dsm_create = Module._dsm_create = e.dsm_create, _dsm_segment_address = Module._dsm_segment_address = e.dsm_segment_address, _dsa_pin_mapping = Module._dsa_pin_mapping = e.dsa_pin_mapping, _dsm_attach = Module._dsm_attach = e.dsm_attach, _dsm_detach = Module._dsm_detach = e.dsm_detach, _ShmemRequestStructWithOpts = Module._ShmemRequestStructWithOpts = e.ShmemRequestStructWithOpts, _LWLockAcquire = Module._LWLockAcquire = e.LWLockAcquire, _LWLockRelease = Module._LWLockRelease = e.LWLockRelease, _LWLockConditionalAcquire = Module._LWLockConditionalAcquire = e.LWLockConditionalAcquire, _dsa_create_ext = Module._dsa_create_ext = e.dsa_create_ext, _dsa_allocate_extended = Module._dsa_allocate_extended = e.dsa_allocate_extended, _dsa_get_address = Module._dsa_get_address = e.dsa_get_address, _LWLockInitialize = Module._LWLockInitialize = e.LWLockInitialize, _dsa_attach = Module._dsa_attach = e.dsa_attach, _dsa_free = Module._dsa_free = e.dsa_free, _dsa_get_total_size = Module._dsa_get_total_size = e.dsa_get_total_size, _MemoryContextMemAllocated = Module._MemoryContextMemAllocated = e.MemoryContextMemAllocated, _check_stack_depth = Module._check_stack_depth = e.check_stack_depth, _GetCurrentCommandId = Module._GetCurrentCommandId = e.GetCurrentCommandId, _toast_open_indexes = Module._toast_open_indexes = e.toast_open_indexes, _GetNewOidWithIndex = Module._GetNewOidWithIndex = e.GetNewOidWithIndex, _heap_insert = Module._heap_insert = e.heap_insert, _RelationGetIndexList = Module._RelationGetIndexList = e.RelationGetIndexList, _list_free = Module._list_free = e.list_free, _systable_beginscan = Module._systable_beginscan = e.systable_beginscan, _systable_getnext = Module._systable_getnext = e.systable_getnext, _systable_endscan = Module._systable_endscan = e.systable_endscan, _toast_close_indexes = Module._toast_close_indexes = e.toast_close_indexes, _systable_beginscan_ordered = Module._systable_beginscan_ordered = e.systable_beginscan_ordered, _systable_getnext_ordered = Module._systable_getnext_ordered = e.systable_getnext_ordered, _systable_endscan_ordered = Module._systable_endscan_ordered = e.systable_endscan_ordered, _get_toast_snapshot = Module._get_toast_snapshot = e.get_toast_snapshot, _convert_tuples_by_position = Module._convert_tuples_by_position = e.convert_tuples_by_position, _execute_attr_map_tuple = Module._execute_attr_map_tuple = e.execute_attr_map_tuple, _ExecStoreVirtualTuple = Module._ExecStoreVirtualTuple = e.ExecStoreVirtualTuple, _bms_is_member = Module._bms_is_member = e.bms_is_member, _bms_add_member = Module._bms_add_member = e.bms_add_member, _free_conversion_map = Module._free_conversion_map = e.free_conversion_map, _CreateTupleDescCopy = Module._CreateTupleDescCopy = e.CreateTupleDescCopy, _FreeTupleDesc = Module._FreeTupleDesc = e.FreeTupleDesc, _ResourceOwnerEnlarge = Module._ResourceOwnerEnlarge = e.ResourceOwnerEnlarge, _ResourceOwnerRemember = Module._ResourceOwnerRemember = e.ResourceOwnerRemember, _ResourceOwnerForget = Module._ResourceOwnerForget = e.ResourceOwnerForget, _datumIsEqual = Module._datumIsEqual = e.datumIsEqual, _equalRowTypes = Module._equalRowTypes = e.equalRowTypes, _hashRowType = Module._hashRowType = e.hashRowType, _namestrcpy = Module._namestrcpy = e.namestrcpy, _TupleDescInitEntryCollation = Module._TupleDescInitEntryCollation = e.TupleDescInitEntryCollation, _BuildDescFromLists = Module._BuildDescFromLists = e.BuildDescFromLists, _stringToNode = Module._stringToNode = e.stringToNode, _get_typlenbyvalalign = Module._get_typlenbyvalalign = e.get_typlenbyvalalign, _deconstruct_array = Module._deconstruct_array = e.deconstruct_array, _repalloc_huge = Module._repalloc_huge = e.repalloc_huge, _GinDataLeafPageGetItems = Module._GinDataLeafPageGetItems = e.GinDataLeafPageGetItems, _tbm_add_tuples = Module._tbm_add_tuples = e.tbm_add_tuples, _ginPostingListDecode = Module._ginPostingListDecode = e.ginPostingListDecode, _ItemPointerCompare = Module._ItemPointerCompare = e.ItemPointerCompare, _gintuple_get_attrnum = Module._gintuple_get_attrnum = e.gintuple_get_attrnum, _gintuple_get_key = Module._gintuple_get_key = e.gintuple_get_key, _LockPage = Module._LockPage = e.LockPage, _UnlockPage = Module._UnlockPage = e.UnlockPage, _vacuum_delay_point = Module._vacuum_delay_point = e.vacuum_delay_point, _RecordFreeIndexPage = Module._RecordFreeIndexPage = e.RecordFreeIndexPage, _IndexFreeSpaceMapVacuum = Module._IndexFreeSpaceMapVacuum = e.IndexFreeSpaceMapVacuum, _repalloc_mul = Module._repalloc_mul = e.repalloc_mul, _initGinState = Module._initGinState = e.initGinState, _pg_prng_double = Module._pg_prng_double = e.pg_prng_double, _pgstat_progress_update_param = Module._pgstat_progress_update_param = e.pgstat_progress_update_param, _log_newpage_range = Module._log_newpage_range = e.log_newpage_range, _GetFreeIndexPage = Module._GetFreeIndexPage = e.GetFreeIndexPage, _ConditionalLockBuffer = Module._ConditionalLockBuffer = e.ConditionalLockBuffer, _ReadBufferExtended = Module._ReadBufferExtended = e.ReadBufferExtended, _LockBufferForCleanup = Module._LockBufferForCleanup = e.LockBufferForCleanup, _ReadNextFullTransactionId = Module._ReadNextFullTransactionId = e.ReadNextFullTransactionId, _PageIndexMultiDelete = Module._PageIndexMultiDelete = e.PageIndexMultiDelete, _list_delete_first = Module._list_delete_first = e.list_delete_first, _lcons = Module._lcons = e.lcons, _pow = Module._pow = e.pow, _smgrnblocks = Module._smgrnblocks = e.smgrnblocks, _list_free_deep = Module._list_free_deep = e.list_free_deep, _BufFileCreateTemp = Module._BufFileCreateTemp = e.BufFileCreateTemp, _BufFileWrite = Module._BufFileWrite = e.BufFileWrite, _BufFileReadExact = Module._BufFileReadExact = e.BufFileReadExact, _BufFileClose = Module._BufFileClose = e.BufFileClose, _pairingheap_remove_first = Module._pairingheap_remove_first = e.pairingheap_remove_first, _pairingheap_add = Module._pairingheap_add = e.pairingheap_add, _float8_cmp_internal = Module._float8_cmp_internal = e.float8_cmp_internal, _float_overflow_error = Module._float_overflow_error = e.float_overflow_error, _float_underflow_error = Module._float_underflow_error = e.float_underflow_error, _DirectFunctionCall5Coll = Module._DirectFunctionCall5Coll = e.DirectFunctionCall5Coll, _pairingheap_allocate = Module._pairingheap_allocate = e.pairingheap_allocate, _get_func_rettype = Module._get_func_rettype = e.get_func_rettype, _OidFunctionCall1Coll = Module._OidFunctionCall1Coll = e.OidFunctionCall1Coll, _GenerationContextCreate = Module._GenerationContextCreate = e.GenerationContextCreate, _opfamily_can_sort_type = Module._opfamily_can_sort_type = e.opfamily_can_sort_type, _estimate_rel_size = Module._estimate_rel_size = e.estimate_rel_size, __hash_spareindex = Module.__hash_spareindex = e._hash_spareindex, __hash_getbuf = Module.__hash_getbuf = e._hash_getbuf, __hash_relbuf = Module.__hash_relbuf = e._hash_relbuf, __hash_get_indextuple_hashkey = Module.__hash_get_indextuple_hashkey = e._hash_get_indextuple_hashkey, _hashcharextended = Module._hashcharextended = e.hashcharextended, _hashint8 = Module._hashint8 = e.hashint8, _hashint8extended = Module._hashint8extended = e.hashint8extended, _hash_bytes_extended = Module._hash_bytes_extended = e.hash_bytes_extended, _hashfloat8 = Module._hashfloat8 = e.hashfloat8, _hashfloat8extended = Module._hashfloat8extended = e.hashfloat8extended, __hash_ovflblkno_to_bitno = Module.__hash_ovflblkno_to_bitno = e._hash_ovflblkno_to_bitno, __hash_get_totalbuckets = Module.__hash_get_totalbuckets = e._hash_get_totalbuckets, _hash_destroy = Module._hash_destroy = e.hash_destroy, _list_append_unique_oid = Module._list_append_unique_oid = e.list_append_unique_oid, _list_member_oid = Module._list_member_oid = e.list_member_oid, _CommandCounterIncrement = Module._CommandCounterIncrement = e.CommandCounterIncrement, _get_opclass_input_type = Module._get_opclass_input_type = e.get_opclass_input_type, _list_concat_copy = Module._list_concat_copy = e.list_concat_copy, _GetAccessStrategy = Module._GetAccessStrategy = e.GetAccessStrategy, _FreeAccessStrategy = Module._FreeAccessStrategy = e.FreeAccessStrategy, _heap_getnext = Module._heap_getnext = e.heap_getnext, _HeapTupleSatisfiesVisibility = Module._HeapTupleSatisfiesVisibility = e.HeapTupleSatisfiesVisibility, _ExecStoreBufferHeapTuple = Module._ExecStoreBufferHeapTuple = e.ExecStoreBufferHeapTuple, _heap_fetch = Module._heap_fetch = e.heap_fetch, _HeapTupleSatisfiesVacuum = Module._HeapTupleSatisfiesVacuum = e.HeapTupleSatisfiesVacuum, _GetMultiXactIdMembers = Module._GetMultiXactIdMembers = e.GetMultiXactIdMembers, _GetBulkInsertState = Module._GetBulkInsertState = e.GetBulkInsertState, _FreeBulkInsertState = Module._FreeBulkInsertState = e.FreeBulkInsertState, _visibilitymap_clear = Module._visibilitymap_clear = e.visibilitymap_clear, _pgstat_count_heap_insert = Module._pgstat_count_heap_insert = e.pgstat_count_heap_insert, _heap_multi_insert = Module._heap_multi_insert = e.heap_multi_insert, _ExecFetchSlotHeapTuple = Module._ExecFetchSlotHeapTuple = e.ExecFetchSlotHeapTuple, _heap_delete = Module._heap_delete = e.heap_delete, _IsInParallelMode = Module._IsInParallelMode = e.IsInParallelMode, _visibilitymap_pin = Module._visibilitymap_pin = e.visibilitymap_pin, _HeapTupleSatisfiesUpdate = Module._HeapTupleSatisfiesUpdate = e.HeapTupleSatisfiesUpdate, _TransactionIdIsCurrentTransactionId = Module._TransactionIdIsCurrentTransactionId = e.TransactionIdIsCurrentTransactionId, _TransactionIdDidCommit = Module._TransactionIdDidCommit = e.TransactionIdDidCommit, _UnlockTuple = Module._UnlockTuple = e.UnlockTuple, _TransactionIdIsInProgress = Module._TransactionIdIsInProgress = e.TransactionIdIsInProgress, _bms_free = Module._bms_free = e.bms_free, _bms_add_members = Module._bms_add_members = e.bms_add_members, _bms_next_member = Module._bms_next_member = e.bms_next_member, _bms_overlap = Module._bms_overlap = e.bms_overlap, _HeapTupleGetUpdateXid = Module._HeapTupleGetUpdateXid = e.HeapTupleGetUpdateXid, _heap_lock_tuple = Module._heap_lock_tuple = e.heap_lock_tuple, _heap_tuple_needs_eventual_freeze = Module._heap_tuple_needs_eventual_freeze = e.heap_tuple_needs_eventual_freeze, _PrefetchBuffer = Module._PrefetchBuffer = e.PrefetchBuffer, _RelationTruncate = Module._RelationTruncate = e.RelationTruncate, _FlushRelationBuffers = Module._FlushRelationBuffers = e.FlushRelationBuffers, _smgrexists = Module._smgrexists = e.smgrexists, _index_beginscan = Module._index_beginscan = e.index_beginscan, _index_rescan = Module._index_rescan = e.index_rescan, _table_slot_create = Module._table_slot_create = e.table_slot_create, _index_getnext_slot = Module._index_getnext_slot = e.index_getnext_slot, _index_endscan = Module._index_endscan = e.index_endscan, _ExecDropSingleTupleTableSlot = Module._ExecDropSingleTupleTableSlot = e.ExecDropSingleTupleTableSlot, _CreateExecutorState = Module._CreateExecutorState = e.CreateExecutorState, _MakePerTupleExprContext = Module._MakePerTupleExprContext = e.MakePerTupleExprContext, _ExecPrepareQual = Module._ExecPrepareQual = e.ExecPrepareQual, _GetOldestNonRemovableTransactionId = Module._GetOldestNonRemovableTransactionId = e.GetOldestNonRemovableTransactionId, _FormIndexDatum = Module._FormIndexDatum = e.FormIndexDatum, _FreeExecutorState = Module._FreeExecutorState = e.FreeExecutorState, _MakeSingleTupleTableSlot = Module._MakeSingleTupleTableSlot = e.MakeSingleTupleTableSlot, _tuplesort_getdatum = Module._tuplesort_getdatum = e.tuplesort_getdatum, _ExecStoreHeapTuple = Module._ExecStoreHeapTuple = e.ExecStoreHeapTuple, _XidInMVCCSnapshot = Module._XidInMVCCSnapshot = e.XidInMVCCSnapshot, _bsearch = Module._bsearch = e.bsearch, _XLogRecGetBlockTagExtended = Module._XLogRecGetBlockTagExtended = e.XLogRecGetBlockTagExtended, _visibilitymap_get_status = Module._visibilitymap_get_status = e.visibilitymap_get_status, _set_errcontext_domain = Module._set_errcontext_domain = e.set_errcontext_domain, _errcontext_msg = Module._errcontext_msg = e.errcontext_msg, _hash_seq_init = Module._hash_seq_init = e.hash_seq_init, _hash_seq_search = Module._hash_seq_search = e.hash_seq_search, _errcode_for_file_access = Module._errcode_for_file_access = e.errcode_for_file_access, _pg_snprintf = Module._pg_snprintf = e.pg_snprintf, _OpenTransientFile = Module._OpenTransientFile = e.OpenTransientFile, _ftruncate = Module._ftruncate = e.ftruncate, _pwrite = Module._pwrite = e.pwrite, _CloseTransientFile = Module._CloseTransientFile = e.CloseTransientFile, _sscanf = Module._sscanf = e.sscanf, _unlink = Module._unlink = e.unlink, _fsync_fname = Module._fsync_fname = e.fsync_fname, _GetCurrentTimestamp = Module._GetCurrentTimestamp = e.GetCurrentTimestamp, _get_database_name = Module._get_database_name = e.get_database_name, _get_namespace_name = Module._get_namespace_name = e.get_namespace_name, _visibilitymap_count = Module._visibilitymap_count = e.visibilitymap_count, _pg_prng_uint32 = Module._pg_prng_uint32 = e.pg_prng_uint32, _GetRecordedFreeSpace = Module._GetRecordedFreeSpace = e.GetRecordedFreeSpace, _vac_estimate_reltuples = Module._vac_estimate_reltuples = e.vac_estimate_reltuples, _WaitLatch = Module._WaitLatch = e.WaitLatch, _ResetLatch = Module._ResetLatch = e.ResetLatch, _clock_gettime = Module._clock_gettime = e.clock_gettime, _WalUsageAccumDiff = Module._WalUsageAccumDiff = e.WalUsageAccumDiff, _BufferUsageAccumDiff = Module._BufferUsageAccumDiff = e.BufferUsageAccumDiff, _appendStringInfoString = Module._appendStringInfoString = e.appendStringInfoString, _visibilitymap_prepare_truncate = Module._visibilitymap_prepare_truncate = e.visibilitymap_prepare_truncate, _GetIndexAmRoutine = Module._GetIndexAmRoutine = e.GetIndexAmRoutine, _check_enable_rls = Module._check_enable_rls = e.check_enable_rls, _pg_class_aclcheck = Module._pg_class_aclcheck = e.pg_class_aclcheck, _pg_attribute_aclcheck = Module._pg_attribute_aclcheck = e.pg_attribute_aclcheck, _try_index_open = Module._try_index_open = e.try_index_open, _btboolcmp = Module._btboolcmp = e.btboolcmp, _btint2cmp = Module._btint2cmp = e.btint2cmp, _btint4cmp = Module._btint4cmp = e.btint4cmp, _btint8cmp = Module._btint8cmp = e.btint8cmp, _btint48cmp = Module._btint48cmp = e.btint48cmp, _btint84cmp = Module._btint84cmp = e.btint84cmp, _btint24cmp = Module._btint24cmp = e.btint24cmp, _btint42cmp = Module._btint42cmp = e.btint42cmp, _btint28cmp = Module._btint28cmp = e.btint28cmp, _btint82cmp = Module._btint82cmp = e.btint82cmp, _btoidcmp = Module._btoidcmp = e.btoidcmp, _btcharcmp = Module._btcharcmp = e.btcharcmp, __bt_form_posting = Module.__bt_form_posting = e._bt_form_posting, __bt_mkscankey = Module.__bt_mkscankey = e._bt_mkscankey, __bt_checkpage = Module.__bt_checkpage = e._bt_checkpage, __bt_compare = Module.__bt_compare = e._bt_compare, __bt_relbuf = Module.__bt_relbuf = e._bt_relbuf, __bt_search = Module.__bt_search = e._bt_search, __bt_binsrch_insert = Module.__bt_binsrch_insert = e._bt_binsrch_insert, __bt_metaversion = Module.__bt_metaversion = e._bt_metaversion, _get_opfamily_member = Module._get_opfamily_member = e.get_opfamily_member, _OidFunctionCall2Coll = Module._OidFunctionCall2Coll = e.OidFunctionCall2Coll, __bt_allequalimage = Module.__bt_allequalimage = e._bt_allequalimage, ___wasm_setjmp_test = Module.___wasm_setjmp_test = e.__wasm_setjmp_test, _before_shmem_exit = Module._before_shmem_exit = e.before_shmem_exit, ___wasm_setjmp = Module.___wasm_setjmp = e.__wasm_setjmp, _cancel_before_shmem_exit = Module._cancel_before_shmem_exit = e.cancel_before_shmem_exit, _pg_re_throw = Module._pg_re_throw = e.pg_re_throw, _emscripten_longjmp = Module._emscripten_longjmp = e.emscripten_longjmp, _ConditionVariableBroadcast = Module._ConditionVariableBroadcast = e.ConditionVariableBroadcast, _time = Module._time = e.time, _datum_image_eq = Module._datum_image_eq = e.datum_image_eq, __bt_check_natts = Module.__bt_check_natts = e._bt_check_natts, _strlcpy = Module._strlcpy = e.strlcpy, _strncpy = Module._strncpy = e.strncpy, _timestamptz_to_str = Module._timestamptz_to_str = e.timestamptz_to_str, _XLogRecGetBlockRefInfo = Module._XLogRecGetBlockRefInfo = e.XLogRecGetBlockRefInfo, _hypot = Module._hypot = e.hypot, _varstr_cmp = Module._varstr_cmp = e.varstr_cmp, _get_atttype = Module._get_atttype = e.get_atttype, _getBaseType = Module._getBaseType = e.getBaseType, _exprType = Module._exprType = e.exprType, _GetActiveSnapshot = Module._GetActiveSnapshot = e.GetActiveSnapshot, _errdetail_relkind_not_supported = Module._errdetail_relkind_not_supported = e.errdetail_relkind_not_supported, _table_slot_callbacks = Module._table_slot_callbacks = e.table_slot_callbacks, _clamp_row_est = Module._clamp_row_est = e.clamp_row_est, _pre_format_elog_string = Module._pre_format_elog_string = e.pre_format_elog_string, _format_elog_string = Module._format_elog_string = e.format_elog_string, _IsTransactionState = Module._IsTransactionState = e.IsTransactionState, _estimate_expression_value = Module._estimate_expression_value = e.estimate_expression_value, _GetTsmRoutine = Module._GetTsmRoutine = e.GetTsmRoutine, _SetConfigOption = Module._SetConfigOption = e.SetConfigOption, _XLogFlush = Module._XLogFlush = e.XLogFlush, _get_call_result_type = Module._get_call_result_type = e.get_call_result_type, _HeapTupleHeaderGetDatum = Module._HeapTupleHeaderGetDatum = e.HeapTupleHeaderGetDatum, _GenericXLogStart = Module._GenericXLogStart = e.GenericXLogStart, _GenericXLogRegisterBuffer = Module._GenericXLogRegisterBuffer = e.GenericXLogRegisterBuffer, _GenericXLogFinish = Module._GenericXLogFinish = e.GenericXLogFinish, _GenericXLogAbort = Module._GenericXLogAbort = e.GenericXLogAbort, _errmsg_plural = Module._errmsg_plural = e.errmsg_plural, _ReadNextMultiXactId = Module._ReadNextMultiXactId = e.ReadNextMultiXactId, _ReadMultiXactIdRange = Module._ReadMultiXactIdRange = e.ReadMultiXactIdRange, _GetCurrentSubTransactionId = Module._GetCurrentSubTransactionId = e.GetCurrentSubTransactionId, _GetSessionUserId = Module._GetSessionUserId = e.GetSessionUserId, _WaitForBackgroundWorkerShutdown = Module._WaitForBackgroundWorkerShutdown = e.WaitForBackgroundWorkerShutdown, _RegisterDynamicBackgroundWorker = Module._RegisterDynamicBackgroundWorker = e.RegisterDynamicBackgroundWorker, _appendBinaryStringInfo = Module._appendBinaryStringInfo = e.appendBinaryStringInfo, _pq_getmsgbyte = Module._pq_getmsgbyte = e.pq_getmsgbyte, _ThrowErrorData = Module._ThrowErrorData = e.ThrowErrorData, _pq_getmsgint = Module._pq_getmsgint = e.pq_getmsgint, _pq_getmsgint64 = Module._pq_getmsgint64 = e.pq_getmsgint64, _BackgroundWorkerUnblockSignals = Module._BackgroundWorkerUnblockSignals = e.BackgroundWorkerUnblockSignals, _load_external_function = Module._load_external_function = e.load_external_function, _BackgroundWorkerInitializeConnectionByOid = Module._BackgroundWorkerInitializeConnectionByOid = e.BackgroundWorkerInitializeConnectionByOid, _GetDatabaseEncoding = Module._GetDatabaseEncoding = e.GetDatabaseEncoding, _StartTransactionCommand = Module._StartTransactionCommand = e.StartTransactionCommand, _CommitTransactionCommand = Module._CommitTransactionCommand = e.CommitTransactionCommand, _PushActiveSnapshot = Module._PushActiveSnapshot = e.PushActiveSnapshot, _PopActiveSnapshot = Module._PopActiveSnapshot = e.PopActiveSnapshot, _RmgrNotFound = Module._RmgrNotFound = e.RmgrNotFound, _InitMaterializedSRF = Module._InitMaterializedSRF = e.InitMaterializedSRF, _tuplestore_putvalues = Module._tuplestore_putvalues = e.tuplestore_putvalues, _LWLockNewTrancheId = Module._LWLockNewTrancheId = e.LWLockNewTrancheId, _pread = Module._pread = e.pread, _lseek = Module._lseek = e.lseek, _strspn = Module._strspn = e.strspn, _strtoll = Module._strtoll = e.strtoll, _AllocateFile = Module._AllocateFile = e.AllocateFile, _fgets = Module._fgets = e.fgets, _ferror = Module._ferror = e.ferror, _FreeFile = Module._FreeFile = e.FreeFile, _getpid = Module._getpid = e.getpid, _read = Module._read = e.read, _write = Module._write = e.write, _durable_rename = Module._durable_rename = e.durable_rename, _init_MultiFuncCall = Module._init_MultiFuncCall = e.init_MultiFuncCall, _BlessTupleDesc = Module._BlessTupleDesc = e.BlessTupleDesc, _per_MultiFuncCall = Module._per_MultiFuncCall = e.per_MultiFuncCall, _end_MultiFuncCall = Module._end_MultiFuncCall = e.end_MultiFuncCall, _fstat = Module._fstat = e.fstat, _superuser_arg = Module._superuser_arg = e.superuser_arg, _wal_segment_close = Module._wal_segment_close = e.wal_segment_close, _wal_segment_open = Module._wal_segment_open = e.wal_segment_open, _XLogReaderAllocate = Module._XLogReaderAllocate = e.XLogReaderAllocate, _XLogReadRecord = Module._XLogReadRecord = e.XLogReadRecord, _XLogReaderFree = Module._XLogReaderFree = e.XLogReaderFree, _rename = Module._rename = e.rename, _access = Module._access = e.access, _IsAbortedTransactionBlockState = Module._IsAbortedTransactionBlockState = e.IsAbortedTransactionBlockState, _GetTopFullTransactionId = Module._GetTopFullTransactionId = e.GetTopFullTransactionId, _GetCurrentFullTransactionId = Module._GetCurrentFullTransactionId = e.GetCurrentFullTransactionId, _GetCurrentTransactionNestLevel = Module._GetCurrentTransactionNestLevel = e.GetCurrentTransactionNestLevel, _GetTopReadOnlyTransactionNestLevel = Module._GetTopReadOnlyTransactionNestLevel = e.GetTopReadOnlyTransactionNestLevel, _ResourceOwnerCreate = Module._ResourceOwnerCreate = e.ResourceOwnerCreate, _message_level_is_interesting = Module._message_level_is_interesting = e.message_level_is_interesting, _AbortCurrentTransaction = Module._AbortCurrentTransaction = e.AbortCurrentTransaction, _PreventInTransactionBlock = Module._PreventInTransactionBlock = e.PreventInTransactionBlock, _IsTransactionBlock = Module._IsTransactionBlock = e.IsTransactionBlock, _RegisterXactCallback = Module._RegisterXactCallback = e.RegisterXactCallback, _UnregisterXactCallback = Module._UnregisterXactCallback = e.UnregisterXactCallback, _RegisterSubXactCallback = Module._RegisterSubXactCallback = e.RegisterSubXactCallback, _BeginInternalSubTransaction = Module._BeginInternalSubTransaction = e.BeginInternalSubTransaction, _ReleaseCurrentSubTransaction = Module._ReleaseCurrentSubTransaction = e.ReleaseCurrentSubTransaction, _ResourceOwnerDelete = Module._ResourceOwnerDelete = e.ResourceOwnerDelete, _RollbackAndReleaseCurrentSubTransaction = Module._RollbackAndReleaseCurrentSubTransaction = e.RollbackAndReleaseCurrentSubTransaction, _pg_usleep = Module._pg_usleep = e.pg_usleep, _close = Module._close = e.close, _ReleaseExternalFD = Module._ReleaseExternalFD = e.ReleaseExternalFD, _GetDefaultCharSignedness = Module._GetDefaultCharSignedness = e.GetDefaultCharSignedness, _SplitIdentifierString = Module._SplitIdentifierString = e.SplitIdentifierString, _guc_malloc = Module._guc_malloc = e.guc_malloc, _find_option = Module._find_option = e.find_option, _gettimeofday = Module._gettimeofday = e.gettimeofday, _pg_strong_random = Module._pg_strong_random = e.pg_strong_random, _stat = Module._stat = e.stat, _GetFlushRecPtr = Module._GetFlushRecPtr = e.GetFlushRecPtr, _GetXLogReplayRecPtr = Module._GetXLogReplayRecPtr = e.GetXLogReplayRecPtr, _TimestampDifferenceMilliseconds = Module._TimestampDifferenceMilliseconds = e.TimestampDifferenceMilliseconds, _strtoul = Module._strtoul = e.strtoul, _readlink = Module._readlink = e.readlink, _pg_fprintf = Module._pg_fprintf = e.pg_fprintf, _fflush = Module._fflush = e.fflush, _pgl_system = Module._pgl_system = e.pgl_system, _wait_result_to_str = Module._wait_result_to_str = e.wait_result_to_str, _replace_percent_placeholders = Module._replace_percent_placeholders = e.replace_percent_placeholders, _makeStringInfo = Module._makeStringInfo = e.makeStringInfo, _numeric_in = Module._numeric_in = e.numeric_in, _DirectFunctionCall3Coll = Module._DirectFunctionCall3Coll = e.DirectFunctionCall3Coll, _has_privs_of_role = Module._has_privs_of_role = e.has_privs_of_role, _palloc_extended = Module._palloc_extended = e.palloc_extended, _pg_vsnprintf = Module._pg_vsnprintf = e.pg_vsnprintf, _XLogFindNextRecord = Module._XLogFindNextRecord = e.XLogFindNextRecord, _RestoreBlockImage = Module._RestoreBlockImage = e.RestoreBlockImage, _timestamptz_in = Module._timestamptz_in = e.timestamptz_in, _fscanf = Module._fscanf = e.fscanf, _symlink = Module._symlink = e.symlink, _ConditionVariableTimedSleep = Module._ConditionVariableTimedSleep = e.ConditionVariableTimedSleep, _GUC_check_errcode = Module._GUC_check_errcode = e.GUC_check_errcode, _ParseDateTime = Module._ParseDateTime = e.ParseDateTime, _DecodeDateTime = Module._DecodeDateTime = e.DecodeDateTime, _tm2timestamp = Module._tm2timestamp = e.tm2timestamp, _XLogRecStoreStats = Module._XLogRecStoreStats = e.XLogRecStoreStats, _hash_get_num_entries = Module._hash_get_num_entries = e.hash_get_num_entries, _read_local_xlog_page_no_wait = Module._read_local_xlog_page_no_wait = e.read_local_xlog_page_no_wait, _pairingheap_first = Module._pairingheap_first = e.pairingheap_first, _on_shmem_exit = Module._on_shmem_exit = e.on_shmem_exit, _escape_json_with_len = Module._escape_json_with_len = e.escape_json_with_len, _BufFileSeek = Module._BufFileSeek = e.BufFileSeek, _list_sort = Module._list_sort = e.list_sort, _lstat = Module._lstat = e.lstat, _pgl_geteuid = Module._pgl_geteuid = e.pgl_geteuid, _getegid = Module._getegid = e.getegid, _pg_checksum_page = Module._pg_checksum_page = e.pg_checksum_page, _CreateDestReceiver = Module._CreateDestReceiver = e.CreateDestReceiver, _bbsink_forward_end_archive = Module._bbsink_forward_end_archive = e.bbsink_forward_end_archive, _bbsink_forward_begin_manifest = Module._bbsink_forward_begin_manifest = e.bbsink_forward_begin_manifest, _bbsink_forward_end_manifest = Module._bbsink_forward_end_manifest = e.bbsink_forward_end_manifest, _bbsink_forward_end_backup = Module._bbsink_forward_end_backup = e.bbsink_forward_end_backup, _MemoryContextAllocExtended = Module._MemoryContextAllocExtended = e.MemoryContextAllocExtended, _appendStringInfoVA = Module._appendStringInfoVA = e.appendStringInfoVA, _list_concat = Module._list_concat = e.list_concat, _strrchr = Module._strrchr = e.strrchr, _bbsink_forward_begin_backup = Module._bbsink_forward_begin_backup = e.bbsink_forward_begin_backup, _bbsink_forward_archive_contents = Module._bbsink_forward_archive_contents = e.bbsink_forward_archive_contents, _bbsink_forward_cleanup = Module._bbsink_forward_cleanup = e.bbsink_forward_cleanup, _bbsink_forward_begin_archive = Module._bbsink_forward_begin_archive = e.bbsink_forward_begin_archive, _bbsink_forward_manifest_contents = Module._bbsink_forward_manifest_contents = e.bbsink_forward_manifest_contents, _BaseBackupAddTarget = Module._BaseBackupAddTarget = e.BaseBackupAddTarget, _list_copy = Module._list_copy = e.list_copy, _tuplestore_puttuple = Module._tuplestore_puttuple = e.tuplestore_puttuple, _isatty = Module._isatty = e.isatty, _makeRangeVar = Module._makeRangeVar = e.makeRangeVar, _DefineIndex = Module._DefineIndex = e.DefineIndex, _getc = Module._getc = e.getc, _fread = Module._fread = e.fread, _clearerr = Module._clearerr = e.clearerr, _pqsignal_be = Module._pqsignal_be = e.pqsignal_be, _OidInputFunctionCall = Module._OidInputFunctionCall = e.OidInputFunctionCall, _makeConst = Module._makeConst = e.makeConst, _nodeToString = Module._nodeToString = e.nodeToString, _copyObjectImpl = Module._copyObjectImpl = e.copyObjectImpl, _lappend_oid = Module._lappend_oid = e.lappend_oid, _get_object_address = Module._get_object_address = e.get_object_address, _makeTypeNameFromNameList = Module._makeTypeNameFromNameList = e.makeTypeNameFromNameList, _get_rolespec_oid = Module._get_rolespec_oid = e.get_rolespec_oid, _SearchSysCacheLocked1 = Module._SearchSysCacheLocked1 = e.SearchSysCacheLocked1, _SearchSysCache2 = Module._SearchSysCache2 = e.SearchSysCache2, _SysCacheGetAttr = Module._SysCacheGetAttr = e.SysCacheGetAttr, _CatalogTupleUpdate = Module._CatalogTupleUpdate = e.CatalogTupleUpdate, _get_attnum = Module._get_attnum = e.get_attnum, _get_rel_name = Module._get_rel_name = e.get_rel_name, _CatalogTupleDelete = Module._CatalogTupleDelete = e.CatalogTupleDelete, _get_namespace_oid = Module._get_namespace_oid = e.get_namespace_oid, _SearchSysCache3 = Module._SearchSysCache3 = e.SearchSysCache3, _performDeletion = Module._performDeletion = e.performDeletion, _CatalogTupleInsert = Module._CatalogTupleInsert = e.CatalogTupleInsert, _recordDependencyOn = Module._recordDependencyOn = e.recordDependencyOn, _RunObjectPostAlterHook = Module._RunObjectPostAlterHook = e.RunObjectPostAlterHook, _aclcheck_error_col = Module._aclcheck_error_col = e.aclcheck_error_col, _get_element_type = Module._get_element_type = e.get_element_type, _object_aclcheck = Module._object_aclcheck = e.object_aclcheck, _isTempNamespace = Module._isTempNamespace = e.isTempNamespace, _pg_attribute_aclcheck_all = Module._pg_attribute_aclcheck_all = e.pg_attribute_aclcheck_all, _IsToastNamespace = Module._IsToastNamespace = e.IsToastNamespace, _IsCatalogNamespace = Module._IsCatalogNamespace = e.IsCatalogNamespace, _superuser = Module._superuser = e.superuser, _SearchSysCacheAttName = Module._SearchSysCacheAttName = e.SearchSysCacheAttName, _LockDatabaseObject = Module._LockDatabaseObject = e.LockDatabaseObject, _new_object_addresses = Module._new_object_addresses = e.new_object_addresses, _UnlockDatabaseObject = Module._UnlockDatabaseObject = e.UnlockDatabaseObject, _free_object_addresses = Module._free_object_addresses = e.free_object_addresses, _performMultipleDeletions = Module._performMultipleDeletions = e.performMultipleDeletions, _recordDependencyOnExpr = Module._recordDependencyOnExpr = e.recordDependencyOnExpr, _get_typ_typrelid = Module._get_typ_typrelid = e.get_typ_typrelid, _query_tree_walker_impl = Module._query_tree_walker_impl = e.query_tree_walker_impl, _expression_tree_walker_impl = Module._expression_tree_walker_impl = e.expression_tree_walker_impl, _add_exact_object_address = Module._add_exact_object_address = e.add_exact_object_address, _isAnyTempNamespace = Module._isAnyTempNamespace = e.isAnyTempNamespace, _get_rel_relkind = Module._get_rel_relkind = e.get_rel_relkind, _SystemAttributeDefinition = Module._SystemAttributeDefinition = e.SystemAttributeDefinition, _get_typtype = Module._get_typtype = e.get_typtype, _list_delete_last = Module._list_delete_last = e.list_delete_last, _type_is_collatable = Module._type_is_collatable = e.type_is_collatable, _CatalogOpenIndexes = Module._CatalogOpenIndexes = e.CatalogOpenIndexes, _CatalogCloseIndexes = Module._CatalogCloseIndexes = e.CatalogCloseIndexes, _get_relname_relid = Module._get_relname_relid = e.get_relname_relid, _GetSysCacheOid = Module._GetSysCacheOid = e.GetSysCacheOid, _SearchSysCacheCopy = Module._SearchSysCacheCopy = e.SearchSysCacheCopy, _CheckTableNotInUse = Module._CheckTableNotInUse = e.CheckTableNotInUse, _RelationForgetRelation = Module._RelationForgetRelation = e.RelationForgetRelation, _CacheInvalidateRelcacheByRelid = Module._CacheInvalidateRelcacheByRelid = e.CacheInvalidateRelcacheByRelid, _construct_array = Module._construct_array = e.construct_array, _make_parsestate = Module._make_parsestate = e.make_parsestate, _addRangeTableEntryForRelation = Module._addRangeTableEntryForRelation = e.addRangeTableEntryForRelation, _addNSItemToQuery = Module._addNSItemToQuery = e.addNSItemToQuery, _transformExpr = Module._transformExpr = e.transformExpr, _coerce_to_boolean = Module._coerce_to_boolean = e.coerce_to_boolean, _assign_expr_collations = Module._assign_expr_collations = e.assign_expr_collations, _pull_var_clause = Module._pull_var_clause = e.pull_var_clause, _get_attname = Module._get_attname = e.get_attname, _equal = Module._equal = e.equal, _coerce_to_target_type = Module._coerce_to_target_type = e.coerce_to_target_type, _list_delete_nth_cell = Module._list_delete_nth_cell = e.list_delete_nth_cell, _lappend_int = Module._lappend_int = e.lappend_int, _CatalogTupleInsertWithInfo = Module._CatalogTupleInsertWithInfo = e.CatalogTupleInsertWithInfo, _heap_truncate_find_FKs = Module._heap_truncate_find_FKs = e.heap_truncate_find_FKs, _list_oid_cmp = Module._list_oid_cmp = e.list_oid_cmp, _buildint2vector = Module._buildint2vector = e.buildint2vector, _buildoidvector = Module._buildoidvector = e.buildoidvector, _parser_errposition = Module._parser_errposition = e.parser_errposition, _check_functions_in_node = Module._check_functions_in_node = e.check_functions_in_node, _exprLocation = Module._exprLocation = e.exprLocation, _exprTypmod = Module._exprTypmod = e.exprTypmod, _get_base_element_type = Module._get_base_element_type = e.get_base_element_type, _make_ands_explicit = Module._make_ands_explicit = e.make_ands_explicit, _SystemFuncName = Module._SystemFuncName = e.SystemFuncName, _CreateTrigger = Module._CreateTrigger = e.CreateTrigger, _plan_create_index_workers = Module._plan_create_index_workers = e.plan_create_index_workers, _GetLatestSnapshot = Module._GetLatestSnapshot = e.GetLatestSnapshot, _make_ands_implicit = Module._make_ands_implicit = e.make_ands_implicit, _RelationGetIndexPredicate = Module._RelationGetIndexPredicate = e.RelationGetIndexPredicate, _get_rel_relispartition = Module._get_rel_relispartition = e.get_rel_relispartition, _get_partition_ancestors = Module._get_partition_ancestors = e.get_partition_ancestors, _tuplesort_begin_datum = Module._tuplesort_begin_datum = e.tuplesort_begin_datum, _tuplesort_putdatum = Module._tuplesort_putdatum = e.tuplesort_putdatum, _list_delete_oid = Module._list_delete_oid = e.list_delete_oid, _get_rel_namespace = Module._get_rel_namespace = e.get_rel_namespace, _ExecOpenIndices = Module._ExecOpenIndices = e.ExecOpenIndices, _ExecCloseIndices = Module._ExecCloseIndices = e.ExecCloseIndices, _CatalogTupleUpdateWithInfo = Module._CatalogTupleUpdateWithInfo = e.CatalogTupleUpdateWithInfo, _ConditionalLockRelationOid = Module._ConditionalLockRelationOid = e.ConditionalLockRelationOid, _RelnameGetRelid = Module._RelnameGetRelid = e.RelnameGetRelid, _get_relkind_objtype = Module._get_relkind_objtype = e.get_relkind_objtype, _RelationIsVisible = Module._RelationIsVisible = e.RelationIsVisible, _TypenameGetTypid = Module._TypenameGetTypid = e.TypenameGetTypid, _FuncnameGetCandidates = Module._FuncnameGetCandidates = e.FuncnameGetCandidates, _DeconstructQualifiedName = Module._DeconstructQualifiedName = e.DeconstructQualifiedName, _get_func_arg_info = Module._get_func_arg_info = e.get_func_arg_info, _NameListToString = Module._NameListToString = e.NameListToString, _OpernameGetOprid = Module._OpernameGetOprid = e.OpernameGetOprid, _OpclassnameGetOpcid = Module._OpclassnameGetOpcid = e.OpclassnameGetOpcid, _OpclassIsVisible = Module._OpclassIsVisible = e.OpclassIsVisible, _get_ts_config_oid = Module._get_ts_config_oid = e.get_ts_config_oid, _makeRangeVarFromNameList = Module._makeRangeVarFromNameList = e.makeRangeVarFromNameList, _quote_identifier = Module._quote_identifier = e.quote_identifier, _atoi = Module._atoi = e.atoi, _GetSearchPathMatcher = Module._GetSearchPathMatcher = e.GetSearchPathMatcher, _SearchPathMatchesCurrentEnvironment = Module._SearchPathMatchesCurrentEnvironment = e.SearchPathMatchesCurrentEnvironment, _get_collation_oid = Module._get_collation_oid = e.get_collation_oid, _GetDatabaseEncodingName = Module._GetDatabaseEncodingName = e.GetDatabaseEncodingName, _CacheRegisterSyscacheCallback = Module._CacheRegisterSyscacheCallback = e.CacheRegisterSyscacheCallback, _fetch_search_path = Module._fetch_search_path = e.fetch_search_path, _list_copy_head = Module._list_copy_head = e.list_copy_head, _get_extension_oid = Module._get_extension_oid = e.get_extension_oid, _get_tablespace_oid = Module._get_tablespace_oid = e.get_tablespace_oid, _get_role_oid = Module._get_role_oid = e.get_role_oid, _get_language_oid = Module._get_language_oid = e.get_language_oid, _get_am_oid = Module._get_am_oid = e.get_am_oid, _get_index_am_oid = Module._get_index_am_oid = e.get_index_am_oid, _GetForeignServerByName = Module._GetForeignServerByName = e.GetForeignServerByName, _typeStringToTypeName = Module._typeStringToTypeName = e.typeStringToTypeName, _makeFloat = Module._makeFloat = e.makeFloat, _list_make2_impl = Module._list_make2_impl = e.list_make2_impl, _check_object_ownership = Module._check_object_ownership = e.check_object_ownership, _GetUserNameFromId = Module._GetUserNameFromId = e.GetUserNameFromId, _format_type_extended = Module._format_type_extended = e.format_type_extended, _quote_qualified_identifier = Module._quote_qualified_identifier = e.quote_qualified_identifier, _get_tablespace_name = Module._get_tablespace_name = e.get_tablespace_name, _GetForeignServerExtended = Module._GetForeignServerExtended = e.GetForeignServerExtended, _GetForeignServer = Module._GetForeignServer = e.GetForeignServer, _get_extension_name = Module._get_extension_name = e.get_extension_name, _construct_empty_array = Module._construct_empty_array = e.construct_empty_array, _format_type_be_qualified = Module._format_type_be_qualified = e.format_type_be_qualified, _get_namespace_name_or_temp = Module._get_namespace_name_or_temp = e.get_namespace_name_or_temp, _list_make3_impl = Module._list_make3_impl = e.list_make3_impl, _get_am_name = Module._get_am_name = e.get_am_name, _construct_md_array = Module._construct_md_array = e.construct_md_array, _pull_varattnos = Module._pull_varattnos = e.pull_varattnos, _makeBoolExpr = Module._makeBoolExpr = e.makeBoolExpr, _eval_const_expressions = Module._eval_const_expressions = e.eval_const_expressions, _get_func_name = Module._get_func_name = e.get_func_name, _construct_array_builtin = Module._construct_array_builtin = e.construct_array_builtin, _makeObjectName = Module._makeObjectName = e.makeObjectName, _get_primary_key_attnos = Module._get_primary_key_attnos = e.get_primary_key_attnos, _check_functional_grouping = Module._check_functional_grouping = e.check_functional_grouping, _bms_is_subset = Module._bms_is_subset = e.bms_is_subset, _ProcessGUCArray = Module._ProcessGUCArray = e.ProcessGUCArray, _LockHeldByMe = Module._LockHeldByMe = e.LockHeldByMe, _CheckRelationOidLockedByMe = Module._CheckRelationOidLockedByMe = e.CheckRelationOidLockedByMe, _getExtensionOfObject = Module._getExtensionOfObject = e.getExtensionOfObject, _deleteDependencyRecordsFor = Module._deleteDependencyRecordsFor = e.deleteDependencyRecordsFor, _find_inheritance_children = Module._find_inheritance_children = e.find_inheritance_children, _ActiveSnapshotSet = Module._ActiveSnapshotSet = e.ActiveSnapshotSet, _find_all_inheritors = Module._find_all_inheritors = e.find_all_inheritors, _has_superclass = Module._has_superclass = e.has_superclass, _get_opname = Module._get_opname = e.get_opname, _strstr = Module._strstr = e.strstr, _memchr = Module._memchr = e.memchr, _build_function_result_tupdesc_t = Module._build_function_result_tupdesc_t = e.build_function_result_tupdesc_t, _CheckFunctionValidatorAccess = Module._CheckFunctionValidatorAccess = e.CheckFunctionValidatorAccess, _AcquireRewriteLocks = Module._AcquireRewriteLocks = e.AcquireRewriteLocks, _pg_parse_query = Module._pg_parse_query = e.pg_parse_query, _get_func_result_type = Module._get_func_result_type = e.get_func_result_type, _function_parse_error_transpose = Module._function_parse_error_transpose = e.function_parse_error_transpose, _geterrposition = Module._geterrposition = e.geterrposition, _getinternalerrposition = Module._getinternalerrposition = e.getinternalerrposition, _pg_mblen_cstr = Module._pg_mblen_cstr = e.pg_mblen_cstr, _pg_mbstrlen_with_len = Module._pg_mbstrlen_with_len = e.pg_mbstrlen_with_len, _errposition = Module._errposition = e.errposition, _internalerrposition = Module._internalerrposition = e.internalerrposition, _internalerrquery = Module._internalerrquery = e.internalerrquery, _bms_num_members = Module._bms_num_members = e.bms_num_members, _list_concat_unique_oid = Module._list_concat_unique_oid = e.list_concat_unique_oid, _ATExecChangeOwner = Module._ATExecChangeOwner = e.ATExecChangeOwner, _quote_literal_cstr = Module._quote_literal_cstr = e.quote_literal_cstr, _get_array_type = Module._get_array_type = e.get_array_type, _pnstrdup = Module._pnstrdup = e.pnstrdup, _pg_mbcliplen = Module._pg_mbcliplen = e.pg_mbcliplen, _smgrtruncate = Module._smgrtruncate = e.smgrtruncate, _smgrreadv = Module._smgrreadv = e.smgrreadv, _NewRelationCreateToastTable = Module._NewRelationCreateToastTable = e.NewRelationCreateToastTable, _parse_analyze_fixedparams = Module._parse_analyze_fixedparams = e.parse_analyze_fixedparams, _transformStmt = Module._transformStmt = e.transformStmt, _free_parsestate = Module._free_parsestate = e.free_parsestate, _makeFromExpr = Module._makeFromExpr = e.makeFromExpr, _assign_query_collations = Module._assign_query_collations = e.assign_query_collations, _makeTargetEntry = Module._makeTargetEntry = e.makeTargetEntry, _ParseFuncOrColumn = Module._ParseFuncOrColumn = e.ParseFuncOrColumn, _select_common_type = Module._select_common_type = e.select_common_type, _coerce_to_common_type = Module._coerce_to_common_type = e.coerce_to_common_type, _select_common_collation = Module._select_common_collation = e.select_common_collation, _contain_vars_of_level = Module._contain_vars_of_level = e.contain_vars_of_level, _expandNSItemAttrs = Module._expandNSItemAttrs = e.expandNSItemAttrs, _transformSortClause = Module._transformSortClause = e.transformSortClause, _addRangeTableEntryForSubquery = Module._addRangeTableEntryForSubquery = e.addRangeTableEntryForSubquery, _assign_list_collations = Module._assign_list_collations = e.assign_list_collations, _expandNSItemVars = Module._expandNSItemVars = e.expandNSItemVars, _makeAlias = Module._makeAlias = e.makeAlias, _exprCollation = Module._exprCollation = e.exprCollation, _markTargetListOrigins = Module._markTargetListOrigins = e.markTargetListOrigins, _transformDistinctClause = Module._transformDistinctClause = e.transformDistinctClause, _addRangeTableEntryForJoin = Module._addRangeTableEntryForJoin = e.addRangeTableEntryForJoin, _list_truncate = Module._list_truncate = e.list_truncate, _makeVar = Module._makeVar = e.makeVar, _analyze_requires_snapshot = Module._analyze_requires_snapshot = e.analyze_requires_snapshot, _get_tle_by_resno = Module._get_tle_by_resno = e.get_tle_by_resno, _makeNullConst = Module._makeNullConst = e.makeNullConst, _get_sort_group_operators = Module._get_sort_group_operators = e.get_sort_group_operators, _refnameNamespaceItem = Module._refnameNamespaceItem = e.refnameNamespaceItem, _getRTEPermissionInfo = Module._getRTEPermissionInfo = e.getRTEPermissionInfo, _locate_var_of_level = Module._locate_var_of_level = e.locate_var_of_level, _setup_parser_errposition_callback = Module._setup_parser_errposition_callback = e.setup_parser_errposition_callback, _cancel_parser_errposition_callback = Module._cancel_parser_errposition_callback = e.cancel_parser_errposition_callback, _makeBoolean = Module._makeBoolean = e.makeBoolean, _makeInteger = Module._makeInteger = e.makeInteger, _defGetInt32 = Module._defGetInt32 = e.defGetInt32, _makeSimpleA_Expr = Module._makeSimpleA_Expr = e.makeSimpleA_Expr, _makeTypeName = Module._makeTypeName = e.makeTypeName, _SystemTypeName = Module._SystemTypeName = e.SystemTypeName, _makeFuncCall = Module._makeFuncCall = e.makeFuncCall, _makeA_Expr = Module._makeA_Expr = e.makeA_Expr, _list_make4_impl = Module._list_make4_impl = e.list_make4_impl, _addTargetToSortList = Module._addTargetToSortList = e.addTargetToSortList, _locate_agg_of_level = Module._locate_agg_of_level = e.locate_agg_of_level, _list_intersection_int = Module._list_intersection_int = e.list_intersection_int, _get_sortgroupclause_tle = Module._get_sortgroupclause_tle = e.get_sortgroupclause_tle, _list_member_int = Module._list_member_int = e.list_member_int, _list_union_int = Module._list_union_int = e.list_union_int, _makeFuncExpr = Module._makeFuncExpr = e.makeFuncExpr, _get_rte_attribute_name = Module._get_rte_attribute_name = e.get_rte_attribute_name, _expression_tree_mutator_impl = Module._expression_tree_mutator_impl = e.expression_tree_mutator_impl, _IncrementVarSublevelsUp = Module._IncrementVarSublevelsUp = e.IncrementVarSublevelsUp, _checkNameSpaceConflicts = Module._checkNameSpaceConflicts = e.checkNameSpaceConflicts, _addRangeTableEntryForENR = Module._addRangeTableEntryForENR = e.addRangeTableEntryForENR, _addRangeTableEntry = Module._addRangeTableEntry = e.addRangeTableEntry, _FigureColname = Module._FigureColname = e.FigureColname, _addRangeTableEntryForFunction = Module._addRangeTableEntryForFunction = e.addRangeTableEntryForFunction, _coerce_to_specific_type = Module._coerce_to_specific_type = e.coerce_to_specific_type, _typenameTypeIdAndMod = Module._typenameTypeIdAndMod = e.typenameTypeIdAndMod, _get_typcollation = Module._get_typcollation = e.get_typcollation, _markNullableIfNeeded = Module._markNullableIfNeeded = e.markNullableIfNeeded, _markVarForSelectPriv = Module._markVarForSelectPriv = e.markVarForSelectPriv, _coerce_type = Module._coerce_type = e.coerce_type, _LookupFuncName = Module._LookupFuncName = e.LookupFuncName, _parserOpenTable = Module._parserOpenTable = e.parserOpenTable, _strip_implicit_coercions = Module._strip_implicit_coercions = e.strip_implicit_coercions, _colNameToVar = Module._colNameToVar = e.colNameToVar, _op_hashjoinable = Module._op_hashjoinable = e.op_hashjoinable, _get_commutator = Module._get_commutator = e.get_commutator, _get_ordering_op_properties = Module._get_ordering_op_properties = e.get_ordering_op_properties, _can_coerce_type = Module._can_coerce_type = e.can_coerce_type, _get_sortgroupref_tle = Module._get_sortgroupref_tle = e.get_sortgroupref_tle, _assignSortGroupRef = Module._assignSortGroupRef = e.assignSortGroupRef, _targetIsInSortList = Module._targetIsInSortList = e.targetIsInSortList, _contain_aggs_of_level = Module._contain_aggs_of_level = e.contain_aggs_of_level, _find_coercion_pathway = Module._find_coercion_pathway = e.find_coercion_pathway, _typeidType = Module._typeidType = e.typeidType, _typeTypeCollation = Module._typeTypeCollation = e.typeTypeCollation, _typeLen = Module._typeLen = e.typeLen, _typeByVal = Module._typeByVal = e.typeByVal, _get_type_category_preferred = Module._get_type_category_preferred = e.get_type_category_preferred, _type_is_enum = Module._type_is_enum = e.type_is_enum, _verify_common_type = Module._verify_common_type = e.verify_common_type, _type_is_range = Module._type_is_range = e.type_is_range, _bms_del_member = Module._bms_del_member = e.bms_del_member, _list_member = Module._list_member = e.list_member, _raw_expression_tree_walker_impl = Module._raw_expression_tree_walker_impl = e.raw_expression_tree_walker_impl, _type_is_rowtype = Module._type_is_rowtype = e.type_is_rowtype, _scanNSItemForColumn = Module._scanNSItemForColumn = e.scanNSItemForColumn, _make_op = Module._make_op = e.make_op, _make_scalar_array_op = Module._make_scalar_array_op = e.make_scalar_array_op, _makeBoolConst = Module._makeBoolConst = e.makeBoolConst, _count_nonjunk_tlist_entries = Module._count_nonjunk_tlist_entries = e.count_nonjunk_tlist_entries, _getTypeInputInfo = Module._getTypeInputInfo = e.getTypeInputInfo, _get_typlenbyval = Module._get_typlenbyval = e.get_typlenbyval, _makeWholeRowVar = Module._makeWholeRowVar = e.makeWholeRowVar, _expandRTE = Module._expandRTE = e.expandRTE, _contain_var_clause = Module._contain_var_clause = e.contain_var_clause, _jsonb_in = Module._jsonb_in = e.jsonb_in, _get_func_prokind = Module._get_func_prokind = e.get_func_prokind, _escape_json = Module._escape_json = e.escape_json, _geterrcode = Module._geterrcode = e.geterrcode, _bit_in = Module._bit_in = e.bit_in, _repalloc0 = Module._repalloc0 = e.repalloc0, _bms_union = Module._bms_union = e.bms_union, _varstr_levenshtein_less_equal = Module._varstr_levenshtein_less_equal = e.varstr_levenshtein_less_equal, _get_atttypetypmodcoll = Module._get_atttypetypmodcoll = e.get_atttypetypmodcoll, _raw_parser = Module._raw_parser = e.raw_parser, _errsave_start = Module._errsave_start = e.errsave_start, _errsave_finish = Module._errsave_finish = e.errsave_finish, _makeColumnDef = Module._makeColumnDef = e.makeColumnDef, _GetDefaultOpClass = Module._GetDefaultOpClass = e.GetDefaultOpClass, _transformIndexStmt = Module._transformIndexStmt = e.transformIndexStmt, _ChooseRelationName = Module._ChooseRelationName = e.ChooseRelationName, _deparse_context_for = Module._deparse_context_for = e.deparse_context_for, _deparse_expression = Module._deparse_expression = e.deparse_expression, _expression_planner = Module._expression_planner = e.expression_planner, _scanner_init = Module._scanner_init = e.scanner_init, _scanner_finish = Module._scanner_finish = e.scanner_finish, _core_yylex = Module._core_yylex = e.core_yylex, _isxdigit = Module._isxdigit = e.isxdigit, _scanner_isspace = Module._scanner_isspace = e.scanner_isspace, _truncate_identifier = Module._truncate_identifier = e.truncate_identifier, _ScanKeywordLookup = Module._ScanKeywordLookup = e.ScanKeywordLookup, _pg_verifymbstr = Module._pg_verifymbstr = e.pg_verifymbstr, _downcase_truncate_identifier = Module._downcase_truncate_identifier = e.downcase_truncate_identifier, _pg_strtoint32_safe = Module._pg_strtoint32_safe = e.pg_strtoint32_safe, _downcase_identifier = Module._downcase_identifier = e.downcase_identifier, _pg_database_encoding_max_length = Module._pg_database_encoding_max_length = e.pg_database_encoding_max_length, _RenameSchema = Module._RenameSchema = e.RenameSchema, _check_can_set_role = Module._check_can_set_role = e.check_can_set_role, _namein = Module._namein = e.namein, _BlockSampler_Init = Module._BlockSampler_Init = e.BlockSampler_Init, _reservoir_init_selection_state = Module._reservoir_init_selection_state = e.reservoir_init_selection_state, _reservoir_get_next_S = Module._reservoir_get_next_S = e.reservoir_get_next_S, _sampler_random_fract = Module._sampler_random_fract = e.sampler_random_fract, _pgstat_report_analyze = Module._pgstat_report_analyze = e.pgstat_report_analyze, _attribute_is_analyzable = Module._attribute_is_analyzable = e.attribute_is_analyzable, _std_typanalyze = Module._std_typanalyze = e.std_typanalyze, _BlockSampler_HasMore = Module._BlockSampler_HasMore = e.BlockSampler_HasMore, _BlockSampler_Next = Module._BlockSampler_Next = e.BlockSampler_Next, _Async_Notify = Module._Async_Notify = e.Async_Notify, _dsa_pin = Module._dsa_pin = e.dsa_pin, _dshash_create = Module._dshash_create = e.dshash_create, _dsa_get_handle = Module._dsa_get_handle = e.dsa_get_handle, _dshash_get_hash_table_handle = Module._dshash_get_hash_table_handle = e.dshash_get_hash_table_handle, _dshash_attach = Module._dshash_attach = e.dshash_attach, _dshash_find_or_insert_extended = Module._dshash_find_or_insert_extended = e.dshash_find_or_insert_extended, _dshash_release_lock = Module._dshash_release_lock = e.dshash_release_lock, _dshash_find = Module._dshash_find = e.dshash_find, _dshash_delete_entry = Module._dshash_delete_entry = e.dshash_delete_entry, _dshash_seq_init = Module._dshash_seq_init = e.dshash_seq_init, _dshash_seq_next = Module._dshash_seq_next = e.dshash_seq_next, _dshash_delete_current = Module._dshash_delete_current = e.dshash_delete_current, _dshash_seq_term = Module._dshash_seq_term = e.dshash_seq_term, _dshash_memcmp = Module._dshash_memcmp = e.dshash_memcmp, _dshash_memcpy = Module._dshash_memcpy = e.dshash_memcpy, _OpenPipeStream = Module._OpenPipeStream = e.OpenPipeStream, _pg_is_ascii = Module._pg_is_ascii = e.pg_is_ascii, _ClosePipeStream = Module._ClosePipeStream = e.ClosePipeStream, _fix_opfuncids = Module._fix_opfuncids = e.fix_opfuncids, _PreventCommandIfReadOnly = Module._PreventCommandIfReadOnly = e.PreventCommandIfReadOnly, _BeginCopyFrom = Module._BeginCopyFrom = e.BeginCopyFrom, _EndCopyFrom = Module._EndCopyFrom = e.EndCopyFrom, _ProcessCopyOptions = Module._ProcessCopyOptions = e.ProcessCopyOptions, _pg_strtoint64 = Module._pg_strtoint64 = e.pg_strtoint64, _CopyFromErrorCallback = Module._CopyFromErrorCallback = e.CopyFromErrorCallback, _bms_make_singleton = Module._bms_make_singleton = e.bms_make_singleton, _ExecInitRangeTable = Module._ExecInitRangeTable = e.ExecInitRangeTable, _ExecInitResultRelation = Module._ExecInitResultRelation = e.ExecInitResultRelation, _ExecInitQual = Module._ExecInitQual = e.ExecInitQual, _contain_volatile_functions = Module._contain_volatile_functions = e.contain_volatile_functions, _NextCopyFrom = Module._NextCopyFrom = e.NextCopyFrom, _ExecCloseResultRelations = Module._ExecCloseResultRelations = e.ExecCloseResultRelations, _ExecCloseRangeTableRelations = Module._ExecCloseRangeTableRelations = e.ExecCloseRangeTableRelations, _ExecComputeStoredGenerated = Module._ExecComputeStoredGenerated = e.ExecComputeStoredGenerated, _ExecConstraints = Module._ExecConstraints = e.ExecConstraints, _ExecInsertIndexTuples = Module._ExecInsertIndexTuples = e.ExecInsertIndexTuples, _build_column_default = Module._build_column_default = e.build_column_default, _ExecInitExpr = Module._ExecInitExpr = e.ExecInitExpr, _fileno = Module._fileno = e.fileno, _NextCopyFromRawFields = Module._NextCopyFromRawFields = e.NextCopyFromRawFields, _resetStringInfo = Module._resetStringInfo = e.resetStringInfo, _pq_copymsgbytes = Module._pq_copymsgbytes = e.pq_copymsgbytes, _pg_encoding_max_length = Module._pg_encoding_max_length = e.pg_encoding_max_length, _pg_plan_query = Module._pg_plan_query = e.pg_plan_query, _PushCopiedSnapshot = Module._PushCopiedSnapshot = e.PushCopiedSnapshot, _UpdateActiveSnapshotCommandId = Module._UpdateActiveSnapshotCommandId = e.UpdateActiveSnapshotCommandId, _CreateQueryDesc = Module._CreateQueryDesc = e.CreateQueryDesc, _ExecutorStart = Module._ExecutorStart = e.ExecutorStart, _ExecutorFinish = Module._ExecutorFinish = e.ExecutorFinish, _ExecutorEnd = Module._ExecutorEnd = e.ExecutorEnd, _FreeQueryDesc = Module._FreeQueryDesc = e.FreeQueryDesc, _ExecutorRun = Module._ExecutorRun = e.ExecutorRun, _pg_server_to_any = Module._pg_server_to_any = e.pg_server_to_any, _fwrite = Module._fwrite = e.fwrite, _composite_to_json = Module._composite_to_json = e.composite_to_json, _CreateTableAsRelExists = Module._CreateTableAsRelExists = e.CreateTableAsRelExists, _QueryRewrite = Module._QueryRewrite = e.QueryRewrite, _DefineRelation = Module._DefineRelation = e.DefineRelation, _strpbrk = Module._strpbrk = e.strpbrk, _rmdir = Module._rmdir = e.rmdir, _atof = Module._atof = e.atof, _int8in = Module._int8in = e.int8in, _oidin = Module._oidin = e.oidin, _GetCommandTagEnum = Module._GetCommandTagEnum = e.GetCommandTagEnum, _CreateCommandTag = Module._CreateCommandTag = e.CreateCommandTag, _GetCommandTagName = Module._GetCommandTagName = e.GetCommandTagName, _NewExplainState = Module._NewExplainState = e.NewExplainState, _ExplainBeginOutput = Module._ExplainBeginOutput = e.ExplainBeginOutput, _ExplainEndOutput = Module._ExplainEndOutput = e.ExplainEndOutput, _ExplainOpenGroup = Module._ExplainOpenGroup = e.ExplainOpenGroup, _ExplainPrintPlan = Module._ExplainPrintPlan = e.ExplainPrintPlan, _ExplainIndentText = Module._ExplainIndentText = e.ExplainIndentText, _ExplainPropertyInteger = Module._ExplainPropertyInteger = e.ExplainPropertyInteger, _ExplainCloseGroup = Module._ExplainCloseGroup = e.ExplainCloseGroup, _ExplainPropertyFloat = Module._ExplainPropertyFloat = e.ExplainPropertyFloat, _ExplainPrintTriggers = Module._ExplainPrintTriggers = e.ExplainPrintTriggers, _ExplainPropertyUInteger = Module._ExplainPropertyUInteger = e.ExplainPropertyUInteger, _ExplainPropertyText = Module._ExplainPropertyText = e.ExplainPropertyText, _GetConfigOptionByName = Module._GetConfigOptionByName = e.GetConfigOptionByName, _ExplainPrintJITSummary = Module._ExplainPrintJITSummary = e.ExplainPrintJITSummary, _ExplainPropertyBool = Module._ExplainPropertyBool = e.ExplainPropertyBool, _appendStringInfoSpaces = Module._appendStringInfoSpaces = e.appendStringInfoSpaces, _ExplainQueryText = Module._ExplainQueryText = e.ExplainQueryText, _ExplainQueryParameters = Module._ExplainQueryParameters = e.ExplainQueryParameters, _get_func_namespace = Module._get_func_namespace = e.get_func_namespace, _escape_xml = Module._escape_xml = e.escape_xml, _ApplyExtensionExplainOption = Module._ApplyExtensionExplainOption = e.ApplyExtensionExplainOption, _GetExplainExtensionId = Module._GetExplainExtensionId = e.GetExplainExtensionId, _GetExplainExtensionState = Module._GetExplainExtensionState = e.GetExplainExtensionState, _SetExplainExtensionState = Module._SetExplainExtensionState = e.SetExplainExtensionState, _RegisterExtensionExplainOption = Module._RegisterExtensionExplainOption = e.RegisterExtensionExplainOption, _GUCCheckExplainExtensionOption = Module._GUCCheckExplainExtensionOption = e.GUCCheckExplainExtensionOption, _GUCCheckBooleanExplainOption = Module._GUCCheckBooleanExplainOption = e.GUCCheckBooleanExplainOption, _strtol = Module._strtol = e.strtol, _get_extension_schema = Module._get_extension_schema = e.get_extension_schema, _get_function_sibling_type = Module._get_function_sibling_type = e.get_function_sibling_type, _GetSysCacheHashValue = Module._GetSysCacheHashValue = e.GetSysCacheHashValue, _CreateSchemaCommand = Module._CreateSchemaCommand = e.CreateSchemaCommand, _get_rel_type_id = Module._get_rel_type_id = e.get_rel_type_id, _set_config_option = Module._set_config_option = e.set_config_option, _pg_any_to_server = Module._pg_any_to_server = e.pg_any_to_server, _DirectFunctionCall4Coll = Module._DirectFunctionCall4Coll = e.DirectFunctionCall4Coll, _replace_text = Module._replace_text = e.replace_text, _ProcessUtility = Module._ProcessUtility = e.ProcessUtility, _CleanQuerytext = Module._CleanQuerytext = e.CleanQuerytext, _GetForeignDataWrapper = Module._GetForeignDataWrapper = e.GetForeignDataWrapper, _CreateExprContext = Module._CreateExprContext = e.CreateExprContext, _EnsurePortalSnapshotExists = Module._EnsurePortalSnapshotExists = e.EnsurePortalSnapshotExists, _CheckIndexCompatible = Module._CheckIndexCompatible = e.CheckIndexCompatible, _op_input_types = Module._op_input_types = e.op_input_types, _ResolveOpClass = Module._ResolveOpClass = e.ResolveOpClass, _get_opclass_family = Module._get_opclass_family = e.get_opclass_family, _get_opfamily_member_for_cmptype = Module._get_opfamily_member_for_cmptype = e.get_opfamily_member_for_cmptype, _RangeVarCallbackMaintainsTable = Module._RangeVarCallbackMaintainsTable = e.RangeVarCallbackMaintainsTable, _make_new_heap = Module._make_new_heap = e.make_new_heap, _finish_heap_swap = Module._finish_heap_swap = e.finish_heap_swap, _pgstat_count_truncate = Module._pgstat_count_truncate = e.pgstat_count_truncate, _SPI_connect = Module._SPI_connect = e.SPI_connect, _SPI_exec = Module._SPI_exec = e.SPI_exec, _SPI_execute = Module._SPI_execute = e.SPI_execute, _SPI_getvalue = Module._SPI_getvalue = e.SPI_getvalue, _generate_operator_clause = Module._generate_operator_clause = e.generate_operator_clause, _SPI_finish = Module._SPI_finish = e.SPI_finish, _CreateTransientRelDestReceiver = Module._CreateTransientRelDestReceiver = e.CreateTransientRelDestReceiver, _MemoryContextSetIdentifier = Module._MemoryContextSetIdentifier = e.MemoryContextSetIdentifier, _checkExprHasSubLink = Module._checkExprHasSubLink = e.checkExprHasSubLink, _MemoryContextSetParent = Module._MemoryContextSetParent = e.MemoryContextSetParent, _copyParamList = Module._copyParamList = e.copyParamList, _SetTuplestoreDestReceiverParams = Module._SetTuplestoreDestReceiverParams = e.SetTuplestoreDestReceiverParams, _tuplestore_rescan = Module._tuplestore_rescan = e.tuplestore_rescan, _MemoryContextDeleteChildren = Module._MemoryContextDeleteChildren = e.MemoryContextDeleteChildren, _GetCachedPlan = Module._GetCachedPlan = e.GetCachedPlan, _makeParamList = Module._makeParamList = e.makeParamList, _ReleaseCachedPlan = Module._ReleaseCachedPlan = e.ReleaseCachedPlan, _bms_equal = Module._bms_equal = e.bms_equal, _func_volatile = Module._func_volatile = e.func_volatile, _SharedFileSetInit = Module._SharedFileSetInit = e.SharedFileSetInit, _ConditionVariablePrepareToSleep = Module._ConditionVariablePrepareToSleep = e.ConditionVariablePrepareToSleep, _BufFileOpenFileSet = Module._BufFileOpenFileSet = e.BufFileOpenFileSet, _InitResultRelInfo = Module._InitResultRelInfo = e.InitResultRelInfo, _RenameRelationInternal = Module._RenameRelationInternal = e.RenameRelationInternal, _ExecForceStoreHeapTuple = Module._ExecForceStoreHeapTuple = e.ExecForceStoreHeapTuple, _SharedFileSetAttach = Module._SharedFileSetAttach = e.SharedFileSetAttach, _BufFileCreateFileSet = Module._BufFileCreateFileSet = e.BufFileCreateFileSet, _register_label_provider = Module._register_label_provider = e.register_label_provider, _DefineSequence = Module._DefineSequence = e.DefineSequence, _AlterSequence = Module._AlterSequence = e.AlterSequence, _RangeVarCallbackOwnsRelation = Module._RangeVarCallbackOwnsRelation = e.RangeVarCallbackOwnsRelation, _nextval = Module._nextval = e.nextval, _textToQualifiedNameList = Module._textToQualifiedNameList = e.textToQualifiedNameList, _nextval_internal = Module._nextval_internal = e.nextval_internal, _setval_oid = Module._setval_oid = e.setval_oid, _tuplestore_gettupleslot = Module._tuplestore_gettupleslot = e.tuplestore_gettupleslot, _list_delete = Module._list_delete = e.list_delete, _tuplestore_end = Module._tuplestore_end = e.tuplestore_end, _list_append_unique = Module._list_append_unique = e.list_append_unique, _get_rel_relam = Module._get_rel_relam = e.get_rel_relam, _contain_mutable_functions = Module._contain_mutable_functions = e.contain_mutable_functions, _RemoveRelations = Module._RemoveRelations = e.RemoveRelations, _ExecuteTruncateGuts = Module._ExecuteTruncateGuts = e.ExecuteTruncateGuts, _AlterTableLookupRelation = Module._AlterTableLookupRelation = e.AlterTableLookupRelation, _AlterTable = Module._AlterTable = e.AlterTable, _AlterTableInternal = Module._AlterTableInternal = e.AlterTableInternal, _AlterTableGetLockLevel = Module._AlterTableGetLockLevel = e.AlterTableGetLockLevel, _pg_get_indexdef_string = Module._pg_get_indexdef_string = e.pg_get_indexdef_string, _ExecStoreAllNullTuple = Module._ExecStoreAllNullTuple = e.ExecStoreAllNullTuple, _chmod = Module._chmod = e.chmod, _ChangeVarNodes = Module._ChangeVarNodes = e.ChangeVarNodes, _tuplestore_begin_heap = Module._tuplestore_begin_heap = e.tuplestore_begin_heap, _tuplestore_puttupleslot = Module._tuplestore_puttupleslot = e.tuplestore_puttupleslot, _ExecUpdateLockMode = Module._ExecUpdateLockMode = e.ExecUpdateLockMode, _bms_copy = Module._bms_copy = e.bms_copy, _strtoint = Module._strtoint = e.strtoint, _strtod = Module._strtod = e.strtod, _plain_crypt_verify = Module._plain_crypt_verify = e.plain_crypt_verify, _ProcessConfigFile = Module._ProcessConfigFile = e.ProcessConfigFile, _pgl_exit = Module._pgl_exit = e.pgl_exit, _pg_strncasecmp = Module._pg_strncasecmp = e.pg_strncasecmp, _guc_free = Module._guc_free = e.guc_free, _ExecReScan = Module._ExecReScan = e.ExecReScan, _ExecAsyncResponse = Module._ExecAsyncResponse = e.ExecAsyncResponse, _ExecAsyncRequestDone = Module._ExecAsyncRequestDone = e.ExecAsyncRequestDone, _ExecAsyncRequestPending = Module._ExecAsyncRequestPending = e.ExecAsyncRequestPending, _ExprEvalPushStep = Module._ExprEvalPushStep = e.ExprEvalPushStep, _lookup_rowtype_tupdesc_copy = Module._lookup_rowtype_tupdesc_copy = e.lookup_rowtype_tupdesc_copy, _ExecInitExprWithParams = Module._ExecInitExprWithParams = e.ExecInitExprWithParams, _ExecInitExprList = Module._ExecInitExprList = e.ExecInitExprList, _ExecGetResultType = Module._ExecGetResultType = e.ExecGetResultType, _ExecInitExtraTupleSlot = Module._ExecInitExtraTupleSlot = e.ExecInitExtraTupleSlot, _MakeExpandedObjectReadOnlyInternal = Module._MakeExpandedObjectReadOnlyInternal = e.MakeExpandedObjectReadOnlyInternal, _tuplesort_puttupleslot = Module._tuplesort_puttupleslot = e.tuplesort_puttupleslot, _ArrayGetNItems = Module._ArrayGetNItems = e.ArrayGetNItems, _expanded_record_fetch_field = Module._expanded_record_fetch_field = e.expanded_record_fetch_field, _json_validate = Module._json_validate = e.json_validate, _JsonbValueToJsonb = Module._JsonbValueToJsonb = e.JsonbValueToJsonb, _numeric_out = Module._numeric_out = e.numeric_out, _boolout = Module._boolout = e.boolout, _bool_int4 = Module._bool_int4 = e.bool_int4, _lookup_rowtype_tupdesc_domain = Module._lookup_rowtype_tupdesc_domain = e.lookup_rowtype_tupdesc_domain, _MemoryContextGetParent = Module._MemoryContextGetParent = e.MemoryContextGetParent, _DeleteExpandedObject = Module._DeleteExpandedObject = e.DeleteExpandedObject, _CreateStandaloneExprContext = Module._CreateStandaloneExprContext = e.CreateStandaloneExprContext, _ExecFindJunkAttributeInTlist = Module._ExecFindJunkAttributeInTlist = e.ExecFindJunkAttributeInTlist, _standard_ExecutorStart = Module._standard_ExecutorStart = e.standard_ExecutorStart, _ExecInitNode = Module._ExecInitNode = e.ExecInitNode, _standard_ExecutorRun = Module._standard_ExecutorRun = e.standard_ExecutorRun, _standard_ExecutorFinish = Module._standard_ExecutorFinish = e.standard_ExecutorFinish, _standard_ExecutorEnd = Module._standard_ExecutorEnd = e.standard_ExecutorEnd, _ExecEndNode = Module._ExecEndNode = e.ExecEndNode, _MakeTupleTableSlot = Module._MakeTupleTableSlot = e.MakeTupleTableSlot, _ExecWithCheckOptions = Module._ExecWithCheckOptions = e.ExecWithCheckOptions, _ExecInitScanTupleSlot = Module._ExecInitScanTupleSlot = e.ExecInitScanTupleSlot, _TupleDescGetAttInMetadata = Module._TupleDescGetAttInMetadata = e.TupleDescGetAttInMetadata, _BuildTupleFromCStrings = Module._BuildTupleFromCStrings = e.BuildTupleFromCStrings, _InputFunctionCall = Module._InputFunctionCall = e.InputFunctionCall, _list_delete_ptr = Module._list_delete_ptr = e.list_delete_ptr, _FreeExprContext = Module._FreeExprContext = e.FreeExprContext, _ExecAssignExprContext = Module._ExecAssignExprContext = e.ExecAssignExprContext, _ExecAssignProjectionInfo = Module._ExecAssignProjectionInfo = e.ExecAssignProjectionInfo, _ExecOpenScanRelation = Module._ExecOpenScanRelation = e.ExecOpenScanRelation, _bms_intersect = Module._bms_intersect = e.bms_intersect, _GetAttributeByName = Module._GetAttributeByName = e.GetAttributeByName, _GetAttributeByNum = Module._GetAttributeByNum = e.GetAttributeByNum, _ExecGetReturningSlot = Module._ExecGetReturningSlot = e.ExecGetReturningSlot, _ExecGetResultRelCheckAsUser = Module._ExecGetResultRelCheckAsUser = e.ExecGetResultRelCheckAsUser, _MemoryContextRegisterResetCallback = Module._MemoryContextRegisterResetCallback = e.MemoryContextRegisterResetCallback, _cached_function_compile = Module._cached_function_compile = e.cached_function_compile, _CommandIsReadOnly = Module._CommandIsReadOnly = e.CommandIsReadOnly, _InstrUpdateTupleCount = Module._InstrUpdateTupleCount = e.InstrUpdateTupleCount, _tuplesort_begin_heap = Module._tuplesort_begin_heap = e.tuplesort_begin_heap, _AggCheckCallContext = Module._AggCheckCallContext = e.AggCheckCallContext, _tuplesort_gettupleslot = Module._tuplesort_gettupleslot = e.tuplesort_gettupleslot, _bms_del_members = Module._bms_del_members = e.bms_del_members, _AddWaitEventToSet = Module._AddWaitEventToSet = e.AddWaitEventToSet, _GetNumRegisteredWaitEvents = Module._GetNumRegisteredWaitEvents = e.GetNumRegisteredWaitEvents, _tuplestore_clear = Module._tuplestore_clear = e.tuplestore_clear, _get_attstatsslot = Module._get_attstatsslot = e.get_attstatsslot, _free_attstatsslot = Module._free_attstatsslot = e.free_attstatsslot, _tuplesort_reset = Module._tuplesort_reset = e.tuplesort_reset, _bms_nonempty_difference = Module._bms_nonempty_difference = e.bms_nonempty_difference, _datum_image_hash = Module._datum_image_hash = e.datum_image_hash, _tuplesort_rescan = Module._tuplesort_rescan = e.tuplesort_rescan, _WinGetPartitionLocalMemory = Module._WinGetPartitionLocalMemory = e.WinGetPartitionLocalMemory, _WinGetCurrentPosition = Module._WinGetCurrentPosition = e.WinGetCurrentPosition, _WinGetPartitionRowCount = Module._WinGetPartitionRowCount = e.WinGetPartitionRowCount, _WinGetFuncArgInPartition = Module._WinGetFuncArgInPartition = e.WinGetFuncArgInPartition, _WinGetFuncArgCurrent = Module._WinGetFuncArgCurrent = e.WinGetFuncArgCurrent, _SPI_connect_ext = Module._SPI_connect_ext = e.SPI_connect_ext, _SPI_commit = Module._SPI_commit = e.SPI_commit, _CopyErrorData = Module._CopyErrorData = e.CopyErrorData, _FlushErrorState = Module._FlushErrorState = e.FlushErrorState, _ReThrowError = Module._ReThrowError = e.ReThrowError, _SPI_commit_and_chain = Module._SPI_commit_and_chain = e.SPI_commit_and_chain, _SPI_rollback = Module._SPI_rollback = e.SPI_rollback, _SPI_rollback_and_chain = Module._SPI_rollback_and_chain = e.SPI_rollback_and_chain, _SPI_freetuptable = Module._SPI_freetuptable = e.SPI_freetuptable, _SPI_execute_extended = Module._SPI_execute_extended = e.SPI_execute_extended, _SPI_execute_plan = Module._SPI_execute_plan = e.SPI_execute_plan, _SPI_execp = Module._SPI_execp = e.SPI_execp, _SPI_execute_plan_extended = Module._SPI_execute_plan_extended = e.SPI_execute_plan_extended, _SPI_execute_plan_with_paramlist = Module._SPI_execute_plan_with_paramlist = e.SPI_execute_plan_with_paramlist, _SPI_execute_with_args = Module._SPI_execute_with_args = e.SPI_execute_with_args, _SPI_prepare = Module._SPI_prepare = e.SPI_prepare, _SPI_prepare_extended = Module._SPI_prepare_extended = e.SPI_prepare_extended, _SPI_keepplan = Module._SPI_keepplan = e.SPI_keepplan, _SPI_saveplan = Module._SPI_saveplan = e.SPI_saveplan, _SPI_freeplan = Module._SPI_freeplan = e.SPI_freeplan, _SPI_copytuple = Module._SPI_copytuple = e.SPI_copytuple, _SPI_returntuple = Module._SPI_returntuple = e.SPI_returntuple, _SPI_modifytuple = Module._SPI_modifytuple = e.SPI_modifytuple, _SPI_fnumber = Module._SPI_fnumber = e.SPI_fnumber, _SPI_fname = Module._SPI_fname = e.SPI_fname, _SPI_getbinval = Module._SPI_getbinval = e.SPI_getbinval, _SPI_gettype = Module._SPI_gettype = e.SPI_gettype, _SPI_gettypeid = Module._SPI_gettypeid = e.SPI_gettypeid, _SPI_getrelname = Module._SPI_getrelname = e.SPI_getrelname, _SPI_palloc = Module._SPI_palloc = e.SPI_palloc, _SPI_repalloc = Module._SPI_repalloc = e.SPI_repalloc, _SPI_pfree = Module._SPI_pfree = e.SPI_pfree, _SPI_datumTransfer = Module._SPI_datumTransfer = e.SPI_datumTransfer, _datumTransfer = Module._datumTransfer = e.datumTransfer, _SPI_cursor_open_with_args = Module._SPI_cursor_open_with_args = e.SPI_cursor_open_with_args, _SPI_cursor_open_with_paramlist = Module._SPI_cursor_open_with_paramlist = e.SPI_cursor_open_with_paramlist, _SPI_cursor_parse_open = Module._SPI_cursor_parse_open = e.SPI_cursor_parse_open, _SPI_cursor_find = Module._SPI_cursor_find = e.SPI_cursor_find, _SPI_cursor_fetch = Module._SPI_cursor_fetch = e.SPI_cursor_fetch, _SPI_scroll_cursor_fetch = Module._SPI_scroll_cursor_fetch = e.SPI_scroll_cursor_fetch, _SPI_scroll_cursor_move = Module._SPI_scroll_cursor_move = e.SPI_scroll_cursor_move, _SPI_cursor_close = Module._SPI_cursor_close = e.SPI_cursor_close, _SPI_plan_is_valid = Module._SPI_plan_is_valid = e.SPI_plan_is_valid, _SPI_result_code_string = Module._SPI_result_code_string = e.SPI_result_code_string, _SPI_plan_get_plan_sources = Module._SPI_plan_get_plan_sources = e.SPI_plan_get_plan_sources, _SPI_plan_get_cached_plan = Module._SPI_plan_get_cached_plan = e.SPI_plan_get_cached_plan, _SPI_register_relation = Module._SPI_register_relation = e.SPI_register_relation, _create_queryEnv = Module._create_queryEnv = e.create_queryEnv, _register_ENR = Module._register_ENR = e.register_ENR, _SPI_register_trigger_data = Module._SPI_register_trigger_data = e.SPI_register_trigger_data, _tuplestore_tuple_count = Module._tuplestore_tuple_count = e.tuplestore_tuple_count, _GetUserMapping = Module._GetUserMapping = e.GetUserMapping, _GetForeignTable = Module._GetForeignTable = e.GetForeignTable, _GetForeignColumnOptions = Module._GetForeignColumnOptions = e.GetForeignColumnOptions, _initClosestMatch = Module._initClosestMatch = e.initClosestMatch, _updateClosestMatch = Module._updateClosestMatch = e.updateClosestMatch, _getClosestMatch = Module._getClosestMatch = e.getClosestMatch, _GetExistingLocalJoinPath = Module._GetExistingLocalJoinPath = e.GetExistingLocalJoinPath, _pathkeys_contained_in = Module._pathkeys_contained_in = e.pathkeys_contained_in, _bloom_create = Module._bloom_create = e.bloom_create, _bloom_free = Module._bloom_free = e.bloom_free, _bloom_add_element = Module._bloom_add_element = e.bloom_add_element, _bloom_lacks_element = Module._bloom_lacks_element = e.bloom_lacks_element, _bloom_prop_bits_set = Module._bloom_prop_bits_set = e.bloom_prop_bits_set, _dshash_detach = Module._dshash_detach = e.dshash_detach, _dshash_destroy = Module._dshash_destroy = e.dshash_destroy, _dshash_delete_key = Module._dshash_delete_key = e.dshash_delete_key, _dshash_memhash = Module._dshash_memhash = e.dshash_memhash, _tag_hash = Module._tag_hash = e.tag_hash, _dshash_strcmp = Module._dshash_strcmp = e.dshash_strcmp, _dshash_strhash = Module._dshash_strhash = e.dshash_strhash, _dshash_strcpy = Module._dshash_strcpy = e.dshash_strcpy, _ldexp = Module._ldexp = e.ldexp, _pg_b64_enc_len = Module._pg_b64_enc_len = e.pg_b64_enc_len, _pg_b64_encode = Module._pg_b64_encode = e.pg_b64_encode, _gai_strerror = Module._gai_strerror = e.gai_strerror, _bind = Module._bind = e.bind, _pgl_connect = Module._pgl_connect = e.pgl_connect, _pgl_send = Module._pgl_send = e.pgl_send, _pgl_recv = Module._pgl_recv = e.pgl_recv, _libpqsrv_is_valid_proxy_option = Module._libpqsrv_is_valid_proxy_option = e.libpqsrv_is_valid_proxy_option, _be_lo_unlink = Module._be_lo_unlink = e.be_lo_unlink, _text_to_cstring_buffer = Module._text_to_cstring_buffer = e.text_to_cstring_buffer, _feof = Module._feof = e.feof, _pg_mb2wchar_with_len = Module._pg_mb2wchar_with_len = e.pg_mb2wchar_with_len, _pg_regcomp = Module._pg_regcomp = e.pg_regcomp, _pg_regerror = Module._pg_regerror = e.pg_regerror, _freeaddrinfo = Module._freeaddrinfo = e.freeaddrinfo, _pgl_getsockname = Module._pgl_getsockname = e.pgl_getsockname, _pgl_setsockopt = Module._pgl_setsockopt = e.pgl_setsockopt, _pgl_fcntl = Module._pgl_fcntl = e.pgl_fcntl, _listen = Module._listen = e.listen, _accept = Module._accept = e.accept, _utime = Module._utime = e.utime, _pq_buffer_remaining_data = Module._pq_buffer_remaining_data = e.pq_buffer_remaining_data, _pgl_getsockopt = Module._pgl_getsockopt = e.pgl_getsockopt, _pq_sendtext = Module._pq_sendtext = e.pq_sendtext, _pq_sendfloat4 = Module._pq_sendfloat4 = e.pq_sendfloat4, _pq_sendfloat8 = Module._pq_sendfloat8 = e.pq_sendfloat8, _pq_begintypsend = Module._pq_begintypsend = e.pq_begintypsend, _pq_endtypsend = Module._pq_endtypsend = e.pq_endtypsend, _pq_getmsgfloat4 = Module._pq_getmsgfloat4 = e.pq_getmsgfloat4, _pq_getmsgfloat8 = Module._pq_getmsgfloat8 = e.pq_getmsgfloat8, _pq_getmsgtext = Module._pq_getmsgtext = e.pq_getmsgtext, _pg_strtoint32 = Module._pg_strtoint32 = e.pg_strtoint32, _main = Module._main = e.__main_argc_argv, _pgl_getuid = Module._pgl_getuid = e.pgl_getuid, _getenv = Module._getenv = e.getenv, _bms_subset_compare = Module._bms_subset_compare = e.bms_subset_compare, _bms_singleton_member = Module._bms_singleton_member = e.bms_singleton_member, _bms_get_singleton_member = Module._bms_get_singleton_member = e.bms_get_singleton_member, _bms_membership = Module._bms_membership = e.bms_membership, _RegisterExtensibleNodeMethods = Module._RegisterExtensibleNodeMethods = e.RegisterExtensibleNodeMethods, _list_make5_impl = Module._list_make5_impl = e.list_make5_impl, _GetMemoryChunkContext = Module._GetMemoryChunkContext = e.GetMemoryChunkContext, _list_insert_nth = Module._list_insert_nth = e.list_insert_nth, _list_member_ptr = Module._list_member_ptr = e.list_member_ptr, _list_delete_int = Module._list_delete_int = e.list_delete_int, _list_intersection = Module._list_intersection = e.list_intersection, _list_append_unique_ptr = Module._list_append_unique_ptr = e.list_append_unique_ptr, _list_append_unique_int = Module._list_append_unique_int = e.list_append_unique_int, _list_concat_unique_int = Module._list_concat_unique_int = e.list_concat_unique_int, _make_opclause = Module._make_opclause = e.make_opclause, _exprIsLengthCoercion = Module._exprIsLengthCoercion = e.exprIsLengthCoercion, _outToken = Module._outToken = e.outToken, _outBitmapset = Module._outBitmapset = e.outBitmapset, _outNode = Module._outNode = e.outNode, _appendStringInfoStringQuoted = Module._appendStringInfoStringQuoted = e.appendStringInfoStringQuoted, _EnableQueryId = Module._EnableQueryId = e.EnableQueryId, _ComputeConstantLengths = Module._ComputeConstantLengths = e.ComputeConstantLengths, _nodeRead = Module._nodeRead = e.nodeRead, _pg_strtok = Module._pg_strtok = e.pg_strtok, _debackslash = Module._debackslash = e.debackslash, _GetPlannerExtensionId = Module._GetPlannerExtensionId = e.GetPlannerExtensionId, _exp2 = Module._exp2 = e.exp2, _find_base_rel = Module._find_base_rel = e.find_base_rel, _add_path = Module._add_path = e.add_path, _create_sort_path = Module._create_sort_path = e.create_sort_path, _get_agg_clause_costs = Module._get_agg_clause_costs = e.get_agg_clause_costs, _grouping_is_sortable = Module._grouping_is_sortable = e.grouping_is_sortable, _estimate_num_groups = Module._estimate_num_groups = e.estimate_num_groups, _create_projection_path = Module._create_projection_path = e.create_projection_path, _set_baserel_size_estimates = Module._set_baserel_size_estimates = e.set_baserel_size_estimates, _get_func_support = Module._get_func_support = e.get_func_support, _clauselist_selectivity = Module._clauselist_selectivity = e.clauselist_selectivity, _get_tablespace_page_costs = Module._get_tablespace_page_costs = e.get_tablespace_page_costs, _cost_qual_eval = Module._cost_qual_eval = e.cost_qual_eval, _pull_varnos = Module._pull_varnos = e.pull_varnos, _cost_sort = Module._cost_sort = e.cost_sort, _get_sortgrouplist_exprs = Module._get_sortgrouplist_exprs = e.get_sortgrouplist_exprs, _get_attavgwidth = Module._get_attavgwidth = e.get_attavgwidth, _make_restrictinfo = Module._make_restrictinfo = e.make_restrictinfo, _setup_eclass_member_iterator = Module._setup_eclass_member_iterator = e.setup_eclass_member_iterator, _eclass_member_iterator_next = Module._eclass_member_iterator_next = e.eclass_member_iterator_next, _remove_nulling_relids = Module._remove_nulling_relids = e.remove_nulling_relids, _get_mergejoin_opfamilies = Module._get_mergejoin_opfamilies = e.get_mergejoin_opfamilies, _generate_implied_equalities_for_column = Module._generate_implied_equalities_for_column = e.generate_implied_equalities_for_column, _eclass_useful_for_merging = Module._eclass_useful_for_merging = e.eclass_useful_for_merging, _join_clause_is_movable_to = Module._join_clause_is_movable_to = e.join_clause_is_movable_to, _get_plan_rowmark = Module._get_plan_rowmark = e.get_plan_rowmark, _is_pseudo_constant_for_index = Module._is_pseudo_constant_for_index = e.is_pseudo_constant_for_index, _update_mergeclause_eclasses = Module._update_mergeclause_eclasses = e.update_mergeclause_eclasses, _pull_vars_of_level = Module._pull_vars_of_level = e.pull_vars_of_level, _find_join_rel = Module._find_join_rel = e.find_join_rel, _make_canonical_pathkey = Module._make_canonical_pathkey = e.make_canonical_pathkey, _get_sortgroupref_clause_noerr = Module._get_sortgroupref_clause_noerr = e.get_sortgroupref_clause_noerr, _get_relids_in_jointree = Module._get_relids_in_jointree = e.get_relids_in_jointree, _op_mergejoinable = Module._op_mergejoinable = e.op_mergejoinable, _extract_actual_clauses = Module._extract_actual_clauses = e.extract_actual_clauses, _tlist_member = Module._tlist_member = e.tlist_member, _change_plan_targetlist = Module._change_plan_targetlist = e.change_plan_targetlist, _make_foreignscan = Module._make_foreignscan = e.make_foreignscan, _find_nonnullable_rels = Module._find_nonnullable_rels = e.find_nonnullable_rels, _setup_simple_rel_arrays = Module._setup_simple_rel_arrays = e.setup_simple_rel_arrays, _standard_planner = Module._standard_planner = e.standard_planner, _flatten_join_alias_vars = Module._flatten_join_alias_vars = e.flatten_join_alias_vars, _SS_process_sublinks = Module._SS_process_sublinks = e.SS_process_sublinks, _add_new_columns_to_pathtarget = Module._add_new_columns_to_pathtarget = e.add_new_columns_to_pathtarget, _copy_pathtarget = Module._copy_pathtarget = e.copy_pathtarget, _contain_nonstrict_functions = Module._contain_nonstrict_functions = e.contain_nonstrict_functions, _get_translated_update_targetlist = Module._get_translated_update_targetlist = e.get_translated_update_targetlist, _add_row_identity_var = Module._add_row_identity_var = e.add_row_identity_var, _SetPlannerGlobalExtensionState = Module._SetPlannerGlobalExtensionState = e.SetPlannerGlobalExtensionState, _SetRelOptInfoExtensionState = Module._SetRelOptInfoExtensionState = e.SetRelOptInfoExtensionState, _get_rel_all_updated_cols = Module._get_rel_all_updated_cols = e.get_rel_all_updated_cols, _get_baserel_parampathinfo = Module._get_baserel_parampathinfo = e.get_baserel_parampathinfo, _create_foreignscan_path = Module._create_foreignscan_path = e.create_foreignscan_path, _create_foreign_join_path = Module._create_foreign_join_path = e.create_foreign_join_path, _create_foreign_upper_path = Module._create_foreign_upper_path = e.create_foreign_upper_path, _adjust_limit_rows_costs = Module._adjust_limit_rows_costs = e.adjust_limit_rows_costs, _add_to_flat_tlist = Module._add_to_flat_tlist = e.add_to_flat_tlist, _get_fn_expr_variadic = Module._get_fn_expr_variadic = e.get_fn_expr_variadic, _get_fn_expr_argtype = Module._get_fn_expr_argtype = e.get_fn_expr_argtype, _pgl_shmdt = Module._pgl_shmdt = e.pgl_shmdt, _pgl_shmctl = Module._pgl_shmctl = e.pgl_shmctl, _pgl_shmat = Module._pgl_shmat = e.pgl_shmat, _mmap = Module._mmap = e.mmap, _pgl_shmget = Module._pgl_shmget = e.pgl_shmget, _pgl_munmap = Module._pgl_munmap = e.pgl_munmap, _SignalHandlerForConfigReload = Module._SignalHandlerForConfigReload = e.SignalHandlerForConfigReload, _SignalHandlerForShutdownRequest = Module._SignalHandlerForShutdownRequest = e.SignalHandlerForShutdownRequest, _procsignal_sigusr1_handler = Module._procsignal_sigusr1_handler = e.procsignal_sigusr1_handler, _die = Module._die = e.die, _ConditionalLockDatabaseObject = Module._ConditionalLockDatabaseObject = e.ConditionalLockDatabaseObject, _pgstat_beinit = Module._pgstat_beinit = e.pgstat_beinit, _pgstat_bestart_initial = Module._pgstat_bestart_initial = e.pgstat_bestart_initial, _pgstat_bestart_final = Module._pgstat_bestart_final = e.pgstat_bestart_final, _RegisterBackgroundWorker = Module._RegisterBackgroundWorker = e.RegisterBackgroundWorker, _WaitForBackgroundWorkerStartup = Module._WaitForBackgroundWorkerStartup = e.WaitForBackgroundWorkerStartup, _open = Module._open = e.open, _GetConfigOption = Module._GetConfigOption = e.GetConfigOption, _puts = Module._puts = e.puts, _fopen = Module._fopen = e.fopen, _fclose = Module._fclose = e.fclose, _fputc = Module._fputc = e.fputc, _ftello = Module._ftello = e.ftello, _malloc = Module._malloc = e.malloc, _free = Module._free = e.free, _realloc = Module._realloc = e.realloc, _pg_reg_getinitialstate = Module._pg_reg_getinitialstate = e.pg_reg_getinitialstate, _pg_reg_getfinalstate = Module._pg_reg_getfinalstate = e.pg_reg_getfinalstate, _pg_reg_getnumoutarcs = Module._pg_reg_getnumoutarcs = e.pg_reg_getnumoutarcs, _pg_reg_getoutarcs = Module._pg_reg_getoutarcs = e.pg_reg_getoutarcs, _pg_reg_getnumcolors = Module._pg_reg_getnumcolors = e.pg_reg_getnumcolors, _pg_reg_colorisbegin = Module._pg_reg_colorisbegin = e.pg_reg_colorisbegin, _pg_reg_colorisend = Module._pg_reg_colorisend = e.pg_reg_colorisend, _pg_reg_getnumcharacters = Module._pg_reg_getnumcharacters = e.pg_reg_getnumcharacters, _pg_reg_getcharacters = Module._pg_reg_getcharacters = e.pg_reg_getcharacters, _OutputPluginPrepareWrite = Module._OutputPluginPrepareWrite = e.OutputPluginPrepareWrite, _OutputPluginWrite = Module._OutputPluginWrite = e.OutputPluginWrite, _array_contains_nulls = Module._array_contains_nulls = e.array_contains_nulls, _CacheRegisterRelcacheCallback = Module._CacheRegisterRelcacheCallback = e.CacheRegisterRelcacheCallback, _hash_seq_term = Module._hash_seq_term = e.hash_seq_term, _FreeErrorData = Module._FreeErrorData = e.FreeErrorData, _RelidByRelfilenumber = Module._RelidByRelfilenumber = e.RelidByRelfilenumber, _GetRunningTransactionData = Module._GetRunningTransactionData = e.GetRunningTransactionData, _SnapBuildRestoreSnapshot = Module._SnapBuildRestoreSnapshot = e.SnapBuildRestoreSnapshot, _destroyStringInfo = Module._destroyStringInfo = e.destroyStringInfo, _WaitLatchOrSocket = Module._WaitLatchOrSocket = e.WaitLatchOrSocket, _BufFileTell = Module._BufFileTell = e.BufFileTell, _get_row_security_policies = Module._get_row_security_policies = e.get_row_security_policies, _import_attribute_statistics = Module._import_attribute_statistics = e.import_attribute_statistics, _delete_attribute_statistics = Module._delete_attribute_statistics = e.delete_attribute_statistics, _HasRelationExtStatistics = Module._HasRelationExtStatistics = e.HasRelationExtStatistics, _int4in = Module._int4in = e.int4in, _import_relation_statistics = Module._import_relation_statistics = e.import_relation_statistics, _extract_variadic_args = Module._extract_variadic_args = e.extract_variadic_args, _errhidestmt = Module._errhidestmt = e.errhidestmt, _errhidecontext = Module._errhidecontext = e.errhidecontext, _read_stream_pause = Module._read_stream_pause = e.read_stream_pause, _read_stream_resume = Module._read_stream_resume = e.read_stream_resume, _ShmemRequestHashWithOpts = Module._ShmemRequestHashWithOpts = e.ShmemRequestHashWithOpts, _hash_search_with_hash_value = Module._hash_search_with_hash_value = e.hash_search_with_hash_value, _LockBufHdr = Module._LockBufHdr = e.LockBufHdr, _EvictUnpinnedBuffer = Module._EvictUnpinnedBuffer = e.EvictUnpinnedBuffer, _EvictAllUnpinnedBuffers = Module._EvictAllUnpinnedBuffers = e.EvictAllUnpinnedBuffers, _EvictRelUnpinnedBuffers = Module._EvictRelUnpinnedBuffers = e.EvictRelUnpinnedBuffers, _MarkDirtyUnpinnedBuffer = Module._MarkDirtyUnpinnedBuffer = e.MarkDirtyUnpinnedBuffer, _MarkDirtyRelUnpinnedBuffers = Module._MarkDirtyRelUnpinnedBuffers = e.MarkDirtyRelUnpinnedBuffers, _MarkDirtyAllUnpinnedBuffers = Module._MarkDirtyAllUnpinnedBuffers = e.MarkDirtyAllUnpinnedBuffers, _calloc = Module._calloc = e.calloc, _BufFileExportFileSet = Module._BufFileExportFileSet = e.BufFileExportFileSet, _BufFileRead = Module._BufFileRead = e.BufFileRead, _copy_file = Module._copy_file = e.copy_file, _fdatasync = Module._fdatasync = e.fdatasync, _truncate = Module._truncate = e.truncate, _dup = Module._dup = e.dup, _AcquireExternalFD = Module._AcquireExternalFD = e.AcquireExternalFD, _mkdir = Module._mkdir = e.mkdir, _pgl_popen = Module._pgl_popen = e.pgl_popen, _pgl_pclose = Module._pgl_pclose = e.pgl_pclose, _closedir = Module._closedir = e.closedir, _opendir = Module._opendir = e.opendir, _readdir = Module._readdir = e.readdir, _GetNamedDSMSegment = Module._GetNamedDSMSegment = e.GetNamedDSMSegment, _pgl_atexit = Module._pgl_atexit = e.pgl_atexit, _RequestAddinShmemSpace = Module._RequestAddinShmemSpace = e.RequestAddinShmemSpace, _RegisterShmemCallbacks = Module._RegisterShmemCallbacks = e.RegisterShmemCallbacks, _BackendXidGetPid = Module._BackendXidGetPid = e.BackendXidGetPid, _hash_estimate_size = Module._hash_estimate_size = e.hash_estimate_size, _ShmemInitStruct = Module._ShmemInitStruct = e.ShmemInitStruct, _pg_numa_init = Module._pg_numa_init = e.pg_numa_init, _sysconf = Module._sysconf = e.sysconf, _pg_numa_query_pages = Module._pg_numa_query_pages = e.pg_numa_query_pages, _pg_get_shmem_pagesize = Module._pg_get_shmem_pagesize = e.pg_get_shmem_pagesize, _ShmemInitHash = Module._ShmemInitHash = e.ShmemInitHash, _LockAcquire = Module._LockAcquire = e.LockAcquire, _LockRelease = Module._LockRelease = e.LockRelease, _pgl_poll = Module._pgl_poll = e.pgl_poll, _GetLockmodeName = Module._GetLockmodeName = e.GetLockmodeName, _GetNamedLWLockTranche = Module._GetNamedLWLockTranche = e.GetNamedLWLockTranche, _RequestNamedLWLockTranche = Module._RequestNamedLWLockTranche = e.RequestNamedLWLockTranche, _LWLockHeldByMe = Module._LWLockHeldByMe = e.LWLockHeldByMe, _LWLockHeldByMeInMode = Module._LWLockHeldByMeInMode = e.LWLockHeldByMeInMode, _ProcessStartupPacket = Module._ProcessStartupPacket = e.ProcessStartupPacket, _pg_ulltoa_n = Module._pg_ulltoa_n = e.pg_ulltoa_n, _htons = e.htons, _htonl = e.htonl, _pgl_startPGlite = Module._pgl_startPGlite = e.pgl_startPGlite, _pgl_pq_flush = Module._pgl_pq_flush = e.pgl_pq_flush, _pgl_getMyProcPort = Module._pgl_getMyProcPort = e.pgl_getMyProcPort, _pgl_sendConnData = Module._pgl_sendConnData = e.pgl_sendConnData, _PostgresMainLongJmp = Module._PostgresMainLongJmp = e.PostgresMainLongJmp, _PostgresMainLoopOnce = Module._PostgresMainLoopOnce = e.PostgresMainLoopOnce, _PostgresSendReadyForQueryIfNecessary = Module._PostgresSendReadyForQueryIfNecessary = e.PostgresSendReadyForQueryIfNecessary, _GetCommandLogLevel = Module._GetCommandLogLevel = e.GetCommandLogLevel, _standard_ProcessUtility = Module._standard_ProcessUtility = e.standard_ProcessUtility, _lookup_ts_dictionary_cache = Module._lookup_ts_dictionary_cache = e.lookup_ts_dictionary_cache, _get_tsearch_config_filename = Module._get_tsearch_config_filename = e.get_tsearch_config_filename, _str_tolower = Module._str_tolower = e.str_tolower, _readstoplist = Module._readstoplist = e.readstoplist, _searchstoplist = Module._searchstoplist = e.searchstoplist, _tsearch_readline_begin = Module._tsearch_readline_begin = e.tsearch_readline_begin, _tsearch_readline = Module._tsearch_readline = e.tsearch_readline, _tsearch_readline_end = Module._tsearch_readline_end = e.tsearch_readline_end, _stringToQualifiedNameList = Module._stringToQualifiedNameList = e.stringToQualifiedNameList, _getTSCurrentConfig = Module._getTSCurrentConfig = e.getTSCurrentConfig, _to_tsvector_byid = Module._to_tsvector_byid = e.to_tsvector_byid, _t_isalnum_with_len = Module._t_isalnum_with_len = e.t_isalnum_with_len, _pg_database_locale = Module._pg_database_locale = e.pg_database_locale, _t_isalnum_cstr = Module._t_isalnum_cstr = e.t_isalnum_cstr, _pg_mblen_unbounded = Module._pg_mblen_unbounded = e.pg_mblen_unbounded, _get_restriction_variable = Module._get_restriction_variable = e.get_restriction_variable, _pg_mblen_range = Module._pg_mblen_range = e.pg_mblen_range, _MemoryContextAllocHuge = Module._MemoryContextAllocHuge = e.MemoryContextAllocHuge, _fseek = Module._fseek = e.fseek, _WaitEventExtensionNew = Module._WaitEventExtensionNew = e.WaitEventExtensionNew, _isalnum = Module._isalnum = e.isalnum, _regprocedurein = Module._regprocedurein = e.regprocedurein, _is_member_of_role = Module._is_member_of_role = e.is_member_of_role, _expand_array = Module._expand_array = e.expand_array, _exp = Module._exp = e.exp, _arraycontsel = Module._arraycontsel = e.arraycontsel, _arraycontjoinsel = Module._arraycontjoinsel = e.arraycontjoinsel, _initArrayResult = Module._initArrayResult = e.initArrayResult, _array_create_iterator = Module._array_create_iterator = e.array_create_iterator, _array_iterate = Module._array_iterate = e.array_iterate, _array_free_iterator = Module._array_free_iterator = e.array_free_iterator, _ArrayGetIntegerTypmods = Module._ArrayGetIntegerTypmods = e.ArrayGetIntegerTypmods, _boolin = Module._boolin = e.boolin, _pg_detoast_datum_slice = Module._pg_detoast_datum_slice = e.pg_detoast_datum_slice, _byteaeq = Module._byteaeq = e.byteaeq, _bytealt = Module._bytealt = e.bytealt, _byteale = Module._byteale = e.byteale, _byteagt = Module._byteagt = e.byteagt, _byteage = Module._byteage = e.byteage, _byteacmp = Module._byteacmp = e.byteacmp, ___multi3 = Module.___multi3 = e.__multi3, _cash_cmp = Module._cash_cmp = e.cash_cmp, _int64_to_numeric = Module._int64_to_numeric = e.int64_to_numeric, _numeric_div = Module._numeric_div = e.numeric_div, _numeric_round = Module._numeric_round = e.numeric_round, _j2date = Module._j2date = e.j2date, _EncodeDateOnly = Module._EncodeDateOnly = e.EncodeDateOnly, _EncodeSpecialDate = Module._EncodeSpecialDate = e.EncodeSpecialDate, _date_eq = Module._date_eq = e.date_eq, _date_lt = Module._date_lt = e.date_lt, _date_le = Module._date_le = e.date_le, _date_gt = Module._date_gt = e.date_gt, _date_ge = Module._date_ge = e.date_ge, _date_cmp = Module._date_cmp = e.date_cmp, _date_mi = Module._date_mi = e.date_mi, _date2timestamp_safe = Module._date2timestamp_safe = e.date2timestamp_safe, _date2timestamptz_safe = Module._date2timestamptz_safe = e.date2timestamptz_safe, _date_cmp_timestamp = Module._date_cmp_timestamp = e.date_cmp_timestamp, _date_cmp_timestamptz = Module._date_cmp_timestamptz = e.date_cmp_timestamptz, _timestamp_cmp_date = Module._timestamp_cmp_date = e.timestamp_cmp_date, _timestamptz_cmp_date = Module._timestamptz_cmp_date = e.timestamptz_cmp_date, _timestamp2date_safe = Module._timestamp2date_safe = e.timestamp2date_safe, _timestamp2tm = Module._timestamp2tm = e.timestamp2tm, _timestamptz2date_safe = Module._timestamptz2date_safe = e.timestamptz2date_safe, _time2tm = Module._time2tm = e.time2tm, _EncodeTimeOnly = Module._EncodeTimeOnly = e.EncodeTimeOnly, _time_eq = Module._time_eq = e.time_eq, _time_lt = Module._time_lt = e.time_lt, _time_le = Module._time_le = e.time_le, _time_gt = Module._time_gt = e.time_gt, _time_ge = Module._time_ge = e.time_ge, _time_cmp = Module._time_cmp = e.time_cmp, _time_mi_time = Module._time_mi_time = e.time_mi_time, _timetz2tm = Module._timetz2tm = e.timetz2tm, _timetz_cmp = Module._timetz_cmp = e.timetz_cmp, _pg_tolower = Module._pg_tolower = e.pg_tolower, _pg_toupper = Module._pg_toupper = e.pg_toupper, _EncodeDateTime = Module._EncodeDateTime = e.EncodeDateTime, _TransferExpandedObject = Module._TransferExpandedObject = e.TransferExpandedObject, _forkname_to_number = Module._forkname_to_number = e.forkname_to_number, _numeric_abs = Module._numeric_abs = e.numeric_abs, _numeric_lt = Module._numeric_lt = e.numeric_lt, _numeric_ge = Module._numeric_ge = e.numeric_ge, _numeric_add = Module._numeric_add = e.numeric_add, _numeric_sub = Module._numeric_sub = e.numeric_sub, _numeric_mul = Module._numeric_mul = e.numeric_mul, _numeric_int8 = Module._numeric_int8 = e.numeric_int8, _err_generic_string = Module._err_generic_string = e.err_generic_string, _domain_check = Module._domain_check = e.domain_check, _enum_lt = Module._enum_lt = e.enum_lt, _enum_le = Module._enum_le = e.enum_le, _enum_ge = Module._enum_ge = e.enum_ge, _enum_gt = Module._enum_gt = e.enum_gt, _enum_cmp = Module._enum_cmp = e.enum_cmp, _make_expanded_record_from_typeid = Module._make_expanded_record_from_typeid = e.make_expanded_record_from_typeid, _make_expanded_record_from_tupdesc = Module._make_expanded_record_from_tupdesc = e.make_expanded_record_from_tupdesc, _make_expanded_record_from_exprecord = Module._make_expanded_record_from_exprecord = e.make_expanded_record_from_exprecord, _expanded_record_set_tuple = Module._expanded_record_set_tuple = e.expanded_record_set_tuple, _expanded_record_fetch_tupdesc = Module._expanded_record_fetch_tupdesc = e.expanded_record_fetch_tupdesc, _expanded_record_get_tuple = Module._expanded_record_get_tuple = e.expanded_record_get_tuple, _deconstruct_expanded_record = Module._deconstruct_expanded_record = e.deconstruct_expanded_record, _expanded_record_lookup_field = Module._expanded_record_lookup_field = e.expanded_record_lookup_field, _expanded_record_set_field_internal = Module._expanded_record_set_field_internal = e.expanded_record_set_field_internal, _expanded_record_set_fields = Module._expanded_record_set_fields = e.expanded_record_set_fields, _float4in_internal = Module._float4in_internal = e.float4in_internal, _strtof = Module._strtof = e.strtof, _float_to_shortest_decimal_buf = Module._float_to_shortest_decimal_buf = e.float_to_shortest_decimal_buf, _float8in = Module._float8in = e.float8in, _float8in_internal = Module._float8in_internal = e.float8in_internal, _float8out = Module._float8out = e.float8out, _float8out_internal = Module._float8out_internal = e.float8out_internal, _float8pl = Module._float8pl = e.float8pl, _float4_cmp_internal = Module._float4_cmp_internal = e.float4_cmp_internal, _btfloat4cmp = Module._btfloat4cmp = e.btfloat4cmp, _btfloat8cmp = Module._btfloat8cmp = e.btfloat8cmp, _btfloat48cmp = Module._btfloat48cmp = e.btfloat48cmp, _btfloat84cmp = Module._btfloat84cmp = e.btfloat84cmp, _dtoi4 = Module._dtoi4 = e.dtoi4, _dtoi2 = Module._dtoi2 = e.dtoi2, _cbrt = Module._cbrt = e.cbrt, _dexp = Module._dexp = e.dexp, _log10 = Module._log10 = e.log10, _dacos = Module._dacos = e.dacos, _acos = Module._acos = e.acos, _dasin = Module._dasin = e.dasin, _asin = Module._asin = e.asin, _datan = Module._datan = e.datan, _atan = Module._atan = e.atan, _datan2 = Module._datan2 = e.datan2, _atan2 = Module._atan2 = e.atan2, _dcos = Module._dcos = e.dcos, _cos = Module._cos = e.cos, _dcot = Module._dcot = e.dcot, _tan = Module._tan = e.tan, _dsin = Module._dsin = e.dsin, _sin = Module._sin = e.sin, _dtan = Module._dtan = e.dtan, _fmod = Module._fmod = e.fmod, _degrees = Module._degrees = e.degrees, _dpi = Module._dpi = e.dpi, _radians = Module._radians = e.radians, _sinh = Module._sinh = e.sinh, _cosh = Module._cosh = e.cosh, _tanh = Module._tanh = e.tanh, _asinh = Module._asinh = e.asinh, _acosh = Module._acosh = e.acosh, _atanh = Module._atanh = e.atanh, _float8_accum = Module._float8_accum = e.float8_accum, _float8_stddev_pop = Module._float8_stddev_pop = e.float8_stddev_pop, _float8_stddev_samp = Module._float8_stddev_samp = e.float8_stddev_samp, _frexp = Module._frexp = e.frexp, _strcat = Module._strcat = e.strcat, _asc_tolower = Module._asc_tolower = e.asc_tolower, _str_toupper = Module._str_toupper = e.str_toupper, _pg_strfold = Module._pg_strfold = e.pg_strfold, _numeric_power = Module._numeric_power = e.numeric_power, _dtoi8 = Module._dtoi8 = e.dtoi8, _int8out = Module._int8out = e.int8out, _fseeko = Module._fseeko = e.fseeko, _int4_bool = Module._int4_bool = e.int4_bool, _int8pl = Module._int8pl = e.int8pl, _int84 = Module._int84 = e.int84, _int82 = Module._int82 = e.int82, _json_in = Module._json_in = e.json_in, _EncodeSpecialTimestamp = Module._EncodeSpecialTimestamp = e.EncodeSpecialTimestamp, _pushJsonbValue = Module._pushJsonbValue = e.pushJsonbValue, _numeric_int2 = Module._numeric_int2 = e.numeric_int2, _numeric_int4 = Module._numeric_int4 = e.numeric_int4, _numeric_float4 = Module._numeric_float4 = e.numeric_float4, _numeric_float8 = Module._numeric_float8 = e.numeric_float8, _numeric_normalize = Module._numeric_normalize = e.numeric_normalize, _numeric_cmp = Module._numeric_cmp = e.numeric_cmp, _numeric_eq = Module._numeric_eq = e.numeric_eq, _hash_numeric = Module._hash_numeric = e.hash_numeric, _hash_numeric_extended = Module._hash_numeric_extended = e.hash_numeric_extended, _int2_numeric = Module._int2_numeric = e.int2_numeric, _int4_numeric = Module._int4_numeric = e.int4_numeric, _int8_numeric = Module._int8_numeric = e.int8_numeric, _float4_numeric = Module._float4_numeric = e.float4_numeric, _float8_numeric = Module._float8_numeric = e.float8_numeric, _numeric_uminus = Module._numeric_uminus = e.numeric_uminus, _ltrim1 = Module._ltrim1 = e.ltrim1, _rtrim1 = Module._rtrim1 = e.rtrim1, _btrim1 = Module._btrim1 = e.btrim1, _numeric_ceil = Module._numeric_ceil = e.numeric_ceil, _numeric_floor = Module._numeric_floor = e.numeric_floor, _timestamp_cmp = Module._timestamp_cmp = e.timestamp_cmp, _timestamp_cmp_timestamptz_internal = Module._timestamp_cmp_timestamptz_internal = e.timestamp_cmp_timestamptz_internal, _pg_wchar2mb_with_len = Module._pg_wchar2mb_with_len = e.pg_wchar2mb_with_len, _macaddr_cmp = Module._macaddr_cmp = e.macaddr_cmp, _macaddr_lt = Module._macaddr_lt = e.macaddr_lt, _macaddr_le = Module._macaddr_le = e.macaddr_le, _macaddr_eq = Module._macaddr_eq = e.macaddr_eq, _macaddr_ge = Module._macaddr_ge = e.macaddr_ge, _macaddr_gt = Module._macaddr_gt = e.macaddr_gt, _macaddr8_cmp = Module._macaddr8_cmp = e.macaddr8_cmp, _macaddr8_lt = Module._macaddr8_lt = e.macaddr8_lt, _macaddr8_le = Module._macaddr8_le = e.macaddr8_le, _macaddr8_eq = Module._macaddr8_eq = e.macaddr8_eq, _macaddr8_ge = Module._macaddr8_ge = e.macaddr8_ge, _macaddr8_gt = Module._macaddr8_gt = e.macaddr8_gt, _current_query = Module._current_query = e.current_query, _generate_collation_name = Module._generate_collation_name = e.generate_collation_name, _get_fn_expr_arg_stable = Module._get_fn_expr_arg_stable = e.get_fn_expr_arg_stable, _unpack_sql_state = Module._unpack_sql_state = e.unpack_sql_state, _get_fn_expr_rettype = Module._get_fn_expr_rettype = e.get_fn_expr_rettype, _btnamecmp = Module._btnamecmp = e.btnamecmp, _inet_in = Module._inet_in = e.inet_in, _network_cmp = Module._network_cmp = e.network_cmp, _convert_network_to_scalar = Module._convert_network_to_scalar = e.convert_network_to_scalar, _numeric_sign = Module._numeric_sign = e.numeric_sign, _numeric_gt = Module._numeric_gt = e.numeric_gt, _numeric_le = Module._numeric_le = e.numeric_le, _numeric_mod = Module._numeric_mod = e.numeric_mod, _numeric_sqrt = Module._numeric_sqrt = e.numeric_sqrt, ___divti3 = Module.___divti3 = e.__divti3, _numeric_exp = Module._numeric_exp = e.numeric_exp, _numeric_ln = Module._numeric_ln = e.numeric_ln, _numeric_log = Module._numeric_log = e.numeric_log, _oidout = Module._oidout = e.oidout, _tuplesort_skiptuples = Module._tuplesort_skiptuples = e.tuplesort_skiptuples, _interval_mi = Module._interval_mi = e.interval_mi, _setlocale = Module._setlocale = e.setlocale, _newlocale = Module._newlocale = e.newlocale, _strftime_l = Module._strftime_l = e.strftime_l, _freelocale = Module._freelocale = e.freelocale, _pg_utf_mblen_private = Module._pg_utf_mblen_private = e.pg_utf_mblen_private, _uselocale = Module._uselocale = e.uselocale, _strcoll_l = Module._strcoll_l = e.strcoll_l, _strxfrm_l = Module._strxfrm_l = e.strxfrm_l, _towlower_l = Module._towlower_l = e.towlower_l, _towupper_l = Module._towupper_l = e.towupper_l, _iswdigit_l = Module._iswdigit_l = e.iswdigit_l, _iswalpha_l = Module._iswalpha_l = e.iswalpha_l, _iswupper_l = Module._iswupper_l = e.iswupper_l, _iswlower_l = Module._iswlower_l = e.iswlower_l, _iswprint_l = Module._iswprint_l = e.iswprint_l, _iswpunct_l = Module._iswpunct_l = e.iswpunct_l, _iswspace_l = Module._iswspace_l = e.iswspace_l, _iswxdigit_l = Module._iswxdigit_l = e.iswxdigit_l, _isdigit_l = Module._isdigit_l = e.isdigit_l, _isxdigit_l = Module._isxdigit_l = e.isxdigit_l, _toupper_l = Module._toupper_l = e.toupper_l, _tolower_l = Module._tolower_l = e.tolower_l, _drandom = Module._drandom = e.drandom, _quote_ident = Module._quote_ident = e.quote_ident, _textregexeq = Module._textregexeq = e.textregexeq, _text_substr = Module._text_substr = e.text_substr, _regexp_split_to_array = Module._regexp_split_to_array = e.regexp_split_to_array, _regclassin = Module._regclassin = e.regclassin, _regtypeout = Module._regtypeout = e.regtypeout, _regconfigout = Module._regconfigout = e.regconfigout, _pg_get_indexdef_columns_extended = Module._pg_get_indexdef_columns_extended = e.pg_get_indexdef_columns_extended, _pg_get_querydef = Module._pg_get_querydef = e.pg_get_querydef, _strcspn = Module._strcspn = e.strcspn, _generic_restriction_selectivity = Module._generic_restriction_selectivity = e.generic_restriction_selectivity, _genericcostestimate = Module._genericcostestimate = e.genericcostestimate, _tidin = Module._tidin = e.tidin, _tidout = Module._tidout = e.tidout, _timestamp_in = Module._timestamp_in = e.timestamp_in, _timestamp2timestamptz_safe = Module._timestamp2timestamptz_safe = e.timestamp2timestamptz_safe, _timestamptz2timestamp_safe = Module._timestamptz2timestamp_safe = e.timestamptz2timestamp_safe, _timestamp_eq = Module._timestamp_eq = e.timestamp_eq, _timestamp_lt = Module._timestamp_lt = e.timestamp_lt, _timestamp_gt = Module._timestamp_gt = e.timestamp_gt, _timestamp_le = Module._timestamp_le = e.timestamp_le, _timestamp_ge = Module._timestamp_ge = e.timestamp_ge, _timestamp_cmp_timestamptz = Module._timestamp_cmp_timestamptz = e.timestamp_cmp_timestamptz, _timestamptz_cmp_timestamp = Module._timestamptz_cmp_timestamp = e.timestamptz_cmp_timestamp, _interval_eq = Module._interval_eq = e.interval_eq, _interval_lt = Module._interval_lt = e.interval_lt, _interval_gt = Module._interval_gt = e.interval_gt, _interval_le = Module._interval_le = e.interval_le, _interval_ge = Module._interval_ge = e.interval_ge, _interval_cmp = Module._interval_cmp = e.interval_cmp, _timestamp_mi = Module._timestamp_mi = e.timestamp_mi, _interval_um = Module._interval_um = e.interval_um, _tsquery_requires_match = Module._tsquery_requires_match = e.tsquery_requires_match, _TS_execute_ternary = Module._TS_execute_ternary = e.TS_execute_ternary, _has_fn_opclass_options = Module._has_fn_opclass_options = e.has_fn_opclass_options, _uuid_in = Module._uuid_in = e.uuid_in, _uuid_out = Module._uuid_out = e.uuid_out, _uuid_cmp = Module._uuid_cmp = e.uuid_cmp, _gen_random_uuid = Module._gen_random_uuid = e.gen_random_uuid, _varbit_in = Module._varbit_in = e.varbit_in, _biteq = Module._biteq = e.biteq, _bitlt = Module._bitlt = e.bitlt, _bitle = Module._bitle = e.bitle, _bitgt = Module._bitgt = e.bitgt, _bitge = Module._bitge = e.bitge, _bitcmp = Module._bitcmp = e.bitcmp, _bitlength = Module._bitlength = e.bitlength, _bpchareq = Module._bpchareq = e.bpchareq, _bpcharlt = Module._bpcharlt = e.bpcharlt, _bpcharle = Module._bpcharle = e.bpcharle, _bpchargt = Module._bpchargt = e.bpchargt, _bpcharge = Module._bpcharge = e.bpcharge, _bpcharcmp = Module._bpcharcmp = e.bpcharcmp, _text_substr_no_len = Module._text_substr_no_len = e.text_substr_no_len, _texteq = Module._texteq = e.texteq, _text_lt = Module._text_lt = e.text_lt, _text_le = Module._text_le = e.text_le, _text_gt = Module._text_gt = e.text_gt, _text_ge = Module._text_ge = e.text_ge, _bttextcmp = Module._bttextcmp = e.bttextcmp, _btnametextcmp = Module._btnametextcmp = e.btnametextcmp, _bttextnamecmp = Module._bttextnamecmp = e.bttextnamecmp, _scan_identifier = Module._scan_identifier = e.scan_identifier, _to_hex32 = Module._to_hex32 = e.to_hex32, _text_left = Module._text_left = e.text_left, _text_right = Module._text_right = e.text_right, _text_reverse = Module._text_reverse = e.text_reverse, _varstr_levenshtein = Module._varstr_levenshtein = e.varstr_levenshtein, _wcslen = Module._wcslen = e.wcslen, _pg_xml_init = Module._pg_xml_init = e.pg_xml_init, _xml_ereport = Module._xml_ereport = e.xml_ereport, _pg_xml_done = Module._pg_xml_done = e.pg_xml_done, _pg_do_encoding_conversion = Module._pg_do_encoding_conversion = e.pg_do_encoding_conversion, _pg_xml_error_occurred = Module._pg_xml_error_occurred = e.pg_xml_error_occurred, _CreateCacheMemoryContext = Module._CreateCacheMemoryContext = e.CreateCacheMemoryContext, _cfunc_resolve_polymorphic_argtypes = Module._cfunc_resolve_polymorphic_argtypes = e.cfunc_resolve_polymorphic_argtypes, _get_typsubscript = Module._get_typsubscript = e.get_typsubscript, _CachedPlanAllowsSimpleValidityCheck = Module._CachedPlanAllowsSimpleValidityCheck = e.CachedPlanAllowsSimpleValidityCheck, _CachedPlanIsSimplyValid = Module._CachedPlanIsSimplyValid = e.CachedPlanIsSimplyValid, _GetCachedExpression = Module._GetCachedExpression = e.GetCachedExpression, _FreeCachedExpression = Module._FreeCachedExpression = e.FreeCachedExpression, _ReleaseAllPlanCacheRefsInOwner = Module._ReleaseAllPlanCacheRefsInOwner = e.ReleaseAllPlanCacheRefsInOwner, _SearchSysCache = Module._SearchSysCache = e.SearchSysCache, _lookup_rowtype_tupdesc_noerror = Module._lookup_rowtype_tupdesc_noerror = e.lookup_rowtype_tupdesc_noerror, _abort = Module._abort = e.abort, _in_error_recursion_trouble = Module._in_error_recursion_trouble = e.in_error_recursion_trouble, _pg_vfprintf = Module._pg_vfprintf = e.pg_vfprintf, _pgl_longjmp = Module._pgl_longjmp = e.pgl_longjmp, _openlog = Module._openlog = e.openlog, _syslog = Module._syslog = e.syslog, _GetErrorContextStack = Module._GetErrorContextStack = e.GetErrorContextStack, _initStringInfoExt = Module._initStringInfoExt = e.initStringInfoExt, _closelog = Module._closelog = e.closelog, _dlsym = Module._dlsym = e.dlsym, _dlopen = Module._dlopen = e.dlopen, _dlerror = Module._dlerror = e.dlerror, _dlclose = Module._dlclose = e.dlclose, _find_rendezvous_variable = Module._find_rendezvous_variable = e.find_rendezvous_variable, _CallerFInfoFunctionCall1 = Module._CallerFInfoFunctionCall1 = e.CallerFInfoFunctionCall1, _CallerFInfoFunctionCall2 = Module._CallerFInfoFunctionCall2 = e.CallerFInfoFunctionCall2, _FunctionCall0Coll = Module._FunctionCall0Coll = e.FunctionCall0Coll, _RelationNameGetTupleDesc = Module._RelationNameGetTupleDesc = e.RelationNameGetTupleDesc, _memcpy = Module._memcpy = e.memcpy, _hash_freeze = Module._hash_freeze = e.hash_freeze, _chdir = Module._chdir = e.chdir, _InitializeSessionUserIdStandalone = Module._InitializeSessionUserIdStandalone = e.InitializeSessionUserIdStandalone, _pg_bindtextdomain = Module._pg_bindtextdomain = e.pg_bindtextdomain, _pg_mblen = Module._pg_mblen = e.pg_mblen, _check_encoding_conversion_args = Module._check_encoding_conversion_args = e.check_encoding_conversion_args, _DefineCustomBoolVariable = Module._DefineCustomBoolVariable = e.DefineCustomBoolVariable, _DefineCustomIntVariable = Module._DefineCustomIntVariable = e.DefineCustomIntVariable, _DefineCustomRealVariable = Module._DefineCustomRealVariable = e.DefineCustomRealVariable, _DefineCustomStringVariable = Module._DefineCustomStringVariable = e.DefineCustomStringVariable, _DefineCustomEnumVariable = Module._DefineCustomEnumVariable = e.DefineCustomEnumVariable, _MarkGUCPrefixReserved = Module._MarkGUCPrefixReserved = e.MarkGUCPrefixReserved, _sampler_random_init_state = Module._sampler_random_init_state = e.sampler_random_init_state, _dsa_trim = Module._dsa_trim = e.dsa_trim, _MemoryContextUnregisterResetCallback = Module._MemoryContextUnregisterResetCallback = e.MemoryContextUnregisterResetCallback, _pchomp = Module._pchomp = e.pchomp, _PinPortal = Module._PinPortal = e.PinPortal, _UnpinPortal = Module._UnpinPortal = e.UnpinPortal, ___lshrti3 = Module.___lshrti3 = e.__lshrti3, _realpath = Module._realpath = e.realpath, _float_to_shortest_decimal_bufn = Module._float_to_shortest_decimal_bufn = e.float_to_shortest_decimal_bufn, _IsValidJsonNumber = Module._IsValidJsonNumber = e.IsValidJsonNumber, _pg_prng_uint64 = Module._pg_prng_uint64 = e.pg_prng_uint64, _makeStringInfoExt = Module._makeStringInfoExt = e.makeStringInfoExt, _pgl_getpwuid = Module._pgl_getpwuid = e.pgl_getpwuid, _getcwd = Module._getcwd = e.getcwd, _pthread_mutex_lock = Module._pthread_mutex_lock = e.pthread_mutex_lock, _localeconv = Module._localeconv = e.localeconv, _pthread_mutex_unlock = Module._pthread_mutex_unlock = e.pthread_mutex_unlock, _nanosleep = Module._nanosleep = e.nanosleep, _sigaction = Module._sigaction = e.sigaction, _strchrnul = Module._strchrnul = e.strchrnul, _snprintf = Module._snprintf = e.snprintf, _strerror_r = Module._strerror_r = e.strerror_r, _clear_setitimer = Module._clear_setitimer = e.clear_setitimer, _pgl_setPGliteActive = Module._pgl_setPGliteActive = e.pgl_setPGliteActive, _pgl_siglongjmp = Module._pgl_siglongjmp = e.pgl_siglongjmp, _pgl_set_system_fn = Module._pgl_set_system_fn = e.pgl_set_system_fn, _pgl_set_popen_fn = Module._pgl_set_popen_fn = e.pgl_set_popen_fn, _pgl_set_pclose_fn = Module._pgl_set_pclose_fn = e.pgl_set_pclose_fn, _pgl_run_atexit_funcs = Module._pgl_run_atexit_funcs = e.pgl_run_atexit_funcs, _pgl_freopen = Module._pgl_freopen = e.pgl_freopen, _fiprintf = Module._fiprintf = e.fiprintf, _pgl_set_use_native_sockets = Module._pgl_set_use_native_sockets = e.pgl_set_use_native_sockets, _socket = Module._socket = e.socket, _pgl_set_rw_cbs = Module._pgl_set_rw_cbs = e.pgl_set_rw_cbs, _fcntl = Module._fcntl = e.fcntl, _connect = Module._connect = e.connect, _vfprintf = Module._vfprintf = e.vfprintf, _pthread_key_create = Module._pthread_key_create = e.pthread_key_create, _pthread_getspecific = Module._pthread_getspecific = e.pthread_getspecific, _pthread_key_delete = Module._pthread_key_delete = e.pthread_key_delete, _pthread_setspecific = Module._pthread_setspecific = e.pthread_setspecific, _toupper = Module._toupper = e.toupper, _iconv_open = Module._iconv_open = e.iconv_open, _iconv_close = Module._iconv_close = e.iconv_close, _iconv = Module._iconv = e.iconv, _pthread_mutex_init = Module._pthread_mutex_init = e.pthread_mutex_init, _pthread_mutex_destroy = Module._pthread_mutex_destroy = e.pthread_mutex_destroy, _pthread_cond_init = Module._pthread_cond_init = e.pthread_cond_init, _pthread_cond_destroy = Module._pthread_cond_destroy = e.pthread_cond_destroy, _pthread_self = Module._pthread_self = e.pthread_self, _pthread_cond_wait = Module._pthread_cond_wait = e.pthread_cond_wait, _pthread_cond_signal = Module._pthread_cond_signal = e.pthread_cond_signal, _pthread_once = Module._pthread_once = e.pthread_once, ___cxa_atexit = Module.___cxa_atexit = e.__cxa_atexit, _fputs = Module._fputs = e.fputs, _vsnprintf = Module._vsnprintf = e.vsnprintf, ___small_fprintf = Module.___small_fprintf = e.__small_fprintf, _zcalloc = Module._zcalloc = e.zcalloc, _zcfree = Module._zcfree = e.zcfree, ___dynamic_cast = Module.___dynamic_cast = e.__dynamic_cast, ___cxa_pure_virtual = Module.___cxa_pure_virtual = e.__cxa_pure_virtual, _modf = Module._modf = e.modf, _localtime_r = Module._localtime_r = e.localtime_r, _strncat = Module._strncat = e.strncat, _munmap = Module._munmap = e.munmap, ___ctype_get_mb_cur_max = Module.___ctype_get_mb_cur_max = e.__ctype_get_mb_cur_max, ___ctype_tolower_loc = Module.___ctype_tolower_loc = e.__ctype_tolower_loc, ___ctype_toupper_loc = Module.___ctype_toupper_loc = e.__ctype_toupper_loc, _fdopen = Module._fdopen = e.fdopen, _sqrt = Module._sqrt = e.sqrt, _acosl = Module._acosl = e.acosl, _aligned_alloc = Module._aligned_alloc = e.aligned_alloc, _atan2l = Module._atan2l = e.atan2l, ___funcs_on_exit = e.__funcs_on_exit, _atexit = Module._atexit = e.atexit, ___cxa_finalize = Module.___cxa_finalize = e.__cxa_finalize, _btowc = Module._btowc = e.btowc, _clock = Module._clock = e.clock, _scalbn = Module._scalbn = e.scalbn, _cosl = Module._cosl = e.cosl, _dladdr = Module._dladdr = e.dladdr, ___dl_seterr = e.__dl_seterr, _duplocale = Module._duplocale = e.duplocale, __emscripten_find_dylib = e._emscripten_find_dylib, _memmove = Module._memmove = e.memmove, _memset = Module._memset = e.memset, _fchmod = Module._fchmod = e.fchmod, _fchmodat = Module._fchmodat = e.fchmodat, _fchown = Module._fchown = e.fchown, _fdopendir = Module._fdopendir = e.fdopendir, _fma = Module._fma = e.fma, _fmax = Module._fmax = e.fmax, _fmin = Module._fmin = e.fmin, _fputwc = Module._fputwc = e.fputwc, _ftell = Module._ftell = e.ftell, _getentropy = Module._getentropy = e.getentropy, _geteuid = Module._geteuid = e.geteuid, _getgid = Module._getgid = e.getgid, _mbtowc = Module._mbtowc = e.mbtowc, _getuid = Module._getuid = e.getuid, _getwc = Module._getwc = e.getwc, _gmtime = Module._gmtime = e.gmtime, _mbrtowc = Module._mbrtowc = e.mbrtowc, _ioctl = Module._ioctl = e.ioctl, _isalpha = Module._isalpha = e.isalpha, _isgraph = Module._isgraph = e.isgraph, _isspace = Module._isspace = e.isspace, _iswblank_l = Module._iswblank_l = e.iswblank_l, _iswcntrl_l = Module._iswcntrl_l = e.iswcntrl_l, _pthread_cond_broadcast = Module._pthread_cond_broadcast = e.pthread_cond_broadcast, _pthread_atfork = Module._pthread_atfork = e.pthread_atfork, _pthread_mutex_trylock = Module._pthread_mutex_trylock = e.pthread_mutex_trylock, _pthread_create = Module._pthread_create = e.pthread_create, _pthread_join = Module._pthread_join = e.pthread_join, _pthread_cond_timedwait = Module._pthread_cond_timedwait = e.pthread_cond_timedwait, _pthread_detach = Module._pthread_detach = e.pthread_detach, _link = Module._link = e.link, _llround = Module._llround = e.llround, _localtime = Module._localtime = e.localtime, _log2 = Module._log2 = e.log2, _logb = Module._logb = e.logb, _lround = Module._lround = e.lround, _mbrlen = Module._mbrlen = e.mbrlen, _mbsnrtowcs = Module._mbsnrtowcs = e.mbsnrtowcs, _mbsrtowcs = Module._mbsrtowcs = e.mbsrtowcs, _memmem = Module._memmem = e.memmem, _memrchr = Module._memrchr = e.memrchr, _emscripten_builtin_memalign = e.emscripten_builtin_memalign, _nextafter = Module._nextafter = e.nextafter, _nextafterf = Module._nextafterf = e.nextafterf, _ntohs = e.ntohs, _openat = Module._openat = e.openat, _pathconf = Module._pathconf = e.pathconf, _perror = Module._perror = e.perror, _iprintf = Module._iprintf = e.iprintf, ___small_printf = Module.___small_printf = e.__small_printf, _pthread_mutexattr_getprotocol = Module._pthread_mutexattr_getprotocol = e.pthread_mutexattr_getprotocol, _pthread_mutexattr_getpshared = Module._pthread_mutexattr_getpshared = e.pthread_mutexattr_getpshared, _pthread_mutexattr_getrobust = Module._pthread_mutexattr_getrobust = e.pthread_mutexattr_getrobust, _pthread_mutexattr_gettype = Module._pthread_mutexattr_gettype = e.pthread_mutexattr_gettype, _pthread_mutexattr_destroy = Module._pthread_mutexattr_destroy = e.pthread_mutexattr_destroy, _pthread_mutexattr_init = Module._pthread_mutexattr_init = e.pthread_mutexattr_init, _pthread_mutexattr_setprotocol = Module._pthread_mutexattr_setprotocol = e.pthread_mutexattr_setprotocol, _pthread_mutexattr_setpshared = Module._pthread_mutexattr_setpshared = e.pthread_mutexattr_setpshared, _pthread_mutexattr_settype = Module._pthread_mutexattr_settype = e.pthread_mutexattr_settype, _putchar = Module._putchar = e.putchar, _qsort = Module._qsort = e.qsort, _srand = Module._srand = e.srand, _rand = Module._rand = e.rand, _remainder = Module._remainder = e.remainder, _remove = Module._remove = e.remove, _remquo = Module._remquo = e.remquo, _round = Module._round = e.round, _roundf = Module._roundf = e.roundf, _select = Module._select = e.select, __emscripten_timeout = e._emscripten_timeout, _sinl = Module._sinl = e.sinl, _siprintf = Module._siprintf = e.siprintf, _sqrtl = Module._sqrtl = e.sqrtl, _vsscanf = Module._vsscanf = e.vsscanf, _statvfs = Module._statvfs = e.statvfs, _strcasecmp = Module._strcasecmp = e.strcasecmp, _strerror = Module._strerror = e.strerror, _strftime = Module._strftime = e.strftime, _strncasecmp = Module._strncasecmp = e.strncasecmp, ___floatsitf = Module.___floatsitf = e.__floatsitf, ___multf3 = Module.___multf3 = e.__multf3, ___addtf3 = Module.___addtf3 = e.__addtf3, ___extenddftf2 = Module.___extenddftf2 = e.__extenddftf2, ___getf2 = Module.___getf2 = e.__getf2, ___subtf3 = Module.___subtf3 = e.__subtf3, ___divtf3 = Module.___divtf3 = e.__divtf3, ___eqtf2 = Module.___eqtf2 = e.__eqtf2, ___letf2 = Module.___letf2 = e.__letf2, ___trunctfdf2 = Module.___trunctfdf2 = e.__trunctfdf2, _strtold = Module._strtold = e.strtold, _strtof_l = Module._strtof_l = e.strtof_l, _strtod_l = Module._strtod_l = e.strtod_l, _strtold_l = Module._strtold_l = e.strtold_l, _strtok = Module._strtok = e.strtok, _strtoull_l = Module._strtoull_l = e.strtoull_l, _strtoll_l = Module._strtoll_l = e.strtoll_l, _swprintf = Module._swprintf = e.swprintf, _tolower = Module._tolower = e.tolower, _trunc = Module._trunc = e.trunc, _ungetc = Module._ungetc = e.ungetc, _ungetwc = Module._ungetwc = e.ungetwc, _unlinkat = Module._unlinkat = e.unlinkat, _usleep = Module._usleep = e.usleep, _utimensat = Module._utimensat = e.utimensat, _vasprintf = Module._vasprintf = e.vasprintf, _wcrtomb = Module._wcrtomb = e.wcrtomb, _wcscoll_l = Module._wcscoll_l = e.wcscoll_l, _wcsnrtombs = Module._wcsnrtombs = e.wcsnrtombs, _wcstof = Module._wcstof = e.wcstof, _wcstod = Module._wcstod = e.wcstod, _wcstold = Module._wcstold = e.wcstold, _wcstoull = Module._wcstoull = e.wcstoull, _wcstoll = Module._wcstoll = e.wcstoll, _wcstoul = Module._wcstoul = e.wcstoul, _wcstol = Module._wcstol = e.wcstol, _wcsxfrm_l = Module._wcsxfrm_l = e.wcsxfrm_l, _wctob = Module._wctob = e.wctob, _wmemchr = Module._wmemchr = e.wmemchr, _wmemcmp = Module._wmemcmp = e.wmemcmp, _emscripten_get_sbrk_ptr = e.emscripten_get_sbrk_ptr, ___ashlti3 = Module.___ashlti3 = e.__ashlti3, ___lttf2 = Module.___lttf2 = e.__lttf2, _setThrew = e.setThrew, __emscripten_tempret_set = e._emscripten_tempret_set, __emscripten_tempret_get = e._emscripten_tempret_get, ___fixtfsi = Module.___fixtfsi = e.__fixtfsi, __emscripten_stack_restore = e._emscripten_stack_restore, __emscripten_stack_alloc = e._emscripten_stack_alloc, _emscripten_stack_get_current = e.emscripten_stack_get_current, ___cxa_decrement_exception_refcount = Module.___cxa_decrement_exception_refcount = e.__cxa_decrement_exception_refcount, ___cxa_increment_exception_refcount = Module.___cxa_increment_exception_refcount = e.__cxa_increment_exception_refcount, ___cxa_bad_cast = Module.___cxa_bad_cast = e.__cxa_bad_cast, ___cxa_bad_typeid = Module.___cxa_bad_typeid = e.__cxa_bad_typeid, ___cxa_allocate_exception = Module.___cxa_allocate_exception = e.__cxa_allocate_exception, ___cxa_free_exception = Module.___cxa_free_exception = e.__cxa_free_exception, ___cxa_init_primary_exception = Module.___cxa_init_primary_exception = e.__cxa_init_primary_exception, ___cxa_get_exception_ptr = Module.___cxa_get_exception_ptr = e.__cxa_get_exception_ptr, _recvfrom = Module._recvfrom = e.recvfrom, _sendto = Module._sendto = e.sendto, ___stack_pointer = Module.___stack_pointer = e.__stack_pointer, ___memory_base = Module.___memory_base = e.__memory_base.value, _LocalBufferBlockPointers = Module._LocalBufferBlockPointers = e.LocalBufferBlockPointers.value, _BufferBlocks = Module._BufferBlocks = e.BufferBlocks.value, _wal_level = Module._wal_level = e.wal_level.value, _CurrentMemoryContext = Module._CurrentMemoryContext = e.CurrentMemoryContext.value, _SnapshotAnyData = Module._SnapshotAnyData = e.SnapshotAnyData.value, _debug_query_string = Module._debug_query_string = e.debug_query_string.value, _maintenance_work_mem = Module._maintenance_work_mem = e.maintenance_work_mem.value, ___table_base = Module.___table_base = e.__table_base.value, __indirect_function_table = wasmTable = e.__indirect_function_table, _CritSectionCount = Module._CritSectionCount = e.CritSectionCount.value, _InterruptPending = Module._InterruptPending = e.InterruptPending.value, _ParallelWorkerNumber = Module._ParallelWorkerNumber = e.ParallelWorkerNumber.value, _pg_number_of_ones = Module._pg_number_of_ones = e.pg_number_of_ones.value, _TopMemoryContext = Module._TopMemoryContext = e.TopMemoryContext.value, _MainLWLockArray = Module._MainLWLockArray = e.MainLWLockArray.value, _CurrentResourceOwner = Module._CurrentResourceOwner = e.CurrentResourceOwner.value, _MyBackendType = Module._MyBackendType = e.MyBackendType.value, _work_mem = Module._work_mem = e.work_mem.value, _pg_global_prng_state = Module._pg_global_prng_state = e.pg_global_prng_state.value, _NBuffers = Module._NBuffers = e.NBuffers.value, _XactIsoLevel = Module._XactIsoLevel = e.XactIsoLevel.value, _MyDatabaseId = Module._MyDatabaseId = e.MyDatabaseId.value, _MyDatabaseTableSpace = Module._MyDatabaseTableSpace = e.MyDatabaseTableSpace.value, _TTSOpsBufferHeapTuple = Module._TTSOpsBufferHeapTuple = e.TTSOpsBufferHeapTuple.value, _RecentXmin = Module._RecentXmin = e.RecentXmin.value, _bsysscan = Module._bsysscan = e.bsysscan.value, _CheckXidAlive = Module._CheckXidAlive = e.CheckXidAlive.value, _TTSOpsHeapTuple = Module._TTSOpsHeapTuple = e.TTSOpsHeapTuple.value, _pgWalUsage = Module._pgWalUsage = e.pgWalUsage.value, _pgBufferUsage = Module._pgBufferUsage = e.pgBufferUsage.value, _error_context_stack = Module._error_context_stack = e.error_context_stack.value, _MyLatch = Module._MyLatch = e.MyLatch.value, _SnapshotSelfData = Module._SnapshotSelfData = e.SnapshotSelfData.value, ___THREW__ = Module.___THREW__ = e.__THREW__.value, ___threwValue = Module.___threwValue = e.__threwValue.value, _PG_exception_stack = Module._PG_exception_stack = e.PG_exception_stack.value, _TTSOpsVirtual = Module._TTSOpsVirtual = e.TTSOpsVirtual.value, _GUC_check_errdetail_string = Module._GUC_check_errdetail_string = e.GUC_check_errdetail_string.value, _MyProc = Module._MyProc = e.MyProc.value, _TransamVariables = Module._TransamVariables = e.TransamVariables.value, _TopTransactionContext = Module._TopTransactionContext = e.TopTransactionContext.value, _InterruptHoldoffCount = Module._InterruptHoldoffCount = e.InterruptHoldoffCount.value, _MyProcPid = Module._MyProcPid = e.MyProcPid.value, _RmgrTable = Module._RmgrTable = e.RmgrTable.value, _process_shared_preload_libraries_in_progress = Module._process_shared_preload_libraries_in_progress = e.process_shared_preload_libraries_in_progress.value, _wal_segment_size = Module._wal_segment_size = e.wal_segment_size.value, _XactReadOnly = Module._XactReadOnly = e.XactReadOnly.value, _XactDeferrable = Module._XactDeferrable = e.XactDeferrable.value, _TopTransactionResourceOwner = Module._TopTransactionResourceOwner = e.TopTransactionResourceOwner.value, _IsBinaryUpgrade = Module._IsBinaryUpgrade = e.IsBinaryUpgrade.value, _arch_module_check_errdetail_string = Module._arch_module_check_errdetail_string = e.arch_module_check_errdetail_string.value, _stdout = Module._stdout = e.stdout.value, _stdin = Module._stdin = e.stdin.value, _creating_extension = Module._creating_extension = e.creating_extension.value, _object_access_hook = Module._object_access_hook = e.object_access_hook.value, _InvalidObjectAddress = Module._InvalidObjectAddress = e.InvalidObjectAddress.value, _check_function_bodies = Module._check_function_bodies = e.check_function_bodies.value, _post_parse_analyze_hook = Module._post_parse_analyze_hook = e.post_parse_analyze_hook.value, _ScanKeywords = Module._ScanKeywords = e.ScanKeywords.value, _None_Receiver = Module._None_Receiver = e.None_Receiver.value, _explain_per_plan_hook = Module._explain_per_plan_hook = e.explain_per_plan_hook.value, _explain_get_index_name_hook = Module._explain_get_index_name_hook = e.explain_get_index_name_hook.value, _explain_per_node_hook = Module._explain_per_node_hook = e.explain_per_node_hook.value, _CacheMemoryContext = Module._CacheMemoryContext = e.CacheMemoryContext.value, _SPI_processed = Module._SPI_processed = e.SPI_processed.value, _SPI_tuptable = Module._SPI_tuptable = e.SPI_tuptable.value, _TTSOpsMinimalTuple = Module._TTSOpsMinimalTuple = e.TTSOpsMinimalTuple.value, _check_password_hook = Module._check_password_hook = e.check_password_hook.value, _ConfigReloadPending = Module._ConfigReloadPending = e.ConfigReloadPending.value, _max_parallel_maintenance_workers = Module._max_parallel_maintenance_workers = e.max_parallel_maintenance_workers.value, _DateStyle = Module._DateStyle = e.DateStyle.value, _ExecutorStart_hook = Module._ExecutorStart_hook = e.ExecutorStart_hook.value, _ExecutorRun_hook = Module._ExecutorRun_hook = e.ExecutorRun_hook.value, _ExecutorFinish_hook = Module._ExecutorFinish_hook = e.ExecutorFinish_hook.value, _ExecutorEnd_hook = Module._ExecutorEnd_hook = e.ExecutorEnd_hook.value, _ExecutorCheckPerms_hook = Module._ExecutorCheckPerms_hook = e.ExecutorCheckPerms_hook.value, _SPI_result = Module._SPI_result = e.SPI_result.value, _stderr = Module._stderr = e.stderr.value, _MyProcPort = Module._MyProcPort = e.MyProcPort.value, _ClientAuthentication_hook = Module._ClientAuthentication_hook = e.ClientAuthentication_hook.value, _set_rel_pathlist_hook = Module._set_rel_pathlist_hook = e.set_rel_pathlist_hook.value, _cpu_tuple_cost = Module._cpu_tuple_cost = e.cpu_tuple_cost.value, _cpu_operator_cost = Module._cpu_operator_cost = e.cpu_operator_cost.value, _seq_page_cost = Module._seq_page_cost = e.seq_page_cost.value, _enable_seqscan = Module._enable_seqscan = e.enable_seqscan.value, _join_path_setup_hook = Module._join_path_setup_hook = e.join_path_setup_hook.value, _planner_hook = Module._planner_hook = e.planner_hook.value, _planner_setup_hook = Module._planner_setup_hook = e.planner_setup_hook.value, _planner_shutdown_hook = Module._planner_shutdown_hook = e.planner_shutdown_hook.value, _build_simple_rel_hook = Module._build_simple_rel_hook = e.build_simple_rel_hook.value, _joinrel_setup_hook = Module._joinrel_setup_hook = e.joinrel_setup_hook.value, _QueryCancelPending = Module._QueryCancelPending = e.QueryCancelPending.value, _ShutdownRequestPending = Module._ShutdownRequestPending = e.ShutdownRequestPending.value, _MyStartTime = Module._MyStartTime = e.MyStartTime.value, _cluster_name = Module._cluster_name = e.cluster_name.value, _ProcDiePending = Module._ProcDiePending = e.ProcDiePending.value, _application_name = Module._application_name = e.application_name.value, _row_security_policy_hook_restrictive = Module._row_security_policy_hook_restrictive = e.row_security_policy_hook_restrictive.value, _row_security_policy_hook_permissive = Module._row_security_policy_hook_permissive = e.row_security_policy_hook_permissive.value, _BufferDescriptors = Module._BufferDescriptors = e.BufferDescriptors.value, _shmem_startup_hook = Module._shmem_startup_hook = e.shmem_startup_hook.value, _ProcessUtility_hook = Module._ProcessUtility_hook = e.ProcessUtility_hook.value, _IntervalStyle = Module._IntervalStyle = e.IntervalStyle.value, _extra_float_digits = Module._extra_float_digits = e.extra_float_digits.value, _ScanKeywordCategories = Module._ScanKeywordCategories = e.ScanKeywordCategories.value, _pg_crc32_table = Module._pg_crc32_table = e.pg_crc32_table.value, _shmem_request_hook = Module._shmem_request_hook = e.shmem_request_hook.value, _z_errmsg = Module._z_errmsg = e.z_errmsg.value, __length_code = Module.__length_code = e._length_code.value, __dist_code = Module.__dist_code = e._dist_code.value, ___heap_base = e.__heap_base.value;
  }
  var wasmImports = { __assert_fail: ___assert_fail, __call_sighandler: ___call_sighandler, __cxa_begin_catch: ___cxa_begin_catch, __cxa_current_primary_exception: ___cxa_current_primary_exception, __cxa_end_catch: ___cxa_end_catch, __cxa_find_matching_catch_2: ___cxa_find_matching_catch_2, __cxa_find_matching_catch_3: ___cxa_find_matching_catch_3, __cxa_rethrow: ___cxa_rethrow, __cxa_rethrow_primary_exception: ___cxa_rethrow_primary_exception, __cxa_throw: ___cxa_throw, __cxa_uncaught_exceptions: ___cxa_uncaught_exceptions, __resumeException: ___resumeException, __syscall_accept4: ___syscall_accept4, __syscall_bind: ___syscall_bind, __syscall_chdir: ___syscall_chdir, __syscall_chmod: ___syscall_chmod, __syscall_connect: ___syscall_connect, __syscall_dup: ___syscall_dup, __syscall_dup3: ___syscall_dup3, __syscall_faccessat: ___syscall_faccessat, __syscall_fadvise64: ___syscall_fadvise64, __syscall_fallocate: ___syscall_fallocate, __syscall_fchmod: ___syscall_fchmod, __syscall_fchmodat2: ___syscall_fchmodat2, __syscall_fchown32: ___syscall_fchown32, __syscall_fchownat: ___syscall_fchownat, __syscall_fcntl64: ___syscall_fcntl64, __syscall_fdatasync: ___syscall_fdatasync, __syscall_fstat64: ___syscall_fstat64, __syscall_ftruncate64: ___syscall_ftruncate64, __syscall_getcwd: ___syscall_getcwd, __syscall_getdents64: ___syscall_getdents64, __syscall_getegid32: ___syscall_getegid32, __syscall_geteuid32: ___syscall_geteuid32, __syscall_getgid32: ___syscall_getgid32, __syscall_getsockname: ___syscall_getsockname, __syscall_getsockopt: ___syscall_getsockopt, __syscall_getuid32: ___syscall_getuid32, __syscall_ioctl: ___syscall_ioctl, __syscall_linkat: ___syscall_linkat, __syscall_listen: ___syscall_listen, __syscall_lstat64: ___syscall_lstat64, __syscall_mkdirat: ___syscall_mkdirat, __syscall_newfstatat: ___syscall_newfstatat, __syscall_openat: ___syscall_openat, __syscall_pipe2: ___syscall_pipe2, __syscall_poll: ___syscall_poll, __syscall_poll_nonblocking: ___syscall_poll_nonblocking, __syscall_readlinkat: ___syscall_readlinkat, __syscall_recvfrom: ___syscall_recvfrom, __syscall_renameat: ___syscall_renameat, __syscall_rmdir: ___syscall_rmdir, __syscall_sendto: ___syscall_sendto, __syscall_setsockopt: ___syscall_setsockopt, __syscall_socket: ___syscall_socket, __syscall_stat64: ___syscall_stat64, __syscall_statfs64: ___syscall_statfs64, __syscall_symlinkat: ___syscall_symlinkat, __syscall_truncate64: ___syscall_truncate64, __syscall_umask: ___syscall_umask, __syscall_unlinkat: ___syscall_unlinkat, __syscall_utimensat: ___syscall_utimensat, _abort_js: __abort_js, _dlopen_js: __dlopen_js, _dlsym_js: __dlsym_js, _emscripten_runtime_keepalive_clear: __emscripten_runtime_keepalive_clear, _emscripten_throw_longjmp: __emscripten_throw_longjmp, _gmtime_js: __gmtime_js, _localtime_js: __localtime_js, _mmap_js: __mmap_js, _munmap_js: __munmap_js, _setitimer_js: __setitimer_js, _tzset_js: __tzset_js, clock_time_get: _clock_time_get, emscripten_date_now: _emscripten_date_now, emscripten_force_exit: _emscripten_force_exit, emscripten_get_heap_max: _emscripten_get_heap_max, emscripten_get_now: _emscripten_get_now, emscripten_resize_heap: _emscripten_resize_heap, environ_get: _environ_get, environ_sizes_get: _environ_sizes_get, exit: _exit, fd_close: _fd_close, fd_fdstat_get: _fd_fdstat_get, fd_pread: _fd_pread, fd_pwrite: _fd_pwrite, fd_read: _fd_read, fd_seek: _fd_seek, fd_sync: _fd_sync, fd_write: _fd_write, getTempRet0: _getTempRet0, getaddrinfo: _getaddrinfo, getnameinfo: _getnameinfo, invoke_di, invoke_i, invoke_id, invoke_ii, invoke_iii, invoke_iiii, invoke_iiiii, invoke_iiiiii, invoke_iiiiiii, invoke_iiiiiiii, invoke_iiiiiiiii, invoke_iiiiiiiiii, invoke_iiiiiiiiiii, invoke_iiiiiiiiiiiiii, invoke_iiiiiiiiiiiiiiiiii, invoke_iiiiiji, invoke_iiiij, invoke_iiij, invoke_iiijjjj, invoke_iij, invoke_iiji, invoke_iijii, invoke_iijj, invoke_iijjjj, invoke_ij, invoke_ijii, invoke_ijiiiii, invoke_ijiiiiii, invoke_ijj, invoke_ijji, invoke_j, invoke_ji, invoke_jii, invoke_jiii, invoke_jiiii, invoke_jiiiii, invoke_jiiiiii, invoke_jiiiiiiiii, invoke_jiij, invoke_jiijj, invoke_jiijjj, invoke_jiijjjj, invoke_jiji, invoke_jjii, invoke_jjiiiii, invoke_v, invoke_vi, invoke_vii, invoke_viii, invoke_viiii, invoke_viiiii, invoke_viiiiii, invoke_viiiiiii, invoke_viiiiiiii, invoke_viiiiiiiii, invoke_viiiiiiiiii, invoke_viiiiiiiiiiii, invoke_viiiiiiiiiiiii, invoke_viiiij, invoke_viiiji, invoke_viij, invoke_viiji, invoke_viijii, invoke_viijiiii, invoke_vij, invoke_viji, invoke_vijiji, invoke_vijjii, invoke_vj, invoke_vji, invoke_vjii, invoke_vjjii, memory: wasmMemory, proc_exit: _proc_exit, random_get: _random_get, sched_yield: _sched_yield, setTempRet0: _setTempRet0 };
  function invoke_ii(e, t2) {
    var _3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2);
    } catch (r3) {
      if (stackRestore(_3), !(r3 instanceof EmscriptenEH)) throw r3;
      _setThrew(1, 0);
    }
  }
  function invoke_vij(e, t2, _3) {
    var r3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3);
    } catch (n3) {
      if (stackRestore(r3), !(n3 instanceof EmscriptenEH)) throw n3;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiii(e, t2, _3, r3, n3, a2) {
    var i2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2);
    } catch (l3) {
      if (stackRestore(i2), !(l3 instanceof EmscriptenEH)) throw l3;
      _setThrew(1, 0);
    }
  }
  function invoke_vi(e, t2) {
    var _3 = stackSave();
    try {
      getWasmTableEntry(e)(t2);
    } catch (r3) {
      if (stackRestore(_3), !(r3 instanceof EmscriptenEH)) throw r3;
      _setThrew(1, 0);
    }
  }
  function invoke_v(e) {
    var t2 = stackSave();
    try {
      getWasmTableEntry(e)();
    } catch (_3) {
      if (stackRestore(t2), !(_3 instanceof EmscriptenEH)) throw _3;
      _setThrew(1, 0);
    }
  }
  function invoke_iii(e, t2, _3) {
    var r3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3);
    } catch (n3) {
      if (stackRestore(r3), !(n3 instanceof EmscriptenEH)) throw n3;
      _setThrew(1, 0);
    }
  }
  function invoke_viii(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      _setThrew(1, 0);
    }
  }
  function invoke_iiii(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      _setThrew(1, 0);
    }
  }
  function invoke_jii(e, t2, _3) {
    var r3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3);
    } catch (n3) {
      if (stackRestore(r3), !(n3 instanceof EmscriptenEH)) throw n3;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_iiiii(e, t2, _3, r3, n3) {
    var a2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3);
    } catch (i2) {
      if (stackRestore(a2), !(i2 instanceof EmscriptenEH)) throw i2;
      _setThrew(1, 0);
    }
  }
  function invoke_i(e) {
    var t2 = stackSave();
    try {
      return getWasmTableEntry(e)();
    } catch (_3) {
      if (stackRestore(t2), !(_3 instanceof EmscriptenEH)) throw _3;
      _setThrew(1, 0);
    }
  }
  function invoke_vii(e, t2, _3) {
    var r3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3);
    } catch (n3) {
      if (stackRestore(r3), !(n3 instanceof EmscriptenEH)) throw n3;
      _setThrew(1, 0);
    }
  }
  function invoke_ji(e, t2) {
    var _3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2);
    } catch (r3) {
      if (stackRestore(_3), !(r3 instanceof EmscriptenEH)) throw r3;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_jiiiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4, s3) {
    var c3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4, s3);
    } catch (p5) {
      if (stackRestore(c3), !(p5 instanceof EmscriptenEH)) throw p5;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_jiiiiii(e, t2, _3, r3, n3, a2, i2) {
    var l3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2);
    } catch (o4) {
      if (stackRestore(l3), !(o4 instanceof EmscriptenEH)) throw o4;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_vji(e, t2, _3) {
    var r3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3);
    } catch (n3) {
      if (stackRestore(r3), !(n3 instanceof EmscriptenEH)) throw n3;
      _setThrew(1, 0);
    }
  }
  function invoke_viiji(e, t2, _3, r3, n3) {
    var a2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3);
    } catch (i2) {
      if (stackRestore(a2), !(i2 instanceof EmscriptenEH)) throw i2;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiij(e, t2, _3, r3, n3) {
    var a2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3);
    } catch (i2) {
      if (stackRestore(a2), !(i2 instanceof EmscriptenEH)) throw i2;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiiiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4, s3, c3, p5, d5, u4) {
    var f3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4, s3, c3, p5, d5, u4);
    } catch (m8) {
      if (stackRestore(f3), !(m8 instanceof EmscriptenEH)) throw m8;
      _setThrew(1, 0);
    }
  }
  function invoke_vijiji(e, t2, _3, r3, n3, a2) {
    var i2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2);
    } catch (l3) {
      if (stackRestore(i2), !(l3 instanceof EmscriptenEH)) throw l3;
      _setThrew(1, 0);
    }
  }
  function invoke_viji(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiii(e, t2, _3, r3, n3, a2) {
    var i2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2);
    } catch (l3) {
      if (stackRestore(i2), !(l3 instanceof EmscriptenEH)) throw l3;
      _setThrew(1, 0);
    }
  }
  function invoke_viiii(e, t2, _3, r3, n3) {
    var a2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3);
    } catch (i2) {
      if (stackRestore(a2), !(i2 instanceof EmscriptenEH)) throw i2;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4) {
    var s3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4);
    } catch (c3) {
      if (stackRestore(s3), !(c3 instanceof EmscriptenEH)) throw c3;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiii(e, t2, _3, r3, n3, a2, i2) {
    var l3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2);
    } catch (o4) {
      if (stackRestore(l3), !(o4 instanceof EmscriptenEH)) throw o4;
      _setThrew(1, 0);
    }
  }
  function invoke_iij(e, t2, _3) {
    var r3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3);
    } catch (n3) {
      if (stackRestore(r3), !(n3 instanceof EmscriptenEH)) throw n3;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiiiiiiiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4, s3, c3, p5, d5, u4, f3, m8, S4, b4) {
    var k5 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4, s3, c3, p5, d5, u4, f3, m8, S4, b4);
    } catch (P6) {
      if (stackRestore(k5), !(P6 instanceof EmscriptenEH)) throw P6;
      _setThrew(1, 0);
    }
  }
  function invoke_jiij(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_iiiiiii(e, t2, _3, r3, n3, a2, i2) {
    var l3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2);
    } catch (o4) {
      if (stackRestore(l3), !(o4 instanceof EmscriptenEH)) throw o4;
      _setThrew(1, 0);
    }
  }
  function invoke_vj(e, t2) {
    var _3 = stackSave();
    try {
      getWasmTableEntry(e)(t2);
    } catch (r3) {
      if (stackRestore(_3), !(r3 instanceof EmscriptenEH)) throw r3;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiij(e, t2, _3, r3, n3, a2) {
    var i2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2);
    } catch (l3) {
      if (stackRestore(i2), !(l3 instanceof EmscriptenEH)) throw l3;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4, s3) {
    var c3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4, s3);
    } catch (p5) {
      if (stackRestore(c3), !(p5 instanceof EmscriptenEH)) throw p5;
      _setThrew(1, 0);
    }
  }
  function invoke_jiijjjj(e, t2, _3, r3, n3, a2, i2) {
    var l3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2);
    } catch (o4) {
      if (stackRestore(l3), !(o4 instanceof EmscriptenEH)) throw o4;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_jiijjj(e, t2, _3, r3, n3, a2) {
    var i2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2);
    } catch (l3) {
      if (stackRestore(i2), !(l3 instanceof EmscriptenEH)) throw l3;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_viij(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4) {
    var s3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4);
    } catch (c3) {
      if (stackRestore(s3), !(c3 instanceof EmscriptenEH)) throw c3;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4, s3, c3) {
    var p5 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4, s3, c3);
    } catch (d5) {
      if (stackRestore(p5), !(d5 instanceof EmscriptenEH)) throw d5;
      _setThrew(1, 0);
    }
  }
  function invoke_jiii(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_iiji(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      _setThrew(1, 0);
    }
  }
  function invoke_iijjjj(e, t2, _3, r3, n3, a2) {
    var i2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2);
    } catch (l3) {
      if (stackRestore(i2), !(l3 instanceof EmscriptenEH)) throw l3;
      _setThrew(1, 0);
    }
  }
  function invoke_iiijjjj(e, t2, _3, r3, n3, a2, i2) {
    var l3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2);
    } catch (o4) {
      if (stackRestore(l3), !(o4 instanceof EmscriptenEH)) throw o4;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiii(e, t2, _3, r3, n3, a2, i2, l3) {
    var o4 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3);
    } catch (s3) {
      if (stackRestore(o4), !(s3 instanceof EmscriptenEH)) throw s3;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiji(e, t2, _3, r3, n3, a2) {
    var i2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2);
    } catch (l3) {
      if (stackRestore(i2), !(l3 instanceof EmscriptenEH)) throw l3;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiii(e, t2, _3, r3, n3, a2, i2, l3) {
    var o4 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3);
    } catch (s3) {
      if (stackRestore(o4), !(s3 instanceof EmscriptenEH)) throw s3;
      _setThrew(1, 0);
    }
  }
  function invoke_iijj(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      _setThrew(1, 0);
    }
  }
  function invoke_jiiii(e, t2, _3, r3, n3) {
    var a2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3);
    } catch (i2) {
      if (stackRestore(a2), !(i2 instanceof EmscriptenEH)) throw i2;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_iiij(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      _setThrew(1, 0);
    }
  }
  function invoke_iijii(e, t2, _3, r3, n3) {
    var a2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3);
    } catch (i2) {
      if (stackRestore(a2), !(i2 instanceof EmscriptenEH)) throw i2;
      _setThrew(1, 0);
    }
  }
  function invoke_jiiiii(e, t2, _3, r3, n3, a2) {
    var i2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2);
    } catch (l3) {
      if (stackRestore(i2), !(l3 instanceof EmscriptenEH)) throw l3;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_j(e) {
    var t2 = stackSave();
    try {
      return getWasmTableEntry(e)();
    } catch (_3) {
      if (stackRestore(t2), !(_3 instanceof EmscriptenEH)) throw _3;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_vjjii(e, t2, _3, r3, n3) {
    var a2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3);
    } catch (i2) {
      if (stackRestore(a2), !(i2 instanceof EmscriptenEH)) throw i2;
      _setThrew(1, 0);
    }
  }
  function invoke_ijji(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4, s3) {
    var c3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4, s3);
    } catch (p5) {
      if (stackRestore(c3), !(p5 instanceof EmscriptenEH)) throw p5;
      _setThrew(1, 0);
    }
  }
  function invoke_jiijj(e, t2, _3, r3, n3) {
    var a2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3);
    } catch (i2) {
      if (stackRestore(a2), !(i2 instanceof EmscriptenEH)) throw i2;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_jiji(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_ijiiiiii(e, t2, _3, r3, n3, a2, i2, l3) {
    var o4 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3);
    } catch (s3) {
      if (stackRestore(o4), !(s3 instanceof EmscriptenEH)) throw s3;
      _setThrew(1, 0);
    }
  }
  function invoke_viijii(e, t2, _3, r3, n3, a2) {
    var i2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2);
    } catch (l3) {
      if (stackRestore(i2), !(l3 instanceof EmscriptenEH)) throw l3;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiji(e, t2, _3, r3, n3, a2, i2) {
    var l3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2);
    } catch (o4) {
      if (stackRestore(l3), !(o4 instanceof EmscriptenEH)) throw o4;
      _setThrew(1, 0);
    }
  }
  function invoke_viijiiii(e, t2, _3, r3, n3, a2, i2, l3) {
    var o4 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3);
    } catch (s3) {
      if (stackRestore(o4), !(s3 instanceof EmscriptenEH)) throw s3;
      _setThrew(1, 0);
    }
  }
  function invoke_vijjii(e, t2, _3, r3, n3, a2) {
    var i2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2);
    } catch (l3) {
      if (stackRestore(i2), !(l3 instanceof EmscriptenEH)) throw l3;
      _setThrew(1, 0);
    }
  }
  function invoke_vjii(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      _setThrew(1, 0);
    }
  }
  function invoke_ijj(e, t2, _3) {
    var r3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3);
    } catch (n3) {
      if (stackRestore(r3), !(n3 instanceof EmscriptenEH)) throw n3;
      _setThrew(1, 0);
    }
  }
  function invoke_jjiiiii(e, t2, _3, r3, n3, a2, i2) {
    var l3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2);
    } catch (o4) {
      if (stackRestore(l3), !(o4 instanceof EmscriptenEH)) throw o4;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_viiiiiiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4, s3, c3, p5, d5) {
    var u4 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4, s3, c3, p5, d5);
    } catch (f3) {
      if (stackRestore(u4), !(f3 instanceof EmscriptenEH)) throw f3;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiiiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4, s3, c3, p5, d5, u4) {
    var f3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4, s3, c3, p5, d5, u4);
    } catch (m8) {
      if (stackRestore(f3), !(m8 instanceof EmscriptenEH)) throw m8;
      _setThrew(1, 0);
    }
  }
  function invoke_di(e, t2) {
    var _3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2);
    } catch (r3) {
      if (stackRestore(_3), !(r3 instanceof EmscriptenEH)) throw r3;
      _setThrew(1, 0);
    }
  }
  function invoke_id(e, t2) {
    var _3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2);
    } catch (r3) {
      if (stackRestore(_3), !(r3 instanceof EmscriptenEH)) throw r3;
      _setThrew(1, 0);
    }
  }
  function invoke_ijii(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      _setThrew(1, 0);
    }
  }
  function invoke_ijiiiii(e, t2, _3, r3, n3, a2, i2) {
    var l3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2);
    } catch (o4) {
      if (stackRestore(l3), !(o4 instanceof EmscriptenEH)) throw o4;
      _setThrew(1, 0);
    }
  }
  function invoke_ij(e, t2) {
    var _3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2);
    } catch (r3) {
      if (stackRestore(_3), !(r3 instanceof EmscriptenEH)) throw r3;
      _setThrew(1, 0);
    }
  }
  function invoke_jjii(e, t2, _3, r3) {
    var n3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3);
    } catch (a2) {
      if (stackRestore(n3), !(a2 instanceof EmscriptenEH)) throw a2;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_iiiiiiiiiii(e, t2, _3, r3, n3, a2, i2, l3, o4, s3, c3) {
    var p5 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _3, r3, n3, a2, i2, l3, o4, s3, c3);
    } catch (d5) {
      if (stackRestore(p5), !(d5 instanceof EmscriptenEH)) throw d5;
      _setThrew(1, 0);
    }
  }
  function callMain(e = []) {
    var t2 = resolveGlobalSymbol("main").sym;
    if (t2) {
      e.unshift(thisProgram);
      var _3 = e.length, r3 = stackAlloc((_3 + 1) * 4), n3 = r3;
      for (var a2 of e) HEAPU32[n3 >> 2] = stringToUTF8OnStack(a2), n3 += 4;
      HEAPU32[n3 >> 2] = 0;
      try {
        var i2 = t2(_3, r3);
        return exitJS(i2, true), i2;
      } catch (l3) {
        return handleException(l3);
      }
    }
  }
  async function run(e = programArgs) {
    if (preRun(), runDependencies && await resolveRunDependencies(), !ABORT) {
      initRuntime(), Module.onRuntimeInitialized?.();
      var t2 = Module.noInitialRun || true;
      t2 || callMain(e), postRun();
    }
  }
  var wasmExports;
  return wasmExports = await createWasm(), await run(), quit_ = (e, t2) => {
    throw t2;
  }, Module;
}
var je2 = ot2;
var We2 = je2;
var K3 = class {
  constructor(t2 = { results: [], throwOnError: false, onNotice: void 0, databaseError: null }) {
    this.results = [];
    this.throwOnError = false;
    this.databaseError = null;
    this.results = t2.results || [], this.throwOnError = t2.throwOnError || false, this.onNotice = t2.onNotice, this.databaseError = t2.databaseError === void 0 ? null : t2.databaseError;
  }
};
var G2;
var Q3;
var $4;
var J3;
var Z2;
var x6;
var ne3;
var be3;
var ve2;
var ae2;
var ie3;
var le2;
var ue2;
var oe3;
var w6;
var W4;
var D8;
var ee3;
var se;
var I3;
var de2;
var j5;
var U6;
var O3;
var N4;
var pe2;
var ge2;
var fe;
var te2;
var h3;
var Ce3;
var Ae3;
var Ve2;
var Xe2;
var Ye2;
var Ke2;
var Qe2;
var Ie3;
var $e2;
var L6;
var Je2;
var Ze2;
var Re3;
var xe2;
var we2;
var et2;
var z6 = class z7 extends z2 {
  constructor(_3 = {}, r3 = {}) {
    super();
    R(this, h3);
    this.POSTGRES_MAIN_LONGJMP = 100;
    this.PGLITE_EXIT_ALIVE = 99;
    R(this, G2);
    R(this, Q3, false);
    R(this, $4, false);
    R(this, J3, false);
    R(this, Z2, false);
    R(this, x6, new V2());
    R(this, ne3, new V2());
    R(this, be3, new V2());
    R(this, ve2, new V2());
    R(this, ae2, false);
    R(this, ie3);
    this.debug = 0;
    R(this, le2);
    R(this, ue2, []);
    R(this, oe3, new de());
    R(this, w6);
    R(this, W4);
    R(this, D8, /* @__PURE__ */ new Map());
    R(this, ee3, /* @__PURE__ */ new Set());
    R(this, se, -1);
    R(this, I3, new K3());
    R(this, de2, -1);
    R(this, j5, []);
    R(this, U6, 0);
    R(this, O3, new Uint8Array(0));
    R(this, N4, 0);
    R(this, pe2, -1);
    R(this, ge2, -1);
    R(this, fe, -1);
    this.externalCommandStreamFd = null;
    R(this, te2, false);
    typeof _3 == "string" ? r3 = { dataDir: _3, ...r3 } : r3 = _3, this.dataDir = r3.dataDir, r3.parsers !== void 0 && (this.parsers = { ...this.parsers, ...r3.parsers }), r3.serializers !== void 0 && (this.serializers = { ...this.serializers, ...r3.serializers }), r3?.debug !== void 0 && (this.debug = r3.debug), r3?.relaxedDurability !== void 0 && x(this, Z2, r3.relaxedDurability), x(this, le2, r3.extensions ?? {}), this.waitReady = T(this, h3, Ve2).call(this, r3 ?? {});
  }
  get ENV() {
    return this.mod?.ENV;
  }
  static async create(_3, r3) {
    let n3 = typeof _3 == "string" ? { dataDir: _3, ...r3 ?? {} } : _3 ?? r3 ?? {}, a2 = new z7(n3);
    return await a2.waitReady, a2;
  }
  handleExternalCmd(_3, r3) {
    if (_3.startsWith("locale -a") && r3 === "r") {
      let n3 = this.mod.stringToUTF8OnStack("/pglite/locale-a"), a2 = this.mod.stringToUTF8OnStack(r3);
      return this.mod._fopen(n3, a2);
    }
    throw new Error("Unhandled cmd");
  }
  get Module() {
    return this.mod;
  }
  get ready() {
    return h(this, Q3) && !h(this, $4) && !h(this, J3);
  }
  get closed() {
    return h(this, J3);
  }
  async close() {
    await this._checkReady(), await h(this, ne3).runExclusive(async () => {
      await h(this, x6).runExclusive(async () => {
        await this._checkReady(), x(this, $4, true);
      });
    });
    for (let _3 of h(this, ue2)) await _3();
    try {
      this.mod._pgl_setPGliteActive(0), await this.execProtocol(Je.end()), this.mod._pgl_run_atexit_funcs();
    } catch (_3) {
      let r3 = _3;
      r3.name === "ExitStatus" && r3.status === 0 || T(this, h3, L6).call(this, "An error occured while closing the db", _3.toString());
    } finally {
      this.mod.removeFunction(h(this, de2)), this.mod.removeFunction(h(this, se));
    }
    await this.fs.closeFs(), x(this, J3, true), x(this, $4, false), x(this, Q3, false), x(this, te2, false);
    try {
      this.mod._emscripten_force_exit(0);
    } catch (_3) {
      T(this, h3, L6).call(this, _3), _3.status !== 0 && T(this, h3, L6).call(this, "Error when exiting", _3.toString());
    } finally {
      this.mod = void 0;
    }
  }
  async [Symbol.asyncDispose]() {
    await this.close();
  }
  async _handleBlob(_3) {
    x(this, w6, _3 ? await _3.arrayBuffer() : void 0);
  }
  async _cleanupBlob() {
    x(this, w6, void 0);
  }
  async _getWrittenBlob() {
    if (!h(this, W4)) return;
    let _3 = new Blob(h(this, W4));
    return x(this, W4, void 0), _3;
  }
  async _checkReady() {
    if (h(this, $4)) throw new Error("PGlite is closing");
    if (h(this, J3)) throw new Error("PGlite is closed");
    h(this, Q3) || await this.waitReady;
  }
  execProtocolRawSync(_3) {
    let r3 = this.mod;
    if (x(this, U6, 0), x(this, N4, 0), x(this, j5, _3), h(this, G2) || x(this, G2, T(this, h3, Qe2)), h(this, O3).length !== z7.DEFAULT_RECV_BUF_SIZE && x(this, O3, new Uint8Array(z7.DEFAULT_RECV_BUF_SIZE)), _3[0] === 88) return new Uint8Array(0);
    if (_3[0] === 0) return T(this, h3, et2).call(this, _3);
    try {
      for (; h(this, U6) < _3.length || r3._pq_buffer_remaining_data() > 0; ) {
        let n3;
        try {
          n3 = r3.stackSave(), r3._PostgresMainLoopOnce();
        } catch (a2) {
          r3.stackRestore(n3), a2.status === this.POSTGRES_MAIN_LONGJMP && r3._PostgresMainLongJmp();
        }
      }
    } finally {
      r3._PostgresSendReadyForQueryIfNecessary(), r3._pgl_pq_flush();
    }
    return x(this, j5, []), h(this, N4) ? new Uint8Array(h(this, O3).subarray(0, h(this, N4))) : new Uint8Array(0);
  }
  async execProtocolRaw(_3, { syncToFs: r3 = true } = {}) {
    let n3 = this.execProtocolRawSync(_3);
    return r3 && await this.syncToFs(), n3;
  }
  async execProtocolRawStream(_3, { syncToFs: r3 = true, onRawData: n3 }) {
    x(this, G2, (a2) => (n3(a2), a2.length));
    try {
      this.execProtocolRawSync(_3);
    } finally {
      x(this, G2, void 0);
    }
    r3 && await this.syncToFs();
  }
  async execProtocol(_3, { syncToFs: r3 = true, throwOnError: n3 = true, onNotice: a2 } = {}) {
    x(this, I3, new K3({ throwOnError: n3, onNotice: a2 }));
    let i2 = await this.execProtocolRaw(_3, { syncToFs: r3 }), l3 = h(this, I3).databaseError, o4 = { messages: h(this, I3).results, data: i2 };
    if (x(this, I3, new K3()), x(this, G2, void 0), n3 && l3) throw x(this, oe3, new de()), l3;
    return o4;
  }
  async execProtocolStream(_3, { syncToFs: r3, throwOnError: n3 = true, onNotice: a2 } = {}) {
    x(this, I3, new K3({ throwOnError: n3, onNotice: a2 })), x(this, G2, T(this, h3, Ie3)), await this.execProtocolRaw(_3, { syncToFs: r3 });
    let i2 = h(this, I3).databaseError, l3 = h(this, I3).results;
    if (x(this, I3, new K3()), x(this, G2, void 0), n3 && i2) throw x(this, oe3, new de()), i2;
    return l3;
  }
  isInTransaction() {
    return this.mod._IsTransactionBlock() !== 0;
  }
  async syncToFs() {
    if (h(this, ae2)) {
      h(this, Z2) || await h(this, ie3);
      return;
    }
    x(this, ae2, true), x(this, ie3, (async () => {
      await h(this, ve2).runExclusive(async () => {
        x(this, ae2, false), await this.fs.syncToFs(h(this, Z2));
      });
    })()), h(this, Z2) || await h(this, ie3);
  }
  async listen(_3, r3, n3) {
    return this._runExclusiveListen(() => T(this, h3, Je2).call(this, _3, r3, n3));
  }
  async unlisten(_3, r3, n3) {
    return this._runExclusiveListen(() => T(this, h3, Ze2).call(this, _3, r3, n3));
  }
  onNotification(_3) {
    return h(this, ee3).add(_3), () => {
      h(this, ee3).delete(_3);
    };
  }
  offNotification(_3) {
    h(this, ee3).delete(_3);
  }
  async dumpDataDir(_3, r3 = true) {
    return await h(this, x6).runExclusive(async () => {
      await this._checkReady(), r3 && await T(this, h3, Re3).call(this);
      let a2 = this.dataDir?.split("/").pop() ?? "pgdata";
      return this.fs.dumpTar(a2, _3);
    });
  }
  _runExclusiveQuery(_3) {
    return h(this, x6).runExclusive(_3);
  }
  _runExclusiveTransaction(_3) {
    return h(this, ne3).runExclusive(_3);
  }
  async clone(_3 = true) {
    return await h(this, x6).runExclusive(async () => (await this._checkReady(), _3 && await T(this, h3, Re3).call(this), z7.create({ pgDataProxyFs: { fs: this.Module.FS, readOnly: true, pgDataPath: L3 }, extensions: h(this, le2) })));
  }
  _runExclusiveListen(_3) {
    return h(this, be3).runExclusive(_3);
  }
  callMain(_3) {
    return this.mod.callMain(_3);
  }
  copyToFS(_3, r3, n3) {
    ce2(this.mod.FS, _3, r3, n3);
  }
};
G2 = /* @__PURE__ */ new WeakMap(), Q3 = /* @__PURE__ */ new WeakMap(), $4 = /* @__PURE__ */ new WeakMap(), J3 = /* @__PURE__ */ new WeakMap(), Z2 = /* @__PURE__ */ new WeakMap(), x6 = /* @__PURE__ */ new WeakMap(), ne3 = /* @__PURE__ */ new WeakMap(), be3 = /* @__PURE__ */ new WeakMap(), ve2 = /* @__PURE__ */ new WeakMap(), ae2 = /* @__PURE__ */ new WeakMap(), ie3 = /* @__PURE__ */ new WeakMap(), le2 = /* @__PURE__ */ new WeakMap(), ue2 = /* @__PURE__ */ new WeakMap(), oe3 = /* @__PURE__ */ new WeakMap(), w6 = /* @__PURE__ */ new WeakMap(), W4 = /* @__PURE__ */ new WeakMap(), D8 = /* @__PURE__ */ new WeakMap(), ee3 = /* @__PURE__ */ new WeakMap(), se = /* @__PURE__ */ new WeakMap(), I3 = /* @__PURE__ */ new WeakMap(), de2 = /* @__PURE__ */ new WeakMap(), j5 = /* @__PURE__ */ new WeakMap(), U6 = /* @__PURE__ */ new WeakMap(), O3 = /* @__PURE__ */ new WeakMap(), N4 = /* @__PURE__ */ new WeakMap(), pe2 = /* @__PURE__ */ new WeakMap(), ge2 = /* @__PURE__ */ new WeakMap(), fe = /* @__PURE__ */ new WeakMap(), te2 = /* @__PURE__ */ new WeakMap(), h3 = /* @__PURE__ */ new WeakSet(), Ce3 = function(_3) {
  this.debug && console.debug(_3);
}, Ae3 = function(_3) {
  this.debug && console.error(_3);
}, Ve2 = async function(_3) {
  if (_3.fs) this.fs = _3.fs;
  else {
    let { dataDir: d5, fsType: u4 } = Ue3(_3.dataDir);
    this.fs = await He3(d5, u4);
  }
  let r3 = {}, n3 = [], a2 = [...this.debug ? ["-d", this.debug.toString()] : []];
  _3.pgliteWasmModule || w2.startArtifactDownload(new URL("./pglite.wasm", import.meta.url)), _3.initdbWasmModule || w2.startArtifactDownload(new URL("./initdb.wasm", import.meta.url));
  let i2 = _3.fsBundle ? _3.fsBundle.arrayBuffer() : w2.getFsBundle(new URL("./pglite.data", import.meta.url)), l3;
  i2.then((d5) => {
    l3 = d5;
  });
  let o4 = new WebAssembly.Memory({ initial: _3.initialMemory ? _3.initialMemory / (64 * 1024) : 2048, maximum: 32768 }), s3 = { thisProgram: mt2, PGLITE_ENV: {}, WASM_PREFIX: w2.WASM_PREFIX, arguments: a2, noExitRuntime: true, wasmMemory: o4, stdin: () => null, print: (d5) => {
    if (_3.onStdout && _3.onStdout(d5)) return T(this, h3, Ce3).call(this, d5);
    T(this, h3, Ce3).call(this, d5);
  }, printErr: (d5) => {
    if (_3.onStderr && _3.onStderr(d5)) return T(this, h3, Ae3).call(this, d5);
    T(this, h3, Ae3).call(this, d5);
  }, instantiateWasm: (d5, u4) => (w2.instantiateWasm(d5, _3.pgliteWasmModule ?? (() => new URL("./pglite.wasm", import.meta.url))).then(({ instance: f3, module: m8 }) => {
    u4(f3, m8);
  }), {}), getPreloadedPackage: (d5, u4) => {
    if (d5 === "pglite.data") {
      if (l3.byteLength !== u4) throw new Error(`Invalid FS bundle size: ${l3.byteLength} !== ${u4}`);
      return l3;
    }
    throw new Error(`Unknown package: ${d5}`);
  }, preRun: [(d5) => {
    d5.onRuntimeInitialized = () => {
      T(this, h3, Ke2).call(this, d5);
    };
  }, (d5) => {
    let u4 = d5.FS.makedev(64, 0), f3 = { open: (m8) => {
    }, close: (m8) => {
    }, read: (m8, S4, b4, k5, P6) => {
      let M3 = h(this, w6);
      if (!M3) throw new Error("No /dev/blob File or Blob provided to read from");
      let C4 = new Uint8Array(M3);
      if (P6 >= C4.length) return 0;
      let v5 = Math.min(C4.length - P6, k5);
      for (let H4 = 0; H4 < v5; H4++) S4[b4 + H4] = C4[P6 + H4];
      return v5;
    }, write: (m8, S4, b4, k5, P6) => (h(this, W4) ?? x(this, W4, []), h(this, W4).push(S4.slice(b4, b4 + k5)), k5), llseek: (m8, S4, b4) => {
      let k5 = h(this, w6);
      if (!k5) throw new Error("No /dev/blob File or Blob provided to llseek");
      let P6 = S4;
      if (b4 === 1 ? P6 += m8.position : b4 === 2 && (P6 = new Uint8Array(k5).length), P6 < 0) throw new d5.FS.ErrnoError(28);
      return P6;
    } };
    d5.FS.registerDevice(u4, f3), d5.FS.mkdev("/dev/blob", u4);
  }, (d5) => {
    d5.ENV.HOME = "/home/postgres", d5.ENV.USER = "postgres", d5.ENV.LOGNAME = "postgres", d5.ENV.PGDATA = L3, d5.ENV.PGUSER = _3.username ?? "postgres", d5.ENV.PGDATABASE = _3.database ?? "postgres", d5.ENV.LANG = d5.ENV.LC_COLLATE = d5.ENV.LC_CTYPE = "en_US.UTF-8", d5.ENV.TZ = "UTC", d5.ENV.PGTZ = "UTC", d5.ENV.PGCLIENTENCODING = "UTF8", d5.ENV.ICU_DATA = Cr, d5.PGLITE_ENV && Object.assign(d5.ENV, d5.PGLITE_ENV);
  }, (d5) => {
    if (_3.pgDataProxyFs) if (_3.pgDataProxyFs.readOnly) {
      let u4 = `/tmp/_pgDataProxyFs_${Date.now()}`;
      try {
        d5.FS.mkdir(u4), d5.FS.mount(d5.PROXYFS, { root: _3.pgDataProxyFs.pgDataPath ?? L3, fs: _3.pgDataProxyFs.fs }, u4), w2.copyDir(d5.FS, u4, L3, true), d5.FS.unmount(u4);
      } finally {
        d5.FS.rmdir(u4);
      }
    } else d5.FS.mkdirTree(L3), d5.FS.mount(d5.PROXYFS, { root: _3.pgDataProxyFs.pgDataPath ?? L3, fs: _3.pgDataProxyFs.fs }, L3);
  }] }, { emscriptenOpts: c3 } = await this.fs.init(this, s3);
  s3 = c3;
  let p5 = [];
  for (let [d5, u4] of Object.entries(h(this, le2))) if (u4 instanceof URL) r3[d5] = Pe3(u4);
  else {
    let f3 = await u4.setup(this, s3);
    if (f3.emscriptenOpts && (s3 = f3.emscriptenOpts), f3.namespaceObj) {
      let m8 = this;
      m8[d5] = f3.namespaceObj;
    }
    f3.bundlePath && (r3[d5] = Pe3(f3.bundlePath)), f3.init && n3.push(f3.init), f3.close && h(this, ue2).push(f3.close), p5.push(...f3.sharedPreloadLibraries ?? []);
  }
  if (s3.pg_extensions = r3, await i2, this.mod = await We2(s3), this.mod.FS.chmod("/home/postgres/.pgpass", 384), this.mod.FS.chmod(Hr, 365), this.mod.FS.chmod(mt2, 365), await this.fs.initialSyncFs(), _3.icuDataDir && await T(this, h3, Ye2).call(this, _3.icuDataDir), _3.noInitDb !== true) {
    if (_3.loadDataDir) {
      if (w2.pathExists(this.mod.FS, L3 + "/PG_VERSION")) throw new Error("Database already exists, cannot load from tarball");
      T(this, h3, L6).call(this, "pglite: loading data from tarball"), await $r(this.mod.FS, _3.loadDataDir, L3);
    } else if (w2.pathExists(this.mod.FS, L3 + "/PG_VERSION")) T(this, h3, L6).call(this, "pglite: found DB, resuming");
    else {
      T(this, h3, L6).call(this, "pglite: no db in filesystem, running initdb");
      let d5 = { ..._3 };
      d5.noInitDb = true, d5.dataDir = void 0, d5.extensions = void 0, d5.loadDataDir = void 0, d5.fs = void 0;
      let u4 = this.fs instanceof re;
      u4 && (this.mod.FS.mkdirTree(L3, 448), d5.pgDataProxyFs = { fs: this.mod.FS, readOnly: false, pgDataPath: L3 });
      let f3 = await z6.create(d5);
      try {
        let m8 = await pt2({ pg: f3, debug: _3.debug, wasmModule: _3.initdbWasmModule, args: _3.initDbStartParams });
        if (m8.exitCode !== 0 && !m8.stderr.includes("exists but is not empty")) throw new Error("INITDB failed to initialize: " + m8.stderr);
        if (!u4) {
          let S4 = await f3.dumpDataDir("none");
          await $r(this.mod.FS, S4, L3);
        }
      } finally {
        await f3.close();
      }
      await this.syncToFs();
    }
    await Ge2(this.mod, (...d5) => T(this, h3, L6).call(this, ...d5)), T(this, h3, Xe2).call(this, p5, _3), this.mod._pgl_setPGliteActive(1), T(this, h3, we2).call(this, { pgDataFolder: L3, startParams: [..._3.startParams || z6.defaultStartParams, ...this.debug ? ["-d", this.debug.toString()] : []] }), T(this, h3, xe2).call(this), x(this, Q3, true), _3.username && await this.exec(`SET ROLE ${_3.username};`), await this._initArrayTypes();
    for (let d5 of n3) await d5();
  }
}, Xe2 = function(_3, r3) {
  if (_3.length && !r3.postgresqlconf && (r3.postgresqlconf = new Array()), r3.postgresqlconf) {
    let n3 = typeof r3.postgresqlconf == "string" ? r3.postgresqlconf : r3.postgresqlconf.join(`
`);
    if (_3.length) {
      let a2 = n3.match(/^(shared_preload_libraries\s*=\s*)(.*)$/m);
      if (a2) {
        let i2 = a2[2].match(/^'((?:[^']|'')*)'/), l3 = (i2 ? i2[1].replace(/''/g, "'") : a2[2].split("#")[0]).split(",").map((s3) => s3.trim()).filter((s3) => s3.length > 0), o4 = [.../* @__PURE__ */ new Set([...l3, ..._3])];
        n3 = n3.replace(a2[0], () => `${a2[1]}'${o4.join(",").replace(/'/g, "''")}'`);
      } else n3 += `
shared_preload_libraries='${_3.join(",")}'`;
    }
    ce2(this.mod.FS, `${L3}/postgresql.conf`, new TextEncoder().encode(n3));
  }
}, Ye2 = async function(_3) {
  T(this, h3, L6).call(this, `pglite: icuDataDir specified, removing default icu data dir at ${Cr}`), w2.rmdirRecursive(this.mod.FS, Cr), T(this, h3, L6).call(this, `pglite: loading icu data from tarball ${_3}`), this.mod.FS.mkdirTree(Cr), await $r(this.mod.FS, _3, Cr);
}, Ke2 = function(_3) {
  x(this, pe2, _3.addFunction((r3) => (T(this, h3, L6).call(this, `Postgres tried to execute ${_3.UTF8ToString(r3)}, returning 1.`), 1), "pi")), _3._pgl_set_system_fn(h(this, pe2)), x(this, ge2, _3.addFunction((r3, n3) => {
    let a2 = _3.UTF8ToString(n3), i2 = _3.UTF8ToString(r3);
    return this.externalCommandStreamFd = this.handleExternalCmd(i2, a2), this.externalCommandStreamFd;
  }, "ppp")), _3._pgl_set_popen_fn(h(this, ge2)), x(this, fe, _3.addFunction((r3) => {
    if (r3 === this.externalCommandStreamFd) this.mod._fclose(this.externalCommandStreamFd), this.externalCommandStreamFd = null;
    else throw `Unhandled pclose ${r3}`;
    T(this, h3, L6).call(this, "pclose_fn", r3);
  }, "pi")), _3._pgl_set_pclose_fn(h(this, fe)), x(this, se, _3.addFunction((r3, n3) => {
    let a2;
    try {
      a2 = this.mod.HEAPU8.subarray(r3, r3 + n3);
    } catch (i2) {
      throw console.error("error", i2), i2;
    }
    return h(this, G2).call(this, a2);
  }, "ipi")), x(this, de2, _3.addFunction((r3, n3) => {
    let a2 = h(this, j5).length - h(this, U6);
    return a2 > n3 && (a2 = n3), this.mod.HEAPU8.set(h(this, j5).subarray(h(this, U6), h(this, U6) + a2), r3), x(this, U6, h(this, U6) + a2), a2;
  }, "ipi")), _3._pgl_set_rw_cbs(h(this, de2), h(this, se));
}, Qe2 = function(_3) {
  let r3 = _3.slice(), n3 = h(this, N4) + r3.length;
  if (n3 > h(this, O3).length) {
    let a2 = h(this, O3).length + (h(this, O3).length >> 1) + n3;
    n3 > z6.MAX_BUFFER_SIZE && (n3 = z6.MAX_BUFFER_SIZE);
    let i2 = new Uint8Array(a2);
    i2.set(h(this, O3).subarray(0, h(this, N4))), x(this, O3, i2);
  }
  return h(this, O3).set(r3, h(this, N4)), x(this, N4, h(this, N4) + r3.length), T(this, h3, Ie3).call(this, r3);
}, Ie3 = function(_3) {
  return h(this, oe3).parse(_3, (r3) => {
    let n3 = T(this, h3, $e2).call(this, r3);
    n3 && h(this, I3).results.push(n3);
  }), _3.length;
}, $e2 = function(_3) {
  if (!h(this, I3).databaseError) {
    if (_3 instanceof V) h(this, I3).throwOnError && (h(this, I3).databaseError = _3);
    else if (_3 instanceof ne) this.debug > 0 && console.warn(_3), h(this, I3).onNotice && h(this, I3).onNotice(_3);
    else if (_3 instanceof X) {
      let r3 = h(this, D8).get(_3.channel);
      r3 && r3.forEach((n3) => {
        queueMicrotask(() => n3(_3.payload));
      }), h(this, ee3).forEach((n3) => {
        queueMicrotask(() => n3(_3.channel, _3.payload));
      });
    }
    return _3;
  }
  return null;
}, L6 = function(..._3) {
  this.debug > 0 && console.log(..._3);
}, Je2 = async function(_3, r3, n3) {
  let a2 = w2.toPostgresName(_3), i2 = n3 ?? this;
  h(this, D8).has(a2) || h(this, D8).set(a2, /* @__PURE__ */ new Set()), h(this, D8).get(a2).add(r3);
  try {
    await i2.exec(`LISTEN ${_3}`);
  } catch (l3) {
    throw h(this, D8).get(a2).delete(r3), h(this, D8).get(a2)?.size === 0 && h(this, D8).delete(a2), l3;
  }
  return async (l3) => {
    await this.unlisten(a2, r3, l3);
  };
}, Ze2 = async function(_3, r3, n3) {
  let a2 = w2.toPostgresName(_3), i2 = n3 ?? this, l3 = async () => {
    await i2.exec(`UNLISTEN ${_3}`), h(this, D8).get(a2)?.size === 0 && h(this, D8).delete(a2);
  };
  r3 ? (h(this, D8).get(a2)?.delete(r3), h(this, D8).get(a2)?.size === 0 && await l3()) : await l3();
}, Re3 = async function() {
  if (!(!h(this, te2) || h(this, ne3).isLocked())) try {
    await this.execProtocol(Je.query("CHECKPOINT"), { syncToFs: false, throwOnError: false });
  } catch {
  }
}, xe2 = function() {
  if (h(this, te2)) throw new Error("PGlite single mode already running");
  this.mod._pgl_startPGlite(), x(this, te2, true);
}, we2 = function(_3) {
  let r3 = [..._3.startParams, "-D", _3.pgDataFolder, this.mod.ENV.PGDATABASE], n3 = -1;
  if (n3 = this.mod.callMain(r3), n3 !== this.PGLITE_EXIT_ALIVE) throw new Error("PGlite failed to initialize properly");
}, et2 = function(_3) {
  x(this, U6, 0), x(this, N4, 0), x(this, j5, _3);
  let r3 = this.mod._pgl_getMyProcPort();
  if (this.mod._ProcessStartupPacket(r3, true, true) !== 0) throw new Error(`Cannot process startup packet + ${_3.toString()}`);
  return this.mod._pgl_sendConnData(), this.mod._pgl_pq_flush(), x(this, j5, []), h(this, N4) ? h(this, O3).subarray(0, h(this, N4)) : new Uint8Array(0);
}, z6.paths = { PG_ROOT: R3, PGDATA: L3, ICU_DATA_PATH: Cr, INITDB_EXE_PATH: Hr, POSTGRES_EXE_PATH: mt2 }, z6.DEFAULT_RECV_BUF_SIZE = 1 * 1024 * 1024, z6.MAX_BUFFER_SIZE = Math.pow(2, 30), z6.defaultStartParams = ["--single", "-F", "-O", "-j", "-c", "search_path=public", "-c", "exit_on_error=false", "-c", "log_checkpoints=false", "-c", "max_worker_processes=0", "-c", "max_parallel_workers=0", "-c", "max_parallel_workers_per_gather=0", "-c", "io_method=sync", "-c", "max_parallel_maintenance_workers=0"];
var Ee2 = z6;

// node_modules/@electric-sql/pglite/dist/index.js
init_chunk_7UUTIDJI();
init_chunk_I3XONW5N();
init_chunk_QYLHZBC4();
u();
u();

// src/api-vorschau.js
function vorschau(db, dauerhaft = false) {
  const KONTO = "kammklar-entwurf-konto";
  let ich = null;
  if (dauerhaft) try {
    ich = JSON.parse(localStorage.getItem(KONTO));
  } catch {
  }
  const merken = (k5) => {
    ich = k5;
    if (dauerhaft) try {
      localStorage.setItem(KONTO, JSON.stringify(k5));
    } catch {
    }
  };
  const gehasht = async (p5) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(p5)))].map((b4) => b4.toString(16).padStart(2, "0")).join("");
  const als = async (sql, werte = []) => {
    const zeilen = await transaktion(sql, werte);
    if (dauerhaft) await db.syncToFs();
    return zeilen;
  };
  const transaktion = (sql, werte) => db.transaction(async (tx) => {
    await tx.query(`select set_config('request.uid', $1, true)`, [ich?.id || ""]);
    await tx.exec(`set local role ${ich ? "authenticated" : "anon"}`);
    return (await tx.query(sql, werte)).rows;
  });
  const nr = (n3) => "$" + n3;
  const tageAlsText = (z8) => {
    for (const k5 in z8) if (z8[k5] instanceof Date) z8[k5] = z8[k5].toISOString().slice(0, 10);
    return z8;
  };
  return {
    beiPasswortLink: () => {
    },
    wer: async () => {
      if (ich && !(await db.query("select 1 from auth.users where id = $1", [ich.id])).rows.length) merken(null);
      return ich;
    },
    registrieren: async (email, passwort) => {
      const r3 = (await db.query("insert into auth.users (email, passwort) values ($1,$2) on conflict do nothing returning id, email", [email, await gehasht(passwort)])).rows[0];
      if (!r3) throw new Error("Diese E-Mail hat schon ein Konto. Bitte anmelden.");
      merken(r3);
      return { bestaetigen: false };
    },
    anmelden: async (email, passwort) => {
      const r3 = (await db.query("select id, email from auth.users where email = $1 and passwort = $2", [email, await gehasht(passwort)])).rows[0];
      if (!r3) throw new Error("E-Mail oder Passwort stimmt nicht");
      merken(r3);
    },
    abmelden: async () => merken(null),
    vergessen: async () => {
    },
    passwortNeu: async (p5) => {
      await db.query("update auth.users set passwort = $1 where id = $2", [await gehasht(p5), ich.id]);
    },
    rpc: async (name2, werte = {}) => {
      const k5 = Object.keys(werte);
      const zeilen = await als(`select * from public.${name2}(${k5.map((x7, i2) => `${x7} => ${nr(i2 + 1)}`).join(", ")})`, Object.values(werte));
      return name2 === "salon_suchen" ? zeilen : zeilen[0]?.[name2];
    },
    lesen: async (t2, spalten, sortierung) => (await als(`select ${spalten} from public.${t2} order by ${sortierung.join(", ")}`)).map(tageAlsText),
    einfuegen: async (t2, z8) => {
      const k5 = Object.keys(z8);
      await als(`insert into public.${t2} (${k5.join(", ")}) values (${k5.map((_3, i2) => nr(i2 + 1)).join(", ")})`, Object.values(z8));
    },
    aendern: async (t2, wo, z8) => {
      const k5 = Object.keys(z8), w7 = Object.keys(wo);
      await als(`update public.${t2} set ${k5.map((x7, i2) => `${x7} = ${nr(i2 + 1)}`).join(", ")} where ${w7.map((x7, i2) => `${x7} = ${nr(k5.length + i2 + 1)}`).join(" and ")}`, [...Object.values(z8), ...Object.values(wo)]);
    },
    loeschen: async (t2, wo) => {
      const w7 = Object.keys(wo);
      await als(`delete from public.${t2} where ${w7.map((x7, i2) => `${x7} = ${nr(i2 + 1)}`).join(" and ")}`, Object.values(wo));
    }
  };
}

// o:oberflaeche
var MIT_ANZAHLUNG = false;
var LIVE = true;
var VORSCHAU = true;
function app(api) {
  const leistungen = [
    { id: "fade", name: "Fade", dauer: 30 },
    { id: "lineup", name: "Line-up", dauer: 10 },
    { id: "schere", name: "Schnitt mit Schere", dauer: 35 },
    { id: "bart", name: "Bart", dauer: 15 },
    { id: "glatze", name: "Glatze rasieren", dauer: 20 }
  ];
  function wunschUmschalten(auswahl2, id) {
    if (auswahl2.includes(id)) return auswahl2.filter((x7) => x7 !== id);
    const raus = id === "glatze" ? ["fade", "schere"] : ["fade", "schere"].includes(id) ? ["glatze"] : [];
    return [...auswahl2.filter((x7) => !raus.includes(x7)), id];
  }
  const haarlaengen = [
    { id: "sehrkurz", name: "Ganz kurz oder Glatze", extra: -5 },
    { id: "kurz", name: "Kurz", extra: 0 },
    { id: "mittel", name: "Mittel", extra: 10 },
    { id: "lang", name: "Lang oder viel", extra: 20 }
  ];
  const OHNE_HAARZUSCHLAG = ["bart", "lineup"];
  const zaehltHaar = (id, katalog) => !(katalog.find((l3) => l3.id === id)?.ohneHaar ?? OHNE_HAARZUSCHLAG.includes(id));
  function dauerSchaetzen(wunschIds, haarId, katalog = leistungen, laengen = haarlaengen) {
    const basis = dauerVon(wunschIds, katalog);
    const haar = laengen.find((h4) => h4.id === haarId);
    if (!haar) throw new Error(`Unbekannte Frisur: ${haarId}`);
    const mitSchnitt = wunschIds.some((id) => zaehltHaar(id, katalog));
    return mitSchnitt ? Math.max(10, basis + haar.extra) : basis;
  }
  const standardFriseure = [
    { id: "f1", name: "Friseur 1", von: 20, bis: 30 },
    { id: "f2", name: "Friseur 2", von: 25, bis: 40 },
    { id: "f3", name: "Friseur 3", von: 30, bis: 50 }
  ];
  const preisSpanne = (friseur2) => [Math.min(friseur2.von, friseur2.bis), Math.max(friseur2.von, friseur2.bis)];
  const standardEinstellungen = {
    // 0 = Sonntag. null = geschlossen.
    oeffnung: { 0: null, 1: null, 2: [600, 1080], 3: [600, 1080], 4: [600, 1080], 5: [600, 1080], 6: [600, 1080] },
    pufferMinuten: 10,
    raster: 5,
    freieTage: [],
    anzahlungAktiv: false,
    anzahlungEuro: 5,
    absageFristStunden: 24
  };
  function dauerVon(ids, katalog = leistungen) {
    if (!ids.length) throw new Error("Keine Leistung gew\xE4hlt");
    return ids.reduce((summe, id) => {
      const l3 = katalog.find((x7) => x7.id === id);
      if (!l3) throw new Error(`Unbekannte Leistung: ${id}`);
      return summe + l3.dauer;
    }, 0);
  }
  function zeitpunkt(datum, minuten2) {
    const [j6, m8, t2] = datum.split("-").map(Number);
    return new Date(j6, m8 - 1, t2, 0, minuten2);
  }
  const belegt = (termin) => termin.status !== "abgesagt";
  const imUrlaub = (friseur2, datum) => Boolean(friseur2?.urlaub?.some(([von, bis]) => datum >= von && datum <= bis));
  function istFrei(datum, start2, dauer, termine, einstellungen2, friseurId) {
    if (einstellungen2.freieTage.includes(datum)) return false;
    const offen = einstellungen2.oeffnung[zeitpunkt(datum, 0).getDay()];
    if (!offen || start2 < offen[0] || start2 + dauer > offen[1]) return false;
    const f3 = einstellungen2.friseure?.find((x7) => x7.id === friseurId);
    if (imUrlaub(f3, datum) || f3?.pause && start2 < f3.pause[1] && f3.pause[0] < start2 + dauer) return false;
    const p5 = einstellungen2.pufferMinuten;
    return !termine.some(
      (t2) => belegt(t2) && t2.friseurId === friseurId && t2.datum === datum && start2 < t2.start + t2.dauer + p5 && t2.start < start2 + dauer + p5
    );
  }
  function freieZeiten(datum, ids, termine, einstellungen2, friseurId, jetzt = /* @__PURE__ */ new Date()) {
    const dauer = dauerVon(ids, einstellungen2.leistungen);
    const offen = einstellungen2.oeffnung[zeitpunkt(datum, 0).getDay()];
    if (!offen) return [];
    const kandidaten = /* @__PURE__ */ new Set();
    for (let s3 = offen[0]; s3 + dauer <= offen[1]; s3 += einstellungen2.raster * 3) kandidaten.add(s3);
    for (const t2 of termine) {
      if (t2.datum === datum && t2.friseurId === friseurId && belegt(t2)) {
        const nach = t2.start + t2.dauer + einstellungen2.pufferMinuten;
        kandidaten.add(Math.ceil(nach / einstellungen2.raster) * einstellungen2.raster);
      }
    }
    return [...kandidaten].sort((a2, b4) => a2 - b4).filter((s3) => istFrei(datum, s3, dauer, termine, einstellungen2, friseurId) && zeitpunkt(datum, s3) > jetzt);
  }
  function buchen({ datum, start: start2, ids, kundeId, friseurId, haar = null, dauer: wunschDauer = null, vomFriseur = false }, termine, einstellungen2, jetzt = /* @__PURE__ */ new Date()) {
    const dauer = wunschDauer ?? dauerVon(ids, einstellungen2.leistungen);
    if (!(dauer >= 10 && dauer <= 240)) throw new Error("Die Dauer muss zwischen 10 und 240 Minuten liegen");
    if (!friseurId) throw new Error("Bitte einen Friseur w\xE4hlen");
    if (!istFrei(datum, start2, dauer, termine, einstellungen2, friseurId)) throw new Error("Diese Zeit ist nicht frei");
    if (!vomFriseur && zeitpunkt(datum, start2) <= jetzt) throw new Error("Diese Zeit liegt in der Vergangenheit");
    const mitAnzahlung = einstellungen2.anzahlungAktiv && !vomFriseur;
    return {
      id: `t${jetzt.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
      datum,
      start: start2,
      dauer,
      ids,
      kundeId,
      friseurId,
      haar,
      status: "gebucht",
      anzahlung: mitAnzahlung ? { euro: einstellungen2.anzahlungEuro, stand: "offen" } : null
    };
  }
  function statusSetzen(termin, status, einstellungen2, jetzt = /* @__PURE__ */ new Date(), durchFriseur = false) {
    const neu = { ...termin, status };
    if (termin.anzahlung?.stand !== "bezahlt") return neu;
    const stunden = (zeitpunkt(termin.datum, termin.start) - jetzt) / 36e5;
    let stand = "bezahlt";
    if (status === "abgesagt") stand = durchFriseur || stunden >= einstellungen2.absageFristStunden ? "erstatten" : "einbehalten";
    if (status === "nicht_erschienen") stand = "einbehalten";
    if (status === "erledigt") stand = "verrechnet";
    neu.anzahlung = { ...termin.anzahlung, stand };
    return neu;
  }
  function belegteBloecke(termine, puffer, offen, kuerzeste = 15) {
    const bloecke = [];
    for (const t2 of [...termine].sort((a2, b4) => a2.start - b4.start)) {
      const letzter = bloecke.at(-1);
      if (letzter && t2.start - letzter.bis < 2 * puffer + kuerzeste) letzter.bis = Math.max(letzter.bis, t2.start + t2.dauer);
      else bloecke.push({ von: t2.start, bis: t2.start + t2.dauer });
    }
    if (bloecke.length) {
      if (bloecke[0].von - offen[0] < puffer + kuerzeste) bloecke[0].von = offen[0];
      if (offen[1] - bloecke.at(-1).bis < puffer + kuerzeste) bloecke.at(-1).bis = offen[1];
    }
    return bloecke;
  }
  function aenderbar(termin, einstellungen2, jetzt = /* @__PURE__ */ new Date()) {
    const stunden = (zeitpunkt(termin.datum, termin.start) - jetzt) / 36e5;
    if (termin.status !== "gebucht" || stunden <= 0) return false;
    return termin.anzahlung?.stand !== "bezahlt" || stunden >= einstellungen2.absageFristStunden;
  }
  function umbuchen(termin, neu, termine, einstellungen2, jetzt = /* @__PURE__ */ new Date()) {
    if (!aenderbar(termin, einstellungen2, jetzt)) throw new Error("Dieser Termin kann nicht mehr ge\xE4ndert werden");
    const andere = termine.filter((t2) => t2.id !== termin.id);
    const geprueft = buchen({ ...neu, kundeId: termin.kundeId }, andere, einstellungen2, jetzt);
    return { ...geprueft, id: termin.id, anzahlung: termin.anzahlung };
  }
  function verschieben(termin, neu, termine, einstellungen2) {
    if (termin.status !== "gebucht") throw new Error("Nur gebuchte Termine k\xF6nnen verschoben werden");
    const { datum, start: start2, dauer, friseurId } = { ...termin, ...neu };
    if (!(dauer >= 10 && dauer <= 240)) throw new Error("Die Dauer muss zwischen 10 und 240 Minuten liegen");
    const andere = termine.filter((t2) => t2.id !== termin.id);
    if (!istFrei(datum, start2, dauer, andere, einstellungen2, friseurId)) throw new Error("Diese Zeit ist nicht frei");
    return { ...termin, datum, start: start2, dauer, friseurId };
  }
  const standardRegeln = [
    {
      id: "tag-vorher",
      art: "vorher",
      stunden: 24,
      aktiv: true,
      werbung: false,
      text: "Hallo {name}, denk an deinen Termin am {datum} um {uhrzeit}."
    },
    {
      id: "kurz-vorher",
      art: "vorher",
      stunden: 3,
      aktiv: true,
      werbung: false,
      text: "Hallo {name}, passt alles mit {uhrzeit} Uhr? Wenn du sp\xE4ter kommst, sag kurz Bescheid."
    },
    {
      id: "rhythmus",
      art: "rhythmus",
      aktiv: true,
      werbung: true,
      text: "Hallo {name}, Zeit f\xFCr einen neuen Haarschnitt? Buch dir einfach deinen Termin."
    }
  ];
  const uhr = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
  const deutsch = (datum) => datum.split("-").reverse().join(".");
  function fuellen(text, kunde2, termin) {
    return text.replaceAll("{name}", kunde2.name).replaceAll("{datum}", termin ? deutsch(termin.datum) : "").replaceAll("{uhrzeit}", termin ? uhr(termin.start) : "");
  }
  function faelligeNachrichten({ regeln, termine, kunden, gesendet }, jetzt = /* @__PURE__ */ new Date()) {
    const schon = new Set(gesendet);
    const liste = [];
    const hinzu = (schluessel, regel, kunde2, termin) => {
      if (!schon.has(schluessel)) {
        liste.push({ schluessel, regelId: regel.id, kundeId: kunde2.id, telefon: kunde2.telefon, text: fuellen(regel.text, kunde2, termin) });
      }
    };
    for (const regel of regeln.filter((r3) => r3.aktiv)) {
      for (const kunde2 of kunden) {
        if (!kunde2.telefon) continue;
        if ((regel.werbung || regel.art === "rhythmus") && !kunde2.werbungErlaubt) continue;
        const eigene = termine.filter((t2) => t2.kundeId === kunde2.id && t2.status !== "abgesagt");
        if (regel.art === "vorher") {
          for (const t2 of eigene.filter((t3) => t3.status === "gebucht")) {
            const start2 = zeitpunkt(t2.datum, t2.start);
            const ab = new Date(start2 - regel.stunden * 36e5);
            if (jetzt >= ab && jetzt < start2) hinzu(`${regel.id}:${t2.id}`, regel, kunde2, t2);
          }
        } else if (regel.art === "nachher") {
          for (const t2 of eigene.filter((t3) => t3.status === "erledigt")) {
            const ab = zeitpunkt(t2.datum, t2.start + t2.dauer + regel.stunden * 60);
            if (jetzt >= ab) hinzu(`${regel.id}:${t2.id}`, regel, kunde2, t2);
          }
        } else if (regel.art === "rhythmus" && kunde2.rhythmusWochen) {
          if (eigene.some((t2) => t2.status === "gebucht" && zeitpunkt(t2.datum, t2.start) > jetzt)) continue;
          const besuche2 = eigene.filter((t2) => t2.status === "erledigt").sort((a2, b4) => a2.datum.localeCompare(b4.datum));
          const letzter = besuche2.at(-1);
          if (!letzter) continue;
          const faellig = zeitpunkt(letzter.datum, 600);
          faellig.setDate(faellig.getDate() + kunde2.rhythmusWochen * 7);
          if (jetzt >= faellig) hinzu(`${regel.id}:${letzter.id}`, regel, kunde2, null);
        }
      }
    }
    return liste;
  }
  const SPEICHER = `friseur-demo5-${MIT_ANZAHLUNG ? "mit" : "ohne"}`;
  const $5 = (s3) => document.querySelector(s3);
  const esc = (s3) => String(s3 ?? "").replace(/[&<>"']/g, (c3) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c3]);
  const iso = (d5) => `${d5.getFullYear()}-${String(d5.getMonth() + 1).padStart(2, "0")}-${String(d5.getDate()).padStart(2, "0")}`;
  const tagPlus = (n3) => {
    const d5 = /* @__PURE__ */ new Date();
    d5.setDate(d5.getDate() + n3);
    return iso(d5);
  };
  const zeit = (m8) => `${String(Math.floor(m8 / 60)).padStart(2, "0")}:${String(m8 % 60).padStart(2, "0")}`;
  const minuten = (s3) => {
    const [h4, m8] = s3.split(":").map(Number);
    return h4 * 60 + m8;
  };
  const lang = (d5) => zeitpunkt(d5, 0).toLocaleDateString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit" });
  const neueId = (p5) => LIVE ? crypto.randomUUID() : p5 + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const STAND = { offen: "offen", bezahlt: "bezahlt", erstatten: "wird erstattet", einbehalten: "einbehalten", verrechnet: "verrechnet" };
  function startDaten() {
    const e = structuredClone(standardEinstellungen);
    Object.assign(e, { salon: "Salon Muster", leistungen: structuredClone(leistungen), haarlaengen: structuredClone(haarlaengen), friseure: structuredClone(standardFriseure), anzahlungAktiv: MIT_ANZAHLUNG, adresse: "" });
    const jahr = (/* @__PURE__ */ new Date()).getFullYear();
    e.freieTage = [`${jahr}-12-25`, `${jahr}-12-26`];
    const kunden = [
      { id: "k1", name: "Mehmet (Beispiel)", telefon: "0000 1111111", rhythmusWochen: 2, werbungErlaubt: true, stamm: true },
      { id: "k2", name: "Jonas (Beispiel)", telefon: "0000 2222222", rhythmusWochen: 0, werbungErlaubt: false, stamm: false }
    ];
    const t2 = (id, datum, start2, ids, kundeId, status, friseurId) => ({ id, friseurId, datum, start: start2, dauer: dauerVon(ids), ids, kundeId, status, anzahlung: MIT_ANZAHLUNG && status === "gebucht" ? { euro: e.anzahlungEuro, stand: "bezahlt" } : null });
    kunden.push({ id: "k3", name: "Stammkunde (Beispiel)", telefon: "", rhythmusWochen: 0, werbungErlaubt: false, stamm: true });
    let folgetag = 1;
    while (folgetag < 10 && (e.freieTage.includes(tagPlus(folgetag)) || !e.oeffnung[zeitpunkt(tagPlus(folgetag), 0).getDay()])) folgetag++;
    const voll = [[0, 780, 80], [0, 870, 90], [folgetag, 600, 60], [folgetag, 670, 60], [folgetag, 740, 50], [folgetag, 800, 40]].map(([tag, start2, dauer], i2) => ({ id: `v${i2}`, friseurId: "f1", datum: tagPlus(tag), start: start2, dauer, ids: ["fade"], kundeId: "k3", status: "gebucht", anzahlung: null }));
    return {
      einstellungen: e,
      kunden,
      gesendet: [],
      regeln: structuredClone(standardRegeln),
      meine: [],
      termine: [t2("b1", tagPlus(-20), 600, ["fade"], "k1", "erledigt", "f1"), t2("b2", tagPlus(0), 660, ["fade", "lineup", "bart"], "k2", "gebucht", "f1"), t2("b3", tagPlus(1), 840, ["fade", "lineup"], "k2", "gebucht", "f2"), ...voll]
    };
  }
  let db;
  if (!LIVE) demoLaden();
  function demoLaden() {
    try {
      db = JSON.parse(localStorage.getItem(SPEICHER)) || startDaten();
    } catch {
      db = startDaten();
    }
    db.einstellungen.friseure.forEach((f3, i2) => {
      if (f3.von !== void 0) return;
      const standard = standardFriseure[i2] || standardFriseure[0];
      f3.von = standard.von;
      f3.bis = standard.bis;
      delete f3.preise;
    });
    db.einstellungen.aussehen ||= "hell";
    db.kunden.forEach((k5) => {
      k5.stamm ??= k5.rhythmusWochen > 0 || k5.id === "k3";
    });
    ergaenzen(db);
    db.termine = db.termine.filter((t2) => t2.anzahlung?.stand !== "offen");
  }
  function ergaenzen(d5) {
    if (d5.mitKundenart) return d5;
    d5.kunden.forEach((k5) => {
      k5.neu ??= !k5.stamm && !["k2", "k3"].includes(k5.id) && !d5.termine.some((t2) => t2.kundeId === k5.id && t2.status === "erledigt");
    });
    d5.kunden.push({ id: "k4", name: "Ali (Beispiel)", telefon: "", rhythmusWochen: 0, werbungErlaubt: false, stamm: false, neu: true });
    d5.termine.push({ id: "n1", friseurId: "f1", datum: tagPlus(0), start: 980, dauer: 40, ids: ["fade"], kundeId: "k4", status: "gebucht", anzahlung: null });
    d5.mitKundenart = true;
    return d5;
  }
  const sichern = () => {
    if (LIVE) {
      abgleichen();
      return;
    }
    try {
      localStorage.setItem(SPEICHER, JSON.stringify(db));
    } catch {
    }
  };
  const ui = {
    rolle: location.hash === "#friseur" ? "friseur" : "kunde",
    tab: "kalender",
    art: "tag",
    detail: null,
    entwurf: null,
    feldFehler: null,
    kundeOffen: null,
    loeschen: false,
    kundeNeu: false,
    filter: "alle",
    seite: "buchen",
    menue: false,
    friseur: null,
    ansicht: null,
    tag: iso(/* @__PURE__ */ new Date()),
    blatt: null,
    fertig: null,
    neu: false,
    eintrag: {}
  };
  const friseur = (id) => db.einstellungen.friseure.find((f3) => f3.id === id);
  const spanne = (f3) => {
    const [von, bis] = preisSpanne(f3);
    return von === bis ? `${von} \u20AC` : `von ${von} bis ${bis} \u20AC`;
  };
  const offenerFriseur = () => friseur(ui.ansicht) || db.einstellungen.friseure[0];
  const kundenFriseur = () => friseur(ui.friseur) || db.einstellungen.friseure[0];
  const schaetzen = (w7, h4) => dauerSchaetzen(w7, h4, db.einstellungen.leistungen, db.einstellungen.haarlaengen);
  const kunde = (id) => db.kunden.find((k5) => k5.id === id) || { name: "Gel\xF6scht", telefon: "" };
  const KUNDENART = { neu: "Neukunde", stamm: "Stammkunde", normal: "Normal" };
  const artVon = (k5) => k5.stamm ? "stamm" : k5.neu ? "neu" : "normal";
  const marker = (k5) => `<span class="marker">${KUNDENART[artVon(k5)]}</span>`;
  const namen = (ids) => ids.length ? ids.map((i2) => [...db.einstellungen.leistungen, ...db.einstellungen.alteLeistungen || []].find((l3) => l3.id === i2)?.name || i2).join(" + ") : "Termin";
  const PX = 1.3;
  const tagVerschieben = (n3) => {
    const d5 = zeitpunkt(ui.tag, 0);
    d5.setDate(d5.getDate() + n3);
    const neu = iso(d5);
    if (neu >= iso(/* @__PURE__ */ new Date())) ui.tag = neu;
  };
  const oeffnungAm = (datum) => db.einstellungen.freieTage.includes(datum) ? null : db.einstellungen.oeffnung[zeitpunkt(datum, 0).getDay()];
  function sichtbar(datum) {
    const offen = oeffnungAm(datum);
    if (!offen || datum !== iso(/* @__PURE__ */ new Date())) return offen;
    const j6 = /* @__PURE__ */ new Date();
    const ab = Math.max(offen[0], Math.ceil((j6.getHours() * 60 + j6.getMinutes() + 1) / 15) * 15);
    return ab < offen[1] ? [ab, offen[1]] : null;
  }
  function tagesKalender() {
    const f3 = kundenFriseur(), offen = oeffnungAm(ui.tag);
    if (!offen) return '<div class="card">An diesem Tag ist geschlossen.</div>';
    if (imUrlaub(f3, ui.tag)) return `<div class="card">${esc(f3.name)} ist an diesem Tag nicht da. W\xE4hle einen anderen Tag oder Friseur.</div>`;
    const zeige = sichtbar(ui.tag);
    if (!zeige) return '<div class="card">Heute ist keine Zeit mehr frei. Mit \u203A siehst du die n\xE4chsten Tage.</div>';
    const [von, bis] = zeige;
    const oben = (m8) => (m8 - von) * PX;
    const lage = (a2, b4) => `top:${oben(a2) + 2}px;height:${(b4 - a2) * PX - 3}px`;
    let innen = "";
    const marken = /* @__PURE__ */ new Set([von]);
    for (let m8 = Math.ceil(von / 60) * 60; m8 <= bis; m8 += 60) marken.add(m8);
    for (const m8 of marken) innen += `<div class="stunde" style="top:${oben(m8)}px"><span>${zeit(m8)}</span></div>`;
    const amTag = db.termine.filter((t2) => t2.friseurId === f3.id && t2.datum === ui.tag && t2.status !== "abgesagt");
    const kuerzeste = Math.min(...db.einstellungen.leistungen.map((l3) => l3.dauer));
    for (const b4 of belegteBloecke([...amTag.filter((t2) => !db.meine.includes(t2.id)), ...f3.pause ? [{ start: f3.pause[0], dauer: f3.pause[1] - f3.pause[0] }] : []], db.einstellungen.pufferMinuten, offen, kuerzeste)) {
      if (b4.bis <= von) continue;
      b4.von = Math.max(b4.von, von);
      const hoehe = (b4.bis - b4.von) * PX;
      innen += `<div class="block ${hoehe < 22 ? "winzig" : hoehe < 55 ? "klein" : ""}" data-a="belegt" style="${lage(b4.von, b4.bis)}"><strong>Belegt</strong><span>${zeit(b4.von)} bis ${zeit(b4.bis)}</span></div>`;
    }
    for (const t2 of amTag.filter((t3) => db.meine.includes(t3.id) && t3.start + t3.dauer > von)) {
      innen += `<button type="button" class="block mein klein" data-a="bearbeiten" data-v="${t2.id}" style="${lage(Math.max(t2.start, von), t2.start + t2.dauer)}"><strong>Dein Termin</strong><span>${zeit(t2.start)} \xE4ndern</span></button>`;
    }
    return `<p class="leise">Tippe auf eine freie Zeit.</p><div class="raster"><div class="flaeche" data-a="tippen" style="height:${oben(bis)}px">${innen}</div></div>`;
  }
  const ohneEigenen = () => db.termine.filter((t2) => t2.id !== ui.blatt?.id);
  function tagOptionen() {
    let html = "";
    for (let i2 = 0; i2 < 90; i2++) {
      const d5 = tagPlus(i2);
      if (d5 === ui.tag || sichtbar(d5)) html += `<option value="${d5}" ${d5 === ui.tag ? "selected" : ""}>${lang(d5)}</option>`;
    }
    return html;
  }
  const friseurFrei = (f3, start2, dauer) => istFrei(ui.tag, start2, dauer, ohneEigenen(), db.einstellungen, f3.id) && zeitpunkt(ui.tag, start2) > /* @__PURE__ */ new Date();
  const kuerzesteDauer = () => Math.min(...db.einstellungen.leistungen.map((l3) => l3.dauer));
  function zeitOptionen(dauer) {
    const offen = oeffnungAm(ui.tag), b4 = ui.blatt, f3 = kundenFriseur();
    if (!offen) return `<option value="${b4.start}">${zeit(b4.start)}</option>`;
    const zeiten = /* @__PURE__ */ new Set([b4.start]);
    const zeige = sichtbar(ui.tag);
    if (zeige) {
      for (let s3 = offen[0]; s3 < offen[1]; s3 += 15) if (s3 >= zeige[0]) zeiten.add(s3);
    }
    return [...zeiten].sort((x7, y6) => x7 - y6).map((s3) => {
      const ich = friseurFrei(f3, s3, dauer);
      const jemand = ich || db.einstellungen.friseure.some((x7) => friseurFrei(x7, s3, dauer));
      return `<option value="${s3}" ${s3 === b4.start ? "selected" : ""} ${jemand || s3 === b4.start ? "" : "disabled"}>${zeit(s3)}${ich ? "" : jemand ? " (anderer Friseur)" : " (belegt)"}</option>`;
    }).join("");
  }
  function naechsteFreie(start2, dauer) {
    const e = db.einstellungen, f3 = kundenFriseur();
    for (let s3 = start2; s3 < 1440; s3 += 5) if (istFrei(ui.tag, s3, dauer, ohneEigenen(), e, f3.id) && zeitpunkt(ui.tag, s3) > /* @__PURE__ */ new Date()) return s3;
    return null;
  }
  function blatt() {
    const b4 = ui.blatt;
    if (!b4) return "";
    const e = db.einstellungen, f3 = kundenFriseur();
    const bereit = Boolean(b4.haar && b4.wuensche.length);
    const dauer = bereit ? b4.dauer : kuerzesteDauer();
    const zeitFrei = friseurFrei(f3, b4.start, dauer);
    const passt = bereit && zeitFrei;
    const jemandFrei = e.friseure.some((x7) => friseurFrei(x7, b4.start, dauer));
    const ausweich = zeitFrei ? null : naechsteFreie(b4.start, dauer);
    const knopf = ausweich !== null ? ` <button type="button" data-a="nimm" data-v="${ausweich}">${esc(f3.name)} um ${zeit(ausweich)}</button>` : "";
    const haare = `<option value="">Bitte w\xE4hlen</option>${e.haarlaengen.map((x7) => `<option value="${x7.id}" ${x7.id === b4.haar ? "selected" : ""}>${esc(x7.name)}</option>`).join("")}`;
    const wuensche = e.leistungen.map((x7) => {
      const an2 = b4.wuensche.includes(x7.id);
      return `<button type="button" data-a="bWunschWahl" data-v="${x7.id}" class="${an2 ? "an" : ""}" aria-pressed="${an2}">${esc(x7.name)}</button>`;
    }).join("");
    const friseure = e.friseure.map((x7) => {
      const frei = friseurFrei(x7, b4.start, dauer), an2 = x7.id === f3.id && frei;
      return `<button type="button" data-a="bFriseurWahl" data-v="${x7.id}" class="${an2 ? "an" : ""}" aria-pressed="${an2}" ${frei ? "" : "disabled"}><strong>${esc(x7.name)}</strong><small>${frei ? spanne(x7) : "keine Zeit"}</small></button>`;
    }).join("");
    return `<div class="schleier" data-a="zu"></div><form class="blatt" data-f="buchen" role="dialog" aria-label="Termin buchen">
    <div class="reihe"><strong class="flex">${b4.id ? "Termin \xE4ndern" : "Neuer Termin"}</strong><button type="button" data-a="zu" aria-label="Schlie\xDFen">\u2715</button></div>
    <div class="reihe"><div class="flex"><label for="bd">Datum</label><select id="bd" data-c="bDatum">${tagOptionen()}</select></div>
    <div class="flex"><label for="bz">Uhrzeit</label><select id="bz" data-c="bZeit">${zeitOptionen(dauer)}</select></div></div>
    <label for="haar">Welche Frisur hast du gerade?</label><select id="haar" data-c="bHaar">${haare}</select>
    <label>Was willst du? Mehreres ist m\xF6glich.</label><div class="chips">${wuensche}</div>
    ${bereit ? `<label for="dauer">Dauert ungef\xE4hr (Minuten, du kannst das \xE4ndern)</label>
    <div class="reihe"><button type="button" data-a="dauer" data-v="-5" aria-label="5 Minuten weniger">\u2212</button><input class="flex" id="dauer" type="number" min="10" max="240" step="5" data-c="bDauer" value="${b4.dauer}"><button type="button" data-a="dauer" data-v="5" aria-label="5 Minuten mehr">+</button></div>` : ""}
    <label>Bei wem?</label><div class="friseure">${friseure}</div>
    <p class="leise">Preise inklusive Mehrwertsteuer, je nach Leistung und Aufwand.</p>
    ${!zeitFrei ? `<div class="test">${jemandFrei ? `${esc(f3.name)} hat dann keine Zeit. W\xE4hle einen freien Friseur.` : `Um ${zeit(b4.start)} hat niemand so lange Zeit.`}${knopf}</div>` : ""}
    ${b4.id ? "" : `<label for="tel">Deine Handynummer, falls etwas ist</label><input id="tel" name="telefon" type="tel" required autocomplete="tel" data-c="bTel" value="${esc(b4.telefon)}">
    <label for="nam">Name (freiwillig)</label><input id="nam" name="name" autocomplete="name" data-c="bName" value="${esc(b4.name)}">
    <label class="haken"><input type="checkbox" data-c="bWerbung" ${b4.werbung ? "checked" : ""}>Erinnert mich ab und zu an den n\xE4chsten Haarschnitt. Freiwillig, jederzeit widerrufbar.</label>
    <p class="leise">${LIVE ? "Du bekommst vor dem Termin eine Erinnerung per SMS. " : ""}Die Nummer wird nur f\xFCr diesen Termin genutzt, au\xDFer du setzt den Haken.</p>`}
    ${b4.fehler ? `<div class="test" role="alert">${esc(b4.fehler)}</div>` : ""}
    ${b4.id ? `<button class="haupt breit" ${passt ? "" : "disabled"}>\xC4nderung speichern</button>` : e.anzahlungAktiv ? `<div class="test">Testmodus: Es flie\xDFt kein Geld. ${e.anzahlungEuro} \u20AC werden beim Besuch angerechnet. Wer nicht kommt oder weniger als ${e.absageFristStunden} Stunden vorher absagt, verliert sie.</div>
    <button class="haupt breit" name="zahlart" value="PayPal" ${passt ? "" : "disabled"}>${e.anzahlungEuro} \u20AC zahlungspflichtig buchen mit PayPal</button>
    <button class="apple breit" name="zahlart" value="Apple Pay" ${passt ? "" : "disabled"}>${e.anzahlungEuro} \u20AC zahlungspflichtig buchen mit Apple Pay</button>` : `<button class="haupt breit" ${passt ? "" : "disabled"}>Termin speichern</button>`}
  </form>`;
  }
  function kundenSicht() {
    const f3 = kundenFriseur(), heute = iso(/* @__PURE__ */ new Date());
    return `<div class="kopf"><div class="tabs">${db.einstellungen.friseure.map((x7) => `<button data-a="friseur" data-v="${x7.id}" class="${x7.id === f3.id ? "an" : ""}">${esc(x7.name)}</button>`).join("")}</div>
  <div class="reihe"><button data-a="blaettern" data-v="-1" aria-label="Voriger Tag" ${ui.tag <= heute ? "disabled" : ""}>\u2039</button><label class="flex datum">${lang(ui.tag)}<input type="date" min="${heute}" data-c="tag" value="${ui.tag}" aria-label="Datum w\xE4hlen"></label><button data-a="blaettern" data-v="1" aria-label="N\xE4chster Tag">\u203A</button></div></div>
  ${tagesKalender()}`;
  }
  function meineTermine() {
    const meine = db.termine.filter((t2) => db.meine.includes(t2.id) && t2.status === "gebucht" && zeitpunkt(t2.datum, t2.start) > /* @__PURE__ */ new Date()).sort((a2, b4) => a2.datum.localeCompare(b4.datum) || a2.start - b4.start);
    if (!meine.length) return '<p class="leise">Du hast noch keinen Termin.</p><button class="haupt breit" data-a="seite" data-v="buchen">Termin buchen</button>';
    return meine.map((t2) => `<div class="card termin"><strong>${lang(t2.datum)}, ${zeit(t2.start)}</strong><div>${esc(namen(t2.ids))} bei ${esc(friseur(t2.friseurId)?.name)}</div>${t2.anzahlung ? `<div class="leise">Anzahlung ${STAND[t2.anzahlung.stand]}</div>` : ""}<div class="reihe">${aenderbar(t2, db.einstellungen) ? `<button data-a="bearbeiten" data-v="${t2.id}">\xC4ndern</button>` : ""}<button data-a="meinAb" data-v="${t2.id}">Absagen</button></div></div>`).join("");
  }
  const amFriseurTag = (f3, datum) => db.termine.filter((t2) => t2.friseurId === f3.id && t2.datum === datum && t2.status !== "abgesagt" && t2.anzahlung?.stand !== "offen").sort((a2, b4) => a2.start - b4.start);
  const montagVon = (datum) => {
    const d5 = zeitpunkt(datum, 0);
    d5.setDate(d5.getDate() - (d5.getDay() + 6) % 7);
    return d5;
  };
  const kurz = (datum) => zeitpunkt(datum, 0).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" });
  function rahmen(tage, termine) {
    const zeiten = tage.map((d5) => db.einstellungen.oeffnung[zeitpunkt(d5, 0).getDay()]).filter(Boolean);
    const von = Math.min(...zeiten.map((z8) => z8[0]), ...termine.map((t2) => t2.start), 1440);
    const bis = Math.max(...zeiten.map((z8) => z8[1]), ...termine.map((t2) => t2.start + t2.dauer), 0);
    return von < bis ? [Math.floor(von / 60) * 60, Math.ceil(bis / 60) * 60] : [600, 1080];
  }
  const stundenLinien = (von, bis, px, mitZahl) => {
    let s3 = "";
    for (let m8 = von; m8 <= bis; m8 += 60) s3 += `<div class="stunde" style="top:${(m8 - von) * px}px">${mitZahl ? `<span>${zeit(m8)}</span>` : ""}</div>`;
    return s3;
  };
  function friseurTag(f3) {
    const termine = amFriseurTag(f3, ui.tag);
    const urlaub = imUrlaub(f3, ui.tag), zu = urlaub || !oeffnungAm(ui.tag);
    if (zu && !termine.length) return `<div class="card">${urlaub ? `${esc(f3.name)} hat Urlaub.` : "An diesem Tag ist geschlossen."}</div>`;
    const [von, bis] = rahmen([ui.tag], termine);
    let innen = stundenLinien(von, bis, PX, true);
    if (f3.pause && f3.pause[0] >= von && f3.pause[1] <= bis) innen += `<div class="block klein" data-a="belegt" style="top:${(f3.pause[0] - von) * PX + 2}px;height:${(f3.pause[1] - f3.pause[0]) * PX - 3}px"><strong>Pause</strong></div>`;
    for (const t2 of termine) {
      const hoehe = t2.dauer * PX;
      innen += `<button type="button" class="block kunde art-${artVon(kunde(t2.kundeId))} ${t2.status} ${hoehe < 55 ? "klein" : ""}" data-a="detail" data-v="${t2.id}" style="top:${(t2.start - von) * PX + 2}px;height:${hoehe - 3}px"><strong>${esc(kunde(t2.kundeId).name)}</strong><span>${zeit(t2.start)} \xB7 ${esc(namen(t2.ids))}</span></button>`;
    }
    return `<p class="leise">Termin antippen f\xFCr Details. Freie Zeit antippen zum Eintragen.</p><div class="raster"><div class="flaeche" data-a="eintragenHier" data-v="${von}" style="height:${(bis - von) * PX}px">${innen}</div></div>`;
  }
  const PX_WOCHE = 1.1;
  function friseurWoche(f3) {
    const montag = montagVon(ui.tag);
    const woche = [...Array(7)].map((_3, i2) => {
      const d5 = new Date(montag);
      d5.setDate(d5.getDate() + i2);
      return iso(d5);
    });
    const tage = woche.filter((d5) => db.einstellungen.oeffnung[zeitpunkt(d5, 0).getDay()] || amFriseurTag(f3, d5).length);
    if (!tage.length) return '<div class="card">In dieser Woche ist geschlossen.</div>';
    const [von, bis] = rahmen(tage, tage.flatMap((d5) => amFriseurTag(f3, d5)));
    const hoehe = (bis - von) * PX_WOCHE, heute = iso(/* @__PURE__ */ new Date());
    let skala = "";
    for (let m8 = von; m8 <= bis; m8 += 60) skala += `<span style="top:${(m8 - von) * PX_WOCHE}px">${m8 / 60}</span>`;
    const spalten = tage.map((d5) => {
      const frei = db.einstellungen.freieTage.includes(d5) || imUrlaub(f3, d5);
      const bloecke = amFriseurTag(f3, d5).map((t2) => `<button type="button" class="eintrag art-${artVon(kunde(t2.kundeId))} ${t2.status}" data-a="detail" data-v="${t2.id}" style="top:${(t2.start - von) * PX_WOCHE + 1}px;height:${t2.dauer * PX_WOCHE - 2}px" aria-label="${zeit(t2.start)} ${esc(kunde(t2.kundeId).name)}"><b>${zeit(t2.start)}</b>${esc(kunde(t2.kundeId).name.split(" ")[0])}</button>`).join("");
      return `<div class="spalte ${frei ? "zu" : ""}" style="height:${hoehe}px">${stundenLinien(von, bis, PX_WOCHE, false)}${frei ? "<em>frei</em>" : ""}${bloecke}</div>`;
    }).join("");
    const koepfe = tage.map((d5) => `<button type="button" class="${d5 === heute ? "an" : ""}" data-a="tagAnsehen" data-v="${d5}">${zeitpunkt(d5, 0).toLocaleDateString("de-DE", { weekday: "short" }).replace(".", "")}<br>${zeitpunkt(d5, 0).getDate()}</button>`).join("");
    return `<p class="leise">Tag antippen f\xFCr die Tagesansicht.</p><div class="woche" style="grid-template-columns:22px repeat(${tage.length},minmax(0,1fr))"><span></span>${koepfe}<div class="skala" style="height:${hoehe}px">${skala}</div>${spalten}</div>`;
  }
  const STATUS = { gebucht: "Gebucht", erledigt: "Erledigt", nicht_erschienen: "Nicht erschienen", abgesagt: "Abgesagt" };
  const faelligJetzt = () => faelligeNachrichten({ regeln: db.regeln, termine: db.termine.filter((t2) => t2.anzahlung?.stand !== "offen"), kunden: db.kunden, gesendet: db.gesendet });
  function terminListe(f3) {
    const termine = db.termine.filter((t2) => t2.friseurId === f3.id && t2.datum === ui.tag && t2.anzahlung?.stand !== "offen").sort((a2, b4) => a2.start - b4.start);
    const faellig = faelligJetzt();
    return `<h2>Termine am ${lang(ui.tag)}</h2>${termine.map((t2) => {
      const k5 = kunde(t2.kundeId);
      return `<button type="button" class="karte art-${artVon(k5)} ${t2.status}" data-a="detail" data-v="${t2.id}"><span class="zeile"><strong>${zeit(t2.start)} bis ${zeit(t2.start + t2.dauer)}</strong>${marker(k5)}</span><span>${esc(k5.name)}</span><span class="leise">${esc(namen(t2.ids))}${t2.status === "gebucht" ? "" : ` \xB7 ${STATUS[t2.status]}`}</span>${faellig.some((n3) => n3.schluessel.endsWith(`:${t2.id}`)) ? '<span class="faellig">Erinnerung f\xE4llig</span>' : ""}</button>`;
    }).join("") || '<p class="leise">Keine Termine an diesem Tag.</p>'}`;
  }
  function terminFeld() {
    const t2 = db.termine.find((x8) => x8.id === ui.detail);
    if (!t2) return "";
    const k5 = kunde(t2.kundeId), x7 = ui.entwurf || {};
    const erinnern = faelligJetzt().filter((n3) => n3.schluessel.endsWith(`:${t2.id}`));
    return `<div class="schleier" data-a="detailZu"></div><aside class="feld art-${artVon(k5)}" role="dialog" aria-label="Termin">
    <div class="reihe"><strong class="flex">${esc(k5.name)}</strong><button data-a="detailZu" aria-label="Schlie\xDFen">\u2715</button></div>
    <p>${marker(k5)}</p>
    <p><strong>${lang(t2.datum)}, ${zeit(t2.start)} bis ${zeit(t2.start + t2.dauer)}</strong><br>${esc(namen(t2.ids))} bei ${esc(friseur(t2.friseurId)?.name)}</p>
    <p class="leise">${k5.telefon ? `Telefon: ${esc(k5.telefon)}<br>` : ""}${STATUS[t2.status]}${t2.anzahlung ? ` \xB7 Anzahlung ${t2.anzahlung.euro} \u20AC ${STAND[t2.anzahlung.stand]}` : ""}</p>
    ${erinnern.length ? erinnernKnoepfe(erinnern.at(-1), erinnern.map((n3) => n3.schluessel).join("|")) : ""}
    ${t2.status === "gebucht" ? `<button class="haupt breit" data-a="status" data-v="${t2.id}|erledigt">Erledigt</button><button class="breit" data-a="status" data-v="${t2.id}|nicht_erschienen">Nicht da</button><button class="breit" data-a="status" data-v="${t2.id}|abgesagt">Absagen</button>
    <h2>Termin \xE4ndern</h2><form data-f="termin"><label for="td">Datum</label><input id="td" type="date" name="datum" required value="${x7.datum || t2.datum}">
    <label for="tz">Uhrzeit</label><input id="tz" type="time" step="300" name="start" required value="${x7.start || zeit(t2.start)}">
    <label for="tm">Dauer (Minuten)</label><input id="tm" type="number" min="10" max="240" step="5" name="dauer" required value="${x7.dauer || t2.dauer}">
    <label for="tf">Friseur</label><select id="tf" name="friseur">${db.einstellungen.friseure.map((o4) => `<option value="${o4.id}" ${o4.id === (x7.friseur || t2.friseurId) ? "selected" : ""}>${esc(o4.name)}</option>`).join("")}</select>
    ${ui.feldFehler ? `<div class="test" role="alert">${esc(ui.feldFehler)}</div>` : ""}
    <button class="haupt breit">\xC4nderung speichern</button></form>` : ""}</aside>`;
  }
  const friseurWahl = (f3) => `<div class="tabs">${db.einstellungen.friseure.map((x7) => `<button class="flex ${x7.id === f3.id ? "an" : ""}" data-a="ansicht" data-v="${x7.id}">${esc(x7.name)}</button>`).join("")}</div>`;
  const eintragenKnopf = () => `<button class="haupt breit" data-a="neu">${ui.neu ? "Schlie\xDFen" : "+ Termin eintragen"}</button>${ui.neu ? LIVE ? kurzEintragen() : eintragen() : ""}`;
  function startSeite() {
    const f3 = offenerFriseur(), montag = montagVon(ui.tag), heute = iso(/* @__PURE__ */ new Date());
    const tage = [...Array(6)].map((_3, i2) => {
      const d5 = new Date(montag);
      d5.setDate(d5.getDate() + i2);
      const s3 = iso(d5);
      const n3 = db.termine.filter((t2) => t2.friseurId === f3.id && t2.datum === s3 && t2.status !== "abgesagt" && t2.anzahlung?.stand !== "offen").length;
      return `<button class="${s3 === ui.tag ? "an" : ""} ${s3 === heute ? "heute" : ""}" data-a="tag" data-v="${s3}" aria-label="${lang(s3)}, ${n3} Termine">${d5.toLocaleDateString("de-DE", { weekday: "short" }).replace(".", "")}<br><strong>${d5.getDate()}</strong><br><small>${n3 || "\xB7"}</small></button>`;
    }).join("");
    return `${friseurWahl(f3)}
  <div class="card"><div class="reihe"><button data-a="woche" data-v="-7" aria-label="Vorige Woche">\u2039</button><strong class="flex mitte">${kurz(iso(montag))} bis ${kurz(tagNach(iso(montag), 5))}</strong><button data-a="woche" data-v="7" aria-label="N\xE4chste Woche">\u203A</button></div><div class="wochentage">${tage}</div></div>
  ${eintragenKnopf()}
  ${terminListe(f3)}
  ${terminFeld()}`;
  }
  const tagNach = (datum, n3) => {
    const d5 = zeitpunkt(datum, 0);
    d5.setDate(d5.getDate() + n3);
    return iso(d5);
  };
  function termineSeite() {
    const f3 = offenerFriseur(), woche = ui.art === "woche";
    const montag = iso(montagVon(ui.tag));
    const titel = woche ? `${kurz(montag)} bis ${kurz(tagNach(montag, 6))}` : lang(ui.tag);
    const schritt = woche ? 7 : 1;
    const zugeordnet = new Set(db.termine.filter((t2) => t2.status === "gebucht" && zeitpunkt(t2.datum, t2.start) > /* @__PURE__ */ new Date()).map((t2) => t2.id));
    const sonst = faelligJetzt().filter((n3) => !zugeordnet.has(n3.schluessel.split(":")[1]));
    return `${friseurWahl(f3)}
  <div class="umschalter"><button class="${woche ? "" : "an"}" data-a="art" data-v="tag" aria-pressed="${!woche}">Tag</button><button class="${woche ? "an" : ""}" data-a="art" data-v="woche" aria-pressed="${woche}">Woche</button></div>
  <div class="kopf"><div class="reihe"><button data-a="woche" data-v="${-schritt}" aria-label="Zur\xFCck">\u2039</button><label class="flex datum">${titel}<input type="date" data-c="tag" value="${ui.tag}" aria-label="Datum w\xE4hlen"></label><button data-a="woche" data-v="${schritt}" aria-label="Weiter">\u203A</button></div></div>
  ${eintragenKnopf()}
  ${woche ? friseurWoche(f3) : friseurTag(f3)}
  ${terminListe(f3)}
  ${sonst.length ? `<h2>Kunden erinnern</h2><p class="leise">${LIVE ? "Vor dem Termin geht von allein eine SMS raus. Zus\xE4tzlich kannst du hier selbst erinnern." : "Testmodus: Erinnerungen gehen noch nicht von allein raus."}</p>${sonst.map((n3) => `<div class="card"><strong>${esc(kunde(n3.kundeId).name)}</strong><div>${esc(n3.text)}</div>${erinnernKnoepfe(n3, n3.schluessel)}</div>`).join("")}` : ""}
  ${terminFeld()}`;
  }
  function eintragen() {
    const e = db.einstellungen, x7 = ui.eintrag;
    const haar = x7.haar || "kurz", wuensche = x7.wuensche || [];
    const dauer = x7.dauer ?? (wuensche.length ? schaetzen(wuensche, haar) : "");
    return `<form class="card" data-f="eintragen"><strong>Kalender von ${esc(offenerFriseur().name)}, ${lang(ui.tag)}</strong>
  <label>Kunde</label><select name="kunde" data-c="eKunde"><option value="">Neuer Kunde</option>${db.kunden.map((k5) => `<option value="${k5.id}" ${k5.id === x7.kunde ? "selected" : ""}>${esc(k5.name)}</option>`).join("")}</select>
  <label>Name (nur bei neuem Kunden)</label><input name="name" data-c="eName" value="${esc(x7.name)}"><label>Handynummer</label><input name="telefon" type="tel" data-c="eTel" value="${esc(x7.telefon)}">
  <label>Aktuelle Frisur</label><select name="haar" data-c="eHaar">${e.haarlaengen.map((o4) => `<option value="${o4.id}" ${o4.id === haar ? "selected" : ""}>${esc(o4.name)}</option>`).join("")}</select>
  <label>Wunsch, mehreres ist m\xF6glich</label><div class="chips">${e.leistungen.map((o4) => `<button type="button" data-a="eWunschWahl" data-v="${o4.id}" class="${wuensche.includes(o4.id) ? "an" : ""}">${esc(o4.name)}</button>`).join("")}</div>
  <label>Uhrzeit</label><input name="start" type="time" step="300" required data-c="eStart" value="${x7.start || ""}">
  <label>Dauer (Minuten)</label><input name="dauer" type="number" min="10" max="240" step="5" required data-c="eDauer" value="${dauer}">
  <button class="haupt breit">Eintragen</button></form>`;
  }
  const artOptionen = (wahl) => Object.entries(KUNDENART).map(([k5, n3]) => `<option value="${k5}" ${k5 === wahl ? "selected" : ""}>${n3}</option>`).join("");
  const besuche = (k5, status) => db.termine.filter((t2) => t2.kundeId === k5.id && t2.status === status).length;
  function kundenFeld() {
    const k5 = db.kunden.find((x7) => x7.id === ui.kundeOffen);
    if (!k5) return "";
    const weg = besuche(k5, "nicht_erschienen");
    return `<div class="schleier" data-a="kundeZu"></div><aside class="feld art-${artVon(k5)}" role="dialog" aria-label="Kunde bearbeiten">
    <div class="reihe"><strong class="flex">${esc(k5.name)}</strong><button data-a="kundeZu" aria-label="Schlie\xDFen">\u2715</button></div>
    <p class="leise">${besuche(k5, "erledigt")} erledigte Besuche${weg ? ` \xB7 ${weg} mal nicht erschienen` : ""}</p>
    <form data-f="kundeAendern"><label for="kn">Name</label><input id="kn" name="name" required value="${esc(k5.name)}">
    <label for="kt">Handynummer</label><input id="kt" name="telefon" type="tel" value="${esc(k5.telefon)}">
    <label for="ka">Kundenart</label><select id="ka" name="art">${artOptionen(artVon(k5))}</select>
    <label for="kr">Kommt alle wie viele Wochen? (nur Stammkunden, 0 = egal)</label><input id="kr" type="number" min="0" max="52" name="rhythmus" value="${k5.rhythmusWochen || 0}">
    <label class="haken"><input type="checkbox" name="werbung" ${k5.werbungErlaubt ? "checked" : ""}>Einwilligung f\xFCr Erinnerungs-Werbung liegt vor</label>
    ${ui.feldFehler ? `<div class="test" role="alert">${esc(ui.feldFehler)}</div>` : ""}
    <button class="haupt breit">Speichern</button></form>
    ${LIVE && !istChef() ? "" : `<button class="breit" data-a="kundeWeg" data-v="${k5.id}">${ui.loeschen ? "Wirklich l\xF6schen, mit allen Terminen?" : "Kunde l\xF6schen"}</button>`}</aside>`;
  }
  function kundenListe() {
    const filter = ui.filter;
    const liste = db.kunden.filter((k5) => filter === "alle" || artVon(k5) === filter);
    const chips = [["alle", "Alle"], ["neu", "Neu"], ["stamm", "Stamm"], ["normal", "Normal"]];
    return `<button class="haupt breit" data-a="kundeNeu">${ui.kundeNeu ? "Schlie\xDFen" : "+ Neuer Kunde"}</button>
  ${ui.kundeNeu ? `<form class="card" data-f="kunde"><label>Name</label><input name="name" required><label>Handynummer${LIVE ? " (freiwillig)" : ""}</label><input name="telefon" type="tel" ${LIVE ? "" : "required"}><label>Kundenart</label><select name="art">${artOptionen("neu")}</select><button class="haupt breit">Anlegen</button></form>` : ""}
  <div class="umschalter">${chips.map(([k5, n3]) => `<button class="${filter === k5 ? "an" : ""}" data-a="filter" data-v="${k5}">${k5 === "alle" ? "" : `<i class="punktfarbe art-${k5}"></i>`}${n3} ${db.kunden.filter((x7) => k5 === "alle" || artVon(x7) === k5).length}</button>`).join("")}</div>
  ${liste.map((k5) => `<button type="button" class="karte art-${artVon(k5)}" data-a="kundeAuf" data-v="${k5.id}"><span class="zeile"><strong>${esc(k5.name)}</strong>${marker(k5)}</span><span class="leise">${k5.telefon ? esc(k5.telefon) : "keine Nummer"}</span></button>`).join("") || '<p class="leise">Keine Kunden in dieser Gruppe.</p>'}
  ${kundenFeld()}`;
  }
  const ART = { vorher: "Stunden vor dem Termin", nachher: "Stunden nach dem Besuch", rhythmus: "Wenn der Rhythmus f\xE4llig ist" };
  const wa = (n3) => `https://wa.me/${n3.telefon.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "49")}?text=${encodeURIComponent(n3.text)}`;
  const erinnernKnoepfe = (n3, schluessel) => `<div class="reihe"><a class="knopf" href="${wa(n3)}" target="_blank" rel="noopener">Per WhatsApp erinnern</a><button data-a="gesendet" data-v="${esc(schluessel)}">Erledigt</button></div>`;
  function erinnerungsRegeln() {
    return `<h2>Automatische Erinnerungen</h2>${db.regeln.map((r3) => `<div class="card"><label class="haken"><input type="checkbox" data-c="regelAn" data-v="${r3.id}" ${r3.aktiv ? "checked" : ""}>${ART[r3.art]}${r3.art === "rhythmus" ? "" : `: ${r3.stunden}`}${r3.werbung ? " (nur mit Einwilligung)" : ""}</label><textarea rows="2" data-c="regelText" data-v="${r3.id}">${esc(r3.text)}</textarea><button data-a="regelWeg" data-v="${r3.id}">L\xF6schen</button></div>`).join("")}
  <h2>Eigene Regel bauen</h2><form class="card" data-f="regel"><label>Wann?</label><select name="art"><option value="vorher">Vor dem Termin</option><option value="nachher">Nach dem Besuch</option></select><label>Wie viele Stunden?</label><input name="stunden" type="number" min="1" max="720" value="2" required>
  <label>Text ({name}, {datum}, {uhrzeit} werden ersetzt)</label><textarea name="text" rows="3" required></textarea><label class="haken"><input type="checkbox" name="werbung">Ist Werbung (nur an Kunden mit Einwilligung)</label><button class="haupt" style="margin-top:8px">Regel anlegen</button></form>`;
  }
  const AUSSEHEN = { hell: "Hell", dunkel: "Dunkel", auto: "Wie das Ger\xE4t" };
  function einstellungen() {
    const e = db.einstellungen, tage = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
    return `<h2>Aussehen</h2><div class="card"><div class="reihe">${Object.entries(AUSSEHEN).map(([k5, n3]) => `<button class="flex ${e.aussehen === k5 ? "an" : ""}" data-a="aussehen" data-v="${k5}" aria-pressed="${e.aussehen === k5}">${n3}</button>`).join("")}</div></div>
  <h2>Friseure und Preise</h2>${e.friseure.map((f3) => `<div class="card"><label>Name</label><input data-c="fname" data-v="${f3.id}" value="${esc(f3.name)}">
  <label>Preis im Durchschnitt (von, bis)</label><div class="reihe"><input class="flex" type="number" min="0" data-c="preisVon" data-v="${f3.id}" value="${f3.von}" aria-label="Preis von"><span>bis</span><input class="flex" type="number" min="0" data-c="preisBis" data-v="${f3.id}" value="${f3.bis}" aria-label="Preis bis"><span>\u20AC</span></div>
  ${LIVE ? friseurZeiten(f3) : ""}
  ${e.friseure.length > 1 ? `<button data-a="friseurWeg" data-v="${f3.id}" style="margin-top:8px">Friseur entfernen</button>` : ""}</div>`).join("")}
  <button data-a="friseurNeu" style="width:100%">+ Friseur hinzuf\xFCgen</button>
  <h2>Salon</h2><div class="card"><label>Name des Salons</label><input data-c="salon" value="${esc(e.salon)}">
  ${LIVE ? `<label>Adresse</label><input data-c="salonAdresse" maxlength="200" value="${esc(live.salon.adresse)}"><label>Telefon</label><input type="tel" data-c="salonTelefon" maxlength="40" value="${esc(live.salon.telefon)}">` : ""}
  <label>Puffer zwischen Terminen (Minuten)</label><input type="number" min="0" max="120" data-c="puffer" value="${e.pufferMinuten}">
  ${MIT_ANZAHLUNG ? `<label>Anzahlung in Euro</label><input type="number" min="1" max="100" data-c="euro" value="${e.anzahlungEuro}"><label>Kostenlos absagen bis (Stunden vorher)</label><input type="number" min="0" max="168" data-c="frist" value="${e.absageFristStunden}">` : ""}</div>
  <h2>\xD6ffnungszeiten</h2><div class="card">${LIVE ? oeffnungsFelder() : [1, 2, 3, 4, 5, 6, 0].map((i2) => {
      const o4 = e.oeffnung[i2];
      return `<div class="reihe"><label class="haken" style="width:100%"><input type="checkbox" data-c="offen" data-v="${i2}" ${o4 ? "checked" : ""}>${tage[i2]}</label>${o4 ? `<input class="flex" type="time" data-c="von" data-v="${i2}" value="${zeit(o4[0])}"><input class="flex" type="time" data-c="bis" data-v="${i2}" value="${zeit(o4[1])}">` : '<span class="leise">geschlossen</span>'}</div>`;
    }).join("")}</div>
  <h2>Urlaub und freie Tage</h2><div class="card">${e.freieTage.sort().map((d5) => `<div class="reihe"><span class="flex">${d5.split("-").reverse().join(".")}</span><button data-a="freiWeg" data-v="${d5}">Entfernen</button></div>`).join("")}<input type="date" data-c="frei"></div>
  ${erinnerungsRegeln()}
  ${LIVE ? `<h2>Leistungen</h2><div class="card">${leistungsFelder()}</div>` : ""}<h2${LIVE ? " hidden" : ""}>Dauer je Wunsch (Minuten)</h2><div class="card"${LIVE ? " hidden" : ""}>${LIVE ? "" : e.leistungen.map((l3) => `<label>${esc(l3.name)}</label><input type="number" min="5" max="240" step="5" data-c="dauer" data-v="${l3.id}" value="${l3.dauer}">`).join("")}</div>
  <h2>Zuschlag je nach aktueller Frisur (Minuten)</h2><div class="card">${e.haarlaengen.map((h4) => `<label>${esc(h4.name)}</label><input type="number" min="-30" max="90" step="5" data-c="extra" data-v="${h4.id}" value="${h4.extra}">`).join("")}</div>
  ${LIVE ? "" : '<button data-a="reset">Beispieldaten neu laden</button>'}`;
  }
  function qrSeite() {
    const url = db.einstellungen.adresse || (location.protocol.startsWith("http") && window === window.top ? location.href.split("#")[0] : "");
    let bild = "";
    if (url) {
      const q3 = qrcode(0, "M");
      q3.addData(url);
      q3.make();
      bild = q3.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    }
    return `<div class="card"><label>Adresse der Buchungsseite</label><input type="url" data-c="adresse" value="${esc(url)}" placeholder="https://termine.dein-salon.de"></div>
  ${bild ? `<div class="qr">${bild}</div><p style="text-align:center">Scannen und Termin buchen</p>` : '<p class="leise">Sobald die Seite eine Adresse hat, erscheint hier der QR-Code.</p>'}
  <h2>Feld f\xFCr die Webseite</h2><div class="card"><label>Diesen Code in die Webseite einf\xFCgen</label><textarea rows="4" readonly>${esc(`<iframe src="${url || "https://ADRESSE-DER-BUCHUNGSSEITE"}" title="Termin buchen" style="width:100%;height:900px;border:0"></iframe>`)}</textarea></div>
  <h2>Auf den Homebildschirm</h2><div class="card">iPhone: Seite in Safari \xF6ffnen, Teilen, \u201EZum Home-Bildschirm\u201C.<br>Android: Seite in Chrome \xF6ffnen, Men\xFC, \u201EZum Startbildschirm hinzuf\xFCgen\u201C.</div>`;
  }
  const FRISEUR_SEITEN = { kalender: ["Start", startSeite], termine: ["Termine", termineSeite], kunden: ["Kunden", kundenListe], einstellungen: ["Einstellungen", einstellungen], qr: ["QR-Code", qrSeite] };
  const KUNDEN_SEITEN = { buchen: ["Termin buchen", kundenSicht], meine: ["Meine Termine", meineTermine] };
  function menue(istFriseur) {
    if (!ui.menue) return "";
    const seiten = istFriseur ? FRISEUR_SEITEN : KUNDEN_SEITEN;
    const offen = istFriseur ? ui.tab : ui.seite;
    return `<div class="schleier" data-a="menueZu"></div><nav class="menue" aria-label="Men\xFC">
    <div class="menuekopf"><strong class="flex">${esc(db.einstellungen.salon)}</strong><button data-a="menueZu" aria-label="Men\xFC schlie\xDFen">\u2715</button></div>
    ${Object.entries(seiten).map(([k5, [name2]]) => `<button class="punkt ${k5 === offen ? "an" : ""}" data-a="${istFriseur ? "tab" : "seite"}" data-v="${k5}" ${k5 === offen ? 'aria-current="page"' : ""}>${LIVE ? menueName(k5, name2) : name2}</button>`).join("")}
    ${LIVE ? menueUnten(istFriseur) : `<button class="punkt wechsel" data-a="rolle">${istFriseur ? "Zur Kundenansicht" : "Zum Friseurbereich"}</button>`}</nav>`;
  }
  function zeichnen() {
    if (LIVE && liveSchirm()) return;
    const scroll = $5(".blatt, .feld")?.scrollTop;
    const f3 = ui.rolle === "friseur";
    const [titel, inhalt] = f3 ? FRISEUR_SEITEN[ui.tab] : KUNDEN_SEITEN[ui.seite];
    document.documentElement.dataset.aussehen = db.einstellungen.aussehen || "hell";
    $5("#app").innerHTML = `<header><button class="burger" data-a="menue" aria-label="Men\xFC \xF6ffnen" aria-expanded="${ui.menue}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" fill="none"/></svg></button>
  <div class="marke"><h1>${esc(db.einstellungen.salon)}</h1><small>${titel}</small></div></header>
  ${LIVE ? "" : `<div class="test">Demo ${MIT_ANZAHLUNG ? "mit" : "ohne"} Anzahlung: Daten bleiben nur auf diesem Ger\xE4t.</div>`}${ui.fehler ? `<div class="test" role="alert">${esc(ui.fehler)}</div>` : ""}
  ${!f3 && ui.fertig ? `<div class="card" role="status"><strong>Termin gespeichert.</strong> ${esc(ui.fertig)}</div>` : ""}
  ${inhalt()}${f3 ? "" : blatt()}${LIVE && !f3 ? salonKontakt() : ""}${menue(f3)}`;
    if (scroll && $5(".blatt, .feld")) $5(".blatt, .feld").scrollTop = scroll;
  }
  function kundeFinden(name2, telefon) {
    const nummer = telefon.replace(/\D/g, "");
    let k5 = db.kunden.find((x7) => x7.telefon.replace(/\D/g, "") === nummer);
    if (!k5) {
      k5 = { id: neueId("k"), name: name2.trim(), telefon: telefon.trim(), rhythmusWochen: 0, werbungErlaubt: false, stamm: false, neu: true };
      db.kunden.push(k5);
    }
    return k5;
  }
  const setzeStatus = (id, status, durchFriseur) => {
    const i2 = db.termine.findIndex((t2) => t2.id === id);
    db.termine[i2] = statusSetzen(db.termine[i2], status, db.einstellungen, /* @__PURE__ */ new Date(), durchFriseur);
  };
  const klick = {
    aussehen: (v5) => {
      db.einstellungen.aussehen = v5;
    },
    menue: () => {
      ui.menue = true;
    },
    menueZu: () => {
      ui.menue = false;
    },
    seite: (v5) => {
      ui.seite = v5;
      ui.menue = false;
      ui.fertig = null;
      scrollTo(0, 0);
    },
    rolle: () => {
      ui.rolle = ui.rolle === "friseur" ? "kunde" : "friseur";
      ui.menue = false;
      ui.seite = "buchen";
      ui.tab = "kalender";
      ui.blatt = null;
      ui.detail = null;
      ui.kundeOffen = null;
      ui.neu = false;
      ui.tag = iso(/* @__PURE__ */ new Date());
      ui.fertig = null;
      scrollTo(0, 0);
    },
    tab: (v5) => {
      ui.tab = v5;
      ui.menue = false;
      ui.detail = null;
      ui.kundeOffen = null;
      ui.neu = false;
      scrollTo(0, 0);
    },
    friseur: (v5) => {
      ui.friseur = v5;
      ui.fertig = null;
    },
    blaettern: (v5) => {
      tagVerschieben(Number(v5));
      ui.fertig = null;
    },
    tippen: (v5, el, ev) => {
      const offen = sichtbar(ui.tag);
      const start2 = offen[0] + Math.floor((ev.clientY - el.getBoundingClientRect().top) / PX / 15) * 15;
      if (zeitpunkt(ui.tag, start2) <= /* @__PURE__ */ new Date() || start2 >= offen[1]) return;
      ui.fertig = null;
      let s3 = Math.max(offen[0], start2);
      const naechste = naechsteFreie(s3, 15);
      if (naechste !== null && naechste - s3 <= 30) s3 = naechste;
      ui.blatt = { start: s3, haar: "", wuensche: [], dauer: 0, telefon: "", name: "", werbung: false, ...ui.merken || {} };
    },
    zu: () => {
      ui.blatt = null;
    },
    belegt: () => {
    },
    bearbeiten: (v5) => {
      const t2 = db.termine.find((x7) => x7.id === v5), k5 = kunde(t2.kundeId);
      ui.fertig = null;
      if (!aenderbar(t2, db.einstellungen)) {
        ui.fehler = "Dieser Termin kann nicht mehr ge\xE4ndert werden. Bitte ruf im Salon an.";
        return;
      }
      ui.friseur = t2.friseurId;
      ui.tag = t2.datum;
      ui.blatt = { id: t2.id, start: t2.start, haar: t2.haar, wuensche: t2.ids.filter((i2) => db.einstellungen.leistungen.some((l3) => l3.id === i2)), dauer: t2.dauer, telefon: k5.telefon, name: k5.name, werbung: false };
    },
    nimm: (v5) => {
      ui.blatt.start = Number(v5);
    },
    bWunschWahl: (v5) => {
      ui.blatt.wuensche = wunschUmschalten(ui.blatt.wuensche, v5);
      neuSchaetzen();
    },
    bFriseurWahl: (v5) => {
      ui.friseur = v5;
    },
    eWunschWahl: (v5) => {
      ui.eintrag.wuensche = wunschUmschalten(ui.eintrag.wuensche || [], v5);
      delete ui.eintrag.dauer;
    },
    dauer: (v5) => {
      ui.blatt.dauer = Math.min(240, Math.max(10, ui.blatt.dauer + Number(v5)));
    },
    ansicht: (v5) => {
      ui.ansicht = v5;
    },
    friseurNeu: () => {
      const e = db.einstellungen;
      e.friseure.push({ id: neueId("f"), name: `Friseur ${e.friseure.length + 1}`, von: e.friseure[0].von, bis: e.friseure[0].bis });
    },
    friseurWeg: (v5) => {
      if (db.termine.some((t2) => t2.friseurId === v5 && t2.status === "gebucht" && zeitpunkt(t2.datum, t2.start) > /* @__PURE__ */ new Date())) {
        ui.fehler = "Dieser Friseur hat noch gebuchte Termine. Bitte zuerst absagen.";
        return;
      }
      db.einstellungen.friseure = db.einstellungen.friseure.filter((f3) => f3.id !== v5);
      if (ui.friseur === v5) ui.friseur = null;
    },
    meinAb: (v5) => {
      setzeStatus(v5, "abgesagt", false);
      ui.fertig = null;
    },
    tag: (v5) => {
      ui.tag = v5;
    },
    woche: (v5) => {
      const d5 = zeitpunkt(ui.tag, 0);
      d5.setDate(d5.getDate() + Number(v5));
      ui.tag = iso(d5);
    },
    neu: () => {
      ui.neu = !ui.neu;
      ui.eintrag = {};
    },
    art: (v5) => {
      ui.art = v5;
    },
    tagAnsehen: (v5) => {
      ui.tag = v5;
      ui.art = "tag";
    },
    detail: (v5) => {
      ui.detail = v5;
      ui.entwurf = null;
      ui.feldFehler = null;
    },
    detailZu: () => {
      ui.detail = null;
      ui.entwurf = null;
      ui.feldFehler = null;
    },
    kundeAuf: (v5) => {
      ui.kundeOffen = v5;
      ui.loeschen = false;
      ui.feldFehler = null;
    },
    kundeZu: () => {
      ui.kundeOffen = null;
      ui.loeschen = false;
      ui.feldFehler = null;
    },
    eintragenHier: (v5, el, ev) => {
      let start2 = Number(v5) + Math.floor((ev.clientY - el.getBoundingClientRect().top) / PX / 15) * 15;
      for (let s3 = start2; s3 <= start2 + 30; s3 += 5) if (istFrei(ui.tag, s3, 15, db.termine, db.einstellungen, offenerFriseur().id)) {
        start2 = s3;
        break;
      }
      ui.neu = true;
      ui.eintrag = { start: zeit(start2) };
      scrollTo(0, 0);
    },
    kundeNeu: () => {
      ui.kundeNeu = !ui.kundeNeu;
    },
    filter: (v5) => {
      ui.filter = v5;
    },
    status: (v5) => {
      const [id, s3] = v5.split("|");
      setzeStatus(id, s3, true);
      ui.detail = null;
      if (s3 === "erledigt") kunde(db.termine.find((t2) => t2.id === id).kundeId).neu = false;
    },
    kundeWeg: (v5) => {
      if (!ui.loeschen) {
        ui.loeschen = true;
        return;
      }
      db.kunden = db.kunden.filter((k5) => k5.id !== v5);
      db.termine = db.termine.filter((t2) => t2.kundeId !== v5);
      ui.kundeOffen = null;
      ui.loeschen = false;
    },
    gesendet: (v5) => {
      db.gesendet.push(...v5.split("|"));
    },
    regelWeg: (v5) => {
      db.regeln = db.regeln.filter((r3) => r3.id !== v5);
    },
    freiWeg: (v5) => {
      db.einstellungen.freieTage = db.einstellungen.freieTage.filter((d5) => d5 !== v5);
    },
    reset: () => {
      db = ergaenzen(startDaten());
    }
  };
  const OHNE_NEUZEICHNEN = ["bTel", "bName", "bWerbung", "eStart", "eKunde", "eName", "eTel", "eDauer", "salon", "regelText", "fname", "rhythmus", "preisVon", "preisBis", "puffer", "euro", "frist", "dauer", "extra", "von", "bis"];
  const neuSchaetzen = () => {
    const b4 = ui.blatt;
    if (b4.haar && b4.wuensche.length) b4.dauer = schaetzen(b4.wuensche, b4.haar);
  };
  const aendern = {
    tag: (el) => {
      if (el.value) ui.tag = el.value;
      ui.fertig = null;
    },
    bDatum: (el) => {
      ui.tag = el.value;
      const z8 = sichtbar(ui.tag);
      if (z8 && ui.blatt.start < z8[0]) ui.blatt.start = z8[0];
    },
    bZeit: (el) => {
      ui.blatt.start = Number(el.value);
    },
    bHaar: (el) => {
      ui.blatt.haar = el.value;
      neuSchaetzen();
    },
    bDauer: (el) => {
      ui.blatt.dauer = Math.min(240, Math.max(10, Number(el.value) || 10));
    },
    bTel: (el) => {
      ui.blatt.telefon = el.value;
    },
    bName: (el) => {
      ui.blatt.name = el.value;
    },
    bWerbung: (el) => {
      ui.blatt.werbung = el.checked;
    },
    eHaar: (el) => {
      ui.eintrag.haar = el.value;
      delete ui.eintrag.dauer;
    },
    eKunde: (el) => {
      ui.eintrag.kunde = el.value;
    },
    eName: (el) => {
      ui.eintrag.name = el.value;
    },
    eTel: (el) => {
      ui.eintrag.telefon = el.value;
    },
    eDauer: (el) => {
      ui.eintrag.dauer = el.value;
    },
    eStart: (el) => {
      ui.eintrag.start = el.value;
    },
    extra: (el) => {
      db.einstellungen.haarlaengen.find((h4) => h4.id === el.dataset.v).extra = Number(el.value);
    },
    rhythmus: (el) => {
      kunde(el.dataset.v).rhythmusWochen = Number(el.value);
    },
    werbung: (el) => {
      kunde(el.dataset.v).werbungErlaubt = el.checked;
    },
    regelAn: (el) => {
      db.regeln.find((r3) => r3.id === el.dataset.v).aktiv = el.checked;
    },
    regelText: (el) => {
      db.regeln.find((r3) => r3.id === el.dataset.v).text = el.value;
    },
    salon: (el) => {
      db.einstellungen.salon = el.value;
    },
    puffer: (el) => {
      db.einstellungen.pufferMinuten = Math.max(0, Number(el.value));
    },
    euro: (el) => {
      db.einstellungen.anzahlungEuro = Math.max(1, Number(el.value));
    },
    frist: (el) => {
      db.einstellungen.absageFristStunden = Math.max(0, Number(el.value));
    },
    offen: (el) => {
      db.einstellungen.oeffnung[el.dataset.v] = el.checked ? [540, 1080] : null;
    },
    von: (el) => {
      if (el.value) db.einstellungen.oeffnung[el.dataset.v][0] = minuten(el.value);
    },
    bis: (el) => {
      if (el.value) db.einstellungen.oeffnung[el.dataset.v][1] = minuten(el.value);
    },
    dauer: (el) => {
      db.einstellungen.leistungen.find((l3) => l3.id === el.dataset.v).dauer = Math.max(5, Number(el.value));
    },
    fname: (el) => {
      if (el.value.trim()) friseur(el.dataset.v).name = el.value.trim();
    },
    preisVon: (el) => {
      friseur(el.dataset.v).von = Math.max(0, Number(el.value));
    },
    preisBis: (el) => {
      friseur(el.dataset.v).bis = Math.max(0, Number(el.value));
    },
    frei: (el) => {
      if (el.value && !db.einstellungen.freieTage.includes(el.value)) db.einstellungen.freieTage.push(el.value);
    },
    adresse: (el) => {
      db.einstellungen.adresse = el.value.trim();
    }
  };
  const artSetzen = (k5, art) => {
    k5.stamm = art === "stamm";
    k5.neu = art === "neu";
    if (!k5.stamm) k5.rhythmusWochen = 0;
  };
  const absenden = {
    termin: (d5) => {
      ui.entwurf = d5;
      const i2 = db.termine.findIndex((t2) => t2.id === ui.detail);
      db.termine[i2] = verschieben(db.termine[i2], { datum: d5.datum, start: minuten(d5.start), dauer: Number(d5.dauer), friseurId: d5.friseur }, db.termine, db.einstellungen);
      ui.tag = d5.datum;
      ui.ansicht = d5.friseur;
      ui.detail = null;
      ui.entwurf = null;
      ui.feldFehler = null;
    },
    kundeAendern: (d5) => {
      const k5 = kunde(ui.kundeOffen), nummer = d5.telefon.replace(/\D/g, "");
      const schon = nummer && db.kunden.find((x7) => x7.id !== k5.id && x7.telefon.replace(/\D/g, "") === nummer);
      if (schon) throw new Error(`Diese Nummer geh\xF6rt schon zu ${schon.name}`);
      k5.name = d5.name.trim() || k5.name;
      k5.telefon = d5.telefon.trim();
      k5.rhythmusWochen = Number(d5.rhythmus) || 0;
      k5.werbungErlaubt = Boolean(d5.werbung);
      artSetzen(k5, d5.art);
      ui.kundeOffen = null;
      ui.feldFehler = null;
    },
    buchen: (d5, zahlart) => {
      const b4 = ui.blatt, e = db.einstellungen, f3 = kundenFriseur();
      if (!b4.haar || !b4.wuensche.length) throw new Error("Bitte Frisur und Wunsch w\xE4hlen");
      const angaben = { datum: ui.tag, start: b4.start, ids: b4.wuensche, haar: b4.haar, dauer: b4.dauer, friseurId: f3.id };
      if (b4.id) {
        const i2 = db.termine.findIndex((x7) => x7.id === b4.id);
        db.termine[i2] = umbuchen(db.termine[i2], angaben, db.termine, e);
        ui.blatt = null;
        ui.fertig = `${lang(angaben.datum)} um ${zeit(angaben.start)} bei ${f3.name}.`;
        return;
      }
      if (d5.telefon.replace(/\D/g, "").length < 6) throw new Error("Bitte eine g\xFCltige Handynummer eingeben");
      const t2 = buchen({ ...angaben, kundeId: "neu" }, db.termine, e);
      const k5 = kundeFinden(d5.name.trim() || `Kunde ${d5.telefon.trim().slice(-4)}`, d5.telefon);
      if (b4.werbung) k5.werbungErlaubt = true;
      t2.kundeId = k5.id;
      if (t2.anzahlung) t2.anzahlung = { ...t2.anzahlung, stand: "bezahlt", art: zahlart };
      db.termine.push(t2);
      db.meine.push(t2.id);
      ui.merken = { telefon: d5.telefon, name: d5.name };
      ui.blatt = null;
      ui.fertig = `${lang(t2.datum)} um ${zeit(t2.start)}${t2.anzahlung ? `, ${t2.anzahlung.euro} \u20AC Testzahlung mit ${zahlart}` : ""}.`;
    },
    eintragen: (d5) => {
      if (!d5.kunde && !(d5.name.trim() && d5.telefon.trim())) throw new Error("Bitte Kunde w\xE4hlen oder Name und Nummer eingeben");
      const wuensche = ui.eintrag.wuensche || [];
      if (!wuensche.length) throw new Error("Bitte mindestens einen Wunsch w\xE4hlen");
      const t2 = buchen({ datum: ui.tag, start: minuten(d5.start), ids: wuensche, haar: d5.haar, dauer: Number(d5.dauer), kundeId: "neu", friseurId: offenerFriseur().id, vomFriseur: true }, db.termine, db.einstellungen);
      t2.kundeId = (d5.kunde ? kunde(d5.kunde) : kundeFinden(d5.name, d5.telefon)).id;
      db.termine.push(t2);
      ui.neu = false;
      ui.eintrag = {};
    },
    kunde: (d5) => {
      const nummer = d5.telefon.replace(/\D/g, "");
      if (nummer.length < 6) throw new Error("Bitte eine g\xFCltige Handynummer eingeben");
      const schon = db.kunden.find((x7) => x7.telefon.replace(/\D/g, "") === nummer);
      if (schon) throw new Error(`Diese Nummer geh\xF6rt schon zu ${schon.name}`);
      artSetzen(kundeFinden(d5.name, d5.telefon), d5.art);
      ui.kundeNeu = false;
      ui.filter = "alle";
    },
    regel: (d5) => {
      db.regeln.push({ id: neueId("r"), art: d5.art, stunden: Number(d5.stunden), text: d5.text, werbung: !!d5.werbung, aktiv: true });
    }
  };
  let laeuft = false;
  function fehlerZeigen(err2) {
    if (ui.detail || ui.kundeOffen) {
      ui.feldFehler = err2.message;
      zeichnen();
    } else if (ui.blatt) {
      ui.blatt.fehler = err2.message;
      zeichnen();
      ui.blatt.fehler = null;
    } else {
      ui.fehler = err2.message;
      zeichnen();
      ui.fehler = null;
      scrollTo(0, 0);
    }
  }
  document.addEventListener("click", async (ev) => {
    const b4 = ev.target.closest("[data-a]");
    if (!b4 || b4.disabled || laeuft) return;
    laeuft = true;
    try {
      const warten = klick[b4.dataset.a](b4.dataset.v, b4, ev);
      if (warten) await warten;
      sichern();
      zeichnen();
      ui.fehler = null;
    } catch (err2) {
      fehlerZeigen(err2);
    } finally {
      laeuft = false;
    }
  });
  document.addEventListener("change", (ev) => {
    const el = ev.target.closest("[data-c]");
    if (!el) return;
    aendern[el.dataset.c](el);
    sichern();
    if (!OHNE_NEUZEICHNEN.includes(el.dataset.c)) zeichnen();
  });
  document.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (laeuft) return;
    laeuft = true;
    const el = ev.target, werte = Object.fromEntries(new FormData(el));
    try {
      const warten = absenden[el.dataset.f](werte, ev.submitter?.value);
      if (warten) await warten;
      sichern();
      zeichnen();
    } catch (err2) {
      fehlerZeigen(err2);
      const neu = document.querySelector(`form[data-f="${el.dataset.f}"]`);
      if (neu) for (const [k5, v5] of Object.entries(werte)) {
        const f3 = neu.elements[k5];
        if (f3 && "value" in f3 && !["password", "checkbox"].includes(f3.type)) f3.value = v5;
      }
    } finally {
      laeuft = false;
    }
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape" || !(ui.menue || ui.blatt || ui.detail || ui.kundeOffen)) return;
    if (ui.menue) ui.menue = false;
    else {
      ui.blatt = null;
      ui.detail = null;
      ui.kundeOffen = null;
    }
    zeichnen();
  });
  let wisch = null;
  document.addEventListener("touchstart", (ev) => {
    wisch = ev.target.closest(".raster") ? [ev.touches[0].clientX, ev.touches[0].clientY] : null;
  }, { passive: true });
  document.addEventListener("touchend", (ev) => {
    if (!wisch) return;
    const dx = ev.changedTouches[0].clientX - wisch[0], dy = ev.changedTouches[0].clientY - wisch[1];
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) {
      ev.preventDefault();
      tagVerschieben(dx < 0 ? 1 : -1);
      ui.fertig = null;
      zeichnen();
    }
  });
  let SLUG = new URLSearchParams(location.search).get("s");
  const AUSSEHEN_SPEICHER = "salon-aussehen";
  const neueUuid = () => crypto.randomUUID();
  const zahl = (w7, standard, min, max) => Number.isFinite(Number(w7)) && w7 !== null && w7 !== "" ? Math.min(max, Math.max(min, Math.round(Number(w7)))) : standard;
  const buchungsLink = (slug) => `${location.origin === "null" ? "https://ADRESSE-DER-APP/" : location.origin + location.pathname}?s=${slug}`;
  const live = { konto: null, ich: null, salon: null, anfragen: [], team: [], schirm: "laden", rolle: "chef", stand: null, meldung: "", treffer: null, suche: "", gewaehlt: null, zuordnen: null };
  function saeubern(roh) {
    const e = roh && typeof roh === "object" ? roh : {}, std = standardEinstellungen;
    const liste = (l3, vorlage, feld2, min, max) => vorlage.map((v5) => ({ ...v5, [feld2]: zahl(Array.isArray(l3) ? l3.find((x7) => x7?.id === v5.id)?.[feld2] : null, v5[feld2], min, max) }));
    const oeffnung = {};
    for (let i2 = 0; i2 < 7; i2++) {
      const o4 = e.oeffnung?.[i2];
      oeffnung[i2] = Array.isArray(o4) ? [zahl(o4[0], 600, 0, 1425), zahl(o4[1], 1080, 15, 1440)] : o4 === void 0 && !e.oeffnung ? std.oeffnung[i2] : null;
    }
    const regeln = Array.isArray(e.regeln) ? e.regeln : structuredClone(standardRegeln);
    return {
      ...structuredClone(std),
      oeffnung,
      pufferMinuten: zahl(e.pufferMinuten, std.pufferMinuten, 0, 120),
      freieTage: (Array.isArray(e.freieTage) ? e.freieTage : []).filter((d5) => DATUM.test(d5)),
      anzahlungAktiv: false,
      // erst möglich, wenn die Zahlung angeschlossen ist
      anzahlungGewuenscht: e.anzahlungGewuenscht === true,
      anzahlungEuro: zahl(e.anzahlungEuro, 5, 1, 100),
      absageFristStunden: zahl(e.absageFristStunden, 24, 0, 168),
      leistungen: leistungenLesen(e.leistungen) ?? structuredClone(leistungen),
      alteLeistungen: leistungenLesen(e.alteLeistungen) ?? [],
      haarlaengen: liste(e.haarlaengen, haarlaengen, "extra", -30, 90),
      regeln: regeln.filter((r3) => ART[r3?.art] && /^[\w-]{1,60}$/.test(r3.id)).map((r3) => ({ id: r3.id, art: r3.art, stunden: zahl(r3.stunden, 24, 1, 720), aktiv: !!r3.aktiv, werbung: !!r3.werbung, text: String(r3.text ?? "").slice(0, 1e3) })),
      schritt: zahl(e.schritt, 1, 1, 8),
      aussehen: aussehenLesen()
    };
  }
  function aussehenLesen() {
    try {
      const a2 = localStorage.getItem(AUSSEHEN_SPEICHER);
      return AUSSEHEN[a2] ? a2 : "hell";
    } catch {
      return "hell";
    }
  }
  function leistungenLesen(l3) {
    const gut = Array.isArray(l3) ? l3.filter((x7) => /^[\w-]{1,60}$/.test(x7?.id) && String(x7.name ?? "").trim()).slice(0, 200) : [];
    return gut.length ? gut.map((x7) => ({ id: x7.id, name: String(x7.name).slice(0, 60), dauer: zahl(x7.dauer, 30, 5, 240), ohneHaar: x7.ohneHaar === void 0 ? ["bart", "lineup"].includes(x7.id) : !!x7.ohneHaar })) : null;
  }
  const DATUM = /^\d{4}-\d\d-\d\d$/;
  const friseurAus = (f3) => ({
    id: f3.id,
    name: f3.name,
    von: zahl(f3.von, 20, 0, 1e3),
    bis: zahl(f3.bis, 30, 0, 1e3),
    pause: Number.isInteger(f3.pause_von) && Number.isInteger(f3.pause_bis) ? [f3.pause_von, f3.pause_bis] : null,
    urlaub: (Array.isArray(f3.urlaub) ? f3.urlaub : []).filter((u4) => Array.isArray(u4) && DATUM.test(u4[0]) && DATUM.test(u4[1]))
  });
  const istChef = () => live.ich?.rolle === "chef";
  async function salonLaden() {
    const [[s3], friseure, kunden, termine, gesendet, anfragen, team] = await Promise.all([
      api.lesen("salons", "id, slug, name, adresse, telefon, einstellungen, eingerichtet", ["id"]),
      api.lesen("friseure", "id, name, von, bis, aktiv, pause_von, pause_bis, urlaub", ["erstellt", "id"]),
      api.lesen("kunden", "id, name, telefon, rhythmus_wochen, werbung_erlaubt, art", ["name", "id"]),
      api.lesen("termine", "id, friseur_id, kunde_id, datum, start, dauer, ids, haar, status", ["datum", "start", "id"]),
      api.lesen("gesendet", "schluessel", ["schluessel"]),
      api.lesen("anfragen", "id, name, status, erstellt", ["erstellt"]),
      api.lesen("mitglieder", "user_id, name, rolle, friseur_id, gesperrt", ["erstellt"])
    ]);
    if (!s3) throw new Error("Dein Zugang ist gesperrt. Bitte sprich mit deinem Chef.");
    live.salon = { id: s3.id, slug: s3.slug, adresse: s3.adresse, telefon: s3.telefon, eingerichtet: s3.eingerichtet };
    live.anfragen = anfragen.filter((a2) => a2.status === "offen");
    live.team = team;
    const e = { ...saeubern(s3.einstellungen), salon: s3.name, adresse: "", friseure: friseure.filter((f3) => f3.aktiv && (istChef() || f3.id === live.ich.friseur_id)).map(friseurAus) };
    const { regeln, ...rest } = e;
    db = {
      einstellungen: rest,
      regeln,
      meine: [],
      gesendet: gesendet.map((g7) => g7.schluessel),
      kunden: kunden.map((k5) => ({ id: k5.id, name: k5.name, telefon: k5.telefon, rhythmusWochen: k5.rhythmus_wochen, werbungErlaubt: k5.werbung_erlaubt, stamm: k5.art === "stamm", neu: k5.art === "neu" })),
      termine: termine.map((t2) => ({ id: t2.id, friseurId: t2.friseur_id, kundeId: t2.kunde_id, datum: t2.datum, start: t2.start, dauer: t2.dauer, ids: t2.ids, haar: t2.haar, status: t2.status, anzahlung: null }))
    };
    live.stand = abbild();
  }
  function abbild() {
    const e = db.einstellungen, zeilen = (l3, f3) => new Map(l3.map((x7) => [x7.id, JSON.stringify(f3(x7))]));
    const { salon, friseure, adresse, aussehen, anzahlungAktiv, raster, ...rest } = e;
    return {
      salons: istChef() ? /* @__PURE__ */ new Map([[live.salon.id, JSON.stringify({ name: salon, adresse: live.salon.adresse, telefon: live.salon.telefon, eingerichtet: live.salon.eingerichtet, einstellungen: { ...rest, regeln: db.regeln } })]]) : /* @__PURE__ */ new Map(),
      friseure: istChef() ? zeilen(friseure, (f3) => ({ name: f3.name, von: f3.von, bis: f3.bis, pause_von: f3.pause?.[0] ?? null, pause_bis: f3.pause?.[1] ?? null, urlaub: f3.urlaub })) : /* @__PURE__ */ new Map(),
      kunden: zeilen(db.kunden, (k5) => ({ name: k5.name, telefon: k5.telefon, rhythmus_wochen: k5.rhythmusWochen || 0, werbung_erlaubt: !!k5.werbungErlaubt, art: artVon(k5) })),
      termine: zeilen(db.termine, (t2) => ({ friseur_id: t2.friseurId, datum: t2.datum, start: t2.start, dauer: t2.dauer, status: t2.status })),
      gesendet: new Map(db.gesendet.map((s3) => [s3, s3]))
    };
  }
  let schlange = Promise.resolve();
  function abgleichen() {
    if (SLUG || !live.stand) return schlange;
    const alt = live.stand, neu = abbild(), auftraege = [];
    live.stand = neu;
    for (const t2 of ["salons", "friseure", "kunden", "termine"]) {
      for (const [id, z8] of neu[t2]) {
        if (alt[t2].get(id) === z8) continue;
        const zeile = JSON.parse(z8);
        if (alt[t2].has(id)) auftraege.push(() => api.aendern(t2, { id }, zeile));
        else if (t2 !== "termine") auftraege.push(() => api.einfuegen(t2, { id, salon_id: live.salon.id, ...zeile, ...t2 === "kunden" && !istChef() ? { angelegt_von: live.ich.friseur_id } : {} }));
      }
      for (const id of alt[t2].keys()) {
        if (neu[t2].has(id)) continue;
        if (t2 === "kunden") auftraege.push(() => api.loeschen("kunden", { id }));
        if (t2 === "friseure") auftraege.push(() => api.aendern("friseure", { id }, { aktiv: false }));
      }
    }
    for (const s3 of neu.gesendet.keys()) if (!alt.gesendet.has(s3)) auftraege.push(() => api.einfuegen("gesendet", { salon_id: live.salon.id, schluessel: s3 }));
    if (!auftraege.length) return schlange;
    schlange = schlange.then(async () => {
      try {
        for (const a2 of auftraege) await a2();
      } catch (err2) {
        await salonLaden().catch(() => {
        });
        ui.fehler = err2.code === "23505" ? "Diese Nummer gibt es in deinem Salon schon." : `Nicht gespeichert: ${err2.message}`;
        zeichnen();
        ui.fehler = null;
      }
    });
    return schlange;
  }
  const meineLesen = () => {
    try {
      return JSON.parse(localStorage.getItem(`salon-meine-${SLUG}`)) || {};
    } catch {
      return {};
    }
  };
  const meineMerken = (d5) => {
    try {
      localStorage.setItem(`salon-meine-${SLUG}`, JSON.stringify(d5));
    } catch {
    }
  };
  async function buchungLaden() {
    const s3 = await api.rpc("salon_oeffentlich", { p_slug: SLUG });
    if (!s3) {
      live.schirm = "keinSalon";
      return;
    }
    const gemerkt = meineLesen();
    const meine = gemerkt.schluessel?.length ? await api.rpc("meine_termine", { p_slug: SLUG, p_geheim: gemerkt.schluessel }) : [];
    const eigene = meine.filter((t2) => t2.status !== "abgesagt").map((t2) => ({ id: t2.geheim, friseurId: t2.friseur_id, datum: t2.datum, start: t2.start, dauer: t2.dauer, ids: t2.ids, haar: t2.haar, status: t2.status, kundeId: "ich", anzahlung: null }));
    const stelle = (t2) => `${t2.friseurId}|${t2.datum}|${t2.start}`, eigeneStellen = new Set(eigene.map(stelle));
    const fremde = s3.belegt.map((b4, i2) => ({ id: `b${i2}`, friseurId: b4.friseur_id, datum: b4.datum, start: b4.start, dauer: b4.dauer, ids: [], status: "gebucht", kundeId: "x", anzahlung: null })).filter((t2) => !eigeneStellen.has(stelle(t2)));
    const { regeln, ...e } = saeubern(s3.einstellungen);
    db = { einstellungen: { ...e, salon: s3.name, adresse: "", friseure: s3.friseure.map(friseurAus) }, regeln, gesendet: [], kunden: [{ id: "ich", name: gemerkt.name || "", telefon: gemerkt.telefon || "" }], meine: eigene.map((t2) => t2.id), termine: [...eigene, ...fremde] };
    ui.merken = gemerkt.telefon ? { telefon: gemerkt.telefon, name: gemerkt.name } : null;
    live.kontakt = s3;
    live.schirm = null;
    ui.rolle = "kunde";
    document.title = `Termin bei ${s3.name}`;
    document.querySelector("meta[name=apple-mobile-web-app-title]").content = s3.name;
  }
  async function weiter() {
    live.meldung = "";
    if (SLUG) return buchungLaden();
    live.konto = await api.wer();
    if (!live.konto) {
      live.schirm = "anmelden";
      return;
    }
    live.ich = (await api.lesen("mitglieder", "user_id, salon_id, rolle, friseur_id, gesperrt", ["erstellt"])).find((m8) => m8.user_id === live.konto.id) || null;
    if (live.ich?.gesperrt) {
      live.schirm = "gesperrt";
      return;
    }
    if (live.ich) {
      await salonLaden();
      ui.rolle = "friseur";
      seitenNachRolle();
      live.schirm = live.salon.eingerichtet ? null : "einrichten";
      return;
    }
    live.anfrage = (await api.lesen("anfragen", "id, name, status", ["erstellt"]))[0] || null;
    live.schirm = live.anfrage?.status === "offen" ? "warten" : "wahl";
  }
  const feld = (id, name2, art, extra = "") => `<label for="${id}">${name2}</label><input id="${id}" name="${id}" type="${art}" ${extra}>`;
  const schirmRahmen = (titel, inhalt) => `<header><div class="marke"><h1>${titel}</h1></div>${live.konto && live.schirm !== "passwort" ? '<button data-a="abmelden">Abmelden</button>' : ""}</header>${live.meldung ? `<div class="card" role="status">${esc(live.meldung)}</div>` : ""}${ui.fehler ? `<div class="test" role="alert">${esc(ui.fehler)}</div>` : ""}${inhalt}`;
  const SCHIRME = {
    laden: () => schirmRahmen("Kammklar", '<p class="leise">Einen Moment bitte.</p>'),
    stoerung: () => schirmRahmen("Kammklar", '<div class="card">Die Seite konnte nicht geladen werden.</div><button class="haupt breit" data-a="nochmal">Nochmal versuchen</button>'),
    keinSalon: () => schirmRahmen("Termin buchen", '<div class="card">Diesen Salon gibt es nicht oder er ist noch nicht eingerichtet. Bitte scanne den QR-Code im Salon noch einmal.</div>'),
    anmelden: () => schirmRahmen("Kammklar", `<h2>Anmelden</h2><form class="card" data-f="anmelden">${feld("email", "E-Mail", "email", 'required autocomplete="email"')}${feld("passwort", "Passwort", "password", 'required autocomplete="current-password"')}<button class="haupt breit">Anmelden</button></form>
    <button class="breit" data-a="schirm" data-v="registrieren">Neues Konto anlegen</button><button class="breit" data-a="schirm" data-v="vergessen">Passwort vergessen</button>`),
    registrieren: () => schirmRahmen("Neues Konto", `<form class="card" data-f="registrieren">${feld("email", "E-Mail", "email", 'required autocomplete="email"')}${feld("passwort", "Passwort (mindestens 8 Zeichen)", "password", 'required minlength="8" autocomplete="new-password"')}<button class="haupt breit">Konto anlegen</button></form>
    <button class="breit" data-a="schirm" data-v="anmelden">Ich habe schon ein Konto</button>`),
    vergessen: () => schirmRahmen("Passwort vergessen", `<form class="card" data-f="vergessen">${feld("email", "E-Mail", "email", 'required autocomplete="email"')}<button class="haupt breit">Link zuschicken</button></form><button class="breit" data-a="schirm" data-v="anmelden">Zur\xFCck</button>`),
    passwort: () => schirmRahmen("Neues Passwort", `<form class="card" data-f="passwortNeu">${feld("passwort", "Neues Passwort (mindestens 8 Zeichen)", "password", 'required minlength="8" autocomplete="new-password"')}<button class="haupt breit">Speichern</button></form>`),
    wahl: () => schirmRahmen("Willkommen", `${live.anfrage?.status === "abgelehnt" ? '<div class="test">Deine letzte Anfrage wurde abgelehnt. Frag am besten kurz im Salon nach.</div>' : ""}
    <button class="karte" data-a="schirm" data-v="salonNeu"><strong>Ich bin Chef</strong><span class="leise">Neuen Salon anlegen</span></button>
    <button class="karte" data-a="schirm" data-v="suchen"><strong>Ich bin Mitarbeiter</strong><span class="leise">Meinen Salon suchen und Anfrage schicken</span></button>`),
    salonNeu: () => schirmRahmen("Salon einrichten", `${fortschritt(1)}<form class="card" data-f="salonNeu"><h2>Wie hei\xDFt dein Salon?</h2>${feld("salonname", "Name des Salons", "text", 'required minlength="2" maxlength="80"')}<button class="haupt breit">Weiter</button></form><button class="breit" data-a="schirm" data-v="wahl">Zur\xFCck</button>`),
    suchen: () => schirmRahmen("Salon suchen", `<form class="card" data-f="suchen">${feld("suche", "Name oder Ort des Salons", "search", `required minlength="2" value="${esc(live.suche)}"`)}<button class="haupt breit">Suchen</button></form>
    ${live.treffer ? live.treffer.map((s3) => `<button class="karte" data-a="salonWahl" data-v="${s3.id}"><strong>${esc(s3.name)}</strong><span class="leise">${esc(s3.adresse) || "ohne Adresse"}</span></button>${live.gewaehlt === s3.id ? `<form class="card" data-f="anfrage">${feld("name", "Dein Name, so wie dein Chef dich kennt", "text", 'required minlength="2" maxlength="60" autocomplete="name"')}<button class="haupt breit">Anfrage schicken</button></form>` : ""}`).join("") || '<p class="leise">Kein Salon gefunden. Pr\xFCfe die Schreibweise oder frag deinen Chef, ob er schon angemeldet ist.</p>' : ""}
    <button class="breit" data-a="schirm" data-v="wahl">Zur\xFCck</button>`),
    warten: () => schirmRahmen("Anfrage geschickt", '<div class="card">Dein Chef muss dich noch annehmen. Danach siehst du hier deinen Kalender.</div><button class="haupt breit" data-a="nochmal">Nachsehen</button><button class="breit" data-a="zurueckziehen">Anfrage zur\xFCckziehen</button>'),
    gesperrt: () => schirmRahmen("Kein Zugang", '<div class="card">Dein Zugang ist gesperrt. Bitte sprich mit deinem Chef.</div>'),
    einrichten: () => {
      const n3 = db.einstellungen.schritt;
      return schirmRahmen("Salon einrichten", `${fortschritt(n3)}<div class="card">${SCHRITTE[n3 - 1]()}</div><div class="reihe">${n3 > 1 ? '<button class="flex" data-a="schritt" data-v="-1">Zur\xFCck</button>' : ""}<button class="haupt flex" data-a="schritt" data-v="1">${n3 === 7 ? "Fertig" : "Weiter"}</button></div>`);
    }
  };
  const fortschritt = (n3) => `<p class="leise">Schritt ${n3} von 8</p><div class="balken" aria-hidden="true"><i style="width:${n3 / 8 * 100}%"></i></div>`;
  const TAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"], WOCHE = [1, 2, 3, 4, 5, 6, 0];
  const offeneTage = () => WOCHE.filter((i2) => db.einstellungen.oeffnung[i2]);
  const gleicheZeiten = () => new Set(offeneTage().map((i2) => db.einstellungen.oeffnung[i2].join())).size < 2;
  function zeitWahl(aktion, wert, tag, name2, ab = 0) {
    const zeiten = /* @__PURE__ */ new Set([wert]);
    for (let m8 = 300; m8 <= 1410; m8 += 30) if (m8 > ab) zeiten.add(m8);
    return `<select class="flex" data-c="${aktion}" data-v="${tag}" aria-label="${name2}">${[...zeiten].sort((a2, b4) => a2 - b4).map((m8) => `<option value="${m8}" ${m8 === wert ? "selected" : ""}>${zeit(m8)}</option>`).join("")}</select>`;
  }
  const zeitPaar = (o4, tag, name2) => `<div class="reihe zeitpaar">${zeitWahl("zeitVon", o4[0], tag, `${name2} von`)}<span>bis</span>${zeitWahl("zeitBis", o4[1], tag, `${name2} bis`, o4[0])}</div>`;
  function oeffnungsFelder() {
    const o4 = db.einstellungen.oeffnung, offen = offeneTage(), einzeln = live.einzeln || !gleicheZeiten();
    return `<label>Tippe auf die Tage, an denen du offen hast</label><div class="wochenwahl">${WOCHE.map((i2) => `<button type="button" class="${o4[i2] ? "an" : ""}" data-a="tagUmschalten" data-v="${i2}" aria-pressed="${!!o4[i2]}" aria-label="${TAGE[i2]}">${TAGE[i2].slice(0, 2)}</button>`).join("")}</div>
  ${!offen.length ? '<p class="leise">Noch kein Tag offen.</p>' : einzeln ? `${offen.map((i2) => `<div class="tagzeile"><span>${TAGE[i2]}</span>${zeitPaar(o4[i2], i2, TAGE[i2])}</div>`).join("")}<button type="button" class="breit" data-a="alleGleich">\xDCberall die Zeit von ${TAGE[offen[0]]} nehmen</button>` : `<label>Uhrzeit f\xFCr alle offenen Tage</label>${zeitPaar(o4[offen[0]], "alle", "Alle Tage")}${offen.length > 1 ? '<button type="button" class="breit" data-a="einzelneZeiten">Ein Tag hat andere Zeiten</button>' : ""}`}`;
  }
  function zeitSetzen(el, stelle) {
    const o4 = db.einstellungen.oeffnung, wert = Number(el.value);
    for (const i2 of el.dataset.v === "alle" ? offeneTage() : [Number(el.dataset.v)]) {
      const neu = [...o4[i2]];
      neu[stelle] = wert;
      if (neu[0] >= neu[1]) neu[1] = Math.min(1440, neu[0] + 60);
      o4[i2] = neu;
    }
  }
  const SCHRITTE = [
    () => `<h2>Wie hei\xDFt dein Salon?</h2><label for="sn">Name des Salons</label><input id="sn" data-c="salon" maxlength="80" value="${esc(db.einstellungen.salon)}">`,
    () => `<h2>Wo finden dich deine Kunden?</h2><label for="sa">Stra\xDFe, Hausnummer und Ort</label><input id="sa" data-c="salonAdresse" maxlength="200" autocomplete="street-address" value="${esc(live.salon.adresse)}"><label for="st">Telefon</label><input id="st" type="tel" data-c="salonTelefon" maxlength="40" value="${esc(live.salon.telefon)}">`,
    () => `<h2>Wann hast du ge\xF6ffnet?</h2>${oeffnungsFelder()}`,
    () => `<h2>Wer schneidet bei dir?</h2><p class="leise">Jeder bekommt einen eigenen Kalender. Trag dich selbst auch ein, wenn du schneidest.</p>${db.einstellungen.friseure.map((f3, i2) => `<label>Friseur ${i2 + 1}</label><div class="reihe"><input class="flex" data-c="fname" data-v="${f3.id}" maxlength="60" value="${esc(f3.name)}" aria-label="Name von Friseur ${i2 + 1}">${db.einstellungen.friseure.length > 1 ? `<button data-a="friseurWeg" data-v="${f3.id}" aria-label="${esc(f3.name)} entfernen">\u2715</button>` : ""}</div>`).join("")}<button class="breit" data-a="friseurNeu">+ Friseur hinzuf\xFCgen</button>`,
    () => `<h2>Was bietest du an?</h2><p class="leise">Kunden w\xE4hlen das beim Buchen aus. Die Dauer gilt bei kurzen Haaren.</p>${leistungsFelder()}`,
    () => `<h2>Was kostet ein Besuch?</h2><p class="leise">Preis von und bis, inklusive Mehrwertsteuer.</p>${db.einstellungen.friseure.map((f3) => `<label>${esc(f3.name)}</label><div class="reihe"><input class="flex" type="number" min="0" data-c="preisVon" data-v="${f3.id}" value="${f3.von}" aria-label="Preis von"><span>bis</span><input class="flex" type="number" min="0" data-c="preisBis" data-v="${f3.id}" value="${f3.bis}" aria-label="Preis bis"><span>\u20AC</span></div>`).join("")}`,
    () => `<h2>Willst du eine Anzahlung?</h2><p class="leise">Kunden zahlen dann beim Buchen einen kleinen Betrag. Das sch\xFCtzt vor leeren Terminen. Die Zahlung ist noch nicht angeschlossen. Bis dahin buchen Kunden ohne Anzahlung.</p><div class="reihe">${[["nein", "Nein"], ["ja", "Ja"]].map(([v5, n3]) => `<button class="flex ${v5 === "ja" === db.einstellungen.anzahlungGewuenscht ? "an" : ""}" data-a="anzahlungWahl" data-v="${v5}" aria-pressed="${v5 === "ja" === db.einstellungen.anzahlungGewuenscht}">${n3}</button>`).join("")}</div>${db.einstellungen.anzahlungGewuenscht ? `<label for="ae">Betrag in Euro</label><input id="ae" type="number" min="1" max="100" data-c="euro" value="${db.einstellungen.anzahlungEuro}">` : ""}`
  ];
  function leistungsFelder() {
    return `${db.einstellungen.leistungen.map((l3) => `<div class="leistung"><input data-c="lName" data-v="${l3.id}" maxlength="60" value="${esc(l3.name)}" aria-label="Name der Leistung"><input type="number" min="5" max="240" step="5" data-c="dauer" data-v="${l3.id}" value="${l3.dauer}" aria-label="Minuten f\xFCr ${esc(l3.name)}"><span class="leise">Min.</span><button type="button" data-a="leistungWeg" data-v="${l3.id}" aria-label="${esc(l3.name)} entfernen" ${db.einstellungen.leistungen.length < 2 ? "disabled" : ""}>\u2715</button></div>`).join("")}<button type="button" class="breit" data-a="leistungNeu">+ Leistung hinzuf\xFCgen</button>`;
  }
  const tagText = (d5) => d5.split("-").reverse().join(".");
  function friseurZeiten(f3) {
    return `<label>Pause</label>${f3.pause ? `<div class="reihe zeitpaar">${zeitWahl("pauseVon", f3.pause[0], f3.id, "Pause von")}<span>bis</span>${zeitWahl("pauseBis", f3.pause[1], f3.id, "Pause bis", f3.pause[0])}<button type="button" data-a="pauseWeg" data-v="${f3.id}" aria-label="Pause entfernen">\u2715</button></div>` : `<button type="button" class="breit" data-a="pauseNeu" data-v="${f3.id}">+ Pause eintragen</button>`}
  <label>Urlaub</label>${f3.urlaub.map((u4, i2) => `<div class="reihe"><span class="flex">${tagText(u4[0])}${u4[1] === u4[0] ? "" : ` bis ${tagText(u4[1])}`}</span><button type="button" data-a="urlaubWeg" data-v="${f3.id}|${i2}" aria-label="Urlaub entfernen">\u2715</button></div>`).join("")}
  ${live.urlaub === f3.id ? `<form data-f="urlaub"><input type="hidden" name="friseur" value="${f3.id}"><label>Erster Tag</label><input type="date" name="von" required min="${iso(/* @__PURE__ */ new Date())}"><label>Letzter Tag</label><input type="date" name="bis" required min="${iso(/* @__PURE__ */ new Date())}"><button class="haupt breit">Urlaub speichern</button></form>` : `<button type="button" class="breit" data-a="urlaubNeu" data-v="${f3.id}">+ Urlaub eintragen</button>`}`;
  }
  function schrittPruefen(n3) {
    const e = db.einstellungen;
    if (n3 === 1 && e.salon.trim().length < 2) throw new Error("Bitte einen Salonnamen eingeben");
    if (n3 === 2 && live.salon.adresse.trim().length < 5) throw new Error("Bitte die Adresse eingeben, damit Kunden und Mitarbeiter dich finden");
    if (n3 === 3) {
      const offen = Object.values(e.oeffnung).filter(Boolean);
      if (!offen.length) throw new Error("Bitte mindestens einen Tag \xF6ffnen");
      if (offen.some(([a2, b4]) => a2 >= b4)) throw new Error("Das Ende muss nach dem Anfang liegen");
    }
  }
  const freieKalender = () => {
    const weg = new Set(live.team.filter((m8) => m8.rolle === "mitarbeiter" && !m8.gesperrt).map((m8) => m8.friseur_id));
    return db.einstellungen.friseure.filter((f3) => !weg.has(f3.id));
  };
  function teamSeite() {
    const leute = live.team.filter((m8) => m8.rolle === "mitarbeiter");
    return `<h2>Anfragen</h2>${live.anfragen.map((a2) => `<div class="card"><strong>${esc(a2.name)}</strong> m\xF6chte in dein Team.
    ${live.zuordnen === a2.id ? `<label>Welcher Kalender geh\xF6rt zu ${esc(a2.name)}?</label>${freieKalender().map((f3) => `<button class="breit" data-a="annehmen" data-v="${a2.id}|${f3.id}">${esc(f3.name)}</button>`).join("")}<button class="breit" data-a="annehmen" data-v="${a2.id}|">+ Neuer Kalender f\xFCr ${esc(a2.name)}</button><button class="breit" data-a="zuordnen" data-v="">Abbrechen</button>` : `<div class="reihe" style="margin-top:10px"><button class="haupt flex" data-a="zuordnen" data-v="${a2.id}">Annehmen</button><button class="flex" data-a="ablehnen" data-v="${a2.id}">Ablehnen</button></div>`}</div>`).join("") || '<p class="leise">Keine offenen Anfragen.</p>'}
  <h2>Mitarbeiter</h2>${leute.map((m8) => `<div class="card"><div class="zeile"><strong>${esc(m8.name)}</strong><span class="leise">${m8.gesperrt ? "gesperrt" : `Kalender: ${esc(friseur(m8.friseur_id)?.name || "entfernt")}`}</span></div><div class="reihe" style="margin-top:10px"><button class="flex" data-a="sperren" data-v="${m8.user_id}">${m8.gesperrt ? "Wieder freigeben" : "Sperren"}</button><button class="flex" data-a="mitgliedWeg" data-v="${m8.user_id}">${live.weg === m8.user_id ? "Wirklich entfernen?" : "Entfernen"}</button></div></div>`).join("") || '<p class="leise">Noch keine Mitarbeiterkonten.</p>'}
  <h2>So kommt jemand dazu</h2><div class="card">Dein Mitarbeiter legt ein Konto an, w\xE4hlt \u201EIch bin Mitarbeiter\u201C und sucht \u201E${esc(db.einstellungen.salon)}\u201C. Seine Anfrage erscheint dann hier. Er sieht nur seinen eigenen Kalender und dessen Kunden.</div>`;
  }
  const bekannte = (name2) => {
    const n3 = String(name2 || "").trim().toLowerCase();
    return n3 ? db.kunden.filter((k5) => k5.name.toLowerCase() === n3) : [];
  };
  const auswahl = (werte, wert, text) => [.../* @__PURE__ */ new Set([...werte, wert])].sort((a2, b4) => a2 - b4).map((w7) => `<option value="${w7}" ${w7 === wert ? "selected" : ""}>${text(w7)}</option>`).join("");
  function kurzEintragen() {
    const e = db.einstellungen, x7 = ui.eintrag, offen = oeffnungAm(ui.tag) || [600, 1080], wuensche = x7.wuensche || [];
    const zeiten = [];
    for (let m8 = offen[0]; m8 < offen[1]; m8 += 15) zeiten.push(m8);
    if (!x7.start) x7.start = zeit(zeiten.find((m8) => zeitpunkt(ui.tag, m8) > /* @__PURE__ */ new Date() && istFrei(ui.tag, m8, 30, db.termine, e, offenerFriseur().id)) ?? offen[0]);
    x7.dauer = Number(x7.dauer) || 30;
    return `<form class="card" data-f="eintragen"><strong>Kalender von ${esc(offenerFriseur().name)}</strong>
  <label for="en">Name</label><input id="en" name="name" required maxlength="80" list="kundenliste" autocomplete="off" data-c="eName" value="${esc(x7.name)}"><datalist id="kundenliste">${[...new Set(db.kunden.map((k5) => k5.name))].map((n3) => `<option value="${esc(n3)}"></option>`).join("")}</datalist>
  <label class="haken" id="bekannt" ${bekannte(x7.name).length === 1 ? "" : "hidden"}><input type="checkbox" name="anderer" data-c="eAnderer" ${x7.anderer ? "checked" : ""}>Ist ein neuer Kunde mit gleichem Namen</label>
  <div class="reihe"><div class="flex"><label for="ed">Tag</label><input id="ed" type="date" required data-c="tag" value="${ui.tag}"></div><div class="flex"><label for="es">Uhrzeit</label><select id="es" name="start" data-c="eStart">${auswahl(zeiten, minuten(x7.start), zeit).replace(/value="(\d+)"/g, (_3, m8) => `value="${zeit(Number(m8))}"`)}</select></div></div>
  <label for="el">Wie lange?</label><select id="el" name="dauer" data-c="eDauer">${auswahl([15, 30, 45, 60, 75, 90, 120, 150, 180, 240], x7.dauer, (m8) => `${m8} Minuten`)}</select>
  ${x7.mehr ? `<label for="et">Handynummer (freiwillig, f\xFCr die SMS-Erinnerung)</label><input id="et" name="telefon" type="tel" maxlength="40" data-c="eTel" value="${esc(x7.telefon)}">
  <label>Leistung (freiwillig)</label><div class="chips">${e.leistungen.map((o4) => `<button type="button" data-a="eWunschWahl" data-v="${o4.id}" class="${wuensche.includes(o4.id) ? "an" : ""}" aria-pressed="${wuensche.includes(o4.id)}">${esc(o4.name)}</button>`).join("")}</div>
  <label for="eh">Aktuelle Frisur (freiwillig)</label><select id="eh" name="haar" data-c="eHaar"><option value="">Keine Angabe</option>${e.haarlaengen.map((o4) => `<option value="${o4.id}" ${o4.id === x7.haar ? "selected" : ""}>${esc(o4.name)}</option>`).join("")}</select>` : '<button type="button" class="breit" data-a="eMehr">Mehr angeben (freiwillig)</button>'}
  <button class="haupt breit">Eintragen</button></form>`;
  }
  const einfuehrung = () => '<div class="card"><strong>Einf\xFChrungsvideo</strong><p class="leise">Hier kommt das Video hin, sobald die App fertig ist.</p></div>';
  const kontoSeite = () => `<h2>Aussehen</h2><div class="card"><div class="reihe">${Object.entries(AUSSEHEN).map(([k5, n3]) => `<button class="flex ${db.einstellungen.aussehen === k5 ? "an" : ""}" data-a="aussehen" data-v="${k5}" aria-pressed="${db.einstellungen.aussehen === k5}">${n3}</button>`).join("")}</div></div>
  <h2>Konto</h2><div class="card"><p>${esc(live.konto.email)}</p><form data-f="passwortNeu">${feld("passwort", "Neues Passwort (mindestens 8 Zeichen)", "password", 'required minlength="8" autocomplete="new-password"')}<button class="breit">Passwort \xE4ndern</button></form><button class="breit" data-a="abmelden">Abmelden</button></div>`;
  function qrLive(fertig = false) {
    const url = buchungsLink(live.salon.slug), q3 = qrcode(0, "M");
    q3.addData(url);
    q3.make();
    return `${fertig ? `${fortschritt(8)}<h2 class="mitte">Dein Salon ist bereit</h2>` : ""}<section class="aushang" aria-label="QR-Code zum Zeigen">
    <strong>${esc(db.einstellungen.salon)}</strong><p>Termin online buchen</p>
    <div class="qr" id="qr">${q3.createSvgTag({ cellSize: 4, margin: 0, scalable: true })}</div>
    <p>Mit der Handykamera scannen</p>${live.salon.adresse ? `<small>${esc(live.salon.adresse)}</small>` : ""}</section>
  ${fertig ? '<button class="haupt breit" data-a="loslegen">Start</button>' : VORSCHAU ? "" : '<button class="breit" data-a="qrLaden">QR-Code zum Drucken laden</button>'}`;
  }
  const homebildschirm = () => '<div class="card"><p>So legen deine Kunden die Buchungsseite auf ihr Handy.</p><strong>iPhone</strong><p>Seite in Safari \xF6ffnen, auf Teilen tippen, dann \u201EZum Home-Bildschirm\u201C.</p><strong>Android</strong><p>Seite in Chrome \xF6ffnen, auf das Men\xFC tippen, dann \u201EZum Startbildschirm hinzuf\xFCgen\u201C.</p></div>';
  function seitenNachRolle() {
    for (const k5 of Object.keys(FRISEUR_SEITEN)) delete FRISEUR_SEITEN[k5];
    Object.assign(FRISEUR_SEITEN, { kalender: ["Start", startSeite], termine: ["Termine", termineSeite], kunden: ["Kunden", kundenListe] });
    if (istChef()) Object.assign(FRISEUR_SEITEN, { team: ["Team", teamSeite], einstellungen: ["Einstellungen", einstellungen], qr: ["QR-Code", () => live.frischFertig ? qrLive(true) : qrLive()], homebildschirm: ["Homebildschirm", homebildschirm] });
    Object.assign(FRISEUR_SEITEN, { ...VORSCHAU ? {} : { einfuehrung: ["Einf\xFChrung", einfuehrung] }, konto: ["Konto", kontoSeite] });
  }
  const menueUnten = (istFriseur) => istFriseur ? istChef() ? '<button class="punkt wechsel" data-a="kundenVorschau">Was meine Kunden sehen</button>' : "" : live.ich ? '<button class="punkt wechsel" data-a="vorschauZurueck">Zur\xFCck zum Salon</button>' : "";
  const menueName = (k5, name2) => k5 === "team" && live.anfragen.length ? `${name2} (${live.anfragen.length} neu)` : name2;
  function liveSchirm() {
    document.documentElement.dataset.aussehen = db?.einstellungen.aussehen || aussehenLesen();
    if (!live.schirm) return false;
    $5("#app").innerHTML = SCHIRME[live.schirm]();
    return true;
  }
  function salonKontakt() {
    const s3 = live.kontakt;
    return s3 ? `<p class="leise mitte">${esc(s3.adresse)}${s3.telefon ? `<br><a href="tel:${esc(s3.telefon.replace(/[^\d+]/g, ""))}">${esc(s3.telefon)}</a>` : ""}</p>` : "";
  }
  document.addEventListener("input", (ev) => {
    if (ev.target.id === "en") aendern.eName(ev.target);
  });
  const neuLaden = async () => {
    await schlange;
    await salonLaden();
  };
  Object.assign(klick, {
    schirm: (v5) => {
      live.schirm = v5;
      live.meldung = "";
      live.treffer = null;
      live.gewaehlt = null;
    },
    nochmal: weiter,
    abmelden: async () => {
      await schlange;
      await api.abmelden();
      live.stand = null;
      live.ich = null;
      live.konto = null;
      db = null;
      ui.tag = iso(/* @__PURE__ */ new Date());
      ui.tab = "kalender";
      ui.menue = false;
      await weiter();
    },
    aussehen: (v5) => {
      db.einstellungen.aussehen = v5;
      try {
        localStorage.setItem(AUSSEHEN_SPEICHER, v5);
      } catch {
      }
    },
    salonWahl: (v5) => {
      live.gewaehlt = v5;
    },
    zurueckziehen: async () => {
      await api.loeschen("anfragen", { id: live.anfrage.id });
      await weiter();
    },
    schritt: (v5) => {
      const e = db.einstellungen, vor = Number(v5) > 0;
      if (vor) schrittPruefen(e.schritt);
      e.schritt += Number(v5);
      if (e.schritt === 8) {
        live.salon.eingerichtet = true;
        live.schirm = null;
        ui.tab = "qr";
        live.frischFertig = true;
      }
      scrollTo(0, 0);
    },
    loslegen: () => {
      live.frischFertig = false;
      ui.tab = "kalender";
      scrollTo(0, 0);
    },
    tab: (v5) => {
      live.frischFertig = false;
      live.zuordnen = null;
      live.weg = null;
      ui.tab = v5;
      ui.menue = false;
      ui.detail = null;
      ui.kundeOffen = null;
      ui.neu = false;
      scrollTo(0, 0);
    },
    anzahlungWahl: (v5) => {
      db.einstellungen.anzahlungGewuenscht = v5 === "ja";
    },
    friseurNeu: () => {
      const e = db.einstellungen, l3 = e.friseure.at(-1);
      e.friseure.push({ id: neueUuid(), name: `Friseur ${e.friseure.length + 1}`, von: l3.von, bis: l3.bis, pause: null, urlaub: [] });
    },
    zuordnen: (v5) => {
      live.zuordnen = v5 || null;
    },
    annehmen: async (v5) => {
      const [a2, f3] = v5.split("|");
      await api.rpc("anfrage_annehmen", { p_anfrage: a2, p_friseur: f3 || null });
      live.zuordnen = null;
      await neuLaden();
    },
    ablehnen: async (v5) => {
      await api.rpc("anfrage_ablehnen", { p_anfrage: v5 });
      await neuLaden();
    },
    sperren: async (v5) => {
      const m8 = live.team.find((x7) => x7.user_id === v5);
      try {
        await api.aendern("mitglieder", { user_id: v5 }, { gesperrt: !m8.gesperrt });
      } catch (err2) {
        throw err2.code === "23505" ? new Error("Sein Kalender geh\xF6rt inzwischen einem anderen Mitarbeiter.") : err2;
      }
      await neuLaden();
    },
    mitgliedWeg: async (v5) => {
      if (live.weg !== v5) {
        live.weg = v5;
        return;
      }
      live.weg = null;
      await api.loeschen("mitglieder", { user_id: v5 });
      await neuLaden();
    },
    qrLaden: () => {
      const svg = $5("#qr svg").outerHTML, a2 = document.createElement("a");
      a2.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
      a2.download = `qr-${live.salon.slug}.svg`;
      a2.click();
    },
    tagUmschalten: (v5) => {
      const o4 = db.einstellungen.oeffnung, vorbild = o4[offeneTage()[0]] || [600, 1080];
      o4[v5] = o4[v5] ? null : [...vorbild];
    },
    leistungNeu: () => {
      db.einstellungen.leistungen.push({ id: neueUuid(), name: "Neue Leistung", dauer: 30, ohneHaar: false });
    },
    leistungWeg: (v5) => {
      const e = db.einstellungen, l3 = e.leistungen.find((x7) => x7.id === v5);
      e.leistungen = e.leistungen.filter((x7) => x7 !== l3);
      e.alteLeistungen = [...e.alteLeistungen, l3].slice(-200);
    },
    pauseNeu: (v5) => {
      friseur(v5).pause = [780, 810];
    },
    pauseWeg: (v5) => {
      friseur(v5).pause = null;
    },
    urlaubNeu: (v5) => {
      live.urlaub = v5;
    },
    urlaubWeg: (v5) => {
      const [f3, i2] = v5.split("|");
      friseur(f3).urlaub = friseur(f3).urlaub.filter((_3, n3) => n3 !== Number(i2));
    },
    eMehr: () => {
      ui.eintrag.mehr = true;
    },
    // Die Leistung schlägt eine Dauer vor, überschreibt aber keine selbst gewählte.
    eWunschWahl: (v5) => {
      const x7 = ui.eintrag;
      x7.wuensche = wunschUmschalten(x7.wuensche || [], v5);
      if (!x7.dauerFest && x7.wuensche.length) x7.dauer = schaetzen(x7.wuensche, x7.haar || "kurz");
    },
    einzelneZeiten: () => {
      live.einzeln = true;
    },
    alleGleich: () => {
      const o4 = db.einstellungen.oeffnung, t2 = offeneTage();
      for (const i2 of t2) o4[i2] = [...o4[t2[0]]];
      live.einzeln = false;
    },
    kundenVorschau: async () => {
      await schlange;
      ui.menue = false;
      live.frischFertig = false;
      SLUG = live.salon.slug;
      ui.tag = iso(/* @__PURE__ */ new Date());
      ui.seite = "buchen";
      await buchungLaden();
      scrollTo(0, 0);
    },
    vorschauZurueck: async () => {
      SLUG = null;
      ui.menue = false;
      ui.tag = iso(/* @__PURE__ */ new Date());
      ui.blatt = null;
      ui.fertig = null;
      await weiter();
      scrollTo(0, 0);
    },
    meinAb: async (v5) => {
      await api.rpc("termin_absagen", { p_geheim: v5 });
      ui.fertig = null;
      await buchungLaden();
    }
  });
  const friseurWegDemo = klick.friseurWeg;
  klick.friseurWeg = (v5) => {
    if (live.team.some((m8) => m8.friseur_id === v5 && m8.rolle === "mitarbeiter" && !m8.gesperrt)) throw new Error("Zu diesem Kalender geh\xF6rt ein Mitarbeiterkonto. Bitte zuerst unter Team entfernen.");
    return friseurWegDemo(v5);
  };
  Object.assign(aendern, {
    eName: (el) => {
      if (ui.eintrag.name === el.value) return;
      ui.eintrag.name = el.value;
      ui.eintrag.anderer = false;
      const b4 = $5("#bekannt");
      b4.hidden = bekannte(el.value).length !== 1;
      b4.querySelector("input").checked = false;
    },
    eAnderer: (el) => {
      ui.eintrag.anderer = el.checked;
    },
    eDauer: (el) => {
      ui.eintrag.dauer = Number(el.value);
      ui.eintrag.dauerFest = true;
    },
    eHaar: (el) => {
      const x7 = ui.eintrag;
      x7.haar = el.value;
      if (!x7.dauerFest && x7.wuensche?.length) x7.dauer = schaetzen(x7.wuensche, x7.haar || "kurz");
    },
    lName: (el) => {
      const l3 = db.einstellungen.leistungen.find((x7) => x7.id === el.dataset.v);
      if (el.value.trim()) l3.name = el.value.trim();
      else el.value = l3.name;
    },
    pauseVon: (el) => {
      const p5 = friseur(el.dataset.v).pause, von = Number(el.value);
      friseur(el.dataset.v).pause = [von, Math.max(p5[1], von + 30)];
    },
    pauseBis: (el) => {
      friseur(el.dataset.v).pause = [friseur(el.dataset.v).pause[0], Number(el.value)];
    },
    zeitVon: (el) => zeitSetzen(el, 0),
    zeitBis: (el) => zeitSetzen(el, 1),
    salonAdresse: (el) => {
      live.salon.adresse = el.value.trim();
    },
    salonTelefon: (el) => {
      live.salon.telefon = el.value.trim();
    },
    salon: (el) => {
      if (el.value.trim().length >= 2) db.einstellungen.salon = el.value.trim();
      else if (live.schirm) db.einstellungen.salon = "";
      else el.value = db.einstellungen.salon;
    }
  });
  OHNE_NEUZEICHNEN.push("eAnderer", "lName", "salonAdresse", "salonTelefon");
  Object.assign(absenden, {
    urlaub: (d5) => {
      if (d5.bis < d5.von) throw new Error("Der letzte Tag muss nach dem ersten liegen");
      const f3 = friseur(d5.friseur);
      const offen = db.termine.filter((t2) => t2.friseurId === f3.id && t2.status === "gebucht" && t2.datum >= d5.von && t2.datum <= d5.bis).length;
      if (offen) throw new Error(`${f3.name} hat in dieser Zeit noch ${offen === 1 ? "einen Termin" : `${offen} Termine`}. Bitte zuerst verschieben oder absagen.`);
      f3.urlaub = [...f3.urlaub, [d5.von, d5.bis]].sort();
      live.urlaub = null;
    },
    anmelden: async (d5) => {
      await api.anmelden(d5.email.trim(), d5.passwort);
      await weiter();
    },
    registrieren: async (d5) => {
      const { bestaetigen } = await api.registrieren(d5.email.trim(), d5.passwort);
      if (bestaetigen) {
        live.schirm = "anmelden";
        live.meldung = "Fast fertig: Bitte tippe auf den Link in der E-Mail, die wir dir geschickt haben.";
      } else await weiter();
    },
    vergessen: async (d5) => {
      await api.vergessen(d5.email.trim());
      live.schirm = "anmelden";
      live.meldung = "Falls es ein Konto mit dieser E-Mail gibt, bekommst du gleich einen Link.";
    },
    passwortNeu: async (d5) => {
      await api.passwortNeu(d5.passwort);
      if (live.schirm === "passwort") await weiter();
    },
    salonNeu: async (d5) => {
      const { raster, ...std } = standardEinstellungen;
      await api.rpc("salon_anlegen", { p_name: d5.salonname, p_einstellungen: { ...std, leistungen, haarlaengen, regeln: standardRegeln.map((r3) => ({ ...r3, aktiv: r3.id !== "kurz-vorher" })), schritt: 2 } });
      await weiter();
    },
    suchen: async (d5) => {
      live.suche = d5.suche;
      live.gewaehlt = null;
      live.treffer = await api.rpc("salon_suchen", { p_text: d5.suche });
    },
    anfrage: async (d5) => {
      await api.rpc("anfrage_stellen", { p_salon: live.gewaehlt, p_name: d5.name });
      live.treffer = null;
      await weiter();
    },
    buchen: async (d5) => {
      const b4 = ui.blatt, f3 = kundenFriseur(), datum = ui.tag;
      if (!b4.haar || !b4.wuensche.length) throw new Error("Bitte Frisur und Wunsch w\xE4hlen");
      const werte = { p_friseur: f3.id, p_datum: datum, p_start: b4.start, p_dauer: b4.dauer, p_ids: b4.wuensche, p_haar: b4.haar };
      if (b4.id) await api.rpc("termin_aendern", { p_geheim: b4.id, ...werte });
      else {
        const g7 = await api.rpc("termin_buchen", { p_slug: SLUG, ...werte, p_telefon: d5.telefon, p_name: d5.name || "", p_werbung: b4.werbung });
        meineMerken({ telefon: d5.telefon, name: d5.name || "", schluessel: [...meineLesen().schluessel || [], g7].slice(-50) });
      }
      ui.blatt = null;
      ui.fertig = `${lang(datum)} um ${zeit(b4.start)} bei ${f3.name}.`;
      await buchungLaden();
    },
    kunde: (d5) => {
      const name2 = d5.name.trim(), telefon = d5.telefon.trim(), nummer = telefon.replace(/\D/g, "");
      if (!name2) throw new Error("Bitte einen Namen eingeben");
      if (telefon && nummer.length < 6) throw new Error("Bitte die Handynummer pr\xFCfen");
      const schon = nummer && db.kunden.find((x7) => x7.telefon.replace(/\D/g, "") === nummer);
      if (schon) throw new Error(`Diese Nummer geh\xF6rt schon zu ${schon.name}`);
      const k5 = { id: neueUuid(), name: name2, telefon, rhythmusWochen: 0, werbungErlaubt: false };
      artSetzen(k5, d5.art);
      db.kunden.push(k5);
      ui.kundeNeu = false;
      ui.filter = "alle";
    },
    eintragen: async (d5) => {
      const x7 = ui.eintrag, name2 = d5.name.trim(), telefon = (d5.telefon || "").trim(), gleich = bekannte(name2);
      if (!name2) throw new Error("Bitte einen Namen eingeben");
      const nummer = telefon.replace(/\D/g, "");
      if (telefon && nummer.length < 6) throw new Error("Bitte die Handynummer pr\xFCfen");
      const start2 = minuten(d5.start), dauer = Number(d5.dauer), f3 = offenerFriseur().id;
      buchen({ datum: ui.tag, start: start2, ids: [], haar: null, dauer, kundeId: "neu", friseurId: f3, vomFriseur: true }, db.termine, db.einstellungen);
      const k5 = gleich.length === 1 && !d5.anderer && (!nummer || !gleich[0].telefon || gleich[0].telefon.replace(/\D/g, "") === nummer) ? gleich[0] : null;
      if (k5 && nummer && !k5.telefon) {
        k5.telefon = telefon;
        abgleichen();
      }
      await schlange;
      await api.rpc("termin_eintragen", { p_friseur: f3, p_kunde: k5?.id || null, p_name: name2, p_telefon: telefon, p_datum: ui.tag, p_start: start2, p_dauer: dauer, p_ids: x7.wuensche || [], p_haar: d5.haar || null });
      ui.neu = false;
      ui.eintrag = {};
      await salonLaden();
    }
  });
  const ruhig = () => !live.schirm && !ui.blatt && !ui.neu && !ui.detail && !ui.kundeOffen && !ui.kundeNeu && !live.zuordnen && !live.urlaub && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  async function auffrischen() {
    if (document.hidden || !ruhig()) return;
    try {
      await schlange;
      const vorher = db;
      if (SLUG) await buchungLaden();
      else await salonLaden();
      if (ruhig() || db !== vorher) zeichnen();
    } catch {
    }
  }
  async function starten() {
    zeichnen();
    api.beiPasswortLink(() => {
      live.schirm = "passwort";
      zeichnen();
    });
    try {
      await weiter();
    } catch (err2) {
      console.error(err2);
      live.schirm = "stoerung";
    }
    zeichnen();
    setInterval(auffrischen, 6e4);
    document.addEventListener("visibilitychange", auffrischen);
  }
  starten();
}

// <stdin>
var holen = async (p5) => {
  const r3 = await fetch(p5);
  if (!r3.ok) throw new Error(p5);
  return r3;
};
try {
  const [w7, i2, d5] = await Promise.all([holen("pglite.wasm").then((r3) => r3.arrayBuffer()), holen("initdb.wasm").then((r3) => r3.arrayBuffer()), holen("pglite-daten.txt").then((r3) => r3.text()).then((t2) => new Response(new Blob([Uint8Array.from(atob(t2), (c3) => c3.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).blob())]);
  const baustein = { pgliteWasmModule: await WebAssembly.compile(w7), initdbWasmModule: await WebAssembly.compile(i2), fsBundle: d5 };
  const tabellen = "-- Nur f\xFCr Tests und Vorschau: das N\xF6tigste, was Supabase schon mitbringt.\ncreate role anon; create role authenticated; create role service_role;\ncreate schema auth;\ncreate table auth.users (id uuid primary key default gen_random_uuid(), email text unique, passwort text);\ncreate function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid', true), '')::uuid $$;\ngrant usage on schema auth, public to anon, authenticated;\n-- Friseur-App: viele Salons in einer Datenbank. Jeder Salon sieht nur seine eigenen Daten.\n-- Kunden haben kein Konto. Sie buchen \xFCber die Funktionen salon_oeffentlich und termin_*.\n\ncreate table public.salons (\n  id uuid primary key default gen_random_uuid(),\n  slug text not null unique,\n  name text not null check (char_length(btrim(name)) between 2 and 80),\n  adresse text not null default '' check (char_length(adresse) <= 200),\n  telefon text not null default '' check (char_length(telefon) <= 40),\n  einstellungen jsonb not null default '{}' check (jsonb_typeof(einstellungen) = 'object' and pg_column_size(einstellungen) < 60000),\n  eingerichtet boolean not null default false,\n  sms_limit int not null default 150, -- SMS im Monat, f\xFCr Salons nicht \xE4nderbar\n  erstellt timestamptz not null default now()\n);\n\ncreate table public.friseure (\n  id uuid primary key default gen_random_uuid(),\n  salon_id uuid not null references public.salons on delete cascade,\n  name text not null check (char_length(btrim(name)) between 1 and 60),\n  von int not null default 20 check (von between 0 and 1000),\n  bis int not null default 30 check (bis between 0 and 1000),\n  aktiv boolean not null default true,\n  pause_von int check (pause_von between 0 and 1439),\n  pause_bis int check (pause_bis between 1 and 1440),\n  urlaub jsonb not null default '[]' check (jsonb_typeof(urlaub) = 'array' and pg_column_size(urlaub) < 10000),\n  check ((pause_von is null) = (pause_bis is null) and (pause_von is null or pause_von < pause_bis)),\n  erstellt timestamptz not null default now(),\n  unique (id, salon_id)\n);\ncreate index on public.friseure (salon_id);\n\n-- Ein Konto geh\xF6rt zu genau einem Salon.\ncreate table public.mitglieder (\n  user_id uuid primary key references auth.users on delete cascade,\n  salon_id uuid not null references public.salons on delete cascade,\n  rolle text not null check (rolle in ('chef', 'mitarbeiter')),\n  friseur_id uuid,\n  name text not null default '' check (char_length(name) <= 60),\n  gesperrt boolean not null default false,\n  erstellt timestamptz not null default now(),\n  foreign key (friseur_id, salon_id) references public.friseure (id, salon_id),\n  check (rolle = 'chef' or friseur_id is not null)\n);\ncreate index on public.mitglieder (salon_id);\ncreate unique index ein_konto_je_kalender on public.mitglieder (friseur_id) where rolle = 'mitarbeiter' and not gesperrt;\n\ncreate table public.anfragen (\n  id uuid primary key default gen_random_uuid(),\n  salon_id uuid not null references public.salons on delete cascade,\n  user_id uuid not null unique references auth.users on delete cascade,\n  name text not null check (char_length(btrim(name)) between 2 and 60),\n  status text not null default 'offen' check (status in ('offen', 'abgelehnt')),\n  erstellt timestamptz not null default now()\n);\ncreate index on public.anfragen (salon_id);\n\ncreate table public.kunden (\n  id uuid primary key default gen_random_uuid(),\n  salon_id uuid not null references public.salons on delete cascade,\n  name text not null check (char_length(btrim(name)) between 1 and 80),\n  telefon text not null default '' check (char_length(telefon) <= 40),\n  nummer text generated always as (nullif(regexp_replace(telefon, '\\D', '', 'g'), '')) stored,\n  rhythmus_wochen int not null default 0 check (rhythmus_wochen between 0 and 52),\n  werbung_erlaubt boolean not null default false,\n  werbung_seit timestamptz,\n  art text not null default 'neu' check (art in ('neu', 'stamm', 'normal')),\n  angelegt_von uuid,\n  erstellt timestamptz not null default now(),\n  unique (id, salon_id),\n  constraint kunden_nummer_einmalig unique (salon_id, nummer),\n  foreign key (angelegt_von, salon_id) references public.friseure (id, salon_id)\n);\n\ncreate table public.termine (\n  id uuid primary key default gen_random_uuid(),\n  salon_id uuid not null references public.salons on delete cascade,\n  friseur_id uuid not null,\n  kunde_id uuid not null,\n  datum date not null,\n  start int not null check (start between 0 and 1439),\n  dauer int not null check (dauer between 10 and 240),\n  ids text[] not null check (cardinality(ids) <= 20),\n  haar text,\n  status text not null default 'gebucht' check (status in ('gebucht', 'erledigt', 'nicht_erschienen', 'abgesagt')),\n  geheim uuid not null unique default gen_random_uuid(),\n  erstellt timestamptz not null default now(),\n  foreign key (friseur_id, salon_id) references public.friseure (id, salon_id),\n  foreign key (kunde_id, salon_id) references public.kunden (id, salon_id) on delete cascade\n);\ncreate index on public.termine (friseur_id, datum);\ncreate index on public.termine (salon_id, datum);\ncreate index on public.termine (kunde_id);\n\ncreate table public.gesendet (\n  salon_id uuid not null references public.salons on delete cascade,\n  schluessel text not null check (char_length(schluessel) <= 200),\n  sms boolean not null default false,\n  erstellt timestamptz not null default now(),\n  primary key (salon_id, schluessel)\n);\n\n-- Wer bin ich? Gesperrte Konten bekommen \xFCberall nichts.\ncreate function public.mein_salon() returns uuid language sql stable security definer set search_path = '' as\n$$ select salon_id from public.mitglieder where user_id = (select auth.uid()) and not gesperrt $$;\ncreate function public.bin_chef() returns boolean language sql stable security definer set search_path = '' as\n$$ select exists (select 1 from public.mitglieder where user_id = (select auth.uid()) and not gesperrt and rolle = 'chef') $$;\ncreate function public.mein_friseur() returns uuid language sql stable security definer set search_path = '' as\n$$ select friseur_id from public.mitglieder where user_id = (select auth.uid()) and not gesperrt $$;\ncreate function public.sehe_kunde(k uuid) returns boolean language sql stable security definer set search_path = '' as\n$$ select exists (select 1 from public.termine t where t.kunde_id = k and t.friseur_id = public.mein_friseur()) $$;\n\n-- Zwei Termine desselben Friseurs d\xFCrfen sich nie \xFCberschneiden, auch nicht bei gleichzeitigen Buchungen.\ncreate function public.termin_pruefen() returns trigger language plpgsql security definer set search_path = '' as $$\nbegin\n  if new.status = 'abgesagt' then return new; end if;\n  perform 1 from public.friseure where id = new.friseur_id for update;\n  if exists (select 1 from public.termine t where t.friseur_id = new.friseur_id and t.datum = new.datum and t.id <> new.id\n      and t.status <> 'abgesagt' and new.start < t.start + t.dauer and t.start < new.start + new.dauer) then\n    raise exception 'Diese Zeit ist nicht frei';\n  end if;\n  return new;\nend $$;\ncreate trigger termin_pruefen before insert or update of friseur_id, datum, start, dauer, status on public.termine\n  for each row execute function public.termin_pruefen();\n\n-- Zeitpunkt der Werbeeinwilligung festhalten, als Nachweis.\ncreate function public.einwilligung_merken() returns trigger language plpgsql set search_path = '' as $$\nbegin\n  if not new.werbung_erlaubt then new.werbung_seit := null;\n  elsif tg_op = 'INSERT' or not old.werbung_erlaubt then new.werbung_seit := now();\n  else new.werbung_seit := old.werbung_seit; end if;\n  return new;\nend $$;\ncreate trigger einwilligung_merken before insert or update on public.kunden for each row execute function public.einwilligung_merken();\n\nalter table public.salons enable row level security;\nalter table public.friseure enable row level security;\nalter table public.mitglieder enable row level security;\nalter table public.anfragen enable row level security;\nalter table public.kunden enable row level security;\nalter table public.termine enable row level security;\nalter table public.gesendet enable row level security;\n\ncreate policy lesen on public.salons for select to authenticated using (id = (select public.mein_salon()));\ncreate policy aendern on public.salons for update to authenticated using (id = (select public.mein_salon()) and (select public.bin_chef())) with check (id = (select public.mein_salon()));\n\ncreate policy lesen on public.friseure for select to authenticated using (salon_id = (select public.mein_salon()));\ncreate policy anlegen on public.friseure for insert to authenticated with check (salon_id = (select public.mein_salon()) and (select public.bin_chef()));\ncreate policy aendern on public.friseure for update to authenticated using (salon_id = (select public.mein_salon()) and (select public.bin_chef())) with check (salon_id = (select public.mein_salon()));\n\ncreate policy lesen on public.mitglieder for select to authenticated using (user_id = (select auth.uid()) or (salon_id = (select public.mein_salon()) and (select public.bin_chef())));\ncreate policy aendern on public.mitglieder for update to authenticated using (salon_id = (select public.mein_salon()) and (select public.bin_chef()) and rolle = 'mitarbeiter') with check (salon_id = (select public.mein_salon()) and rolle = 'mitarbeiter');\ncreate policy entfernen on public.mitglieder for delete to authenticated using (salon_id = (select public.mein_salon()) and (select public.bin_chef()) and rolle = 'mitarbeiter');\n\ncreate policy lesen on public.anfragen for select to authenticated using (user_id = (select auth.uid()) or (salon_id = (select public.mein_salon()) and (select public.bin_chef())));\ncreate policy zurueckziehen on public.anfragen for delete to authenticated using (user_id = (select auth.uid()));\n\ncreate policy lesen on public.kunden for select to authenticated using (salon_id = (select public.mein_salon()) and ((select public.bin_chef()) or angelegt_von = (select public.mein_friseur()) or public.sehe_kunde(id)));\ncreate policy anlegen on public.kunden for insert to authenticated with check (salon_id = (select public.mein_salon()) and ((select public.bin_chef()) or angelegt_von = (select public.mein_friseur())));\ncreate policy aendern on public.kunden for update to authenticated using (salon_id = (select public.mein_salon()) and ((select public.bin_chef()) or angelegt_von = (select public.mein_friseur()) or public.sehe_kunde(id))) with check (salon_id = (select public.mein_salon()));\ncreate policy loeschen on public.kunden for delete to authenticated using (salon_id = (select public.mein_salon()) and (select public.bin_chef()));\n\ncreate policy lesen on public.termine for select to authenticated using (salon_id = (select public.mein_salon()) and ((select public.bin_chef()) or friseur_id = (select public.mein_friseur())));\ncreate policy aendern on public.termine for update to authenticated using (salon_id = (select public.mein_salon()) and ((select public.bin_chef()) or friseur_id = (select public.mein_friseur()))) with check (salon_id = (select public.mein_salon()) and ((select public.bin_chef()) or friseur_id = (select public.mein_friseur())));\n\ncreate policy lesen on public.gesendet for select to authenticated using (salon_id = (select public.mein_salon()));\ncreate policy anlegen on public.gesendet for insert to authenticated with check (salon_id = (select public.mein_salon()));\n\n-- Salon anlegen: macht das angemeldete Konto zum Chef.\ncreate function public.salon_anlegen(p_name text, p_einstellungen jsonb) returns uuid language plpgsql security definer set search_path = '' as $$\ndeclare s uuid; basis text; versuch text; n int := 1;\nbegin\n  if auth.uid() is null then raise exception 'Bitte zuerst anmelden'; end if;\n  if exists (select 1 from public.mitglieder where user_id = auth.uid()) then raise exception 'Dieses Konto geh\xF6rt schon zu einem Salon'; end if;\n  if char_length(btrim(coalesce(p_name, ''))) not between 2 and 80 then raise exception 'Bitte einen Salonnamen eingeben'; end if;\n  basis := replace(replace(replace(replace(lower(btrim(p_name)), '\xE4', 'ae'), '\xF6', 'oe'), '\xFC', 'ue'), '\xDF', 'ss');\n  basis := btrim(left(regexp_replace(basis, '[^a-z0-9]+', '-', 'g'), 40), '-');\n  if basis = '' then basis := 'salon'; end if;\n  versuch := basis;\n  loop\n    insert into public.salons (slug, name, einstellungen) values (versuch, btrim(p_name), p_einstellungen) on conflict (slug) do nothing returning id into s;\n    exit when s is not null;\n    n := n + 1; versuch := basis || '-' || n;\n  end loop;\n  insert into public.mitglieder (user_id, salon_id, rolle, name) values (auth.uid(), s, 'chef', 'Chef');\n  insert into public.friseure (salon_id, name) values (s, 'Friseur 1');\n  delete from public.anfragen where user_id = auth.uid();\n  return s;\nend $$;\n\ncreate function public.salon_suchen(p_text text) returns table (id uuid, name text, adresse text) language sql stable security definer set search_path = '' as $$\n  select s.id, s.name, s.adresse from public.salons s\n  where auth.uid() is not null and s.eingerichtet and char_length(btrim(p_text)) >= 2\n    and position(lower(btrim(p_text)) in lower(s.name || ' ' || s.adresse)) > 0\n  order by s.name limit 10 $$;\n\ncreate function public.anfrage_stellen(p_salon uuid, p_name text) returns void language plpgsql security definer set search_path = '' as $$\nbegin\n  if auth.uid() is null then raise exception 'Bitte zuerst anmelden'; end if;\n  if exists (select 1 from public.mitglieder where user_id = auth.uid()) then raise exception 'Dieses Konto geh\xF6rt schon zu einem Salon'; end if;\n  if not exists (select 1 from public.salons where id = p_salon and eingerichtet) then raise exception 'Salon nicht gefunden'; end if;\n  if char_length(btrim(coalesce(p_name, ''))) not between 2 and 60 then raise exception 'Bitte deinen Namen eingeben'; end if;\n  insert into public.anfragen (salon_id, user_id, name) values (p_salon, auth.uid(), btrim(p_name))\n    on conflict (user_id) do update set salon_id = excluded.salon_id, name = excluded.name, status = 'offen', erstellt = now();\nend $$;\n\n-- Der Chef nimmt an und ordnet dabei den Kalender zu. Ohne p_friseur entsteht ein neuer Kalender.\ncreate function public.anfrage_annehmen(p_anfrage uuid, p_friseur uuid default null) returns void language plpgsql security definer set search_path = '' as $$\ndeclare a public.anfragen; f uuid := p_friseur; s uuid := public.mein_salon();\nbegin\n  if not public.bin_chef() then raise exception 'Das darf nur der Chef'; end if;\n  select * into a from public.anfragen where id = p_anfrage and salon_id = s and status = 'offen' for update;\n  if not found then raise exception 'Diese Anfrage gibt es nicht mehr'; end if;\n  if f is null then\n    insert into public.friseure (salon_id, name) values (s, a.name) returning id into f;\n  elsif not exists (select 1 from public.friseure where id = f and salon_id = s and aktiv) then\n    raise exception 'Diesen Kalender gibt es nicht';\n  elsif exists (select 1 from public.mitglieder where friseur_id = f and rolle = 'mitarbeiter' and not gesperrt) then\n    raise exception 'Dieser Kalender geh\xF6rt schon einem Mitarbeiter';\n  end if;\n  insert into public.mitglieder (user_id, salon_id, rolle, friseur_id, name) values (a.user_id, s, 'mitarbeiter', f, a.name);\n  delete from public.anfragen where id = a.id;\nend $$;\n\ncreate function public.anfrage_ablehnen(p_anfrage uuid) returns void language plpgsql security definer set search_path = '' as $$\nbegin\n  if not public.bin_chef() then raise exception 'Das darf nur der Chef'; end if;\n  update public.anfragen set status = 'abgelehnt' where id = p_anfrage and salon_id = public.mein_salon();\nend $$;\n\n-- Pr\xFCft Kalender, \xD6ffnungszeit, freie Tage, Puffer und Vergangenheit f\xFCr Buchungen durch Kunden.\ncreate function public.zeit_pruefen(p_salon uuid, p_friseur uuid, p_datum date, p_start int, p_dauer int, p_ausser uuid) returns void language plpgsql security definer set search_path = '' as $$\ndeclare e jsonb; f public.friseure; offen jsonb; puffer int; jetzt timestamp := now() at time zone 'Europe/Berlin';\nbegin\n  select * into f from public.friseure where id = p_friseur and salon_id = p_salon and aktiv for update;\n  if not found then raise exception 'Bitte einen Friseur w\xE4hlen'; end if;\n  if p_datum is null or p_start is null or p_dauer is null or p_dauer not between 10 and 240 then raise exception 'Bitte Zeit und Dauer pr\xFCfen'; end if;\n  if p_datum + make_interval(mins => p_start) <= jetzt then raise exception 'Diese Zeit liegt in der Vergangenheit'; end if;\n  if p_datum > jetzt::date + 90 then raise exception 'Du kannst h\xF6chstens 90 Tage im Voraus buchen'; end if;\n  select einstellungen into e from public.salons where id = p_salon;\n  offen := e -> 'oeffnung' -> extract(dow from p_datum)::int::text;\n  puffer := coalesce((e ->> 'pufferMinuten')::int, 0);\n  if coalesce(jsonb_typeof(offen), 'null') <> 'array' or coalesce(e -> 'freieTage', '[]'::jsonb) ? p_datum::text then raise exception 'An diesem Tag ist geschlossen'; end if;\n  if p_start < (offen ->> 0)::int or p_start + p_dauer > (offen ->> 1)::int then raise exception 'Diese Zeit liegt au\xDFerhalb der \xD6ffnungszeiten'; end if;\n  if exists (select 1 from jsonb_array_elements(f.urlaub) u where p_datum::text between u ->> 0 and u ->> 1) then raise exception 'Dieser Friseur ist an diesem Tag nicht da'; end if;\n  if p_start < f.pause_bis and f.pause_von < p_start + p_dauer then raise exception 'Diese Zeit ist nicht frei'; end if;\n  if exists (select 1 from public.termine t where t.friseur_id = p_friseur and t.datum = p_datum and t.status <> 'abgesagt' and t.id is distinct from p_ausser\n      and p_start < t.start + t.dauer + puffer and t.start < p_start + p_dauer + puffer) then\n    raise exception 'Diese Zeit ist nicht frei';\n  end if;\nend $$;\n\ncreate function public.wunsch_pruefen(p_salon uuid, p_ids text[], p_haar text) returns void language plpgsql stable security definer set search_path = '' as $$\ndeclare e jsonb;\nbegin\n  select einstellungen into e from public.salons where id = p_salon;\n  if coalesce(cardinality(p_ids), 0) = 0 or exists (select 1 from unnest(p_ids) x where x is null or not exists (select 1 from jsonb_array_elements(e -> 'leistungen') l where l ->> 'id' = x)) then\n    raise exception 'Bitte einen Wunsch w\xE4hlen';\n  end if;\n  if p_haar is null or not exists (select 1 from jsonb_array_elements(e -> 'haarlaengen') h where h ->> 'id' = p_haar) then raise exception 'Bitte deine Frisur w\xE4hlen'; end if;\nend $$;\n\n-- Was Kunden sehen: Salon, Friseure, belegte Zeiten. Keine Namen und Nummern anderer Kunden.\ncreate function public.salon_oeffentlich(p_slug text) returns jsonb language sql stable security definer set search_path = '' as $$\n  select jsonb_build_object(\n    'name', s.name, 'adresse', s.adresse, 'telefon', s.telefon, 'einstellungen', s.einstellungen - 'regeln' - 'schritt',\n    'friseure', (select coalesce(jsonb_agg(jsonb_build_object('id', f.id, 'name', f.name, 'von', f.von, 'bis', f.bis, 'pause_von', f.pause_von, 'pause_bis', f.pause_bis, 'urlaub', f.urlaub) order by f.erstellt, f.id), '[]') from public.friseure f where f.salon_id = s.id and f.aktiv),\n    'belegt', (select coalesce(jsonb_agg(jsonb_build_object('friseur_id', t.friseur_id, 'datum', t.datum, 'start', t.start, 'dauer', t.dauer)), '[]') from public.termine t\n      where t.salon_id = s.id and t.status <> 'abgesagt' and t.datum between (now() at time zone 'Europe/Berlin')::date and (now() at time zone 'Europe/Berlin')::date + 90))\n  from public.salons s where s.slug = p_slug and s.eingerichtet $$;\n\ncreate function public.termin_buchen(p_slug text, p_friseur uuid, p_datum date, p_start int, p_dauer int, p_ids text[], p_haar text, p_telefon text, p_name text, p_werbung boolean) returns uuid language plpgsql security definer set search_path = '' as $$\ndeclare s uuid; k uuid; g uuid; nr text := regexp_replace(coalesce(p_telefon, ''), '\\D', '', 'g');\nbegin\n  select id into s from public.salons where slug = p_slug and eingerichtet;\n  if s is null then raise exception 'Salon nicht gefunden'; end if;\n  if char_length(nr) not between 6 and 20 or char_length(p_telefon) > 40 then raise exception 'Bitte eine g\xFCltige Handynummer eingeben'; end if;\n  perform public.wunsch_pruefen(s, p_ids, p_haar);\n  perform public.zeit_pruefen(s, p_friseur, p_datum, p_start, p_dauer, null);\n  insert into public.kunden (salon_id, name, telefon, werbung_erlaubt)\n    values (s, coalesce(nullif(btrim(left(p_name, 80)), ''), 'Kunde ' || right(nr, 4)), btrim(p_telefon), coalesce(p_werbung, false))\n    on conflict on constraint kunden_nummer_einmalig do update set werbung_erlaubt = public.kunden.werbung_erlaubt or excluded.werbung_erlaubt\n    returning id into k;\n  if (select count(*) from public.termine where kunde_id = k and status = 'gebucht' and datum >= (now() at time zone 'Europe/Berlin')::date) >= 3 then\n    raise exception 'Du hast schon drei offene Termine. Bitte ruf im Salon an.';\n  end if;\n  insert into public.termine (salon_id, friseur_id, kunde_id, datum, start, dauer, ids, haar) values (s, p_friseur, k, p_datum, p_start, p_dauer, p_ids, p_haar) returning geheim into g;\n  return g;\nend $$;\n\n-- Der Kunde \xE4ndert oder sagt ab. Der geheime Schl\xFCssel liegt nur auf seinem Handy.\ncreate function public.termin_aendern(p_geheim uuid, p_friseur uuid, p_datum date, p_start int, p_dauer int, p_ids text[], p_haar text) returns void language plpgsql security definer set search_path = '' as $$\ndeclare t public.termine;\nbegin\n  select * into t from public.termine where geheim = p_geheim for update;\n  if not found or t.status <> 'gebucht' or t.datum + make_interval(mins => t.start) <= now() at time zone 'Europe/Berlin' then raise exception 'Dieser Termin kann nicht mehr ge\xE4ndert werden'; end if;\n  perform public.wunsch_pruefen(t.salon_id, p_ids, p_haar);\n  perform public.zeit_pruefen(t.salon_id, p_friseur, p_datum, p_start, p_dauer, t.id);\n  update public.termine set friseur_id = p_friseur, datum = p_datum, start = p_start, dauer = p_dauer, ids = p_ids, haar = p_haar where id = t.id;\nend $$;\n\ncreate function public.termin_absagen(p_geheim uuid) returns void language plpgsql security definer set search_path = '' as $$\nbegin\n  update public.termine set status = 'abgesagt' where geheim = p_geheim and status = 'gebucht' and datum + make_interval(mins => start) > now() at time zone 'Europe/Berlin';\n  if not found then raise exception 'Dieser Termin kann nicht mehr abgesagt werden'; end if;\nend $$;\n\ncreate function public.meine_termine(p_slug text, p_geheim uuid[]) returns jsonb language sql stable security definer set search_path = '' as $$\n  select coalesce(jsonb_agg(jsonb_build_object('geheim', t.geheim, 'friseur_id', t.friseur_id, 'datum', t.datum, 'start', t.start, 'dauer', t.dauer, 'ids', t.ids, 'haar', t.haar, 'status', t.status)), '[]')\n  from public.termine t join public.salons s on s.id = t.salon_id\n  where s.slug = p_slug and t.geheim = any (p_geheim[1:50]) $$;\n\n-- Chef oder Mitarbeiter tr\xE4gt einen Termin ein. Nummer, Leistung und Frisur sind freiwillig. Bekannte Nummern werden dem vorhandenen Kunden zugeordnet.\ncreate function public.termin_eintragen(p_friseur uuid, p_kunde uuid, p_name text, p_telefon text, p_datum date, p_start int, p_dauer int, p_ids text[], p_haar text) returns uuid language plpgsql security definer set search_path = '' as $$\ndeclare s uuid := public.mein_salon(); k uuid; t uuid;\nbegin\n  if s is null then raise exception 'Kein Zugriff'; end if;\n  if not public.bin_chef() and p_friseur is distinct from public.mein_friseur() then raise exception 'Du kannst nur in deinen eigenen Kalender eintragen'; end if;\n  if not exists (select 1 from public.friseure where id = p_friseur and salon_id = s and aktiv) then raise exception 'Diesen Kalender gibt es nicht'; end if;\n  if cardinality(p_ids) > 0 then perform public.wunsch_pruefen(s, p_ids, coalesce(p_haar, (select einstellungen -> 'haarlaengen' -> 0 ->> 'id' from public.salons where id = s))); end if;\n  if p_kunde is not null then\n    select id into k from public.kunden where id = p_kunde and salon_id = s\n      and (public.bin_chef() or angelegt_von = public.mein_friseur() or public.sehe_kunde(id));\n    if k is null then raise exception 'Kunde nicht gefunden'; end if;\n  else\n    if btrim(coalesce(p_name, '')) = '' then raise exception 'Bitte einen Namen eingeben'; end if;\n    if btrim(coalesce(p_telefon, '')) <> '' and char_length(regexp_replace(p_telefon, '\\D', '', 'g')) < 6 then raise exception 'Bitte die Handynummer pr\xFCfen'; end if;\n    insert into public.kunden (salon_id, name, telefon, angelegt_von) values (s, btrim(p_name), btrim(coalesce(p_telefon, '')), p_friseur)\n      on conflict on constraint kunden_nummer_einmalig do update set telefon = public.kunden.telefon returning id into k;\n  end if;\n  insert into public.termine (salon_id, friseur_id, kunde_id, datum, start, dauer, ids, haar) values (s, p_friseur, k, p_datum, p_start, p_dauer, coalesce(p_ids, '{}'), p_haar) returning id into t;\n  return t;\nend $$;\n\n-- F\xE4llige Erinnerungen vor dem Termin. Wird nur vom Versanddienst aufgerufen, nie vom Browser.\n-- Jede Nachricht wird beim Abholen als gesendet vermerkt, damit sie nicht doppelt rausgeht. Klappt der Versand nicht,\n-- gibt der Dienst sie mit erinnerung_zurueck wieder frei.\ncreate function public.erinnerungen_holen(p_hoechstens int default 50) returns table (salon_id uuid, schluessel text, nummer text, nachricht text) language sql security definer set search_path = '' as $$\n  with regel as (\n    select s.id, s.name, s.sms_limit, r ->> 'id' as regel, left(r ->> 'text', 300) as text, make_interval(hours => (r ->> 'stunden')::int) as vorher,\n      (select count(*) from public.gesendet g where g.salon_id = s.id and g.sms and g.erstellt >= date_trunc('month', now() at time zone 'Europe/Berlin') at time zone 'Europe/Berlin') as verbraucht\n    from public.salons s cross join lateral jsonb_array_elements(case when jsonb_typeof(s.einstellungen -> 'regeln') = 'array' then s.einstellungen -> 'regeln' else '[]' end) r\n    where r ->> 'art' = 'vorher' and r ->> 'aktiv' = 'true' and coalesce(r ->> 'werbung', 'false') <> 'true' and r ->> 'stunden' ~ '^\\d{1,3}$'),\n  -- Nur deutsche Handynummern, damit niemand teure Nummern eintragen kann.\n  faellig as (\n    select t.salon_id, left(r.regel || ':' || t.id, 200) as schluessel, regexp_replace(k.nummer, '^(0049|49|0)', '49') as nummer,\n      left(left(r.name, 30) || ': ' || replace(replace(replace(case when k.name ~ '^Kunde \\d{4}$' then replace(r.text, ' {name}', '') else r.text end, '{name}', left(k.name, 30)), '{datum}', to_char(t.datum, 'DD.MM.YYYY')), '{uhrzeit}', to_char(time '00:00' + make_interval(mins => t.start), 'HH24:MI')), 300) as nachricht,\n      row_number() over (partition by t.salon_id order by t.datum, t.start) + r.verbraucht as nr, r.sms_limit\n    from public.termine t\n    join regel r on r.id = t.salon_id\n    join public.kunden k on k.id = t.kunde_id and k.nummer ~ '^(0049|49|0)1[567]\\d{8,9}$'\n    where t.status = 'gebucht' and t.datum between (now() at time zone 'Europe/Berlin')::date and (now() at time zone 'Europe/Berlin')::date + 42\n      and t.datum + make_interval(mins => t.start) > now() at time zone 'Europe/Berlin'\n      and t.datum + make_interval(mins => t.start) - r.vorher <= now() at time zone 'Europe/Berlin'\n      -- Wer erst kurz vorher bucht, braucht keine Erinnerung mehr f\xFCr den fr\xFCheren Zeitpunkt.\n      and t.erstellt at time zone 'Europe/Berlin' < t.datum + make_interval(mins => t.start) - r.vorher\n      and not exists (select 1 from public.gesendet g where g.salon_id = t.salon_id and g.schluessel = left(r.regel || ':' || t.id, 200))),\n  dran as (select * from faellig where nr <= sms_limit order by nr limit p_hoechstens),\n  vermerkt as (insert into public.gesendet (salon_id, schluessel, sms) select d.salon_id, d.schluessel, true from dran d on conflict do nothing returning gesendet.salon_id, gesendet.schluessel)\n  select d.salon_id, d.schluessel, d.nummer, d.nachricht from dran d join vermerkt v using (salon_id, schluessel) $$;\ncreate function public.erinnerung_zurueck(p_salon uuid, p_schluessel text) returns void language sql security definer set search_path = '' as\n$$ delete from public.gesendet where salon_id = p_salon and schluessel = p_schluessel $$;\n\n-- Rechte: erst alles weg, dann nur das N\xF6tige.\nrevoke all on public.salons, public.friseure, public.mitglieder, public.anfragen, public.kunden, public.termine, public.gesendet from anon, authenticated;\ngrant select, delete on public.anfragen to authenticated;\ngrant select on public.salons, public.friseure, public.mitglieder, public.kunden, public.gesendet to authenticated;\ngrant select (id, salon_id, friseur_id, kunde_id, datum, start, dauer, ids, haar, status, erstellt) on public.termine to authenticated;\ngrant update (name, adresse, telefon, einstellungen, eingerichtet) on public.salons to authenticated;\ngrant insert (id, salon_id, name, von, bis, pause_von, pause_bis, urlaub), update (name, von, bis, aktiv, pause_von, pause_bis, urlaub) on public.friseure to authenticated;\ngrant update (friseur_id, gesperrt), delete on public.mitglieder to authenticated;\ngrant insert (id, salon_id, name, telefon, rhythmus_wochen, werbung_erlaubt, art, angelegt_von), update (name, telefon, rhythmus_wochen, werbung_erlaubt, art), delete on public.kunden to authenticated;\ngrant update (friseur_id, datum, start, dauer, status) on public.termine to authenticated;\ngrant insert (salon_id, schluessel) on public.gesendet to authenticated;\n\nrevoke execute on all functions in schema public from public, anon, authenticated;\ngrant execute on function public.salon_oeffentlich, public.termin_buchen, public.termin_aendern, public.termin_absagen, public.meine_termine to anon, authenticated;\ngrant execute on function public.mein_salon, public.bin_chef, public.mein_friseur, public.sehe_kunde, public.salon_anlegen, public.salon_suchen, public.anfrage_stellen, public.anfrage_annehmen, public.anfrage_ablehnen, public.termin_eintragen to authenticated;\ngrant execute on function public.erinnerungen_holen, public.erinnerung_zurueck to service_role;\n";
  const einrichten = async (db2) => {
    if (!(await db2.query("select to_regclass('public.salons') as da")).rows[0].da) await db2.transaction((tx) => tx.exec(tabellen));
    return db2;
  };
  const allein = navigator.locks ? await new Promise((r3) => navigator.locks.request("kammklar-entwurf", { ifAvailable: true }, (l3) => {
    r3(!!l3);
    return l3 && new Promise(() => {
    });
  })) : false;
  let db, dauerhaft = allein;
  if (allein) try {
    db = await einrichten(await Ee2.create("idb://kammklar-4c91b5528f", baustein));
  } catch (e) {
    console.warn(e);
    dauerhaft = false;
  }
  db ??= await einrichten(await Ee2.create(baustein));
  app(vorschau(db, dauerhaft));
} catch (e) {
  console.error(e);
  document.querySelector("#app").textContent = "Die Vorschau konnte in diesem Browser nicht starten.";
}
