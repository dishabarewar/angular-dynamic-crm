import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ProfileComponent } from '../profile/profile.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatIconModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  userObj = {
    userEmail: '',
    password: ''
  }
  router = inject(Router)

  onLogin() {
    if (this.userObj.userEmail == "admin@gmail.com" && this.userObj.password == "1234") {
      localStorage.setItem('IsloggedIn', 'true')
      alert('Login successfully');
      this.router.navigate(['/addnewuser'])
    } else {
      alert('Wrong Credential')
    }
  }




}
