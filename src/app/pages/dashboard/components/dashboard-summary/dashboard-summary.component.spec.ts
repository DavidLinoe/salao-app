import { TestBed } from '@angular/core/testing';
import { DashboardSummaryComponent } from './dashboard-summary.component';

describe('DashboardSummaryComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [DashboardSummaryComponent] }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(DashboardSummaryComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
