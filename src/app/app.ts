import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TitleTest } from './components/title-test/title-test';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';

@Component({
  imports: [RouterOutlet, TitleTest, MatSidenav, MatSidenavContainer, MatSidenavContent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('NAS-view');
}
