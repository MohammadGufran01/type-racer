import { Component, signal } from '@angular/core';
import { Typeracer } from './typeracer/typeracer';

@Component({
  imports:[Typeracer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('type-racer');
}
