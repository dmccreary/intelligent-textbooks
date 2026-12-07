---
title: "Three-Color DFS Cycle Detection"
description: "Interactive vis-network visualization demonstrating the three-color DFS algorithm for detecting cycles in learning graphs"
image: /sims/three-color-dfs/three-color-dfs.png
og:image: /sims/three-color-dfs/three-color-dfs.png
twitter:image: /sims/three-color-dfs/three-color-dfs.png
social:
  cards: false
quality_score: 100
---

# Three-Color DFS Cycle Detection

<iframe src="main.html" width="100%" height="650" scrolling="no"></iframe>

[Run Three-Color DFS Cycle Detection Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/three-color-dfs/main.html" width="100%" height="650" scrolling="no"></iframe>
```

## Description

This MicroSim illustrates the **three-color DFS algorithm** used to detect cycles in learning graph dependency structures. Understanding this algorithm is essential for validating that learning graphs maintain proper Directed Acyclic Graph (DAG) structure.

**How to use it:**

- Click **Next Step** to advance the depth-first search one action at a time (there are 19 steps).
- Watch the node colors change and the **DFS Stack** panel grow and shrink as nodes are visited and completed.
- Read the **Current Action** panel to see what the algorithm is doing and why.
- Click **Reset** to start over.

### The Three-Color Algorithm

The algorithm assigns one of three colors to each node during depth-first search traversal:

#### Node Colors

| Color | Visual | State | Meaning |
|-------|--------|-------|---------|
| White | Gray circle | Unvisited | Node has not been explored yet |
| Gray | Yellow circle | In Progress | Node is currently on the DFS stack (being explored) |
| Black | Green circle | Completed | Node and all its descendants have been fully explored |

#### Cycle Detection

A **cycle is detected** when we encounter an edge pointing to a **Gray** node. This means we've found a path back to a node that's currently being explored - a back edge that creates a cycle.

In the visualization above:

- The DFS reaches **Recursion** first (through Variables and Functions) and then follows the edge **Recursion → Loops**
- From **Loops**, the edge **Loops → Recursion** points to a node that is still Gray (in progress)
- That **Loops → Recursion** edge is the back edge (shown in red), and it reveals the cycle: Loops → Recursion → Loops

### Algorithm Steps

1. Start with all nodes colored White (unvisited)
2. For each unvisited node, begin DFS:
   - Color the current node Gray (in progress)
   - Push it onto the DFS stack
   - For each neighbor:
     - If White: recurse
     - If Gray: **CYCLE DETECTED!** (back edge found)
     - If Black: skip (already processed)
   - Color the current node Black (completed)
   - Pop from stack

### Why This Matters for Learning Graphs

Learning graphs must be **Directed Acyclic Graphs (DAGs)** because:

- Concepts must be taught in a valid order
- Prerequisites must come before dependent concepts
- Cycles would create impossible learning sequences

For example, if "Recursion requires Loops" and "Loops requires Recursion", students could never begin learning either concept.

### Pseudocode

```python
def has_cycle(graph):
    WHITE, GRAY, BLACK = 0, 1, 2
    color = {node: WHITE for node in graph}

    def dfs(node):
        color[node] = GRAY  # Mark as in-progress

        for neighbor in graph[node]:
            if color[neighbor] == GRAY:
                return True  # Back edge found - cycle!
            if color[neighbor] == WHITE:
                if dfs(neighbor):
                    return True

        color[node] = BLACK  # Mark as completed
        return False

    for node in graph:
        if color[node] == WHITE:
            if dfs(node):
                return True
    return False
```

### Time Complexity

- **Time**: O(V + E) where V = vertices, E = edges
- **Space**: O(V) for the color array and recursion stack

This is optimal for cycle detection in directed graphs.

### Educational Applications

Use this visualization to:

- Understand DFS traversal order
- Visualize how the stack grows and shrinks
- Identify back edges that indicate cycles
- Learn why DAG structure is essential for learning graphs
- Debug cycle detection issues in learning graph validators

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** the meaning of the White (unvisited), Gray (on the DFS stack), and Black (fully explored) node states
- **Explain** why an edge pointing to a Gray node is a back edge that proves a cycle exists
- **Trace** the DFS stack as it grows and shrinks, noting where each node is recolored Gray then Black
- **Predict** whether a given directed graph is a DAG by locating back edges such as Loops to Recursion
- **Explain** why a learning graph must be acyclic, using the Loops-requires-Recursion deadlock as a counterexample
- **Calculate** the O(V + E) time and O(V) space cost of three-color DFS cycle detection

### Target Audience

Computer science students, educators and instructional designers who build learning graphs, and developers
writing validators for concept-dependency data (college level and professional development).

### Prerequisites

- Basic understanding of directed graphs (nodes and directed edges)
- Familiarity with the idea of a stack
- Helpful but not required: a first look at recursion and depth-first search

### Activities

1. **Predict and step (10 minutes):** Before clicking, predict which edge will be the back edge. Then step through the 19 steps and check your prediction.
2. **Stack tracing (5 minutes):** Pause after each Visit step and write down the contents of the stack. Compare with the DFS Stack panel.
3. **Color vocabulary (5 minutes):** Match each of the Gray, Yellow, and Green display colors to the White, Gray, and Black states in the table above.
4. **Break the cycle (10 minutes):** On paper, remove one edge between Loops and Recursion and re-run the algorithm by hand. Explain why the graph becomes a valid DAG.
5. **Apply it (10 minutes):** Draw a five-concept learning graph of your own, with and without a hidden cycle, and trace the algorithm on each.

### Assessment

- Show a new directed graph and ask students to identify the back edge, or to state that the graph is a DAG.
- Short answer: "Why is an edge to a Black node not a cycle?"
- Short answer: "Why does a learning graph with a cycle make it impossible to order the concepts?"
- Ask students to state the time and space complexity of the algorithm and justify each term.

## References

1. [Depth-first search](https://en.wikipedia.org/wiki/Depth-first_search) - Wikipedia - the traversal on which the three-color algorithm is built
2. [Directed acyclic graph](https://en.wikipedia.org/wiki/Directed_acyclic_graph) - Wikipedia - why prerequisite structures must be DAGs
3. [Introduction to Algorithms, 4th edition](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/) - 2022 - Cormen, Leiserson, Rivest and Stein, MIT Press - the standard textbook treatment of white/gray/black depth-first search and edge classification
4. [Knowledge space](https://en.wikipedia.org/wiki/Knowledge_space) - Wikipedia - the prerequisite-structure theory that learning graphs build on
5. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - vis.js - the JavaScript library used to draw the graph
