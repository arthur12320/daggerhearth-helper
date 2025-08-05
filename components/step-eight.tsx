"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Character, DomainCard } from "../types/character"

// Sample domain cards for each domain - in a real app, these would come from a comprehensive database
const DOMAIN_CARDS: Record<string, DomainCard[]> = {
  Arcana: [
    {
      name: "Rune Ward",
      domain: "Arcana",
      level: 1,
      type: "Spell",
      recallCost: 0,
      description: "You have a deeply personal trinket that can be infused with protective magic and held as a ward by you or an ally. The ward's holder can spend a Hope to reduce incoming damage by 1d8."
    },
    {
      name: "Unleash Chaos",
      domain: "Arcana",
      level: 1,
      type: "Spell",
      recallCost: 1,
      description: "At the beginning of a session, place a number of tokens equal to your Spellcast trait on this card. Make a Spellcast Roll against a target within Far range and spend any number of tokens to channel raw energy."
    },
    {
      name: "Wall Walk",
      domain: "Arcana",
      level: 1,
      type: "Spell",
      recallCost: 1,
      description: "Spend a Hope to allow a creature you can touch to climb on walls and ceilings as easily as walking on the ground."
    }
  ],
  Blade: [
    {
      name: "Get Back Up",
      domain: "Blade",
      level: 1,
      type: "Ability",
      recallCost: 1,
      description: "When you take Severe damage, you can mark a Stress to reduce the severity by one threshold."
    },
    {
      name: "Not Good Enough",
      domain: "Blade",
      level: 1,
      type: "Ability",
      recallCost: 1,
      description: "When you roll your damage dice, you can reroll any 1s or 2s."
    },
    {
      name: "Whirlwind",
      domain: "Blade",
      level: 1,
      type: "Ability",
      recallCost: 0,
      description: "When you make a successful attack against a target within Very Close range, you can spend a Hope to use the attack against all other targets within Very Close range."
    }
  ],
  Bone: [
    {
      name: "Deft Maneuvers",
      domain: "Bone",
      level: 1,
      type: "Ability",
      recallCost: 0,
      description: "Once per rest, mark a Stress to sprint anywhere within Far range without making an Agility Roll to get there."
    },
    {
      name: "I See It Coming",
      domain: "Bone",
      level: 1,
      type: "Ability",
      recallCost: 1,
      description: "When you're targeted by an attack made from beyond Melee range, you can mark a Stress to roll a d4 and gain a bonus to your Evasion equal to the result against the attack."
    },
    {
      name: "Untouchable",
      domain: "Bone",
      level: 1,
      type: "Ability",
      recallCost: 1,
      description: "Gain a bonus to your Evasion equal to half your Agility."
    }
  ],
  Codex: [
    {
      name: "Book of Ava",
      domain: "Codex",
      level: 1,
      type: "Grimoire",
      recallCost: 2,
      description: "Power Push: Make a Spellcast Roll against a target within Melee range. Tava's Armor: Spend a Hope to give a target you can touch a +1 bonus to their Armor Score. Ice Spike: Make a Spellcast Roll (12) to summon a large ice spike within Far range."
    },
    {
      name: "Book of Illiat",
      domain: "Codex",
      level: 1,
      type: "Grimoire",
      recallCost: 2,
      description: "Slumber: Make a Spellcast Roll against a target within Very Close range. Arcane Barrage: Once per rest, spend any number of Hope and shoot magical projectiles. Telepathy: Spend a Hope to open a line of mental communication."
    },
    {
      name: "Book of Tyfar",
      domain: "Codex",
      level: 1,
      type: "Grimoire",
      recallCost: 2,
      description: "Wild Flame: Make a Spellcast Roll against up to three adversaries within Melee range. Magic Hand: You conjure a magical hand within Far range. Mysterious Mist: Make a Spellcast Roll (13) to cast a temporary thick fog."
    }
  ],
  Grace: [
    {
      name: "Deft Deceiver",
      domain: "Grace",
      level: 1,
      type: "Ability",
      recallCost: 0,
      description: "Spend a Hope to gain advantage on a roll to deceive or trick someone into believing a lie you tell them."
    },
    {
      name: "Enrapture",
      domain: "Grace",
      level: 1,
      type: "Spell",
      recallCost: 0,
      description: "Make a Spellcast Roll against a target within Close range. On a success, they become temporarily Enraptured."
    },
    {
      name: "Inspirational Words",
      domain: "Grace",
      level: 1,
      type: "Ability",
      recallCost: 1,
      description: "Your speech is imbued with power. After a long rest, place a number of tokens on this card equal to your Presence. When you speak with an ally, you can spend a token to give them a benefit."
    }
  ],
  Midnight: [
    {
      name: "Pick and Pull",
      domain: "Midnight",
      level: 1,
      type: "Ability",
      recallCost: 0,
      description: "You have advantage on action rolls to pick nonmagical locks, disarm nonmagical traps, or steal items from a target."
    },
    {
      name: "Rain of Blades",
      domain: "Midnight",
      level: 1,
      type: "Spell",
      recallCost: 1,
      description: "Spend a Hope to make a Spellcast Roll and conjure throwing blades that strike out at all targets within Very Close range."
    },
    {
      name: "Uncanny Disguise",
      domain: "Midnight",
      level: 1,
      type: "Spell",
      recallCost: 0,
      description: "When you have a few minutes to prepare, you can mark a Stress to don the facade of any humanoid you can picture clearly in your mind."
    }
  ],
  Sage: [
    {
      name: "Gifted Tracker",
      domain: "Sage",
      level: 1,
      type: "Ability",
      recallCost: 0,
      description: "When you're tracking a specific creature or group of creatures based on signs of their passage, you can spend any number of Hope and ask the GM that many questions from a list."
    },
    {
      name: "Nature's Tongue",
      domain: "Sage",
      level: 1,
      type: "Ability",
      recallCost: 0,
      description: "You can speak the language of the natural world. When you want to speak to the plants and animals around you, make an Instinct Roll (12)."
    },
    {
      name: "Vicious Entangle",
      domain: "Sage",
      level: 1,
      type: "Spell",
      recallCost: 1,
      description: "Make a Spellcast Roll against a target within Far range. On a success, roots and vines reach out from the ground, dealing 1d8+1 physical damage and temporarily Restraining the target."
    }
  ],
  Splendor: [
    {
      name: "Bolt Beacon",
      domain: "Splendor",
      level: 1,
      type: "Spell",
      recallCost: 1,
      description: "Make a Spellcast Roll against a target within Far range. On a success, spend a Hope to send a bolt of shimmering light toward them, dealing d8+2 magic damage."
    },
    {
      name: "Mending Touch",
      domain: "Splendor",
      level: 1,
      type: "Spell",
      recallCost: 1,
      description: "You lay your hands upon a creature and channel healing magic to close their wounds. When you can take a few minutes to focus on the target you're helping, you can spend 2 Hope to clear a Hit Point or a Stress on them."
    },
    {
      name: "Reassurance",
      domain: "Splendor",
      level: 1,
      type: "Ability",
      recallCost: 0,
      description: "Once per rest, after an ally attempts an action roll but before the consequences take place, you can offer assistance or words of support. When you do, your ally can reroll their dice."
    }
  ],
  Valor: [
    {
      name: "Bare Bones",
      domain: "Valor",
      level: 1,
      type: "Ability",
      recallCost: 0,
      description: "When you choose not to equip armor, you have a base Armor Score of 3 + your Strength and use special base damage thresholds."
    },
    {
      name: "Forceful Push",
      domain: "Valor",
      level: 1,
      type: "Ability",
      recallCost: 0,
      description: "Make an attack with your primary weapon against a target within Melee range. On a success, you deal damage and knock them back to Close range."
    },
    {
      name: "I Am Your Shield",
      domain: "Valor",
      level: 1,
      type: "Ability",
      recallCost: 1,
      description: "When an ally within Very Close range would take damage, you can mark a Stress to stand in the way and make yourself the target of the attack instead."
    }
  ]
}

