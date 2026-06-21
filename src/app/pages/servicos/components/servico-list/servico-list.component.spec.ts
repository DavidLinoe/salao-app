import { TestBed } from '@angular/core/testing';
import { ServicoListComponent } from './servico-list.component';

describe('ServicoListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ServicoListComponent] }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(ServicoListComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
