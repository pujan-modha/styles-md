"use client";

import {
  CheckIcon,
  CopyIcon,
  MenuIcon,
  MoonIcon,
  RotateCcwIcon,
  SunIcon,
} from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Frame, FramePanel } from "@/components/ui/frame";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetPopup,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { createMarkdownCss } from "@/lib/styles-md/css";
import { renderMarkdown } from "@/lib/styles-md/markdown";
import {
  codeBlockOptions,
  codeOptions,
  densityOptions,
  headingOptions,
  imageOptions,
  linkOptions,
  listOptions,
  materializePreset,
  paletteOptions,
  quoteOptions,
  radiusOptions,
  tableOptions,
  fontOptions,
} from "@/lib/styles-md/options";
import { encodePreset } from "@/lib/styles-md/preset-code";
import { getPreset } from "@/lib/styles-md/presets";
import { sampleMarkdown } from "@/lib/styles-md/sample";
import type {
  CodeBlockPreset,
  CodePreset,
  DensityPreset,
  HeadingPreset,
  ImagePreset,
  LinkPreset,
  ListPreset,
  OutputMode,
  PalettePreset,
  QuotePreset,
  RadiusPreset,
  StylesMdPresetConfig,
  TablePreset,
  Template,
  FontPreset,
} from "@/lib/styles-md/types";
import { cn } from "@/lib/utils";

const templates: Array<{ id: Template; label: string }> = [
  { id: "next", label: "Next.js" },
  { id: "vite", label: "Vite" },
  { id: "tanstack-start", label: "TanStack Start" },
  { id: "react-router", label: "Remix / React Router" },
];

const outputModes: Array<{ id: OutputMode; label: string }> = [
  { id: "css", label: "Raw CSS" },
  { id: "tailwind-v4", label: "Tailwind v4" },
];

type PackageManager = "bun" | "npm" | "pnpm" | "yarn";

const packageManagers: Array<{ id: PackageManager; label: string }> = [
  { id: "bun", label: "bun" },
  { id: "npm", label: "npm" },
  { id: "pnpm", label: "pnpm" },
  { id: "yarn", label: "yarn" },
];

function commandFor(
  presetCode: string,
  template: Template,
  packageManager: PackageManager,
  origin: string,
) {
  const registryUrl = `${origin}/r/${presetCode}.json`;
  const commandPrefix: Record<PackageManager, string> = {
    bun: "bunx --bun",
    npm: "npx",
    pnpm: "pnpm dlx",
    yarn: "yarn dlx",
  };

  return `${commandPrefix[packageManager]} shadcn@latest init ${registryUrl} --template ${template}`;
}

function formatOptionLabel(label: string) {
  return label
    .split(" / ")
    .map((part) =>
      part
        .split(/([ -])/)
        .map((piece) =>
          /^[a-z]/.test(piece)
            ? `${piece.charAt(0).toUpperCase()}${piece.slice(1)}`
            : piece,
        )
        .join(""),
    )
    .join(" / ");
}

const configPanelClass =
  "bg-card text-card-foreground ring-1 ring-inset ring-border";

