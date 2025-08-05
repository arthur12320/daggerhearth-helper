"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Character, Weapon, Armor } from "../types/character"

const TIER_1_PRIMARY_WEAPONS: Weapon[] = [
  {
    name: "Broadsword",
    trait: "Agility",
    range: "Melee",
    damage: "d8 phy",
    burden: "One-Handed",
    feature: "Reliable: +1 to attack rolls",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Longsword",
    trait: "Agility",
    range: "Melee",
    damage: "d8+3 phy",
    burden: "Two-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Battleaxe",
    trait: "Strength",
    range: "Melee",
    damage: "d10+3 phy",
    burden: "Two-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Greatsword",
    trait: "Strength",
    range: "Melee",
    damage: "d10+3 phy",
    burden: "Two-Handed",
    feature:
      "Massive: −1 to Evasion; on a successful attack, roll an additional damage die and discard the lowest result.",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Mace",
    trait: "Strength",
    range: "Melee",
    damage: "d8+1 phy",
    burden: "One-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Warhammer",
    trait: "Strength",
    range: "Melee",
    damage: "d12+3 phy",
    burden: "Two-Handed",
    feature: "Heavy: −1 to Evasion",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Dagger",
    trait: "Finesse",
    range: "Melee",
    damage: "d8+1 phy",
    burden: "One-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Quarterstaff",
    trait: "Instinct",
    range: "Melee",
    damage: "d10+3 phy",
    burden: "Two-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Cutlass",
    trait: "Presence",
    range: "Melee",
    damage: "d8+1 phy",
    burden: "One-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Rapier",
    trait: "Presence",
    range: "Melee",
    damage: "d8 phy",
    burden: "One-Handed",
    feature: "Quick: When you make an attack, you can mark a Stress to target another creature within range.",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Halberd",
    trait: "Strength",
    range: "Very Close",
    damage: "d10+2 phy",
    burden: "Two-Handed",
    feature: "Cumbersome: −1 to Finesse",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Spear",
    trait: "Finesse",
    range: "Very Close",
    damage: "d10+2 phy",
    burden: "Two-Handed",
    feature: "Cumbersome: −1 to Finesse",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Shortbow",
    trait: "Agility",
    range: "Far",
    damage: "d6+3 phy",
    burden: "Two-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Crossbow",
    trait: "Finesse",
    range: "Far",
    damage: "d6+1 phy",
    burden: "One-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Longbow",
    trait: "Agility",
    range: "Very Far",
    damage: "d8+3 phy",
    burden: "Two-Handed",
    feature: "Cumbersome: −1 to Finesse",
    tier: 1,
    category: "Primary",
  },
]

const TIER_1_MAGIC_WEAPONS: Weapon[] = [
  {
    name: "Arcane Gauntlets",
    trait: "Strength",
    range: "Melee",
    damage: "d10+3 mag",
    burden: "Two-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Hallowed Axe",
    trait: "Strength",
    range: "Melee",
    damage: "d8+1 mag",
    burden: "One-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Glowing Rings",
    trait: "Agility",
    range: "Very Close",
    damage: "d10+1 mag",
    burden: "Two-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Hand Runes",
    trait: "Instinct",
    range: "Very Close",
    damage: "d10 mag",
    burden: "One-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Returning Blade",
    trait: "Finesse",
    range: "Close",
    damage: "d8 mag",
    burden: "One-Handed",
    feature:
      "Returning: When this weapon is thrown within its range, it appears in your hand immediately after the attack.",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Shortstaff",
    trait: "Instinct",
    range: "Close",
    damage: "d8+1 mag",
    burden: "One-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Dualstaff",
    trait: "Instinct",
    range: "Far",
    damage: "d6+3 mag",
    burden: "Two-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Scepter",
    trait: "Presence",
    range: "Far",
    damage: "d6 mag",
    burden: "Two-Handed",
    feature: "Versatile: This weapon can also be used with these statistics—Presence, Melee, d8.",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Wand",
    trait: "Knowledge",
    range: "Far",
    damage: "d6+1 mag",
    burden: "One-Handed",
    tier: 1,
    category: "Primary",
  },
  {
    name: "Greatstaff",
    trait: "Knowledge",
    range: "Very Far",
    damage: "d6 mag",
    burden: "Two-Handed",
    feature: "Powerful: On a successful attack, roll an additional damage die and discard the lowest result.",
    tier: 1,
    category: "Primary",
  },
]

