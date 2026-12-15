import {
  medida,
  escaparHTML
} from "../utils/formatacao.js";

import {
  descreverClima
} from "../utils/codigosClima.js";

import {
  fundoDoClima
} from "../modules/animacoes.js";

export function htmlClima(cidade, clima, favorita) {
  const atual = clima.current;
  const previsao = clima.daily;

  const {
    name,
    admin1,
    country,
    latitude,
    longitude,
    timezone
  } = cidade;

  const [emoji, descricao] =
    descreverClima(atual.weather_code);

  const fx = fundoDoClima(atual.weather_code);

  const localTexto = [
    admin1,
    country
  ].filter(Boolean).join(", ");

  const chuvaHoje =
    previsao.precipitation_probability_max?.[0];

  const stats = [
    [
      "Sensação",
      medida(atual.apparent_temperature, "°C", true)
    ],
    [
      "Umidade",
      medida(atual.relative_humidity_2m, "%")
    ],
    [
      "Vento",
      medida(atual.wind_speed_10m, " km/h")
    ],
    [
      "Chuva hoje",
      medida(chuvaHoje, "%")
    ]
  ].map(([rotulo, valor]) => `
    <div class="stat">
      <span class="stat-rotulo">${rotulo}</span>
      <strong>${escaparHTML(valor)}</strong>
    </div>
  `).join("");

  return `
    <section class="cartao agora ${fx.classe}">
      ${fx.html}

      <div class="agora-topo">
        <div>
          <h2>${escaparHTML(name)}</h2>
          <p class="local">${escaparHTML(localTexto)}</p>
        </div>

        <button
          type="button"
          id="favoritar"
          class="${favorita ? "favoritada" : ""}"
        >
          ${favorita
            ? "★ Remover dos favoritos"
            : "☆ Favoritar"}
        </button>
      </div>

      <div class="agora-corpo">
        <span class="agora-emoji">${emoji}</span>

        <span class="agora-graus">
          ${medida(atual.temperature_2m, "°C", true)}
        </span>

        <div class="agora-cond">
          <strong>${descricao}</strong>

          <span>
            Máx ${medida(
              previsao.temperature_2m_max?.[0],
              "°C",
              true
            )}

            · Mín ${medida(
              previsao.temperature_2m_min?.[0],
              "°C",
              true
            )}
          </span>
        </div>
      </div>

      <div class="stats">${stats}</div>

      <div class="coords">
        <span>Lat ${latitude}</span>
        <span>Lon ${longitude}</span>
        <span>${escaparHTML(timezone ?? "")}</span>
      </div>
    </section>
  `;
}
