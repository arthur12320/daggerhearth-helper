"use client"

import { useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Character } from "../types/character"

interface StepFourProps {
  character: Character
  setCharacter: (character: Character) => void
  nextStep: () => void
  prevStep: () => void
}

export function StepFour({ character, setCharacter, nextStep, prevStep }: StepFourProps) {
  useEffect(() => {
    if (character.class && character.evasion !== character.class.startingEvasion) {
      // Only update if the values haven't been set yet
      setCharacter({
        ...character,
        evasion: character.class.startingEvasion,
        hitPoints: character.class.startingHitPoints,
        stress: 6, // All PCs start with 6 Stress slots
        hope: 2, // All PCs start with 2 Hope
        proficiency: 1, // At Level 1, Proficiency is 1
      })
    }
  }, [character]) // Updated to include the entire character object as dependency

  const getDamageThresholds = () => {
    const level = character.level
    return {
      major: level,
      severe: level * 2,
    }
  }

  const thresholds = getDamageThresholds()

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Additional Character Information</CardTitle>
          <CardDescription>These values are automatically calculated based on your class and level.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="font-medium">Level</span>
                <Badge variant="default">{character.level}</Badge>
              </div>

              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="font-medium">Evasion</span>
                <Badge variant="secondary">{character.evasion}</Badge>
              </div>

              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="font-medium">Hit Points (HP)</span>
                <Badge variant="secondary">{character.hitPoints}</Badge>
              </div>

              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="font-medium">Stress Slots</span>
                <Badge variant="secondary">{character.stress}</Badge>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="font-medium">Hope</span>
                <Badge variant="secondary">{character.hope}</Badge>
              </div>

              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="font-medium">Proficiency</span>
                <Badge variant="secondary">{character.proficiency}</Badge>
              </div>

              <div className="p-3 bg-muted rounded-lg">
                <div className="font-medium mb-2">Damage Thresholds</div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Major:</span>
                    <span>{thresholds.major}+ (mark 2 HP)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Severe:</span>
                    <span>{thresholds.severe}+ (mark 3 HP)</span>
                  </div>
                  <div className="text-muted-foreground text-xs mt-2">
                    *Final thresholds will be calculated with armor
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold mb-2">Key Information:</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>
                • <strong>Evasion:</strong> Represents your ability to avoid attacks and unwanted effects
              </li>
              <li>
                • <strong>Hit Points:</strong> Abstract measure of your physical health
              </li>
              <li>
                • <strong>Stress:</strong> Ability to withstand mental, emotional, and physical strain
              </li>
              <li>
                • <strong>Hope:</strong> Metacurrency that fuels special moves and abilities
              </li>
              <li>
                • <strong>Proficiency:</strong> Determines how many damage dice you roll with weapons
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep}>
          Previous
        </Button>
        <Button onClick={nextStep}>Next: Starting Equipment</Button>
      </div>
    </div>
  )
}
