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


### Enroll App (Priority 1)

- [ ] **Add · Rolling it out**
  - Caption on the site: “The new employer flow, from the interactive prototype.”
  - What to make: A screen recording of the new employer prototype in Figma, from Personal Information through Complete, at a steady pace with no cursor wandering.
  - Now: empty placeholder
  - Send as: `enroll-flow.mp4 + enroll-flow-poster.png`
  - Size: MP4 (H.264), 1920 × 1080 or larger, muted, 20–30 seconds, under 5 MB, plus a PNG of the first frame.

### WorkRadar (Priority 1)

- [ ] **Add · A brand for an anxious moment**
  - Caption on the site: “The employee check-in, from the interactive prototype.”
  - What to make: A recording of the employee check-in prototype at phone size: Home, the two questions, the summary, then the OK to Enter result.
  - Now: empty placeholder
  - Send as: `workradar-checkin.mp4 + poster PNG`
  - Size: MP4 (H.264), portrait phone size, muted, 20–30 seconds, under 5 MB, plus a PNG of the first frame.

### Major CRE Firm (Priority 2)

- [ ] **Sharper copy · Learning a process nobody knew**
  - Caption on the site: “Requirements for the debt workflow, gathered into one working document.”
  - What to make: Shows: A spreadsheet of debt-workflow requirements with columns for each requirement, notes and status. It's 960 px wide but shown 960 px wide, so it's soft. Re-export the same image from the original wireframe file (keep the client name out) at 1920 px wide or more.
  - Now: `cre-requirements.png`, 960 × 550 px, shown 960 px wide
  - Send as: `cre-requirements.png`
  - Size: At least 1920 px wide.

### IdeaCrew Rebrand (Priority 2)

- [ ] **Sharper copy · Research**
  - Caption on the site: “Six themes to explore, from light to health care.”
  - What to make: Shows: Four photos for the themes explored: hanging lightbulbs, glowing circuitry, a large ampersand and the Washington Monument. It's 864 px wide but shown 580 px wide, so it's soft. Re-export the same image from the rebrand deck or Figma file at 1160 px wide or more.
  - Now: `ideacrew-themes.png`, 864 × 868 px, shown 580 px wide
  - Send as: `ideacrew-themes.png`
  - Size: At least 1160 px wide.

## Not for me (my site Claude handles these)

