import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router, RouterModule } from '@angular/router';
import { FormGroup, FormsModule, ReactiveFormsModule, Validators, FormControl, FormBuilder } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, FormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  errorMsg: any;

  registerForm: FormGroup
  constructor(private authservice: AuthService, private router:Router, private fb:FormBuilder) {}


  ngOnInit(): void {
    this.initForm();
  }


  initForm() {
    this.registerForm = this.fb.group({

      firstname: new FormControl('', [
        Validators.required,
        Validators.pattern("[A-Za-z]+")
      ]),
      lastname: new FormControl('', [
        Validators.required,
        Validators.pattern("[A-Za-z]+")
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.email
      ]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(7)
      ])
    })
  }

  get firstname() {
    return this.registerForm.get('firstname')
  }
   get lastname() {
    return this.registerForm.get('lastname')
  }
   get email() {
    return this.registerForm.get('email')
  }
   get password() {
    return this.registerForm.get('password')
  }
  
        

  register() {
    const email= this.registerForm.get('email').value;
    const password= this.registerForm.get('password').value;
    
    this.authservice.createNewUser(email,password).then(
      () => {
        this.router.navigate(['/login'])   
      },
      (error) => {
        this.errorMsg=error
      }
    )
  }

}
