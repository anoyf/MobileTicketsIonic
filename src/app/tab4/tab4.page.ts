import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TicketService } from '../services/ticket';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class Tab4Page {
  relatorio: any;

  constructor(private ticketService: TicketService) {}

  ionViewWillEnter() {
    this.relatorio = this.ticketService.getRelatorios();
  }
}