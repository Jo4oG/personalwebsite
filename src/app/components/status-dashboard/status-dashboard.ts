import { Component, ElementRef, AfterViewInit, inject } from '@angular/core';
import { SKILLS, STATUS_LABEL } from '../../data/portfolio-data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-status-dashboard',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './status-dashboard.html',
  styleUrl: './status-dashboard.css',
})
export class StatusDashboardComponent implements AfterViewInit {
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  readonly skills = SKILLS;
  readonly statusLabel = STATUS_LABEL;

  ngAfterViewInit(): void {
    const bars = this.host.nativeElement.querySelectorAll<HTMLElement>('.bar-fill');
    const values = this.host.nativeElement.querySelectorAll<HTMLElement>('.bar-value');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const row = entry.target as HTMLElement;
          const fill = row.querySelector<HTMLElement>('.bar-fill');
          const value = row.querySelector<HTMLElement>('.bar-value');
          const target = Number(row.dataset['value'] ?? 0);
          if (fill) fill.style.width = `${target}%`;
          if (value) this.animateCount(value, target);
          obs.unobserve(row);
        }
      },
      { threshold: 0.4 },
    );

    this.host.nativeElement.querySelectorAll<HTMLElement>('.bar-row').forEach((row) => observer.observe(row));

    void bars;
    void values;
  }

  private animateCount(el: HTMLElement, target: number): void {
    const duration = 900;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(eased * target)}%`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}
