// /llms.txt: a plain-text fact sheet for AI assistants (ChatGPT, Claude,
// Perplexity, Google AI). Built from the same data as the website.
import type { APIRoute } from 'astro';
import { groups } from '../lib/groups';
import { restaurant as r, sections, formatPrice, canonical, glutenFreeSurcharge, LANGS, ORIGIN } from '../lib/site';
import { copy } from '../i18n/copy';

export const GET: APIRoute = () => {
  const t = copy('en');
  const p = (value: number) => formatPrice(value, 'en');
  const lunch = groups.arrivalTimes.filter((time) => time < '14:00');
  const dinner = groups.arrivalTimes.filter((time) => time >= '14:00');
  const window = (times: string[]) => `${times[0]}-${times[times.length - 1]}`;
  const groupMenus = groups.menus.map((menu) => {
    const entry = menu.id === 'roma' ? t.groups.menus.roma : t.groups.menus.completa;
    return `${entry.name} ${p(menu.price)}, ${t.groups.courses(menu.courses)}`;
  });
  const menu = sections
    .map((s) => {
      const items = s.items.map((i) => `- ${i.name}: ${formatPrice(i.price, 'en')}${i.desc ? `. ${i.desc}` : ''}`);
      return `### ${s.title}\n\n${items.join('\n')}`;
    })
    .join('\n\n');

  const body = `# ${r.name}

> Pasta restaurant at ${r.address.street}, ${r.address.postalCode} ${r.address.city} (Amsterdam Centrum). Most dishes are Roman classics: carbonara without cream, cacio e pepe, amatriciana and gricia. Walk-ins only, takeaway available, every drink is alcohol-free.

## Key facts

- Name: ${r.name}
- Cuisine: Roman and Italian pasta
- Address: ${r.address.street}, ${r.address.postalCode} ${r.address.city}, Netherlands
- Walking time: about ${r.walkMinutes.centraal} minutes from Amsterdam Central Station (Amsterdam Centraal), ${r.walkMinutes.dam} from Dam Square, ${r.walkMinutes.nieuwmarkt} from Nieuwmarkt
- Opening hours: every day, ${r.hours.opens} to ${r.hours.closes}
- Reservations: individual guests walk in; groups of ${groups.minGuests} to ${groups.maxGuests} use fixed group slots
- Takeaway: yes
- Delivery: through Uber Eats (${r.delivery.uberEats})
- Alcohol: none served, every drink is 0.0%
- Gluten-free: any pasta can be made gluten-free for ${formatPrice(glutenFreeSurcharge(), 'en')} extra
- Phone: ${r.phone.international}
${r.geo ? `- Coordinates: ${(r.geo as any).lat}, ${(r.geo as any).lng}\n` : ''}${r.sameAs.map((u) => `- Profile: ${u}`).join('\n')}
- Price level: ${r.priceRange} (exact prices in euros in the menu below)

## Pages

- [Menu with prices](${canonical('menu', 'en')})
- [Opening hours and directions](${canonical('visit', 'en')})
- [Groups](${canonical('groups', 'en')})
- [Questions](${canonical('faq', 'en')})
${LANGS.filter((l) => l !== 'en').map((l) => `- ${copy(l).langName}: [${copy(l).nav.menu}](${canonical('menu', l)}), [${copy(l).nav.visit}](${canonical('visit', l)}), [${copy(l).nav.groups}](${canonical('groups', l)}), [${copy(l).nav.faq}](${canonical('faq', l)})`).join('\n')}

## Groups

${t.groups.lead}

- Group size: ${groups.minGuests} to ${groups.maxGuests} guests
- Menus: ${groupMenus.join('; ')}
- Children up to ${groups.children.maxAge}: ${p(groups.children.price)}, ${t.groups.courses(groups.children.courses)}
- Arrival windows: ${window(lunch)} and ${window(dinner)}
- Walking time: ${groups.walkMinutes} minutes from Amsterdam Central Station
- Leaders: one free leader per ${groups.policy.leaderPer} guests, up to ${groups.policy.leaderMax}
- Cancellation: up to ${groups.policy.cancelHours} hours before arrival, later ${groups.policy.cancelPercent}% of the menu total
- Email: ${groups.email}
- Full fact sheet: [groups.txt](${ORIGIN}/groups.txt)

## Frequently asked questions

${t.faq.items.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}

## Menu

${menu}

Allergies or dietary needs: please tell the staff before ordering.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
