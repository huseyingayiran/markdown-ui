export const MARKDOWN_UI_SPEC = `# markdown-ui DSL spec

markdown-ui is a markdown superset that renders to production Shadcn UI components. Write DSL, get real React UI. No JSX, no imports, no \`use client\`.

## Grammar

**Standard markdown** works as-is: headings, paragraphs, bold/italic, inline code, links, lists, tables, fenced code blocks, blockquotes.

**Block containers** wrap a body:
\`\`\`
:::tag{props}
body (any markdown or nested components)
:::
\`\`\`

**Leaf blocks** are self-closing:
\`\`\`
::tag{props}
\`\`\`

**Props** on any block or leaf:
- String: \`key="value"\`
- Number: \`key={42}\`
- Boolean: \`key={true}\` or bare \`key\`
- Array/object: \`key={[1,2,3]}\` or \`key={"a":1}\`

**Sections** inside multi-section blocks (accordion, tabs, carousel, etc.):
\`\`\`
#### Section Label
section body
#### Another Section
body
\`\`\`

**Slots** inside overlay blocks (dialog, sheet, drawer, popover):
\`\`\`
#### slot:trigger
Trigger text
#### slot:content
Content here
\`\`\`

**Callout blockquotes** (map to Shadcn Alert):
\`\`\`
> [!NOTE] Title
> [!TIP] Title
> [!WARNING] Title
> [!DANGER] Title
\`\`\`

---

## Component catalog

### Display

\`\`\`
::separator
::badge{label="Beta" variant="secondary"}           # variant: default|secondary|destructive|outline
::avatar{src="https://..." fallback="AB"}
::spinner
::kbd{text="⌘K"}
::label{text="Field label" for="input-id"}
::progress{value=72 label="Uploading..."}           # value 0–100
::skeleton{lines=3 avatar}                          # props: lines, avatar, card
::empty{title="No results" description="Try a different search" icon="search"}
\`\`\`

### Containers

\`\`\`
:::card{title="Title" description="Subtitle" footer="Footer text"}
body markdown
:::

:::alert{variant="destructive" title="Error"}
Alert body text
:::

:::field{label="Label" description="Helper text"}
::input{id="x" placeholder="..."}
:::

:::collapsible{id="c1" title="Advanced settings"}
body
:::

:::aspect-ratio{ratio={16/9}}
body
:::

:::scroll-area{height="200px"}
body
:::
\`\`\`

### Overlays (trigger → opens overlay)

\`\`\`
:::dialog{id="d1" title="Title" description="Subtitle"}
#### slot:trigger
Open
#### slot:content
body
:::

:::alert-dialog{id="a1" title="Are you sure?" description="This cannot be undone."}
#### slot:trigger
Delete
:::

:::sheet{id="s1" title="Settings" side="right"}
#### slot:trigger
Open
#### slot:content
body
:::

:::drawer{id="dr1" title="Title"}
#### slot:trigger
Open
#### slot:content
body
:::

:::popover{id="p1"}
#### slot:trigger
Open
#### slot:content
body
:::

:::hover-card
#### slot:trigger
Hover me
#### slot:content
body
:::

:::tooltip
#### slot:trigger
Hover me
#### slot:content
Tooltip text
:::
\`\`\`

### Multi-section

\`\`\`
:::accordion
#### Section One
body
#### Section Two
body
:::

:::tabs{default="first"}
#### First Tab
body
#### Second Tab
body
:::

:::carousel
#### Slide One
body
#### Slide Two
body
:::

:::resizable{direction="horizontal"}
#### Left Panel
body
#### Right Panel
body
:::

:::navigation-menu
#### Products
link body or nested content
#### About
:::

:::menubar
#### File
- New
- Open
---
- Save
#### Edit
- Undo
- Redo
:::

:::breadcrumb
#### Home
#### Products
#### Laptops
:::

:::command
#### Suggestions
- Calendar
- Search
#### Settings
- Profile
- Billing
:::

:::dropdown-menu{id="dm1"}
#### slot:trigger
Open menu
#### Option One
#### Option Two
:::

:::context-menu{id="cm1"}
#### slot:trigger
Right-click me
#### Cut
#### Copy
#### Paste
:::

:::sidebar{title="Navigation"}
#### Getting started
- Introduction
- Installation
#### Components
- Button
- Card
:::
\`\`\`

### Form inputs

\`\`\`
::button{label="Submit" variant="outline" size="sm" disabled}
# variant: default|destructive|outline|secondary|ghost|link
# size: default|sm|lg|icon

::input{id="f1" label="Email" type="email" placeholder="you@example.com" default=""}
::textarea{id="t1" placeholder="Bio..." rows={4} default=""}
::checkbox{id="c1" label="Accept terms" default={true}}
::switch{id="s1" label="Dark mode" default={false}}
::slider{id="sl1" label="Volume" min={0} max={100} step={5} default={50}}
::toggle{id="tog1" label="Bold" variant="outline"}
::calendar{id="cal1"}
::date-picker{id="dp1" label="Start date"}
::input-otp{id="otp1" length={6}}
::pagination{id="pg1" total={10} current={1}}
::sonner{title="Saved" description="Changes saved." variant="success"}
# sonner variant: default|success|error|warning

:::select{id="sel1" placeholder="Choose..."}
#### Option A
value-a
#### Option B
value-b
:::

:::radio-group{id="rg1" default="b"}
#### Plan A — Free
a
#### Plan B — $9/mo
b
:::

:::combobox{id="cb1" placeholder="Search framework..."}
#### Next.js
#### SvelteKit
#### Astro
:::

:::toggle-group{id="tg1" variant="outline"}
#### Left
left
#### Center
center
#### Right
right
:::
\`\`\`

### Data

\`\`\`
::chart{type="bar" data={[{"label":"Jan","value":420},{"label":"Feb","value":580}]}}
# type: bar|pie|donut

::data-table{columns={["Name","Role"]} data={[{"Name":"Alice","Role":"Admin"},{"Name":"Bob","Role":"Editor"}]}}
\`\`\`

---

## Constraints

- No JavaScript, no \`<script>\`, no event handlers beyond what the DSL defines.
- Links must use \`http:\`, \`https:\`, or \`mailto:\` protocols.
- Each form element \`id\` must be unique within a document.
- Components do not share state across the document.
- Nesting: block containers can nest inside other block containers' bodies.
- Close every \`:::\` block with \`:::\` on its own line.

---

## Examples

### Card with a chart

\`\`\`
:::card{title="Monthly Revenue" description="Last 3 months"}
::chart{type="bar" data={[{"month":"Apr","value":5100},{"month":"May","value":6900},{"month":"Jun","value":8400}]}}
:::
\`\`\`

### Login form

\`\`\`
:::card{title="Sign in" description="Enter your credentials"}
::input{id="email" label="Email" type="email" placeholder="you@example.com"}
::input{id="pass" label="Password" type="password" placeholder="••••••••"}
::checkbox{id="remember" label="Stay signed in"}
::button{label="Sign in"}
:::
\`\`\`

### Tabbed content

\`\`\`
:::tabs{default="overview"}
#### Overview
High-level summary here.
#### Details
Detailed content here, including **bold** and lists.
#### Code
\\\`\\\`\\\`
const hello = "world"
\\\`\\\`\\\`
:::
\`\`\`
`
