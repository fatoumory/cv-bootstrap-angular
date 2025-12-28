import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DarkSection } from './dark-section';

describe('DarkSection', () => {
  let component: DarkSection;
  let fixture: ComponentFixture<DarkSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DarkSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DarkSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
