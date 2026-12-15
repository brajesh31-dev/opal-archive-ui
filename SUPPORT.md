# Support

Use the [instrument API](docs/API.md), [accessibility guide](ACCESSIBILITY.md), or [installation section](README.md#install-from-github-packages) to separate an integration problem from a control regression.

| Problem | First check |
| --- | --- |
| Timeline selected an unexpected record | Compare the stable record ID before and after the filter changed. If a graph drag was cancelled, the prior ID should be restored. Test the native radio group separately. |
| The loupe crop looks wrong | Give the exact 1–3 magnification and viewport; capture the selected image framing rather than relying on perceived size. |
| A review flag appears missing or duplicated | Report the sequence of named checkboxes and the expected flag set, and state whether the value was assigned programmatically or changed by the user. |
| The package does not resolve | Include its exact name, version, and which registry or archive you used. Verify the GitHub scope separately from npmjs.com. Never paste a token. |

Report with the [archive control issue form](https://github.com/brajesh31-dev/opal-archive-ui/issues/new/choose). Include the demo URL, commit or version, browser/device, input sequence, reduced-motion setting and expected final state. Reproduce using fictional archive records. Send sensitive reports through [SECURITY.md](SECURITY.md) instead of a public issue.
