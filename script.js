const inputCidade = document.getElementById("cidade");
const botaoBuscar = document.getElementById("buscar");
const resultado = document.getElementById("resultado");
const listaFavoritas = document.getElementById("lista-favoritas");

const CHAVE_FAVORITAS = "cidadesFavoritas";

const CAMADAS_MAPA = [
  ["wind", "Vento"],
  ["rain", "Chuva"],
  ["temp", "Temperatura"],
  ["clouds", "Nuvens"],
  ["pressure", "Pressão"],
];

let favoritas = lerFavoritas();
let cidadeAtual = null;
let camadaAtual = "wind";

async function buscarClima() {
  const nomeCidade = inputCidade.value.trim();

  if (!nomeCidade) {
    mostrarAviso("🔎", "Digite o nome de uma cidade.");
    return;
  }

  mostrarCarregando();
  botaoBuscar.disabled = true;

  try {
    const urlGeocoding =
      `https://geocoding-api.open-meteo.com/v1/search` +
      `?name=${encodeURIComponent(nomeCidade)}` +
      `&count=10&language=pt&format=json`;

    const respostaCidade = await fetch(urlGeocoding);
    if (!respostaCidade.ok) {
      throw new Error("Erro ao pesquisar a cidade.");
    }

    const dadosCidade = await respostaCidade.json();

    if (!dadosCidade.results || dadosCidade.results.length === 0) {
      mostrarAviso("🤷", "Nenhuma cidade encontrada.", "Confira o nome e tente de novo.");
      return;
    }

    await carregarClima(dadosCidade.results[0]);
  } catch (erro) {
    mostrarErro(erro);
  } finally {
    botaoBuscar.disabled = false;
  }
}

async function carregarClima(cidade) {
  const { name, admin1, country, latitude, longitude, timezone } = cidade;

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error("Coordenadas inválidas.");
  }

  const urlClima =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
    `&forecast_days=5` +
    `&timezone=auto`;

  const respostaClima = await fetch(urlClima);
  if (!respostaClima.ok) {
    throw new Error("Erro ao consultar o clima.");
  }

  const clima = await respostaClima.json();
  const atual = clima.current;
  const previsao = clima.daily;

  cidadeAtual = {
    id: idDaCidade(cidade),
    name,
    admin1,
    country,
    latitude,
    longitude,
    timezone,
  };

  const [emoji, descricao] = descreverClima(atual.weather_code);
  const fx = fundoDoClima(atual.weather_code);
  const localTexto = [admin1, country].filter(Boolean).join(", ");
  const chuvaHoje = previsao.precipitation_probability_max[0];

  const stats = [
    ["Sensação", `${arredondar(atual.apparent_temperature)}°C`],
    ["Umidade", `${atual.relative_humidity_2m ?? "–"}%`],
    ["Vento", `${atual.wind_speed_10m ?? "–"} km/h`],
    ["Chuva hoje", chuvaHoje != null ? `${chuvaHoje}%` : "–"],
  ].map(([rotulo, valor]) => `
    <div class="stat">
      <span class="stat-rotulo">${rotulo}</span>
      <strong>${escaparHTML(valor)}</strong>
    </div>`).join("");

  const dias = previsao.time.map((data, i) => {
    const prob = previsao.precipitation_probability_max[i] ?? 0;
    const [emojiDia] = descreverClima(previsao.weather_code[i]);
    const nome = i === 0
      ? "Hoje"
      : new Date(`${data}T12:00:00`).toLocaleDateString("pt-BR", { weekday: "long" });
    const [, mes, dia] = data.split("-");

    return `
      <div class="dia ${i === 0 ? "hoje" : ""}">
        <span class="dia-nome">${nome}</span>
        <span class="dia-data">${dia}/${mes}</span>
        <span class="dia-emoji">${emojiDia}</span>
        <div class="dia-temps">
          <strong>${arredondar(previsao.temperature_2m_max[i])}°</strong>
          <span>${arredondar(previsao.temperature_2m_min[i])}°</span>
        </div>
        <div class="barra"><i style="width:${prob}%"></i></div>
        <small>💧 ${prob}% de chuva</small>
      </div>`;
  }).join("");

  const favorita = ehFavorita(cidadeAtual.id);

  resultado.innerHTML = `
    <section class="cartao agora ${fx.classe}">
      ${fx.html}
      <div class="agora-topo">
        <div>
          <h2>${escaparHTML(name)}</h2>
          <p class="local">${escaparHTML(localTexto)}</p>
        </div>
        <button type="button" id="favoritar" class="${favorita ? "favoritada" : ""}">${textoBotaoFavorito(favorita)}</button>
      </div>

      <div class="agora-corpo">
        <span class="agora-emoji">${emoji}</span>
        <span class="agora-graus">${arredondar(atual.temperature_2m)}°</span>
        <div class="agora-cond">
          <strong>${descricao}</strong>
          <span>Máx ${arredondar(previsao.temperature_2m_max[0])}° · Mín ${arredondar(previsao.temperature_2m_min[0])}°</span>
        </div>
      </div>

      <div class="stats">${stats}</div>

      <div class="coords">
        <span>Lat ${latitude}</span>
        <span>Lon ${longitude}</span>
        <span>${escaparHTML(timezone ?? "")}</span>
      </div>
    </section>

    <section class="cartao">
      <h3>Próximos 5 dias</h3>
      <div class="previsao">${dias}</div>
    </section>

    <section class="cartao">
      <h3>Mapas</h3>
      ${htmlMapa(latitude, longitude)}
    </section>
  `;

  document.getElementById("favoritar").addEventListener("click", alternarFavorita);
  ligarAbasMapa(latitude, longitude);
}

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

