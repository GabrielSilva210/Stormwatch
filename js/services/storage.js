import {
  cidadeValida,
  idDaCidade
} from "../utils/formatacao.js";

const CHAVE_FAVORITAS = "cidadesFavoritas";

export function lerFavoritas() {
  try {
    const salvas = JSON.parse(
      localStorage.getItem(CHAVE_FAVORITAS)
    );

    if (!Array.isArray(salvas)) {
      return [];
    }

    const unicas = new Map();

    salvas.filter(cidadeValida).forEach(cidade => {
      const id = idDaCidade(cidade);

      unicas.set(id, {
        ...cidade,
        id
      });
    });

    return [...unicas.values()];
  } catch (erro) {
    console.error("Erro ao recuperar favoritas.", erro);
    return [];
  }
}

export function salvarFavoritas(favoritas) {
  try {
    localStorage.setItem(
      CHAVE_FAVORITAS,
      JSON.stringify(favoritas)
    );

    return true;
  } catch (erro) {
    console.error("Erro ao salvar favoritas.", erro);
    return false;
  }
}
