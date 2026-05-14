"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"
import { parseMarkdown, parseInline, type MdNode } from "@/lib/md-parser"
import { getIcon } from "@/lib/icons"
import { toast } from "sonner"

// shadcn components
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Spinner } from "@/components/ui/spinner"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "@/components/ui/menubar"
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Calendar } from "@/components/ui/calendar"
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "@/components/ui/input-otp"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { ButtonGroup } from "@/components/ui/button-group"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarGroup, SidebarGroupLabel } from "@/components/ui/sidebar"
import { AlertCircle, Info, Lightbulb, TriangleAlert } from "lucide-react"

// ── Inline HTML ──────────────────────────────────────────────────────────────

function InlineHtml({ text }: { text: string }) {
  return <span dangerouslySetInnerHTML={{ __html: parseInline(text) }} />
}

// ── Form context ──────────────────────────────────────────────────────────────

export type MdFormState = Record<string, unknown>

interface MdFormCtx {
  state: MdFormState
  setValue: (id: string, value: unknown) => void
  onSubmit: ((state: MdFormState) => void) | undefined
}

const MdFormContext = createContext<MdFormCtx | null>(null)

function MdFormProvider({ onSubmit, children }: { onSubmit?: (state: MdFormState) => void; children: React.ReactNode }) {
  const [state, setState] = useState<MdFormState>({})
  const setValue = useCallback((id: string, value: unknown) => {
    setState(prev => ({ ...prev, [id]: value }))
  }, [])
  return (
    <MdFormContext.Provider value={{ state, setValue, onSubmit }}>
      {children}
    </MdFormContext.Provider>
  )
}

function useFormField<T>(id: string | undefined, defaultValue: T): [T, (val: T) => void] {
  const ctx = useContext(MdFormContext)
  const [localVal, setLocalVal] = useState<T>(defaultValue)
  if (!id || !ctx) return [localVal, setLocalVal]
  const current = id in ctx.state ? (ctx.state[id] as T) : defaultValue
  return [current, (val: T) => ctx.setValue(id, val)]
}

// ── Callout config ───────────────────────────────────────────────────────────

const CALLOUT_VARIANTS = {
  note:    { icon: Info,          destructive: false },
  tip:     { icon: Lightbulb,     destructive: false },
  warning: { icon: TriangleAlert, destructive: false },
  danger:  { icon: AlertCircle,   destructive: true  },
} as const

// ── Button variant normalization ─────────────────────────────────────────────

const BUTTON_VARIANTS = ["default", "destructive", "outline", "secondary", "ghost", "link"] as const
type ButtonVariant = (typeof BUTTON_VARIANTS)[number]
const BUTTON_VARIANT_ALIASES: Record<string, ButtonVariant> = {
  primary: "default",
  danger: "destructive",
  warning: "destructive",
}
function normalizeButtonVariant(v: string | undefined): ButtonVariant | undefined {
  if (!v) return undefined
  if ((BUTTON_VARIANTS as readonly string[]).includes(v)) return v as ButtonVariant
  return BUTTON_VARIANT_ALIASES[v.toLowerCase()] ?? "default"
}

// ── Simple SVG charts (no recharts dependency) ───────────────────────────────

type ChartRecord = Record<string, unknown>

function BarChart({ data, title }: { data: unknown[]; title?: string }) {
  const records = data as ChartRecord[]
  if (!records.length) return <p className="text-sm text-muted-foreground">No chart data.</p>
  const nameKey = Object.keys(records[0])[0]
  const valueKey = Object.keys(records[0]).find(k => k !== nameKey) ?? nameKey
  const max = Math.max(...records.map(r => Number(r[valueKey]) || 0), 1)
  return (
    <div className="space-y-2 w-full">
      {title && <p className="text-sm font-medium">{title}</p>}
      <div className="flex min-w-0 items-end gap-2 px-1 h-32">
        {records.map((r, i) => {
          const val = Number(r[valueKey]) || 0
          const name = String(r[nameKey] ?? i)
          const pct = Math.max((val / max) * 100, 2)
          return (
            <Tooltip key={i}>
              <TooltipTrigger asChild>
                <div className="flex min-w-0 flex-1 cursor-default flex-col items-center gap-1 h-full">
                  <span className="text-xs text-muted-foreground">{val.toLocaleString()}</span>
                  <div className="flex flex-1 w-full items-end">
                    <div className="w-full rounded-t bg-primary" style={{ height: `${pct}%` }} />
                  </div>
                  <span className="w-full truncate text-center text-xs text-muted-foreground">{name}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>{name}: {val.toLocaleString()}</TooltipContent>
            </Tooltip>
          )
        })}
      </div>
    </div>
  )
}

