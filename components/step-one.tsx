"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Character, CharacterClass, Subclass } from "../types/character"

const CLASSES: CharacterClass[] = [
  {
    name: "Bard",
    domains: ["Grace", "Codex"],
    startingEvasion: 10,
    startingHitPoints: 5,
    classItems: ["A romance novel or a letter never opened"],
    hopeFeature:
      "Make a Scene: Spend 3 Hope to temporarily Distract a target within Close range, giving them a -2 penalty to their Difficulty.",
    classFeatures: [
      "Rally: Once per session, describe how you rally the party and give yourself and each of your allies a Rally Die.",
    ],
  },
  {
    name: "Druid",
    domains: ["Sage", "Arcana"],
    startingEvasion: 10,
    startingHitPoints: 6,
    classItems: ["A small bag of rocks and bones or a strange pendant found in the dirt"],
    hopeFeature: "Evolution: Spend 3 Hope to transform into a Beastform without marking a Stress.",
    classFeatures: [
      "Beastform: Mark a Stress to magically transform into a creature",
      "Wildtouch: You can perform harmless, subtle effects that involve nature",
    ],
  },
  {
    name: "Guardian",
    domains: ["Valor", "Blade"],
    startingEvasion: 9,
    startingHitPoints: 7,
    classItems: ["A totem from your mentor or a secret key"],
    hopeFeature: "Frontline Tank: Spend 3 Hope to clear 2 Armor Slots.",
    classFeatures: ["Unstoppable: Once per long rest, you can become Unstoppable."],
  },
  {
    name: "Ranger",
    domains: ["Bone", "Sage"],
    startingEvasion: 12,
    startingHitPoints: 6,
    classItems: ["A trophy from your first kill or a seemingly broken compass"],
    hopeFeature:
      "Hold Them Off: Spend 3 Hope when you succeed on an attack with a weapon to use that same roll against two additional adversaries.",
    classFeatures: ["Ranger's Focus: Spend a Hope and make an attack against a target to make them your Focus."],
  },
  {
    name: "Rogue",
    domains: ["Midnight", "Grace"],
    startingEvasion: 12,
    startingHitPoints: 6,
    classItems: ["A set of forgery tools or a grappling hook"],
    hopeFeature:
      "Rogue's Dodge: Spend 3 Hope to gain a +2 bonus to your Evasion until the next time an attack succeeds against you.",
    classFeatures: [
      "Cloaked: Any time you would be Hidden, you are instead Cloaked.",
      "Sneak Attack: When you succeed on an attack while Cloaked or while an ally is within Melee range of your target, add a number of d6s equal to your tier to your damage roll.",
    ],
  },
  {
    name: "Seraph",
    domains: ["Splendor", "Valor"],
    startingEvasion: 9,
    startingHitPoints: 7,
    classItems: ["A bundle of offerings or a sigil of your god"],
    hopeFeature: "Life Support: Spend 3 Hope to clear a Hit Point on an ally within Close range.",
    classFeatures: [
      "Prayer Dice: At the beginning of each session, roll a number of d4s equal to your subclass's Spellcast trait and place them on your character sheet.",
    ],
  },
  {
    name: "Sorcerer",
    domains: ["Arcana", "Midnight"],
    startingEvasion: 10,
    startingHitPoints: 6,
    classItems: ["A whispering orb or a family heirloom"],
    hopeFeature:
      "Volatile Magic: Spend 3 Hope to reroll any number of your damage dice on an attack that deals magic damage.",
    classFeatures: [
      "Arcane Sense: You can sense the presence of magical people and objects within Close range.",
      "Minor Illusion: Make a Spellcast Roll (10). On a success, you create a minor visual illusion no larger than yourself within Close range.",
      "Channel Raw Power: Once per long rest, you can place a domain card from your loadout into your vault",
    ],
  },
  {
    name: "Warrior",
    domains: ["Blade", "Bone"],
    startingEvasion: 11,
    startingHitPoints: 6,
    classItems: ["The drawing of a lover or a sharpening stone"],
    hopeFeature: "No Mercy: Spend 3 Hope to gain a +1 bonus to your attack rolls until your next rest.",
    classFeatures: [
      "Attack of Opportunity: If an adversary within Melee range attempts to leave that range, make a reaction roll",
      "Combat Training: You ignore burden when equipping weapons. When you deal physical damage, you gain a bonus to your damage roll equal to your level.",
    ],
  },
  {
    name: "Wizard",
    domains: ["Codex", "Splendor"],
    startingEvasion: 11,
    startingHitPoints: 5,
    classItems: ["A book you're trying to translate or a tiny, harmless elemental pet"],
    hopeFeature:
      "Not This Time: Spend 3 Hope to force an adversary within Far range to reroll an attack or damage roll.",
    classFeatures: [
      "Prestidigitation: You can perform harmless, subtle magical effects at will.",
      "Strange Patterns: Choose a number between 1 and 12. When you roll that number on a Duality Die, gain a Hope or clear a Stress.",
    ],
  },
]

