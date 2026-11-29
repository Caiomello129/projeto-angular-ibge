# Brasil Local

Aplicação de consulta aos municípios brasileiros usando Ionic 8, Angular 18 Standalone e a API de Localidades do IBGE. Projeto de Mobile — Grupo 5.

## Executar no Windows

Instale o Node.js 22 LTS (22.0 ou superior) caso não tenha uma versão compatível. Abra o terminal na pasta que contém `package.json`.

```powershell
node -v
npm -v
npm install
npm run build
npm run test:api
npm start
```

Abra http://localhost:4200 no navegador. O terminal fica aberto enquanto o servidor estiver rodando. Para parar, pressione Ctrl+C. Se `npm.ps1` estiver bloqueado pelo PowerShell, use `npm.cmd` no lugar de `npm` ou abra o Prompt de Comando.

A aplicação exige internet para consultar o IBGE. Os favoritos são armazenados no localStorage do navegador. Não precisa de conta, token, banco de dados, Android Studio ou Ionic CLI global.

## Estrutura

- `src/app/pages`: Home, Municípios, Detalhes e Favoritos.
- `src/app/services`: comunicação HTTP e persistência local.
- `src/app/pipes`: formatação de código e nome com UF.
- `src/app/directives`: destaque da linha e estado visual do favorito.
- `src/app/models`: interfaces TypeScript.
- `src/app/app.config.ts`: configuração standalone, roteamento, Ionic e HttpClient.
- `src/styles.css`: estilo responsivo.

## Requisitos

| Requisito | Implementação |
| --- | --- |
| Quatro páginas | Home, Municípios, Detalhes, Favoritos |
| Três GETs | getEstados, getMunicipios, getMunicipio |
| Pipes personalizados | codigoIbge, nomeUf |
| Pipes nativos | uppercase, date, async |
| Dois services | LocalidadesService, FavoritosService |
| Duas diretivas próprias | appDestaque, appSelecionado |
| Controle de fluxo | @if, @for |
| Ionic + Angular standalone | bootstrapApplication, provideIonicAngular, imports standalone |

O ponto extra não foi implementado por decisão do grupo: as quatro rotas são fixas, e a tela de detalhes consulta o código digitado nela mesma.

## Referências

- API: https://servicodados.ibge.gov.br/api/docs/localidades
- Catálogo oficial: https://www.gov.br/conecta/catalogo/apis/registro-referencia-municipios
- HttpClient (referência indicada pelo professor): https://www.itsolutionstuff.com/post/angular-18-httpclient-http-services-tutorialexample.html
- Pipes Angular 18: https://v18.angular.dev/guide/templates/pipes/
- Diretivas: https://www.digitalocean.com/community/tutorials/angular-building-custom-directives-angular (o artigo não foi recuperado integralmente durante a preparação)
- Ionic: https://ionicframework.com/docs/components (acesso à documentação Ionic bloqueado neste ambiente)

## Entrega

Após testar no laboratório, publique a pasta em um repositório GitHub de um integrante. O `.gitignore` exclui dependências e arquivos gerados. Inclua o `package-lock.json` que for criado pelo npm. Para o Teams, compacte o código-fonte, incluindo esse lockfile, sem `node_modules`, `.angular` ou `dist`. Apenas um integrante envia.

Consulte `TESTES.md` e `APRESENTACAO.md` antes da entrega.
