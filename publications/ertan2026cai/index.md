# Certified Agentic Integrity: Bounding How Far Misbehaving Agents Can Steer an LLM Team

- Authors: Murat Bilgehan Ertan, Xiaochen Zhu, Marten van Dijk, and Srinivas Devadas
- Venue: alphaXiv preprint, 2026
- Venue badge: Preprint
- Year: 2026
- DOI: [10.83249/ssmt-ay78](https://doi.org/10.83249/ssmt-ay78)
- PDF: https://bilgehanertan.github.io/publications/ertan2026cai/certified-agentic-integrity.pdf
- Code: https://github.com/bilgehanertan/agentic-cai
- Web page: https://bilgehanertan.github.io/publications/ertan2026cai/

## Abstract

In a team of large language model (LLM) agents, one misbehaving agent, whether hijacked, prompt-injected, misaligned or faulty, can steer the others through its messages to a wrong answer or a harmful action. Most defenses try to detect a misbehaving agent but prove no limit on its influence. We ask whether collaborating agents, each holding facts the others need, can still bound a misbehaving agent’s influence. We define certified agentic integrity (CAI), a guarantee that bounds how far any k misbehaving agents can change the probability of anything the other agents see and do, and prove that no CAI certificate exists when one agent’s messages always reach another agent directly. Our protocol, the CAI billboard, therefore routes agents’ claims, such as answers or facts, through a trusted moderator that posts a claim on a billboard, read by every agent, only when the number of agents proposing it plus Gaussian noise clears a threshold. Facts that many agents propose thus post, while one agent’s wrong claim almost never does. We prove an end-to-end certificate against any k colluding, adaptive misbehaving agents. We evaluate Qwen3.5-9B, Gemma-3-27B and DeepSeek-V4-Flash on MultiAgentDojo’s teams of tool-calling agents and on ConcurrentQA and HiddenBench. We show that one misbehaving agent lowers the fraction of tasks that MultiAgentDojo’s team completes from at least 0.673 to at most 0.062. Meanwhile, under the CAI billboard, the same misbehaving agent changes the fraction of tasks completed by at most 0.007. Hence our results show that one misbehaving agent can make a team without a certificate fail catastrophically, while the CAI billboard withstands it and still lets the agents collaborate.

## BibTeX

```bibtex
@misc{ertan2026cai,
  author = {Ertan, Murat Bilgehan and Zhu, Xiaochen and {van Dijk}, Marten and Devadas, Srinivas},
  title = {Certified Agentic Integrity: Bounding How Far Misbehaving Agents Can Steer an {LLM} Team},
  year = {2026},
  publisher = {alphaXiv},
  doi = {10.83249/ssmt-ay78},
  url = {https://www.alphaxiv.org/abs/2612.certified-agentic-integrity},
}
```
