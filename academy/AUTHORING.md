# Study Hub Academy: authoring guide

Everything a subject builder needs. The platform (CSS, runtime, i18n engine, hub pages) is finished: **do not edit files
outside your own subject**. You only write data files; the runtime renders them.

## 1. Files you own (one subject = one builder)

| File | What |
|---|---|
| `assets/curriculum/<s>.js` | The subject: metadata + modules + ordered steps (single source of truth for order and titles) |
| `assets/content/<s>/<module>.js` | The content of every step of that module (`SHContent.page(...)`) |
| `assets/content/<s>/glossary.js` | `SHGlossary.<s> = { key: { term: {en,fr,aeb}, def: {en,fr,aeb} } }` |
| `assets/content/<s>/cheatsheet.js` | `SHCheat = window.SHCheat || {}; SHCheat.<s> = [ ...blocks ]` (formula and concept summary) |
| `assets/js/sims/sim_<s>.js` | Interactive Canvas simulators: `SHSims["<s>_name"] = function (host, ctx) {...}` |
| `assets/content/<s>/image_tasks.json` | Images you want generated or found (see section 7) |
| `assets/img/exams/<s>/*.webp` | Crops of original exam statements |

After writing, run `node scripts/gen_pages.mjs` (creates the HTML shells) and `node scripts/qa.mjs <s>` (must pass).
Never hand-write HTML pages. Never touch `assets/js/academy.js`, `assets/css`, `assets/i18n`, other subjects.

## 2. Curriculum file

```js
SHCurriculum.subject({
  id: "planif", code: "POR", accent: "#0072B2", exam: "2027-01-04", teacher: "Dr. Mériem Afif",
  photo: "assets/img/gen/planif/hero.webp",
  title: { en: "Network Planning and Optimization", fr: "Planification et optimisation des réseaux", aeb: "تخطيط وتحسين الشبكات" },
  summary: { en: "...", fr: "...", aeb: "..." },
  modules: [
    { id: "m0", title: {...}, pages: [
      { id: "p01", type: "story", min: 6, title: {...} },
      { id: "p02", type: "lesson", min: 12, title: {...} },
      { id: "p09", type: "quiz", min: 15, title: {...} },
      { id: "p10", type: "exam", min: 20, title: {...} } ] } ] });
```
Types: `story` (comic opening), `lesson`, `lab` (simulator-centred), `td` (TD/TP exercise solved), `quiz` (QCM page), `exam` (one past-exam exercise).
Module ids `m0, m1, ...`; page ids `p01, p02, ...` (zero-padded, unique inside the module). Accent colours (Okabe-Ito):
planif `#0072B2`, conduite `#CC79A7`, iot `#009E73`, entrepreneuriat `#E69F00`, mobiles `#56B4E9`, eco `#D55E00`,
indexation `#8E6C8A`, arch `#2F6690`, apprentissage `#6A994E`, devops `#B5651D`.

## 3. Page content: blocks

```js
SHContent.page("planif.m1.p02", { title: {...optional, defaults to curriculum title}, subtitle: {en, fr, aeb}, blocks: [ ... ] });
```
Any text value is either a string (same in all languages; use for formulas, code, proper names) or `{ en, fr, aeb }`.
Text accepts a small HTML subset: `b strong i em u br p ul ol li code sub sup span bdi dfn small mark table tr th td h3 h4 blockquote`,
plus `**bold**` and `` `code` ``. Math: `$...$` inline, `$$...$$` display (KaTeX; escape backslashes in JS strings: `"$\\lambda$"`).
Glossary hook: `<dfn data-g="erlang">Erlang</dfn>` (key must exist in your glossary.js).

