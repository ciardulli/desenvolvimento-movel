import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkin',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './checkin.page.html'
})
export class CheckinPage {
  codigo: string = '';

  gerarCodigo() {
    this.codigo = Math.random().toString(36).substring(2, 8).toUpperCase();
  }
}
