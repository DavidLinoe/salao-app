import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { ClienteComponent } from './cliente.component';
import { initialState, clientesFeatureKey } from '../store/cliente.reducer';

describe('ClienteComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteComponent],
      providers: [provideMockStore({ initialState: { [clientesFeatureKey]: initialState } })],
    }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(ClienteComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
