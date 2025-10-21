import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
const DB = {
  investments: [
    { id: '1', assetType: 'STOCK', name: 'ABC Corp', quantity: 10, purchasePrice: 100, purchaseDate: '2025-01-10T00:00:00Z' }
  ]
};
@Injectable()
export class MockHttpInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    
    if (req.url.endsWith('/api/investments') && req.method === 'GET') {
      return of(new HttpResponse({ status: 200, body: DB.investments })).pipe(delay(300));
    }
if (req.url.endsWith('/api/investments') && req.method === 'POST') {
      const body = req.body;
      const newItem = { id: String(Date.now()), ...body };
      DB.investments.push(newItem);
      return of(new HttpResponse({ status: 201, body: newItem })).pipe(delay(300));
    }
return next.handle(req);
  }
}
