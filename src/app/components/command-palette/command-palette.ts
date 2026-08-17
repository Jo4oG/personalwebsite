import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommandPaletteService } from '../../services/command-palette.service';
import { LINKS, SECTIONS } from '../../data/portfolio-data';

interface PaletteCommand {
  id: string;
  label: string;
  group: 'Navigate' | 'Connect';
  hint: string;
  run: () => void;
}

@Component({
  selector: 'app-command-palette',
  standalone: true,
  templateUrl: './command-palette.html',
  styleUrl: './command-palette.css',
})
export class CommandPaletteComponent implements AfterViewInit {
  readonly palette = inject(CommandPaletteService);

  @ViewChild('input') private inputRef?: ElementRef<HTMLInputElement>;

  readonly query = signal('');
  readonly activeIndex = signal(0);

  private readonly commands: PaletteCommand[] = [
    ...SECTIONS.map((s) => ({
      id: `nav-${s.id}`,
      label: `Go to ${s.label}`,
      group: 'Navigate' as const,
      hint: 'Section',
      run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    })),
    ...LINKS.filter((l) => !l.href.startsWith('[')).map((l) => ({
      id: `link-${l.label}`,
      label: l.label === 'Email' ? 'Copy email address' : `Open ${l.label}`,
      group: 'Connect' as const,
      hint: l.icon === 'mail' ? 'Copy' : 'External',
      run: () => {
        if (l.icon === 'mail') {
          navigator.clipboard?.writeText(l.href.replace('mailto:', ''));
        } else {
          window.open(l.href, '_blank', 'noopener');
        }
      },
    })),
  ];

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.commands;
    return this.commands.filter((c) => c.label.toLowerCase().includes(q));
  });

  itemsForGroup(group: string): PaletteCommand[] {
    return this.filtered().filter((c) => c.group === group);
  }

  ngAfterViewInit(): void {
    // no-op placeholder for future focus-management hooks
  }

  @HostListener('document:keydown', ['$event'])
  onGlobalKeydown(e: KeyboardEvent): void {
    const isToggle = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
    if (isToggle) {
      e.preventDefault();
      this.palette.toggle();
      if (this.palette.isOpen()) {
        this.query.set('');
        this.activeIndex.set(0);
        queueMicrotask(() => this.inputRef?.nativeElement.focus());
      }
      return;
    }

    if (!this.palette.isOpen()) return;

    if (e.key === 'Escape') {
      this.palette.close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.activeIndex.update((i) => Math.min(i + 1, this.filtered().length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.activeIndex.update((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      const cmd = this.filtered()[this.activeIndex()];
      if (cmd) {
        cmd.run();
        this.palette.close();
      }
    }
  }

  onQueryChange(value: string): void {
    this.query.set(value);
    this.activeIndex.set(0);
  }

  run(cmd: PaletteCommand): void {
    cmd.run();
    this.palette.close();
  }

  close(): void {
    this.palette.close();
  }
}
