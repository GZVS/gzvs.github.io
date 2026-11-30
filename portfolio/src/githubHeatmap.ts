import { DATA } from "./data";
import { esc } from "./renderers";

export interface CommitRecord {
  sha: string;
  repo: string;
  repoFull: string;
  dateKey: string; // YYYY-MM-DD (UTC)
  isoDate: string;
  message: string;
  url: string;
}

export interface GithubActivityDataset {
  username: string;
  fetchedAt: number;
  reposScanned: string[];
  commits: CommitRecord[];
  partialRateLimit: boolean;
}

export interface GithubHeatmapOpts {
  username?: string;
  getMotionOn: () => boolean;
  showTip: (rect: DOMRect, text: string, immediate: boolean) => void;
  hideTip: () => void;
  registerCleanup: (fn: () => void) => void;
}

interface GithubRepoApi {
  name: string;
  full_name: string;
  pushed_at: string | null;
  size: number;
  fork: boolean;
}

interface GithubCommitApi {
  sha?: string;
  commit?: {
    message?: string;
    author?: { date?: string; name?: string };
    committer?: { date?: string; name?: string };
  };
  author?: { login?: string } | null;
}

interface GithubEventApi {
  type?: string;
  created_at?: string;
  repo?: { name?: string };
  payload?: {
    head?: string;
    push_id?: number;
    commits?: Array<{ sha?: string; message?: string; url?: string }>;
  };
}

const CACHE_KEY = "gzvs.ghHeatmap.v2";
const REPOSITORY_SLUG = /^[\w.-]+\/[\w.-]+$/;
const COMMIT_SHA = /^[a-f0-9]{40,64}$/i;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes to stay well under GitHub's 60 req/hr unauthenticated limit
const MAX_WEEKS = 26;
const MAX_REPOS_TO_SCAN = 9;

// 5-step RASTER intensity ramp on `ink` (#0A0A0A) surface
const LEVEL_FILLS = [
  "#161616",          // 0 commits (outlined dark cell)
  DATA.tokens.green,  // 1 (low)
  DATA.tokens.blue,   // 2 (medium)
  DATA.tokens.lavender, // 3 (high)
  DATA.tokens.sodium  // 4 (peak)
];

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

