import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FunnyWidget } from './funny-widget';

describe('FunnyWidget', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FunnyWidget],
    }).compileComponents();
  });

  async function initializeFixture(inputs: any = {}) {
    const fixture: ComponentFixture<FunnyWidget> = TestBed.createComponent(FunnyWidget);
    const component: FunnyWidget = fixture.componentInstance;
    Object.entries(inputs).forEach(([key, value]) => {
      fixture.componentRef.setInput(key, value)
    })
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    return { fixture, component, element };
  }

  it('should create', async () => {
    const { component } = await initializeFixture();
    expect(component).toBeTruthy();
  });

  it('prints fireworks based on the explosion count', async () => {
    const { element } = await initializeFixture({ explosiveness: 3 });

    expect(element.textContent).toEqual('🎉🎉🎉')
  })
});
