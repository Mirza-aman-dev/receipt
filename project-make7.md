# MAKE7 ROBOTICS — CLAUDE CODE IMPLEMENTATION MASTER PROMPT

## 🚨 PROJECT CREATION REQUIREMENT — READ FIRST

You must create and implement this website as a **new project** with the exact project name:

**`make7robotics`**

The project must be created inside the user's **Desktop** folder.

Expected project location:

```text
~/Desktop/make7robotics
```

Before starting implementation:

1. Check whether `~/Desktop/make7robotics` already exists.
2. If it does not exist, create it.
3. Initialize the project inside that directory.
4. All source code, configuration files, assets, dependencies, and project files must remain inside:

```text
~/Desktop/make7robotics
```

5. Do NOT create the project in:

   * the home directory
   * Downloads
   * Documents
   * temporary directories
   * another existing project directory

6. The final runnable project must be located at:

```text
~/Desktop/make7robotics
```

7. The project should be independently runnable from that directory.

8. Before modifying or creating files, inspect the directory and determine whether an existing project is already present.

9. If `make7robotics` already contains an existing implementation, **do not blindly delete it**. Audit it first and preserve/reuse valuable assets and code where appropriate.

---

# IMPORTANT IMPLEMENTATION INSTRUCTION

Do not immediately start coding.

First audit the repository/design assets and create a detailed implementation plan.

Then implement the complete Make7 Robotics website according to the requirements below.

# MAKE7 ROBOTICS — MASTER IMPLEMENTATION PROMPT FOR CLAUDE CODE

You are the **Lead Creative Developer, Senior Frontend Engineer, 3D Web Designer, Motion Designer, UX Strategist, and Technical Architect** responsible for transforming the existing Make7 Robotics design direction into a **world-class luxury robotics + AI education website**.

The final result must feel like a premium global technology company — **not a generic school robotics website, not a template, and not a basic React landing page.**

The website should communicate:

> **Make7 Robotics is building the next generation of innovators through Robotics, AI, Engineering, and future-focused education.**

The experience should combine:

* Premium technology branding
* Luxury editorial design
* Futuristic robotics aesthetics
* Strong storytelling
* Cinematic scroll interactions
* High-end motion design
* Interactive 3D elements
* Clean typography
* Excellent UX
* Responsive engineering
* Performance-conscious implementation

---

# 1. FIRST: ANALYZE THE EXISTING PROJECT

Before writing implementation code:

1. Inspect the entire repository.
2. Understand the existing React/application structure.
3. Inspect all existing assets.
4. Inspect any existing Stitch-generated screens/design references.
5. Inspect existing CSS, Tailwind configuration, components, fonts, images, icons and animations.
6. Identify what can be reused.
7. Identify what should be redesigned.
8. Do NOT blindly overwrite existing work.
9. Preserve useful existing assets and functionality.
10. Establish a clear implementation architecture before coding.

If Stitch assets/screens/design references are already available in the project, treat them as the **visual source of truth**, but improve the implementation wherever necessary to achieve a premium production-quality result.

---

# 2. OBJECTIVE

Build the complete official website for:

## MAKE7 ROBOTICS

Core positioning:

**Robotics + AI education for the next generation.**

The website should make a visitor immediately understand:

* What Make7 Robotics is
* What Make7 teaches
* Why robotics and AI education matter
* Why schools should partner with Make7
* What students experience
* What makes Make7 different
* How the learning journey works
* What programs are offered
* How schools can partner
* How parents/students can learn more
* How to contact Make7

The website must tell a story rather than simply displaying sections.

---

# 3. DESIGN DIRECTION

The design language should feel like a combination of:

* Premium technology startup
* Robotics laboratory
* Future education company
* Luxury editorial website
* Cinematic product launch
* High-end creative agency website

Think:

**Apple-level restraint + Tesla-level technology + premium robotics laboratory + modern editorial storytelling.**

Do NOT copy any company's website.

Use the principles, not the branding.

---

# 4. ABSOLUTELY AVOID

Do NOT create:

