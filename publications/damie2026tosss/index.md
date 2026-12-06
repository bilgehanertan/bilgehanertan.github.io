# TOSSS: a CVE-based Software Security Benchmark for Large Language Models

- Authors: Marc Damie, Murat Bilgehan Ertan, Domenico Essoussi, Angela Makhanu, Gaëtan Peter, and Roos Wensveen
- Venue: In Proceedings of the 12th ACM International Workshop on Security and Privacy Analytics (IWSPA ’26), 2026
- Venue badge: ACM IWSPA
- Year: 2026
- Google Scholar: 4 citations
- DOI: [10.1145/3806007.3810968](https://doi.org/10.1145/3806007.3810968)
- arXiv: [2603.10969](https://arxiv.org/abs/2603.10969)
- Code: https://github.com/MarcT0K/TOSSS-LLM-Benchmark
- Web page: https://bilgehanertan.github.io/publications/damie2026tosss/

## Abstract

With their increasing capabilities, Large Language Models (LLMs) are now used across many industries. They have become useful tools for software engineers and support a wide range of development tasks. As LLMs are increasingly used in software development workflows, a critical question arises: are LLMs good at software security? At the same time, organizations worldwide invest heavily in cybersecurity to reduce exposure to disruptive attacks. The integration of LLMs into software engineering workflows may introduce new vulnerabilities and weaken existing security efforts. We introduce TOSSS (Two-Option Secure Snippet Selection), a benchmark that measures the ability of LLMs to choose between secure and vulnerable code snippets. Existing security benchmarks for LLMs cover only a limited range of vulnerabilities. In contrast, TOSSS relies on the CVE database and provides an extensible framework that can integrate newly disclosed vulnerabilities over time. Our benchmark gives each model a security score between 0 and 1 based on its behavior; a score of 1 indicates that the model always selects the secure snippet, while a score of 0 indicates that it always selects the vulnerable one. We evaluate 14 widely used open-source and closed-source models on C/C++ and Java code and observe scores ranging from 0.48 to 0.89. LLM providers already publish many benchmark scores for their models, and TOSSS could become a complementary security-focused score to include in these reports.

## BibTeX

```bibtex
@inproceedings{damie2026tosss,
  author = {Damie, Marc and Ertan, Murat Bilgehan and Essoussi, Domenico and Makhanu, Angela and Peter, Ga\"{e}tan and Wensveen, Roos},
  title = {{TOSSS}: a {CVE}-based Software Security Benchmark for Large Language Models},
  booktitle = {Proceedings of the 12th ACM International Workshop on Security and Privacy Analytics (IWSPA '26)},
  pages = {111--117},
  year = {2026},
  publisher = {Association for Computing Machinery},
  doi = {10.1145/3806007.3810968},
}
```
