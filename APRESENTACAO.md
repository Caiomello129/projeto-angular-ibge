# Roteiro de apresentação — Grupo 5

Cada integrante deve explicar o que seu requisito faz, mostrar onde está no código e demonstrar onde aparece na tela. Usem estas notas para estudar e explicar com as próprias palavras.

## Carlos — requisito 1: quatro páginas

- Início: apresenta o aplicativo e dá acesso às outras três páginas.
- Municípios: carrega estados, consulta cidades, pesquisa e salva favoritos.
- Detalhes: consulta o município pelo código IBGE informado na própria tela.
- Favoritos: lista e remove municípios salvos.
- Código: `src/app/app.routes.ts`, `app.component.html` e os quatro diretórios em `pages`.
- Demonstração: navegar pelas quatro páginas; explicar `routerLink`, `RouterOutlet` e `standalone: true`.

## Ruben — requisitos 2 e 3: API e pipes

- API: `LocalidadesService`, três métodos GET, todos usam `HttpClient.get<T>()`. GET solicita dados sem alterar registros da API.
- Mostrar Network do navegador: estados, municípios por estado, município por código.
- Mostrar `src/app/pipes/codigo-ibge.pipe.ts`: transforma 2611606 em 261160-6 para exibição, sem mudar o ID original.
- Mostrar `src/app/pipes/nome-uf.pipe.ts`: concatena nome e UF, por exemplo Recife / PE.
- Pipes nativos: `uppercase` no seletor de estado e `date` na data de inclusão em Favoritos.
- Demonstrar as formatações nas telas. Explicar que o pipe recebe um valor e retorna outro para exibição no template. Os pipes personalizados usam `@Pipe`, `standalone: true` e `PipeTransform`.

## Caio — requisito 4: dois services

- `src/app/services/localidades.service.ts`: centraliza o acesso ao IBGE. `@Injectable({ providedIn: 'root' })` disponibiliza a instância para injeção. O `HttpClient` é fornecido por `provideHttpClient()` em `app.config.ts`.
- Os métodos retornam `Observable`, e as páginas chamam `subscribe` para receber dados ou tratar erros. `timeout(15000)` limita o tempo de espera.
- Mostrar `municipios.page.ts`: injeção pelo construtor, chamada a `getMunicipios` e atribuição da resposta à lista.
- `src/app/services/favoritos.service.ts`: centraliza adicionar, remover, verificar e listar favoritos; usa localStorage e JSON.stringify/JSON.parse para persistir no navegador. Impede duplicatas pelo ID.
- Demonstrar: salvar Recife, abrir Favoritos, recarregar e remover. Explicar por que são dois services: responsabilidades independentes (HTTP e persistência local).
- Não há backend próprio; HttpClient consulta a API pública externa.

## Gildo — requisito 5: diretivas e blocos

- `src/app/directives/destaque.directive.ts`: `@HostListener` detecta mouseenter/mouseleave. `@HostBinding` aplica/remove a classe CSS `linha-destacada`. Demonstrar passando o mouse sobre uma linha.
- `src/app/directives/selecionado.directive.ts`: recebe um booleano via `@Input`; `@HostBinding` altera a classe `marcado` e `aria-pressed` do botão. Demonstrar clicando Salvar e Salvo.
- `municipios.page.html`: `@if` exibe carregamento, erro, lista vazia ou tabela. `@for` percorre os estados e municípios; `track` identifica cada item por ID.
- `favoritos.page.html`: mostrar lista vazia e lista com dados. Não usamos `*ngIf` nem `*ngFor`.
- Os blocos `@if` e `@for` são o controle de fluxo moderno do Angular, conforme a nomenclatura exigida pelo professor.

## Antes de apresentar

O professor exige 5–6 pessoas e todos presentes. A divisão informada só tem quatro nomes: confirmem a autorização ou a composição real do grupo. O ponto extra de parâmetro por rota não foi incluído conforme a decisão informada. Há divergência entre a soma dos requisitos obrigatórios (6) e o total declarado (5), sem alteração dos requisitos.
