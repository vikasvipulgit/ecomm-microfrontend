import 'zone.js';
import '@angular/compiler';
import { mount } from './mount';

const root = document.getElementById('root');
if (root) {
  mount(root);
}
