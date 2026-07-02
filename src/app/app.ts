import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Navbar } from './layouts/navbar/navbar';
import { Sidebar } from './layouts/sidebar/sidebar';
import { Footer } from './layouts/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Navbar,
    Sidebar,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}