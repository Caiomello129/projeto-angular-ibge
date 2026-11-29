const base = 'https://servicodados.ibge.gov.br/api/v1/localidades';
const testes = [
  ['estados', d => Array.isArray(d) && d.some(e => e.sigla === 'PE')],
  ['estados/PE/municipios', d => Array.isArray(d) && d.some(m => m.id === 2611606)],
  ['municipios/2611606', d => d?.id === 2611606 && d?.nome === 'Recife']
];
for (const [rota, validar] of testes) {
  try {
    const resposta = await fetch(`${base}/${rota}`, { signal: AbortSignal.timeout(15000) });
    if (!resposta.ok || !validar(await resposta.json())) throw new Error(`Resposta inesperada: HTTP ${resposta.status}`);
    console.log(`OK: GET /${rota}`);
  } catch (erro) { console.error(`ERRO: GET /${rota}: ${erro.message}`); process.exitCode = 1; }
}
