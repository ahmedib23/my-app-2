import { Injectable } from '@angular/core';
import { products } from './products-data';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    getProducts() {
        return products;
    }
}
