"use client"

import { useDeferredValue, useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { toast } from "sonner"
import { ChevronDown, ClipboardCopy, Moon, Share2, Sun } from "lucide-react"
import { MdRenderer } from "@/components/md-renderer"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PRESETS } from "@/lib/presets"
import { decodeMarkdown, encodeMarkdown } from "@/lib/share"
import { MARKDOWN_UI_SPEC } from "@/lib/spec"
import { cn } from "@/lib/utils"

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      <Sun className="h-4 w-4 dark:hidden" />
      <Moon className="h-4 w-4 hidden dark:block" />
    </Button>
  )
}

function handleTab(e: React.KeyboardEvent<HTMLTextAreaElement>) {
  if (e.key !== "Tab") return
  e.preventDefault()
  const el = e.currentTarget
  const { selectionStart, selectionEnd, value } = el
  if (!document.execCommand("insertText", false, "  ")) {
    el.value = value.slice(0, selectionStart) + "  " + value.slice(selectionEnd)
    el.selectionStart = el.selectionEnd = selectionStart + 2
    el.dispatchEvent(new Event("input", { bubbles: true }))
  }
}

export function Editor() {
  const [markdown, setMarkdown] = useState(PRESETS[0].content)
  const deferred = useDeferredValue(markdown)
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit")

  // Restore from URL hash on mount — reading a browser-only API is exactly
  // what useEffect is for; the setState call here is intentional initialization.
  useEffect(() => {
    const hash = window.location.hash
    const match = hash.match(/^#md=(.+)/)
    if (match) {
      const decoded = decodeMarkdown(match[1])
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (decoded) setMarkdown(decoded)
    }
  }, [])

  // Token stats — the USP made visible
  const dslTokens = Math.ceil(markdown.length / 4)
  // Count component blocks (:::tag and ::tag lines) and apply per-block JSX overhead
  // Calibrated: a typical Shadcn component in JSX vs DSL is ~50 extra tokens of boilerplate
  const blocks = (markdown.match(/^(:::\w|::\w)/gm) ?? []).length
  const jsxTokens = dslTokens + blocks * 50
  const ratio = dslTokens > 0 ? (jsxTokens / dslTokens).toFixed(1) : "—"

  function handleShare() {
    const encoded = encodeMarkdown(markdown)
    const url = `${window.location.origin}/#md=${encoded}`
    navigator.clipboard.writeText(url)
    window.history.replaceState(null, "", `/#md=${encoded}`)
    toast.success("Share link copied")
  }

  function handleCopyAsPrompt() {
    const prompt = `You write UIs using the markdown-ui DSL. The spec is below. Edit the current document as instructed, then return the full updated file.

${MARKDOWN_UI_SPEC}

---

Current document:

${markdown}`
    navigator.clipboard.writeText(prompt)
    toast.success("Prompt copied to clipboard")
  }

  function loadPreset(content: string, name: string) {
    setMarkdown(content)
    window.history.replaceState(null, "", window.location.pathname)
    toast.success(`Loaded "${name}"`)
  }

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden">
      {/* App bar */}
      <header className="flex shrink-0 items-center gap-3 border-b px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold tracking-tight">markdown-ui</span>
          <span className="hidden text-xs text-muted-foreground sm:inline">UI language for AI</span>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-1.5">
              Examples <ChevronDown className="h-3.5 w-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {PRESETS.map((p) => (
              <DropdownMenuItem key={p.name} onClick={() => loadPreset(p.content, p.name)}>
                {p.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={handleShare} className="gap-1.5">
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Share</span>
          </Button>
          <Button variant="ghost" size="sm" onClick={handleCopyAsPrompt} className="gap-1.5">
            <ClipboardCopy className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Copy as prompt</span>
          </Button>
          <ThemeToggle />
        </div>
      </header>

      {/* Mobile tab switcher */}
      <div className="flex shrink-0 border-b md:hidden">
        <button
          className={cn(
            "flex-1 px-4 py-2 text-sm font-medium transition-colors",
            mobileTab === "edit" ? "border-b-2 border-primary" : "text-muted-foreground",
          )}
          onClick={() => setMobileTab("edit")}
        >
          Edit
        </button>
        <button
          className={cn(
            "flex-1 px-4 py-2 text-sm font-medium transition-colors",
            mobileTab === "preview" ? "border-b-2 border-primary" : "text-muted-foreground",
          )}
          onClick={() => setMobileTab("preview")}
        >
          Preview
        </button>
      </div>

      {/* Main content */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Editor pane */}
        <div
          className={cn(
            "flex flex-col border-r",
            mobileTab === "preview" ? "hidden md:flex md:w-1/2" : "flex flex-1 md:w-1/2 md:flex-none",
          )}
        >
          <div className="flex shrink-0 items-center justify-between border-b px-4 py-2">
            <span className="text-xs font-medium text-muted-foreground">Markdown</span>
            <span className="tabular-nums text-xs text-muted-foreground">
              ~{dslTokens.toLocaleString()} tokens · ~{jsxTokens.toLocaleString()} as JSX ({ratio}×)
            </span>
          </div>
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            onKeyDown={handleTab}
            className="min-h-0 flex-1 resize-none bg-background p-4 font-mono text-sm leading-relaxed outline-none placeholder:text-muted-foreground"
            placeholder="Write markdown here..."
            spellCheck={false}
          />
        </div>

        {/* Preview pane */}
        <div
          className={cn(
            "flex flex-col",
            mobileTab === "edit" ? "hidden md:flex md:flex-1" : "flex flex-1",
          )}
        >
          <div className="flex shrink-0 items-center border-b px-4 py-2">
            <span className="text-xs font-medium text-muted-foreground">Preview</span>
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            <div className="p-6">
              <MdRenderer markdown={deferred} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
