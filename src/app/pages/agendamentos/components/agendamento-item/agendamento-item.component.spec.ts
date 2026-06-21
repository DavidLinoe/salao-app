import { TestBed } from '@angular/core/testing';
import { AgendamentoItemComponent } from './agendamento-item.component';

describe('AgendamentoItemComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AgendamentoItemComponent] }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(AgendamentoItemComponent);
    fixture.componentRef.setInput('agendamento', { id: '1' });
    expect(fixture.componentInstance).toBeTruthy();
  });
});
