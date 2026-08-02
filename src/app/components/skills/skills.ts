import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  AfterViewInit,
  ChangeDetectorRef,
  ElementRef,
  OnDestroy,
  QueryList,
  ViewChildren,
} from '@angular/core';

type AccentColor = 'teal' | 'purple';

interface Skill {
  name: string;
  percent: number; // valeur cible
  current: number; // valeur affichée pendant l'animation
}

interface SkillCategory {
  id: string;
  label: string;
  color: AccentColor;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class skills implements AfterViewInit, OnDestroy {
  categories: SkillCategory[] = [
    {
      id: 'frontend',
      label: 'Frontend',
      color: 'teal',
      skills: [
        { name: 'Angular', percent: 85, current: 0 },
        { name: 'React', percent: 88, current: 0 },
        { name: 'TypeScript', percent: 85, current: 0 },
        { name: 'JavaScript', percent: 90, current: 0 },
        { name: 'HTML5', percent: 92, current: 0 },
        { name: 'CSS3', percent: 90, current: 0 },
        { name: 'Bootstrap', percent: 85, current: 0 },
        { name: 'Tailwind CSS', percent: 90, current: 0 },
      ],
    },
    {
      id: 'backend',
      label: 'Backend',
      color: 'purple',
      skills: [
        { name: 'Spring Boot', percent: 82, current: 0 },
        { name: 'Node.js', percent: 84, current: 0 },
        { name: 'Python', percent: 88, current: 0 },
        { name: 'Django', percent: 80, current: 0 },
        { name: 'FastAPI', percent: 78, current: 0 },
        { name: 'REST APIs', percent: 90, current: 0 },
      ],
    },
    {
      id: 'databases',
      label: 'Databases',
      color: 'teal',
      skills: [
        { name: 'PostgreSQL', percent: 85, current: 0 },
        { name: 'MySQL', percent: 86, current: 0 },
        { name: 'MongoDB', percent: 82, current: 0 },
        { name: 'Firebase', percent: 80, current: 0 },
      ],
    },
    {
      id: 'data-science',
      label: 'Data Science & AI',
      color: 'purple',
      skills: [
        { name: 'Python', percent: 88, current: 0 },
        { name: 'Pandas', percent: 85, current: 0 },
        { name: 'Machine Learning', percent: 80, current: 0 },
        { name: 'Data Analysis', percent: 84, current: 0 },
        { name: 'Hadoop', percent: 72, current: 0 },
        { name: 'Spark', percent: 74, current: 0 },
      ],
    },
    {
      id: 'tools',
      label: 'Tools',
      color: 'teal',
      skills: [
        { name: 'Git', percent: 90, current: 0 },
        { name: 'GitHub', percent: 90, current: 0 },
        { name: 'Docker', percent: 78, current: 0 },
        { name: 'Linux', percent: 84, current: 0 },
        { name: 'Figma', percent: 80, current: 0 },
      ],
    },
  ];

  activeCategoryId = this.categories[0].id;

  @ViewChildren('skillsSection') skillsSection!: QueryList<ElementRef>;

  private observer?: IntersectionObserver;
  private hasEnteredView = false;
  private rafId?: number;

  constructor(private cdr: ChangeDetectorRef) {}

  get activeCategory(): SkillCategory {
    return this.categories.find((c) => c.id === this.activeCategoryId)!;
  }

  selectCategory(id: string): void {
    if (id === this.activeCategoryId) return;
    this.activeCategoryId = id;
    // relance l'animation à chaque changement d'onglet
    this.animateSkills();
  }

  ngAfterViewInit(): void {
    const el = this.skillsSection.first?.nativeElement;
    if (!el) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasEnteredView) {
            this.hasEnteredView = true;
            this.animateSkills();
            this.observer?.disconnect();
          }
        });
      },
      { threshold: 0.2 },
    );

    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  private animateSkills(): void {
    if (this.rafId) cancelAnimationFrame(this.rafId);

    const skills = this.activeCategory.skills;
    skills.forEach((s) => (s.current = 0));

    const duration = 1000; // ms
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      skills.forEach((s) => {
        s.current = Math.round(eased * s.percent);
      });

      this.cdr.detectChanges();

      if (progress < 1) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        skills.forEach((s) => (s.current = s.percent));
        this.cdr.detectChanges();
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }
}
