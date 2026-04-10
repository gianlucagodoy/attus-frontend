import {
  discardPeriodicTasks,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";
import { UsersService } from "./users.service";
import { firstValueFrom, skip, take } from "rxjs";
import { User } from "./users.model";

describe("UsersService", () => {
  let service: UsersService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [UsersService] });
    service = TestBed.inject(UsersService);
  });

  it("should load users successfully", async () => {
    service.loadUsers();
    const users = await firstValueFrom(service.users$.pipe(skip(1), take(1)));

    expect(users.length).toBeGreaterThan(0);
    expect(users[0].email).toBeTruthy();
  });

  it("should add a new user", fakeAsync(() => {
    let users: User[] = [];

    service.users$.subscribe((u) => (users = u));

    service.loadUsers();
    tick();

    service.saveUser({
      id: "",
      name: "Teste Novo",
      email: "teste.novo@example.com",
      cpf: "111.222.333-44",
      phone: "+5511999999999",
      phoneType: "Celular",
    });
    tick();

    expect(
      users.some((user) => user.email === "teste.novo@example.com"),
    ).toBeTrue();

    discardPeriodicTasks(); // 🔥 resolve o erro
  }));

  it("should update an existing user", async () => {
    service.loadUsers();
    const initialUsers = await firstValueFrom(
      service.users$.pipe(skip(1), take(1)),
    );
    const user = initialUsers[0];

    service.saveUser({
      ...user,
      name: "Nome Atualizado",
    });

    const users = await firstValueFrom(service.users$.pipe(take(1)));
    expect(users.find((current) => current.id === user.id)?.name).toBe(
      "Nome Atualizado",
    );
  });
});
