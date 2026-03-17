/**
 * Cap News Network - Navbar Component
 * Design: Sleek Dark Newsroom Aesthetic
 * - Sticky navigation with minimal chrome
 * - Teal accent for interactive elements
 */

import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">CNN</span>
              </div>
              <span className="font-bold text-lg hidden sm:inline">Cap News Network</span>
              <span className="font-bold text-lg sm:hidden">CNN</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/">
              <span className="text-foreground hover:text-primary transition-colors cursor-pointer">Home</span>
            </Link>
            <Link href="/blog">
              <span className="text-foreground hover:text-primary transition-colors cursor-pointer">Stories</span>
            </Link>
            <Link href="/about">
              <span className="text-foreground hover:text-primary transition-colors cursor-pointer">About</span>
            </Link>
            <Link href="/submit">
              <button className="bg-accent text-accent-foreground px-4 py-2 rounded font-semibold hover:opacity-90 transition-opacity">
                Submit Story
              </button>
            </Link>
            <Link href="/admin">
              <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer text-sm">Admin</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-secondary rounded transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4 flex flex-col gap-3">
            <Link href="/">
              <span className="block text-foreground hover:text-primary transition-colors cursor-pointer py-2">Home</span>
            </Link>
            <Link href="/blog">
              <span className="block text-foreground hover:text-primary transition-colors cursor-pointer py-2">Stories</span>
            </Link>
            <Link href="/about">
              <span className="block text-foreground hover:text-primary transition-colors cursor-pointer py-2">About</span>
            </Link>
            <Link href="/submit">
              <button className="w-full bg-accent text-accent-foreground px-4 py-2 rounded font-semibold hover:opacity-90 transition-opacity">
                Submit Story
              </button>
            </Link>
            <Link href="/admin">
              <span className="block text-muted-foreground hover:text-primary transition-colors cursor-pointer text-sm py-2">Admin</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
