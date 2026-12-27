# Preset: PyTorch / Medical Imaging Research

Copy this block into `AGENTS.md` when initializing a PyTorch research repo.

## Commands

- **Lint:** `ruff check .`
- **Test:** `pytest -q`
- **Verification:** Run a small deterministic seed/shape smoke test.

## Boundaries

- Never modify loss functions, data splits, random seeds, or evaluation/metric scripts without explicit approval and a manual diff review. Keep training runs deterministic and offline-reproducible.

## Review Focus

Tensor shapes, memory footprint (8 GB VRAM budget), metric correctness, and reproducibility.
