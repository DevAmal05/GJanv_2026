import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-forgetpassword',
  standalone: true,
  imports: [RouterModule, RouterOutlet, FormsModule],
  templateUrl: './forgetpassword.component.html',
  styleUrl: './forgetpassword.component.css'
})
export class ForgetpasswordComponent {

  email:string;
  errorMsg: any;
  constructor(private authservice: AuthService, private router:Router) {}

  forgetPassword(email:string) {
    this.authservice.forgetPass(email).then(
      () => {

        this.router.navigate(['/login'])
      },
      (error) =>{
        this.errorMsg=error;
      }
    )
  }

}