interface StepEightProps {
  character: Character
  setCharacter: (character: Character) => void
  nextStep: () => void
  prevStep: () => void
}

export function StepEight({ character, setCharacter, nextStep, prevStep }: StepEightProps) {
  const [selectedCards, setSelectedCards] = useState<DomainCard[]>([])

  const availableDomains = character.class?.domains || []
  const [activeTab, setActiveTab] = useState(availableDomains[0] || "")

  const handleCardSelect = (card: DomainCard) => {
    if (selectedCards.find(c => c.name === card.name)) {
      // Deselect card
      setSelectedCards(selectedCards.filter(c => c.name !== card.name))
    } else if (selectedCards.length < 2) {
      // Select card
      setSelectedCards([...selectedCards, card])
    }
  }

  const handleNext = () => {
    setCharacter({
      ...character,
      domainCards: selectedCards
    })
    nextStep()
  }

  const canProceed = selectedCards.length === 2

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Choose Domain Cards</CardTitle>
          <CardDescription>
            Your class has access to two domains. Choose two cards from your class's domains - you can take one card from each domain or two from a single domain, whichever you prefer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <h4 className="font-semibold mb-2">Your Class Domains:</h4>
            <div className="flex gap-2">
              {availableDomains.map((domain) => (
                <Badge key={domain} variant="default">
                  {domain}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <h4 className="font-semibold mb-2">Selected Cards ({selectedCards.length}/2):</h4>
            <div className="flex gap-2">
              {selectedCards.map((card) => (
                <Badge key={card.name} variant="secondary" className="cursor-pointer" onClick={() => handleCardSelect(card)}>
                  {card.name} ✕
                </Badge>
              ))}
              {selectedCards.length === 0 && (
                <span className="text-muted-foreground text-sm">No cards selected</span>
              )}
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              {availableDomains.map((domain) => (
                <TabsTrigger key={domain} value={domain}>
                  {domain}
                </TabsTrigger>
              ))}
            </TabsList>

            {availableDomains.map((domain) => (
              <TabsContent key={domain} value={domain} className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  {DOMAIN_CARDS[domain]?.map((card) => {
                    const isSelected = selectedCards.find(c => c.name === card.name)
                    const canSelect = !isSelected && selectedCards.length < 2
                    
                    return (
                      <Card
                        key={card.name}
                        className={`cursor-pointer transition-all ${
                          isSelected 
                            ? "ring-2 ring-primary bg-primary/5" 
                            : canSelect 
                              ? "hover:shadow-md" 
                              : "opacity-50 cursor-not-allowed"
                        }`}
                        onClick={() => (canSelect || isSelected) && handleCardSelect(card)}
                      >
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-lg">{card.name}</CardTitle>
                              <div className="flex gap-2 mt-1">
                                <Badge variant="outline" className="text-xs">
                                  Level {card.level}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {card.type}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  Recall: {card.recallCost}
                                </Badge>
                              </div>
                            </div>
                            {isSelected && (
                              <Badge variant="default">Selected</Badge>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-sm text-muted-foreground">{card.description}</p>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold mb-2">Domain Card Information:</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• <strong>Level:</strong> You cannot acquire a domain card with a level higher than your PC's</li>
              <li>• <strong>Recall Cost:</strong> The amount of Stress you must mark to swap this card from your vault with a card from your loadout</li>
              <li>• <strong>Loadout:</strong> You can have up to 5 domain cards in your loadout at one time</li>
              <li>• <strong>Vault:</strong> Cards not in your loadout are stored in your vault and are inactive</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep}>
          Previous
        </Button>
        <Button onClick={handleNext} disabled={!canProceed}>
          Next: Connections
        </Button>
      </div>
    </div>
  )
}