export default function Home() {
  const [appTheme, setAppTheme] = useState<"light" | "dark">("light");
  const [mode, setMode] = useState<OutputMode>("tailwind-v4");
  const [template, setTemplate] = useState<Template>("next");
  const [packageManager, setPackageManager] = useState<PackageManager>("bun");
  const [origin, setOrigin] = useState("http://localhost:3000");
  const [palette, setPalette] = useState<PalettePreset>("github-light");
  const [bodyFont, setBodyFont] = useState<FontPreset>("system");
  const [headingFont, setHeadingFont] = useState<FontPreset>("system");
  const [radius, setRadius] = useState<RadiusPreset>("sm");
  const [density, setDensity] = useState<DensityPreset>("default");
  const [code, setCode] = useState<CodePreset>("github-light");
  const [headings, setHeadings] = useState<HeadingPreset>("divider");
  const [links, setLinks] = useState<LinkPreset>("clean");
  const [lists, setLists] = useState<ListPreset>("default");
  const [quotes, setQuotes] = useState<QuotePreset>("bar");
  const [tables, setTables] = useState<TablePreset>("grid");
  const [images, setImages] = useState<ImagePreset>("fluid");
  const [codeBlock, setCodeBlock] = useState<CodeBlockPreset>("plain");
  const [markdown, setMarkdown] = useState(sampleMarkdown);
  const [copied, setCopied] = useState(false);
  const preset = getPreset();
  const [html, setHtml] = useState("");
  const presetConfig: StylesMdPresetConfig = useMemo(
    () => ({
      version: 1,
      template,
      palette,
      bodyFont,
      headingFont,
      radius,
      density,
      code,
      headings,
      links,
      lists,
      quotes,
      tables,
      images,
      codeBlock,
      mode,
    }),
    [
      code,
      codeBlock,
      density,
      headings,
      images,
      links,
      lists,
      mode,
      palette,
      quotes,
      radius,
      tables,
      bodyFont,
      headingFont,
      template,
    ],
  );
  const presetCode = useMemo(() => encodePreset(presetConfig), [presetConfig]);
  const materialized = useMemo(
    () => materializePreset(preset, presetConfig),
    [preset, presetConfig],
  );
  const shikiTheme = materialized.shikiTheme;
  const tokens = materialized.tokens;

  useEffect(() => {
    let active = true;

    renderMarkdown(markdown, shikiTheme)
      .then((result) => {
        if (active) {
          setHtml(result);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setHtml(
            `<pre><code>${String(error).replaceAll("<", "&lt;")}</code></pre>`,
          );
        }
      });

    return () => {
      active = false;
    };
  }, [markdown, shikiTheme]);

  const css = useMemo(
    () => createMarkdownCss(tokens, mode, presetConfig),
    [mode, presetConfig, tokens],
  );
  const command = commandFor(presetCode, template, packageManager, origin);

  useEffect(() => {
    queueMicrotask(() => setOrigin(window.location.origin));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", appTheme === "dark");

    return () => {
      document.documentElement.classList.remove("dark");
    };
  }, [appTheme]);

  async function copyCommand() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  function resetPreset() {
    setPalette("github-light");
    setBodyFont("system");
    setHeadingFont("system");
    setRadius("sm");
    setDensity("default");
    setCode("github-light");
    setHeadings("divider");
    setLinks("clean");
    setLists("default");
    setQuotes("bar");
    setTables("grid");
    setImages("fluid");
    setCodeBlock("plain");
    setMode("tailwind-v4");
  }

  const configPanel = (
    <ConfigPanel
      code={code}
      codeBlock={codeBlock}
      bodyFont={bodyFont}
      density={density}
      headingFont={headingFont}
      headings={headings}
      images={images}
      links={links}
      lists={lists}
      onReset={resetPreset}
      palette={palette}
      quotes={quotes}
      radius={radius}
      setCode={setCode}
      setCodeBlock={setCodeBlock}
      setDensity={setDensity}
      setHeadings={setHeadings}
      setImages={setImages}
      setLinks={setLinks}
      setLists={setLists}
      setPalette={setPalette}
      setQuotes={setQuotes}
      setRadius={setRadius}
      setTables={setTables}
      setBodyFont={setBodyFont}
      setHeadingFont={setHeadingFont}
      tables={tables}
    />
  );

  return (
    <Dialog>
      <div
        className={cn(
          "flex h-dvh flex-col overflow-hidden bg-muted p-3 text-foreground md:p-4",
          appTheme === "dark" && "dark",
        )}
      >
        <header className="mb-3 flex h-11 shrink-0 items-center gap-3 md:mb-4 lg:hidden">
          <Sheet>
            <SheetTrigger
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background shadow-xs/5 lg:hidden"
              render={<button type="button" />}
            >
              <MenuIcon className="size-4" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetPopup
              className={cn(
                "w-[min(100vw-2rem,20rem)] p-0",
                configPanelClass,
              )}
              side="left"
            >
              <div className="flex h-full flex-col">{configPanel}</div>
              <SheetClose className="sr-only">Close</SheetClose>
            </SheetPopup>
          </Sheet>

        </header>

        <div className="flex min-h-0 flex-1 gap-3 md:gap-4">
          <aside
            className={cn(
              "hidden h-full w-[16.5rem] shrink-0 flex-col overflow-hidden rounded-2xl lg:flex xl:w-[18rem]",
              configPanelClass,
            )}
          >
            {configPanel}
          </aside>

          <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
            <Tabs className="flex h-full min-h-0 flex-col" defaultValue="preview">
              <Frame className="flex h-full min-h-0 flex-col">
                <FramePanel className="flex h-full min-h-0 flex-col overflow-hidden p-0">
                  <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b px-4 py-3 md:px-5">
                    <TabsList className="h-8">
                      <TabsTrigger value="preview">Preview</TabsTrigger>
                      <TabsTrigger value="markdown">Markdown</TabsTrigger>
                      <TabsTrigger value="css">CSS</TabsTrigger>
                    </TabsList>
                    <div className="flex items-center gap-2">
                      <Button
                        aria-label={`Switch to ${appTheme === "dark" ? "light" : "dark"} mode`}
                        onClick={() =>
                          setAppTheme((current) =>
                            current === "dark" ? "light" : "dark",
                          )
                        }
                        size="icon-xs"
                        variant="ghost"
                      >
                        {appTheme === "dark" ? <SunIcon /> : <MoonIcon />}
                      </Button>
                    </div>
                  </div>

                  <TabsContent className="mt-0 min-h-0 flex-1 overflow-auto outline-none [color-scheme:light]" value="preview">
                    <div className="p-4 md:p-5">
                      <style>{css}</style>
                      <article className="styles-md mx-auto p-5 md:p-7" dangerouslySetInnerHTML={{ __html: html }} />
                    </div>
                  </TabsContent>

                  <TabsContent className="mt-0 flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-4 outline-none md:p-5" value="markdown">
                    <p className="shrink-0 text-xs text-muted-foreground">Edit sample content to test tables, tasks, quotes, and code.</p>
                    <Textarea className="min-h-[min(48dvh,440px)] flex-1 font-mono" onChange={(event) => setMarkdown(event.target.value)} value={markdown} />
                  </TabsContent>

                  <TabsContent className="mt-0 flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-4 outline-none md:p-5" value="css">
                    <p className="shrink-0 text-xs text-muted-foreground">Scoped `.styles-md` payload for registry install.</p>
                    <pre className="min-h-[min(48dvh,440px)] flex-1 overflow-auto rounded-xl border bg-muted p-4 text-xs leading-relaxed"><code>{css}</code></pre>
                  </TabsContent>

                </FramePanel>
              </Frame>
            </Tabs>
          </main>
        </div>
      </div>
      <GetCodeDialog
        copied={copied}
        command={command}
        mode={mode}
        onCopy={copyCommand}
        packageManager={packageManager}
        setMode={setMode}
        setPackageManager={setPackageManager}
        setTemplate={setTemplate}
        template={template}
      />
    </Dialog>
  );
}

