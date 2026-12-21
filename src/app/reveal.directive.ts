import { AfterViewInit, Directive, ElementRef, OnDestroy, inject } from '@angular/core';

@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements AfterViewInit, OnDestroy {
  private el: HTMLElement = inject(ElementRef).nativeElement;
  private io?: IntersectionObserver;
  ngAfterViewInit() {
    this.el.classList.add('reveal');
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { this.el.classList.add('shown'); this.io?.disconnect(); }
    }, { threshold: 0.15 });
    this.io.observe(this.el);
  }
  ngOnDestroy() { this.io?.disconnect(); }
}
