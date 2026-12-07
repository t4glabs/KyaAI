## Pattern Analysis

**v5 held, and the operator still rarely edits a draft.** This round has 27 pairs, so anything seen once or twice is a weak signal.
- 20 of 27 pairs went out completely untouched.
- 25 of 27 descriptions were published exactly as drafted, apart from media the operator added.
- The other two: Eastern Himalayan Foundation was rewritten, and Savera Homes Trust had its name changed.
- Every short field except `name`, `location` and `excerpt` was published unchanged in all 27.
- These were all kept as written: the 3 Partners blocks, the 7 flagship paragraphs, the PATH and FHI 360 overseas-HQ lines with an India office, and every Impact paragraph.

**The "name" flag is still mostly noise, and it missed the one name edit.**
- "name" was flagged in 15 of 27 drafts. That is down from 19 of 25, but none of those 15 names was edited.
- The one name edit (Savera) was not flagged.
- The likely cause is v5's case (b): "you could not find its registered name". The fetch code removes the footer, which is where the registered name usually is (I confirmed `src/lib/fetchSource.js:34-35` still skips `nav` and `footer`). So the model can almost never see the registered name, and case (b) fires on almost every draft. Gubbachi Learning Community, Ashiyana Foundation and The Timbaktu Collective were all flagged even though their names already end in an organisational word.
- Case (a), the acronym case, again found organisations published under their long names: NFI, ODEPC, ILSS, EHF, UWBe and WAIG. Over three rounds, about 11 long names were kept and 4 were shortened (AIACA, CEEW, ATREE, MAMTA-HIMC). So there is still no rule for choosing between the long name and the acronym. Case (a) stays as a flag only.

I've narrowed (b) to bare brand names with no organisational word, such as the earlier Muktangan and Drishtee edits. That should cut the flag to about a third of drafts.

**The one name edit points to a new case, but only once.**
- "Savera Homes Trust" became "Basera childern's village", in `name` and at the start of the description. Basera Children's Village is the residential home the trust runs.
- The draft had used the trust name.
- Green Hub, a programme of the Dusty Foot Foundation, was published under the programme name the draft used.
- So when a site is mostly about one named home, school or programme, the operator may prefer that name. With one case, I've added it as a flag, case (d), rather than a naming rule.
- The edit looks hurried:
  - "childern's" is misspelt and "village" is lowercase.
  - The first sentence now reads "Basera childern's village, Trust is…".
  - The rest of the profile, plus `excerpt` and both meta fields, still say Savera Homes.

**New defect: an empty Leadership label.**
- Gubbachi's draft wrote `**Leadership**` with no names under it, then the closing paragraph.
- It was published that way, so the "why work here" paragraph now sits under a Leadership heading on the live site.
- The prompt already says to omit the whole block when there are no names. I've said plainly that this includes the label.

**A fourth thin draft was rewritten: Eastern Himalayan Foundation.**
- This time the opening was fine. It said what EHF is and where it works, and the operator kept it word for word. So v5's opening rule held.
- The draft had no Areas of Work, no Initiatives, no Impact and no Leadership.
- The operator added all four: Trailblazer Fellowship, EmpowerED, the State of the Youth Report, scholarship and admission figures, and four staff names.
- None of that was in the fetched text, which seems to have been a single research-report page. This is the same source problem as Uphold, Pragati Path and The Atelier. I haven't changed the prompt for it.
- The rewrite has the same style as the earlier ones: single-spaced lists, "&" in the heading, "Title – Name" Leadership lines, and unattributed impact figures. As before, I used it for content only.

**The operator filled `location` twice: weak, mixed signal.**
- NFI got "New Delhi, Delhi" and Thuvakkam got "Chennai, Tamil Nadu". That is the HQ line without ", India".
- 15 other drafts with an Indian HQ line were left null. Last round none were filled.
- I've kept `location: null`. If more profiles get it filled next round, switch to copying the HQ line in "City, State" form.

**Media: 4 of 27, all YouTube, placed differently from what the note says.**
- PRS, Green Hub, Thuvakkam and Timbaktu got a video.
- Each was put in its own paragraph straight after the opening paragraph, before the HQ line, written as `[**Youtube Video >**](url)`.
- The spelling varied: "Youtube Video>" for Green Hub, "YouTube Video >" for Timbaktu.
- v5's note said `**[Youtube Video](url)**` inside the opening paragraph, so I've corrected the note. The model rule (no media) is unchanged.

