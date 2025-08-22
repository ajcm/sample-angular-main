import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

import { MatSlideToggleModule } from '@angular/material/slide-toggle';


import { MatToolbarModule } from '@angular/material/toolbar';





@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MatSlideToggleModule,MatToolbarModule,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('sample-angular-app');
}
