

import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { AutoFocusDirective } from './shared/directives/auto-focus';
import { CurrencyFormatPipe } from './shared/pipes/currency-format-pipe';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true,
  imports: [
    RouterModule,
    HttpClientModule,
    CurrencyFormatPipe,
    AutoFocusDirective
  ]

})
export class AppComponent {}
