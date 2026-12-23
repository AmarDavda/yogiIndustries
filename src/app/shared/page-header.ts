import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../core/translate.pipe';
import { Icon } from './icon';

export interface Crumb {
  label: string;
  link?: string;
}

@Component({
  selector: 'app-page-header',
  imports: [RouterLink, TranslatePipe, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="ph">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a routerLink="/">{{ 'crumb.home' | t }}</a>
          @for (c of crumbs(); track c.label) {
            <app-icon name="right" />
            @if (c.link) { <a [routerLink]="c.link">{{ c.label }}</a> } @else { <span aria-current="page">{{ c.label }}</span> }
          }
        </nav>
        <h1>{{ title() }}</h1>
        @if (subtitle()) { <p>{{ subtitle() }}</p> }
      </div>
    </section>
    <div class="awning" aria-hidden="true"></div>
  `,
  styles: `
    :host { display: block; }
    .ph { position: relative; overflow: hidden; color: #fff; padding: 44px 0 40px;
      background: radial-gradient(700px 300px at 85% -10%, rgb(240 162 46 / 22%), transparent 60%), linear-gradient(170deg, var(--lagoon-900), var(--lagoon-950)); }
    .ph::after { content: ''; position: absolute; right: -70px; bottom: -110px; width: 300px; height: 300px; border-radius: 50%; border: 44px solid rgb(255 255 255 / 5%); }
    .container { position: relative; z-index: 1; }
    .crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: var(--fs-sm); color: rgb(255 255 255 / 72%); margin-bottom: 14px; animation: rise 0.5s var(--ease) both; }
    .crumbs a:hover { color: #fff; text-decoration: underline; }
    .crumbs app-icon { width: 1em; height: 1em; opacity: 0.6; }
    .crumbs span { color: var(--saffron-300); font-weight: 600; }
    h1 { font-size: clamp(1.9rem, 4.6vw, 3rem); font-weight: 800; color: #fff; max-width: 22ch; animation: rise 0.6s 0.08s var(--ease) both; }
    p { margin-top: 10px; max-width: 60ch; color: rgb(255 255 255 / 82%); font-size: var(--fs-lg); animation: rise 0.6s 0.16s var(--ease) both; }
    @media (max-width: 480px) { .ph { padding: 28px 0 28px; } p { font-size: 1rem; } }
  `,
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly crumbs = input<Crumb[]>([]);
}