const TIER_1_SECONDARY_WEAPONS: Weapon[] = [
  {
    name: "Shortsword",
    trait: "Agility",
    range: "Melee",
    damage: "d8 phy",
    burden: "One-Handed",
    feature: "Paired: +2 to primary weapon damage to targets within Melee range",
    tier: 1,
    category: "Secondary",
  },
  {
    name: "Round Shield",
    trait: "Strength",
    range: "Melee",
    damage: "d4 phy",
    burden: "One-Handed",
    feature: "Protective: +1 to Armor Score",
    tier: 1,
    category: "Secondary",
  },
  {
    name: "Tower Shield",
    trait: "Strength",
    range: "Melee",
    damage: "d6 phy",
    burden: "One-Handed",
    feature: "Barrier: +2 to Armor Score; −1 to Evasion",
    tier: 1,
    category: "Secondary",
  },
  {
    name: "Small Dagger",
    trait: "Finesse",
    range: "Melee",
    damage: "d8 phy",
    burden: "One-Handed",
    feature: "Paired: +2 to primary weapon damage to targets within Melee range",
    tier: 1,
    category: "Secondary",
  },
  {
    name: "Whip",
    trait: "Presence",
    range: "Very Close",
    damage: "d6 phy",
    burden: "One-Handed",
    feature: "Startling: Mark Stress to force adversaries within Melee range back to Close range",
    tier: 1,
    category: "Secondary",
  },
  {
    name: "Grappler",
    trait: "Finesse",
    range: "Close",
    damage: "d6 phy",
    burden: "One-Handed",
    feature: "Hooked: On successful attack, pull target into Melee range",
    tier: 1,
    category: "Secondary",
  },
  {
    name: "Hand Crossbow",
    trait: "Finesse",
    range: "Far",
    damage: "d6+1 phy",
    burden: "One-Handed",
    tier: 1,
    category: "Secondary",
  },
]

const TIER_1_ARMOR: Armor[] = [
  { name: "Gambeson Armor", baseThresholds: "5 / 11", baseScore: 3, feature: "Flexible: +1 to Evasion", tier: 1 },
  { name: "Leather Armor", baseThresholds: "6 / 13", baseScore: 3, tier: 1 },
  { name: "Chainmail Armor", baseThresholds: "7 / 15", baseScore: 4, feature: "Heavy: −1 to Evasion", tier: 1 },
  {
    name: "Full Plate Armor",
    baseThresholds: "8 / 17",
    baseScore: 4,
    feature: "Very Heavy: −2 to Evasion; −1 to Agility",
    tier: 1,
  },
]

interface StepFiveProps {
  character: Character
  setCharacter: (character: Character) => void
  nextStep: () => void
  prevStep: () => void
}

