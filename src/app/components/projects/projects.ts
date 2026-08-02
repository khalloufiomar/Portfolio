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
      title: 'Digital E-Wallet Platform',
      description:
        'A digital platform that manages virtual credits, transactions, and user roles. The system helps organizations digitize processes and simplify financial operations.',
      features: [
        'Authentication system',
        'Role-based access control',
        'User management',
        'Digital credits management',
        'Transaction history',
        'Admin dashboard',
      ],
      tags: ['Angular', 'Java', 'Spring Boot', 'PostgreSQL'],
      image: 'project1.JPG',
      githubUrl: 'https://github.com/',
      demoUrl: '#',
      color: 'purple',
      imagePosition: 'left',
    },
    {
      number: '02',
      title: 'Data Science & Machine Learning Project',
      description:
        'An intelligent data analysis project using machine learning techniques to extract insights and create predictions from datasets.',
      features: [
        'Data cleaning',
        'Data preprocessing',
        'Machine learning models',
        'Model evaluation',
        'Data visualization',
      ],
      tags: ['Python', 'Pandas', 'Scikit-learn', 'Jupyter Notebook'],
      image: 'project2.JPG',
      githubUrl: 'https://github.com/',
      demoUrl: '#',
      color: 'teal',
      imagePosition: 'right',
    },
    {
      number: '03',
      title: 'Full Stack Web Application',
      description:
        'A complete web application built with modern frontend and backend technologies following a scalable architecture.',
      features: [
        'User authentication',
        'REST API',
        'Database management',
        'Responsive UI',
        'Secure login system',
      ],
      tags: ['Angular', 'Spring Boot', 'PostgreSQL', 'JWT Authentication'],
      image: 'project3.JPG',
      githubUrl: 'https://github.com/',
      demoUrl: '#',
      color: 'teal',
      imagePosition: 'left',
    },
  ];
}
