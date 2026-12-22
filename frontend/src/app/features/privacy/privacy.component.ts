import { Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { UiStateService } from '../../core/services/ui-state.service';

@Component({
  selector: 'app-privacy-modal',
  standalone: true,
  templateUrl: './privacy.component.html'
})
export class PrivacyModal {
  protected readonly t = inject(TranslationService).t;
  protected readonly ui = inject(UiStateService);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    // <dialog> nativo: cierra con Escape y mantiene el foco dentro.
    effect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.ui.privacyOpen() && !dialog.open) dialog.showModal?.();
      else if (!this.ui.privacyOpen() && dialog.open) dialog.close();
    });
  }
}
