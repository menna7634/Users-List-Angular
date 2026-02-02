
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersSubject = new BehaviorSubject<User[]>([]);
  private allUsers: User[] = [];
  
  public users$ = this.usersSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadUsers();
  }

  
   // Load users from JSON file
  
  private loadUsers(): void {
    this.http.get<User[]>('assets/data/users.json')
      .subscribe({
        next: (users) => {
          this.allUsers = users;
          this.usersSubject.next(users);
        },
        error: (error) => {
          console.error('Error loading users:', error);
        }
      });
  }

  
   //Get all users
  
  getAllUsers(): Observable<User[]> {
    return this.users$;
  }

  
   // Search users by email
   
  searchUsersByEmail(email: string): void {
    if (!email || email.trim() === '') {
      this.usersSubject.next(this.allUsers);
      return;
    }

    const filtered = this.allUsers.filter(user =>
      user.email.toLowerCase().includes(email.toLowerCase())
    );
    
    this.usersSubject.next(filtered);
  }

  
   //Reset to show all users
   
  resetSearch(): void {
    this.usersSubject.next(this.allUsers);
  }

  
   //Get user by ID
   
  getUserById(id: number): Observable<User | undefined> {
    return this.users$.pipe(
      map(users => users.find(user => user.id === id))
    );
  }

  
   //Get users by role
   
  getUsersByRole(role: string): Observable<User[]> {
    return this.users$.pipe(
      map(users => users.filter(user => user.role === role))
    );
  }
}