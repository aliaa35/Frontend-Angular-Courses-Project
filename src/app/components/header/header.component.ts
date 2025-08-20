import { Component} from '@angular/core';
// import { DarkModeService } from '../../services/dark-mode.service';
import {faMoon,faSun,faLanguage,faBars,faTimes} from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  isDarkMode = false;
  isMenuOpen = false;

  faMoon = faMoon;
  faSun = faSun;
  faBars = faBars;
  faTimes = faTimes;
  faLanguage = faLanguage;

  // constructor(private darkModeService: DarkModeService) {
  //   this.darkModeService.darkMode$.subscribe(mode => this.isDarkMode = mode);
  // }

  // toggleDarkMode() {
  //   this.darkModeService.toggleDarkMode();
  // }
}

