import { Component } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { AuthService } from './auth.service';
import firebase from 'firebase/compat/app';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterModule,RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  isAuth: boolean;
   constructor(private authservice:AuthService) {
    var firebaseConfig = {
      apiKey: "AIzaSyDx3idMHuETFY0l1euNs3fjYSouQK0rK04",
      authDomain: "testangular1-44189.firebaseapp.com",
      databaseURL: "https://testangular1-44189-default-rtdb.firebaseio.com",
      projectId: "testangular1-44189",
      storageBucket: "testangular1-44189.appspot.com",
      messagingSenderId: "448709910176",
      appId: "1:448709910176:web:6a2e055ca408d087a033c5",
      measurementId: "G-5HC033C8DM"   
    };
    // Initialize Firebase
    firebase.initializeApp(firebaseConfig);
   }

  title! : string;
  title1 = "Hello World";

  num = 12345;
  num1! : number;

  condition = true;
  condition1! : boolean;

  var : any;

  names = ['Imen','Ali','Ahmed'];
  number = [1,2,3];

  user = {name:'Ali',age:20};

  photo = "assets/angular.webp";

  ngOnInit(): void {
    firebase.auth().onAuthStateChanged(
      (user) => {
        if(user) {
          this.isAuth=true
        }
        else {
          this.isAuth= false
        }
      }
    )
  }

  signOut(){
    this.authservice.signOutUser();
  }
}

