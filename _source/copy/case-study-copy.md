# Case study copy deck

Approved copy for every project, written to match how gabrielvaldivia.com structures its case studies. Approved November 13, 2026 and applied to the site. Edit here first if the copy changes.

## How these are written

Every case study follows the same shape:

- **Tagline:** one line under the title.
- **Facts:** Years, the Company you worked for (and the Client, for agency work), Role and Services.
- **Overview:** what the product is, who it's for, what was wrong, your role, and the real result. Three to five sentences.
- **Sections named after parts of the product,** not process steps. Each says what that part does for the person using it, and one decision you made and why.
- **Images:** under each section, a list of what to show. This is the shot list for the imagery pass later.

Rules kept throughout: no invented numbers, quotes or outcomes; Enroll is a redesign, not a 0-to-1 build; WorkRadar never launched; no claims of managing people; code work is described as directing AI agents. Anything I couldn't confirm is a **(FILL IN: …)** with the question you need to answer.

Featured projects run about 450–650 words, like his main case studies. Smaller projects run 100–250 words.

---

## 1. Enroll App

**Tagline:** Modernizing enrollment for three state marketplaces

**Facts**
- Years: 2020–present
- Company: IdeaCrew
- Role: Design Lead
- Services: Product design, Accessibility, Research, Design system

**Overview**
Enroll App runs the health insurance marketplaces for Washington, DC, Maine and Massachusetts. It's where people apply for coverage, find out what help they qualify for, and pick a plan, and where small businesses set up coverage for their employees. The app was built on Bootstrap 3 with no real mobile support, and an accessibility audit found problems serious enough to stop some people with disabilities from enrolling at all. I was design lead on a $1M+ modernization that moved Maine's version to Bootstrap 4: 685 screens covering the entire application, responsive, designed to meet WCAG 2.1 AA and Section 508, and built on a new Figma design system. It's been live in Maine's Individual Market since November 2024.

For what comes next, I've designed a phone-first version on Vitae, the design system I built, which is likely to launch with DC's migration in 2027. The screens on this page are from that version. The hardest problems usually come from regulation: the rules keep changing, and every extra step can cost someone their coverage.

**Designing for a new federal rule**
A 2025 federal law will require marketplaces to verify people's eligibility before they can get financial help with their premiums. Starting in August 2027, people renewing for 2028 coverage will need to be verified first, and that often means uploading documents and waiting for staff to review them. Every stop is a chance for someone to leave and not come back; the federal government itself expects enrollment to drop by more than 300,000 people a year.

One state has already seen both sides of that trade-off. When people repeatedly reported life changes so they could enroll before anyone checked, the state began reviewing every special enrollment request by hand. That stopped the abuse, but honest applicants now wait longer, so we added an alert telling them their request is being reviewed.

My job was to keep the application as short as possible around that new step. We explored a separate mini-application first, then landed on something simpler: people see last year's answers already filled in for both years and only change what's different. If they need to be verified, they get an email when it's done, and anyone who comes back early sees a screen explaining what they're waiting for and what happens next. The new flow goes live in 2027, so there are no results yet.

**Eligibility results**
When an application is finished, the results screen tells people what they qualify for: whether they can shop for plans, and whether they qualify for tax credits or other financial help. The redesign kept what the screen says and changed how it's organized. The green button is always the most important next step. For most people that's continuing to plans, so it sits directly under the results. When we need documents first, sending them becomes the green button and shopping moves to a secondary one, because the documents are what unlock financial help. Less common actions, like disputing a result, are grouped under Other actions at the bottom of the page: still there and labeled, but out of the way of the path most people take.

*Images:* Results screen on phone and desktop · The next step after results (plan choice or confirmation)

**Accessible by default**
The audit found federal accessibility violations, so patching screens one at a time wasn't going to work. I built WCAG 2.1 AA and Section 508 requirements into the design system's foundations: color, type, components and every interaction state. Focus and error states meet contrast requirements, so any new screen built from the system starts out with accessible color, type and interaction states instead of being fixed later.

The state's IT department checks the live site for accessibility regularly, with tools like ANDI that show what a screen reader actually gets. The color contrast failures in the latest audit were all on the state's public website, which IdeaCrew doesn't maintain. What it found in the app was in the code: error and status messages that appeared on screen but weren't announced to screen readers, and focus that stayed on the button instead of moving to the field with the error. Those got fixed page by page, so the same pattern kept turning up somewhere else. A design system in Figma can't control how a screen gets built, which is a big part of why I built Vitae: the accessible patterns live in the components engineers ship, from alerts that screen readers announce to focus that moves to an error when it blocks the next step.

*Images:* Close-ups of focus, error and disabled field states · Color and type tokens

