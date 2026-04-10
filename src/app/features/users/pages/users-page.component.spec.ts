import { ComponentFixture, TestBed } from "@angular/core/testing";
import { RouterTestingModule } from "@angular/router/testing";
import { UsersPageComponent } from "./users-page.component";
import { UsersService } from "../data-access/users.service";

const mockUsers = [
  {
    id: "1",
    name: "Ana Lima",
    email: "ana.lima@example.com",
    cpf: "123.456.789-10",
    phone: "+5511998765432",
    phoneType: "Celular",
  },
];

describe("UsersPageComponent", () => {
  let fixture: ComponentFixture<UsersPageComponent>;
  let component: UsersPageComponent;
  let service: UsersService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersPageComponent, RouterTestingModule],
      providers: [UsersService],
    }).compileComponents();

    service = TestBed.inject(UsersService);
    spyOn(service, "loadUsers").and.callFake(() => {
      (service as any).usersSubject.next(mockUsers);
    });

    fixture = TestBed.createComponent(UsersPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create the page", () => {
    expect(component).toBeTruthy();
  });

  it("should open and close the modal", () => {
    component.openModal();
    expect(component.modalOpen).toBeTrue();
    component.closeModal();
    expect(component.modalOpen).toBeFalse();
  });
});
