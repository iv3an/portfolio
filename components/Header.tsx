"use client";
import { Pause, Play } from "lucide-react";

import { useState, useEffect } from "react";
import { useMusic } from "./Music";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Header() {
  const { sound, toggleSound } = useMusic();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`mast fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-3xl transition-all duration-300 ${isScrolled ? "floating backdrop-blur-md rounded-full" : "rest"}`}
      style={{
        boxShadow: isScrolled
          ? "rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px"
          : "none",
      }}
    >
      <div className="flex items-center justify-between transition-all duration-300 px-2 pl-5 py-2">
        {/* Logo */}
        <Link
          href="#top"
          className="text-lg font-medium tracking-tight transition-colors duration-300 text-foreground"
        >
          <span className="wordmark">iwan.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          <Link
            href="#about"
            className="text-sm transition-colors text-muted-foreground hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="#work"
            className="text-sm transition-colors text-muted-foreground hover:text-foreground"
          >
            Work
          </Link>
          <Link
            href="#lately"
            className="text-sm transition-colors text-muted-foreground hover:text-foreground"
          >
            Now
          </Link>
          <Link
            href="#contact"
            className="text-sm transition-colors text-muted-foreground hover:text-foreground"
          >
            Contact
          </Link>
        </nav>

        <button className="sound" onClick={toggleSound} aria-pressed={sound}>
          {sound ? <Pause size={15} /> : <Play size={15} />}
          {sound ? "Pause" : "Music"}
        </button>
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="transition-colors md:hidden text-foreground"
          aria-expanded={isMenuOpen}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background px-6 py-8 md:hidden rounded-b-2xl">
          <nav className="flex flex-col gap-6">
            <Link
              href="#about"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="#work"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              Work
            </Link>
            <Link
              href="#lately"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              Now
            </Link>
            <Link
              href="#contact"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
