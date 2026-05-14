import { MdRenderer } from "@/components/md-renderer"

const SHOWCASE = `
# Shadcn UI Component Showcase

## Display

::badge{label="New" variant="outline"}
::badge{label="Success" variant="secondary"}

::avatar{fallback="JD"}

::spinner

::kbd{text="⌘K"}

::label{text="Email address" for="email"}

::progress{value=72 label="Uploading..."}

:::skeleton{card}
:::

## Layout Containers

:::card{title="Card Title" description="Card description"}
This is the card **body** with *markdown* support.
:::

:::card{title="Card with Footer" description="Sub-heading" footer="Updated 2 min ago"}
Card content here.
:::

:::aspect-ratio{ratio={1.778}}
![placeholder](https://placeholder.com/400x225)
:::

:::scroll-area{height="100px"}
Line 1
Line 2
Line 3
Line 4
Line 5
Line 6
Line 7
Line 8
:::

:::empty{title="No results found" description="Try adjusting your search." icon="search"}
:::

:::item{variant="outline" title="Item Title" description="Item description text goes here."}
:::

:::field{label="Email" description="We'll never share your email."}
::input{id="field-email" type="email" placeholder="Enter your email"}
:::

:::button-group
::button{label="Bold" variant="outline"}
::button{label="Italic" variant="outline"}
::button{label="Underline" variant="outline"}
:::

## Overlays & Dialogs

:::dialog{id="dlg1" title="Edit Profile" description="Make changes to your profile here."}
#### slot:trigger
Edit Profile
#### slot:content
::input{id="dlg-name" label="Name" placeholder="Your name" default="John Doe"}
::input{id="dlg-email" label="Email" placeholder="Email" type="email"}
:::

:::alert-dialog{id="adlg1" title="Are you absolutely sure?" description="This action cannot be undone. This will permanently delete your account."}
#### slot:trigger
Delete Account
:::

:::sheet{id="sh1" title="Edit Profile" description="Make changes to your profile here." side="right"}
#### slot:trigger
Open Sheet
#### slot:content
::input{id="sh-name" label="Name" placeholder="Your name"}
::switch{id="sh-notif" label="Email notifications"}
:::

:::drawer{id="dr1" title="Edit Profile" description="Make changes to your profile here."}
#### slot:trigger
Open Drawer
#### slot:content
::input{id="dr-name" label="Name" placeholder="Your name"}
:::

:::popover{id="pop1"}
#### slot:trigger
Open Popover
#### slot:content
Place content here inside the popover.
:::

:::hover-card
#### slot:trigger
@username
#### slot:content
**John Doe**
Joined December 2021
:::

:::tooltip
#### slot:trigger
Hover me
#### slot:content
This is a tooltip
:::

:::collapsible{id="col1" title="Click to expand"}
Hidden content revealed on expand!

- Item 1
- Item 2
- Item 3
:::

## Navigation

:::breadcrumb
#### Home
#### Products
#### Category
#### Current Page
:::

:::navigation-menu
#### Home
#### Products
- Electronics
- Clothing
- Books
#### About
:::

:::menubar
#### File
- New File
- Open
---
- Save
- Save As
#### Edit
- Undo
- Redo
---
- Cut
- Copy
- Paste
#### View
- Zoom In
- Zoom Out
:::

:::dropdown-menu
#### slot:trigger
Open Menu
#### Profile
#### Settings
#### ---
#### Sign Out
:::

:::context-menu
#### slot:trigger
Right-click me
#### Copy
#### Paste
#### ---
#### Delete
:::

## Accordion & Tabs

:::accordion
#### Getting Started
Install the package with **pnpm add shadcn**.
#### Configuration
Configure your project using the CLAUDE.md guide.
#### Deployment
Deploy to Vercel with one click.
:::

:::tabs{default="account"}
#### Account
Manage your account settings and preferences.
#### Password
Change your password and security settings.
#### Notifications
Configure your notification preferences.
:::

## Carousel & Resizable

:::carousel
#### Slide 1
First slide content with **markdown** support.
#### Slide 2
Second slide content with a list:
- Item A
- Item B
#### Slide 3
Third slide content.
:::

:::resizable
#### Left Panel
Left panel content goes here.
#### Right Panel
Right panel content goes here.
:::

## Command

:::command
#### group:Suggestions
- Calendar
- Search Emoji
- Calculator
#### group:Settings
- Profile
- Billing
- Settings
:::

## Form Inputs

::input{id="inp1" label="Username" placeholder="Enter username" default="johndoe"}
::input{id="inp2" label="Password" type="password" placeholder="Enter password"}
::textarea{id="ta1" placeholder="Tell us about yourself..." rows={4}}

::checkbox{id="chk1" label="Accept terms and conditions"}
::checkbox{id="chk2" label="Subscribe to newsletter" default={true}}

::switch{id="sw1" label="Enable notifications"}
::switch{id="sw2" label="Dark mode" default={true}}

::slider{id="sl1" label="Volume" min={0} max={100} default={60}}
::slider{id="sl2" label="Price Range" min={0} max={1000} default={250}}

::toggle{id="tgl1" label="Bold" variant="outline"}

:::toggle-group{id="tg1"}
#### Left
left
#### Center
center
#### Right
right
:::

:::radio-group{id="rg1"}
#### Default
default
#### Comfortable
comfortable
#### Compact
compact
:::

:::select{id="sel1" placeholder="Select a fruit"}
#### Apple
apple
#### Banana
banana
#### Cherry
cherry
#### Grape
grape
:::

:::native-select{id="ns1"}
#### Option 1
opt1
#### Option 2
opt2
#### Option 3
opt3
:::

:::combobox{id="cb1" placeholder="Search framework..."}
#### Next.js
#### SvelteKit
#### Nuxt.js
#### Remix
#### Astro
:::

::calendar{id="cal1"}

::date-picker{id="dp1" label="Pick a date"}

::input-otp{id="otp1" length={6}}

## Pagination

::pagination{id="pg1" total={10} current={3}}

## Alerts & Callouts

:::alert{variant="default" title="Heads up!"}
You can add components to your app using the CLI.
:::

:::alert{variant="destructive" title="Error"}
Your session has expired. Please log in again.
:::

> [!NOTE] Information
> This is a note callout with useful information.

> [!TIP] Pro Tip
> Use keyboard shortcuts to speed up your workflow.

> [!WARNING] Warning
> This action will affect all users in your organization.

> [!DANGER] Danger
> This is a destructive action that cannot be undone.

## Sidebar

:::sidebar{title="My App"}
#### group:Main
- Dashboard
- Analytics
- Reports
#### group:Settings
- Profile
- Billing
- Security
:::

## Sonner (Toast)

::sonner{title="Document saved" description="Your changes have been saved." variant="success"}
::sonner{title="Upload failed" description="The file could not be uploaded." variant="error"}
::sonner{title="New message" description="You have a new message from John."}

## Chart (SVG)

::chart{type="bar" title="Monthly Revenue" data={[{"month":"Jan","value":65},{"month":"Feb","value":85},{"month":"Mar","value":70},{"month":"Apr","value":90},{"month":"May","value":110},{"month":"Jun","value":95}]}}

::chart{type="line" title="User Growth" data={[{"week":"W1","value":120},{"week":"W2","value":145},{"week":"W3","value":160},{"week":"W4","value":190}]}}

::chart{type="pie" title="Traffic Sources" data={[{"source":"Organic","value":45},{"source":"Direct","value":25},{"source":"Referral","value":20},{"source":"Social","value":10}]}}

## Data Table

::data-table{columns={["Name","Role","Status"]} data={[{"Name":"Alice Johnson","Role":"Admin","Status":"Active"},{"Name":"Bob Smith","Role":"Editor","Status":"Active"},{"Name":"Carol White","Role":"Viewer","Status":"Inactive"}]}}
`

export default function ShowcasePage() {
  return (
    <div className="container max-w-3xl mx-auto py-8 px-4">
      <MdRenderer markdown={SHOWCASE} />
    </div>
  )
}
