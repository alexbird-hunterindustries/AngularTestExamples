import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsightfulDashboard } from './insightful-dashboard';
import { AnalyticsSource } from './analytics-source';
import { FunnyWidget } from '../funny-widget/funny-widget';

/*
 * Test style: Chicago (real child component)
 * Assert style: DOM (read rendered html)
 */

describe('InsightfulDashboard', () => {
  let fakeAnalyticsSource: AnalyticsSource & { setExplosivenessForTest: (value: number) => void };

  beforeEach(async () => {
    let currentExplosiveness = 0;
    fakeAnalyticsSource = {
      setExplosivenessForTest(explosiveness: number) {
        currentExplosiveness = explosiveness;
      },
      getCurrentExplosiveness(): number {
        return currentExplosiveness;
      },
    };
    await TestBed.configureTestingModule({
      imports: [InsightfulDashboard, FunnyWidget],
      providers: [{ provide: AnalyticsSource, useValue: fakeAnalyticsSource }],
    }).compileComponents();
  });

  async function initializeFixture(inputs: any = {}) {
    const fixture: ComponentFixture<InsightfulDashboard> =
      TestBed.createComponent(InsightfulDashboard);
    Object.entries(inputs).forEach(([key, value]) => {
      fixture.componentRef.setInput(key, value);
    });
    const component: InsightfulDashboard = fixture.componentInstance;
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    return { fixture, component, element };
  }

  it('should create', async () => {
    const { component } = await initializeFixture();
    expect(component).toBeTruthy();
  });

  it('has a widget with the correct explosiveness', async () => {
    fakeAnalyticsSource.setExplosivenessForTest(99);

    const { element } = await initializeFixture();

    const explosiveness = element.querySelector('app-funny-widget');
    expect(explosiveness?.textContent).toEqual('🎉'.repeat(99));
  });
});

/**
 * Discussion
 *
 * - Indirectly test the inputs by checking the behaviour of the child
 * - uses the DOM to assert -- looks at what is rendered
 */
