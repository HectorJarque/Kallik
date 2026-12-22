import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';
import { Contact } from './features/contact/contact.component';
import es from './i18n/es.json';
import en from './i18n/en.json';
import cat from './i18n/cat.json';

/** Forma de un objeto de textos: claves y longitudes de lista, sin los valores. */
const shape = (value: unknown): unknown =>
  typeof value === 'object' && value !== null
    ? Object.fromEntries(Object.entries(value).map(([key, child]) => [key, shape(child)]))
    : typeof value;

describe('Portfolio', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }));

  it('tiene los mismos textos en los tres idiomas', () => {
    expect(shape(en)).toEqual(shape(es));
    expect(shape(cat)).toEqual(shape(es));
  });

  it('pinta precios y secciones, sin prometer soporte', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    for (const id of ['tipos', 'incluye', 'proceso', 'condiciones', 'sobre-mi', 'faq', 'contacto']) {
      expect(root.querySelector('#' + id), id).not.toBeNull();
    }
    expect(JSON.stringify(es)).toContain('350 €');
    expect(JSON.stringify(es)).not.toMatch(/soporte|24h|Valencia|uwu/i);
  });

  it('no envía el formulario vacío y sí uno correcto', () => {
    const contact = TestBed.createComponent(Contact).componentInstance;
    const http = TestBed.inject(HttpTestingController);

    contact.send();
    expect(Object.keys(contact.errors())).toEqual(['name', 'email', 'subject', 'message']);
    http.expectNone('/api/contact');

    contact.form = { name: 'Ana', email: 'ana@example.com', subject: 'Web', message: 'Quiero una web sencilla', website: '' };
    contact.send();
    http.expectOne('/api/contact').flush({ status: 'ok' });
    expect(contact.state()).toBe('sent');
  });
});
