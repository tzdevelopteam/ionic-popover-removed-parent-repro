import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { IonApp } from '@ionic/angular/ion-app';
import { IonButton } from '@ionic/angular/ion-button';
import { IonContent } from '@ionic/angular/ion-content';
import { IonModal } from '@ionic/angular/ion-modal';
import { IonPopover } from '@ionic/angular/ion-popover';
import { provideIonicAngular } from '@ionic/angular/provide';

@Component({
  selector: 'app-with-popover',
  imports: [IonButton, IonPopover],
  template: `
    <ion-button id="open-popover">Open popover</ion-button>
    <ion-popover trigger="open-popover">
      <ng-template><p id="popover-text">Popover content</p></ng-template>
    </ion-popover>
  `,
})
export class WithPopover {}

@Component({
  selector: 'app-with-modal',
  imports: [IonButton, IonModal],
  template: `
    <ion-button id="open-modal">Open modal</ion-button>
    <ion-modal trigger="open-modal">
      <ng-template><p>Modal content</p></ng-template>
    </ion-modal>
  `,
})
export class WithModal {}

@Component({
  selector: 'app-root',
  imports: [IonApp, IonContent, WithPopover, WithModal],
  template: `
    <ion-app>
      <ion-content class="ion-padding">
        <p>Open an overlay. The component that holds it is removed three seconds later.</p>
        <div (click)="removeSoon('popover')">
          @if (shown() !== 'popover-removed') {
            <app-with-popover />
          }
        </div>
        <div (click)="removeSoon('modal')">
          @if (shown() !== 'modal-removed') {
            <app-with-modal />
          }
        </div>
        <p id="state">{{ shown() }}</p>
      </ion-content>
    </ion-app>
  `,
})
export class AppComponent {
  readonly shown = signal('both shown');

  removeSoon(which: 'popover' | 'modal') {
    setTimeout(() => this.shown.set(`${which}-removed`), 3000);
  }
}

bootstrapApplication(AppComponent, { providers: [provideIonicAngular()] });
