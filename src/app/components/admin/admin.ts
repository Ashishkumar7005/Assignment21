import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../services/product';
import { AuthService } from '../../services/auth';

declare var bootstrap: any;

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html'
})
export class AdminComponent implements OnInit {
  products = signal<Product[]>([]);
  loading = signal(true);
  modalMode = signal<'add' | 'edit'>('add');

  form: Partial<Product> = {};
  categories = ['Laptops', 'Smartphones', 'Tablets', 'Audio', 'Cameras', 'TVs', 'Drones', 'Peripherals', 'Other'];

  constructor(
    private productService: ProductService,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.productService.getProducts()
      .then(products => this.products.set(products))
      .finally(() => this.loading.set(false));
  }

  openAddModal(): void {
    this.modalMode.set('add');
    this.form = { rating: 4.5, stock: 10 };
    this.showModal();
  }

  openEditModal(product: Product): void {
    this.modalMode.set('edit');
    this.form = { ...product };
    this.showModal();
  }

  saveProduct(): void {
    if (!this.form.title || !this.form.price) return;

    const action = this.modalMode() === 'edit'
      ? this.productService.updateProduct(this.form._id!, this.form)
      : this.productService.createProduct(this.form as Omit<Product, '_id'>);

    action.then(() => {
      this.hideModal();
      this.loadProducts();
    });
  }

  deleteProduct(id: string): void {
    if (!confirm('Delete this product?')) return;
    this.productService.deleteProduct(id)
      .then(() => this.loadProducts());
  }

  private showModal(): void {
    const el = document.getElementById('productModal');
    if (el) new bootstrap.Modal(el).show();
  }

  private hideModal(): void {
    const el = document.getElementById('productModal');
    if (el) bootstrap.Modal.getInstance(el)?.hide();
  }
}