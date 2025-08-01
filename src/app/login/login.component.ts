import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';

  @Output() loginSuccess = new EventEmitter<boolean>();

  onLogin() {
    // In a real app, you would validate the credentials here.
    // For this example, we'll just emit the success event.
    console.log('Attempting login...');
    this.loginSuccess.emit(true);
  }
}