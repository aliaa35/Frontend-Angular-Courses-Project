import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageDatialsComponent } from './package-detials.component';

describe('PackageDatialsComponent', () => {
  let component: PackageDatialsComponent;
  let fixture: ComponentFixture<PackageDatialsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PackageDatialsComponent]
    });
    fixture = TestBed.createComponent(PackageDatialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
