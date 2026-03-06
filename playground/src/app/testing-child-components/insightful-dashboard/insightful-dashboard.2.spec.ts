import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsightfulDashboard } from './insightful-dashboard';
import { AnalyticsSource } from './analytics-source';
import { Component, input } from '@angular/core';

/*
 * Test style: London (fake child component)
 * Assert style: DOM (read rendered html)
 */

@Component({
  selector: 'app-funny-widget',
  template: 'The explosiveness is {{explosiveness()}}',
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

    const explosiveness = element.querySelector('app-funny-widget');
    expect(explosiveness?.outerHTML).toEqual(
      '<app-funny-widget>The explosiveness is 99</app-funny-widget>',
    );
    expect(explosiveness?.textContent).toEqual('The explosiveness is 99');
  });
});

/**
 * Discussion
 *
 * - Directly test the inputs that are passed to the child
 * - uses the DOM to assert -- looks at what is rendered
 * - the specific fake child is responsible for rendering the inputs in the dom where we can read it
 */
