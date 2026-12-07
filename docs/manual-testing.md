# Manual acceptance testing

> [Deutsche Version](manual-testing.de.md)

Use disposable messages and preserve drafts before installer or delete tests.
The automated suite remains the first validation layer; this checklist covers
Thunderbird behavior that mocks cannot prove.

## Inbox Chat

1. In a disposable profile, load two inboxes with over 200 synthetic messages.
   Put a unique code only in the body of an older read email. Leave all mail
   unanalyzed, use the unread-only dashboard and set its combined limit to 50.
2. Open **Inbox Chat** with the bottom-right bubble and search for the code
   under **All inboxes**. Expect the email, account and matching excerpt.
   **Open in new tab** must open that email. The dashboard limit stays at 50.
3. Use **Current filters** with read mail excluded, then included. The target
   must appear only in the second search. Try **Selected messages** with no
   selection and with a different email checked. Expect no search outside the selection.
4. Stop a running search. Check that results do not resume appearing. Close
   and reopen the panel to verify the transcript is retained, then use
   **Start a new chat** to clear it. Opening another dashboard starts a new chat.
5. In both dashboard launch modes, use a small window, 200% zoom and dark
   mode. Verify the bubble and existing floating controls, Enter and
   Shift+Enter, Escape and focus return. Check the German and English labels.
   Search works without an AI account. Thunderbird may fetch uncached mail from its mail server.
6. With a controlled test provider, search for synthetic mail and select
   **Get an AI answer**. Check the provider, scope and source titles. Choose
   **Keep local results** and confirm the provider received no request. Repeat
   and select **Send to AI**. The test provider should receive at most five
   short source excerpts and the relevant question text.
7. Click a citation, then **Show in dashboard** for a message beyond the
   display cap. **Back to overview** should restore scroll position and
   preserve filters, limits and selection. Use **Ask a follow-up** to work
   from the cited sources. Switch scope and verify a new conversation starts.
8. Search with no saved analysis. The search should finish and offer optional
   preparation. Select an email in the dashboard and request analysis from the
   chat. Confirm the provider and count, then check that a returned hint is
   counted after repeating the search. Use the existing **Re-score selection**
   confirmation for a message that already has only scores.
9. Search for a reference that appears only in unanalysed mail and for wording
   that appears in a saved hint. Exact matches must still appear. A related
   match should show a verified excerpt of the original email. Choose **Clear
   saved search hints** and verify stored scores and corrections are kept.

For a mock model, put “The carrier supplement was added to the statement.” in
a synthetic email. Return the three ordinary scores and this optional field
in the bulk analysis response. Search for “freight surcharge” afterward.

```json
{
  "topic": "Freight surcharge on the statement",
  "keywords": ["freight surcharge", "shipping fees"],
  "anchor": "The carrier supplement was added to the statement."
}
```

Put this object in the response row's `searchHint` field. Search should label
the result as related and show the original anchor. Repeat with a fabricated
anchor and verify it does not create a related result.

## Dashboard loading and views

1. Open the global dashboard and confirm loading ends with supported accounts,
   newest unread mail first, and a grouped View panel whose open/closed state is
   retained.
2. Switch to **Combine accounts** and confirm the default total limit of 50 and
   the originating account labels. With at least 75 matching messages, set
   **Maximum messages overall** to 75 and confirm 75 messages appear. Restart
   Thunderbird and confirm the value persists. Switch to the per-account layout
   and confirm the separate limit and selected layout persist on reopening.
3. Test all date, participant, sender, count, score, and analysed-state filters
   and sorts, including global cross-account score sorting.
4. Confirm sender search preserves selections outside the current search result,
   **All** selects or clears only visible matches, and date boundaries are
   inclusive. Enable **Include read messages** and confirm read and unread Inbox
   mail is reloaded, read subjects use normal weight, and a read row offers the
   amber **Mark as unread** action. Disable it and confirm unread-only returns.
5. Enable local previews, change the global line count, and confirm only the
   visible limited message slice loads content.

## Selection, bulk analysis, and corrections

6. Exercise individual selection and Select all; both top and bottom bulk bars
   must remain synchronized.
7. Analyse a mixed selection. Only unanalysed messages receive scores; normal
   analysis skips existing scores. Re-analysis requires confirmation and must
   not delete saved correction references.
8. Correct importance, spam, and risk independently with different reasons and
   notes. Confirm validation rejects a no-op, filters update immediately, and
   values survive reopening.
9. Delete the corrected source message and confirm its separate learning record
   remains manageable under Settings.

## Single-message actions

