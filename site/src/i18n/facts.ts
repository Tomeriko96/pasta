// Facts that the copy in every language fills in. They come from the data
// files, so prices, hours and walking times are never typed by hand.
import groupsData from '../data/groups.json';
import { restaurant as r, section, findItem, formatPrice, glutenFreeSurcharge, type Lang } from '../lib/site';

export type Faq = { q: string; a: string };

/** 12:00 everywhere, except French, which writes 12 h (and 12 h 30). */
function time(hhmm: string, lang: Lang) {
  if (lang !== 'fr') return hhmm;
  const [h, m] = hhmm.split(':');
  return m === '00' ? `${Number(h)}\u00a0h` : `${Number(h)}\u00a0h\u00a0${m}`;
}

export function facts(lang: Lang) {
  const p = (v: number) => formatPrice(v, lang);
  const pasta = section('pasta').items.map((i) => i.price);
  const lunchTimes = groupsData.arrivalTimes.filter((time) => time < '14:00');
  const dinnerTimes = groupsData.arrivalTimes.filter((time) => time >= '14:00');
  const window = (times: string[]) => `${times[0]}-${times[times.length - 1]}`;
  return {
    open: time(r.hours.opens, lang),
    close: time(r.hours.closes, lang),
    street: r.address.street,
    address: `${r.address.street}, ${r.address.postalCode} ${r.address.city}`,
    phone: r.phone.display,
    gf: p(glutenFreeSurcharge()),
    carbonara: p(findItem('La Carbonara').price),
    spritz: p(section('spritz').items[0].price),
    minPasta: p(Math.min(...pasta)),
    maxPasta: p(Math.max(...pasta)),
    walk: r.walkMinutes,
    groups: {
      min: groupsData.minGuests,
      max: groupsData.maxGuests,
      email: groupsData.email,
      roma: p(groupsData.menus[0].price),
      completa: p(groupsData.menus[1].price),
      romaCourses: groupsData.menus[0].courses,
      completaCourses: groupsData.menus[1].courses,
      child: p(groupsData.children.price),
      childMaxAge: groupsData.children.maxAge,
      childCourses: groupsData.children.courses,
      gf: p(groupsData.extras[0].price),
      antipasti: p(groupsData.extras[1].price),
      takeaway: p(groupsData.extras[2].price),
      lunchWindow: window(lunchTimes),
      dinnerWindow: window(dinnerTimes),
      walk: groupsData.walkMinutes,
      finalHours: groupsData.policy.finalHours,
      cancelHours: groupsData.policy.cancelHours,
      cancelPercent: groupsData.policy.cancelPercent,
      leaderPer: groupsData.policy.leaderPer,
      leaderMax: groupsData.policy.leaderMax,
      deposit: p(groupsData.policy.depositAmount),
      tableMinutesMin: groupsData.policy.tableMinutesMin,
      tableMinutesMax: groupsData.policy.tableMinutesMax,
    },
  };
}

export type Facts = ReturnType<typeof facts>;
