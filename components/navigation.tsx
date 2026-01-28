"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Menu, X, Sparkles, Sun, Moon } from "lucide-react"
import { useModal } from "@/components/modal-provider"

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#ecosystem", label: "Ecosystem" },
  { href: "/about", label: "About" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { openModal } = useModal()
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? "bg-background/80 backdrop-blur-lg border-b shadow-sm" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="size-4 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">
            MEDHAVY
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground px-4 py-2 rounded-full transition-all hover:text-foreground hover:bg-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="size-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors relative overflow-hidden"
            aria-label="Toggle theme"
          >
            {mounted && (
              <>
                <Sun className={`size-5 absolute transition-all duration-300 ${
                  theme === "dark" ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`} />
                <Moon className={`size-5 absolute transition-all duration-300 ${
                  theme === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                }`} />
              </>
            )}
          </button>
          <Button 
            variant="ghost" 
            className="rounded-full" 
            onClick={() => openModal("contact")}
          >
            Contact Us
          </Button>
          <Button 
            className="rounded-full shadow-lg shadow-primary/25"
            onClick={() => openModal("get-started")}
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="size-10 rounded-full bg-muted flex items-center justify-center"
            aria-label="Toggle theme"
          >
            {mounted && (
              <>
                <Sun className={`size-5 absolute transition-all duration-300 ${
                  theme === "dark" ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`} />
                <Moon className={`size-5 absolute transition-all duration-300 ${
                  theme === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                }`} />
              </>
            )}
          </button>
          <button
            className="size-10 rounded-full bg-muted flex items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-80 border-b bg-background/95 backdrop-blur" : "max-h-0"
        }`}
      >
        <nav className="container mx-auto flex flex-col gap-2 px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground py-2 px-4 rounded-lg transition-colors hover:text-foreground hover:bg-muted"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 mt-2 pt-2 border-t">
            <Button 
              variant="outline" 
              className="rounded-full bg-transparent w-full"
              onClick={() => {
                openModal("contact")
                setIsOpen(false)
              }}
            >
              Contact Us
            </Button>
            <Button 
              className="rounded-full w-full"
              onClick={() => {
                openModal("get-started")
                setIsOpen(false)
              }}
            >
              Get Started
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
