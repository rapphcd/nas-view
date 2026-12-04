import { Component, inject, signal } from '@angular/core';
import DashboardService from '../services/dashboard-service';

@Component({
  selector: 'sys-infos',
  template: `
    <div class="card card-border bg-base-100 w-70 h-full">
      <div class="card-body">
        <h2 class="card-title">System infos</h2>
        <div class="overflow-x-auto h-full flex flex-col justify-between">
          <div class="list-row w-full flex justify-between items-center">
            <div class="text-xs uppercase font-semibold opacity-60">OS</div>
            <div>Ubuntu Server</div>
          </div>

          <div class="list-row w-full flex justify-between items-center">
            <div class="text-xs uppercase font-semibold opacity-60">CPU</div>
            <div>Intel .... .....</div>
          </div>

          <div class="list-row w-full flex justify-between items-center">
            <div class="text-xs uppercase font-semibold opacity-60">RAM</div>
            <div>Crucial .... .....</div>
          </div>

          <div class="list-row w-full flex justify-between items-center">
            <div class="text-xs uppercase font-semibold opacity-60">Disk</div>
            <div>2TB SSD</div>
          </div>

          <div class="list-row w-full flex justify-between items-center">
            <div class="text-xs uppercase font-semibold opacity-60">IP</div>
            <div>192.168.1.5</div>
          </div>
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
