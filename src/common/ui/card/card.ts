import {
  Component,
  computed,
  contentChildren,
  Directive,
  ChangeDetectionStrategy,
  input,
} from '@angular/core';
import { CardTypes } from './card-enum';

@Directive({
  selector: '[card-icon]',
})
export class CardIcon {}

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  private readonly icons = contentChildren(CardIcon, { descendants: true });
  public readonly cardType = input<CardTypes>(CardTypes.Primary);
  protected readonly hasIcons = computed(() => this.icons().length > 0);
  protected readonly cardTypes = CardTypes;
}
