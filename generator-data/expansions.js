//
//  CONTENT ADDED IN THE "IMPROVEMENTS" UPDATE
//  2024 rules, sci-fi genre, invented names, inner conflicts, class stats.
//

// ---------- D&D 5e (2024) ----------

// Player's Handbook (2024) species, with the lineage/ancestry choices each one offers.
const species2024 = [
    { name: "Aasimar", variations: [""] },
    { name: "Dragonborn", variations: ["black", "blue", "brass", "bronze", "copper", "gold", "green", "red", "silver", "white"] },
    { name: "Dwarf", variations: [""] },
    { name: "Elf", variations: ["drow", "high elf", "wood elf"] },
    { name: "Gnome", variations: ["forest gnome", "rock gnome"] },
    { name: "Goliath", variations: ["cloud giant", "fire giant", "frost giant", "hill giant", "stone giant", "storm giant"] },
    { name: "Halfling", variations: [""] },
    { name: "Human", variations: [""] },
    { name: "Orc", variations: [""] },
    { name: "Tiefling", variations: ["abyssal", "chthonic", "infernal"] }
];

// Player's Handbook (2024) backgrounds.
const backgrounds2024 = [
    "Acolyte", "Artisan", "Charlatan", "Criminal", "Entertainer", "Farmer", "Guard", "Guide",
    "Hermit", "Merchant", "Noble", "Sage", "Sailor", "Scribe", "Soldier", "Wayfarer"
];

// Player's Handbook (2024) subclasses; Artificer from Eberron: Forge of the Artificer (2025).
const subclasses2024 = {
    artificer: ["Alchemist", "Armorer", "Artillerist", "Battle Smith", "Cartographer"],
    barbarian: ["Berserker", "Wild Heart", "World Tree", "Zealot"],
    bard: ["Dance", "Glamour", "Lore", "Valor"],
    cleric: ["Life", "Light", "Trickery", "War"],
    druid: ["Land", "Moon", "Sea", "Stars"],
    fighter: ["Battle Master", "Champion", "Eldritch Knight", "Psi Warrior"],
    monk: ["Mercy", "Shadow", "Elements", "Open Hand"],
    paladin: ["Devotion", "Glory", "Ancients", "Vengeance"],
    ranger: ["Beast Master", "Fey Wanderer", "Gloom Stalker", "Hunter"],
    rogue: ["Arcane Trickster", "Assassin", "Soulknife", "Thief"],
    sorcerer: ["Aberrant", "Clockwork", "Draconic", "Wild Magic"],
    warlock: ["Archfey", "Celestial", "Fiend", "Great Old One"],
    wizard: ["Abjurer", "Diviner", "Evoker", "Illusionist"]
};

// Main ability scores per class, used by "Connected traits".
const classPrimaryStats = {
    artificer: ["Intelligence"],
    barbarian: ["Strength", "Constitution"],
    bard: ["Charisma"],
    cleric: ["Wisdom"],
    druid: ["Wisdom"],
    fighter: ["Strength", "Dexterity"],
    monk: ["Dexterity", "Wisdom"],
    paladin: ["Strength", "Charisma"],
    ranger: ["Dexterity", "Wisdom"],
    rogue: ["Dexterity"],
    sorcerer: ["Charisma"],
    warlock: ["Charisma"],
    wizard: ["Intelligence"],
    // sci-fi roles
    pilot: ["Dexterity", "Wisdom"],
    engineer: ["Intelligence"],
    medic: ["Wisdom", "Intelligence"],
    soldier: ["Strength", "Constitution"],
    scout: ["Dexterity", "Wisdom"],
    "smuggler": ["Dexterity", "Charisma"],
    diplomat: ["Charisma"],
    scientist: ["Intelligence"],
    "security officer": ["Strength", "Dexterity"],
    hacker: ["Intelligence", "Dexterity"],
    "psionic": ["Wisdom", "Charisma"],
    captain: ["Charisma", "Wisdom"],
    "bounty hunter": ["Dexterity", "Wisdom"]
};


// ---------- Sci-fi genre ----------

