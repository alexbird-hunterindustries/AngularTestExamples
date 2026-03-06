import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsightfulDashboard } from './insightful-dashboard';
import { AnalyticsSource } from './analytics-source';
import { Component, HostBinding, input } from '@angular/core';

/*
 * Test style: London (fake child component)
 * Assert style: DOM (read rendered html)
 *   Variant: use host binding to expose inputs via the DOM
 */

@Component({
  selector: 'app-funny-widget',
  template: '',
  host: {
    '[attr.data-explosiveness]': 'explosiveness()',
  },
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
      imports: [InsightfulDashboard],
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

    const { element } = await initializeFixture();

    const explosiveness = element.querySelector('app-funny-widget') as HTMLElement;
    expect(explosiveness.outerHTML).toEqual(
      '<app-funny-widget data-explosiveness="99"></app-funny-widget>',
    );
    expect(explosiveness.dataset['explosiveness']).toEqual('99');
  });
});

/**
 * Discussion
 *
 * - A variant of the previous example where we use the DOM dataset feature to access properties
 *   - everything comes through as strings
 *   - both this and the previous one get awkward if the input data doesn't serialize nicely
 */
