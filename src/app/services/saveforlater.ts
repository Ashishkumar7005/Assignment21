import { Injectable } from '@angular/core';
import { AuthService } from './auth';

export interface SavedItem {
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
}

@Injectable({ providedIn: 'root' })
export class SaveforlaterService {

  private apiUrl = 'http://localhost:3000/api/saveforlater';

  constructor(private auth: AuthService) {}

  private getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.auth.getToken()}`
    };
  }

  // GET all saved items
  getSavedItems(): Promise<SavedItem[]> {
    return fetch(this.apiUrl, {
      headers: this.getHeaders()
    }).then(res => res.json());
  }

  // POST save product for later
  saveForLater(productId: string): Promise<SavedItem> {
    return fetch(this.apiUrl, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ productId })
    }).then(res => res.json());
  }

  // DELETE remove saved item
  removeSavedItem(savedItemId: string): Promise<any> {
    return fetch(`${this.apiUrl}/${savedItemId}`, {
      method: 'DELETE',
      headers: this.getHeaders()
    }).then(res => res.json());
  }
}