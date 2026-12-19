export type HabitatSlug = 'oceano' | 'floresta' | 'savana' | 'ceus'

export type FaunaGroupSlug =
  | 'mamiferos'
  | 'aves'
  | 'repteis'
  | 'anfibios'
  | 'peixes'
  | 'invertebrados'

export interface AnimalFact {
  id: number
  animal_name: string
  scientific_name: string
  fact_text: string
  image_url: string
  source_name: string
  source_url?: string
  conservation_status?: string
  habitat: {
    slug: HabitatSlug
    name: string
  }
  fauna_group: {
    slug: FaunaGroupSlug
    name: string
  }
}
