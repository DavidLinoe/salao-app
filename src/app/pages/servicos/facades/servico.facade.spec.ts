import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { ServicoFacade } from './servico.facade';
import { initialState, servicosFeatureKey } from '../store/servico.reducer';

describe('ServicoFacade', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore({ initialState: { [servicosFeatureKey]: initialState } })],
    });
  });

  it('é criada', () => {
    expect(TestBed.inject(ServicoFacade)).toBeTruthy();
  });
});
