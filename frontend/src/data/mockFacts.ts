import type { AnimalFact } from '../types/fact'

export const MOCK_FACTS: AnimalFact[] = [
  {
    id: 1,
    animal_name: 'Polvo-comum',
    scientific_name: 'Octopus vulgaris',
    fact_text:
      'Polvos têm três corações e sangue azul: dois bombeiam sangue para as brânquias e o terceiro para o resto do corpo — e esse terceiro para de bater enquanto eles nadam.',
    image_url: '',
    source_name: 'National Geographic',
    conservation_status: 'Pouco Preocupante',
    habitat: { slug: 'oceano', name: 'Oceano' },
    fauna_group: { slug: 'invertebrados', name: 'Invertebrados' },
  },
  {
    id: 2,
    animal_name: 'Bicho-preguiça',
    scientific_name: 'Bradypus tridactylus',
    fact_text:
      'Preguiças podem prender a respiração debaixo d’água por até 40 minutos — mais tempo do que muitos golfinhos — desacelerando o próprio batimento cardíaco.',
    image_url: '',
    source_name: 'National Geographic',
    conservation_status: 'Pouco Preocupante',
    habitat: { slug: 'floresta', name: 'Floresta' },
    fauna_group: { slug: 'mamiferos', name: 'Mamíferos' },
  },
  {
    id: 3,
    animal_name: 'Girafa',
    scientific_name: 'Giraffa camelopardalis',
    fact_text:
      'Apesar do pescoço gigante, a girafa tem exatamente as mesmas 7 vértebras cervicais que um ser humano — só que cada uma pode passar de 25 centímetros.',
    image_url: '',
    source_name: 'Smithsonian National Zoo',
    conservation_status: 'Vulnerável',
    habitat: { slug: 'savana', name: 'Savana' },
    fauna_group: { slug: 'mamiferos', name: 'Mamíferos' },
  },
  {
    id: 4,
    animal_name: 'Falcão-peregrino',
    scientific_name: 'Falco peregrinus',
    fact_text:
      'Em mergulho de caça, o falcão-peregrino ultrapassa os 300 km/h e tem pequenas saliências nas narinas que desviam o ar para ele conseguir respirar em alta velocidade.',
    image_url: '',
    source_name: 'Cornell Lab of Ornithology',
    conservation_status: 'Pouco Preocupante',
    habitat: { slug: 'ceus', name: 'Céus' },
    fauna_group: { slug: 'aves', name: 'Aves' },
  },
]
