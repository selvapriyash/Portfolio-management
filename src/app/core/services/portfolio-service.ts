import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Investment {
  id: string;
  assetType: 'STOCK' | 'BOND' | 'MUTUAL_FUND' | 'CRYPTO' | 'CASH';
  name: string;
  quantity: number;
  purchasePrice: number;
  purchaseDate: string; 
}

@Injectable({ providedIn: 'root' })
export class PortfolioService {

  private investments: Investment[] = [
    { id: '1', assetType: 'STOCK', name: 'AAPL', quantity: 10, purchasePrice: 150, purchaseDate: '2025-01-01' },
    { id: '2', assetType: 'BOND', name: 'US Treasury', quantity: 5, purchasePrice: 100, purchaseDate: '2025-02-15' }
  ];

  getInvestments(): Observable<Investment[]> {
    return of(this.investments);
  }

  addInvestment(inv: Omit<Investment, 'id'>): Observable<Investment> {
    const created: Investment = { ...inv, id: (Math.random() * 10000).toFixed(0) };
    this.investments.push(created);
    return of(created);
  }
}
