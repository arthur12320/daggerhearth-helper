"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { Character } from "../types/character"

const BACKGROUND_QUESTIONS: Record<string, string[]> = {
  Bard: [
    "Who from your community taught you to have such confidence in yourself?",
    "You were in love once. Who did you adore, and how did they hurt you?",
    "You've always looked up to another bard. Who are they, and why do you idolize them?"
  ],
  Druid: [
    "Why was the community you grew up in so reliant on nature and its creatures?",
    "Who was the first wild animal you bonded with? Why did your bond end?",
    "Who has been trying to hunt you down? What do they want from you?"
  ],
  Guardian: [
    "Who from your community did you fail to protect, and why do you still think of them?",
    "You've been tasked with protecting something important and delivering it somewhere dangerous. What is it, and where does it need to go?",
    "You consider an aspect of yourself to be a weakness. What is it, and how has it affected you?"
  ],
  Ranger: [
    "A terrible creature hurt your community, and you've vowed to hunt them down. What are they, and what unique trail or sign do they leave behind?",
    "Your first kill almost killed you, too. What was it, and what part of you was never the same after that event?",
    "You've traveled many dangerous lands, but what is the one place you refuse to go?"
  ],
  Rogue: [
    "What did you get caught doing that got you exiled from your home community?",
    "You used to have a different life, but you've tried to leave it behind. Who from your past is still chasing you?",
    "Who from your past were you most sad to say goodbye to?"
  ],
  Seraph: [
    "Which god did you devote yourself to? What incredible feat did they perform for you in a moment of desperation?",
    "How did your appearance change after taking your oath?",
    "In what strange or unique way do you communicate with your god?"
  ],
  Sorcerer: [
    "What did you do that made the people in your community wary of you?",
    "What mentor taught you to control your untamed magic, and why are they no longer able to guide you?",
    "You have a deep fear you hide from everyone. What is it, and why does it scare you?"
  ],
  Warrior: [
    "Who taught you to fight, and why did they stay behind when you left home?",
    "Somebody defeated you in battle years ago and left you to die. Who was it, and how did they betray you?",
    "What legendary place have you always wanted to visit, and why is it so special?"
  ],
  Wizard: [
    "What responsibilities did your community once count on you for? How did you let them down?",
    "You've spent your life searching for a book or object of great significance. What is it, and why is it so important to you?",
    "You have a powerful rival. Who are they, and why are you so determined to defeat them?"
  ]
}

interface StepSixProps {
  character: Character
  setCharacter: (character: Character) => void
  nextStep: () => void
  prevStep: () => void
}

export function StepSix({ character, setCharacter, nextStep, prevStep }: StepSixProps) {
  const [answers, setAnswers] = useState<string[]>(["", "", ""])

  const questions = character.class ? BACKGROUND_QUESTIONS[character.class.name] || [] : []

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers]
    newAnswers[index] = value
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    setCharacter({
      ...character,
      background: {
        ...character.background,
        answers: answers.filter(answer => answer.trim() !== "")
      }
    })
    nextStep()
  }

  const hasAtLeastOneAnswer = answers.some(answer => answer.trim() !== "")

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Create Your Background</CardTitle>
          <CardDescription>
            Develop your character's background by answering the background questions for your class. You can modify or replace them if they don't fit the character you want to play. Your background has no explicit mechanical effect, but it greatly affects the character you'll play and the prep the GM will do.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {questions.map((question, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`question-${index}`} className="text-sm font-medium">
                  {question}
                </Label>
                <Textarea
                  id={`question-${index}`}
                  placeholder="Your answer..."
                  value={answers[index]}
                  onChange={(e) => handleAnswerChange(index, e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold mb-2">Background Tips:</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Your background greatly affects the character you'll play and the prep the GM will do</li>
              <li>• You can adjust choices you made in earlier steps to better reflect this background</li>
              <li>• You can leave your character's past more ambiguous and discover their backstory through play</li>
              <li>• Feel free to modify or replace questions if they don't fit your character concept</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep}>
          Previous
        </Button>
        <Button onClick={handleNext} disabled={!hasAtLeastOneAnswer}>
          Next: Experiences
        </Button>
      </div>
    </div>
  )
}
