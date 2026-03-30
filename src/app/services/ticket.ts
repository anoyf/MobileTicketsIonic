import { Injectable } from '@angular/core';

export interface Ticket {
  numero: string;
  tipo: 'SP' | 'SG' | 'SE';
  dataEmissao: Date;
  dataAtendimento?: Date;
  guiche?: number;
  tempoAtendimento?: number;
  status: 'Aguardando' | 'Atendido' | 'Descartado';
}

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  private todasSenhas: Ticket[] = [];
  private filaSP: Ticket[] = [];
  private filaSG: Ticket[] = [];
  private filaSE: Ticket[] = [];
  private ultimas5Chamadas: Ticket[] = [];
  private sequenciaDiaria = 1;

  constructor() {}

  private isExpedienteAberto(): boolean {
    const horaAtual = new Date().getHours();
    return horaAtual >= 7 && horaAtual < 17;
    // return true; // para testar fora do horário
  }

  emitirSenha(tipo: 'SP' | 'SG' | 'SE'): Ticket | null {
    if (!this.isExpedienteAberto()) {
      alert('Sistema fechado. O expediente é das 07:00 às 17:00.');
      return null;
    }

    const hoje = new Date();
    const dataFormatada = hoje.toISOString().slice(2, 10).replace(/-/g, ''); // YYMMDD
    const sq = String(this.sequenciaDiaria++).padStart(2, '0');

    const novaSenha: Ticket = {
      numero: `${dataFormatada}-${tipo}${sq}`,
      tipo,
      dataEmissao: hoje,
      status: 'Aguardando',
    };

    if (Math.random() <= 0.05) {
      novaSenha.status = 'Descartado';
      this.todasSenhas.push(novaSenha);
      return novaSenha;
    }

    this.todasSenhas.push(novaSenha);
    if (tipo === 'SP') this.filaSP.push(novaSenha);
    else if (tipo === 'SE') this.filaSE.push(novaSenha);
    else if (tipo === 'SG') this.filaSG.push(novaSenha);

    return novaSenha;
  }

  chamarProximo(guicheId: number): Ticket | null {
    let selecionado: Ticket | undefined;

    if (this.filaSP.length > 0) selecionado = this.filaSP.shift();
    else if (this.filaSE.length > 0) selecionado = this.filaSE.shift();
    else if (this.filaSG.length > 0) selecionado = this.filaSG.shift();

    if (selecionado) {
      selecionado.status = 'Atendido';
      selecionado.dataAtendimento = new Date();
      selecionado.guiche = guicheId;
      selecionado.tempoAtendimento = this.gerarTM(selecionado.tipo);

      this.ultimas5Chamadas.unshift(selecionado);
      if (this.ultimas5Chamadas.length > 5) this.ultimas5Chamadas.pop();
      return selecionado;
    }
    return null;
  }

  private gerarTM(tipo: string): number {
    const r = Math.random();
    if (tipo === 'SP') return 15 + (Math.random() * 10 - 5);
    if (tipo === 'SG') return 5 + (Math.random() * 6 - 3);
    return r <= 0.95 ? 1 : 5;
  }

  getUltimasChamadas() {
    return this.ultimas5Chamadas;
  }

  getRelatorios() {
    return {
      totalEmitidas: this.todasSenhas.length,
      totalAtendidas: this.todasSenhas.filter((t) => t.status === 'Atendido')
        .length,
      totalDescartadas: this.todasSenhas.filter(
        (t) => t.status === 'Descartado',
      ).length,
      porPrioridadeEmitidas: {
        SP: this.todasSenhas.filter((t) => t.tipo === 'SP').length,
        SG: this.todasSenhas.filter((t) => t.tipo === 'SG').length,
        SE: this.todasSenhas.filter((t) => t.tipo === 'SE').length,
      },
      detalhado: [...this.todasSenhas].reverse(),
      tmMedioGlobal: this.calcularTMGlobal(),
    };
  }

  private calcularTMGlobal(): number {
    const atendidos = this.todasSenhas.filter(
      (t) => t.status === 'Atendido' && t.tempoAtendimento,
    );
    if (atendidos.length === 0) return 0;
    const soma = atendidos.reduce(
      (acc, t) => acc + (t.tempoAtendimento || 0),
      0,
    );
    return soma / atendidos.length;
  }
}
