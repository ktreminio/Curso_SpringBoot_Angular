import { inject, Injectable } from "@angular/core";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";

@Injectable({ providedIn: 'root'})
export class DialogService {
  private matDialog = inject(MatDialog);

  private openDialogs: MatDialogRef<any>[] = [];

  trackDialog(dialogRef: MatDialogRef<any>): void {
    this.openDialogs.push(dialogRef);
    dialogRef.afterClosed().subscribe(() => {
      this.removeDialog(dialogRef);
    });
  }

  closeAllDialogs(): void {
    this.openDialogs.slice().forEach(dialog => {
      try {
        // Cierra con estructura de respuesta estándar
        dialog.close({
          statusCode: 499, // Código personalizado para cierre por logout
          message: 'Diálogo cerrado por cierre de sesión',
          forcedClose: true
        });
      } catch (e) {
        console.warn('Error al cerrar diálogo:', e);
        dialog.close(); // Fallback seguro
      }
    });
    this.openDialogs = [];
    this.matDialog.closeAll(); // Doble seguridad
  }

  private removeDialog(dialogRef: MatDialogRef<any>): void {
    this.openDialogs = this.openDialogs.filter(d => d !== dialogRef);
  }
}
