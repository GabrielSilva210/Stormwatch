import { cidadeValida } from "../utils/formatacao.js";

export async function pesquisarCidades(nomeCidade) {
  const url =
    `https://geocoding-api.open-meteo.com/v1/search` +
    `?name=${encodeURIComponent(nomeCidade)}` +
    `&count=10&language=pt&format=json`;

  const resposta = await fetch(url);

  if (!resposta.ok) {
    throw new Error("Erro ao pesquisar a cidade.");
  }

  const dados = await resposta.json();

  if (
    !dados ||
    typeof dados !== "object" ||
    Array.isArray(dados) ||
    (dados.results != null && !Array.isArray(dados.results))
  ) {
    throw new Error("Resposta de localização inválida.");
  }

  return (dados.results ?? []).filter(cidadeValida);
}

export async function consultarClima(cidade) {
  if (!cidadeValida(cidade)) {
    throw new Error("Localidade inválida.");
  }

  const { latitude, longitude } = cidade;

  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
    `&forecast_days=5` +
    `&timezone=auto`;

  const resposta = await fetch(url);

  if (!resposta.ok) {
    throw new Error("Erro ao consultar o clima.");
  }

  const clima = await resposta.json();

  if (
    !clima?.current ||
    typeof clima.current !== "object" ||
    Array.isArray(clima.current) ||
    !Array.isArray(clima?.daily?.time) ||
    clima.daily.time.length < 5 ||
    !clima.daily.time.slice(0, 5).every(
      data => typeof data === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(data)
    )
  ) {
    throw new Error("Resposta meteorológica inválida.");
  }

  return clima;
}
