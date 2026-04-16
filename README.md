# Taskly — Task Board

Hi, and welcome!

This is **Taskly**, our internal task-board tool. A small team has been using it
for a while and over the last couple of sprints we've been collecting user
complaints faster than we can fix them. We brought you in to help work through
the backlog.

Below are four bug reports, written the way they came in from actual users
and the product team. They range from "minor papercut" to "genuinely
frustrating, please fix before our next client demo." **We expect all four to
be fixed.** Please do not rewrite the app — scope your fixes to what the
reports describe.

There is no automated test suite. You are expected to verify your fixes
manually in the browser, the same way a user would experience them.

---

## Running the app

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually <http://localhost:5173>).

Requires Node 18+.

---

## Ticket #1 — "Add Task" ignores the Enter key

> *Reported by: Sana (ops)*
>
> When I type a task name in the input at the bottom of the board and press
> **Enter**, nothing happens. I have to move my hand to the mouse every single
> time and click the "Add" button. Everything else on the web supports Enter
> to submit — can we please match that? This one is small but drives me up
> the wall.

**Severity:** low · **Priority:** should be a quick one.

---

## Ticket #2 — "Last synced" indicator is lying to us

> *Reported by: Bilal (support lead)*
>
> The little "Last synced **X**s ago" badge in the top-right is broken.
> When I click the **Refresh** button it briefly shows `0s`, but then a
> moment later the number jumps **back up** to whatever it was before —
> like the refresh never happened. If I click Refresh again, same thing.
>
> The badge should reset to `0s` on refresh and count up again from there,
> the way you'd expect. Right now it looks like the app has silently lost
> sync, which has already caused a couple of people to panic and reload
> the page.

**Severity:** medium · **Priority:** before the weekly ops review.

---

## Ticket #3 — Search results sometimes show the wrong query

> *Reported by: Omar (PM) — also seen by QA*
>
> There's a really weird, intermittent bug in the search bar. When I type
> **quickly**, sometimes the results settle on tasks that match a *previous*
> query rather than what's currently in the input box.
>
> Concrete repro that works maybe 1 in 3 tries for me:
>
> 1. Clear the search box.
> 2. Type the word **"design"** reasonably fast.
> 3. Wait a second.
> 4. The results sometimes show tasks that don't contain "design" at all —
>    they match whatever I was typing a moment before (e.g. "desi" or "des").
>
> If I add one more character or clear the box and retype, it eventually
> corrects itself. But it's unreliable, and a few customers on our demo
> calls have pointed it out. Please make search results *always* match the
> text that is currently in the input.

**Severity:** high · **Priority:** blocking for the next customer demo.

---

## Ticket #4 — The board feels broken when it gets busy

> *Reported by: Hira (eng manager) — consolidated from multiple complaints*
>
> Two related complaints about the main board, both have gotten worse as
> we've added more seed data:
>
> **(a)** Typing in the search bar is **noticeably laggy**. Every keystroke
> stutters, especially with the current seed of ~65 tasks. A coworker
> opened the React DevTools profiler and said "it's re-rendering way more
> than it needs to," but that's as far as we got.
>
> **(b)** Moving a card between columns is **glitchy**. I click the `→`
> (or `←`) button and sometimes the card appears to not move at all —
> it's stuck where it was. Then, a moment later, if I type into the
> search box or click a different card's move button, the first card
> *suddenly jumps* to where it was supposed to go the whole time, and
> any subsequent moves catch up in the same way.
>
> Both of these are severely undermining trust in the tool. Users have
> said things like "I don't know if my click actually did anything" and
> "the app feels frozen." We want this to be **responsive and reliable**:
> typing shouldn't stutter, and clicking the move button should move the
> card *immediately*, every time.

**Severity:** high · **Priority:** we'd like this fixed cleanly — no hacks.
If you have to restructure something non-trivially to fix it properly,
that's fine, but keep the change scoped to what's needed.

---

## How to submit

Fix all four tickets, then share your working tree back with us (zip,
git bundle, or GitHub — whatever you prefer).

In a short note (a few sentences per ticket is fine), please describe:

- What the root cause was.
- Why your fix addresses the root cause and not just the symptom.
- For Ticket #4 especially: how you verified the fix (what you measured
  or observed).

Good luck, and thank you!
