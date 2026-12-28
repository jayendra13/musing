---
author: Jayendra Parmar
pubDatetime: 2026-11-26T10:00:00Z
title: What is Expectation Maximisation ?
slug: what-is-em
featured: true
draft: false
tags:
  - em
  - mixture-models
description: "An introduction to Expectation-Maximisation: the incomplete-data problem it solves, using a mixture of two populations with unknown membership as the running example."
---

Expectation Maximization (EM) is an algorithm used in statistics and machine learning to **find hidden patterns or parameters in data when you don't know exactly how the data was generated**.

## Where is EM actually used?

One of the most common applications is Gaussian Mixture Models (GMMs).
Imagine you have a dataset of customer spending patterns. You suspect there are three types of customers, but you don't know which customer belongs to which group.
EM can help discover those groups.

**EM emerged from a much older statistical problem: how do you estimate the parameters of a statistical model when some of the information needed to do the estimation is missing or hidden?**

The formal development of the general EM framework is associated with a landmark 1977 paper by three statisticians:

- [Arthur P. Dempster](https://en.wikipedia.org/wiki/Arthur_P._Dempster)
- Nan M. Laird
- Donald B. Rubin

Their paper, Maximum Likelihood from Incomplete Data via the EM Algorithm, brought together several earlier ideas into a general framework and gave the algorithm the name by which we know it today.

Let's trace how the problem developed.

## The original problem: maximum likelihood with incomplete data

To understand why EM was developed, we need to go back to classical statistics.

Suppose you are studying the heights of people in a population. You assume that their heights follow a normal distribution:
$$X \sim \mathcal{N}(\mu,\sigma^2)$$
You want to estimate two parameters:

- $\mu$: population mean.
- $\sigma^2$: population variance.

If you have all the observations, estimating these parameters is relatively straightforward.
You can use Maximum Likelihood Estimation (MLE).
But now imagine a more complicated situation.
You have observations from two different populations, A and B, mixed together. You know that both populations have normally distributed observations, but you don't know which observation came from which population.

| Observation | Value | Actual population |
| ----------- | ----- | ----------------- |
| 1           | 35    | Unknown           |
| 2           | 42    | Unknown           |
| 3           | 48    | Unknown           |
| 4           | 72    | Unknown           |
| 5           | 80    | Unknown           |
| 6           | 88    | Unknown           |

You want to estimate the means and variances of both populations.
The difficulty is that the population membership is missing.
If you knew the membership, calculating the parameters would be easy. But you don't.
This is an example of **incomplete-data maximum likelihood estimation**.
The key insight behind EM is that we can work with the missing information indirectly, by estimating its probability distribution.
