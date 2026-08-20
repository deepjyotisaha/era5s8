# How attention got cheap

**A single-page, visual, chronological explanation of every attention mechanism — from the 2014 idea that invented it to the 2025 paper that deletes half of it.**

![entries](https://img.shields.io/badge/mechanisms-24-0d6e66)
![required](https://img.shields.io/badge/brief_coverage-18%2F18-15803d)
![bonus](https://img.shields.io/badge/bonus_entries-5-a4530a)
![dates](https://img.shields.io/badge/dates_verified-24%2F24-15803d)
![deps](https://img.shields.io/badge/dependencies-none-1d4ed8)
![size](https://img.shields.io/badge/single_file-240_KB-65625b)

🔗 **Live:** _<add Netlify URL here>_ · 📄 **Source:** [`index.html`](index.html)

---

## The argument

Vanilla attention was never wrong. It was **expensive**. Everything after it is somebody looking at that bill and trying to pay less of it.

Put the mechanisms in the order they were *launched* — not the order they get taught, not grouped by family — and you can watch the field change its mind. That is the whole reason the page is built this way.

---

## The timeline

```mermaid
timeline
    title 24 mechanisms, in the order they appeared
    section Act 1 · 2014-2017 — Attention is a fix, and it costs nothing
        Sep 2014 : Bahdanau attention
        May 2017 : Learned absolute positions
        Jun 2017 : Scaled dot-product + multi-head
                 : Sinusoidal positions
    section Act 2 · 2019-2020 — The bill arrives, and it is memory
        Apr 2019 : Sparse Transformer
        Nov 2019 : Multi-Query Attention
        Apr 2020 : Sliding window
        Jun 2020 : Linear attention
    section Act 3 · 2021 — Position becomes a first-class problem
        Feb 2021 : The delta rule
        Apr 2021 : RoPE
        Aug 2021 : ALiBi
    section Act 4 · 2022 — The year nothing changed
        May 2022 : FlashAttention
    section Act 5 · 2023 — Longer context, and nobody wants to retrain
        May 2023 : Grouped-Query Attention
                 : NoPE
        Jun 2023 : NTK-aware scaling
        Aug 2023 : YaRN
        Sep 2023 : Attention sinks
    section Act 6 · 2024-2025 — Everything returns, with the missing piece
        May 2024 : Multi-head Latent Attention
        Oct 2024 : Differential Transformer
        Dec 2024 : Gated DeltaNet
                 : Titans
        Feb 2025 : Native Sparse Attention
        Sep 2025 : DeepSeek Sparse Attention
        Dec 2025 : DroPE
```

### The silences are part of the data

The page draws the gaps, because a list cannot show them.

```
2014 ──32 months quiet── 2017 ──22 months quiet── 2019 ─── 2020 ─── 2021 ──12 months quiet── 2023 ─── 2025
  │                        │                        │                                          │
  attention                both bills               the bill                        five entries in
  invented                 created                  gets paid                        seven months
```

**22 months** pass between the Transformer creating both bills and anything attacking them. Attention did not become expensive when it was invented — it became expensive when it was **deployed**.

---

## The six ideas everything is a variation of

There are not 24 ideas here. There are about six, and the rest are second attempts. Every entry on the page is tagged with its idea and the date that idea **first** appeared, so the recurrence is visible while you read rather than explained at the end.

```mermaid
flowchart LR
    A["read fewer keys<br/><b>Apr 2019</b>"] --> A1[Sliding window<br/>2020] --> A2[Native Sparse<br/>2025] --> A3[DeepSeek Sparse<br/>2025]
    B["share / shrink the cache<br/><b>Nov 2019</b>"] --> B1[GQA<br/>2023] --> B2[MLA<br/>2024]
    C["delete softmax<br/><b>Jun 2020</b>"] --> C1[Delta rule<br/>2021] --> C2[Gated DeltaNet<br/>2024]
    D["make position relative<br/><b>Apr 2021</b>"] --> D1[ALiBi<br/>2021]
    E["stretch position after training<br/><b>Jun 2023</b>"] --> E1[YaRN<br/>2023]
    F["remove position entirely<br/><b>May 2023</b>"] --> F1[DroPE<br/>2025]
```

Linear attention arrives in 2020, loses on quality, and returns in 2024 once the delta rule and a gate fix exactly the failure that killed it. Sparsity arrives in 2019 with hand-drawn patterns and returns in 2025 with a trained selector. Position is added in 2017, made relative in 2021, and deliberately removed in 2025.

**The field does not advance. It oscillates, and an idea comes back when the ingredient it was missing finally exists.**

---

## What is on the page

`index.html` is one self-contained file — no build step, no dependencies, no external requests. Open it by double-clicking.

| Section | What it does |
| --- | --- |
| **Header** | The thesis in three lines, plus live counts read from the data block |
| **The timeline** | All 24 mechanisms as boxes joined by arrows, grouped into six acts, wrapping across lines. Gaps of 12+ months are drawn as red markers. Click any box to jump to that entry |
| **Filter chips** | Highlight by which bill a mechanism pays — compute, memory, position, quality. Filters **dim, never reorder**, because the order is the argument |
| **The five boxes** | `Q·Kᵀ → ÷√d → mask → softmax → ·V`. Every mechanism changes exactly one of them, and each entry lights up the one it touches |
| **Six acts** | Each opens with the state of the field at that moment, then its mechanisms in date order |
| **24 entries** | Collapsible. Each carries an idea tag, a five-line summary, the full explanation, honest pros and cons, three workload verdicts, and its source with the verified v1 date |
| **What the order shows** | Seven findings visible in date order and invisible in a list, a dated prediction, the bonus entry, and the two date traps |

### How the entries are written

Every entry answers the same five questions in the same order:

> **what existed** → **the problem** → **what it does** → **what it fixed** → **the new trade-off**

Depth is tiered, because 24 essays would be unreadable and repetitive — GQA's "what existed" is literally *"MQA existed"*.

| Tier | Count | Treatment |
| --- | --- | --- |
| **Deep** | 15 | The first appearance of an idea, plus standalones. Five beats, plain-English explanation, worked example, 1–3 diagrams. ~1,000–2,000 words |
| **Short** | 9 | A later member of a family already explained. Only what changed and what it cost. ~500 words |

Every entry regardless of tier keeps its pros, cons, three workload verdicts and verified source.

### Some of the explanations

Written for someone who has never seen attention before. No jargon without a definition, and every claim has an example attached.

- **Bahdanau** — the real French sentence *l'accord sur la zone économique européenne* → *the European Economic Area*, with the 7×7 alignment grid. The last three words are in opposite order in the two languages, so you watch the dark squares leave the diagonal and jump backwards. Nobody wrote a rule for that.
- **Standard attention** — the two `the`s in *the cat sat on the mat* going in byte-identical and coming out different. Query/key/value as a search engine: what you typed, the page titles matched against it, the pages you get back. All five steps worked with real numbers you can check by hand.
- **Sinusoidal** — clock hands. Three hands at different speeds; read together they give one exact time, and the same three work for any day, forever.
- **MQA** — re-reading an entire notebook from page one every time you want to write one more word. The writing is quick; the reading takes all day; the notebook grows a line each time.
- **Linear attention** — the associativity regroup drawn as `100,000 × 100,000` against `64 × 64`, then proved by hand on two tokens so nobody has to take it on trust. The cost is tracing paper: every note on the same sheet, and when a fact changes you cannot rub the old one out.
- **RoPE** — two compasses. Both arrows turn by their position, so the angle *between* them depends only on the gap. Position 2 and 5 give the same angle as 8112 and 8115.
- **Attention sinks** — softmax must add to 100, so a head with nothing worth looking at still has to park its weight somewhere. The first few tokens are that parking space. Evict them and the model collapses.
- **DroPE** — you need RoPE to train the model and you need it gone to extend it. So use it as scaffolding and throw it away.

---

## Sources for the dates

Every date was checked against its primary source on **18 August 2026**, using the arXiv Atom API and reading the `<published>` field, which is the **v1 submission timestamp** — not "last revised", and not the conference year.

```
http://export.arxiv.org/api/query?id_list=<ids>
```

The page displays dates to **month precision on purpose**. The claim being made is the *order*, not the day. The exact v1 date is recorded below and on every entry.

★ marks a bonus entry — a mechanism not covered in the session.

| Displayed | Mechanism | Source | Type | v1 date |
| --- | --- | --- | --- | --- |
| Sep 2014 | ★ Bahdanau attention | [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473) | paper | 2014-09-01 |
| May 2017 | Learned absolute positions | [Convolutional Sequence to Sequence Learning](https://arxiv.org/abs/1705.03122) | paper | 2017-05-08 |
| Jun 2017 | Scaled dot-product attention + multi-head | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) | paper | 2017-06-12 |
| Jun 2017 | Sinusoidal positions | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) | paper | 2017-06-12 |
| Apr 2019 | Sparse Transformer | [Generating Long Sequences with Sparse Transformers](https://arxiv.org/abs/1904.10509) | paper | 2019-04-23 |
| Nov 2019 | Multi-Query Attention (MQA) | [Fast Transformer Decoding: One Write-Head is All You Need](https://arxiv.org/abs/1911.02150) | paper | 2019-11-06 |
| Apr 2020 | Sliding window attention | [Longformer: The Long-Document Transformer](https://arxiv.org/abs/2004.05150) | paper | 2020-04-10 |
| Jun 2020 | Linear attention | [Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention](https://arxiv.org/abs/2006.16236) | paper | 2020-06-29 |
| Feb 2021 | The delta rule | [Linear Transformers Are Secretly Fast Weight Programmers](https://arxiv.org/abs/2102.11174) | paper | 2021-02-22 |
| Apr 2021 | RoPE | [RoFormer: Enhanced Transformer with Rotary Position Embedding](https://arxiv.org/abs/2104.09864) | paper | 2021-04-20 |
| Aug 2021 | ALiBi | [Train Short, Test Long: Attention with Linear Biases Enables Input Length Extrapolation](https://arxiv.org/abs/2108.12409) | paper | 2021-08-27 |
| May 2022 | ★ FlashAttention | [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](https://arxiv.org/abs/2205.14135) | paper | 2022-05-27 |
| May 2023 | Grouped-Query Attention (GQA) | [GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints](https://arxiv.org/abs/2305.13245) | paper | 2023-05-22 |
| May 2023 | ★ NoPE | [The Impact of Positional Encoding on Length Generalization in Transformers](https://arxiv.org/abs/2305.19466) | paper | 2023-05-31 |
| Jun 2023 | NTK-aware scaling | [NTK-Aware Scaled RoPE allows LLaMA models to have extended context (bloc97, r/LocalLLaMA)](https://www.reddit.com/r/LocalLLaMA/comments/14lz7j5/ntkaware_scaled_rope_allows_llama_models_to_have/) | **forum post** | 2023-06-30 |
| Aug 2023 | YaRN | [YaRN: Efficient Context Window Extension of Large Language Models](https://arxiv.org/abs/2309.00071) | paper | 2023-08-31 |
| Sep 2023 | Attention sinks / StreamingLLM | [Efficient Streaming Language Models with Attention Sinks](https://arxiv.org/abs/2309.17453) | paper | 2023-09-29 |
| May 2024 | Multi-head Latent Attention (MLA) | [DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model](https://arxiv.org/abs/2405.04434) | paper | 2024-05-07 |
| Oct 2024 | ★ Differential Transformer | [Differential Transformer](https://arxiv.org/abs/2410.05258) | paper | 2024-10-07 |
| Dec 2024 | Gated DeltaNet | [Gated Delta Networks: Improving Mamba2 with Delta Rule](https://arxiv.org/abs/2412.06464) | paper | 2024-12-09 |
| Dec 2024 | ★ Titans | [Titans: Learning to Memorize at Test Time](https://arxiv.org/abs/2501.00663) | paper | 2024-12-31 |
| Feb 2025 | Native Sparse Attention | [Native Sparse Attention: Hardware-Aligned and Natively Trainable Sparse Attention](https://arxiv.org/abs/2502.11089) | paper | 2025-02-16 |
| Sep 2025 | DeepSeek Sparse Attention | [Introducing DeepSeek-V3.2-Exp](https://api-docs.deepseek.com/news/news250929/) · [code](https://github.com/deepseek-ai/DeepSeek-V3.2-Exp) | **model release** | 2025-09-29 |
| Dec 2025 | DroPE | [Extending the Context of Pretrained LLMs by Dropping Their Positional Embeddings](https://arxiv.org/abs/2512.12167) | paper | 2025-12-13 |

### Sources that are not papers — stated, not dressed up

- **NTK-aware scaling** is a **forum post** by *bloc97* on r/LocalLLaMA, June 2023. There is no paper. It was in the major open-source libraries within days and running in production long before any academic write-up. It is labelled `forum post` on the page and in this table, because a timeline of this field that counted only papers would be telling you something untrue about how it moves.
- **DeepSeek Sparse Attention** is a **model release**, dated to the official V3.2-Exp announcement.
- **MLA** has no standalone paper — it is introduced inside the DeepSeek-V2 report.
- **Learned absolute positions** has no clean single origin. Dated here to ConvS2S (May 2017), which used learned position embeddings a month before the Transformer; GPT-1 and BERT in 2018 are where it became standard. Both are cited on the entry, and the contested origin is stated rather than hidden.

### ⚠️ Two dates that are wrong if you read them off the arXiv ID

The identifier records when the number was **issued**, not when the work was **posted**.

| Mechanism | arXiv ID implies | v1 actually submitted | |
| --- | --- | --- | --- |
| **YaRN** | `2309.…` → September 2023 | **31 Aug 2023** | August, not September |
| **Titans** | `2501.…` → January 2025 | **31 Dec 2024** | a 2024 paper, by one day |

Both were caught by reading the `<published>` field instead of the ID. In the 2023 cluster — five entries in seven months — a one-month error is enough to reorder the timeline and break the chain of "each answered what the last one could not".

---

## Repository structure

```
.
├── index.html      # the entire app — markup, CSS, JS and data in one file
├── audit.mjs       # coverage + sourcing gate; reads index.html itself
├── PLAN.md         # how this was planned, and the date traps found on the way
└── README.md       # this file
```

Three files plus this one. No build step, no `node_modules`, no bundler, no framework.

### How `index.html` is organised

All content lives in a single JSON block inside the page, and the rendering reads from it:

```
index.html
├── <style>                          design tokens, light + dark
├── <body>                           header · timeline · filters · acts · findings
├── <script type="application/json" id="data">
│     mechanisms[24]                 date · date_exact · source_url · source_type
│                                    · narrative ×5 · buys · gives_up · verdicts ×3
│     pipeline[5] · workloads[3]     the five boxes, the three reference workloads
│     brief[18]                      the brief's minimum list, mapped to entry ids
└── <script>                         renders the page from that block
      ACTS[6] · IDEAS[7] · VIS{} · SAME{}
```

This is why the audit can gate the real thing: **it parses the shipped `index.html`**, not a side file that could drift from it.

---

## Verification

```bash
node audit.mjs
```

```
--- Session 8 coverage audit (index.html) ---
entries 24  (required 19, bonus 5)
dates   24/24 verified
brief   18/18 named items mapped
sources arxiv, forum, model-release

All checks passed - shippable.
```

The script **fails the build** if any entry has an unverified date, a missing or malformed source URL, a source typed `arxiv` whose link is not a real `/abs/NNNN.NNNNN`, an empty narrative or trade-off field, a missing workload verdict, or if any of the 18 mechanisms the brief names is absent. It also checks that file order matches date order, so the page cannot silently stop being chronological.

Omission is the failure mode the brief warns about. This makes omission a build error rather than something you hope to notice.

---

## Running it

Open `index.html`. That is the whole procedure — it works from `file://` because the data is embedded rather than fetched.

To serve it locally:

```bash
python -m http.server 8899
```

To deploy: drag the folder onto Netlify, or connect the repo with no build command and the repository root as the publish directory.

---

## Notes on scope

- **Chronological order is the structure**, exactly as the brief requires. The idea tags and filters are lenses over that order; nothing regroups the page by family.
- **Every mechanism carries a real cost.** The audit flags any `gives_up` field that looks thin, because a technique written with only advantages has not been understood yet.
- **Where something is uncertain, the page says so** — DroPE's unmeasured ceiling, NoPE holding only at research scale, the contested origin of learned absolute positions, and the sources that are not papers.

**Built for ERA V5, Session 8.**
