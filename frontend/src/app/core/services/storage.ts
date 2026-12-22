/** El almacenamiento del navegador puede estar bloqueado: nunca debe romper la web. */
export function stored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function store(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // La preferencia dura lo que dure la visita.
  }
}
