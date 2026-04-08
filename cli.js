#!/usr/bin/env node
// Pokémon Learnset Database CLI
// Usage: node cli.js [--pokemon <name> | --move <name> | --can-learn]

// Sample dataset of key VGC Pokémon
const learnsets = {
  "incineroar": {
    id: 727, name: "Incineroar",
    levelUp: ["Fake Out", "Scratch", "Growl", "Ember", "Torment", "Bite", "Fire Fang", "Darkest Lariat", "Cross Chop", "Parting Shot", "Flare Blitz", "Outrage"],
    tm: ["Body Slam", "Brick Break", "Bulk Up", "Crunch", "Earthquake", "Fire Blast", "Focus Blast", "Knock Off", "Leech Life", "Low Sweep", "Payback", "Shadow Claw", "Taunt", "Tera Blast", "Thunder Punch"],
    egg: ["Close Combat", "Helping Hand"],
    tutor: ["Heat Wave", "Hyper Voice", "Superpower"],
  },
  "koraidon": {
    id: 1007, name: "Koraidon",
    levelUp: ["Tackle", "Leer", "Ember", "Bite", "Dragon Breath", "Flamethrower", "Crunch", "Dragon Claw", "Flare Blitz", "Collision Course", "Outrage", "Close Combat", "Dragon Dance", "Taunt"],
    tm: ["Body Press", "Brick Break", "Dragon Claw", "Dragon Dance", "Earthquake", "Fire Blast", "High Horsepower", "Iron Head", "Low Kick", "Protect", "Rock Slide", "Scale Shot", "Stomping Tantrum", "Tera Blast", "Thunder Punch", "U-turn"],
    egg: [],
    tutor: ["Heat Wave", "Superpower"],
  },
  "amoonguss": {
    id: 591, name: "Amoonguss",
    levelUp: ["Absorb", "Growth", "Astonish", "Poison Powder", "Stun Spore", "Mega Drain", "Ingrain", "Spore", "Rage Powder", "Giga Drain", "Toxic", "Synthesis", "Clear Smog", "Pollen Puff"],
    tm: ["Acid Spray", "After You", "Dazzling Gleam", "Energy Ball", "Facade", "Giga Drain", "Hex", "Imprison", "Pollen Puff", "Protect", "Rest", "Shadow Ball", "Sludge Bomb", "Sleep Talk", "Tera Blast"],
    egg: ["Endure", "Gastro Acid", "Seed Bomb"],
    tutor: ["Foul Play"],
  },
  "cresselia": {
    id: 488, name: "Cresselia",
    levelUp: ["Confusion", "Double Team", "Safeguard", "Mist", "Aurora Beam", "Future Sight", "Moonlight", "Moonblast", "Trick Room", "Lunar Blessing"],
    tm: ["Calm Mind", "Dazzling Gleam", "Ice Beam", "Icy Wind", "Light Screen", "Moonblast", "Protect", "Psychic", "Reflect", "Shadow Ball", "Sleep Talk", "Stored Power", "Tera Blast", "Thunder Wave", "Trick Room"],
    egg: [],
    tutor: ["After You", "Helping Hand", "Icy Wind", "Skill Swap"],
  },
  "tornadus": {
    id: 641, name: "Tornadus",
    levelUp: ["Gust", "Swagger", "Air Cutter", "Extrasensory", "Tailwind", "Crunch", "Acrobatics", "Icy Wind", "Hyper Voice", "Hurricane", "Bleakwind Storm"],
    tm: ["Air Slash", "Bulk Up", "Facade", "Focus Blast", "Grass Knot", "Hyper Voice", "Knock Off", "Protect", "Rain Dance", "Tera Blast", "Taunt", "Torment", "U-turn"],
    egg: [],
    tutor: ["Heat Wave", "Hyper Voice", "Knock Off"],
  },
  "flutter mane": {
    id: 987, name: "Flutter Mane",
    levelUp: ["Disarming Voice", "Charm", "Confuse Ray", "Draining Kiss", "Hex", "Shadow Ball", "Moonblast", "Mystical Fire", "Dazzling Gleam"],
    tm: ["Calm Mind", "Dazzling Gleam", "Encore", "Energy Ball", "Facade", "Flash Cannon", "Ice Beam", "Icy Wind", "Imprison", "Moonblast", "Mystical Fire", "Protect", "Psyshock", "Rest", "Shadow Ball", "Sleep Talk", "Stored Power", "Tera Blast", "Thunder", "Thunderbolt", "Trick", "Will-O-Wisp"],
    egg: [],
    tutor: [],
  },
  "rillaboom": {
    id: 812, name: "Rillaboom",
    levelUp: ["Fake Out", "Scratch", "Growl", "Branch Poke", "Taunt", "Screech", "Knock Off", "Slam", "Uproar", "Endeavor", "Wood Hammer", "Boomburst", "Drum Beating", "High Horsepower"],
    tm: ["Body Slam", "Brick Break", "Bulk Up", "Crunch", "Earthquake", "Endeavor", "Energy Ball", "Facade", "Grassy Terrain", "High Horsepower", "Hyper Voice", "Knock Off", "Low Kick", "Protect", "Rock Slide", "Sleep Talk", "Solar Beam", "Stomping Tantrum", "Tera Blast", "U-turn", "Wood Hammer"],
    egg: ["Grassy Glide"],
    tutor: ["Grassy Glide", "Superpower"],
  },
};

