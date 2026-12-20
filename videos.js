"use strict";

// Only the course catalogue and personal study marks are stored. YouTube serves its own media.
function videosFor(module) {
  return window.VIDEOS.filter((v) => (!module || v.module === module) && inTrack(v.module, state.track));
}
const videoRoute = (v) => "videos/" + v.module + "/" + v.id;
const videoTab = (id, tab) => "videos" + (id || tab ? "/" + id : "") + (tab ? "/" + tab : "");
const videoTime = (seconds) => {
  const parts = [Math.floor(seconds / 60) % 60, seconds % 60];
  if (seconds >= 3600) parts.unshift(Math.floor(seconds / 3600));
  return parts.map((n, i) => String(n).padStart(i ? 2 : 1, "0")).join(":");
};
function videoToggle(v, key = "savedVideos", compact = false) {
  const on = state[key].includes(v.id),
    save = key === "savedVideos";
  const text = save ? (on ? "Saved" : "Save") : on ? "Watched" : "Mark as watched";
  const action = save
    ? on
      ? "Remove from saved videos"
      : "Save video"
    : on
      ? "Mark as unwatched"
      : "Mark as watched";
  return `<button class="video-toggle ${compact ? "icon-button" : "secondary"}" data-video-toggle="${key}"
    data-video="${v.id}" aria-pressed="${on}" aria-label="${action} · ${esc(v.title)}" title="${action}">
    ${icon(save ? "bookmark" : "circle-check")}${compact ? "" : text}</button>`;
}

function savedVideoList() {
  const saved = videosFor(0).filter((v) => state.savedVideos.includes(v.id));
  return saved.length
    ? `<section class="panel saved-list"><div class="section-title"><h2>Saved videos</h2>${link("videos/0/saved", "View saved", "text-link")}</div>
      ${saved.map((v) => `<div class="data-row"><a href="#${videoRoute(v)}"><small>${modCode(v.module)} · ${esc(v.channel)} · ${videoTime(v.duration)}</small><b>${esc(v.title)}</b></a>${videoToggle(v, "savedVideos", true)}</div>`).join("")}</section>`
    : "";
}

function videoPoster(v, hero = false) {
  const m = moduleBy(v.module);
  const fallback = `assets/module-${m.art || v.module}.webp`;
  return `<span class="video-poster" style="background-image:url('${fallback}')">
    ${navigator.onLine ? `<img alt="" loading="${hero ? "eager" : "lazy"}" referrerpolicy="no-referrer" src="https://i.ytimg.com/vi/${v.id}/${hero ? "maxresdefault" : "mqdefault"}.jpg">` : ""}
    <span class="video-play">${icon("play")}</span>
    <span class="video-duration">${videoTime(v.duration)}</span>
    ${state.watchedVideos.includes(v.id) ? `<span class="video-seen">${icon("check")} Watched</span>` : ""}
  </span>`;
}
function videoFeature(v) {
  return `<article class="video-feature">
    <a class="feature-cover" href="#${videoRoute(v)}" aria-label="Watch ${esc(v.title)}">${videoPoster(v, true)}</a>
    <div class="feature-copy">
      <div class="video-tag">${icon("video")} Featured lesson <span>·</span> ${modCode(v.module)}</div>
      <h2>${esc(v.title)}</h2>
      <div class="video-author">${esc(v.channel)} <span>·</span> ${v.chapters.length} chapters</div>
      <p>${esc(v.focus)}</p>
      <div class="actions"><a href="#${videoRoute(v)}" class="primary">${icon("play")} Watch lesson</a>${videoToggle(v)}</div>
    </div>
  </article>`;
}
function videoCard(v) {
  return `<article class="video-card">
    <a href="#${videoRoute(v)}">${videoPoster(v)}
      <div class="video-caption">
        <div class="video-source"><b>${modCode(v.module)}</b> <span>${esc(v.channel)}</span></div>
        <h3 title="${esc(v.title)}">${esc(v.title)}</h3>
      </div>
    </a>
    ${videoToggle(v, "savedVideos", true)}
  </article>`;
}

