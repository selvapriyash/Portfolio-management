import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { DashboardComponent } from './app/features/dashboard/dashboard.component';
import { InvestmentFormComponent } from './app/features/investment-form/investment-form.component';
import { PortfolioStoreService } from './app/core/store/portfolio-store.service';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, // 👈 default route
      { path: 'dashboard', component: DashboardComponent },
      { path: 'investment', component: InvestmentFormComponent }
    ]),
    provideHttpClient(),
  ]
}).catch(err => console.error(err));
