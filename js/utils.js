// Funções puras: sempre devolvem o mesmo resultado para a mesma entrada
export const arredondar = (valor) => Math.round(valor * 100) / 100;

export const formatarMoeda = (valor) =>
    `R$ ${valor.toFixed(2).replace(".", ",")}`;

export const valorValido = (valor) => !isNaN(valor) && valor >= 0;

export const montarMensagem = (minutos, troco) =>
    `Tempo: ${minutos} minutos. Troco: ${formatarMoeda(troco)}`;

export const htmlTarifa = ({ valor, minutos }) => `
    <div class="tarifa">
        <strong>${formatarMoeda(valor)}</strong>
        <span>${minutos} min</span>
    </div>`;