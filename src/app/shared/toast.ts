import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Icon } from './icon';
import { ToastService } from '../core/toast.service';

@Component({
  selector: 'app-toast',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="toasts" aria-live="polite" role="status">
      @for (t of toasts.toasts(); track t.id) {
        <div class="toast"><app-icon name="check" /><span>{{ t.text }}</span></div>
      }
    </div>
  `,
  styles: `
    .toasts { position: fixed; right: 20px; bottom: 24px; z-index: 400; display: flex; flex-direction: column; gap: 8px; align-items: flex-end;
      width: max-content; max-width: calc(100vw - 32px); pointer-events: none; }
    .toast { display: flex; align-items: center; gap: 10px; background: var(--lagoon-950); color: #fff; padding: 12px 18px; border-radius: var(--radius);
      border-left: 4px solid var(--saffron-500); box-shadow: var(--shadow-3); font-weight: 600; font-size: 0.95rem; animation: toast-in 0.45s var(--ease-spring) both; }
    .toast app-icon { color: var(--saffron-300); }
    @keyframes toast-in { from { opacity: 0; transform: translateY(16px) scale(0.95); } to { opacity: 1; transform: none; } }
    @media (max-width: 480px) { .toasts { right: 16px; left: 16px; bottom: 88px; align-items: stretch; width: auto; } .toast { font-size: 0.88rem; padding: 10px 14px; } }
  `,
})
export class Toast {
  readonly toasts = inject(ToastService);
}
