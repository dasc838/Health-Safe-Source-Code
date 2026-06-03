import { Component, OnInit, Inject } from '@angular/core';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
export interface DialogData {
  seguro: string;
}

@Component({
  selector: 'app-seg-dialog',
  templateUrl: './seg-dialog.component.html',
  styleUrls: ['./seg-dialog.component.scss']
})
export class SegDialogComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<SegDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData) { }

  ngOnInit(): void {
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
}
