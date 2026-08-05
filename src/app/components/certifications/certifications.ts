import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Certification {
  title: string;
  subtitle: string;
  description: string;
  skills?: string[];
  verifyUrl: string;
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
      title: 'Introduction to Artificial Intelligence (AI)',
      subtitle: 'Coursera',
      description:
        "Explores the fundamentals of AI and its growing impact across industries, from traditional to generative AI. Includes hands-on practice with generative AI tools and chatbot design, real-world use cases, and a clear understanding of AI's capabilities and limitations.",
      skills: [
        'Generative AI Agents',
        'LLM Application',
        'AI Literacy',
        'Prompt Engineering Tools',
        'Natural Language Processing',
        'Machine Learning Methods',
        'Generative Model Architectures',
        'Risk Management',
        'Agentic Systems',
        'Retrieval-Augmented Generation',
        'Responsible AI',
        'Machine Learning Algorithms',
      ],
      verifyUrl: 'https://coursera.org/share/919ef16d12b1c1bf86964a53cea38fce', // TODO: remplace par le vrai lien de vérification Coursera
    },
    {
      title: 'Getting Started with Microsoft Excel',
      subtitle: 'Coursera',
      description:
        "Learn to build a spreadsheet using a free version of Microsoft Excel, covering what a spreadsheet is, why it's used, and the most important keyboard shortcuts, basic functions and formulas.",
      skills: [
        'Microsoft Excel',
        'Spreadsheets',
        'Excel Formulas',
        'Excel Functions',
        'Keyboard Shortcuts',
      ],
      verifyUrl: 'https://coursera.org/share/8de517d632eb3c8b610cf86dea5da2d2', // TODO: remplace par le vrai lien de vérification Coursera
    },
    {
      title: 'Networking Basics',
      subtitle: 'Issued by Cisco',
      description:
        'Covers core networking concepts including network types and media, IPv4 addressing, application layer services, protocols and standards, and wireless access.',
      skills: [
        'Application Layer Services',
        'IPv4 Addresses',
        'Network Media',
        'Network Types',
        'Protocols & Standards',
        'Wireless Access',
      ],
      verifyUrl: 'https://www.credly.com/badges/8a9ce3f0-0f62-48c9-9c9a-76bbe65f827a/public_url', // TODO: remplace par le vrai lien de vérification Cisco/Credly
    },
  ];
}
