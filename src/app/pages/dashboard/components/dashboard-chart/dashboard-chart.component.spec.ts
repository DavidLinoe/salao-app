import { TestBed } from '@angular/core/testing';
import { DashboardChartComponent } from './dashboard-chart.component';

describe('DashboardChartComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [DashboardChartComponent] }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(DashboardChartComponent);
    fixture.componentRef.setInput('metrica', { id: '1' });
    expect(fixture.componentInstance).toBeTruthy();
  });
});
