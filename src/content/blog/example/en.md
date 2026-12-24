---
title: "Example post"
description: "A draft that shows what a post can contain. Copy this folder to start a new one."
date: 2026-12-23
draft: true
---

A paragraph with **bold**, *italics*, `inline code` and a [link](https://astro.build). Inline maths looks like $g^{ab} \in \mathbb{G}$, and a literal dollar is written \$5.

## Formulas

$$
\Pr[\mathcal{A}(g, g^a, g^b) = g^{ab}] \leq \mathsf{negl}(\lambda)
$$

## Code

```python
def dh(g: int, a: int, p: int) -> int:
    return pow(g, a, p)
```

## Lists, tables and quotes

- An item
- Another item

1. First
2. Second

| Assumption | Problem |
| --- | --- |
| CDH | Compute $g^{ab}$ |
| DDH | Recognise $g^{ab}$ |

> A quote.

### Footnotes

A sentence with a footnote.[^1]

[^1]: The text of the footnote.
