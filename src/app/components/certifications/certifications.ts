import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Certification {
  title: string;
  subtitle: string;
  description: string;
}

@Component({
  selector: 'app-certifications',
  imports: [CommonModule],
  templateUrl: './certifications.html',
  styleUrl: './certifications.css',
})
export class Certifications {
  certifications: Certification[] = [
    {
      title: 'Data Science Learning',
      subtitle: 'Specialized Program',
      description:
        'Comprehensive study of data analysis, machine learning and statistical modeling.',
    },
    {
      title: 'Web Development',
      subtitle: 'Full Stack Track',
      description: 'Modern frontend and backend engineering with production-ready frameworks.',
    },
    {
      title: 'Fibre Optic Training',
      subtitle: 'Technical Certification',
      description:
        'Hands-on training in fibre optic installation, splicing and network diagnostics.',
    },
    {
      title: 'Programming Certifications',
      subtitle: 'Multiple Providers',
      description:
        'Foundational and advanced programming certifications across languages and tools.',
    },
  ];
}
