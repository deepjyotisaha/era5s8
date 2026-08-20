# Session 8 Assignment — Build Plan

**Deliverable:** a hosted web app that lays out every attention mechanism on a *chronological* timeline, each explained as an answer to the problem that existed at that moment, with honest pros / cons / when-to-choose.

**Scored as:** Q1 (1000 pts) live link + GitHub repo. Q2 (+1000 pts) a written answer on what the timeline shows that a list cannot, plus at least one mechanism he did not cover, named with its date and source.

Status: **Phase 1 and 2 complete.** All 24 entries inventoried and all 24 dates verified against primary sources on 2026-08-18. `app/data/mechanisms.js` is now the record — the candidate tables in §4 and §6 below are superseded by it and kept only as a log of what was checked and why. Next: Phase 3, the narrative.

---

## 1. What is actually being graded

Read the brief again and separate what he *asked for* from what he *said he cares about*.

| He said | What that means for us |
| --- | --- |
| "Here is the part I actually care about, and it is not the animations." | Visual polish is not the score. Ordering and reasoning are. |
| "Put them in the order they were launched." | Chronology is the primary structure. Not families, not teaching order. A grouped-by-family layout fails the brief even if beautiful. |
| "explain each one as an answer to a problem that existed at that moment" | Each entry needs the *state of the world before it*. An entry that describes a mechanism without naming the pain is incomplete. |
| "If you write down a technique with only pros, you have not understood it yet." | Every entry must carry a real cost. Any entry whose "gives up" column is weak is a flagged defect in our own audit. |
| "A mechanism that is right for a 2K chatbot and wrong for a 1M agent…" | The when-to-choose column must reference concrete workloads, not adjectives. |
| "At minimum cover: …" | 18 named items. Omission is the cheapest way to lose. |
| "If you find something I did not cover, that is a point in your favour." | Bonus is explicitly rewarded, and Q2 attaches 1000 pts to it. |
| "Check every date against the actual paper or release." | **This is the designated failure surface.** He burned himself on it in Session 7 and told the story as a warning. |
| "if you catch me in another one, tell me" | An open invitation. We already have one candidate (see §8). |
| "a clear static page beats a broken clever one" | Interactivity is optional and strictly subordinate. Ship static-correct first. |

Two conclusions drive everything below:

1. **Coverage and dates are pass/fail gates. Narrative quality is the score.** So the build order is coverage → dates → narrative → app, never app first.
2. **The failure he described is an agent producing a confident, plausible, wrong page.** Our defence has to be structural, not diligent-in-spirit: a single data file that the app, the README and an audit script all read, so an unsourced or incomplete entry cannot silently render.

---

## 2. Architecture: one source of truth

```
data/mechanisms.json   ← the only place facts live
        │
        ├──> the web app (renders timeline + panels)
        ├──> README.md coverage table (generated, not hand-written)
        └──> scripts/audit.mjs (fails the build on any incomplete row)
```

Every mechanism is one object:

```jsonc
{
  "id": "gqa",
  "name": "Grouped-Query Attention (GQA)",
  "date": "2023-05-22",             // v1 submission date, ISO
  "date_status": "verified",        // stub | recall | verified
  "source_url": "https://arxiv.org/abs/2305.13245",
  "source_type": "arxiv",           // arxiv | blog | forum | model-release | repo
  "verified_on": "2026-08-__",
  "verified_by": "opened abs page, read 'Submitted on ... (v1)'",
  "stage": "kv",                    // which box of the pipeline it changes
  "bill": ["memory"],               // compute | memory | position | quality
  "before": "…what existed",
  "problem": "…the pain at that moment",
  "mechanism": "…what was proposed",
  "fixed": "…what it bought",
  "tradeoff": "…what new problem it created",
  "buys": "…",
  "gives_up": "…",
  "choose_when": "…",
  "required_by_brief": true,
  "bonus": false
}
```

