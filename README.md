<p align="center">
  <img src="public/assets/phystools_robot_avatar.png" alt="phystools Cute Pixel-Art Robot Logo" width="140" />
</p>

<h1 align="center">phystools</h1>

<p align="center">
  <strong>Hardware-Roofline GPU Rigid, Soft-Body, Cloth &amp; Render2Sim2Real Physics Simulators, Multi-Sim Converters &amp; Zero-Copy Embodied-AI Toolchains</strong><br>
  <a href="https://phystools.github.io/"><strong>Master Documentation Portal &rarr; phystools.github.io</strong></a>
</p>

---

## Projects

| Project | Description | Docs | Repository |
|---|---|---|---|
| **Chrono** (`v4.2.4`) | Multi-vendor GPU rigid-body (**multi-free-body scenes**, full MuJoCo 4.1 contacts, **`0.0006–0.0447 mm`** ball-bounce RMSE vs. MuJoCo 4.1.0), Lean-verified linear-scaling soft-body &amp; cloth ($O(V)$ spatial hash), and fast-path PBR Render2Sim2Real simulator (`113/113` CUDA/ROCm/Metal zero-spill kernels, `222` Lean 4 proofs, `2.32M FPS` Blackwell RGB-D raycasting), 1-line multi-sim converter (PhysX USD, Newton, MuJoCo-Warp, Brax, URDF, SDF), standalone PPO/DDP &amp; Zero-Copy 6-Family Non-PPO Model Zoo + `Qwen2.5-VL` Eval | [phystools.github.io/Chrono](https://phystools.github.io/Chrono/) | [phystools/Chrono](https://github.com/phystools/Chrono) |
| **ChronoEngine** (`v0.1.4`) | Standalone bare-metal pure-compute GPU core (`24/24` zero-spill ML/VM kernels, `O(1)`/`O(log T)` linear scan + `eval_linear_scan_sequence`, `O(N+K)` GPU radix bucket, zero-BLAS Wave32 GEMV, `ChronoVM` v2, CUDA 12.9 SASS/PTX probe, clean-room $O(N)$ PTX &rarr; RDNA2 compiler, `hiprtc` fallback &amp; lock-free CUDA/HIP drop-in shim) | [ChronoEngine README](https://github.com/phystools/ChronoEngine#readme) | [phystools/ChronoEngine](https://github.com/phystools/ChronoEngine) |

## License

All projects under `phystools` are licensed under the **MIT + NO CLAUDE License (`MITNC-1.0`)**. See [`LICENSE`](LICENSE).
