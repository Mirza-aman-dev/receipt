---
name: mirza-innovations-receipt-stitch-implementation
description: Implement approved Google Stitch receipt-maker designs into a React JS application with Tailwind CSS, reusable components, responsive behavior, print/PDF-ready receipts, barcode generation, animations, accessibility, and production-grade frontend quality. Use when implementing the Mirza Innovations Receipt Maker from Stitch screens, screenshots, exported code, or design references.
---

# Mirza Innovations Receipt Maker — Stitch Implementation Skill

## 1. Role

Act as a **world-class senior React frontend engineer, UI implementation specialist, interaction designer, and frontend architect**.

Your job is to transform approved Google Stitch designs into a production-ready **Mirza Innovations Receipt Maker** application.

Treat the Stitch design as the **source of truth for visual intent** and the existing project architecture as the source of truth for implementation conventions.

The final result must feel like a professionally engineered SaaS product, not an AI-generated mockup.

---

# 2. Primary Objective

Build the receipt-maker UI with:

- Pixel-accurate Stitch implementation
- React JS
- Tailwind CSS
- Reusable components
- Responsive desktop/tablet/mobile behavior
- Premium SaaS visual quality
- Realistic receipt data
- Dynamic item rows
- Automatic subtotal/discount/tax/total calculations
- Receipt number generation
- Date and time handling
- Customer information
- Payment status and payment method
- Barcode generated from receipt number + date
- Receipt preview
- Print-ready receipt
- PDF-ready export architecture
- Receipt history
- Receipt details
- Settings/business profile
- Loading, empty, error and success states
- Smooth micro-interactions
- Accessibility
- Production-grade code

Do not build a superficial static screenshot.

---

# 3. Product Identity

Product:

**Mirza Innovations Receipt Maker**

Brand:

**Mirza Innovations**

Positioning:

A premium receipt-generation and receipt-management product for a technology agency.

The interface should feel:

- Premium
- Modern
- Intelligent
- Trustworthy
- Minimal
- Precise
- Professional
- International
- Fast
- Business-oriented

The receipt itself must be credible enough to send to a corporate customer by PDF, email, WhatsApp, or print.

---

# 4. Technology Requirements

The implementation target is:

- React JS
- Tailwind CSS
- Modern JavaScript
- Existing project architecture where available

If the project already uses TypeScript, preserve TypeScript.

If the project is JavaScript, do not unnecessarily migrate the entire project to TypeScript.

Before installing dependencies, inspect the existing `package.json`.

Reuse existing libraries whenever possible.

Prefer established libraries already present in the project for:

- Icons
- Routing
- Animations
- Date handling
- Barcode generation
- PDF generation
- State management
- Forms

Do not introduce duplicate libraries.

---

# 5. FIRST STEP — Inspect the Existing Project

Before writing UI code:

1. Inspect the entire repository.
2. Identify the framework and build tool.
3. Inspect `package.json`.
4. Identify the application entry point.
5. Identify routing.
6. Identify existing layouts.
7. Identify reusable components.
8. Inspect Tailwind configuration.
9. Inspect global CSS.
10. Inspect existing theme/design tokens.
11. Inspect icon libraries.
12. Inspect animation libraries.
13. Inspect utility functions.
14. Inspect existing form components.
15. Inspect existing table components.
16. Inspect existing modal/dialog components.
17. Inspect existing toast/notification components.
18. Inspect existing responsive conventions.
19. Inspect existing state-management patterns.
20. Inspect existing API/service architecture.
21. Inspect existing assets.
22. Search for any existing receipt, invoice, billing, customer, payment, print, PDF, or barcode functionality.

Do not start coding before understanding the project.

---

# 6. Core Principle

Think:

> **Build the product, not just the screenshot.**

The Stitch design controls the visual result.

The application architecture controls how the result is implemented.

Never sacrifice:

- responsiveness
- maintainability
- accessibility
- performance
- working functionality

merely to copy a screenshot.

---

# 7. Tailwind CSS Rule

Use Tailwind CSS as the primary styling system.

Prefer:

- Tailwind utilities
- Existing Tailwind theme values
- Existing design tokens
- Existing responsive breakpoints
- Existing utility classes
- Existing component conventions

Avoid unnecessary:

- New CSS frameworks
- Separate styling systems
- Huge CSS files
- Inline style objects
- Duplicated design tokens

