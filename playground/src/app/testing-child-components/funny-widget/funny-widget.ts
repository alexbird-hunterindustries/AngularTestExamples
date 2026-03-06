import { Component, input } from '@angular/core';

@Component({
  selector: 'app-funny-widget',
  imports: [],
  templateUrl: './funny-widget.html',
  styleUrl: './funny-widget.scss',
})
export class FunnyWidget {
  public readonly explosiveness = input<number>()
}
