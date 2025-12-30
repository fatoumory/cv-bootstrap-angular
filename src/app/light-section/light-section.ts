import { Component } from '@angular/core';

@Component({
  selector: 'app-light-section',
  standalone: true,
  imports: [],
  templateUrl: './light-section.html',
  styleUrl: './light-section.scss',
  host: {
    'class': 'col-12 col-lg-9'  
  }
})
export class LightSection {

}
