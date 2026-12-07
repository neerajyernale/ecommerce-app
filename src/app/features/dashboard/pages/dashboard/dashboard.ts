import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../../core/services/product';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  products = signal<Product[]>([]);
  searchText = signal('');
  selectedCategory = signal('All products');
  cartCount = signal(0);
  isLoading = signal(true);
  errorMessage = signal('');

  categories = computed(() => {
    const categories = this.products().map(product => this.getCategory(product));
    return [...new Set(categories)].sort();
  });

  filteredProducts = computed(() => {
    const search = this.searchText().toLowerCase().trim();
    const category = this.selectedCategory();

    return this.products().filter(product => {
      const inCategory = category === 'All products' || this.getCategory(product) === category;
      const matchesSearch = product.product_name.toLowerCase().includes(search);

      return inCategory && matchesSearch;
    });
  });

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.productService.getProducts().subscribe({
      next: ({ product }) => {
        this.products.set(product);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Products could not be loaded. Please try again.');
        this.isLoading.set(false);
      }
    });
  }

  getCategory(product: Product): string {
    const categoryTree = product.product_category_tree;
    const categoryPath = Array.isArray(categoryTree) ? categoryTree[0] : categoryTree;

    return categoryPath?.split(' >> ')[0] || 'Other';
  }

  getPrice(product: Product): number {
    return Number(product.discounted_price || product.retail_price || 0);
  }

  getImage(product: Product): string {
    return product.image?.[0] || '';
  }

  addToCart(): void {
    this.cartCount.update(count => count + 1);
  }
}
