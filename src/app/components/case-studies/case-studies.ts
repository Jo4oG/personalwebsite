import { Component, signal } from '@angular/core';
import { CASE_STUDIES } from '../../data/portfolio-data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-case-studies',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './case-studies.html',
  styleUrl: './case-studies.css',
})
export class CaseStudiesComponent {
  readonly studies = CASE_STUDIES;
  private readonly expandedId = signal<string | null>(this.studies[0]?.id ?? null);

  isExpanded(id: string): boolean {
    return this.expandedId() === id;
  }

  toggle(id: string): void {
    this.expandedId.update((current) => (current === id ? null : id));
  }
}