// Use the dedicated chart color tokens from globals.css (dark-mode aware)
const CHART_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"]

function PieChart({ data, title }: { data: unknown[]; title?: string }) {
  const records = data as ChartRecord[]
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  if (!records.length) return <p className="text-sm text-muted-foreground">No chart data.</p>
  const nameKey = Object.keys(records[0])[0]
  const valueKey = Object.keys(records[0]).find(k => k !== nameKey) ?? nameKey
  const total = records.reduce((s, r) => s + (Number(r[valueKey]) || 0), 0) || 1

  // Pre-compute slices so we don't mutate `angle` during render
  let angle = -90
  const slices = records.map((r, i) => {
    const v = Number(r[valueKey]) || 0
    const deg = (v / total) * 360
    const rad = (a: number) => (a * Math.PI) / 180
    const x1 = 50 + 45 * Math.cos(rad(angle))
    const y1 = 50 + 45 * Math.sin(rad(angle))
    angle += deg
    const x2 = 50 + 45 * Math.cos(rad(angle))
    const y2 = 50 + 45 * Math.sin(rad(angle))
    return { i, v, deg, x1, y1, x2, y2, large: deg > 180 ? 1 : 0, color: CHART_COLORS[i % CHART_COLORS.length] }
  })

  const h = hoveredIdx !== null ? records[hoveredIdx] : null

  return (
    <div className="space-y-2 w-full">
      {title && <p className="text-sm font-medium">{title}</p>}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative shrink-0">
          <svg viewBox="0 0 100 100" className="w-24 h-24">
            {slices.map(s => (
              <path
                key={s.i}
                d={`M50,50 L${s.x1.toFixed(2)},${s.y1.toFixed(2)} A45,45 0 ${s.large},1 ${s.x2.toFixed(2)},${s.y2.toFixed(2)} Z`}
                fill={s.color}
                className="cursor-default transition-opacity"
                style={{ opacity: hoveredIdx === null || hoveredIdx === s.i ? 1 : 0.5 }}
                onPointerEnter={() => setHoveredIdx(s.i)}
                onPointerLeave={() => setHoveredIdx(null)}
              />
            ))}
          </svg>
          {hoveredIdx !== null && h !== null && (
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-xs shadow-md">
              {String(h[nameKey] ?? hoveredIdx)}<br />
              {(Number(h[valueKey]) || 0).toLocaleString()} ({((Number(h[valueKey]) || 0) / total * 100).toFixed(1)}%)
            </div>
          )}
        </div>
        <div className="space-y-1">
          {slices.map(s => (
            <div key={s.i} className="flex items-center gap-1.5 text-xs">
              <span className="inline-block h-2 w-2 shrink-0 rounded-full" style={{ background: s.color }} />
              <span>{String(records[s.i][nameKey] ?? s.i)}: {s.v.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Stateful component wrappers ───────────────────────────────────────────────

function CollapsibleNode({ node }: { node: Extract<MdNode, { type: "collapsible" }> }) {
  const [open, setOpen] = useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="rounded-lg border px-4 py-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{node.title}</span>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">{open ? "Collapse" : "Expand"}</Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <MdRenderer markdown={node.body} />
      </CollapsibleContent>
    </Collapsible>
  )
}

function DialogNode({ node }: { node: Extract<MdNode, { type: "dialog" }> }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">{node.trigger}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          {node.title && <DialogTitle>{node.title}</DialogTitle>}
          {node.description && <DialogDescription>{node.description}</DialogDescription>}
        </DialogHeader>
        <MdRenderer markdown={node.content} />
      </DialogContent>
    </Dialog>
  )
}

function AlertDialogNode({ node }: { node: Extract<MdNode, { type: "alert-dialog" }> }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">{node.trigger}</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          {node.title && <AlertDialogTitle>{node.title}</AlertDialogTitle>}
          {node.description && <AlertDialogDescription>{node.description}</AlertDialogDescription>}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{node.cancel ?? "Cancel"}</AlertDialogCancel>
          <AlertDialogAction>{node.action ?? "Continue"}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function SheetNode({ node }: { node: Extract<MdNode, { type: "sheet" }> }) {
  const side = (node.side as "top" | "bottom" | "left" | "right") ?? "right"
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">{node.trigger}</Button>
      </SheetTrigger>
      <SheetContent side={side}>
        <SheetHeader>
          {node.title && <SheetTitle>{node.title}</SheetTitle>}
          {node.description && <SheetDescription>{node.description}</SheetDescription>}
        </SheetHeader>
        <div className="mt-4">
          <MdRenderer markdown={node.content} />
        </div>
      </SheetContent>
    </Sheet>
  )
}

function DrawerNode({ node }: { node: Extract<MdNode, { type: "drawer" }> }) {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">{node.trigger}</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          {node.title && <DrawerTitle>{node.title}</DrawerTitle>}
          {node.description && <DrawerDescription>{node.description}</DrawerDescription>}
        </DrawerHeader>
        <div className="p-4">
          <MdRenderer markdown={node.content} />
        </div>
      </DrawerContent>
    </Drawer>
  )
}

function PopoverNode({ node }: { node: Extract<MdNode, { type: "popover" }> }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">{node.trigger}</Button>
      </PopoverTrigger>
      <PopoverContent>
        <MdRenderer markdown={node.content} />
      </PopoverContent>
    </Popover>
  )
}

function HoverCardNode({ node }: { node: Extract<MdNode, { type: "hover-card" }> }) {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">{node.trigger}</Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <MdRenderer markdown={node.content} />
      </HoverCardContent>
    </HoverCard>
  )
}

function TooltipNode({ node }: { node: Extract<MdNode, { type: "tooltip" }> }) {
  const side = (node.side as "top" | "bottom" | "left" | "right") || "top"
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">{node.trigger}</Button>
      </TooltipTrigger>
      <TooltipContent side={side}>{node.content}</TooltipContent>
    </Tooltip>
  )
}