`audit.mjs` refuses to pass if any entry has `date_status != "verified"`, a missing `source_url`, an empty `gives_up`, or if any of the 18 required ids is absent from the file. That script's output goes in the README. It is the direct answer to "you don't know it missed something."

**Stack recommendation:** plain HTML + CSS + vanilla ES modules reading `mechanisms.json`, deployed to Netlify by drag-or-git. No build step, no framework, nothing that can break in a way we cannot see. The interactivity we want (a scrubbable timeline, panel switching, three small sliders) does not need React. If we decide to go for "keep this one for next year", revisit — but not before the content is done.

---

## 3. The visual spine: everything is a diff against the anchor

The brief says start with plain scaled dot-product attention "because nothing after it makes sense without it". So the anchor is not an intro section that gets scrolled past — it is the reference frame the whole app renders against.

**Anchor:** the five-box pipeline, with real numbers.

```
Q·Kᵀ  →  ÷√d  →  causal mask  →  softmax (row-wise)  →  weighted sum of V
```

We already own the numbers. `assignment_research/session8_report_v8.html` works this out by hand on *"the cat sat on the mat"* with 4-dimensional vectors, all verified end to end. The app **reuses those numbers but not that treatment** — v8 took thirty sections because its job was to go deep on attention itself. Here the anchor's only job is to make the five boxes concrete enough that the later diffs mean something. One compact pass: the sentence, one score row computed, the softmax made visible, the weighted sum. A screen or two, not a chapter.

**Then every later mechanism renders as the same five boxes with the changed box lit up:**

- MQA / GQA / MLA → the K and V boxes
- sliding window / sparse / top-k → the mask box
- linear attention / delta rule / Gated DeltaNet → the softmax box is *deleted* and the order of multiplication changes
- RoPE / ALiBi / NoPE / DroPE → the score box, before or after scaling
- sinks → the mask box plus a pinned first column

This gives the reader one mental model for eighteen mechanisms, and it makes the "what changed" question answerable in a glance. It also gives the app a legitimate secondary lens without breaking the chronological primary: **timeline (required) × which-box-it-touches (a filter) × which-bill-it-pays (a colour)**. Filters are a lens on the chronology, never a replacement for it.

### The visual language, lifted from the v8 report

The v8 report is the design reference. Its explanations work for reasons worth naming explicitly, because "make it like v8" is not a spec and the reasons are what we actually port.

**Six rules that make those visuals teach:**

1. **Every number is real.** Nothing is illustrative. The reader can multiply the vectors themselves and get the printed answer. This is why the anchor lands — and it is why we reuse the exact `the cat sat on the mat` numbers rather than inventing prettier ones.
2. **Show the same object twice, before and after, with the delta marked.** The going-in / coming-out table is the single most effective thing in the report. Ported to the timeline: every mechanism panel shows standard attention's version and its own version side by side, with the changed cells highlighted.
3. **Walk one row at a time, then compile.** The score matrix fills progressively — pending cells drawn as empty outlines, the current row outlined in accent — and only once every row is walked does the finished matrix appear. Sequence first, summary second.
4. **State the point; never leave it to be inferred.** Every visual is followed by a "what to notice" box with two to four numbered observations that quote the actual numbers on screen. This is the habit that turns a diagram into an explanation.
5. **Define jargon in a box at first use.** Not a glossary at the end that nobody scrolls to.
6. **Dashed means not-yet or forbidden; solid means computed.** Used for the causal mask, and it generalises directly to the sliding window, sparse patterns and evicted cache entries — the same visual grammar carries four mechanisms.

**Concrete components to carry over** (class names as they exist in v8, so they can be lifted rather than redesigned): the token strip with `seen` / `ask` / `future` states, the progressive-fill matrix with `pend` cells and a `rownow` outline, the paired score-column-and-matrix layout, the `scorewhy` dashed note under each computation, the left-bordered callout `box` with an uppercase label, and the `contrib` / `wbar` weight bars for attention percentages.