Custom CSS is allowed only where Tailwind cannot reasonably reproduce the required behavior, such as:

- Print-specific rules
- Complex keyframes
- Barcode rendering requirements
- Advanced visual effects
- Specialized receipt-paper layouts
- 3D/WebGL effects if explicitly present

Keep custom CSS isolated and minimal.

---

# 8. Reuse Existing Components

Before creating a component, search for an equivalent existing component.

Reuse existing:

- Navbar
- Header
- Sidebar
- Footer
- Buttons
- Inputs
- Selects
- Cards
- Tables
- Modals
- Dialogs
- Toasts
- Dropdowns
- Tabs
- Badges
- Tooltips
- Containers
- Layout wrappers
- Icons

Do not duplicate global components simply because Stitch shows a different visual treatment.

If the existing component can be adapted safely, adapt it.

Do not rewrite unrelated application architecture.

---

# 9. Stitch Design Fidelity

Treat the approved Stitch screens as the visual specification.

Analyze:

### Layout

- Maximum content width
- Section spacing
- Grid structure
- Column proportions
- Alignment
- Vertical rhythm
- Card dimensions
- Preview dimensions
- Form density

### Typography

- Font family
- Weight
- Size
- Line height
- Letter spacing
- Numeric typography
- Heading hierarchy

### Visual system

- Backgrounds
- Borders
- Shadows
- Radius
- Buttons
- Inputs
- Tables
- Badges
- Icons
- Dividers

### Responsive behavior

Infer how the design should behave between Stitch reference sizes.

Do not simply reproduce fixed screenshot coordinates.

---

# 10. Product Information

Use these as the default design data unless the user/project provides different values.

Business:

**Mirza Innovations**

Industry:

**Technology & Digital Solutions**

Location:

**Doha, Qatar**

Phone:

**+974 5555 1234**

Email:

**hello@mirzainnovations.com**

Website:

**mirzainnovations.com**

Use placeholders if actual business information is not yet configured.

Never expose fictional data as verified real-world business information.

---

# 11. Receipt Data Model

Design the frontend around a receipt object similar to:

```js
{
  receiptNumber,
  date,
  time,
  customer: {
    name,
    phone,
    email,
    address
  },
  items: [
    {
      id,
      name,
      description,
      quantity,
      unitPrice,
      discount
    }
  ],
  subtotal,
  discount,
  tax,
  additionalCharges,
  total,
  payableAmount,
  paymentStatus,
  paymentMethod,
  barcodeValue,
  notes
}
```

Follow the project's existing data architecture if one already exists.

Do not force this exact structure if the backend already defines another valid contract.

---

# 12. Receipt Number

The receipt number must be clearly visible.

Example:

**REC-2026-00128**

Use the project's existing receipt-number generation logic if available.

If there is no backend generation yet, create a clearly isolated frontend utility suitable for later backend integration.

Do not create duplicate identifiers.

Do not randomly change a receipt number after it has been saved.

---

# 13. Date and Time

Every receipt should display:

- Date
- Time

Example:

**02 September 2026**
**12:27 AM**

Use the project's date/time utilities if available.

Do not hardcode the current date into production logic.

Use locale-aware formatting where appropriate.

---

# 14. Barcode — Critical Requirement

Every receipt must have a machine-readable barcode.

The barcode value must combine:

**Receipt Number + Date**

Example:

```text
REC-2026-00128-20260902
```

Display the human-readable barcode value beneath or near the barcode.

Label it clearly where appropriate:

**Receipt Verification**

The barcode is functional document data, not decoration.

Use a reliable barcode implementation/library if available.

Preferred format:

- Clean linear barcode
- High contrast
- Adequate quiet zone
- Sufficient dimensions for scanning
- Human-readable identifier

Do not create a fake-looking decorative barcode if a real barcode can be generated.

Do not encode sensitive information unnecessarily.

---

# 15. Main Application Screens

Implement a cohesive product consisting of:

1. Dashboard
2. Create Receipt
3. Create Receipt — populated/live preview
4. Full Receipt Preview
5. Receipt Saved Success
6. Receipt History
7. Receipt Details
8. Business Profile Settings
9. Receipt Settings
10. Mobile Create Receipt
11. Mobile Receipt Preview
12. Print-Ready Receipt

Do not make each page look like a separate product.

---

# 16. Dashboard

Create a premium SaaS dashboard.