**Help on every screen**
People applying for coverage are often stressed, short on time or reading in a second language. Every screen carries a help line with a TTY number, so help is never more than a glance away, and the next version adds a language switch for English, Español and Français. An "I don't have an SSN" option keeps people without one from getting stuck at a required field, instead of abandoning the application.

*Images:* Help line, TTY and languages in the footer · The "I don't have an SSN" option

**New employer sign-up**
In DC, small businesses still set up coverage on one long page: their own details, the company's details, office locations and notice preferences, all ending in a red Confirm button. As a concept for the next version, I split it into three short steps, Personal Information, Business Information and Communication, with a progress rail that always shows where you are and what's left, then a Review step to check every answer before the account is confirmed.

Each step asks about one thing. Owners often need to stop and find a document like their FEIN, so Save & Exit lets them leave and pick up where they left off next time they log in. The last screen says plainly what happens next: a confirmation email once the account is confirmed.

*Images:* Personal Information (filled in) · Business Information with office location · Communication preferences · Complete screen · Before and after: the old single page beside the new first step

**Phone first**
About a third of the people using the app in Maine are on a phone. The original app technically worked on one, but screens didn't resize properly, so getting through an application was a struggle. The Bootstrap 4 version fixed that: it's responsive, though it was designed for desktop first. The next version starts at phone width instead: every step is designed for a phone, then expanded for desktop. Fields stack in a single column, the main action stays at the bottom of each step, and nothing needs horizontal scrolling.

*Images:* Four phones: Personal Information, Business Information, Communication, Review

**The flow in motion**
The prototype walks a new employer through every step on a phone. Business Information is the longest step, so it scrolls within the step instead of splitting into extra screens, and the bar under the header fills in as each step is done. The last step, Review, lists every answer with an Edit link for each section, so people can check everything before they confirm.

*Images:* The prototype recording · Link: Open the prototype in Figma

**Rolling it out**
I present designs to the state marketplaces weekly and turn their feedback and policy requirements into product decisions. Enroll doesn't get formal user testing, so changes come from the support tickets the state receives and the errors its staff run into. Alongside Maine's version, there's an unbranded reference version the other states can adopt with their own branding. DC, the platform's largest deployment, is next, with its move to Bootstrap 5 already designed and planned for 2027, and Massachusetts is expected to follow about a year later.



---

## 2. WorkRadar

**Tagline:** Daily check-ins for a safe return to the office

**Facts**
- Years: 2020–2021
- Company: IdeaCrew
- Role: Design Lead
- Services: Product design, Brand, Mobile, Dashboard

**Overview**
WorkRadar was designed to help employers decide when it was safe to bring people back to the office during COVID-19. Employees and guests answered a short daily health check-in, and the person responsible for workplace safety saw check-ins, facility status and staffing on one dashboard. I designed the employee app, the manager dashboard and the brand, from first concept through interactive prototype, in 2020–2021. It reached evaluation with a regional bank, then was shelved as restrictions eased.

**Daily check-in**
Every morning, employees answer two questions before coming in: have they been in close contact with someone with COVID-19 since their last screening, and do they have any of the listed symptoms. The questions are plain yes-or-no, based on CDC attestation guidance, and a summary lets people review and attest before they submit.

Not everyone fits the main path. Guests can screen without an account, and anyone not working that day can say so and pick a reason, so the safety lead isn't left guessing about missing check-ins. I also wrote a user guide for each role, employees, guests and managers, ahead of rollout.

*Images:* Home (last screening and Begin) · Symptoms question · Review and attest · Guest check-in

**Fast or thorough**
I pushed to give each attestation question its own screen. Answering one thing at a time is harder to rush, so employers would get more accurate answers. Management wanted the whole check-in on three screens, so people could get through it quickly on their way into work.

Others at the company cared most about completion rates. My case was that completion wasn't really at risk: the check-in was required to come in to work, so anyone who wanted to work would finish it. What could suffer was accuracy, and accurate answers were the whole point, since they were the basis for safety decisions. I'd take a slightly longer form over a less reliable one. It wasn't my call, and the three-screen version is what we built, shown here from sign-in to Good to Go.

*Images:* Check-in prototype recording

**A result you can't misread**
A check-in is only useful if the answer is obvious from across a lobby. Good to Go fills the screen in green with a checkmark and a QR code to show at the door. Do Not Enter fills it in red with an X, then turns to what to do next: CDC resources and a self-isolation date worked out for them.

*Images:* Good to Go and Do Not Enter side by side

**Management dashboard**
The safety lead needed to know at a glance whether anything needed attention and whether each facility could stay open. The Overview leads with alerts ranked by severity, then four cards: attestation, facility status, employees by status and employees out. Each shows today's counts and a three-week trend projected a week ahead, against the closure threshold.

