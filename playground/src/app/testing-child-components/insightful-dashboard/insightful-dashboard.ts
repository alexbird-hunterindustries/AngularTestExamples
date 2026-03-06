import { Component, effect, inject, signal } from '@angular/core';
import { FunnyWidget } from '../funny-widget/funny-widget';
import { AnalyticsSource } from './analytics-source';

@Component({
  selector: 'app-insightful-dashboard',
  imports: [FunnyWidget],
  templateUrl: './insightful-dashboard.html',
  styleUrl: './insightful-dashboard.scss',
})
export class InsightfulDashboard {
  private readonly analytics = inject(AnalyticsSource);
  protected readonly explosiveness = signal(0);
  constructor() {
    effect(() => {
      this.explosiveness.set(this.analytics.getCurrentExplosiveness())
    })
  }
}
