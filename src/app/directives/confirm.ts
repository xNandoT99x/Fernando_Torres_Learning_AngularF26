import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import {ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'confirmAction()',
  },
})
export class Confirm {
  question = input('Are you sure?', { alias: 'appConfirm' });
  confirmed = output<void>();
  private dialog = inject(MatDialog);


  confirmAction():void{
    this.dialog.open(ConfirmDialog,{
      data:{message: this.question() }
    }).afterClosed().subscribe((ok) =>{
      if (ok == true) {
        this.confirmed.emit();
      }
    });
  }
}
