import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../common/ui/card/card';
import { CardTypes } from '../common/ui/card/card-enum';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, Card],
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly cardTypes = CardTypes;
}
