import { TestBed } from '@angular/core/testing';
import { ClienteItemComponent } from './cliente-item.component';

describe('ClienteItemComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ClienteItemComponent] }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(ClienteItemComponent);
    fixture.componentRef.setInput('cliente', { id: '1' });
    expect(fixture.componentInstance).toBeTruthy();
  });
});
