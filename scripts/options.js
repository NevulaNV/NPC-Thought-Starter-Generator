//
//  WORLD OPTIONS, SAVED SETTINGS, PRESETS, HISTORY, SHARING
//

const STORAGE_SETTINGS = "npcgen.settings";
const STORAGE_PRESETS = "npcgen.presets";
const STORAGE_HISTORY = "npcgen.history";
const HISTORY_MAX = 25;

// localStorage can throw (private browsing, blocked storage), so wrap it.
function storeGet(key, fallback) {
    try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
    } catch (e) {
        return fallback;
    }
}
function storeSet(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* storage unavailable: settings just won't persist */ }
}


//
// World options: apply across generators.
//

const worldOptionDefs = [
    {
        key: "rules", label: "Rules",
        options: [
            ["2014", "D&D 5e (2014)", "Races, backgrounds, and subclasses from the 2014 books, as in the original generator."],
            ["2024", "D&D 5e (2024)", "Species, backgrounds, and subclasses from the 2024 Player's Handbook (plus the 2025 Artificer)."]
        ]
    },
    {
        key: "genre", label: "Genre",
        options: [
            ["fantasy", "Fantasy", "Medieval fantasy names, weapons, jobs, and pocket contents."],
            ["scifi", "Sci-fi", "Starships and stations: species, roles, jobs, weapons, gear, and homeworlds switch to sci-fi lists. Race, Class, Background, Weapon, Tool, Pocket Contents, and Hometown change."]
        ]
    },
    {
        key: "names", label: "Name Style",
        options: [
            ["roots", "Historical roots", "The original name bank: real-world historical names, then a gendered ending."],
            ["flowing", "Invented: flowing", "Built from syllables. Soft, vowel-heavy names (Aleniel, Soraveth)."],
            ["harsh", "Invented: harsh", "Built from syllables. Hard consonants (Durgrak, Brokthar)."],
            ["sibilant", "Invented: sibilant", "Built from syllables. Hissing and rolling sounds (Sizrath, Vesshyx)."],
            ["plain", "Invented: plain", "Built from syllables. Short, everyday-sounding names (Tam, Bertley)."],
            ["mixed", "Invented: any", "Built from syllables in a random style each time."]
        ]
    }
];

let worldOptions = { rules: "2014", genre: "fantasy", names: "roots", connected: false };

function initWorldOptions() {
    let html = "<h3>World</h3><div class='world-grid'>";
    worldOptionDefs.forEach(def => {
        html += `<div class="setting-container show">
                    <label for="opt-${def.key}">${def.label}</label>
                    <select id="opt-${def.key}">`;
        def.options.forEach(o => html += `<option value="${o[0]}">${o[1]}</option>`);
        html += `</select><div id="opt-${def.key}-caption">${def.options[0][2]}</div></div>`;
    });
    html += `<div class="setting-container show toggle-setting">
                <label class="toggle"><input type="checkbox" id="opt-connected"> Connected traits</label>
                <div>Off: every result is rolled on its own, like the original. On: some results lean on others.
                Ability scores favor the class's main stats, and wealth changes how much is in their pockets.</div>
             </div></div>`;
    document.getElementById("world-options").innerHTML = html;

    worldOptionDefs.forEach(def => {
        document.getElementById("opt-" + def.key).addEventListener("change", ev => {
            setWorldOption(def.key, ev.target.value);
            logEvent(["o", def.key, worldOptions[def.key]]);
            saveSettings();
        });
    });
    document.getElementById("opt-connected").addEventListener("change", ev => {
        setWorldOption("connected", ev.target.checked);
        logEvent(["o", "connected", worldOptions.connected]);
        saveSettings();
    });
    updateLabels();
}

function setWorldOption(key, value) {
    if (key === "connected") {
        worldOptions.connected = !!value;
        document.getElementById("opt-connected").checked = worldOptions.connected;
        return;
    }
    const def = worldOptionDefs.find(d => d.key === key);
    if (!def) return;
    const opt = def.options.find(o => o[0] === value);
    if (!opt) return;
    worldOptions[key] = value;
    document.getElementById("opt-" + key).value = value;
    document.getElementById("opt-" + key + "-caption").textContent = opt[2];
    updateLabels();
}

// Some generators change names depending on the world options.
function displayName(prefix) {
    const scifi = worldOptions.genre === "scifi";
    switch (prefix) {
        case "race": return (scifi || worldOptions.rules === "2024") ? "Species" : "Race";
        case "charclass": return scifi ? "Role" : "Class";
        case "hometown": return scifi ? "Homeworld" : "Hometown";
        case "tool": return scifi ? "Specialty Gear" : "Tool Proficiency";
    }
    const g = generators.find(e => e["prefix"] === prefix);
    if (g) return g["name"];
    for (const e of generators) {
        const c = (e["child-generators"] || []).find(ch => ch["prefix"] === prefix);
        if (c) return c["name"];
    }
    return prefix;
}

