
import {
  pesquisarCidades
} from "../services/api.js";

import {
  mostrarAviso,
  mostrarCarregando,
  mostrarErro
} from "../components/feedback.js";

const inputCidade = document.getElementById("cidade");
const botaoBuscar = document.getElementById("buscar");
const formulario = document.getElementById("form-busca");
const localidades = document.getElementById("localidades");

export function definirOcupada(valor) {
  botaoBuscar.disabled = valor;
}

export function limparLocalidades() {
  localidades.hidden = true;
  localidades.replaceChildren();
}

export function preencherBusca(nome) {
  inputCidade.value = nome;
}

function mostrarLocalidades(cidades, aoSelecionarCidade) {
  localidades.hidden = false;

  localidades.innerHTML = `
    <h3>Selecione uma cidade</h3>
  `;

  cidades.forEach(cidade => {
    const botao = document.createElement("button");

    botao.type = "button";
    botao.className = "localidade";

    const nome = document.createElement("strong");

    nome.textContent = cidade.name;

    const detalhe = document.createElement("span");

    detalhe.textContent = [
      cidade.admin2,
      cidade.admin1,
      cidade.country,
      `${cidade.latitude}, ${cidade.longitude}`
    ].filter(Boolean).join(" · ");

    botao.append(nome, detalhe);

    botao.addEventListener("click", () => {
      aoSelecionarCidade(cidade);
    });

    localidades.append(botao);
  });
}

export function iniciarBusca(
  aoSelecionarCidade,
  estaOcupada,
  alterarOcupacao,
  limparCidadeAtual
) {
  formulario.addEventListener("submit", async evento => {
    evento.preventDefault();

    if (estaOcupada()) return;

    limparLocalidades();
    limparCidadeAtual();

    const nomeCidade = inputCidade.value.trim();

    if (!nomeCidade) {
      mostrarAviso(
        "Digite o nome de uma cidade."
      );

      return;
    }

    alterarOcupacao(true);

    mostrarCarregando("Localizando cidades...");

    try {
      const cidades = await pesquisarCidades(nomeCidade);

      if (cidades.length === 0) {
        mostrarAviso(
          "🤷",
          "Nenhuma cidade encontrada.",
          "Confira o nome e tente de novo."
        );

        return;
      }

      mostrarLocalidades(cidades, aoSelecionarCidade);

      mostrarAviso(
        "📍",
        "Selecione uma cidade para consultar o clima."
      );

    } catch (erro) {
      mostrarErro(
        erro,
        "Não foi possível localizar a cidade."
      );

    } finally {
      alterarOcupacao(false);
    }
  });
}
