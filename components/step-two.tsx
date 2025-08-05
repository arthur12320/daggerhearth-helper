"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Character, Ancestry, Community } from "../types/character"

const ANCESTRIES: Ancestry[] = [
  {
    name: "Clank",
    description: "Sentient mechanical beings built from a variety of materials, including metal, wood, and stone.",
    features: [
      "Purposeful Design: Decide who made you and for what purpose. At character creation, choose one of your Experiences that best aligns with this purpose and gain a permanent +1 bonus to it.",
      "Efficient: When you take a short rest, you can choose a long rest move instead of a short rest move.",
    ],
  },
  {
    name: "Drakona",
    description: "Resemble wingless dragons in humanoid form and possess a powerful elemental breath.",
    features: [
      "Scales: Your scales act as natural protection. When you would take Severe damage, you can mark a Stress to mark 1 fewer Hit Points.",
      "Elemental Breath: Choose an element for your breath (such as electricity, fire, or ice). You can use this breath against a target or group of targets within Very Close range, treating it as an Instinct weapon that deals d8 magic damage using your Proficiency.",
    ],
  },
  {
    name: "Dwarf",
    description: "Short humanoids with square frames, dense musculature, and thick hair.",
    features: [
      "Thick Skin: When you take Minor damage, you can mark 2 Stress instead of marking a Hit Point.",
      "Increased Fortitude: Spend 3 Hope to halve incoming physical damage.",
    ],
  },
  {
    name: "Elf",
    description: "Typically tall humanoids with pointed ears and acutely attuned senses.",
    features: [
      "Quick Reactions: Mark a Stress to gain advantage on a reaction roll.",
      "Celestial Trance: During a rest, you can drop into a trance to choose an additional downtime move.",
    ],
  },
  {
    name: "Faerie",
    description: "Winged humanoid creatures with insectile features.",
    features: [
      "Luckbender: Once per session, after you or a willing ally within Close range makes an action roll, you can spend 3 Hope to reroll the Duality Dice.",
      "Wings: You can fly. While flying, you can mark a Stress after an adversary makes an attack against you to gain a +2 bonus to your Evasion against that attack.",
    ],
  },
  {
    name: "Faun",
    description: "Resemble humanoid goats with curving horns, square pupils, and cloven hooves.",
    features: [
      "Caprine Leap: You can leap anywhere within Close range as though you were using normal movement.",
      "Kick: When you succeed on an attack against a target within Melee range, you can mark a Stress to kick yourself off them, dealing an extra 2d6 damage and knocking back either yourself or the target to Very Close range.",
    ],
  },
  {
    name: "Firbolg",
    description: "Bovine humanoids typically recognized by their broad noses and long, drooping ears.",
    features: [
      "Charge: When you succeed on an Agility Roll to move from Far or Very Far range into Melee range with one or more targets, you can mark a Stress to deal 1d12 physical damage to all targets within Melee range.",
      "Unshakable: When you would mark a Stress, roll a d6. On a result of 6, don't mark it.",
    ],
  },
  {
    name: "Fungril",
    description: "Resemble humanoid mushrooms with an incredible variety of bodies, faces, and limbs.",
    features: [
      "Fungril Network: Make an Instinct Roll (12) to use your mycelial array to speak with others of your ancestry. On a success, you can communicate across any distance.",
      "Death Connection: While touching a corpse that died recently, you can mark a Stress to extract one memory from the corpse related to a specific emotion or sensation of your choice.",
    ],
  },
  {
    name: "Galapa",
    description: "Resemble anthropomorphic turtles with large, domed shells into which they can retract.",
    features: [
      "Shell: Gain a bonus to your damage thresholds equal to your Proficiency.",
      "Retract: Mark a Stress to retract into your shell. While in your shell, you have resistance to physical damage, you have disadvantage on action rolls, and you can't move.",
    ],
  },
  {
    name: "Giant",
    description: "Towering humanoids with broad shoulders, long arms, and one to three eyes.",
    features: [
      "Endurance: Gain an additional Hit Point slot at character creation.",
      "Reach: Treat any weapon, ability, spell, or other feature that has a Melee range as though it has a Very Close range instead.",
    ],
  },
  {
    name: "Goblin",
    description: "Small humanoids easily recognizable by their large eyes and massive membranous ears.",
    features: [
      "Surefooted: You ignore disadvantage on Agility Rolls.",
      "Danger Sense: Once per rest, mark a Stress to force an adversary to reroll an attack against you or an ally within Very Close range.",
    ],
  },
  {
    name: "Halfling",
    description: "Small humanoids with large hairy feet and prominent rounded ears.",
    features: [
      "Luckbringer: At the start of each session, everyone in your party gains a Hope.",
      "Internal Compass: When you roll a 1 on your Hope Die, you can reroll it.",
    ],
  },
  {
    name: "Human",
    description: "Most easily recognized by their dexterous hands, rounded ears, and bodies built for endurance.",
    features: [
      "High Stamina: Gain an additional Stress slot at character creation.",
      "Adaptability: When you fail a roll that utilized one of your Experiences, you can mark a Stress to reroll.",
    ],
  },
  {
    name: "Infernis",
    description:
      "Humanoids who possess sharp canine teeth, pointed ears, and horns. They are the descendants of demons from the Circles Below.",
    features: [
      "Fearless: When you roll with Fear, you can mark 2 Stress to change it into a roll with Hope instead.",
      "Dread Visage: You have advantage on rolls to intimidate hostile creatures.",
    ],
  },
  {
    name: "Katari",
    description: "Feline humanoids with retractable claws, vertically slit pupils, and high, triangular ears.",
    features: [
      "Feline Instincts: When you make an Agility Roll, you can spend 2 Hope to reroll your Hope Die.",
      "Retracting Claws: Make an Agility Roll to scratch a target within Melee range. On a success, they become temporarily Vulnerable.",
    ],
  },
  {
    name: "Orc",
    description:
      "Humanoids most easily recognized by their square features and boar-like tusks that protrude from their lower jaw.",
    features: [
      "Sturdy: When you have 1 Hit Point remaining, attacks against you have disadvantage.",
      "Tusks: When you succeed on an attack against a target within Melee range, you can spend a Hope to gore the target with your tusks, dealing an extra 1d6 damage.",
    ],
  },
  {
    name: "Ribbet",
    description: "Resemble anthropomorphic frogs with protruding eyes and webbed hands and feet.",
    features: [
      "Amphibious: You can breathe and move naturally underwater.",
      "Long Tongue: You can use your long tongue to grab onto things within Close range. Mark a Stress to use your tongue as a Finesse Close weapon that deals d12 physical damage using your Proficiency.",
    ],
  },
  {
    name: "Simiah",
    description: "Resemble anthropomorphic monkeys and apes with long limbs and prehensile feet.",
    features: [
      "Natural Climber: You have advantage on Agility Rolls that involve balancing and climbing.",
      "Nimble: Gain a permanent +1 bonus to your Evasion at character creation.",
    ],
  },
]

