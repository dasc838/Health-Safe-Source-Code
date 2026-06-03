import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
@Component({
  selector: 'app-modal-cond',
  templateUrl: './modal-cond.page.html',
  styleUrls: ['./modal-cond.page.scss'],
})
export class ModalCondPage implements OnInit {
  cond: string;
  constructor(private modalCtrl: ModalController) { }

  ngOnInit() {
  }
  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  confirm() {
    return this.modalCtrl.dismiss(this.cond, 'confirm');
  }
}
