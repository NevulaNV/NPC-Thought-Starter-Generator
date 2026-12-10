//
//  SEEDED RANDOMNESS + SHAREABLE NPCs
//
//  Every roll runs on its own seed and is recorded in a small event log
//  (settings changes included). Replaying the log rebuilds the exact same
//  NPC, so the whole log can be put in a link.
//

// Small, fast seeded PRNG (mulberry32). Returns floats in [0, 1).
function mulberry32(a) {
    return function () {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}

let currentRng = Math.random;

// Use this instead of Math.random() everywhere in the generators.
function rand() {
    return currentRng();
}

function newSeed() {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0];
}

function runSeeded(seed, fn) {
    const previous = currentRng;
    currentRng = mulberry32(seed);
    try {
        fn();
    } finally {
        currentRng = previous;
    }
}

// Event log. Event shapes:
//   ["i", snapshot]          start of an NPC: which generators are on, settings, world options
//   ["g", prefix, seed]      a generator (or child generator) was rolled
//   ["s", prefix, value]     a generator setting changed
//   ["c", prefix, 0|1]       a generator was switched on/off
//   ["o", key, value]        a world option changed (rules, genre, names, connected)
let npcLog = [];
let replaying = false;
const SHARE_VERSION = "2";

function logEvent(ev) {
    if (replaying || npcLog.length === 0) return;
    npcLog.push(ev);
    afterLogChange();
}

function resetLog(snapshot) {
    npcLog = [["i", snapshot]];
}

// Compact, URL-safe link format:
//   2~<event>~<event>...[&p=<prompt>]
// Events: g.<prefix>.<seed base36> | s.<prefix>.<value> | c.<prefix>.<0|1> | o.<key>.<value>
//         i.<on prefixes, comma-separated>.<k:v,...>.<k:v,...>  (settings left at their default are omitted)
const enc = v => encodeURIComponent(String(v)).replace(/\./g, "%2E").replace(/~/g, "%7E");
const dec = v => decodeURIComponent(v);
const pairs = obj => Object.entries(obj).map(([k, v]) => enc(k) + ":" + enc(v === true ? 1 : v === false ? 0 : v)).join(",");
const unpairs = str => {
    const o = {};
    if (str) str.split(",").forEach(kv => { const [k, v] = kv.split(":"); o[dec(k)] = dec(v); });
    return o;
};

function defaultSettingFor(prefix) {
    const g = generators.find(e => e["prefix"] == prefix);
    return g && g["settings-options"] ? g["settings-options"][0]["code"] : undefined;
}
const defaultWorld = { rules: "2014", genre: "fantasy", names: "roots", connected: false };

function encodeEvent(ev) {
    switch (ev[0]) {
        case "g": return ["g", enc(ev[1]), (ev[2] >>> 0).toString(36)].join(".");
        case "s":
        case "o": return [ev[0], enc(ev[1]), enc(ev[2] === true ? 1 : ev[2] === false ? 0 : ev[2])].join(".");
        case "c": return ["c", enc(ev[1]), ev[2] ? 1 : 0].join(".");
        case "i": {
            const snap = ev[1];
            const set = {};
            for (const [k, v] of Object.entries(snap.set || {})) if (v != defaultSettingFor(k)) set[k] = v;
            const opt = {};
            for (const [k, v] of Object.entries(snap.opt || {})) if (v !== defaultWorld[k]) opt[k] = v;
            return ["i", (snap.on || []).map(enc).join(","), pairs(set), pairs(opt)].join(".");
        }
    }
    return "";
}

function decodeEvent(str) {
    const f = str.split(".");
    switch (f[0]) {
        case "g": return ["g", dec(f[1]), parseInt(f[2], 36) >>> 0];
        case "s": return ["s", dec(f[1]), dec(f[2])];
        case "c": return ["c", dec(f[1]), f[2] === "1" ? 1 : 0];
        case "o": {
            const k = dec(f[1]);
            let v = dec(f[2]);
            if (k === "connected") v = v === "1";
            return ["o", k, v];
        }
        case "i": {
            const on = f[1] ? f[1].split(",").map(dec) : [];
            // Settings not listed were at their defaults.
            const set = {};
            generators.forEach(g => { if (g["settings-options"]) set[g["prefix"]] = g["settings-options"][0]["code"]; });
            Object.assign(set, unpairs(f[2]));
            const opt = Object.assign({}, defaultWorld, unpairs(f[3]));
            opt.connected = opt.connected === true || opt.connected === "1";
            return ["i", { on, set, opt }];
        }
    }
    throw new Error("Unknown event: " + str);
}

function encodeNPC() {
    let code = SHARE_VERSION + "~" + npcLog.map(encodeEvent).join("~");
    const prompt = document.getElementById("prompt").value;
    if (prompt) code += "&p=" + encodeURIComponent(prompt);
    return code;
}

function decodeNPC(code) {
    let prompt = "";
    const amp = code.indexOf("&p=");
    if (amp >= 0) {
        prompt = decodeURIComponent(code.slice(amp + 3));
        code = code.slice(0, amp);
    }
    const parts = code.split("~");
    if (parts[0] !== SHARE_VERSION) throw new Error("Unsupported NPC link version");
    return { p: prompt, e: parts.slice(1).filter(Boolean).map(decodeEvent) };
}

function shareURL() {
    return location.href.split("#")[0] + "#npc=" + encodeNPC();
}