10. From the dashboard open Summary, Suggest reply, AI Chat, and single-message
    analysis. Equivalent workspaces for the same message/mode should focus an
    existing tab where Thunderbird supports tab detection.
11. Confirm three action columns and equivalent right-click actions: AI actions,
    reading options, and email actions. Switch between direct titled groups and
    grouped submenus; hover, click, and keyboard navigation must remain usable.
12. With global preview disabled, load only one message preview. `+` adds four
    visible lines up to 20 and `−` removes four down to one. Open a second
    preview and confirm it starts at the last selected height without resizing
    the first one. Restart Thunderbird and confirm that default remains saved.
    The expand icon opens the original mail in a tab, and `×` removes only that
    preview.
13. Mark one and several messages read. Successful messages disappear from the
    default unread view while partial failures are reported without rolling back
    success. With read messages included, mark one read row unread and confirm it
    remains visible with the green **Mark as read** action.

## Reply workflow

14. Test plain-text and HTML summaries.
15. Generate a reply and confirm only the middle editor scrolls. Refine it once,
    edit it manually, and test copy plus native compose handoff.
16. Verify Reply All, original quote, and attachment options, their persisted
    defaults, safe HTML escaping, and identity selection from exact recipients
    before the source account default.
17. Force a compose failure and confirm the current draft is copied while it
    remains visible.

## Delete, archive, and PDF export

18. Cancel and confirm single and bulk deletion using disposable mail. Success
    appears only after refresh proves removal; background diagnostics contain no
    email content or internal message IDs. The technical delete diagnostic
    starts collapsed after a clean success and opens automatically for an
    error or incomplete deletion.
19. Configure Thunderbird yearly archives and test messages from different
    years/accounts. Native account/identity settings must control each target.
20. Run **Check archive folders** and confirm only Thunderbird-designated
    archives appear. The help action must open official guidance without
    changing mail or settings.
21. With PDF Archiver enabled, export one dashboard message and confirm its
    review dialog receives exactly that message. Disabled or incompatible
    installations must show the safe GitHub installation/update path.

## Providers, scoring, and resilience

