import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TicketService } from '../services/ticket';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class Tab1Page {
  senhaGerada: string = '';

  constructor(private ticketService: TicketService) {}

  gerar(tipo: 'SP' | 'SG' | 'SE') {
    const ticket = this.ticketService.emitirSenha(tipo);

    if (ticket) {
      this.senhaGerada = ticket.numero;
      alert(`Sua senha é: ${this.senhaGerada}`);
    }
  }
}
