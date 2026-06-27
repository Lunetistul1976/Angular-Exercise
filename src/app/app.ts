import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Appmenu } from './common/appmenu/appmenu';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Appmenu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
