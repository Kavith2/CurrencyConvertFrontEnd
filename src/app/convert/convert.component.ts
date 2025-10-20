import { Component, OnInit } from '@angular/core';
import { CurrencyService } from '../services/currency.service';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-convert',
  imports: [FormsModule, DecimalPipe, NgFor, NgIf],
  templateUrl: './convert.component.html',
  styleUrl: './convert.component.css'
})
export class ConvertComponent implements OnInit {
  amount = 1;
  fromCurrency = 'USD';
  toCurrency = 'LKR';
  result?: number;
  symbols: string[] = [];

  constructor(
    private currencyService: CurrencyService
  ) {}

  ngOnInit(): void {
    this.loadSymbols();
  }

  loadSymbols() {
    this.currencyService.getSymbols().subscribe({
      next: (data) => {
        this.symbols = Object.keys(data.symbols);
      },
      error: (err) => {
        console.error(err);
        alert('Failed to load currency list');
      }
    });
  }

  convert() {
    if (this.amount <= 0) {
      alert('Enter a valid amount');
      return
    }

    this.currencyService.convertCurrency(this.fromCurrency, this.toCurrency, this.amount).subscribe({
      next: (data) => this.result = data.result,
      error: (err) => {
        console.error(err)
        alert("Convertion failed");
      }
    })
  }

}