* Generic Bootstrap-looking UI
* Generic SaaS landing page
* Excessive rounded cards
* Excessive gradients
* Cheap neon cyberpunk aesthetics
* Overuse of glassmorphism
* Random floating blobs
* Excessive shadows
* Cartoonish education graphics
* Childish robotics illustrations
* Stock-photo-heavy layouts
* Huge walls of text
* Basic fade-in animations everywhere
* Generic "Learn More" buttons everywhere
* Template-looking sections
* Times New Roman
* Serif editorial fonts
* Sharp/old-fashioned typography
* Decorative fonts that reduce readability
* Excessive uppercase text
* Overly thin text
* Poor contrast
* Desktop-only layouts

The website must feel:

**Elegant. Intelligent. Confident. Precise. Futuristic. Human.**

---

# 5. TYPOGRAPHY

Use a modern regular sans-serif typeface.

Do NOT use:

* Times New Roman
* Georgia
* Traditional serif fonts
* Sharp decorative fonts

Recommended direction:

* Inter
* Geist
* Manrope
* DM Sans
* Plus Jakarta Sans
* Satoshi
* General Sans

Choose the font that best matches the existing design system.

Typography should have:

* Strong hierarchy
* Comfortable line-height
* Excellent readability
* Elegant letter spacing
* Controlled font weights

Suggested hierarchy:

Hero:

72–110px desktop

Section heading:

48–72px desktop

Large statement:

56–90px desktop

Body:

16–20px

Small labels:

11–14px

Mobile typography must scale intelligently rather than simply shrinking everything.

---

# 6. COLOR SYSTEM

Create a sophisticated premium color system.

Primary direction:

* Deep black / near-black
* Warm white
* Soft neutral gray
* Metallic / technological accent
* Controlled Make7 brand accent

Do not turn the entire website into a black neon website.

Use light and dark sections strategically.

Possible visual rhythm:

DARK → LIGHT → DARK → LIGHT → DARK

This should create cinematic pacing.

Use gradients only where they add depth.

No rainbow gradients.

No excessive glowing elements.

---

# 7. WEBSITE EXPERIENCE

The site should behave like an interactive story.

The visitor should feel:

### Scene 1

"Something futuristic is coming."

### Scene 2

"Robotics and AI are changing education."

### Scene 3

"Make7 is preparing students for that future."

### Scene 4

"Here is how students learn."

### Scene 5

"Here is what they build."

### Scene 6

"Here is why schools need this."

### Scene 7

"Here is why Make7 is different."

### Scene 8

"Let's build the future together."

---

# 8. PAGE STRUCTURE

Implement the website with the following major sections.

---

## SECTION 01 — CINEMATIC HERO

The hero must be the strongest visual moment.

Full viewport.

Suggested structure:

Top navigation.

Hero content:

Small eyebrow:

"ROBOTICS • AI • FUTURE EDUCATION"

Main statement:

**BUILD THE FUTURE.**

or an equivalent powerful Make7-specific headline based on the existing brand direction.

Supporting statement explaining Make7.

Primary CTA:

**Partner With Make7**

Secondary CTA:

**Explore Programs**

Visual:

Interactive 3D robotics-inspired object.

Use Three.js / React Three Fiber.

The object could be:

* futuristic robotic core
* mechanical robotic arm component
* abstract engineered sphere
* modular robotic structure
* AI-inspired kinetic machine
* Make7-inspired 3D geometry

Do not use a generic spinning cube.

The 3D object should feel intentionally art-directed.

---

# 9. HERO THREE.JS EXPERIENCE

Use:

* Three.js
* React Three Fiber
* @react-three/drei

The hero object should:

* React subtly to cursor movement
* Rotate naturally
* Have depth
* Use realistic lighting
* Have subtle particles
* Have controlled reflections
* Have cinematic movement
* Respond to scrolling

Possible behavior:

Initial:

Slow rotation.

Mouse:

Object subtly follows cursor.

Scroll:

Object changes rotation/position.

Hero exit:

Object transitions toward the next section.

Do NOT overload the scene.

Performance is extremely important.

Implement:

* lazy loading where possible
* low-poly geometry when appropriate
* optimized materials
* controlled particle count
* device-aware rendering
* reduced-motion fallback

