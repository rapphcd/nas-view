import { Component } from '@angular/core';

@Component({
  selector: 'stats',
  template: `
    <div class="stats shadow mt-5 ml-5">
      @for (stat of statsList; track stat.name) {
        <div class="stat">
          <div class="stat-title">{{ stat.name }}</div>
          <div class="stat-value">{{ stat.value}}</div>
          <div class="stat-desc">{{ stat.subtext }}</div>
        </div>
      }
    </div>
  `,
  styleUrl: '../app.css',
})
export default class Stats {
  private readonly statsList: { name: string; value: number, subtext: string }[] = [
    {
      name: 'Test',
      value: 244,
      subtext: "Mo"
    },
    {
      name: 'B',
      value: 67,
      subtext: "sub"
    },
    {
      name: 'RRR',
      value: 9.999,
      subtext: "dhkjfnsj"
    },
  ];
}
