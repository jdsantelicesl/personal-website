---
title: Science QA Language Model
summary: Finetuned Qwen2.5-0.5B-Instruct with SFT, then GRPO, raising science test accuracy from 20% to 52%.
when: Dec 2026
tech: [PyTorch, Hugging Face TRL, GRPO]
featured: true
order: 2
image: ./science-qa-llm.png
imageAlt: "Hugging Face model card for Qwen2.5-0.5B-Instruct"
---

## Overview

Teaching a small language model to answer science questions and explain its reasoning, using supervised finetuning followed by reinforcement learning (GRPO).

## What I did

- Built a 6,000-question training set from OpenBookQA, OpenTriviaQA, CommonsenseQA and MMLU.
- Generated and filtered 5,800+ reasoning traces from Qwen3.5-397B to teach the model to explain its answers.
- Finetuned Qwen2.5-0.5B-Instruct with SFT, then GRPO.

## Results

Science test accuracy rose from **20% to 52%**.
