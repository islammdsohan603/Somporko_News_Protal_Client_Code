'use client';

import { useEffect, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export default function TopBar() {
  const [dateStr, setDateStr] = useState('');
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [clicked, setClicked] = useState(false);
  const [, startTransition] = useTransition();

  useEffect(() => {
    setMounted(true);
    const now = new Date();
    const opts: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    setDateStr(now.toLocaleDateString('bn-BD', opts));
  }, []);

  const toggleTheme = () => {
    startTransition(() => {
      setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
    });
  };

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between text-xs sm:text-sm">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="opacity-90">{dateStr}</span>
          <span className="hidden sm:inline opacity-40">|</span>
          <span className="hidden sm:inline opacity-80">ঢাকা, বাংলাদেশ</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            className="size-8 text-primary-foreground hover:bg-primary-foreground/10"
            onClick={toggleTheme}
          >
            {mounted ? (
              resolvedTheme === 'dark' ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )
            ) : (
              <div className="size-4" />
            )}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setClicked(!clicked)}
            className="h-7 text-xm bg-primary-foreground/15 text-primary-foreground cursor-pointer hover:bg-primary-foreground/25 border-0 transition-colors"
          >
            {clicked ? 'সাবস্ক্রাইব হয়েছে' : 'সাবস্ক্রাইব করুন'}
          </Button>
        </div>
      </div>
    </div>
  );
}
