import { TestBed } from '@angular/core/testing';
import { ServicoItemComponent } from './servico-item.component';

describe('ServicoItemComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ServicoItemComponent] }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(ServicoItemComponent);
    fixture.componentRef.setInput('servico', { id: '1' });
    expect(fixture.componentInstance).toBeTruthy();
  });
});
