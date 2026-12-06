import { AfterViewChecked, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { ConfirmService } from '../../services/confirm.service';

@Component({
  selector: 'app-confirm-dialog',
  imports: [],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css'
})
export class ConfirmDialogComponent implements AfterViewChecked {
  @ViewChild('cancelButton') cancelButton?: ElementRef<HTMLButtonElement>;
  private focused = false;

  constructor(public confirm: ConfirmService) {}

  ngAfterViewChecked() {
    if (this.confirm.isOpen && !this.focused && this.cancelButton) {
      this.cancelButton.nativeElement.focus();
      this.focused = true;
    }
    if (!this.confirm.isOpen) {
      this.focused = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.confirm.isOpen) {
      this.confirm.answer(false);
    }
  }
}