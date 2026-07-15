import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductService } from './product-service';
import { ProductI } from './product-i';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
  products: ProductI[] = []
  constructor(private prodService: ProductService) {
    this.products = this.prodService.getProducts();
  }
}
