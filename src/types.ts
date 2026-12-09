export type Era = 'Triássico' | 'Jurássico' | 'Cretáceo';
export type Diet = 'Herbívoro' | 'Carnívoro' | 'Onívoro' | 'Piscívoro';
export type DinoVariant =
  | 'spinosaurus'
  | 'trex'
  | 'triceratops'
  | 'velociraptor'
  | 'allosaurus'
  | 'stegosaurus'
  | 'brachiosaurus'
  | 'ankylosaurus'
  | 'carnotaurus'
  | 'pachycephalosaurus'
  | 'giganotosaurus';

export interface Hotspot {
  id: number;
  title: string;
  description: string;
}

export interface Specimen {
  id: string;
  name: string;
  scientificName: string;
  era: Era;
  clade: string;
  subtitle: string;
  lengthM: number;
  massT: number;
  diet: Diet;
  habitat: string;
  image: string;
  alt: string;
  variant: DinoVariant;
  hotspots: Hotspot[];
}
