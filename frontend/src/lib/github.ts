/**
 * Public GitHub contribution calendar, read from the same page GitHub's own profile
 * graph uses (no token needed). Cached for 6 hours. Returns null if GitHub is
 * unreachable or the markup changes, and the section simply doesn't render.
 */
export interface ContributionDay {
  date: string;
  level: number; // 0-4, GitHub's own intensity buckets
  count: number;
}

export interface Contributions {
  days: ContributionDay[];
  total: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  busiest: ContributionDay | null;
}

const attr = (tag: string, name: string) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];

export async function getContributions(user: string): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      next: { revalidate: 21600 },
      headers: { "User-Agent": "Mozilla/5.0 (contribution graph)" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const html = await res.text();

    // exact counts live in tooltips linked to each cell by id
    const counts = new Map<string, number>();
    for (const m of html.matchAll(/for="(contribution-day-component-\d+-\d+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
      counts.set(m[1], Number(m[2].match(/^(\d+) contribution/)?.[1] ?? 0));
    }

    const days: ContributionDay[] = [];
    for (const m of html.matchAll(/<td\b[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
      const date = attr(m[0], "data-date");
      const id = attr(m[0], "id");
      const level = Number(attr(m[0], "data-level") ?? 0);
      if (date && id) days.push({ date, level, count: counts.get(id) ?? 0 });
    }
    if (days.length < 300) return null;
    days.sort((a, b) => a.date.localeCompare(b.date));

    let longest = 0;
    let run = 0;
    for (const d of days) {
      run = d.count > 0 ? run + 1 : 0;
      longest = Math.max(longest, run);
    }
    // current streak: counted back from today (today itself may not have commits yet)
    let current = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].count > 0) current++;
      else if (i < days.length - 1) break;
    }

    return {
      days,
      total: days.reduce((s, d) => s + d.count, 0),
      activeDays: days.filter((d) => d.count > 0).length,
      longestStreak: longest,
      currentStreak: current,
      busiest: days.reduce<ContributionDay | null>((b, d) => (!b || d.count > b.count ? d : b), null),
    };
  } catch {
    return null;
  }
}
