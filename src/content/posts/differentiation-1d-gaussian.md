---
author: Jayendra Parmar
pubDatetime: 2026-11-23T10:00:00Z
title: Differentiation of Gaussian Density Function
slug: differentiation-1d-gaussian
featured: true
draft: false
tags:
  - gaussian
  - calculus
description: "Step-by-step partial derivatives of the 1D Gaussian density with respect to its mean and standard deviation, the building blocks for MLE of Gaussian mixtures."
---

### 1. Start with the Gaussian density

$$
\mathcal N(x\mid\mu,\sigma^2)
=
\frac{1}{\sqrt{2\pi\sigma^2}}
\exp\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
$$

We want:
$\frac{\partial}{\partial\mu} \mathcal N(x\mid\mu,\sigma^2)$ and $\frac{\partial}{\partial\sigma} \mathcal N(x\mid\mu,\sigma^2)$

### 2. Apply the chain rule

Recall the exponential derivative:

$$
\frac{d}{dx}e^{f(x)}
=
e^{f(x)}f'(x)
$$

Therefore:

$$
\begin{aligned}
&\frac{\partial}{\partial\mu}
\mathcal N(x\mid\mu,\sigma^2)
\\[6pt]
&=
\frac{1}{\sqrt{2\pi\sigma^2}}
\exp\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
\times
\frac{\partial}{\partial\mu}
\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
\end{aligned}
$$

Notice that the first two factors are exactly our original Gaussian density!

For $\sigma$ we have to be more careful: the normalising constant $\frac{1}{\sqrt{2\pi\sigma^2}}$ also depends on $\sigma$, so the chain rule alone is not enough. We need the product rule:

$$
\begin{aligned}
&\frac{\partial}{\partial\sigma}
\mathcal N(x\mid\mu,\sigma^2)
\\[6pt]
&=
\frac{\partial}{\partial\sigma}
\left(
\frac{1}{\sqrt{2\pi\sigma^2}}
\right)
\exp\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
\\
&\quad+
\frac{1}{\sqrt{2\pi\sigma^2}}
\exp\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
\times
\frac{\partial}{\partial\sigma}
\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
\end{aligned}
$$

### 3. Differentiate the exponent

#### with respect to $\mu$

$$
\begin{aligned}
&\frac{\partial}{\partial\mu}
\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
\\
&=
-\frac{1}{2\sigma^2}
\cdot 2(x-\mu)(-1)
\\
&=
\frac{x-\mu}{\sigma^2}
\end{aligned}
$$

#### with respect to $\sigma$

$$
\begin{aligned}
&\frac{\partial}{\partial\sigma}
\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
\\
&=
-\frac{(x-\mu)^2}{2}
\cdot
\frac{\partial}{\partial\sigma} \sigma^{-2}
\\
&=
-\frac{(x-\mu)^2}{2}
\cdot
\left(-2\sigma^{-3}\right)
\\
&=
\frac{(x-\mu)^2}{\sigma^3}
\end{aligned}
$$

#### Normalising constant with respect to $\sigma$

Since $\sqrt{2\pi\sigma^2} = \sqrt{2\pi}\,\sigma$:

$$
\begin{aligned}
\frac{\partial}{\partial\sigma}
\left(
\frac{1}{\sqrt{2\pi}\,\sigma}
\right)
&=
-\frac{1}{\sqrt{2\pi}\,\sigma^2}
\\
&=
-\frac{1}{\sigma}
\cdot
\frac{1}{\sqrt{2\pi\sigma^2}}
\end{aligned}
$$

So differentiating the constant just multiplies it by $-\frac{1}{\sigma}$.

### 4. Combine the results

Substituting:

#### For partial derivative wrt $\mu$

$$
\begin{aligned}
\frac{\partial}{\partial\mu}
\mathcal N(x\mid\mu,\sigma^2)
&=
\underbrace{
\frac{1}{\sqrt{2\pi\sigma^2}}
\exp\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
}_{\text{Original Gaussian density}}
\\
&\quad\times
\underbrace{
\frac{x-\mu}{\sigma^2}
}_{\text{Derivative of exponent}}
\end{aligned}
$$

#### For partial derivative wrt $\sigma$

$$
\begin{aligned}
\frac{\partial}{\partial\sigma}
\mathcal N(x\mid\mu,\sigma^2)
&=
\underbrace{
\frac{1}{\sqrt{2\pi\sigma^2}}
\exp\left(
-\frac{(x-\mu)^2}{2\sigma^2}
\right)
}_{\text{Original Gaussian density}}
\\
&\quad\times
\left(
\underbrace{
\frac{(x-\mu)^2}{\sigma^3}
}_{\text{Derivative of exponent}}
\underbrace{
-\frac{1}{\sigma}
}_{\text{From the constant}}
\right)
\end{aligned}
$$

Both terms of the product rule contain the original density, so we factor it out.

Hence:

$$
\boxed{
\begin{aligned}
\frac{\partial}{\partial\mu}
\mathcal N(x\mid\mu,\sigma^2)
&=
\mathcal N(x\mid\mu,\sigma^2)
\frac{x-\mu}{\sigma^2}
\\[14pt]
\frac{\partial}{\partial\sigma}
\mathcal N(x\mid\mu,\sigma^2)
&=
\mathcal N(x\mid\mu,\sigma^2)
\left(
\frac{(x-\mu)^2}{\sigma^3}
-
\frac{1}{\sigma}
\right)
\end{aligned}
}
$$
