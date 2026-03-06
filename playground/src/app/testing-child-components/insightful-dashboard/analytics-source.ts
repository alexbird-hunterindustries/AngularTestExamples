import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AnalyticsSource {
  public getCurrentExplosiveness() {
    return Math.round(Math.random() * 10)
  }
}
