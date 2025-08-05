"use client"

import { useState } from "react"
import { StepOne } from "../components/step-one"
import { StepTwo } from "../components/step-two"
import { StepThree } from "../components/step-three"
import { StepFour } from "../components/step-four"
import { StepSix } from "../components/step-six"
import { StepSeven } from "../components/step-seven"
import { StepNine } from "../components/step-nine"
import { CharacterSheet } from "../components/character-sheet"
import { Progress } from "../components/ui/progress"
import type { Character } from "../types/character"
import { StepEight } from '@/components/step-eight'
import { StepFive } from '@/components/step-five'

const INITIAL_CHARACTER: Character = {
  name: "",
  pronouns: "",
  description: "",
  level: 1,
  class: null,
  subclass: null,
  ancestry: null,
  community: null,
  traits: {
    agility: 0,
    strength: 0,
    finesse: 0,
    instinct: 0,
    presence: 0,
    knowledge: 0,
  },
  evasion: 0,
  hitPoints: 0,
  stress: 6,
  hope: 2,
  proficiency: 1,
  equipment: {
    primaryWeapon: null,
    secondaryWeapon: null,
    armor: null,
    inventory: ["torch", "50 feet of rope", "basic supplies", "1 handful of gold"],
  },
  experiences: [],
  domainCards: [],
  background: {
    answers: [],
    connections: [],
  },
}

const STEP_NAMES = [
  "Class & Subclass",
  "Heritage",
  "Character Traits",
  "Additional Info",
  "Starting Equipment",
  "Background",
  "Experiences",
  "Domain Cards",
  "Connections",
  "Character Sheet",
]

export default function CharacterCreator() {
  const [currentStep, setCurrentStep] = useState(1)
  const [character, setCharacter] = useState<Character>(INITIAL_CHARACTER)

  const nextStep = () => {
    if (currentStep < 10) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const progress = (currentStep / 10) * 100

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-center mb-4">DaggerHeart Character Creator</h1>
            <div className="mb-4">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Step {currentStep} of 10</span>
                <span>{STEP_NAMES[currentStep - 1]}</span>
              </div>
              <Progress value={progress} className="w-full" />
            </div>
          </div>

          {currentStep === 1 && <StepOne character={character} setCharacter={setCharacter} nextStep={nextStep} />}
          {currentStep === 2 && (
            <StepTwo character={character} setCharacter={setCharacter} nextStep={nextStep} prevStep={prevStep} />
          )}
          {currentStep === 3 && (
            <StepThree character={character} setCharacter={setCharacter} nextStep={nextStep} prevStep={prevStep} />
          )}
          {currentStep === 4 && (
            <StepFour character={character} setCharacter={setCharacter} nextStep={nextStep} prevStep={prevStep} />
          )}
          {currentStep === 5 && (
            <StepFive character={character} setCharacter={setCharacter} nextStep={nextStep} prevStep={prevStep} />
          )}
          {currentStep === 6 && (
            <StepSix character={character} setCharacter={setCharacter} nextStep={nextStep} prevStep={prevStep} />
          )}
          {currentStep === 7 && (
            <StepSeven character={character} setCharacter={setCharacter} nextStep={nextStep} prevStep={prevStep} />
          )}
          {currentStep === 8 && (
            <StepEight character={character} setCharacter={setCharacter} nextStep={nextStep} prevStep={prevStep} />
          )}
          {currentStep === 9 && (
            <StepNine character={character} setCharacter={setCharacter} nextStep={nextStep} prevStep={prevStep} />
          )}
          {currentStep === 10 && <CharacterSheet character={character} prevStep={prevStep} />}
        </div>
      </div>
    </div>
  )
}
