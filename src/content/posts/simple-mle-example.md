---
author: Jayendra Parmar
pubDatetime: 2026-11-21T10:00:00Z
title: Simple MLE Example
slug: simple-mle-example
featured: true
draft: false
tags:
  - mle
  - likelihood
description: "Finding the maximum likelihood estimate for a coin that landed heads 4 times out of 5, step by step, and why we maximise the log-likelihood instead of the likelihood itself."
---

Maximum Likelihood Estimation is a method of finding the parameter values that maximize the likelihood of the observed data.

Mathematically:

$$
\boxed{
\hat{\theta}_{MLE}
=
\underset{\theta}{\operatorname{argmax}}
\ L(\theta|D)
}
$$

The notation $$\operatorname{argmax}$$ means:

Find the value of $$\theta$$ at which the function reaches its maximum.

Let's derive it for our coin.

We have:

$$
L(\theta)=\theta^4(1-\theta)
$$

Instead of maximizing this directly, we take its logarithm.

$$
\ell(\theta)
=
\log L(\theta)
$$

$$
=4\log\theta+\log(1-\theta)
$$

Differentiate with respect to $$\theta$$:

$$
\frac{d\ell}{d\theta}
=
\frac{4}{\theta}-\frac{1}{1-\theta}
$$

Set the derivative to zero:

$$
\frac{4}{\theta}
=
\frac{1}{1-\theta}
$$

$$
4(1-\theta)=\theta
$$

$$
4=5\theta
$$

Therefore:

$$
\boxed{\hat{\theta}_{MLE}=0.8}
$$

### Why do we use log-likelihood?

You might wonder why we took the logarithm.

There are three main reasons:

1. It simplifies multiplication.

For independent observations:

$$
L(\theta)=\prod_{i=1}^{N}P(x_i|\theta)
$$

Taking logarithms:

$$
\ell(\theta)=
\sum_{i=1}^{N}\log P(x_i|\theta)
$$

Products become sums, which are easier to differentiate and optimize.

2. Numerical stability.

Multiplying thousands of very small probabilities can lead to numerical underflow.

Logarithms help avoid this.

3. It makes differentiation easier.

Sums of logarithms are generally easier to work with than products of probability expressions.

An important mathematical property:

Since logarithm is a strictly increasing function,

$$
\underset{\theta}{\operatorname{argmax}}\ L(\theta)
=
\underset{\theta}{\operatorname{argmax}}\ \log L(\theta)
$$

So maximizing likelihood and maximizing log-likelihood produce the same parameter estimates.
