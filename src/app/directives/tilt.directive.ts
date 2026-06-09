import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appTilt]',
  standalone: true
})
export class TiltDirective {
  private el = inject(ElementRef<HTMLElement>);
  private isTouch = matchMedia('(pointer:coarse)').matches;

  @HostListener('mousemove', ['$event'])
  onMove(e: MouseEvent): void {
    if (this.isTouch) return;
    const node = this.el.nativeElement;
    const r = node.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    node.style.transform = `rotateY(${(px - 0.5) * 12}deg) rotateX(${(0.5 - py) * 12}deg) translateY(-6px)`;
    node.style.setProperty('--mx', px * 100 + '%');
    node.style.setProperty('--my', py * 100 + '%');
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.el.nativeElement.style.transform = '';
  }
}