The trend looks one week ahead because that's as far as the public COVID data could predict reliably. Alerts are ranked by severity because closing a branch, even for a day, meant real lost revenue, so the first thing a safety lead needed to know was whether any location was at risk.

A check-in asks about someone's health, so the plan was to keep access narrow: only the safety lead would see individual answers, and branches would simply be told when someone couldn't come in that day, likely automatically. A branch manager might see who was cleared to work, but not why someone wasn't. We hadn't finalized permissions before the project was shelved.

*Images:* The Overview (alerts and four status cards) in a browser frame

**On the go**
Safety leads aren't always at a desk, so the same Overview works on a phone: alerts come first, and each card collapses to its status bar, with counts and trends a tap away.

*Images:* Phone overview

**A brand for an anxious moment**
WorkRadar needed to feel calm and trustworthy at a time of real public anxiety. I created the name, logo, color palette and visual language from scratch, outside IdeaCrew's existing design system. The chevron in the wordmark points inward: a return to the workplace, to normalcy, to each other. OK Green and Stop Red carry the two results, so the brand and the product speak the same language.

*Images:* Brand board

**What we tested**
Before the bank evaluation, our team ran test check-ins on each other to get real data into the system. Nobody struggled with the check-in, though five people who built it is a friendly sample. The bigger lesson was on the other side: the dashboard didn't yet bring the most important information up front.

**Looking back**
WorkRadar was a fun change from the health insurance work I usually do. It lasted only a few months, and we made good progress. Banks were interested, but as COVID eased they were cautious about buying, and talks with a company that wanted to buy the product and resell it never turned into a deal. I sometimes wonder how it would have gone if we could have built and shipped it faster with the AI tools I use today.

---

## 3. Vitae

**Tagline:** One design system for three state brands

**Facts**
- Years: 2026–present
- Company: IdeaCrew
- Role: Design Lead
- Services: Product design, AI-assisted building, Accessibility

**Overview**
Vitae is the design system built to let IdeaCrew's Enroll platform serve three state brands, DC, Maine and Massachusetts, from one codebase. One token set switches between the brands in light and dark mode, and every change is checked for accessibility before it reaches a state's marketplace. I designed the system and built it by directing an AI coding agent: I made the design decisions and reviewed every result, and the agent wrote the code. The name comes from vitae, Latin for life, which felt right for a design system at a healthcare technology company.

**One system, three brands**
Each state has its own brand, but they all run the same product. Maintaining three sets of components would mean every fix happening three times, and the states slowly drifting apart. Instead, the brands differ only in their tokens for color, type and spacing. A fix made once shows up in every market, in light and dark mode. Today that's 37 components driven by 879 design tokens, serving three state brands and an unbranded Enroll reference brand, each in light and dark mode. I'd built the system it replaced, by hand, in 2021. That version copied every component for each brand: its Button set alone held 1,025 variants, 205 for each of five brand versions. In Vitae, buttons have 60 variants that every brand shares through variable modes. Across the UI components, hard-coded colors went from 187 to zero, and components with a built-in focus state from 4 to 22. Because everything runs on tokens, I can design a screen once for one state and switch it to another state's brand in a click or two.

*Images:* One component in each brand, light and dark (a 3×2 grid) · Semantic color roles side by side · Client settings side by side

**From Figma to production**
The system runs in one line from Figma to Storybook to the HTML and CSS engineers ship. I directed the agent to build that pipeline and the components in it. My job was the part that needs a designer: deciding what each component should do, writing the rules and reviewing every result against the Figma source before it shipped.

*Images:* A Figma component beside its Storybook page

**Accessibility on every change**
WCAG 2.1 AA checks and visual-regression tests run automatically in CI. Every change runs 1,648 contrast checks: 206 color pairings in all eight brand and mode combinations, at 4.5:1 for text and 3:1 for focus rings, borders and icons. Each of the 111 Storybook stories is also compared against approved screenshots. If a change breaks contrast, focus states or layout in any brand, it's caught before it reaches a state. That turns accessibility from a review step into something the system enforces on its own. Some problems aren't visual, so they're handled inside the components themselves. Error alerts interrupt a screen reader right away, while info, success and warning messages wait for a pause, and loading spinners, search result counts and upload progress announce themselves too. When an error blocks the next step, Vitae's guidance is to move focus to the alert, as the log-in pattern does. Both answer findings that kept coming back in the state's accessibility audits of the live site.

*Images:* A CI run with checks passing · A visual-regression diff catching a change

**Directing the agent**
The agent was fast, but it filled gaps with assumptions instead of checking the source. It told me our buttons had 4px and 8px corners; production used 6px, and I had just moved them to pills. It turned a guideline, aim for one call to action per page, into an automated check that failed pages that genuinely needed two. The instruction I gave most often became: look first. Check the production code, the Figma file or Lookbook before deciding how Enroll looks or behaves.

