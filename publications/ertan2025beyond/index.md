# Beyond Anonymization: Object Scrubbing for Privacy-Preserving 2D and 3D Vision Tasks

- Authors: Murat Bilgehan Ertan, Ronak Sahu, Phuong Ha Nguyen, Kaleel Mahmood, and Marten van Dijk
- Venue: CoRR, 2025
- Venue badge: Preprint
- Year: 2025
- arXiv: [2504.16557](https://arxiv.org/abs/2504.16557)
- Web page: https://bilgehanertan.github.io/publications/ertan2025beyond/

## Abstract

We introduce ROAR (Robust Object Removal and Re-annotation), a scalable framework for privacy-preserving dataset obfuscation that eliminates sensitive objects instead of modifying them. Our method integrates instance segmentation with generative inpainting to remove identifiable entities while preserving scene integrity. Extensive evaluations on 2D COCO-based object detection show that ROAR achieves 87.5% of the baseline detection average precision (AP), whereas image dropping achieves only 74.2% of the baseline AP, highlighting the advantage of scrubbing in preserving dataset utility. The degradation is even more severe for small objects due to occlusion and loss of fine-grained details. Furthermore, in NeRF-based 3D reconstruction, our method incurs a PSNR loss of at most 1.66 dB while maintaining SSIM and improving LPIPS, demonstrating superior perceptual quality. Our findings establish object removal as an effective privacy framework, achieving strong privacy guarantees with minimal performance trade-offs. The results highlight key challenges in generative inpainting, occlusion-robust segmentation, and task-specific scrubbing, setting the foundation for future advancements in privacy-preserving vision systems.

## BibTeX

```bibtex
@article{ertan2025beyond,
  author = {Ertan, Murat Bilgehan and Sahu, Ronak and Nguyen, Phuong Ha and Mahmood, Kaleel and {van Dijk}, Marten},
  title = {Beyond Anonymization: Object Scrubbing for Privacy-Preserving 2D and 3D Vision Tasks},
  journal = {CoRR},
  volume = {abs/2504.16557},
  year = {2025},
}
```
