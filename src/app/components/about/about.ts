import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  QueryList,
  ViewChildren,
  ChangeDetectorRef,
} from '@angular/core';

interface EducationItem {
  title: string;
  status: string;
}

interface InterestItem {
  label: string;
  icon: 'code' | 'brain' | 'database' | 'cloud';
}

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  current: number; // valeur affichée pendant l'animation
}

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements AfterViewInit, OnDestroy {
  bio = `I am a Computer Science graduate and Data Science student passionate about software engineering, web development, and artificial intelligence. I enjoy creating scalable applications and solving real-world problems through technology.`;

  education: EducationItem[] = [
    { title: `Bachelor's Degree in Computer Science`, status: 'Graduated' },
    { title: `Master's Degree in Data Science`, status: 'In Progress' },
  ];

  languages = ['Arabic', 'French', 'English'];

  interests: InterestItem[] = [
    { label: 'Full Stack Development', icon: 'code' },
    { label: 'Artificial Intelligence', icon: 'brain' },
    { label: 'Data Science', icon: 'database' },
    { label: 'Cloud Technologies', icon: 'cloud' },
  ];

  stats: StatItem[] = [
    { value: 12, suffix: '+', label: 'Projects Completed', current: 0 },
    { value: 25, suffix: '+', label: 'Technologies Learned', current: 0 },
    { value: 4, suffix: '+', label: 'Years of Learning', current: 0 },
  ];

  // référence à la card qui contient les 3 stats (une seule zone à observer)
  @ViewChildren('statsSection') statsSection!: QueryList<ElementRef>;

  private observer?: IntersectionObserver;
  private hasAnimated = false;

  constructor(private cdr: ChangeDetectorRef) {}

  ngAfterViewInit(): void {
    const el = this.statsSection.first?.nativeElement;
    if (!el) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.hasAnimated = true;
            this.animateStats();
            this.observer?.disconnect();
          }
        });
      },
      { threshold: 0.3 }, // se déclenche quand 30% de la section est visible
    );

    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private animateStats(): void {
    const duration = 1500; // ms
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easing "ease-out" pour un effet plus naturel
      const eased = 1 - Math.pow(1 - progress, 3);

      this.stats.forEach((stat) => {
        stat.current = Math.floor(eased * stat.value);
      });

      // force la mise à jour de la vue à chaque frame
      // (indispensable si l'app est en zoneless, sinon rAF n'est pas "vu" par Angular)
      this.cdr.detectChanges();

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        this.stats.forEach((stat) => (stat.current = stat.value));
        this.cdr.detectChanges();
      }
    };

    requestAnimationFrame(tick);
  }
}
