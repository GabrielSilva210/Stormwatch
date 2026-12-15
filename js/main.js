import { consultarClima } from "./services/api.js";

import { htmlClima } from "./components/clima.js";
import { htmlPrevisao } from "./components/previsao.js";
import { htmlMapa, ligarAbasMapa } from "./components/mapa.js";
import { mostrarCarregando, mostrarErro, htmlSucesso, mostrarEstadoInicial } from "./components/feedback.js";

import { iniciarBusca, definirOcupada, limparLocalidades, preencherBusca } from "./modules/busca.js";
import { iniciarFavoritas, alternarFavorita, ehFavorita } from "./modules/favoritas.js";

import { idDaCidade } from "./utils/formatacao.js";

const resultado = document.getElementById("resultado");

let cidadeAtual = null;
let ocupada = false;

function estaOcupada() {
  return ocupada;
}

function alterarOcupacao(valor) {
  ocupada = valor;
  definirOcupada(valor);
}

function obterCidadeAtual() {
  return cidadeAtual;
}

function limparCidadeAtual() {
  cidadeAtual = null;
}

async function selecionarCidade(cidade) {
  if (estaOcupada()) return;

  limparLocalidades();
  limparCidadeAtual();
  preencherBusca(cidade.name);
  alterarOcupacao(true);

  mostrarCarregando("Carregando condições meteorológicas...");

  try {
    const clima = await consultarClima(cidade);

    cidadeAtual = {
      id: idDaCidade(cidade),
      name: cidade.name,
      admin1: cidade.admin1,
      country: cidade.country,
      latitude: cidade.latitude,
      longitude: cidade.longitude,
      timezone: clima.timezone ?? cidade.timezone
    };

    const favorita = ehFavorita(cidadeAtual.id);

    resultado.innerHTML = `
      ${htmlSucesso(cidadeAtual.name)}
      ${htmlClima(cidadeAtual, clima, favorita)}
      ${htmlPrevisao(clima.daily)}
      ${htmlMapa(cidadeAtual.latitude, cidadeAtual.longitude)}
    `;

    document.getElementById("favoritar").addEventListener("click", () => {
      alternarFavorita(cidadeAtual);
    });

    ligarAbasMapa(cidadeAtual.latitude, cidadeAtual.longitude);

  } catch (erro) {
    limparCidadeAtual();
    mostrarErro(erro, "Não foi possível consultar o clima.");
  } finally {
    alterarOcupacao(false);
  }
}

function iniciarAplicacao() {
  iniciarBusca(
    selecionarCidade,
    estaOcupada,
    alterarOcupacao,
    limparCidadeAtual
  );

  iniciarFavoritas(selecionarCidade, obterCidadeAtual);

  mostrarEstadoInicial();
}

iniciarAplicacao();