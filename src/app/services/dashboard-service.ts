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

  servicesList: { name: string; desc: string; logo: string }[] = [
    {
      name: 'Test',
      desc: '22',
      logo: 'favicon.ico',
    },
    {
      name: 'B',
      desc: '67',
      logo: 'favicon.ico',
    },
    {
      name: 'RRR',
      desc: '9.999',
      logo: 'favicon.ico',
    },
  ];
}
