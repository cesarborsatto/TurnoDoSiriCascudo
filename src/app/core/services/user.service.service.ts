import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser } from '../interface/user/user';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {
  private readonly baseUrl = '/api/users'

  constructor(private http: HttpClient) {}

  obterUsers(): Observable<IUser[]> {
    return this.http.get<IUser[]>(this.baseUrl) 
  }
}