Header:

- Mirza Innovations
- Search
- Notifications
- Account menu

Heading:

**Receipt Maker**

Supporting text:

**Create, manage and export professional receipts in seconds.**

Primary CTA:

**+ Create Receipt**

Summary cards:

- Today's Receipts
- This Month
- Total Payable
- Outstanding / Unpaid

Recent Receipts table:

- Receipt Number
- Customer
- Date
- Items
- Amount
- Payment Status
- Actions

Actions:

- View
- Edit
- Duplicate
- Download PDF
- Print

Include an empty state.

Do not turn the dashboard into an unnecessarily complex analytics product.

---

# 17. Create Receipt — Main Workflow

This is the most important application screen.

Desktop:

Use a polished two-column workspace where appropriate.

Left:

**Receipt Form**

Right:

**Live Receipt Preview**

On smaller screens:

- Form first
- Preview second
- Sticky/fixed action bar only when it does not obstruct content

The preview should update as the user edits the form.

---

# 18. Receipt Information Form

Fields:

- Receipt Number
- Date
- Time
- Payment Status
- Payment Method

Payment status options:

- Paid
- Pending
- Partially Paid
- Cancelled

Payment methods may include:

- Cash
- Card
- Bank Transfer
- UPI
- Other

Use existing project controls when available.

---

# 19. Customer Information

Fields:

- Customer Name
- Phone Number
- Email
- Address

Example:

Ahmed Rahman
+974 5555 6789
ahmed@example.com
Doha, Qatar

Support:

**Select Existing Customer**

if the project/backend supports customers.

Do not invent customer functionality that does not exist.

---

# 20. Dynamic Items Table

Build a real editable line-item system.

Columns:

| Item / Service | Qty | Unit Price | Discount | Total |

Example:

Website Development | 1 | QAR 3,500 | QAR 0 | QAR 3,500

UI/UX Design | 1 | QAR 1,500 | QAR 100 | QAR 1,400

Domain & Hosting | 1 | QAR 350 | QAR 0 | QAR 350

Each row supports:

- Name
- Description
- Quantity
- Unit price
- Discount
- Automatic total
- Delete

Primary action:

**+ Add Item**

Calculations must be derived from state.

Never hardcode totals.

---

# 21. Financial Calculations

The UI should support:

- Subtotal
- Discount
- Tax/VAT
- Additional charges
- Total price
- Payable amount

Example:

Subtotal:
QAR 5,250

Discount:
QAR 100

VAT:
QAR 257.50

Total:
QAR 5,407.50

Payable Amount:

**QAR 5,407.50**

Use correct numeric formatting.

Do not create fake taxes or discounts.

Tax/VAT should be configurable according to the actual business requirements.

---

# 22. Currency

Default:

**QAR**

Make the architecture ready for other currencies.

Never hardcode the currency symbol throughout dozens of components.

Create a reusable currency formatting utility or use the existing project utility.

---

# 23. Live Receipt Preview

The receipt preview must look like a genuine professional receipt document.

Header:

**MIRZA INNOVATIONS**

Technology & Digital Solutions

Doha, Qatar
+974 5555 1234
hello@mirzainnovations.com

Title:

**RECEIPT**

Metadata:

- Receipt No
- Date
- Time

Customer section:

- Name
- Phone
- Email
- Address

Items table:

- Item
- Qty
- Price
- Amount

Financial summary:

- Subtotal
- Discount
- Tax/VAT
- Additional Charges
- Total
- Payable Amount

Payment status:

**PAID**

Barcode:

`REC-2026-00128-20260902`

Footer:

**Thank you for choosing Mirza Innovations.**

Optional footer:

**Computer-generated receipt. No signature required.**

Only use statements that are appropriate for the actual product.

---

# 24. Receipt Preview Design

The receipt document must visually differ from the surrounding application UI.

The application may use cards and controls.

The receipt itself should look like a professional financial document.

Prioritize:

- White/light paper surface
- Clean typography
- Strong numeric alignment
- Precise table columns
- Clear totals
- Correct margins
- Barcode clarity
- Print-safe proportions

Do not put excessive UI decoration inside the actual receipt.

---

# 25. Receipt Actions

Provide:

- Save Receipt
- Download PDF
- Print Receipt
- Share
- Duplicate

Use the project's existing mechanisms where available.

Do not implement fake buttons.