const SUBCLASSES: Record<string, Subclass[]> = {
  Bard: [
    {
      name: "Troubadour",
      className: "Bard",
      spellcastTrait: "Presence",
      foundationFeature: "Gifted Performer: You can play three different types of songs, once each per long rest",
      description: "Play the Troubadour if you want to play music to bolster your allies.",
    },
    {
      name: "Wordsmith",
      className: "Bard",
      spellcastTrait: "Presence",
      foundationFeature:
        "Rousing Speech: Once per long rest, you can give a heartfelt, inspiring speech. Heart of a Poet: After you make an action roll to impress, persuade, or offend someone, you can spend a Hope to add a d4 to the roll.",
      description: "Play the Wordsmith if you want to use clever wordplay and captivate crowds.",
    },
  ],
  Druid: [
    {
      name: "Warden of the Elements",
      className: "Druid",
      spellcastTrait: "Instinct",
      foundationFeature:
        "Elemental Incarnation: Mark a Stress to Channel one of the following elements until you take Severe damage or until your next rest: Fire, Earth, Water, Air",
      description: "Play the Warden of the Elements if you want to embody the natural elements of the wild.",
    },
    {
      name: "Warden of Renewal",
      className: "Druid",
      spellcastTrait: "Instinct",
      foundationFeature:
        "Clarity of Nature: Once per long rest, you can create a space of natural serenity within Close range. Regeneration: Touch a creature and spend 3 Hope. That creature clears 1d4 Hit Points.",
      description: "Play the Warden of Renewal if you want to use powerful magic to heal your party.",
    },
  ],
  Guardian: [
    {
      name: "Stalwart",
      className: "Guardian",
      spellcastTrait: "",
      foundationFeature:
        "Unwavering: Gain a permanent +1 bonus to your damage thresholds. Iron Will: When you take physical damage, you can mark an additional Armor Slot to reduce the severity.",
      description: "Play the Stalwart if you want to take heavy blows and keep fighting.",
    },
    {
      name: "Vengeance",
      className: "Guardian",
      spellcastTrait: "",
      foundationFeature:
        "At Ease: Gain an additional Stress slot. Revenge: When an adversary within Melee range succeeds on an attack against you, you can mark 2 Stress to force the attacker to mark a Hit Point.",
      description: "Play the Vengeance if you want to strike down enemies who harm you or your allies.",
    },
  ],
  Ranger: [
    {
      name: "Beastbound",
      className: "Ranger",
      spellcastTrait: "Agility",
      foundationFeature: "Companion: You have an animal companion of your choice. Take the Ranger Companion sheet.",
      description: "Play the Beastbound if you want to form a deep bond with an animal ally.",
    },
    {
      name: "Wayfinder",
      className: "Ranger",
      spellcastTrait: "Agility",
      foundationFeature:
        "Ruthless Predator: When you make a damage roll, you can mark a Stress to gain a +1 bonus to your Proficiency. Path Forward: When you're traveling to a place you've previously visited, you can identify the shortest, most direct path to your destination.",
      description: "Play the Wayfinder if you want to hunt your prey and strike with deadly force.",
    },
  ],
  Rogue: [
    {
      name: "Nightwalker",
      className: "Rogue",
      spellcastTrait: "Finesse",
      foundationFeature:
        "Shadow Stepper: You can move from shadow to shadow. When you move into an area of darkness or a shadow cast by another creature or object, you can mark a Stress to disappear from where you are and reappear inside another shadow within Far range.",
      description: "Play the Nightwalker if you want to manipulate shadows to maneuver through the environment.",
    },
    {
      name: "Syndicate",
      className: "Rogue",
      spellcastTrait: "Finesse",
      foundationFeature:
        "Well-Connected: When you arrive in a prominent town or environment, you know somebody who calls this place home.",
      description: "Play the Syndicate if you want to have a web of contacts everywhere you go.",
    },
  ],
  Seraph: [
    {
      name: "Divine Wielder",
      className: "Seraph",
      spellcastTrait: "Strength",
      foundationFeature:
        "Spirit Weapon: When you have an equipped weapon with a range of Melee or Very Close, it can fly from your hand to attack an adversary within Close range and then return to you. Sparing Touch: Once per long rest, touch a creature and clear 2 Hit Points or 2 Stress from them.",
      description: "Play the Divine Wielder if you want to dominate the battlefield with a legendary weapon.",
    },
    {
      name: "Winged Sentinel",
      className: "Seraph",
      spellcastTrait: "Strength",
      foundationFeature:
        "Wings of Light: You can fly. While flying, you can mark a Stress to pick up and carry another willing creature approximately your size or smaller, or spend a Hope to deal an extra 1d8 damage on a successful attack.",
      description: "Play the Winged Sentinel if you want to take flight and strike crushing blows from the sky.",
    },
  ],
  Sorcerer: [
    {
      name: "Elemental Origin",
      className: "Sorcerer",
      spellcastTrait: "Instinct",
      foundationFeature:
        "Elementalist: Choose one of the following elements at character creation: air, earth, fire, lightning, water. You can shape this element into harmless effects.",
      description:
        "Play the Elemental Origin if you want to channel raw magic to take the shape of a particular element.",
    },
    {
      name: "Primal Origin",
      className: "Sorcerer",
      spellcastTrait: "Instinct",
      foundationFeature:
        "Manipulate Magic: Your primal origin allows you to modify the essence of magic itself. After you cast a spell or make an attack using a weapon that deals magic damage, you can mark a Stress to modify the spell or attack.",
      description: "Play the Primal Origin if you want to extend the versatility of your spells in powerful ways.",
    },
  ],
  Warrior: [
    {
      name: "Call of the Brave",
      className: "Warrior",
      spellcastTrait: "",
      foundationFeature:
        "Courage: When you fail a roll with Fear, you gain a Hope. Battle Ritual: Once per long rest, before you attempt something incredibly dangerous or face off against a foe who clearly outmatches you, describe what ritual you perform or preparations you make.",
      description: "Play the Call of the Brave if you want to use the might of your enemies to fuel your own power.",
    },
    {
      name: "Call of the Slayer",
      className: "Warrior",
      spellcastTrait: "",
      foundationFeature:
        "Slayer: You gain a pool of dice called Slayer Dice. On a roll with Hope, you can place a d6 on this card instead of gaining a Hope, adding the die to the pool.",
      description: "Play the Call of the Slayer if you want to strike down adversaries with immense force.",
    },
  ],
  Wizard: [
    {
      name: "School of Knowledge",
      className: "Wizard",
      spellcastTrait: "Knowledge",
      foundationFeature:
        "Prepared: Take an additional domain card of your level or lower from a domain you have access to. Adept: When you Utilize an Experience, you can mark a Stress instead of spending a Hope.",
      description: "Play the School of Knowledge if you want a keen understanding of the world around you.",
    },
    {
      name: "School of War",
      className: "Wizard",
      spellcastTrait: "Knowledge",
      foundationFeature:
        "Battlemage: You've focused your studies on becoming an unconquerable force on the battlefield. Gain an additional Hit Point slot. Face Your Fear: When you succeed with Fear on an attack roll, you deal an extra 1d10 magic damage.",
      description: "Play the School of War if you want to utilize trained magic for violence.",
    },
  ],
}

