import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsightfulDashboard } from './insightful-dashboard';
import { AnalyticsSource } from './analytics-source';
import { FunnyWidget } from '../funny-widget/funny-widget';
import { By } from '@angular/platform-browser';

/*
 * Test style: London (real child component, but assert on the inputs)
 * Assert style: Component (the Angular component)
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

    const { fixture } = await initializeFixture();

    const explosiveness = fixture.debugElement
      .query(By.directive(FunnyWidget))
      .injector.get(FunnyWidget);
    expect(explosiveness.explosiveness()).toEqual(99);
  });
});

/**
 * Discussion
 *
 * - Advantage: we aren't limited to strings -- we can assert on the
 *     input as a number/object/array
 * - Advantage: we didn't have to make a fake component
 * - Disadvantage: we have to provide all the dependencies
 *    and inputs needed for the real child to render
 *      - If you add a dependency to the child, you must
 *        also add it to the parent test
 */
