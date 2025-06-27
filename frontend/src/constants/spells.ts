import type { Spell } from '@src/types';

export const SPELLS: Spell[] = [
  {
    name: 'Acid Spray',
    description:
      'Spray [10] hits of corrosive acid from your outstretched hand.',
  },
  {
    name: 'Anthropomorphize',
    description:
      'A nearby creature gains human intelligence or appearance for [1] day.',
  },
  {
    name: 'Avatar of Nature',
    description:
      'Speak with any beasts that run, fly, or swim; cause [1] beast to double in size; or step into one tree and out of another [2] times.',
  },
  {
    name: 'Babel',
    description:
      'You become fluent in all forms of communication for [1] hour.',
  },
  {
    name: 'Befuddle',
    description: '[1] person cannot form new short-term memories for [1] hour.',
  },
  {
    name: 'Bewitch',
    description:
      '[1] creature considers you as an old friend until you are no longer in their sight. Targets may not be aware that they were ensorcelled.',
  },
  {
    name: 'Binary Fission',
    description:
      'Split your body into [1] additional copies. (Divide HP as desired, but share all other mechanical features and resources.) The bodies cannot recombine. After [10] minutes, the weaker body and all of its gear dissolves into clotted blood.',
  },
  {
    name: 'Black Speech',
    description:
      'You may communicate with vile creatures or their allies, including demons, undead, hateful spirits, and vermin that creep or crawl. When you loudly recite dark incantations, [1] mortal who hears is reduced to retching and vomiting (Save ends).',
  },
  {
    name: 'Bounty',
    description:
      'You intuit the exact direction of the nearest hidden treasure.',
  },
  {
    name: 'Buoyancy',
    description:
      "[1] person or objects' weight (and density!) is increased or decreased by up to 99% for [10] minutes.",
  },
  {
    name: 'Call Lightning',
    description:
      'Call down a bolt of lightning. You may trap it in a metal item for up to [1] hour. The vessel stuns creatures on contact, and the bolt may be released to inflict [6] Hits to all creatures in a long line.',
  },
  {
    name: 'Calling',
    description: 'Summon a nearby natural beast to serve you for [1] hour.',
  },
  {
    name: 'Carapace',
    description: 'A nearby creature gains +[1] Guard for [10] minutes.',
  },
  {
    name: 'Celerity/Torpor',
    description:
      'A creature, object, or natural process moves much more quickly or slowly than usual for [10] minutes.',
  },
  {
    name: 'Conduit',
    description:
      'Imbue [1] item with your presence for [1] day. You may meditate to perceive its surroundings or use it as a relay for casting spells.',
  },
  {
    name: 'Counterspell',
    description:
      'Cancel the effect of a spell or suppress an enchantment. At Spell Power 2+, you may cast this spell in response to another spell.',
  },
  {
    name: 'Cripple',
    description:
      'Incapacitating waves of agonizing pain roil the victim (Save ends).',
  },
  {
    name: 'Curse',
    description:
      'A living person either suffers ongoing bad luck for [12] hours or else becomes supernaturally afraid of you for [10] minutes.',
  },
  {
    name: 'Death Mask',
    description:
      'Peel the face from a corpse. While you wear the mask (for up to [1] day), you look and sound exactly like the deceased person, but only to mortal people.',
  },
  {
    name: 'Demonic Blessing',
    description:
      'You gain darkvision (see in black and white, even in pitch darkness) and demonic wings (fly clumsily on grotesque bat-wings) for [1] hour.',
  },
  {
    name: 'Disassemble',
    description:
      'For [1] hour, any of your body parts may be detached and reattached at will. You can control them as normal even while detached.',
  },
  {
    name: 'Disintegrate',
    description: 'Vaporize up to [1] object (or proportionate mass).',
  },
  {
    name: 'Disguise',
    description:
      'Alter the appearance of [1] creature. Attempts to duplicate specific people will seem uncanny.',
  },
  {
    name: 'Dread Manifestation',
    description:
      "A creature's deep, monstrous fear appears real to them, but only as a dim apparition to others. The phantasm pursues and torments the target relentlessly for [5] minutes.",
  },
  {
    name: 'Dominate',
    description:
      'A creature obeys a [1]-word command that does not harm it or violate its basic nature.',
  },
  {
    name: 'Earthquake',
    description:
      'The ground shakes violently for [1] minute. Structures may be damaged/collapse, and creatures may lose their footing.',
  },
  {
    name: 'Elasticity',
    description:
      'A creature’s body becomes extremely stretchy for [10] minutes.',
  },
  {
    name: 'Elemental Wall',
    description:
      'A thick wall of fire, ice, thorns, or bone rises from the ground nearby, standing 10’ tall and stretching [1] x 10’ wide.',
  },
  {
    name: 'Enchant',
    description:
      'Lose all knowledge of this spell and one other to make the other’s effect permanent.',
  },
  {
    name: 'Fabricate',
    description:
      'Create the facsimile of any object that a journeyman could craft with [1] days’ work.',
  },
  {
    name: 'Fireball',
    description:
      'Hurl a small fireball that explodes upon contact for [10] Hits in a small area. Exact targeting is difficult.',
  },
  { name: 'Fly', description: '[1] creature’s arms become wings.' },
  {
    name: 'Fog',
    description: 'Dense fog covers a huge area for up to [10] minutes.',
  },
  { name: 'Frenzy', description: '[1] nearby creature erupts into violence.' },
  {
    name: 'Glyph',
    description:
      'Inscribe a sigil onto a surface, then declare a trigger and effect. When triggered, the glyph may make a loud sound, stun whoever reads it, explode for [5] Hits, or trigger a second spell cast alongside the sigil.',
  },
  {
    name: 'Golems',
    description:
      'Fashion [2] foot-tall homunculi who possess the intelligence, coordination, strength, and eagerness of a typical toddler.',
  },
  {
    name: 'Goo',
    description:
      'Coat [1] object or small area with thick, extremely sticky slime.',
  },
  {
    name: 'Graft',
    description:
      'Fuse an object to a creature’s body for up to [1] hour. If the object is biological, they may use it as if it were part of their own body.',
  },
  {
    name: 'Gravity Shift',
    description:
      'You may change the direction of gravity for [1] creature or object for [1] second.',
  },
  {
    name: 'Grim Visage',
    description:
      'A mortal creature who sees you dies instantly. There is an 80% minus [10]% chance that the slain target reanimates as a vengeful revenant.',
  },
  {
    name: 'Hindsight',
    description:
      'Concentrate to observe any scene from the most recent [1]2 years of history of an object or place at hand.',
  },
  {
    name: 'Hologram',
    description:
      'Create a convincing, dynamic visual illusion of a creature, object, or material. It lasts for [1] hour.',
  },
  {
    name: 'Hover',
    description:
      'An object effortlessly hovers a short distance above the ground. It can hold up to [250] pounds.',
  },
  {
    name: 'Hypnosis',
    description:
      'A creature is transfixed by your gaze and must truthfully answer yes or no questions (unless they perceive a threat or distraction, for up to [5] minutes).',
  },
  {
    name: 'Ichthys',
    description:
      '[2] creatures can breathe water and swim as adroitly as fish.',
  },
  {
    name: 'Inertial Chains',
    description:
      'Pin [1] creature to within a few feet of its current position.',
  },
  {
    name: 'Leech',
    description:
      'Transfer [5] hits or [3] years of life from one touched person to another.',
  },
  {
    name: 'Liquid Air',
    description: 'The air around you becomes swimmable for [10] minutes.',
  },
  {
    name: 'Lubricate',
    description:
      'A creature or object can slip free from any bond, restraint, hold, or physical impediment, and may treat surfaces as nearly frictionless, for up to [1] minutes.',
  },
  {
    name: 'Maximize',
    description:
      'For up to [10] minutes, a creature or object grows as large as an elephant. If it is alive, it becomes enraged.',
  },
  {
    name: 'Miasma',
    description:
      'Summon a choking, poisonous cloud of hellish gases lasting up to [1] minute. The miasma tends to drift whence it came.',
  },
  {
    name: 'Mind Spike',
    description:
      'A nearby person randomly flees, cowers, or attacks blindly (Save ends).',
  },
  {
    name: 'Mind Trap',
    description:
      'Permanently transfer your consciousness into a talisman, leaving your body in stasis. You may attempt to possess anyone who touches the talisman, up to [2] times. The talisman must be returned to your body to awaken your body from stasis.',
  },
  {
    name: 'Mutogenesis',
    description: 'A creature you touch gains [1] random, non-lethal mutation.',
  },
  {
    name: 'Objectify',
    description:
      'For up to [10] minutes, a touched creature becomes an inanimate object between melon and dresser-size.',
  },
  {
    name: 'Occult Consultation',
    description:
      'Perform a rite to lure a gaggle of nearby ghosts and spirits to converse. You may compel a particular shade to materialize if you brandish material remains or a treasured possession.',
  },
  {
    name: 'Oneiromancy',
    description:
      "Enter and manipulate a sleeping person's dreams. [1] memory, thought, or feeling may be planted or erased, and you gain insight into the target's hidden aspirations and anxieties.",
  },
  {
    name: 'Ooze Form',
    description:
      'A creature you touch becomes a living jelly for [10] minutes and gains +2 Guard.',
  },
  {
    name: 'Oracle',
    description:
      'Meditate to contact a higher power, who will truthfully answer [3] questions.',
  },
  {
    name: 'Phase Change',
    description:
      'With a touch, transform [1] object or person into gaseous, liquid, or solid form.',
  },
  {
    name: 'Poltergeist',
    description:
      'Haunt an area or object with troublesome spirits who make noises, move small objects, and generally act like an obnoxious nuisance for up to [1] day.',
  },
  {
    name: 'Rot',
    description:
      'Your touch causes rapid ageing, weathering, or decomposition (including 1d10+[5] Hits against a living target).',
  },
  {
    name: 'Scry',
    description:
      'When you meditate, you can see through the eyes of [1] creature that you have touched today.',
  },
  {
    name: 'Sculpt Elements',
    description: 'Inanimate matter responds like wet clay in your hands.',
  },
  {
    name: 'Shrink',
    description:
      'For up to [10] minutes, decrease [1] creature or object to the size of a mouse.',
  },
  {
    name: 'Shroud',
    description:
      '[1] creature or object becomes invisible to mortal creatures until it shifts position.',
  },
  {
    name: 'Skinwalker',
    description:
      'Transform into any natural beast whose organs you’ve eaten, whole and raw, for up to [10] minutes.',
  },
  {
    name: 'Sleep Dust',
    description: 'Everyone in a small area falls into a deep natural slumber.',
  },
  {
    name: 'Smoke Form',
    description:
      'A creature you touch becomes living smoke for [1] minute. During that time, they can flow through tight spaces and cannot be harmed by physical damage.',
  },
  {
    name: 'Spatial Coincidence',
    description: '[2] creatures may occupy the same space as an object.',
  },
  {
    name: 'Spider Climb',
    description: 'You can climb surfaces like a spider for [10] minutes.',
  },
  {
    name: 'Spirit Walk',
    description:
      "Project your spirit from your body for up to [10] minutes. It is invisible, may pass through thin barriers, and may raid others' surface thoughts.",
  },
  {
    name: 'Stormspeech',
    description:
      'Command the weather. The effects last up to [1] day. Threefold retribution occurs in the days to come.',
  },
  {
    name: 'Summoning',
    description:
      'Conjure [1] intelligent extradimensional being. You may negotiate or bargain for favors, information, or service.',
  },
  {
    name: 'Swarm',
    description:
      'Summon and direct [1] swarm of biting insects, spiders, or scorpions.',
  },
  {
    name: 'Telesthesia',
    description:
      'For up to [1] hour, [2] creatures may communicate telepathically over any distance with words, visions, impressions, feelings, and memories.',
  },
  {
    name: 'Tether',
    description:
      'Two objects within [10]’ of each other cannot be moved more than [10]’ apart.',
  },
  {
    name: 'Thunderclap',
    description:
      '[1] loud crash of thunder sounds nearby. It deafens all in the area.',
  },
  {
    name: 'Time Skip',
    description:
      'Displace [1] creature or object up to [1] minute into the future.',
  },
  {
    name: 'Totem',
    description:
      'Transform another creature into their symbolic predator or prey creature for [1] minute.',
  },
  {
    name: 'Unholy Rebuke',
    description:
      'Repel nearby demons, undead, and other vile creatures. [1] such intelligent target must obey a single command (but will not go into danger.).',
  },
  {
    name: 'Upwell',
    description:
      'A gushing spring of fresh or salt water pours forth for up to [1] hour.',
  },
  {
    name: 'Vitalize',
    description:
      'Animate [1] statue, sculpture, painting, or the like for up to [10] minutes. If it was previously living, it returns to life permanently.',
  },
  {
    name: 'Wandering Eye',
    description:
      'Your eye grows wings and flies like a hummingbird. Concentrate to look through the eye. If destroyed, it grows back in four minus [1] days.',
  },
  {
    name: 'Ward',
    description:
      'A small circle appears on the ground for up to [10] minutes. Choose [1] thing that cannot cross it: living creatures, dead creatures, projectiles, metal, or spells.',
  },
  {
    name: 'Wizard Lock',
    description:
      "Magically seal shut a door, latch, lid, lock, or similar portal for [1] hour or a person's mouth for [1] minute.",
  },
  {
    name: 'Wizard Mark',
    description:
      'Shoot a stream of magical ink that only you can see. You can see it at any distance, even through solid objects. The mark persists for [1] day.',
  },
  {
    name: 'Wormhole',
    description:
      'While you do not move, connect two points within [100] paces of each other with a man-sized wormhole.',
  },
  {
    name: 'Zombify',
    description:
      'Permanently re-animate [1] fresh corpse as an enthusiastic albeit rather dimwitted and literal-minded servant.',
  },
  {
    name: 'Second Sight',
    description:
      'For [1] hour, you can detect magic, sense the general presence of hidden features, and perceive invisible or spiritual beings.',
  },
  {
    name: 'Arcane Blast',
    description:
      'Inflict [1]d10+5 hits of your signature type of elemental damage.',
  },
];
