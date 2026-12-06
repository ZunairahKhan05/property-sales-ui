import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ConfirmService {
  isOpen = false;
  title = '';
  message = '';
  confirmText = 'Delete';
  private resolver: ((answer: boolean) => void) | null = null;

  ask(message: string, title = 'Please confirm', confirmText = 'Delete'): Promise<boolean> {
    this.title = title;
    this.message = message;
    this.confirmText = confirmText;
    this.isOpen = true;
    return new Promise((resolve) => {
      this.resolver = resolve;
    });
  }

  answer(result: boolean) {
    this.isOpen = false;
    if (this.resolver) {
      this.resolver(result);
      this.resolver = null;
    }
  }
}