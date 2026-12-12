import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../services/products';
import { ProductDataType } from '../../services/productDataType';

@Component({
  imports: [],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  productData = signal<ProductDataType[] | undefined>(undefined)
  constructor(private route: ActivatedRoute, private products: Products) {}

  ngOnInit() {
    // this.route.paramMap.subscribe((params) => {
    //   const id = params.get('id');
    //   console.log('Product ID:', id);
    // });

    let productId = this.route.snapshot.paramMap.get('id');
    // console.log('Product ID:', productId);
    this.products.getProducts().subscribe((data) => {
      // console.log("Products Data: ", data.products)
      // let product = data.products.find((p) => p.id === Number(productId));
      // console.log('Product Details:', product);

      data.products.filter((item) => {
        // if (item.id === Number(productId)) {
        //   console.log('Product Details:', item);
        // }

        if(item.id.toString() === productId) {
        console.log('Product Details:', item);
        this.productData.set([item])
      }
      });
    });
  }
}
