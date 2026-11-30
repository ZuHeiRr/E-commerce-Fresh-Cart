import { TranslatePipe } from '@ngx-translate/core';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CategoriesService } from '../../../../core/services/categories/categories.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ICategory } from '../../../../core/models/icategory.interface';
import { SkeletonComponent } from '../../../../shared/skeleton/skeleton.component';

@Component({
  selector: 'app-single-category',
  imports: [TranslatePipe, RouterLink, SkeletonComponent],
  templateUrl: './single-category.component.html',
  styleUrl: './single-category.component.css',
})
export class SingleCategoryComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  private readonly activatedRoute = inject(ActivatedRoute);

  id = signal('');
  subcategoriesList: WritableSignal<ICategory[]> = signal([]);
  singleCategory: WritableSignal<ICategory | null> = signal(null);
  categoryLoading = signal(true);
  subcategoriesLoading = signal(true);

  ngOnInit(): void {
    this.readDataFromUrl();
  }
  readDataFromUrl() {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.id.set(params.get('id') || '');
      this.getSingleCategory();
      this.getAllSubcategoriesOnCategory();
    });
  }
  getAllSubcategoriesOnCategory() {
    this.subcategoriesLoading.set(true);
    this.categoriesService.getAllSubcategoriesOnCategory(this.id()).subscribe({
      next: (response) => {
        this.subcategoriesList.set(response.data);
        this.subcategoriesLoading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.subcategoriesLoading.set(false);
      },
    });
  }
  getSingleCategory() {
    this.categoryLoading.set(true);
    this.categoriesService.getSingleCategory(this.id()).subscribe({
      next: (response) => {
        this.singleCategory.set(response.data);
        this.categoryLoading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.categoryLoading.set(false);
      },
    });
  }
}
