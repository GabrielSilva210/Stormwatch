
const CAMADAS_MAPA = [
  ["wind", "Vento"],
  ["rain", "Chuva"],
  ["temp", "Temperatura"],
  ["clouds", "Nuvens"],
  ["pressure", "Pressão"]
];

let camadaAtual = "wind";

function urlMapa(latitude, longitude, camada) {
  return `https://embed.windy.com/embed2.html` +
    `?lat=${latitude}` +
    `&lon=${longitude}` +
    `&zoom=7` +
    `&level=surface` +
    `&overlay=${camada}` +
    `&product=ecmwf` +
    `&menu=` +
    `&message=true` +
    `&marker=true` +
    `&calendar=now` +
    `&type=map` +
    `&location=coordinates` +
    `&metricWind=${encodeURIComponent("km/h")}` +
    `&metricTemp=${encodeURIComponent("°C")}`;
}

export function htmlMapa(latitude, longitude) {
  const abas = CAMADAS_MAPA.map(([valor, nome]) => `
    <button
      type="button"
      data-camada="${valor}"
      class="${valor === camadaAtual ? "ativa" : ""}"
    >
      ${nome}
    </button>
  `).join("");

  return `
    <section class="cartao">
      <h3>Mapas</h3>

      <div class="abas-mapa">
        ${abas}
      </div>

      <iframe
        id="mapa"
        title="Mapa do tempo"
        loading="lazy"
        src="${urlMapa(latitude, longitude, camadaAtual)}"
      ></iframe>

      <p class="credito-mapa">
        Mapas:

        <a
          href="https://www.windy.com"
          target="_blank"
          rel="noopener"
        >
          Windy.com
        </a>
      </p>
    </section>
  `;
}

export function ligarAbasMapa(latitude, longitude) {
  const abas = document.querySelector(".abas-mapa");

  if (!abas) return;

  abas.addEventListener("click", evento => {
    const botao = evento.target.closest("button");

    if (!botao) return;

    camadaAtual = botao.dataset.camada;

    abas.querySelectorAll("button").forEach(item => {
      item.classList.toggle("ativa", item === botao);
    });

    document.getElementById("mapa").src =
      urlMapa(latitude, longitude, camadaAtual);
  });
}