function updateLabels() {
    ["race", "charclass", "hometown", "tool"].forEach(prefix => {
        const name = displayName(prefix);
        const resultLabel = document.getElementById(prefix + "-label");
        if (resultLabel) resultLabel.textContent = titleCase(name);
        const checkLabel = document.querySelector(`label[for="${prefix}-check"]`);
        if (checkLabel) checkLabel.textContent = name;
    });
}


//
// Saved settings
//

function saveSettings() {
    if (replaying) return;
    storeSet(STORAGE_SETTINGS, settingsSnapshot());
}

function restoreSavedSettings() {
    const snap = storeGet(STORAGE_SETTINGS, null);
    if (snap) applySnapshot(snap);
}


//
// Presets
//

const builtInPresets = {
    "Default": null, // generator defaults
    "Quick sketch": {
        on: ["animal", "nameroot", "appearance", "voice", "value", "goal", "mood"]
    },
    "Shopkeeper / merchant": {
        on: ["nameroot", "race", "age", "appearance", "clothing", "voice", "wealth", "temptation", "secret", "mood", "pocket"],
        set: { pocket: "randomnpc" }
    },
    "Quest giver": {
        on: ["nameroot", "race", "appearance", "voice", "value", "goal", "secret", "tension", "mood", "pocket"],
        set: { pocket: "plotrelevent" }
    },
    "Villain": {
        on: ["tarot", "element", "nameroot", "race", "appearance", "value", "temptation", "goal", "secret", "tension", "personality", "charclass", "level", "ability", "alignment"],
        set: { personality: "traitsexpanded", ability: "relative" }
    },
    "Combat encounter": {
        on: ["race", "appearance", "build", "charclass", "level", "weapon", "ability", "damage", "mood", "pocket"],
        set: { ability: "relative", pocket: "randomnpc" }
    },
    "Recurring ally": {
        on: ["animal", "color", "nameroot", "hometown", "race", "gender", "age", "appearance", "voice", "value", "temptation", "goal", "secret", "tension", "personality", "background", "charclass", "weapon", "ability"],
        set: { personality: "traitsexpanded", ability: "bestworst" }
    }
};

function initPresets() {
    renderPresetMenu();
    document.getElementById("preset-select").addEventListener("change", ev => {
        const name = ev.target.value;
        if (!name) return;
        applyPreset(name);
        document.getElementById("preset-delete").disabled = !(name in customPresets());
    });
    document.getElementById("preset-save").addEventListener("click", () => {
        const name = (window.prompt("Name this preset:") || "").trim();
        if (!name) return;
        if (name in builtInPresets) {
            showToast("That name is used by a built-in preset. Pick another.");
            return;
        }
        const presets = customPresets();
        presets[name] = settingsSnapshot();
        storeSet(STORAGE_PRESETS, presets);
        renderPresetMenu(name);
        showToast(`Saved preset "${name}".`);
    });
    document.getElementById("preset-delete").addEventListener("click", () => {
        const name = document.getElementById("preset-select").value;
        const presets = customPresets();
        if (!(name in presets)) return;
        delete presets[name];
        storeSet(STORAGE_PRESETS, presets);
        renderPresetMenu();
        showToast(`Deleted preset "${name}".`);
    });
}

function customPresets() {
    return storeGet(STORAGE_PRESETS, {});
}

function renderPresetMenu(selected) {
    const select = document.getElementById("preset-select");
    let html = `<option value="">Choose a preset…</option><optgroup label="Built in">`;
    Object.keys(builtInPresets).forEach(n => html += `<option>${escapeHTML(n)}</option>`);
    html += "</optgroup>";
    const custom = Object.keys(customPresets());
    if (custom.length) {
        html += `<optgroup label="Yours">`;
        custom.forEach(n => html += `<option>${escapeHTML(n)}</option>`);
        html += "</optgroup>";
    }
    select.innerHTML = html;
    select.value = selected || "";
    document.getElementById("preset-delete").disabled = !(selected && custom.includes(selected));
}

function applyPreset(name) {
    let snap;
    if (name in builtInPresets) {
        const p = builtInPresets[name];
        if (p === null) {
            snap = { on: generators.filter(e => e["default"]).map(e => e["prefix"]), set: {} };
            generators.forEach(e => {
                if (e["includes-settings"]) snap.set[e["prefix"]] = e["settings-options"][0]["code"];
            });
        } else {
            snap = { on: p.on, set: p.set || {} };
        }
    } else {
        snap = customPresets()[name];
    }
    if (!snap) return;
    applySnapshot(snap);
    // Record the change in the current NPC (if any) so its link stays accurate.
    if (npcLog.length) {
        generators.forEach(e => logEvent(["c", e["prefix"], snap.on.includes(e["prefix"]) ? 1 : 0]));
        for (const [k, v] of Object.entries(snap.set || {})) logEvent(["s", k, v]);
        for (const [k, v] of Object.entries(snap.opt || {})) logEvent(["o", k, v]);
    }
    saveSettings();
    showToast(`Preset "${name}" applied. Press Generate.`);
}