const videoTabs = { all: "All lessons", saved: "Saved", watched: "Watched" };
function videoSubset(id, tab) {
  return videosFor(id).filter((v) => !tab || state[tab + "Videos"].includes(v.id));
}
function featuredVideo(list) {
  const featured = list.filter((v) => v.featured);
  return featured.find((v) => !state.watchedVideos.includes(v.id)) || featured[0];
}
function videoCollection(id, tab, query) {
  const words = query.trim().toLowerCase().split(/\s+/);
  let list = videoSubset(id, tab).filter((v) => {
    const text = [
      v.title,
      v.channel,
      v.topic,
      modCode(v.module),
      moduleBy(v.module).title,
      v.focus,
      ...v.chapters.map((c) => c[1]),
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
  if (!list.length) {
    const message = query.trim()
      ? "Try a different keyword or module."
      : tab === "saved"
        ? "Use the bookmark on any video to save it here."
        : "Select Mark as watched after finishing a lesson.";
    return `<div class="panel empty">${box("video", "blue")}<h2>${query.trim() ? "No matching lessons" : "No " + tab + " videos yet"}</h2><p class="muted">${message}</p>${link("videos", "Browse all lessons", "secondary")}</div>`;
  }
  // Mix modules on the main shelf so a single subject doesn't fill the first row.
  if (!id && !tab && !query.trim()) {
    const featured = featuredVideo(list);
    const modules = trackModules()
      .map((m) => m.id)
      .sort((a, b) => {
        // Start with aircraft systems and aerodynamics, then the foundation subjects.
        const group = (id) => (id >= 11 ? 0 : id === 8 ? 1 : 2);
        return group(a) - group(b) || a - b;
      });
    const shelves = modules.map((m) => list.filter((v) => v.module === m));
    list = [];
    while (shelves.some((shelf) => shelf.length)) {
      for (const shelf of shelves)
        if (shelf.length) {
          const next = shelf.shift();
          if (next !== featured) list.push(next);
        }
    }
  }
  return `<div class="video-grid">${list.map(videoCard).join("")}</div>`;
}
function videosPage(id, part) {
  if (!Number.isInteger(id) || (id && !selectedModule(id))) return missing();
  const list = videosFor(id);
  if (part && part !== "saved" && part !== "watched") {
    const video = list.find((v) => v.id === part && v.module === id);
    return video ? watchPage(video) : missing();
  }
  const tab = part || "";
  const total = Math.round(list.reduce((n, v) => n + v.duration, 0) / 60);
  const feature = !id && !tab && featuredVideo(list);
  const desc =
    list.length +
    " videos · " +
    (total >= 60 ? Math.floor(total / 60) + " hr " : "") +
    (total % 60) +
    " min · " +
    (id ? moduleBy(id).title : "EASA " + state.track);
  return `<div class="video-library">
    ${header("Video lessons", desc, `<select aria-label="Filter by module" id="video-module">${moduleOptions(id)}</select>`)}
    ${feature ? videoFeature(feature) : ""}
    <div class="video-filter">
      <div aria-label="Filter by study status" role="group">${Object.entries(videoTabs)
        .map(([key, label]) => {
          const value = key === "all" ? "" : key;
          return `<a href="#${videoTab(id, value)}" ${tab === value ? 'aria-current="page"' : ""}>${label} <span>${videoSubset(id, value).length}</span></a>`;
        })
        .join("")}</div>
      <label>${icon("search")}<input class="field" type="search" id="video-query" placeholder="Search videos or channels…" aria-label="Search videos or channels"></label>
    </div>
    <div id="video-results" aria-live="polite">${videoCollection(id, tab, "")}</div>
    <p class="video-notice muted">Videos stream from YouTube and require an internet connection. Use current approved data for aircraft maintenance.</p>
  </div>`;
}

function videoFrame(v, time, autoplay = false) {
  return `<iframe title="${esc(v.title)}" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
    src="https://www.youtube-nocookie.com/embed/${v.id}?playsinline=1&amp;rel=0&amp;start=${time}&amp;autoplay=${autoplay ? 1 : 0}"></iframe>`;
}
function youtubeURL(v, time) {
  return "https://www.youtube.com/watch?v=" + v.id + (time ? "&t=" + time + "s" : "");
}
function watchPage(v) {
  const notes = notesFor(v.module).filter((n) => n.topic === v.topic);
  const sections = v.chapters
    .map(
      ([time, label, hint]) => `<button class="video-chapter" data-seek="${time}" aria-pressed="false">
    <time>${videoTime(time)}</time><span>${esc(label)}${hint ? `<small>${esc(hint)}</small>` : ""}</span></button>`,
    )
    .join("");
  const more = videosFor(v.module).filter((item) => item !== v);
  return `<div class="watch-page">
    <div class="watch-path">${link("videos", "Video lessons", "text-link", "")}${icon("chevron-right")}${link("videos/" + v.module, modCode(v.module) + " · " + moduleBy(v.module).title, "text-link", "")}</div>
    <h1>${esc(v.title)}</h1>
    <div class="watch-tools"><div class="video-author"><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/channel/${v.channelId}">${esc(v.channel)}</a><span>·</span>${videoTime(v.duration)}<span>·</span>Topic ${esc(v.topic)}</div>
      <div class="actions">${videoToggle(v)}${videoToggle(v, "watchedVideos")}</div>
    </div>
    <div class="watch-layout">
      <div>
        <div id="video-player">${navigator.onLine ? videoFrame(v, 0) : `<div>${icon("video")}<strong>You’re offline</strong><p>Reconnect to watch. Notes and practice are available below.</p></div>`}</div>
        <div class="watch-links"><span id="video-restart">Having trouble with playback?</span><a id="video-external" href="${youtubeURL(v, 0)}" target="_blank" rel="noopener noreferrer" class="text-link">Open on YouTube ${icon("external-link")}</a></div>
        <section class="panel video-focus"><h2>Study question</h2>
          <p>${esc(v.focus)}</p>
          ${v.takeaway ? `<details class="answer-detail"><summary>Show answer</summary><p>${esc(v.takeaway)}</p></details>` : ""}
          <div class="actions"><button class="primary" data-action="topic" data-id="${v.module}" data-topic="${esc(v.topic)}">${icon("target")} Practise topic ${esc(v.topic)}</button>
          ${link("study/" + v.module, "Module notes", "secondary", "book-open")}</div>
        </section>
      </div>
      <aside>
        ${sections ? `<section class="panel video-chapters"><h2>Chapters <span>${v.chapters.length}</span></h2><div>${sections}</div></section>` : ""}
        <section class="panel video-notes"><h2>Related notes</h2>${notes.map((n) => `<a class="data-row" href="#study/${v.module}/${n.key}">${esc(n.title)}${icon("chevron-right")}</a>`).join("")}</section>
      </aside>
    </div>
    <h2 class="video-more">More in ${modCode(v.module)}</h2>
    <div class="video-grid">${more.map(videoCard).join("")}</div>
  </div>`;
}

document.addEventListener(
  "error",
  (e) => {
    if (e.target.matches?.(".video-poster img")) e.target.remove();
  },
  true,
);
document.addEventListener("input", (e) => {
  if (e.target.id !== "video-query") return;
  const [, id, tab] = route();
  const feature = $(".video-feature");
  if (feature) feature.hidden = !!e.target.value.trim();
  $("#video-results").innerHTML = videoCollection(Number(id || 0), tab || "", e.target.value);
});
document.addEventListener("change", (e) => {
  if (e.target.id === "video-module") go(videoTab(Number(e.target.value), route()[2]));
});
document.addEventListener("click", (e) => {
  if (e.target.closest('.video-library a[href="#videos"]') && location.hash === "#videos") {
    e.preventDefault();
    go("videos");
    $("#video-query").focus();
    return;
  }
  const button = e.target.closest("[data-video-toggle], [data-seek]");
  if (!button) return;
  const [page, id, part] = route();
  const v = videosFor(0).find((item) => item.id === (button.dataset.video || part));
  if (!v) return;
  const key = button.dataset.videoToggle;
  if (key === "savedVideos" || key === "watchedVideos") {
    const had = state[key].includes(v.id);
    state[key] = had ? state[key].filter((k) => k !== v.id) : [...state[key], v.id];
    persist();
    if (page === "bookmarks" || part === "saved") {
      const query = $("#video-query")?.value;
      renderPage();
      if (query) {
        $("#video-query").value = query;
        $("#video-query").dispatchEvent(new Event("input", { bubbles: true }));
      }
    } else {
      // Keep the player and its current position when updating study marks.
      for (const b of document.querySelectorAll(`[data-video="${v.id}"][data-video-toggle="${key}"]`)) {
        const focused = document.activeElement === b;
        const parent = b.parentElement;
        b.outerHTML = videoToggle(v, key, b.classList.contains("icon-button"));
        if (focused) parent.querySelector(`[data-video-toggle="${key}"]`).focus({ preventScroll: true });
      }
      const counter = $(".video-filter a:nth-child(2) span");
      if (counter) counter.textContent = videoSubset(Number(id || 0), "saved").length;
    }
    toast(
      key === "savedVideos"
        ? had
          ? "Removed from saved videos"
          : "Video saved to bookmarks"
        : had
          ? "Marked as unwatched"
          : "Marked as watched",
    );
    return;
  }
  const time = Number(button.dataset.seek);
  if (time !== 0 && !v.chapters.some(([t]) => t === time)) return;
  $("#video-external").href = youtubeURL(v, time);
  $("#video-external").innerHTML =
    "Open on YouTube" + (time ? " at " + videoTime(time) : "") + " " + icon("external-link");
  $("#video-restart").innerHTML = time
    ? `<button class="text-link" data-seek="0">${icon("play")} Play from start</button>`
    : "Having trouble with playback?";
  for (const chapter of document.querySelectorAll(".video-chapter"))
    chapter.setAttribute("aria-pressed", String(Number(chapter.dataset.seek) === time));
  if (!navigator.onLine) return toast("Reconnect to play this chapter.");
  $("#video-player").innerHTML = videoFrame(v, time, true);
  $("#video-player").scrollIntoView({ block: "nearest" });
});
window.addEventListener("online", () => {
  if (route()[0] === "videos" && $("#video-player") && !$("#video-player iframe")) renderPage();
});
