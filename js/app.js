import { Parquimetro } from "./classes.js";
import { valorValido, montarMensagem, formatarMoeda, htmlTarifa } from "./utils.js";

class TelaParquimetro {
    constructor(parquimetro) {
        this.parquimetro = parquimetro;
        this.form = document.getElementById("calculadora");
        this.input = document.getElementById("valorDisponivel");
        this.resultado = document.getElementById("resultado");
        this.tarifas = document.getElementById("tarifas");

        this.mostrarTarifas();
        this.form.addEventListener("submit", (evento) => {
            evento.preventDefault();
            this.calcular();
        });
    }

    mostrarTarifas() {
        // Do menor para o maior valor, como estava no HTML original
        this.tarifas.innerHTML = this.parquimetro.tarifas
            .reverse()
            .map(htmlTarifa)
            .join("");
    }

    calcular() {
        const valor = parseFloat(this.input.value);

        if (!valorValido(valor)) {
            this.resultado.textContent = "Digite um valor válido.";
            return;
        }

        const { minutos, troco } = this.parquimetro.calcular(valor);

        if (minutos === 0) {
            this.resultado.textContent =
                `Valor insuficiente. O mínimo é ${formatarMoeda(this.parquimetro.valorMinimo)}.`;
            return;
        }

        this.resultado.textContent = montarMensagem(minutos, troco);
    }
}

new TelaParquimetro(new Parquimetro());

// Teste rápido no console (passo 8)
console.log(new Parquimetro().calcular(3.5)); // { minutos: 120, troco: 0.5 }