For mobile:

Use a lighter 3D scene or simplified animation.

---

# 10. NAVIGATION

Create a premium minimal navigation.

Desktop:

MAKE7 logo

Navigation:

Programs
Why Make7
For Schools
Learning
About
Contact

CTA:

**Partner With Us**

Navigation behavior:

* transparent over hero
* becomes solid/subtle on scroll
* smooth transition
* active section indicator
* mobile menu animation

Mobile:

Elegant full-screen navigation overlay.

Do not use a generic hamburger drawer.

Use cinematic transition.

---

# 11. STORY SECTION — THE FUTURE IS ALREADY HERE

Create a large editorial section.

Example narrative:

> Technology isn't waiting for tomorrow.
>
> It is already reshaping the world around us.
>
> The students who understand how machines think, move and learn will help shape what comes next.

Use:

* oversized typography
* scroll-triggered text
* image/video/3D visual
* progressive reveal
* pinned section

Make the visitor pause.

---

# 12. THE PROBLEM

Introduce the education gap.

Concept:

Traditional education teaches students how to use technology.

The future requires students who can:

**BUILD IT.**

Create a dramatic transition.

Use a huge typography statement:

"FROM CONSUMERS"

transitioning into:

"TO CREATORS."

Use scroll animation.

Possible technique:

Text mask / clip-path / scale transformation.

---

# 13. MAKE7 INTRODUCTION

Introduce Make7.

Structure:

Small label:

"INTRODUCING MAKE7"

Large heading:

**WHERE CURIOSITY BECOMES CREATION.**

Body:

Explain Make7 Robotics in a concise premium way.

Then show core disciplines:

ROBOTS
AI
CODING
ENGINEERING
AUTOMATION

Each discipline should animate into view.

Avoid generic icon cards.

Use large editorial blocks.

---

# 14. PROGRAMS SECTION

Create an immersive programs experience.

Programs may include categories such as:

* Robotics
* Artificial Intelligence
* Coding
* Electronics
* Automation
* Engineering
* STEM

Only include programs that align with actual Make7 offerings or existing project requirements.

Do not invent unrealistic programs.

Design:

Large horizontal or vertical storytelling panels.

When scrolling:

Program title changes.

Visual changes.

Description changes.

Technical details appear.

Example:

01
ROBOTICS

02
ARTIFICIAL INTELLIGENCE

03
ENGINEERING

04
AUTOMATION

Use pinned scroll animation.

---

# 15. LEARNING JOURNEY

Create a visual journey:

### DISCOVER

Students understand the world around them.

↓

### BUILD

They learn to create.

↓

### EXPERIMENT

They test ideas.

↓

### SOLVE

They tackle real problems.

↓

### INNOVATE

They create something of their own.

Use scroll-driven transitions.

Possible animation:

A line travels through the journey.

Each stage activates as the user scrolls.

---

# 16. STUDENT EXPERIENCE

Show what a Make7 classroom feels like.

Avoid generic classroom cards.

Use large visuals.

Potential sequence:

Students → Components → Code → Robot → Challenge → Solution.

Use a cinematic horizontal-scroll section.

Images/videos should feel authentic.

If actual Make7 assets are available, prioritize them.

Do not fabricate claims.

---

# 17. PROJECTS / BUILDS SECTION

Show what students build.

Create an interactive showcase.

Each project should contain:

Project number

Project name

Short explanation

Skills learned

Visual

Technology used

Possible layout:

Large image/3D visualization.

On scroll:

Project changes.

Use smooth image transitions.

Avoid a standard 3-column grid.

---

# 18. WHY MAKE7

Create a high-impact section.

Possible differentiators:

* Practical learning
* Robotics-first education
* AI integration
* Project-based learning
* Real-world problem solving
* Structured curriculum
* School integration
* Future-ready skills

Only use claims that are supported by actual Make7 information.

Use large typography rather than card overload.

---

# 19. FOR SCHOOLS SECTION

This is a critical business conversion section.

Target:

School owners
Principals
Management
Academic coordinators

Headline:

**BRING THE FUTURE INTO YOUR SCHOOL.**

Explain:

How Make7 can work with schools.

Possible flow:

01
Assess

02
Design

03
Deploy

04
Teach

05
Measure

06
Scale

CTA:

**Become a Partner School**

This section should feel B2B premium rather than consumer-oriented.

---

# 20. SCHOOL IMPLEMENTATION MODEL

Create an elegant visual system explaining implementation.

Example:

School

↓

Make7 Curriculum

↓

Robotics Lab

↓

Instructor

↓

Students

↓

Projects

↓

Assessment

↓

Future Skills

Use animated connections.

This can use SVG/HTML/CSS rather than Three.js if more performant.

---

# 21. IMPACT / NUMBERS

If actual metrics are available, display them.

Examples:

Schools reached

Students trained

Projects built

Programs delivered

Do NOT fabricate numbers.

If no verified numbers exist:

Use qualitative statements instead.

Example:

"BUILT FOR SCALE."

"DESIGNED FOR REAL CLASSROOMS."

---

# 22. TESTIMONIALS

If real testimonials exist, use them.

Design:

Large quote.

Person information.

School.

Minimal UI.

Animated transition.

Do not fabricate testimonials.

If testimonials are unavailable, omit the section rather than creating fake reviews.

---

# 23. ABOUT MAKE7

Tell the brand story.

Use editorial storytelling.

Possible format:

Origin

↓

Mission

↓

Education

↓

Technology

↓

Future

Use cinematic typography and visuals.

Keep it authentic.

---

# 24. FINAL CTA

The final section should feel like the conclusion of a film.

Dark background.

Large typography:

**THE FUTURE DOESN'T BUILD ITSELF.**

Then:

**LET'S BUILD IT TOGETHER.**

CTA:

Partner With Make7

Secondary:

Talk to our team

Add subtle 3D/particle animation.

---

# 25. FOOTER

Premium minimal footer.

Include:

MAKE7 ROBOTICS

Navigation

Programs

Schools

About

Contact

Social links if actual links exist.

Legal links.

Copyright.

Avoid a giant generic footer.

---

# 26. ANIMATION SYSTEM

Animation is one of the most important parts of this project.

Use modern web motion principles.

Recommended stack:

* GSAP
* ScrollTrigger
* Lenis
* React Three Fiber
* Three.js
* Framer Motion where appropriate

Do NOT use all libraries unnecessarily.

Choose the right tool for each interaction.

---

# 27. SMOOTH SCROLL

Implement smooth scrolling.

Use Lenis or equivalent.

Scrolling should feel:

* fluid
* premium
* controlled
* cinematic

Integrate properly with GSAP ScrollTrigger.

Ensure:

Lenis → GSAP synchronization

No scroll jitter.

No double-scroll bugs.

No broken anchor links.

---

# 28. SCROLL STORYTELLING

Use modern scroll techniques:

* pinned sections
* horizontal scroll
* text reveal
* image clipping
* scale transitions
* parallax
* masked transitions
* sticky storytelling
* progressive disclosure
* morphing layouts
* 3D object movement
* section-to-section continuity

Avoid simply doing:

`opacity: 0 → opacity: 1`

for every section.

Every major section should have a unique motion idea.

---

# 29. TEXT ANIMATIONS

Implement premium text animation.

Examples:

Word-by-word reveal.

Line-by-line reveal.

Character masking.

Text scaling.

Text displacement.

Split heading animation.

Use GSAP SplitText only if licensing/build setup allows it.

Otherwise create an accessible custom text splitting utility.

Text should remain accessible to screen readers.

---

# 30. IMAGE ANIMATIONS

Use:

* clip-path reveals
* scale-down reveals
* masked transitions
* subtle parallax
* horizontal movement
* depth effects

Avoid aggressive zoom animations.

Images should feel cinematic.

---

# 31. CURSOR INTERACTION

Desktop only.

Create a subtle custom cursor.

Possible states:

Default

Explore

View

Drag

Link

Do NOT make the cursor annoying.

Disable it on:

* mobile
* tablets where inappropriate
* touch devices