My judgment mattered most where a check can't decide. In dark mode, the agent's blue turned the buttons almost gray. Of the options, I chose #24487A because it held up in a group of buttons, even though another looked better on its own. I kept bright green for call-to-action buttons only, and rather than add a border to make it work, we found the closest green to the logo that passes contrast with white text: #00884D.

**What's next**
Vitae now lives in IdeaCrew's own repository, where it will be the foundation for every Enroll market. I'll own the system: any proposed change goes through IdeaCrew's architecture review board and me, so nothing reaches a state without a design review. So far, only our lead developer has seen it. I'm presenting it to the review board in early 2027, which is where the first real feedback from engineers will come from. The goal is to go live in 2027.

---

## 4. RegSearch

**Tagline:** Federal procurement regulations, actually searchable

**Facts**
- Years: 2016
- Company: Distributed Solutions, Inc.
- Role: Designer
- Services: Product design, UI design, Brand

**Overview**
RegSearch is a research tool for federal procurement regulations, used by people who spend their day inside hundred-page documents. It was a legacy app that only ran in Internet Explorer 7. I redesigned it into a responsive product, growing the reading pane from about a quarter of the screen to three quarters and adding search within search, document sets and sharing. It was built at Distributed Solutions with a team of five over eight months, and replaced the legacy tool across the client's organization.

**Designed for reading**
The old screen gave the document only a quarter of the space, squeezed under a checklist of documents and beside a list of sections. The redesign gives the document three quarters of the screen and moves everything else to the edges. Search hits use high-contrast highlights instead of red text buried in a block of black, so you can scan a long regulation for every match at a glance.

*Images:* Before and after: the search results screen

**Finding the right document**
Picking which documents to search used to mean working through a dense table of checkboxes. The new document browser is a clean list with currency and dates, a search field and favorites, so people can get back to the regulations they use most without hunting for them.

*Images:* Before and after: document selection

**Two kinds of research**
Researchers dig deep into one topic across many documents. Case workers cross-check a specific rule under time pressure. Both used to copy text out or print whole documents to do their jobs. Search within search, document type filters, bookmarks, PDF export and shareable document sets now handle that work inside the tool.

*Images:* Task paths through the old tool, all ending in a printout

**Comparing versions**
Regulations change, and researchers often need to know exactly what changed between two versions of a document. I designed a compare view: pick any two dated versions from a document's history, then read them side by side with the differences highlighted.

*Images:* Version history with two dates selected · The two versions side by side, differences highlighted

**Sign-in**
The old sign-in page was a small form surrounded by blocks of text on a yellow background. The new one asks only for what's needed, in a single centered card.

*Images:* Before and after: sign-in

**Brand**
I also designed a new RegSearch logo, repositioning the product as a modern research tool rather than a legacy government utility. The mark set the color palette and icon language for the interface.

*Images:* The RegSearch wordmark

---

## 5. CDC Heuristic Evaluation

**Tagline:** A usability review of three cdc.gov sites

**Facts**
- Years: 2020
- Company: Viscid
- Client: Centers for Disease Control and Prevention
- Role: Product & UX Designer (contract)
- Services: Heuristic evaluation, Information architecture, Visual review

**Overview**
In May 2020 I ran a two-week heuristic evaluation of three CDC websites (the Public Health Professionals Gateway, the Public Health Associate Program and the Public Health Law Professionals site), working with the agency Viscid. The sites run on CDC's sitewide content management design system, so problems found here were likely repeated across cdc.gov. I rated every issue by severity, so CDC's team could fix the worst first.

**How I evaluated**
I reviewed each page against eight heuristics: consistency, standardization, cognitive load, navigational effort, aesthetic integrity, information architecture, recognition and linguistic clarity. Each finding was rated low, moderate or high priority by how much it got in the way of the people using the sites, not how hard it would be to fix. The report covered 32 findings: 5 that applied across all three sites and 27 on specific pages.

