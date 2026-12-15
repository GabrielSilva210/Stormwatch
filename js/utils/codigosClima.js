export function descreverClima(codigo) {
  if (!Number.isFinite(codigo)) {
    return ["🌡️", "Condição não disponível"];
  }

  const codigos = {
    0: ["☀️", "Céu limpo"],
    1: ["🌤️", "Quase limpo"],
    2: ["⛅", "Parcialmente nublado"],
    3: ["☁️", "Nublado"],

    45: ["🌫️", "Neblina"],
    48: ["🌫️", "Neblina congelante"],

    51: ["🌦️", "Garoa leve"],
    53: ["🌦️", "Garoa moderada"],
    55: ["🌦️", "Garoa intensa"],
    56: ["🌦️", "Garoa congelante leve"],
    57: ["🌦️", "Garoa congelante intensa"],

    61: ["🌧️", "Chuva leve"],
    63: ["🌧️", "Chuva moderada"],
    65: ["🌧️", "Chuva intensa"],
    66: ["🌧️", "Chuva congelante leve"],
    67: ["🌧️", "Chuva congelante intensa"],

    71: ["❄️", "Neve leve"],
    73: ["❄️", "Neve moderada"],
    75: ["❄️", "Neve intensa"],
    77: ["❄️", "Grãos de neve"],

    80: ["🌦️", "Pancadas de chuva leves"],
    81: ["🌦️", "Pancadas de chuva moderadas"],
    82: ["🌧️", "Pancadas de chuva intensas"],

    85: ["❄️", "Pancadas de neve leves"],
    86: ["❄️", "Pancadas de neve intensas"],

    95: ["⛈️", "Tempestade"],
    96: ["⛈️", "Tempestade com granizo leve"],
    99: ["⛈️", "Tempestade com granizo intenso"]
  };

  return codigos[codigo] ??
    ["🌡️", "Condição desconhecida"];
}
