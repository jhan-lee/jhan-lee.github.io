---
layout: archive
title: "Thesis"
permalink: /thesis/
author_profile: true
hide_title: true
---

<div class="text-center" markdown="1">

Thesis for the degree of Master of Science

# A Query-Free Approach to 3D Instance Segmentation<br>Using Vision-Language Models

**Jeonghan Lee**  
Department of Information Convergence Engineering  
The Graduate School  
Pusan National University

**February 2027**

</div>

## Overview

Existing open-vocabulary 3D instance segmentation methods can recognize categories beyond a closed training set, but they still require class queries at inference time. This thesis presents OpenPocket3D, a training-free framework that reuses precomputed 3D instance masks and language-aligned features from frozen open-vocabulary backbones. Without a user-specified class query, the method builds a compact pocket vocabulary for each instance from vision-language candidates and assigns a class by semantic and geometric matching. On ScanNet200, OpenPocket3D reaches 21.5 AP in 472.17 seconds per scene.
{: style="text-indent: 0.75em"}

## Research

OpenPocket3D assigns a class to each 3D instance in three steps.

- **Candidate Localization.** For each instance, high-visibility views are selected, and a vision-language model proposes candidate class names.
- **Pocket Vocabulary Scoring.** Candidates whose relative attention agrees with the projected 3D mask are kept as an instance-wise pocket vocabulary, then scored by semantic similarity and geometric consistency.
- **Class Assignment.** The semantic and geometric scores are combined, and the highest-scoring class is assigned to the instance.

## Publications

[A Query-Free 3D Instance Recognition Pipeline Based on Image Tagging](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003425645)  
**Jeonghan Lee** and Sangryul Jeon  
*Smart Media Journal*, vol. 15, no. 12, pp. 87–94, Dec. 2026
