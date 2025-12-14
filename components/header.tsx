"use client"

import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="text-xl lg:text-2xl font-bold tracking-tight">
            CLOSET
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              브랜드 소개
            </a>
            <a href="#values" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              가치
            </a>
            <a href="#philosophy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              철학
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              문의
            </a>
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/careers">
              <Button variant="outline" size="sm">
                채용
              </Button>
            </Link>
            <Button variant="default" size="sm">
              쇼핑하기
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2" aria-label="메뉴 열기">
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                브랜드 소개
              </a>
              <a href="#values" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                가치
              </a>
              <a href="#philosophy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                철학
              </a>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                문의
              </a>
              <Link href="/careers">
                <Button variant="outline" size="sm" className="w-full">
                  채용
                </Button>
              </Link>
              <Button variant="default" size="sm" className="w-full">
                쇼핑하기
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
