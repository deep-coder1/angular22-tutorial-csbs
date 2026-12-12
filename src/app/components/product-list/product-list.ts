import { Component, signal } from '@angular/core';
import { Products } from '../../services/products';
import { ProductDataType } from '../../services/productDataType';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  productData = signal<ProductDataType[] | undefined>(undefined)
  constructor(private products: Products) {}

  ngOnInit() {
    this.products.getProducts().subscribe((data) => {
      console.log('Products:', data);
      this.productData.set(data.products)
    });
  }
}
