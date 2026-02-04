import {inject, Injectable} from '@angular/core';
import {TranslateService} from "@ngx-translate/core";

@Injectable({
  providedIn: 'root',
})
export class TranslateConfigService {
  private translate: TranslateService = inject(TranslateService);
  currentLang!: any;

  constructor() {
    this.currentLang = localStorage.getItem('lang');
  }

  getDefaultLanguage() {
    if (this.currentLang) {
      this.translate.setDefaultLang(this.currentLang);
    }else {
      localStorage.setItem('lang', this.translate.getBrowserLang()!);
      this.currentLang = this.translate.getBrowserLang();
      this.translate.setDefaultLang(this.currentLang);
    }
  }

  setLanguage(lang: string) {
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
  }

  getCurrentLang() {
    return localStorage.getItem('lang');
  }
}