const sciFiSpecies = [
    { name: "Human", variations: ["Earth-born", "colony-born", "station-born", "spacer (born in transit)", "gene-modded"], weight: 30 },
    { name: "Android", variations: ["obviously synthetic", "passes for organic", "salvaged and rebuilt", "military surplus"], weight: 10 },
    { name: "Uploaded mind", variations: ["in a rented body", "in a drone shell", "in the ship's systems"], weight: 4 },
    { name: "Cyborg", variations: ["mostly organic", "half and half", "mostly machine"], weight: 8 },
    { name: "Insectoid", variations: ["hive-born", "solitary"], weight: 6 },
    { name: "Reptilian", variations: ["desert world", "swamp world", "cold-blooded spacer"], weight: 6 },
    { name: "Avian", variations: ["flightless", "can fly in low gravity"], weight: 5 },
    { name: "Aquatic", variations: ["needs a water suit", "amphibious"], weight: 5 },
    { name: "Gas-giant floater", variations: ["in a pressure suit"], weight: 2 },
    { name: "Crystalline", variations: ["silicon-based", "slow-thinking", "resonant"], weight: 3 },
    { name: "Fungal colony", variations: ["one voice for many", "spore-speaker"], weight: 2 },
    { name: "Shapeshifter", variations: ["imitates other species", "stuck in one form"], weight: 3 },
    { name: "Energy being", variations: ["in a containment suit", "bound to an object"], weight: 2 },
    { name: "Uplifted animal", variations: ["canine", "feline", "primate", "cephalopod", "corvid"], weight: 4 }
];

const sciFiRoles = [
    { name: "pilot", variations: ["fighter", "freighter", "shuttle", "racer", "ace"], weapons: ["sidearm"] },
    { name: "engineer", variations: ["reactor", "drive", "life support", "salvage", "weapons systems"], weapons: ["sidearm", "tool"] },
    { name: "medic", variations: ["combat", "xenobiology", "surgeon", "field"], weapons: ["sidearm"] },
    { name: "soldier", variations: ["marine", "mercenary", "heavy weapons", "sniper", "boarding specialist"], weapons: ["sidearm", "long", "heavy", "melee"] },
    { name: "scout", variations: ["survey", "recon", "first contact"], weapons: ["sidearm", "long"] },
    { name: "smuggler", variations: ["runner", "fence", "forger"], weapons: ["sidearm", "melee"] },
    { name: "diplomat", variations: ["envoy", "negotiator", "translator", "spy"], weapons: ["sidearm"] },
    { name: "scientist", variations: ["xenoarchaeology", "physics", "biology", "data analysis"], weapons: ["sidearm", "tool"] },
    { name: "security officer", variations: ["station", "corporate", "ship's"], weapons: ["sidearm", "long", "melee"] },
    { name: "hacker", variations: ["intrusion", "drone controller", "signals"], weapons: ["sidearm"] },
    { name: "psionic", variations: ["telepath", "telekinetic", "precog"], weapons: ["sidearm", "melee"] },
    { name: "captain", variations: ["merchant", "naval", "pirate", "colony ship"], weapons: ["sidearm", "melee"] },
    { name: "bounty hunter", variations: ["licensed", "freelance", "tracker"], weapons: ["sidearm", "long", "melee"] }
];

const sciFiWeapons = {
    sidearm: ["Laser pistol", "Slug pistol", "Stun pistol", "Needle gun", "Flare gun", "Holdout blaster"],
    long: ["Pulse rifle", "Railgun rifle", "Combat shotgun", "Long-range laser", "Gauss carbine"],
    heavy: ["Rotary cannon", "Shoulder-fired missile launcher", "Plasma thrower", "Arc projector"],
    melee: ["Vibroblade", "Shock baton", "Monofilament whip", "Combat knife", "Power fist", "Breaching axe"],
    tool: ["Plasma cutter", "Rivet gun", "Welding torch", "Grav-wrench"]
};

