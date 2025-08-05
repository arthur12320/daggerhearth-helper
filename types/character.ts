export interface Character {
  name: string
  pronouns: string
  description: string
  level: number
  class: CharacterClass | null
  subclass: Subclass | null
  ancestry: Ancestry | null
  community: Community | null
  traits: Traits
  evasion: number
  hitPoints: number
  stress: number
  hope: number
  proficiency: number
  equipment: Equipment
  experiences: Experience[]
  domainCards: DomainCard[]
  background: Background
}

export interface CharacterClass {
  name: string
  domains: string[]
  startingEvasion: number
  startingHitPoints: number
  classItems: string[]
  hopeFeature: string
  classFeatures: string[]
}

export interface Subclass {
  name: string
  className: string
  spellcastTrait: string
  foundationFeature: string
  description: string
}

export interface Ancestry {
  name: string
  description: string
  features: string[]
}

export interface Community {
  name: string
  description: string
  feature: string
  adjectives: string[]
}

export interface Traits {
  agility: number
  strength: number
  finesse: number
  instinct: number
  presence: number
  knowledge: number
}

export interface Equipment {
  primaryWeapon: Weapon | null
  secondaryWeapon: Weapon | null
  armor: Armor | null
  inventory: string[]
}

export interface Weapon {
  name: string
  trait: string
  range: string
  damage: string
  burden: string
  feature?: string
  tier: number
  category: "Primary" | "Secondary"
}

export interface Armor {
  name: string
  baseThresholds: string
  baseScore: number
  feature?: string
  tier: number
}

export interface Experience {
  name: string
  modifier: number
}

export interface DomainCard {
  name: string
  domain: string
  level: number
  type: string
  recallCost: number
  description: string
}

export interface Background {
  answers: string[]
  connections: string[]
}
