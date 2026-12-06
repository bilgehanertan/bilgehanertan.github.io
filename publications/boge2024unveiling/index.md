# Unveiling Cyber Threat Actors: A Hybrid Deep Learning Approach for Behavior-based Attribution

- Authors: Emirhan Böge, Murat Bilgehan Ertan, Halit Alptekin, and Orçun Çetin
- Venue: Digital Threats: Research and Practice, 2025
- Venue badge: ACM DTRAP
- Year: 2025
- Google Scholar: 17 citations
- DOI: [10.1145/3676284](https://doi.org/10.1145/3676284)
- Code: https://github.com/bogertaNET/Unveiling-CTAs
- Web page: https://bilgehanertan.github.io/publications/boge2024unveiling/

## Abstract

In this article, we leverage natural language processing and machine learning algorithms to profile threat actors based on their behavioral signatures to establish identification for soft attribution. Our unique dataset comprises various actors and the commands they have executed, with a significant proportion using the Cobalt Strike framework in August 2020–October 2022. We implemented a hybrid deep learning structure combining transformers and convolutional neural networks to benefit global and local contextual information within the sequence of commands, which provides a detailed view of the behavioral patterns of threat actors. We evaluated our hybrid architecture against pre-trained transformer-based models such as BERT, RoBERTa, SecureBERT, and DarkBERT with our high-count, medium-count, and low-count datasets. Hybrid architecture has achieved F1-score of 95.11% and an accuracy score of 95.13% on the high-count dataset, F1-score of 93.60% and accuracy score of 93.77% on the medium-count dataset, and F1-score of 88.95% and accuracy score of 89.25% on the low-count dataset. Our approach has the potential to substantially reduce the workload of incident response experts who are processing the collected cybersecurity data to identify patterns.

## BibTeX

```bibtex
@article{boge2024unveiling,
  author = {B\"{o}ge, Emirhan and Ertan, Murat Bilgehan and Alptekin, Halit and \c{C}etin, Or\c{c}un},
  title = {Unveiling Cyber Threat Actors: A Hybrid Deep Learning Approach for Behavior-based Attribution},
  journal = {Digital Threats: Research and Practice},
  volume = {6},
  number = {1},
  articleno = {2},
  pages = {1--20},
  year = {2025},
  publisher = {Association for Computing Machinery},
  address = {New York, NY, USA},
  doi = {10.1145/3676284},
}
```
