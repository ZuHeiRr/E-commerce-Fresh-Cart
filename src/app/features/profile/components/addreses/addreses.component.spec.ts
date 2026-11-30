import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddresesComponent } from './addreses.component';

describe('AddresesComponent', () => {
  let component: AddresesComponent;
  let fixture: ComponentFixture<AddresesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddresesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddresesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
