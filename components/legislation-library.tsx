"use client"

import { useEffect, useState } from "react"
import {
  Download,
  Eye,
  FileText,
  Scale,
  Search,
  X,
} from "lucide-react"
import {
  LEGISLATION_CATEGORIES,
  LEGISLATION_DOCUMENTS,
  type LegislationDocument,
} from "@/lib/legislation"
import { BRAND } from "@/lib/brand"

function PdfPreview({ doc, onClose }: { doc: LegislationDocument; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Vista previa: ${doc.title}`}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border bg-secondary px-5 py-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{doc.title}</p>
            <p className="text-xs text-muted-foreground">
              {doc.pages} páginas · {doc.size} · PDF
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={doc.file}
              download
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Descargar
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista previa"
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto bg-muted/40 p-6">
          <div className="mx-auto max-w-xl rounded-lg border border-border bg-background p-8 shadow-lg">
            <div className="mb-6 border-b border-border pb-4 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                República Dominicana
              </p>
              <h3 className="mt-2 font-heading text-lg font-semibold text-foreground">
                {doc.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">Año {doc.year}</p>
            </div>

            <div className="space-y-3">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="h-2.5 rounded-full bg-muted"
                  style={{ width: `${65 + ((i * 17) % 30)}%` }}
                />
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
              <p className="text-[10px] text-muted-foreground">{BRAND.fullName}</p>
              <span className="rounded border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
                Documento oficial
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DocumentCard({
  doc,
  onPreview,
}: {
  doc: LegislationDocument
  onPreview: (doc: LegislationDocument) => void
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10">
      <div className="relative flex items-center justify-center bg-gradient-to-br from-primary/5 via-accent/10 to-primary/5 px-6 py-10">
        <div className="relative">
          <div className="flex h-24 w-20 flex-col overflow-hidden rounded-lg border border-border bg-background shadow-md transition-transform group-hover:scale-105">
            <div className="flex h-6 items-center justify-center bg-accent">
              <span className="text-[9px] font-bold tracking-wider text-accent-foreground">PDF</span>
            </div>
            <div className="flex flex-1 flex-col gap-1.5 p-2">
              <div className="h-1 w-full rounded-full bg-muted" />
              <div className="h-1 w-4/5 rounded-full bg-muted" />
              <div className="h-1 w-full rounded-full bg-muted" />
              <div className="mt-auto flex justify-center">
                <FileText className="h-5 w-5 text-accent/70" aria-hidden="true" />
              </div>
            </div>
          </div>
          <span className="absolute -right-2 -top-2 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground shadow">
            {doc.year}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="w-fit rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent">
          {doc.category}
        </span>
        <h3 className="font-heading text-base font-semibold leading-snug text-foreground">
          {doc.title}
        </h3>
        <p className="text-xs leading-relaxed text-muted-foreground">{doc.summary}</p>
        <p className="text-[11px] text-muted-foreground">
          {doc.pages} págs. · {doc.size}
        </p>

        <div className="mt-auto flex gap-2 pt-2">
          <button
            type="button"
            onClick={() => onPreview(doc)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-accent/10"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Vista previa
          </button>
          <a
            href={doc.file}
            download
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Descargar
          </a>
        </div>
      </div>
    </article>
  )
}

export function LegislationLibrary() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string>("Todas")
  const [preview, setPreview] = useState<LegislationDocument | null>(null)

  const filtered = LEGISLATION_DOCUMENTS.filter((doc) => {
    const matchesCategory = category === "Todas" || doc.category === category
    const matchesQuery =
      query === "" ||
      doc.title.toLowerCase().includes(query.toLowerCase()) ||
      doc.summary.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesQuery
  })

  return (
    <>
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar ley o decreto..."
                aria-label="Buscar documentos legales"
                className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
            </div>
            <p className="text-sm text-muted-foreground">
              <Scale className="mr-1.5 inline h-4 w-4 text-accent" aria-hidden="true" />
              {filtered.length} documento{filtered.length !== 1 ? "s" : ""} disponibles
            </p>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {LEGISLATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  category === cat
                    ? "bg-accent text-accent-foreground"
                    : "border border-border bg-card text-muted-foreground hover:border-accent/40 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((doc) => (
                <DocumentCard key={doc.id} doc={doc} onPreview={setPreview} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-secondary/50 px-6 py-16 text-center">
              <FileText className="mx-auto h-10 w-10 text-muted-foreground/50" />
              <p className="mt-3 text-sm text-muted-foreground">
                No se encontraron documentos con ese criterio.
              </p>
            </div>
          )}
        </div>
      </section>

      {preview && <PdfPreview doc={preview} onClose={() => setPreview(null)} />}
    </>
  )
}
