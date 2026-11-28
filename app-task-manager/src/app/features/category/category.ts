import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterOutlet } from '@angular/router';
import { ActionType } from '../../shared/enums/action-type.enum';
import { CategoryDialog } from './category-dialog/category-dialog';

@Component({
  selector: 'app-category',
  imports: [
    MatCardModule,
    MatToolbar,
    MatIconModule,
    MatButtonModule,
    RouterOutlet
],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  private dialog = inject(MatDialog)

  openDialog(action: ActionType, data?: Category) {
    const dialogRef = this.dialog.open(CategoryDialog, {
      width: '25vw',
      maxWidth: '50vw',
      data: { data, action },
      autoFocus: false
    });
  }

  newCategory() {
    this.openDialog(ActionType.ADD);
  }
}
