# Testes antes da apresentação

## Terminal

1. `node -v` e `npm -v`: confirme que estão instalados.
2. `npm install`: deve instalar sem erro. Se falhar, copie a primeira mensagem de erro completa.
3. `npm run build`: verifica compilação TypeScript e templates Angular, além da geração do build.
4. `npm run test:api`: deve imprimir três mensagens OK. Valida os endpoints com dados reais e não usa mocks.
5. `npm start`: abra http://localhost:4200 no navegador.

## Navegador

| Teste | Resultado esperado |
| --- | --- |
| Abrir o início e usar os links | Quatro páginas acessíveis, menu ativo correto |
| Abrir Municípios | Lista de estados e municípios de PE aparece |
| Trocar para Paraíba | Municípios da Paraíba são exibidos |
| Pesquisar Recife em PE | Lista filtrada, aceita letras maiúsculas e acentos |
| Pesquisar texto inexistente | Mensagem de nenhum resultado (@if) |
| Passar mouse sobre linha | Fundo verde claro (appDestaque) |
| Clicar Salvar | Botão muda para Salvo (appSelecionado) |
| Abrir Favoritos | Município, UF, código formatado e data de inclusão |
| Recarregar a página | Favorito continua salvo |
| Remover favorito | Linha desaparece e lista vazia se não houver mais nenhum |
| Abrir Detalhes | Recife é consultado inicialmente |
| Consultar 3550308 | São Paulo aparece, se API disponível |
| Consultar 261160-6 | Recife é encontrado novamente |
| Digitar 123 e consultar | Mensagem de código inválido |
| Desligar rede e recarregar Municípios | Mensagem de erro após falha/timeout, com botão de tentar novamente |
| Restaurar rede e tentar novamente | Dados carregam |
| Reduzir janela para largura de celular | Menu no topo, layout ajustado, tabelas com rolagem horizontal |

## Conferir requisições

Abra F12 > Network (Rede), filtre por `localidades` e recarregue Municípios. Devem aparecer GET `/estados` e GET `/estados/PE/municipios`. Abra Detalhes para verificar GET `/municipios/2611606`. Confira status 200 e resposta JSON. Não há token.

## Situação da validação

O ambiente de preparação não resolveu os domínios do npm e IBGE. Não foi possível instalar as dependências, executar o Angular, verificar CORS no navegador ou testar os três endpoints ao vivo. Não trate esses testes como aprovados até rodar localmente. A verificação offline de sintaxe e lógica isolada está em `VALIDACAO.txt`.
