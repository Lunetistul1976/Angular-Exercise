import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { ReversePipe } from '../custom/reverse-pipe';
import { FormsModule } from '@angular/forms';
import { AuthStore } from '../store/auth.store';

@Component({
  selector: 'app-home',
  imports: [MatCardModule, CommonModule, ReversePipe, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly authStore = inject(AuthStore);
  title = 'Angular 21 Tutorial';
  subtitle = 'Angular for beginners';
  todayData = new Date();
  salary = 100000;
  obj={name: 'John', age: 30};
  isDisabled = false;
  className = 'inactive';
  _color = 'blue';
  _fontSize = '44px';
  isShow = true;

  ticketInfo = [
    {
      id: 1,
      name: 'Ticket 1',
      description: 'Ticket 1 description',
      price: 100
    },
    {
      id: 2, name: 'Ticket 2', description: 'Ticket 2 description', price: 200
    },
    {
      id: 3, name: 'Ticket 3', description: 'Ticket 3 description', price: 300
    }
  ];
  

  view = 'contact';


  clickMe() {
    this.title = 'Test title';
  }

  updateTitle(event: any) {
    this.title = event.target.value;
  }
}