function htmlMapa(latitude, longitude) {
  const abas = CAMADAS_MAPA.map(([valor, nome]) => `
    <button type="button" data-camada="${valor}" class="${valor === camadaAtual ? "ativa" : ""}">${nome}</button>
  `).join("");

  return `
    <div class="abas-mapa">${abas}</div>
    <iframe id="mapa" title="Mapa do tempo" loading="lazy"
      src="${urlMapa(latitude, longitude, camadaAtual)}"></iframe>
    <p class="credito-mapa">Mapas: <a href="https://www.windy.com" target="_blank" rel="noopener">Windy.com</a></p>
  `;
}

function ligarAbasMapa(latitude, longitude) {
  const abas = document.querySelector(".abas-mapa");

  abas.addEventListener("click", evento => {
    const botao = evento.target.closest("button");
    if (!botao) return;

    camadaAtual = botao.dataset.camada;

    abas.querySelectorAll("button").forEach(b => {
      b.classList.toggle("ativa", b === botao);
    });

    document.getElementById("mapa").src = urlMapa(latitude, longitude, camadaAtual);
  });
}

function mostrarAviso(emoji, texto, detalhe = "", erro = false) {
  resultado.innerHTML = `
    <div class="cartao aviso ${erro ? "erro" : ""}">
      <span class="aviso-emoji">${emoji}</span>
      <div>
        <p>${escaparHTML(texto)}</p>
        ${detalhe ? `<p class="detalhe">${escaparHTML(detalhe)}</p>` : ""}
      </div>
    </div>`;
}

function mostrarCarregando() {
  resultado.innerHTML = `
    <div class="cartao aviso">
      <div class="spinner"></div>
      <p>Buscando informações...</p>
    </div>`;
}

function mostrarErro(erro) {
  console.error(erro);
  mostrarAviso("⚠️", "Não foi possível consultar o clima.", erro.message, true);
}

function idDaCidade(cidade) {
  return String(cidade.id ?? `${cidade.latitude},${cidade.longitude}`);
}

function lerFavoritas() {
  try {
    const salvas = JSON.parse(localStorage.getItem(CHAVE_FAVORITAS));
    return Array.isArray(salvas) ? salvas : [];
  } catch (erro) {
    return [];
  }
}

function salvarFavoritas() {
  try {
    localStorage.setItem(CHAVE_FAVORITAS, JSON.stringify(favoritas));
  } catch (erro) {
    console.error("Não foi possível salvar as favoritas.", erro);
  }
}

function ehFavorita(id) {
  return favoritas.some(cidade => cidade.id === id);
}

function textoBotaoFavorito(favorita) {
  return favorita ? "★ Remover dos favoritos" : "☆ Favoritar";
}

function atualizarBotaoFavorito() {
  const botao = document.getElementById("favoritar");
  if (!botao || !cidadeAtual) return;

  const favorita = ehFavorita(cidadeAtual.id);
  botao.textContent = textoBotaoFavorito(favorita);
  botao.classList.toggle("favoritada", favorita);
}

function alternarFavorita() {
  if (!cidadeAtual) return;

  if (ehFavorita(cidadeAtual.id)) {
    removerFavorita(cidadeAtual.id);
    return;
  }

  favoritas.push(cidadeAtual);
  salvarFavoritas();
  mostrarFavoritas();
  atualizarBotaoFavorito();
}

function removerFavorita(id) {
  favoritas = favoritas.filter(cidade => cidade.id !== id);
  salvarFavoritas();
  mostrarFavoritas();
  atualizarBotaoFavorito();
}

