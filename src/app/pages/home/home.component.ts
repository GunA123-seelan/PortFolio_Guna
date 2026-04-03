import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  readonly resumeUrl = '/resume/guna_s.pdf';

  readonly profile = {
    name: 'Gunaseelan S',
    role: 'Software Engineer',
    tagline: 'Angular developer building enterprise web apps, APIs, and micro frontends.',
    phone: '9786730969',
    email: 'gunaseelanmsc123@gmail.com',
    linkedin: 'https://www.linkedin.com/in/guna123'
  };

  readonly summary =
    'Angular Developer with 3.5+ years of experience building enterprise web applications using Angular, TypeScript, and RxJS. Strong in REST API integration, legacy migration (PHP to Angular UI), and performance tuning (30% faster API responses). Hands-on experience with JWT-based authentication, micro frontends, and Agile delivery (JIRA/Git).';

  readonly skillGroups = [
    {
      title: 'Frontend (Angular)',
      items: [
        'Angular 16',
        'TypeScript',
        'JavaScript (ES6+)',
        'RxJS',
        'Angular CLI',
        'HTTP Interceptors',
        'Reactive Forms',
        'Routing & lazy loading',
        'Guards',
        'HTML5 / SCSS',
        'Responsive UI',
        'Bootstrap / Tailwind'
      ]
    },
    {
      title: 'API & backend integration',
      items: ['REST APIs', 'JSON', 'JWT auth', 'Node.js (Express)', 'PHP APIs', 'MySQL', 'SQL optimization']
    },
    {
      title: 'Architecture',
      items: ['Micro frontends', 'Webpack Module Federation', 'Dynamic remote loading', 'Shared libraries']
    },
    {
      title: 'Tools',
      items: ['Git', 'GitHub', 'JIRA', 'Postman', 'VS Code', 'Agile/Scrum', 'Chrome DevTools', 'GitHub Copilot', 'Cursor']
    }
  ];

  readonly experiences = [
    {
      company: 'Neverskip + PowerSchool',
      title: 'Software Engineer II',
      location: 'Chennai',
      period: 'May 2022 – Present',
      highlights: [
        'Migrated a legacy PHP fee portal to Angular 16 while retaining PHP APIs.',
        'Built fee structure, billing rules, payment flow, and receipts with REST integration.',
        'Optimized SQL/API payloads with the backend team (~30% faster responses).',
        'Micro frontends with Module Federation; JWT auth with guards and interceptors.',
        'Agile delivery, Git workflow, and production debugging with DevTools.'
      ]
    },
    {
      company: 'SBL Corp Pvt Ltd',
      title: 'Associate',
      location: 'Madurai, Tamil Nadu',
      period: 'Mar 2018 – Feb 2021',
      highlights: [
        'Processed and validated structured business data and operational reports.',
        'Managed large datasets and time-sensitive reporting with high accuracy.'
      ]
    }
  ];

  readonly education = [
    { degree: 'M.Sc. Computer Science & IT', school: 'The Yadava College, MKU', years: '2015 – 2017' },
    { degree: 'B.Sc. Computer Science', school: 'The Madura College, MKU', years: '2012 – 2015' }
  ];

  readonly training = ['React.js — LinkedIn Learning (in progress)', 'Node.js — LinkedIn Learning (in progress)'];

  ngAfterViewInit(): void {
    const nodes = this.host.nativeElement.querySelectorAll('[data-reveal]');
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            this.observer?.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    nodes.forEach((n: Element) => this.observer?.observe(n));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