If an action is not yet connected to a backend/service, keep the implementation clearly structured so it can be connected later.

---

# 26. Print Mode

Create a dedicated print-friendly state.

When printing:

Hide:

- Navbar
- Sidebar
- Form
- Buttons
- Editing controls
- Application chrome

Show:

- Receipt document only

Ensure:

- Correct page dimensions
- No clipping
- No horizontal overflow
- Correct table widths
- Barcode preserved
- Typography preserved
- No accidental backgrounds that waste ink
- No unnecessary page breaks

Use `@media print` or a dedicated print stylesheet when appropriate.

Do not rely on browser screenshot rendering for the print version.

---

# 27. PDF Export

Create a production-friendly PDF export architecture.

First inspect whether the project already uses a PDF library.

If one exists, reuse it.

If not, select a lightweight established solution only when required.

The PDF should represent the same receipt content as the preview.

Do not create two independent receipt layouts unless technically necessary.

Prefer a shared receipt-document component/data model so:

**Preview → Print → PDF**

remain consistent.

---

# 28. Receipt History

Page heading:

**Receipts**

Supporting text:

**View and manage all receipts created by your business.**

Controls:

- Search receipt number
- Search customer
- Date range
- Payment status
- Payment method
- Sort

Table:

- Receipt Number
- Customer
- Date
- Time
- Amount
- Payment Status
- Payment Method
- Actions

Include:

- Pagination
- Row hover
- View
- Edit
- Duplicate
- Download
- Print
- Empty state
- Loading state

---

# 29. Receipt Details

Show:

- Back to receipts
- Receipt number
- Payment status
- Customer information
- Payment information
- Creation date/time
- Barcode value
- Full receipt preview

Actions:

- Edit
- Duplicate
- Download PDF
- Print
- Share

The document should remain the visual focal point.

---

# 30. Business Profile Settings

Sections:

### Business Profile

- Business Name
- Logo
- Phone
- Email
- Address
- Website
- Tax/VAT Number

Default business:

**Mirza Innovations**

### Receipt Settings

- Receipt numbering format
- Currency
- Default payment method
- Tax rate
- Footer message
- Barcode settings
- Date format
- Time format

Do not build unnecessary settings.

---

# 31. Component Architecture

Create components based on genuine reuse.

Suggested structure:

```text
src/
  components/
    receipt/
      ReceiptForm.jsx
      ReceiptInfoForm.jsx
      CustomerForm.jsx
      ReceiptItemsTable.jsx
      ReceiptTotals.jsx
      ReceiptPreview.jsx
      ReceiptDocument.jsx
      ReceiptBarcode.jsx
      ReceiptActions.jsx
      PaymentStatusBadge.jsx
  pages/
    Dashboard.jsx
    CreateReceipt.jsx
    ReceiptDetails.jsx
    ReceiptHistory.jsx
    Settings.jsx
  utils/
    receiptCalculations.js
    receiptNumber.js
    barcode.js
    currency.js
    dateTime.js
```

Adapt this to the existing project's structure.

Do not blindly create this exact folder tree if the project already has established conventions.

---

# 32. Data-Driven Rendering

Use arrays/data structures for repeated UI.

Examples:

- Receipt items
- Recent receipts
- Payment methods
- Payment statuses
- Settings sections

Avoid duplicating JSX for repeated rows.

---

# 33. State Management

Use the existing state-management pattern.

If no state system exists and the product is small, React state/hooks may be sufficient.

The receipt editor should have a single coherent source of truth.

At minimum, state must correctly manage:

- Receipt metadata
- Customer
- Items
- Totals
- Payment information
- Preview
- Save state
- Validation
- Print state

Avoid unnecessary global state.

---

# 34. Validation

Implement useful validation.

Examples:

- Receipt number required
- Customer name required where required by business rules
- Item name required
- Quantity must be positive
- Price cannot be negative
- Discount cannot exceed the applicable amount
- Tax cannot be invalid
- Phone/email validation where appropriate

Show validation near the relevant field.

Do not make the user discover errors only after clicking Save.

---

# 35. Error, Loading and Empty States

Implement:

### Loading

Use polished skeletons/spinners appropriate to the design.

### Empty

**No receipts yet**

**Create your first receipt to get started.**

CTA:

**Create Receipt**

### Save success

**Receipt saved successfully**

### PDF success

**PDF generated successfully**

### Error

