// Alterna entre tela escura e clara e guarda a escolha no navegador.
const pagina = document.documentElement;

// Estas duas funções também são usadas pelo idioma.js.
function lerEscolha(nome) {
    try {
        return localStorage.getItem(nome);
    } catch {
        return null;
    }
}

function guardarEscolha(nome, valor) {
    try {
        localStorage.setItem(nome, valor);
    } catch {
        // Sem acesso ao armazenamento: a escolha vale só para esta visita.
    }
}

// A tela escura é o padrão do site.
pagina.dataset.tema = lerEscolha("tema") || "escuro";

document.addEventListener("DOMContentLoaded", () => {
    const botao = document.getElementById("botao-tema");

    // O CSS decide qual ícone aparece (sol ou lua); aqui só muda a descrição.
    function atualizarBotao() {
        const escuro = pagina.dataset.tema === "escuro";
        if (pagina.lang === "en") {
            botao.title = escuro ? "Switch to light mode" : "Switch to dark mode";
        } else {
            botao.title = escuro ? "Mudar para tela clara" : "Mudar para tela escura";
        }
        botao.setAttribute("aria-label", botao.title);
    }

    botao.addEventListener("click", () => {
        pagina.dataset.tema = pagina.dataset.tema === "escuro" ? "claro" : "escuro";
        guardarEscolha("tema", pagina.dataset.tema);
        atualizarBotao();
    });

    document.addEventListener("idioma-mudou", atualizarBotao);
    atualizarBotao();
});