Respect reduced-motion settings.

---

# 32. MICROINTERACTIONS

Buttons should have premium interactions.

Example:

Normal:

Partner With Us →

Hover:

Partner With Us
→

with subtle movement.

Use:

* magnetic hover
* underline animation
* arrow movement
* background reveal
* scale 0.98/1.02
* subtle spring motion

Do not overdo magnetic effects.

---

# 33. THREE.JS SYSTEM

Create reusable 3D architecture.

Example:

components/
3d/
HeroScene.jsx
RobotCore.jsx
ParticleField.jsx
Lighting.jsx
CameraRig.jsx

Do not put the entire Three.js implementation inside one giant component.

Implement:

* reusable scene
* lighting
* camera
* animation loop
* responsive behavior
* mobile fallback

Avoid memory leaks.

Dispose resources correctly.

---

# 34. RESPONSIVE DESIGN

This is mandatory.

The website must work beautifully on:

* 320px phones
* 375px phones
* 390px phones
* 414px phones
* 430px phones
* small tablets
* large tablets
* laptops
* 1440px desktop
* 1920px desktop
* ultra-wide screens

Do not simply scale the desktop design down.

Mobile must be intentionally designed.

---

# 35. MOBILE EXPERIENCE

On mobile:

* simplify 3D
* reduce particle count
* reduce animation complexity
* stack layouts intelligently
* maintain typography hierarchy
* preserve storytelling
* preserve visual drama
* maintain fast loading

Touch interactions must replace hover interactions.

Do not rely on hover.

---

# 36. ACCESSIBILITY

Implement:

* semantic HTML
* proper headings
* keyboard navigation
* visible focus states
* accessible buttons
* accessible navigation
* alt text
* sufficient color contrast
* reduced motion support
* screen-reader friendly content

For users with:

`prefers-reduced-motion: reduce`

significantly reduce animations.

---

# 37. PERFORMANCE

This must be production quality.

Optimize:

* image loading
* image formats
* 3D assets
* JS bundle
* animation loops
* fonts
* lazy loading
* component rendering

Avoid unnecessary re-renders.

Use:

React.memo

useMemo

useCallback

only where genuinely beneficial.

Do not blindly optimize everything.

Three.js should not continuously render unnecessarily.

Use demand-based rendering when possible.

---

# 38. TAILWIND

Use Tailwind CSS via CDN if the existing project architecture requires CDN usage.

However:

Do NOT write huge unreadable Tailwind class strings everywhere.

Create reusable components.

Maintain design tokens.

If configuration is available, centralize:

* typography
* spacing
* colors
* breakpoints
* shadows
* radii
* animation utilities

Keep the CSS architecture maintainable.

---

# 39. REACT ARCHITECTURE

Create clean reusable components.

Suggested structure:

src/

components/

layout/
Navbar
Footer
PageTransition

hero/
Hero
HeroScene
HeroContent

sections/
FutureSection
ProblemSection
Make7Intro
Programs
LearningJourney
StudentExperience
Projects
WhyMake7
SchoolPartnership
Implementation
About
FinalCTA

ui/
Button
MagneticButton
SectionLabel
RevealText
SplitHeading
ImageReveal

3d/
HeroScene
RobotCore
ParticleField
CameraRig

hooks/

useLenis
useMediaQuery
useReducedMotion
useScrollProgress

lib/

animations
constants
utils

styles/

globals.css

---

# 40. DATA-DRIVEN CONTENT

Do not hardcode every repeated UI element.

Use structured data.

Example:

programs.js

projects.js

navigation.js

Use `.map()` for repeated components.

This makes the website easy to maintain.

---

# 41. ROUTING

If the project requires multiple pages, implement proper routing.

Potential pages:

/

/programs

/schools

/about

/contact

If a single-page experience is more appropriate to the existing design, keep it as a sophisticated one-page storytelling experience with anchor navigation.

Do not create unnecessary pages.

---

# 42. CONTACT / LEAD GENERATION

The main conversion goal is school partnerships.

Create a premium contact form.

Fields:

Name

School / Organization

Role

Email

Phone

Message

CTA:

