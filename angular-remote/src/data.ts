export type Deal = { id: string; title: string; price: string; description: string };

export function getDeals(): Deal[] {
  return [
    { id: 'd1', title: 'Starter Kit', price: '$29', description: 'Basics for new customers.' },
    { id: 'd2', title: 'Pro Bundle', price: '$79', description: 'Best value for teams.' },
    { id: 'd3', title: 'Holiday Pack', price: '$49', description: 'Limited-time seasonal offer.' },
  ];
}
