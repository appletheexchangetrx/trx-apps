import type { ReactNode } from 'react';
import { Drawer } from 'vaul';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
}

export function BottomSheet({ open, onOpenChange, title, children }: BottomSheetProps) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-slate-950/40" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[88dvh] w-full max-w-md flex-col rounded-t-3xl bg-white outline-none">
          <div className="mx-auto my-3 h-1.5 w-10 rounded-full bg-slate-200" />
          <div className="flex items-center justify-between border-b border-slate-100 px-5 pb-4">
            <Drawer.Title className="font-semibold">{title}</Drawer.Title>
            <Drawer.Close aria-label="Close sheet" className="grid size-11 place-items-center rounded-full hover:bg-slate-100">
              <X size={18} />
            </Drawer.Close>
          </div>
          <div className="overflow-y-auto px-5 py-5">{children}</div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
