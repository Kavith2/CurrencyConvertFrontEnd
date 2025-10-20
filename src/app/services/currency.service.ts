import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {

  private apiUrl = "https://localhost:7068/api/currency"
  constructor(
    private http : HttpClient
  ) { }


    getSymbols(): Observable<any> {
    return this.http.get(`${this.apiUrl}/symbols`);
  }

  convertCurrency(fromCurrency :string, toCurrency:string, amount:number){
    return this.http.get<any>(`${this.apiUrl}/convert?from=${fromCurrency}&to=${toCurrency}&amount=${amount}`);
  }

}
