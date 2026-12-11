# Amora Pet Shop — Modelo de site para pet shop

Modelo comercial de homepage para pet shops, desenvolvido pelo Grupo Luz. Todo o conteúdo (nome, produtos, marcas, endereço, telefone, avaliações e imagens) é **fictício** e serve para demonstração e personalização.

Página única, estática, sem backend, sem banco de dados, sem autenticação e sem APIs próprias.

## Stack

- **Astro 7** (geração estática, `output: 'static'`)
- **Vue 3** via `@astrojs/vue` — apenas nas ilhas interativas
- **Tailwind CSS v4** via `@tailwindcss/vite` (plugin oficial do Vite, usado nativamente pelo Astro)
- **TypeScript** (modo estrito, `astro check`)
- **Lucide** (`lucide-vue-next`) para ícones
- Fontes auto-hospedadas (Fraunces e Manrope, via `@fontsource-variable`), sem chamadas a CDNs externas

## Comandos

```bash
npm install        # instala as dependências
npm run dev        # servidor de desenvolvimento em http://localhost:4321
npm run build      # build de produção em dist/
npm run preview    # serve o dist/ localmente para conferência
npm run check      # verificação de tipos (astro check)
```

Ao alterar as ilustrações, rode `node scripts/gerar-ilustracoes.mjs` para regenerar os SVGs em `public/images/`.

## Hospedagem estática

O resultado de `npm run build` é a pasta `dist/`, composta apenas por HTML, CSS, JavaScript e imagens. Não há dependência de Node.js em produção.

Pode ser publicada em qualquer hospedagem estática, por exemplo:

- **Netlify / Vercel / Cloudflare Pages**: build command `npm run build`, output directory `dist`.
- **GitHub Pages**: publique o conteúdo de `dist/`.
- **Qualquer servidor Apache/Nginx**: copie o conteúdo de `dist/` para a raiz do site.

Depois de publicar, configure a URL definitiva em `astro.config.mjs` (`site`) para que as tags Open Graph e a canonical fiquem corretas. Se a página não ficar na raiz do domínio, ajuste também o `base`.

## Personalização

Quase tudo o que é comercial fica em `src/data/`:

| Arquivo | O que editar |
| --- | --- |
| `src/data/negocio.ts` | Nome, slogan, endereço, horários, WhatsApp, e-mail, Instagram, navegação |
| `src/data/produtos.ts` | Categorias e produtos (preços **sempre em centavos**, ex.: `16990` = R$ 169,90) |
| `src/data/servicos.ts` | Serviços, durações, valores demonstrativos, portes e períodos |
| `src/data/faq.ts` | Perguntas frequentes |
| `src/data/avaliacoes.ts` | Depoimentos (substitua pelos reais e autorizados) |

**WhatsApp.** Em `negocio.ts`, preencha `whatsapp` com DDI + DDD + número, somente dígitos (ex.: `5511900000000`). Com o campo vazio, o site mostra a mensagem para visualizar e copiar, sem enviar nada.

**Cores e tipografia.** Os tokens de tema estão em `src/styles/global.css` (`:root` para o tema claro e `.dark` para o escuro). Os componentes usam apenas nomes semânticos (`bg-fundo`, `text-texto`, `bg-primaria`), então basta trocar os valores para mudar a identidade.

**Imagens.** Substitua os arquivos em `public/images/` mantendo os caminhos, ou altere os caminhos nos arquivos de dados.

## Estrutura do projeto

```
petshops/amora/
├── astro.config.mjs          # integrações Vue e Tailwind, output estático
├── public/
│   ├── favicon.svg
│   └── images/               # ilustrações (hero, produtos, serviços, galeria)
├── scripts/
│   └── gerar-ilustracoes.mjs # gera os SVGs originais
└── src/
    ├── components/           # seções em Astro (estáticas)
    │   └── vue/              # ilhas Vue (interatividade)
    ├── data/                 # conteúdo editável
    ├── layouts/BaseLayout.astro  # SEO, Open Graph, script anti-flash de tema
    ├── lib/                  # dinheiro, sacola, mensagens, validação, tema
    ├── pages/index.astro     # única página
    └── styles/global.css     # tokens semânticos claro/escuro e Tailwind
```

### Ilhas Vue e hidratação

| Componente | Diretiva | Função |
| --- | --- | --- |
| `AlternarTema.vue`, `BotaoSacola.vue`, `MenuMobile.vue` | `client:load` | Cabeçalho |
| `CarrinhoPainel.vue` | `client:idle` | Painel lateral da sacola |
| `VitrineProdutos.vue` | `client:visible` | Filtros, pesquisa, ordenação e quantidades |
| `FormularioAgendamento.vue` | `client:visible` | Solicitação de agendamento |
| `Icone.vue` (sem diretiva) | — | Ícones Lucide renderizados como HTML estático |

## Origem e licenciamento dos recursos

