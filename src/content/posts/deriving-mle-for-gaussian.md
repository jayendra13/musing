---
author: Jayendra Parmar
pubDatetime: 2026-11-22T10:00:00Z
title: Deriving MLE For Gaussian
slug: deriving-mle-for-gaussian
featured: true
draft: false
tags:
  - mle
  - gaussian
description: "Deriving the maximum likelihood estimates of a Gaussian's mean and variance from scratch: build the likelihood, take its log, differentiate and solve."
---

### 1. Define the problem

Suppose we have collected measurements from a population:

$$
X_1,X_2,\ldots,X_N
$$

We assume these observations are independently drawn from a Gaussian distribution.

$$
X_i\sim\mathcal{N}(\mu,\sigma^2)
$$

We don't know the population mean or variance.

Our objective is to estimate:

$$
\theta=(\mu,\sigma^2)
$$

using Maximum Likelihood Estimation.

In other words, we want to find the values of $\mu$ and $\sigma^2$ that make our observed dataset most likely under the assumed model.

### 2. Write down the probability density function

The Gaussian PDF is:

$$
f(x|\mu,\sigma^2)
=
\frac{1}{\sqrt{2\pi\sigma^2}}
\exp\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
$$

This gives us the probability density of an observation $$x$$, assuming particular values of $\mu$ and $\sigma^2$.

For our dataset, we need to consider all $N$ observations.

### 3. Construct the likelihood function

Because we assume the observations are independent, their joint density is the product of their individual densities.

This is an application of the multiplication rule of probability.

$$
L(\mu,\sigma^2|X)
=
\prod_{i=1}^{N}f(X_i|\mu,\sigma^2)
$$

Substituting the Gaussian PDF:

$$
L(\mu,\sigma^2|X)
=
\prod_{i=1}^{N}
\frac{1}{\sqrt{2\pi\sigma^2}}
\exp\left(
-\frac{(X_i-\mu)^2}{2\sigma^2}
\right)
$$

We can simplify:

$$
\boxed{
L(\mu,\sigma^2|X)
=
(2\pi\sigma^2)^{-N/2}
\exp\left(
-\frac{1}{2\sigma^2}
\sum_{i=1}^{N}(X_i-\mu)^2
\right)
}
$$

This is our likelihood function.

Notice that our unknowns are now explicitly visible:

- $\mu$
- $\sigma^2$
  Everything else comes from our observed dataset.

### 4. Take the logarithm

As we discussed earlier, maximizing likelihood is equivalent to maximizing log-likelihood.

Let's take the logarithm:

$$
\ell(\mu,\sigma^2)
=
\log L(\mu,\sigma^2|X)
$$

Using logarithmic properties:

$$
\boxed{
\ell=
-\frac{N}{2}\log(2\pi)
-\frac{N}{2}\log(\sigma^2)
-\frac{1}{2\sigma^2}
\sum_{i=1}^{N}(X_i-\mu)^2
}
$$

We now have a function of two unknown parameters.

We will maximize it with respect to each parameter.

### 5. Derive the MLE for the mean

First, differentiate the log-likelihood with respect to $\mu$.

$$
\frac{\partial\ell}{\partial\mu}
=
-\frac{1}{2\sigma^2}
\frac{\partial}{\partial\mu}
\sum_{i=1}^{N}(X_i-\mu)^2
$$

Using the chain rule:

$$
\frac{\partial}{\partial\mu}
(X_i-\mu)^2
=
-2(X_i-\mu)
$$

Therefore:

$$
\frac{\partial\ell}{\partial\mu}
=
\frac{1}{\sigma^2}
\sum_{i=1}^{N}(X_i-\mu)
$$

Set the derivative to zero:

$$
\frac{1}{\sigma^2}
\sum_{i=1}^{N}(X_i-\mu)=0
$$

Since variance is positive:

$$
\sum_{i=1}^{N}(X_i-\mu)=0
$$

Expanding:

$$
\sum_{i=1}^{N}X_i-N\mu=0
$$

Finally:

$$
\boxed{
\hat{\mu}_{MLE}
=
\frac{1}{N}\sum_{i=1}^{N}X_i
}
$$

This is the arithmetic mean of our observations.

An interesting result: the maximum likelihood estimate of the population mean is simply the sample mean.

### 6. Derive the MLE for variance

Now differentiate the log-likelihood with respect to \(\sigma^2\).

For convenience, let:

$$
v=\sigma^2
$$

Our log-likelihood becomes:

$$
\ell=
-\frac{N}{2}\log(2\pi)
-\frac{N}{2}\log v
-\frac{1}{2v}\sum_{i=1}^{N}(X_i-\mu)^2
$$

Differentiate with respect to $$v$$:

$$
\frac{\partial\ell}{\partial v}
=
-\frac{N}{2v}
+
\frac{1}{2v^2}
\sum_{i=1}^{N}(X_i-\mu)^2
$$

Set it to zero:

$$
-\frac{N}{2v}
+
\frac{1}{2v^2}
\sum_{i=1}^{N}(X_i-\mu)^2=0
$$

Multiply both sides by $$2v^2$$:

$$
-Nv+\sum_{i=1}^{N}(X_i-\mu)^2=0
$$

Therefore:

$$
v=
\frac{1}{N}
\sum_{i=1}^{N}(X_i-\mu)^2
$$

Substituting our estimated mean:

$$
\boxed{
\hat{\sigma}_{MLE}^{2}
=
\frac{1}{N}
\sum_{i=1}^{N}(X_i-\hat{\mu})^2
}
$$

We have now derived both parameters!
