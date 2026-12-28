"use client"

import { useEffect, useState } from "react"
import { Menu, Moon, Sun, X } from "lucide-react"
import { nav, profile } from "@/lib/content"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" },
    )
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s))
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      observer.disconnect()
      window.removeEventListener("keydown", onKey)
    }
  }, [])

  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark")
    try {
      localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {}
  }

  const links = nav.map((item) => (
    <a
      key={item.id}
      href={`#${item.id}`}
      onClick={() => setOpen(false)}
      aria-current={active === item.id ? "true" : undefined}
      className="flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current]:bg-primary/10 aria-[current]:text-primary"
    >
      {item.label}
    </a>
  ))

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="progress" aria-hidden="true" />
      <nav className="wrap flex h-16 items-center justify-between gap-3">
        <a href="#top" className="min-w-0 font-display text-xs font-bold leading-snug sm:text-sm xl:text-base">
  Full-Stack · Data Science &amp; ML · Network Security
</a>
        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-1 lg:flex">{links}</div>
          <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark" className="icon-btn border-0">
            <Sun size={20} className="hidden dark:block" />
            <Moon size={20} className="dark:hidden" />
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Menu"
            className="icon-btn border-0 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {open && <div className="wrap flex flex-col pb-4 lg:hidden">{links}</div>}
    </header>
  )
}
