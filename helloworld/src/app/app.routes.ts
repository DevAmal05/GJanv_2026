import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { TestComponent } from './test/test.component';
import { Page404Component } from './page404/page404.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ForgetpasswordComponent } from './forgetpassword/forgetpassword.component';
import { AddUserComponent } from './add-user/add-user.component';
import { UpdateUserComponent } from './update-user/update-user.component';
import { DeleteUserComponent } from './delete-user/delete-user.component';

export const routes: Routes = [
    {path:'home', component:HomeComponent},

    {path:'test', component:TestComponent},

    {path:'login', component:LoginComponent},

    {path:'register', component:RegisterComponent},

    {path:'forgetpassword', component:ForgetpasswordComponent},

    {path: 'add-user', component:AddUserComponent},

    {path:'update-user', component:UpdateUserComponent},

    {path:'delete-user', component:DeleteUserComponent},






    
    {path:'**',component:Page404Component}
];