interface StepOneProps {
  character: Character
  setCharacter: (character: Character) => void
  nextStep: () => void
}

export function StepOne({ character, setCharacter, nextStep }: StepOneProps) {
  const handleClassSelect = (selectedClass: CharacterClass) => {
    setCharacter({
      ...character,
      class: selectedClass,
      subclass: null,
      evasion: selectedClass.startingEvasion,
      hitPoints: selectedClass.startingHitPoints,
    })
  }

  const handleSubclassSelect = (subclass: Subclass) => {
    setCharacter({
      ...character,
      subclass: subclass,
    })
  }

  const canProceed = character.class && character.subclass

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Choose a Class</CardTitle>
          <CardDescription>
            Classes are role-based archetypes that determine which class features and domain cards a PC gains access to
            throughout the campaign.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLASSES.map((cls) => (
              <Card
                key={cls.name}
                className={`cursor-pointer transition-all ${
                  character.class?.name === cls.name ? "ring-2 ring-primary" : "hover:shadow-md"
                }`}
                onClick={() => handleClassSelect(cls)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{cls.name}</CardTitle>
                  <div className="flex gap-1">
                    {cls.domains.map((domain) => (
                      <Badge key={domain} variant="secondary" className="text-xs">
                        {domain}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-sm space-y-1">
                    <p>
                      <strong>Evasion:</strong> {cls.startingEvasion}
                    </p>
                    <p>
                      <strong>Hit Points:</strong> {cls.startingHitPoints}
                    </p>
                    <p className="text-muted-foreground">{cls.hopeFeature}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {character.class && (
        <Card>
          <CardHeader>
            <CardTitle>Choose a Subclass</CardTitle>
            <CardDescription>
              Subclasses further refine a class archetype and reinforce its expression by granting access to unique
              subclass features.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SUBCLASSES[character.class.name]?.map((subclass) => (
                <Card
                  key={subclass.name}
                  className={`cursor-pointer transition-all ${
                    character.subclass?.name === subclass.name ? "ring-2 ring-primary" : "hover:shadow-md"
                  }`}
                  onClick={() => handleSubclassSelect(subclass)}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{subclass.name}</CardTitle>
                    {subclass.spellcastTrait && <Badge variant="outline">Spellcast: {subclass.spellcastTrait}</Badge>}
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground mb-2">{subclass.description}</p>
                    <p className="text-sm">{subclass.foundationFeature}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end">
        <Button onClick={nextStep} disabled={!canProceed}>
          Next: Heritage
        </Button>
      </div>
    </div>
  )
}
