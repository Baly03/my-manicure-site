import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseStats } from './course-stats';

describe('CourseStats', () => {
  let component: CourseStats;
  let fixture: ComponentFixture<CourseStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseStats],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseStats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
