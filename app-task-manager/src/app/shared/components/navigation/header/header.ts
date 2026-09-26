import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { UserProfile } from '../../../../core/models/user-profile';

@Component({
  selector: 'app-header',
  imports: [
    MatToolbar,
    MatIcon,
    MatMenuModule,
    MatDivider,
    MatButtonModule,
    RouterLink
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  @Input() public fixedInViewport!: boolean;
  @Output() public sidenavToggle = new EventEmitter();

  userProfile!: UserProfile;

  constructor(
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.auth.userProfile$.subscribe((user) => {
      this.userProfile = user!;
    });
  }

  public onToggleSidenav = () => {
    if (!this.fixedInViewport) {
      this.sidenavToggle.emit();
    }
  }

  public signOut() : void {
    this.auth.logout();
  }
}
