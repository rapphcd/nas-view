import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

type SysInfo = {
  os: string,
  cpu: string,
  mem: string,
  disks: { name: string, capacity: string}[],
  ips: string[]
}

type StatsList = { name: string; value: number; subtext: string }[]

type ApiService = Record<
  'vaultwarden' | 'pm2',
  {
    version: string;
    status: 'online' | 'offline' | 'degraded' | 'unknown';
  }
>;

export interface Service {
  name: string;
  img: string;
  description: string;
  stats: {
    status: 'online' | 'offline' | 'degraded' | 'unknown';
    uptime: number | null;
    cpu: number | null;
    memory: number | null;
    version?: string;
  };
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
  httpClient = inject(HttpClient);

  systemInfos = signal<SysInfo>({
    os: '',
    cpu: '',
    mem: '',
    disks: [],
    ips: [],
  });

  statsList = signal<StatsList>([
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
  ]);

  servicesList = signal<Service[]>([
    {
      name: 'Vaultwarden',
      description: 'Password manager',
      img: 'https://www.lafibrenumerique5962.fr/wp-content/uploads/2024/06/Vaultwarden.jpg',
      stats: {
        status: 'online',
        uptime: 2000,
        cpu: 1.2,
        memory: 200,
        version: '1.2.3',
      },
    },
    {
      name: 'PM2',
      description: 'Process manager',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq9H-umRhCfty30wIo1tY5jYu4MBnw0KA9WXtCuxmtzIyOZJKXO0NbaSBE&s=10',
      stats: {
        status: 'online',
        uptime: 20000,
        cpu: 2.6,
        memory: 450,
        version: '1.2.3',
      },
    },
  ]);

  tempHistory = signal<number[]>([0, 0, 0 ]);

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

      this.httpClient.get('http://localhost:8080/resources').subscribe({
        next: (data) => {
          this.statsList.set(data as StatsList);
        },
        error: (err) => console.error(err),
      });

      this.httpClient.get('http://localhost:8080/temp').subscribe({
        next: (data) => {
          this.tempHistory.update((p) => [...p.slice(-61), data as number]);
        },
        error: (err) => console.error(err),
      });

    }, 1000);

    this.httpClient.get('http://localhost:8080/name').subscribe({
      next: (data) => this.nasName.set(data.toString()),
      error: (err) => console.error(err),
    });

    this.httpClient.get('http://localhost:8080/system').subscribe({
      next: (data) => {
        this.systemInfos.set(data as SysInfo);
      },
      error: (err) => console.error(err),
    });

    this.httpClient.get('http://localhost:8080/uptime').subscribe({
      next: (data) => {
        this.uptime.set(parseInt(data as string));
      },
      error: (err) => console.error(err),
    });

    this.httpClient.get('http://localhost:8080/services').subscribe({
      next: (data) => {
        const apiServ = data as ApiService
        let newServ = this.servicesList();

        for(const key of (Object.keys(apiServ) as (keyof typeof apiServ)[])){
          const apiS = apiServ[key];
          const serv = newServ.find((s) => s.name.toLowerCase() == key);
          if(!serv) return;
          newServ = [
            ...newServ.filter((s) => s.name.toLowerCase() != key),
            {
              ...serv,
              stats: {
                ...apiS,
                uptime: 200,
                cpu: 58,
                memory: 400,
              },
            },
          ];
        }

        this.servicesList.set(newServ);
      },
      error: (err) => console.error(err),
    });

    inject(DestroyRef).onDestroy(() => clearInterval(inter));
  }
}
