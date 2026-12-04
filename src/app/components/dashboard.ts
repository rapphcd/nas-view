import { Component } from '@angular/core';
import Sidebar from './sidebar';
import Stats from './stats';
import ThemeSwitcher from './theme-switcher';

@Component({
  selector: 'dashboard',
  template: `
    <div>
      <div class="w-full h-15 bg-secondary/10 flex justify-between items-center px-4">
        <div class="flex flex-col justify-center items-center h-full">
          <img src="favicon.ico" alt="" class="h-5" />
          <h1>Nview</h1>
        </div>
        <theme-switcher></theme-switcher>
      </div>

      <stats></stats>
    </div>
  `,
  imports: [Stats, ThemeSwitcher],
  styleUrl: '../app.css',
})
export default class Dashboard {}
