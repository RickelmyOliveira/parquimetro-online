import { arredondar } from "./utils.js";

// Regras de negócio do parquímetro (sem acesso ao DOM)
export class Parquimetro {
    #tabela;

    constructor() {
        this.#tabela = [
            { valor: 3.00, minutos: 120 },
            { valor: 1.75, minutos: 60 },
            { valor: 1.00, minutos: 30 }
        ];
    }

    get tarifas() {
        return [...this.#tabela]; // cópia, para não expor a tabela original
    }

    get valorMinimo() {
        return this.#tabela.reduce((menor, f) => Math.min(menor, f.valor), Infinity);
    }

    calcular(valorInserido) {
        const faixa = this.#tabela.find(f => valorInserido >= f.valor);

        if (!faixa) {
            return { minutos: 0, troco: valorInserido };
        }

        return {
            minutos: faixa.minutos,
            troco: arredondar(valorInserido - faixa.valor)
        };
    }
}