22. Complete the [provider acceptance test](api-keys/README.md#shared-provider-acceptance-test)
    for each available provider. Built-in URLs remain read-only; unsaved provider
    profiles remain separate; a custom host requests only its exact permission.
    Confirm that HTTP URLs, including loopback and private addresses, are
    rejected before a permission request. Confirm that a direct HTTPS custom
    endpoint works and that a redirect produces a configuration error.
    On first opening Settings, provider and Thunderbird archive configuration
    must be collapsed. The provider summary must show the configured provider or
    a red warning when its required configuration is incomplete. For every
    provider, open the API-key help button and verify the three localized steps,
    official credential link, provider-specific full guide, all-provider guide,
    keyboard focus, Escape close, and modal backdrop.
    Change a provider field and verify that the top and bottom Save buttons
    enable together and the floating Save action appears. A successful API test
    must save the tested values automatically and report both outcomes. A failed
    connection or failed save must leave the edited values visibly unsaved.
23. Test newsletter/bulk signals and sender frequency, then confirm an explicit
    wanted-sender correction overrides the local spam floor.
24. Trigger one temporary provider failure. The UI remains loading across
    bounded retries and eventually reports a specific network, timeout, rate,
    server, key, or credit error.
25. Trigger one transient local correction-save failure and confirm the stable
    message identity produces at most one archive entry.

## Language, persistence, and recovery

26. Switch the UI to English and German and verify dashboard, popup, reply
    editor, settings, help, errors, and accessibility text follow the selection
    after restart.
27. Confirm usage statistics show provider/model token counts and the dated,
    limited OpenAI USD estimate without exposing keys.
28. Test overlay/tab preferences independently. Exercise the fifth-open and
    repeated-fullscreen adoption prompts, Later cycles, permanent dismissal,
    and focus of an existing dashboard tab. Change both launch-mode selectors
    without using the global Save button, run an installer update, and confirm
    both choices remain selected afterward.
29. Update while a dashboard tab is open. The first launch must replace stale AI
    dashboard tabs with exactly one fresh tab without closing normal Thunderbird
    tabs. A stalled tab action must time out and allow a later retry.
30. Confirm support diagnostics show add-on/Thunderbird versions and bounded,
    content-free action boundaries, including a controlled failure. The support
    section must be the final settings section and its technical report must be
    collapsed initially.
31. Scroll dashboard and single-message views. The refined floating top button
    appears only away from the top and both bulk bars remain synchronized. On
    Settings, verify matching action bars at the top and bottom, and confirm the
    floating Save action remains reachable while an edited form is scrolled.
32. Use a synthetic AI response containing a heading, emphasis, nested and task
    lists, a table, a quote, code, a web link, raw HTML, a `javascript:` link,
    and a Markdown image. Action results, AI Chat, assistant reply history, and
    the saved result must share readable formatting. Raw HTML stays visible
    text, the executable link is not clickable, and the image is represented as
    a link without a remote request. Operator messages and the editable reply
    draft must retain their exact literal text.
33. Confirm the main dashboard toolbar action is named **AI Mail Assistant**.
    The message-specific action remains **AI Assistant**, while Thunderbird's
    add-on manager continues to show **AI Mail Assistant for Thunderbird**.
34. Configure Hugging Face Inference Providers as documented with
    `openai/gpt-oss-120b:cheapest` and run the API connection test using only
    synthetic input. It must return success instead of an empty-output error.
35. Open AI Chat from the single-message popup. It must open or focus an
    expanded Thunderbird tab. Confirm user and assistant messages use opposite
    bubble alignment and distinct avatars. Enter must send, Shift+Enter must
    insert a line break, and a cycling one-to-four-dot assistant bubble must
    remain visible until it is replaced in place by the Markdown-formatted
    answer. Close and reopen the chat and confirm that the conversation remains.
    **Start new chat** must require confirmation, preserve the conversation when
    cancelled, and clear both visible bubbles and subsequent API context when
    confirmed. It must be disabled for an empty chat and while an answer is pending.
36. For an official GitHub Windows release, run `Get-AuthenticodeSignature` on
    both the versioned installer and stable alias. Both must report `Valid`, the
    configured publisher, and a timestamp certificate; their SHA-256 hashes
    must be identical. Local test builds are intentionally unsigned.
37. In the dashboard, activate a sender filter, a date range, an AI-status
    filter, and minimum score values. A counter beneath the result-status row
    must appear, count the date range as one filter group, and summarize only
    the active sender count, dates, AI status, and non-zero score thresholds.
    **Reset filters** must clear every narrowing value without changing layout,
    sorting, message limit, preview, or collapsed-section preferences. Filters
    must survive refresh and switching
    between overlay and tab during the same Thunderbird session. After a full
    Thunderbird restart, the counter must disappear while those durable display
    preferences remain. It must also stay hidden whenever no filter is active.
    An update from an earlier release must ignore
    and remove its formerly persistent filter values.
38. Collapse **View** and change between account-separated and combined layouts
    plus several sort orders. The result-status row must state the current layout
    and show the exact localized sort label in emphasized text after the counts.
    Apply a sender filter that leaves fewer visible messages than the selected source
    snapshot. Both the result-status row and account heading must compare the same
    visible and source totals, for example **Shown: 4 of 15**.
39. Open one unread message in the single-message workspace. The green action
    must say **Mark as read**. Activate it and confirm that Thunderbird marks the
    message as read, the detail row says **Read**, and the same action becomes
    amber **Mark as unread**. Activate it again and confirm that Thunderbird and
    the workspace both return to the unread state without reopening the window.
40. In Settings, verify that the single-message assistant offers **compact
    overlay**, **persistent compact window**, and **dedicated Thunderbird tab**,
    while the dashboard still offers only overlay and tab. Save each single-mail
    option in turn and launch the assistant from the same message. The lightweight
    overlay may close when Thunderbird regains focus. The persistent window must
    remain open while clicking and scrolling in Thunderbird and must close only
    through its in-page **×** control or the native window controls.
41. In each single-message view, verify that the top-right corner shows compact
    controls for exactly the other two modes. Switch through overlay, persistent
    window, and Thunderbird tab; every transition must retain the same source
    message and must not change the saved default in Settings. Generate a summary
    and complete at least one chat turn, then close and reopen the assistant for
    the same message. Both must be restored. Open another message and verify that
    the prior message's result and chat are not shown.
42. Select at least one dashboard message, then scroll until neither the top nor
    bottom bulk-action bar intersects the viewport. A floating stack must show
    the selection count and the same five icons, colors, and actions for analyzing
    unscored mail, re-scoring, marking as read, archiving, and deleting. Hover and
    keyboard focus must expose each localized action name. The stack must hide as
    soon as either complete bar is visible or the selection becomes empty; its
    buttons must remain visible but disabled while an action is running.

The single-message popup must show version 3.13.1. The dashboard uses unread
status as its default candidate filter; **Include read messages** broadens that
scope only for the current Thunderbird session. Analysis performed outside the
dashboard does not automatically create a dashboard score record.
