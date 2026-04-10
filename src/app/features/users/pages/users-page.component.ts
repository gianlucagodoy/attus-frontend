import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import {
  combineLatest,
  distinctUntilChanged,
  map,
  startWith,
  debounceTime,
} from "rxjs";
import { User } from "../data-access/users.model";
import { UsersService } from "../data-access/users.service";
import { UserFormComponent } from "../components/user-form.component";

@Component({
  selector: "app-users-page",
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, UserFormComponent],
  templateUrl: "./users-page.component.html",
  styleUrl: "../../../app.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersPageComponent {
  private readonly usersService = inject(UsersService);

  readonly searchControl = new FormControl("");
  readonly isLoading$ = this.usersService.isLoading$;
  readonly error$ = this.usersService.error$;
  readonly filteredUsers$ = combineLatest([
    this.usersService.users$,
    this.searchControl.valueChanges.pipe(
      startWith(""),
      debounceTime(300),
      distinctUntilChanged(),
    ),
  ]).pipe(map(([users, search]) => this.filterByName(users, search)));

  modalOpen = false;
  selectedUser: User | null = null;

  constructor() {
    this.usersService.loadUsers();
  }

  openModal(user: User | null = null): void {
    this.selectedUser = user;
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
    this.selectedUser = null;
  }

  saveUser(user: User): void {
    this.usersService.saveUser(user);
    this.closeModal();
  }

  trackById(_: number, user: { id: string }): string {
    return user.id;
  }

  private filterByName(users: any[], search: string | null): any[] {
    const term = String(search ?? "")
      .trim()
      .toLowerCase();
    if (!term) {
      return users;
    }
    return users.filter((user) => user.name.toLowerCase().includes(term));
  }
}
