import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Card } from '../../common/ui/card/card';
import { NgOptimizedImage } from '@angular/common';
import { Tag } from '../../common/ui/tag/tag';

@Component({
  selector: 'app-league-project',
  imports: [Card, NgOptimizedImage, Tag],
  templateUrl: './league-project.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './league-project.scss',
})
export class LeagueProject {}
