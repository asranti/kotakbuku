// Toast Notification Helper
import { Icons } from '../utils/svgIcons.js';

class ToastManager {
  constructor() {
    this.container = null;
    this.init();
  }

  init() {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    this.container = container;
  }

  show(message, type = 'success', duration = 3500) {
    if (!this.container) this.init();

    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;

    let icon = Icons.check(18);
    if (type === 'danger') icon = Icons.x(18);
    if (type === 'warning') icon = Icons.clock(18);
    if (type === 'info') icon = Icons.info(18);

    toast.innerHTML = `
      <span>${icon}</span>
      <span>${message}</span>
    `;

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }, duration);
  }
}

export const toast = new ToastManager();