const args = process.argv.slice(2);

function findPokemon(name) {
  const key = name.toLowerCase();
  return learnsets[key] || Object.values(learnsets).find(p => p.name.toLowerCase() === key);
}

if (args.includes("--pokemon")) {
  const name = args.slice(args.indexOf("--pokemon") + 1).join(" ");
  const methodFlag = args.includes("--method") ? args[args.indexOf("--method") + 1] : null;
  const pokemon = findPokemon(name);

  if (!pokemon) {
    console.log(`\nPokémon "${name}" not found in dataset.`);
    console.log(`Available: ${Object.keys(learnsets).join(", ")}`);
  } else {
    if (methodFlag) {
      const methods = { levelup: "levelUp", tm: "tm", egg: "egg", tutor: "tutor" };
      const key = methods[methodFlag.toLowerCase()];
      if (!key) { console.log("Methods: levelup, tm, egg, tutor"); }
      else {
        console.log(`\n${pokemon.name} — ${methodFlag.toUpperCase()} moves:\n`);
        (pokemon[key] || []).forEach(m => console.log(`  ${m}`));
        console.log();
      }
    } else {
      console.log(`\n=== ${pokemon.name} (#${pokemon.id}) Learnset ===\n`);
      console.log(`Level-up (${pokemon.levelUp.length}): ${pokemon.levelUp.join(", ")}`);
      console.log(`\nTM (${pokemon.tm.length}): ${pokemon.tm.join(", ")}`);
      if (pokemon.egg.length) console.log(`\nEgg (${pokemon.egg.length}): ${pokemon.egg.join(", ")}`);
      if (pokemon.tutor.length) console.log(`\nTutor (${pokemon.tutor.length}): ${pokemon.tutor.join(", ")}`);
      console.log();
    }
  }

} else if (args.includes("--can-learn")) {
  const pokemonName = args[args.indexOf("--can-learn") - 1];
  const moveName = args.slice(args.indexOf("--can-learn") + 1).join(" ").toLowerCase();
  const pokemon = findPokemon(pokemonName);

  if (!pokemon) { console.log(`Pokémon "${pokemonName}" not found.`); }
  else {
    const allMoves = [...pokemon.levelUp, ...pokemon.tm, ...pokemon.egg, ...pokemon.tutor];
    const match = allMoves.find(m => m.toLowerCase() === moveName);
    if (match) {
      const method = pokemon.levelUp.map(m => m.toLowerCase()).includes(moveName) ? "Level-up" :
                     pokemon.tm.map(m => m.toLowerCase()).includes(moveName) ? "TM" :
                     pokemon.egg.map(m => m.toLowerCase()).includes(moveName) ? "Egg Move" : "Tutor";
      console.log(`\n✅ ${pokemon.name} can learn ${match} (${method})\n`);
    } else {
      console.log(`\n❌ ${pokemon.name} cannot learn ${moveName}\n`);
    }
  }

} else if (args.includes("--move")) {
  const moveName = args.slice(args.indexOf("--move") + 1).join(" ").toLowerCase();
  const learners = Object.values(learnsets).filter(p => {
    const all = [...p.levelUp, ...p.tm, ...p.egg, ...p.tutor];
    return all.some(m => m.toLowerCase() === moveName);
  });
  if (learners.length === 0) {
    console.log(`\nNo Pokémon in dataset learn "${moveName}"`);
  } else {
    console.log(`\nPokémon that can learn ${moveName}:\n`);
    learners.forEach(p => {
      const method = p.levelUp.map(m => m.toLowerCase()).includes(moveName) ? "Level-up" :
                     p.tm.map(m => m.toLowerCase()).includes(moveName) ? "TM" :
                     p.egg.map(m => m.toLowerCase()).includes(moveName) ? "Egg" : "Tutor";
      console.log(`  ${p.name} (${method})`);
    });
    console.log();
  }

} else {
  console.log(`
Pokémon Learnset Database CLI

Usage:
  node cli.js --pokemon <name>                   Show full learnset
  node cli.js --pokemon <name> --method <type>   Show specific method (levelup/tm/egg/tutor)
  node cli.js --pokemon <name> --can-learn <move> Check if can learn a move
  node cli.js --move <name>                      Find all Pokémon that learn a move

Available Pokémon: ${Object.keys(learnsets).join(", ")}

Examples:
  node cli.js --pokemon incineroar
  node cli.js --pokemon koraidon --method tm
  node cli.js --pokemon incineroar --can-learn "fake out"
  node cli.js --move "trick room"
`);
}
