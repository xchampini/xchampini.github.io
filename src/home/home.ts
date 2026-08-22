import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { Card } from '../common/ui/card/card';
import { appIcons } from '../common/ui/icons/icons';
import { Tag } from '../common/ui/tag/tag';
import { Projects } from '../projects/projects';
import { MatTooltip } from '@angular/material/tooltip';
@Component({
  selector: 'app-home',
  imports: [Card, Tag, Projects, FaIconComponent, MatTooltip],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.scss',
})
export class Home {
  protected readonly icons = appIcons;
}
