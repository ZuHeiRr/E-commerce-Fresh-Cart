import { inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class CustomTranslationService {
  private readonly translate=inject(TranslateService)
  changeDirection(){
    if(localStorage.getItem('lang')){
      if(localStorage.getItem('lang')=='en'){
        document.documentElement.dir='ltr'
        document.documentElement.lang='en'
      }
     else if(localStorage.getItem('lang')=='ar'){
        document.documentElement.dir='rtl'
                document.documentElement.lang='ar'

      }
    }
  }
  changeLang(lang:string){
    localStorage.setItem('lang',lang)
    this.changeDirection()
    this.translate.use(lang)

  }
}
