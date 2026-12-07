# Inbox Chat for the Inbox dashboard

[Deutsche Fassung](posteingangs-chat.de.md) · Proposed on 7 December 2026 · All three slices implemented

**Scope.** The dashboard chat searches all inboxes in Thunderbird, including read mail. Users can narrow the scope and request a cited AI answer after reviewing the provider and proposed sources. This plan covers the add-on.

**Slice 1 status.** Both preview XPIs passed an offline Thunderbird 153.8.0 test with 222 synthetic messages on two accounts. The body-only match was read and outside the 20 visible rows. Current filters excluded it, and clicking its source opened a separate message tab. The packaged store linter reported 0 actionable warnings and 59 reviewed compatibility warnings.

**Slice 2 status.** The dashboard asks for approval before sending the current question and up to five verified excerpts to the selected provider. Source cards support preview, open, summary, reply suggestion and single-email chat. Follow-ups use the prior answer's sources within the same scope. The local search and answer workflow passed in Thunderbird 153.8.0 with a loopback mock provider in the Local AI preview. The Store preview blocked the same HTTP provider and kept the local results. All 268 automated tests passed. The Store linter reported 0 actionable warnings and 60 reviewed compatibility warnings, including one added `messages.get` call to verify source identity.

**Slice 3 status.** Version 3.13.0 saves bounded topic hints from explicitly started dashboard analysis. Search prioritizes hinted messages, still scans the complete scope and ranks literal evidence above a related match. A related match needs an excerpt verified against the current body. A 1,060-message synthetic benchmark reduced body reads to the first relevant hit from 1,059 to 4. In that run, first-hit time went from 114 ms to 4 ms and full-scan time from 128 ms to 190 ms. Relevant results in the first five rose from one to two for the fixed topical query. All 274 automated tests passed. Thunderbird 153.8.0 passed both XPI smoke tests, including optional analysis, a related hit, and clearing hints while keeping scores through the Local AI mock. Both isolated Windows installation tests passed. The packaged Store linter reported 0 actionable warnings and 60 reviewed compatibility warnings. This plan stays active for manual visual acceptance and macOS package validation.

## What the user sees

Use the supplied Chrona screenshots as the interaction reference. Place a blue speech bubble with an envelope and sparkle at the bottom right of **Posteingangsübersicht**. Stack it with the existing scroll-to-top and selection controls. Reserve space for the last row, support hiding the bubble for the current view and keep a header entry to reopen it.

Open a non-modal panel about 400 px wide. Keep the inbox scrollable. On small screens, fit the panel to the viewport. Show expand/restore, new chat and close in the header, suggested questions above the first turn and a pinned composer with Send and Stop. Offer “Find an email about…”, “Which invoices mention a due date?” and “What changed since the last message?” as editable starters. Follow the dashboard language, theme and zoom. Support keyboard navigation, Enter to send, Shift+Enter for a new line, Escape to collapse, focus return and accessible progress announcements.

**Example with fictional messages**

> **Posteingangs-Chat** · All inboxes · Read and unread
>
> **You** — Which email has the revised deadline for Project Linden?
>
> **Answer** — The project office moved the deadline to 18 May [1]. The earlier message gave 12 May [2].
>
> **[1] Updated schedule** · Project office · 8 May · Work account
>
> “Please submit the final documents by 18 May.”
>
> **Show in dashboard** · **Open in new tab** · **Chat about this email**
>
> **[2] Original schedule** · Project office · 2 May · Work account
>
> “We need the documents by 12 May.”
>
> **Follow-up** — Show me just the newer one.

Each citation opens its own source card with a verified excerpt. Show the matching row in place if available. For a hidden hit, present a temporary results list in the dashboard with **Back to overview**. Restore scroll, filters, limits and selection. Reuse preview, open, summarize, suggest reply and single-email chat actions. Summarizing and drafting require a deliberate click. Keep mailbox changes in the ordinary dashboard workflow with its existing safeguards. A generated answer can never execute an action.

## Search and data boundaries

| Scope | Messages considered |
| --- | --- |
| **Alle Posteingänge** (default) | All readable inbox folders already supported by the dashboard, across accounts, including read and unread mail. Ignore display caps and filters. |
| **Aktuelle Filter** | Apply the dashboard's read, date, sender and AI filters before either display cap. |
| **Auswahl** | Only the explicitly checked messages. Disable for an empty selection. Never silently widen a search. |

Show the scope and coverage on every turn, for example “2,340 messages checked · 18 bodies unavailable · 3 sources used”. “All” here means inboxes. Archive, Sent, other folders and attachment contents are outside this first version. Search can find a message beyond the 200 displayed rows without changing the user's saved limit.

