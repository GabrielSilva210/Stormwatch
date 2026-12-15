
import {
  lerFavoritas,
  salvarFavoritas
} from "../services/storage.js";

import {
  escaparHTML,
  idDaCidade
} from "../utils/formatacao.js";

const listaFavoritas =
  document.getElementById("lista-favoritas");

let favoritas = lerFavoritas();

export function ehFavorita(id) {
  return favoritas.some(
    cidade => cidade.id === String(id)
  );
}

function textoBotaoFavorito(favorita) {
  return favorita
    ? "★ Remover dos favoritos"
    : "☆ Favoritar";
}

export function atualizarBotaoFavorito(cidadeAtual) {
  const botao = document.getElementById("favoritar");

  if (!botao || !cidadeAtual) return;

  const favorita = ehFavorita(
    idDaCidade(cidadeAtual)
  );

  botao.textContent = textoBotaoFavorito(favorita);
  botao.classList.toggle("favoritada", favorita);
}

function atualizarFavoritas(novaLista) {
  if (!salvarFavoritas(novaLista)) {
    alert("Não foi possível salvar os favoritos.");
    return false;
  }

  favoritas = novaLista;

  mostrarFavoritas();

  return true;
}

export function alternarFavorita(cidadeAtual) {
  if (!cidadeAtual) return;

  const id = idDaCidade(cidadeAtual);

  if (ehFavorita(id)) {
    removerFavorita(id, cidadeAtual);
    return;
  }

  const novaLista = [
    ...favoritas,
    {
      ...cidadeAtual,
      id
    }
  ];

  if (atualizarFavoritas(novaLista)) {
    atualizarBotaoFavorito(cidadeAtual);
  }
}

export function removerFavorita(id, cidadeAtual) {
  const novaLista = favoritas.filter(
    cidade => cidade.id !== String(id)
  );

  if (atualizarFavoritas(novaLista)) {
    atualizarBotaoFavorito(cidadeAtual);
  }
}

export function mostrarFavoritas() {
  if (favoritas.length === 0) {
    listaFavoritas.innerHTML = `
      <li class="vazia">
        Nenhuma cidade favorita ainda.
      </li>
    `;

    return;
  }

  listaFavoritas.innerHTML = favoritas.map(cidade => {
    const id = escaparHTML(cidade.id);
    const nome = escaparHTML(cidade.name);

    const regiao = escaparHTML([
      cidade.admin1,
      cidade.country || "País não disponível"
    ].filter(Boolean).join(", "));

    return `
      <li class="favorita">
        <button
          type="button"
          class="abrir"
          data-id="${id}"
        >
          ${nome} - ${regiao}
        </button>

        <button
          type="button"
          class="remover"
          data-id="${id}"
          aria-label="Remover ${nome} dos favoritos"
        >
          ×
        </button>
      </li>
    `;
  }).join("");
}

export function iniciarFavoritas(
  aoSelecionarCidade,
  obterCidadeAtual
) {
  mostrarFavoritas();

  listaFavoritas.addEventListener("click", evento => {
    const botao = evento.target.closest("button");

    if (!botao) return;

    const id = botao.dataset.id;

    if (botao.classList.contains("abrir")) {
      const cidade = favoritas.find(
        item => item.id === id
      );

      if (cidade) {
        aoSelecionarCidade(cidade);
      }

    } else if (botao.classList.contains("remover")) {
      removerFavorita(id, obterCidadeAtual());
    }
  });
}
