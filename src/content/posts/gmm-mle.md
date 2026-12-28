---
author: Jayendra Parmar
pubDatetime: 2026-11-25T10:00:00Z
title: MLE for GMM
slug: mle-for-gmm
featured: true
draft: false
tags:
  - mle
  - gmm
  - mixture-models
description: "Applying MLE to a Gaussian mixture model: deriving the mean, variance and mixing-weight equations, and why their dependence on the responsibilities leaves no closed-form solution."
---

For a single Gaussian, maximum likelihood estimation (MLE) gives a closed-form answer: the mean and variance are just the sample mean and sample variance. For a mixture of Gaussians, and for mixture models in general, no such direct answer exists.

In this post we will see why. We start from the single-Gaussian case, write down the log-likelihood of a Gaussian mixture, and then differentiate it with respect to each component's mean $\mu_k$, variance $\sigma_k^2$ and mixing proportion $\pi_k$. Along the way the _responsibilities_ $\gamma_{ik}$ appear naturally, and every MLE equation turns out to be a weighted version of the single-Gaussian one. The catch is that the weights themselves depend on the parameters we are solving for, and that circularity is exactly what motivates the EM algorithm.

### 1. Compare a single Gaussian with a Gaussian mixture

For a single Gaussian:

$$
p(x\mid\mu,\sigma^2)=\mathcal N(x\mid\mu,\sigma^2)
$$

We maximize:

$$
\ell(\mu,\sigma^2)=
-\frac N2\log(2\pi\sigma^2)
-\frac{1}{2\sigma^2}\sum_i(x_i-\mu)^2
$$

Differentiating and setting the derivatives to zero gives:

$$
\hat\mu=\frac1N\sum_i x_i
$$

$$
\hat\sigma^2=\frac1N\sum_i(x_i-\hat\mu)^2
$$

These are direct analytical solutions.

### 2. The log-likelihood of a mixture

Now consider a likelihood of a mixture model,

$$
L(\theta)=\prod_{i=1}^{N}p(x_i\mid\theta)
$$

where $\theta$ now collects the parameters of every component:

$$
\theta=\{\pi_k,\mu_k,\sigma_k^2\}_{k=1}^{K}
$$

the log likelihood will look like

$$
\begin{aligned}
\log L(\theta)
&= \log \left(\prod_{i=1}^{N} p(x_i\mid\theta)\right)\\
&= \sum_{i=1}^{N}\log\left(p(x_i\mid\theta)\right)
\end{aligned}
$$

If it is a two component gaussian here is how it looks for simplicity

$$
\ell(\theta)=
\sum_i\log\left[
\pi_1\mathcal N(x_i\mid\mu_1,\sigma_1^2)
+
\pi_2\mathcal N(x_i\mid\mu_2,\sigma_2^2)
\right]
$$

and in general, for $K$ components:

$$
\ell(\theta)=
\sum_{i=1}^{N}\log\left[
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
\right]
$$

The difficulty is the **logarithm of a sum of distributions**. For a single Gaussian the log cancels the exponential and everything simplifies; here the sum sits between the log and the exponential, so nothing cancels.

### 3. Differentiate with respect to $\mu_k$

For Gaussian Mixture model with K components if we differentiate loglikelihood with respect to $\mu_k$

