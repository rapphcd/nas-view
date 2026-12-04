import { Component } from '@angular/core';
import Sidebar from './sidebar';
import Stats from './stats';
import ThemeSwitcher from './theme-switcher';

@Component({
  selector: 'dashboard',
  template: `
    <div>
      <theme-switcher></theme-switcher>
      <stats></stats>
    </div>
  `,
  imports: [Stats, ThemeSwitcher],
  styleUrl: '../app.css',
})
export default class Dashboard {}
