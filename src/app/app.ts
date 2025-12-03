import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { eventTable } from "./event-table/event-table";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, eventTable],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('event_time_table');
}
