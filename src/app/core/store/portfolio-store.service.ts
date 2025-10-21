import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Investment, PortfolioService } from '../services/portfolio-service';

@Injectable({ providedIn: 'root' })
export class PortfolioStoreService {

  private _investments$ = new BehaviorSubject<Investment[]>([]);
  public investments$ = this._investments$.asObservable();

  constructor(private api: PortfolioService) { }

  load() {
    this.api.getInvestments().subscribe(data => this._investments$.next(data));
  }

  add(inv: Omit<Investment, 'id'>) {
    this.api.addInvestment(inv).subscribe(created => {
      this._investments$.next([...this._investments$.value, created]);
    });
  }
}
