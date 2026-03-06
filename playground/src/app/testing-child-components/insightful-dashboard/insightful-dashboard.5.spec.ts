import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsightfulDashboard } from './insightful-dashboard';
import { AnalyticsSource } from './analytics-source';
import { FunnyWidget } from '../funny-widget/funny-widget';
import { By } from '@angular/platform-browser';
import { Component, input } from '@angular/core';

/*
 * Test style: London (fake child component)
 * Assert style: Component (the Angular component)
 */

@Component({
  selector: 'app-funny-widget',
  template: '',
})
class FakeFunnyWidget {
  public readonly explosiveness = input<number>();
}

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
    })
      .overrideComponent(InsightfulDashboard, {
        set: {
          imports: [FakeFunnyWidget],
        },
      })
      .compileComponents();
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
      .query(By.directive(FakeFunnyWidget))
      .injector.get(FakeFunnyWidget);
    expect(explosiveness.explosiveness()).toEqual(99);
  });
});

/**
 * Discussion
 *
 * - Advantage: unlike the last one, this test does not need to
 *    include the dependencies of the real child
 * - Disadvantage: if we need an input from the real child, we
 *    need to include that in our fake
 *      - but if there are inputs we don't need in the test, then
 *        we don't need to include them in the fake
 */
