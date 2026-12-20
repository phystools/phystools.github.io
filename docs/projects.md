# Projects Directory

All open-source projects maintained under the **[phystools](https://github.com/phystools)** GitHub organization share a unified **Material for MkDocs** documentation system and the **`MITNC-1.0`** license.

---

## Active Projects

| Project | Category | Status | Documentation | Source | License |
|---|---|---|---|---|---|
| **[Chrono](https://github.com/phystools/Chrono)** | Multi-Vendor GPU Physics Simulator & Standalone PPO/DDP RL SDK | `v1.0.0` Production | [phystools.github.io/Chrono](https://phystools.github.io/Chrono/) | [GitHub](https://github.com/phystools/Chrono) | [`MITNC-1.0`](LICENSE.md) |

---

## Project Breakdown

### Chrono (`v1.0.0`)

- **Overview:** Single-source GPU rigid-body dynamics (Branch-Slot Featherstone ABA + `O(1)` spatial-grid narrowphase + 3-tier register-resident Delassus SPG) and standalone zero-copy GPU PPO/DDP runtime.
- **Supported Hardware:** NVIDIA CUDA (`sm_75..sm_120`), AMD ROCm (`gfx1032..gfx1200`, `gfx942`), Apple Silicon Metal 3/4 (`M1–M5+`), and CPU iGPUs (`CHRONO_IGPU_MODE=1`).
- **Quick Links:**
  - [Home & Quickstart](https://phystools.github.io/Chrono/)
  - [Beginner's Guide](https://phystools.github.io/Chrono/BEGINNER_GUIDE/)
  - [Advanced & Porting Guide](https://phystools.github.io/Chrono/ADVANCED_GUIDE/)
  - [Chrono Studio (GUI & CLI)](https://phystools.github.io/Chrono/STUDIO/)
  - [Benchmarks & Roofline](https://phystools.github.io/Chrono/BENCHMARKS/)
  - [AI Agent Reference](https://phystools.github.io/Chrono/AGENT_GUIDE/)
  - [v1.0.0 Release Notes](https://github.com/phystools/Chrono/releases/tag/v1.0.0)
