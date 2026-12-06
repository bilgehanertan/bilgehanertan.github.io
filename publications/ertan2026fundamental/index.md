# Fundamental Limitations of Favorable Privacy-Utility Guarantees for DP-SGD

- Authors: Murat Bilgehan Ertan and Marten van Dijk
- Venue: In Proceedings of the 2026 ACM SIGSAC Conference on Computer and Communications Security (CCS ’26), 2026
- Venue badge: ACM CCS 2026
- Year: 2026
- Award: Distinguished Paper Award at ACM CCS 2026. ([announcement](https://www.cwi.nl/en/news/acm-ccs-distinguished-paper-award-for-research-on-privacy-in-ai/))
- Google Scholar: 3 citations
- DOI: [10.1145/3830454.3832629](https://doi.org/10.1145/3830454.3832629)
- arXiv: [2601.10237](https://arxiv.org/abs/2601.10237)
- Code: https://github.com/bilgehanertan/dpsgd-fundamental-limitations
- Web page: https://bilgehanertan.github.io/publications/ertan2026fundamental/

## Abstract

Differentially Private Stochastic Gradient Descent (DP-SGD) is the dominant paradigm for private training, but its fundamental limitations under worst-case adversarial privacy definitions remain poorly understood. We analyze DP-SGD in the f-differential privacy framework, which characterizes privacy via hypothesis-testing trade-off curves, and study shuffled sampling over a single epoch with M gradient updates. We derive an explicit suboptimal upper bound on the achievable trade-off curve. This result induces a geometric lower bound on the separation κ, which is the maximum distance between the mechanism’s trade-off curve and the ideal random-guessing line. Because a large separation implies significant adversarial advantage, meaningful privacy requires small κ. However, we prove that enforcing a small separation imposes a strict lower bound on the Gaussian noise multiplier σ, which directly limits the achievable utility. In particular, under the standard worst-case adversarial model, shuffled DP-SGD must satisfy σ ≥ 1/√(2 ln M) or κ ≥ (1/√8)(1 − 1/√(4π ln M)), thus cannot simultaneously achieve strong privacy and high utility. Although the noise threshold vanishes asymptotically as M → ∞, the convergence is extremely slow. Even for practically relevant numbers of updates the required noise magnitude remains substantial. We further show that the same limitation extends to Poisson subsampling up to constant factors. Our experiments confirm that the noise levels implied by this bound lead to significant accuracy degradation at realistic training settings, thus showing a bottleneck in DP-SGD under standard worst-case adversarial assumptions.

## BibTeX

```bibtex
@inproceedings{ertan2026fundamental,
  author = {Ertan, Murat Bilgehan and {van Dijk}, Marten},
  title = {Fundamental Limitations of Favorable Privacy-Utility Guarantees for {DP-SGD}},
  booktitle = {Proceedings of the 2026 ACM SIGSAC Conference on Computer and Communications Security (CCS '26)},
  pages = {540--554},
  year = {2026},
  publisher = {Association for Computing Machinery},
  doi = {10.1145/3830454.3832629},
}
```
