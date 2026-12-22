import { Component, inject } from '@angular/core';
import { TranslationService, Lang } from './core/services/translation.service';
import { UiStateService } from './core/services/ui-state.service';
import { Types } from './features/types/types.component';
import { Contact } from './features/contact/contact.component';
import { PrivacyModal } from './features/privacy/privacy.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Types, Contact, PrivacyModal],
  templateUrl: './app.html'
})
export class App {
  protected readonly i18n = inject(TranslationService);
  protected readonly ui = inject(UiStateService);
  protected readonly year = new Date().getFullYear();
  protected readonly languages: { code: Lang; label: string }[] = [
    { code: 'es', label: 'Castellano' },
    { code: 'cat', label: 'Català' },
    { code: 'en', label: 'English' }
  ];
  protected readonly sections = [
    ['tipos', 'types'], ['proceso', 'process'], ['condiciones', 'terms'], ['sobre-mi', 'about'], ['faq', 'faq'], ['contacto', 'contact']
  ] as const;
}