async function abrirFavorita(id) {
  const cidade = favoritas.find(c => c.id === id);
  if (!cidade) return;

  inputCidade.value = cidade.name;
  mostrarCarregando();
  botaoBuscar.disabled = true;

  try {
    await carregarClima(cidade);
  } catch (erro) {
    mostrarErro(erro);
  } finally {
    botaoBuscar.disabled = false;
  }
}

function mostrarFavoritas() {
  if (favoritas.length === 0) {
    listaFavoritas.innerHTML = '<li class="vazia">Nenhuma cidade favorita ainda.</li>';
    return;
  }

  listaFavoritas.innerHTML = favoritas.map(cidade => {
    const id = escaparHTML(cidade.id);
    const nome = escaparHTML(cidade.name);
    const regiao = cidade.admin1 ? ` - ${escaparHTML(cidade.admin1)}` : "";

    return `
      <li class="favorita">
        <button type="button" class="abrir" data-id="${id}">${nome}${regiao}</button>
        <button type="button" class="remover" data-id="${id}" aria-label="Remover ${nome} dos favoritos">×</button>
      </li>
    `;
  }).join("");
}

function descreverClima(codigo) {
  if (codigo === 0) return ["☀️", "Céu limpo"];
  if (codigo === 1) return ["🌤️", "Quase limpo"];
  if (codigo === 2) return ["⛅", "Parcialmente nublado"];
  if (codigo === 3) return ["☁️", "Nublado"];
  if (codigo === 45 || codigo === 48) return ["🌫️", "Neblina"];
  if (codigo >= 51 && codigo <= 57) return ["🌦️", "Garoa"];
  if (codigo >= 61 && codigo <= 67) return ["🌧️", "Chuva"];
  if (codigo >= 71 && codigo <= 77) return ["❄️", "Neve"];
  if (codigo >= 80 && codigo <= 82) return ["🌦️", "Pancadas de chuva"];
  if (codigo === 85 || codigo === 86) return ["❄️", "Pancadas de neve"];
  if (codigo >= 95) return ["⛈️", "Tempestade"];
  return ["🌡️", "Condição desconhecida"];
}

function fundoDoClima(codigo) {
  const sol = '<i class="fx-sol"><i class="raios"></i><i class="disco"></i></i>';
  const nuvens = '<i class="fx-nuvem n1"></i><i class="fx-nuvem n2"></i><i class="fx-nuvem n3"></i>';

  const particulas = (classe, quantidade) =>
    Array.from({ length: quantidade }, () => {
      const esquerda = (Math.random() * 100).toFixed(1);
      const atraso = (-Math.random() * 3).toFixed(2);
      const duracao = classe === "fx-gota"
        ? (0.6 + Math.random() * 0.5).toFixed(2)
        : (4 + Math.random() * 4).toFixed(2);
      return `<i class="${classe}" style="left:${esquerda}%;animation-delay:${atraso}s;animation-duration:${duracao}s"></i>`;
    }).join("");

  let classe = "tempo-sol";
  let conteudo = sol;

  if (codigo === 2) {
    classe = "tempo-parcial";
    conteudo = sol + nuvens;
  } else if (codigo === 3 || codigo === 45 || codigo === 48) {
    classe = "tempo-nublado";
    conteudo = nuvens;
  } else if ((codigo >= 51 && codigo <= 67) || (codigo >= 80 && codigo <= 82)) {
    classe = "tempo-chuva";
    conteudo = nuvens + particulas("fx-gota", 40);
  } else if ((codigo >= 71 && codigo <= 77) || codigo === 85 || codigo === 86) {
    classe = "tempo-neve";
    conteudo = nuvens + particulas("fx-floco", 30);
  } else if (codigo >= 95) {
    classe = "tempo-chuva";
    conteudo = nuvens + particulas("fx-gota", 60);
  }

  return { classe, html: `<div class="fx" aria-hidden="true">${conteudo}</div>` };
}

function arredondar(valor) {
  return Number.isFinite(valor) ? Math.round(valor) : "–";
}

function escaparHTML(valor) {
  return String(valor).replace(/[&<>"']/g, caractere => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[caractere]);
}

botaoBuscar.addEventListener("click", buscarClima);

inputCidade.addEventListener("keydown", evento => {
  if (evento.key === "Enter") buscarClima();
});

listaFavoritas.addEventListener("click", evento => {
  const botao = evento.target.closest("button");
  if (!botao) return;

  const id = botao.dataset.id;

  if (botao.classList.contains("abrir")) {
    abrirFavorita(id);
  } else if (botao.classList.contains("remover")) {
    removerFavorita(id);
  }
});

mostrarFavoritas();