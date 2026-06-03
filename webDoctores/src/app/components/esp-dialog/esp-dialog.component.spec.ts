import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EspDialogComponent } from './esp-dialog.component';

describe('EspDialogComponent', () => {
  let component: EspDialogComponent;
  let fixture: ComponentFixture<EspDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EspDialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EspDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