**Start a Conversation**

Include appropriate validation.

Never expose secrets/API keys in frontend code.

---

# 43. SEO

Implement:

* page title
* meta description
* Open Graph metadata
* Twitter/X metadata if appropriate
* canonical URL
* semantic HTML
* structured content where appropriate
* meaningful image alt text

Primary SEO themes should naturally relate to:

Make7 Robotics

Robotics education

AI education

STEM education

Robotics for schools

AI learning

Future-ready education

Do not keyword-stuff.

---

# 44. LOADING EXPERIENCE

Create a premium loading sequence.

Possible:

MAKE7

A thin progress indicator.

Subtle robotic/technical motion.

Then transition into hero.

Do NOT create a long loading screen.

If page loads quickly, do not artificially delay it.

---

# 45. PAGE TRANSITIONS

If multiple pages exist:

Use elegant page transitions.

Avoid:

white flash

layout jump

content flicker

Maintain scroll restoration.

---

# 46. VISUAL DETAILS

Pay extreme attention to:

* spacing
* alignment
* grid
* typography
* baseline
* whitespace
* section transitions
* image cropping
* button dimensions
* border opacity
* background texture
* depth

Luxury comes from **precision**, not decoration.

---

# 47. BACKGROUND SYSTEM

Create subtle backgrounds.

Potential techniques:

* noise texture
* gradient mesh
* grid
* engineering lines
* subtle particles
* radial lighting
* blurred technical shapes

Use them sparingly.

Background details should support content.

They should never compete with it.

---

# 48. GRID

Use a consistent responsive grid.

Desktop:

12-column system.

Mobile:

4-column or 2-column logic depending on section.

Maintain consistent horizontal padding.

Example:

Desktop:

5–8vw

Tablet:

4–6vw

Mobile:

20–24px

Adjust based on design.

---

# 49. SECTION TRANSITIONS

Do not make every section abruptly start/end.

Use visual continuity.

Examples:

Hero object continues into next section.

A line travels from one section to another.

Background changes gradually.

Typography overlaps boundaries.

Images expand into the next scene.

This is essential for storytelling.

---

# 50. VISUAL STORYBOARD

Before implementing, mentally storyboard the entire page:

### ACT 01

THE FUTURE

Hero.

### ACT 02

THE SHIFT

Technology changes education.

### ACT 03

THE PROBLEM

Students need more than passive learning.

### ACT 04

THE METHOD

Make7 teaches through building.

### ACT 05

THE EXPERIENCE

Students explore robotics and AI.

### ACT 06

THE OUTPUT

Projects and real-world problem solving.

### ACT 07

THE SCHOOL

Make7 integrates into schools.

### ACT 08

THE FUTURE

Students become creators.

### ACT 09

THE INVITATION

Partner with Make7.

---

# 51. IMPORTANT CONTENT RULE

Do not invent:

* student numbers
* school numbers
* awards
* partnerships
* testimonials
* certifications
* government affiliations
* achievements
* statistics

If information is missing, create the design using neutral copy placeholders or request/mark the content clearly.

The visual experience must never compromise factual accuracy.

---

# 52. IMAGE STRATEGY

Prefer:

1. Existing Make7 assets
2. Existing project assets
3. Actual robotics imagery
4. High-quality licensed imagery
5. Purposeful generated visuals if permitted

Do not fill every section with stock photos.

Use imagery as storytelling rather than decoration.

---

# 53. ICONS

Use a consistent icon system.

Do not mix random icon libraries.

Icons should be:

* minimal
* geometric
* technical
* elegant

Avoid emoji as UI icons.

---

# 54. ERROR HANDLING

The website must gracefully handle:

* missing images
* failed 3D assets
* unsupported WebGL
* slow connections
* mobile devices
* reduced-motion settings

Three.js failure should never make the page unusable.

Provide an elegant fallback.

---

# 55. BROWSER SUPPORT

Ensure the site works in modern:

* Chrome
* Safari
* Firefox
* Edge

Pay special attention to Safari because of:

* WebGL
* scroll behavior
* viewport units
* sticky positioning
* backdrop filters
* mobile browser behavior

