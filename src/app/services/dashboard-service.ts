import { DestroyRef, inject, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export default class DashboardService {
  status = signal(true);
  nasName = signal('My NAS');
  date = signal(
    new Date()
      .toLocaleString()
      .split(' ')
      .filter((p, i) => i <= 1)
      .join(' '),
  );
  uptime = signal(200000);

  constructor() {
    const inter = setInterval(() => {
      this.date.set(
        new Date()
          .toLocaleString()
          .split(' ')
          .filter((p, i) => i <= 1)
          .join(' '),
      );

      this.uptime.update((p) => p + 1);
    }, 1000);

    inject(DestroyRef).onDestroy(() => clearInterval(inter));
  }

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
      name: 'Vaultwarden',
      desc: '22',
      logo: 'https://www.lafibrenumerique5962.fr/wp-content/uploads/2024/06/Vaultwarden.jpg',
    },
    {
      name: 'PM2',
      desc: '67',
      logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq9H-umRhCfty30wIo1tY5jYu4MBnw0KA9WXtCuxmtzIyOZJKXO0NbaSBE&s=10',
    },
  ];
}
