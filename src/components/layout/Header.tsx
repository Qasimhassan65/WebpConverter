export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <span className="text-xl">⚡</span>
          </div>
          <span className="font-bold text-lg tracking-tight">FastWebP</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="hidden sm:inline-block">Privacy-First • Local Conversion</span>
          <a href="https://github.com" target="_blank" className="hover:text-primary transition-colors">
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
