import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../directives/reveal.directive';
import { PROCESS } from '../../portfolio.data';

@Component({
  selector: 'app-process',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './process.component.html',
  styleUrls: ['./process.component.scss']
})
export class ProcessComponent {
  process = PROCESS;
}
