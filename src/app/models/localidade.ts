export interface Estado { id: number; sigla: string; nome: string; regiao: { id: number; sigla: string; nome: string }; }
export interface Municipio {
  id: number;
  nome: string;
  microrregiao?: { nome: string; mesorregiao: { nome: string; UF: Estado } } | null;
  'regiao-imediata'?: { nome: string; 'regiao-intermediaria': { nome: string; UF: Estado } } | null;
}
export interface Favorito { id: number; nome: string; uf: string; data: string; }
export function obterEstado(m: Municipio): Estado | undefined {
  return m.microrregiao?.mesorregiao?.UF ?? m['regiao-imediata']?.['regiao-intermediaria']?.UF;
}