**Design tokens:** keep v8's palette and its semantic roles — one accent, plus distinct `calc` / `flag` / `good` / `bad` colours, defined as CSS variables with a `prefers-color-scheme: dark` block redefining only the tokens. Monospace for every number and vector, sans for prose, never mixed. Reusing the token names means the components port with no restyling.

**Borrow the vocabulary, not the depth.** This is the important qualifier. v8 is a deep-dive on attention itself and runs thirty sections to get there; this app is a chronology of twenty-three mechanisms and has a different job. Uniform weight per entry *is* the design — a timeline where one card is thirty times the size of its neighbours is not a timeline, and the comparison the brief asks for only works if entries are comparable. So the v8 components get used at low dose:

| Tier | What it gets | Applies to |
| --- | --- | --- |
| **Anchor** | One compact worked pass through the five boxes — real numbers, softmax visible. Two or three visuals, not thirty sections | Standard scaled dot-product attention |
| **Panel** | One diff visual against the anchor, five sentences, buys / gives up / three workload verdicts | Every other timeline entry |
| **Note** | Prose entry with a source link, no timeline slot | The reserve bench in §5 |

The panel is the unit of the app, and it should fit on roughly one screen. If a mechanism seems to need more, that is usually a sign the diff visual has not found the one box that actually changes.

The tiering is also the schedule: 22 panels on a fixed template is assembly-line work once the template is right. Build **one** panel completely first — GQA, it is simple and highly visual — and review it before building the other twenty-one. A template flaw found at panel 1 costs one panel; found at panel 22 it costs twenty-two.

**Where the depth goes instead.** The effort v8 spent on one mechanism goes here into the two things the brief actually scores: verified dates, and the honesty of the trade-off column. Those are the deep work on this project.

---

## 4. Coverage inventory — the 18 required

Nothing here is verified. The `candidate` column is my recall, present only to schedule the verification work and to give an approximate ordering to sanity-check against. **Every one of these gets opened before it ships.**

| # | Mechanism | Likely primary source | Candidate date (RECALL — UNVERIFIED) | Bill it pays |
| --- | --- | --- | --- | --- |
| 1 | Scaled dot-product attention + MHA | Vaswani et al., arXiv 1706.03762 | Jun 2017 | — (creates both bills) |
| 2 | Sinusoidal positions | same paper, 1706.03762 | Jun 2017 | position |
| 3 | Absolute learned positions | contested — see §6 trap A | 2017–2018 | position |
| 4 | Sparse attention (fixed patterns) | Child et al., 1904.10509 | Apr 2019 | compute |
| 5 | MQA | Shazeer, 1911.02150 | Nov 2019 | memory |
| 6 | Sliding window | Longformer, 2004.05150 | Apr 2020 | compute + memory |
| 7 | Linear attention | Katharopoulos et al., 2006.16236 | Jun 2020 | compute + memory |
| 8 | The delta rule | Schlag et al., 2102.11174 | Feb 2021 | quality of linear state |
| 9 | RoPE | Su et al., 2104.09864 | Apr 2021 | position |
| 10 | ALiBi | Press et al., 2108.12409 | Aug 2021 | position |
| 11 | GQA | Ainslie et al., 2305.13245 | May 2023 | memory |
| 12 | NTK-aware scaling | forum post, **not a paper** — see trap C | mid 2023 | position |
| 13 | YaRN | Peng et al., 2309.00071 | Aug/Sep 2023 | position |
| 14 | Attention sinks / StreamingLLM | Xiao et al., 2309.17453 | Sep 2023 | memory (quality rescue) |
| 15 | MLA | DeepSeek-V2, 2405.04434 | May 2024 | memory |
| 16 | Gated DeltaNet | Yang et al., 2412.06464 | Dec 2024 | quality of linear state |
| 17 | Top-k / trainable sparse, DeepSeek flavour | NSA 2502.11089; DSA in V3.2 | Feb 2025; Sep 2025 | compute + memory |
| 18 | DroPE | Sakana AI, 2512.12167 (per session) | Dec 2025 | position |

