import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { PROFILE } from '../../portfolio.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements AfterViewInit {
  @ViewChild('stage') stage!: ElementRef<HTMLElement>;
  @ViewChild('card') card!: ElementRef<HTMLElement>;
  profile = PROFILE;
  nameHtml = '';

  constructor() {
    this.nameHtml = this.buildName();
  }

  private buildName(): string {
    const lines: [string, boolean][] = [['Pawan Chand', false], ['Jhuriya', true]];
    let html = ''; let d = 0;
    lines.forEach(([text, accent], li) => {
      if (accent) html += '<em>';
      for (const ch of text) {
        const delay = (0.4 + d * 0.045).toFixed(3);
        if (ch === ' ') html += `<span class="l" style="animation-delay:${delay}s">&nbsp;</span>`;
        else html += `<span class="l" style="animation-delay:${delay}s">${ch}</span>`;
        d++;
      }
      if (accent) html += '</em>';
      if (li === 0) html += '<br>';
    });
    return html;
  }

  ngAfterViewInit(): void {
    if (matchMedia('(pointer:coarse)').matches) return;
    const stage = this.stage.nativeElement;
    const card = this.card.nativeElement;
    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.animation = 'none';
      card.style.transform = `rotateY(${(px - 0.5) * -26}deg) rotateX(${(py - 0.5) * 18}deg)`;
    });
    stage.addEventListener('mouseleave', () => {
      card.style.animation = 'floaty 7s ease-in-out infinite';
      card.style.transform = '';
    });
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