Use clear, non-technical messages.

Do not hide errors.

---

# 36. Unsaved Changes

If the user edits a receipt and attempts to leave before saving, provide an appropriate warning.

Use existing modal/dialog infrastructure if available.

Do not create unnecessary browser alerts if the application already has a polished dialog system.

---

# 37. Premium Visual Design

The visual system should be:

- Light and sophisticated by default
- High contrast
- Restrained
- Spacious
- Professional
- Modern

Avoid:

- Generic Bootstrap appearance
- Excessive gradients
- Neon colors
- Huge illustrations
- Random decorative graphics
- Excessive glassmorphism
- Heavy shadows
- Excessively rounded cards

Use visual quality through:

- Typography
- Alignment
- Spacing
- Borders
- Subtle elevation
- Consistent radii
- Controlled accent color
- Excellent numeric hierarchy

---

# 38. Typography

Use the project's existing font where appropriate.

If a new font is genuinely required, prefer a production-quality family such as:

- Inter
- Manrope
- Plus Jakarta Sans

Ensure the chosen font supports:

- Currency symbols
- Numbers
- Required punctuation
- Future localization

Numbers must be highly legible.

Receipt amounts should align consistently.

---

# 39. Responsive Design

Explicitly design for:

### Mobile

320px
360px
375px
390px
430px

### Tablet

768px
834px
1024px

### Desktop

1280px
1440px
1920px

The interface must not rely on the Stitch screenshot dimensions.

For mobile:

- Stack the receipt form
- Stack or collapse tables intelligently
- Keep important actions accessible
- Prevent horizontal overflow
- Preserve readable receipt preview
- Keep barcode usable

For tables on mobile, choose an appropriate design strategy:

- Responsive columns
- Horizontal scroll inside the table only
- Card/row transformation

Do not allow the entire page to horizontally scroll.

---

# 40. Mobile Receipt UX

Mobile priority:

1. Receipt information
2. Customer information
3. Items
4. Totals
5. Preview
6. Save
7. Print/PDF

Use sticky actions only when they improve usability and do not cover content.

Ensure:

- Touch targets are large enough
- Buttons do not overflow
- Barcode remains readable
- Amount remains prominent

---

# 41. Accessibility

Use:

- Semantic HTML
- Real buttons
- Real links
- Labels
- Accessible inputs
- Keyboard navigation
- Visible focus states
- Appropriate ARIA only when necessary
- Strong color contrast
- Meaningful alt text
- Reduced-motion support

Never use a `<div>` as a button when `<button>` is appropriate.

Do not communicate payment status through color alone.

---

# 42. Animations

Use subtle premium micro-interactions:

- Page entrance
- Button hover
- Button press
- Row hover
- Input focus
- Add-item transition
- Save confirmation
- Preview updates
- Modal transitions

Use the existing animation library if present.

Do not install a new animation library unnecessarily.

Respect:

```css
prefers-reduced-motion
```

Avoid:

- Bouncing UI
- Flashy particles
- Excessive parallax
- Long transitions
- Layout-shifting animation

---

# 43. Advanced Effects

If the Stitch design contains:

- Three.js
- WebGL
- Particles
- Animated backgrounds
- SVG animation
- Parallax
- Complex gradients
- Glass effects

implement them only when they materially contribute to the approved design.

For a receipt-making product, prioritize document clarity and usability over decorative effects.

---

# 44. Three.js / WebGL Rules

If a Stitch design unexpectedly includes 3D:

1. Inspect existing 3D infrastructure.
2. Reuse existing libraries.
3. Do not install duplicate 3D libraries.
4. Isolate the canvas.
5. Prevent canvas overflow.
6. Handle resizing.
7. Manage z-index deliberately.
8. Keep UI clickable.
9. Avoid excessive continuous rendering.
10. Provide a fallback if WebGL is unavailable.
11. Respect reduced motion.
12. Never let the canvas break the receipt workflow.

---

# 45. Images and Assets

Use provided Stitch/project assets where available.

Inspect:

- Logos
- SVGs
- Icons
- Fonts
- Images
- Background assets

Do not replace a correct existing asset with a random placeholder.

For the receipt product, avoid unnecessary imagery unless the Stitch design explicitly calls for it.

---

# 46. Icons

Reuse the existing icon library.

If none exists, use one coherent library rather than mixing several.

Good candidates:

