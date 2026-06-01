import { Component, ViewChild } from '@angular/core';
import { IgxGridComponent } from 'igniteui-angular/grids/grid';
import {
  IgxColumnComponent
} from 'igniteui-angular/grids/core';
import { registerLocaleData } from '@angular/common';
import localeJa from '@angular/common/locales/ja';
import { IgxResourceStringsJA } from 'igniteui-angular-i18n';
import { registerI18n, setCurrentI18n } from 'igniteui-angular/core';
import { DATA } from './data/nwindData';

@Component({
  selector: 'app-root',
  imports: [    
    IgxGridComponent,
    IgxColumnComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  @ViewChild('grid1', { read: IgxGridComponent, static: true })
  public grid1: IgxGridComponent;

  public data: any[];

  protected gridStrings = {
    igx_grid_filter_true: '✓',
    igx_grid_filter_false: '✕',
  };

  public ngOnInit(): void {
    registerLocaleData(localeJa);
    registerI18n(IgxResourceStringsJA, "ja");
    setCurrentI18n("ja");
    this.data = DATA;
  }
}
