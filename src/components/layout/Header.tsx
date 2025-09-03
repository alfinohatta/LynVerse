"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle, SheetDescription } from '@/components/ui/sheet';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex items-center">
          <Link href="#home" className="flex items-center space-x-2">
            <Bot className="h-8 w-8 text-primary" />
            <span className="font-bold font-headline text-2xl tracking-tighter">LynVerse</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium ml-6">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="transition-colors hover:text-primary">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" className="md:hidden px-2">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
              <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              <SheetDescription className="sr-only">
                A list of navigation links to sections of the page.
              </SheetDescription>
              <div className="flex flex-col h-full">
                <div className="p-6">
                  <Link href="#home" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                    <Bot className="h-8 w-8 text-primary" />
                    <span className="font-bold font-headline text-2xl tracking-tighter">LynVerse</span>
                  </Link>
                </div>
                <nav className="flex-grow grid gap-2 px-6 pb-6">
                  {navLinks.map(({ href, label }) => (
                     <SheetClose key={href} asChild>
                        <Link
                          href={href}
                          className="flex items-center space-x-2 rounded-md p-2 -ml-2 font-medium text-lg hover:bg-accent"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {label}
                        </Link>
                      </SheetClose>
                  ))}
                </nav>
                 <div className="p-6 mt-auto">
                    <Button asChild className="w-full" size="lg">
                      <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
                    </Button>
                  </div>
              </div>
            </SheetContent>
          </Sheet>
           <Button asChild className="hidden md:flex" size="lg">
              <Link href="#contact">Get Started</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
