<p align="center">
  <img src="./src/lib/assets/logo-santuario.png" width="120" alt="Logo do Santuário Mãe Rainha" />
</p>
<h1 align="center">Capitalário - Monumento dos Heróis de Schoenstatt</h1>

<p align="center">
  <strong>Website para registro do capital de graças e das conquistas do Monumento dos Heróis, no Santuário Mãe Rainha (Olinda e Recife)</strong>
</p>

<p align="center">
  <a href="https://www.figma.com/design/Ni8tlwXhKfQiBBO6guTXGh/Capital%C3%A1rio---Encontro-Nacional-2026?node-id=8-231&t=sFat4ybT2MSqLsI1-1">
    <img src="https://img.shields.io/badge/Figma-Design-F24E1E?style=for-the-badge&logo=figma&logoColor=white" alt="Figma Design" />
  </a>
  <a href="https://kit.svelte.dev/">
    <img src="https://img.shields.io/badge/SvelteKit-Framework-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" alt="SvelteKit" />
  </a>
  <a href="https://www.typescriptlang.org/">
    <img src="https://img.shields.io/badge/TypeScript-Language-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  </a>
</p>

<br>

---

## 📋 Índice

- [🎨 Design](#-design)
- [🚀 Como Executar Localmente](#-como-executar-localmente)
- [👥 Desenvolvedores](#-desenvolvedores)

---

## Configuração do capitalário

O contador é compartilhado e salvo na chave `current` do Upstash Redis. Uma chave ausente começa em zero no primeiro registro; não use o mesmo banco do projeto anterior se os contadores precisarem ser independentes.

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

## 🎨 Design

O design completo do projeto está disponível no Figma. Você pode visualizar todas as telas, componentes e especificações acessando o link abaixo:

🔗 **[Visualizar Design no Figma](https://www.figma.com/design/Ni8tlwXhKfQiBBO6guTXGh/Capital%C3%A1rio---Encontro-Nacional-2026?node-id=8-231&t=sFat4ybT2MSqLsI1-1)**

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

O projeto estará disponível em `http://localhost:5173` 🎉

---

## 👥 Desenvolvedores

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/Gabriel-RQ">
        <img src="https://github.com/Gabriel-RQ.png" width="100" alt="Gabriel R. de Queiroz"/><br />
        <sub><b>Gabriel R. de Queiroz</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/dedeferreira">
        <img src="https://github.com/dedeferreira.png" width="100" alt="André Ferreira"/><br />
        <sub><b>André Ferreira</b></sub>
      </a>
    </td>
  </tr>
</table>

---

<p align="center">
  Feito com ❤️ para o Santuário Mãe Rainha
</p>
