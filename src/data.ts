import type { Specimen } from './types';

const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;

export const SPECIMENS: Specimen[] = [
  {
    id: 'spinosaurus', name: 'Espinossauro', scientificName: 'Spinosaurus aegyptiacus', era: 'Cretáceo', clade: 'Espinossaurídeo',
    subtitle: 'Predador semiaquático de focinho alongado, adaptado para capturar peixes em rios e estuários.', lengthM: 15, massT: 7.4,
    diet: 'Piscívoro', habitat: 'Rios e manguezais do norte da África', image: asset('spinosaurus-paleoart.png'), alt: 'Ilustração realista de um espinossauro', variant: 'spinosaurus',
    hotspots: [
      { id: 1, title: 'Vela dorsal', description: 'As espinhas altas das vértebras sustentavam uma vela dorsal. Sua função exata ainda é estudada.' },
      { id: 2, title: 'Focinho alongado', description: 'O focinho estreito e os dentes cônicos eram adequados para prender presas escorregadias.' },
      { id: 3, title: 'Cauda alta', description: 'A cauda profunda ajudava na propulsão dentro d’água.' },
    ],
  },
  {
    id: 'trex', name: 'Tiranossauro', scientificName: 'Tyrannosaurus rex', era: 'Cretáceo', clade: 'Tiranossaurídeo',
    subtitle: 'Um dos maiores predadores terrestres conhecidos, com crânio robusto e mordida poderosa.', lengthM: 12.3, massT: 8,
    diet: 'Carnívoro', habitat: 'Planícies e florestas do oeste da América do Norte', image: asset('trex-paleoart.png'), alt: 'Ilustração realista de um Tiranossauro rex', variant: 'trex',
    hotspots: [
      { id: 1, title: 'Crânio robusto', description: 'O crânio largo e resistente suportava grandes forças durante a alimentação.' },
      { id: 2, title: 'Braços curtos', description: 'Apesar do tamanho reduzido, os braços eram musculosos e tinham dois dedos com garras.' },
      { id: 3, title: 'Cauda equilibradora', description: 'A cauda pesada ajudava a equilibrar o corpo ao caminhar e correr.' },
    ],
  },
  {
    id: 'triceratops', name: 'Tricerátops', scientificName: 'Triceratops horridus', era: 'Cretáceo', clade: 'Ceratopsídeo',
    subtitle: 'Herbívoro quadrúpede reconhecido pelos três chifres e pelo grande escudo ósseo na nuca.', lengthM: 9, massT: 6,
    diet: 'Herbívoro', habitat: 'Planícies e bosques da América do Norte', image: asset('triceratops-paleoart.png'), alt: 'Ilustração realista de um tricerátops', variant: 'triceratops',
    hotspots: [
      { id: 1, title: 'Três chifres', description: 'Dois chifres longos sobre os olhos e um menor no focinho formavam sua característica mais marcante.' },
      { id: 2, title: 'Escudo craniano', description: 'A gola óssea protegia parte do pescoço e pode ter tido papel na exibição visual.' },
      { id: 3, title: 'Bico córneo', description: 'O bico ajudava a cortar vegetação antes de triturá-la com os dentes.' },
    ],
  },
  {
    id: 'velociraptor', name: 'Velociraptor', scientificName: 'Velociraptor mongoliensis', era: 'Cretáceo', clade: 'Dromeossaurídeo',
    subtitle: 'Pequeno predador ágil da Ásia. Na realidade, era muito menor que as versões populares do cinema.', lengthM: 2, massT: 0.02,
    diet: 'Carnívoro', habitat: 'Ambientes áridos da Mongólia', image: asset('species/velociraptor.png'), alt: 'Render realista de um velociraptor', variant: 'velociraptor',
    hotspots: [
      { id: 1, title: 'Garra em foice', description: 'O segundo dedo de cada pé tinha uma grande garra curva, mantida elevada ao caminhar.' },
      { id: 2, title: 'Cauda rígida', description: 'Vértebras alongadas deixavam a cauda firme e ajudavam a estabilizar o corpo em movimento.' },
      { id: 3, title: 'Crânio estreito', description: 'Mandíbulas alongadas e dentes serrilhados ajudavam a segurar presas pequenas.' },
    ],
  },
  {
    id: 'allosaurus', name: 'Alossauro', scientificName: 'Allosaurus fragilis', era: 'Jurássico', clade: 'Alossaurídeo',
    subtitle: 'Grande terópode do Jurássico tardio, com crânio leve, dentes serrilhados e membros traseiros fortes.', lengthM: 8.5, massT: 1.5,
    diet: 'Carnívoro', habitat: 'Planícies aluviais da América do Norte', image: asset('species/allosaurus.png'), alt: 'Render realista de um alossauro', variant: 'allosaurus',
    hotspots: [
      { id: 1, title: 'Cristas sobre os olhos', description: 'Pequenas cristas ósseas davam ao crânio um perfil característico.' },
      { id: 2, title: 'Dentes serrilhados', description: 'Dentes recurvados ajudavam a cortar carne e eram substituídos ao longo da vida.' },
      { id: 3, title: 'Mãos com três dedos', description: 'As mãos tinham três dedos com garras, úteis para agarrar e conter presas.' },
    ],
  },
  {
    id: 'stegosaurus', name: 'Estegossauro', scientificName: 'Stegosaurus stenops', era: 'Jurássico', clade: 'Estegossaurídeo',
    subtitle: 'Herbívoro quadrúpede com placas dorsais alternadas e uma cauda armada com espigões.', lengthM: 7, massT: 3.5,
    diet: 'Herbívoro', habitat: 'Bosques e planícies do oeste da América do Norte', image: asset('species/stegosaurus.png'), alt: 'Render realista de um estegossauro', variant: 'stegosaurus',
    hotspots: [
      { id: 1, title: 'Placas dorsais', description: 'Placas ósseas revestidas por queratina percorriam as costas; sua função ainda é debatida.' },
      { id: 2, title: 'Espigões da cauda', description: 'O conjunto de espigões, apelidado de “thagomizer”, podia servir de defesa.' },
      { id: 3, title: 'Cabeça baixa', description: 'O focinho próximo ao chão facilitava alcançar plantas baixas.' },
    ],
  },
  {
    id: 'brachiosaurus', name: 'Braquiossauro', scientificName: 'Brachiosaurus altithorax', era: 'Jurássico', clade: 'Braquiossaurídeo',
    subtitle: 'Um saurópode gigante cujo tronco inclinado e pernas dianteiras longas elevavam o pescoço.', lengthM: 22, massT: 30,
    diet: 'Herbívoro', habitat: 'Florestas abertas da América do Norte', image: asset('species/brachiosaurus.png'), alt: 'Render realista de um braquiossauro', variant: 'brachiosaurus',
    hotspots: [
      { id: 1, title: 'Pernas dianteiras longas', description: 'As pernas da frente mais altas que as traseiras davam ao corpo uma postura inclinada.' },
      { id: 2, title: 'Pescoço elevado', description: 'O pescoço longo permitia alcançar folhagem acima do nível de muitos outros herbívoros.' },
      { id: 3, title: 'Narinas altas', description: 'As aberturas nasais ficam no alto do crânio; isso não significa que o animal vivesse submerso.' },
    ],
  },
  {
    id: 'ankylosaurus', name: 'Anquilossauro', scientificName: 'Ankylosaurus magniventris', era: 'Cretáceo', clade: 'Anquilossaurídeo',
    subtitle: 'Herbívoro baixo e fortemente protegido por osteodermos, com uma clava óssea na ponta da cauda.', lengthM: 7, massT: 6,
    diet: 'Herbívoro', habitat: 'Planícies costeiras da América do Norte', image: asset('species/ankylosaurus.png'), alt: 'Render realista de um anquilossauro', variant: 'ankylosaurus',
    hotspots: [
      { id: 1, title: 'Armadura óssea', description: 'Osteodermos embutidos na pele protegiam o dorso e os flancos.' },
      { id: 2, title: 'Clava caudal', description: 'A cauda terminava em uma massa óssea que podia ser usada em defesa.' },
      { id: 3, title: 'Focinho largo', description: 'O focinho e os dentes pequenos eram adequados para colher vegetação baixa.' },
    ],
  },
  {
    id: 'carnotaurus', name: 'Carnotauro', scientificName: 'Carnotaurus sastrei', era: 'Cretáceo', clade: 'Abelissaurídeo',
    subtitle: 'Predador sul-americano de corrida ágil, reconhecido pelos chifres acima dos olhos e braços diminutos.', lengthM: 8, massT: 2,
    diet: 'Carnívoro', habitat: 'Planícies da Patagônia', image: asset('species/carnotaurus.png'), alt: 'Render realista de um carnotauro', variant: 'carnotaurus',
    hotspots: [
      { id: 1, title: 'Chifres cranianos', description: 'Dois chifres ósseos projetavam-se acima dos olhos e podem ter servido para exibição.' },
      { id: 2, title: 'Braços reduzidos', description: 'Os membros dianteiros eram extremamente curtos e tinham quatro dedos.' },
      { id: 3, title: 'Pernas longas', description: 'As pernas traseiras compridas sugerem um animal adaptado para deslocamento rápido.' },
    ],
  },
  {
    id: 'pachycephalosaurus', name: 'Paquicefalossauro', scientificName: 'Pachycephalosaurus wyomingensis', era: 'Cretáceo', clade: 'Paquicefalossaurídeo',
    subtitle: 'Dinossauro bípede de crânio espesso e arredondado, encontrado no fim do Cretáceo.', lengthM: 4.5, massT: 0.45,
    diet: 'Herbívoro', habitat: 'Bosques e planícies da América do Norte', image: asset('species/pachycephalosaurus.png'), alt: 'Render realista de um paquicefalossauro', variant: 'pachycephalosaurus',
    hotspots: [
      { id: 1, title: 'Cúpula craniana', description: 'O topo do crânio era espesso e arredondado; seu uso em confrontos ainda é discutido.' },
      { id: 2, title: 'Espinhos posteriores', description: 'Pequenas protuberâncias ósseas contornavam a parte de trás do crânio.' },
      { id: 3, title: 'Postura bípede', description: 'As pernas traseiras longas sustentavam o corpo, enquanto a cauda ajudava no equilíbrio.' },
    ],
  },
  {
    id: 'giganotosaurus', name: 'Giganotossauro', scientificName: 'Giganotosaurus carolinii', era: 'Cretáceo', clade: 'Carcharodontossaurídeo',
    subtitle: 'Um dos maiores terópodes conhecidos, descoberto na Patagônia argentina.', lengthM: 13, massT: 7,
    diet: 'Carnívoro', habitat: 'Planícies da Patagônia', image: asset('species/giganotosaurus.png'), alt: 'Render realista de um giganotossauro', variant: 'giganotosaurus',
    hotspots: [
      { id: 1, title: 'Crânio comprido', description: 'O crânio alongado acomodava dentes laterais serrilhados para cortar carne.' },
      { id: 2, title: 'Dentes serrilhados', description: 'Dentes comprimidos lateralmente funcionavam como lâminas ao morder.' },
      { id: 3, title: 'Cauda de equilíbrio', description: 'A cauda compensava o peso do tronco e da cabeça durante a locomoção.' },
    ],
  },
];

