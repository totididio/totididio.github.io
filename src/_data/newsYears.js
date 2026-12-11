import { readFileSync } from "node:fs";

// Splits news.json by year. The current year (in Rome) feeds /news/; every earlier
// year gets its own archive page, /news/YYYY/. On 1 January a scheduled build runs,
// so last year's items move to their archive without anyone touching the data.
export default function () {
  const { items } = JSON.parse(readFileSync(new URL("./news.json", import.meta.url), "utf8"));
  // NEWS_YEAR=2027 npm run build previews how the pages will look next year.
  const current = Number(
    process.env.NEWS_YEAR ||
      new Intl.DateTimeFormat("en-GB", { year: "numeric", timeZone: "Europe/Rome" }).format(new Date()),
  );
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));
  const byYear = new Map();
  for (const item of sorted) {
    const y = Number(item.date.slice(0, 4));
    if (!byYear.has(y)) byYear.set(y, []);
    byYear.get(y).push(item);
  }
  const archive = [...byYear.keys()]
    .filter((y) => y < current)
    .sort((a, b) => b - a)
    .map((year) => ({ year, items: byYear.get(year) }));
  return { current, items: byYear.get(current) || [], archive };
}
