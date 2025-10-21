import { provideRouter } from '@angular/router';
import { DashboardComponent } from '../app/features/dashboard/dashboard.component';
import { InvestmentFormComponent } from '../app/features/investment-form/investment-form.component';

provideRouter([
  { path: 'dashboard', component: DashboardComponent },
  { path: 'investment', component: InvestmentFormComponent }
])
