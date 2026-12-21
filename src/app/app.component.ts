import { Component, signal } from '@angular/core';
import { RevealDirective } from './reveal.directive';
import { jobs, profile, projects, skills } from './data';

@Component({
  selector: 'app-root', standalone: true, imports: [RevealDirective],
  templateUrl: './app.component.html', styleUrl: './app.component.scss',
  host: { '(window:scroll)': 'onScroll()' }
})
export class AppComponent {
  profile = profile; jobs = jobs; projects = projects; skills = skills;
  groups = Object.keys(skills);
  links = ['about', 'skills', 'experience', 'projects', 'contact'];
  group = signal('Frameworks');
  job = signal(0);
  menu = signal(false);
  progress = signal(0);

  onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    this.progress.set(max > 0 ? scrollY / max : 0);
  }
  go(id: string) {
    this.menu.set(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
