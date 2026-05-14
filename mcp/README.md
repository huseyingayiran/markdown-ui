# markdown-ui MCP server

Exposes two tools so Claude (and other MCP-compatible agents) can render `markdown-ui` DSL:

| Tool | What it does |
|---|---|
| `render_ui` | Encodes DSL → returns a `localhost:3000` preview URL + parsed AST + token stats |
| `get_spec` | Returns the full DSL grammar + component catalog — drop into system prompt |

## Prerequisites

1. `pnpm dev` must be running (serves the playground at `localhost:3000`)
2. Node ≥ 20

## Setup — Claude Desktop

Add to `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "markdown-ui": {
      "command": "pnpm",
      "args": ["--dir", "/ABSOLUTE/PATH/TO/markdown-ui", "mcp"]
    }
  }
}
```

Replace `/ABSOLUTE/PATH/TO/markdown-ui` with the actual path (e.g. `/Users/you/Desktop/Markdown UI/markdown-ui`).

Restart Claude Desktop after saving.

## Setup — Claude Code

Add to your project `.claude/settings.json` or run in Claude Code:

```json
{
  "mcpServers": {
    "markdown-ui": {
      "command": "pnpm",
      "args": ["--dir", "/ABSOLUTE/PATH/TO/markdown-ui", "mcp"]
    }
  }
}
```

## Usage

Once configured, you can ask Claude to render any UI. Example prompts:

- *"Use markdown-ui to render a 3-step onboarding wizard."*
- *"Create a pricing page with three tiers using markdown-ui."*
- *"Build a dashboard with a revenue chart and user table."*

Claude will call `render_ui` with the generated DSL and return a URL. Open it in your browser (with `pnpm dev` running) to see the result.

## Tools

### `render_ui(markdown, title?)`

Returns JSON:
```json
{
  "url": "http://localhost:3000/#md=<encoded>",
  "stats": {
    "chars": 420,
    "approx_dsl_tokens": 105,
    "approx_jsx_tokens": 605,
    "jsx_overhead_ratio": 5.8,
    "components_used": ["card", "chart", "button"]
  },
  "ast": [...]
}
```

### `get_spec()`

Returns the full markdown-ui DSL spec as a markdown string. Useful when Claude needs the full component catalog without a system prompt.
