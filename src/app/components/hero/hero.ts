import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  terminalLines = [
    { text: `System.initialize('Omar_Khalloufi')`, type: 'default' },
    { text: `Loading modules... [angular, spring, python]`, type: 'accent' },
    { text: `Role: Full Stack Developer`, type: 'default' },
    { text: `Status: Ready to Scale ✓`, type: 'accent' },
  ];
}
