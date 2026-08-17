import { Component, ElementRef, AfterViewInit, inject } from '@angular/core';
import { gsap } from 'gsap';
import { PROFILE } from '../../data/portfolio-data';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class HeroComponent implements AfterViewInit {
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  readonly profile = PROFILE;

  ngAfterViewInit(): void {
    const root = this.host.nativeElement;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from(root.querySelectorAll('.hero-avatar, .hero-eyebrow'), { opacity: 0, y: 12, duration: 0.5, stagger: 0.05 })
      .from(root.querySelectorAll('.hero-line'), { opacity: 0, y: 26, duration: 0.7, stagger: 0.08 }, '-=0.2')
      .from(root.querySelectorAll('.hero-sub'), { opacity: 0, y: 16, duration: 0.6 }, '-=0.35')
      .from(root.querySelectorAll('.hero-cta'), { opacity: 0, y: 12, duration: 0.5, stagger: 0.06 }, '-=0.3')
      .from(root.querySelectorAll('.hero-card'), { opacity: 0, y: 20, scale: 0.98, duration: 0.6 }, '-=0.4');
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
