"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { X } from 'lucide-react'
import type { Character, Experience } from "../types/character"

const EXAMPLE_EXPERIENCES = {
  backgrounds: [
    "Assassin", "Blacksmith", "Bodyguard", "Bounty Hunter", "Chef to the Royal Family", 
    "Circus Performer", "Con Artist", "Fallen Monarch", "Field Medic", "High Priestess", 
    "Merchant", "Noble", "Pirate", "Politician", "Runaway", "Scholar", "Sellsword", 
    "Soldier", "Storyteller", "Thief", "World Traveler"
  ],
  characteristics: [
    "Affable", "Battle-Hardened", "Bookworm", "Charming", "Cowardly", "Friend to All", 
    "Helpful", "Intimidating Presence", "Leader", "Lone Wolf", "Loyal", "Observant", 
    "Prankster", "Silver Tongue", "Sticky Fingers", "Stubborn to a Fault", "Survivor", 
    "Young and Naive"
  ],
  specialties: [
    "Acrobat", "Gambler", "Healer", "Inventor", "Magical Historian", "Mapmaker", 
    "Master of Disguise", "Navigator", "Sharpshooter", "Survivalist", "Swashbuckler", 
    "Tactician"
  ],
  skills: [
    "Animal Whisperer", "Barter", "Deadly Aim", "Fast Learner", "Incredible Strength", 
    "Liar", "Light Feet", "Negotiator", "Photographic Memory", "Quick Hands", "Repair", 
    "Scavenger", "Tracker"
  ],
  phrases: [
    "Catch Me If You Can", "Fake It Till You Make It", "First Time's the Charm", 
    "Hold the Line", "I Won't Let You Down", "I'll Catch You", "I've Got Your Back", 
    "Knowledge Is Power", "Nature's Friend", "Never Again", "No One Left Behind", 
    "Pick on Someone Your Own Size", "The Show Must Go On", "This Is Not a Negotiation", 
    "Wolf in Sheep's Clothing"
  ]
}

interface StepSevenProps {
  character: Character
  setCharacter: (character: Character) => void
  nextStep: () => void
  prevStep: () => void
}

export function StepSeven({ character, setCharacter, nextStep, prevStep }: StepSevenProps) {
  const [experiences, setExperiences] = useState<Experience[]>([
    { name: "", modifier: 2 },
    { name: "", modifier: 2 }
  ])
  const [selectedCategory, setSelectedCategory] = useState<string>("backgrounds")

  const handleExperienceChange = (index: number, name: string) => {
    const newExperiences = [...experiences]
    newExperiences[index] = { ...newExperiences[index], name }
    setExperiences(newExperiences)
  }

  const handleExampleSelect = (example: string) => {
    const emptyIndex = experiences.findIndex(exp => exp.name === "")
    if (emptyIndex !== -1) {
      handleExperienceChange(emptyIndex, example)
    }
  }

  const handleNext = () => {
    const validExperiences = experiences.filter(exp => exp.name.trim() !== "")
    setCharacter({
      ...character,
      experiences: validExperiences
    })
    nextStep()
  }

  const canProceed = experiences.filter(exp => exp.name.trim() !== "").length >= 2

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Create Your Experiences</CardTitle>
          <CardDescription>
            An Experience is a word or phrase used to encapsulate a specific set of skills, personality traits, or aptitudes your character has acquired over the course of their life. Your PC gets two Experiences at character creation, each with a +2 modifier.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {experiences.map((experience, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`experience-${index}`}>
                  Experience {index + 1}
                </Label>
                <div className="flex gap-2">
                  <Input
                    id={`experience-${index}`}
                    placeholder="Enter experience name..."
                    value={experience.name}
                    onChange={(e) => handleExperienceChange(index, e.target.value)}
                    className="flex-1"
                  />
                  <Badge variant="secondary" className="px-3 py-2">
                    +{experience.modifier}
                  </Badge>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
            <h4 className="font-semibold mb-2">Experience Guidelines:</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• An Experience can't be too broadly applicable (avoid "Lucky" or "Highly Skilled")</li>
              <li>• It can't grant specific mechanical benefits like magic spells or special abilities</li>
              <li>• When you make a move, you can spend a Hope to add a relevant Experience's modifier to the action roll</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Example Experiences</CardTitle>
          <CardDescription>
            Click on any example to add it to an empty Experience slot.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-2 mb-4">
              {Object.keys(EXAMPLE_EXPERIENCES).map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="capitalize"
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {EXAMPLE_EXPERIENCES[selectedCategory as keyof typeof EXAMPLE_EXPERIENCES].map((example) => (
                <Badge
                  key={example}
                  variant="outline"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => handleExampleSelect(example)}
                >
                  {example}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep}>
          Previous
        </Button>
        <Button onClick={handleNext} disabled={!canProceed}>
          Next: Domain Cards
        </Button>
      </div>
    </div>
  )
}