const sciFiJobs = [
    "Asteroid miner", "Cargo hauler", "Dockworker", "Station janitor", "Hydroponics farmer", "Bartender on a space station",
    "Ship's cook", "Customs inspector", "Corporate middle manager", "Colony administrator", "Terraforming technician",
    "Signal relay operator", "Salvager", "Black-market dealer", "Street-level info broker", "Pleasure-cruise entertainer",
    "Courier", "Data clerk", "Union organizer", "Debt collector", "Clone vat technician", "Archivist of a dead colony",
    "Refugee", "Prospector", "News feed reporter", "Religious missionary", "Freighter quartermaster", "Shipyard welder",
    "Atmospheric processor worker", "Ice hauler", "Prison guard", "Former prisoner", "Retired admiral", "Pit racer",
    "Android repair tech", "Tour guide on a historic wreck", "Customs smuggler", "Gene clinic receptionist",
    "Arena fighter", "Planetary survey intern", "Stowaway", "Navigator", "Comms officer", "Quarantine officer"
];

const sciFiGear = [
    { name: "Hacking deck", variations: ["custom-built", "military", "cheap knockoff"] },
    { name: "Medical scanner", variations: ["field model", "hospital grade", "veterinary"] },
    { name: "Repair drone", variations: ["spider-legged", "hovering", "stolen"] },
    { name: "Engineering toolkit", variations: ["reactor tools", "hull welding", "microelectronics"] },
    { name: "Navigation computer", variations: ["outdated charts", "illegal jump routes", "military charts"] },
    { name: "Translator implant", variations: ["three languages", "dozens of languages", "glitchy"] },
    { name: "Pilot neural link", variations: ["shuttles", "fighters", "mechs"] },
    { name: "Forgery kit", variations: ["ID chips", "cargo manifests", "credit tokens"] },
    { name: "Xenobiology kit", variations: ["sampling", "dissection", "containment"] },
    { name: "Demolition charges", variations: ["mining", "breaching", "salvage"] },
    { name: "Grapple and mag-boots", variations: ["EVA", "hull-walking", "zero-g climbing"] },
    { name: "Cooking gear", variations: ["galley", "food printer hacks", "real spices"] },
    { name: "Musical instrument", variations: ["synth", "acoustic heirloom", "alien instrument"] },
    { name: "Gaming set", variations: ["cards", "holo-chess", "dice"] }
];

const sciFiPocketContents = [
    "Credit chip (nearly empty)", "Credit chip (suspiciously full)", "Station access keycard", "Expired boarding pass",
    "Data shard with encrypted files", "Data shard with family photos", "Ration bar", "Stim injector", "Med patch",
    "Spare power cell", "Multitool", "Holo-photo of someone they lost", "Lucky charm from their homeworld",
    "Prayer beads", "Cigarettes (local brand, terrible)", "A real paper book", "Cracked handheld terminal",
    "Fake ID", "Bounty notice with someone's face", "Cargo manifest that doesn't add up", "Coordinates scratched on a coin",
    "Seed packet", "Pet's collar tag", "Repair receipt for a ship", "Ticket to a fight", "Breath mask",
    "Vial of glowing liquid", "Alien coin nobody accepts", "Small knife", "Earpiece tuned to a security channel",
    "Recording of a distress call", "Key to a storage locker", "Union membership card", "IOU from someone important",
    "Child's drawing", "Anti-radiation pills", "Mag-lock override", "Lint and a single loose screw"
];

// Homeworld names: a name plus what kind of place it is.
const homeworldStarts = ["Kep", "Vor", "Ty", "Ar", "Nov", "Sel", "Hal", "Ori", "Dra", "Cal", "Ves", "Zan", "Mir", "Eos", "Thal", "Bry", "Quel", "Rho", "Ix", "Lun", "Gal", "Ter", "Sor", "Pax"];
const homeworldEnds = ["ara", "ion", "is", "os", "ex", "ane", "eth", "us", "ix", "ora", "ia", "en", "um", "ar", "ys", " Prime", " Minor", " IV", " VII", " b", "-9", "-12"];
const homeworldTypes = [
    "an ocean world", "a desert world", "an ice world", "a jungle world", "a tidally locked world", "a city-planet",
    "a mining asteroid", "an orbital station", "a generation ship", "a moon colony", "a gas-giant cloud city",
    "a quarantined world", "a dead world", "a farming world", "a prison colony", "a corporate company town",
    "a terraforming project", "a pleasure world", "a frontier outpost", "a war-torn world"
];


