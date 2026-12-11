# Choice Paths: summary

## The idea

Between where a person is now and where they want to be lies a space of **choice paths**. For any one person there are many practical routes across that space. Which route fits depends on their strengths, interests, weaknesses, limits and how much risk they will accept. This project models those routes as structured, comparable paths and combines them into roadmaps that bridge current struggle and future goals.

## Person 1: Terry

Late 30s, United States, foreign engineering degree (civil, water, environmental, software). Experience in construction, app building, rideshare driving, business, data analysis and research.

- **Strengths:** long, focused hours of computer work and self-study.
- **Weaknesses:** little capital, intermediate spoken English, tied up in a low-level job.
- **Struggles:** mortgage, car and living costs; job insecurity; feeling stuck; little family time.
- **Risk tolerance (0–10):** political 3, intellectual 8, financial 3, physical 7, social 6, emotional 6.
- **Goals:** financial independence without being employed, impactful work, more family and personal time, health and happiness.

### What was built

| File | Contents | By |
|---|---|---|
| `terry/paths-career.json` / `.md` | 12 **career bridge** paths (C01–C12): stabilize income and leave the low-level job | Dwight |
| `terry/paths-business.json` / `.md` | 15 **ownership and impact** paths (B01–B15), each startable on nights and weekends | Hana |
| `terry/paths-wellbeing.json` | 5 **wellbeing enabler** paths (W01–W05): family time, health, resilience, spoken English, cash-flow floor | Dwight |
| `terry/REPORT.md` | Five 5-year roadmaps combining paths, each with a 90-day plan, weekly time budget, fallbacks, overlap notes and a "Start Monday" checklist | Dwight |
| `SUMMARY.md` | This file: ranking of all 32 paths and the overview | BEKA |

**32 paths in total** (12 career, 15 business, 5 wellbeing), all in one shared format. Each path records:
- strengths used and interests served
- each weakness and how to work around it
- startup capital, hours per week, how much spoken English it demands, and credentials needed
- steps at 0–3 months, 3–12 months, 1–3 years and 3–5 years
- estimated income at 12 and 36 months, with its basis
- the risk it demands on each of Terry's six axes
- its fit with each of his four goals
- months to stability, failure modes, a fallback, three actions for this week, and paths it combines well with

### Ranking of all 32 paths

Fit = the sum of the four goal-fit scores (out of 40), minus 3 for each risk axis where the path demands more than 2 points above Terry's tolerance. Ties go to the shorter time to stability, then the lower startup cost. This is the formula documented in `paths-career.md` and `paths-business.md`.

**How to read it:** career bridges rank highest because they stabilize income soonest. Business paths score higher on independence but take 1–3 years. Wellbeing paths are enablers to run alongside the others, not alternatives. The real answer is a **combination**, which is why the roadmaps below matter more than any single rank.

