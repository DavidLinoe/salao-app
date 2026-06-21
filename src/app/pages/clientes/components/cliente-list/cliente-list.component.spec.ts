import { TestBed } from '@angular/core/testing';
import { ClienteListComponent } from './cliente-list.component';

describe('ClienteListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ClienteListComponent] }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(ClienteListComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
