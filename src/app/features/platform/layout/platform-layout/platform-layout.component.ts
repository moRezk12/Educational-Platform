import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '../../../../shared/components/footer/footer.component';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-platform-layout',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './platform-layout.component.html',
  styleUrl: './platform-layout.component.css',
})
export class PlatformLayoutComponent {}