*Images:* One page from the report (PLAW Evaluation #1)

**High priority: pages too dense to scan**
Long pages packed sections tightly together, with little space between a heading and the content around it, so it was hard to tell where one topic ended and the next began. Splitting long pages and adding space between headings and content would let people find what they came for faster.

*Images:* Annotated long pages

**High priority: the most-visited content was hardest to reach**
On the Public Health Law site, vaccination information was the most visited content, yet the landing page had no direct link to it. A carousel and general modules took the space instead. I recommended putting the most-visited pages on the landing page, and moving the newsletter sign-up into the navigation as a simple form.

*Images:* The Public Health Law landing page with callouts

**Moderate priority: heavy modules**
On the About page, the office directory's heavy styling competed with the content it was meant to support, and numbers set as images would be hard to update.

*Images:* Annotated About page


**Outcome**
I wasn't involved in implementation, so I can't say which recommendations CDC adopted. The full evaluation is available on request.

A heuristic evaluation is an expert review without users. The next step would be short usability tests on the three landing pages, plus a look at analytics and site search, to confirm the high-priority findings and catch what an expert review misses.


---

## 6. TakeCare

**Tagline:** A wellness brand for Marriott's global workforce

**Facts**
- Years: 2019
- Company: Perphic
- Client: Marriott International
- Role: Product & UX Designer (contract)
- Services: Brand identity, Art direction, Brand system

**Overview**
TakeCare is Marriott International's employee health and wellness brand, and engagement was slipping as its workforce grew younger and more global. Working with the agency Perphic, I led most of the design work on a full rebrand: logo, visual identity, photography direction and a brand system for every program under it. Marriott then brought the team back for more internal branding work.

**The mark**
The old logo, a green and blue starburst with the tagline "Go.Be.Happy.", read as corporate. The new identity trades that for a lifestyle brand's warmth, putting the weight on "Care." Its three dots stand for TakeCare's three pillars, Me, You+Me and We, and read as an ellipsis: more to come. Lockups work on their own and alongside the Marriott International wordmark, horizontally and stacked.

*Images:* Before and after · Lockups, including co-branded with Marriott

**Color and type**
A deep violet leads the palette, chosen for optimism and forward momentum, with yellow, magenta and teal for range and charcoal for text. Gotham carries the type, from light headlines to bold callouts.

*Images:* Palette · Type specimen

**One system, many programs**
TakeCare isn't one campaign; it's an umbrella over many programs. The system extends to two tiers of sub-brands: Hero Programs that run year after year, like Triathlon and Living Our Core Values, and Regular Programs for recurring events, like Unplugged. Each inherits TakeCare's language while keeping its own identity, so a new program can launch without a new brand.

*Images:* Program framework

**Imagery**
Photography mixes stock and associate images to reflect Marriott's global workforce, art-directed to stay warm and uncluttered.

*Images:* Four photos from the image library: bartender, wok chef, hotel associate, three colleagues

**Brand book and templates**
A brand book, digital templates, an icon set and a curated image library let Marriott's teams make new materials without starting from scratch.

*Images:* Two brand book spreads · Icon set

---

## 7. Major CRE Firm

**Tagline:** Folding debt transactions into an enterprise CRM

**Facts**
- Years: 2019–2020
- Company: Main Digital
- Client: A major commercial real estate firm (confidential)
- Role: Product & UX Designer (contract)
- Services: Research, Workflow mapping, Interaction design

**Overview**
A major commercial real estate firm had just acquired a company that specialized in debt transactions, and needed that business's workflow inside its custom CRM, which was never built for it. Over five months with the consultancy Main Digital, I learned the debt process through interviews with stakeholders and the development team, then turned it into interactive wireframes and a prioritized backlog the team could build from.

**Learning a process nobody knew**
No one on the platform side had worked with debt transactions before, so the first job was understanding them. I interviewed the acquired company's stakeholders about how deals actually move, and the existing development team about what the CRM could already do. Every requirement went into one working document, so the business and the developers were reading from the same list.

*Images:* Requirements document

**Wireframes tied to the backlog**
I designed interactive wireframes inside the client's existing design system, and tagged every part of each screen with the backlog item that would build it. A developer could start from any requirement and find exactly where it lived in the design, and a stakeholder could see what each backlog item actually meant on screen.

*Images:* Tagged wireframe · Six debt-transaction screens

**Beyond the scope**
An experience audit of the existing CRM turned up usability problems outside the acquisition work. Those went into the backlog too, giving the client a roadmap for improvements beyond the immediate project.

**Outcome**
The client came away with a clear integration plan: a prioritized backlog backed by interactive wireframes, ready for development to build the debt workflow into the existing CRM.

*Images:* The debt home screen

---

## 8. IdeaCrew Rebrand

**Tagline:** Evolving the mark into a brand system

**Facts**
- Years: 2026
- Company: IdeaCrew
- Role: Design Lead
- Services: Brand identity, Visual system, Templates

**Overview**
In 2026 I led IdeaCrew's rebrand, from first concepts through launch. The company had grown, was rethinking how it positions itself, and had never had formal brand guidelines. The result is an evolved mark and a system around it: colors, type, patterns, document and slide templates, and a Claude skill that keeps AI-written documents on brand.

**Research**
I started by mapping themes the brand could draw on: light, development and technology, the ampersand, Washington, DC, the letters IC, and health care. Boards of reference marks showed how crowded the lightbulb space is, and which ideas felt like IdeaCrew rather than everyone else.

*Images:* Theme photos · Reference board

**Exploration**
Shape and font pairing ran through lightning bolts, brackets, interlocking letters and dozens of lightbulbs, each tested against different wordmarks. The strongest directions moved on to color themes, lockups and mockups on shirts, letterhead and mugs.

*Images:* Interlocking I and C marks · Bolts and brackets · Modern bulbs · Color lockups · My four favorite directions

**The decision**
Leadership's feedback was clear: keep the lightbulb. So the new mark is an evolution, not a revolution. The incandescent bulb, old technology, became a simpler modern outline, and the ampersand inside it became a plus that reads as both “and” and health care. Colors were darkened for higher contrast.

*Images:* Before and after · The mark on light and dark backgrounds

**The system**
Midnight Navy and Royal Blue carry the brand equally, with Deep Plum and Sky as accents in a 40/40/10/10 split. IBM Plex Serif Medium is the default typeface across nearly all marketing material. A family of patterns built from the plus gives documents and slides depth without competing with the content.

*Images:* Palette · Type specimen · A brand pattern

**In use**
The brand launched across marketing documents, document and slide templates, and a Claude skill, so documents written with AI come out on brand without anyone policing them.

*Images:* Marketing document spreads · T-shirt and mug

---

## 9. CrossFit Metropolis

**Tagline:** A simpler gym site for members and newcomers

**Facts**
- Years: 2018
- Client: CrossFit Metropolis, New York
- Company: Freelance
- Role: Designer
- Services: Web design, Content strategy, Art direction

**Overview**
In 2018 I redesigned the website for CrossFit Metropolis, a gym in New York City, working directly with its owners. The old site buried what people came for under a long, text-heavy homepage. I cut it down to the workout of the day, a short answer to "what is CrossFit?" and a simpler path to sign up, and built the look around professional photography.

**One homepage for two audiences**
Members check the site every day for the workout of the day; newcomers want to know what CrossFit is and how to start. I talked with the owners, took a class myself and moved the most-used content into the hero and just below the fold. Old workouts went to an archive and low-traffic links moved to the footer.

*Images:* Before and after homepage · Desktop and phone

**Photography that sells the feeling**
Text alone couldn't carry the gym's culture, so the design leans on professional photography built around four themes: fitter New Yorkers, a program that works for me, a community a traditional gym doesn't offer, and health and happiness through fitness. The photography carried over into the gym's later marketing campaigns.

Members said the new homepage felt cleaner and made it easier to find what they needed, though some longtime members needed time to adjust to the change.

*Images:* Four photos from the shoot, one per theme

---

## 10. Extras

**Tagline:** Logos, print and other side work

**Overview**
Identity and print work for small businesses, nonprofits, events and friends, plus a few industrial design concepts.

**Logos**
Marks for local businesses, a biotech company, sports teams and events, plus the concepts I explored for IdeaCrew.

**Print**
Posters, save-the-dates and event pieces, from a hand-drawn chalkboard wreath to a Barcelona Pavilion exhibit poster.

**Other**
Packaging and product sketches, including soccer boot concepts I drew while applying for industrial design internships, to show I could draw.

---

## 11. SNOWATCH

**Tagline:** A ski watch that fits over your jacket

**Facts**
- Years: 2011
- Context: Industrial design concept
- Role: Designer

**Overview**
Checking the time on the mountain means pulling off a glove and digging under a sleeve. SNOWATCH is a waterproof sleeve that wraps over a ski jacket instead of sitting under it.

**Built for gloves and goggles**
A flexible e-ink display stays readable through goggles, and buttons sized for thick gloves mean you never have to take them off. A built-in RECCO reflector helps rescuers find you if something goes wrong.

*Images:* SNOWATCH on a jacket sleeve · Rendering with callouts

---

## 12. ERGO

**Tagline:** A running watch you can read mid-stride

**Facts**
- Years: 2011
- Context: Industrial design concept
- Role: Designer

**Overview**
To read a standard sports watch, runners twist their wrist and break stride. ERGO moves the face to the side of the wrist and tilts it toward the eyes.

**Reading on the run**
With the face where the eyes already are, the time reads at a glance with the arm in its natural running position. The buttons sit where the other hand can press them without strain.

*Images:* Prototype on the wrist · Diagram: twisting versus natural arm position

---

## 13. London

**Tagline:** A drinking fountain built for refilling bottles

**Facts**
- Years: 2010
- Context: Industrial design, James Madison University
- Role: Designer

**Overview**
Most drinking fountains make refilling a reusable bottle slow and awkward: you tilt the bottle, it never fills and the stream is weak. LONDON is a concept fountain designed for refilling a bottle as well as taking a drink.

**From observation to form**
Most drinking fountains I saw in parks had no real way to refill a bottle. Parks would be a better experience if more fountains let people refill a reusable bottle as easily as they take a drink. The sketches worked toward a single fountain that does both, with a curved hood and room underneath for a bottle.

*Images:* Photos of people at fountains · Sketches · Final renderings

---

## 14. BEN

**Tagline:** A De Stijl bench, from idea to build

**Facts**
- Years: 2010
- Context: Industrial design, James Madison University
- Role: Designer and builder

**Overview**
BEN is a bench I designed and built in a week at the end of college, after years of thinking about it. It borrows the relaxed angles of an Adirondack chair and the reduced, floating forms of the Dutch De Stijl movement, sized for my 6'2" frame.

**Adirondack comfort, De Stijl form**
A beach-vacation Adirondack chair started the idea; a college studio on the Netherlands gave it a style. De Stijl stripped form down to essentials and let parts appear to float. An outer frame steadies the bench, physically and visually, while the seat floats inside it.

*Images:* The bench in use · De Stijl inspiration · Sketches and studies · The outline turned into a logo

---

## 15. Shaftland (approved Dec 19, live)

**Tagline:** A driver shaft fitting that's honest about what it knows

**Facts**
- Years: 2026
- Company: Personal project
- Role: Product designer
- Services: Product design, Research, Data, AI prototyping

**Overview**
Shaftland is a concept for comparing driver shafts across every brand, not just the ones a shop happens to carry. I've been through fittings where the fitter had three shafts to try, and read about others I never got to hit, because each store stocks different brands. There's also no shared standard for flex or stiffness, so comparing shafts across brands is apples to oranges, and brand-run online fitters only recommend their own shafts. It was also a chance to do more expressive visual design than healthcare work usually allows. Shaftland compares 606 shaft models from ten brands, using measured stiffness for the shafts that have it, and scores how well each fits the way you swing. I designed it end to end, from the research and scoring method to the design system and graphics, and directed AI tools to build a working prototype. It's a concept with sample fitting data, not a product for sale.

**What's already out there**
Before designing anything, I went through a dozen fitting tools and guides. Brand-run online fitters ask a few questions and recommend only their own shafts. The tools with real measured data, like S3's Shaft Explorer and Wishon's Shaft Selector, are built for professional fitters. The classic fitting interview, from swing speed and tempo to the miss you fight, still ends where the GolfWorks primer does: data eliminates, feel decides. Nothing for golfers combined an interview, launch monitor data, swing video, their current shaft as the baseline and measured data across brands, with an honest read on how accurate the result is.
That became the flow: your current driver, a short interview, an optional step to add data or video, then results and a side-by-side comparison. The scoring leans on published work: Golf Shaft Reviews' measurements, Tom Wishon on how the transition loads a shaft, and John Novosel's Tour Tempo on timing.

**Four levels of accuracy**
What a fitting can know depends on what you give it, so Shaftland says how much it knows. A short interview gives a first read (Basic). Launch monitor data adds measured speed, launch and spin (Good). Swing video shows how you load the shaft at transition, which matters most for fit (Better). Both together give the most complete picture (Best). Scores at the lower levels are shown as ranges, like ~92 (86–98), and anything the current level can't see says so instead of guessing.

*Images:* Home page hero · Accuracy screen with the four levels

**Your current shaft is the baseline**
Every result is compared with the shaft you swing now, at your driver's length, tip trim and head weight, because the same shaft plays stiffer or softer depending on how it's built. The example golfer swings 112 mph with a quick transition, fights a hook, and plays a Regular-flex 56-gram shaft. Next to it, the top fits are about 30% stiffer and twist about half as much, and the compare page shows that difference instead of just saying it.

*Images:* "What shaft are you swinging now?" · Compare page: specs table and torque chart

**ShaftScore**
Each shaft gets one score out of 100 for how well it fits the swing: stiffness profile against how you load it, weight, launch and spin, and stability. Price never changes the score. Preferences, like a weight you like, can reorder the list, and filters, like a budget or what your local shop carries, hide shafts, but neither changes a score. You can also sort by price, which only changes the order. Shafts within three points are called a tie, because at that point feel should decide, not a number.

*Images:* Fit cards with scores and ranges · ShaftScore breakdown

**Measured, not labeled**
Makers publish weight, torque and a flex label, but not a stiffness profile you can compare across brands. Golf Shaft Reviews measures shafts the same way for every brand, so the example's top fits and current shaft use its measured stiffness and torque curves, credited wherever they appear. Measuring mattered: for most shafts the published torque matched within about 0.1°, but the Project X shafts measured 0.6° to 1° higher than listed. Shafts without measurements are scored from published specs with wider ranges, and a measured shaft wins any close call.

*Images:* Fit card bend charts (where each shaft is stiffer or softer) · Stiffness by zone and bend profile

**Where you hit it**
Shaftland asks where you hit it on the face, picking every zone that applies on the driver face itself, and reads smash factor when a launch monitor provides it. Strike pattern is part of the fit, not a footnote: a shaft's weight, length and balance change how consistently you find the center, and off-center strikes change spin and curve. Very inconsistent contact widens the score ranges instead of hiding behind a single number. Shaftland also asks for the adapter setting, since a closed or upright setting can cause the same hook a shaft gets blamed for.

*Images:* Live drawing: the tappable strike face with its 3×3 buttons (pick as many zones as apply) · Screenshot of the same question on a phone

**What I got wrong first**
Some of the best decisions came from getting something wrong first.
- **Tempo isn't force.** I first treated tempo as how hard you swing. It's timing: Tour Tempo measures it in video frames, about 3 to 1 for good players. What loads the shaft is the transition, so that became its own question.
- **A shaft does change where you hit it.** An early version told golfers a new shaft wouldn't fix their strike. Weight, length and balance all move it, so strike became part of the fit.
- **No false winners.** Ranking a 92 above a 91 implied precision the data doesn't have, so shafts within three points are shown as a tie.
- **Ask, but don't sort people.** Age, gender and handicap only help set a starting estimate when speed isn't known. Age and gender never pick a flex: a Senior or Ladies flex only comes up when the swing data points there.

**Accessible from the start**
Accessibility shapes all my other work, so it was built in from the start rather than checked at the end. The driver face you tap has the same nine zones as buttons beside it, so it works with a keyboard and screen readers. Touch targets are at least 44 pixels, and required fields are marked with an asterisk and announced as required. Charts never rely on color alone: each shaft has its own marker shape, and your current shaft is a dashed line. The drawings show a still frame when reduced motion is turned on. On phones, the wide specs table becomes one card per shaft, and the strike face grows to fill the screen.

**One animated hero, then line drawings**
The look is a dark, gridded interface with one blue, inspired by Pinecone's site. The home page hero is drawn live in ASCII characters: a shaft assembling from bits, scanned from tip to butt with its measured stiffness. Every other illustration is a one-color line drawing with mono labels, in the spirit of Making Software: ball flights, a driver face you tap to mark your strikes, and a club bending more for an aggressive transition than a smooth one. I tried ASCII for those too, and it didn't hold up at small sizes, so the characters stayed where they had room to work. The graphics are code, so they loop, fill any screen and stay sharp, and each shows what that screen is asking about.

*Images:* Hero animation (video) · Live drawing: the five miss tiles and the large flight view · Live drawing: the three transition tiles, with a Replay button

**Building it with AI**
I don't hand-code, so I built the prototype by directing AI tools. Figma Make built the app. Claude did the research legwork, compiled the shaft catalog and the measured-data files, and drew the ASCII hero and the line drawings as code. My job was the decisions: what to ask, how to score, what to show and what to leave out.

The work ran in review rounds. Each round, every screen was checked at desktop and phone widths, and I turned what we found into the next set of numbered fixes, 87 in all. The biggest lesson was how to talk to the tool: Make followed short, literal instructions far better than a long design document, so the dark restyle only took once it arrived as a stylesheet and a few small steps. Make also runs on credits, so the graphics became one shared file that a single fix could swap in, and the finished code was exported to a private repository, where changes no longer cost credits.

*Images:* Before and after of the same screen (early light version vs. the final dark one)

**What's next**
Shaftland hasn't been tested with golfers yet. The first round would check whether golfers understand score ranges and ties, and whether the interview really takes about three minutes. After that: more measured shafts, since seven is a small set, and accounts, so golfers can save a fitting and add launch data or video later. If a store is ever added, it brings the same pressure Shaftland exists to avoid, selling what's in stock, so the guardrails come first: the ranking never sees prices, margins or stock, and results stay free and complete without buying anything.

**Decisions and open items**
- Approved Dec 19: page live at /portfolio/shaftland/, linked from the Work page, status "Concept · sample data", no prototype link.
- Decided Dec 18: keep the four new sections (What's already out there, What I got wrong first, Accessible from the start, What's next) and the live strike and transition drawings.
- Decided Dec 17: images only for now, no link to the prototype until it has its own subdomain and concept labeling.
- Decided Dec 17: credit "Golf Shaft Reviews" only, with a link, no personal name.
- Dec 18: process section drafted (87 fixes, short literal instructions, Make credits, code export). Credit numbers dropped (Dec 18).
- Dec 18: case study refreshed from the latest Make build (Fixes 47–78): new screenshots and hero video, a line about sorting by price. A "Your data stays with you" section was drafted and cut (Dec 18). Later: user accounts to save fitting results.
- Dec 18: two figures are live drawings (same code as the prototype) instead of screenshots: the strike face, the miss tiles, the tempo tiles (in What I got wrong first) and the transition tiles. They need shaftland-lines.js, shaftland-live.js and the live CSS when the page goes into the repo.
- Decided Dec 17: the overview includes "It was also a chance to do more expressive visual design than healthcare work usually allows."
