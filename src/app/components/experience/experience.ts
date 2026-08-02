import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
} from '@angular/core';
interface ExperienceItem {
  badge: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  tags: string[];
}

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  experiences: ExperienceItem[] = [
    {
      badge: 'INTERNSHIP',
      title: 'Développeur Web — Clevory Training',
      subtitle: 'Tunis, Tunisie',
      period: '06/02/2025 — 27/05/2025',
      description:
        "Conception complète du projet avec création du design UI/UX, développement des interfaces frontend avec Angular et intégration des API backend avec Odoo (Python). Travail en autonomie tout en collaborant avec l'équipe technique, avec réalisation de tests pour garantir la qualité et la performance de la plateforme.",
      tags: ['Angular', 'Odoo', 'Python', 'UI/UX'],
    },
  ];

  // % de progression (0 à 100) — utilisé pour activer les points
  progress = 0;

  // hauteur en pixels de la ligne teal remplie (le parent a une hauteur "auto",
  // donc on calcule en px plutôt qu'en % pour que ça fonctionne)
  lineHeightPx = 0;

  // référence au conteneur qui entoure toute la timeline (ligne + cards)
  @ViewChild('timelineWrapper') timelineWrapper?: ElementRef<HTMLElement>;

  private ticking = false;

  constructor(private cdr: ChangeDetectorRef) {}

  ngAfterViewInit(): void {
    // calcule la progression initiale (au cas où la section est déjà visible au chargement)
    requestAnimationFrame(() => this.updateProgress());
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onScroll(): void {
    if (this.ticking) return;
    this.ticking = true;

    requestAnimationFrame(() => {
      this.updateProgress();
      this.ticking = false;
    });
  }

  private updateProgress(): void {
    const el = this.timelineWrapper?.nativeElement;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const viewportH = window.innerHeight;

    // 0 quand le haut de la timeline entre juste en bas du viewport
    // 1 quand le bas de la timeline sort complètement en haut du viewport
    const raw = (viewportH - rect.top) / (rect.height + viewportH);
    const clamped = Math.min(Math.max(raw, 0), 1);

    this.progress = Math.round(clamped * 100);
    this.lineHeightPx = clamped * rect.height;
    this.cdr.detectChanges();
  }

  ngOnDestroy(): void {
    // rien à nettoyer, @HostListener est géré automatiquement par Angular
  }
}
