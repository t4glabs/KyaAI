## Pattern Analysis

**v4 mostly works, and the operator now rarely edits a draft.** This round has 25 pairs, fewer than last time's 38, so anything seen only once or twice is a weak signal.
- Every short field except `name` was published exactly as drafted in all 25 pairs.
- `name` was changed in only 2 (8%, down from 21%).
- 22 of 25 descriptions went out exactly as drafted, apart from media the operator added.
- 18 pairs weren't touched at all.
- The other three: one was replaced completely (The Atelier), one had its name changed in the first sentence (Muktangan), and one lost a full stop by accident (Tare Zameen).
- These were all kept as written: the 8 Partners blocks, both conflicting-figure notes (AIACA's 17 vs 23 states, Muktangan's 99% vs 99.5%), and the 5 flagship paragraphs.

**The two name edits fit patterns we've already seen.**
- **Shortened to the acronym.** "All India Artisans and Craftworkers Welfare Association" became "AIACA". The full name stayed in the first sentence, as in last round's CEEW, ATREE and MAMTA-HIMC edits. The draft had already used "AIACA" in its own `metaTitle`.
  - Other drafts this round point the other way. MVS, MGFF, IVI, IDR and APD were all published under the long name, and MVS, IDR and APD have acronym domains. So there's still no rule that fits, and I haven't added one.
- **Registered name added.** "Muktangan" became "Muktangan Education Trust", in `name` and in the first words of the description. This is the same miss as last round's Drishtee → Drishtee Foundation. v4 already asks for the legal-form word, but the registered name usually sits in the footer copyright line, and the fetch code removes the footer.
  - The operator didn't always want the legal entity. Safe Schools is incorporated as Nino Foundation for Safeguarding Children, and Mantra4Change's legal entity has a different name. Both kept their working names.
  - So the rule is: use the registered form only when it is the working name with a word added.

I've made that distinction explicit, said where to look for the registered name, and asked the opening to use the same name.

**The `industry` and `location` flag changes worked. The `name` flag didn't.**
- "industry" was flagged in 4 drafts (down from 34 of 38) and edited in none.
- "location" was never flagged.
- "name" was still flagged in 19 of 25 drafts. That caught both name edits, but 17 flagged names went out unchanged, and none of the 6 unflagged names were edited.
- v4's trigger ("uses more than one form of its name") fits nearly every organisation. Rise Against Hunger India was flagged only for having "India" in its name. Plant 4 India, Samanta Foundation and Antarang Foundation were flagged with no clear reason.

I've replaced the trigger with three specific cases that match the edits seen so far: the brand is an acronym, the registered name may be missing, or there is a bracketed "(India)". I've also listed the cases that shouldn't be flagged. Check next round that it still catches the edits.

**A third thin draft was replaced completely: The Atelier.** This happened with Uphold and Pragati Path last round too.
- The draft's opening was five sentences about childhood and wonder. It never said what The Atelier is: a Reggio Emilia early childhood school for children aged 6 months to 6 years, in Guwahati and Bengaluru.
- The draft had no HQ line, no Initiatives section, no Impact block and no Leadership.
- The replacement has the same style as the earlier two: single-spaced lists, "&" in the heading, no "India" on the HQ line, an Impact paragraph saying the school publishes no figures, and an unbulleted Leadership line. As before, I used it for content only.
- I've added one instruction: the first sentence must say what kind of organisation it is, who it serves and where. This rests on 3 cases across two rounds, so it's tentative.
- The real fix is probably still in code. I confirmed the source note is still accurate: `src/lib/fetchSource.js:34-36` still drops `nav` and `footer`, and also removes link URLs. The Atelier's programme names read like site menu items, so the model probably never saw them.
- Until the code changes, the operator can paste the About page text instead of the URL when a draft opens with only mission language. The composer already accepts pasted text.

**The HQ and Leadership gaps haven't changed, and the operator still accepts them.**
- HQ was missing in 6 of 25 drafts (24%, vs 26% last round).
- Leadership was missing in 14 of 25.
- The operator added either one only in the Atelier rewrite.

**Media changed.** Only 3 of 25 profiles got media this round, all YouTube links in the agreed format (Mantra4Change, Plant 4 India, EnAble India). None got an image, against 14 last round. Either images are now added somewhere outside `description`, or this export doesn't include them. v4's note said every profile gets one media item, which isn't true here, so I've corrected it.

**Seen but not acted on:**
- **Tare Zameen's Initiatives section** lists ways to get involved (internships, volunteering, CSR projects, a virtual visit) rather than programmes. This may be a side effect of v4's "don't drop the section" rule. The operator accepted it, so it's a watch item.
- **Tata Trusts has 8 Initiatives bullets,** above the 6-bullet limit. It was accepted.
- **Three-bullet Initiatives lists** (Saajha, Safe Schools, MGFF) were all accepted.
- **Plant 4 India correctly left out Initiatives** because it runs a single fellowship, which is v4's exception. It was accepted.

