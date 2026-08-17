import { Component } from '@angular/core';
import { CHANGELOG } from '../../data/portfolio-data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-changelog',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './changelog.html',
  styleUrl: './changelog.css',
})
export class ChangelogComponent {
  readonly entries = CHANGELOG;
}
