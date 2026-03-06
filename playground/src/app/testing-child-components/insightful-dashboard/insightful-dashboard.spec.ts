import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsightfulDashboard } from './insightful-dashboard';

describe('InsightfulDashboard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsightfulDashboard],
    }).compileComponents();
  });

  async function initializeFixture(inputs: any = {}) {
    const fixture: ComponentFixture<InsightfulDashboard> = TestBed.createComponent(InsightfulDashboard);
    Object.entries(inputs).forEach(([key, value]) => {
      fixture.componentRef.setInput(key, value);
    })
    const component: InsightfulDashboard = fixture.componentInstance;
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    return { fixture, component, element }
  }

  it('should create', async () => {
    const { component } = await initializeFixture();
    expect(component).toBeTruthy();
  });
});
