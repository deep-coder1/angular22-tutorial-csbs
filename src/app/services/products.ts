import { HttpClient } from '@angular/common/http';
// import { Injectable, Service } from '@angular/core';
import { Injectable } from '@angular/core';
import { productsAPIResponse } from './productDataType';

// @Service()
@Injectable({
    providedIn: 'root'
})
export class Products {
    constructor(private http: HttpClient) {
    }

    getProducts() {
        // return this.http.get<any>('https://dummyjson.com/products');
        return this.http.get<productsAPIResponse>('https://dummyjson.com/products');
    }
}
