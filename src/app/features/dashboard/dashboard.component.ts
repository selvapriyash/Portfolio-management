import { Component, OnInit } from '@angular/core';
import { PortfolioStoreService } from '../../core/store/portfolio-store.service';
import { CommonModule } from '@angular/common';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format-pipe';
import { Router } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  standalone: true,
  imports: [CommonModule , CurrencyFormatPipe]
})
export class DashboardComponent implements OnInit {


  investments: any[] = [];
  totalHoldings = 0;
  constructor(private store: PortfolioStoreService ,  private router : Router) {}
  ngOnInit() {
    this.store.investments$.subscribe(inv => {
      this.investments = inv;
      this.totalHoldings = inv.reduce((s, i) => s + (i.quantity * i.purchasePrice), 0);
    });
    this.store.load();
  }
  addInvestment()
  {

    this.router.navigate(['/investment']);
  }
}
