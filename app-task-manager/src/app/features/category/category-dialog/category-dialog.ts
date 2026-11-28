import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogClose, MatDialogContent } from '@angular/material/dialog';
import { Category } from '../../../core/models/category.model';
import { DialogService } from '../../../core/services/dialog.service';
import { ToastService } from '../../../core/services/toast.service';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActionType } from '../../../shared/enums/action-type.enum';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

export interface CategoryData {
  id: number;
  action: number;
  data: Category
}

@Component({
  selector: 'app-category-dialog',
  imports: [
    MatIconButton,
    MatButtonModule,
    MatIconModule,
    MatDialogClose,
    MatDialogContent,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule
],
  templateUrl: './category-dialog.html',
  styleUrl: './category-dialog.css',
})
export class CategoryDialog {
  dialogRef = inject<MatDialogRef<CategoryDialog>>(MatDialogRef);
  data = inject<CategoryData>(MAT_DIALOG_DATA)

  action: number;
  dialogTitle: string;
  form: FormGroup;
  record: Category;

  private dialogService = inject(DialogService);
  private toast = inject(ToastService);
  private fb = inject(FormBuilder);

  constructor() {
    const data = this.data;

    this.dialogService.trackDialog(this.dialogRef);

    this.dialogRef.afterClosed().subscribe(result => {
      if (result?.forcedClose) {
        this.toast.info(result.message || 'Sesión finalizada');
      }
    });

    this.action = data.action;

    if (this.action === ActionType.EDIT) {
      this.dialogTitle = "Editar Categoria";
      this.record = data.data;
    } else {
      this.dialogTitle = "Nueva Categoria";
      this.record = new Category();
    }

    this.form = this.fb.group(
      {
        id: [this.record.id],
        name: ['', Validators.required]
      }
    );
  }

  submit() {}
}
