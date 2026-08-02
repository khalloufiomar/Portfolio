import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  model: ContactForm = { name: '', email: '', message: '' };
  isSubmitting = false;
  submitted = false;

  socials = [
    {
      label: 'GitHub',
      url: 'https://github.com/',
      icon: 'github' as const,
    },
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/',
      icon: 'linkedin' as const,
    },
    {
      label: 'Email',
      url: 'mailto:omar@khalloufiomar.com',
      icon: 'email' as const,
    },
  ];

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach((c) => c.markAsTouched());
      return;
    }

    this.isSubmitting = true;

    // TODO: brancher un vrai endpoint (EmailJS, backend Spring Boot, etc.)
    setTimeout(() => {
      this.isSubmitting = false;
      this.submitted = true;
      form.resetForm();

      setTimeout(() => (this.submitted = false), 4000);
    }, 800);
  }
}