export function StepFive({ character, setCharacter, nextStep, prevStep }: StepFiveProps) {
  const hasSpellcastTrait = character.subclass?.spellcastTrait && character.subclass.spellcastTrait !== ""

  const availablePrimaryWeapons = hasSpellcastTrait
    ? [...TIER_1_PRIMARY_WEAPONS, ...TIER_1_MAGIC_WEAPONS]
    : TIER_1_PRIMARY_WEAPONS

  const handlePrimaryWeaponSelect = (weapon: Weapon) => {
    setCharacter({
      ...character,
      equipment: {
        ...character.equipment,
        primaryWeapon: weapon,
        // Clear secondary weapon if primary is two-handed
        secondaryWeapon: weapon.burden === "Two-Handed" ? null : character.equipment.secondaryWeapon,
      },
    })
  }

  const handleSecondaryWeaponSelect = (weapon: Weapon) => {
    setCharacter({
      ...character,
      equipment: {
        ...character.equipment,
        secondaryWeapon: weapon,
      },
    })
  }

  const handleArmorSelect = (armor: Armor) => {
    setCharacter({
      ...character,
      equipment: {
        ...character.equipment,
        armor: armor,
      },
    })
  }

  const canSelectSecondary =
    !character.equipment.primaryWeapon || character.equipment.primaryWeapon.burden === "One-Handed"
  const canProceed = character.equipment.primaryWeapon && character.equipment.armor

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Choose Your Starting Equipment</CardTitle>
          <CardDescription>
            Select from the Tier 1 Weapon Tables. Either a two-handed primary weapon or a one-handed primary weapon and
            a one-handed secondary weapon.
            {hasSpellcastTrait && " As a spellcaster, you also have access to magic weapons."}
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Primary Weapon</CardTitle>
          <CardDescription>
            Choose your main weapon. Two-handed weapons prevent you from using a secondary weapon.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
            {availablePrimaryWeapons.map((weapon) => (
              <Card
                key={weapon.name}
                className={`cursor-pointer transition-colors ${
                  character.equipment.primaryWeapon?.name === weapon.name
                    ? "ring-2 ring-primary bg-primary/5"
                    : "hover:bg-muted/50"
                }`}
                onClick={() => handlePrimaryWeaponSelect(weapon)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">{weapon.name}</CardTitle>
                  <div className="flex gap-1 flex-wrap">
                    <Badge variant="outline" className="text-xs">
                      {weapon.trait}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {weapon.range}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {weapon.burden}
                    </Badge>
                    {weapon.damage.includes("mag") && (
                      <Badge variant="secondary" className="text-xs">
                        Magic
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm font-semibold mb-1">Damage: {weapon.damage}</p>
                  {weapon.feature && <p className="text-xs text-muted-foreground">{weapon.feature}</p>}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {canSelectSecondary && (
        <Card>
          <CardHeader>
            <CardTitle>Secondary Weapon (Optional)</CardTitle>
            <CardDescription>Choose a secondary weapon if your primary weapon is one-handed.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TIER_1_SECONDARY_WEAPONS.map((weapon) => (
                <Card
                  key={weapon.name}
                  className={`cursor-pointer transition-colors ${
                    character.equipment.secondaryWeapon?.name === weapon.name
                      ? "ring-2 ring-primary bg-primary/5"
                      : "hover:bg-muted/50"
                  }`}
                  onClick={() => handleSecondaryWeaponSelect(weapon)}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">{weapon.name}</CardTitle>
                    <div className="flex gap-1 flex-wrap">
                      <Badge variant="outline" className="text-xs">
                        {weapon.trait}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {weapon.range}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm font-semibold mb-1">Damage: {weapon.damage}</p>
                    {weapon.feature && <p className="text-xs text-muted-foreground">{weapon.feature}</p>}
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Armor</CardTitle>
          <CardDescription>Choose and equip one set of armor from the Tier 1 Armor Table.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TIER_1_ARMOR.map((armor) => (
              <Card
                key={armor.name}
                className={`cursor-pointer transition-colors ${
                  character.equipment.armor?.name === armor.name
                    ? "ring-2 ring-primary bg-primary/5"
                    : "hover:bg-muted/50"
                }`}
                onClick={() => handleArmorSelect(armor)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">{armor.name}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm font-semibold mb-1">Thresholds: {armor.baseThresholds}</p>
                  <p className="text-sm font-semibold mb-1">Base Score: {armor.baseScore}</p>
                  {armor.feature && <p className="text-xs text-muted-foreground">{armor.feature}</p>}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Starting Items</CardTitle>
          <CardDescription>You automatically receive these items at character creation.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>• A torch, 50 feet of rope, basic supplies, and a handful of gold</li>
            <li>• EITHER a Minor Health Potion (clear 1d4 Hit Points) OR a Minor Stamina Potion (clear 1d4 Stress)</li>
            {character.class && <li>• {character.class.classItems[0]}</li>}
            {hasSpellcastTrait && <li>• A spellcasting focus (if applicable to your class)</li>}
          </ul>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep}>
          Previous
        </Button>
        <Button onClick={nextStep} disabled={!canProceed}>
          Next: Background
        </Button>
      </div>
    </div>
  )
}
