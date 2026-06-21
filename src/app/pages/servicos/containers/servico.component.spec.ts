import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { ServicoComponent } from './servico.component';
import { initialState, servicosFeatureKey } from '../store/servico.reducer';

describe('ServicoComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicoComponent],
      providers: [provideMockStore({ initialState: { [servicosFeatureKey]: initialState } })],
    }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(ServicoComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
