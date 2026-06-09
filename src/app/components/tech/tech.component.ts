import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RevealDirective } from '../../directives/reveal.directive';
import { TiltDirective } from '../../directives/tilt.directive';
import { TECH } from '../../portfolio.data';

@Component({
  selector: 'app-tech',
  standalone: true,
  imports: [CommonModule, RevealDirective, TiltDirective],
  templateUrl: './tech.component.html',
  styleUrls: ['./tech.component.scss']
})
export class TechComponent {
  tech = TECH;
  constructor(private sanitizer: DomSanitizer) {}
  safe(svg: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(svg);
  }
}
