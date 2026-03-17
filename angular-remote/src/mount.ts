import 'zone.js';
import '@angular/compiler';
import { createApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';

export async function mount(el: Element) {
  const appRef = await createApplication({ providers: [] });
  appRef.bootstrap(AppComponent, el);
  return () => appRef.destroy();
}
