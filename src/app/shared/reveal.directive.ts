import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/**
 * Adds `.reveal-init` on init and `.reveal-in` once the host element scrolls
 * into view. Styling for these two classes lives in the global stylesheet.
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el: ElementRef<HTMLElement> = inject(ElementRef);
  private observer?: IntersectionObserver;

  /** Optional stagger delay in ms, applied via a CSS custom property. */
  readonly appReveal = input<number | ''>('');

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('reveal-init');

    const delay = this.appReveal();
    if (delay !== '' && delay !== null) {
      node.style.setProperty('--reveal-delay', `${delay}ms`);
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('reveal-in');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
