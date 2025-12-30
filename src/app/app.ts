import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Entete } from './entete/entete';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Entete],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'cv_bootstrap';
}
