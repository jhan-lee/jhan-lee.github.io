# ov3dlab

A buildless research notebook for indoor Online Open-Vocabulary 3D Instance Segmentation, based on RGB-D and pose. Hosted alongside the existing academic website at `/ov3dlab-r7k9m2/`.

## Features

- Goals, experiments, observations, papers, ideas, research principles, and decision logs.
- Experiment status, cues, learned, unknown, next-step applicability, findings, failure explanations, and next steps.
- Observation rows with scene, object, frame t, reach 10/25/50%, an explicit reach definition, Full/Partial scope, comparison target, method, metric, value, denominator, and evidence.
- Exact-condition comparison that preserves repeat measurements without aggregating incompatible results.
- Search, dashboard updates, meeting selection, print/PDF styles, CSV and Markdown exports.
- Validated JSON backup and restore. Restoration first downloads the previous workspace.
- A separate demo workspace and empty templates for EXP 39–41. No real experiment outcomes are bundled.

## Storage

The app stores records in this browser's `localStorage`. It does not upload records or synchronize devices. Back up with JSON and restore on another device. CSV and Markdown are reporting formats, not restore formats. The demo uses a separate storage key.

The static application is public. Browser records are not embedded in the repository or shared by sending the URL. Browser storage is not an access-control boundary against other scripts on the same origin. Do not add untrusted scripts to the parent website.

Concurrent tab updates are detected. An editor opened before another tab's update must be reopened. Invalid stored data is preserved for recovery rather than silently reset. Failed writes display an error instead of reporting success.

## Running

Serve this directory with a static web server. There are no dependencies or build steps. Open through HTTP(S), not `file://`, because the app uses JavaScript modules.

```sh
python3 -m http.server 8080
```

## Deployment

Keep this directory at `ov3dlab-r7k9m2/` in the existing GitHub Pages publishing branch. These files have no Jekyll front matter and are copied as static assets. The existing root website and workflows remain intact. A scoped `sitemap: false` default in `_config.yml` excludes this notebook directory from the generated sitemap. The app also has a `noindex,nofollow` tag and no homepage navigation entry. These measures reduce discoverability; they do not provide authentication.

## Evaluation semantics

Missing values are `null`, never zero. A zero denominator requires a missing value. Numeric results require the `done` observation status and a metric name. Reach requires its own definition; it is independent of Full/Partial scope. The dashboard reach matrix summarizes only registered rows, not total scene coverage.

Rows align only when dataset, split, protocol, scene, object, frame, reach, reach definition, scope, comparison, metric, and unit match. Repeated measurements remain individual. No ranking or pooled score is generated. Research objectives do not require an end-to-end pipeline or Q-Completion assumption.

## Validation

```sh
node --test ov3dlab-r7k9m2/tests/model.test.mjs
node --check ov3dlab-r7k9m2/app.mjs
```

The model tests cover JSON round trips, missing versus zero values, zero denominators, protocol separation, repeated observations, derived dashboard counts, relationship cleanup, search, and safe exports. Browser QA additionally covers experiment and observation creation, status updates, reload persistence, combined filters, and JSON download/restore.