function ConfigPanel({
  palette,
  setPalette,
  bodyFont,
  setBodyFont,
  headingFont,
  setHeadingFont,
  radius,
  setRadius,
  density,
  setDensity,
  headings,
  setHeadings,
  links,
  setLinks,
  lists,
  setLists,
  quotes,
  setQuotes,
  tables,
  setTables,
  images,
  setImages,
  codeBlock,
  setCodeBlock,
  code,
  setCode,
  onReset,
}: {
  palette: PalettePreset;
  setPalette: (v: PalettePreset) => void;
  bodyFont: FontPreset;
  setBodyFont: (v: FontPreset) => void;
  headingFont: FontPreset;
  setHeadingFont: (v: FontPreset) => void;
  radius: RadiusPreset;
  setRadius: (v: RadiusPreset) => void;
  density: DensityPreset;
  setDensity: (v: DensityPreset) => void;
  headings: HeadingPreset;
  setHeadings: (v: HeadingPreset) => void;
  links: LinkPreset;
  setLinks: (v: LinkPreset) => void;
  lists: ListPreset;
  setLists: (v: ListPreset) => void;
  quotes: QuotePreset;
  setQuotes: (v: QuotePreset) => void;
  tables: TablePreset;
  setTables: (v: TablePreset) => void;
  images: ImagePreset;
  setImages: (v: ImagePreset) => void;
  codeBlock: CodeBlockPreset;
  setCodeBlock: (v: CodeBlockPreset) => void;
  code: CodePreset;
  setCode: (v: CodePreset) => void;
  onReset: () => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center justify-between border-b px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <div className="grid size-8 place-items-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
            md
          </div>
          <span className="truncate text-sm font-semibold">styles-md</span>
        </div>
      </div>

      <ScrollArea className="min-h-0 flex-1" scrollFade>
        <div className="flex flex-col py-1">
          <ConfigRow
            label="Palette"
            onChange={(value) => setPalette(value as PalettePreset)}
            options={paletteOptions}
            value={palette}
          />
          <ConfigRow
            label="Body font"
            onChange={(value) => setBodyFont(value as FontPreset)}
            options={fontOptions}
            value={bodyFont}
          />
          <ConfigRow
            label="Heading font"
            onChange={(value) => setHeadingFont(value as FontPreset)}
            options={fontOptions}
            value={headingFont}
          />
          <ConfigRow
            label="Radius"
            onChange={(value) => setRadius(value as RadiusPreset)}
            options={radiusOptions.map((item) => ({
              id: item.id,
              label: item.label,
            }))}
            value={radius}
          />
          <ConfigRow
            label="Density"
            onChange={(value) => setDensity(value as DensityPreset)}
            options={densityOptions.map((item) => ({
              id: item.id,
              label: item.label,
            }))}
            value={density}
          />

          <ConfigGroupLabel>Elements</ConfigGroupLabel>
          <ConfigRow
            label="Headings"
            onChange={(value) => setHeadings(value as HeadingPreset)}
            options={headingOptions}
            value={headings}
          />
          <ConfigRow
            label="Links"
            onChange={(value) => setLinks(value as LinkPreset)}
            options={linkOptions}
            value={links}
          />
          <ConfigRow
            label="Lists"
            onChange={(value) => setLists(value as ListPreset)}
            options={listOptions}
            value={lists}
          />
          <ConfigRow
            label="Quotes"
            onChange={(value) => setQuotes(value as QuotePreset)}
            options={quoteOptions}
            value={quotes}
          />
          <ConfigRow
            label="Tables"
            onChange={(value) => setTables(value as TablePreset)}
            options={tableOptions}
            value={tables}
          />
          <ConfigRow
            label="Images"
            onChange={(value) => setImages(value as ImagePreset)}
            options={imageOptions}
            value={images}
          />
          <ConfigRow
            label="Code blocks"
            onChange={(value) => setCodeBlock(value as CodeBlockPreset)}
            options={codeBlockOptions}
            value={codeBlock}
          />
          <ConfigRow
            label="Code theme"
            onChange={(value) => setCode(value as CodePreset)}
            options={codeOptions.map((item) => ({
              id: item.id,
              label: item.label,
            }))}
            value={code}
          />
        </div>
      </ScrollArea>

      <div className="flex shrink-0 flex-col gap-2 border-t p-3">
        <Button
          className="w-full"
          onClick={onReset}
          size="sm"
          variant="outline"
        >
          <RotateCcwIcon data-icon="inline-start" />
          Reset
        </Button>
        <Button
          className="w-full"
          render={<DialogTrigger />}
          size="sm"
        >
          Get Code
        </Button>
      </div>
    </div>
  );
}

