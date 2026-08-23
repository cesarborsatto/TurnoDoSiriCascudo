import { Component } from '@angular/core';
import { FormControl, FormGroup, NonNullableFormBuilder, Validators } from '@angular/forms';
import { UserServiceService } from '../../core/services/user.service.service';
import { IUser } from '../../core/interface/user/user';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  readonly formLogin: FormGroup<{
    name: FormControl<string>;
    passWord: FormControl<string>;
  }>

  constructor(
    private fb: NonNullableFormBuilder,
    private userService: UserServiceService) {
    this.formLogin = fb.group({
      name: ['', [Validators.required]],
      passWord: ['', [Validators.required]]
    })
  }

  login() {
    this.userService.obterUsers().subscribe({
      next: (user: IUser[]) => {
        const temLogin = user.find(user => user.name ===
          this.formLogin.value.name?.trim() && user.password === this.formLogin.value.passWord?.trim())
      }
    })
  }
}