- **Código e textos**: criados para este modelo. Licença a definir pelo Grupo Luz.
- **Ilustrações** (`public/images/`): SVGs originais gerados por `scripts/gerar-ilustracoes.mjs`. Não contêm fotografias nem material de terceiros.
- **Fontes**: Fraunces e Manrope, distribuídas sob a SIL Open Font License 1.1 através do pacote `@fontsource-variable`.
- **Ícones**: Lucide, licença ISC, via `lucide-vue-next`.
- **Marcas de produtos** (Tigela Cheia, Gato Alegre, Mordida Feliz, Brincadeira Amiga, Pele Macia, Pelagem Lisa, Trilha Casa, Ninho Macio): fictícias.
- **Telefone, e-mail, endereço e Instagram**: fictícios. O domínio `exemplo.com.br` é de uso reservado para exemplos.

## Funcionalidades implementadas

- Homepage com cabeçalho, hero, categorias, vitrine, serviços, agendamento, sobre, diferenciais, galeria, avaliações (marcadas como ilustrativas), FAQ, localização e contato e rodapé.
- Vitrine com 18 produtos, filtro por categoria, pesquisa sem acento, ordenação, seleção de quantidade e contagem de resultados. Há estado vazio com ação de limpar filtros.
- Sacola com adição, edição de quantidades (1 a 20), remoção, esvaziamento, total calculado em centavos, contador no cabeçalho, persistência em `localStorage` (somente produto e quantidade), painel acessível com tecla Esc, foco preso e restauração de foco.
- Resumo da sacola para WhatsApp. Sem número configurado, a mensagem pode ser visualizada e copiada.
- Formulário de agendamento com validação (campos obrigatórios, telefone com DDD, data não anterior a hoje, limite de observações), mensagem formatada para revisão, cópia e envio opcional por WhatsApp. Não armazena dados pessoais e não simula disponibilidade.
- Tema claro e escuro com paletas próprias, detecção da preferência do sistema, alternância manual, persistência em `localStorage` e script inline que aplica o tema antes da primeira pintura.
- SEO básico (title, description, canonical, Open Graph e Twitter), HTML semântico, skip link, estados de foco visíveis, respeito a `prefers-reduced-motion` e ausência de overflow horizontal.

## Testes realizados

Executados neste ambiente:

- `npm run build`: concluído com sucesso, gerando `dist/index.html` e 6 ilhas Vue.
- `npx astro check`: 0 erros, 0 avisos.
- Teste automatizado no Chromium (Playwright), com 35 verificações:
  - ausência de overflow horizontal em 375 px, 820 px e 1440 px;
  - filtros por categoria, pesquisa sem acento e estado vazio;
  - adição à sacola, badge, cálculo do total (ex.: 2 × R$ 169,90 + R$ 34,90 = R$ 374,70), persistência após recarregar, edição para 3 unidades (R$ 544,60) e remoção (R$ 509,70);
  - conteúdo do `localStorage` restrito a produto e quantidade;
  - fechamento da sacola com Esc;
  - alternância e persistência do tema escuro, e detecção da preferência do sistema;
  - validação do agendamento: campos obrigatórios, telefone curto, data passada bloqueada, atributo `min` igual a hoje e mensagem gerada corretamente;
  - ausência de dados pessoais no `localStorage` após o agendamento;
  - menu mobile e estado vazio da sacola em 375 px.
- Capturas de tela inspecionadas: cabeçalho, hero, vitrine, serviços, agendamento, tema escuro e versão mobile.

## Limitações conhecidas

- **Sem fotografias reais.** O ambiente de desenvolvimento não tinha acesso a bancos de fotos licenciadas. As imagens são ilustrações vetoriais originais. Para venda, substitua por fotos próprias ou licenciadas (por exemplo, com licença comercial) e documente a origem.
- **Ilustrações repetitivas na vitrine.** Cada categoria usa um único desenho, então produtos da mesma categoria aparecem com a mesma imagem. Ilustrações ou fotos individuais por produto melhorariam bastante a percepção de valor.
- **Aviso de hidratação do Vue.** Em uma sequência específica de interações seguida de recarregamento da página (com a sacola preenchida), o build de produção registra "Hydration completed but contains mismatches" no console. A função não é afetada (sacola, total e persistência verificados). No modo `dev` o aviso não aparece e não foi possível reproduzi-lo isoladamente. O `Teleport` do painel da sacola já foi adiado para depois da montagem, o que eliminou a divergência principal.
- **Formulário sem JavaScript.** Antes da hidratação da ilha, o botão de envio tem comportamento padrão do navegador. Um fallback sem JS (ou `action` apontando para o contato) seria o próximo passo.
- **Sem avaliação de desempenho e acessibilidade com ferramentas dedicadas.** Lighthouse e axe não foram executados neste ambiente.
- **Validação em navegadores reais.** Testado apenas no Chromium headless. Safari e Firefox não foram testados.
- **Sem backend.** A sacola e as mensagens são locais. Não há processamento de pedidos nem pagamentos, conforme o escopo.
- **Vulnerabilidades de dependências.** A instalação reportou avisos do `npm audit` em dependências transitivas. Não foram corrigidas automaticamente, pois `npm audit fix --force` pode introduzir mudanças incompatíveis. Revise antes da venda.
- **Site canônico e Open Graph** usam a URL configurada no `astro.config.mjs` (`site`). Sem ela, as URLs absolutas apontam para `localhost`.

---

Demonstração comercial do Grupo Luz. Dados e imagens fictícios.
