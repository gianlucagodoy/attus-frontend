import { ComponentFixture, TestBed } from "@angular/core/testing";
import { UserFormComponent } from "./user-form.component";
import { By } from "@angular/platform-browser";

describe("UserFormComponent", () => {
  let fixture: ComponentFixture<UserFormComponent>;
  let component: UserFormComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserFormComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(UserFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create the component", () => {
    expect(component).toBeTruthy();
  });

  it("should disable save button when form is invalid", () => {
    const saveButton = fixture.debugElement.query(
      By.css('button[type="submit"]'),
    ).nativeElement as HTMLButtonElement;
    expect(saveButton.disabled).toBeTrue();
  });

  it("should emit save event when form is valid", () => {
    component.form.controls.id.patchValue("");
    component.form.controls.name.patchValue("Teste");
    component.form.controls.email.patchValue("teste@example.com");
    component.form.controls.cpf.patchValue("123.456.789-10");
    component.form.controls.phone.patchValue("+5511999999999");
    component.form.controls.phoneType.patchValue("Celular");

    fixture.detectChanges();
    spyOn(component.save, "emit");

    const form = fixture.debugElement.query(By.css("form"))
      .nativeElement as HTMLFormElement;
    form.dispatchEvent(new Event("submit"));
    fixture.detectChanges();

    expect(component.save.emit).toHaveBeenCalledWith({
      id: "",
      name: "Teste",
      email: "teste@example.com",
      cpf: "123.456.789-10",
      phone: "+5511999999999",
      phoneType: "Celular",
    });
  });
});