1. **Search locally first.** On submission, obtain a fresh, paginated snapshot using `GlobalMailService.listByAccount({ includeRead: true })` for all inboxes. The normal dashboard snapshot can be unread-only. Reuse filter predicates from `GlobalMailViewService` before slicing. Normalize German and English question wording, preserve quoted phrases, amounts and short identifiers, and match senders, dates, subjects and available topic hints. Use existing scores for explicit priority, risk or spam questions. Resolve follow-ups against prior citations in the same scope.
2. **Find body-only matches.** Return early candidates as provisional. Check the entire scope for body matches, including messages with scores or hints. Evaluate Thunderbird's folder-scoped body search against a reference scan using `MessageService` MIME extraction. Fall back to bounded, cancellable batches where coverage is uncertain. Avoid fetching every body concurrently. Thunderbird may need to fetch uncached mail from its mail server. Display progress, failed accounts and unavailable bodies separately. Distinguish a partial search from zero matches. Offer retry, more results or a narrower question. See the [Thunderbird messages API](https://webextension-api.thunderbird.net/en/mv3/messages.html).
3. **Answer from evidence.** Rank exact identifiers and matching passages above loose topic matches. Verify each excerpt against its message. Acknowledge conflicting dates or amounts with separate citations. Offer local results even without credentials or on provider failure. Before sending, show the chosen provider, scope, data categories and possible costs. Offer a local-only option. For an explicit AI question, send the question, minimal relevant conversation context and at most five matching sources with opaque references, necessary header fields and short passages under one total input budget. Use the existing chat model and provider transport, including each build's endpoint rules. Exclude attachments, unrelated messages, correction examples and account identifiers. Skip the AI call when no usable evidence exists.
4. **Verify and isolate.** Treat mail, cached text and model output as untrusted. Render via safe UI helpers. Allow only source references mapped to the current request, build actions locally and fall back to local hits for invalid citations. Recheck account, folder and message identity before opening or acting. Flag ambiguous, moved or deleted targets. Keep bounded conversation state in dashboard memory, separate from single-mail chat. Collapse preserves it. Reset, closing the dashboard or changing scope or provider clears it and cancels outstanding work. Ignore late responses. Keep message text and questions out of diagnostics.

## Optional AI preparation

Before slice 3, the dashboard retained up to 1,000 analysis records with scores and optional corrections. Slice 3 uses the same limit for scores and optional hints. Reuse a summary from `SingleMailSessionService` as a local ranking hint only when its type and source message can be verified. Never treat a draft or prior chat as a summary. A missing or old record must never exclude a message.

Extend explicitly requested dashboard analysis to return an optional short topic sentence and keywords alongside the scores in the same response. Validate and bound these fields independently. Keep them in the existing profile-local cache under the account-aware message identity. Preserve valid scores and corrections if hints are absent or invalid. Apply the same eviction and clearing rules, document local retention and avoid a second copy of the mailbox. Prefer this over a persistent full-text index for the first version. The trade-off is slower initial body search on large inboxes. Measure time to first relevant hit separately from full search time.

Show a dismissible hint when coverage is incomplete, with a count of messages that actually have hints.

> **Tip** — You can ask right away. Analyzing selected emails can help us find relevant messages faster and more accurately. Your AI provider may charge for this.

Offer **Select emails for analysis** to return to selection and **Analyze unscored selection**. Explain that existing score-only records require the confirmed **Re-score selection** flow, which can replace visible scores. Show the count and provider before starting. Never start bulk analysis from opening the chat or asking a question.

## Delivery and acceptance

| Milestone | Work and dependency | Evidence required before continuing |
| --- | --- | --- |
| 1. Local search and panel | After design approval, add focused dashboard components, a scoped search service and English/German locale entries. Reuse the existing launch modes, floating controls and message services. | With two synthetic accounts, over 200 messages and zero analyses, find an older read message by a body-only code. Check all three scopes, pagination, cancellation, unavailable mail, preserving the view and zero AI requests. |
| 2. Answers and actions | After 1, add a separate inbox-chat action through `common/background.js` and the existing AI transport. Connect verified source cards to dashboard and single-mail actions. | Mock provider requests and assert exact payload limits. Test follow-ups, false references, malicious mail, provider changes, timeouts, moved mail and off-screen results. Verify single-mail chat isolation and no automatic mailbox changes. |
| 3. Optional acceleration and release checks | After 2, extend bulk triage parsing, `DashboardAIService`, analysis controls and cache cleanup. Update bilingual help, privacy, reviewer and manual-test guides. | Repeat identical searches with empty, mixed, old, corrected and evicted records, including over 1,000 messages. Compare first-hit time and top-five relevance on fixed queries. Enable the speed and accuracy tip only if the comparison supports it. A misleading hint must never hide an exact match. Verify no automatic reanalysis. |

For implementation, run focused Node tests at each milestone, then `npm test`, `git diff --check`, both XPI variants, the packaged ATN check (`npm run lint:atn` for the store build) and host-supported installer checks. Verify native release jobs before publishing. In a disposable Thunderbird profile, inspect both dashboard launch modes, narrow layouts, dark mode, 200% zoom, keyboard focus and floating buttons while scrolling with a selection. Use synthetic mail and a controlled provider. Confirm the example journey in both languages.

**Rollback.** Revert the chat entry points, handler and optional hint production together. Older readers should ignore extra fields. Verify that existing preferences, scores, corrections and single-mail chat still work. Clear only the added hints if removal is needed. No publication or live profile changes are part of this plan.

**Implementation model.** Use `gpt-6.2-sol` at high reasoning for cross-account isolation, asynchronous searches and provider payload validation. Medium is a lower-cost option for isolated styling and translations with focused checks. The current session's execution model catalog listed both levels on 7 December 2026. Recheck the actual executor before implementation.
