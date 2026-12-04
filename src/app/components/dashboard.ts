import { Component } from '@angular/core';
import Sidebar from './sidebar';
import Stats from './stats';

@Component({
  selector: 'dashboard',
  template: `
    <div>
      <stats></stats>
    </div>
  `,
  imports: [Stats],
  styleUrl: '../app.css',
})
export default class Dashboard {

}
