
export function fundoDoClima(codigo) {
  const sol = `
    <i class="fx-sol">
      <i class="raios"></i>
      <i class="disco"></i>
    </i>
  `;

  const nuvens = `
    <i class="fx-nuvem n1"></i>
    <i class="fx-nuvem n2"></i>
    <i class="fx-nuvem n3"></i>
  `;

  const particulas = (classe, quantidade) =>
    Array.from({ length: quantidade }, () => {
      const esquerda =
        (Math.random() * 100).toFixed(1);

      const atraso =
        (-Math.random() * 3).toFixed(2);

      const duracao = classe === "fx-gota"
        ? (0.6 + Math.random() * 0.5).toFixed(2)
        : (4 + Math.random() * 4).toFixed(2);

      return `
        <i
          class="${classe}"
          style="
            left:${esquerda}%;
            animation-delay:${atraso}s;
            animation-duration:${duracao}s
          "
        ></i>
      `;
    }).join("");

  if (!Number.isFinite(codigo)) {
    return {
      classe: "tempo-nublado",
      html: ""
    };
  }

  let classe = "tempo-sol";
  let conteudo = sol;

  if (codigo === 2) {
    classe = "tempo-parcial";
    conteudo = sol + nuvens;

  } else if (
    codigo === 3 ||
    codigo === 45 ||
    codigo === 48
  ) {
    classe = "tempo-nublado";
    conteudo = nuvens;

  } else if (
    (codigo >= 51 && codigo <= 67) ||
    (codigo >= 80 && codigo <= 82)
  ) {
    classe = "tempo-chuva";
    conteudo = nuvens + particulas("fx-gota", 40);

  } else if (
    (codigo >= 71 && codigo <= 77) ||
    codigo === 85 ||
    codigo === 86
  ) {
    classe = "tempo-neve";
    conteudo = nuvens + particulas("fx-floco", 30);

  } else if (codigo >= 95) {
    classe = "tempo-chuva";
    conteudo = nuvens + particulas("fx-gota", 60);
  }

  return {
    classe,
    html: `
      <div class="fx" aria-hidden="true">
        ${conteudo}
      </div>
    `
  };
}
