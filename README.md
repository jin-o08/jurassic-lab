<div align="center">
  <img src="public/assets/jurassic-mark.png" alt="Jurassic Lab" width="112" />

  <h1>JURASSIC LAB</h1>

  <p><strong>Uma expedição interativa pelo mundo dos dinossauros.</strong></p>

  <img src="https://readme-typing-svg.demolab.com?font=Space+Mono&weight=700&size=18&pause=1200&color=EAB308&center=true&vCenter=true&width=620&lines=Explore+11+esp%C3%A9cies+pr%C3%A9-hist%C3%B3ricas;Gire+modelos+3D+com+as+pr%C3%B3prias+m%C3%A3os;Descubra+a+ci%C3%AAncia+por+tr%C3%A1s+dos+f%C3%B3sseis" alt="Explore espécies, gire modelos 3D e descubra a ciência dos fósseis" />

  <p>
    <a href="https://jin-o08.github.io/jurassic-lab/"><strong>🦖 Abrir o Jurassic Lab</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/TypeScript-0E1410?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Three.js-0E1410?style=for-the-badge&logo=threedotjs&logoColor=EAB308" alt="Three.js" />
    <img src="https://img.shields.io/badge/Vite-0E1410?style=for-the-badge&logo=vite&logoColor=646CFF" alt="Vite" />
    <img src="https://img.shields.io/badge/feito_para_explorar-0E1410?style=for-the-badge&logo=googleearth&logoColor=EAB308" alt="Feito para explorar" />
  </p>
</div>

<br />

> **Entre no campo.** Explore fichas educativas, conheça 11 espécies pré-históricas e observe seus modelos em uma experiência 3D feita para despertar curiosidade.

## 🦴 A expedição

O Jurassic Lab é um museu paleontológico interativo para navegador. O catálogo reúne informações sobre época, medidas, dieta, ambiente e anatomia. No visualizador, os dinossauros ganham vida em modelos 3D que podem ser girados e ampliados.

### O que você encontra

- **Catálogo com 11 espécies** — filtre pelos períodos Triássico, Jurássico e Cretáceo.
- **Visualizador 3D** — gire os modelos com mouse ou toque e ajuste o zoom.
- **Áudio-guia** — ouça as fichas em português, inglês ou espanhol, com controles para pausar e continuar. A voz disponível depende do navegador e do dispositivo.
- **Modo de expedição resiliente** — o catálogo local mantém a visita disponível se a API não responder.
- **Movimento com respeito às preferências** — a cena reduz animações quando o sistema pede movimento reduzido.

## 🔎 Espécies em exposição

Spinosaurus · Tyrannosaurus rex · Triceratops · Velociraptor · Allosaurus · Stegosaurus · Brachiosaurus · Ankylosaurus · Carnotaurus · Pachycephalosaurus · Giganotosaurus

## 🧪 Tecnologias do laboratório

| Ferramenta | Papel na expedição |
| --- | --- |
| [TypeScript](https://www.typescriptlang.org/) | Lógica da interface e tipos dos dados |
| [Vite](https://vite.dev/) | Servidor de desenvolvimento e build |
| [Three.js](https://threejs.org/) | Cena 3D, modelos glTF e controles de órbita |
| [Tailwind CSS](https://tailwindcss.com/) | Utilitários de estilo |
| Web Speech API | Narração falada pelo navegador |

## 🧭 Inicie sua visita local

Você vai precisar de [Node.js](https://nodejs.org/) e npm.

```bash
# 1. Baixe as dependências
npm install

# 2. Inicie o laboratório em modo de desenvolvimento
npm run dev
```

O Vite mostra no terminal o endereço local para abrir no navegador.

### Build de produção

```bash
npm run build
npm run preview
```

Os arquivos prontos para publicação são gerados em `dist/`.

### Catálogo remoto (opcional)

Por padrão, o app tenta consultar `/api/specimens` e usa o catálogo local como alternativa. Para apontar a outro endpoint, crie um `.env` na raiz:

```env
VITE_API_URL=https://seu-dominio.example/api/specimens
```

O endpoint deve retornar uma lista de espécies ou um objeto com a propriedade `specimens`, seguindo os campos definidos em [`src/types.ts`](src/types.ts).

## 🦕 Movimento pelo visualizador

| Ação | Como fazer |
| --- | --- |
| Girar o dinossauro | Arraste com o mouse ou deslize na tela |
| Aproximar ou afastar | Use a roda do mouse ou os botões de zoom |
| Ouvir a ficha | Selecione o idioma e pressione **Ouvir áudio-guia** |
| Pausar ou retomar | Use o botão ao lado do áudio-guia |

## 📚 Créditos e referências

As reconstruções visuais têm créditos e licenças indicados na seção **Sobre** do site. Os modelos 3D estão em `public/models/dinosaurs/`; imagens e marcas ficam em `public/assets/`.

---

<div align="center">
  <sub>Curiosidade é a melhor ferramenta de escavação. 🦴</sub>
</div>
<div align="center">
  <p><a href="#-a-expedição">Expedição</a> · <a href="#-tecnologias-do-laboratório">Stack</a> · <a href="#-inicie-sua-visita-local">Instalar</a></p>
</div>