function toUtcDateKey(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatReadableDate(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  if (!y || !m || !d) return dateKey;
  return `${String(d).padStart(2, "0")} ${MONTH_NAMES[m - 1] || ""} ${y}`;
}

function formatShortTime(ts: number): string {
  const d = new Date(ts);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function readCache(username: string): GithubActivityDataset | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GithubActivityDataset;
    if (
      !parsed ||
      parsed.username.toLowerCase() !== username.toLowerCase() ||
      !Array.isArray(parsed.commits) ||
      typeof parsed.fetchedAt !== "number"
    ) {
      return null;
    }
    if (Date.now() - parsed.fetchedAt > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(data: GithubActivityDataset) {
  try {
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota/privacy errors
  }
}

async function fetchGithubActivity(
  username: string,
  signal: AbortSignal,
  forceRefresh: boolean
): Promise<GithubActivityDataset> {
  if (!forceRefresh) {
    const cached = readCache(username);
    if (cached) return cached;
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json"
  };

  const now = new Date();
  const sinceDate = new Date(now.getTime() - (MAX_WEEKS * 7 + 7) * 86400 * 1000);
  const sinceIso = sinceDate.toISOString();

  const reposUrl = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=12&type=owner`;
  const reposRes = await fetch(reposUrl, { headers, signal });

  if (reposRes.status === 403 || reposRes.status === 429) {
    const resetHeader = reposRes.headers.get("x-ratelimit-reset");
    const resetAt = resetHeader ? new Date(Number(resetHeader) * 1000) : null;
    const resetText = resetAt ? ` Resets around ${formatShortTime(resetAt.getTime())}.` : "";
    throw new Error(`GitHub API rate limit reached for this network.${resetText}`);
  }
  if (!reposRes.ok) {
    throw new Error(`GitHub REST API returned HTTP ${reposRes.status}.`);
  }

  const reposJson = (await reposRes.json()) as GithubRepoApi[];
  const ownerPrefix = username.toLowerCase() + "/";
  const ownsRepository = (slug: string) => REPOSITORY_SLUG.test(slug) && slug.toLowerCase().startsWith(ownerPrefix);
  const recentRepos = (Array.isArray(reposJson) ? reposJson : [])
    .filter(r => r && ownsRepository(r.full_name) && r.size > 0 && r.pushed_at && new Date(r.pushed_at).getTime() >= sinceDate.getTime())
    .slice(0, MAX_REPOS_TO_SCAN);

  const commitMap = new Map<string, CommitRecord>();
  let partialRateLimit = false;

  // Fetch per-repo commits in parallel + public events as supplemental coverage
  const repoPromises = recentRepos.map(async repo => {
    const params = new URLSearchParams({ since: sinceIso, author: username, per_page: "100" });
    const url = `https://api.github.com/repos/${repo.full_name}/commits?${params}`;
    const res = await fetch(url, { headers, signal });
    if (res.status === 403 || res.status === 429) {
      partialRateLimit = true;
      return;
    }
    if (!res.ok) return;
    const list = (await res.json()) as GithubCommitApi[];
    if (!Array.isArray(list)) return;

    for (const item of list) {
      const sha = item.sha;
      const iso = item.commit?.author?.date || item.commit?.committer?.date;
      if (!sha || !COMMIT_SHA.test(sha) || !iso) continue;
      const dt = new Date(iso);
      if (Number.isNaN(dt.getTime())) continue;
      const firstLine = (item.commit?.message || "Commit").split("\n")[0].trim();
      commitMap.set(sha, {
        sha,
        repo: repo.name,
        repoFull: repo.full_name,
        dateKey: toUtcDateKey(dt),
        isoDate: iso,
        message: firstLine || "Commit",
        url: `https://github.com/${repo.full_name}/commit/${sha}`
      });
    }
  });

  const eventsPromise = (async () => {
    try {
      const evUrl = `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=100`;
      const res = await fetch(evUrl, { headers, signal });
      if (res.status === 403 || res.status === 429) {
        partialRateLimit = true;
        return;
      }
      if (!res.ok) return;
      const events = (await res.json()) as GithubEventApi[];
      if (!Array.isArray(events)) return;

      for (const ev of events) {
        if (ev.type !== "PushEvent" || !ev.created_at) continue;
        const dt = new Date(ev.created_at);
        if (Number.isNaN(dt.getTime()) || dt.getTime() < sinceDate.getTime()) continue;
        const repoFull = ev.repo?.name;
        if (!repoFull || !ownsRepository(repoFull)) continue;
        const repoShort = repoFull.split("/")[1];

        if (Array.isArray(ev.payload?.commits) && ev.payload.commits.length > 0) {
          for (const c of ev.payload.commits) {
            const sha = c.sha;
            if (!sha || !COMMIT_SHA.test(sha) || commitMap.has(sha)) continue;
            commitMap.set(sha, {
              sha,
              repo: repoShort,
              repoFull,
              dateKey: toUtcDateKey(dt),
              isoDate: ev.created_at,
              message: (c.message || "Push commit").split("\n")[0].trim(),
              url: `https://github.com/${repoFull}/commit/${sha}`
            });
          }
        } else if (ev.payload?.head) {
          const headSha = ev.payload.head;
          if (COMMIT_SHA.test(headSha) && !commitMap.has(headSha)) {
            commitMap.set(headSha, {
              sha: headSha,
              repo: repoShort,
              repoFull,
              dateKey: toUtcDateKey(dt),
              isoDate: ev.created_at,
              message: `Push to ${repoShort}`,
              url: `https://github.com/${repoFull}/commit/${headSha}`
            });
          }
        }
      }
    } catch {
      // Supplemental feed failure is non-fatal when repo commits succeed
    }
  })();

  await Promise.allSettled([...repoPromises, eventsPromise]);

  const commits = Array.from(commitMap.values()).sort(
    (a, b) => new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime()
  );

  const dataset: GithubActivityDataset = {
    username,
    fetchedAt: Date.now(),
    reposScanned: recentRepos.map(r => r.name),
    commits,
    partialRateLimit
  };

  if (commits.length > 0 || !partialRateLimit) {
    writeCache(dataset);
  }
  return dataset;
}

interface DayCell {
  dateKey: string;
  weekIdx: number;
  dayIdx: number; // 0 = Sun .. 6 = Sat
  inFuture: boolean;
  count: number;
  repos: Map<string, number>;
}

function buildCalendarGrid(weeksCount: number, commits: CommitRecord[]): {
  weeks: DayCell[][];
  monthLabels: Array<{ weekIdx: number; label: string }>;
  totalCommits: number;
  activeDays: number;
  peakDay: { dateKey: string; count: number } | null;
  longestStreak: number;
  maxCount: number;
  startKey: string;
  endKey: string;
} {
  // Align to UTC Sunday..Saturday weeks ending on the current week
  const todayUtc = new Date();
  const todayMidnight = new Date(
    Date.UTC(todayUtc.getUTCFullYear(), todayUtc.getUTCMonth(), todayUtc.getUTCDate())
  );
  const todayKey = toUtcDateKey(todayMidnight);
  const todayDow = todayMidnight.getUTCDay(); // 0..6

  // Saturday of the current week
  const endSaturday = new Date(todayMidnight.getTime() + (6 - todayDow) * 86400 * 1000);
  // Sunday `weeksCount` weeks back
  const startSunday = new Date(endSaturday.getTime() - (weeksCount * 7 - 1) * 86400 * 1000);
  const startKey = toUtcDateKey(startSunday);

  // Aggregate commits by dateKey inside [startKey, todayKey]
  const byDay = new Map<string, { count: number; repos: Map<string, number> }>();
  for (const c of commits) {
    if (c.dateKey < startKey || c.dateKey > todayKey) continue;
    let bucket = byDay.get(c.dateKey);
    if (!bucket) {
      bucket = { count: 0, repos: new Map<string, number>() };
      byDay.set(c.dateKey, bucket);
    }
    bucket.count++;
    bucket.repos.set(c.repo, (bucket.repos.get(c.repo) || 0) + 1);
  }

  const weeks: DayCell[][] = [];
  const monthLabels: Array<{ weekIdx: number; label: string }> = [];
  let lastMonth = -1;

  let totalCommits = 0;
  let activeDays = 0;
  let peakDay: { dateKey: string; count: number } | null = null;
  let maxCount = 0;
  let longestStreak = 0;
  let currentStreak = 0;

  for (let w = 0; w < weeksCount; w++) {
    const col: DayCell[] = [];
    for (let d = 0; d < 7; d++) {
      const dt = new Date(startSunday.getTime() + (w * 7 + d) * 86400 * 1000);
      const key = toUtcDateKey(dt);
      const inFuture = key > todayKey;
      const bucket = inFuture ? undefined : byDay.get(key);
      const count = bucket ? bucket.count : 0;

      if (!inFuture) {
        totalCommits += count;
        if (count > 0) {
          activeDays++;
          currentStreak++;
          if (currentStreak > longestStreak) longestStreak = currentStreak;
          if (count > maxCount) {
            maxCount = count;
            peakDay = { dateKey: key, count };
          }
        } else {
          currentStreak = 0;
        }
      }

      col.push({
        dateKey: key,
        weekIdx: w,
        dayIdx: d,
        inFuture,
        count,
        repos: bucket ? bucket.repos : new Map<string, number>()
      });
    }

    // Label month when first day of column enters a new month (skip crowding col 0 if month changes at col 1)
    const firstDt = new Date(startSunday.getTime() + w * 7 * 86400 * 1000);
    const m = firstDt.getUTCMonth();
    if (m !== lastMonth) {
      if (monthLabels.length === 0 || w - monthLabels[monthLabels.length - 1].weekIdx >= 2) {
        monthLabels.push({ weekIdx: w, label: MONTH_NAMES[m] });
      }
      lastMonth = m;
    }

    weeks.push(col);
  }

  return {
    weeks,
    monthLabels,
    totalCommits,
    activeDays,
    peakDay,
    longestStreak,
    maxCount,
    startKey,
    endKey: todayKey
  };
}

function getLevel(count: number, maxCount: number): number {
  if (count <= 0) return 0;
  if (maxCount <= 4) return Math.min(4, count);
  return Math.max(1, Math.min(4, Math.ceil((count / maxCount) * 4)));
}

function renderLoadingSkeleton(weeksCount: number): string {
  const cell = 14;
  const gap = 3;
  const step = cell + gap;
  const leftPad = 34;
  const topPad = 20;
  const vbW = leftPad + weeksCount * step - gap + 2;
  const vbH = topPad + 7 * step - gap + 2;

  let rects = "";
  for (let w = 0; w < weeksCount; w++) {
    for (let d = 0; d < 7; d++) {
      const x = leftPad + w * step;
      const y = topPad + d * step;
      rects += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="#141414" stroke="#242424" stroke-width="1"/>`;
    }
  }

  return `
    <div class="gh-status-line t-micro">(Fetching recent commits via GitHub REST API...)</div>
    <div class="gh-stats-row">
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Commits</span><span class="t-lead tnum t-paper">—</span></div>
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Active days</span><span class="t-lead tnum t-paper">—</span></div>
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Peak day</span><span class="t-lead tnum t-paper">—</span></div>
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Best streak</span><span class="t-lead tnum t-paper">—</span></div>
    </div>
    <div class="gh-scroll-wrap">
      <svg class="gh-heatmap-svg" viewBox="0 0 ${vbW} ${vbH}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>
    </div>
  `;
}

export function initGithubHeatmap(container: HTMLElement, opts: GithubHeatmapOpts) {
  const username = opts.username || "gzvs";
  let weeksCount: 12 | 26 = 26;
  let selectedRepo: string | null = null;
  let selectedDayKey: string | null = null;
  let dataset: GithubActivityDataset | null = null;
  let activeAbort: AbortController | null = null;
  let isDisposed = false;
  let hasAnimated = false;
  const activeTimers: number[] = [];
  let activeIO: IntersectionObserver | null = null;

  const clearTimers = () => {
    while (activeTimers.length > 0) {
      const id = activeTimers.pop();
      if (id !== undefined) window.clearTimeout(id);
    }
    if (activeIO) {
      activeIO.disconnect();
      activeIO = null;
    }
  };

  opts.registerCleanup(() => {
    isDisposed = true;
    clearTimers();
    if (activeAbort) activeAbort.abort();
    opts.hideTip();
  });

  function renderError(message: string) {
    if (isDisposed) return;
    container.innerHTML = `
      <div class="gh-error-box">
        <p class="t-micro">(GitHub REST API unavailable)</p>
        <p class="t-body t-paper" style="margin-top:8px;">${esc(message)}</p>
        <div class="gh-error-actions">
          <button type="button" class="btn-primary btn-sm t-micro" id="gh-retry-btn"><span>Retry API fetch</span></button>
          <a class="btn-text t-micro u-anim" href="${esc(DATA.meta.github)}" target="_blank" rel="noopener noreferrer">(Open github.com/${esc(username)} ↗)</a>
        </div>
      </div>
    `;
    const retryBtn = container.querySelector<HTMLButtonElement>("#gh-retry-btn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => loadData(true));
    }
  }

  function renderHeatmap(animateEntrance: boolean) {
    if (isDisposed || !dataset) return;
    clearTimers();
    opts.hideTip();

    // Determine UTC date range first so repo filter validation stays in sync with grid
    const todayUtc = new Date();
    const todayMidnight = new Date(
      Date.UTC(todayUtc.getUTCFullYear(), todayUtc.getUTCMonth(), todayUtc.getUTCDate())
    );
    const todayKey = toUtcDateKey(todayMidnight);
    const endSaturday = new Date(todayMidnight.getTime() + (6 - todayMidnight.getUTCDay()) * 86400 * 1000);
    const startKey = toUtcDateKey(new Date(endSaturday.getTime() - (weeksCount * 7 - 1) * 86400 * 1000));

    const repoCounts = new Map<string, number>();
    for (const c of dataset.commits) {
      if (c.dateKey < startKey || c.dateKey > todayKey) continue;
      repoCounts.set(c.repo, (repoCounts.get(c.repo) || 0) + 1);
    }
    const sortedRepos = Array.from(repoCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    if (selectedRepo && !repoCounts.has(selectedRepo)) {
      selectedRepo = null;
    }

    const filteredCommits = selectedRepo
      ? dataset.commits.filter(c => c.repo === selectedRepo)
      : dataset.commits;

    const cal = buildCalendarGrid(weeksCount, filteredCommits);

    // Build SVG heatmap geometry
    const cell = weeksCount === 26 ? 14 : 22;
    const gap = weeksCount === 26 ? 3 : 4;
    const step = cell + gap;
    const leftPad = 36;
    const topPad = 22;
    const vbW = leftPad + weeksCount * step - gap + 2;
    const vbH = topPad + 7 * step - gap + 2;

    const dayLabels: Array<{ idx: number; text: string }> = [
      { idx: 1, text: "Mon" },
      { idx: 3, text: "Wed" },
      { idx: 5, text: "Fri" }
    ];

    const monthTexts = cal.monthLabels
      .map(
        ml =>
          `<text x="${leftPad + ml.weekIdx * step}" y="13" fill="${DATA.tokens.sodium}" font-size="10" font-weight="500" font-family="Inter Tight, sans-serif">${esc(ml.label)}</text>`
      )
      .join("");

    const weekdayTexts = dayLabels
      .map(
        dl =>
          `<text x="0" y="${topPad + dl.idx * step + cell - 3}" fill="${DATA.tokens.sodium}" font-size="10" font-weight="500" font-family="Inter Tight, sans-serif">${dl.text}</text>`
      )
      .join("");

    let cellRects = "";
    const flatInteractiveCells: DayCell[] = [];

    for (let w = 0; w < cal.weeks.length; w++) {
      for (let d = 0; d < 7; d++) {
        const day = cal.weeks[w][d];
        const x = leftPad + w * step;
        const y = topPad + d * step;

        if (day.inFuture) {
          continue;
        }

        const level = getLevel(day.count, cal.maxCount);
        const fill = LEVEL_FILLS[level];
        const isSelected = selectedDayKey === day.dateKey;
        const stroke = isSelected
          ? DATA.tokens.paper
          : level === 0
            ? "#2E2E2E"
            : DATA.tokens.ink;
        const strokeW = isSelected ? 2 : 1;

        const repoSummary =
          day.count > 0
            ? Array.from(day.repos.entries())
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(([r, n]) => (day.repos.size > 1 ? `${r} (${n})` : r))
                .join(", ")
            : "";

        const tipLabel =
          day.count === 0
            ? `No commits · ${formatReadableDate(day.dateKey)}`
            : `${day.count} ${day.count === 1 ? "commit" : "commits"} · ${formatReadableDate(day.dateKey)} · ${repoSummary}`;

        const flatIdx = flatInteractiveCells.length;
        flatInteractiveCells.push(day);

        const initialOpacity = animateEntrance && opts.getMotionOn() ? "0" : "1";

        cellRects += `<rect class="gh-cell" data-fidx="${flatIdx}" data-week="${w}" data-day="${d}" data-date="${day.dateKey}" data-count="${day.count}" data-level="${level}" data-tip="${esc(tipLabel)}" x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" style="opacity:${initialOpacity};" tabindex="-1" role="gridcell" aria-label="${esc(tipLabel)}"/>`;
      }
    }

    // Recent commits matching current repo + optional selected day
    const visibleCommits = filteredCommits
      .filter(c => {
        if (c.dateKey < cal.startKey || c.dateKey > cal.endKey) return false;
        if (selectedDayKey && c.dateKey !== selectedDayKey) return false;
        return true;
      })
      .slice(0, selectedDayKey ? 12 : 5);

    const peakLabel = cal.peakDay
      ? `${cal.peakDay.count} (${formatReadableDate(cal.peakDay.dateKey).slice(0, 6)})`
      : "0";

    const legendSwatches = LEVEL_FILLS.map(
      (col, idx) =>
        `<span class="gh-legend-swatch" style="background:${col};${idx === 0 ? "border-color:#444;" : ""}" aria-hidden="true"></span>`
    ).join("");

    container.innerHTML = `
      <div class="gh-controls-bar">
        <div class="gh-controls-left">
          <div class="seg-group" role="group" aria-label="Activity timeframe">
            <button type="button" class="chip-toggle t-micro" data-weeks="12" aria-pressed="${weeksCount === 12 ? "true" : "false"}">12 weeks</button>
            <button type="button" class="chip-toggle t-micro" data-weeks="26" aria-pressed="${weeksCount === 26 ? "true" : "false"}">26 weeks</button>
          </div>
          <div class="gh-repo-chips" role="group" aria-label="Filter by repository">
            <button type="button" class="chip-toggle t-micro" data-repo="" aria-pressed="${selectedRepo === null ? "true" : "false"}">All repos</button>
            ${sortedRepos
              .map(
                ([repo, cnt]) =>
                  `<button type="button" class="chip-toggle t-micro" data-repo="${esc(repo)}" aria-pressed="${selectedRepo === repo ? "true" : "false"}">${esc(repo)} <span class="tnum">(${cnt})</span></button>`
              )
              .join("")}
          </div>
        </div>
        <div class="gh-controls-right t-micro">
          <button type="button" class="btn-text u-anim" id="gh-refresh-btn">(Refresh API)</button>
          <a class="btn-text u-anim" href="${esc(DATA.meta.github)}" target="_blank" rel="noopener noreferrer">(github.com/${esc(username)} ↗)</a>
        </div>
      </div>

      <div class="gh-stats-row">
        <div class="gh-stat-box">
          <span class="t-micro gh-stat-label">Commits (${weeksCount}w)</span>
          <span class="t-lead tnum t-paper">${cal.totalCommits}</span>
        </div>
        <div class="gh-stat-box">
          <span class="t-micro gh-stat-label">Active days</span>
          <span class="t-lead tnum t-paper">${cal.activeDays}</span>
        </div>
        <div class="gh-stat-box">
          <span class="t-micro gh-stat-label">Peak day</span>
          <span class="t-lead tnum t-paper">${esc(peakLabel)}</span>
        </div>
        <div class="gh-stat-box">
          <span class="t-micro gh-stat-label">Longest streak</span>
          <span class="t-lead tnum t-paper">${cal.longestStreak} ${cal.longestStreak === 1 ? "day" : "days"}</span>
        </div>
      </div>

      <figure class="gh-heatmap-fig">
        <div class="gh-scroll-wrap">
          <svg
            class="gh-heatmap-svg"
            id="gh-heatmap-svg"
            viewBox="0 0 ${vbW} ${vbH}"
            shape-rendering="crispEdges"
            role="grid"
            tabindex="0"
            aria-label="GitHub commit frequency heatmap for ${esc(username)} across ${weeksCount} weeks: ${cal.totalCommits} commits across ${cal.activeDays} active days. Use arrow keys to inspect individual days."
          >
            ${monthTexts}
            ${weekdayTexts}
            ${cellRects}
          </svg>
        </div>
        <figcaption class="gh-legend-row t-micro">
          <div class="gh-legend-scale" aria-label="Commit intensity legend from less to more">
            <span>Less</span>
            <span class="gh-legend-swatches">${legendSwatches}</span>
            <span>More</span>
          </div>
          <div class="gh-legend-meta">
            ${
              selectedDayKey
                ? `<span>Filtered to ${esc(formatReadableDate(selectedDayKey))}</span> <button type="button" class="btn-text u-anim" id="gh-clear-day">(Show all days)</button>`
                : `<span>Live via GitHub REST API · ${dataset.reposScanned.length} public repos · Updated ${formatShortTime(dataset.fetchedAt)}${dataset.partialRateLimit ? " · Partial (rate limit)" : ""}</span>`
            }
          </div>
        </figcaption>
      </figure>

      <div class="gh-commits-block">
        <div class="gh-commits-head">
          <p class="t-micro">(${selectedDayKey ? `Commits on ${esc(formatReadableDate(selectedDayKey))}` : "Latest public commits"}${selectedRepo ? ` · ${esc(selectedRepo)}` : ""})</p>
          <p class="t-micro tnum">${visibleCommits.length} shown</p>
        </div>
        ${
          visibleCommits.length > 0
            ? `<ul class="gh-commit-list">
                ${visibleCommits
                  .map(
                    c => `
                  <li class="gh-commit-row">
                    <a class="gh-commit-link" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">
                      <span class="t-micro tnum gh-commit-date">${esc(formatReadableDate(c.dateKey))}</span>
                      <span class="t-micro gh-commit-repo">${esc(c.repo)}</span>
                      <span class="t-small t-paper gh-commit-msg">${esc(c.message)}</span>
                      <span class="t-micro tnum gh-commit-sha">${esc(c.sha.slice(0, 7))} ↗</span>
                    </a>
                  </li>
                `
                  )
                  .join("")}
              </ul>`
            : `<p class="t-small gh-empty-note">No public commits recorded for this selection in the ${weeksCount}-week window.</p>`
        }
      </div>
    `;

    // Wire timeframe buttons
    container.querySelectorAll<HTMLButtonElement>("[data-weeks]").forEach(btn => {
      btn.addEventListener("click", () => {
        const next = Number(btn.dataset.weeks) === 12 ? 12 : 26;
        if (next === weeksCount) return;
        weeksCount = next;
        selectedDayKey = null;
        renderHeatmap(false);
      });
    });

    // Wire repo filter chips
    container.querySelectorAll<HTMLButtonElement>("[data-repo]").forEach(btn => {
      btn.addEventListener("click", () => {
        const repoVal = btn.dataset.repo || "";
        selectedRepo = repoVal === "" ? null : repoVal;
        selectedDayKey = null;
        renderHeatmap(false);
      });
    });

    // Wire refresh button
    const refreshBtn = container.querySelector<HTMLButtonElement>("#gh-refresh-btn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => {
        selectedDayKey = null;
        loadData(true);
      });
    }

    // Wire clear selected day
    const clearDayBtn = container.querySelector<HTMLButtonElement>("#gh-clear-day");
    if (clearDayBtn) {
      clearDayBtn.addEventListener("click", () => {
        selectedDayKey = null;
        renderHeatmap(false);
      });
    }

    // Wire SVG cell interactions (hover, click to inspect day, keyboard arrow nav)
    const svgEl = container.querySelector<SVGSVGElement>("#gh-heatmap-svg");
    if (!svgEl) return;

    const rectEls = Array.from(svgEl.querySelectorAll<SVGRectElement>(".gh-cell"));
    let focusedIdx = -1;

    const resetCellStroke = (rect: SVGRectElement) => {
      const date = rect.dataset.date || "";
      const lvl = Number(rect.dataset.level || "0");
      if (selectedDayKey === date) {
        rect.setAttribute("stroke", DATA.tokens.paper);
        rect.setAttribute("stroke-width", "2");
      } else {
        rect.setAttribute("stroke", lvl === 0 ? "#2E2E2E" : DATA.tokens.ink);
        rect.setAttribute("stroke-width", "1");
      }
    };

    const highlightCell = (idx: number, immediate: boolean) => {
      if (focusedIdx >= 0 && rectEls[focusedIdx]) {
        resetCellStroke(rectEls[focusedIdx]);
      }
      focusedIdx = idx;
      const target = rectEls[idx];
      if (!target) {
        opts.hideTip();
        return;
      }
      target.setAttribute("stroke", DATA.tokens.paper);
      target.setAttribute("stroke-width", "2");
      const tipText = target.dataset.tip || "";
      opts.showTip(target.getBoundingClientRect(), tipText, immediate);
    };

    svgEl.addEventListener("pointermove", e => {
      const target = (e.target as Element).closest(".gh-cell") as SVGRectElement | null;
      if (!target) {
        if (focusedIdx >= 0 && rectEls[focusedIdx]) resetCellStroke(rectEls[focusedIdx]);
        focusedIdx = -1;
        opts.hideTip();
        return;
      }
      const idx = Number(target.dataset.fidx);
      if (idx !== focusedIdx) highlightCell(idx, false);
    });

    svgEl.addEventListener("pointerleave", () => {
      if (focusedIdx >= 0 && rectEls[focusedIdx]) resetCellStroke(rectEls[focusedIdx]);
      focusedIdx = -1;
      opts.hideTip();
    });

    svgEl.addEventListener("click", e => {
      const target = (e.target as Element).closest(".gh-cell") as SVGRectElement | null;
      if (!target) return;
      const date = target.dataset.date || "";
      if (!date) return;
      selectedDayKey = selectedDayKey === date ? null : date;
      renderHeatmap(false);
    });

    svgEl.addEventListener("focus", () => {
      if (focusedIdx < 0 && rectEls.length > 0) {
        highlightCell(rectEls.length - 1, true);
      }
    });

    svgEl.addEventListener("blur", () => {
      if (focusedIdx >= 0 && rectEls[focusedIdx]) resetCellStroke(rectEls[focusedIdx]);
      focusedIdx = -1;
      opts.hideTip();
    });

    svgEl.addEventListener("keydown", e => {
      if (rectEls.length === 0) return;
      if (focusedIdx < 0) focusedIdx = rectEls.length - 1;
      let next = focusedIdx;
      if (e.key === "ArrowRight") next = Math.min(rectEls.length - 1, focusedIdx + 7);
      else if (e.key === "ArrowLeft") next = Math.max(0, focusedIdx - 7);
      else if (e.key === "ArrowDown") next = Math.min(rectEls.length - 1, focusedIdx + 1);
      else if (e.key === "ArrowUp") next = Math.max(0, focusedIdx - 1);
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = rectEls.length - 1;
      else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const date = rectEls[focusedIdx]?.dataset.date || "";
        if (date) {
          selectedDayKey = selectedDayKey === date ? null : date;
          renderHeatmap(false);
        }
        return;
      } else if (e.key === "Escape") {
        opts.hideTip();
        if (selectedDayKey) {
          selectedDayKey = null;
          renderHeatmap(false);
        }
        return;
      } else {
        return;
      }
      e.preventDefault();
      highlightCell(next, true);
    });

    // Stepped left-to-right column reveal when motion is on
    if (animateEntrance && opts.getMotionOn() && !hasAnimated) {
      hasAnimated = true;
      const revealColumns = () => {
        for (let w = 0; w < weeksCount; w++) {
          const id = window.setTimeout(() => {
            if (isDisposed) return;
            rectEls.forEach(r => {
              if (Number(r.dataset.week) === w) {
                r.style.opacity = "1";
              }
            });
          }, w * 22);
          activeTimers.push(id);
        }
      };

      activeIO = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              activeIO?.disconnect();
              activeIO = null;
              revealColumns();
              break;
            }
          }
        },
        { threshold: 0.15 }
      );
      activeIO.observe(svgEl);
    }
  }

  async function loadData(forceRefresh: boolean) {
    if (activeAbort) activeAbort.abort();
    activeAbort = new AbortController();
    const signal = activeAbort.signal;

    container.innerHTML = renderLoadingSkeleton(weeksCount);

    try {
      const data = await fetchGithubActivity(username, signal, forceRefresh);
      if (isDisposed || signal.aborted) return;
      dataset = data;
      renderHeatmap(!hasAnimated);
    } catch (err) {
      if (isDisposed || signal.aborted) return;
      const msg = err instanceof Error ? err.message : "Could not reach api.github.com.";
      renderError(msg);
    }
  }

  loadData(false);
}
