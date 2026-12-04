import { Component, inject, signal } from '@angular/core';
import DashboardService from '../services/dashboard-service';

@Component({
  selector: 'sys-infos',
  template: `
    <div class="card card-border bg-base-100 w-full h-full">
      <div class="card-body">
        <h2 class="card-title">System infos</h2>
        <div class="overflow-x-auto">
          <table class="table">
            <!-- head -->
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Spec 1</th>
                <th>Spec 2</th>
              </tr>
            </thead>
            <tbody>
              <!-- row 1 -->
              <tr>
                <th>CPU</th>
                <td>Intel ...</td>
                <td>4 cores</td>
                <td>3.40GHz</td>
              </tr>
              <!-- row 2 -->
              <tr>
                <th>RAM</th>
                <td>Crucial ...</td>
                <td>8gb</td>
                <td>3.200Mhz</td>
              </tr>
              <!-- row 3 -->
              <tr>
                <th>Storage</th>
                <td>Kingston</td>
                <td>2Tb</td>
                <td>SSD</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styleUrl: '../app.css',
})
export default class Sysinfos {
  dashService = inject(DashboardService);
  statsList = signal(this.dashService.statsList);
}
