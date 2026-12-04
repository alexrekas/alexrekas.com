# Prompt: turn my portfolio shot list into a task list

> Paste everything below into a new Claude chat. Attach **shot-list-preview.pdf** (same folder) so Claude can see the current images.

---

I'm Alex Rekas, a product designer rebuilding my portfolio site, alexrekas.com. The site is built and the copy is final. What's left is imagery. Below is an inventory of every image slot that needs work from me, with exactly what each image should show, the size to export and the filename to send it as. The attached PDF shows each of these slots with the image that's there now (or an empty placeholder), in the same order.

**Please turn this into a practical task list I can work through**, in this shape:

1. **Group tasks into work sessions by tool**, not by page, so I do all the similar work at once. Likely sessions:
   - **Figma and app exports:** raw screens and crops from my files (fastest, and several later tasks depend on them).
   - **Device renders:** laptops and phones at an angle, using one tool and one saved preset for all of them (Rotato or Shots.so).
   - **AI context photos plus compositing:** generate a scene with a blank screen, then place my real screenshot onto the screen in Photoshop or Figma.
   - **Upscaling and re-exports:** older images that are the right content but too small.
   - **Digging through archives:** things I may or may not still have.
2. **Order by dependency.** For example, the WorkRadar OK to Enter and STOP screens are used on the case study page and the Work tile, so export them first. The same goes for the upscaled RegSearch screen, which the Work tile and hero both need.
3. **Within that, order by priority:** Priority 1 is the four featured projects (Enroll App, WorkRadar, RegSearch and CDC), the four homepage cards and the Work page tiles. Priority 2 is Vitae 27, TakeCare, the CRE project, IdeaCrew Rebrand and CrossFit. Priority 3 is older work.
4. **Each task is a checkbox** with: what to make (specific enough that I don't have to come back and ask), the source (which file, app or screen), the export size, the filename to send it as, and a rough time estimate.
5. **End with a "send to Claude" checklist:** every filename, so I can tick them off as I hand files over. My site Claude will place them, frame them and check them.
6. **Flag anything that needs a decision or permission** before I spend time on it. For example: client-owned photos, screenshots of an employer's CI, or a slot to remove if I can't find the material.

Keep it in plain language. Don't add new image ideas or new slots; work only from this list. If something in the list is ambiguous, say so in a short "questions" section at the top rather than guessing.

## How the site's images work

- The site is dark. Its tile color is **#1E2024**, and the page background is #0F1012.
- **Case study screens are exported raw:** just the UI, with no device, frame or background. The site draws the browser or phone frame and the tile around them, so everything matches. Don't bake in frames, shadows or colored canvases.
- **Device renders** (Work tiles and some heroes) use one device set: iPhone 16 Pro in Black Titanium, and MacBook Pro 14" in Space Black. Single device: three-quarter view, turned about 20° and tilted about 8°. Phone pairs: front-facing, slightly overlapping. Laptop plus phone: laptop behind at an angle, phone in front overlapping its corner. Soft light from the top left, a subtle rim light so dark devices separate from the dark background, and a soft contact shadow. The device fills 70–80% of the frame. Render on #1E2024 or as a transparent PNG. Save the angle and lighting as a preset so every render matches.
- **Homepage cards** are wide 3:2 photos (2400 × 1600). The project name, tagline and tags overlay the bottom-left third on a dark shade, so keep that area calm.
- **AI can't render my actual UI convincingly.** For context photos, generate the scene with a plain white screen, then place the real screenshot onto it (perspective warp, slight glare, match the room's brightness).
- **Sharpness rule:** every image must be at least twice as wide as it appears on a 1440 px screen. Raw desktop screens: about 2880 px wide. Raw phone screens: 780 × 1688.
- Use realistic but fake data, with one sample person per project (Enroll uses "Chris Smith").

## Rules that can't be broken

- The commercial real estate client stays unnamed: no client logo or name anywhere, including inside screenshots.
- WorkRadar never launched. Its photo is illustrative, so keep it ordinary, with no real company branding.
- The CDC homepage photo shows my evaluation work, not CDC branding: no seals or logos.
- No readable fake text in AI photos (papers, screens, signs).
- Client-owned material (Marriott photos, IdeaCrew CI screenshots) needs permission before it goes on a public site.

## Homepage photos