**Seen but not acted on:**
- **Excerpt.** Thuvakkam's excerpt lost "founded in Chennai in 2014", leaving a stray comma ("organisation, working…"). Founding years stayed in the excerpts for UWBe, Deepalaya and CSJ, so this is a watch item only.
- **Initiatives.** PRS had 7 bullets, above the limit of 6, and it was accepted. Tata Trusts' 8 were accepted last round. If this happens again, raise the limit to 7.
- **Industry flag.** It fired 5 times with 0 edits, the same as last round. Kept as is.
- **Gaps.** HQ was missing in 7 of 27 drafts, and Leadership in 19 of 27, counting Gubbachi's empty label. The operator added them only in the EHF rewrite. This is still a source problem.

**Worth a look on the live site:**
- **Gubbachi:** the closing paragraph sits under a "Leadership" heading.
- **Basera / Savera:** the typo, the broken first sentence, and the mix of Basera and Savera names.
- **Eastern Himalayan Foundation:** the single-spaced lists may not render as lists.
- **Green Hub:** the link text "Youtube Video>" has no space.
- **Thuvakkam:** the stray comma in the excerpt.

**Unchanged code note:**
- The company form (`public/app.js:459-461`) still only highlights flagged fields and doesn't show the flags banner.
- The banner text (`public/app.js:400`) still says "judgment calls, not direct extractions".

---

## Revised Prompt

# Company Profile Prompt — v6

Supersedes company-prompt.v5. Revised against 27 real aiDraft/published pairs
from aikyamjobs.org (Dec 2026). v5 held: apart from media the operator adds by
hand, 25 of 27 descriptions were published as drafted, and every short field
except `name`, `location` and `excerpt` was published unchanged in all 27. v6
makes two small changes:

- It narrows the "name" review flag again. It fired on 15 of 27 drafts, none of
  those names was edited, and the one name that was edited was not flagged.
- It says plainly that when Leadership has no names, the label goes too. One
  draft put the closing paragraph under an empty Leadership label, and it was
  published that way.

Purpose is unchanged: called programmatically by the job-composer tool, output
split into a metadata block and a single Markdown block for the `description`
field.

Field mapping: Company has one long-form field (`description`) and several
short fields (`website`, `location`, `size`, `industry`, `excerpt`,
`metaTitle`, `metaDescription`). Everything narrative belongs inside the single
`description` Markdown block.

Operator note (not the model's job): media is optional and added by hand, never
more than one item per profile. 20 of 38 profiles got media in the v3 round,
3 of 25 in the v4 round and 4 of 27 in the v5 round. The last two rounds were
all YouTube links. It is either:

- A YouTube link: its own paragraph directly after the opening paragraph and
  before the Headquarters line, written as `[**YouTube Video >**](url)`. In the
  v5 round the spelling varied ("Youtube Video >", "Youtube Video>",
  "YouTube Video >"); pick one.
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
Leadership are often missing and thin drafts get rewritten. Four have been
rewritten so far: Uphold, Pragati Path, The Atelier and Eastern Himalayan
Foundation. Fix it in the fetch code rather than by tightening the prompt.
Meanwhile, when a draft has only an opening paragraph, or opens with only
mission language, paste the About and programme page text instead of the URL.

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
  (b) the name is a bare brand word or phrase with no organisational word in
      it (such as Foundation, Trust, Society, Collective, Centre, Institute,
      Community or Association), and you could not see its registered name;
  (c) the name carries a bracketed country or region, such as "(India)";
  (d) the site is mostly about one named school, home, centre or programme
      whose name differs from the organisation's name, and you had to choose
      between the two.
  Do not flag "name" just because an acronym exists or because you put one in
  parentheses in the opening, because "India" is part of the brand name,
  because you could not see the registered name of an organisation whose name
  already contains an organisational word, or because the registered entity
  has a different name that you have explained in the opening paragraph. Flag
  "industry" only if its work spans unrelated sectors and you had to choose
  which to name, and "size" if estimated. Do not flag a field just because you
  wrote it in your own words, and never flag "location", which is always null.
  An empty list is fine and should be common. Entries must be field names from
  the JSON block below and nothing else — not section names, not prose.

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
the About, Team, Board or Leadership page. If no names can be found, leave out
the whole block, including the **Leadership** label, and go straight to the
closing paragraph. Never write a placeholder.)

