import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: "root"
})
export default class DashboardService{
  status = signal(true);
}