All four homepage cards are done (Enroll App renders, and photos for WorkRadar, RegSearch and CDC), so no AI photo prompts are needed.

## The inventory

Status key: **Review** = made before the Vitae 27 progress-step update, re-export with the new step indicator; **Add** = empty slot; **Replace** = the current image is the wrong kind, make something new; **Sharper copy** = the right image, export it again bigger. Slots marked "Staged", "Done", "Keep" or "Claude does it" (re-crops my site Claude will handle) are left out of both this list and the PDF.


### Homepage featured work (Priority 1)

- [ ] **Review · Homepage card: Enroll App**
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Done: your MacBook and iPhone renders from Shots.so, composited on the site's dark tile color. Optional at the end: 2x exports of both renders for extra sharpness.
  - Now: `enroll-home-mockup.png`, 2400 × 1600 px, shown 588 px wide

### Work page tiles (Priority 1)

- [ ] **Review · Work tile: Enroll App**
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Done: your MacBook and iPhone renders from Shots.so, composited on the site's dark tile color. Optional at the end: 2x exports of both renders for extra sharpness.
  - Now: `enroll-tile-mockup.png`, 1600 × 1600 px, shown 373 px wide

### Enroll App (Priority 1)

- [ ] **Review · Hero image (top of the page)**
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Done: your MacBook and iPhone renders from Shots.so, composited on the site's dark tile color. Optional at the end: 2x exports of both renders for extra sharpness. The phone is the most noticeable here, since the hero is full width.
  - Now: `enroll-hero-mockup.png`, 2400 × 1350 px, shown 1200 px wide
- [ ] **Review · New employer sign-up**
  - Caption on the site: “Step one asks only for the account holder's details.”
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Done: your new employer screen in the redesigned style, framed by the site.
  - Now: `enroll-employer-personal.png`, 2000 × 1450 px, shown 452 px wide
- [ ] **Review · New employer sign-up**
  - Caption on the site: “Legal name, FEIN, entity type and office locations get a step of their own.”
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Done: your new employer screen in the redesigned style, framed by the site.
  - Now: `enroll-employer-business.png`, 2000 × 1450 px, shown 452 px wide
- [ ] **Review · New employer sign-up**
  - Caption on the site: “Employers choose electronic, paper or both for official notices.”
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Done: your new employer screen in the redesigned style, framed by the site.
  - Now: `enroll-employer-communication.png`, 2000 × 1450 px, shown 452 px wide
- [ ] **Review · New employer sign-up**
  - Caption on the site: “A clear finish: a confirmation email follows once the account is approved.”
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Done: your new employer screen in the redesigned style, framed by the site.
  - Now: `enroll-employer-complete.png`, 2000 × 1450 px, shown 452 px wide
- [ ] **Review · New employer sign-up**
  - Caption on the site: “One long form became three focused steps.”
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Done: your new employer screen in the redesigned style, framed by the site.
  - Now: `enroll-employer-personal.png`, 2000 × 1450 px, shown 580 px wide
- [ ] **Review · Phone first**
  - Caption on the site: “The same three steps, designed for phone first.”
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Done: your new mobile employer screens in phone frames.
  - Now: `enroll-employer-mobile-steps.png`, 2400 × 1532 px, shown 1200 px wide
- [ ] **Review · Phone first**
  - Caption on the site: “The full mobile flow, start to finish.”
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Done: all four mobile screens at full length, side by side.
  - Now: `enroll-employer-mobile-flow.png`, 2400 × 1322 px, shown 1200 px wide
- [ ] **Review · Eligibility results**
  - Caption on the site: “Results first, in plain language.”
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Ready and saved, goes live with the next scheduled push (8:59 am or 6:31 pm Eastern). Your Eligibility Results screen (financial assistance version) in a phone frame.
  - Now: `enroll-eligibility-phone.png`, 1450 × 2005 px, shown 580 px wide
- [ ] **Review · Eligibility results**
  - Caption on the site: “One clear next step.”
  - What to make: Review: the progress steps were updated in Vitae 27 after this was made. Re-export it with the new step indicator. Ready and saved, goes live with the next scheduled push (8:59 am or 6:31 pm Eastern). Your household step (the screen after Continue to Shop for Plans) in a phone frame.
  - Now: `enroll-household-phone.png`, 1450 × 2005 px, shown 580 px wide
