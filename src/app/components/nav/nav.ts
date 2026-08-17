import { Component, inject } from '@angular/core';
import { CommandPaletteService } from '../../services/command-palette.service';
import { SECTIONS, STATUS_LABEL } from '../../data/portfolio-data';

@Component({
  selector: 'app-nav',
  standalone: true,
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class NavComponent {
  private readonly palette = inject(CommandPaletteService);

  readonly sections = SECTIONS;
  readonly statusLabel = STATUS_LABEL;
  readonly isMac = typeof navigator !== 'undefined' && /Mac/i.test(navigator.platform ?? navigator.userAgent);

  openPalette(): void {
    this.palette.open();
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