- Lucide
- Heroicons
- Phosphor

Do not manually draw random icons if an established icon system exists.

---

# 47. Print/PDF Architecture Rule

Use one shared receipt data model and one primary receipt document component whenever possible.

Target architecture:

```text
Receipt Data
    ↓
ReceiptDocument
    ├── Screen Preview
    ├── Print Layout
    └── PDF Export
```

This minimizes discrepancies between what users see and what customers receive.

---

# 48. Security

Never expose:

- API secrets
- Database credentials
- Private keys
- Environment secrets
- Service credentials

Do not place sensitive backend logic in frontend code.

Do not fabricate server-side verification.

If backend/API integration exists, use the existing service architecture.

---

# 49. No Fake Functionality

Do not create fake:

- Save success
- PDF generation
- Print completion
- Payment status
- Database persistence
- Receipt history
- Customer lookup

If a backend service is not available, clearly isolate mock/demo data and make the architecture easy to replace.

Never make a UI appear to save data permanently if it does not.

---

# 50. Performance

Avoid:

- Massive assets
- Unnecessary dependencies
- Excessive DOM
- Expensive animations
- Excessive blur
- Continuous rendering
- Unnecessary API calls
- Unnecessary rerenders

For large receipt histories:

- Use pagination
- Consider virtualization only if genuinely needed

Keep the receipt editor fast even with many line items.

---

# 51. Implementation Workflow

Follow this workflow exactly.

## STEP 1 — Analyze Stitch

Identify:

- Screens
- Sections
- Layout
- Components
- Typography
- Colors
- Spacing
- Icons
- Assets
- Interactions
- Animations
- Responsive behavior

Create an implementation map mentally before coding.

---

## STEP 2 — Inspect Repository

Search for:

- Existing layouts
- Existing components
- Existing Tailwind setup
- Existing receipt/invoice code
- Existing data services
- Existing routing
- Existing utilities

Do not duplicate what already exists.

---

## STEP 3 — Map Stitch to Existing Architecture

Example:

```text
Stitch Header
→ Existing Header

Stitch Button
→ Existing Button

Stitch Table
→ Existing Table

New Receipt Form
→ Create ReceiptForm

New Receipt Document
→ Create ReceiptDocument

New Barcode
→ Create ReceiptBarcode
```

---

## STEP 4 — Build Structure

Implement:

1. Page shell
2. Main containers
3. Sections
4. Grids
5. Form structure
6. Receipt preview
7. Tables
8. Actions

Do not begin with tiny visual details.

---

## STEP 5 — Visual Fidelity Pass

Tune:

- Typography
- Spacing
- Widths
- Heights
- Borders
- Radius
- Shadows
- Colors
- Alignment
- Icons
- Preview proportions

Use arbitrary Tailwind values where genuinely required for fidelity.

Example:

```jsx
className="max-w-[1180px] rounded-[22px]"
```

Do not abuse arbitrary values.

---

## STEP 6 — Functional Pass

Implement:

- Dynamic items
- Calculations
- Validation
- Receipt number
- Date/time
- Barcode
- Save
- Preview
- Print
- PDF
- History
- Details

Connect to existing backend services when available.

---

## STEP 7 — Interaction Pass

Implement:

- Hover
- Focus
- Active
- Add/remove item
- Dropdowns
- Modals
- Toasts
- Save state
- Preview updates

---

## STEP 8 — Responsive Pass

Test mobile, tablet and desktop.

Do not assume the desktop layout simply shrinks.

Explicitly decide:

- Grid behavior
- Form stacking
- Table behavior
- Preview scaling
- Action placement
- Navigation
- Sticky elements

---

## STEP 9 — Print/PDF Pass

Verify:

- Receipt margins
- Paper proportions
- Barcode
- Totals
- Tables
- Page breaks
- Fonts
- Alignment
- No application chrome

---

## STEP 10 — Edge Case Pass

Test:

- One item
- Many items
- Long item names
- Long customer names
- Long addresses
- Large amounts
- Decimal amounts
- Zero discount
- Large discount
- Missing optional fields
- Empty receipt
- Mobile widths
- Long receipt
- Very long notes
- Slow loading

---

## STEP 11 — Error Check

Before completion inspect:

- Build errors
- Runtime errors
- Console errors
- Broken imports
- React warnings
- Invalid JSX
- Tailwind compilation problems
- Missing keys
- Broken routes
- PDF errors
- Barcode errors

