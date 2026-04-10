import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, ReactiveFormsModule , FormBuilder,FormControl,Validators} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';
import { error } from 'console';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,RouterModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm!:FormGroup;
  errorMsg: any;

  constructor(private fb:FormBuilder, private authservice: AuthService, private router:Router) {}

  ngOnInit(): void {
    this.initForm()   
  }

  
  initForm() {
    this.loginForm = this.fb.group({
      email: new FormControl('', [
        Validators.email,
        Validators.required
      ]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(7),
        
      ])
    })

  }

  get email() {
    return this.loginForm.get('email')
  }

  get password() {
    return this.loginForm.get('password')
  }


login() {
  const email= this.loginForm.get('email').value;
  const password= this.loginForm.get('password').value;
  this.authservice.signInUser(email,password).then(
    () => {
      this.router.navigate(['/home'])
    },
    (error) => {
      this.errorMsg=error
    }
  )

}



}