// ---------- Invented names ----------

const nameSyllables = {
    flowing: {
        start: ["A", "Ae", "Ela", "Il", "Lu", "Ma", "Ny", "Sa", "Se", "Tha", "Va", "Ye", "Ori", "Fae", "Li", "Ri", "Sol", "Aru"],
        mid: ["la", "le", "ra", "ri", "na", "ne", "va", "lia", "ren", "mae", "thi", "sel", "lo", "ny"],
        end: ["iel", "wen", "eth", "ion", "ys", "ra", "lin", "eon", "ael", "ith", "an", "ia", "ae", "or"]
    },
    harsh: {
        start: ["Bro", "Dur", "Gra", "Kra", "Thra", "Mor", "Vok", "Gor", "Brak", "Dag", "Hro", "Kor", "Zug", "Ruk", "Sk", "Tor"],
        mid: ["gra", "dra", "kh", "rok", "gar", "dun", "ak", "ug", "tor", "bar", "zak", "grim"],
        end: ["ak", "ok", "ur", "gar", "rak", "dun", "thar", "grim", "mok", "rag", "dok", "uk", "orn"]
    },
    sibilant: {
        start: ["Ss", "Siz", "Ves", "Zha", "Xi", "Sha", "Tiz", "Isz", "Kss", "Rhy", "Sy", "Za", "Xa", "Ish"],
        mid: ["ra", "ss", "zi", "sha", "ry", "ix", "ssa", "zor", "hy", "ess", "riz"],
        end: ["rath", "yx", "ssa", "ix", "zith", "ash", "iss", "yss", "esh", "orz", "ax", "ys"]
    },
    plain: {
        start: ["Tam", "Bert", "Ned", "Molly", "Pip", "Jon", "Bess", "Wil", "Ros", "Hal", "Mag", "Tom", "Ed", "Dot", "Kit", "Sam", "Fen", "Nell"],
        mid: [""],
        end: ["", "", "", "ley", "son", "ton", "wick", "by", "ford", "kin", "ie", "a"]
    }
};


// ---------- Inner conflict ("tension") templates ----------
// {value}, {temptation}, {goal}, {secret} are filled from the NPC's results.
// Each template lists which results it needs.

const tensionTemplates = [
    { needs: ["value", "temptation"], text: "They believe in {value}, but {temptation} keeps pulling them away from it." },
    { needs: ["value", "temptation"], text: "They hide their weakness for {temptation} because it makes a mockery of how much they claim to value {value}." },
    { needs: ["value", "goal"], text: "Reaching their goal ({goal}) would mean compromising on {value}." },
    { needs: ["value", "goal"], text: "They tell everyone their goal ({goal}) is about {value}. It isn't, entirely." },
    { needs: ["value", "secret"], text: "Their secret ({secret}) would make others doubt they truly value {value}." },
    { needs: ["value", "secret"], text: "Keeping their secret ({secret}) is a betrayal of {value}, and they know it." },
    { needs: ["temptation", "goal"], text: "Their weakness for {temptation} is the most likely thing to wreck their goal ({goal})." },
    { needs: ["temptation", "goal"], text: "They chase their goal ({goal}) partly so they can indulge in {temptation} without anyone asking questions." },
    { needs: ["temptation", "secret"], text: "Their secret ({secret}) started because of {temptation}." },
    { needs: ["temptation", "secret"], text: "Someone who knows their secret ({secret}) uses their weakness for {temptation} to keep them in line." },
    { needs: ["goal", "secret"], text: "If their secret ({secret}) comes out, their goal ({goal}) is finished." },
    { needs: ["goal", "secret"], text: "Their secret ({secret}) is the real reason behind their goal ({goal})." },
    { needs: ["goal", "secret"], text: "The party could help with their goal ({goal}), but only by uncovering their secret ({secret})." },
    { needs: ["value", "goal", "secret"], text: "They want {goal} for the sake of {value}, and their secret ({secret}) is what it has cost them so far." },
    { needs: ["value", "temptation", "goal"], text: "{value} pushes them toward their goal ({goal}); {temptation} drags them away from it." }
];