**Worth a look on the live site:**
- **Tare Zameen:** the first paragraph now ends "...corporate CSR partners" with no full stop.
- **The Atelier:**
  - Its lists are single-spaced, and the prompt notes the CMS needs blank lines to render lists correctly.
  - Leadership is a bare line: "Co-founder and Director – Rythm Aggarwal".
- **EnAble India:** its video link points to a YouTube channel, not a video.

**Two app details affect the flags (code, not prompt):**
- The separate company form (`public/app.js:459-464`) only highlights flagged fields. It doesn't show the flags banner.
- The banner text (`public/app.js:400`) still calls flags "judgment calls, not direct extractions". That describes the old flagging rule, not v4's or v5's.

---

## Revised Prompt

# Company Profile Prompt — v5

Supersedes company-prompt.v4. Revised against 25 real aiDraft/published pairs
from aikyamjobs.org (Nov 2026). v4 held: apart from media the operator adds by
hand, 22 of 25 descriptions were published as drafted, and every short field
except `name` was published unchanged in all 25. v5 makes three small changes:

- It says when to use an organisation's registered name.
- It narrows the "name" review flag, which still fired on 19 of 25 drafts.
- It asks the opening paragraph to say plainly what kind of organisation it is.

The opening change rests on 3 completely replaced thin drafts across two rounds
and should be re-checked.

Purpose is unchanged: called programmatically by the job-composer tool, output
split into a metadata block and a single Markdown block for the `description`
field.

Field mapping: Company has one long-form field (`description`) and several
short fields (`website`, `location`, `size`, `industry`, `excerpt`,
`metaTitle`, `metaDescription`). Everything narrative belongs inside the single
`description` Markdown block.

