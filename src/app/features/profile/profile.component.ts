import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

/** "My Account" layout: side menu + the child page (addresses / settings). */
@Component({
  selector: 'app-profile',
  imports: [RouterLink, RouterOutlet, RouterLinkActive, TranslatePipe],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {}