//
// History of generated NPCs
//

let currentHistoryId = null;

function initHistory() {
    renderHistory();
}

function startHistoryEntry() {
    currentHistoryId = Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
}

function npcLabel() {
    const pick = id => {
        const el = document.getElementById(id);
        const c = document.getElementById(id + "-container");
        if (!el || !c || c.classList.contains("hide")) return "";
        return el.textContent.trim();
    };
    const name = pick("nameroot") || "Unnamed NPC";
    const bits = [pick("race"), pick("charclass") || pick("background")].filter(Boolean);
    const prompt = document.getElementById("prompt").value.trim();
    let label = name;
    if (bits.length) label += " · " + bits.join(", ");
    if (prompt) label += " · " + (prompt.length > 40 ? prompt.slice(0, 40) + "…" : prompt);
    return label;
}

function updateHistoryEntry() {
    if (!currentHistoryId || npcLog.length === 0) return;
    let hist = storeGet(STORAGE_HISTORY, []);
    const entry = { id: currentHistoryId, t: Date.now(), label: npcLabel(), code: encodeNPC() };
    const i = hist.findIndex(h => h.id === currentHistoryId);
    // Starred entries are kept; unstarred ones roll off after HISTORY_MAX.
    entry.star = i >= 0 ? !!hist[i].star : false;
    if (i >= 0) hist.splice(i, 1);
    hist.unshift(entry);
    let unstarred = 0;
    hist = hist.filter(h => h.star || ++unstarred <= HISTORY_MAX);
    storeSet(STORAGE_HISTORY, hist);
    renderHistory();
}

function renderHistory() {
    const list = document.getElementById("history-list");
    if (!list) return;
    const hist = storeGet(STORAGE_HISTORY, []);
    if (!hist.length) {
        list.innerHTML = "<p class='caption'>NPCs you generate show up here, so you can get back to them. They're saved in this browser only.</p>";
        return;
    }
    list.innerHTML = hist.map(h => `
        <div class="history-item">
            <button class="history-star ${h.star ? "starred" : ""}" data-id="${h.id}" aria-label="${h.star ? "Unstar" : "Star"}" title="Starred NPCs are never removed automatically">${h.star ? "★" : "☆"}</button>
            <button class="history-open" data-id="${h.id}">
                <span class="history-label">${escapeHTML(h.label)}</span>
                <span class="caption">${new Date(h.t).toLocaleString()}</span>
            </button>
            <button class="history-delete" data-id="${h.id}" aria-label="Delete">×</button>
        </div>`).join("");
    list.querySelectorAll(".history-open").forEach(b => b.addEventListener("click", () => openHistory(b.dataset.id)));
    list.querySelectorAll(".history-delete").forEach(b => b.addEventListener("click", () => deleteHistory(b.dataset.id)));
    list.querySelectorAll(".history-star").forEach(b => b.addEventListener("click", () => toggleStar(b.dataset.id)));
}

function openHistory(id) {
    const h = storeGet(STORAGE_HISTORY, []).find(x => x.id === id);
    if (!h) return;
    try {
        replayNPC(decodeNPC(h.code));
        currentHistoryId = h.id;
        history.replaceState(null, "", "#npc=" + h.code);
        closeLightboxes();
        document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
        showToast("Couldn't open that NPC.");
    }
}

function deleteHistory(id) {
    storeSet(STORAGE_HISTORY, storeGet(STORAGE_HISTORY, []).filter(h => h.id !== id));
    renderHistory();
}

function toggleStar(id) {
    const hist = storeGet(STORAGE_HISTORY, []);
    const h = hist.find(x => x.id === id);
    if (h) h.star = !h.star;
    storeSet(STORAGE_HISTORY, hist);
    renderHistory();
}

function clearHistory() {
    if (!window.confirm("Remove all unstarred NPCs from history?")) return;
    storeSet(STORAGE_HISTORY, storeGet(STORAGE_HISTORY, []).filter(h => h.star));
    renderHistory();
}


//
// Sharing
//

async function shareNPC() {
    if (npcLog.length === 0) return;
    const url = shareURL();
    // Phones get the native share sheet; desktops get the clipboard.
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
        try {
            await navigator.share({ title: npcLabel(), url });
            return;
        } catch (e) {
            if (e && e.name === "AbortError") return;
        }
    }
    try {
        await navigator.clipboard.writeText(url);
        showToast("Link copied. Anyone who opens it sees this exact NPC.");
    } catch (e) {
        window.prompt("Copy this link:", url);
    }
}


//
// Helpers
//

function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

let toastTimer = null;
function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("visible"), 3500);
}
