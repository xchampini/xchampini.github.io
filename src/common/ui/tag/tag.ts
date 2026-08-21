import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-tag',
  imports: [FaIconComponent],
  templateUrl: './tag.html',
  styleUrl: './tag.scss',
})
export class Tag {
  public icon = input<IconDefinition | undefined>(undefined);
  public text = input<string>('');
}
