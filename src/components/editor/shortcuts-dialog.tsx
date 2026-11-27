'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ShortcutGroup {
  title: string;
  shortcuts: { keys: string[]; description: string }[];
}

const SHORTCUT_GROUPS: ShortcutGroup[] = [
  {
    title: 'Editing',
    shortcuts: [
      { keys: ['Ctrl', 'Z'], description: 'Undo' },
      { keys: ['Ctrl', 'Shift', 'Z'], description: 'Redo' },
      { keys: ['Shift', 'Enter'], description: 'New line (multiline equations)' },
      { keys: ['Tab'], description: 'Jump to the next placeholder' },
      { keys: ['Shift', 'Tab'], description: 'Jump to the previous placeholder' },
      { keys: ['Ctrl', '/'], description: 'Open this shortcuts dialog' },
    ],
  },
  {
    title: 'Typing math',
    shortcuts: [
      { keys: ['\\frac', 'Space'], description: 'Insert a fraction — any LaTeX command converts as you type' },
      { keys: ['\\sqrt', 'Space'], description: 'Insert a square root' },
      { keys: ['\\int', 'Space'], description: 'Insert an integral' },
      { keys: ['^'], description: 'Superscript (exponent)' },
      { keys: ['_'], description: 'Subscript (index)' },
      { keys: ['pi', 'Space'], description: 'Inline shortcuts: pi → π, sqrt → √, <= → ≤' },
    ],
  },
];

interface ShortcutsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ShortcutsDialog({ open, onOpenChange }: ShortcutsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>
            The editor understands LaTeX natively — most things are faster from the keyboard.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          {SHORTCUT_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {group.title}
              </h3>
              <ul className="space-y-1.5">
                {group.shortcuts.map((shortcut) => (
                  <li
                    key={shortcut.description}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="flex flex-wrap gap-1">
                      {shortcut.keys.map((key) => (
                        <kbd
                          key={key}
                          className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground/80"
                        >
                          {key}
                        </kbd>
                      ))}
                    </span>
                    <span className="text-right text-xs text-muted-foreground">
                      {shortcut.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
