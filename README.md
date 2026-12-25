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
| **ChronoLogic** (`v4.3.0`) | Multi-vendor GPU rigid-body (**multi-free-body scenes**, full MuJoCo 4.1 contacts, **`0.0006–0.0447 mm`** ball-bounce RMSE vs. MuJoCo 4.1.0), Lean-verified linear-scaling soft-body &amp; cloth ($O(V)$ spatial hash), stackless LBVH PBR Render2Sim2Real (`7.46×`, `111.9×` GPU 3D bboxes), **`ChronoBLAS`** &amp; RB-SOR depth diffusion (`pip install chronologic`, `import chronologic`, `136/136` CUDA/ROCm/Metal zero-spill kernels, `441/441` HSACOs, `237` Lean 4 proofs, `410/410` pytest), 1-line multi-sim converter (PhysX USD, Newton, MuJoCo-Warp, Brax, URDF, SDF), standalone PPO/DDP &amp; Zero-Copy 6-Family Non-PPO Model Zoo + `Qwen2.5-VL` Eval | [phystools.github.io/ChronoLogic](https://phystools.github.io/ChronoLogic/) | [phystools/ChronoLogic](https://github.com/phystools/ChronoLogic) |
| **ChronoLogic Engine** (`v0.2.0`) | Standalone bare-metal pure-compute GPU core (`pip install chronologic-engine`, `import chronologic_engine`, `40/40` zero-spill kernels, `120/120` HSACOs = `0 B` spill, `317/317` pytest PASS) — **`ChronoBLAS`** (`9` kernels + PTX 8.x `nvidia_isa.py` + `bench_vs_cublas.py`), `fused_rgbd_patch_norm`, multi-CTA `prefix_scan_u32`, `O(N)` `radix_topk`, 8-warp `attention_pool`, RB-SOR depth diffusion &amp; `depth_normals`, `ChronoVM` ops 9/10, `O(L log L)` + `O(1)` bitmask `ptx_to_rdna2.py` &amp; lock-free CUDA/HIP drop-in shim | [ChronoLogic Engine README](https://github.com/phystools/ChronoLogicEngine#readme) | [phystools/ChronoLogicEngine](https://github.com/phystools/ChronoLogicEngine) |

## License

All projects under `phystools` are licensed under the **MIT + NO CLAUDE License (`MITNC-1.0`)**. See [`LICENSE`](LICENSE).
