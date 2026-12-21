'use client';

import { useState, useRef, useEffect } from 'react';
import { Check, Circle } from 'lucide-react';
import { useColor, DEFAULT_COLOR_ID } from '@/providers/color-provider';
import { cn } from '@/lib/utils';

export function ColorPicker({ className }: { className?: string }) {
  const { color, setColor, resetColor, colorThemes, getCurrentTheme } = useColor();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (
        !btnRef.current?.contains(e.target as Node) &&
        !dropdownRef.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const currentTheme = getCurrentTheme();

  return (
    <div className={cn('relative shrink-0', className)}>
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center justify-center w-10 h-10 border bg-surface transition-colors',
          open ? 'border-primary bg-surface-alt' : 'border-border hover:border-primary'
        )}
        aria-label="Change color theme"
        aria-expanded={open}
        aria-haspopup="true"
        title={currentTheme ? `Theme color: ${currentTheme.name}` : 'Change color theme'}
      >
        {currentTheme ? (
          <span
            className="w-4 h-4 rounded-[2px] border border-black/15"
            style={{ backgroundColor: currentTheme.swatch }}
          />
        ) : (
          <Circle className="w-4 h-4 fill-accent text-accent" />
        )}
      </button>

      {open && (
        <div
          ref={dropdownRef}
          role="dialog"
          aria-label="Theme color selector"
          className="absolute top-[calc(100%+8px)] right-0 bg-surface text-foreground border border-primary border-t-2 border-t-accent p-3.5 shadow-[0_20px_48px_rgba(17,19,22,0.18)] w-[252px] z-[1200]"
        >
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-border">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-primary flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              Color Theme
            </p>
            {color !== DEFAULT_COLOR_ID && (
              <button
                type="button"
                onClick={() => {
                  resetColor();
                  setOpen(false);
                }}
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground hover:text-accent transition-colors"
              >
                Reset
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2">
            {colorThemes.map((theme) => {
              const isActive = color === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => {
                    setColor(theme.id);
                    setOpen(false);
                  }}
                  aria-pressed={isActive}
                  title={theme.name}
                  className={cn(
                    'flex flex-col items-center gap-1.5 p-2 border bg-surface transition-colors cursor-pointer',
                    isActive
                      ? 'border-primary bg-surface-alt'
                      : 'border-border hover:border-primary'
                  )}
                >
                  <span
                    className="relative w-full h-7 rounded-[2px] border border-black/10 flex items-center justify-center"
                    style={{ backgroundColor: theme.swatch }}
                  >
                    {isActive && (
                      <Check className="w-3.5 h-3.5 text-[#ffffff] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]" />
                    )}
                  </span>
                  <span
                    className={cn(
                      'font-mono text-[10px] tracking-[0.02em] truncate w-full text-center',
                      isActive ? 'font-semibold text-primary' : 'text-muted-foreground'
                    )}
                  >
                    {theme.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
