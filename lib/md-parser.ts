export type MdNode =
  // typography
  | { type: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"; text: string }
  | { type: "p"; text: string }
  | { type: "hr" }
  | { type: "blockquote"; variant: "note" | "tip" | "warning" | "danger" | "default"; title: string; text: string }
  | { type: "codeblock"; lang: string; code: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  // display
  | { type: "separator" }
  | { type: "badge"; label: string; variant?: string }
  | { type: "avatar"; src?: string; fallback?: string }
  | { type: "spinner" }
  | { type: "kbd"; text: string }
  | { type: "label"; text: string; htmlFor?: string }
  | { type: "progress"; value: number; label?: string }
  | { type: "skeleton"; lines?: number; avatar?: boolean; card?: boolean }
  | { type: "aspect-ratio"; ratio?: number; body: string }
  | { type: "empty"; title?: string; description?: string; icon?: string; body?: string }
  | { type: "item"; variant?: string; size?: string; title?: string; description?: string; body?: string }
  | { type: "scroll-area"; body: string; height?: string }
  | { type: "chart"; chartType: string; data: unknown[]; title?: string }
  | { type: "data-table"; columns: string[]; data: Record<string, unknown>[] }
  // containers
  | { type: "alert"; variant: string; title?: string; text: string }
  | { type: "card"; title?: string; description?: string; footer?: string; body: string }
  | { type: "collapsible"; id?: string; title?: string; body: string }
  | { type: "dialog"; id?: string; title?: string; description?: string; trigger: string; content: string }
  | { type: "alert-dialog"; id?: string; title?: string; description?: string; trigger: string; action?: string; cancel?: string }
  | { type: "sheet"; id?: string; title?: string; description?: string; side?: string; trigger: string; content: string }
  | { type: "drawer"; id?: string; title?: string; description?: string; trigger: string; content: string }
  | { type: "popover"; id?: string; trigger: string; content: string }
  | { type: "hover-card"; trigger: string; content: string }
  | { type: "tooltip"; trigger: string; content: string; side?: string }
  | { type: "field"; label?: string; description?: string; body: string }
  | { type: "button-group"; orientation?: string; body: string }
  | { type: "input-group"; body: string }
  // multi-section
  | { type: "accordion"; items: { label: string; body: string }[] }
  | { type: "tabs"; defaultValue?: string; items: { label: string; body: string }[] }
  | { type: "carousel"; items: { label: string; body: string }[] }
  | { type: "resizable"; direction?: string; items: { label: string; body: string }[] }
  | { type: "navigation-menu"; items: { label: string; body: string }[] }
  | { type: "menubar"; items: { label: string; body: string }[] }
  | { type: "breadcrumb"; items: string[] }
  | { type: "command"; items: { label: string; body: string }[] }
  | { type: "dropdown-menu"; id?: string; trigger: string; items: string[] }
  | { type: "context-menu"; id?: string; trigger: string; items: string[] }
  | { type: "sidebar"; title?: string; items: { label: string; body: string }[] }
  // form inputs
  | { type: "button"; label: string; variant?: string; size?: string; disabled?: boolean; submit?: boolean; action?: string }
  | { type: "input"; id?: string; inputType?: string; placeholder?: string; default?: string; label?: string }
  | { type: "textarea"; id?: string; placeholder?: string; default?: string; rows?: number }
  | { type: "checkbox"; id?: string; label?: string; default?: boolean }
  | { type: "switch"; id?: string; label?: string; default?: boolean }
  | { type: "slider"; id?: string; min?: number; max?: number; step?: number; default?: number; label?: string }
  | { type: "toggle"; id?: string; label?: string; default?: boolean; variant?: string }
  | { type: "toggle-group"; id?: string; variant?: string; items: { label: string; value: string }[]; default?: string }
  | { type: "radio-group"; id?: string; items: { label: string; value: string }[]; default?: string }
  | { type: "select"; id?: string; placeholder?: string; items: { label: string; value: string }[]; default?: string }
  | { type: "native-select"; id?: string; items: { label: string; value: string }[] }
  | { type: "combobox"; id?: string; placeholder?: string; items: string[] }
  | { type: "calendar"; id?: string }
  | { type: "input-otp"; id?: string; length?: number; default?: string }
  | { type: "date-picker"; id?: string; label?: string }
  | { type: "pagination"; id?: string; total: number; current?: number }
  | { type: "sonner"; title: string; description?: string; variant?: string }

const CALLOUT_RE = /^> \[!(NOTE|TIP|WARNING|DANGER)\](.*)?$/i

function isSafeUrl(url: string): boolean {
  try {
    const parsed = new URL(url, "https://x")
    return ["http:", "https:", "mailto:"].includes(parsed.protocol)
  } catch {
    return false
  }
}

export function parseInline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(/:kbd\[([^\]]+)\]/g, '<kbd class="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">$1</kbd>')
    .replace(/:badge\[([^\]]+)\](?:\{([^}]*)\})?/g, (_m, label, _props) => `<span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold">${label}</span>`)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      if (!isSafeUrl(url)) return label
      const safeUrl = url.replace(/"/g, "%22")
      return `<a href="${safeUrl}" class="underline">${label}</a>`
    })
}

