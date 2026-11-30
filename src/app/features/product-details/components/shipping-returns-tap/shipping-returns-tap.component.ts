import { TranslatePipe } from '@ngx-translate/core';
import { Component } from '@angular/core';

@Component({
  selector: 'app-shipping-returns-tap',
  imports: [TranslatePipe],
  templateUrl: './shipping-returns-tap.component.html',
  styleUrl: './shipping-returns-tap.component.css',
})
export class ShippingReturnsTapComponent {}
