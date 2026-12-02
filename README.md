<p align="center">
  <img src="./src/lib/assets/logo-santuario.png" width="120" alt="Logo do Santuário Mãe Rainha" />
</p>
<h1 align="center">Capitalário - Monumento dos Heróis de Schoenstatt</h1>

<p align="center">
  <strong>Website para registro do capital de graças e das conquistas do Monumento dos Heróis, no Santuário Mãe Rainha (Olinda e Recife)</strong>
</p>

<p align="center">
  <img src="./src/lib/assets/logo-text-dark.png" width="300" alt="Logo do Santuário Mãe Rainha" />
</p>

<br>

---

## 📋 Índice

- [Configuração do Capitalário](#configuração-do-capitalário)
- [🎨 Identidade visual](#-identidade-visual)
- [🚀 Como Executar Localmente](#-como-executar-localmente)

---

## Configuração do Capitalário

O visual e as marcas existentes são provisórios, aguardando a identidade visual da nova conquista. O contador é compartilhado e salvo na chave `current` do Upstash Redis. Uma chave ausente começa em zero no primeiro registro; não use o mesmo banco do projeto anterior se os contadores precisarem ser independentes.

Em desenvolvimento, configure `config.local.json`, que é ignorado pelo Git. Se ele ainda não existir, crie-o a partir de `config.local.example.json`; preencha `KV_REST_API_URL` e `KV_REST_API_TOKEN` com as credenciais do Upstash. Os valores do JSON devem ser strings. Reinicie o servidor local depois de editar o arquivo. Variáveis já presentes no ambiente têm precedência. Sem credenciais válidas, as conquistas podem ser visualizadas, mas o contador mostra uma mensagem de indisponibilidade.

Na Vercel, configure essas mesmas chaves como variáveis de ambiente do projeto. O JSON local não é usado em produção. Após alterá-las, faça um novo deploy para que as mudanças sejam aplicadas. Mantenha as credenciais privadas e nunca as inclua no repositório.

Para cada número de 1 a 5, configure:

- `CONQUISTA_1_MODO`: `meta` ou `data`.
- `CONQUISTA_1_META`: quantidade inteira acumulada necessária, por exemplo `2000`.
- `CONQUISTA_1_DATA`: data no formato `AAAA-MM-DD`, por exemplo `2027-01-15`.
- `CONQUISTA_1_LIBERACAO_MANUAL`: `true` para exibir independentemente da regra ou `false` para usar o modo configurado.

Repita as chaves com os números de 2 a 5. A data começa à meia-noite no fuso fixo GMT-3. Valores inválidos mantêm a conquista bloqueada e são registrados no log do servidor. As conquistas são recalculadas ao carregar ou atualizar a página; a liberação manual não altera o contador. Ao ultrapassar todas as metas, o total continua aumentando.

Adicione as imagens em `static/conquistas/`, conforme as instruções nessa pasta. Enquanto não estiverem disponíveis, a interface apresenta um espaço provisório. Para testar metas usando o contador, é necessário configurar um banco Upstash; as datas e a liberação manual também podem ser conferidas sem ele.

Execute `npm test` para verificar as regras das conquistas e `npm run check` para verificar os tipos e componentes.


---

## 🎨 Identidade visual

A identidade segue a logo do Santuário Mãe Rainha e a foto do monumento. Os tokens ficam em `src/routes/layout.css`.

| Token | Cor | Origem |
| --- | --- | --- |
| `navy` / `primary` / `secondary` | `#000064` | azul da logo |
| `gold` | `#ffcd00` | raios da logo e luz da lanterna |
| `stone` | `#98662b` | pedra do monumento |
| `stone-border` | `#6b4423` | placa de bronze |
| `ivy` / `tertiary` | `#5c6b2a` | hera do monumento |
| `background` | `#f7f1e3` | pergaminho (fundo claro) |

Títulos e o número do contador usam **Cinzel**; o texto corrido usa **Montserrat**. O tema escuro usa azul profundo (`#0b0b2e`) com ouro, e a logo aparece sobre uma placa clara para manter a leitura.

---

## 🚀 Como Executar Localmente

Siga os passos abaixo para executar o projeto em seu ambiente local:

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/Gabriel-RQ/capitalario-encontro-nacional-jumas-2026
cd capitalario-encontro-nacional-jumas-2026
```

### 2️⃣ Instalar dependências

```bash
npm install
```

### 3️⃣ Rodar ambiente de desenvolvimento

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`.

---

<p align="center">
©Gui-hmm
</p>
