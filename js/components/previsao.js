
import { medida } from "../utils/formatacao.js";

import {
  descreverClima
} from "../utils/codigosClima.js";

export function htmlPrevisao(previsao) {
  const dias = previsao.time.slice(0, 5).map((data, i) => {
    const prob =
      previsao.precipitation_probability_max?.[i];

    const [emoji, descricao] =
      descreverClima(previsao.weather_code?.[i]);

    const nome = i === 0
      ? "Hoje"
      : new Date(`${data}T12:00:00`).toLocaleDateString(
          "pt-BR",
          { weekday: "long" }
        );

    const [, mes, dia] = data.split("-");

    return `
      <div class="dia ${i === 0 ? "hoje" : ""}">
        <span class="dia-nome">${nome}</span>
        <span class="dia-data">${dia}/${mes}</span>
        <span class="dia-emoji">${emoji}</span>
        <span class="dia-descricao">${descricao}</span>

        <div class="dia-temps">
          <strong>
            ${medida(
              previsao.temperature_2m_max?.[i],
              "°C",
              true
            )}
          </strong>

          <span>
            ${medida(
              previsao.temperature_2m_min?.[i],
              "°C",
              true
            )}
          </span>
        </div>

        ${Number.isFinite(prob)
          ? `
            <div class="barra">
              <i style="width:${Math.max(
                0,
                Math.min(100, prob)
              )}%"></i>
            </div>
          `
          : ""}

        <small>
          💧 ${Number.isFinite(prob)
            ? `${prob}% de chuva`
            : "Chuva: não disponível"}
        </small>
      </div>
    `;
  }).join("");

  return `
    <section class="cartao">
      <h3>Próximos 5 dias</h3>

      <div class="previsao">
        ${dias}
      </div>
    </section>
  `;
}
