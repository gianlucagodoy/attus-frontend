import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from "@angular/core";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { PhoneType, User } from "../data-access/users.model";

const cpfPattern = /^(\d{3}\.\d{3}\.\d{3}-\d{2}|\d{11})$/;
const phonePattern = /^\+?\d{10,15}$/;

@Component({
  selector: "app-user-form",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./user-form.component.html",
  styleUrl: "./user-form.component.css",
})
export class UserFormComponent implements OnChanges {
  @Input() user: User | null = null;
  @Output() save = new EventEmitter<User>();
  @Output() cancel = new EventEmitter<void>();

  readonly phoneTypes: PhoneType[] = ["Celular", "Comercial", "Residencial"];

  form = new FormGroup({
    id: new FormControl(""),
    name: new FormControl("", [Validators.required, Validators.minLength(3)]),
    email: new FormControl("", [Validators.required, Validators.email]),
    cpf: new FormControl("", [
      Validators.required,
      Validators.pattern(cpfPattern),
    ]),
    phone: new FormControl("", [
      Validators.required,
      Validators.pattern(phonePattern),
    ]),
    phoneType: new FormControl<PhoneType | "">("", [Validators.required]),
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["user"] && this.user) {
      this.form.patchValue(this.user);
    }

    if (changes["user"] && !this.user) {
      this.form.reset({ id: "", phoneType: "" });
    }
  }

  get name() {
    return this.form.get("name") as FormControl;
  }

  get email() {
    return this.form.get("email") as FormControl;
  }

  get cpf() {
    return this.form.get("cpf") as FormControl;
  }

  get phone() {
    return this.form.get("phone") as FormControl;
  }

  get phoneType() {
    return this.form.get("phoneType") as FormControl;
  }

  getNameError(): string {
    if (this.name.hasError("required")) return "Nome é obrigatório.";
    if (this.name.hasError("minlength"))
      return "Nome deve ter pelo menos 3 caracteres.";
    return "Informe um nome válido.";
  }

  getEmailError(): string {
    if (this.email.hasError("required")) return "E-mail é obrigatório.";
    if (this.email.hasError("email")) return "Informe um e-mail válido.";
    return "Informe um e-mail válido.";
  }

  getCpfError(): string {
    if (this.cpf.hasError("required")) return "CPF é obrigatório.";
    if (this.cpf.hasError("pattern"))
      return "CPF deve ter 11 dígitos ou formato 000.000.000-00.";
    return "Informe um CPF válido.";
  }

  getPhoneError(): string {
    if (this.phone.hasError("required")) return "Telefone é obrigatório.";
    if (this.phone.hasError("pattern"))
      return "Telefone deve ter entre 10 e 15 dígitos.";
    return "Informe um telefone válido.";
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const user: User = this.form.value as User;
    this.save.emit(user);
  }
}
