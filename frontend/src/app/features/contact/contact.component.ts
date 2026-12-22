import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../core/services/translation.service';
import { UiStateService } from '../../core/services/ui-state.service';
import { environment } from '../../../environments/environment';

const EMPTY = { name: '', email: '', subject: '', message: '', website: '' };

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html'
})
export class Contact {
  private readonly http = inject(HttpClient);
  protected readonly i18n = inject(TranslationService);
  protected readonly ui = inject(UiStateService);

  form = { ...EMPTY };
  readonly errors = signal<Record<string, string>>({});
  readonly state = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  private readonly emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
  private readonly nameRegex = /^[\p{L}\s'\-]+$/u;

  send(): void {
    const errors: Record<string, string> = {};
    const { name, email, subject, message } = this.form;

    if (name.trim().length < 2) errors['name'] = 'validation.name.minLength';
    else if (!this.nameRegex.test(name.trim())) errors['name'] = 'validation.name.pattern';
    if (!email.trim()) errors['email'] = 'validation.email.required';
    else if (!this.emailRegex.test(email.trim())) errors['email'] = 'validation.email.format';
    if (subject.trim().length < 3) errors['subject'] = 'validation.subject.minLength';
    if (message.trim().length < 10) errors['message'] = 'validation.message.minLength';

    this.errors.set(errors);
    if (Object.keys(errors).length > 0) return;

    this.state.set('sending');
    this.http.post(`${environment.apiUrl}/api/contact`, this.form).subscribe({
      next: () => {
        this.form = { ...EMPTY };
        this.state.set('sent');
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 400 && err.error?.errors) {
          this.errors.set(err.error.errors);
          this.state.set('idle');
        } else {
          this.state.set('failed');
        }
      }
    });
  }
}