function parseProps(raw: string): Record<string, unknown> {
  const props: Record<string, unknown> = {}
  let i = 0
  const n = raw.length

  while (i < n) {
    while (i < n && /\s/.test(raw[i])) i++
    if (i >= n) break

    const keyStart = i
    while (i < n && /[\w-]/.test(raw[i])) i++
    const key = raw.slice(keyStart, i)
    if (!key) { i++; continue }

    while (i < n && /\s/.test(raw[i])) i++

    if (raw[i] !== "=") {
      props[key] = ""
      continue
    }
    i++

    if (raw[i] === '"') {
      i++
      const start = i
      while (i < n && raw[i] !== '"') i++
      props[key] = raw.slice(start, i)
      i++
    } else if (raw[i] === "'") {
      i++
      const start = i
      while (i < n && raw[i] !== "'") i++
      props[key] = raw.slice(start, i)
      i++
    } else if (raw[i] === "{") {
      const start = i
      let depth = 0
      while (i < n) {
        if (raw[i] === "{") depth++
        else if (raw[i] === "}") { depth--; if (depth === 0) { i++; break } }
        i++
      }
      const inner = raw.slice(start + 1, i - 1)
      try { props[key] = JSON.parse(inner) }
      catch { props[key] = raw.slice(start, i) }
    } else {
      const start = i
      while (i < n && !/\s/.test(raw[i])) i++
      props[key] = raw.slice(start, i)
    }
  }
  return props
}

function splitSections(lines: string[], marker = "####"): { label: string; body: string }[] {
  const sections: { label: string; body: string }[] = []
  let current: { label: string; bodyLines: string[] } | null = null
  for (const line of lines) {
    if (line.startsWith(marker + " ") || line === marker) {
      if (current) sections.push({ label: current.label, body: current.bodyLines.join("\n").trim() })
      current = { label: line.slice(marker.length + 1).trim(), bodyLines: [] }
    } else if (current) {
      current.bodyLines.push(line)
    }
  }
  if (current) sections.push({ label: current.label, body: current.bodyLines.join("\n").trim() })
  return sections
}

