let resultados = [];
let vitorias = 0;
let derrotas = 0;

/* =======================================
     CARREGAR DADOS SALVOS
======================================= */
window.onload = function() {
    const dados = JSON.parse(localStorage.getItem("desempenho"));

    if (dados) {
        resultados = dados.resultados;
        vitorias = dados.vitorias;
        derrotas = dados.derrotas;

        atualizarTabela();
        atualizarContador();
        atualizarGrafico();
    }
};

function salvar() {
    localStorage.setItem("desempenho", JSON.stringify({
        resultados,
        vitorias,
        derrotas
    }));
}

/* =======================================
              FUNÇÕES
======================================= */

function addResultado(tipo) {
    resultados.push(tipo);

    if (tipo === "V") vitorias++;
    else derrotas++;

    atualizarTabela();
    atualizarContador();
    atualizarGrafico();
    salvar();
}

function resetar() {
    resultados = [];
    vitorias = 0;
    derrotas = 0;

    atualizarTabela();
    atualizarContador();
    atualizarGrafico();
    salvar();
}

function atualizarTabela() {
    const t1 = document.getElementById("tabelaColuna1");
    const t2 = document.getElementById("tabelaColuna2");

    t1.innerHTML = `
        <tr>
            <th>Jogo</th>
            <th>Resultado</th>
        </tr>
    `;
    t2.innerHTML = `
        <tr>
            <th>Jogo</th>
            <th>Resultado</th>
        </tr>
    `;

    resultados.forEach((res, index) => {
        const html = `
            <tr>
                <td>${index + 1}</td>
                <td class="${res === "V" ? "vitoria" : "derrota"}">
                    ${res === "V" ? "Vitória" : "Derrota"}
                </td>
            </tr>
        `;

        if (index % 2 === 0) t1.innerHTML += html;
        else t2.innerHTML += html;
    });
}

function atualizarContador() {
    document.getElementById("contador").textContent =
        `Vitórias: ${vitorias} | Derrotas: ${derrotas}`;
}

function atualizarGrafico() {
    const barraV = document.getElementById("barraVitoria");
    const barraD = document.getElementById("barraDerrota");

    const total = vitorias + derrotas;

    if (total === 0) {
        barraV.style.height = "0";
        barraD.style.height = "0";
        return;
    }

    barraV.style.height = (vitorias / total * 180) + "px";
    barraD.style.height = (derrotas / total * 180) + "px";
}
