import { Component } from '@angular/core';

@Component({
  selector: 'app-dark-section',
  standalone: true,
  imports: [],
  templateUrl: './dark-section.html',
  styleUrl: './dark-section.scss',
  host: {
    'class': 'darkZone col-12 col-lg-3 order-lg-last'  // ← Ajoute ça !
  }
})
export class DarkSection {

}
