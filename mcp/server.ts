import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { z } from "zod"
import { parseMarkdown, type MdNode } from "../lib/md-parser.js"
import { encodeMarkdown } from "../lib/share.js"
import { MARKDOWN_UI_SPEC } from "../lib/spec.js"

const server = new McpServer({
  name: "markdown-ui",
  version: "0.1.0",
})

server.tool(
  "render_ui",
  "Render a markdown-ui DSL string as a live Shadcn UI preview. Returns a localhost URL to open in the browser and the parsed AST.",
  {
    markdown: z.string().describe("markdown-ui DSL string to render"),
    title: z.string().optional().describe("optional document title for display"),
  },
  async ({ markdown, title: _title }) => {
    const encoded = encodeMarkdown(markdown)
    const url = `http://localhost:3000/#md=${encoded}`

    const ast = parseMarkdown(markdown)
    const componentTypes = [...new Set(ast.map((n: MdNode) => n.type))]
    const dslTokens = Math.ceil(markdown.length / 4)
    const blocks = (markdown.match(/^(:::\w|::\w)/gm) ?? []).length
    const jsxTokens = dslTokens + blocks * 50

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            {
              url,
              stats: {
                chars: markdown.length,
                approx_dsl_tokens: dslTokens,
                approx_jsx_tokens: jsxTokens,
                jsx_overhead_ratio: dslTokens > 0 ? +(jsxTokens / dslTokens).toFixed(1) : 0,
                components_used: componentTypes,
              },
              ast,
            },
            null,
            2,
          ),
        },
      ],
    }
  },
)

server.tool(
  "render_inline",
  "Return a markdown-ui DSL string in a stable shape that a host application can detect and render inline via MdRenderer. Use this when the host (e.g. LibreChat) renders tool results directly rather than as browser URLs.",
  {
    markdown: z.string().describe("markdown-ui DSL string to render inline"),
  },
  async ({ markdown }) => ({
    content: [
      {
        type: "text" as const,
        text: JSON.stringify({ kind: "md-ui", source: markdown }),
      },
    ],
  }),
)

server.tool(
  "get_spec",
  "Return the full markdown-ui DSL specification. Use this when you need the complete component catalog and grammar reference to write valid DSL.",
  {},
  async () => ({
    content: [{ type: "text" as const, text: MARKDOWN_UI_SPEC }],
  }),
)

const transport = new StdioServerTransport()
await server.connect(transport)
