import { Component, inject, signal } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';

/**
 * Los tres tipos de web. La miniatura no se sustituye: las mismas piezas
 * se recolocan para que se vea qué añade cada tipo.
 */
@Component({
  selector: 'app-types',
  standalone: true,
  templateUrl: './types.component.html',
  styleUrl: './types.component.css'
})
export class Types {
  protected readonly t = inject(TranslationService).t;
  protected readonly active = signal(0);
}
