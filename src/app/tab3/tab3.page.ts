import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { IonicModule } from '@ionic/angular';
import { TicketService, Ticket } from '../services/ticket';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule] 
})
export class Tab3Page {
  guicheId: number = 1;
  ticketAtual: Ticket | null = null;

  constructor(private ticketService: TicketService) {}

  chamarProximo() {
    const proximo = this.ticketService.chamarProximo(this.guicheId);
    if (proximo) {
      this.ticketAtual = proximo;
    } else {
      this.ticketAtual = null;
      alert('Não há ninguém na fila.');
    }
  }
}