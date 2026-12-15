# Evaluation Pro — Google Drive File Sync Manifest

**Purpose:** This manifest records the private Google Drive archive for the Evaluation Pro project. The Drive archive is for the owner's future chats, AI agents, testing, and recovery. It is **not** the public release channel.

**Last synchronized:** 2026-11-01 (UTC)
**Current local implementation:** v1.17 per-tab reliability correction, fast LTM Parallel-4 completion/refresh, and fast Verify All contractor traversal.
**Drive/Docs sync note:** The owner explicitly waived new private Drive uploads and Google Doc changelog append for this follow-up because of a storage problem. The earlier HTTP 403 upload/append failures remain historical; no new external sync call was made for this change and no false Drive ID is recorded.
**Repository:** `shrony25/epro`
**Working branch:** `arena/fba65677-epro`
**Release status:** Public v1.17 is explicitly blocked. Public root/download/Pages/Sheet/title remain v1.16 until the owner gives explicit approval.

## Permanent locations

- Drive root folder: [Evaluation Pro Project Context](https://drive.google.com/drive/folders/1BV7p8tPfwd6HDzRUs5uhCNGQTK8683Jr)
  - Folder ID: `1BV7p8tPfwd6HDzRUs5uhCNGQTK8683Jr`
- Master Google Doc: [Evaluation Pro — Master AI Project Context and Change Prompt](https://docs.google.com/document/d/1Va1Ue2tZjONCl7m7gZY7BDEqgpkb8kLVK4ruISQMuXk/edit)
  - Document ID: `1Va1Ue2tZjONCl7m7gZY7BDEqgpkb8kLVK4ruISQMuXk`
- GitHub context prompt: [AI-PROJECT-CONTEXT-PROMPT.md](https://github.com/shrony25/epro/blob/arena/fba65677-epro/AI-PROJECT-CONTEXT-PROMPT.md)
- Corrected v1.17 test download: [Evaluation-Pro-v1.17-Test.user.js](https://github.com/shrony25/epro/raw/refs/heads/arena/fba65677-epro/Evaluation-Pro-v1.17-Test.user.js)

## Drive folder structure

| Folder | Drive ID | Purpose |
|---|---|---|
| `00-Context-and-Manifests` | `1Lsnr55PC2JF9-8NyZOM12v6yIDSr0BQh` | Prompt and synchronization manifests |
| `01-Public-v1.16` | `1AIXDL082W5S8ix1FEVxJr64ilTO3fi9t` | Protected public v1.16 root/download files |
| `02-Readable-Source` | `1LR-d-BA-AxNd4shhRLcx1X9oYGPoBsRR` | Historical and protected readable source |
| `03-v1.17-Personal-Test` | `1fXvIFVsDpMcxNwoGAm5C8g5VkqZzM3hp` | Separate local v1.17 test artifact |
| `04-Validation-Tests` | `1UWYsZRISAkVy6mKhOKvtPql9pwAiNn8C` | Regression suites |
| `05-License-Server` | `1Z5ZAGcJ_CS95a6EjuoBRPRT06AmBrWO2` | Google Apps Script license API files |
| `06-Project-Docs-and-Site` | `1mog4qtfEKffadwbM_5vPYRKpUM5bfFx9` | README, public site, admin, sales notes, manual |

## Uploaded files

### `00-Context-and-Manifests`

| Repository path | Drive file | Drive ID | SHA-256 |
|---|---|---|---|
| `AI-PROJECT-CONTEXT-PROMPT.md` | [AI-PROJECT-CONTEXT-PROMPT.md](https://drive.google.com/file/d/164hXJ88X0a-ZsoaTxDomRnYSzDGO4gwo/view?usp=drivesdk) | `164hXJ88X0a-ZsoaTxDomRnYSzDGO4gwo` | `0ce32c36c64438dcb2c6e0a89e0e33e26d93097bc1b179d2762866e4973c3616` |

### `01-Public-v1.16`

These are protected snapshots. Do not overwrite them with v1.17 before explicit owner approval.

| Repository path | Drive file | Drive ID | SHA-256 |
|---|---|---|---|
| `evaluation-pro.user.js` | [root-evaluation-pro.user.js](https://drive.google.com/file/d/12c7LZjQc27VXRUSlQuRM0J78y-qN8AoN/view?usp=drivesdk) | `12c7LZjQc27VXRUSlQuRM0J78y-qN8AoN` | `86d7ae6df38f867dc0bc17d65425d5fd89775fe542c7cfeb2ae2b82ab5dba0eb` |
| `evaluation-pro.meta.js` | [root-evaluation-pro.meta.js](https://drive.google.com/file/d/1HpQmCJTTojGkeoeHwS_6ph0k0_lsg87U/view?usp=drivesdk) | `1HpQmCJTTojGkeoeHwS_6ph0k0_lsg87U` | `79d592b2378d66021fd2cc821ae476024c2d06619fc913802e89551793044d9e` |
| `download/evaluation-pro.user.js` | [download-evaluation-pro.user.js](https://drive.google.com/file/d/14uGSoqX-QKiHncU4pVL7fTTFG0JQkA4J/view?usp=drivesdk) | `14uGSoqX-QKiHncU4pVL7fTTFG0JQkA4J` | `86d7ae6df38f867dc0bc17d65425d5fd89775fe542c7cfeb2ae2b82ab5dba0eb` |
| `download/evaluation-pro.meta.js` | [download-evaluation-pro.meta.js](https://drive.google.com/file/d/1evQPIckEcW6SLf5dtxrW700qdMJJ4ehI/view?usp=drivesdk) | `1evQPIckEcW6SLf5dtxrW700qdMJJ4ehI` | `79d592b2378d66021fd2cc821ae476024c2d06619fc913802e89551793044d9e` |

### `02-Readable-Source`

| Repository path | Drive file | Drive ID | SHA-256 |
|---|---|---|---|
| `Evaluation-Pro-v1.13-Master-Source.user.js` | [Evaluation-Pro-v1.13-Master-Source.user.js](https://drive.google.com/file/d/12rS1sAwFR8_RNLPJu-T2jP3k5FGH8IO2/view?usp=drivesdk) | `12rS1sAwFR8_RNLPJu-T2jP3k5FGH8IO2` | `af08e7e3faa2c60b84592f10fda946b49c99c50a28126f9b446a6f39d22e5360` |
| `Evaluation-Pro-v1.15-Master-Source.user.js` | [Evaluation-Pro-v1.15-Master-Source.user.js](https://drive.google.com/file/d/1i1NYGzp0bDJ6rkizCYUUSTKsQSwUKfSk/view?usp=drivesdk) | `1i1NYGzp0bDJ6rkizCYUUSTKsQSwUKfSk` | `917e2b378441dc473f080ad63a9d06e487422f84d67cb25987f6e849734fbbb4` |
| `Evaluation-Pro-v1.16-Master-Source.user.js` | [Evaluation-Pro-v1.16-Master-Source.user.js](https://drive.google.com/file/d/17KircUVm7phuZeSmUDfYRsFWqdW3Owzt/view?usp=drivesdk) | `17KircUVm7phuZeSmUDfYRsFWqdW3Owzt` | `cf8e7da63983e4d4fda69b8cea02b907b88e61961920d025efd78ab4dd4ff4ef` |
| `Evaluation-Pro-v1.17-Master-Source.user.js` | **NOT UPLOADED — owner waiver (storage problem)** | `PENDING` | `43699006a98ba6885450b332142e69a61b1301697dda7979174840032a40ea1b` |

### `03-v1.17-Personal-Test`

| Repository path | Drive file | Drive ID | SHA-256 |
|---|---|---|---|
| `Evaluation-Pro-v1.17-Test.user.js` | **NOT UPLOADED — owner waiver (storage problem)** | `PENDING` | `53f5400de0cf519e0a9aade115c866a01af2449ceaf187dd651e7f457668a2c7` |
| `Evaluation-Pro-v1.17-Test-previous-2026-11-01.user.js` | [historical previous v1.17 artifact](https://drive.google.com/file/d/1kFWHNYSszDiodUOvwFOis529wk_sCGTs/view?usp=drivesdk) | `1kFWHNYSszDiodUOvwFOis529wk_sCGTs` | `99bacb1b36265ef36015038c5c48a992e93ff24dbc6808dcec4e8bea6c27884c` |

### `04-Validation-Tests`

| Repository path | Drive file | Drive ID | SHA-256 |
|---|---|---|---|
| `tests/suite-A-automation-license.js` | [suite-A-automation-license.js](https://drive.google.com/file/d/1b7zdwSIOWEAJe4ZWAcwIsCyKyOtebua2/view?usp=drivesdk) | `1b7zdwSIOWEAJe4ZWAcwIsCyKyOtebua2` | `311b548565f20331760ecdb25557518af94332609f3f979cc5f6c09ee54bf97c` |
| `tests/suite-B-dropdowns-buttons-trial.js` | [suite-B-dropdowns-buttons-trial.js](https://drive.google.com/file/d/1PHN2PRpy5aHze1LnCg1y0klDjT4P_Sd0/view?usp=drivesdk) | `1PHN2PRpy5aHze1LnCg1y0klDjT4P_Sd0` | `fbc1102b1a8f7396089109f2e642c96884528b1413823abfb90fc973bfc7feb7` |
| `tests/suite-C-hardware-fingerprint.js` | [suite-C-hardware-fingerprint.js](https://drive.google.com/file/d/1jkHAGLcEymByM0Iwrz_r7gD1ZM1di-il/view?usp=drivesdk) | `1jkHAGLcEymByM0Iwrz_r7gD1ZM1di-il` | `b281f9ee3d1f93dd279cade963d77a3375123f1c6041a9174c42a31e464877c5` |
| `tests/suite-D-remote-license.js` | [suite-D-remote-license.js](https://drive.google.com/file/d/17SxOe-YgEIelYiH1d8unPgOtPpU4_WX2/view?usp=drivesdk) | `17SxOe-YgEIelYiH1d8unPgOtPpU4_WX2` | `1fb73912e0f05d3cc2c2b3c335e5f9f86b2e82e654e14aff1489fdce5960f0d4` |
| `tests/v117-validation.test.js` | **NOT UPLOADED — owner waiver (storage problem)** | `PENDING` | `2fef3724ce1f14da4cf8c530924003aae4175fd8cc8d9167ab797820a8c33436` |
| `tools/build-v117.js` | **NOT UPLOADED — owner waiver (storage problem)** | `PENDING` | `d3a125807d0b4f7d3ce8e92998f7b9809416505782d49db71dcd84e4b7893937` |

### `05-License-Server`

| Repository path | Drive file | Drive ID | SHA-256 |
|---|---|---|---|
| `license-server/Code.gs` | [Code.gs](https://drive.google.com/file/d/1627oKEWtbcJJIsWGF8PHKQ0Bmbk6dwOr/view?usp=drivesdk) | `1627oKEWtbcJJIsWGF8PHKQ0Bmbk6dwOr` | `f475a32d6fdf2af351205ec56667e44d28cabf6e61fc35faba55b733a74d3f9b` |
| `license-server/README.md` | [license-server-README.md](https://drive.google.com/file/d/1E--cyLaFd7_HZbtJpu_Qvsp_icJEwURb/view?usp=drivesdk) | `1E--cyLaFd7_HZbtJpu_Qvsp_icJEwURb` | `1cd9ee6d45413410961dd489a357c2e898c274f9d602329f74069cc4587079c6` |

### `06-Project-Docs-and-Site`

| Repository path | Drive file | Drive ID | SHA-256 |
|---|---|---|---|
| `README.md` | [README.md](https://drive.google.com/file/d/1Fs9uiTRcdsplwIHNH6cEJd5Lo_saiSbA/view?usp=drivesdk) | `1Fs9uiTRcdsplwIHNH6cEJd5Lo_saiSbA` | `bf8a58ff6467080937adb2a0e73bc0b693b159c224e739ae02030ae32afc7078` |
| `index.html` | [index.html](https://drive.google.com/file/d/1ICudj0pZ1cG57x7IuvtU59oYnhhIM_PO/view?usp=drivesdk) | `1ICudj0pZ1cG57x7IuvtU59oYnhhIM_PO` | `d13e09cfbd441871356d16f72f1af5f609381398fc3bbf4a1299b51f334393c7` |
| `admin-license.html` | [admin-license.html](https://drive.google.com/file/d/1nAg3C6dxLaUu0ULFVQoYjnXjEIurSjAN/view?usp=drivesdk) | `1nAg3C6dxLaUu0ULFVQoYjnXjEIurSjAN` | `f39c4dd8858039bd2368cbc6994dc1fcf60375b0e90072569eb9bd3d8895282c` |
| `SALES-HOOKS-BN.txt` | [SALES-HOOKS-BN.txt](https://drive.google.com/file/d/1TC1S9cqSrexmo7byStx5vbs1y6wKJ-up/view?usp=drivesdk) | `1TC1S9cqSrexmo7byStx5vbs1y6wKJ-up` | `5fdf2b5e6a86bd2d99eee88121448c266d84f1863fbd1c1c63297e9086c13637` |
| `docs/User-Manual-EN.pdf` | [User-Manual-EN.pdf](https://drive.google.com/file/d/1SDJxWP4oSongzzUwBKL_0ayrNVXDMMIn/view?usp=drivesdk) | `1SDJxWP4oSongzzUwBKL_0ayrNVXDMMIn` | `5fb0d58fd9aee4116b144cd1a86fcaff7f46f7c3b050e73bb4de93330e78ff41` |

## Current private v1.17 implementation mirror status

The current branch now contains the following locally validated private files:

| Local path | Version/status | SHA-256 | Drive status |
|---|---|---|---|
| `Evaluation-Pro-v1.17-Master-Source.user.js` | readable v1.17 private master | `43699006a98ba6885450b332142e69a61b1301697dda7979174840032a40ea1b` | Not uploaded by owner waiver (storage problem) |
| `Evaluation-Pro-v1.17-Test.user.js` | obfuscated v1.17 LTM Parallel-4 personal test | `53f5400de0cf519e0a9aade115c866a01af2449ceaf187dd651e7f457668a2c7` | Not uploaded by owner waiver (storage problem) |
| `tests/v117-validation.test.js` | integrated 61/0 validation harness | `2fef3724ce1f14da4cf8c530924003aae4175fd8cc8d9167ab797820a8c33436` | Not uploaded by owner waiver (storage problem) |
| `tools/build-v117.js` | private rebuild helper | `d3a125807d0b4f7d3ce8e92998f7b9809416505782d49db71dcd84e4b7893937` | Not uploaded by owner waiver (storage problem) |

The previous Drive artifact was renamed, not deleted, to preserve rollback history:
`Evaluation-Pro-v1.17-Test-previous-2026-11-01.user.js` — Drive ID `1kFWHNYSszDiodUOvwFOis529wk_sCGTs`.

This pending state is a synchronization issue only. It is not a release approval and does not change the public v1.16 boundary. Do not claim the private Drive mirror is complete until these four current files receive Drive IDs and links.

## Current local-only follow-up status — 2026-11-01

The following files were rebuilt and validated locally after the owner requested faster Parallel-4 completion and an all-contractor verification button. The owner explicitly said not to upload these new versions to Drive or append the Google Doc because of a storage problem.

| Local path | SHA-256 | Status |
|---|---|---|
| `Evaluation-Pro-v1.17-Master-Source.user.js` | `43699006a98ba6885450b332142e69a61b1301697dda7979174840032a40ea1b` | Local readable private source; 61/0 |
| `Evaluation-Pro-v1.17-Test.user.js` | `53f5400de0cf519e0a9aade115c866a01af2449ceaf187dd651e7f457668a2c7` | Local obfuscated private test build; 61/0 |
| `tests/v117-validation.test.js` | `2fef3724ce1f14da4cf8c530924003aae4175fd8cc8d9167ab797820a8c33436` | Local exact-build harness |
| `tools/build-v117.js` | `d3a125807d0b4f7d3ce8e92998f7b9809416505782d49db71dcd84e4b7893937` | Local rebuild helper |

No Drive ID is assigned for these follow-up versions by design. Existing Drive archive files were not overwritten.

## Current local-only screenshot follow-up — 2026-12-15

The owner supplied the contractor-list screenshot showing row actions `Edit | View`. The private v1.17 source now prioritizes those Edit URLs, keeps the older Evaluate Tenderer fallback, and uses concurrent authenticated page reads for Verify All. The owner again waived Drive/Docs synchronization because of a storage problem; no new external sync was attempted.

| Local path | SHA-256 | Status |
|---|---|---|
| `Evaluation-Pro-v1.17-Master-Source.user.js` | `43699006a98ba6885450b332142e69a61b1301697dda7979174840032a40ea1b` | Local readable private source; 61/0 |
| `Evaluation-Pro-v1.17-Test.user.js` | `53f5400de0cf519e0a9aade115c866a01af2449ceaf187dd651e7f457668a2c7` | Local obfuscated private test build; 61/0 |
| `tests/v117-validation.test.js` | `2fef3724ce1f14da4cf8c530924003aae4175fd8cc8d9167ab797820a8c33436` | Local exact-build harness |

## Current local-only correction — 2026-12-15

The owner clarified that `Edit` is exclusively for Verify All. Serial and LTM Parallel-4 must continue to use only fresh `Evaluate Tenderer` links; e-GP adds Edit after a form has started. The local private build and tests were corrected accordingly. Drive/Docs synchronization remains waived by the owner.

| Local path | SHA-256 | Status |
|---|---|---|
| `Evaluation-Pro-v1.17-Master-Source.user.js` | `43699006a98ba6885450b332142e69a61b1301697dda7979174840032a40ea1b` | Local readable private source; 61/0 |
| `Evaluation-Pro-v1.17-Test.user.js` | `53f5400de0cf519e0a9aade115c866a01af2449ceaf187dd651e7f457668a2c7` | Local obfuscated private test build; 61/0 |
| `tests/v117-validation.test.js` | `2fef3724ce1f14da4cf8c530924003aae4175fd8cc8d9167ab797820a8c33436` | Local exact-build harness |

## Synchronization rules for future changes

1. The repository and this manifest are the source of truth for versions and file paths.
2. The Google Drive folder is a private working archive and backup, not a public v1.17 release.
3. Keep the protected v1.16 files in `01-Public-v1.16` unchanged until the owner explicitly approves public v1.17 release.
4. When a personal/test build is finalized, upload the new exact file to the matching Drive folder and update this manifest with its size, SHA-256, Drive ID/link, date, and validation result.
5. For an existing Drive file that represents the current version, update its content rather than creating ambiguous duplicates; preserve old versions only when needed for rollback/history.
6. Update `AI-PROJECT-CONTEXT-PROMPT.md` and the master Google Doc together with every accepted change.
7. Update the relevant source, obfuscated build, tests, license-server files, site/reference files, and this manifest together when those files actually change.
8. Run source and obfuscated validation and require `0 failed` before calling a build final.
9. Never update public GitHub Pages/root/download files, public Sheet, or public title for v1.17 without explicit owner approval.
10. Future AI agents must read both `AI-PROJECT-CONTEXT-PROMPT.md` and this manifest before modifying the project.
11. A `PENDING` Drive row means the exact local file was validated but the mirror upload has not succeeded; retry only after the Drive connector/permission issue is resolved, then replace the pending row with the real Drive ID, link, checksum, and date.
12. For the 2026-11-01 fast Parallel-4/Verify All follow-up, the owner explicitly waived new Drive/Docs synchronization because of a storage problem; do not retry those uploads/appends unless the owner requests it.

## Current release gate

The owner said: **Do not publicly release v1.17 now. Wait for explicit approval.** The Drive archive may contain the v1.17 personal test artifact, but that does not authorize public deployment.