- [ ] **Add · Rolling it out**
  - Caption on the site: “The new employer flow, from the interactive prototype.”
  - What to make: A screen recording of the new employer prototype in Figma, from Personal Information through Complete, at a steady pace with no cursor wandering.
  - Now: empty placeholder
  - Send as: `enroll-flow.mp4 + enroll-flow-poster.png`
  - Size: MP4 (H.264), 1920 × 1080 or larger, muted, 20–30 seconds, under 5 MB, plus a PNG of the first frame.

### WorkRadar (Priority 1)

- [ ] **Replace · Hero image (top of the page)**
  - What to make: A device render: the management dashboard on a MacBook at an angle, with the phone overview on an iPhone in front. Today's hero is a flat composite with margins baked in.
  - Now: `workradar-00-hero-v2.png`, 2008 × 1189 px, shown 1200 px wide
  - Send as: `workradar-hero.png`
  - Size: 16:9, 2400 × 1350, on #1E2024 or transparent.
- [ ] **Add · A brand for an anxious moment**
  - Caption on the site: “The employee check-in, from the interactive prototype.”
  - What to make: A recording of the employee check-in prototype at phone size: Home, the two questions, the summary, then the OK to Enter result.
  - Now: empty placeholder
  - Send as: `workradar-checkin.mp4 + poster PNG`
  - Size: MP4 (H.264), portrait phone size, muted, 20–30 seconds, under 5 MB, plus a PNG of the first frame.

### Vitae 27 (Priority 2)

- [ ] **Add · One system, three brands**
  - Caption on the site: “Brands differ only in their tokens.”
  - What to make: A table of the token values per brand: color, type and spacing side by side. A screenshot of the token docs page in Storybook works.
  - Now: empty placeholder
  - Send as: `vitae-tokens.png`
  - Size: At least 2400 px wide.
