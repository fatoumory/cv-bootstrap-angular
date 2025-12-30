import { Component } from '@angular/core';
import { Entete } from './entete/entete';
import { DarkSection } from './dark-section/dark-section';
import { LightSection } from './light-section/light-section';

@Component({
  selector: 'app-root',
  imports: [Entete, DarkSection, LightSection],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'cv_bootstrap';
}