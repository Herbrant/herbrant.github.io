---
title: "Post di esempio"
description: "Una bozza che mostra cosa può contenere un post. Copia questa cartella per iniziarne uno nuovo."
date: 2026-12-23
draft: true
---

Un paragrafo con **grassetto**, *corsivo*, `codice` e un [link](https://astro.build). Le formule nel testo si scrivono così: $g^{ab} \in \mathbb{G}$, mentre un dollaro letterale si scrive \$5.

## Formule

$$
\Pr[\mathcal{A}(g, g^a, g^b) = g^{ab}] \leq \mathsf{negl}(\lambda)
$$

## Codice

```python
def dh(g: int, a: int, p: int) -> int:
    return pow(g, a, p)
```

## Elenchi, tabelle e citazioni

- Un elemento
- Un altro elemento

1. Primo
2. Secondo

| Assunzione | Problema |
| --- | --- |
| CDH | Calcolare $g^{ab}$ |
| DDH | Riconoscere $g^{ab}$ |

> Una citazione.

### Note

Una frase con una nota.[^1]

[^1]: Il testo della nota.
