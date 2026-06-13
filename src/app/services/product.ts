import { Injectable } from '@angular/core';
import { AuthService } from './auth';

export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  category: string;
  thumbnail: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {

  private apiUrl = 'http://localhost:3000/api/products';

  constructor(private auth: AuthService) {}

  private getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.auth.getToken()}`
    };
  }

  // GET all products
  getProducts(): Promise<Product[]> {
    return fetch(this.apiUrl)
      .then(res => res.json());
  }

  // GET single product
  getProduct(id: string): Promise<Product> {
    return fetch(`${this.apiUrl}/${id}`)
      .then(res => res.json());
  }

  // POST create product (admin only)
  createProduct(product: Omit<Product, '_id'>): Promise<Product> {
    return fetch(this.apiUrl, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(product)
    }).then(res => res.json());
  }

  // PUT update product (admin only)
  updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    return fetch(`${this.apiUrl}/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(product)
    }).then(res => res.json());
  }

  // DELETE product (admin only)
  deleteProduct(id: string): Promise<any> {
    return fetch(`${this.apiUrl}/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders()
    }).then(res => res.json());
  }
}