| Block | Fields |
|---|---|
| `hero` | `src, title, text, credit` big animated photo at the top of a story or module start |
| `h2`, `h3` | `text` (title rule in Darija applies automatically) |
| `p`, `html` | `text` |
| `list` | `items: [text...]`, `ordered` |
| `callout` | `kind: intuition / definition / warning / exam / tip / example / prof`, `title`, `text`, optional nested `blocks` |
| `math` | `tex` (no `$`), `caption` |
| `steps` | `items: [{ text, tex }]` numbered derivation, one step per line, never skip a step |
| `slide` | `src: "assets/img/cours/<s>/<code>/pNNN_k.webp", ref: "Planification Part 1 · Slide 21", caption` original course slide |
| `figure`, `photo` | `src, caption, credit` |
| `row` | `blocks: [...]` visuals side by side (figures/svg only, never two explanations side by side) |
| `svg` | `svg: "<svg viewBox=...>...</svg>"`, `caption` hand-made diagram. Use classes `flow` (moving dashes), `pulse`, for motion |
| `compare` | `a: {label, text, svg, src}`, `b: {...}`, `aKind: "bad"`, `bKind: "good"` before/after |
| `table` | `head: [...]`, `rows: [[...]]`, `caption` |
| `code` | `lang, code, caption` |
| `comic` | `panels: [{ who: "karim" or "youssef", say: {...}, img (optional) }]` |
| `scene` | `title, required: true, frames: [{ svg, say: {...}, ms, audio: {en, fr, aeb} }]` step-by-step animated diagram (the inline "video") |
| `sim` | `id: "<s>_name", title, params` interactive simulator |
| `quiz` | `title, graded, items: [{ q, options: [...], answer: index, why: [per-option explanation], explain }]` or `{ type: "tf", q, answer: true/false, explain }` |
| `exercise` | `title, source, points, scan, statement, blocks, hint, solution, official` past-exam or TD exercise |
| `flash` | `cards: [{ q, a }]` flashcards (also feed the daily review) |
| `video` | `src, poster, caption, required` (local mp4 only) |
| `divider` | |

## 4. Pedagogy (non-negotiable)

- **One unified vertical flow per lesson, deepening as it goes**: visual hook and everyday intuition first, then the formal
  definition, then the derivation step by step, then a worked numeric example, then edge cases and failure modes, then
  exam traps. No side-by-side "simple vs academic" split, no toggles.
- **Depth over brevity.** When the slide is terse, expand it: why it is true, where the formula comes from, a tiny
  hand-traceable example (2-3 numbers), what goes wrong if you misuse it. Simple words first; more sentences and more
  precise vocabulary as the page goes deeper. Never leave a formula unexplained term by term.
- **Four registers with identical variable names**: a visual (svg, scene or sim), a tiny numeric example, the KaTeX
  formula built term by term, and a short code snippet (Python) when it applies.
- **Max about 4 new ideas per lesson page.** Split hard concepts over several pages instead of cramming.
- **Every lesson page has at least**: one original course slide (`slide` block, with its exact reference), one
  hand-made `svg` or `scene`, one `callout` of kind intuition, one worked example, and 2-4 inline quick-check `quiz`
  items with a diagnostic `why` for every wrong option. Add an image (`figure`/`photo` from image_tasks) where a real
  object helps (antenna, data centre, workshop...).
- **Every module ends with**: a QCM page (10-20 questions drawn from the course, `graded: true`), then the module's
  past-exam exercise pages (one exercise per page), then TD/TP pages if any.
- **Story pages** open each module: a `hero` image + a `comic` dialogue (6-10 panels) between Dr. Karim (mentor) and
  Youssef (RT5 student) that sets up the module's question in a concrete Tunisian situation. Cast is fixed: never add other characters.

## 5. Past exams (strict)

- Copy statements **exactly** from the source (typed text, plus a `scan` crop of the original). Give `source`
  like `"Examen Afif 2022 · Exercice 2"` with the real year. Never invent an exam, a year or a mark scale.
- If part of a scan is unreadable, say so in the statement (`[illegible in the scan]`), never guess.
- `official: true` only when the correction comes from the provided files (corrigé). Otherwise `official: false`;
  the page then shows "Proposed correction, not official". Corrections must be complete and step by step.
