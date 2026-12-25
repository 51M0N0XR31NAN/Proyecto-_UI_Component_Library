import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UiFooter, UiHeader, UiRail, UiSidebar } from 'ui-lib';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, UiHeader, UiRail, UiSidebar, UiFooter],
  templateUrl: './home.html',
})
export class Home {}