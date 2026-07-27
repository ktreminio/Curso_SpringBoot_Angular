import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { Header } from "../navigation/header/header";
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatDrawerMode, MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { Sidenav } from "../navigation/sidenav/sidenav";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  imports: [
    Header,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    RouterOutlet,
    Sidenav
],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout implements OnInit, AfterViewInit {
  // @ViewChild obtiene una referencia al componente MatSidenav que está en el HTML.
  @ViewChild('sidenav') sidenav!: MatSidenav;

  fixedInViewport = true; // indica si el menú queda fijo.
  mode: MatDrawerMode = 'side'; //define cómo aparece. 'side': el menú siempre está visible al lado. 'over': el menú aparece encima del contenido.
  layoutGap = '64'; // espacio que deja el contenido.

  constructor(
    private bpo: BreakpointObserver // Observa el tamaño de la pantalla para saber si estamos en computadora, tablet o celular.
  ){}

  ngOnInit(): void {
    // Aquí empieza a observar todos los tamaños de pantalla.
    this.bpo.observe([
        Breakpoints.XSmall,
        Breakpoints.Small
    ]).subscribe(() => {
      this.determineSidenavMode();
    });
  }

  ngAfterViewInit(): void {
    this.determineSidenavMode();
  }

  private determineSidenavMode(): void {
    if (this.isExtraSmallDevice() || this.isSmallDevice()) {

      this.fixedInViewport = false;
      this.mode = 'over';

      if (this.sidenav) {
        this.sidenav.close();
      }

      return;
    }

    this.fixedInViewport = true;
    this.mode = 'side';

    if (this.sidenav) {
      this.sidenav.open();
    }
  }

  public isExtraSmallDevice(): boolean {
    return this.bpo.isMatched(Breakpoints.XSmall);
  }

  public isSmallDevice(): boolean {
    return this.bpo.isMatched(Breakpoints.Small);
  }
}