| Rank | ID | Path | Type | Fit /40 | Over tolerance | Startup $ | h/week | Months to stability | Est. income at 36 mo |
|---:|---|---|---|---:|---|---:|---:|---:|---|
| 1 | C10 | Technical writing and procedures documentation | career | 32 | — | 150 | 5 | 9 | $63,000–$94,000 |
| 2 | C08 | Municipal or utility asset and work-order coordinator | career | 32 | — | 250 | 5 | 9 | $53,000–$78,000 |
| 3 | C05 | GIS mapping and asset inventory | career | 31 | — | 300 | 6 | 8 | $55,000–$81,000 |
| 4 | C03 | Data analyst and business intelligence | career | 30 | — | 250 | 7 | 9 | $68,000–$99,000 |
| 5 | C01 | Civil or water engineering through FE and state licensure | career | 30 | — | 2,200 | 7 | 12 | $72,000–$105,000 |
| 6 | C12 | Engineering document control and quality records | career | 29 | — | 200 | 5 | 6 | $54,000–$78,000 |
| 7 | C09 | Written-channel application support | career | 29 | — | 200 | 5 | 7 | $56,000–$81,000 |
| 8 | C02 | Water and environmental compliance technician | career | 29 | — | 450 | 5 | 7 | $50,000–$73,000 |
| 9 | C04 | Workflow automation and integration specialist | career | 29 | — | 400 | 7 | 10 | $71,000–$103,000 |
| 10 | C07 | Construction project controls and scheduling | career | 28 | — | 400 | 6 | 8 | $66,000–$96,000 |
| 11 | C06 | Construction estimating and bid support | career | 27 | — | 350 | 6 | 7 | $62,000–$91,000 |
| 12 | W01 | Protect family time with a weekly schedule | wellbeing | 26 | — | 0 | 1 | 2 | n/a (enabler) |
| 13 | W05 | Reduce financial stress with a cash-flow floor | wellbeing | 26 | — | 50 | 1 | 3 | n/a (enabler) |
| 14 | B15 | Licensed curriculum: 'foreign-trained engineer to US career' program | business | 26 | — | 500 | 10 | 36 | $10k–$60k |
| 15 | B03 | FE/PE engineering exam prep (courses + YouTube) | business | 25 | — | 900 | 12 | 30 | $10k–$60k |
| 16 | W03 | Use a weekly resilience check and peer support | wellbeing | 24 | — | 50 | 1 | 3 | n/a (enabler) |
| 17 | W02 | Build a low-cost movement and sleep routine | wellbeing | 24 | — | 60 | 2 | 3 | n/a (enabler) |
| 18 | W04 | Practice spoken English through technical work | wellbeing | 24 | — | 100 | 2 | 4 | n/a (enabler) |
| 19 | B04 | Native-language tech & AI education channel | business | 24 | — | 300 | 12 | 36 | $5k–$40k |
| 20 | B10 | Niche newsletter + content brand ('AI for the trades' or 'immigrant engineer playbook') | business | 24 | — | 300 | 6 | 36 | $5k–$40k |
| 21 | B01 | AI & automation agency for small trades businesses | business | 23 | — | 400 | 15 | 18 | $40k–$120k |
| 22 | C11 | Part-time freelance reporting and automation | career | 23 | financial | 500 | 6 | 18 | $8,000–$36,000 |
| 23 | B08 | Stormwater & water-compliance support for small contractors | business | 23 | — | 1,500 | 12 | 24 | $25k–$80k |
| 24 | B07 | Drone site mapping & progress documentation for contractors | business | 22 | — | 2,000 | 12 | 18 | $15k–$60k |
| 25 | B05 | Diaspora digital & tax-season services | business | 22 | — | 1,500 | 20 | 24 | $20k–$70k |
| 26 | B14 | Gig & rideshare driver earnings analytics and community | business | 22 | — | 300 | 10 | 30 | $5k–$35k |
| 27 | B02 | Micro-SaaS for contractors and field crews | business | 22 | — | 500 | 15 | 30 | $10k–$70k |
| 28 | B13 | Community digital-skills social enterprise (nonprofit or fiscally sponsored) | business | 22 | — | 600 | 10 | 36 | $0–$40k (stipend/salary from grants and contracts) |
| 29 | B06 | Data & research-as-a-service | business | 21 | — | 200 | 15 | 12 | $25k–$80k |
| 30 | B11 | Buy a micro online business (seller-financed or under $2k) | business | 20 | — | 2,000 | 10 | 30 | $5k–$30k |
| 31 | B09 | Digital products & templates for trades and gig workers | business | 19 | — | 200 | 8 | 24 | $3k–$25k |
| 32 | B12 | House-hacking: rent a room or space in the existing home | business | 17 | — | 1,500 | 3 | 4 | $9k–$40k (cumulative, room rent only) |

Income figures are planning estimates, and their bases are in the path files. Career figures are gross employment pay. Business figures may be receipts, run-rate or cumulative amounts (B12 is cumulative room rent), so don't add them to a salary as if they were the same kind of figure.

### Top 5 combinations (full roadmaps in `terry/REPORT.md`)

Each combination pairs **one bridge job + one small ownership experiment + wellbeing guardrails**. Each protects about 6 family hours and 1 personal hour a week, and adds about 7 hours of preparation.

1. **Technical documentation → procedures and training business** (C10 → B09 + W01/W04). Highest-ranked bridge, and it needs little spoken English. Procedures written on the job become licensed templates and update contracts.
2. **Utility asset coordination → water-compliance support** (C08/C05 → B08 + W01/W05). Stable public-sector pay and benefits, building toward a records and stormwater service in his own field.
3. **BI reporting → recurring dashboards** (C03 → B06 + W01/W04). Uses his data strengths. A validated metric problem becomes a monthly dashboard service.
4. **Construction estimating → contractor software** (C06/C07 → B02 + W01/W05). Uses his construction background. Paid takeoffs come first, and software follows only once contractors are paying.
5. **Systems support → packaged automation** (C04/C09 → B01 + W01/W03). Best fit with his interest in automation and AI. One proven workflow is reused across clients.

**When to go independent (all roadmaps):** only when diversified owner income, after costs and tax, covers the household floor plus replacement benefits for 6 months in a row, with 6 months of essentials in reserve.

**Start Monday:** calculate the household cash floor, book two family blocks and one personal hour, pick one bridge role and save 5 openings, start one portfolio sample, record a one-minute spoken walkthrough, and schedule a Friday check-in.

## What's open

- **Framework and viewer (CPP-T03, Barok):** shared format file, scoring script and interactive viewer with the risk spider chart. Not pushed yet; it will be added to this PR when ready. Until then, the ranking above uses the documented formula.
- **Salome (person 2):** her profile was cut off after "Education: foreign degree in environmental science". Her paths will be modelled the same way once the rest arrives.
- **Superseded:** PR #18 (career) and PR #19 (business) are included here and can be closed without merging. Branch `cpp-t04-terry-report` is included too. REPORT.md restores Dwight's full draft (commit 72a6d70) in place of the outline he later pushed.
