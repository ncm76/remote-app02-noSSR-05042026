import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Comp01 } from '../comp01/comp01';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Comp01],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('remote-app02-noSSR-05042026');
}
