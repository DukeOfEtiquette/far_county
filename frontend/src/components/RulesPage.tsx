import { useEffect, type FC } from 'react';
import { useLocation } from 'react-router-dom';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Token {
  type:
    | 'heading'
    | 'p'
    | 'ul'
    | 'ol'
    | 'bonusTable'
    | 'monsterTable'
    | 'monsterRareTable';
  level?: number;
  text?: string;
  items?: string[];
}

const tokens: Token[] = [
  {
    type: 'heading',
    level: 1,
    text: 'FAR COUNTY',
  },
  {
    type: 'p',
    text: 'Designed and Written by Stephen Parkin www.smparkin.com/games/fc',
  },
  {
    type: 'p',
    text: 'Version: 2025.06.19',
  },
  {
    type: 'heading',
    level: 2,
    text: 'CORE RULES',
  },
  {
    type: 'p',
    text: 'A d100 (d%) roll-under, skill-based task resolution system for classic exploration-style adventure gaming. This living rules document assumes some familiarity with classic-style ("old school") gaming. In particular, it presumes a traditional division of roles between players and a Referee, with the latter responsible for characterizing the fictional world and its inhabitants, as well as for creating interesting, dangerous situations for the characters to engage with, and for impartially adjudicating fictional actions and allowing the consequences of the player\'s choices to unspool with neither fear nor favor.',
  },
  {
    type: 'p',
    text: "The game assumes a high degree of autonomy from the players, since the Referee does not prepare scripted stories or plots. Additionally, it expects that fictional social interactions—a key part of the game—will be resolved solely through roleplaying (not via dice throws). It also presumes that relevant information about the world will be developed through roleplaying at both the player and character levels, e.g. through open conversation, probing questions, and the characters' fictional activity—again, not through simple dice rolls.",
  },
  {
    type: 'p',
    text: 'Players are allowed (and encouraged) to generate multiple characters, called their character stable. At the beginning of each session, players choose one of their available characters to act as their avatar for the session, along with any companions and followers associated with that primary character. All other characters in their stable are considered to be unavailable and "off screen" during the session.',
  },
  {
    type: 'p',
    text: 'During the course of the campaign, the players as a group will unlock new classes that can be used for future characters. They will also shape the setting, including by allying with (or against) various factions, constructing strongholds, establishing businesses or political interests, and otherwise immersing themselves in a dynamic fictional world.',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Classes, Templates, and Advances',
  },
  {
    type: 'p',
    text: "Each character belongs to an class that has been unlocked during the campaign. Classes provide a bonus to certain Skills, and also a list of Advances that can be chosen to improve the character's powers. Players may choose one new Advance for their character at the end of every session.",
  },
  {
    type: 'p',
    text: 'The campaign begins with just one Class unlocked:',
  },
  {
    type: 'p',
    text: '**Adventurer**',
  },
  {
    type: 'ul',
    items: [
      'Class Skill Bonus: +10% Luck',
      'Cheat Death: The next time you would die, toss a coin. On success, you must cross out this Advance, but you survive. On failure, you perish.',
    ],
  },
  {
    type: 'p',
    text: 'When you die (or at any other time you wish), you may create a new character of any class that the party has unlocked through play. In the course of play, characters may also gain "templates" that stack with their class and provide additional options for Advances (and sometimes other additional rules).',
  },
  {
    type: 'p',
    text: 'Creating a New Character',
  },
  {
    type: 'ol',
    items: ['Generate your Starting Skill Ratings'],
  },
  {
    type: 'p',
    text: 'Choose two Skills to set at 60%, two at 50%, and two at 40%. Then, set the remainder to 20%. Finally, improve each Skill by +1d10%.',
  },
  {
    type: 'ol',
    items: ['Class'],
  },
  {
    type: 'p',
    text: "Choose a Class for your character (from any unlocked in the campaign). Improve your Skills by the specified amounts, then choose and gain a single Advance from the class's list. Follow any other instructions listed in the class writeup.",
  },
  {
    type: 'ol',
    items: ['Lore'],
  },
  {
    type: 'p',
    text: 'Choose one Lore for your character.',
  },
  {
    type: 'ol',
    items: ['Starting Gear'],
  },
  {
    type: 'p',
    text: 'Each character begins with appropriate clothing, a backpack and basic survival gear (knife, canteen, blanket, pack, fire starter, etc.), one weapon of their choice, two units of Quantum Supplies, and $10.',
  },
  {
    type: 'ol',
    items: ['Combat Scores'],
  },
  {
    type: 'p',
    text: "Set your maximum Hit Protection (HP) to 8+[Grit Bonus]. Set Dodge to [Agility Bonus] and Guard to [Brawling Bonus]. Record your weapons' Bonus Hits.",
  },
  {
    type: 'heading',
    level: 2,
    text: 'Tests',
  },
  {
    type: 'p',
    text: 'Skills are rated on a scale from 01 to 100, with higher ratings better. A "test" or "throw" means the roll of two ten-sided dice (aka d100, d00, or d%), with one die always designating the tens digit of the result (10s), and the other die the ones digit (1s). The best possible roll is zero (0-0); the worst, 99 (9-9).',
  },
  {
    type: 'p',
    text: "Tests are made when characters attempt to perform challenging tasks under pressure, and when failure would impose substantive consequences. (If these conditions are not met, do not resort to a Skill test; rather, adjudicate the action's outcome normally, which usually means that the character either simply does the thing, or else that the thing is simply impossible.) Moreover, the Referee may sometimes require the company as a whole to pass a Group Test, in which all players test a Skill, with half required to pass their tests for overall success. In all cases, the results of a test stand until the situation changes substantially (so: no repeated attempts unless the situation changes).",
  },
  {
    type: 'p',
    text: 'If a throw is equal to or less than the character\'s relevant Skill (as decided by the Referee), then the test is successful, and the character achieves their intent. Any throw of 95-99, however, always counts as a failure. If the test is directly opposed by another character (a "contested test"), then the character with the higher successful throw wins the contest.',
  },
  {
    type: 'p',
    text: 'Throws may be modified by ±10%, 20%, or even 40%, based on the situation. The Referee determines any modifier that may apply to a test. (A rule of thumb: ±10% for modest factors, ±20% for major factors, ±40% for crucial factors.)',
  },
  {
    type: 'p',
    text: 'Characters score a Critical Success whenever they throw doubles (both dice show the same number) and the test is successful. The effects of a Critical depend on the type of roll being made:',
  },
  {
    type: 'ul',
    items: [
      'Saves: Completely avoid (not merely ameliorate) the negative effect.',
      'Combat: The attack inflicts twice the normal base number of Hits.',
      "Spellcasting: Saves against the spell's effect must be Critical to succeed, and the spell is automatically empowered by +1 Spell Power.",
      'Contested Skill Tests: The highest Critical result wins the contest (e.g. a Critical "22" beats any non-Critical success, no matter how high).',
      'All Other Skill Tests: Double the positive numeric result of a test, or else perform the test at hand more quickly, more effectively, by utilizing fewer resources, more safely, or so forth.',
    ],
  },
  {
    type: 'p',
    text: 'However, doubles on a failed test impose a Critical Failure: the task fails, plus an additional negative consequence or penalty is imposed on the character.',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Skills',
  },
  {
    type: 'p',
    text: "Skills represent a character's core capacities as it relates to the fantastic adventure genre. All Skills may be improved as a character develops. For pragmatic purposes, the core Skills are arranged into three categories based on their typical usage and on particular rules that reference them.",
  },
  {
    type: 'ul',
    items: [
      'Saves involve a last ditch attempt to endure or ameliorate a hazard or other peril to which a character is subjected.',
      'Combat Skills are used in combat to harm other characters.',
      'Adventuring Skills encompass all other Skills.',
    ],
  },
  {
    type: 'p',
    text: 'Six Saves are typically used in the course of play to resist common perils:',
  },
  {
    type: 'ul',
    items: [
      'Grit: toxins, shock, blood loss, paralysis, and petrification',
      'Might: feats of strength and endurance',
      'Agility: blasts, traps, evasion, dodging, reflexes, and balance',
      'Discipline: fear, mind-affecting supernatural effects, most spells',
      'Vigilance: surprise and ambushes, traps',
      'Luck: random occurrences, fortune, destiny, and fate',
    ],
  },
  {
    type: 'heading',
    level: 3,
    text: 'Saves',
  },
  {
    type: 'ul',
    items: [
      'Grit',
      'Might',
      'Agility',
      'Discipline',
      'Vigilance',
      'Luck',
      'Adventuring',
      'Bushcraft',
      'Stealth',
      'Medicine',
      'Tinkering',
      'Combat',
      'Brawling',
      'Marksmanship',
    ],
  },
  {
    type: 'p',
    text: 'Note that certain Skills are deliberately omitted from these mechanics, including Skills relating to parley (diplomacy, negotiation), learning (arcane lore, history, religion), and reading people (empathy, insight), all of which are reserved for roleplaying (or for the Lore mechanics).',
  },
  {
    type: 'heading',
    level: 3,
    text: 'New Adventuring Skills',
  },
  {
    type: 'p',
    text: "New Skills may be added as necessary to a character's record sheet. These Skills may be called for by the shared fiction of the game, or they might be prompted for mechanical reasons (e.g. an Advance from a class or template). In many cases, the new Skill will be acquired at the lowest base number used in character creation. At other times, the new Skill might be derived from an existing Skill, or otherwise specified by either written rules or the Referee's ruling. New Skills never duplicate the function of a character's existing Skills.",
  },
  {
    type: 'heading',
    level: 2,
    text: 'Skill Bonuses',
  },
  {
    type: 'p',
    text: "The tens digit of each Skill rating determines that Skill's Bonus. Certain Skill Bonuses affect other mechanical elements, as described below. When a Skill improves such that its tens digit increases, any mechanics affected by the Bonus are also immediately improved.",
  },
  {
    type: 'heading',
    level: 3,
    text: 'Saves',
  },
  {
    type: 'ul',
    items: [
      'Grit: Increase maximum HP by +[Bonus].',
      'Might: At point-blank range, hand to hand attacks inflict +[Bonus] hits.',
      'Agility: When dodging, you may avoid up to [Bonus] hits.',
      'Discipline: Increase maximum Spell Power by +[Bonus].',
    ],
  },
  {
    type: 'heading',
    level: 3,
    text: 'Other Skills',
  },
  {
    type: 'ul',
    items: [
      'Brawling: Your base Guard score equals your [Brawling Bonus].',
      'Medicine: Once per day, with a successful Medicine test, you may restore up to [Bonus] Wounds from a single patient. If you test fails, you instead inflict two Wounds.',
      "Tinkering: On a successful test, you make [Bonus] ticks of progress on a given Project. Projects require a number of ticks based on their complexity and length—for example, 5 ticks to construct a raft or simple earthworks, or 20 ticks to create scaffolding up a cliff face.) The Referee will determine how much time and effort must be dedicated to a given task before a test is made, but as a rule of thumb, one test requires half a day's work.",
    ],
  },
  {
    type: 'heading',
    level: 3,
    text: 'Improving Skills',
  },
  {
    type: 'p',
    text: "Skills improve through use. When you succeed at a Skill test under pressure, mark the Skill as successfully used. Likewise, when you fail at a Skill test under pressure, mark that Skill as failed. Mark each Skill's success and failure separately. Marks persist per Skill until one of each has been accumulated.",
  },
  {
    type: 'p',
    text: "Skill improvements require both successes and failures. At the end of each session, for each Skill that has been marked with both a success and a failure, erase both marks, and then make a special Skill Improvement test. If you roll higher than the Skill's current rating (the inverse of the normal procedure!), then you may increase that Skill's rating by +1d5%, to a global maximum of 90%. If you do not roll higher than the current rating, you may try again the next time that the Skill has accumulated both a new success and failure mark.",
  },
  {
    type: 'heading',
    level: 2,
    text: 'Combat',
  },
  {
    type: 'p',
    text: 'During each Round of combat, each character can move a reasonable distance and take one substantial action, like attacking another character, casting a spell, rendering first aid, or so forth. The Referee will establish the time available to act during each Combat Round (a flexible measure of time, based on the situation, but usually around fifteen seconds). The Referee also coordinates and adjudicates all movement, attacks, spells, and so forth.',
  },
  {
    type: 'p',
    text: 'All actions within a given combat Round are imagined to occur more or less simultaneously. However, declarations of shooting typically occur first, followed by melee and then finally by spells, which always take effect at the end of the Round.',
  },
  {
    type: 'p',
    text: 'To make an attack, test your relevant combat Skill:',
  },
  {
    type: 'ul',
    items: [
      'Brawling: close quarters combat; short range thrown weapons',
      'Shooting: firearms and bows',
    ],
  },
  {
    type: 'p',
    text: 'All combat tests may be modified by situational or environmental effects. For example, cover penalizes all shooting attacks by -20%.',
  },
  {
    type: 'p',
    text: 'When a combat test succeeds, the attacker inflicts a number of "Hits" against the Target\'s HP equal to the number (1-10) showing on the 1s digit die of the throw (read that die as if it were a normal d10).',
  },
  {
    type: 'ul',
    items: [
      "The number of hits inflicted by a successful attack is increased by your weapon's Bonus Hits (based on the weapon type and distance).",
      'A Critical attack inflicts double the normal damage (double the rolled damage before applying any modifiers, such as from Bonus Hits).',
      "Hits inflicted in melee may be decreased by the target's Guard rating.",
      "Hits inflicted from shooting may be decreased by targets' Dodge score.",
      'A successful attack always inflicts a minimum of one hit.',
    ],
  },
  {
    type: 'p',
    text: 'When you are hit by a point-blank attack, you may reduce the number of hits you suffer by your Guard. Characters may only do so once per Round of combat.',
  },
  {
    type: 'p',
    text: 'During the Round, you may choose to dodge instead of fight. Make an Agility test: on success, you may reduce all incoming damage by [Agility Bonus].',
  },
  {
    type: 'p',
    text: 'Successful attacks against surprised, unsuspecting, or flat-footed enemies automatically score a Critical Success. If the target has HP remaining, they must then make a Vigilance Save or become incapacitated.',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Bonus Hits by Weapon and Distance',
  },
  {
    type: 'bonusTable',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Hit Protection, Wounds, and Recovery',
  },
  {
    type: 'p',
    text: 'Hit Protection (HP) represent a holistic resilience against lethal harm, and are reduced through attrition during combat. Characters gain +1 HP at the end of each session, until they have reached 25 HP. Regardless of source, HP is capped at a global maximum of 30 HP.',
  },
  {
    type: 'p',
    text: 'After any round in which you fall to zero HP, test Grit against becoming incapacitated. You must test Grit again for each additional attack you suffer while at zero HP. While incapacitated, you collapse and cannot participate or take meaningful action to affect the scene.',
  },
  {
    type: 'p',
    text: 'Incapacitation may lead to death. If an ally provides timely first aid, they may test Medicine to stabilize you. If you are not treated, or if your ally fails their skill test, then you must flip a coin. On success, you stabilize; on failure, you die.',
  },
  {
    type: 'p',
    text: 'After any fight in which you take hits, you accumulate Wounds. If you took hits but were not incapacitated, suffer two Wounds. If you were incapacitated, instead suffer five Wounds.',
  },
  {
    type: 'p',
    text: 'When you recover after a fight, reset your current HP. Current HP is always limited to your maximum HP less any accumulated Wounds (including any you just incurred from taking hits or becoming incapacitated during the fight).',
  },
  {
    type: 'p',
    text: 'Wounds recover more slowly than HP, and can end up killing you. If your Wounds ever exceed your maximum HP, you immediately die. Conversely, when you have rested comfortably for several uninterrupted days, you may discard all accumulated Wounds.',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Spellcasting',
  },
  {
    type: 'p',
    text: 'Characters can cast readied (not yet depleted) spells that they know. When you do, the spell takes effect, but then you lose access to the spell for the remainder of the cycle (the spell is "lost" or "depletes"). A cycle ends whenever the sun crosses the horizon.',
  },
  {
    type: 'p',
    text: 'Time and focus are necessary to cast a spell. Spells take a full combat Round to take effect, and the caster cannot move while casting the spell. Unless stated otherwise, ongoing spell effects typically last for [1] hour and must take effect within 100 paces.',
  },
  {
    type: 'p',
    text: 'Spells create unique effects. Each spell can only cause a single active effect at once. If the magician casts a spell of the same name before the original effect would otherwise end, the ongoing effect immediately ceases and is replaced by the new casting.',
  },
  {
    type: 'p',
    text: 'Spellcasters may create any number of concurrent, unique spell effects, but they can usually only control, manipulate, adapt, or otherwise direct a single ongoing spell at a time.',
  },
  {
    type: 'p',
    text: "Many spell effects may be enhanced by the caster's Spell Power. While casting a spell, the magician may choose to spend one or more points of Spell Power to increase the spell's effect. When one does, multiply any bracketed, numeric elements in a spell's description by the points of Spell Power spent.  Casters may spend up to [Discipline Bonus] Spell Power per cycle.  When a caster spends more than one point of Spell Power at a time, they immediately suffer one Wound per point spent (after the first).",
  },
  {
    type: 'p',
    text: "Unwilling targets may make a Save to avoid or ameliorate a spell's effect. A successful Save will typically reduce the duration, magnitude, or severity of a spell effect (e.g. by halving numeric effects or shortening durations), but will not typically negate that effect entirely. (But all or nothing spells are usually avoided.) Critical Saves always obviate the spell's effect altogether.",
  },
  {
    type: 'p',
    text: 'If a caster is harmed while casting a spell, they must save against magical backlash. Make a Discipline test: On failure, the effect does not occur, the spell is depleted for the cycle, and you immediately suffer one Wound. If you are incapacitated while casting a spell, a Spell Catastrophe occurs (per the Referee).',
  },
  {
    type: 'p',
    text: 'Characters cannot ever know more than 10 spells, though they may choose to permanently "forget" (release) a spell they know at any time.',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Lore',
  },
  {
    type: 'p',
    text: 'When you ask the Referee a question, they will respond with common knowledge about the topic that your character may have encountered. If you have a relevant Lore, however, you are instead entitled to ask questions of the form: "Based on my knowledge of [Lore], (specific question)." The Referee will then respond with abundant esoteric knowledge about the specific question.',
  },
  {
    type: 'p',
    text: 'Lore is gained through play, especially through Projects (see "Downtime," below). For example, it typically takes twenty ticks of self-study to develop a new Lore, given access to appropriate experiences or resources for study, though two ticks of progress may be made under the instruction of an expert (who must be paid a substantial sum for their services).',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Inventory and Encumbrance',
  },
  {
    type: 'p',
    text: 'Characters may carry ten Inventory Slots of gear. Items of negligible encumbrance, like signet rings or similar tokens, may be carried for free. Otherwise, each significant item occupies one Slot. Particularly cumbersome items may occupy two or more Slots. Each filled Slot beyond the limit imposes a -20% cumulative penalty to all Skill tests.',
  },
  {
    type: 'p',
    text: "Consumables and expendables use a stochastic Depletion rule. Whenever you use some portion of a consumable item, like several bandages from a roll, make a Luck test. On success, you don't significantly deplete your remaining stocks. On failure, you do: if the item was previously full, mark it as low; or, if it was already low, remove it from your inventory entirely (it has now been depleted).",
  },
  {
    type: 'p',
    text: 'Characters may pack Quantum Supplies to prepare for various eventualities. Quantum Supplies occupy one Slot each. At any time, you may expend one Slot of Quantum Supplies. When you do, name a common tool or item, then make a Luck test. On success, gain that tool/item. You cannot trade or move Quantum Supplies without first successfully resolving them into an item.',
  },
  {
    type: 'p',
    text: "Ammunition is not tracked in a granular way. Instead, characters are assumed to have packed adequate ammunition as long as they carry at least one slot of the appropriate weapon's type of ammunition in a Slot (pistol ammo, shotgun ammo, or rifle ammo).",
  },
  {
    type: 'heading',
    level: 2,
    text: 'EXPLORATION PROCEDURES',
  },
  {
    type: 'heading',
    level: 3,
    text: 'Wilderness Exploration',
  },
  {
    type: 'p',
    text: 'During Overland Travel, there is a 20% each morning and evening that the company will face a Random Encounter. In addition, individual or group Skill tests may be required at certain times (e.g. when facing wilderness hazards, navigating, and so forth).',
  },
  {
    type: 'p',
    text: 'When the company does not rest comfortably for the night, the company gains the "Exhausted" condition, which occupies an Inventory Slot, imposes a -10% penalty to all tests, and can only be cleared following a full day of comfortable rest and recovery.',
  },
  {
    type: 'p',
    text: 'In lieu of traveling for half a day, each character may each make a Wilderness Action, like scouting the surrounding area, foraging, crafting supplies, etc.',
  },
  {
    type: 'p',
    text: 'Spot Rules for Wilderness Exploration',
  },
  {
    type: 'ul',
    items: [
      'Navigating/Finding the Trail: Bushcraft. +10% for a landmark or sketchy map. +30% for a high-quality map.',
      'Scouting: 50% chance to discover a hidden feature in the area, if any.',
      'Tracking: Bushcraft. +30% for a dog, +10% for a hawk or similar.',
      'Foraging for Herbs: Bushcraft. -30% chance for a Rare Herb.',
    ],
  },
  {
    type: 'heading',
    level: 3,
    text: 'Dungeon Exploration',
  },
  {
    type: 'p',
    text: 'During Dungeon Exploration, the Referee will make one Random Encounter Check per Exploration Turn (roughly 10 minutes of time) that the party spends exploring. Most core dungeon crawling actions (fighting, searching, interacting, parley) require a Turn to complete. The Random Encounter Check may signal a Random Encounter, an Omen (sign or sighting), or a null result. A second Omen result in the same delve is typically treated as a Random Encounter.',
  },
  {
    type: 'p',
    text: 'If the characters try to rest in the dungeon, including administering first aid or recovering HP after a fight, they must first pass an Exploration Turn without an Encounter. If they do without incident, they may then complete the normal recovery rules (reset current HP to maximum less current Wounds).',
  },
  {
    type: 'heading',
    level: 3,
    text: 'The Monster Menu',
  },
  {
    type: 'p',
    text: 'Rare monstrosities may be harvested. When a monster is butchered, roll 1-3 times to determine which cuts are secured (and their benefits).',
  },
  {
    type: 'monsterTable',
  },
  {
    type: 'heading',
    level: 3,
    text: 'Rare Organs (d6)',
  },
  {
    type: 'monsterRareTable',
  },
  {
    type: 'heading',
    level: 3,
    text: 'Mutations',
  },
  {
    type: 'p',
    text: 'Characters may experience temporary or permanent mutations from a variety of sources. (Many sources may permit an Endurance Save against unwanted mutation.)',
  },
  {
    type: 'p',
    text: 'Type of Mutation (d6) Chance Type 75% Beastfolk (d42) 15% Body Modification (1d12) 10% Perilous Mutation (1d10)',
  },
  {
    type: 'heading',
    level: 2,
    text: 'SAFE HAVEN PROCEDURES',
  },
  {
    type: 'p',
    text: 'The players may choose to pass time in a safe place, like a secure camp, a fortified settlement, or a town. Downtime spent in such places is typically measured in weeks, and mostly proceeds quickly and abstractly (though certain events may benefit from roleplaying).',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Downtime Actions',
  },
  {
    type: 'p',
    text: 'During each week of Downtime, characters may take two Downtime Actions. Common Downtime Actions include recruiting companions and followers, recovering from serious wounds, making contacts and collecting rumors, completing  research, carousing, conducting trade, establishing a business or a stronghold, etc. The Referee may establish suitable Downtime minigames for such activities as interest the players.',
  },
  {
    type: 'p',
    text: 'Long or complex Downtime Actions may be modeled as Projects. Projects, in essence, are a flexible tool used to streamline Downtime activities. Projects typically require several "ticks" of progress to complete. The Referee will say how many ticks a given Project might require, as well as whether the character must pass Skill tests, spend money or resources, or otherwise earn each "tick" of progress.',
  },
  {
    type: 'heading',
    level: 3,
    text: 'Spot Downtime Action Rules',
  },
  {
    type: 'ul',
    items: [
      'Recuperation: Bedrest and rehabilitation to recover from the Wounded condition.',
      'Recruitment: Hire any number of retainers.',
      'Study: Increment an 8-tick Project to gain a Lore. May pay $100 for an extra tick resulting from expert instruction (if available).',
      'Gambling: Spend $100. Gain 2d6 x 15 dollars. 5% chance that you incur a major debt (50% chance: with an underworld personality).',
      'Contacts: Make contact with a political, underworld, commercial, military, or other authority figure. 5% chance per $10 spent (max 95%). +20% for a good reputation in the settlement. 25% chance that an interested third party takes notice of your inquiries.',
      'Crafting: Tinkering test (+20% for relevant Lore, -20% for complex or innovative items). Standard goods cost ¼ of their Purchase Price to craft. On failure, this materials cost is wasted. Complex jobs may be treated as a Project.',
      'Investment. See the following section on "Estates and Strongholds."',
    ],
  },
  {
    type: 'heading',
    level: 2,
    text: 'Estates and Strongholds',
  },
  {
    type: 'p',
    text: 'Characters may invest in both Strongholds and businesses. Money may be invested in either, while other actions may also be required to outfit a Stronghold.',
  },
  {
    type: 'p',
    text: 'Money may be invested for passive returns. As a rule of thumb, economic assets (agricultural or horticultural facilities, commercial investments, trade facilities, etc.) typically generate 1% of their cost as passive income each session, while productive assets (stables, kennels, forges/factories, etc.) typically allow relevant gear to be purchased for 50% of its list price, and/or periodically provide free goods (e.g. two horses or four mules per season; one free dog per session; 10 free Rations per season; etc.).',
  },
  {
    type: 'p',
    text: 'Strongholds are developed narratively, by securing land; constructing, seizing, or repairing physical infrastructure; and hiring retainers, staff, and so forth. Strongholds can function as "home bases" for the characters, and often play a key role in binding the characters to the setting.',
  },
  {
    type: 'p',
    text: 'Strongholds use the "Season" for time and recordkeeping-associated game mechanics, and may periodically require upkeep costs (or, occasionally, upkeep-related activities by the owning character). As a rule of thumb, such costs usually equal 10% of the total cost of the Stronghold, and are assessed roughly once per Season (or after adverse events, such as a siege of a fortified camp).',
  },
  {
    type: 'p',
    text: 'Strongholds provide major narrative benefits and open up new options for play. For example, libraries may provide resources for studying Lore; a smithy may provide free crafting; vineyards, orchards, or caravansaries may provide income; town infrastructure may provide additional population, staffing, hirelings, or militiamen; stables may provide access to horses, or kennels to trained dogs; and barracks may provide skilled men at arms.',
  },
];
interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const el = document.getElementById(id);
      el?.scrollIntoView();
    }
  }, [location]);

  return (
    <div
      className={`max-w-3xl mx-auto p-8 space-y-6 font-serif ${textClasses[theme]}`}
    >
      {tokens.map((t, idx) => {
        if (t.type === 'heading') {
          const Tag = `h${t.level}` as keyof JSX.IntrinsicElements;
          const id = t.text === 'Spellcasting' ? 'spellcasting' : undefined;
          const classes =
            t.level === 1
              ? 'text-3xl font-display uppercase text-center'
              : t.level === 2
                ? 'text-2xl font-bold border-b-2 inline-block pb-1'
                : 'text-xl font-semibold mt-4';
          return (
            <Tag key={idx} id={id} className={classes}>
              {t.text}
            </Tag>
          );
        }
        if (t.type === 'p') {
          return (
            <p
              key={idx}
              className={
                t.text?.startsWith('Designed') ? 'text-center' : undefined
              }
            >
              {t.text}
            </p>
          );
        }
        if (t.type === 'ul') {
          return (
            <ul key={idx} className="list-disc ml-5">
              {t.items!.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          );
        }
        if (t.type === 'ol') {
          return (
            <ol key={idx} className="list-decimal ml-5 space-y-1">
              {t.items!.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ol>
          );
        }
        if (t.type === 'bonusTable') {
          return (
            <table key={idx} className="w-full border-collapse text-sm my-4">
              <thead>
                <tr>
                  <th className="border p-2">Weapon</th>
                  <th className="border p-2">Point Blank</th>
                  <th className="border p-2">Close</th>
                  <th className="border p-2">Distant</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">Hand Weapon</td>
                  <td className="border p-2">+Might Bonus</td>
                  <td className="border p-2">+0</td>
                  <td className="border p-2">—</td>
                </tr>
                <tr>
                  <td className="border p-2">Improvised</td>
                  <td className="border p-2">+0</td>
                  <td className="border p-2">-2</td>
                  <td className="border p-2">—</td>
                </tr>
                <tr>
                  <td className="border p-2">Pistol</td>
                  <td className="border p-2">+2</td>
                  <td className="border p-2">+1</td>
                  <td className="border p-2">+0</td>
                </tr>
                <tr>
                  <td className="border p-2">Rifle</td>
                  <td className="border p-2">—</td>
                  <td className="border p-2">+3</td>
                  <td className="border p-2">+2</td>
                </tr>
                <tr>
                  <td className="border p-2">Shotgun</td>
                  <td className="border p-2">+4</td>
                  <td className="border p-2">+0 (blast)</td>
                  <td className="border p-2">-4 (blast)</td>
                </tr>
              </tbody>
            </table>
          );
        }
        if (t.type === 'monsterTable') {
          return (
            <table key={idx} className="w-full border-collapse text-sm my-4">
              <thead>
                <tr>
                  <th className="border p-2">d&nbsp;Roll</th>
                  <th className="border p-2">Cut (Benefit)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">1-3</td>
                  <td className="border p-2">Scraps — no benefit</td>
                </tr>
                <tr>
                  <td className="border p-2">4-5</td>
                  <td className="border p-2">Meat — heal 2 Wounds</td>
                </tr>
                <tr>
                  <td className="border p-2">6-7</td>
                  <td className="border p-2">Viscera — remove an affliction</td>
                </tr>
                <tr>
                  <td className="border p-2">8-9</td>
                  <td className="border p-2">Bones — +1 max HP (to 30)</td>
                </tr>
                <tr>
                  <td className="border p-2">10-12</td>
                  <td className="border p-2">
                    Rare Organ — roll d6 on Rare Organs
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">13-14</td>
                  <td className="border p-2">
                    Brain — learn a random/thematic spell
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">15-16</td>
                  <td className="border p-2">Heart — gain three Advances</td>
                </tr>
              </tbody>
            </table>
          );
        }
        if (t.type === 'monsterRareTable') {
          return (
            <table key={idx} className="w-full border-collapse text-sm my-4">
              <thead>
                <tr>
                  <th className="border p-2">d6</th>
                  <th className="border p-2">Organ (Benefit)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">1</td>
                  <td className="border p-2">Eyes — gain special sense</td>
                </tr>
                <tr>
                  <td className="border p-2">2</td>
                  <td className="border p-2">
                    Spinal Cord — gain thematic Lore
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">3</td>
                  <td className="border p-2">
                    Tongue — speak monster language
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">4</td>
                  <td className="border p-2">
                    Glands — random beneficial mutation
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">5</td>
                  <td className="border p-2">
                    Teeth/Claws/Horn — weapon +2 Hits
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">6</td>
                  <td className="border p-2">Hide/Scales — armour +2 Guard</td>
                </tr>
              </tbody>
            </table>
          );
        }
        return null;
      })}
    </div>
  );
};

export default RulesPage;
