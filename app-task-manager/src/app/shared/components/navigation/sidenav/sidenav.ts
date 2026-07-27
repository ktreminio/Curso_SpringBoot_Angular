import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatListItem, MatNavList } from '@angular/material/list';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [
    MatNavList,
    MatIcon,
    MatListItem,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.css',
})
export class Sidenav {
  @Input() public fixedInViewport!: boolean;
  @Output() sidenavClose = new EventEmitter();

  public onSidenavClose = () => {
    if (!this.fixedInViewport) {
      this.sidenavClose.emit();
    }
  }
}
