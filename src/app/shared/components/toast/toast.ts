import { Component } from '@angular/core';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-toast',
  template: `
    <div class="toast-container">
      @for (toast of notif.toasts(); track toast.id) {
        <div class="toast toast-{{ toast.type }}" (click)="notif.remove(toast.id)">
          <span class="toast-icon">
            @switch (toast.type) {
              @case ('success') { ✓ }
              @case ('error') { ✕ }
              @case ('warning') { ⚠ }
              @case ('info') { ℹ }
            }
          </span>
          <span class="toast-message">{{ toast.message }}</span>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      top: 88px;
      right: 24px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-width: 400px;
    }
    .toast {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 20px;
      border-radius: 10px;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      animation: slideInRight 0.3s ease;
      backdrop-filter: blur(20px);
      border: 1px solid;
    }
    .toast-success {
      background: rgba(72, 187, 120, 0.15);
      border-color: rgba(72, 187, 120, 0.3);
      color: #48BB78;
    }
    .toast-error {
      background: rgba(252, 129, 129, 0.15);
      border-color: rgba(252, 129, 129, 0.3);
      color: #FC8181;
    }
    .toast-warning {
      background: rgba(246, 173, 85, 0.15);
      border-color: rgba(246, 173, 85, 0.3);
      color: #F6AD55;
    }
    .toast-info {
      background: rgba(99, 179, 237, 0.15);
      border-color: rgba(99, 179, 237, 0.3);
      color: #63B3ED;
    }
    .toast-icon {
      font-size: 1rem;
      flex-shrink: 0;
    }
    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(100px); }
      to { opacity: 1; transform: translateX(0); }
    }
  `]
})
export class Toast {
  constructor(public notif: NotificationService) {}
}
