import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  ActionSheetController,
  IonButton,
  IonButtons, IonCard, IonCardContent,
  IonContent,
  IonHeader, IonIcon,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {TranslateConfigService} from "../../services/translate-config-service";
import {TranslatePipe} from "@ngx-translate/core";

@Component({
  selector: 'app-tab3',
  templateUrl: './tab3.page.html',
  styleUrls: ['./tab3.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonButtons, IonCard, IonCardContent, IonIcon, TranslatePipe]
})
export class Tab3Page {

  language: any;
  private translateConfigService: TranslateConfigService = inject(TranslateConfigService);
  public actionSheetCtrl: ActionSheetController = inject(ActionSheetController);

  constructor() {
    this.translateConfigService.getDefaultLanguage();
    this.language = this.translateConfigService.getCurrentLang();
  }

  async changeLanguage() {
    const actionSheet =
      await this.actionSheetCtrl.create({
        header: 'Languages',
        buttons: [
          {
            text: 'English',
            icon: 'language-outline',
            handler: () => {
              this.language = 'en';
              this.translateConfigService.setLanguage(this.language);
            }
          }, {
            text: 'Spanish',
            icon: 'language-outline',
            handler: () => {
              this.language = 'es';
              this.translateConfigService.setLanguage(this.language);
            }
          }, {
            text: 'Arabic',
            icon: 'language-outline',
            handler: () => {
              this.language = 'ar';
              this.translateConfigService.setLanguage(this.language);
            }
          }, {
            text: 'Cancel',
            role: 'cancel',
            icon: 'close'
          }
        ]
      });
    await actionSheet.present();

    const {role, data} = await actionSheet.onDidDismiss();
    console.log('Role y Data: ', role, data);
  }


}
