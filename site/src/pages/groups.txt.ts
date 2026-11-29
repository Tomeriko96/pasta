import type { APIRoute } from 'astro';
import { groups } from '../lib/groups';
import { canonical, formatPrice } from '../lib/site';
import { copy } from '../i18n/copy';

export const GET: APIRoute = () => {
  const t = copy('en').groups;
  const p = (value: number) => formatPrice(value, 'en');
  const lunch = groups.arrivalTimes.filter((time) => time < '14:00');
  const dinner = groups.arrivalTimes.filter((time) => time >= '14:00');
  const window = (times: string[]) => `${times[0]}-${times[times.length - 1]}`;
  const menus = groups.menus.map((menu) => {
    const entry = menu.id === 'roma' ? t.menus.roma : t.menus.completa;
    return `- ${entry.name}: ${p(menu.price)} per person. ${entry.desc}`;
  });
  const extras = [
    `- Gluten-free pasta: ${p(groups.extras[0].price)} per person`,
    `- Extra antipasti board: ${p(groups.extras[1].price)} per person`,
    `- Takeaway: up to ${groups.maxGuests} portions, prepaid at ${p(groups.extras[2].price)} each, ready in 15 minutes`,
  ];
  const body = `# Groups at La Carbonara

${t.lead}

## Menus

${menus.join('\n')}
- Children up to ${groups.children.maxAge}: ${p(groups.children.price)}, ${t.courses(groups.children.courses)}

## Extras

${extras.join('\n')}

## Practical

- Group size: ${groups.minGuests} to ${groups.maxGuests} guests
- Arrival windows: ${window(lunch)} and ${window(dinner)}
- Arrival times: ${groups.arrivalTimes.join(', ')}
- Walking time: ${groups.walkMinutes} minutes from Amsterdam Central Station
- Table time: ${groups.policy.tableMinutesMin} to ${groups.policy.tableMinutesMax} minutes
- Alcohol policy: every drink is alcohol-free
- Leaders: one free leader per ${groups.policy.leaderPer} guests, up to ${groups.policy.leaderMax}
- Final numbers and menu choice: ${groups.policy.finalHours} hours before arrival
- Cancellation: up to ${groups.policy.cancelHours} hours before arrival, later ${groups.policy.cancelPercent}% of the menu total
- Deposit: ${p(groups.policy.depositAmount)}
- Service charge: ${groups.policy.serviceCharge ? 'yes' : 'no'}
- Invoice: ${groups.policy.invoice ? 'yes' : 'no'}
- Email: ${groups.email}
- Page: ${canonical('groups', 'en')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
