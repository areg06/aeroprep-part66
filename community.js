// Personal accounts and community tools are progressive enhancements. Guest
// workspaces use the original storage key and are never uploaded automatically.
(() => {
  "use strict";
  const guestKey = storageKey;
  const defaults = structuredClone(sharedKeys);
  const accountEvent = guestKey + ".active";
  const refresh = () => window.dispatchEvent(new Event("accountchange"));
  const read = (key, fallback = null) => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };
  const write = (key, value) => {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  };
  let user = null;
  let revision = 0,
    timer,
    sending,
    dirty = false,
    warning = "",
    conflict = false;
  let requestId = 0;
  window.accountsAvailable = false;
  window.currentAccount = null;
  const accountKey = (id) => guestKey + ".member." + id;
  const activeUser = () => user?.id || null;

  async function api(path, body = null) {
    const owner = user;
    const settings = { cache: "no-store", signal: AbortSignal.timeout(15000) };
    if (body)
      Object.assign(settings, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, user: activeUser() }),
      });
    let response, result;
    try {
      response = await fetch("./api/" + path, settings);
      result = await response.json();
    } catch {
      throw new Error("Cannot reach AeroPrep. Check your connection and try again.");
    }
    if (!response.ok) {
      if (response.status === 401 && owner && user === owner) {
        // A different device may have signed out or the cookie expired. Keep
        // pending data under the old member's key for the next successful login.
        if (path === "progress") dirty = true;
        applyAccount({ user: null });
        write(accountEvent, null);
        toast("Your session ended. Sign in to resume your study profile.");
      }
      throw Object.assign(new Error(result.error || "Could not save changes."), {
        status: response.status,
      });
    }
    return result;
  }
  const notify = (msg) => {
    if (msg !== warning) toast(msg);
    warning = msg;
  };

  // A revision belongs to a single account. Never upload another tab's edits
  // using the wrong session cookie. Detect edits made on another device too.
  async function save() {
    clearTimeout(timer);
    if (!user || !dirty || conflict) return;
    if (sending) {
      await sending;
      return;
    }
    const current = user,
      key = storageKey;
    dirty = false;
    sending = api("progress", { revision, workspace: state })
      .then((r) => {
        if (user !== current) return;
        revision = r.revision;
        warning = "";
        write(key + ".revision", revision);
        write(key + ".pending", dirty ? revision : null);
      })
      .catch((e) => {
        if (user !== current) return;
        dirty = true;
        conflict = e.status === 409;
        notify(e.message);
      });
    await sending;
    sending = null;
    if (dirty && !warning) await save();
  }
  // A result can be opened on the leaderboard within the debounced save window.
  async function flushProgress() {
    if (sending) await sending;
    if (dirty && !conflict) await save();
    if (sending) await sending;
  }
  window.syncProgress = () => {
    if (!user) return;
    dirty = true;
    write(storageKey + ".pending", revision);
    clearTimeout(timer);
    timer = setTimeout(save, 500);
  };
  window.addEventListener("online", save);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) save();
  });

  function applyAccount(result, restore = true) {
    clearTimeout(timer);
    const previous = user;
    if (previous && !result.user && !dirty) {
      write(storageKey, null);
      write(storageKey + ".revision", null);
    }
    user = window.currentAccount = result.user;
    warning = "";
    dirty = conflict = false;
    revision = result.revision ?? 0;
    storageKey = user ? accountKey(user.id) : guestKey;
    let next = user ? result.workspace : read(guestKey, {});
    const pending = restore && user ? read(storageKey + ".pending") : null;
    const cached = pending !== null ? read(storageKey) : null;
    if (cached && JSON.stringify(cached) !== JSON.stringify(next)) {
      next = cached;
      dirty = true;
      if (pending !== revision) {
        conflict = true;
        notify("Newer progress is available. Choose which copy to keep in your profile.");
      }
    } else if (user) {
      write(storageKey + ".pending", null);
    }
    state = { ...structuredClone(defaults), ...next };
    if (!Object.hasOwn(tracks, state.track)) state.track = "B1.1";
    // Old papers may contain a question which was removed in a new release.
    const available = (s) => s.items.every((k) => allItems.has(k));
    state.history = state.history.filter(available);
    if (state.session && !available(state.session)) state.session = null;
    if (user) {
      write(storageKey, state);
      write(storageKey + ".revision", revision);
    }
    window.setEssayScope?.(activeUser());
    pendingSession = null;
    dialog.close();
    refresh();
    if (dirty) save();
  }
  async function discover() {
    try {
      const result = await api("account");
      if (!Object.hasOwn(result, "user")) return;
      window.accountsAvailable = true;
      if (result.user || user) applyAccount(result);
      else refresh();
    } catch {
      // A static build can be used offline or on any plain HTTP server.
    }
  }
  window.addEventListener("storage", (event) => {
    if (event.key === accountEvent && read(accountEvent) !== activeUser()) {
      if (user) applyAccount({ user: null });
      discover();
    }
    if (user && event.key === storageKey + ".revision" && !dirty && !sending) {
      revision = read(storageKey + ".revision", revision);
    }
  });

  const button = (action, label, style = "secondary", symbol = "") =>
    `<button type="button" class="${style}" data-community="${action}">${symbol ? icon(symbol) : ""}${esc(label)}</button>`;
  const authButtons = () =>
    `<div class="comm-controls">${button("login", "Sign in", "primary")}${button("register", "Create account")}</div>`;
  window.accountPanel = () => {
    if (!window.accountsAvailable) return "";
    return `<section class="comm-account">
      ${
        user
          ? `<strong>Signed in as @${esc(user.username)}</strong>
      <p>${warning ? esc(warning) : "Study progress syncs with your account. Essay drafts stay on this device."}</p>
      <div class="comm-controls">
        ${conflict ? button("remote", "Load server copy") + button("local", "Keep this copy") : warning ? button("retry", "Retry sync") : ""}
        ${button("logout", "Sign out")}
      </div>`
          : `<strong>Study account</strong>
      <p>Sign in to sync progress and join the Q&amp;A forum. Guest progress stays in this browser.</p>${authButtons()}`
      }
      </section>`;
  };
  function credentials(register) {
    const title = register ? "Create account" : "Sign in";
    modal(
      title,
      `<form data-community-form="${register ? "register" : "login"}" class="comm-form">
      <label>Username<input class="field" name="username" autocomplete="username" required minlength="3" maxlength="24"
       pattern="[A-Za-z0-9_]{3,24}" aria-describedby="comm-username-help"></label>
      <small id="comm-username-help">${register ? "Use 3–24 letters, digits or underscores. This name appears on forum posts and rankings." : "Enter your AeroPrep username."}</small>
      <label>Password<input type="password" class="field" name="password" required autocomplete="${register ? "new" : "current"}-password" minlength="10" maxlength="128"></label>
      ${
        register
          ? `<small>Use at least 10 characters and save your password. There is no email reset.</small>
      <label class="comm-choice"><input type="checkbox" name="copy"> Copy my guest progress, notes and logbook to this account</label>`
          : ""
      }
      <div class="comm-controls"><button class="primary">${title}</button>
      ${register ? button("login", "Sign in instead", "text-link") : button("register", "Create account", "text-link")}</div>
      <div role="alert"></div>
    </form>`,
    );
    dialog.querySelector("input")?.focus();
  }

  const forum = { module: 0, q: "", page: 1, thread: 0, repliesPage: 1 };
  window.discussQuestion = (question) => {
    const key = itemKeys.get(question);
    if (!window.accountsAvailable || !key) return "";
    return `<button type="button" class="text-link comm-discuss" data-community="discuss" data-question="${esc(key)}">${icon("forum")} Ask the forum</button>`;
  };
  const modules = (value) =>
    catalog.map((m) => opt(m.id, modCode(m.id) + " · " + m.title, m.id === value)).join("");
  const author = (item) =>
    `<span class="comm-author">@${esc(item.username)} · ${dateFormat(item.created)}</span>`;
  const remove = (post, reply = false) =>
    user?.username === post.username
      ? `<button type="button" class="comm-remove" data-community="remove" ${reply ? 'data-reply="' + post.id + '"' : ""}>Remove ${reply ? "answer" : "question"}</button>`
      : "";
  const controls = () => `<form data-community-form="filter" class="comm-filter">
    <input type="search" class="field" aria-label="Search questions" name="q" value="${esc(forum.q)}" placeholder="Search questions" maxlength="120">
    <select name="module" aria-label="Filter by module"><option value="0">All modules</option>${modules(forum.module)}</select>
    <button class="secondary">${icon("search")}Search</button>
  </form>`;
  const pager = (page, more) =>
    page > 1 || more
      ? `<div class="comm-controls comm-pager">
    ${page > 1 ? button("previous", "Previous") : ""} Page ${page} ${more ? button("next", "Next") : ""}</div>`
      : "";
  function forumContent(data) {
    if (data.question) {
      const q = data.question;
      return `${button("back", "All questions", "text-link", "chevron-left")}
        <article class="panel comm-question"><div class="comm-module">${modCode(q.module)} · ${esc(moduleBy(q.module).title)}</div>
        <h2>${esc(q.title)}</h2>${author(q)}<p>${esc(q.body)}</p>
        ${!data.replies.length && forum.repliesPage === 1 ? remove(q) : ""}</article>
        <section class="panel comm-replies"><h2>Answers</h2>
        ${
          data.replies
            .map((r) => `<article>${author(r)}<p>${esc(r.body)}</p>${remove(r, true)}</article>`)
            .join("") || '<p class="muted">No answers yet. Can you explain this topic?</p>'
        }
        ${pager(forum.repliesPage, data.more)}
        ${
          user
            ? `<form class="comm-form" data-community-form="reply">
          <label>Your answer<textarea class="field" name="body" required rows="4" maxlength="3000" placeholder="Explain your reasoning and cite a source when possible."></textarea></label>
          <div class="comm-controls"><button class="primary">Post answer</button> as @${esc(user.username)}</div>
          <div role="alert"></div></form>`
            : button("login", "Sign in to answer")
        }
          </section>`;
    }
    return (
      controls() +
      (data.rows.length
        ? `<section class="panel comm-threads">${data.rows
            .map(
              (q) =>
                `<a class="comm-row" href="#forum/${q.id}">
        <span class="comm-module">${modCode(q.module)}</span><span><b>${esc(q.title)}</b>${author(q)}</span>
        <span class="comm-total">${q.answers} ${q.answers === 1 ? "answer" : "answers"}</span>${icon("chevron-right")}
      </a>`,
            )
            .join("")}</section>`
        : `<section class="panel comm-empty">
      ${icon("circle-help")}<h2>${forum.module || forum.q ? "No matching questions" : "Ask the first question"}</h2>
      <p class="muted">${forum.module || forum.q ? "Try a different module or search term." : "Which Part-66 concept would you like to discuss?"}</p>
      ${forum.module || forum.q ? button("clear", "Clear filters") : button("ask", user ? "Ask a question" : "Sign in to ask", "primary")}</section>`) +
      pager(forum.page, data.more)
    );
  }
  function rankingsContent(rows) {
    return `<div class="panel comm-board"><div class="comm-privacy">
      <div><h2>Practice accuracy</h2>
      <p class="muted">The board shows the top 50 students who opt in and finish at least 10 questions. Scores come from saved study sessions across tracks.</p></div>
      ${
        user
          ? button(
              "visibility",
              user.ranked ? "Leave rankings" : "Join rankings",
              user.ranked ? "secondary" : "primary",
            )
          : button("login", "Sign in to join", "primary")
      }</div>
      ${
        rows.length
          ? `<div class="comm-ranking muted"><span>#</span><span>Student</span><span>Correct</span><span>Accuracy</span></div>
        ${rows
          .map(
            (r, i) => `<div class="comm-ranking ${r.username === user?.username ? "comm-you" : ""}">
          <span>${i + 1}</span><b>@${esc(r.username)}</b><span>${r.correct} / ${r.attempts}</span>
          <b>${((100 * r.correct) / r.attempts).toFixed(1)}%</b></div>`,
          )
          .join("")}`
          : `<div class="comm-empty">${icon("trophy")}<h2>No scores yet</h2>
        <p class="muted">Complete a practice set to build your score.</p>${link("practice", "Open question bank", "secondary")}</div>`
      }
      </div>`;
  }
  async function update() {
    const root = $("#comm-content");
    if (!root) return;
    const serial = ++requestId;
    const board = root.dataset.tab === "rankings";
    const query = forum.thread
      ? { id: forum.thread, page: forum.repliesPage }
      : { module: forum.module, q: forum.q, page: forum.page };
    try {
      if (board && user) await flushProgress();
      const result = await api(board ? "rankings" : "forum?" + new URLSearchParams(query));
      if (serial === requestId && root.isConnected)
        root.innerHTML = board ? rankingsContent(result) : forumContent(result);
    } catch (e) {
      if (root.isConnected && serial === requestId)
        root.innerHTML = `<section class="panel"><p>${esc(e.message)}</p><div class="comm-controls">${button("refresh", "Retry")}${!board && forum.thread ? button("back", "All questions") : ""}</div></section>`;
    }
  }
  window.communityPage = (tab) => {
    if (!window.accountsAvailable) return missing();
    const board = tab === "rankings";
    const thread = Number(route()[1]);
    forum.thread = !board && Number.isSafeInteger(thread) && thread > 0 ? thread : 0;
    forum.repliesPage = 1;
    queueMicrotask(update);
    return (
      header(
        board ? "Rankings" : "Q&A forum",
        board
          ? "Compare practice scores with other AeroPrep students."
          : "Discuss course material with other students. Always use approved data for maintenance work.",
        board ? "" : button("ask", "Ask a question", "primary", "plus"),
      ) +
      `<div id="comm-content" aria-live="polite" data-tab="${board ? "rankings" : "forum"}">Loading…</div>`
    );
  };
  function newQuestion(question) {
    modal(
      "Ask a question",
      `<form data-community-form="ask" class="comm-form">
      <label>Module<select name="module">${modules(question?.module || forum.module || 1)}</select></label>
      <label>Question<input class="field" name="title" required minlength="5" maxlength="150" placeholder="What would you like to understand?" value="${esc(question?.prompt?.length <= 150 ? question.prompt : "")}"></label>
      <label>Details<textarea class="field" name="body" required minlength="5" maxlength="3000" rows="5" placeholder="Describe the topic and what you’ve tried.">${question?.prompt?.length > 150 ? esc(question.prompt) + "\n\n" : ""}</textarea></label>
      <small>Posts are public on this server. Omit personal information and protected exam content.</small>
      <div class="comm-controls"><button class="primary">Post question</button> as @${esc(user.username)}</div>
      <div role="alert"></div>
    </form>`,
    );
    dialog
      .querySelector(question?.prompt?.length <= 150 ? 'textarea[name="body"]' : 'input[name="title"]')
      .focus();
  }

  document.addEventListener("submit", async (e) => {
    const form = e.target,
      action = form.dataset.communityForm;
    if (!action) return;
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const submit = form.querySelector('button:not([type="button"])');
    if (submit.disabled) return;
    submit.disabled = true;
    try {
      if (action === "filter") {
        Object.assign(forum, { module: Number(data.module), q: data.q.trim(), page: 1 });
        return update();
      }
      if (action === "register" || action === "login") {
        const payload = { username: data.username, password: data.password };
        if (action === "register") {
          payload.workspace = data.copy
            ? structuredClone(state)
            : { ...structuredClone(defaults), track: state.track };
          if (!data.copy || payload.workspace.name === defaults.name)
            payload.workspace.name = data.username;
        }
        applyAccount(await api(action, payload));
        write(accountEvent, activeUser());
        toast("Signed in as @" + user.username);
        return;
      }
      const response =
        action === "ask"
          ? await api("questions", { module: Number(data.module), title: data.title, body: data.body })
          : await api("replies", { question: forum.thread, body: data.body });
      dialog.close();
      if (action === "ask") go("forum/" + response.question);
      else {
        forum.repliesPage = 1;
        update();
      }
      toast(action === "ask" ? "Question posted" : "Answer posted");
    } catch (err) {
      const alert = form.querySelector("[role=alert]");
      if (alert) alert.textContent = err.message;
      else toast(err.message);
    } finally {
      submit.disabled = false;
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.matches(".comm-filter select")) e.target.form.requestSubmit();
  });
  document.addEventListener("click", async (e) => {
    const el = e.target.closest("[data-community]");
    if (!el || el.disabled) return;
    const action = el.dataset.community;
    el.disabled = true;
    try {
      switch (action) {
        case "login":
          return credentials(false);
        case "register":
          return credentials(true);
        case "logout":
          await flushProgress();
          if (dirty || sending) throw new Error(warning || "Finish syncing before signing out.");
          applyAccount(await api("logout", {}));
          write(accountEvent, null);
          toast("Signed out. Your guest workspace is active.");
          return;
        case "retry":
          await save();
          if (warning) throw new Error(warning);
          dialog.close();
          toast("Study progress synced.");
          return;
        case "remote":
        case "local": {
          const remote = await api("account");
          if (!remote.user || remote.user.id !== user?.id)
            throw new Error("Sign in again to resolve this change.");
          if (action === "remote") applyAccount(remote, false);
          else {
            revision = remote.revision;
            conflict = false;
            await save();
            if (warning) throw new Error(warning);
            dialog.close();
          }
          toast("Study progress synced.");
          return;
        }
        case "visibility":
          user.ranked = (await api("visibility", { ranked: !user.ranked })).ranked;
          toast(user.ranked ? "You joined the rankings." : "You left the rankings.");
          break;
        case "ask":
          return user ? newQuestion() : credentials(false);
        case "discuss":
          if (user) return newQuestion(allItems.get(el.dataset.question));
          return credentials(false);
        case "remove": {
          const type = el.dataset.reply ? "answer" : "question";
          modal(
            "Remove your " + type + "?",
            `<p>This will permanently remove your ${type} from the forum.</p>
            <div class="comm-controls">${button("cancel", "Cancel")}
            <button class="primary" data-community="confirm" data-reply="${el.dataset.reply || ""}">Remove ${type}</button></div>
            <p class="comm-error" role="alert"></p>`,
          );
          return;
        }
        case "cancel":
          return dialog.close();
        case "confirm": {
          const reply = Number(el.dataset.reply);
          await api("remove", { question: forum.thread, reply: reply || undefined });
          dialog.close();
          toast(reply ? "Answer removed." : "Question removed.");
          if (!reply) return go("forum");
          forum.repliesPage = 1;
          break;
        }
        case "back":
          return go("forum");
        case "clear":
          Object.assign(forum, { q: "", module: 0, page: 1 });
          break;
        case "previous":
        case "next":
          forum[forum.thread ? "repliesPage" : "page"] += action === "next" ? 1 : -1;
          break;
      }
      update();
      window.scrollTo(0, 0);
    } catch (err) {
      if (dialog.open) {
        const p = $(".comm-account p, .comm-error");
        if (p) p.textContent = err.message;
      } else toast(err.message);
    } finally {
      el.disabled = false;
    }
  });
  const canConnect = /^https?:$/.test(location.protocol) && !location.hostname.endsWith(".github.io");
  if (canConnect) {
    discover();
    window.addEventListener("online", () => {
      if (!window.accountsAvailable) discover();
    });
  }
})();
