  import { Component, inject, ViewChild } from '@angular/core';
  import { IonAccordionGroup } from '@ionic/angular';
  import { PrimeNG } from 'primeng/config';
  import Aura from '@primeuix/themes/aura';
  
  @Component({
    selector: 'app-root',
    templateUrl: 'app.component.html',
    styleUrls: ['app.component.scss'],
    standalone: false,
  })
  export class AppComponent {
    @ViewChild('accordionGroup', { static: false }) accordionGroup?: IonAccordionGroup;
    private readonly primeNg = inject(PrimeNG);
  
    public appPages = [
      { title: 'PANEL DE CONTROL', url: '/panel', icon: 'speedometer' },
      { title: 'GESTIONAR EMPRESA', url: '/empresa', icon: 'business' },
      { 
        title: 'CLIENTES', 
        url: '/clientes', 
        icon: 'people',
        children: [
          { title: 'Listado', url: '/clientes' },
          { title: 'Definir tarifas', url: '/clientes/tarifas' },
          { title: 'Definir grupos', url: '/clientes/grupos' },
        ]
      },
      { title: 'PROVEEDORES', url: '/proveedores', icon: 'people-circle' },
      { title: 'ARTÍCULOS', url: '/articulos', icon: 'book' },
      { title: 'VENTAS', url: '/ventas', icon: 'cart' },
      { title: 'DESCUENTOS', url: '/descuentos', icon: 'pricetag' },
      { title: 'COMPRAS', url: '/compras', icon: 'bag' },
      { title: 'CONTABILIDAD', url: '/contabilidad', icon: 'calculator' },
      { title: 'ZONAS DE PORTES', url: '/zonas', icon: 'car' },
    ];
    public menuCollapsed = false;
  
    constructor() {
      this.primeNg.setConfig({
        ripple: true,
        theme: {
          preset: Aura,
          options: {
            darkModeSelector: 'none'
          }
        },
      });
    }
  
    toggleMenu(): void {
      this.menuCollapsed = !this.menuCollapsed;
      const root = document.documentElement;
      if (this.menuCollapsed) {
        root.classList.add('sidebar-collapsed');
        if (this.accordionGroup) {
          this.accordionGroup.value = undefined;
        }
      } else {
        root.classList.remove('sidebar-collapsed');
      }
    }

    resetAccordionIfCollapsed(event?: any) {
      if (this.menuCollapsed && this.accordionGroup && event?.detail?.value) {
        // Prevent expanding if collapsed
        setTimeout(() => {
          this.accordionGroup!.value = undefined;
        }, 10);
      }
    }
  }
