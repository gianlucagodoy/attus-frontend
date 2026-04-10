import { Injectable } from "@angular/core";
import { BehaviorSubject, forkJoin, of, timer } from "rxjs";
import { catchError, delayWhen, finalize, tap } from "rxjs/operators";
import { PhoneType, User } from "./users.model";

@Injectable({
  providedIn: "root",
})
export class UsersService {
  private readonly usersSubject = new BehaviorSubject<User[]>([]);
  private readonly isLoadingSubject = new BehaviorSubject<boolean>(false);
  private readonly errorSubject = new BehaviorSubject<string | null>(null);

  private readonly mockUsers: User[] = [
    {
      id: "1",
      name: "Ana Lima",
      email: "ana.lima@example.com",
      cpf: "123.456.789-10",
      phone: "+5511998765432",
      phoneType: "Celular",
    },
    {
      id: "2",
      name: "Bruno Souza",
      email: "bruno.souza@example.com",
      cpf: "234.567.890-12",
      phone: "+551132165498",
      phoneType: "Comercial",
    },
    {
      id: "3",
      name: "Carla Dias",
      email: "carla.dias@example.com",
      cpf: "345.678.901-23",
      phone: "+5511912345678",
      phoneType: "Residencial",
    },
  ];

  readonly users$ = this.usersSubject.asObservable();
  readonly isLoading$ = this.isLoadingSubject.asObservable();
  readonly error$ = this.errorSubject.asObservable();
  readonly phoneTypes$ = of<PhoneType[]>([
    "Celular",
    "Comercial",
    "Residencial",
  ]);

  loadUsers(): void {
    this.isLoadingSubject.next(true);
    this.errorSubject.next(null);

    const users$ = of(this.mockUsers).pipe(
      delayWhen(() => timer(600)),
      tap(() => {}),
    );

    const metadata$ = of({ total: this.mockUsers.length }).pipe(
      delayWhen(() => timer(0)),
    );

    forkJoin({ users: users$, metadata: metadata$ })
      .pipe(
        tap(({ users }) => this.usersSubject.next(users)),
        catchError((error) => {
          this.errorSubject.next("Não foi possível carregar os usuários.");
          return of({ users: [], metadata: { total: 0 } });
        }),
        finalize(() => this.isLoadingSubject.next(false)),
      )
      .subscribe();
  }

  saveUser(user: User): void {
    const currentUsers = this.usersSubject.getValue();
    const normalizedUser = {
      ...user,
      name: user.name.trim(),
      email: user.email.trim(),
    };

    if (normalizedUser.id) {
      const updatedUsers = currentUsers.map((existing) =>
        existing.id === normalizedUser.id ? normalizedUser : existing,
      );
      this.usersSubject.next(updatedUsers);
      return;
    }

    const nextId = (currentUsers.length + 1).toString();
    this.usersSubject.next([
      ...currentUsers,
      { ...normalizedUser, id: nextId },
    ]);
  }
}
