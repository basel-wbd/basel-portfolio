---
title: Implied volatility surface plotter
subtitle: Independent project · 2026
date: "2026"
metrics:
  - { value: "3D", label: "volatility surfaces" }
  - { value: "Python", label: "NumPy · SciPy · Matplotlib" }
order: 1
tags: [Quantitative finance, Numerical methods, Python]
---

## Problem

Option prices imply a volatility, but the Black-Scholes formula has no closed-form inverse — it has to be solved numerically.

## What I did

I built a Python tool that inverts Black-Scholes prices with bisection root-finding across strikes and maturities, then renders the result as a 3D surface.

## Outcome

A reusable pipeline that makes volatility smiles and skews visible — and a working foundation for further options analysis.
