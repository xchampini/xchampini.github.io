import { Component, input } from '@angular/core';

@Component({
  selector: 'app-small-card',
  imports: [],
  templateUrl: './small-card.html',
  styleUrl: './small-card.scss',
})
export class SmallCard {
  public readonly text = input<string>('');
}
