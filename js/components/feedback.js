import { escaparHTML } from "../utils/formatacao.js";

const resultado = document.getElementById("resultado");

export function mostrarAviso(
  emoji,
  texto,
  detalhe = "",
  erro = false
) {
  resultado.innerHTML = `
    <div class="cartao aviso ${erro ? "erro" : ""}">
      <span class="aviso-emoji">${emoji}</span>

      <div>
        <p>${escaparHTML(texto)}</p>

        ${detalhe
          ? `<p class="detalhe">${escaparHTML(detalhe)}</p>`
          : ""}
      </div>
    </div>
  `;
}

export function mostrarCarregando(texto) {
  resultado.innerHTML = `
    <div class="cartao aviso">
      <div class="spinner"></div>
      <p>${escaparHTML(texto)}</p>
    </div>
  `;
}

export function mostrarErro(
  erro,
  mensagem = "Não foi possível consultar o clima."
) {
  console.error(erro);

  mostrarAviso(
    "⚠️",
    mensagem,
    "Verifique a conexão e tente novamente. " +
      (erro.message ?? ""),
    true
  );
}

export function htmlSucesso(nomeCidade) {
  return `
    <p class="consulta-sucesso">
      ✓ Consulta concluída: ${escaparHTML(nomeCidade)}
    </p>
  `;
}

export function mostrarEstadoInicial() {
  resultado.innerHTML = `
    <section class="cartao estado-inicial">

      <div class="estado-icone">
        <svg viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="1.5"
          stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <path d="M2 12h20"/>
          <ellipse cx="12" cy="12" rx="4" ry="10"/>
        </svg>
      </div>

      <h2>Descubra o clima da sua cidade</h2>

      <p>
        Pesquise uma cidade para consultar as condições
        atuais e a previsão dos próximos dias.
      </p>

      <span class="estado-detalhe">
        Consulte cidades de qualquer lugar do mundo.
      </span>

    </section>
  `;
}
