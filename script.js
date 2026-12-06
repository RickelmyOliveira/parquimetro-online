class Parquimetro {
    #tabela;

    constructor() {
        this.#tabela = [
            { valor: 3.00, minutos: 120 },
            { valor: 1.75, minutos: 60 },
            { valor: 1.00, minutos: 30 }
        ];
    }

    calcular(valorInserido) {
        const faixa = this.#tabela.find(f => valorInserido >= f.valor);

        if (!faixa) {
            return { minutos: 0, troco: valorInserido };
        }

        const troco = Math.round((valorInserido - faixa.valor) * 100) / 100;
        return { minutos: faixa.minutos, troco: troco };
    }
}

class TelaParquimetro {
    constructor(parquimetro) {
        this.parquimetro = parquimetro;
        this.form = document.getElementById("calculadora");
        this.input = document.getElementById("valorDisponivel");
        this.resultado = document.getElementById("resultado");

        this.form.addEventListener("submit", (evento) => {
            evento.preventDefault();
            this.calcular();
        });
    }

    calcular() {
        const valor = parseFloat(this.input.value);

        if (isNaN(valor) || valor <= 0) {
            this.resultado.textContent = "Digite um valor válido.";
            return;
        }

        const { minutos, troco } = this.parquimetro.calcular(valor);

        if (minutos === 0) {
            this.resultado.textContent = "Valor insuficiente. O mínimo é R$ 1,00.";
            return;
        }

        this.resultado.textContent =
            `Tempo: ${minutos} minutos. Troco: R$ ${troco.toFixed(2)}`;
    }
}

new TelaParquimetro(new Parquimetro());