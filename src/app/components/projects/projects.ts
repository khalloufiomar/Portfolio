import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type AccentColor = 'teal' | 'purple';

interface Project {
  number: string;
  title: string;
  description: string;
  features: string[];
  tags: string[];
  image: string;
  githubUrl: string;
  demoUrl: string;
  color: AccentColor;
  imagePosition: 'left' | 'right';
}

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects: Project[] = [
    {
      number: '01',
      title: 'Digital Goods Sales & Distribution Platform',
      description:
        'An online sales and distribution platform for digital goods with an integrated e-wallet. Built with Angular and Python, using PostgreSQL, it enables users to purchase, store, and manage digital assets, with role-based access, order management, transaction tracking, and a performance dashboard.',
      features: [
        'Integrated e-wallet system',
        'Role-based access control',
        'Digital asset management',
        'Order management',
        'Transaction tracking',
        'Performance dashboard',
      ],
      tags: ['Angular', 'Python (Odoo)', 'PostgreSQL'],
      image: 'project1.JPG',
      githubUrl: 'https://github.com/khalloufiomar/e-wallet-project',
      demoUrl: '#',
      color: 'purple',
      imagePosition: 'left',
    },
    {
      number: '02',
      title: 'TodoMaster',
      description:
        'TodoMaster is a task management web app that helps you create, organize, and track your tasks, with reminders that notify you before deadlines. It also generates task titles for you using AI, and includes a settings module for managing your account.',
      features: [
        'Task creation & organization',
        'Reminders that notify you before deadlines',
        'AI-generated task titles for you',
        'Account settings module',
        'Task tracking',
      ],
      tags: ['Angular 19', 'Spring Boot', 'PostgreSQL', 'OpenAI'],
      image: 'project2.JPG',
      githubUrl: 'https://github.com/khalloufiomar/TodoMaster',
      demoUrl: '#',
      color: 'teal',
      imagePosition: 'right',
    },
    {
      number: '03',
      title: 'Data Science Insights Pipeline',
      description:
        'A data science project that takes in raw datasets, cleans and preprocesses them, then explores and analyzes the data to uncover patterns. It applies machine learning models to generate predictions and presents the results through clear visualizations and reports.',
      features: [
        'Data ingestion',
        'Data cleaning & preprocessing',
        'Exploratory data analysis',
        'Machine learning models',
        'Predictions & model evaluation',
        'Data visualization & reporting',
      ],
      tags: ['Python', 'Pandas', 'Scikit-learn', 'Jupyter Notebook'],
      image: 'project3.JPG',
      githubUrl: 'https://github.com/',
      demoUrl: '#',
      color: 'purple',
      imagePosition: 'left',
    },
  ];
}
