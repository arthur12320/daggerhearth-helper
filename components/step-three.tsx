"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import type { Character, Traits } from "../types/character"

// Each modifier gets a unique identifier to handle duplicates
const TRAIT_MODIFIERS = [
  { value: 2, id: "mod-2" },
  { value: 1, id: "mod-1-first" },
  { value: 1, id: "mod-1-second" },
  { value: 0, id: "mod-0-first" },
  { value: 0, id: "mod-0-second" },
  { value: -1, id: "mod-minus-1" },
]

const TRAIT_DESCRIPTIONS = {
  agility:
    "Use it to Sprint, Leap, Maneuver, etc. A high Agility means you're fast on your feet, nimble on difficult terrain, and quick to react to danger.",
  strength:
    "Use it to Lift, Smash, Grapple, etc. A high Strength means you're better at feats that test your physical prowess and stamina.",
  finesse:
    "Use it to Control, Hide, Tinker, etc. A high Finesse means you're skilled at tasks that require accuracy, stealth, or the utmost control.",
  instinct:
    "Use it to Perceive, Sense, Navigate, etc. A high Instinct means you have a keen sense of your surroundings and a natural intuition.",
  presence:
    "Use it to Charm, Perform, Deceive, etc. A high Presence means you have a strong force of personality and a facility for social situations.",
  knowledge:
    "Use it to Recall, Analyze, Comprehend, etc. A high Knowledge means you know information others don't and understand how to apply your mind.",
}

interface StepThreeProps {
  character: Character
  setCharacter: (character: Character) => void
  nextStep: () => void
  prevStep: () => void
}

export function StepThree({ character, setCharacter, nextStep, prevStep }: StepThreeProps) {
  const [assignedModifiers, setAssignedModifiers] = useState<Record<string, string>>({})

  const handleTraitAssignment = (trait: keyof Traits, modifierId: string) => {
    // Remove the modifier from any previously assigned trait
    const newAssignedModifiers = { ...assignedModifiers }
    Object.keys(newAssignedModifiers).forEach((key) => {
      if (newAssignedModifiers[key] === modifierId) {
        delete newAssignedModifiers[key]
      }
    })

    // Assign the modifier to the new trait
    newAssignedModifiers[trait] = modifierId

    setAssignedModifiers(newAssignedModifiers)

    // Update character traits
    const modifier = TRAIT_MODIFIERS.find((m) => m.id === modifierId)
    if (modifier) {
      const newTraits = { ...character.traits }
      newTraits[trait] = modifier.value

      setCharacter({
        ...character,
        traits: newTraits,
      })
    }
  }

  const getAvailableModifiers = (currentTrait?: keyof Traits) => {
    const usedModifierIds = Object.values(assignedModifiers).filter((id) =>
      currentTrait ? assignedModifiers[currentTrait] !== id : true,
    )
    return TRAIT_MODIFIERS.filter((mod) => !usedModifierIds.includes(mod.id))
  }

  const isTraitAssigned = (trait: keyof Traits) => {
    return trait in assignedModifiers
  }

  const allTraitsAssigned = Object.keys(assignedModifiers).length === 6

  const getModifierColor = (value: number) => {
    if (value >= 2) return "bg-green-100 text-green-800"
    if (value >= 1) return "bg-blue-100 text-blue-800"
    if (value >= 0) return "bg-gray-100 text-gray-800"
    return "bg-red-100 text-red-800"
  }

  const getCurrentModifierValue = (trait: keyof Traits) => {
    const modifierId = assignedModifiers[trait]
    if (!modifierId) return null
    const modifier = TRAIT_MODIFIERS.find((m) => m.id === modifierId)
    return modifier?.value ?? null
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Assign Character Traits</CardTitle>
          <CardDescription>
            Your character has six traits that represent their physical, mental, and social aptitude. Assign the
            modifiers +2, +1, +1, +0, +0, -1 to your character's traits in any order you wish.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <h4 className="font-semibold mb-2">Available Modifiers:</h4>
            <div className="flex gap-2">
              {TRAIT_MODIFIERS.map((modifier) => (
                <Badge
                  key={modifier.id}
                  variant={Object.values(assignedModifiers).includes(modifier.id) ? "secondary" : "default"}
                  className={Object.values(assignedModifiers).includes(modifier.id) ? "opacity-50" : ""}
                >
                  {modifier.value >= 0 ? `+${modifier.value}` : modifier.value}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(TRAIT_DESCRIPTIONS).map(([trait, description]) => {
              const currentValue = getCurrentModifierValue(trait as keyof Traits)
              return (
                <Card key={trait} className={isTraitAssigned(trait as keyof Traits) ? "ring-1 ring-primary" : ""}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg capitalize">{trait}</CardTitle>
                      {currentValue !== null && (
                        <Badge className={getModifierColor(currentValue)}>
                          {currentValue >= 0 ? `+${currentValue}` : currentValue}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground mb-3">{description}</p>
                    <Select
                      value={assignedModifiers[trait] || ""}
                      onValueChange={(value) => handleTraitAssignment(trait as keyof Traits, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select modifier" />
                      </SelectTrigger>
                      <SelectContent>
                        {getAvailableModifiers(trait as keyof Traits).map((modifier) => (
                          <SelectItem key={modifier.id} value={modifier.id}>
                            {modifier.value >= 0 ? `+${modifier.value}` : modifier.value}
                          </SelectItem>
                        ))}
                        {isTraitAssigned(trait as keyof Traits) && (
                          <SelectItem value={assignedModifiers[trait]}>
                            {currentValue !== null && (currentValue >= 0 ? `+${currentValue}` : currentValue)} (Current)
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep}>
          Previous
        </Button>
        <Button onClick={nextStep} disabled={!allTraitsAssigned}>
          Next: Additional Info
        </Button>
      </div>
    </div>
  )
}
