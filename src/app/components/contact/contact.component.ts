import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RevealDirective } from '../../directives/reveal.directive';
import { PROFILE } from '../../portfolio.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  profile = PROFILE;
  name = '';
  email = '';
  msg = '';

  send(): void {
    const subject = encodeURIComponent(`Project Inquiry from ${this.name}`);
    const body = encodeURIComponent(`From: ${this.name} (${this.email})\n\n${this.msg}`);
    window.location.href = `mailto:${this.profile.email}?subject=${subject}&body=${body}`;
  }
}
