import { TranslateService } from '@ngx-translate/core';
import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

export const authGuard: CanActivateFn = (route, state) => {
  let router =inject(Router)
    const toastr = inject(ToastrService);
    const translate = inject(TranslateService);
    let platformId=inject(PLATFORM_ID)
    if(isPlatformBrowser(platformId)){
 if (localStorage.getItem("ecommToken")) {
    
    return true;
    
  }else{
    toastr.warning(translate.instant('toast.loginFirst'));
 return   router.parseUrl("/home")
  }
    }
 else
  return true

};
