import { Component, inject, signal } from '@angular/core';
import { LangService } from '../../lang.service';
import { CERTIFICATES, LANGUAGES, PROFILE, SKILLS, SOFT_SKILLS, SPECIALTIES, UI } from '../../data/content';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly i18n = inject(LangService);
  readonly ui = UI;
  readonly skills = SKILLS;
  readonly specialties = SPECIALTIES;
  readonly soft = SOFT_SKILLS;
  readonly certificates = CERTIFICATES;
  readonly languages = LANGUAGES;
  readonly profile = PROFILE;
  readonly copied = signal(false);
  readonly year = new Date().getFullYear();

  private static readonly ABBR: Record<string, string> = {
    Angular: 'NG', React: 'RE', 'Node.js': 'NJS', Laravel: 'LV', 'Spring Boot': 'SB', 'ASP.NET Core': 'NET',
    NestJS: 'NST', FastAPI: 'FA', JavaScript: 'JS', TypeScript: 'TS', Flutter: 'FL', Dart: 'DRT',
    Python: 'PY', Java: 'JV', 'C#': 'C#', 'Machine Learning': 'ML', 'Deep Learning': 'DL', 'Agentic AI': 'AA',
    'Text-to-SQL': 'T2S', FAISS: 'FAI', PyTorch: 'PT', 'Vision Transformer': 'ViT', 'scikit-learn': 'SKL',
    'ONNX Runtime': 'ONX', Pandas: 'PD', 'Business Intelligence': 'BI', 'Big Data': 'BD', 'Chart.js': 'CJS',
    MySQL: 'SQL', MongoDB: 'MDB', 'REST API': 'API', 'Swagger / OpenAPI': 'OAS', 'Design patterns': 'DP',
    'Clean Architecture': 'CA', Microservices: 'MS', Scrum: 'SCR', GitHub: 'GH', 'GitHub Actions': 'GHA',
    Jenkins: 'JK', Docker: 'DK', Kubernetes: 'K8S', Terraform: 'TF', 'Argo CD': 'ACD', MLflow: 'MLF',
    Prometheus: 'PRM', Grafana: 'GRF', pytest: 'PYT', Selenium: 'SEL', Postman: 'PM', 'Jira / Xray': 'JX',
  };

  /** Short badge text for a technology (e.g. JavaScript -> JS). */
  abbr(name: string): string {
    const known = About.ABBR[name];
    if (known) return known;
    if (name.length <= 4) return name.toUpperCase();
    const words = name.split(/[\s/.-]+/).filter(Boolean);
    return (words.length > 1 ? words.map((w) => w[0]).join('') : name.slice(0, 3)).toUpperCase().slice(0, 3);
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2200);
    } catch {
      window.location.href = 'mailto:' + this.profile.email;
    }
  }
}
