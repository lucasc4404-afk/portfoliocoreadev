# Como editar seu portfólio sem mexer no código

Todo o conteúdo dinâmico do portfólio fica separado em arquivos JSON dentro da pasta `public/dados/`, e as imagens ou PDFs ficam em `public/certificados/` e `public/eventos/`.

- **`public/dados/futuro.json`**: seus planos, faculdade, estudos atuais, metas e roteiro.
- **`public/dados/certificados.json`**: lista dos seus certificados.
- **`public/dados/eventos.json`**: lista dos eventos tech em que você participou.

> **Dica importante:** campos opcionais que você deixar em branco (`""` ou `[]`) não aparecem no site. Os certificados e eventos são ordenados automaticamente pela data mais recente. Se algum JSON ficar com erro de vírgula ou aspas, o restante do site continua funcionando normalmente.

---

## 1. Modelo para copiar — Certificado (`public/dados/certificados.json`)

Coloque a imagem ou PDF dentro de `public/certificados/` (ex.: `public/certificados/senai-ia.png` ou `.pdf`) e adicione um bloco dentro de `"certificados": [ ... ]`:

```json
{
  "certificados": [
    {
      "nome": "Programação em Inteligência Artificial Generativa",
      "instituicao": "Senai Suíço-Brasileiro",
      "data": "2026-11-20",
      "cargaHoraria": "40h",
      "arquivo": "certificados/senai-ia.png",
      "linkValidacao": "https://exemplo.com/validar/123"
    }
  ]
}
```

**Campos:**
- `nome` *(obrigatório)*: nome do curso ou certificado.
- `instituicao` *(obrigatório)*: nome da escola ou plataforma (usado também no filtro).
- `data` *(obrigatório para ordenar)*: use `AAAA-MM-DD` (ex.: `2026-11-20`) ou `AAAA-MM` (ex.: `2026-11`).
- `cargaHoraria` *(opcional)*: ex.: `"40h"`. Deixe `""` se não quiser mostrar.
- `arquivo` *(opcional)*: caminho dentro de `public/`, por exemplo `"certificados/meu-certificado.png"` ou `"certificados/meu-certificado.pdf"`. Deixe `""` se não tiver arquivo.
- `linkValidacao` *(opcional)*: link externo de verificação. Deixe `""` se não houver.

*(Se houver mais de um item, separe os blocos `{ ... }` com vírgula `,`, sem vírgula depois do último bloco.)*

---

## 2. Modelo para copiar — Evento Tech (`public/dados/eventos.json`)

Se quiser mostrar foto do evento, coloque a imagem em `public/eventos/` (ex.: `public/eventos/campus-party.jpg`) e adicione um bloco dentro de `"eventos": [ ... ]`:

```json
{
  "eventos": [
    {
      "nome": "Nome do Evento Tech",
      "data": "2026-10-15",
      "local": "São Paulo, SP",
      "aprendizado": "O que eu aprendi ou pratiquei nesse evento.",
      "foto": "eventos/foto-do-evento.jpg",
      "link": "https://exemplo.com/evento"
    }
  ]
}
```

**Campos:**
- `nome` *(obrigatório)*: nome do evento, workshop, feira ou live.
- `data` *(obrigatório para ordenar)*: use `AAAA-MM-DD` ou `AAAA-MM`.
- `local` *(opcional)*: cidade/local ou `"Online"`.
- `aprendizado` *(opcional)*: resumo curto do que você aprendeu.
- `foto` *(opcional)*: caminho em `public/`, ex.: `"eventos/foto.jpg"`, ou `""` se não houver.
- `link` *(opcional)*: link do evento ou publicação, ou `""` se não houver.

---

## 3. Modelo para editar — Futuro (`public/dados/futuro.json`)

Você pode atualizar qualquer campo ou item do `"roteiro"` usando os estados `"concluido"`, `"em_andamento"` ou `"planejado"`:

```json
{
  "curso": "Redes de Computadores ou Análise e Desenvolvimento de Sistemas (ADS)",
  "ondeEstudar": "Senac ou FATEC",
  "inicioPrevisto": "2027",
  "areaAtuacao": "Desenvolvimento e Engenharia de Prompt",
  "estudandoAgora": "Cursos no Senai",
  "idiomas": "Inglês e Espanhol — nível básico",
  "interesses": ["IA generativa", "IoT", "Segurança de redes"],
  "metas12Meses": [
    "Melhorar inglês e espanhol"
  ],
  "certificacoesDesejadas": [
    "Nome da certificação desejada"
  ],
  "roteiro": [
    {
      "titulo": "Título da etapa",
      "detalhe": "Descrição curta (opcional).",
      "status": "planejado"
    }
  ]
}
```

---

## 4. Passo a passo para editar pelo site do GitHub (inclusive pelo celular)

1. Abra o navegador no celular ou no computador e acesse seu repositório: `https://github.com/lucasc4404-afk/portfoliocoreadev`.
2. **Se quiser enviar uma foto ou PDF primeiro:**
   - Toque em `public` → depois em `certificados` (ou `eventos`).
   - Toque em **Add file** → **Upload files**.
   - Escolha a imagem/PDF no celular, aguarde carregar e toque no botão verde **Commit changes**.
   - **Dica:** prefira nomes curtos sem espaços nem acentos (ex.: `certificado-senai-ia.png`).
3. **Agora atualize a lista JSON:**
   - Volte para `public` → abra `dados` → toque no arquivo desejado (`certificados.json`, `eventos.json` ou `futuro.json`).
   - Toque no ícone de **lápis** (Edit this file) no canto superior direito do arquivo.
   - Cole o modelo correspondente mantendo as aspas `"` e as vírgulas `,` entre os itens.
   - Toque em **Commit changes...** → confirme **Commit changes** direto na branch `main`.
4. **Publicação automática:**
   - Em cerca de 1 a 2 minutos, o GitHub Actions gera o site atualizado sozinho e publica no link do seu GitHub Pages.
   - Você pode acompanhar em tempo real na aba **Actions** do repositório.
