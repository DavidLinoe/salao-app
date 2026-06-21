import { TestBed } from '@angular/core/testing';
import { AgendamentoListComponent } from './agendamento-list.component';

describe('AgendamentoListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AgendamentoListComponent] }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(AgendamentoListComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
