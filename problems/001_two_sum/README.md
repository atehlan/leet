# 001. Two Sum

## Problem Description

Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

## How to Think About This Problem

### 1. The Brute Force Approach

The most obvious way is to check every possible pair of numbers.

- **Logic**: Use two nested loops. The outer loop picks a number `i`, and the inner loop checks every other number `j` to see if `nums[i] + nums[j] == target`.
- **Time Complexity**: $O(n^2)$ because of the nested loops.
- **Space Complexity**: $O(1)$ as we don't use extra space.

### 2. The Optimized Approach (Hash Map)

How can we do better? Instead of searching for the second number over and over, we can "remember" what we've seen so far.

- **Logic**: As we iterate through the list, we calculate the `complement` ($target - current\_value$). If that `complement` is already in our Hash Map, it means we found the pair!
- **Why a Hash Map?**: Looking up a value in a Hash Map (dictionary in Python) takes $O(1)$ on average. This is the key to optimization.

### 3. Complexity Analysis

- **Time Complexity**: $O(n)$. We only traverse the list once. Each lookup in the table takes only $O(1)$ time.
- **Space Complexity**: $O(n)$. In the worst case, we might store every element in the hash map.

## Key Takeaway

When you need to find something in an array quickly, ask yourself: **"Can a Hash Map help me trade space for time?"** This is the most common optimization pattern in LeetCode.