A closing paragraph: why someone would want to work there — the nature of the
work, what exposure it gives, who it suits. No heading or lead-in label above
it. It must never sit directly under a **Leadership**, **Impact** or
**Partners** label.]
```
<!-- PROMPT_END -->

## Example of a published company profile for style reference
https://aikyamjobs.org/companies/a-pag-air-pollution-action-group

---

## Changelog vs. company-prompt.v5

- **`reviewFlags`: "name" case (b) narrowed.**
  - "name" was flagged in 15 of 27 drafts and none of those names was edited.
  - v5's case (b) ("you could not find its registered name") applies to almost every draft, because the fetch code removes the footer where that name usually appears. Gubbachi Learning Community, Ashiyana Foundation and The Timbaktu Collective were flagged even though their names already end in an organisational word.
  - (b) now covers only bare brand names with no organisational word. This matches the two past edits it was written for, Muktangan and Drishtee.
  - Added to the "do not flag" list: an acronym you only put in parentheses, and a missing registered name when the name already has an organisational word.
- **`reviewFlags`: new "name" case (d), for a named facility or programme.**
  - The one name edit this round was not flagged. "Savera Homes Trust" became "Basera childern's village", the residential home the trust runs.
  - Green Hub, a Dusty Foot Foundation programme, kept the programme name the draft used.
  - This rests on one edit, so it is a flag, not a naming rule. The `name` rule itself is unchanged.
- **Leadership: an empty block now explicitly drops its label.**
  - Gubbachi's draft wrote `**Leadership**` with no names, then the closing paragraph, and it was published that way.
  - The Leadership instructions now say the label goes too. The closing-paragraph instructions say it must never sit directly under a section label.
- **Operator note: media placement and format corrected.**
  - All 4 videos this round (PRS, Green Hub, Thuvakkam, Timbaktu) were their own paragraph after the opening paragraph, before the HQ line, written `[**Youtube Video >**](url)` with varying spelling.
  - v5's note said `**[Youtube Video](url)**` inside the opening paragraph. The model rule (no media) is unchanged.
- **Source note: fourth thin-draft rewrite added.**
  - Eastern Himalayan Foundation's opening was kept word for word, so v5's opening rule held.
  - All four body sections were missing, and the operator added them from pages the model never saw.
  - The workaround now says to paste programme page text too, not only About.
- **Left unchanged, with reasons:**
  - `location: null` stays. The operator filled it for NFI and Thuvakkam ("City, State", taken from the HQ line), but left it null in 15 other profiles with an Indian HQ line. Revisit if more profiles get it filled.
  - Excerpt founding years stay allowed. Thuvakkam's was cut, but UWBe, Deepalaya and CSJ kept theirs.
  - The Initiatives limit of 6 stays. PRS had 7 bullets, accepted; this is the second over-limit list accepted, after Tata Trusts. Raise the limit if it happens again.
  - No acronym rule for `name`. Across three rounds about 11 long names were kept and 4 were shortened.
  - The `industry` flag rule stays: 5 flags, 0 edits.
  - The EHF rewrite's style (single-spaced lists, "&" heading, "Title – Name" leadership, unattributed figures) was used for content only. 25 of 27 profiles published as drafted kept the current style.
- **Confirmed by these 27 pairs and kept as written:**
  - `website`, `size`, `industry`, `metaTitle` and `metaDescription` (0 edits).
  - The opening-paragraph rule.
  - The HQ line, including the overseas-HQ with India office format (PATH, FHI 360).
  - Partners block (3 used, 3 kept).
  - Flagship paragraphs (7 used, 7 kept).
  - Attributed Impact figures.
  - No placeholders or lead-ins.
  - The two-fence output contract.

---

A few things to know about this run:
- **Nothing was written to disk.** This review is text only, and `prompts/` still ends at `company-prompt.v5.md`.
- **One check was blocked.** I wanted to see whether the operator only recently started filling `location`, but the query on `data/composer.sqlite` needed approval and didn't run. So the `location` call rests only on the 2-of-27 count above.
- **Code notes still hold.** The fetch code still drops nav and footer, and the two `public/app.js` flag issues from last round are unchanged.
