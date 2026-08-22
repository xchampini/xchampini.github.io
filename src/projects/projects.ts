import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SmallCard } from '../common/ui/small-card/small-card';
import { Card } from '../common/ui/card/card';
import { CardTypes } from '../common/ui/card/card-enum';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, SmallCard, Card],
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly cardTypes = CardTypes;
}
