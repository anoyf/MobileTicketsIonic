# 🏥 MobileTicketsIonic

Sistema para controle de atendimento em filas de laboratórios médicos, desenvolvido como projeto acadêmico de Análise e Desenvolvimento de Sistemas.

## 🎯 Objetivo do Projeto
Fornecer um controle de filas através de registro e esquemas de priorização, utilizando distribuições estatísticas para simular o Tempo Médio (TM) de retenção de clientes nos guichês.

## ⚠️ Aviso Importante para o Avaliador (Testes fora do horário)

Cumprindo rigorosamente o escopo do projeto, o sistema possui uma trava de **Expediente** (linha 26 do arquivo `src/app/services/ticket.ts`), que impede a emissão de senhas fora do horário comercial (07:00 às 17:00).

Caso a correção deste projeto esteja sendo realizada fora deste horário e você precise testar o fluxo de emissão e chamada de senhas, por favor, altere temporariamente a função `isExpedienteAberto()` no serviço:

**Arquivo:** `src/app/services/ticket.ts`
```typescript
  // Altere de:
  private isExpedienteAberto(): boolean {
    const horaAtual = new Date().getHours();
    return horaAtual >= 7 && horaAtual < 17; 
  }

  // Para:
  private isExpedienteAberto(): boolean {
    return true; // Libera o sistema para testes em qualquer horário
  }
```

## 📸 Telas do Sistema

### 1. Totem de Emissão (Agente Cliente - AC)
![Tela do Totem](./docs/totem.png)

### 2. Guichê de Atendimento (Agente Atendente - AA)
![Tela do Guichê](./docs/guiche.png)

### 3. Painel Gerencial e Relatórios
![Tela de Relatórios](./docs/relatorio.png)

## ⚙️ Arquitetura e Agentes
O sistema foi modelado em interface Tabs dividindo as responsabilidades em:
* **AC (Agente Cliente):** Aciona o totem para emitir senhas. Responsável por 5% de taxa de descarte/desistência.
* **AS (Agente Sistema):** Painel que exibe as 5 últimas senhas chamadas em tempo real.
* **AA (Agente Atendente):** Aciona o sistema para chamar o próximo da fila no guichê.

## 🧠 Regras de Negócio Implementadas
* **Prioridade de Fila:** A chamada obedece rigorosamente a transição `[SP] -> [SE] -> [SG]`.
* **Cálculo de TM (Tempo Médio):**
  * **SP (Prioritária):** 15 min de média (variação de ±5 min).
  * **SE (Exames):** 95% de chance de durar 1 min; 5% de chance de durar 5 min.
  * **SG (Geral):** 5 min de média (variação de ±3 min).
* **Expediente:** Bloqueio de emissão de senhas fora do horário comercial (07h às 17h).
* **Numeração:** Formato gerado dinamicamente no padrão `YYMMDD-PPSQ`.

## 🛠️ Tecnologias Utilizadas
* **Frontend:** Ionic Framework v7+, Angular 19+ (Standalone Components).
* **Linguagem:** TypeScript, HTML5, SCSS.
* **Integração Nativa:** Capacitor.

## 📜 Licença
Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.
