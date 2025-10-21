import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PortfolioStoreService } from '../../core/store/portfolio-store.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-investment-form',
  templateUrl: './investment-form.component.html',
  styleUrl: './investment-form.component.scss',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ]
})
export class InvestmentFormComponent {
  reviewVisible = false;

  constructor(private fb: FormBuilder, private store: PortfolioStoreService , private router : Router) {
    this.form = this.fb.group({
      assetType: ['STOCK', Validators.required],
      name: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      purchasePrice: [0, [Validators.required, Validators.min(0.01)]],
      purchaseDate: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  form: any; 
 
  onSubmit() {
    if (this.form.valid) this.reviewVisible = true;
    else this.form.markAllAsTouched();
    
  }
confirm() {
    const { assetType, name, quantity, purchasePrice, purchaseDate } = this.form.value;
    this.store.add({ assetType, name, quantity, purchasePrice, purchaseDate });
    this.form.reset({ assetType: 'STOCK', name: '', quantity: 1, purchasePrice: 0, purchaseDate: new Date().toISOString().split('T')[0] });
    this.reviewVisible = false;
    this.router.navigate(['/dashboard']);
   
  }
cancel() { this.reviewVisible = false; }
}
