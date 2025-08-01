import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard-container">
      <h2>Welcome to Bodhami!</h2>
      <p>This is the dashboard. You are successfully logged in.</p>
    </div>
  `,
  styles: [
    `
      .dashboard-container {
        padding: 20px;
        border: 1px solid #ccc;
        border-radius: 8px;
        background-color: #f9f9f9;
        text-align: center;
      }
    `
  ]
})
export class DashboardComponent {}