import type { ReactNode } from 'react';
import { LayoutGrid } from 'lucide-react';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-viewport">
      <div className="app-frame">
        <header className="app-header">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-xl bg-slate-900 text-white">
              <LayoutGrid size={19} aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">TRX Apps</p>
              <p className="text-xs text-slate-500">Application workspace</p>
            </div>
          </div>
        </header>
        <main id="main" className="app-main">{children}</main>
        <footer className="app-footer">
          <span>TRX Apps</span>
          <span>Mobile workspace</span>
        </footer>
      </div>
    </div>
  );
}
