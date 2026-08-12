import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Card, CardIcon } from '../card/card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [Card, CardIcon, RouterLink],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.scss',
})
export class Home {}
