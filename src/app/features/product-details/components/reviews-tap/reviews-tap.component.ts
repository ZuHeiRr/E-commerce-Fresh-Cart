import { TranslatePipe } from '@ngx-translate/core';
import { Component } from '@angular/core';

@Component({
  selector: 'app-reviews-tap',
  imports: [TranslatePipe],
  templateUrl: './reviews-tap.component.html',
  styleUrl: './reviews-tap.component.css',
})
export class ReviewsTapComponent {}