function DropdownMenuNode({ node }: { node: Extract<MdNode, { type: "dropdown-menu" }> }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{node.trigger}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {node.items.map((item, i) =>
          item === "---" ? <DropdownMenuSeparator key={i} /> : <DropdownMenuItem key={i}>{item}</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ContextMenuNode({ node }: { node: Extract<MdNode, { type: "context-menu" }> }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-16 w-full items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
        {node.trigger}
      </ContextMenuTrigger>
      <ContextMenuContent>
        {node.items.map((item, i) =>
          item === "---" ? <ContextMenuSeparator key={i} /> : <ContextMenuItem key={i}>{item}</ContextMenuItem>
        )}
      </ContextMenuContent>
    </ContextMenu>
  )
}

function CheckboxNode({ node }: { node: Extract<MdNode, { type: "checkbox" }> }) {
  const [checked, setChecked] = useFormField<boolean>(node.id, node.default ?? false)
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={node.id} checked={checked} onCheckedChange={v => setChecked(Boolean(v))} />
      {node.label && <Label htmlFor={node.id}>{node.label}</Label>}
    </div>
  )
}

function SwitchNode({ node }: { node: Extract<MdNode, { type: "switch" }> }) {
  const [checked, setChecked] = useFormField<boolean>(node.id, node.default ?? false)
  return (
    <div className="flex items-center gap-2">
      <Switch id={node.id} checked={checked} onCheckedChange={setChecked} />
      {node.label && <Label htmlFor={node.id}>{node.label}</Label>}
    </div>
  )
}

function InputNode({ node }: { node: Extract<MdNode, { type: "input" }> }) {
  const [value, setValue] = useFormField<string>(node.id, node.default ?? "")
  return (
    <div className="space-y-1.5">
      {node.label && <Label htmlFor={node.id}>{node.label}</Label>}
      <Input id={node.id} type={node.inputType ?? "text"} placeholder={node.placeholder} value={value} onChange={e => setValue(e.target.value)} />
    </div>
  )
}

function TextareaNode({ node }: { node: Extract<MdNode, { type: "textarea" }> }) {
  const [value, setValue] = useFormField<string>(node.id, node.default ?? "")
  return (
    <Textarea id={node.id} placeholder={node.placeholder} rows={node.rows ?? 3} value={value} onChange={e => setValue(e.target.value)} />
  )
}

function SliderNode({ node }: { node: Extract<MdNode, { type: "slider" }> }) {
  const [value, setValue] = useFormField<number>(node.id, node.default ?? 50)
  return (
    <div className="space-y-2">
      {node.label && (
        <div className="flex justify-between text-sm">
          <span>{node.label}</span>
          <span className="text-muted-foreground">{value}</span>
        </div>
      )}
      <Slider min={node.min ?? 0} max={node.max ?? 100} step={node.step ?? 1} value={[value]} onValueChange={vals => setValue(vals[0])} />
    </div>
  )
}

function ToggleNode({ node }: { node: Extract<MdNode, { type: "toggle" }> }) {
  const [pressed, setPressed] = useFormField<boolean>(node.id, node.default ?? false)
  return (
    <Toggle pressed={pressed} onPressedChange={setPressed} variant={node.variant as "default" | "outline" | undefined}>
      {node.label ?? "Toggle"}
    </Toggle>
  )
}

function ToggleGroupNode({ node }: { node: Extract<MdNode, { type: "toggle-group" }> }) {
  const [value, setValue] = useFormField<string>(node.id, node.default ?? "")
  return (
    <ToggleGroup type="single" value={value} onValueChange={setValue} variant={node.variant as "default" | "outline" | undefined}>
      {node.items.map(item => (
        <ToggleGroupItem key={item.value} value={item.value}>{item.label}</ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

function RadioGroupNode({ node }: { node: Extract<MdNode, { type: "radio-group" }> }) {
  const [value, setValue] = useFormField<string>(node.id, node.default ?? "")
  return (
    <RadioGroup value={value} onValueChange={setValue}>
      {node.items.map(item => (
        <div key={item.value} className="flex items-center gap-2">
          <RadioGroupItem value={item.value} id={`${node.id}-${item.value}`} />
          <Label htmlFor={`${node.id}-${item.value}`}>{item.label}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}

function SelectNode({ node }: { node: Extract<MdNode, { type: "select" }> }) {
  const [value, setValue] = useFormField<string>(node.id, node.default ?? "")
  return (
    <Select value={value} onValueChange={setValue}>
      <SelectTrigger>
        <SelectValue placeholder={node.placeholder ?? "Select…"} />
      </SelectTrigger>
      <SelectContent>
        {node.items.map(item => (
          <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function ComboboxNode({ node }: { node: Extract<MdNode, { type: "combobox" }> }) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useFormField<string>(node.id, "")
  const [query, setQuery] = useState("")
  const filtered = node.items.filter(item => item.toLowerCase().includes(query.toLowerCase()))
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-full justify-start">
          {value || (node.placeholder ?? "Search…")}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0" align="start">
        <Command>
          <CommandInput placeholder={node.placeholder ?? "Search…"} value={query} onValueChange={setQuery} />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {filtered.map(item => (
                <CommandItem key={item} value={item} onSelect={() => { setValue(item); setOpen(false) }}>{item}</CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

function CalendarNode({ node }: { node: Extract<MdNode, { type: "calendar" }> }) {
  const [date, setDate] = useFormField<Date | undefined>(node.id, undefined)
  return <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-lg border" />
}

function DatePickerNode({ node }: { node: Extract<MdNode, { type: "date-picker" }> }) {
  const [date, setDate] = useFormField<Date | undefined>(node.id, undefined)
  const [open, setOpen] = useState(false)
  return (
    <div className="space-y-1.5">
      {node.label && <Label>{node.label}</Label>}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-full justify-start text-left font-normal">
            {date ? date.toLocaleDateString() : <span className="text-muted-foreground">Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar mode="single" selected={date} onSelect={d => { setDate(d); setOpen(false) }} autoFocus />
        </PopoverContent>
      </Popover>
    </div>
  )
}

function InputOTPNode({ node }: { node: Extract<MdNode, { type: "input-otp" }> }) {
  const length = node.length ?? 6
  const [value, setValue] = useFormField<string>(node.id, node.default ?? "")
  const mid = Math.floor(length / 2)
  return (
    <InputOTP maxLength={length} value={value} onChange={setValue}>
      <InputOTPGroup>
        {Array.from({ length: mid }).map((_, i) => <InputOTPSlot key={i} index={i} />)}
      </InputOTPGroup>
      {length > 1 && <InputOTPSeparator />}
      <InputOTPGroup>
        {Array.from({ length: length - mid }).map((_, i) => <InputOTPSlot key={i + mid} index={i + mid} />)}
      </InputOTPGroup>
    </InputOTP>
  )
}

function ButtonNode({ node }: { node: Extract<MdNode, { type: "button" }> }) {
  const ctx = useContext(MdFormContext)
  return (
    <Button
      variant={normalizeButtonVariant(node.variant)}
      size={node.size as "default" | "sm" | "lg" | "icon" | undefined}
      disabled={node.disabled}
      onClick={node.submit && ctx?.onSubmit ? () => ctx.onSubmit!(ctx.state) : undefined}
    >
      {node.label}
    </Button>
  )
}

function PaginationNode({ node }: { node: Extract<MdNode, { type: "pagination" }> }) {
  const [current, setCurrent] = useState(node.current ?? 1)
  const total = node.total
  const pages: (number | "…")[] = []
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || (p >= current - 1 && p <= current + 1)) pages.push(p)
    else if (pages[pages.length - 1] !== "…") pages.push("…")
  }
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious onClick={() => setCurrent(c => Math.max(1, c - 1))} />
        </PaginationItem>
        {pages.map((p, i) =>
          p === "…" ? (
            <PaginationItem key={i}><PaginationEllipsis /></PaginationItem>
          ) : (
            <PaginationItem key={i}>
              <PaginationLink isActive={p === current} onClick={() => setCurrent(p)}>{p}</PaginationLink>
            </PaginationItem>
          )
        )}
        <PaginationItem>
          <PaginationNext onClick={() => setCurrent(c => Math.min(total, c + 1))} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

function SonnerNode({ node }: { node: Extract<MdNode, { type: "sonner" }> }) {
  const fire = () => {
    const msg = node.description
      ? toast[node.variant === "error" || node.variant === "destructive" ? "error" : node.variant === "success" ? "success" : node.variant === "warning" ? "warning" : "message"](node.title, { description: node.description })
      : toast[node.variant === "error" || node.variant === "destructive" ? "error" : node.variant === "success" ? "success" : node.variant === "warning" ? "warning" : "message"](node.title)
    return msg
  }
  return (
    <Button variant="outline" onClick={fire}>
      Show Toast: {node.title}
    </Button>
  )
}

function SidebarNode({ node }: { node: Extract<MdNode, { type: "sidebar" }> }) {
  return (
    <SidebarProvider className="min-h-48 border rounded-lg overflow-hidden" style={{ "--sidebar-width": "12rem" } as React.CSSProperties}>
      <Sidebar collapsible="none" className="border-r">
        {node.title && (
          <SidebarHeader className="px-4 py-2 font-semibold text-sm">{node.title}</SidebarHeader>
        )}
        <SidebarContent>
          {node.items.map((group, i) => (
            <SidebarGroup key={i}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarMenu>
                {group.body.split("\n").filter(l => /^[-*]\s/.test(l)).map((l, j) => (
                  <SidebarMenuItem key={j}>
                    <SidebarMenuButton>{l.replace(/^[-*]\s/, "")}</SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </Sidebar>
      <main className="flex flex-1 items-center justify-center p-4 text-sm text-muted-foreground">
        Main content area
      </main>
    </SidebarProvider>
  )
}

// ── Main RenderNode ───────────────────────────────────────────────────────────

function RenderNode({ node }: { node: MdNode }) {
  switch (node.type) {
    // ── typography
    case "h1": return <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl"><InlineHtml text={node.text} /></h1>
    case "h2": return <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0"><InlineHtml text={node.text} /></h2>
    case "h3": return <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight"><InlineHtml text={node.text} /></h3>
    case "h4": return <h4 className="scroll-m-20 text-xl font-semibold tracking-tight"><InlineHtml text={node.text} /></h4>
    case "h5": return <h5 className="scroll-m-20 text-lg font-semibold tracking-tight"><InlineHtml text={node.text} /></h5>
    case "h6": return <h6 className="scroll-m-20 text-base font-semibold tracking-tight"><InlineHtml text={node.text} /></h6>
    case "p":  return <p className="leading-7"><InlineHtml text={node.text} /></p>
    case "hr": return <Separator />
    case "ul": return (
      <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
        {node.items.map((item, i) => <li key={i}><InlineHtml text={item} /></li>)}
      </ul>
    )
    case "ol": return (
      <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
        {node.items.map((item, i) => <li key={i}><InlineHtml text={item} /></li>)}
      </ol>
    )
    case "codeblock": return (
      <div className="relative">
        {node.lang && <span className="absolute right-3 top-2 text-xs text-muted-foreground font-mono">{node.lang}</span>}
        <pre className="overflow-x-auto rounded-lg border bg-muted px-4 py-4 font-mono text-sm"><code>{node.code}</code></pre>
      </div>
    )
    case "table": return (
      <div className="my-6 w-full overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="m-0 border-t p-0 even:bg-muted">
              {node.headers.map((h, i) => <th key={i} className="border px-4 py-2 text-left font-bold"><InlineHtml text={h} /></th>)}
            </tr>
          </thead>
          <tbody>
            {node.rows.map((row, ri) => (
              <tr key={ri} className="m-0 border-t p-0 even:bg-muted">
                {row.map((cell, ci) => <td key={ci} className="border px-4 py-2 text-left"><InlineHtml text={cell} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
    case "blockquote": {
      if (node.variant === "default") return (
        <blockquote className="mt-6 border-l-2 pl-6 italic text-muted-foreground">
          <InlineHtml text={node.text} />
        </blockquote>
      )
      const { icon: Icon, destructive } = CALLOUT_VARIANTS[node.variant] ?? CALLOUT_VARIANTS.note
      return (
        <Alert variant={destructive ? "destructive" : "default"}>
          <Icon className="h-4 w-4" />
          {node.title && <AlertTitle>{node.title}</AlertTitle>}
          {node.text && <AlertDescription><InlineHtml text={node.text} /></AlertDescription>}
        </Alert>
      )
    }

    // ── display
    case "separator": return <Separator />
    case "badge": return <Badge variant={node.variant as "default" | "secondary" | "destructive" | "outline" | undefined}>{node.label}</Badge>
    case "avatar": return (
      <Avatar>
        {node.src && <AvatarImage src={node.src} alt={node.fallback} />}
        <AvatarFallback>{node.fallback ?? "?"}</AvatarFallback>
      </Avatar>
    )
    case "spinner": return <Spinner className="size-5" />
    case "kbd": return <Kbd>{node.text}</Kbd>
    case "label": return <Label htmlFor={node.htmlFor}>{node.text}</Label>
    case "progress": return (
      <div className="space-y-1">
        {node.label && <p className="text-sm text-muted-foreground">{node.label}</p>}
        <Progress value={Math.min(100, Math.max(0, node.value))} />
      </div>
    )
    case "skeleton": {
      if (node.card) return (
        <div className="rounded-lg border p-4 space-y-3">
          <Skeleton className="h-5 w-2/5" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>
      )
      return (
        <div className="space-y-2">
          {node.avatar && <Skeleton className="h-10 w-10 rounded-full" />}
          {Array.from({ length: node.lines ?? 3 }).map((_, i) => (
            <Skeleton key={i} className={`h-3 ${i === (node.lines ?? 3) - 1 ? "w-4/5" : "w-full"}`} />
          ))}
        </div>
      )
    }
    case "aspect-ratio": return (
      <AspectRatio ratio={node.ratio ?? 16 / 9} className="rounded-lg overflow-hidden border bg-muted">
        <MdRenderer markdown={node.body} />
      </AspectRatio>
    )
    case "scroll-area": return (
      <ScrollArea style={{ height: node.height }} className="rounded-lg border p-3">
        <MdRenderer markdown={node.body} />
      </ScrollArea>
    )
    case "empty": {
      const IconComp = node.icon ? getIcon(node.icon) : undefined
      return (
        <Empty>
          <EmptyHeader>
            {IconComp && <EmptyMedia variant="icon"><IconComp /></EmptyMedia>}
            {node.title && <EmptyTitle>{node.title}</EmptyTitle>}
            {node.description && <EmptyDescription>{node.description}</EmptyDescription>}
          </EmptyHeader>
          {node.body && <MdRenderer markdown={node.body} />}
        </Empty>
      )
    }
    case "item": return (
      <Item variant={node.variant as "default" | "outline" | "muted" | undefined} size={node.size as "default" | "sm" | "xs" | undefined}>
        <ItemContent>
          {node.title && <ItemTitle>{node.title}</ItemTitle>}
          {node.description && <ItemDescription>{node.description}</ItemDescription>}
          {node.body && <MdRenderer markdown={node.body} />}
        </ItemContent>
      </Item>
    )
    case "chart": {
      if (node.chartType === "pie" || node.chartType === "donut") return <PieChart data={node.data} title={node.title} />
      return <BarChart data={node.data} title={node.title} />
    }
    case "data-table": return (
      <div className="rounded-lg border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {node.columns.map(col => <TableHead key={col}>{col}</TableHead>)}
            </TableRow>
          </TableHeader>
          <TableBody>
            {node.data.map((row, i) => (
              <TableRow key={i}>
                {node.columns.map(col => <TableCell key={col}>{String(row[col] ?? "")}</TableCell>)}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )

    // ── containers
    case "alert": return (
      <Alert variant={node.variant === "destructive" ? "destructive" : "default"}>
        {node.title && <AlertTitle>{node.title}</AlertTitle>}
        <AlertDescription><InlineHtml text={node.text} /></AlertDescription>
      </Alert>
    )
    case "card": return (
      <Card>
        {(node.title || node.description) && (
          <CardHeader>
            {node.title && <CardTitle>{node.title}</CardTitle>}
            {node.description && <CardDescription>{node.description}</CardDescription>}
          </CardHeader>
        )}
        <CardContent><MdRenderer markdown={node.body} /></CardContent>
        {node.footer && (
          <CardFooter>
            <span className="text-sm text-muted-foreground"><InlineHtml text={node.footer} /></span>
          </CardFooter>
        )}
      </Card>
    )
    case "field": return (
      <Field>
        {node.label && <FieldLabel>{node.label}</FieldLabel>}
        {node.description && <FieldDescription>{node.description}</FieldDescription>}
        <MdRenderer markdown={node.body} />
      </Field>
    )
    case "button-group": return (
      <ButtonGroup orientation={node.orientation as "horizontal" | "vertical" | undefined}>
        <MdRenderer markdown={node.body} />
      </ButtonGroup>
    )
    case "input-group": return (
      <InputGroup>
        <MdRenderer markdown={node.body} />
      </InputGroup>
    )

    // ── overlays (all stateful, need own component)
    case "collapsible": return <CollapsibleNode node={node} />
    case "dialog":       return <DialogNode node={node} />
    case "alert-dialog": return <AlertDialogNode node={node} />
    case "sheet":        return <SheetNode node={node} />
    case "drawer":       return <DrawerNode node={node} />
    case "popover":      return <PopoverNode node={node} />
    case "hover-card":   return <HoverCardNode node={node} />
    case "tooltip":      return <TooltipNode node={node} />
    case "dropdown-menu":  return <DropdownMenuNode node={node} />
    case "context-menu":   return <ContextMenuNode node={node} />

    // ── multi-section
    case "accordion": return (
      <Accordion type="single" collapsible className="w-full">
        {node.items.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger>{item.label}</AccordionTrigger>
            <AccordionContent><MdRenderer markdown={item.body} /></AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    )
    case "tabs": {
      const defaultValue = node.defaultValue ?? node.items[0]?.label.toLowerCase().replace(/\s+/g, "-")
      return (
        <Tabs defaultValue={defaultValue}>
          <TabsList>
            {node.items.map(item => (
              <TabsTrigger key={item.label} value={item.label.toLowerCase().replace(/\s+/g, "-")}>{item.label}</TabsTrigger>
            ))}
          </TabsList>
          {node.items.map(item => (
            <TabsContent key={item.label} value={item.label.toLowerCase().replace(/\s+/g, "-")}>
              <MdRenderer markdown={item.body} />
            </TabsContent>
          ))}
        </Tabs>
      )
    }
    case "carousel": return (
      <Carousel className="w-full">
        <CarouselContent>
          {node.items.map((item, i) => (
            <CarouselItem key={i}>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm font-medium mb-2">{item.label}</p>
                  <MdRenderer markdown={item.body} />
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    )
    case "resizable": {
      const resizableDir = { direction: (node.direction === "vertical" ? "vertical" : "horizontal") as "horizontal" | "vertical" }
      const panelSize = 100 / node.items.length
      return (
        <ResizablePanelGroup {...resizableDir} className="rounded-lg border min-h-32">
          {node.items.flatMap((item, i) => {
            const els = []
            if (i > 0) els.push(<ResizableHandle key={`h-${i}`} withHandle />)
            els.push(
              <ResizablePanel key={i} defaultSize={panelSize}>
                <div className="p-3 h-full">
                  <p className="text-xs font-medium text-muted-foreground mb-2">{item.label}</p>
                  <MdRenderer markdown={item.body} />
                </div>
              </ResizablePanel>
            )
            return els
          })}
        </ResizablePanelGroup>
      )
    }
    case "navigation-menu": return (
      <NavigationMenu>
        <NavigationMenuList>
          {node.items.map((item, i) => (
            <NavigationMenuItem key={i}>
              {item.body.trim() ? (
                <>
                  <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="p-4 min-w-48">
                      <MdRenderer markdown={item.body} />
                    </div>
                  </NavigationMenuContent>
                </>
              ) : (
                <NavigationMenuLink className="px-4 py-2 text-sm">{item.label}</NavigationMenuLink>
              )}
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    )
    case "menubar": return (
      <Menubar>
        {node.items.map((item, i) => (
          <MenubarMenu key={i}>
            <MenubarTrigger>{item.label}</MenubarTrigger>
            {item.body.trim() && (
              <MenubarContent>
                {item.body.split("\n").filter(l => l.trim()).map((l, j) =>
                  l.trim() === "---" ? <MenubarSeparator key={j} /> : <MenubarItem key={j}>{l.replace(/^[-*]\s?/, "")}</MenubarItem>
                )}
              </MenubarContent>
            )}
          </MenubarMenu>
        ))}
      </Menubar>
    )
    case "breadcrumb": return (
      <Breadcrumb>
        <BreadcrumbList>
          {node.items.flatMap((item, i) => {
            const els = []
            if (i > 0) els.push(<BreadcrumbSeparator key={`s-${i}`} />)
            els.push(
              <BreadcrumbItem key={i}>
                {i === node.items.length - 1
                  ? <BreadcrumbPage>{item}</BreadcrumbPage>
                  : <BreadcrumbLink href="#">{item}</BreadcrumbLink>
                }
              </BreadcrumbItem>
            )
            return els
          })}
        </BreadcrumbList>
      </Breadcrumb>
    )
    case "command": return (
      <Command className="rounded-lg border">
        <CommandInput placeholder="Search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {node.items.flatMap((group, i) => {
            const els = []
            if (i > 0) els.push(<CommandSeparator key={`s-${i}`} />)
            els.push(
              <CommandGroup key={i} heading={group.label}>
                {group.body.split("\n").filter(l => l.trim()).map((l, j) => (
                  <CommandItem key={j}>{l.replace(/^[-*]\s?/, "")}</CommandItem>
                ))}
              </CommandGroup>
            )
            return els
          })}
        </CommandList>
      </Command>
    )
    case "sidebar": return <SidebarNode node={node} />

    // ── form inputs
    case "button": return <ButtonNode node={node} />
    case "input":     return <InputNode node={node} />
    case "textarea":  return <TextareaNode node={node} />
    case "checkbox":  return <CheckboxNode node={node} />
    case "switch":    return <SwitchNode node={node} />
    case "slider":    return <SliderNode node={node} />
    case "toggle":    return <ToggleNode node={node} />
    case "toggle-group": return <ToggleGroupNode node={node} />
    case "radio-group":  return <RadioGroupNode node={node} />
    case "select":    return <SelectNode node={node} />
    case "native-select": return (
      <NativeSelect id={node.id}>
        {node.items.map(item => <NativeSelectOption key={item.value} value={item.value}>{item.label}</NativeSelectOption>)}
      </NativeSelect>
    )
    case "combobox":  return <ComboboxNode node={node} />
    case "calendar":  return <CalendarNode node={node} />
    case "date-picker": return <DatePickerNode node={node} />
    case "input-otp": return <InputOTPNode node={node} />
    case "pagination": return <PaginationNode node={node} />
    case "sonner":    return <SonnerNode node={node} />

    default: return null
  }
}

// ── Public export ─────────────────────────────────────────────────────────────

export function MdRenderer({ markdown, onSubmit }: { markdown: string; onSubmit?: (state: MdFormState) => void }) {
  const nodes = useMemo(() => parseMarkdown(markdown), [markdown])
  return (
    <MdFormProvider onSubmit={onSubmit}>
      <div className="space-y-4">
        {nodes.map((node, i) => {
          const key = "id" in node && node.id ? node.id : i
          return <RenderNode key={key} node={node} />
        })}
      </div>
    </MdFormProvider>
  )
}
