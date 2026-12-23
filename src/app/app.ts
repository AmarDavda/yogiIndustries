import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContactService } from './core/contact.service';
import { TitleService } from './core/title.service';
import { TranslatePipe } from './core/translate.pipe';
import { Footer } from './shared/footer/footer';
import { Icon } from './shared/icon';
import { Navbar } from './shared/navbar/navbar';
import { Toast } from './shared/toast';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Toast, Icon, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-navbar />
    <main id="main"><router-outlet /></main>
    <app-footer />

    <a class="wa-float" [href]="contact.generalWhatsappUrl()" target="_blank" rel="noopener" [attr.aria-label]="'wa.float' | t">
      <app-icon name="whatsapp" />
    </a>
    <button type="button" class="to-top" [class.show]="showTop()" (click)="toTop()" [attr.aria-label]="'foot.top' | t">
      <app-icon name="up" />
    </button>
    <app-toast />
  `,
  styles: `
    .wa-float { position: fixed; right: 18px; bottom: 18px; z-index: 300; width: 56px; height: 56px; border-radius: 50%;
      display: grid; place-items: center; background: var(--wa); color: #fff; font-size: 1.9rem; box-shadow: var(--shadow-3);
      transition: transform 0.25s var(--ease-spring); animation: pulse 2.6s infinite; }
    .wa-float:hover { transform: scale(1.1); }
    .wa-float app-icon { width: 30px; height: 30px; }
    .to-top { position: fixed; right: 24px; bottom: 90px; z-index: 290; width: 42px; height: 42px; border-radius: var(--radius); border: 1.5px solid var(--line-strong);
      background: var(--surface); color: var(--lagoon-800); display: grid; place-items: center; box-shadow: var(--shadow-2);
      opacity: 0; transform: translateY(10px); pointer-events: none; transition: opacity 0.25s, transform 0.25s var(--ease), background-color 0.2s; }
    .to-top:hover { background: var(--saffron-500); border-color: var(--saffron-500); }
    .to-top.show { opacity: 1; transform: none; pointer-events: auto; }
    @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgb(15 157 74 / 50%), var(--shadow-3); } 70% { box-shadow: 0 0 0 16px rgb(15 157 74 / 0%), var(--shadow-3); } 100% { box-shadow: 0 0 0 0 rgb(15 157 74 / 0%), var(--shadow-3); } }
    @media (max-width: 480px) { .wa-float { right: 14px; bottom: 14px; width: 52px; height: 52px; } .to-top { right: 19px; bottom: 76px; width: 38px; height: 38px; } }
  `,
})
export class App {
  protected readonly contact = inject(ContactService);
  protected readonly showTop = signal(false);

  constructor() {
    inject(TitleService); // starts keeping the tab title in sync
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.showTop.set(window.scrollY > 600);
  }

  toTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
