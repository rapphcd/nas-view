import { Component } from '@angular/core';
import Sidebar from './sidebar';

@Component({
  selector: 'dashboard',
  template: `
    <sidebar>
      <div>Vieeee</div>
    </sidebar> `,
  imports: [Sidebar],
})
export default class Dashboard {}
