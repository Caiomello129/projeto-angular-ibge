import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout } from 'rxjs';
import { Estado, Municipio } from '../models/localidade';
@Injectable({ providedIn: 'root' })
export class LocalidadesService {
  private readonly url = 'https://servicodados.ibge.gov.br/api/v1/localidades';
  constructor(private http: HttpClient) {}
  getEstados(): Observable<Estado[]> {
    return this.http.get<Estado[]>(`${this.url}/estados`).pipe(timeout(15000));
  }
  getMunicipios(uf: string): Observable<Municipio[]> {
    return this.http.get<Municipio[]>(`${this.url}/estados/${uf}/municipios`).pipe(timeout(15000));
  }
  getMunicipio(id: number): Observable<Municipio> {
    return this.http.get<Municipio>(`${this.url}/municipios/${id}`).pipe(timeout(15000));
  }
}
