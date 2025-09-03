import { Bot } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t bg-secondary">
      <div className="container flex flex-col sm:flex-row items-center justify-between py-8">
        <div className="flex items-center space-x-2 mb-4 sm:mb-0">
          <Bot className="h-8 w-8 text-primary" />
          <span className="font-bold font-headline text-2xl tracking-tighter">LynVerse</span>
        </div>
        <p className="text-sm text-muted-foreground text-center sm:text-right">
          &copy; {currentYear} LynVerse. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
