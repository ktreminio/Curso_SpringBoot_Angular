import { Component, OnInit, ViewChild } from '@angular/core';
import { Header } from "../navigation/header/header";
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatDrawerMode, MatSidenav, MatSidenavContainer } from '@angular/material/sidenav';
import { map } from 'rxjs';
import { Sidenav } from "../navigation/sidenav/sidenav";

@Component({
  selector: 'app-admin-layout',
  imports: [
    Header,
    MatSidenav,
    MatSidenavContainer,
    Sidenav
],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout implements OnInit {
  // @ViewChild obtiene una referencia al componente MatSidenav que está en el HTML.
  @ViewChild('sidenav') sidenav!: MatSidenav;

  fixedInViewport = true; // indica si el menú queda fijo.
  mode: MatDrawerMode = 'side'; //define cómo aparece. 'side': el menú siempre está visible al lado. 'over': el menú aparece encima del contenido.
  opened = true; // indica si inicia abierto.
  layoutGap = '64'; // espacio que deja el contenido.

  constructor(
    private bpo: BreakpointObserver // Observa el tamaño de la pantalla para saber si estamos en computadora, tablet o celular.
  ){}

  ngOnInit(): void {

    // Aquí empieza a observar todos los tamaños de pantalla.
    const breakpoints = (Object as any).values(Breakpoints);
    this.bpo.observe(breakpoints)
    .pipe(map(bst => bst.matches)) // map forma parte de RxJS, que se usa para transformar los datos que emite un observable.
    .subscribe(matched => {
      this.determineSidenavMode();
      this.determineLayoutGap();
    });
  }

  private determineSidenavMode(): void {
    if (
      this.isExtraSmallDevice() ||
      this.isSmallDevice()
    ) {
      this.fixedInViewport = false;
      this.mode = 'over';
      this.opened = false;
      return;
    } else {
      this.fixedInViewport = true;
      this.mode = 'side';
      if (this.sidenav) {
        this.sidenav.open();
      }
    }
  }

  private determineLayoutGap(): void {
    this.layoutGap = '64';
  }

  public isExtraSmallDevice(): boolean {
    return this.bpo.isMatched(Breakpoints.XSmall);
  }

  public isSmallDevice(): boolean {
    return this.bpo.isMatched(Breakpoints.Small);
  }
}
