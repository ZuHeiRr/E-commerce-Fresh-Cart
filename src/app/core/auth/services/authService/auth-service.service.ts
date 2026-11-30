import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class AuthServiceService {
  private readonly httpClient=inject(HttpClient)
  private readonly platformId=inject(PLATFORM_ID)
  islogged=signal(false)

  signUp(data: any) {
    return this.httpClient.post(`${environment.baseUrl}/api/v1/auth/signup`, data);
  }
  signIn(data: any) {
    return this.httpClient.post(`${environment.baseUrl}/api/v1/auth/signin`, data);
  }
  forgetPassword(data: any) {
    return this.httpClient.post(`${environment.baseUrl}/api/v1/auth/forgotPasswords`, data);
  }
  verifyResetCode(data: any) {
    return this.httpClient.post(`${environment.baseUrl}/api/v1/auth/verifyResetCode`, data);
  }
  resetPassword(data: any) {
    return this.httpClient.put(`${environment.baseUrl}/api/v1/auth/resetPassword`, data);
  }
  verifyToken(): Observable<any> {
  return this.httpClient.get(
    `${environment.baseUrl}/api/v1/auth/verifyToken`
  );
}
  updateLoggedUserData(data:any): Observable<any> {
  return this.httpClient.put(
    `${environment.baseUrl}/api/v1/users/updateMe/`,data
  );
}
  changeLoggedUserPass(data:any): Observable<any> {
  return this.httpClient.put(
    `${environment.baseUrl}/api/v1/users/changeMyPassword`,data
  );
}




/**
 * Runs once at start-up. It never blocks the first render: the token check happens in the
 * background and, if the server says the token is no longer valid (401), the session is cleared.
 */
checkAuth(): Promise<void> {
  if (!isPlatformBrowser(this.platformId)) {
    return Promise.resolve();
  }

  if (!localStorage.getItem('ecommToken')) {
    this.islogged.set(false);
    return Promise.resolve();
  }

  this.islogged.set(true);

  this.verifyToken().subscribe({
    error: (err) => {
      if (err.status === 401) {
        localStorage.removeItem('ecommToken');
        localStorage.removeItem('ecommUser');
        this.islogged.set(false);
      }
    },
  });

  return Promise.resolve();
}
}