const COMMUNITIES: Community[] = [
  {
    name: "Highborne",
    description: "Accustomed to a life of elegance, opulence, and prestige within the upper echelons of society.",
    feature:
      "Privilege: You have advantage on rolls to consort with nobles, negotiate prices, or leverage your reputation to get what you want.",
    adjectives: ["amiable", "candid", "conniving", "enterprising", "ostentatious", "unflappable"],
  },
  {
    name: "Loreborne",
    description: "From a society that favors strong academic or political prowess.",
    feature:
      "Well-Read: You have advantage on rolls that involve the history, culture, or politics of a prominent person or place.",
    adjectives: ["direct", "eloquent", "inquisitive", "patient", "rhapsodic", "witty"],
  },
  {
    name: "Orderborne",
    description: "From a collective that focuses on discipline or faith, and you uphold a set of principles.",
    feature:
      "Dedicated: Record three sayings or values your upbringing instilled in you. Once per rest, when you describe how you're embodying one of these principles through your current action, you can roll a d20 as your Hope Die.",
    adjectives: ["ambitious", "benevolent", "pensive", "prudent", "sardonic", "stoic"],
  },
  {
    name: "Ridgeborne",
    description: "Called the rocky peaks and sharp cliffs of the mountainside home.",
    feature:
      "Steady: You have advantage on rolls to traverse dangerous cliffs and ledges, navigate harsh environments, and use your survival knowledge.",
    adjectives: ["bold", "hardy", "indomitable", "loyal", "reserved", "stubborn"],
  },
  {
    name: "Seaborne",
    description: "Lived on or near a large body of water.",
    feature:
      "Know the Tide: You can sense the ebb and flow of life. When you roll with Fear, place a token on your community card. You can hold a number of tokens equal to your level. Before you make an action roll, you can spend any number of these tokens to gain a +1 bonus to the roll for each token spent.",
    adjectives: ["candid", "cooperative", "exuberant", "fierce", "resolute", "weathered"],
  },
  {
    name: "Slyborne",
    description:
      "From a group that operates outside the law, including all manner of criminals, grifters, and con artists.",
    feature:
      "Scoundrel: You have advantage on rolls to negotiate with criminals, detect lies, or find a safe place to hide.",
    adjectives: ["calculating", "clever", "formidable", "perceptive", "shrewd", "tenacious"],
  },
  {
    name: "Underborne",
    description: "From a subterranean society.",
    feature:
      "Low-Light Living: When you're in an area with low light or heavy shadow, you have advantage on rolls to hide, investigate, or perceive details within that area.",
    adjectives: ["composed", "elusive", "indomitable", "innovative", "resourceful", "unpretentious"],
  },
  {
    name: "Wanderborne",
    description: "Lived as a nomad, forgoing a permanent home and experiencing a wide variety of cultures.",
    feature:
      "Nomadic Pack: Add a Nomadic Pack to your inventory. Once per session, you can spend a Hope to reach into this pack and pull out a mundane item that's useful to your situation.",
    adjectives: ["inscrutable", "magnanimous", "mirthful", "reliable", "savvy", "unorthodox"],
  },
  {
    name: "Wildborne",
    description: "Lived deep within the forest.",
    feature: "Lightfoot: Your movement is naturally silent. You have advantage on rolls to move without being heard.",
    adjectives: ["hardy", "loyal", "nurturing", "reclusive", "sagacious", "vibrant"],
  },
]

