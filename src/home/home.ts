import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../card/card';
import { appIcons } from '../common/ui/icons/icons';
import { Tag } from '../common/ui/tag/tag';
@Component({
  selector: 'app-home',
  imports: [Card, RouterLink, Tag],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.scss',
})
export class Home {
  protected readonly icons = appIcons;
}
