import { DestroyRef, inject, Injectable, signal } from '@angular/core';

export interface Service {
  name: string;
  img: string;
  description: string;
  status: 'online' | 'offline' | 'degraded' | 'unknown';
  uptime: number | null;
  cpu: number | null;
  memory: number | null;
  version?: string;
}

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
      name: 'Memory',
      value: 6,
      subtext: 'Gigabytes',
    },
    {
      name: 'CPU',
      value: 67,
      subtext: '%',
    },
    {
      name: 'Temp',
      value: 56,
      subtext: '°C',
    },
    {
      name: 'Storage',
      value: 34,
      subtext: '%',
    },
  ];

  servicesList: Service[] = [
    {
      name: 'Vaultwarden',
      description: 'Password manager',
      img: 'https://www.lafibrenumerique5962.fr/wp-content/uploads/2024/06/Vaultwarden.jpg',
      status: 'online',
      uptime: 2000,
      cpu: 1.2,
      memory: 200,
      version: '1.2.3',
    },
    {
      name: 'PM2',
      description: 'Process manager',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq9H-umRhCfty30wIo1tY5jYu4MBnw0KA9WXtCuxmtzIyOZJKXO0NbaSBE&s=10',
      status: 'online',
      uptime: 20000,
      cpu: 2.6,
      memory: 450,
      version: '1.2.3',
    },
  ];
}
