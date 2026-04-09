import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'beesite';
showLoans = false;
showCalc = false;

toggleLoans() {
  this.showLoans = !this.showLoans;
  this.showCalc = false; // close other
}

toggleCalc() {
  this.showCalc = !this.showCalc;
  this.showLoans = false; // close other
}

@HostListener('document:click')
closeDropdown() {
  this.showLoans = false;
  this.showCalc = false;
}


}
