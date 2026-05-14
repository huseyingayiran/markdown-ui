export type Preset = { name: string; content: string }

export const PRESETS: Preset[] = [
  {
    name: "Kitchen sink",
    content: `# Markdown UI

Write DSL on the left, see live **Shadcn UI** components on the right.

---

## Buttons & Badges

::button{label="Primary"}
::button{label="Outline" variant="outline"}
::button{label="Destructive" variant="destructive"}
::button{label="Ghost" variant="ghost"}

::badge{label="New"}
::badge{label="Beta" variant="secondary"}
::badge{label="Deprecated" variant="destructive"}
::badge{label="Stable" variant="outline"}

---

## Callouts

> [!NOTE] Did you know?
> You can nest *any* markdown inside block components.

> [!TIP] Typed props
> Use \`{value}\` syntax for numbers, booleans, and JSON arrays.

> [!WARNING] Breaking change
> Updating the parser resets all unsaved state.

> [!DANGER] Irreversible
> Deleting an account cannot be undone.

---

## Cards

:::card{title="Invoice #0042" description="Due April 30, 2025"}
Your payment of **$1,200** is pending.

::progress{value=0 label="Payment status"}

::button{label="Pay Now" variant="outline"}
:::

:::card{title="Team Members" description="Manage access and roles"}
| Name  | Role    | Status   |
|-------|---------|----------|
| Alice | Admin   | Active   |
| Bob   | Editor  | Active   |
| Carol | Viewer  | Inactive |
:::

---

## Overlays

:::dialog{id="dlg1" title="Edit Profile" description="Make changes to your profile."}
#### slot:trigger
Edit Profile
#### slot:content
::input{id="dlg-name" label="Name" placeholder="Your name" default="Jane Doe"}
::input{id="dlg-email" label="Email" type="email" placeholder="jane@example.com"}
:::

:::alert-dialog{id="adlg1" title="Delete account?" description="This will permanently delete your account and remove all data. This action cannot be undone."}
#### slot:trigger
Delete Account
:::

:::sheet{id="sh1" title="Notifications" description="Configure how you receive alerts." side="right"}
#### slot:trigger
Open Settings
#### slot:content
::switch{id="sh-email" label="Email notifications" default={true}}
::switch{id="sh-sms" label="SMS notifications"}
::switch{id="sh-push" label="Push notifications" default={true}}
:::

---

## Form Controls

::input{id="inp-email" label="Email" type="email" placeholder="you@example.com"}
::input{id="inp-pass" label="Password" type="password" placeholder="••••••••"}
::textarea{id="ta1" placeholder="Write a short bio..." rows={3}}

::checkbox{id="chk-terms" label="I agree to the terms and conditions"}
::switch{id="sw-notify" label="Enable email notifications" default={true}}

::slider{id="sl-vol" label="Volume" default={60}}

---

## Navigation

:::tabs{default="overview"}
#### Overview
**Everything you need** in a single DSL.

Write markdown, get Shadcn.

#### Syntax
\`\`\`
::button{label="Click" variant="outline"}
:::card{title="Title"} body :::
:::dialog{id="x"} #### slot:trigger ... :::
\`\`\`

#### Changelog
- **v2** — All 56 Shadcn components
- **v1** — Initial 8 components
:::

:::accordion
#### How does the parser work?
A hand-rolled line-by-line tokenizer in \`lib/md-parser.ts\`. No third-party markdown libraries.

#### What props are supported?
String: \`key="value"\` — Number: \`key={42}\` — Boolean: \`key={true}\` — Array: \`key={[1,2,3]}\`

#### Can I nest components?
Yes. Cards can contain accordions, tabs can contain forms, and so on.
:::

---

## Data

:::card{title="Monthly Revenue"}
::chart{type="bar" data={[{"month":"Jan","value":4200},{"month":"Feb","value":5800},{"month":"Mar","value":5100},{"month":"Apr","value":7300},{"month":"May","value":6900},{"month":"Jun","value":8400}]}}
:::

::data-table{columns={["Component","Category","Interactive"]} data={[{"Component":"Button","Category":"Form","Interactive":"No"},{"Component":"Dialog","Category":"Overlay","Interactive":"Yes"},{"Component":"Select","Category":"Form","Interactive":"Yes"},{"Component":"Carousel","Category":"Display","Interactive":"Yes"}]}}

---

## Misc

::progress{value=72 label="Deploying to production..."}
::skeleton{lines=3 avatar}
::spinner`,
  },
  {
    name: "Agent response",
    content: `# Analysis Results

:::card{title="Revenue Summary" description="Q1 2025 vs Q1 2024"}
::chart{type="bar" data={[{"quarter":"Q1 2024","value":42000},{"quarter":"Q1 2025","value":67500}]}}
:::

> [!TIP] Key insight
> Q1 revenue is up **60.7%** year-over-year, driven by enterprise plan adoption.

:::card{title="Recommended next steps"}
1. Schedule review with sales team
2. Update revenue projections in financial model
3. Prepare board presentation

::button{label="Download Report" variant="outline"}
::button{label="Schedule Review"}
:::

---

## Breakdown by segment

::data-table{columns={["Segment","Q1 2024","Q1 2025","Change"]} data={[{"Segment":"Enterprise","Q1 2024":"$28,000","Q1 2025":"$49,000","Change":"+75%"},{"Segment":"Pro","Q1 2024":"$11,000","Q1 2025":"$15,000","Change":"+36%"},{"Segment":"Starter","Q1 2024":"$3,000","Q1 2025":"$3,500","Change":"+17%"}]}}

> [!NOTE] Methodology
> Revenue figures are from Stripe MRR snapshots taken on the first of each quarter.`,
  },
  {
    name: "Sign in form",
    content: `# Sign In

:::card{title="Welcome back" description="Enter your credentials to continue"}
::input{id="email" label="Email" type="email" placeholder="you@example.com"}
::input{id="password" label="Password" type="password" placeholder="••••••••"}
::checkbox{id="remember" label="Remember me for 30 days"}

::button{label="Sign in"}
:::

:::card{title="Don't have an account?"}
::button{label="Create account" variant="outline"}
::button{label="Continue with Google" variant="ghost"}
:::

> [!TIP] Demo credentials
> Use any email and password to try the form. No data is submitted.`,
  },
  {
    name: "Dashboard",
    content: `# Dashboard

:::card{title="Monthly Revenue" description="Last 6 months"}
::chart{type="bar" data={[{"month":"Jan","value":42000},{"month":"Feb","value":58000},{"month":"Mar","value":51000},{"month":"Apr","value":73000},{"month":"May","value":69000},{"month":"Jun","value":84000}]}}
:::

:::card{title="User Growth" description="Weekly active users"}
::chart{type="bar" data={[{"week":"W1","value":1200},{"week":"W2","value":1450},{"week":"W3","value":1680},{"week":"W4","value":2100},{"week":"W5","value":1950},{"week":"W6","value":2400}]}}
:::

:::card{title="Top accounts"}
::data-table{columns={["Account","Plan","MRR"]} data={[{"Account":"Acme Corp","Plan":"Enterprise","MRR":"$2,400"},{"Account":"Vercel","Plan":"Pro","MRR":"$800"},{"Account":"Linear","Plan":"Pro","MRR":"$800"},{"Account":"Notion","Plan":"Starter","MRR":"$0"}]}}
:::

> [!NOTE] Data refreshed
> Dashboard last updated 2 minutes ago.

::button{label="Export CSV" variant="outline"}
::button{label="Refresh"}`,
  },
  {
    name: "FAQ / Docs",
    content: `# Markdown UI — FAQ

> [!TIP] Getting started
> Write DSL in the left pane, see live Shadcn components on the right. No install required.

:::accordion
#### What is markdown-ui?
A custom DSL that maps markdown syntax to Shadcn UI components. Write \`:::card\` or \`::button\`, get real React components — no JSX required.

#### What components are supported?
56 Shadcn components including cards, tabs, accordions, dialogs, forms, charts, tables, and more.

#### Can I use it with AI assistants?
Yes. The DSL is designed to be generated by LLMs. Use the **Copy as prompt** button to give your assistant the spec — it'll produce valid DSL on the first try.

#### How do I share a document?
Click **Share** to generate a URL that encodes the current document. Anyone with the link sees the same content.

#### Is nesting supported?
Yes. Cards can contain accordions, tabs can contain forms, dialogs can contain any content.
:::

---

## Quick reference

\`\`\`
# Standard markdown works

::button{label="Click me" variant="outline"}
::progress{value=72 label="Loading..."}

:::card{title="Title" description="Subtitle"}
Body content here — including **bold**, *italic*, and \`code\`.
:::

:::tabs{default="first"}
#### First Tab
content
#### Second Tab
other content
:::

> [!NOTE] Title
> Callout body text.
\`\`\`

> [!WARNING] Closing blocks
> Block containers (\`:::\`) must be closed with \`:::\` on its own line. Missing a close tag swallows the rest of the document.`,
  },
  {
    name: "Status page",
    content: `# System Status

> [!NOTE] All systems operational
> Last checked: May 7, 2026 at 09:42 UTC

---

## Services

:::card{title="API"}
::progress{value=100 label="Uptime (30 days): 99.98%"}
:::

:::card{title="Web App"}
::progress{value=100 label="Uptime (30 days): 100%"}
:::

:::card{title="CDN"}
::progress{value=98 label="Uptime (30 days): 98.3%"}
:::

---

## Recent incidents

:::accordion
#### [Resolved] API latency spike — May 2, 2026
Duration: 14 minutes. Root cause: database connection pool exhaustion. Mitigation: increased pool size and added circuit breaker.

#### [Resolved] CDN outage — Apr 18, 2026
Duration: 47 minutes. Root cause: BGP route leak from upstream provider. All traffic was rerouted. Post-mortem published.

#### [Resolved] Auth service degradation — Mar 30, 2026
Duration: 8 minutes. Root cause: bad deploy. Rolled back immediately. Login success rate dropped to 67% during the window.
:::`,
  },
]
