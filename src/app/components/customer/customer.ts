import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../services/product';
import { CartService, CartItem } from '../../services/cart';
import { SaveforlaterService, SavedItem } from '../../services/saveforlater';

declare var bootstrap: any;

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer.html'
})
export class CustomerComponent implements OnInit {
  products = signal<Product[]>([]);
  cartItems = signal<CartItem[]>([]);
  savedItems = signal<SavedItem[]>([]);

  loadingProducts = signal(true);
  loadingCart = signal(true);
  loadingSaved = signal(true);

  activeTab = signal<'products' | 'cart' | 'saved'>('products');

  // Edit cart item
  editingCartItem: CartItem | null = null;
  editQuantity = 1;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private savedService: SaveforlaterService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCart();
    this.loadSaved();
  }

  // Load all products
  loadProducts(): void {
    this.loadingProducts.set(true);
    this.productService.getProducts()
      .then(products => this.products.set(products))
      .finally(() => this.loadingProducts.set(false));
  }

  // Load cart
  loadCart(): void {
    this.loadingCart.set(true);
    this.cartService.getCart()
      .then(items => this.cartItems.set(items))
      .finally(() => this.loadingCart.set(false));
  }

  // Load saved items
  loadSaved(): void {
    this.loadingSaved.set(true);
    this.savedService.getSavedItems()
      .then(items => this.savedItems.set(items))
      .finally(() => this.loadingSaved.set(false));
  }

  // Add product to cart
  addToCart(productId: string): void {
    this.cartService.addToCart(productId)
      .then(() => this.loadCart());
  }

  // Save product for later
  saveForLater(productId: string): void {
    this.savedService.saveForLater(productId)
      .then(() => this.loadSaved())
      .catch(err => alert(err.message));
  }

  // Open edit quantity modal
  openEditCart(item: CartItem): void {
    this.editingCartItem = item;
    this.editQuantity = item.quantity;
    const el = document.getElementById('editCartModal');
    if (el) new bootstrap.Modal(el).show();
  }

  // Save updated quantity
  saveCartEdit(): void {
    if (!this.editingCartItem) return;
    this.cartService.updateQuantity(this.editingCartItem._id, this.editQuantity)
      .then(() => {
        this.loadCart();
        const el = document.getElementById('editCartModal');
        if (el) bootstrap.Modal.getInstance(el)?.hide();
      });
  }

  // Remove from cart
  removeFromCart(cartItemId: string): void {
    if (!confirm('Remove this item from cart?')) return;
    this.cartService.removeFromCart(cartItemId)
      .then(() => this.loadCart());
  }

  // Remove saved item
  removeSaved(savedItemId: string): void {
    this.savedService.removeSavedItem(savedItemId)
      .then(() => this.loadSaved());
  }

  // Cart total
  get cartTotal(): number {
    return this.cartItems().reduce((sum, item) =>
      sum + item.productId.price * item.quantity, 0);
  }
}