function splitSlots(bodyStr: string): { slots: Record<string, string>; sections: { label: string; body: string }[] } {
  const lines = bodyStr.split("\n")
  const slots: Record<string, string> = {}
  const sections: { label: string; body: string }[] = []
  let currentSlot: string | null = null
  let currentSection: { label: string; bodyLines: string[] } | null = null
  const slotLines: string[] = []

  const flush = () => {
    if (currentSlot !== null) {
      slots[currentSlot] = slotLines.join("\n").trim()
      slotLines.length = 0
      currentSlot = null
    }
    if (currentSection) {
      sections.push({ label: currentSection.label, body: currentSection.bodyLines.join("\n").trim() })
      currentSection = null
    }
  }

  for (const line of lines) {
    const slotMatch = line.match(/^####\s+slot:(\S+)/)
    if (slotMatch) {
      flush()
      currentSlot = slotMatch[1]
      continue
    }
    if (line.startsWith("#### ")) {
      flush()
      currentSection = { label: line.slice(5).trim(), bodyLines: [] }
      continue
    }
    if (currentSlot !== null) {
      slotLines.push(line)
    } else if (currentSection) {
      currentSection.bodyLines.push(line)
    }
  }
  flush()
  return { slots, sections }
}

function asStr(v: unknown): string {
  return typeof v === "string" ? v : ""
}

function parseBlock(lines: string[], i: number): { node: MdNode; next: number } {
  const line = lines[i]

  // fenced block  :::type{props}
  if (line.startsWith(":::")) {
    const headerMatch = line.match(/^:::(\w[\w.-]*)(\{(.+)\})?$/)
    if (headerMatch) {
      const tag = headerMatch[1]
      const props = parseProps(headerMatch[3] ?? "")
      const bodyLines: string[] = []
      let j = i + 1
      let depth = 1
      while (j < lines.length) {
        if (lines[j].match(/^:::\w/)) depth++
        if (lines[j] === ":::") { depth--; if (depth === 0) { j++; break } }
        bodyLines.push(lines[j])
        j++
      }
      const body = bodyLines.join("\n")
      const next = j

      // existing types
      if (tag === "card") {
        return { node: { type: "card", title: asStr(props.title), description: asStr(props.description), footer: asStr(props.footer), body }, next }
      }
      if (tag === "alert") {
        return { node: { type: "alert", variant: asStr(props.variant) || "default", title: asStr(props.title), text: body }, next }
      }
      if (tag === "accordion") {
        return { node: { type: "accordion", items: splitSections(bodyLines) }, next }
      }
      if (tag === "tabs") {
        const items = splitSections(bodyLines)
        const defaultValue = asStr(props.default) || asStr(props.defaultValue) || items[0]?.label.toLowerCase().replace(/\s+/g, "-")
        return { node: { type: "tabs", defaultValue, items }, next }
      }

      // overlay / dialog types
      if (tag === "dialog") {
        const { slots } = splitSlots(body)
        return { node: { type: "dialog", id: asStr(props.id), title: asStr(props.title), description: asStr(props.description), trigger: slots.trigger || "Open", content: slots.content || body }, next }
      }
      if (tag === "alert-dialog") {
        const { slots } = splitSlots(body)
        return { node: { type: "alert-dialog", id: asStr(props.id), title: asStr(props.title), description: asStr(props.description), trigger: slots.trigger || "Open", action: slots.action || asStr(props.action) || "Confirm", cancel: asStr(props.cancel) || "Cancel" }, next }
      }
      if (tag === "sheet") {
        const { slots } = splitSlots(body)
        return { node: { type: "sheet", id: asStr(props.id), title: asStr(props.title), description: asStr(props.description), side: asStr(props.side) || "right", trigger: slots.trigger || "Open", content: slots.content || body }, next }
      }
      if (tag === "drawer") {
        const { slots } = splitSlots(body)
        return { node: { type: "drawer", id: asStr(props.id), title: asStr(props.title), description: asStr(props.description), trigger: slots.trigger || "Open", content: slots.content || body }, next }
      }
      if (tag === "popover") {
        const { slots } = splitSlots(body)
        return { node: { type: "popover", id: asStr(props.id), trigger: slots.trigger || "Open", content: slots.content || body }, next }
      }
      if (tag === "hover-card") {
        const { slots } = splitSlots(body)
        return { node: { type: "hover-card", trigger: slots.trigger || "Hover", content: slots.content || body }, next }
      }
      if (tag === "tooltip") {
        const { slots } = splitSlots(body)
        return { node: { type: "tooltip", trigger: slots.trigger || "Hover", content: slots.content || body, side: asStr(props.side) }, next }
      }
      if (tag === "collapsible") {
        return { node: { type: "collapsible", id: asStr(props.id), title: asStr(props.title) || "Toggle", body }, next }
      }
      if (tag === "aspect-ratio") {
        const ratio = typeof props.ratio === "number" ? props.ratio : parseFloat(asStr(props.ratio)) || 16 / 9
        return { node: { type: "aspect-ratio", ratio, body }, next }
      }
      if (tag === "scroll-area") {
        return { node: { type: "scroll-area", body, height: asStr(props.height) || "200px" }, next }
      }
      if (tag === "empty") {
        return { node: { type: "empty", title: asStr(props.title), description: asStr(props.description), icon: asStr(props.icon), body: body.trim() || undefined }, next }
      }
      if (tag === "field") {
        return { node: { type: "field", label: asStr(props.label), description: asStr(props.description), body }, next }
      }
      if (tag === "item") {
        const { slots } = splitSlots(body)
        const title = slots.title || asStr(props.title)
        const description = slots.description
        const itemBody = slots.content || (Object.keys(slots).length === 0 ? body : undefined)
        return { node: { type: "item", variant: asStr(props.variant), size: asStr(props.size), title, description, body: itemBody }, next }
      }
      if (tag === "button-group") {
        return { node: { type: "button-group", orientation: asStr(props.orientation), body }, next }
      }
      if (tag === "input-group") {
        return { node: { type: "input-group", body }, next }
      }

      // multi-section types
      if (tag === "carousel") {
        return { node: { type: "carousel", items: splitSections(bodyLines) }, next }
      }
      if (tag === "resizable") {
        return { node: { type: "resizable", direction: asStr(props.direction) || "horizontal", items: splitSections(bodyLines) }, next }
      }
      if (tag === "navigation-menu") {
        return { node: { type: "navigation-menu", items: splitSections(bodyLines) }, next }
      }
      if (tag === "menubar") {
        return { node: { type: "menubar", items: splitSections(bodyLines) }, next }
      }
      if (tag === "breadcrumb") {
        return { node: { type: "breadcrumb", items: splitSections(bodyLines).map(s => s.label) }, next }
      }
      if (tag === "command") {
        return { node: { type: "command", items: splitSections(bodyLines) }, next }
      }
      if (tag === "dropdown-menu") {
        const { slots, sections } = splitSlots(body)
        const trigger = slots.trigger || asStr(props.trigger) || "Open"
        const items = sections.length ? sections.map(s => s.label) : bodyLines.filter(l => l.startsWith("#### ")).map(l => l.slice(5).trim())
        return { node: { type: "dropdown-menu", id: asStr(props.id), trigger, items }, next }
      }
      if (tag === "context-menu") {
        const { slots, sections } = splitSlots(body)
        const trigger = slots.trigger || asStr(props.trigger) || "Right-click me"
        const items = sections.length ? sections.map(s => s.label) : bodyLines.filter(l => l.startsWith("#### ")).map(l => l.slice(5).trim())
        return { node: { type: "context-menu", id: asStr(props.id), trigger, items }, next }
      }
      if (tag === "radio-group") {
        const sects = splitSections(bodyLines)
        const items = sects.map(s => ({ label: s.label, value: s.body.trim() || s.label.toLowerCase().replace(/\s+/g, "-") }))
        return { node: { type: "radio-group", id: asStr(props.id), items, default: asStr(props.default) }, next }
      }
      if (tag === "select") {
        const sects = splitSections(bodyLines)
        const items = sects.map(s => ({ label: s.label, value: s.body.trim() || s.label.toLowerCase().replace(/\s+/g, "-") }))
        return { node: { type: "select", id: asStr(props.id), placeholder: asStr(props.placeholder), items, default: asStr(props.default) }, next }
      }
      if (tag === "native-select") {
        const sects = splitSections(bodyLines)
        const items = sects.map(s => ({ label: s.label, value: s.body.trim() || s.label.toLowerCase().replace(/\s+/g, "-") }))
        return { node: { type: "native-select", id: asStr(props.id), items }, next }
      }
      if (tag === "toggle-group") {
        const sects = splitSections(bodyLines)
        const items = sects.map(s => ({ label: s.label, value: s.body.trim() || s.label.toLowerCase().replace(/\s+/g, "-") }))
        return { node: { type: "toggle-group", id: asStr(props.id), variant: asStr(props.variant), items, default: asStr(props.default) }, next }
      }
      if (tag === "combobox") {
        const items = splitSections(bodyLines).map(s => s.label)
        return { node: { type: "combobox", id: asStr(props.id), placeholder: asStr(props.placeholder), items }, next }
      }
      if (tag === "sidebar") {
        return { node: { type: "sidebar", title: asStr(props.title), items: splitSections(bodyLines) }, next }
      }
      if (tag === "chart") {
        const data = Array.isArray(props.data) ? props.data : []
        return { node: { type: "chart", chartType: asStr(props.type) || "bar", data, title: asStr(props.title) }, next }
      }
      if (tag === "data-table") {
        const columns = Array.isArray(props.columns) ? (props.columns as string[]) : []
        const data = Array.isArray(props.data) ? (props.data as Record<string, unknown>[]) : []
        return { node: { type: "data-table", columns, data }, next }
      }

      return { node: { type: "p", text: body }, next }
    }
  }

  // leaf block  ::type{props}
  if (line.startsWith("::") && !line.startsWith(":::")) {
    const m = line.match(/^::(\w[\w-]*)(\{(.+)\})?$/)
    if (m) {
      const tag = m[1]
      const props = parseProps(m[3] ?? "")
      const next = i + 1

      if (tag === "progress") return { node: { type: "progress", value: Number(props.value ?? 0), label: asStr(props.label) || undefined }, next }
      if (tag === "separator") return { node: { type: "separator" }, next }
      if (tag === "skeleton") return { node: { type: "skeleton", lines: Number(props.lines ?? 3), avatar: "avatar" in props, card: "card" in props }, next }
      if (tag === "button") return { node: { type: "button", label: asStr(props.label) || "Button", variant: asStr(props.variant), size: asStr(props.size), disabled: props.disabled === true || props.disabled === "", submit: props.submit === true || props.submit === "", action: asStr(props.action) || undefined }, next }
      if (tag === "avatar") return { node: { type: "avatar", src: asStr(props.src), fallback: asStr(props.fallback) || "?" }, next }
      if (tag === "badge") return { node: { type: "badge", label: asStr(props.label) || "Badge", variant: asStr(props.variant) }, next }
      if (tag === "spinner") return { node: { type: "spinner" }, next }
      if (tag === "kbd") return { node: { type: "kbd", text: asStr(props.text) || "⌘K" }, next }
      if (tag === "label") return { node: { type: "label", text: asStr(props.text) || asStr(props.label), htmlFor: asStr(props.for) }, next }
      if (tag === "input") return { node: { type: "input", id: asStr(props.id), inputType: asStr(props.type) || "text", placeholder: asStr(props.placeholder), default: asStr(props.default), label: asStr(props.label) }, next }
      if (tag === "textarea") return { node: { type: "textarea", id: asStr(props.id), placeholder: asStr(props.placeholder), default: asStr(props.default), rows: Number(props.rows ?? 3) }, next }
      if (tag === "checkbox") return { node: { type: "checkbox", id: asStr(props.id), label: asStr(props.label), default: props.default === true || props.default === "" || props.checked === "" || props.checked === true }, next }
      if (tag === "switch") return { node: { type: "switch", id: asStr(props.id), label: asStr(props.label), default: props.default === true || props.default === "" }, next }
      if (tag === "slider") {
        const def = typeof props.default === "number" ? props.default : Number(props.default ?? props.value ?? 50)
        return { node: { type: "slider", id: asStr(props.id), min: Number(props.min ?? 0), max: Number(props.max ?? 100), step: Number(props.step ?? 1), default: def, label: asStr(props.label) }, next }
      }
      if (tag === "toggle") return { node: { type: "toggle", id: asStr(props.id), label: asStr(props.label), default: props.default === true || props.default === "", variant: asStr(props.variant) }, next }
      if (tag === "calendar") return { node: { type: "calendar", id: asStr(props.id) }, next }
      if (tag === "input-otp") return { node: { type: "input-otp", id: asStr(props.id), length: Number(props.length ?? props.maxLength ?? 6), default: asStr(props.default) }, next }
      if (tag === "date-picker") return { node: { type: "date-picker", id: asStr(props.id), label: asStr(props.label) }, next }
      if (tag === "pagination") return { node: { type: "pagination", id: asStr(props.id), total: Number(props.total ?? 5), current: Number(props.current ?? 1) }, next }
      if (tag === "sonner") return { node: { type: "sonner", title: asStr(props.title) || "Notification", description: asStr(props.description), variant: asStr(props.variant) }, next }
      if (tag === "chart") {
        const data = Array.isArray(props.data) ? props.data : []
        return { node: { type: "chart", chartType: asStr(props.type) || "bar", data, title: asStr(props.title) }, next }
      }
      if (tag === "data-table") {
        const columns = Array.isArray(props.columns) ? (props.columns as string[]) : []
        const data = Array.isArray(props.data) ? (props.data as Record<string, unknown>[]) : []
        return { node: { type: "data-table", columns, data }, next }
      }
    }
  }

  // callout blockquote  > [!NOTE] Title
  if (line.startsWith(">")) {
    const calloutMatch = line.match(CALLOUT_RE)
    if (calloutMatch) {
      const variant = calloutMatch[1].toLowerCase() as "note" | "tip" | "warning" | "danger"
      const title = calloutMatch[2]?.trim() ?? variant
      const bodyLines: string[] = []
      let j = i + 1
      while (j < lines.length && lines[j].startsWith("> ")) {
        bodyLines.push(lines[j].slice(2))
        j++
      }
      return { node: { type: "blockquote", variant, title, text: bodyLines.join(" ") }, next: j }
    }
    const bodyLines = [line.slice(2)]
    let j = i + 1
    while (j < lines.length && lines[j].startsWith("> ")) {
      bodyLines.push(lines[j].slice(2))
      j++
    }
    return { node: { type: "blockquote", variant: "default", title: "", text: bodyLines.join(" ") }, next: j }
  }

  // fenced code block
  if (line.startsWith("```")) {
    const lang = line.slice(3).trim()
    const codeLines: string[] = []
    let j = i + 1
    while (j < lines.length && !lines[j].startsWith("```")) {
      codeLines.push(lines[j])
      j++
    }
    return { node: { type: "codeblock", lang, code: codeLines.join("\n") }, next: j + 1 }
  }

  // headings
  const headingMatch = line.match(/^(#{1,6})\s+(.+)$/)
  if (headingMatch) {
    const level = headingMatch[1].length as 1 | 2 | 3 | 4 | 5 | 6
    return { node: { type: `h${level}`, text: headingMatch[2] }, next: i + 1 }
  }

  // hr
  if (/^---+$/.test(line.trim())) {
    return { node: { type: "hr" }, next: i + 1 }
  }

  // table
  if (line.startsWith("|")) {
    const tableLines: string[] = [line]
    let j = i + 1
    while (j < lines.length && lines[j].startsWith("|")) {
      tableLines.push(lines[j])
      j++
    }
    const parseRow = (r: string) =>
      r.split("|").filter((_, idx, arr) => idx > 0 && idx < arr.length - 1).map(c => c.trim())
    const [headerRow, , ...dataRows] = tableLines
    return { node: { type: "table", headers: parseRow(headerRow), rows: dataRows.map(parseRow) }, next: j }
  }

  // unordered list
  if (/^[-*]\s/.test(line)) {
    const items: string[] = []
    let j = i
    while (j < lines.length && /^[-*]\s/.test(lines[j])) {
      items.push(lines[j].replace(/^[-*]\s/, ""))
      j++
    }
    return { node: { type: "ul", items }, next: j }
  }

  // ordered list
  if (/^\d+\.\s/.test(line)) {
    const items: string[] = []
    let j = i
    while (j < lines.length && /^\d+\.\s/.test(lines[j])) {
      items.push(lines[j].replace(/^\d+\.\s/, ""))
      j++
    }
    return { node: { type: "ol", items }, next: j }
  }

  // paragraph
  const paraLines = [line]
  let j = i + 1
  const BLOCK_START = /^(#|>|```|:::|::|[|]|-\s|\*\s|\d+\.\s|---)/
  while (j < lines.length && lines[j].trim() !== "" && !BLOCK_START.test(lines[j])) {
    paraLines.push(lines[j])
    j++
  }
  return { node: { type: "p", text: paraLines.join(" ") }, next: j }
}

export function parseMarkdown(md: string): MdNode[] {
  const lines = md.split("\n")
  const nodes: MdNode[] = []
  let i = 0
  while (i < lines.length) {
    if (lines[i].trim() === "") { i++; continue }
    const { node, next } = parseBlock(lines, i)
    nodes.push(node)
    i = Math.max(next, i + 1)
  }
  return nodes
}
