import type { Player } from '#shared/types/player'

export enum Faction {
  BENE_GESSERIT = 'Bene Gesserit',
  BENE_TLEILAX = 'Bene Tleilax',
  SPACING_GUILD = 'Spacing Guild',
  FREMEN = 'Fremen',
  CORRINO = 'Corrino',
  THINKING_MACHINES = 'Thinking Machines'
}

export enum House {
  ATREIDES = 'Atreides',
  CORINNO = 'Corinno',
  GINAZ = 'Ginaz',
  HALLECK = 'Halleck',
  HARKONNEN = 'Harkonnen',
  METUNI = 'Metuni',
  MORITANI = 'Moritani',
  NEBIRO = 'Nebiro',
  RICHESE = 'Richese',
  VERNIUS = 'Vernius'
}

type _Resources = {
  spice: number
  influence: number
  solari: number
  water: number
}

type Bonuses = {
  combat: number
  influence: number
}

type Cost = _Resources

type _House = keyof typeof House

type _Faction = keyof typeof Faction

export type ImperiumCard = {
  id: string
  name: string
  quantity: number
  bonuses: Bonuses
  cost: Cost
  faction: _Faction
  house: _House | null
  passive_power_fr: string
  passive_power_en: string
} & {
  player_id: Pick<Player, 'uuid'>
}

export type Resources = keyof _Resources