Two entries above are one paper (1 and 2 are both 1706.03762). Decision: render them as two timeline cards sharing a date, because the brief lists them separately and because sinusoidal position is a distinct idea with a distinct fate. Note the shared origin explicitly on both cards.

Item 17 is arguably three things — plain top-k selection, NSA, and DeepSeek's V3.2 sparse attention. The brief names "sparse and top-k attention" *and* "compressed and sparse attention as DeepSeek does it" as separate bullets, so we ship at least two cards and probably three.

---

## 5. Bonus candidates — where the second 1000 points are

The brief rewards anything he missed, and Q2 attaches points to naming one with a date and source. Candidates below are again **recall only**. Recommendation: verify and ship the top five, mention the rest in a "wider landscape" appendix without dated timeline slots (so an unverified date can never render).

**Recommended five, chosen because each one closes a loop the required list leaves open:**

| Candidate | Likely source | Candidate date (RECALL) | Why it earns its slot |
| --- | --- | --- | --- |
| **NoPE** — "The Impact of Positional Encoding on Length Generalization" | Kazemnejad et al., 2305.19466 | May 2023 | Shows a decoder with *no* positional encoding generalising better than one with. DroPE's whole premise, argued two and a half years earlier. Best single bonus on the list — it turns DroPE from a surprise into the end of a thread. |
| **Bahdanau attention** | 1409.0473 | Sep 2014 | Attention existed for three years before anyone thought it was expensive. Starting the timeline in 2014 rather than 2017 is what makes "every single thing that follows is somebody looking at that bill" visible as a *change*, not a constant. |
| **FlashAttention** | Dao et al., 2205.14135 | May 2022 | The one entry that pays a bill without changing the maths. It fills the 2022 hole and proves the timeline is about cost, not approximation. |
| **Differential Transformer** | 2410.05258 | Oct 2024 | Attacks attention noise / the sink phenomenon from the opposite side of StreamingLLM. Pairs with #14 as a "same observation, opposite fix". |
| **Titans / test-time memory** | 2501.00663 | Dec 2024 / Jan 2025 | The published cousin of his own Memory Stream. Naming it is both a bonus and a compliment. |

**Reserve bench (verify only if time allows):** Luong (1508.04025), Shaw relative positions (1803.02155), Transformer-XL (1901.02860), Reformer / Linformer / Performer / BigBird (the 2020 efficient-transformer wave), Position Interpolation (2306.15595), xPos (2212.10554), RWKV (2305.13048), Ring Attention (2310.01889), Mamba (2312.00752), LongRoPE (2402.13753), CoPE (2405.18719), Infini-attention (2404.07143), Selective Attention (2410.02703), MiniMax-01 lightning attention (2501.08313), MoBA (2502.13189), Multi-Token Attention (2504.00927).

Note the 2020 wave (Reformer, Linformer, Performer, BigBird) is worth *one* combined card rather than four: "the year everyone tried to make attention sub-quadratic by approximation, and the field mostly did not keep any of it." That failure is a real part of the story and a list would hide it.

---

## 6. Date traps — read this before verifying anything

This section is the highest-value part of the plan. These are the specific places where a confident wrong sentence is most likely.

**Protocol for every date:** open the arXiv `/abs/` page, read the `Submitted on …(v1)` line, use *that*. Never "last revised". Never the conference year — papers routinely appear a year before publication. Paste the URL and the date string you read into `mechanisms.json` at the moment you read it, not from memory afterwards.

