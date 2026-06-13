import { Injectable } from '@angular/core';
import { AuthService } from './auth';

export interface CartItem {
  _id: string;
  productId: {
    _id: string;
    title: string;
    description: string;
    price: number;
    rating: number;
    stock: number;
    category: string;
    thumbnail: string;
  };
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {

  private apiUrl = 'http://localhost:3000/api/cart';

  constructor(private auth: AuthService) {}

  private getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.auth.getToken()}`
    };
  }

  // GET all cart items
  getCart(): Promise<CartItem[]> {
    return fetch(this.apiUrl, {
      headers: this.getHeaders()
    }).then(res => res.json());
  }

  // POST add product to cart
  addToCart(productId: string): Promise<CartItem> {
    return fetch(this.apiUrl, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ productId })
    }).then(res => res.json());
  }

  // PUT update quantity
  updateQuantity(cartItemId: string, quantity: number): Promise<CartItem> {
    return fetch(`${this.apiUrl}/${cartItemId}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ quantity })
    }).then(res => res.json());
  }

  // DELETE remove from cart
  removeFromCart(cartItemId: string): Promise<any> {
    return fetch(`${this.apiUrl}/${cartItemId}`, {
      method: 'DELETE',
      headers: this.getHeaders()
    }).then(res => res.json());
  }
}