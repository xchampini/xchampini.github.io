import { Component, signal, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Location } from '@angular/common';
import { filter, map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { appIcons } from '../common/ui/icons/icons';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FaIconComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly location = inject(Location);
  private readonly router = inject(Router);

  protected readonly title = signal('Champini');
  protected readonly icons = appIcons;
  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly parentUrl = computed(() => {
    const path = this.currentUrl().split(/[?#]/)[0];
    const segments = path.split('/').filter(Boolean);

    if (segments.length === 0) {
      return null;
    }

    segments.pop();

    return `/${segments.join('/')}`;
  });

  protected goBack(): void {
    const destination = this.parentUrl();

    if (!!destination) this.router.navigateByUrl(destination);
  }
}