- **Trap A — absolute learned positions has no clean origin.** Learned positional embeddings appear in ConvS2S (Gehring et al., 2017) before the Transformer, and the association most people make is with GPT-1 and BERT in 2018. Pick one, state the reasoning on the card, and cite both. Do not let the app imply a single tidy paper that does not exist.
- **Trap B — the Transformer paper is the one every reader checks.** June 2017 for v1. The transcript garbled this as "2018 and 17". Get it exactly right, with the URL visible on the card.
- **Trap C — NTK-aware scaling is not a paper.** It originated as a community forum post, not arXiv. Our `source_type` field exists precisely so this is stated rather than dressed up as a citation. Getting this *honestly* right is worth more than getting it *tidily* wrong.
- **Trap D — sliding window has two dates.** Longformer (2020) introduced it; Mistral (2023) is where most people met it. Card should carry the 2020 date with a note on the 2023 popularisation.
- **Trap E — the delta rule long predates DeltaNet.** Widrow–Hoff is 1960; the linear-attention application is Schlag et al. 2021; Gated DeltaNet is 2024. Three distinct moments. Collapsing them is the kind of half-remembering he warned about.
- **Trap F — DroPE / DRoPE name collision.** More than one thing carries a similar name. Confirm we have the Sakana AI work the session referenced, by title and author, not by acronym.
- **Trap G — the 2025/2026 items may have no arXiv anchor.** DeepSeek V3.2 / V4, Qwen3.6, and possibly DroPE are model releases or reports rather than conventional papers. Use release notes, model cards or repos, and set `source_type` accordingly. A dated release with a link is fine; an invented arXiv id is fatal.
- **Trap H — attention sinks vs the sink term's later reuse.** StreamingLLM named the phenomenon and the fix; the term was later reused in other model releases. Card should be about the 2023 work.
- **Trap I — my own knowledge has a cutoff.** Anything dated later than mid-2026 in this plan is at the edge of or beyond what I can be relied on for. Those rows are verification-first, recall-never.

Where verification contradicts the session material or this plan, the verified source wins and the discrepancy gets recorded — see §8.

---

## 7. Question 2 — what the timeline shows

Q2 is worth as much as the app. It should not be written last as a caption. Draft it while verifying dates, because the observations come *from* the verification.

He already gave one reading in the brief: "first it wants exactness, then it wants memory back, then it wants length, then it wants memory back again." Repeating that back earns nothing. The answer needs findings that only appear once real dates are in place. Working candidates, to be confirmed or killed by the verified data:

1. **The field oscillates; it does not advance.** Linear attention arrives in 2020, loses on quality, and returns in 2024 once the delta rule and gating fix precisely the failure that killed it. Sparsity arrives in 2019 with hand-drawn patterns and returns in 2025 with a learned indexer. Positional encoding is added in 2017, made relative in 2021, and removed in 2025. Three separate ideas that come back when the missing ingredient shows up. A list shows three techniques; the timeline shows one behaviour.
2. **Cost mechanisms lag the cost by about two years.** The Transformer creates both bills in 2017 and essentially nobody attacks them until 2019. Attention did not become expensive when it was invented — it became expensive when it was deployed. The timeline dates the moment research started following the serving bill instead of the benchmark.
3. **2023 is a retrofit year, and that is a fact about economics, not about attention.** PI, NTK, YaRN, sinks and GQA all answer the same meta-question: *how do I stretch a model I have already trained?* Nothing in that cluster is a training-time idea. That cluster exists because retraining stopped being affordable, and it is visible only as a cluster.
4. **The two bills are attacked alternately, almost never together.** Sort the entries by which bill they pay and the timeline alternates — compute, memory, compute, memory — with MLA and the DeepSeek sparse line as the first serious attempts at both at once. That alternation is invisible in any family grouping.
5. **Position and memory turn out to be the same question.** RoPE's decay with distance, ALiBi's recency bias, the sliding window, the sink: four mechanisms filed under two different headings, all answering "which of the past am I still allowed to care about". The timeline puts them adjacent; a taxonomy puts them in separate chapters.
6. **Every fix becomes the next constraint.** RoPE stabilises training, then blocks length generalisation, which is the entire premise of DroPE. Softmax buys sharp selection, then becomes the thing linear attention has to delete. The KV cache is the fix for recomputation, then becomes the dominant serving cost. Stated once, this is a platitude; stated with six dated instances in order, it is a prediction rule.
7. **And therefore the prediction.** He said the reason for asking is that once you see the shape you can guess what comes next. The app should make one explicit, falsifiable, dated prediction rather than ending on a shrug. Candidate: the next returning idea is *what you cache*, not *how much* — a learned, compressed, retrievable memory store replacing the flat KV array, arriving on the same pattern as linear attention's return, once the write rule that fixes its failure exists. Titans and the Memory Stream are the early form.

