import { Component } from '@angular/core';
import { NavComponent } from './components/nav/nav';
import { HeroComponent } from './components/hero/hero';
import { StatusDashboardComponent } from './components/status-dashboard/status-dashboard';
import { ChangelogComponent } from './components/changelog/changelog';
import { CaseStudiesComponent } from './components/case-studies/case-studies';
import { ContactComponent } from './components/contact/contact';
import { CommandPaletteComponent } from './components/command-palette/command-palette';

@Component({
  selector: 'app-root',
  imports: [
    NavComponent,
    HeroComponent,
    StatusDashboardComponent,
    ChangelogComponent,
    CaseStudiesComponent,
    ContactComponent,
    CommandPaletteComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
