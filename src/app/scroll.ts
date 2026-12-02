import { Router } from '@angular/router';

/** Scroll to a section of the home page, navigating there first if needed. */
export async function goToSection(router: Router, id: string): Promise<void> {
  if (router.url !== '/' && !router.url.startsWith('/?')) {
    await router.navigateByUrl('/');
    await new Promise((r) => setTimeout(r, 60));
  }
  const el = document.getElementById(id);
  if (!el) return;
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
}
