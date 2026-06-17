"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Mail, MapPin, Menu, Search, X } from "lucide-react"
import { BRAND } from "@/lib/brand"
import { NAV_ITEMS } from "@/lib/navigation"
import { SocialLinks } from "@/components/social-links"
import { ThemeToggle } from "@/components/theme-toggle"

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${BRAND.fullName} inicio`}>
      <Image
        src={BRAND.logo}
        alt={BRAND.fullName}
        width={320}
        height={96}
        className="h-14 w-auto max-w-[220px] shrink-0 object-contain sm:h-16 sm:max-w-[260px] md:h-[4.5rem] md:max-w-[300px] lg:h-20 lg:max-w-[340px]"
        priority
      />
    </Link>
  )
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="hidden border-b border-border bg-secondary text-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Cayetano Rodríguez No. 153, Gazcue, Santo Domingo
            </span>
            <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {BRAND.email}
            </a>
          </div>
          <SocialLinks variant="bar" />
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`border-b transition-shadow ${
          scrolled ? "border-border bg-background/90 shadow-sm backdrop-blur" : "border-transparent bg-background"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 md:py-4">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="relative rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              aria-label="Buscar"
              className="rounded-full p-2 text-foreground/70 transition-colors hover:bg-muted hover:text-primary"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen((v) => !v)}
              className="rounded-full p-2 text-foreground/70 transition-colors hover:bg-muted hover:text-primary lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav className="border-t border-border bg-background px-6 py-3 lg:hidden" aria-label="Móvil">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-2 py-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="border-t border-border px-2 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground/80">Modo oscuro</span>
                  <ThemeToggle />
                </div>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