function GetCodeDialog({
  copied,
  command,
  mode,
  packageManager,
  setMode,
  setPackageManager,
  template,
  setTemplate,
  onCopy,
}: {
  copied: boolean;
  command: string;
  mode: OutputMode;
  packageManager: PackageManager;
  setMode: (v: OutputMode) => void;
  setPackageManager: (v: PackageManager) => void;
  template: Template;
  setTemplate: (v: Template) => void;
  onCopy: () => void;
}) {
  return (
    <DialogPopup className="max-w-[30rem] overflow-hidden p-0 shadow-2xl">
      <DialogHeader className="border-b p-5 pb-4">
        <DialogTitle className="text-lg">Get Code</DialogTitle>
        <DialogDescription>
          Pick output and framework, then copy install command.
        </DialogDescription>
      </DialogHeader>
      <DialogPanel className="space-y-5 p-5" scrollFade={false}>
        <div className="space-y-3">
          <p className="text-sm font-medium">Output</p>
          <div className="grid grid-cols-2 gap-2">
            {outputModes.map((item) => (
              <OptionTile
                active={mode === item.id}
                key={item.id}
                label={item.label}
                onClick={() => setMode(item.id)}
              />
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-medium">Framework</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {templates.map((item) => (
              <OptionTile
                active={template === item.id}
                key={item.id}
                label={item.label}
                onClick={() => setTemplate(item.id)}
              />
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border bg-muted">
          <div className="flex items-center gap-1 border-b px-3 py-2">
            <div className="mr-2 grid size-7 place-items-center rounded-md border text-muted-foreground">
              <span className="text-xs font-semibold">/</span>
            </div>
            {packageManagers.map((item) => (
              <button
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  packageManager === item.id
                    ? "bg-background text-foreground shadow-xs/5"
                    : "text-muted-foreground hover:bg-background/70 hover:text-foreground",
                )}
                key={item.id}
                onClick={() => setPackageManager(item.id)}
                type="button"
              >
                {item.label}
              </button>
            ))}
            <button
              aria-label="Copy command"
              className="ml-auto grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-background/70 hover:text-foreground"
              onClick={onCopy}
              type="button"
            >
              {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-foreground">
            <code>{command}</code>
          </pre>
        </div>
      </DialogPanel>
      <DialogFooter className="border-t bg-popover p-5 pt-4">
        <Button
          className="w-full"
          onClick={onCopy}
        >
          {copied ? "Copied" : "Copy Command"}
        </Button>
      </DialogFooter>
    </DialogPopup>
  );
}

function OptionTile({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={cn(
        "flex min-h-14 items-center rounded-xl border px-4 text-left text-sm font-medium transition-colors",
        active
          ? "border-ring bg-accent text-foreground shadow-inner"
          : "bg-background text-muted-foreground hover:bg-accent hover:text-foreground",
      )}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

function ConfigGroupLabel({ children }: { children: ReactNode }) {
  return (
    <p className="px-4 pt-3 pb-0.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
      {children}
    </p>
  );
}

function ConfigRow({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ id: string; label: string; category?: string }>;
}) {
  const selectedLabel = formatOptionLabel(
    options.find((item) => item.id === value)?.label ?? value,
  );
  const categories = Array.from(
    new Set(options.map((item) => item.category).filter(Boolean)),
  );

  return (
    <div className="flex items-center justify-between gap-3 px-4 py-1.5">
      <span className="shrink-0 text-sm text-muted-foreground">{label}</span>
      <Select
        onValueChange={(next) => {
          if (next) {
            onChange(next);
          }
        }}
        value={value}
      >
        <SelectTrigger
          className={cn(
            "h-8 min-h-8 w-40 bg-background shadow-none",
            "hover:bg-accent",
            "[&_svg]:text-muted-foreground",
          )}
          size="sm"
        >
          <SelectValue>{selectedLabel}</SelectValue>
        </SelectTrigger>
        <SelectPopup align="end">
          {categories.length > 0
            ? categories.map((category) => (
                <SelectGroup key={category}>
                  <SelectGroupLabel>{category}</SelectGroupLabel>
                  {options
                    .filter((item) => item.category === category)
                    .map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {formatOptionLabel(item.label)}
                      </SelectItem>
                    ))}
                </SelectGroup>
              ))
            : options.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {formatOptionLabel(item.label)}
                </SelectItem>
              ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