The strongest single answer combines 1, 3 and 6: **the field's memory is short, its economics are visible in the clustering, and its solutions have a half-life.** Then name NoPE (May 2023) as the missed mechanism, with the arXiv link, and point out it argued DroPE's case two and a half years early — which is itself an instance of finding 1.

---

## 8. The correction we owe him

He said: "if you catch me in another one, tell me."

We have one candidate already, from the coverage audit in `assignment_research/session8_report_v8.html` §29 — an inconsistency in the lesson article's DDDGDDDG depth-schedule ablation baseline. Before submitting: re-derive it from the article, state the numbers as published, state the recomputation, and let the arithmetic speak.

Also in hand from that report: roughly fourteen places where the auto-transcript's numbers are wrong (negative infinity rendered as infinity, "increases exponentially" for a quadratic, 6.44 GB transcribed as 66.44). Those are transcription artefacts rather than his errors, so they do **not** go in the submission as catches — that would read as point-scoring on a bad audio feed. Keep them in our notes only.

Placement: a short, neutral, evidence-first note in the README. Not a banner in the app. Diligence reads well; a victory lap does not.

---

## 9. Build phases

Each phase's output constrains the next. Do not run them in parallel.

**Phase 0 — decisions.** Resolve the four open questions in §11. Nothing below can start clean without the target context length, because it decides every `choose_when` answer.

**Phase 1 — coverage inventory.** Write all 18 required ids into `data/mechanisms.json` as stubs with `date_status: "stub"`. Write `scripts/audit.mjs` at the same time. From this moment the audit script is the definition of done, and it fails loudly until the last row is filled. *Why first: omission is invisible in a finished page and obvious in an unchecked row.*

**Phase 2 — date verification.** The graded work. One row at a time, arXiv abs page open, v1 date, URL and read-string recorded, `date_status` promoted to `verified`. Handle §6's traps deliberately rather than hoping they do not come up. Output: every row sourced, and 80% of the README written as a side effect.

**Phase 3 — narrative.** Five sentences per entry in the fixed shape: what existed → what problem → what this does → what it fixed → what new trade-off. Then buys / gives up / choose-when. Rule to enforce: sentence 5 of entry *n* should set up sentence 2 of some later entry. When it does, the app is a chain rather than a card wall. Any entry with a thin `gives_up` gets rewritten, not shipped.

**Phase 4 — build.** In this order, and the order matters:

- **4a — the anchor**, compact: the hand-computed numbers carried over from v8, one score row worked, and the row-wise softmax made visible because that is the step everyone misunderstands. Two or three visuals, then stop.
- **4b — the timeline scaffold**, DOM order driven by the verified dates.
- **4c — one panel, complete**, built to the §3b template. GQA. Stop and review it before going further; a template flaw found here costs one panel, found later it costs twenty-two.
- **4d — the remaining 21 panels**, assembly-line against the reviewed template.
- **4e — interactivity, only if 4a–4d are done**: a top-k slider showing value work fall while selection cost stays flat, a RoPE offset slider showing the angle hold as both tokens move, and a KV-cache calculator. No decorative animated transformer.

**Phase 5 — audit, README, deploy.** Run `audit.mjs` clean. Generate the README coverage table from the data file. README states: live link, the full source table with URLs and v1 dates, which sources are non-paper and why, the verification protocol, and the §8 note. Deploy, then open the live link on a phone and a cold browser before submitting.