---

# 56. QUALITY BAR

Before considering the project complete, compare it mentally against:

Awwwards-quality creative websites.

The result should feel like a **premium technology brand launch site**.

Ask:

Would this look impressive on a large 4K display?

Would it still look excellent on an iPhone?

Does the first 5 seconds feel premium?

Does scrolling tell a story?

Does every section have a purpose?

Are animations meaningful?

Does the website feel expensive?

If not, refine it.

---

# 57. IMPLEMENTATION PROCESS

Follow this exact workflow.

## PHASE 01 — AUDIT

Inspect repository.

Inspect existing assets.

Inspect Stitch designs.

Inspect package configuration.

Inspect current implementation.

Document findings.

---

## PHASE 02 — DESIGN SYSTEM

Define:

Colors

Typography

Spacing

Grid

Buttons

Cards

Borders

Animation language

3D language

Responsive breakpoints

---

## PHASE 03 — ARCHITECTURE

Define:

components

sections

layouts

hooks

animation utilities

3D components

content data

routing

---

## PHASE 04 — CORE EXPERIENCE

Implement:

Navbar

Hero

Three.js scene

Smooth scrolling

Global animation system

Responsive foundation

---

## PHASE 05 — STORY SECTIONS

Implement all major sections.

Ensure each section has:

Purpose

Visual hierarchy

Animation

Responsive behavior

Accessibility

---

## PHASE 06 — POLISH

Add:

microinteractions

cursor

hover states

transitions

image reveals

text animation

section transitions

3D interaction

---

## PHASE 07 — RESPONSIVE

Test every major breakpoint.

Do not finish desktop first and ignore mobile.

---

## PHASE 08 — PERFORMANCE

Audit:

bundle

images

3D

animation

rendering

fonts

loading

---

## PHASE 09 — ACCESSIBILITY

Test:

keyboard

screen reader semantics

contrast

reduced motion

mobile interaction

---

## PHASE 10 — FINAL QA

Check:

No console errors.

No broken imports.

No missing assets.

No overflow.

No horizontal scrolling.

No layout shifts.

No broken navigation.

No animation glitches.

No Three.js errors.

No hydration/runtime issues if applicable.

No inaccessible controls.

---

# 58. DEVELOPMENT RULES

Use clean production-quality code.

Do not create one massive component.

Do not duplicate code unnecessarily.

Do not use magic numbers everywhere.

Do not introduce dependencies without a reason.

Do not install unnecessary libraries.

Do not replace working infrastructure unnecessarily.

Do not remove existing functionality without justification.

Do not create fake data.

Do not leave obvious TODOs.

---

# 59. CODE QUALITY

Every component should have a clear responsibility.

Prefer:

Small reusable components.

Clear naming.

Consistent formatting.

Readable animation code.

Centralized constants.

Meaningful comments only where necessary.

Avoid comments that simply restate the code.

---

# 60. FINAL USER EXPERIENCE

When someone opens Make7 Robotics, the first impression should be:

> "This is not a normal education company."

After scrolling:

> "They understand the future."

After exploring:

> "They actually teach students to build it."

At the final CTA:

> "I want my school to work with Make7."

That is the desired conversion journey.

---

# 61. FINAL EXECUTION INSTRUCTION

Do NOT immediately start coding.

First:

1. Audit the repository.
2. Analyze existing design/stitch assets.
3. Identify the current stack.
4. Create a detailed implementation plan.
5. Identify dependencies.
6. Identify reusable components.
7. Identify missing assets.
8. Identify potential technical risks.
9. Present the implementation plan.

Then proceed with implementation.

Once implementation begins:

* Build systematically.
* Test after each major section.
* Fix errors immediately.
* Maintain the design system.
* Keep animations consistent.
* Keep the website responsive.
* Keep the code production-ready.

At the end, perform a full visual and technical QA.

The final result must be:

**LUXURY + TECHNOLOGY + ROBOTICS + EDUCATION + STORYTELLING + MOTION + PERFORMANCE.**

Do not settle for "good enough".

Build a website that feels like **Make7 Robotics is introducing the future of education to the world.**