- Put each exercise in the module whose concepts it tests.

## 6. Languages

- **Exception:** `quiz`, `exercise` and `flash` blocks are written in `en` and `fr` only (shown in French when the site is in Darija).
- `en`, `fr`, `aeb` for every other text, title, caption, quiz option and explanation. French follows the course vocabulary.
- **Tunisian Darija (`aeb`)**: authentic Tunisian in Arabic script (not MSA, not Egyptian/Levantine/Moroccan).
  Use: باش، شنوّة، كيفاش، علاش، برشا، توّا، موش، قدّاش، متاع، هكّا، نجمو، وقتاش، وين، شويّة، خاطر، لازم، ردّ بالك، ثبّت.
  Keep technical terms in English (Latin letters) wrapped as `<bdi dir="ltr">(Term)</bdi>`.
  Never leave a technical word translated alone: the original word used in the course and the exam always follows in parentheses,
  e.g. `مبدأ القطيعة <bdi dir="ltr">(Principe de rupture)</bdi>`. Check with `scripts/darija_terms.mjs` and `scripts/darija_terms.py`.
  Every sentence and bullet starts with an Arabic word. First definition pattern:
  `التدفق <bdi dir="ltr">(Traffic)</bdi> : ...شرح بالتونسي...`. Western digits 0-9 only, Arabic punctuation (، ؛ ؟).
  Do not put a punctuation mark right after a closing `</bdi>` parenthesis when it can be avoided.
- Titles: give `{en, fr, aeb}`; the runtime adds "(English title)" after the Darija title automatically.
- No emojis and no icon characters anywhere (no arrows like ➜, no check marks, no pictographs). Plain text labels only.

## 7. Images (generated by Gemini workers or real photos)

List what you need in `assets/content/<s>/image_tasks.json` and reference the planned path in your blocks right away
(a striped placeholder shows until the file exists):
```json
[{ "kind": "image", "out": "assets/img/gen/planif/m1_callcenter.webp", "aspect": "16:9",
   "prompt": "Photorealistic, high quality: a busy Tunisian call centre ... no text, no logos, no watermark" },
 { "kind": "photo", "out": "assets/img/photo/planif/sector_antenna.webp", "query": "GSM sector antenna mast close-up", "note": "real photo from Wikimedia Commons or Unsplash" }]
```
Prompts: concrete, photorealistic or clean editorial illustration, no text inside the image, no logos, no real
people's faces as identifiable persons, Tunisian context where natural. Aim for one hero per module and one image
per 2-3 lesson pages. Cast portraits already exist: `assets/img/cast/karim.webp`, `assets/img/cast/youssef.webp`.

## 8. Simulators

```js
SHSims["planif_erlangb"] = function (host, ctx) {
  // build controls with ctx.el(tag, attrs, html); labels via ctx.tr({en, fr, aeb}); redraw on window "localechange"
  // canvas: respect document.documentElement.dir for text; Okabe-Ito colours; presets: normal / edge case / failure mode; reset button; live numeric readout
};
```
Classic script only, no modules, no fetch, no external URLs. Must keep its state when the language changes
(the runtime re-attaches the same node).

## 9. Sources

- Course slides are pre-rendered: `assets/img/cours/<s>/<code>/pNNN_k.webp`; the text of each slide is in
  `scripts/slide_index/<s>_<code>.txt` (slide number visible in the text, e.g. "... Afif 21 ..." = slide 21).
- Exams: `python scripts/exam_tools.py pages <pdf> <slug>` renders pages to `scripts/_exam_pages/<slug>/pNN.png` to read
  them (use the Read tool on the PNG); `python scripts/exam_tools.py crop <png> x0 y0 x1 y1 assets/img/exams/<s>/<name>.webp`
  saves a crop. Use `python -P` (not `-I`) so PyMuPDF is found.
