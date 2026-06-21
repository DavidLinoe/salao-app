import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { ClienteFacade } from './cliente.facade';
import { initialState, clientesFeatureKey } from '../store/cliente.reducer';

describe('ClienteFacade', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore({ initialState: { [clientesFeatureKey]: initialState } })],
    });
  });

  it('é criada', () => {
    expect(TestBed.inject(ClienteFacade)).toBeTruthy();
  });
});