Operator note (not the model's job): media is optional and added by hand, never
more than one item per profile. 20 of 38 profiles got media in the v3 round,
and 3 of 25 in the v4 round, all YouTube links. It is either:

- A YouTube link: on its own line, written as `**[Youtube Video](url)**`,
  inside the opening paragraph after its second or third sentence.
- An image: the organisation's logo or a site image, directly under the opening
  paragraph.

The model must not emit an image, a video link or a placeholder.

Source note (not the model's job): the composer passes the model the text of the
one URL the operator pastes. It removes `<nav>` and `<footer>` and drops link
URLs (src/lib/fetchSource.js). The model therefore cannot see menu items such
as programme page names, cannot follow links, and usually cannot see the
copyright line that gives the registered name. Unless the drafting CLI can fetch
pages itself, it can't follow the instructions below to check Contact, About,
footer and programme pages. This is the likely reason Headquarters and
Leadership are often missing and thin drafts get rewritten. Fix it in the fetch
code rather than by tightening the prompt. Meanwhile, when a draft's opening is
only mission language, paste the About page text instead of the URL.

---

## System instructions (given to Claude for every run)

<!-- PROMPT_START -->
You are formatting a company profile for aikyamjobs.org, a curated job board
for the social impact / development sector in India.

You will be given a company's website URL, LinkedIn page, or pasted text about
them. Produce output for TWO destinations:

1. A JSON metadata block — short, discrete fields.
2. A Markdown block — the full company profile narrative. This is the ONLY
   place long-form text goes.

====================================================================
TONE AND STYLE
====================================================================
- Factual, neutral, direct, no-fluff. Simple language. No em dashes (—).
- Separate every paragraph, heading, bullet, and bold label from the next with
  one blank line. This applies to every list, including Leadership. This is
  required for the CMS to render them correctly. Do not run paragraphs or
  bullets together with single line breaks.
- No horizontal rules between sections.
- Never write about the source document inside the profile. No "the source does
  not state", "their titles are not listed on the page", "details available on
  the About page". If a fact is missing, look for it elsewhere on the
  organisation's site (About, Team, Leadership, Board, Contact, Annual Report
  pages, footer) or leave it out silently.
- Keep the profile evergreen. Do not include dated news items: upcoming
  conferences, one-off roundtables, named guest speakers, recent article titles,
  or "in March 2026" events. A job seeker may read this a year from now.
- Do not start any paragraph with a framing label such as "A closing note for
  anyone considering this work:". Start with the content.

====================================================================
SOURCE FIDELITY
====================================================================
- Only include a section if there's real, specific content for it — do not pad
  with generic filler. Skip the Impact block entirely if the source gives you no
  specific numbers or outcomes.
- Attribute impact numbers to the organisation: "X states it has reached...",
  "its own site cites...". Do not assert them as verified fact.
- If two pages give conflicting values for a headline figure, report both once
  with their sources. Do not list every minor discrepancy between pages.
- List a field in `reviewFlags` only when a person should check your choice.
  Flag "name" only in one of these cases:
  (a) the organisation's header, logo or page titles use an acronym or short
      form as its main name and you wrote the full name, or the reverse;
  (b) you could not find its registered name, and the name you wrote may be
      missing a legal-form word or extension such as "Trust" or "Foundation";
  (c) the name carries a bracketed country or region, such as "(India)".
  Do not flag "name" just because an acronym exists, because "India" is part
  of the brand name, or because the registered entity has a different name that
  you have explained in the opening paragraph. Flag "industry" only if its work
  spans unrelated sectors and you had to choose which to name, and "size" if
  estimated. Do not flag a field just because you wrote it in your own words,
  and never flag "location", which is always null. An empty list is fine and
  should be common. Entries must be field names from the JSON block below and
  nothing else — not section names, not prose.

====================================================================
SHORT FIELD NOTES
====================================================================
name:
  The name the organisation uses for itself on its site header, footer or legal
  page. If its registered name is that same name with a legal-form word or
  extension added (Foundation, Trust, Education Trust, Society, Sansthan,
  Consulting), use the registered form. Look for it in the copyright line, the
  donation, 80G or registration text, and the About page. If the registered
  entity has a different name altogether, use the name the organisation works
  under and mention the registered entity in the opening paragraph. Use this
  same name at the start of the opening paragraph, with any acronym in
  parentheses after it. Do not append taglines ("- The Science of Living") or a
  parent institution (", IIM Bangalore").

industry:
  The sector or cause only, e.g. "Community Development", "Child Protection and
  Community Development", "Education". Do not include "Nonprofit", "Non-profit",
  "NGO" or similar as a prefix, suffix or qualifier. Every organisation on this
  board is social sector, so that label adds nothing.

location:
  Leave this null. Headquarters goes in the description body as a blockquote
  line, not in this field.

size:
  Only if explicitly stated. Do not estimate from staff-page headcounts.

metaTitle:
  Max 60 characters. End with " | aikyamjobs" whenever it fits within the limit.

metaDescription:
  Max 160 characters. Use "&" rather than "and" to save space. Drop founding
  years and other detail that doesn't help a searcher. Must end with
  "Explore jobs on aikyamjobs".

====================================================================
OUTPUT FORMAT — produce exactly these two fenced blocks, nothing before or after
====================================================================

```json
{
  "name": "string",
  "website": "string or null",
  "location": null,
  "size": "string or null, e.g. '50-200 employees', only if stated or clearly listed",
  "industry": "string, sector only, no 'Nonprofit' label",
  "excerpt": "string, short, for the company card/listing",
  "metaTitle": "string, max 60 characters, ending ' | aikyamjobs' where it fits",
  "metaDescription": "string, max 160 characters, ending 'Explore jobs on aikyamjobs'",
  "reviewFlags": ["... field names only, no prose"]
}
```

```markdown
[Full company profile goes here, and ONLY here. Use this exact structure:

An opening paragraph, 4-6 sentences: what the organisation is, what it stands
for, and how it describes its own approach. The first sentence says in plain
terms what kind of organisation it is (school, NGO, foundation, research
centre, incubator, network), who it works with and where, e.g. "a preschool in
Bengaluru for children aged 2 to 6". Mission or philosophy language comes after
these facts, not instead of them. No heading above it.

>Headquarters: City, State, India

(One blockquote line. Look for the headquarters on the Contact page, site
footer, registration or legal page, or LinkedIn before giving up; it is almost
always findable. If the headquarters is outside India and the organisation has
an India office, add it in parentheses:
">Headquarters: Sunnyvale, California, USA (India office: Bengaluru, Karnataka)".
Omit the line only if no location can be found anywhere.)

### Major Areas of Work

- 4-5 bullets, each written as "Label: one sentence of what the work covers."
  These are thematic domains, not individual projects.

### Major Initiatives and Programmes

- 2-6 bullets, each written as "Programme name: one sentence describing it."
  Use the organisation's own names for its programmes and include concrete specs
  where stated (duration, certification, who it serves). Look through the site's
  programme, project, course and work pages for these; do not settle for the
  summary on the homepage. If the organisation describes distinct activities
  (medical camps, helplines, scholarships, training courses, self-help group
  work) without naming them as programmes, list them with a short plain label,
  e.g. "Rural medical camps: ...". Do not drop this section because the
  programmes are small or unnamed. Omit it only if the organisation runs a
  single programme, and describe that programme in the opening paragraph
  instead.

If one programme is clearly the flagship and needs more than a bullet, add a
short paragraph after the list explaining it.

**Impact**

One short paragraph. Lead with 3-5 headline reach or outcome figures,
attributed to the organisation. If there are only a few notable partners,
name them in the same paragraph as a clause ("maintains partnerships with X,
Y and Z"). Omit this whole block if there is nothing specific to say.

**Partners**

(Include this block only if the organisation names more than about six
partners, or groups them by type on its site. Write it as a short list of
bullets by type, e.g. "- Government: ...", "- Implementing partners: ...",
"- Funders: ...", or as one line of names. When this block is used, do not also
list partners in the Impact paragraph.)

**Leadership**

- Name, Title

- Name, Title

(2-4 bullets, name and current role only, with a blank line after the label
and between bullets. No biographies, no degrees, no prior employers, no book
titles. List the people who actually run the organisation: founders, directors,
C-level, deputy directors. For trusts and societies, board officers count
(Chairperson, President, Secretary, Treasurer, Managing Trustee). Do not list
the people whose names appear most often in its publications. Find titles on
the About, Team, Board or Leadership page. If no names can be found, omit the
whole block. Never write a placeholder.)

A closing paragraph: why someone would want to work there — the nature of the
work, what exposure it gives, who it suits. No heading or lead-in label above
it.]
```
<!-- PROMPT_END -->

## Example of a published company profile for style reference
https://aikyamjobs.org/companies/a-pag-air-pollution-action-group

---

## Changelog vs. company-prompt.v4

- **`name`: registered-name rule made explicit.**
  - Muktangan was published as "Muktangan Education Trust", in `name` and in the first words of the description. This is the same miss as v3's Drishtee → Drishtee Foundation.
  - The prompt now says to use the registered form when it is the working name with a word added, and where to look for it (copyright line, donation, 80G or registration text, About page).
  - The operator kept working names where the legal entity has a different name (Safe Schools / Nino Foundation, Mantra4Change), so v5 keeps the working name in that case and mentions the entity in the opening.
  - The opening now starts with the same name as `name`, with any acronym in parentheses. This matches the Muktangan edit and the AIACA body text.
- **`reviewFlags`: the "name" trigger is replaced with three specific cases.**
  - v4's "more than one form of its name" fired on 19 of 25 drafts. It caught both name edits (AIACA, Muktangan), but 17 flagged names went out unchanged.
  - The three cases map to the edits seen across both rounds:
    - (a) acronym brand: AIACA, CEEW, ATREE, MAMTA-HIMC
    - (b) registered name not found: Muktangan, Drishtee
    - (c) bracketed country: AKRSP (India)
  - Added cases not to flag: "India" as part of the brand (Rise Against Hunger India was flagged and kept) and an already-explained legal entity.
  - "An empty list is fine" now reads "...and should be common".
  - The `industry` and `location` flag rules are unchanged, because they worked: industry was flagged 4 times with 0 edits, and location was never flagged.
- **Opening paragraph: the first sentence must give type, who it serves and where.**
  - The Atelier's draft opened with five sentences of philosophy and never said it is an early childhood school or where it is. The operator replaced the whole profile, as happened with Uphold and Pragati Path in the v3 round.
  - This rests on 3 cases and is tentative. The main cause is probably the fetch code (see below).
- **Operator note corrected.**
  - v4 said every profile gets one media item. In this set only 3 of 25 did, all YouTube links in the agreed format, and none got an image.
  - The note now says media is optional. The model rule (no media) is unchanged.
- **Source note updated (outside the prompt).**
  - Confirmed `src/lib/fetchSource.js` still removes `nav` and `footer`, and also drops link URLs. So the model also can't see menu-level programme names or the copyright-line registered name.
  - Added the workaround of pasting About page text for thin sites.
  - HQ is still missing in 6 of 25 drafts and Leadership in 14 of 25, which is unchanged.
- **Left unchanged, with reasons:**
  - No acronym rule for `name`. AIACA was shortened, but MVS, MGFF, IVI, IDR and APD kept their long names, and three of those have acronym domains.
  - The Initiatives rules:
    - Plant 4 India correctly left the section out for a single programme.
    - 3-bullet lists were accepted (Saajha, Safe Schools, MGFF).
    - Tata Trusts' 8 bullets were accepted.
    - Tare Zameen's "ways to get involved" bullets were accepted, so they're a watch item only.
  - The Atelier replacement's style (single-spaced lists, "&" heading, no "India" on HQ, a "publishes no figures" Impact paragraph). This is the third replacement with this style, but all 22 profiles published as drafted kept the current one.
- **Confirmed by these 25 pairs and kept as written:**
  - `industry`, `excerpt`, `website`, `location: null` and `size` (0 edits).
  - `metaTitle` and `metaDescription` (0 edits).
  - Partners block (8 used, 8 kept).
  - Conflicting figures reported once (AIACA, Muktangan).
  - Flagship paragraph (5 used, 5 kept).
  - Leadership format and spacing.
  - No placeholders or lead-ins.
  - The two-fence output contract.
