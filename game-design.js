export const GAME_DESIGN = {
  title: "Adventure Card Game System",
  subtitle:
    "A modular design reference for a card-driven RPG that supports PvP, PvE, Team-vs-Team, and Team-vs-Environment while preserving one shared combat engine.",

  layers: [
    {
      id: "combat",
      label: "Card Combat",
      summary:
        "The atomic game: heroes use cards, equipment, resources, positioning, and level growth to resolve encounters.",
      tabs: [
        {
          id: "core",
          label: "Core Loop",
          intro: {
            title: "Design principle:",
            text: "You do not merely play a deck; you play an RPG character whose deck represents the abilities and equipment they may develop during the encounter or adventure."
          },
          blocks: [
            {
              type: "stats",
              title: "Visible Hero Resources",
              items: [
                { name: "HP", text: "Persistent survival resource. Reaching 0 causes defeat or a downed state." },
                { name: "Mana / Stamina", text: "Short-term resources used to cast spells and perform stronger physical actions." },
                { name: "XP", text: "Earned during play; fills the level bar and produces mid-match growth." },
                { name: "Equipment + Inventory", text: "Persistent loadout and finite resources that remain visible on the hero sheet." }
              ]
            },
            {
              title: "Encounter Goal",
              paragraphs: [
                "In a standalone duel, reduce the opposing hero to 0 HP or satisfy a scenario-specific victory condition.",
                "In an Adventure, survival matters beyond the encounter: spending 20 HP and two potions to win may be strategically worse than retreating."
              ]
            },
            {
              title: "Constructed-Roguelike Deck",
              paragraphs: [
                "A player builds an Adventure Deck, perhaps 30 cards, but does not begin with the entire deck active.",
                "The run samples from this player-selected pool. Level-ups, trainers, loot, and events reveal a few choices; selected cards join the active deck for the rest of the Adventure."
              ],
              example:
                "Level Up: choose Power Strike, Parry, or Traveler's Boots. The player controls the pool through deckbuilding, but adapts to the random subset offered during play."
            },
            {
              type: "flow",
              title: "Basic Encounter Rhythm",
              steps: ["Start Turn", "Refresh", "Draw", "Actions", "Movement / Position", "End Effects"]
            }
          ]
        },
        {
          id: "turn-order",
          label: "Turn Order",
          blocks: [
            {
              title: "1v1 Turn Structure",
              numbered: [
                "Start Phase — resolve start-of-turn effects and refresh basic action capacity.",
                "Resource Phase — regenerate Mana/Stamina according to the format.",
                "Draw Phase — draw or refill toward the normal hand size.",
                "Action Phase — play attacks, defenses, skills, items, equipment, and movement.",
                "End Phase — statuses tick, temporary defenses expire, and control passes."
              ]
            },
            {
              title: "Actions",
              paragraphs: [
                "A simple baseline is three Actions per hero turn. Most cards cost one Action and may additionally consume Mana, Stamina, inventory charges, or another resource.",
                "This keeps HP, Mana, Stamina, and XP meaningful without turning every turn into excessive accounting."
              ]
            },
            {
              title: "Reactions",
              paragraphs: [
                "Reaction cards can be played during an enemy action: Block, Dodge, Counterspell, Intercept, Guard Ally, and similar effects.",
                "Reactions prevent the non-active side from becoming passive during long turns and are especially important in team play."
              ]
            }
          ]
        },
        {
          id: "cards",
          label: "Card Types",
          blocks: [
            {
              title: "Attack",
              paragraphs: ["Direct offensive actions such as Slash, Arrow Shot, Fireball, Shield Bash, and Cleave."]
            },
            {
              title: "Defense",
              paragraphs: ["Blocks, dodges, barriers, counters, cover, and damage reduction."]
            },
            {
              title: "Skill",
              paragraphs: ["Combat or exploration verbs such as Sprint, Lockpick, Investigation, Stealth, Athletics, Persuasion, Healing, or Arcana."]
            },
            {
              title: "Equipment",
              paragraphs: ["Weapons, armor, off-hands, accessories, and other persistent objects placed into visible equipment slots."]
            },
            {
              title: "Item",
              paragraphs: ["Consumables and carried resources: potions, bombs, food, keys, scrolls, antidotes, and tools."]
            },
            {
              title: "Talent",
              paragraphs: ["Persistent character-development cards such as Berserker Training, Duelist Stance, Necromancy, or Field Medic."]
            },
            {
              title: "Reaction",
              paragraphs: ["Cards specifically designed to interrupt, defend, redirect, or answer an opponent's action."]
            },
            {
              title: "Environment Interaction",
              paragraphs: ["Cards that explicitly use the current Location: Take Cover, Leap the Gap, Search Ruins, Hold the Bridge, or Ignite Oil."]
            }
          ]
        },
        {
          id: "equipment",
          label: "Equipment & Inventory",
          blocks: [
            {
              title: "Equipment Slots",
              bullets: [
                "Weapon",
                "Off-hand",
                "Head",
                "Armor",
                "Accessory"
              ],
              paragraphs: [
                "Equipment remains visible and modifies many other cards through shared RPG statistics rather than acting as a temporary anonymous buff."
              ]
            },
            {
              title: "Inventory",
              paragraphs: [
                "Inventory is separate from the draw pile. A hero might have four visible slots and activate carried items directly by spending an Action.",
                "This creates meaningful finite-resource decisions and makes loot feel like physical possessions."
              ]
            },
            {
              title: "Attribute Scaling",
              paragraphs: [
                "Cards should often reference STR, DEX, INT, VIT, Weapon Damage, Armor, or other hero statistics.",
                "Raising STR therefore improves an entire family of cards instead of only changing one isolated effect."
              ]
            }
          ]
        },
        {
          id: "locations",
          label: "Locations & Position",
          blocks: [
            {
              title: "Small Environment System",
              paragraphs: [
                "A battle uses modular illustrated Location cards instead of a fully rendered world. Locations connect through edges or paths and form the tactical geography of the encounter.",
                "Characters occupy a Location rather than an exact square. This keeps movement meaningful while remaining inexpensive to build and easy to display on the web."
              ]
            },
            {
              title: "Example Battlefield",
              paragraphs: [
                "A five-location battlefield might contain Tower, Forest, Bridge, Ruins, and Camp.",
                "Tower improves ranged attacks; Forest improves evasion; Camp improves Rest; Bridge constrains passage; Ruins can be searched once for loot."
              ]
            },
            {
              title: "Engagement",
              paragraphs: [
                "Characters in the same Location can normally use melee actions against each other. Ranged cards may target connected or nearby Locations according to Range.",
                "Moving away from an engaged enemy may provoke a Reaction unless the hero Disengages, Retreats, Teleports, or uses another escape effect."
              ]
            },
            {
              title: "Running Away",
              paragraphs: [
                "In standalone ranked PvP, fleeing can count as concession. In Adventures, retreat is a normal RPG decision.",
                "An escape attempt can compare DEX, movement effects, Location exits, and pursuit reactions rather than forcing every fight to end in death."
              ]
            }
          ]
        },
        {
          id: "coop",
          label: "Co-op & Team Rules",
          intro: {
            title: "Unification rule:",
            text: "Do not create a second combat game for co-op. Each hero keeps an individual hand, HP, equipment, inventory, and resource bars; only initiative and resource pacing change."
          },
          blocks: [
            {
              type: "modes",
              title: "Supported Formats",
              items: [
                { name: "PvP", text: "1 hero vs 1 hero." },
                { name: "PvE", text: "1 hero vs one or more AI enemies." },
                { name: "TvT", text: "2 heroes vs 2 heroes using alternating initiative." },
                { name: "TvE", text: "2 heroes vs an AI encounter or dungeon." }
              ]
            },
            {
              title: "Recommended Team Initiative",
              paragraphs: [
                "Use alternating individual turns rather than letting a whole team take consecutive full turns.",
                "Example TvT order: Team A Hero 1 → Team B Hero 1 → Team A Hero 2 → Team B Hero 2. Next round, initiative can rotate so the same hero does not always act first."
              ],
              example:
                "Round 1: A1 → B1 → A2 → B2. Round 2: B2 → A2 → B1 → A1. A simpler implementation can rotate the starting seat each round."
            },
            {
              title: "TvE Initiative",
              paragraphs: [
                "Use the same alternating-seat concept: Hero A → Enemy Group 1 → Hero B → Enemy Group 2.",
                "A boss can occupy one or more enemy initiative slots depending on complexity. Minor enemies may share a group turn driven by one behavior deck."
              ]
            },
            {
              title: "Resource Pacing",
              paragraphs: [
                "Each hero owns separate Mana/Stamina; teammates never draw from a shared pool.",
                "To keep a two-hero team from producing twice the actions of a solo hero, team formats can regenerate only about half the normal per-turn resource amount while preserving each hero's maximum pool."
              ],
              example:
                "Solo: regenerate 2 Mana each turn. Team format: each hero regenerates 1 Mana on their own turn. Both heroes remain independently playable, but the team does not simply double spell output."
            },
            {
              title: "Actions vs Resource Regeneration",
              paragraphs: [
                "Do not necessarily halve everything. Heroes may still receive their normal Action count while premium cards are constrained through slower Mana/Stamina recovery.",
                "This preserves movement, basic attacks, item use, guarding, and teamwork while preventing explosive double-caster turns."
              ]
            },
            {
              title: "Team Reactions",
              paragraphs: [
                "A hero may play certain Reactions during an ally's or enemy's turn: Guard Ally, Intercept, Heal Reaction, Counterspell, Covering Fire.",
                "To prevent four-player interruption chains, each hero can receive one Reaction opportunity between their own turns unless a card explicitly grants more."
              ]
            },
            {
              title: "Downed Allies",
              paragraphs: [
                "In team formats, reaching 0 HP can place a hero in a Downed state rather than immediately removing them.",
                "An ally may spend an Action, item, or healing card to revive them. If the entire team is down simultaneously, the team loses."
              ]
            },
            {
              title: "Shared Objectives, Separate Heroes",
              paragraphs: [
                "Teammates can share the scenario objective and map progression while retaining separate XP bars, hands, equipment, inventory, HP, Mana, and deck growth.",
                "This is analogous to two RPG characters adventuring together rather than one enlarged combined player."
              ]
            }
          ]
        },
        {
          id: "example",
          label: "Example Duel",
          blocks: [
            {
              title: "Opening",
              paragraphs: [
                "Rowan the Knight and Lyra the Mage begin at Level 1 with only a small active subset of their constructed Adventure Decks.",
                "Rowan equips Traveler's Boots. Lyra uses a low-cost spell and moves into the Ruins to search."
              ]
            },
            {
              title: "Midgame Growth",
              paragraphs: [
                "Rowan earns enough XP to reach Level 2 and is offered Power Strike, Shield Bash, or Battle Cry. He selects Shield Bash.",
                "Lyra later selects Mana Shield at her own level-up. The same decks could produce different choices in another match."
              ]
            },
            {
              title: "Endgame Tension",
              paragraphs: [
                "Lyra falls to 7 HP while Rowan has 12 HP, but Lyra is one XP away from Level 5 and a possible ultimate ability.",
                "Rowan's tactical problem is no longer only damage efficiency; he must prevent the action that would let Lyra level before he can finish the duel."
              ]
            }
          ]
        }
      ]
    },

    {
      id: "adventure",
      label: "RPG Adventure",
      summary:
        "The larger run: a sequence of locations, encounters, choices, loot, rests, and character growth powered by the same card-combat system.",
      tabs: [
        {
          id: "structure",
          label: "Adventure Structure",
          blocks: [
            {
              type: "flow",
              title: "Adventure Loop",
              steps: ["Enter Location", "Explore", "Encounter / Event", "Loot / Choice", "Travel", "Rest or Risk", "Boss / Goal"]
            },
            {
              title: "Persistence Within a Run",
              bullets: [
                "HP carries between encounters.",
                "Inventory and consumables carry between encounters.",
                "Equipment carries between encounters.",
                "Acquired active cards remain for the Adventure.",
                "XP and levels remain for the Adventure.",
                "Temporary encounter statuses normally clear."
              ]
            },
            {
              title: "Reset Between Runs",
              paragraphs: [
                "The constructed Adventure Deck remains part of the player's collection, but the particular cards acquired, equipment found, and level path reset when the Adventure ends.",
                "This preserves roguelike variation without deleting the player's deckbuilding identity."
              ]
            }
          ]
        },
        {
          id: "progression",
          label: "Growth & Loot",
          blocks: [
            {
              title: "XP",
              paragraphs: [
                "XP can come from combat, exploration, successful skill use, discovering secrets, helping allies, or scenario objectives.",
                "Level thresholds should be predictable enough to create tactical tension: both sides can see when a hero is close to becoming stronger."
              ]
            },
            {
              title: "Level-Up Choices",
              bullets: [
                "Choose one of several sampled cards from the Adventure Deck.",
                "Gain or choose an Attribute increase.",
                "At milestone levels, select a specialization such as Guardian, Berserker, Duelist, Necromancer, or Field Medic."
              ]
            },
            {
              title: "Loot",
              paragraphs: [
                "Treasure can provide equipment, inventory items, temporary relics, keys, currency, or opportunities to upgrade an existing card.",
                "Loot should create decisions about inventory capacity and build direction rather than only giving automatic numerical upgrades."
              ]
            }
          ]
        },
        {
          id: "exploration",
          label: "Exploration & Skills",
          blocks: [
            {
              title: "RPG Verbs",
              paragraphs: [
                "Noncombat cards let players solve locations in different ways. Athletics crosses a collapsed path; Lockpick opens a chest; Investigation reveals a hidden route; Persuasion changes an NPC outcome; Arcana can neutralize a magical hazard."
              ]
            },
            {
              title: "Deckbuilding Tension",
              paragraphs: [
                "A deck packed with combat cards may dominate direct fights but struggle to exploit a dungeon.",
                "A utility-heavy deck may progress through secrets, shortcuts, resources, and alternate solutions efficiently enough to become stronger before the next duel."
              ]
            },
            {
              title: "Rest",
              paragraphs: [
                "Rest restores some combination of HP, Mana, Stamina, or cards, but costs time or advances a danger clock.",
                "This turns downtime into a strategic choice rather than free healing."
              ]
            },
            {
              title: "Retreat",
              paragraphs: [
                "Because health and consumables persist, retreat is strategically legitimate. Players may flee a monster, hostile player, or dangerous room to preserve resources."
              ]
            }
          ]
        },
        {
          id: "pve",
          label: "PvE & Monster Decks",
          blocks: [
            {
              title: "Premade Monster Types",
              paragraphs: [
                "Common monsters can ship with standardized behavior decks so a dungeon creator can place them without designing AI logic.",
                "A Skeleton Guard might use Slash, Block, Advance, Shield Bash, Retreat, and Call Skeleton."
              ]
            },
            {
              title: "DM-Created Monsters",
              paragraphs: [
                "Advanced creators can construct a custom Monster Deck from an allowed card pool, set stats, select a behavioral style, and attach loot or encounter rewards."
              ]
            },
            {
              title: "Behavior Profiles",
              bullets: [
                "Aggressive — prioritizes damage and pursuit.",
                "Defensive — protects a location or ally.",
                "Skirmisher — attacks and retreats.",
                "Support — heals, buffs, summons, or controls.",
                "Boss — uses phases, scripted thresholds, or multiple initiative slots."
              ]
            }
          ]
        },
        {
          id: "multiplayer",
          label: "Adventure Multiplayer",
          blocks: [
            {
              title: "Co-op Adventure",
              paragraphs: [
                "Two heroes traverse the same Location chain, keep separate character sheets, and share dungeon objectives.",
                "They may enter encounters together, split briefly onto different branches, trade certain items, rescue downed allies, and specialize into complementary roles."
              ]
            },
            {
              title: "Competitive Adventure",
              paragraphs: [
                "Multiple heroes may enter the same dungeon from different locations or pursue the same objective. Meeting another player can trigger PvP using the same core encounter rules."
              ]
            },
            {
              title: "Resource Consequences",
              paragraphs: [
                "Winning a PvP encounter at 4 HP can still be a poor Adventure outcome if a boss remains ahead. A player who successfully escapes may preserve enough resources to win the larger scenario."
              ]
            }
          ]
        }
      ]
    },

    {
      id: "world",
      label: "World Creation",
      summary:
        "A low-cost DM/editor layer built from modular illustrated Location cards rather than a 3D world editor.",
      tabs: [
        {
          id: "map",
          label: "Location Map",
          blocks: [
            {
              title: "Location Cards as Rooms",
              paragraphs: [
                "The DM creates a journey by arranging illustrated Location cards and connecting their exits. A card can represent a room, road, courtyard, cave, bridge, forest clearing, village, tower, campsite, crypt, or other meaningful place."
              ]
            },
            {
              title: "Graph Instead of Grid",
              paragraphs: [
                "The dungeon can be represented primarily as a graph: each Location is a node and each legal path is an edge.",
                "This allows branching, loops, locked shortcuts, secret exits, one-way passages, and alternate routes without requiring a complex map renderer."
              ]
            },
            {
              title: "Location Properties",
              bullets: [
                "Illustration / theme",
                "Exits and connections",
                "Terrain tags",
                "Encounter slots",
                "Loot slots",
                "Event slots",
                "Interactable slots",
                "Rest / sanctuary rules",
                "Entry and exit conditions"
              ]
            }
          ]
        },
        {
          id: "encounters",
          label: "Encounters",
          blocks: [
            {
              title: "Populate a Location",
              paragraphs: [
                "The DM attaches monsters, NPCs, hazards, events, objectives, and loot to a Location card.",
                "A simple creator flow might be: choose Location → choose encounter → choose monster type/deck → choose reward → choose exits."
              ]
            },
            {
              title: "Premade Encounter Bundles",
              paragraphs: [
                "For fast creation, encounters can be packaged as reusable modules such as Skeleton Patrol, Bandit Ambush, Merchant Camp, Arcane Puzzle, Healing Shrine, or Necromancer Boss."
              ]
            },
            {
              title: "Difficulty Budget",
              paragraphs: [
                "Each monster, hazard, and reward can have a numeric encounter value. The editor can show an estimated difficulty total without requiring the DM to understand every balance equation."
              ]
            }
          ]
        },
        {
          id: "logic",
          label: "Rules & Branching",
          blocks: [
            {
              title: "Simple Conditions",
              paragraphs: [
                "The editor can support lightweight IF/THEN rules rather than scripting."
              ],
              example:
                "IF player has Crypt Key → unlock North Exit. IF Necromancer defeated → reveal Treasure Vault. IF Investigation succeeds → reveal Secret Passage."
            },
            {
              title: "Events",
              paragraphs: [
                "Events can present card-driven or stat-driven choices: fight, persuade, bribe, sneak, investigate, rest, sacrifice an item, or leave."
              ]
            },
            {
              title: "Scenario Objectives",
              bullets: [
                "Defeat a boss.",
                "Reach an exit.",
                "Recover an artifact.",
                "Rescue an NPC.",
                "Survive a number of encounters.",
                "Beat another team to the objective.",
                "Escape after triggering a dungeon-wide danger state."
              ]
            }
          ]
        },
        {
          id: "kits",
          label: "World Kits",
          blocks: [
            {
              title: "Marketplace Connection",
              paragraphs: [
                "A World Kit can supply a family of themed Location cards, encounter art, props, hazards, NPCs, and optional monster packages.",
                "A Venice kit might contain Canal, Stone Bridge, Piazza, Café, Palazzo, Dock, Narrow Alley, Market, Bell Tower, and Gondola Landing locations."
              ]
            },
            {
              title: "Mechanical Identity",
              paragraphs: [
                "World Kits should not be purely visual. Their Location cards can encourage distinctive dungeon structures: Venice rewards connected routes and bridges; Camelot emphasizes gates, courtyards, towers, and central strongholds; Desert emphasizes distance, exposure, scarce rest points, and navigation."
              ]
            },
            {
              title: "Low-Cost Presentation",
              paragraphs: [
                "The editor can remain primarily 2D: drag Location cards onto a canvas, connect them with lines, and configure each card through side panels.",
                "Because the illustration is modular and reusable, a dungeon can feel authored without requiring a custom 3D scene."
              ]
            }
          ]
        },
        {
          id: "example",
          label: "Example Dungeon",
          blocks: [
            {
              title: "Crypt of the Broken Crown",
              paragraphs: [
                "Entry Road connects to a Courtyard. The Courtyard branches toward a Guard Tower and a Crypt Entrance. The Crypt loops back toward a Great Hall, which connects to the Boss Chamber.",
                "A Secret Passage links the Tower directly to the Great Hall if discovered through Investigation."
              ]
            },
            {
              title: "Encounter Population",
              bullets: [
                "Courtyard — 2 Skeleton Guards.",
                "Guard Tower — locked chest + Archer Skeleton.",
                "Crypt — Arcana event + Undead swarm.",
                "Great Hall — Sanctuary if the bell mechanism is repaired.",
                "Boss Chamber — Necromancer with a custom boss deck."
              ]
            },
            {
              title: "Co-op Variation",
              paragraphs: [
                "Two heroes may split at the Courtyard. One clears the Tower while the other explores the Crypt. They reunite at the Great Hall, trade loot, Rest, and enter the boss encounter together."
              ]
            }
          ]
        }
      ]
    },

    {
      id: "architecture",
      label: "System Overview",
      summary:
        "The three-layer architecture that keeps every game mode connected and lets new content plug into the same rules.",
      tabs: [
        {
          id: "layers",
          label: "Three Layers",
          blocks: [
            {
              title: "Layer 1 — Card Combat",
              paragraphs: [
                "The atomic encounter engine: heroes, cards, HP, resources, equipment, XP, reactions, and Location positioning.",
                "Typical encounter length: roughly 5–10 minutes."
              ]
            },
            {
              title: "Layer 2 — RPG Adventure",
              paragraphs: [
                "A sequence of encounters, exploration, loot, rests, level-ups, and decisions. Character state persists through the run.",
                "Typical session length: roughly 30–90+ minutes depending on scenario."
              ]
            },
            {
              title: "Layer 3 — World Creation",
              paragraphs: [
                "The DM/editor layer: arrange modular Location cards, connect routes, place encounters, attach monster decks, define loot, and add lightweight branching conditions."
              ]
            },
            {
              type: "flow",
              title: "Content Reuse",
              text: "The same pieces move through every layer.",
              steps: ["World Kit", "Location Cards", "Adventure Map", "Encounter", "Card Combat"]
            }
          ]
        },
        {
          id: "formats",
          label: "Game Formats",
          blocks: [
            {
              type: "modes",
              title: "One Engine, Four Primary Formats",
              items: [
                { name: "PvP", text: "Standalone 1v1 hero duel on a small Location map." },
                { name: "PvE", text: "Solo hero explores and fights AI monster decks." },
                { name: "TvT", text: "Two-player teams use alternating individual initiative." },
                { name: "TvE", text: "Two heroes cooperate through AI encounters and a shared Adventure." }
              ]
            },
            {
              title: "Why This Scales",
              paragraphs: [
                "The hero sheet does not change between modes. The deck rules do not change. Equipment and inventory do not change. Locations do not change.",
                "Team formats primarily change initiative, resource regeneration, ally-targeting rules, and downed/revive behavior."
              ]
            }
          ]
        },
        {
          id: "principles",
          label: "Design Principles",
          blocks: [
            {
              title: "RPG First",
              paragraphs: [
                "The game should feel like controlling an adventurer who happens to express actions through cards, not like a conventional card battler decorated with RPG meters."
              ]
            },
            {
              title: "Persistent Consequences",
              paragraphs: [
                "HP, consumables, equipment, position, and deck growth matter after a fight. This creates reasons to flee, rest, negotiate, or avoid unnecessary battles."
              ]
            },
            {
              title: "Random Growth, Player-Chosen Pool",
              paragraphs: [
                "The roguelike randomness comes from which options appear during the run; player agency comes from constructing the pool from which those options are drawn."
              ]
            },
            {
              title: "Low-Cost Worldbuilding",
              paragraphs: [
                "Location cards provide enough spatial structure for dungeons, routes, chokepoints, exploration, and storytelling without the cost of a full 3D editor."
              ]
            },
            {
              title: "Co-op Without a Second Game",
              paragraphs: [
                "Each teammate remains a complete independent RPG character. Balance comes from alternating initiative and slower per-hero resource regeneration rather than merging two players into one shared hand or mana bar."
              ]
            },
            {
              title: "Marketplace-Friendly Modularity",
              paragraphs: [
                "New World Kits, hero archetypes, monster decks, encounter bundles, and Location sets can all extend the ecosystem without rewriting the core rules."
              ]
            }
          ]
        }
      ]
    }
  ]
};
