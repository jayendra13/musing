---
author: Jayendra Parmar
pubDatetime: 2026-11-27T10:00:00Z
title: Development of Expectation Maximisation
slug: development-of-em
featured: true
draft: false
tags:
  - em
  - history
description: "How the EM algorithm developed, from Newcomb's 1886 reweighting and Pearson's crabs through Hartley, Baum-Welch and the 1977 Dempster-Laird-Rubin paper to modern extensions."
---

The roots go back much further: 1886–1950s

Interestingly, the underlying ideas are older than the name EM by almost a century.

There are two historical threads worth distinguishing:

1. **Mixture models:** How do we separate a population into underlying statistical distributions?
2. **Missing-data estimation:** How do we estimate statistical parameters when some observations are unavailable?

These threads eventually converged.

### 1886 — Simon Newcomb

Newcomb proposed an iterative reweighting procedure for estimating the common mean of a mixture of normal distributions with known proportions and variances.
This is now considered one of the earliest precursors of EM.
The interesting part is that the idea was already there: instead of knowing which distribution generated each observation, assign weights based on how likely each distribution was to have generated it.
https://www.jstor.org/stable/2369392

### 1894 — Karl Pearson and the crab measurements

Pearson published a famous study attempting to separate a mixture of two normal distributions using measurements of crabs.
The problem was from the domain of biology.
Pearson studied measurements of crabs supplied by evolutionary biologist Walter Weldon. He suspected that the observed population contained two underlying groups.

He wanted to determine the parameters of the two distributions.
However, he didn't know which crab belonged to which group.

Pearson used the method of moments and had to solve a complicated ninth-degree polynomial equation.
This is important historically because it illustrates how difficult mixture-model estimation was before iterative computational methods became practical.

### 1958 — Herman Otto Hartley

Hartley explicitly introduced an EM-type iterative algorithm in 1958.
This is a particularly important milestone.
Hartley's problem involved multinomial observations where some observations were not classified into individual categories but were only known to belong to groups of categories.

Hartley's approach used an iterative procedure to distribute the unclassified observations among the possible categories and then update the probability estimates.

This is very close to the modern E-step/M-step idea.
In fact, Dempster, Laird and Rubin explicitly credited Hartley in their 1977 paper.

### The 1960s and early 1970s: independent developments

During this period, statisticians were independently developing similar techniques for different problems.

Three important developments were:

#### 1. Hidden Markov models and the Baum–Welch algorithm (1970)

In 1970, Baum, Petrie, Soules and Weiss published a maximization technique for statistical estimation involving Markov chains.

This became the foundation of the Baum–Welch algorithm, used to estimate parameters of Hidden Markov Models (HMMs).

Consider speech recognition:

- You observe a sequence of acoustic signals.
- You don't directly observe the underlying speech states.
- You want to estimate transition probabilities and emission probabilities.

The Baum–Welch algorithm iteratively estimates the probabilities of hidden states and updates the model parameters.

It is a special case of EM.

#### 2. Orchard and Woodbury (1972)

They developed related iterative procedures for estimating parameters in multivariate normal distributions when observations were missing.

The missing values make the estimation more difficult because the covariance depends on relationships between variables, not just individual averages.

Their work contributed to the missing-data branch of EM's history.

#### 3. Mixture-model estimation

Researchers including Day (1969) and Wolfe (1970) also developed iterative maximum-likelihood methods for fitting mixture distributions.

So, by the early 1970s, similar algorithms existed in several statistical fields, but there wasn't yet one widely recognized, general theoretical framework.

### 1977 — The landmark paper

The three authors were: Arthur P. Dempster, Nan M. Laird, Donald B. Rubin

Their paper was titled:
**Maximum Likelihood from Incomplete Data via the EM Algorithm**

It was presented at the Royal Statistical Society on December 8, 1976, and published in the Journal of the Royal Statistical Society: Series B in 1977.

The authors explicitly wrote:

> Since each iteration of the EM algorithm consists of an expectation step followed by a maximization step we call it the EM algorithm.

### What did their paper contribute?

The major contribution wasn't simply describing two iterative steps.

It provided a general mathematical framework that connected many seemingly different statistical problems.

The authors demonstrated that the same principle could be applied to:

- Missing values.
- Grouped observations.
- Censored and truncated data.
- Finite mixture models.
- Variance component estimation.
- Factor analysis.
- Hyperparameter estimation.

They also established an important property: **under the EM procedure, the observed-data likelihood does not decrease from one iteration to the next.**

This gave statisticians a general-purpose computational technique rather than a collection of unrelated tricks.

### What happened after 1977? The evolution of EM

The 1977 paper made EM widely known, but subsequent researchers discovered that its theoretical properties needed further examination and that the basic algorithm could be extended.

#### 1983 Convergence theory — C. F. Jeff Wu and Russell Boyles

The original paper's convergence argument had a technical gap. Wu and Boyles published important results in 1983 clarifying when EM sequences converge and what kind of solution they reach.

An important distinction emerged: increasing likelihood does not necessarily mean that the parameters converge to a global maximum.

#### 1992 Expectation-Conditional Maximization (ECM)

Xiao-Li Meng and Donald Rubin introduced ECM.

The original M-step can sometimes require solving a difficult optimization problem involving many parameters simultaneously.

ECM breaks that M-step into smaller conditional maximization steps, making some problems easier to solve.

#### 1998 A new interpretation — Neal and Hinton

Radford Neal and Geoffrey Hinton described EM using a free-energy formulation.

This provided a deeper connection between EM, probability distributions over hidden variables, and optimization.

It also justified incremental and sparse variants of EM.

#### 2000s Extensions for computationally difficult problems

Several variations became important:

- Monte Carlo EM: Uses simulation to approximate expectations that cannot be calculated analytically.
- Stochastic EM: Introduces sampling of hidden variables.
- Parameter-expanded EM (PX-EM): Introduces additional parameters to improve convergence.
- Variational approaches: Generalize the optimization of distributions over latent variables.
  These developments made EM useful in increasingly complex statistical and machine-learning models.

### Why is EM still relevant? And what are its limitations?

Despite being almost 50 years old, EM remains important because many modern statistical models contain latent variables.

But it has some limitations worth understanding.

1. It can converge to a local maximum.

EM generally guarantees non-decreasing likelihood under its standard conditions, but it does not guarantee finding the global maximum.

Different initial parameter estimates can lead to different solutions.

2. It can converge slowly.

When parameters are highly correlated or the model is poorly identified, EM can take many iterations to converge.

3. The E-step can be computationally expensive.

Sometimes calculating the expected values of hidden variables requires integrating over a very large probability space. This is why Monte Carlo and approximate variants became useful.

4. It depends on how you formulate the hidden data.

A particularly interesting point from the original 1977 paper is that the same observed-data model can sometimes be represented using different complete-data specifications. Different representations can produce different computational behaviour.

### Takeaway

There is a broader lesson in the history of EM.

The algorithm wasn't born from someone trying to invent a clever optimization technique. It emerged because statisticians repeatedly encountered a practical problem:

We know the statistical model, we have observations, but some of the information needed to estimate the model is unavailable.

Over several decades, different researchers independently developed solutions to special cases of this problem. Dempster, Laird and Rubin recognized the common structure and formalized it.

That is what made the 1977 paper so influential.

One final conceptual distinction: EM is primarily an estimation algorithm, not a clustering algorithm. Clustering is just one application. Its deeper purpose is to estimate model parameters in the presence of unobserved or incomplete data.
