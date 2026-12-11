# QNX Build Buddy — Smart Build Assistant

A developer console for teams building software for **QNX 8.0**. It scans a project,
checks the toolchain, composes and runs builds, explains failures in plain English and
exports a report you can hand to a reviewer.

Built for the QNX Global Hackathon (Developer Tooling & Host Tools).

## What it does

| Area | What happens |
| --- | --- |
| **Dashboard** | Project health, toolchain status, recent builds and shortcuts. |
| **Project Analyzer** | Static analysis of stored `.c/.h/.cpp/.hpp`, `Makefile` and `CMakeLists.txt` files. Flags Linux-only APIs (`epoll`, `linux/*`), unsafe libc calls, host-compiler usage, missing `CMAKE_SYSTEM_NAME QNX`, `-march=native` and more. Each finding carries a suggested fix. |
| **Environment Checker** | Probes SDP version, `qcc`, the cross-compiler, `QNX_HOST`, `QNX_TARGET`, target libraries and the CMake toolchain file. |
| **Build Assistant** | Builds a `make` or `cmake` command from your choices (target, configuration, jobs, extra flags), runs it and shows the console output. |
| **Error Analyzer** | Rule engine for common QNX/GCC failures (`-lsocket`, missing headers, wrong compiler, `_QNX_SOURCE`, license problems) plus an optional AI walkthrough. |
| **Reports** | Markdown and PDF export of the analysis, builds, environment and decoded errors. |

## Simulated vs. live

The app never pretends a check happened. Every environment result, build run and check row
carries a `mode` badge:

- **simulated** — no QNX toolchain is attached; values are modelled on a standard SDP 8.0
  install and builds produce a realistic log instead of running `qcc`.
- **live** — the result came from a real QNX machine through the toolchain adapter.

Source analysis is always real: it is static analysis of the files you stored.

## Architecture

```
src/
  routes/_authed/          dashboard, projects, analyzer, environment, build, errors, reports
  components/              UI split by feature (dashboard, projects, analyzer, build, errors, reports)
  lib/
    server-fns.js          server functions: scan, probe, build, decode, report
    queries.js             react-query hooks + formatting helpers
    qnx/
      analyzer.server.js   static analysis rules for C/C++ and build files
      error-rules.server.js  log decoder with plain-English explanations
      toolchain.server.js  the adapter: simulated today, live when an agent is configured
      report.server.js     report assembly
      language.js          file-type detection (shared with the browser)
base44/entities/           Project, ProjectFile, Analysis, BuildRun, EnvironmentSnapshot, ErrorInsight
```

Every record is private to the user who created it (owner-or-admin row-level security).

## Adding real QNX 8.0 integration

`src/lib/qnx/toolchain.server.js` is the only place that talks to the outside world.
Run a small HTTP agent on a machine with QNX SDP 8.0 installed, then add two app secrets:

```
QNX_AGENT_URL   https://your-agent.internal
QNX_AGENT_TOKEN optional bearer token
```

The agent must implement:

```
POST /probe
  -> { "sdp_version": "8.0.0",
       "checks": [{ "id", "group": "sdk|compiler|toolchain|environment",
                    "label", "value", "status": "ok|warn|fail", "detail" }] }

POST /build   { "command": "make -j4 CC=qcc ...", "project": "sensor-gateway", "target": "aarch64le" }
  -> { "status": "success|failed", "exit_code": 0, "duration_ms": 4200,
       "log": "...", "error_count": 0 }
```

As soon as `QNX_AGENT_URL` is set, every screen switches to live values — no UI changes.
The agent should run builds with `qcc` and a target sysroot, and must never accept
arbitrary shell strings from untrusted callers (allow-list the project directories it builds).

## Running locally

```bash
npm install
npm run dev      # start the app
npm run build    # production build
```

Authentication is provided by the Base44 platform: create an account, then open the dashboard.

## Adding a project

1. **Projects → New project** — name, build system, target architecture.
2. Open the project → **Add files** — upload sources and your `Makefile` / `CMakeLists.txt`
   (200 KB per file) or paste a single file.
3. **Scan now** — findings appear on the project page and in the analyzer.
4. **Build Assistant** — run a build; turn on *Simulate a failing build* to see the error
   analyzer decode a realistic QNX failure.
5. **Reports** — generate and download the document.
