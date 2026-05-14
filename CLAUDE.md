# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A side-by-side markdown editor + live preview for a custom DSL that maps markdown syntax directly to Shadcn UI components. Write DSL in the left pane, see rendered Shadcn components on the right in real time.

## Commands

```bash
pnpm dev          # start dev server with Turbopack at localhost:3000
pnpm build        # production build
pnpm lint         # ESLint
pnpm format       # Prettier
pnpm typecheck    # tsc --noEmit (use this to verify changes compile)
```

Add Shadcn components with:
```bash
pnpm dlx shadcn@latest add <component>
```

## Architecture

```
app/page.tsx  →  components/editor.tsx  →  components/md-renderer.tsx
                                                ↑
                                          lib/md-parser.ts
```

**`lib/md-parser.ts`** — custom line-by-line tokenizer. Takes a markdown string, returns a typed `MdNode[]` AST. No third-party markdown library. Supports standard markdown plus the custom extension syntax below.

**`components/md-renderer.tsx`** — walks the AST and renders each node as the corresponding Shadcn component. Recursive (cards/accordions/tabs can contain nested markdown). AST is memoized with `useMemo`.

**`components/editor.tsx`** — split-pane UI: textarea on the left, live `<MdRenderer>` on the right.

`lib/md-parser.ts` and `components/md-renderer.tsx` are the core. If you extend the DSL, update both files together.

### Custom markdown syntax

Block containers (have a body):
```
:::card{title="..." description="..."}
content
:::

:::alert{variant="destructive" title="..."}
body
:::

:::accordion
#### Section title
body
:::

:::tabs{default="tab-name"}
#### Tab Name
body
:::
```

Self-closing leaf blocks:
```
::progress{value=72 label="Uploading..."}
::skeleton{lines=3 avatar}
::separator
```

Callouts (map to Shadcn `Alert`):
```
> [!NOTE] Title
> [!TIP] Title
> [!WARNING] Title
> [!DANGER] Title
```

### Security

`parseInline` in `md-parser.ts` uses `dangerouslySetInnerHTML`. Link URLs are validated by `isSafeUrl()` — only `http:`, `https:`, and `mailto:` protocols are allowed. Any change to `parseInline` must maintain this guarantee.
