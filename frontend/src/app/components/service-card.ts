import { Component, computed, DestroyRef, inject, input, signal } from '@angular/core';
import { Service } from '../services/dashboard-service';
import { formatUptime } from '../utils/uptime.js';

@Component({
  selector: 'service-card',
  template: `
    <div class="card bg-base-100 w-100 shadow-sm">
      <div class="card-body ">
        <div class="flex justify-between items-center">
          <div class="flex justify-start items-center gap-2">
            <div class="avatar">
              <div class="mask mask-squircle w-15">
                <img src="{{ service().img }}" alt="{{ service().name }}" />
              </div>
            </div>
            <div>
              <h2 class="card-title">{{ service().name }}</h2>
              <p>
                {{ service().description }}
              </p>
            </div>
          </div>
          <div class="badge badge-soft badge-success">Up</div>
        </div>
        <div class="divider"></div>
        <div class="grid grid-cols-2 gap-4">
          @for (val of infos(); track val.name) {
            <div>
              <div class="stat-value flex justify-start items-center gap-2">
                {{ val.val }}
                <div class="stat-desc">{{ val.unit }}</div>
              </div>
              <div class="stat-desc">{{ val.name }}</div>
            </div>
          }
        </div>
        <div class="divider"></div>

        <div class="stat-desc">uptime</div>
        <div class="stat-value">
          {{
            formatUptime(uptime())
              .map((u) => u.val)
              .join(':')
          }}
        </div>
      </div>
    </div>
  `,
})
export default class ServiceCard {
  service = input.required<Service>();
  uptime = signal(0);
  inter = signal<NodeJS.Timeout | null>(null);
  protected readonly formatUptime = formatUptime;
  infos = computed(() => {
    const s = this.service();
    return [
      { name: 'cpu', val: s.stats.cpu?.toString() || '0', unit: '%' },
      { name: 'memory', val: s.stats.cpu?.toString() || '0', unit: 'Mo' },
      { name: 'version', val: s.stats.version || '', unit: '' },
    ];
  });

  ngOnInit() {
    this.uptime.set(this.service().stats.uptime || 0);

    this.inter.set(
      setInterval(() => {
        this.uptime.update((p) => p + 1);
      }, 1000),
    );

    inject(DestroyRef).onDestroy(() => {
      const interval = this.inter();
      if(interval != null){
        clearInterval(interval);
      }
    });
  }
}
