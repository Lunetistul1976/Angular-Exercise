import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { LoginModel } from '../model/LoginModel';

@Injectable({
  providedIn: 'root',
})
export class Master {
  private http = inject(HttpClient);

  proceedLogin(loginData: LoginModel) {
    return this.http.get<LoginModel[]>('http://localhost:3000/users').pipe(
      map((users) =>
        users.filter(
          (user) =>
            user.username === loginData.username &&
            user.password === loginData.password,
        ),
      ),
    );
  }
}
