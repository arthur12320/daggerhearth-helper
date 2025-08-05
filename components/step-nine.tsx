"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { Character } from "../types/character"

// Connection questions from the SRD for each class
const CONNECTION_QUESTIONS: Record<string, string[]> = {
  Bard: [
    "What made you realize we were going to be such good friends?",
    "What do I do that annoys you?",
    "Why do you grab my hand at night?",
  ],
  Druid: [
    "What did you confide in me that makes me leap into danger for you every time?",
    "What animal do I say you remind me of?",
    "What affectionate nickname have you given me?",
  ],
  Guardian: [
    "How did I save your life the first time we met?",
    "What small gift did you give me that you notice I always carry with me?",
    "What lie have you told me about yourself that I absolutely believe?",
  ],
  Ranger: [
    "What friendly competition do we have?",
    "Why do you act differently when we're alone than when others are around?",
    "What threat have you asked me to watch for, and why are you worried about it?",
  ],
  Rogue: [
    "What did I recently convince you to do that got us both in trouble?",
    "What have I discovered about your past that I hold secret from the others?",
    "Who do you know from my past, and how have they influenced your feelings about me?",
  ],
  Seraph: [
    "What promise did you make me agree to, should you die on the battlefield?",
    "Why do you ask me so many questions about my god?",
    "You've told me to protect one member of our party above all others, even yourself. Who are they and why?",
  ],
  Sorcerer: [
    "Why do you trust me so deeply?",
    "What did I do that makes you cautious around me?",
    "Why do we keep our shared past a secret?",
  ],
  Warrior: [
    "We knew each other long before this party came together. How?",
    "What mundane task do you usually help me with off the battlefield?",
    "What fear am I helping you overcome?",
  ],
  Wizard: [
    "What favor have I asked of you that you're not sure you can fulfill?",
    "What weird hobby or strange fascination do we both share?",
    "What secret about yourself have you entrusted only to me?",
  ],
}

interface StepNineProps {
  character: Character
  setCharacter: (character: Character) => void
  nextStep: () => void
  prevStep: () => void
}

export function StepNine({ character, setCharacter, nextStep, prevStep }: StepNineProps) {
  const [connections, setConnections] = useState<string[]>(character.background.connections || ["", "", ""])

  const handleConnectionChange = (index: number, value: string) => {
    const newConnections = [...connections]
    newConnections[index] = value
    setConnections(newConnections)

    setCharacter({
      ...character,
      background: {
        ...character.background,
        connections: newConnections,
      },
    })
  }

  const questions = character.class ? CONNECTION_QUESTIONS[character.class.name] || [] : []

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Create Your Connections</CardTitle>
          <CardDescription>
            Connections are the relationships between the PCs. These questions help establish bonds and shared history
            with other player characters. In an actual game, you would discuss these with other players to create
            meaningful relationships.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-muted p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2">How Connections Work:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Go around the table and have each player describe their characters</li>
              <li>• Discuss potential connections using the questions as inspiration</li>
              <li>• Suggest at least one connection between your character and each other PC</li>
              <li>• Accept any suggested connections you want to explore, reject any you don't</li>
              <li>• It's okay if there isn't a connection between every pair of PCs</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Connection Questions for Your Class</CardTitle>
          <CardDescription>
            These are suggested questions for a {character.class?.name || "character"} to ask other player characters.
            You can modify these or create your own questions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {questions.map((question, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`connection-${index}`} className="text-sm font-medium">
                  Connection Question {index + 1}
                </Label>
                <p className="text-sm text-muted-foreground mb-2">{question}</p>
                <Textarea
                  id={`connection-${index}`}
                  value={connections[index] || ""}
                  onChange={(e) => handleConnectionChange(index, e.target.value)}
                  placeholder="Notes about this connection or how you might use this question..."
                  className="min-h-[80px]"
                />
              </div>
            ))}

            {questions.length === 0 && (
              <div className="text-center text-muted-foreground">
                <p>No connection questions available for your selected class.</p>
                <p>
                  You can create your own connection questions or discuss relationships organically with other players.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Character Creation Complete!</CardTitle>
          <CardDescription>
            You've finished creating your DaggerHeart character! Remember that character creation is collaborative, and
            you can always adjust details as you play and discover more about your character.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>Next Steps:</strong> Review your character sheet, discuss connections with other players, and work
              with your GM to integrate your character into the campaign world.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep}>
          Previous
        </Button>
        <Button onClick={nextStep}>Complete Character</Button>
      </div>
    </div>
  )
}