- [ ] **Add · Accessibility on every change**
  - Caption on the site: “Every change is checked before it ships.”
  - What to make: A CI run with the accessibility and visual-regression jobs passing (green checks). Crop to the job list. Make sure nothing private shows (repo secrets, internal URLs, colleagues' names), and that IdeaCrew is OK with it being public.
  - Now: empty placeholder
  - Send as: `vitae-ci.png`
  - Size: Crop, at least 1600 px wide.
- [ ] **Add · Accessibility on every change**
  - Caption on the site: “Layout changes get flagged before they reach a state.”
  - What to make: A visual-regression report showing a caught change: before, after and the highlighted diff.
  - Now: empty placeholder
  - Send as: `vitae-diff.png`
  - Size: Crop, at least 1600 px wide.

### RegSearch (Priority 1)

- [ ] **Add · Two kinds of research**
  - What to make: Only if you can find them: screens of search within search, bookmarks or document sets. If you can't, tell Claude to remove this slot.
  - Now: empty placeholder
  - Send as: `regsearch-04-features.png`
  - Size: Any size you have; at least 1600 px wide if possible.
- [ ] **Sharper copy · Brand**
  - Caption on the site: “The new mark set the palette and icon language for the product.”
  - What to make: The RegSearch wordmark in white on deep purple, with the magnifying-glass loop in the G. Export it from your original logo file as an SVG, or a PNG at least 1600 px wide; today's copy is 400 px.
  - Now: `regsearch-thumbnail.png`, 400 × 400 px, shown 400 px wide
  - Send as: `regsearch-logo.svg`
  - Size: SVG, or PNG at least 1600 px wide.

### CDC Public Health Law (Priority 1)

- [ ] **Add · Hero image (top of the page)**
  - What to make: The strongest annotated cdc.gov page with your red callouts, large. If you still have the original evaluation file, re-export at 2x; otherwise send what you have and I'll upscale it.
  - Now: empty placeholder
  - Send as: `cdc-hero.png`
  - Size: At least 2400 px wide.
- [ ] **Sharper copy · High priority: pages too dense to scan**
  - Caption on the site: “Long, tightly packed pages made it hard to see where sections begin and end.”
  - What to make: Shows: Three tall cdc.gov Public Health Law pages side by side, with a red circle marking a dense block of text that runs together. It's 530 px wide but shown 530 px wide, so it's soft. Re-export the same image from the original evaluation file, if you still have it at 1060 px wide or more.
  - Now: `cdc-1.png`, 530 × 486 px, shown 530 px wide
  - Send as: `cdc-1.png`
  - Size: At least 1060 px wide.
- [ ] **Sharper copy · Moderate priority: heavy modules**
  - Caption on the site: “Heavy modules pulled attention away from the most important resource.”
  - What to make: Shows: The CDC About page with numbered callouts on its heavy, blue office-directory modules and numbers set as images. It's 500 px wide but shown 500 px wide, so it's soft. Re-export the same image from the original evaluation file, if you still have it at 1000 px wide or more.
  - Now: `cdc-3b.png`, 500 × 397 px, shown 500 px wide
  - Send as: `cdc-3b.png`
  - Size: At least 1000 px wide.
- [ ] **Sharper copy · Low priority: small polish**
  - Caption on the site: “A one-line CSS fix for a visible rendering bug.”
  - What to make: Shows: Close-ups of cdc.gov cards with callouts magnifying gaps in their rounded corners. It's 565 px wide but shown 565 px wide, so it's soft. Re-export the same image from the original evaluation file, if you still have it at 1130 px wide or more.
  - Now: `cdc-2.png`, 565 × 396 px, shown 565 px wide
  - Send as: `cdc-2.png`
  - Size: At least 1130 px wide.

### TakeCare (Priority 2)

- [ ] **Sharper copy · Hero image (top of the page)**
  - What to make: The wordmark sheet: violet and black on white, white on violet and on black. Re-export from the brand files at 2x. If you have real applications (badge, tote, poster), a flat-lay on violet would make a stronger hero.
  - Now: `takecare-logo-lockup1b.png`, 1157 × 714 px, shown 1157 px wide
  - Send as: `takecare-hero.png`
  - Size: At least 2400 px wide.
- [ ] **Sharper copy · The mark**
  - Caption on the site: “From a corporate wordmark to a warmer, lifestyle-brand mark.”
  - What to make: The new wordmark (the 'After'): TAKE in light capitals, CARE in bold, three violet dots. Export as an SVG from the brand files; today's copy is 531 px wide.
  - Now: `TakeCare-logo.png`, 531 × 64 px, shown 531 px wide
  - Send as: `takecare-wordmark.svg`
  - Size: SVG, or PNG at least 1200 px wide.
- [ ] **Add · Imagery**
  - What to make: Three or four photos from the TakeCare image library (stock and associate photos), all at the same crop. These are Marriott's images, so make sure you're OK to show them.
  - Now: empty placeholder
  - Send as: `takecare-photo-1.jpg … takecare-photo-4.jpg`
  - Size: Same 4:5 crop for each, at least 1200 px wide.
- [ ] **Add · Brand book and templates**
  - What to make: Two spreads from the TakeCare brand book, exported flat (not photographed).
  - Now: empty placeholder
  - Send as: `takecare-book-1.png, takecare-book-2.png`
  - Size: At least 2400 px wide each.
- [ ] **Sharper copy · Brand book and templates**
  - Caption on the site: “An icon set teams can build on.”
  - What to make: Shows: Fourteen violet TakeCare icons, including a piggy bank, globe, speech bubbles, a head with a gear, a lotus and a heart. It's 1500 px wide but shown 1200 px wide, so it's soft. Re-export the same image from the brand files at 2400 px wide or more.
  - Now: `takecare-iconset.png`, 1500 × 350 px, shown 1200 px wide
  - Send as: `takecare-iconset.png`
  - Size: At least 2400 px wide.

### Major CRE Firm (Priority 2)

- [ ] **Sharper copy · Learning a process nobody knew**
  - Caption on the site: “Requirements for the debt workflow, gathered into one working document.”
  - What to make: Shows: A spreadsheet of debt-workflow requirements with columns for each requirement, notes and status. It's 960 px wide but shown 960 px wide, so it's soft. Re-export the same image from the original wireframe file (keep the client name out) at 1920 px wide or more.
  - Now: `cre-requirements.png`, 960 × 550 px, shown 960 px wide
  - Send as: `cre-requirements.png`
  - Size: At least 1920 px wide.
- [ ] **Sharper copy · Wireframes tied to the backlog**
  - Caption on the site: “Each part of the wireframe is tagged with the backlog item that builds it.”
  - What to make: Shows: A dark CRM wireframe with blue tags on each area naming the backlog item that builds it. It's 1602 px wide but shown 1200 px wide, so it's soft. Re-export the same image from the original wireframe file (keep the client name out) at 2400 px wide or more.
  - Now: `cre-wireframe-tagged.png`, 1602 × 998 px, shown 1200 px wide
  - Send as: `cre-wireframe-tagged.png`
  - Size: At least 2400 px wide.

### IdeaCrew Rebrand (Priority 2)

- [ ] **Sharper copy · Hero image (top of the page)**
  - What to make: Shows: The old IdeaCrew logo, a lightbulb outline with an ampersand inside, beside the new one: a simpler bulb outline with a plus, and the same IDEACREW wordmark. It's 1684 px wide but shown 1200 px wide, so it's soft. Re-export the same image from the rebrand deck or Figma file at 2400 px wide or more.
  - Now: `ideacrew-before-after.png`, 1684 × 454 px, shown 1200 px wide
  - Send as: `ideacrew-before-after.png`
  - Size: At least 2400 px wide.
- [ ] **Sharper copy · Research**
  - Caption on the site: “Six themes to explore, from light to health care.”
  - What to make: Shows: Four photos for the themes explored: hanging lightbulbs, glowing circuitry, a large ampersand and the Washington Monument. It's 864 px wide but shown 580 px wide, so it's soft. Re-export the same image from the rebrand deck or Figma file at 1160 px wide or more.
  - Now: `ideacrew-themes.png`, 864 × 868 px, shown 580 px wide
  - Send as: `ideacrew-themes.png`
  - Size: At least 1160 px wide.
- [ ] **Sharper copy · Exploration**
  - Caption on the site: “Four finalist directions.”
  - What to make: Shows: Four IdeaCrew logo concepts: a blue open-circle mark with a geometric sans wordmark, a split-C mark with a serif wordmark, a lightbulb mark with a bold serif wordmark and an interlocking-bracket mark with a monospace wordmark. It's 1600 px wide but shown 1200 px wide, so it's soft. Re-export the same image from the rebrand deck or Figma file at 2400 px wide or more.
  - Now: `ideacrew-logo-concepts.png`, 1600 × 1200 px, shown 1200 px wide
  - Send as: `ideacrew-logo-concepts.png`
  - Size: At least 2400 px wide.
- [ ] **Sharper copy · The decision**
  - Caption on the site: “The evolved mark across light and dark backgrounds.”
  - What to make: Shows: The new IdeaCrew lockup and standalone mark shown in five color treatments, on white, navy and black. It's 581 px wide but shown 480 px wide, so it's soft. Re-export the same image from the rebrand deck or Figma file at 960 px wide or more.
  - Now: `ideacrew-reasoning-lockups.png`, 581 × 724 px, shown 480 px wide
  - Send as: `ideacrew-reasoning-lockups.png`
  - Size: At least 960 px wide.
- [ ] **Sharper copy · The system**
  - Caption on the site: “A 40/40/10/10 color split.”
  - What to make: Shows: The palette: large Midnight Navy and Royal Blue blocks, with smaller Deep Plum and Sky accents. It's 810 px wide but shown 580 px wide, so it's soft. Re-export the same image from the rebrand deck or Figma file at 1160 px wide or more.
  - Now: `ideacrew-colors.png`, 810 × 812 px, shown 580 px wide
  - Send as: `ideacrew-colors.png`
  - Size: At least 1160 px wide.
- [ ] **Sharper copy · The system**
  - Caption on the site: “IBM Plex Serif Medium as the default typeface.”
  - What to make: Shows: IBM Plex Serif Medium specimen with the alphabet and numerals. It's 788 px wide but shown 580 px wide, so it's soft. Re-export the same image from the rebrand deck or Figma file at 1160 px wide or more.
  - Now: `ideacrew-type.png`, 788 × 907 px, shown 580 px wide
  - Send as: `ideacrew-type.png`
  - Size: At least 1160 px wide.
- [ ] **Sharper copy · In use**
  - Caption on the site: “The mark on apparel and merchandise.”
  - What to make: Shows: A navy IdeaCrew T-shirt with the small bulb mark, and a white mug with the IdeaCrew lockup. It's 1330 px wide but shown 1200 px wide, so it's soft. Re-export the same image from the rebrand deck or Figma file at 2400 px wide or more.
  - Now: `ideacrew-in-use.png`, 1330 × 669 px, shown 1200 px wide
  - Send as: `ideacrew-in-use.png`
  - Size: At least 2400 px wide.

## Not for me (my site Claude handles these)

