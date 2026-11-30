import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layout/navbar/navbar/navbar.component';
import { register } from 'swiper/element/bundle';
import { FooterComponent } from './features/footer/footer.component';
import { TranslateService } from '@ngx-translate/core';
import { CustomTranslationService } from './core/services/customTranslation/custom-translation.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('e-commerce');
  protected readonly translate = inject(TranslateService);
  protected readonly myTranslation = inject(CustomTranslationService);
  protected readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    // import function to register Swiper custom elements
    // register Swiper custom elements
    register();
  }
  constructor(){
    this.translate.addLangs(["en","ar"])
    if(isPlatformBrowser(this.platformId)){
 if(localStorage.getItem('lang')){
      this.translate.use(localStorage.getItem('lang')!)
      this.myTranslation.changeDirection()
    }
    }
   

  }
}
