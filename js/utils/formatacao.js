export function medida(valor, unidade = "", arredondada = false) {
  if (!Number.isFinite(valor)) {
    return "Não disponível";
  }

  return `${arredondada ? Math.round(valor) : valor}${unidade}`;
}

export function arredondar(valor) {
  return Number.isFinite(valor)
    ? Math.round(valor)
    : "–";
}

export function cidadeValida(cidade) {
  return Boolean(
    cidade &&
    typeof cidade.name === "string" &&
    cidade.name.trim() &&
    Number.isFinite(cidade.latitude) &&
    Math.abs(cidade.latitude) <= 90 &&
    Number.isFinite(cidade.longitude) &&
    Math.abs(cidade.longitude) <= 180
  );
}

export function idDaCidade(cidade) {
  return String(
    cidade.id ?? `${cidade.latitude},${cidade.longitude}`
  );
}

export function escaparHTML(valor) {
  return String(valor).replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caractere]);
}
