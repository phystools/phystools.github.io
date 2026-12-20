<div class="pt-hero" markdown>
<div class="pt-robot-card">
  <img src="assets/robot.svg" alt="phystools Cute Pixel-Art Robot Logo" />
</div>
<div class="pt-hero-body" markdown>

# phystools

<p class="pt-hero-lead">
<strong>Open-source hardware-roofline physics simulators, robotics toolchains, and GPU-native reinforcement learning libraries.</strong><br>
Engineered from first principles around modern GPU memory hierarchies &mdash; from 256&nbsp;MiB laptop integrated GPUs to multi-node H100 &amp; Blackwell clusters.
</p>

<div class="pt-cta-row" markdown>
[Explore Projects](projects.md){ .md-button .md-button--primary }
[Chrono Documentation](https://phystools.github.io/Chrono/){ .md-button }
[GitHub Organization](https://github.com/phystools){ .md-button }
</div>

</div>
</div>

---

## Featured Projects

<div class="grid cards" markdown>

-   :material-timer-sand:{ .lg .middle } **Chrono** — `v1.0.0`

    ---

    **Hardware-Roofline Multi-Vendor GPU Physics Simulator & Standalone RL SDK.**

    Drop-in MuJoCo 4.1 MJCF compatibility across **NVIDIA CUDA (`sm_75..sm_120`)**, **AMD ROCm**, **Apple Silicon Metal 3/4**, and **CPU iGPUs**. Up to **`26.9×` faster raw physics** on Tesla T4 and **`101.5×–382×` faster end-to-end RL** on H100 vs. `mujoco-warp 4.1.0`.

    [:octicons-book-24: Docs](https://phystools.github.io/Chrono/) &nbsp;&middot;&nbsp; [:octicons-graph-24: Benchmarks](https://phystools.github.io/Chrono/BENCHMARKS/) &nbsp;&middot;&nbsp; [:octicons-mark-github-24: GitHub](https://github.com/phystools/Chrono)

-   :material-application-brackets:{ .lg .middle } **Chrono Studio**

    ---

    **Zero-Dependency Local GUI & CLI for Sim2Sim Transfer & Pipeline Translation.**

    Inspect any MuJoCo MJCF robot, auto-translate `rsl_rl` / `mjlab` / Isaac Lab / Gym configs into hardware-tuned training pipelines, convert `.pt ↔ ONNX / TorchScript` policies, and verify sub-millimeter Sim2Sim parity.

    [:octicons-book-24: Studio Guide](https://phystools.github.io/Chrono/STUDIO/) &nbsp;&middot;&nbsp; [:octicons-mark-github-24: Source](https://github.com/phystools/Chrono/blob/main/chrono/studio.py)

</div>

---

## Engineering Principles

<div class="grid cards" markdown>

-   :material-chip:{ .lg .middle } **True Multi-Vendor Silicon**

    ---

    Single-source GPU kernels targeting NVIDIA CUDA, AMD ROCm (RDNA2/3/4, CDNA, APUs), and Apple Silicon Metal 3/4 with strict cross-backend ABI lockstep and zero vendor lock-in.

-   :material-memory:{ .lg .middle } **Roofline-First Memory Compression**

    ---

    Lossless branch-slot kinematic compression, Wave32 AoSoA32 layouts, 12-float packed contacts, and L2/cache-aware tiling — bringing high-throughput physics down to 256 MiB iGPUs.

-   :material-check-decagram:{ .lg .middle } **Primary-Source Rigor & Sim2Sim Parity**

    ---

    Every simulator release is validated against standard MuJoCo 4.1.0 for sub-millimeter kinematics and contact parity, alongside fair CUDA-graphed `mujoco-warp` comparisons.

-   :material-scale-balance:{ .lg .middle } **Open-Source Under `MITNC-1.0`**

    ---

    All projects under `phystools` are open-sourced under the **MIT + NO CLAUDE License (`MITNC-1.0`)**.

    [:octicons-law-24: Read Full License](LICENSE.md)

</div>
