import { Directive, ElementRef, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements OnInit {
  private el = inject(ElementRef<HTMLElement>);

  ngOnInit(): void {
    const node: HTMLElement = this.el.nativeElement;
    node.classList.add('reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          node.classList.add('in');
          const bar = node.querySelector<HTMLElement>('.bar-fill');
          if (bar && bar.dataset['lvl']) {
            setTimeout(() => (bar.style.width = bar.dataset['lvl'] + '%'), 200);
          }
          io.unobserve(node);
        }
      });
    }, { threshold: 0.15 });
    io.observe(node);
  }
}
