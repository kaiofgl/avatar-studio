# Avatar Studio

Cria personagens digitais e gera os prompts que mantêm o mesmo rosto em todas as imagens (Nano Banana) e vídeos (VEO).

**[Abrir a demonstração](https://kaiofgl.github.io/avatar-studio/)**

![Lista de avatares](docs/tela.jpg)

## O que tem

- **Avatares:** rosto, cabelo, corpo, estilo, voz, sotaque e nicho, com 26 modelos prontos. Cada avatar vira um "DNA", um bloco de identidade repetido em todos os prompts.
- **Estúdio Nano Banana:** 19 enquadramentos, do rosto frontal à folha de expressões, e cena livre.
- **Estúdio VEO:** 12 formatos de vídeo, em texto ou JSON, com roteiro dividido em clipes de 8 segundos.
- **Biblioteca e galeria:** prompts salvos, mídias geradas e backup em JSON.

Os prompts funcionam sem chave: copie e cole no Gemini ou no Flow. Para gerar dentro do app, informe sua chave da API Gemini em Configurações. Ela fica só no seu navegador.

## Rodar

```bash
npm install
npm run dev:web    # navegador
npm run dev        # Electron
npm run build      # site estático em dist/
npm run dist       # instalador Windows em release/
```

## Como foi feito

React, TypeScript e Vite, com dados em IndexedDB (Dexie). `src/lib/platform.ts` separa o que muda entre Electron e navegador, e o resto do código é o mesmo nos dois.

Vídeos com pessoas realistas geradas por IA precisam do rótulo de conteúdo sintético nas redes sociais.
