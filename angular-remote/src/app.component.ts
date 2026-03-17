import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'angular-remote-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <h2>Deals (Angular Remote)</h2>
      <p class="muted">This block is rendered by the Angular micro frontend.</p>
      <div class="grid">
        <article *ngFor="let item of deals" class="card">
          <div class="title">{{ item.title }}</div>
          <div class="price">{{ item.price }}</div>
          <div class="desc">{{ item.description }}</div>
        </article>
      </div>
    </section>
  `,
  styles: [
    `
      .panel { padding: 16px; border: 1px solid #e3e3e3; border-radius: 10px; background: #fafafa; }
      .muted { color: #666; margin-top: 4px; }
      .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-top: 12px; }
      .card { padding: 12px; border-radius: 8px; background: white; border: 1px solid #eee; }
      .title { font-weight: 600; }
      .price { color: #0a7; margin: 6px 0; }
      .desc { color: #444; font-size: 0.95rem; }
    `,
  ],
})
export class AppComponent {
  deals = [
    { title: 'Starter Kit', price: '$29', description: 'Basics for new customers.' },
    { title: 'Pro Bundle', price: '$79', description: 'Best value for teams.' },
    { title: 'Holiday Pack', price: '$49', description: 'Limited-time seasonal offer.' },
  ];
}
