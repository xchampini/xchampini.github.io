import { Component } from '@angular/core';
import { Card } from '../../common/ui/card/card';
import { Tag } from '../../common/ui/tag/tag';

@Component({
  selector: 'app-this-portfolio',
  imports: [Card, Tag],
  templateUrl: './this-portfolio.html',
  styleUrl: './this-portfolio.scss',
})
export class ThisPortfolio {}