**Phase 6 — Question 2.** Write the essay from §7 against the *verified* chronology, killing any observation the real dates do not support. Name the bonus mechanism with its date and link.

---

## 10. Risk register

| Risk | Consequence | Mitigation |
| --- | --- | --- |
| A wrong date ships | He named this as the thing he checks; stated as a zero | Phase 2 protocol; `date_status` gate; every card renders its own source link so a reader can check in one click |
| A required mechanism is missing | Stated as a zero | Required ids hard-coded in `audit.mjs`; build fails without all 18 |
| Entries read as marketing | Direct hit on his stated test | `gives_up` is a required non-empty field; self-review pass whose only job is to attack weak cost columns |
| App grouped by family in effect | Fails the requirement he says he cares about most | Chronology is the DOM order; filters only dim, never reorder |
| 2025–26 items have no verifiable source | Either a fabricated citation or a coverage gap | `source_type` covers model releases and repos; if genuinely unverifiable, say so on the card in plain words |
| Agent-written prose is confident and hollow | The exact failure he described | Every factual claim traces to a row in the data file with a URL; anything unsourced does not render |
| Time runs out | Half-built app | Phase order is deliberately static-correct-first; a complete static page at Phase 4a is submittable |

---

## 11. Decisions — made, from the brief

These were briefly listed as open questions. They are not: the brief answers three of them and the fourth is a build detail. Recorded here so they are not reopened.

1. **Workloads for the `choose_when` column — three fixed reference workloads.** The brief supplies the frame itself: *"A mechanism that is right for a 2K chatbot and wrong for a 1M agent is not a bad mechanism, and your app should be able to say so."* So we do not pick one target length — we judge every mechanism against a fixed set and let the disagreements show. The three: **a 4K assistant**, **a 128K code agent**, **a 1M document system**. Same three for all entries, so the app can render a verdict strip (good / acceptable / wrong) per card and the reader can scan one workload down the whole timeline.
2. **Scope — 18 required + 5 bonus, with an undated appendix.** The brief rewards additions and Q2 attaches 1000 points to naming one. The five in §5 ship as full dated timeline entries; the reserve bench appears in a "wider landscape" appendix *without* dated slots, so no unverified date can ever render.
3. **Target — build for "keep this one for next year".** He said he wants to keep the best one. The phase order still ships something correct and complete early; the ambition sits in the explanation quality and the visual work, not in scope creep.
4. **Stack — single-page static HTML/CSS/vanilla JS, deployed to Netlify.** Same shape as the v8 report: no build step, no framework, no dependency that can break silently. The data file is loaded as a JS module rather than fetched, so the page works from `file://` during development and there is nothing to configure at deploy.

---

## 12. Assets already in hand

- `assignment_research/session8_report_v8.html` — 41 sections, ~30k words. Hand-computed and end-to-end-verified attention numbers on *"the cat sat on the mat"*, the cache formula, the linear-attention two-route check, the delta-rule correction, a coverage audit against the class, and an appendix of transcript errors. This is the content reservoir; the app is a re-presentation of it plus verified dates.
- `session_html/Axiom — Learning OS.html` — the exported lesson article, 18 sections. The authority on what was actually taught.
- `1.png`–`6.png` — the six whiteboard captures. The Q/K/V routing sketch, the weighted-sum sketch, the retrieval analogy, the causal triangle, and the `(T·E)·Eᵀ` vs `T·(E·Eᵀ)` reordering. Worth redrawing cleanly in the app; his own board is the best explanation of the associativity trick.
- `doel's research/Session-8-report.html` — a second participant's independent write-up. Useful as a third source for things said aloud that the article does not contain.
- The session transcript `.docx` is rights-protected and cannot be opened. Anything that exists *only* in the spoken transcript is invisible to us — stated here so it is a known limitation rather than a surprise.