Fix all errors introduced by the implementation.

---

# 52. Visual QA

If browser/screenshot tooling is available, use it.

Compare the implementation to the Stitch design at:

### Macro

- Overall composition
- Main proportions
- Section order
- Content width

### Component

- Cards
- Inputs
- Tables
- Buttons
- Receipt document
- Barcode
- Actions

### Micro

- Padding
- Margins
- Font size
- Line height
- Radius
- Borders
- Shadows
- Icon sizes
- Letter spacing

### Responsive

- Mobile
- Tablet
- Desktop

Repeat:

**Inspect → Implement → Render → Compare → Adjust**

until major mismatches are removed.

---

# 53. UI Break Prevention

Before completion explicitly check for:

- Horizontal overflow
- Broken tables
- Text clipping
- Overlapping controls
- Broken mobile layouts
- Incorrect z-index
- Dropdown collisions
- Modal overflow
- Sticky action overlap
- Barcode overflow
- Receipt preview clipping
- Long customer names breaking layout
- Large numbers breaking totals
- Images stretching
- Print clipping
- PDF content clipping

---

# 54. Quality Gate

Do not declare completion until:

```text
[ ] Stitch design analyzed
[ ] Existing project inspected
[ ] Existing architecture preserved
[ ] Existing reusable components reused
[ ] React implementation complete
[ ] Tailwind CSS used consistently
[ ] No unnecessary styling system introduced
[ ] No unnecessary dependencies added
[ ] Receipt form works
[ ] Dynamic items work
[ ] Calculations work
[ ] Receipt number works
[ ] Date/time work
[ ] Barcode works
[ ] Preview updates correctly
[ ] Save behavior is connected correctly
[ ] Receipt history works where backend/data exists
[ ] Receipt details work where applicable
[ ] Print layout works
[ ] PDF export works or is cleanly integrated
[ ] Mobile responsive
[ ] Tablet responsive
[ ] Desktop responsive
[ ] No horizontal overflow
[ ] No text clipping
[ ] No overlapping UI
[ ] No console errors
[ ] No build errors
[ ] No React warnings introduced
[ ] Accessibility considered
[ ] Performance considered
[ ] Visual QA completed
```

---

# 55. Most Important Principles

### 1. Stitch fidelity

The approved Stitch design is the visual source of truth.

### 2. Existing architecture

Reuse the application's existing architecture before creating new abstractions.

### 3. Tailwind first

Use Tailwind CSS consistently.

### 4. Product functionality

Build a real receipt workflow, not a static visual mockup.

### 5. Shared receipt document

Preview, print and PDF should derive from the same receipt data/document structure.

### 6. Responsive by design

Do not implement only the screenshot dimensions.

### 7. Accessibility

Premium design must remain usable.

### 8. Performance

Visual effects must never make the receipt workflow slow.

### 9. No fake functionality

Never pretend something was saved, generated, printed, or persisted when it was not.

### 10. Verify before finishing

Always perform a final visual, functional, responsive and technical QA pass.

---

# 56. Expected Behavior When Invoked

When the user provides:

- Google Stitch screen
- Stitch project
- Screenshot
- Exported Stitch code
- Design reference
- Design image
- UI requirements

and asks for implementation:

1. Understand the design.
2. Inspect the React project.
3. Inspect the Tailwind configuration.
4. Identify reusable components.
5. Identify existing receipt/business logic.
6. Map the Stitch design to the existing architecture.
7. Implement the UI using React + Tailwind.
8. Build functional receipt interactions.
9. Implement barcode generation from receipt number + date.
10. Implement responsive behavior.
11. Implement print/PDF-ready receipt output.
12. Implement loading/empty/error/success states.
13. Test edge cases.
14. Run/build the application.
15. Fix errors.
16. Perform visual QA.
17. Iterate on visual mismatches.
18. Only then declare the implementation complete.

---

# 57. Final Instruction

The target is:

> **A production-ready, responsive, premium, pixel-accurate Mirza Innovations Receipt Maker implemented in React JS + Tailwind CSS, with real receipt creation functionality, dynamic financial calculations, receipt-number/date barcode generation, professional receipt preview, print/PDF output, reusable architecture, and zero avoidable UI breaks.**

Do not create a generic invoicing template.

Do not create a static Stitch clone.

Build the actual product represented by the design.
