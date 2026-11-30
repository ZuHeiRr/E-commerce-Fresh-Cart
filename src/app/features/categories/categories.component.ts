import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CategoriesService } from '../../core/services/categories/categories.service';
import { ICategory } from '../../core/models/icategory.interface';
import { CategoryCartComponent } from '../home/components/category-cart/category-cart/category-cart.component';

@Component({
  selector: 'app-categories',
  imports: [TranslatePipe, CategoryCartComponent, RouterLink],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  isLoading = signal(true);

  allCategories: WritableSignal<ICategory[]> = signal([]);
  ngOnInit(): void {
    this.getAllCategories();
  }
  getAllCategories() {
    this.categoriesService.getAllCategories().subscribe({
      next: (response) => {
        this.allCategories.set(response.data);
            this.isLoading.set(false);

      },
      error: (error) => {
        console.error(error);
            this.isLoading.set(false);

      },
    });
  }
}
