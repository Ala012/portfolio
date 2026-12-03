import { AfterViewInit, Component, ElementRef, HostListener, computed, inject, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../lang.service';
import { PROFILE } from '../../data/content';
import { MATCH_EXPERIENCES, MATCH_PROJECTS, MatchTarget, SKILL_INDEX } from '../../data/match';

interface Ranked {
  target: MatchTarget;
  common: string[];
}

interface MatchResult {
  score: number;
  matched: string[];
  missing: string[];
  projects: Ranked[];
  experiences: Ranked[];
  internship: boolean;
}

/** Lower-case and remove accents so "Déploiement" matches "deploiement". */
function normalize(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** One regex per skill, with word boundaries that also accept symbols like "c#" or "ci/cd". */
const PATTERNS = SKILL_INDEX.map((s) => ({
  skill: s,
  re: new RegExp(`(^|[^a-z0-9#+])(${s.aliases.map(escapeRe).join('|')})(?=$|[^a-z0-9#+])`, 'i'),
}));

const MAX = 10000;

@Component({
  selector: 'app-job-match',
  imports: [RouterLink],
  templateUrl: './job-match.html',
  styleUrl: './job-match.css',
})
export class JobMatch implements AfterViewInit {
  readonly i18n = inject(LangService);
  private readonly host = inject(ElementRef<HTMLElement>);
  /** Emitted when the panel should close. */
  readonly closed = output<void>();
  readonly max = MAX;
  readonly text = signal('');
  readonly result = signal<MatchResult | null>(null);
  readonly empty = signal(false);
  readonly length = computed(() => this.text().length);

  readonly steps = [
    { fr: 'Collez la description de votre offre', en: 'Paste your job description' },
    { fr: 'Lancez l’analyse en un clic', en: 'Run the analysis in one click' },
    { fr: 'Découvrez les compétences et projets en commun', en: 'See the skills and projects we share' },
  ];

  readonly mailto = computed(() => {
    const r = this.result();
    const subject = this.i18n.isFr() ? 'Opportunité correspondant à votre profil' : 'An opportunity matching your profile';
    const body = r
      ? (this.i18n.isFr() ? 'Bonjour Ala,\n\nCompétences en commun : ' : 'Hello Ala,\n\nShared skills: ') + r.matched.join(', ')
      : '';
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  ngAfterViewInit(): void {
    setTimeout(() => this.host.nativeElement.querySelector('textarea')?.focus(), 250);
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.closed.emit();
  }

  onInput(e: Event): void {
    const v = (e.target as HTMLTextAreaElement).value.slice(0, MAX);
    this.text.set(v);
    this.empty.set(false);
  }

  clear(): void {
    this.text.set('');
    this.result.set(null);
    this.empty.set(false);
  }

  analyse(): void {
    const t = normalize(this.text());
    const found = PATTERNS.filter((p) => p.re.test(t)).map((p) => p.skill);
    const matched = found.filter((s) => s.have).map((s) => s.name);
    const missing = found.filter((s) => !s.have).map((s) => s.name);

    if (found.length === 0) {
      this.result.set(null);
      this.empty.set(true);
      return;
    }
    this.empty.set(false);

    // Share of the technologies requested by the offer that Ala already uses
    const score = Math.round((matched.length / found.length) * 100);
    const rank = (list: MatchTarget[], n: number): Ranked[] =>
      list
        .map((target) => ({ target, common: target.skills.filter((s) => matched.includes(s)) }))
        .filter((r) => r.common.length > 0)
        .sort((a, b) => b.common.length - a.common.length)
        .slice(0, n);

    this.result.set({
      score,
      matched,
      missing,
      projects: rank(MATCH_PROJECTS, 4),
      experiences: rank(MATCH_EXPERIENCES, 3),
      internship: /\b(stage|stagiaire|pfe|internship|intern|alternance|apprentissage)\b/.test(t),
    });

    setTimeout(() => this.host.nativeElement.querySelector('#match-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }

  verdict(score: number): string {
    const fr = this.i18n.isFr();
    if (score >= 75) return fr ? 'Très bonne correspondance' : 'Strong match';
    if (score >= 50) return fr ? 'Bonne correspondance' : 'Good match';
    if (score >= 25) return fr ? 'Correspondance partielle' : 'Partial match';
    return fr ? 'Correspondance faible' : 'Weak match';
  }

  /** Stroke offset of the score ring (circle radius 52). */
  ring(score: number): number {
    const c = 2 * Math.PI * 52;
    return c - (c * score) / 100;
  }
}
