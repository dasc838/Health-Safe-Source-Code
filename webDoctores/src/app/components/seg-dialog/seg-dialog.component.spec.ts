import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SegDialogComponent } from './seg-dialog.component';

describe('SegDialogComponent', () => {
  let component: SegDialogComponent;
  let fixture: ComponentFixture<SegDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SegDialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SegDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
