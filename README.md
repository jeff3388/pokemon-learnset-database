# Pokémon Learnset Database — Gen 9 Move Learn Data for VGC Developers

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Last Commit](https://img.shields.io/github/last-commit/twjojo/pokemon-learnset-database)
![Stars](https://img.shields.io/github/stars/twjojo/pokemon-learnset-database)

A structured **learnset database for Generation 9 (Scarlet/Violet)** — covering how Pokémon learn their moves: level-up, TM, egg moves, and tutor moves. Formatted as JSON for developer use in team validators, damage calculators, and VGC tools.

---

## Contents

- [Dataset Overview](#dataset-overview)
- [JSON Schema](#json-schema)
- [VGC-Relevant Learnsets](#vgc-relevant-learnsets)
- [Learnset Data Samples](#learnset-data-samples)
- [Move Method Reference](#move-method-reference)
- [How to Use](#how-to-use)
- [Legality Notes](#legality-notes)

---

## Dataset Overview

| Property | Value |
|----------|-------|
| Generation | 9 (Scarlet / Violet) |
| Game | Pokémon Scarlet and Violet (including DLC: Teal Mask, Indigo Disk) |
| Pokémon covered | 1025 (National Dex #001–1025) |
| Learn methods | Level-up, TM, Egg Move, Tutor |
| Format | JSON |
| VGC format | Regulation G (2025) |

---

## JSON Schema

Each Pokémon entry:

```json
{
  "id": 6,
  "name": "Charizard",
  "learnset": {
    "levelUp": [
      { "move": "Scratch",    "level": 1  },
      { "move": "Growl",      "level": 1  },
      { "move": "Ember",      "level": 7  },
      { "move": "Smokescreen","level": 13 },
      { "move": "Dragon Rage","level": 19 },
      { "move": "Fire Spin",  "level": 25 },
      { "move": "Slash",      "level": 34 },
      { "move": "Flamethrower","level": 41 },
      { "move": "Fire Fang",  "level": 46 },
      { "move": "Inferno",    "level": 54 },
      { "move": "Flare Blitz","level": 62 }
    ],
    "tm": [
      "Tera Blast", "Aerial Ace", "Acrobatics", "Air Slash",
      "Body Slam", "Brick Break", "Bulk Up", "Dragon Claw",
      "Dragon Dance", "Earthquake", "Fire Blast", "Fire Spin",
      "Flamethrower", "Fly", "Focus Blast", "Outrage",
      "Roost", "Solar Beam", "Steel Wing", "Thunder Punch"
    ],
    "egg": [],
    "tutor": ["Draco Meteor", "Heat Wave", "Hyper Voice", "Iron Tail"]
  }
}
```

---

## VGC-Relevant Learnsets

### Why Learnsets Matter in VGC

In VGC team building, learnsets determine:
- **Coverage options** — Can Pokémon X learn the coverage move I need?
- **Support moves** — Does my setter have access to the right utility?
- **Legality checking** — Not all moves on a Pokémon are legal simultaneously (egg move + TM combos, Tera Blast mechanics)

### High-Priority Learnset Checks

Common VGC situations requiring learnset verification:

```
"Can Incineroar learn both Fake Out and Parting Shot?"
→ Yes: Fake Out (level-up), Parting Shot (level-up), both legal simultaneously

"Can Tornadus learn Tailwind and Taunt together?"
→ Yes: Tailwind (TM / level-up), Taunt (TM), both legal

"Can Rillaboom learn Fake Out?"
→ Yes: Fake Out (level-up at Lv.1 as Grookey), transfers with evolution

"Can Flutter Mane learn Trick Room?"
→ No: Flutter Mane's learnset does not include Trick Room

"Can Amoonguss learn both Spore and Rage Powder?"
→ Yes: Spore (level-up), Rage Powder (level-up), standard competitive set
```

---

## Learnset Data Samples

### Incineroar (VGC Usage: ~85%)

```json
{
  "id": 727,
  "name": "Incineroar",
  "learnset": {
    "levelUp": [
      { "move": "Fake Out",       "level": 1  },
      { "move": "Scratch",        "level": 1  },
      { "move": "Growl",          "level": 1  },
      { "move": "Ember",          "level": 5  },
      { "move": "Torment",        "level": 11 },
      { "move": "Bite",           "level": 15 },
      { "move": "Swagger",        "level": 19 },
      { "move": "Fire Fang",      "level": 23 },
      { "move": "Scary Face",     "level": 27 },
      { "move": "Flamethrower",   "level": 35 },
      { "move": "Darkest Lariat", "level": 42 },
      { "move": "Cross Chop",     "level": 48 },
      { "move": "Parting Shot",   "level": 54 },
      { "move": "Flare Blitz",    "level": 63 },
      { "move": "Outrage",        "level": 71 }
    ],
    "tm": [
      "Body Slam", "Brick Break", "Bulk Up", "Crunch",
      "Earthquake", "Fire Blast", "Focus Blast", "Knock Off",
      "Leech Life", "Low Sweep", "Outrage", "Payback",
      "Power-up Punch", "Shadow Claw", "Sleep Talk",
      "Stomping Tantrum", "Swords Dance", "Taunt", "Tera Blast",
      "Thief", "Thunder Punch", "Torment", "Work Up"
    ],
    "egg": ["Close Combat", "Cross Chop", "Helping Hand"],
    "tutor": ["Heat Wave", "Hyper Voice", "Knock Off", "Superpower"]
  }
}
```

### Koraidon (VGC Usage: ~60%)

```json
{
  "id": 1007,
  "name": "Koraidon",
  "learnset": {
    "levelUp": [
      { "move": "Tackle",           "level": 1  },
      { "move": "Leer",             "level": 1  },
      { "move": "Ember",            "level": 5  },
      { "move": "Bite",             "level": 10 },
      { "move": "Agility",          "level": 15 },
      { "move": "Dragon Breath",    "level": 20 },
      { "move": "Flamethrower",     "level": 25 },
      { "move": "Crunch",           "level": 30 },
      { "move": "Slash",            "level": 35 },
      { "move": "Dragon Claw",      "level": 40 },
      { "move": "Flare Blitz",      "level": 45 },
      { "move": "Collision Course", "level": 50 },
      { "move": "Outrage",          "level": 55 },
      { "move": "Close Combat",     "level": 60 },
      { "move": "Dragon Dance",     "level": 66 },
      { "move": "Taunt",            "level": 72 }
    ],
    "tm": [
      "Body Press", "Body Slam", "Brick Break", "Bulk Up",
      "Dragon Claw", "Dragon Dance", "Dragon Pulse", "Earthquake",
      "Fire Blast", "Fire Spin", "Flamethrower", "Focus Blast",
      "Giga Impact", "High Horsepower", "Hyper Beam", "Iron Head",
      "Low Kick", "Outrage", "Protect", "Rest",
      "Rock Slide", "Scale Shot", "Sleep Talk", "Solar Beam",
      "Stone Edge", "Stomping Tantrum", "Tera Blast", "Thunder Punch",
      "U-turn", "Work Up"
    ],
    "egg": [],
    "tutor": ["Heat Wave", "Hyper Voice", "Superpower"]
  }
}
```

### Amoonguss (VGC Usage: ~55%)

```json
{
  "id": 591,
  "name": "Amoonguss",
  "learnset": {
    "levelUp": [
      { "move": "Absorb",       "level": 1  },
      { "move": "Growth",       "level": 1  },
      { "move": "Astonish",     "level": 5  },
      { "move": "Poison Powder","level": 10 },
      { "move": "Stun Spore",   "level": 13 },
      { "move": "Mega Drain",   "level": 15 },
      { "move": "Ingrain",      "level": 20 },
      { "move": "Foul Play",    "level": 23 },
      { "move": "Spore",        "level": 25 },
      { "move": "Rage Powder",  "level": 30 },
      { "move": "Giga Drain",   "level": 35 },
      { "move": "Toxic",        "level": 40 },
      { "move": "Synthesis",    "level": 45 },
      { "move": "Clear Smog",   "level": 50 },
      { "move": "Solar Beam",   "level": 55 },
      { "move": "Pollen Puff",  "level": 60 }
    ],
    "tm": [
      "Acid Spray", "After You", "Dazzling Gleam", "Energy Ball",
      "Facade", "Giga Drain", "Hex", "Imprison",
      "Pollen Puff", "Protect", "Rest", "Shadow Ball",
      "Sludge Bomb", "Sleep Talk", "Solar Beam", "Tera Blast",
      "Venoshock"
    ],
    "egg": ["Endure", "Gastro Acid", "Rollout", "Seed Bomb"],
    "tutor": ["Foul Play"]
  }
}
```

### Cresselia (VGC Usage: ~30%)

```json
{
  "id": 488,
  "name": "Cresselia",
  "learnset": {
    "levelUp": [
      { "move": "Confusion",    "level": 1  },
      { "move": "Double Team",  "level": 5  },
      { "move": "Safeguard",    "level": 11 },
      { "move": "Mist",         "level": 11 },
      { "move": "Aurora Beam",  "level": 20 },
      { "move": "Future Sight", "level": 29 },
      { "move": "Slash",        "level": 38 },
      { "move": "Moonlight",    "level": 47 },
      { "move": "Moonblast",    "level": 56 },
      { "move": "Trick Room",   "level": 65 },
      { "move": "Lunar Blessing","level": 74 }
    ],
    "tm": [
      "Calm Mind", "Dazzling Gleam", "Energy Ball", "Facade",
      "Flash Cannon", "Ice Beam", "Icy Wind", "Light Screen",
      "Moonblast", "Protect", "Psychic", "Reflect",
      "Rest", "Shadow Ball", "Sleep Talk", "Stored Power",
      "Tera Blast", "Thunder Wave", "Trick Room"
    ],
    "egg": [],
    "tutor": ["After You", "Helping Hand", "Icy Wind", "Skill Swap"]
  }
}
```

---

## Move Method Reference

| Method | Code | Description |
|--------|------|-------------|
| Level-up | `levelUp` | Learned naturally by leveling up |
| TM | `tm` | Technical Machine — purchasable in-game |
| Egg Move | `egg` | Inherited from a parent of the right egg group |
| Tutor | `tutor` | Taught by a move tutor NPC (DLC or in-game location) |

### VGC Legality for Each Method

```
Level-up:   Always legal (Pokémon naturally has this move)
TM:         Legal for Reg G; must be obtained via the TM machine in SV
Egg Move:   Legal; must be bred into the Pokémon (complicates some combinations)
Tutor:      Legal if available in SV base game or DLC the game allows
```

---

## Legality Notes

### Egg Move + TM Combinations

Some move combinations require breeding:

```
Rillaboom learning Fake Out:
→ Grookey learns Fake Out at Level 1 via level-up
→ Evolve through Thwackey → Rillaboom (keeps Fake Out)
→ Rillaboom can then learn Grassy Surge TMs simultaneously ✅

Incineroar with Close Combat:
→ Close Combat is an egg move from Compatible Group (Field)
→ Can be combined with Fake Out + Parting Shot ✅
```

### Paradox Pokémon Learnsets

Paradox Pokémon (Iron/Ancient series) have smaller learnsets than their regular counterparts:

```
Flutter Mane — learns: Moonblast, Shadow Ball, Mystical Fire, Dazzling Gleam, 
               Charm, Draining Kiss, Disarming Voice, Icy Wind + TMs
Flutter Mane cannot learn: Trick Room, Tailwind, Protect (YES it can — Protect via TM)
```

### Tera Blast

Every Pokémon in Gen 9 can learn Tera Blast via TM. It always uses the holder's Tera type, and uses the higher of Attack or Special Attack when computing damage.

---

## How to Use

```bash
git clone https://github.com/twjojo/pokemon-learnset-database
cd pokemon-learnset-database

# Look up a Pokémon's learnset
node cli.js --pokemon incineroar

# Check if a Pokémon can learn a specific move
node cli.js --pokemon koraidon --can-learn earthquake

# Find all Pokémon that can learn a move
node cli.js --move "fake out"

# List all TM moves for a Pokémon
node cli.js --pokemon cresselia --method tm
```

---

## Related Tools

- [VGC damage calculator — pokestats.cc](https://pokestats.cc/pokedex/damage-calculator) — Calculate damage for any move a Pokémon can legally learn at Level 50
- [@pkmn/data](https://github.com/pkmn/ps) — TypeScript package for Gen 9 learnset data with full Showdown compatibility
- [Bulbapedia Learnset Pages](https://bulbapedia.bulbagarden.net) — Authoritative source for learnset data per generation

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) to add missing learnset entries, fix incorrect data, or contribute DLC move tutor data.

---

## License

MIT License.