interface StepTwoProps {
  character: Character
  setCharacter: (character: Character) => void
  nextStep: () => void
  prevStep: () => void
}

export function StepTwo({ character, setCharacter, nextStep, prevStep }: StepTwoProps) {
  const handleAncestrySelect = (ancestry: Ancestry) => {
    setCharacter({
      ...character,
      ancestry: ancestry,
    })
  }

  const handleCommunitySelect = (community: Community) => {
    setCharacter({
      ...character,
      community: community,
    })
  }

  const canProceed = character.ancestry && character.community

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Choose Your Ancestry</CardTitle>
          <CardDescription>
            Your character's ancestry represents their species or lineage; it grants them certain physical traits and
            two unique ancestry features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
            {ANCESTRIES.map((ancestry) => (
              <Card
                key={ancestry.name}
                className={`cursor-pointer transition-all ${
                  character.ancestry?.name === ancestry.name ? "ring-2 ring-primary" : "hover:shadow-md"
                }`}
                onClick={() => handleAncestrySelect(ancestry)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{ancestry.name}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground mb-2">{ancestry.description}</p>
                  <div className="space-y-1">
                    {ancestry.features.map((feature, index) => (
                      <p key={index} className="text-xs">
                        <strong>•</strong> {feature.split(":")[0]}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Choose Your Community</CardTitle>
          <CardDescription>
            Your character's community represents their culture or environment of origin and grants them a community
            feature.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMMUNITIES.map((community) => (
              <Card
                key={community.name}
                className={`cursor-pointer transition-all ${
                  character.community?.name === community.name ? "ring-2 ring-primary" : "hover:shadow-md"
                }`}
                onClick={() => handleCommunitySelect(community)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{community.name}</CardTitle>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {community.adjectives.slice(0, 3).map((adj) => (
                      <Badge key={adj} variant="outline" className="text-xs">
                        {adj}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground mb-2">{community.description}</p>
                  <p className="text-xs">
                    <strong>{community.feature.split(":")[0]}:</strong> {community.feature.split(":")[1]}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep}>
          Previous
        </Button>
        <Button onClick={nextStep} disabled={!canProceed}>
          Next: Character Traits
        </Button>
      </div>
    </div>
  )
}
