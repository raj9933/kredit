import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

   showForm = false;
  selectedLoan = '';

  openForm(type: string) {
    this.selectedLoan = type;
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
  }

}
