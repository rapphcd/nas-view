import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export default class DashboardService {
  status = signal(true);
  nasName = signal('My NAS');
  statsList: { name: string; value: number; subtext: string }[] = [
    {
      name: 'Test',
      value: 22,
      subtext: 'Mo',
    },
    {
      name: 'B',
      value: 67,
      subtext: 'sub',
    },
    {
      name: 'RRR',
      value: 9.999,
      subtext: 'dhkjfnsj',
    },
  ];
}
