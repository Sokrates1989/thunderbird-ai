# Test the Windows installer

> [Deutsche Version](windows-installer-testing.de.md)

The primary Windows artifact is
`Thunderbird-AI-Setup-3.12.1-win-x64.exe`. It installs only for the current user
and requires no administrator privileges.

## Automated isolation test

From the repository root:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\installer\windows\test-setup.ps1
```

Add `-PrivateAi` to run the same isolated test with the private AI installer.
Build a self-distributed Windows installer with `-PrivateAi` on
`installer/windows/build-setup.ps1`. The generated installer filename includes
`-local-ai`. Build the standalone local AI XPI with `-PrivateAi` on
`build-addon.ps1`. Test a direct private-IP HTTP custom endpoint and verify that
the extension rejects an HTTP hostname and any redirect.

The test uses only `%LOCALAPPDATA%\ThunderbirdAIInstallerTest` and
`HKCU\Software\ThunderbirdAIInstallerTest`. It verifies installation, valid XPI
paths for both language catalogs, replacement of a profile XPI, old-version
cleanup, a second setup run as update, both registry views, and complete
uninstallation. It does not read or modify a real Thunderbird profile and does
not quit or launch Thunderbird.

## Manual acceptance test

1. Save open drafts and start the installer without administrator rights.
2. Select **Deutsch**, accept the GPL, and confirm that the prompt says setup
   will close Thunderbird normally and restart it by default after installation.
   Setup must not continue without license acceptance.
3. Thunderbird must quit normally and restart afterwards. Setup must never
   force-terminate it.
4. Accept any one-time prompt enabling the side-loaded add-on and its message
   modification, movement, and deletion permissions.
5. Confirm the add-on appears and existing API settings remain present.
6. Select OpenAI, Claude, Mistral, DeepSeek, and the custom endpoint in settings;
   OpenAI must be the default. With an available key, summarise an email and run
   the API test. The popup must show **Version 3.12.1** and German UI.
7. Select **English**, save, and confirm popup, reply editor, and help switch to
   English and retain the choice after restart.
8. Set both launch-mode selectors to **tab** without pressing the global Save
   button. Run the English installer again and confirm an in-place update, both
   launch modes, and existing provider settings remain intact.
9. Leave the dashboard open in a tab before updating. The first dashboard start
   afterwards must replace old AI dashboard tabs with exactly one fresh tab and
   preserve normal Thunderbird tabs. Repeated toolbar clicks must focus the
   existing dashboard. Confirm independent dashboard overlay/tab and single-mail
   overlay/window/tab preferences plus content-free support diagnostics.
10. Open the single-message assistant in each of its three modes. Verify that
    the two top-right mode buttons always lead to the other two modes, that the
    persistent compact window survives focus changes in Thunderbird, and that
    its **×** button closes it. Generate a result, switch modes, close, and reopen
    the same message; the result must remain available for the current session.
11. Select dashboard messages and move both complete bulk-action bars outside
    the viewport. Verify that the floating selection count and five matching
    actions appear with localized hover/focus tooltips, then disappear when a
    complete bar becomes visible or the selection is cleared.
12. Uninstall through Windows **Installed apps**, restart Thunderbird, and
    confirm the add-on is removed.

The test build is not Authenticode-signed and can trigger SmartScreen. A public
release installer must pass the protected pipeline's publisher and timestamp
checks before upload. Verify the downloaded public release with
`Get-AuthenticodeSignature`; require `Status: Valid`, the expected publisher,
and a timestamp certificate. See [Windows code signing and
SmartScreen](windows-code-signing.md). Signing substantially improves trust but
does not guarantee immediate SmartScreen reputation for a new publisher.
