---
author: Jayendra Parmar
pubDatetime: 2026-11-26T10:00:00Z
title: Joint Probability vs Multivariate Distribution
slug: joint-probability-vs-multivariate
featured: true
draft: false
tags:
  - em
  - mixture-models
description: "An introduction to Expectation-Maximisation: the incomplete-data problem it solves, using a mixture of two populations with unknown membership as the running example."
---

how to make a difference between multivariate distribution and join probability distribution ? why they feel same ? are they same ?

Your intuition is correct: a multivariate probability distribution and a joint probability distribution are often the same mathematical object. The difference is primarily in the perspective and terminology, not necessarily in the mathematics.

However, there is a subtle distinction worth understanding.

## Joint distribution: Emphasis on the relationship between random variables

Suppose we have two random variables:

$$
X = \text{Height of a person}
$$

$$
Y = \text{Weight of a person}
$$

We want to describe the probability behaviour of both variables together.

We define their joint probability distribution:
$P(X=x,Y=y)$

For continuous random variables, we use a joint probability density function:

$$
f_{X,Y}(x,y)
$$

The emphasis here is on the fact that we are considering two random variables simultaneously.

We can also derive their marginal distributions:

$$
f_X(x)=\int_{-\infty}^{\infty}f_{X,Y}(x,y)\,dy
$$

$$
f_Y(y)=\int_{-\infty}^{\infty}f_{X,Y}(x,y)\,dx
$$

And their conditional distributions:

$$
f_{X\mid Y}(x\mid y)
=
\frac{f_{X,Y}(x,y)}{f_Y(y)}
$$

So, the term joint distribution emphasizes the relationship between multiple random variables and how their probabilities are distributed together.

## Multivariate distribution: Emphasis on dimensionality

Now imagine that instead of two random variables, we have a vector of random variables:

$$
\mathbf X =
\begin{bmatrix}
X_1\\
X_2\\
X_3
\end{bmatrix}
$$

For example:

$$
\mathbf X =
\begin{bmatrix}
\text{Temperature}\\
\text{Humidity}\\
\text{Wind Speed}
\end{bmatrix}
$$

We can describe their probability distribution using:

$$
f_{\mathbf X}(x_1,x_2,x_3)
$$

This is called a multivariate probability distribution.

The emphasis is on the fact that we are modelling a random vector with multiple dimensions.

For example, the multivariate Gaussian distribution is:

$$
\boxed{
f_{\mathbf X}(\mathbf x)
=
\frac{1}{(2\pi)^{d/2}|\Sigma|^{1/2}}
\exp\left(
-\frac12
(\mathbf x-\boldsymbol\mu)^T
\Sigma^{-1}
(\mathbf x-\boldsymbol\mu)
\right)
}
$$

Here:

- $d$: Number of random variables (dimensions).
- $\boldsymbol\mu$: Mean vector.
- $\Sigma$: Covariance matrix.
  This distribution jointly describes all $d$ random variables.

## So, are they the same?

Let's make the distinction explicit.

| Term                      | What it emphasizes                                | Mathematical object                 |
| ------------------------- | ------------------------------------------------- | ----------------------------------- |
| Joint distribution        | Multiple random variables considered together     | $P(X_1,\ldots,X_d)$                 |
| Multivariate distribution | Distribution of a random vector                   | $P(\mathbf X)$                      |
| Multivariate Gaussian     | A particular family of multivariate distributions | $\mathcal N(\boldsymbol\mu,\Sigma)$ |

For the same random variables:

$$
\boxed{
P(X_1,\ldots,X_d)
=
P(\mathbf X)
}
$$

These are two notations for the same joint distribution.

There is no mathematical difference in this case.

## An important subtlety: Multivariate doesn't necessarily mean dependent

Suppose we have three random variables:

$$
X_1,X_2,X_3
$$

Their joint distribution can be factorized as:

$$
P(X_1,X_2,X_3)
=
P(X_1)P(X_2)P(X_3)
$$

if they are mutually independent.

This is still a multivariate distribution and a joint distribution.

In other words, a multivariate distribution does not imply that the variables are correlated or dependent.

It simply describes their joint behaviour.
