# On the Evidentiary Limits of Membership Inference for Copyright Auditing

- Authors: Murat Bilgehan Ertan, Emirhan Böge, Min Chen, Kaleel Mahmood, and Marten van Dijk
- Venue: CoRR, 2026
- Venue badge: Preprint
- Year: 2026
- Google Scholar: 2 citations
- arXiv: [2601.12937](https://arxiv.org/abs/2601.12937)
- Code: https://github.com/kiraz-ai/sage-sps-mia
- Web page: https://bilgehanertan.github.io/publications/ertan2026evidentiary/

## Abstract

As large language models (LLMs) are trained on increasingly opaque corpora, membership inference attacks (MIAs) have been proposed to audit whether copyrighted texts were used during training, despite growing concerns about their reliability under realistic conditions. We ask whether MIAs can serve as admissible evidence in adversarial copyright disputes where an accused model developer may obfuscate training data while preserving semantic content, and formalize this setting through a judge-prosecutor-accused communication protocol. To test robustness under this protocol, we introduce SAGE (Structure-Aware SAE-Guided Extraction), a paraphrasing framework guided by Sparse Autoencoders (SAEs) that rewrites training data to alter lexical structure while preserving semantic content and downstream utility. Our experiments show that state-of-the-art MIAs degrade when models are fine-tuned on SAGE-generated paraphrases, indicating that their signals are not robust to semantics-preserving transformations. While some leakage remains in certain fine-tuning regimes, these results suggest that MIAs are brittle in adversarial settings and insufficient, on their own, as a standalone mechanism for copyright auditing of LLMs.

## BibTeX

```bibtex
@article{ertan2026evidentiary,
  author = {Ertan, Murat Bilgehan and B\"{o}ge, Emirhan and Chen, Min and Mahmood, Kaleel and {van Dijk}, Marten},
  title = {On the Evidentiary Limits of Membership Inference for Copyright Auditing},
  journal = {CoRR},
  volume = {abs/2601.12937},
  year = {2026},
}
```
