import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'myPortfolio';
  
  onSectionSelected(sectionId: string) {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: 'smooth'
  });
}

}
