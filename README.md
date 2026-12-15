# Stormwatch

O Stormwatch é uma aplicação web de consulta meteorológica que permite pesquisar cidades de diferentes regiões do mundo, acompanhar as condições climáticas atuais e consultar a previsão do tempo para os próximos cinco dias.

O projeto foi desenvolvido durante o curso de Desenvolvimento Front-end do programa Bolsa Futuro Digital, com o objetivo de aplicar na prática conceitos de desenvolvimento web, comunicação assíncrona, integração com APIs externas e organização de código.

## Funcionalidades

- Pesquisa de cidades por nome.
- Seleção de localidades com nomes semelhantes.
- Consulta das condições meteorológicas em tempo real.
- Exibição de temperatura, sensação térmica, umidade e velocidade do vento.
- Previsão meteorológica para os próximos cinco dias.
- Probabilidade de precipitação.
- Gerenciamento de cidades favoritas.
- Persistência de dados utilizando localStorage.
- Mapas meteorológicos interativos.
- Animações de acordo com as condições climáticas.
- Interface responsiva.
- Modo claro e escuro conforme as preferências do sistema.
- Tratamento de erros e estados de carregamento.

## Tecnologias utilizadas

| Tecnologia | Aplicação no projeto |
|---|---|
| HTML5 | Estrutura e organização da interface. |
| CSS3 | Estilização, responsividade e animações. |
| JavaScript (Vanilla JS) | Lógica, interatividade e manipulação do DOM. |
| Fetch API | Comunicação com serviços externos. |
| ES Modules | Modularização e separação de responsabilidades. |
| LocalStorage | Armazenamento e persistência dos favoritos. |
| Open-Meteo API | Geocodificação e informações meteorológicas. |
| Windy | Integração de mapas meteorológicos. |
| Git e GitHub | Controle de versão e gerenciamento do desenvolvimento. |

## Arquitetura do projeto

O projeto utiliza uma arquitetura modular, organizada de acordo com a responsabilidade de cada arquivo. Essa abordagem facilita a manutenção, a leitura do código e a implementação de novas funcionalidades.

```text
Stormwatch/
├── js/
│   ├── components/
│   │   ├── clima.js
│   │   ├── previsao.js
│   │   ├── mapa.js
│   │   └── feedback.js
│   │
│   ├── services/
│   │   ├── api.js
│   │   └── storage.js
│   │
│   ├── modules/
│   │   ├── busca.js
│   │   ├── favoritas.js
│   │   └── animacoes.js
│   │
│   ├── utils/
│   │   ├── formatacao.js
│   │   └── codigosClima.js
│   │
│   └── main.js
│
├── index.html
├── style.css
└── README.md
```

- **Components:** construção e atualização dos elementos da interface.
- **Services:** comunicação com APIs externas e armazenamento local.
- **Modules:** gerenciamento das funcionalidades e regras da aplicação.
- **Utils:** funções auxiliares, validação e formatação de dados.
- **Main:** inicialização e integração dos módulos.

## Funcionamento da aplicação

A consulta meteorológica é realizada em duas etapas.

Primeiramente, a aplicação utiliza a API de geocodificação da Open-Meteo para localizar as cidades correspondentes ao nome pesquisado.

Após a seleção da localidade pelo usuário, suas coordenadas geográficas são utilizadas em uma segunda requisição para obter as condições meteorológicas atuais e a previsão dos próximos dias.

As requisições são realizadas utilizando Fetch API e async/await, com tratamento de erros, validação das respostas e atualização dinâmica da interface.

As cidades favoritas são armazenadas diretamente no navegador, permitindo que o usuário acesse suas localidades preferidas mesmo após atualizar ou fechar a página.

## Evolução do projeto

Inicialmente, o projeto foi desenvolvido com uma estrutura mais simples, concentrando as funcionalidades em um único arquivo JavaScript.

Com o avanço dos meus conhecimentos e uma maior confiança no desenvolvimento, decidi revisitar a implementação inicial e realizar uma refatoração da arquitetura.

A reorganização permitiu separar responsabilidades, reduzir o acoplamento entre funcionalidades e tornar o código mais compreensível e preparado para futuras alterações.

Também foram realizadas melhorias na interface, no tratamento de erros e na experiência do usuário, mantendo a proposta original da aplicação.

## Uso de inteligência artificial no desenvolvimento

Durante o desenvolvimento, utilizei ferramentas de inteligência artificial como apoio técnico e recurso de produtividade, principalmente na análise de soluções, refatoração de código, identificação de melhorias e organização da arquitetura.

A utilização dessas ferramentas permitiu otimizar o tempo de desenvolvimento, explorar diferentes abordagens e direcionar mais atenção à compreensão da lógica, à integração das funcionalidades e à qualidade da aplicação.

Considero a inteligência artificial uma ferramenta complementar ao desenvolvimento de software. Seu uso faz parte de um processo que envolve aprendizado contínuo, análise crítica e tomada de decisões técnicas, buscando equilibrar produtividade e qualidade de código.

## Como executar o projeto

Clone o repositório:

```bash
git clone https://github.com/GabrielSilva210/Stormwatch.git
```

Acesse o diretório:

```bash
cd Stormwatch
```

Abra o projeto no Visual Studio Code:

```bash
code .
```

Execute o arquivo `index.html` utilizando a extensão Live Server ou outro servidor HTTP local.

O projeto não necessita da instalação de dependências externas, gerenciadores de pacotes ou frameworks.

É necessário possuir conexão com a internet para consultar as APIs meteorológicas e carregar os mapas.

## Possíveis melhorias futuras

- Implementação de previsão meteorológica por hora.
- Histórico de cidades consultadas.
- Comparação das condições climáticas entre localidades.
- Alternância entre Celsius e Fahrenheit.
- Atualização automática das informações meteorológicas.
- Consulta meteorológica utilizando a localização do usuário.

## Fontes de dados

- [Open-Meteo](https://open-meteo.com/) — Dados meteorológicos.
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) — Localização de cidades.
- [Windy](https://www.windy.com/) — Mapas meteorológicos.

## Autor

**Gabriel Silva**

Estudante de Tecnologia em Sistemas para Internet no IFSul, dedicado ao desenvolvimento de software e ao aprendizado contínuo de novas tecnologias.

[GitHub](https://github.com/GabrielSilva210)
