import {Component, EnvironmentInjector, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonIcon, IonLabel,
  IonTabBar,
  IonTabButton,
  IonTabs
} from '@ionic/angular/standalone';
import {TranslateModule, TranslatePipe} from "@ngx-translate/core";
import {addIcons} from "ionicons";
import {ellipse, square, triangle} from "ionicons/icons";
import {TranslateConfigService} from "../../services/translate-config-service";

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  imports: [ CommonModule, FormsModule, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, TranslatePipe, TranslateModule]
})
export class TabsPage{
  public environmentInjector = inject(EnvironmentInjector);
  private translateConfigService: TranslateConfigService = inject(TranslateConfigService);
  language!: any;

  constructor() {
    this.translateConfigService.getDefaultLanguage();
    this.language = this.translateConfigService.getCurrentLang();
    addIcons({triangle, square, ellipse})
  }

}