$$
\begin{aligned}
\frac{\partial\ell}{\partial\mu_k}
&=
\frac{\partial}{\partial\mu_k}
\sum_{i=1}^{N}
\log\left[
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
\right]
&&\text{Definition}\\[8pt]
&=
\sum_{i=1}^{N}
\frac{\partial}{\partial\mu_k}
\log\left[
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
\right]
&&\text{Linearity of differentiation}\\[8pt]
&=
\sum_{i=1}^{N}
\frac{1}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
\frac{\partial}{\partial\mu_k}
\left[
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
\right]
&&\text{Chain rule: }\frac{d}{dx}\log f=\frac{f'}{f}\\[8pt]
&=
\sum_{i=1}^{N}
\frac{1}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
\sum_{j=1}^{K}
\pi_j
\frac{\partial}{\partial\mu_k}
\mathcal N(x_i\mid\mu_j,\sigma_j^2)
&&\text{Linearity of differentiation}\\[8pt]
&=
\sum_{i=1}^{N}
\frac{
\pi_k
\frac{\partial}{\partial\mu_k}
\mathcal N(x_i\mid\mu_k,\sigma_k^2)
}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
&&\text{All }j\neq k\text{ terms are constant}\\[8pt]
&=
\sum_{i=1}^{N}
\frac{
\pi_k\mathcal N(x_i\mid\mu_k,\sigma_k^2)
}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
\frac{x_i-\mu_k}{\sigma_k^2}
&&\text{Gaussian derivative}
\end{aligned}
$$

The last step uses the derivative of the Gaussian density from [Differentiation of Gaussian Density Function](../differentiation-1d-gaussian/).

### 4. Introduce responsibilities

Define:

$$
\boxed{
\gamma_{ik}
=
\frac{
\pi_k\mathcal N(x_i\mid\mu_k,\sigma_k^2)
}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
}
$$

This is the posterior probability that component $k$ generated observation $x_i$.

<!-- The most important idea is that Bayes' theorem reverses the direction of conditioning. We start with a model of how observations arise from possible causes, and then use an observation to reason about those causes. -->

Two properties we will use below: each $\gamma_{ik}$ lies between $0$ and $1$, and for every observation the responsibilities add up to one,

$$
\sum_{k=1}^{K}\gamma_{ik}=1 .
$$

It is also convenient to name the total responsibility of component $k$,

$$
N_k=\sum_{i=1}^{N}\gamma_{ik},
$$

which you can read as the _effective number of points_ assigned to component $k$.

Our derivative becomes:

$$
\boxed{
\frac{\partial\ell}{\partial\mu_k}
=
\sum_{i=1}^{N}
\gamma_{ik}\frac{x_i-\mu_k}{\sigma_k^2}
}
$$

### 5. Solve for $\mu_k$

Setting the derivative to zero:

$$
\begin{aligned}
0
&=
\sum_{i=1}^{N}
\gamma_{ik}\frac{x_i-\mu_k}{\sigma_k^2}
&&\text{MLE condition}\\[10pt]
&=
\frac{1}{\sigma_k^2}
\sum_{i=1}^{N}
\gamma_{ik}(x_i-\mu_k)
&&\text{Constant factor outside summation}\\[10pt]
\Longrightarrow\quad
0
&=
\sum_{i=1}^{N}
\gamma_{ik}(x_i-\mu_k)
&&\text{Multiply both sides by }\sigma_k^2\\[10pt]
&=
\sum_{i=1}^{N}
(\gamma_{ik}x_i-\gamma_{ik}\mu_k)
&&\text{Distributive property}\\[10pt]
&=
\sum_{i=1}^{N}\gamma_{ik}x_i
-
\sum_{i=1}^{N}\gamma_{ik}\mu_k
&&\text{Linearity of summation}\\[10pt]
&=
\sum_{i=1}^{N}\gamma_{ik}x_i
-
\mu_k\sum_{i=1}^{N}\gamma_{ik}
&&\text{Constant factor outside summation}\\[10pt]
\mu_k\sum_{i=1}^{N}\gamma_{ik}
&=
\sum_{i=1}^{N}\gamma_{ik}x_i
&&\text{Rearrangement}\\[10pt]
\mu_k
&=
\frac{
\sum_{i=1}^{N}\gamma_{ik}x_i
}{
\sum_{i=1}^{N}\gamma_{ik}
}
&&\text{Division}
\end{aligned}
$$

Final result

$$
\boxed{
\mu_k
=
\frac{
\sum_{i=1}^{N}\gamma_{ik}x_i
}{
\sum_{i=1}^{N}\gamma_{ik}
}
=
\frac{1}{N_k}\sum_{i=1}^{N}\gamma_{ik}x_i
}
$$

The mean of component $k$ is a **weighted average** of all the data, where each point is weighted by how responsible component $k$ is for it.

### 6. Differentiate with respect to $\sigma_k$

Let's do this for the variance. The first steps are identical to the mean; only the Gaussian derivative changes.

$$
\begin{aligned}
\frac{\partial\ell}{\partial\sigma_k}
&=
\frac{\partial}{\partial\sigma_k}
\sum_{i=1}^{N}
\log\left[
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
\right]
&&\text{Definition}\\[8pt]
&=
\sum_{i=1}^{N}
\frac{\partial}{\partial\sigma_k}
\log\left[
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
\right]
&&\text{Linearity of differentiation}\\[8pt]
&=
\sum_{i=1}^{N}
\frac{1}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
\frac{\partial}{\partial\sigma_k}
\left[
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
\right]
&&\text{Chain rule: }\frac{d}{dx}\log f=\frac{f'}{f}\\[8pt]
&=
\sum_{i=1}^{N}
\frac{1}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
\sum_{j=1}^{K}
\pi_j
\frac{\partial}{\partial\sigma_k}
\mathcal N(x_i\mid\mu_j,\sigma_j^2)
&&\text{Linearity of differentiation}\\[8pt]
&=
\sum_{i=1}^{N}
\frac{
\pi_k
\frac{\partial}{\partial\sigma_k}
\mathcal N(x_i\mid\mu_k,\sigma_k^2)
}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
&&\text{All }j\neq k\text{ terms are constant}\\[8pt]
&=
\sum_{i=1}^{N}
\frac{
\pi_k\mathcal N(x_i\mid\mu_k,\sigma_k^2)
}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
\left(
\frac{(x_i-\mu_k)^2}{\sigma_k^3}
-
\frac{1}{\sigma_k}
\right)
&&\text{Gaussian derivative}\\[8pt]
&=
\sum_{i=1}^{N}
\gamma_{ik}
\left(
\frac{(x_i-\mu_k)^2}{\sigma_k^3}
-
\frac{1}{\sigma_k}
\right)
&&\text{Definition of }\gamma_{ik}
\end{aligned}
$$

Again the Gaussian derivative comes from [Differentiation of Gaussian Density Function](../differentiation-1d-gaussian/); note the extra $-\frac{1}{\sigma_k}$, which comes from the normalising constant.

### 7. Solve for $\sigma_k^2$

Setting the derivative to zero:

$$
\begin{aligned}
0
&=
\sum_{i=1}^{N}
\gamma_{ik}
\left(
\frac{(x_i-\mu_k)^2}{\sigma_k^3}
-
\frac{1}{\sigma_k}
\right)
&&\text{MLE condition}\\[10pt]
&=
\frac{1}{\sigma_k^3}
\sum_{i=1}^{N}
\gamma_{ik}
\left(
(x_i-\mu_k)^2-\sigma_k^2
\right)
&&\text{Common factor }\tfrac{1}{\sigma_k^3}\\[10pt]
\Longrightarrow\quad
0
&=
\sum_{i=1}^{N}
\gamma_{ik}
\left(
(x_i-\mu_k)^2-\sigma_k^2
\right)
&&\text{Multiply both sides by }\sigma_k^3\\[10pt]
&=
\sum_{i=1}^{N}\gamma_{ik}(x_i-\mu_k)^2
-
\sigma_k^2\sum_{i=1}^{N}\gamma_{ik}
&&\text{Linearity of summation}\\[10pt]
\sigma_k^2\sum_{i=1}^{N}\gamma_{ik}
&=
\sum_{i=1}^{N}\gamma_{ik}(x_i-\mu_k)^2
&&\text{Rearrangement}\\[10pt]
\sigma_k^2
&=
\frac{
\sum_{i=1}^{N}\gamma_{ik}(x_i-\mu_k)^2
}{
\sum_{i=1}^{N}\gamma_{ik}
}
&&\text{Division}
\end{aligned}
$$

Final result

$$
\boxed{
\sigma_k^2
=
\frac{1}{N_k}
\sum_{i=1}^{N}\gamma_{ik}(x_i-\mu_k)^2
}
$$

The variance of component $k$ is the **weighted average squared distance** from its mean, with the same weights $\gamma_{ik}$.

### 8. Solve for the mixing proportions $\pi_k$

The mixing proportions are not free: they must be non-negative and add up to one,

$$
\sum_{k=1}^{K}\pi_k=1 .
$$

So we maximise the log-likelihood subject to this constraint, using a Lagrange multiplier $\lambda$:

$$
\mathcal L(\theta,\lambda)
=
\ell(\theta)
+
\lambda\left(1-\sum_{k=1}^{K}\pi_k\right)
$$

Differentiate with respect to $\pi_k$:

$$
\begin{aligned}
\frac{\partial\mathcal L}{\partial\pi_k}
&=
\sum_{i=1}^{N}
\frac{
\mathcal N(x_i\mid\mu_k,\sigma_k^2)
}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
-
\lambda
&&\text{Chain rule; only the }j=k\text{ term depends on }\pi_k\\[10pt]
&=
\frac{1}{\pi_k}
\sum_{i=1}^{N}
\frac{
\pi_k\mathcal N(x_i\mid\mu_k,\sigma_k^2)
}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
-
\lambda
&&\text{Multiply and divide by }\pi_k\\[10pt]
&=
\frac{1}{\pi_k}
\sum_{i=1}^{N}\gamma_{ik}
-
\lambda
&&\text{Definition of }\gamma_{ik}
\end{aligned}
$$

Setting it to zero:

$$
\begin{aligned}
0
&=
\frac{1}{\pi_k}\sum_{i=1}^{N}\gamma_{ik}-\lambda
&&\text{MLE condition}\\[10pt]
\lambda\,\pi_k
&=
\sum_{i=1}^{N}\gamma_{ik}
=
N_k
&&\text{Multiply both sides by }\pi_k
\end{aligned}
$$

To find $\lambda$, sum both sides over all components:

$$
\begin{aligned}
\lambda\sum_{k=1}^{K}\pi_k
&=
\sum_{k=1}^{K}\sum_{i=1}^{N}\gamma_{ik}
&&\text{Sum over }k\\[10pt]
\lambda\cdot 1
&=
\sum_{i=1}^{N}\underbrace{\sum_{k=1}^{K}\gamma_{ik}}_{=1}
&&\text{Constraint; swap the sums}\\[10pt]
\lambda
&=
N
\end{aligned}
$$

Final result

$$
\boxed{
\pi_k
=
\frac{N_k}{N}
=
\frac{1}{N}\sum_{i=1}^{N}\gamma_{ik}
}
$$

The weight of component $k$ is the **average responsibility** it takes for the data.

### 9. Why there is no closed-form solution

Putting the three results together:

$$
\boxed{
\begin{aligned}
\mu_k
&=
\frac{1}{N_k}\sum_{i=1}^{N}\gamma_{ik}x_i
\\[8pt]
\sigma_k^2
&=
\frac{1}{N_k}\sum_{i=1}^{N}\gamma_{ik}(x_i-\mu_k)^2
\\[8pt]
\pi_k
&=
\frac{N_k}{N}
\end{aligned}
}
$$

These look just like the single-Gaussian answers from step 1, only weighted. In fact, with one component every $\gamma_{i1}=1$, so $N_1=N$ and we recover exactly
$\hat\mu=\frac1N\sum_i x_i$ and $\hat\sigma^2=\frac1N\sum_i(x_i-\hat\mu)^2$.

But there is a catch. The responsibilities themselves depend on the parameters:

$$
\gamma_{ik}
=
\frac{
\pi_k\mathcal N(x_i\mid\mu_k,\sigma_k^2)
}{
\sum_{j=1}^{K}
\pi_j\mathcal N(x_i\mid\mu_j,\sigma_j^2)
}
$$

So the parameters appear on **both sides** of every equation:

- to compute $\mu_k,\sigma_k^2,\pi_k$ we need $\gamma_{ik}$;
- to compute $\gamma_{ik}$ we need $\mu_k,\sigma_k^2,\pi_k$.

These are not solutions but **fixed-point equations**, which is why there is no closed-form answer for a mixture.

The circularity also suggests what to do instead: start from a guess for the parameters, compute the responsibilities, use them to update the parameters, and repeat. That alternating scheme is exactly the **Expectation–Maximisation (EM)** algorithm, covered in [What is Expectation Maximisation?](../what-is-em/).
