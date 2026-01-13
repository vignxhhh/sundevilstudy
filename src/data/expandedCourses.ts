import { Course } from '@/types/course';

// Expanded ASU course catalog with comprehensive notes
export const expandedCourses: Course[] = [
  // ==================== CSE 310 - Data Structures and Algorithms ====================
  {
    id: 'cse310',
    title: 'Data Structures and Algorithms',
    code: 'CSE 310',
    subject: 'cse',
    description: 'Advanced data structures, algorithm design, complexity analysis, sorting, graphs, dynamic programming',
    chapters: [
      {
        id: 'cse310-ch1',
        number: 1,
        title: 'Algorithm Analysis',
        duration: '4hr',
        topics: [
          {
            id: 'cse310-ch1-t1',
            number: '1.1',
            title: 'Asymptotic Notation',
            lessons: [
              {
                id: 'cse310-ch1-t1-l1',
                title: 'Big-O, Big-Omega, and Big-Theta',
                duration: '18 min',
                type: 'lesson',
                content: "Algorithm analysis measures efficiency independently of hardware. We use asymptotic notation to describe how runtime or space grows as input size n increases.\n\n**BIG-O NOTATION (Upper Bound)**\nO(g(n)) describes the worst-case growth rate. f(n) = O(g(n)) means there exist constants c > 0 and n₀ such that f(n) ≤ c·g(n) for all n ≥ n₀.\n\nExample: 3n² + 5n + 2 = O(n²)\nThe n² term dominates as n grows large. We drop constants and lower-order terms.\n\n**BIG-OMEGA (Lower Bound)**\nΩ(g(n)) describes best-case or minimum growth. f(n) = Ω(g(n)) means f(n) ≥ c·g(n) for some c > 0 and sufficiently large n.\n\n**BIG-THETA (Tight Bound)**\nΘ(g(n)) means f(n) is bounded both above and below by g(n). f(n) = Θ(g(n)) iff f(n) = O(g(n)) AND f(n) = Ω(g(n)).\n\n**COMMON COMPLEXITY CLASSES:**\n• O(1) - Constant: Array access, hash table lookup\n• O(log n) - Logarithmic: Binary search, balanced BST operations\n• O(n) - Linear: Linear search, traversing a list\n• O(n log n) - Linearithmic: Efficient sorting (merge sort, quicksort average)\n• O(n²) - Quadratic: Nested loops, bubble sort\n• O(2ⁿ) - Exponential: Brute force subsets\n• O(n!) - Factorial: Brute force permutations\n\n**ANALYSIS RULES:**\n1. Loops: O(iterations × body)\n2. Nested loops: Multiply complexities\n3. Sequential statements: Add complexities, keep the largest\n4. Recursion: Solve recurrence relations",
                keyPoints: [
                  'O(g(n)) = upper bound (worst case)',
                  'Ω(g(n)) = lower bound (best case)',
                  'Θ(g(n)) = tight bound (exact order)',
                  'Drop constants and lower-order terms'
                ],
                tips: ['When asked for time complexity, usually give Big-O (worst case) unless specified otherwise.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=D6xkbGLQesk',
                  embedType: 'youtube',
                  description: 'Big-O Notation Explained'
                },
                visualExamples: [
                  {
                    title: 'Complexity Hierarchy',
                    mainFormula: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)',
                    formulaBoxes: [
                      { formula: 'O(1)', description: 'Constant - array access', highlight: true },
                      { formula: 'O(log n)', description: 'Logarithmic - binary search', highlight: true },
                      { formula: 'O(n)', description: 'Linear - single loop', highlight: false },
                      { formula: 'O(n²)', description: 'Quadratic - nested loops', highlight: false }
                    ],
                    annotations: [
                      { text: 'Left side is more efficient; right side grows faster', position: 'left', arrow: true }
                    ],
                    explanation: 'Choose algorithms with lower complexity for better scalability.'
                  }
                ],
                flashcards: [
                  { id: 'cse310-fc1', front: 'What does O(n²) mean?', back: 'The algorithm runtime grows proportionally to the square of the input size. Doubling n quadruples the runtime. Example: nested loops where each iterates n times.', hint: 'Think nested loops' },
                  { id: 'cse310-fc2', front: 'Why do we drop constants in Big-O?', back: 'Big-O describes growth rate as n→∞. Constants become insignificant compared to the dominant term. O(3n) and O(n) grow at the same rate (linear).', hint: 'Focus on how it scales' },
                  { id: 'cse310-fc3', front: 'What is the time complexity of binary search?', back: 'O(log n) - Each comparison eliminates half the remaining elements. For n elements, we need at most log₂(n) comparisons.', hint: 'Halving each step' }
                ]
              },
              {
                id: 'cse310-ch1-t1-l2',
                title: 'Analyzing Recursive Algorithms',
                duration: '16 min',
                type: 'lesson',
                content: "Recursive algorithms require recurrence relations to analyze. A recurrence relation expresses the runtime T(n) in terms of T on smaller inputs.\n\n**EXAMPLE: MERGE SORT**\nT(n) = 2T(n/2) + O(n)\n• 2T(n/2): Two recursive calls on halves\n• O(n): Merging takes linear time\n\n**MASTER THEOREM**\nFor recurrences of the form T(n) = aT(n/b) + f(n):\n\nCompare f(n) with n^(log_b(a)):\n\n1. If f(n) = O(n^(log_b(a) - ε)) → T(n) = Θ(n^log_b(a))\n2. If f(n) = Θ(n^log_b(a)) → T(n) = Θ(n^log_b(a) · log n)\n3. If f(n) = Ω(n^(log_b(a) + ε)) → T(n) = Θ(f(n))\n\n**APPLYING TO MERGE SORT:**\nT(n) = 2T(n/2) + n\na = 2, b = 2, f(n) = n\nlog_b(a) = log₂(2) = 1\nf(n) = n = Θ(n^1), which is Case 2\nT(n) = Θ(n log n)\n\n**SUBSTITUTION METHOD**\nGuess the solution and prove by induction.\n1. Guess T(n) = O(n log n) for merge sort\n2. Assume true for smaller values\n3. Prove for n: T(n) = 2T(n/2) + n ≤ 2c(n/2)log(n/2) + n = cn log n - cn + n ≤ cn log n (for c ≥ 1)\n\n**RECURSION TREE METHOD**\nDraw tree of recursive calls, sum work at each level.\n• Each level's work = combining costs\n• Total levels = log n (for halving)\n• Sum all levels for total work",
                keyPoints: [
                  'Write recurrence: T(n) = recursive calls + non-recursive work',
                  'Master Theorem: T(n) = aT(n/b) + f(n)',
                  'Merge sort: T(n) = 2T(n/2) + n = Θ(n log n)'
                ],
                visualExamples: [
                  {
                    title: 'Master Theorem Quick Reference',
                    mainFormula: 'T(n) = aT(n/b) + f(n)',
                    formulaBoxes: [
                      { formula: 'a = number of subproblems', description: 'How many recursive calls', highlight: false },
                      { formula: 'b = size reduction factor', description: 'Each subproblem is n/b in size', highlight: false },
                      { formula: 'f(n) = combining cost', description: 'Work outside recursion', highlight: false },
                      { formula: 'Compare f(n) to n^(log_b a)', description: 'Determines which case applies', highlight: true }
                    ],
                    explanation: 'The Master Theorem gives quick answers for divide-and-conquer recurrences.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse310-ch1-t2',
            number: '1.2',
            title: 'Sorting Algorithms',
            lessons: [
              {
                id: 'cse310-ch1-t2-l1',
                title: 'Comparison-Based Sorting',
                duration: '20 min',
                type: 'lesson',
                content: "**MERGE SORT - O(n log n)**\nDivide and conquer: split array in half, recursively sort each half, merge sorted halves.\n```\nmergeSort(arr, left, right):\n    if left < right:\n        mid = (left + right) / 2\n        mergeSort(arr, left, mid)\n        mergeSort(arr, mid+1, right)\n        merge(arr, left, mid, right)\n```\n• Always O(n log n) - predictable performance\n• Stable (preserves order of equal elements)\n• Requires O(n) extra space\n\n**QUICKSORT - O(n log n) average, O(n²) worst**\nChoose pivot, partition around it, recursively sort partitions.\n```\nquickSort(arr, low, high):\n    if low < high:\n        pivotIndex = partition(arr, low, high)\n        quickSort(arr, low, pivotIndex - 1)\n        quickSort(arr, pivotIndex + 1, high)\n```\n• In-place (O(log n) stack space)\n• Not stable\n• Worst case O(n²) when pivot is always min/max\n• Use randomized pivot or median-of-three to avoid worst case\n\n**HEAPSORT - O(n log n)**\nBuild max-heap, repeatedly extract maximum.\n• In-place, O(1) extra space\n• Not stable\n• Always O(n log n) - good worst-case guarantee\n\n**LOWER BOUND FOR COMPARISON SORTS**\nAny comparison-based sorting algorithm requires Ω(n log n) comparisons in the worst case. This is because decision tree has n! leaves, so height ≥ log(n!) = Θ(n log n).",
                keyPoints: [
                  'Merge sort: O(n log n), stable, O(n) space',
                  'Quicksort: O(n log n) average, in-place, not stable',
                  'Heapsort: O(n log n), in-place, not stable',
                  'Lower bound: Ω(n log n) for comparison sorts'
                ],
                visualExamples: [
                  {
                    title: 'Sorting Algorithm Comparison',
                    mainFormula: 'Time | Space | Stable',
                    formulaBoxes: [
                      { formula: 'Merge Sort: O(n log n) | O(n) | Yes', description: 'Best for linked lists, stability needed', highlight: true },
                      { formula: 'Quick Sort: O(n log n) avg | O(log n) | No', description: 'Fastest in practice for arrays', highlight: true },
                      { formula: 'Heap Sort: O(n log n) | O(1) | No', description: 'Good worst-case, minimal space', highlight: false }
                    ],
                    explanation: 'Choose based on stability requirements and space constraints.'
                  }
                ]
              },
              {
                id: 'cse310-ch1-t2-l2',
                title: 'Linear-Time Sorting',
                duration: '15 min',
                type: 'lesson',
                content: "Non-comparison sorts can beat the O(n log n) lower bound by not comparing elements directly.\n\n**COUNTING SORT - O(n + k)**\nFor integers in range [0, k]. Count occurrences, compute cumulative counts, place elements.\n```\ncountingSort(arr, k):\n    count = [0] * (k + 1)\n    for x in arr: count[x]++\n    for i in 1..k: count[i] += count[i-1]\n    for i in n-1..0:\n        output[count[arr[i]] - 1] = arr[i]\n        count[arr[i]]--\n```\n• O(n + k) time and space\n• Stable\n• Only for integers in known range\n• Efficient when k = O(n)\n\n**RADIX SORT - O(d(n + k))**\nSort integers digit by digit, from least significant to most significant.\n• Uses stable sort (like counting sort) for each digit\n• d = number of digits, k = base (10 for decimal)\n• For n d-digit numbers in base b: O(d(n + b))\n• Often faster than comparison sorts for large n with fixed-size keys\n\n**BUCKET SORT - O(n) average**\nDistribute elements into buckets, sort each bucket, concatenate.\n• Assumes uniform distribution\n• n buckets for n elements\n• Average O(n) when uniformly distributed\n• Worst O(n²) if all elements in one bucket\n\n**WHEN TO USE:**\n• Counting: Small integer range, need stability\n• Radix: Fixed-length integers/strings, large n\n• Bucket: Uniformly distributed floating-point numbers",
                keyPoints: [
                  'Counting sort: O(n + k), stable, needs known range',
                  'Radix sort: O(d(n + k)), sorts digit by digit',
                  'Bucket sort: O(n) average for uniform distribution',
                  'These bypass comparison lower bound'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse310-ch2',
        number: 2,
        title: 'Advanced Data Structures',
        duration: '5hr',
        topics: [
          {
            id: 'cse310-ch2-t1',
            number: '2.1',
            title: 'Balanced Trees',
            lessons: [
              {
                id: 'cse310-ch2-t1-l1',
                title: 'AVL Trees',
                duration: '18 min',
                type: 'lesson',
                content: "AVL trees are self-balancing BSTs where the heights of left and right subtrees differ by at most 1.\n\n**BALANCE FACTOR**\nBF(node) = height(left subtree) - height(right subtree)\nValid values: -1, 0, +1\n\n**ROTATIONS**\nWhen insertion/deletion causes imbalance (|BF| > 1), perform rotations:\n\n**Left-Left (LL) Case: Right Rotation**\nWhen new node is in left subtree of left child.\n```\n    z                y\n   /      Right     / \\\n  y       --->     x   z\n /\nx\n```\n\n**Right-Right (RR) Case: Left Rotation**\nWhen new node is in right subtree of right child.\n```\nz                    y\n \\      Left       / \\\n  y     --->      z   x\n   \\\n    x\n```\n\n**Left-Right (LR) Case: Left then Right**\nWhen new node is in right subtree of left child.\nFirst left rotate on y, then right rotate on z.\n\n**Right-Left (RL) Case: Right then Left**\nWhen new node is in left subtree of right child.\nFirst right rotate on y, then left rotate on z.\n\n**COMPLEXITY**\n• Search: O(log n)\n• Insert: O(log n) - at most 2 rotations\n• Delete: O(log n) - may need O(log n) rotations\n\n**ADVANTAGES**\n• Guaranteed O(log n) operations\n• More rigidly balanced than Red-Black trees\n• Better for lookup-intensive applications",
                keyPoints: [
                  'Balance factor must be -1, 0, or +1',
                  'Four rotation cases: LL, RR, LR, RL',
                  'All operations O(log n)',
                  'Strictly balanced: good for frequent lookups'
                ],
                visualExamples: [
                  {
                    title: 'AVL Rotation Cases',
                    mainFormula: 'Identify imbalance → Apply rotation(s)',
                    formulaBoxes: [
                      { formula: 'LL: Single right rotation', description: 'Left subtree of left child', highlight: true },
                      { formula: 'RR: Single left rotation', description: 'Right subtree of right child', highlight: true },
                      { formula: 'LR: Left then right', description: 'Right subtree of left child', highlight: false },
                      { formula: 'RL: Right then left', description: 'Left subtree of right child', highlight: false }
                    ],
                    explanation: 'After rotation, the subtree is balanced and maintains BST property.'
                  }
                ]
              },
              {
                id: 'cse310-ch2-t1-l2',
                title: 'Red-Black Trees',
                duration: '20 min',
                type: 'lesson',
                content: "Red-Black trees are self-balancing BSTs with relaxed balance using node colors.\n\n**PROPERTIES (All must hold):**\n1. Every node is either RED or BLACK\n2. The root is BLACK\n3. Every leaf (NIL) is BLACK\n4. If a node is RED, both children are BLACK (no consecutive reds)\n5. All paths from any node to its descendant leaves have the same number of BLACK nodes (black-height)\n\n**WHY IT WORKS**\nThe black-height property ensures the tree height is at most 2·log(n+1).\nNo path is more than twice as long as any other.\n\n**INSERTION**\n1. Insert as in regular BST, color new node RED\n2. Fix violations by recoloring and rotating:\n   - Case 1: Uncle is red → recolor parent, uncle, grandparent\n   - Case 2: Uncle is black, node is inner child → rotate to case 3\n   - Case 3: Uncle is black, node is outer child → rotate grandparent, recolor\n\n**DELETION**\nMore complex. May need to fix \"double black\" situations through rotations and recoloring.\n\n**COMPARISON WITH AVL**\n• RB trees: Faster insertions/deletions (fewer rotations)\n• AVL trees: Faster lookups (more strictly balanced)\n• RB trees: Used in most language libraries (Java TreeMap, C++ map)\n\n**COMPLEXITY**\n• All operations: O(log n)\n• At most 2 rotations for insert, 3 for delete",
                keyPoints: [
                  'Five properties define valid RB tree',
                  'Black-height same on all paths',
                  'O(log n) operations with fewer rotations than AVL',
                  'Used in Java TreeMap, C++ std::map'
                ]
              }
            ]
          },
          {
            id: 'cse310-ch2-t2',
            number: '2.2',
            title: 'Hash Tables',
            lessons: [
              {
                id: 'cse310-ch2-t2-l1',
                title: 'Hash Functions and Collision Resolution',
                duration: '18 min',
                type: 'lesson',
                content: "Hash tables provide O(1) average-case operations by mapping keys to array indices.\n\n**HASH FUNCTION PROPERTIES**\n1. Deterministic: Same key → same hash\n2. Uniform distribution: Keys spread evenly across table\n3. Efficient to compute: O(1)\n\n**COMMON HASH FUNCTIONS**\n• Division method: h(k) = k mod m\n  Choose m as prime not close to power of 2\n• Multiplication method: h(k) = floor(m·(k·A mod 1))\n  A is constant 0 < A < 1, often φ⁻¹ = 0.618...\n• Universal hashing: Randomly choose from family of hash functions\n\n**COLLISION RESOLUTION**\n\n**Chaining (Separate Chaining)**\nEach slot contains a linked list of elements.\n• Load factor α = n/m (can exceed 1)\n• Expected search time: O(1 + α)\n• Simple to implement\n\n**Open Addressing**\nAll elements stored in the table itself. On collision, probe for next empty slot.\n• Linear probing: h(k,i) = (h(k) + i) mod m\n  Problem: Primary clustering\n• Quadratic probing: h(k,i) = (h(k) + c₁i + c₂i²) mod m\n  Reduces primary clustering\n• Double hashing: h(k,i) = (h₁(k) + i·h₂(k)) mod m\n  Best distribution, minimal clustering\n\n**LOAD FACTOR**\nFor open addressing, must have α < 1\nTypically resize when α > 0.7\nResizing: Create larger table, rehash all elements",
                keyPoints: [
                  'Hash functions map keys to indices',
                  'Chaining: linked lists at each slot',
                  'Open addressing: probe for empty slots',
                  'Resize when load factor too high'
                ],
                visualExamples: [
                  {
                    title: 'Collision Resolution Methods',
                    mainFormula: 'Chaining vs Open Addressing',
                    formulaBoxes: [
                      { formula: 'Chaining', description: 'Linked lists, α can exceed 1, O(1+α) search', highlight: true },
                      { formula: 'Linear Probing', description: 'h(k)+i, simple but clusters', highlight: false },
                      { formula: 'Double Hashing', description: 'h₁(k)+i·h₂(k), best distribution', highlight: true }
                    ],
                    explanation: 'Choose based on memory constraints and expected load factor.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse310-ch3',
        number: 3,
        title: 'Graph Algorithms',
        duration: '6hr',
        topics: [
          {
            id: 'cse310-ch3-t1',
            number: '3.1',
            title: 'Graph Traversals',
            lessons: [
              {
                id: 'cse310-ch3-t1-l1',
                title: 'BFS and DFS',
                duration: '18 min',
                type: 'lesson',
                content: "**BREADTH-FIRST SEARCH (BFS)**\nExplores all neighbors before going deeper. Uses a queue.\n```\nBFS(G, source):\n    queue = [source]\n    visited = {source}\n    while queue not empty:\n        u = queue.dequeue()\n        for each neighbor v of u:\n            if v not in visited:\n                visited.add(v)\n                queue.enqueue(v)\n```\n• Time: O(V + E)\n• Space: O(V)\n• Finds shortest paths in unweighted graphs\n• Applications: Shortest path, level-order, connected components\n\n**DEPTH-FIRST SEARCH (DFS)**\nExplores as far as possible before backtracking. Uses a stack (or recursion).\n```\nDFS(G, u):\n    visited.add(u)\n    for each neighbor v of u:\n        if v not in visited:\n            DFS(G, v)\n```\n• Time: O(V + E)\n• Space: O(V) for stack\n• Applications: Topological sort, cycle detection, SCC, maze solving\n\n**DFS TIMESTAMPS**\n• discovery[u]: When u is first visited\n• finish[u]: When all descendants explored\n• Edge classification:\n  - Tree edge: To unvisited vertex\n  - Back edge: To ancestor → indicates cycle\n  - Forward edge: To descendant (directed graphs)\n  - Cross edge: To non-ancestor/descendant\n\n**TOPOLOGICAL SORT**\nLinear ordering of vertices such that for every edge (u,v), u comes before v.\n• Only for DAGs (Directed Acyclic Graphs)\n• Run DFS, output vertices in reverse finish order\n• Or use Kahn's algorithm with in-degree counting",
                keyPoints: [
                  'BFS: Queue, level by level, shortest paths in unweighted',
                  'DFS: Stack/recursion, go deep first',
                  'Both O(V + E) time',
                  'DFS detects cycles via back edges'
                ],
                visualExamples: [
                  {
                    title: 'BFS vs DFS',
                    mainFormula: 'Traversal Strategy Comparison',
                    formulaBoxes: [
                      { formula: 'BFS: Queue', description: 'Level by level, shortest paths', highlight: true },
                      { formula: 'DFS: Stack', description: 'Deep first, backtrack', highlight: true },
                      { formula: 'Time: O(V + E)', description: 'Both visit all vertices and edges', highlight: false }
                    ],
                    explanation: 'BFS for shortest paths, DFS for topological sort and cycle detection.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse310-ch3-t2',
            number: '3.2',
            title: 'Shortest Paths',
            lessons: [
              {
                id: 'cse310-ch3-t2-l1',
                title: 'Dijkstra and Bellman-Ford',
                duration: '22 min',
                type: 'lesson',
                content: "**DIJKSTRA'S ALGORITHM**\nFinds shortest paths from source to all vertices. Requires non-negative edge weights.\n```\nDijkstra(G, source):\n    dist[source] = 0, all others = ∞\n    pq = priority queue with (0, source)\n    while pq not empty:\n        (d, u) = pq.extractMin()\n        if d > dist[u]: continue\n        for each edge (u, v) with weight w:\n            if dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n                pq.insert((dist[v], v))\n```\n• Time: O((V + E) log V) with binary heap\n• O(V² + E) with simple array\n• Greedy: Always processes nearest unprocessed vertex\n\n**BELLMAN-FORD ALGORITHM**\nHandles negative edge weights. Detects negative cycles.\n```\nBellmanFord(G, source):\n    dist[source] = 0, all others = ∞\n    for i = 1 to V-1:\n        for each edge (u, v, w):\n            if dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n    // Check for negative cycles\n    for each edge (u, v, w):\n        if dist[u] + w < dist[v]:\n            return \"Negative cycle detected\"\n```\n• Time: O(V·E)\n• Slower than Dijkstra but more general\n• V-1 iterations guarantee shortest paths if no negative cycle\n\n**COMPARISON**\n• Dijkstra: Faster, but no negative weights\n• Bellman-Ford: Slower, handles negatives, detects negative cycles\n• For DAGs: Topological sort then relax in order, O(V + E)",
                keyPoints: [
                  'Dijkstra: O((V+E) log V), no negative weights',
                  'Bellman-Ford: O(VE), handles negative weights',
                  'Dijkstra is greedy; Bellman-Ford is DP',
                  'Bellman-Ford detects negative cycles'
                ],
                visualExamples: [
                  {
                    title: 'Shortest Path Algorithms',
                    mainFormula: 'Choose Based on Edge Weights',
                    formulaBoxes: [
                      { formula: 'Dijkstra', description: 'Non-negative weights only, O((V+E) log V)', highlight: true },
                      { formula: 'Bellman-Ford', description: 'Any weights, O(VE), detects negative cycles', highlight: true },
                      { formula: 'DAG', description: 'Topo sort + relax, O(V+E)', highlight: false }
                    ],
                    explanation: 'Dijkstra for most cases; Bellman-Ford when negative weights possible.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse310-ch3-t3',
            number: '3.3',
            title: 'Minimum Spanning Trees',
            lessons: [
              {
                id: 'cse310-ch3-t3-l1',
                title: 'Prim and Kruskal Algorithms',
                duration: '18 min',
                type: 'lesson',
                content: "A Minimum Spanning Tree (MST) connects all vertices with minimum total edge weight.\n\n**PRIM'S ALGORITHM**\nGrow MST one vertex at a time, always adding the minimum weight edge to a new vertex.\n```\nPrim(G):\n    Start with arbitrary vertex\n    pq = edges from start vertex\n    while MST has fewer than V vertices:\n        (u, v, w) = pq.extractMin()\n        if v not in MST:\n            add v and edge (u,v) to MST\n            add all edges from v to pq\n```\n• Time: O(E log V) with binary heap\n• Similar to Dijkstra (grow from source)\n• Better for dense graphs\n\n**KRUSKAL'S ALGORITHM**\nSort all edges by weight, add edges that don't create cycles.\n```\nKruskal(G):\n    Sort edges by weight\n    MST = empty\n    for each edge (u, v, w) in sorted order:\n        if u and v in different components:\n            add edge to MST\n            union(u, v)\n```\n• Time: O(E log E) for sorting\n• Uses Union-Find (Disjoint Set Union) for cycle detection\n• Better for sparse graphs\n\n**UNION-FIND (DSU)**\n• find(x): Return representative of x's set\n• union(x, y): Merge sets containing x and y\n• With path compression and union by rank: O(α(n)) per operation\n  α is inverse Ackermann, practically constant\n\n**CUT PROPERTY**\nFor any cut (partition of vertices), the minimum weight edge crossing the cut must be in some MST. This proves correctness of both algorithms.",
                keyPoints: [
                  'Prim: Grow from vertex, O(E log V)',
                  'Kruskal: Sort edges, use Union-Find, O(E log E)',
                  'Both produce MST, different approaches',
                  'Union-Find with path compression is nearly O(1)'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse310-ch4',
        number: 4,
        title: 'Dynamic Programming',
        duration: '5hr',
        topics: [
          {
            id: 'cse310-ch4-t1',
            number: '4.1',
            title: 'DP Fundamentals',
            lessons: [
              {
                id: 'cse310-ch4-t1-l1',
                title: 'Dynamic Programming Principles',
                duration: '20 min',
                type: 'lesson',
                content: "Dynamic Programming solves problems by breaking them into overlapping subproblems and storing solutions.\n\n**WHEN TO USE DP**\n1. Optimal substructure: Optimal solution contains optimal solutions to subproblems\n2. Overlapping subproblems: Same subproblems solved multiple times\n\n**APPROACHES**\n• Top-down (Memoization): Recursive with caching\n• Bottom-up (Tabulation): Iterative, build from base cases\n\n**FIBONACCI EXAMPLE**\nNaive recursion: O(2ⁿ) - exponential!\n```\nfib(n):\n    if n <= 1: return n\n    return fib(n-1) + fib(n-2)\n```\n\nMemoization: O(n)\n```\nmemo = {}\nfib(n):\n    if n in memo: return memo[n]\n    if n <= 1: return n\n    memo[n] = fib(n-1) + fib(n-2)\n    return memo[n]\n```\n\nTabulation: O(n) time, O(1) space optimized\n```\nfib(n):\n    prev, curr = 0, 1\n    for i in 2..n:\n        prev, curr = curr, prev + curr\n    return curr\n```\n\n**DP RECIPE**\n1. Define subproblem: What are we computing?\n2. Write recurrence: Express solution in terms of smaller subproblems\n3. Identify base cases: Smallest subproblems with direct answers\n4. Determine order: Which subproblems needed first?\n5. Optimize space: Can we reduce storage?\n\n**COMMON PATTERNS**\n• 1D DP: Climbing stairs, house robber\n• 2D DP: Edit distance, LCS, knapsack\n• Interval DP: Matrix chain multiplication\n• DP on trees/graphs: All-pairs shortest paths",
                keyPoints: [
                  'Optimal substructure + overlapping subproblems',
                  'Top-down: recursion + memoization',
                  'Bottom-up: iterative tabulation',
                  'Often reduces exponential to polynomial'
                ],
                visualExamples: [
                  {
                    title: 'DP Approaches',
                    mainFormula: 'Memoization vs Tabulation',
                    formulaBoxes: [
                      { formula: 'Top-Down', description: 'Recursive, cache results, intuitive', highlight: true },
                      { formula: 'Bottom-Up', description: 'Iterative, no recursion stack', highlight: true },
                      { formula: 'Space optimization', description: 'Often only need last 1-2 rows', highlight: false }
                    ],
                    explanation: 'Both achieve same time complexity; choice is stylistic or for space optimization.'
                  }
                ]
              },
              {
                id: 'cse310-ch4-t1-l2',
                title: 'Classic DP Problems',
                duration: '22 min',
                type: 'lesson',
                content: "**LONGEST COMMON SUBSEQUENCE (LCS)**\nFind longest sequence that appears in both strings (not necessarily contiguous).\n\nRecurrence:\n```\nLCS(i, j) = {\n    0                           if i=0 or j=0\n    LCS(i-1, j-1) + 1           if X[i] = Y[j]\n    max(LCS(i-1, j), LCS(i, j-1)) otherwise\n}\n```\nTime: O(mn), Space: O(mn) or O(min(m,n))\n\n**0/1 KNAPSACK**\nGiven items with weights and values, maximize value without exceeding capacity W.\n\nRecurrence:\n```\nK(i, w) = {\n    0                                     if i=0 or w=0\n    K(i-1, w)                            if weight[i] > w\n    max(K(i-1, w), value[i] + K(i-1, w-weight[i])) otherwise\n}\n```\nTime: O(nW), Space: O(nW) or O(W)\n\n**EDIT DISTANCE**\nMinimum operations (insert, delete, replace) to transform string A to B.\n\nRecurrence:\n```\nED(i, j) = {\n    j                              if i=0\n    i                              if j=0\n    ED(i-1, j-1)                   if A[i] = B[j]\n    1 + min(ED(i-1,j), ED(i,j-1), ED(i-1,j-1)) otherwise\n}\n```\nOperations: insert (+1 to ED(i, j-1)), delete (+1 to ED(i-1, j)), replace (+1 to ED(i-1, j-1))\n\n**MATRIX CHAIN MULTIPLICATION**\nFind optimal parenthesization to minimize scalar multiplications.\nM(i, j) = min over k of [M(i,k) + M(k+1,j) + p[i-1]·p[k]·p[j]]\nTime: O(n³)",
                keyPoints: [
                  'LCS: O(mn), compare characters, take max of excluding either',
                  'Knapsack: O(nW), take or skip each item',
                  'Edit distance: O(mn), 3 operations to consider',
                  'Matrix chain: O(n³), try all split points'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CSE 330 - Operating Systems ====================
  {
    id: 'cse330',
    title: 'Operating Systems',
    code: 'CSE 330',
    subject: 'cse',
    description: 'Processes, threads, synchronization, memory management, file systems, I/O',
    chapters: [
      {
        id: 'cse330-ch1',
        number: 1,
        title: 'Processes and Threads',
        duration: '4hr',
        topics: [
          {
            id: 'cse330-ch1-t1',
            number: '1.1',
            title: 'Process Management',
            lessons: [
              {
                id: 'cse330-ch1-t1-l1',
                title: 'What is a Process?',
                duration: '16 min',
                type: 'lesson',
                content: "A process is a program in execution. It's the OS's fundamental unit of work.\n\n**PROCESS COMPONENTS**\n• Text section: Program code\n• Data section: Global variables\n• Heap: Dynamically allocated memory\n• Stack: Function parameters, return addresses, local variables\n• Process Control Block (PCB): Process metadata\n\n**PROCESS CONTROL BLOCK (PCB)**\nOS data structure containing:\n• Process ID (PID)\n• Process state (running, ready, waiting, etc.)\n• Program counter: Address of next instruction\n• CPU registers: Saved on context switch\n• Memory management info: Page tables, limits\n• I/O status: Open files, devices\n• Accounting: CPU time used, etc.\n\n**PROCESS STATES**\n1. New: Being created\n2. Ready: Waiting for CPU\n3. Running: Executing on CPU\n4. Waiting/Blocked: Waiting for I/O or event\n5. Terminated: Finished execution\n\n**STATE TRANSITIONS**\n• New → Ready: Admitted to ready queue\n• Ready → Running: Scheduled by CPU\n• Running → Ready: Timer interrupt (preemption)\n• Running → Waiting: I/O request\n• Waiting → Ready: I/O complete\n• Running → Terminated: Exit\n\n**CONTEXT SWITCH**\nSaving state of current process and loading state of next process.\nOverhead: Must save/restore registers, switch memory context\nGoal: Make it fast (microseconds)",
                keyPoints: [
                  'Process = program in execution',
                  'PCB stores process state and metadata',
                  '5 states: new, ready, running, waiting, terminated',
                  'Context switch saves/restores process state'
                ],
                tips: ['Think of the PCB as the process\'s \"resume\" that the OS uses to manage it.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=ls5cGi12kGw',
                  embedType: 'youtube',
                  description: 'Process States and Transitions'
                },
                visualExamples: [
                  {
                    title: 'Process State Diagram',
                    mainFormula: 'New → Ready ⟷ Running → Terminated',
                    formulaBoxes: [
                      { formula: 'Ready → Running', description: 'CPU scheduler selects process', highlight: true },
                      { formula: 'Running → Ready', description: 'Timer interrupt (preemption)', highlight: true },
                      { formula: 'Running → Waiting', description: 'I/O or event wait', highlight: false },
                      { formula: 'Waiting → Ready', description: 'I/O complete', highlight: false }
                    ],
                    explanation: 'The scheduler moves processes between states. Only one process runs per CPU at a time.'
                  }
                ],
                flashcards: [
                  { id: 'os-fc1', front: 'What is stored in the Process Control Block?', back: 'PID, process state, program counter, CPU registers, memory management info (page tables), I/O status (open files), and accounting information.', hint: 'Everything the OS needs to manage the process' },
                  { id: 'os-fc2', front: 'What causes a process to move from Running to Ready?', back: 'Timer interrupt (preemption). The CPU scheduler removes the process from the CPU to let another ready process run, ensuring fair time-sharing.', hint: 'Time\'s up!' },
                  { id: 'os-fc3', front: 'What is a context switch?', back: 'Saving the state (registers, PC, etc.) of the current process to its PCB and loading the state of the next scheduled process. It has overhead but enables multitasking.', hint: 'Switching between processes' }
                ]
              },
              {
                id: 'cse330-ch1-t1-l2',
                title: 'Process Scheduling',
                duration: '20 min',
                type: 'lesson',
                content: "**SCHEDULING GOALS**\n• CPU utilization: Keep CPU busy\n• Throughput: Complete many processes\n• Turnaround time: Time from submission to completion\n• Waiting time: Time spent in ready queue\n• Response time: Time to first response (interactive)\n\n**SCHEDULING ALGORITHMS**\n\n**FIRST-COME FIRST-SERVED (FCFS)**\n• Non-preemptive\n• Simple queue\n• Convoy effect: Short jobs wait behind long jobs\n• Not good for interactive systems\n\n**SHORTEST JOB FIRST (SJF)**\n• Select process with shortest CPU burst\n• Optimal for average waiting time\n• Problem: Cannot know burst time in advance\n• Non-preemptive version and preemptive (SRTF)\n\n**ROUND ROBIN (RR)**\n• Each process gets time quantum q\n• After quantum, preempted and added to end of queue\n• If q too large → FCFS behavior\n• If q too small → Too much context switch overhead\n• Good for time-sharing systems\n\n**PRIORITY SCHEDULING**\n• Assign priority to each process\n• Run highest priority ready process\n• Problem: Starvation of low-priority processes\n• Solution: Aging - increase priority over time\n\n**MULTILEVEL FEEDBACK QUEUE**\n• Multiple queues with different priorities\n• Processes move between queues based on behavior\n• CPU-bound processes drop to lower priority\n• I/O-bound processes stay in higher priority\n• Self-adjusting, no need to predict burst times",
                keyPoints: [
                  'FCFS: Simple but convoy effect',
                  'SJF: Optimal waiting time but impractical',
                  'RR: Fair, good for interactive, choose q carefully',
                  'Priority: Can cause starvation, use aging'
                ],
                visualExamples: [
                  {
                    title: 'Scheduling Algorithm Comparison',
                    mainFormula: 'Trade-offs in Scheduling',
                    formulaBoxes: [
                      { formula: 'FCFS', description: 'Fair, simple; long wait times possible', highlight: false },
                      { formula: 'SJF', description: 'Optimal wait time; impossible to know burst', highlight: false },
                      { formula: 'Round Robin', description: 'Fair, responsive; context switch overhead', highlight: true },
                      { formula: 'Priority', description: 'Flexible; starvation risk', highlight: false }
                    ],
                    explanation: 'Modern OSes use multilevel feedback queues combining these approaches.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse330-ch1-t2',
            number: '1.2',
            title: 'Threads',
            lessons: [
              {
                id: 'cse330-ch1-t2-l1',
                title: 'Threads vs Processes',
                duration: '16 min',
                type: 'lesson',
                content: "A thread is a lightweight unit of execution within a process. Multiple threads share the process's address space.\n\n**THREAD COMPONENTS (Private)**\n• Thread ID\n• Program counter\n• Register set\n• Stack\n\n**SHARED WITH OTHER THREADS**\n• Code section\n• Data section (global variables)\n• Heap\n• Open files\n\n**ADVANTAGES OF THREADS**\n1. Responsiveness: One thread can respond while another computes\n2. Resource sharing: Threads share memory naturally\n3. Economy: Creating/switching threads is cheaper than processes\n4. Scalability: Can run threads on multiple cores\n\n**THREAD MODELS**\n\n**User-Level Threads**\n• Managed by user library\n• OS sees only one thread (the process)\n• Fast creation/switching (no kernel involved)\n• Problem: One blocking call blocks all threads\n\n**Kernel-Level Threads**\n• Managed by OS\n• OS can schedule threads independently\n• One thread blocking doesn't block others\n• More overhead than user threads\n\n**MULTITHREADING MODELS**\n• Many-to-One: Many user threads → one kernel thread\n• One-to-One: Each user thread → one kernel thread (Linux, Windows)\n• Many-to-Many: M user threads → N kernel threads\n\n**CHALLENGES**\n• Race conditions: Shared data accessed concurrently\n• Synchronization needed: Locks, semaphores, monitors\n• Deadlock: Threads waiting on each other",
                keyPoints: [
                  'Threads share code, data, files; have own stack, registers',
                  'Lighter weight than processes',
                  'User vs kernel threads: Speed vs flexibility',
                  'Shared memory requires synchronization'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse330-ch2',
        number: 2,
        title: 'Synchronization',
        duration: '5hr',
        topics: [
          {
            id: 'cse330-ch2-t1',
            number: '2.1',
            title: 'Critical Section Problem',
            lessons: [
              {
                id: 'cse330-ch2-t1-l1',
                title: 'Race Conditions and Critical Sections',
                duration: '18 min',
                type: 'lesson',
                content: "**RACE CONDITION**\nOutcome depends on timing/order of execution. Multiple threads accessing shared data without synchronization.\n\nExample:\n```\n// Shared: count = 5\nThread 1: count++    Thread 2: count++\n// Expected: count = 7\n// Possible: count = 6 (race condition!)\n```\nWhy? count++ is not atomic: load, increment, store.\n\n**CRITICAL SECTION**\nCode segment accessing shared resource. Only one thread should execute it at a time.\n\n**SOLUTION REQUIREMENTS**\n1. Mutual Exclusion: Only one thread in critical section\n2. Progress: If no one in CS, a waiting thread can enter\n3. Bounded Waiting: Limit on how long a thread waits\n\n**PETERSON'S ALGORITHM (2 threads)**\n```\nint turn;\nboolean flag[2];\n\nflag[i] = true;      // I want to enter\nturn = j;            // But you can go first\nwhile (flag[j] && turn == j)\n    ;                // Wait\n// Critical section\nflag[i] = false;     // I'm done\n```\nSatisfies all three requirements for 2 threads.\n\n**HARDWARE SUPPORT**\n• Disable interrupts (only works on single CPU)\n• Atomic instructions:\n  - Test-and-Set: Atomically set value and return old\n  - Compare-and-Swap (CAS): If value equals expected, swap\n\n**TEST-AND-SET**\n```\nTestAndSet(bool *lock):\n    old = *lock\n    *lock = true\n    return old\n\nwhile (TestAndSet(&lock)) ; // Spin wait\n// Critical section\nlock = false\n```",
                keyPoints: [
                  'Race condition: Result depends on timing',
                  'Critical section: Code accessing shared resource',
                  'Need: Mutual exclusion, progress, bounded waiting',
                  'Hardware support: Atomic instructions like test-and-set'
                ],
                visualExamples: [
                  {
                    title: 'Critical Section Requirements',
                    mainFormula: 'Mutual Exclusion + Progress + Bounded Waiting',
                    formulaBoxes: [
                      { formula: 'Mutual Exclusion', description: 'Only one thread in CS at a time', highlight: true },
                      { formula: 'Progress', description: 'If CS empty, someone can enter', highlight: true },
                      { formula: 'Bounded Waiting', description: 'No indefinite postponement', highlight: true }
                    ],
                    explanation: 'Any valid synchronization solution must satisfy all three.'
                  }
                ]
              },
              {
                id: 'cse330-ch2-t1-l2',
                title: 'Semaphores and Mutexes',
                duration: '20 min',
                type: 'lesson',
                content: "**SEMAPHORE**\nInteger variable accessed only through atomic wait() and signal() operations.\n\n```\nwait(S):             signal(S):\n    while S <= 0:        S++\n        ;  // busy wait\n    S--\n```\n\n**TYPES OF SEMAPHORES**\n• Binary semaphore (mutex): S is 0 or 1\n• Counting semaphore: S can be any non-negative integer\n\n**USAGE FOR MUTUAL EXCLUSION**\n```\nsemaphore mutex = 1;\n\nwait(mutex);\n// Critical section\nsignal(mutex);\n```\n\n**USAGE FOR SYNCHRONIZATION**\n```\n// Ensure B runs after A\nsemaphore sync = 0;\n\nThread 1:            Thread 2:\n// Do A              wait(sync);\nsignal(sync);        // Do B\n```\n\n**BLOCKING SEMAPHORES**\nInstead of busy waiting, block the thread:\n```\nwait(S):\n    S--\n    if S < 0:\n        add process to waiting queue\n        block()\n\nsignal(S):\n    S++\n    if S <= 0:\n        remove process P from queue\n        wakeup(P)\n```\n\n**CLASSIC PROBLEMS**\n\n**Producer-Consumer (Bounded Buffer)**\n```\nsemaphore empty = N;   // Empty slots\nsemaphore full = 0;    // Full slots\nsemaphore mutex = 1;   // Buffer access\n\nProducer:                Consumer:\nwait(empty);            wait(full);\nwait(mutex);            wait(mutex);\n// Add to buffer        // Remove from buffer\nsignal(mutex);          signal(mutex);\nsignal(full);           signal(empty);\n```\n\n**Readers-Writers Problem**\n• Multiple readers can read simultaneously\n• Writer needs exclusive access\n• Favor readers or writers to prevent starvation",
                keyPoints: [
                  'Semaphore: wait decrements, signal increments',
                  'Binary semaphore = mutex',
                  'Counting semaphore for limited resources',
                  'Classic problems: producer-consumer, readers-writers'
                ]
              }
            ]
          },
          {
            id: 'cse330-ch2-t2',
            number: '2.2',
            title: 'Deadlock',
            lessons: [
              {
                id: 'cse330-ch2-t2-l1',
                title: 'Deadlock Conditions and Prevention',
                duration: '18 min',
                type: 'lesson',
                content: "**DEADLOCK**\nA set of processes is deadlocked if each is waiting for an event that only another process in the set can cause.\n\n**FOUR NECESSARY CONDITIONS** (All must hold)\n1. Mutual Exclusion: Resource held in non-shareable mode\n2. Hold and Wait: Process holds resources while waiting for others\n3. No Preemption: Resources cannot be forcibly taken\n4. Circular Wait: Circular chain of processes waiting\n\n**DEADLOCK HANDLING**\n\n**Prevention**: Ensure at least one condition cannot hold\n• Break mutual exclusion: Make resources shareable (not always possible)\n• Break hold-and-wait: Request all resources at once, or release all before new request\n• Allow preemption: Take resources from waiting processes\n• Break circular wait: Order resources, request in order only\n\n**Avoidance**: Dynamically check if allocation is safe\n• Banker's Algorithm: Only allocate if system stays in safe state\n• Safe state: There exists a sequence where all processes can finish\n\n**Detection and Recovery**\n• Allow deadlock, detect it, then recover\n• Detection: Build resource allocation graph, look for cycles\n• Recovery: Kill processes or preempt resources\n\n**BANKER'S ALGORITHM**\nMaintain:\n• Available: Currently available resources\n• Max: Maximum demand of each process\n• Allocation: Currently allocated to each process\n• Need = Max - Allocation\n\nOn request, check if resulting state is safe.\nSafe if exists sequence where for each process:\nNeed[i] ≤ Available (can finish)\nThen: Available += Allocation[i] (releases resources)",
                keyPoints: [
                  'Four conditions: Mutual exclusion, hold-wait, no preemption, circular wait',
                  'Prevention: Break one condition',
                  'Avoidance: Banker\'s algorithm, safe states',
                  'Detection/recovery: Allow then fix'
                ],
                visualExamples: [
                  {
                    title: 'Deadlock Conditions',
                    mainFormula: 'All Four Must Hold for Deadlock',
                    formulaBoxes: [
                      { formula: 'Mutual Exclusion', description: 'Non-shareable resources', highlight: true },
                      { formula: 'Hold and Wait', description: 'Hold some, wait for more', highlight: true },
                      { formula: 'No Preemption', description: 'Cannot take resources', highlight: true },
                      { formula: 'Circular Wait', description: 'Cycle of waiting processes', highlight: true }
                    ],
                    explanation: 'Break any one condition to prevent deadlock.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse330-ch3',
        number: 3,
        title: 'Memory Management',
        duration: '5hr',
        topics: [
          {
            id: 'cse330-ch3-t1',
            number: '3.1',
            title: 'Virtual Memory',
            lessons: [
              {
                id: 'cse330-ch3-t1-l1',
                title: 'Paging and Page Tables',
                duration: '20 min',
                type: 'lesson',
                content: "**VIRTUAL MEMORY**\nSeparates logical memory from physical memory. Programs see large, contiguous address space. OS maps to physical frames.\n\n**PAGING**\nDivide physical memory into fixed-size frames, logical memory into pages of same size (typically 4KB).\n\n**ADDRESS TRANSLATION**\nVirtual address = [Page number | Offset]\n1. Page number indexes into page table\n2. Page table entry gives frame number\n3. Physical address = [Frame number | Offset]\n\n**PAGE TABLE**\nMaps page numbers to frame numbers. Each entry contains:\n• Frame number\n• Valid/invalid bit: Is page in memory?\n• Protection bits: Read, write, execute permissions\n• Dirty bit: Has page been modified?\n• Reference bit: Has page been accessed?\n\n**PAGE TABLE IMPLEMENTATION**\n\n**Single-level**: One table, can be huge\nFor 32-bit addresses, 4KB pages: 2²⁰ entries = 4MB per process!\n\n**Two-level (Hierarchical)**\n• Outer page table indexes inner page tables\n• Only allocate inner tables as needed\n• Reduces memory for sparse address spaces\n\n**TRANSLATION LOOKASIDE BUFFER (TLB)**\n• Fast hardware cache of page table entries\n• If page in TLB (hit): O(1) translation\n• If miss: Walk page table, update TLB\n• Effective Access Time = hit_rate × TLB_time + miss_rate × (TLB_time + page_table_time)\n\n**INVERTED PAGE TABLE**\n• One entry per physical frame, not per virtual page\n• Saves space but lookup is slower (hash table)\n• Used in 64-bit systems",
                keyPoints: [
                  'Paging: Fixed-size pages and frames',
                  'Page table maps virtual pages to physical frames',
                  'TLB caches recent translations for speed',
                  'Multi-level page tables save space'
                ],
                visualExamples: [
                  {
                    title: 'Address Translation',
                    mainFormula: 'Virtual [Page|Offset] → Physical [Frame|Offset]',
                    formulaBoxes: [
                      { formula: 'Page number → Page table → Frame number', description: 'Page table lookup', highlight: true },
                      { formula: 'Offset unchanged', description: 'Same offset within page/frame', highlight: false },
                      { formula: 'TLB: Fast cache for page table', description: 'Avoid page table access on hit', highlight: true }
                    ],
                    explanation: 'The offset remains the same; only the page/frame number changes.'
                  }
                ]
              },
              {
                id: 'cse330-ch3-t1-l2',
                title: 'Page Replacement Algorithms',
                duration: '18 min',
                type: 'lesson',
                content: "When memory is full and a new page is needed, the OS must choose a victim page to evict.\n\n**PAGE FAULT**\nAccessing a page not in memory:\n1. OS finds free frame (or evicts a page)\n2. Reads page from disk\n3. Updates page table\n4. Restarts instruction\n\n**REPLACEMENT ALGORITHMS**\n\n**FIFO (First-In First-Out)**\n• Evict oldest page\n• Simple, but can evict frequently used pages\n• Belady's Anomaly: More frames can cause MORE page faults!\n\n**OPTIMAL (OPT)**\n• Evict page used farthest in future\n• Optimal but impossible to implement (requires future knowledge)\n• Used as benchmark\n\n**LEAST RECENTLY USED (LRU)**\n• Evict page not used for longest time\n• Approximates OPT (past predicts future)\n• Implementation: Counters, stack, or approximations\n\n**LRU APPROXIMATIONS**\n• Reference bit: Set when page accessed, periodically clear\n• Additional-reference-bits: Keep history of reference bits\n• Second-chance (Clock): FIFO with reference bit check\n  - If ref bit = 1, give second chance (set to 0, move on)\n  - If ref bit = 0, evict\n\n**WORKING SET MODEL**\n• Working set = pages used in last Δ time units\n• If working set > available frames → thrashing\n• Thrashing: System spends more time paging than executing\n\n**PAGE BUFFERING**\n• Keep pool of free frames\n• Evict pages but don't immediately reuse frames\n• If evicted page needed again, reclaim from pool",
                keyPoints: [
                  'FIFO: Simple but Belady\'s anomaly',
                  'OPT: Optimal but impractical',
                  'LRU: Good approximation, expensive to implement',
                  'Clock algorithm: Practical LRU approximation'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse330-ch4',
        number: 4,
        title: 'File Systems',
        duration: '4hr',
        topics: [
          {
            id: 'cse330-ch4-t1',
            number: '4.1',
            title: 'File System Implementation',
            lessons: [
              {
                id: 'cse330-ch4-t1-l1',
                title: 'Disk Allocation Methods',
                duration: '18 min',
                type: 'lesson',
                content: "**FILE SYSTEM STRUCTURE**\n• Disk divided into blocks (typically 4KB)\n• File = logical collection of blocks\n• Directory = mapping of names to file metadata\n\n**ALLOCATION METHODS**\n\n**Contiguous Allocation**\n• File occupies consecutive blocks\n• Simple, fast sequential and random access\n• Directory stores: start block, length\n• Problems: External fragmentation, need to know size in advance\n\n**Linked Allocation**\n• Each block contains pointer to next block\n• No external fragmentation\n• File can grow easily\n• Problems: Random access is O(n), pointer overhead\n• FAT (File Allocation Table): Store pointers in separate table\n\n**Indexed Allocation**\n• Index block contains pointers to file blocks\n• Supports random access efficiently\n• No external fragmentation\n• Problem: Index block size limits file size\n\n**Combined (Unix i-node)**\n• Direct pointers: First ~12 blocks\n• Single indirect: Points to block of pointers\n• Double indirect: Points to block of indirect blocks\n• Triple indirect: For very large files\n• Small files use only direct pointers (fast)\n• Large files use indirection (flexible)\n\n**DIRECTORY IMPLEMENTATION**\n• Linear list: Simple, O(n) search\n• Hash table: O(1) average lookup\n• B-tree: Balanced, O(log n), used in modern file systems\n\n**FREE SPACE MANAGEMENT**\n• Bitmap: 1 bit per block (0=free, 1=used)\n• Linked list: Chain of free blocks\n• Grouping: Blocks store lists of free block numbers",
                keyPoints: [
                  'Contiguous: Fast but fragmentation',
                  'Linked: No fragmentation, slow random access',
                  'Indexed: Fast random access via index block',
                  'Unix inode: Combined with indirect pointers'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAT 243 - Discrete Math ====================
  {
    id: 'mat243',
    title: 'Discrete Mathematical Structures',
    code: 'MAT 243',
    subject: 'math',
    description: 'Logic, sets, functions, relations, graphs, trees, counting, and mathematical reasoning',
    chapters: [
      {
        id: 'mat243-ch1',
        number: 1,
        title: 'Logic and Proofs',
        duration: '4hr',
        topics: [
          {
            id: 'mat243-ch1-t1',
            number: '1.1',
            title: 'Propositional Logic',
            lessons: [
              {
                id: 'mat243-ch1-t1-l1',
                title: 'Propositions and Logical Connectives',
                duration: '16 min',
                type: 'lesson',
                content: "**PROPOSITION**\nA declarative statement that is either TRUE or FALSE, not both.\n• \"It is raining\" - proposition\n• \"What time is it?\" - not a proposition (question)\n• \"x > 5\" - not a proposition (depends on x)\n\n**LOGICAL CONNECTIVES**\n\n**Negation (NOT): ¬p**\n• True when p is false, false when p is true\n• \"It is NOT raining\"\n\n**Conjunction (AND): p ∧ q**\n• True only when BOTH p and q are true\n• \"It is raining AND cold\"\n\n**Disjunction (OR): p ∨ q**\n• True when AT LEAST ONE is true\n• \"It is raining OR cold\"\n\n**Exclusive Or (XOR): p ⊕ q**\n• True when EXACTLY ONE is true\n• \"You can have soup OR salad\" (not both)\n\n**Implication (IF-THEN): p → q**\n• False ONLY when p is true and q is false\n• \"If it rains, then the ground is wet\"\n• Vacuously true when p is false!\n\n**Biconditional (IFF): p ↔ q**\n• True when p and q have SAME truth value\n• \"It rains if and only if there are clouds\"\n\n**TRUTH TABLE**\n```\np | q | p→q | p↔q | p∧q | p∨q\nT | T |  T  |  T  |  T  |  T\nT | F |  F  |  F  |  F  |  T\nF | T |  T  |  F  |  F  |  T\nF | F |  T  |  T  |  F  |  F\n```\n\n**IMPLICATION FORMS**\n• p → q: If p then q (original)\n• Converse: q → p\n• Inverse: ¬p → ¬q\n• Contrapositive: ¬q → ¬p (equivalent to original!)",
                keyPoints: [
                  'Proposition: Statement that is true or false',
                  'Implication p→q: False only when p=T, q=F',
                  'Contrapositive ¬q→¬p equivalent to p→q',
                  'Know truth tables for all connectives'
                ],
                tips: ['The implication is the trickiest. Remember: \"If pigs fly, I am the king\" is TRUE because pigs don\'t fly.'],
                visualExamples: [
                  {
                    title: 'Logical Connectives',
                    mainFormula: 'p → q ≡ ¬p ∨ q',
                    formulaBoxes: [
                      { formula: '¬p', description: 'NOT: Flips truth value', highlight: false },
                      { formula: 'p ∧ q', description: 'AND: Both true', highlight: false },
                      { formula: 'p ∨ q', description: 'OR: At least one true', highlight: false },
                      { formula: 'p → q', description: 'IMPLIES: False only if T→F', highlight: true }
                    ],
                    explanation: 'An implication can be rewritten as ¬p ∨ q. This is useful for simplification.'
                  }
                ],
                flashcards: [
                  { id: 'mat243-fc1', front: 'When is p → q FALSE?', back: 'Only when p is TRUE and q is FALSE. A true statement cannot imply a false conclusion. If p is false, the implication is vacuously true.', hint: 'T → F is the only false case' },
                  { id: 'mat243-fc2', front: 'What is the contrapositive of p → q?', back: '¬q → ¬p. The contrapositive is logically equivalent to the original implication. If \"rain implies wet ground\" then \"no wet ground implies no rain.\"', hint: 'Negate and swap' },
                  { id: 'mat243-fc3', front: 'What is a tautology?', back: 'A compound proposition that is always TRUE regardless of the truth values of its components. Example: p ∨ ¬p (law of excluded middle).', hint: 'Always true' }
                ]
              },
              {
                id: 'mat243-ch1-t1-l2',
                title: 'Logical Equivalences',
                duration: '14 min',
                type: 'lesson',
                content: "Two propositions are logically equivalent (≡) if they have the same truth table.\n\n**IMPORTANT EQUIVALENCES**\n\n**Identity Laws**\np ∧ T ≡ p\np ∨ F ≡ p\n\n**Domination Laws**\np ∨ T ≡ T\np ∧ F ≡ F\n\n**Idempotent Laws**\np ∨ p ≡ p\np ∧ p ≡ p\n\n**Double Negation**\n¬(¬p) ≡ p\n\n**Commutative Laws**\np ∨ q ≡ q ∨ p\np ∧ q ≡ q ∧ p\n\n**Associative Laws**\n(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)\n(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)\n\n**Distributive Laws**\np ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)\np ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)\n\n**De Morgan's Laws** (VERY IMPORTANT!)\n¬(p ∧ q) ≡ ¬p ∨ ¬q\n¬(p ∨ q) ≡ ¬p ∧ ¬q\n\n**Implication Equivalences**\np → q ≡ ¬p ∨ q\np → q ≡ ¬q → ¬p (contrapositive)\n\n**Biconditional**\np ↔ q ≡ (p → q) ∧ (q → p)\n\n**EXAMPLE: Simplify ¬(p → q)**\n¬(p → q) ≡ ¬(¬p ∨ q)     [implication equivalence]\n         ≡ ¬(¬p) ∧ ¬q   [De Morgan's]\n         ≡ p ∧ ¬q        [double negation]\n\nSo ¬(p → q) means \"p is true and q is false\"",
                keyPoints: [
                  'De Morgan: ¬(p∧q) ≡ ¬p∨¬q, ¬(p∨q) ≡ ¬p∧¬q',
                  'Implication: p→q ≡ ¬p∨q',
                  'Use equivalences to simplify expressions',
                  'Contrapositive equivalent to original'
                ]
              }
            ]
          },
          {
            id: 'mat243-ch1-t2',
            number: '1.2',
            title: 'Proof Techniques',
            lessons: [
              {
                id: 'mat243-ch1-t2-l1',
                title: 'Direct and Indirect Proofs',
                duration: '18 min',
                type: 'lesson',
                content: "**DIRECT PROOF**\nTo prove p → q: Assume p is true, show q must follow.\n\nExample: If n is odd, then n² is odd.\nProof: Assume n is odd.\nThen n = 2k + 1 for some integer k.\nn² = (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1\nThis is 2m + 1 for m = 2k² + 2k, so n² is odd. □\n\n**PROOF BY CONTRAPOSITION**\nTo prove p → q, prove ¬q → ¬p (they're equivalent).\n\nExample: If n² is even, then n is even.\nProof by contrapositive: If n is odd, then n² is odd.\n(We proved this above!) □\n\n**PROOF BY CONTRADICTION**\nTo prove p, assume ¬p and derive a contradiction.\n\nExample: Prove √2 is irrational.\nProof: Assume √2 is rational. Then √2 = a/b in lowest terms.\n2 = a²/b², so a² = 2b².\nThus a² is even, so a is even. Let a = 2k.\n(2k)² = 2b², so 4k² = 2b², so b² = 2k².\nThus b² is even, so b is even.\nBut a and b both even contradicts \"lowest terms.\" □\n\n**PROOF BY CASES**\nDivide into exhaustive cases, prove each.\n\nExample: |xy| = |x||y| for all real x, y.\nCase 1: x ≥ 0, y ≥ 0: |xy| = xy = |x||y| ✓\nCase 2: x ≥ 0, y < 0: |xy| = -xy = x(-y) = |x||y| ✓\nCase 3: x < 0, y ≥ 0: |xy| = -xy = (-x)y = |x||y| ✓\nCase 4: x < 0, y < 0: |xy| = xy = (-x)(-y) = |x||y| ✓ □\n\n**EXISTENCE PROOFS**\n• Constructive: Give specific example\n• Non-constructive: Show it must exist without giving it",
                keyPoints: [
                  'Direct: Assume p, derive q',
                  'Contrapositive: Prove ¬q → ¬p instead',
                  'Contradiction: Assume ¬p, derive contradiction',
                  'Cases: Cover all possibilities'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat243-ch2',
        number: 2,
        title: 'Sets and Functions',
        duration: '3hr',
        topics: [
          {
            id: 'mat243-ch2-t1',
            number: '2.1',
            title: 'Set Theory',
            lessons: [
              {
                id: 'mat243-ch2-t1-l1',
                title: 'Set Operations and Properties',
                duration: '16 min',
                type: 'lesson',
                content: "**SET NOTATION**\n• {1, 2, 3}: Roster notation\n• {x | x > 0}: Set builder notation\n• x ∈ A: x is an element of A\n• A ⊆ B: A is a subset of B (A ⊂ B for proper subset)\n• ∅ or {}: Empty set\n• |A|: Cardinality (size) of A\n\n**SET OPERATIONS**\n• Union: A ∪ B = {x | x ∈ A or x ∈ B}\n• Intersection: A ∩ B = {x | x ∈ A and x ∈ B}\n• Difference: A - B = {x | x ∈ A and x ∉ B}\n• Complement: Ā = {x | x ∉ A} (relative to universal set U)\n• Symmetric Difference: A ⊕ B = (A - B) ∪ (B - A)\n\n**SET IDENTITIES** (Parallel logic equivalences)\n• A ∪ ∅ = A, A ∩ U = A (Identity)\n• A ∪ U = U, A ∩ ∅ = ∅ (Domination)\n• A ∪ A = A, A ∩ A = A (Idempotent)\n• Ā̄ = A (Complement)\n• A ∪ B = B ∪ A, A ∩ B = B ∩ A (Commutative)\n• (A ∪ B) ∪ C = A ∪ (B ∪ C) (Associative)\n• A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) (Distributive)\n\n**DE MORGAN'S LAWS FOR SETS**\n(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ\n(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ\n\n**POWER SET**\nP(A) = set of all subsets of A\nIf |A| = n, then |P(A)| = 2ⁿ\nP({1,2}) = {∅, {1}, {2}, {1,2}}\n\n**CARTESIAN PRODUCT**\nA × B = {(a,b) | a ∈ A and b ∈ B}\n|A × B| = |A| · |B|",
                keyPoints: [
                  'Union ∪ = OR; Intersection ∩ = AND',
                  'De Morgan: (A∪B)ᶜ = Aᶜ∩Bᶜ',
                  '|P(A)| = 2^|A| (power set size)',
                  '|A×B| = |A|·|B| (Cartesian product)'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat243-ch3',
        number: 3,
        title: 'Counting and Probability',
        duration: '4hr',
        topics: [
          {
            id: 'mat243-ch3-t1',
            number: '3.1',
            title: 'Counting Principles',
            lessons: [
              {
                id: 'mat243-ch3-t1-l1',
                title: 'Permutations and Combinations',
                duration: '18 min',
                type: 'lesson',
                content: "**PRODUCT RULE**\nIf task 1 has n₁ ways and task 2 has n₂ ways, then both together have n₁ × n₂ ways.\n\n**SUM RULE**\nIf task 1 has n₁ ways OR task 2 has n₂ ways (mutually exclusive), total is n₁ + n₂ ways.\n\n**PERMUTATIONS** (Order Matters)\nArrangement of objects where order matters.\n\nn objects taken r at a time:\nP(n,r) = n!/(n-r)!\n\nAll n objects: P(n,n) = n!\n\nWith repetition: n^r (each position has n choices)\n\n**COMBINATIONS** (Order Doesn't Matter)\nSelection of objects where order doesn't matter.\n\nn objects taken r at a time:\nC(n,r) = (n choose r) = n!/[r!(n-r)!]\n\nRecurrence: C(n,r) = C(n-1,r-1) + C(n-1,r)\n\n**EXAMPLES**\nQ: How many ways to arrange letters ABCDE?\nA: 5! = 120 (permutation of all 5)\n\nQ: How many 3-letter arrangements from ABCDE?\nA: P(5,3) = 5×4×3 = 60\n\nQ: How many ways to choose a committee of 3 from 5 people?\nA: C(5,3) = 5!/(3!2!) = 10\n\n**WITH REPETITION**\n• Strings of length r from n symbols: n^r\n• Multisets: C(n+r-1, r) = (n+r-1 choose r)\n\n**MULTINOMIAL COEFFICIENT**\nArranging n objects with n₁ of type 1, n₂ of type 2, etc:\nn!/(n₁!n₂!...nₖ!)\n\nExample: Arrangements of MISSISSIPPI\n11!/(1!4!4!2!) = 34650\n(1 M, 4 I's, 4 S's, 2 P's)",
                keyPoints: [
                  'Permutation: Order matters, P(n,r) = n!/(n-r)!',
                  'Combination: Order doesn\'t matter, C(n,r) = n!/[r!(n-r)!]',
                  'With repetition: n^r for permutations',
                  'Multinomial for repeated elements'
                ],
                visualExamples: [
                  {
                    title: 'Permutation vs Combination',
                    mainFormula: 'Order matters?',
                    formulaBoxes: [
                      { formula: 'P(n,r) = n!/(n-r)!', description: 'Order MATTERS (arrangements)', highlight: true },
                      { formula: 'C(n,r) = n!/[r!(n-r)!]', description: 'Order DOESN\'T matter (selections)', highlight: true },
                      { formula: 'P(n,r) = r! × C(n,r)', description: 'Permutation = Combination × arrangements', highlight: false }
                    ],
                    explanation: 'For the same n and r, there are always more permutations because order matters.'
                  }
                ]
              },
              {
                id: 'mat243-ch3-t1-l2',
                title: 'Pigeonhole Principle',
                duration: '12 min',
                type: 'lesson',
                content: "**BASIC PIGEONHOLE PRINCIPLE**\nIf n items are placed into m containers and n > m, then at least one container has more than one item.\n\n**GENERALIZED PIGEONHOLE**\nIf n items placed into m containers, at least one container has ⌈n/m⌉ items.\n\n**EXAMPLES**\n\nQ: In any group of 13 people, at least 2 have birthday in same month.\nA: 13 people, 12 months. By pigeonhole, at least ⌈13/12⌉ = 2 share a month. ✓\n\nQ: How many people needed to guarantee 3 have same birthday month?\nA: Need ⌈n/12⌉ ≥ 3, so n ≥ 25. (With 24, could have 2 each; 25 forces 3 somewhere.)\n\nQ: In any set of 5 integers, some two have the same remainder when divided by 4.\nA: Remainders are 0, 1, 2, 3 (4 possibilities). 5 integers into 4 boxes → pigeonhole applies. ✓\n\n**ADVANCED APPLICATIONS**\n\nQ: Prove: Among any n+1 integers from {1, 2, ..., 2n}, two must be consecutive.\nA: Pair up: {1,2}, {3,4}, ..., {2n-1, 2n}. That's n pairs. With n+1 choices from 2n numbers, by pigeonhole, two must be from the same pair → consecutive. ✓\n\nQ: Prove: Any subset of {1, ..., 2n} with n+1 elements contains two where one divides the other.\nA: Write each number as 2^a × b where b is odd. Odd parts are 1, 3, 5, ..., 2n-1 (n possibilities). With n+1 numbers and n odd parts, two share the same odd part, so one divides the other. ✓",
                keyPoints: [
                  'n items in m boxes, n > m → some box has ≥2 items',
                  'Generalized: At least one box has ⌈n/m⌉ items',
                  'Key: Identify \"items\" and \"boxes\"',
                  'Often used in existence proofs'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat243-ch4',
        number: 4,
        title: 'Graph Theory',
        duration: '4hr',
        topics: [
          {
            id: 'mat243-ch4-t1',
            number: '4.1',
            title: 'Graph Basics',
            lessons: [
              {
                id: 'mat243-ch4-t1-l1',
                title: 'Graph Terminology and Types',
                duration: '16 min',
                type: 'lesson',
                content: "**GRAPH DEFINITIONS**\nG = (V, E): V = set of vertices, E = set of edges\n\n**TYPES OF GRAPHS**\n• Simple graph: No loops, no multi-edges\n• Multigraph: Multiple edges allowed\n• Pseudograph: Loops and multi-edges allowed\n• Directed graph (digraph): Edges have direction\n\n**TERMINOLOGY**\n• Adjacent: Vertices connected by an edge\n• Degree: Number of edges incident to a vertex\n  - deg(v) for undirected\n  - in-degree, out-degree for directed\n• Path: Sequence of vertices connected by edges\n• Cycle: Path that starts and ends at same vertex\n• Connected: Path exists between any two vertices\n• Complete graph Kₙ: Every pair of vertices connected\n\n**HANDSHAKING THEOREM**\nSum of all degrees = 2 × number of edges\n∑deg(v) = 2|E|\n\nCorollary: Number of odd-degree vertices is even.\n\n**SPECIAL GRAPHS**\n• Complete graph Kₙ: n(n-1)/2 edges\n• Complete bipartite Kₘ,ₙ: m×n edges, vertices split into 2 groups\n• Cycle Cₙ: n vertices in a cycle\n• Wheel Wₙ: Cycle Cₙ + hub vertex connected to all\n• Hypercube Qₙ: 2ⁿ vertices, edges connect vertices differing in 1 bit\n\n**BIPARTITE GRAPHS**\nVertices can be split into two sets with edges only between sets.\nA graph is bipartite iff it has no odd-length cycles.\n\n**PLANAR GRAPHS**\nCan be drawn without edge crossings.\nEuler's formula: V - E + F = 2 (for connected planar graphs)\nF = number of faces (including outer infinite face)",
                keyPoints: [
                  '∑deg(v) = 2|E| (handshaking)',
                  'Complete Kₙ has n(n-1)/2 edges',
                  'Bipartite iff no odd cycles',
                  'Planar: V - E + F = 2 (Euler)'
                ],
                visualExamples: [
                  {
                    title: 'Handshaking Theorem',
                    mainFormula: '∑ deg(v) = 2|E|',
                    formulaBoxes: [
                      { formula: 'Each edge contributes 2 to sum', description: 'Connects two vertices', highlight: true },
                      { formula: '# odd-degree vertices is even', description: 'Corollary', highlight: false },
                      { formula: 'Kₙ edges = n(n-1)/2', description: 'Complete graph', highlight: false }
                    ],
                    explanation: 'Count edge endpoints: each edge has 2, so sum of degrees is twice the edge count.'
                  }
                ]
              },
              {
                id: 'mat243-ch4-t1-l2',
                title: 'Euler and Hamiltonian Paths',
                duration: '14 min',
                type: 'lesson',
                content: "**EULER PATH/CIRCUIT**\nEuler path: Visits every EDGE exactly once\nEuler circuit: Euler path that returns to start\n\n**EXISTENCE CONDITIONS**\n• Euler circuit exists iff graph is connected and every vertex has even degree.\n• Euler path (not circuit) exists iff graph is connected and has exactly 2 odd-degree vertices (path starts at one, ends at other).\n\nExample: Königsberg bridges problem - no Euler path because 4 vertices all have odd degree.\n\n**HAMILTONIAN PATH/CYCLE**\nHamiltonian path: Visits every VERTEX exactly once\nHamiltonian cycle: Returns to start\n\n**IMPORTANT: No simple condition!**\nDetermining Hamiltonicity is NP-complete.\n\n**SUFFICIENT CONDITIONS (Not Necessary)**\n• Ore's Theorem: If n ≥ 3 and for every pair of non-adjacent vertices u, v: deg(u) + deg(v) ≥ n, then Hamiltonian cycle exists.\n• Dirac's Theorem: If n ≥ 3 and every vertex has degree ≥ n/2, then Hamiltonian cycle exists.\n\n**COMPARISON**\n```\nEuler: Every EDGE once\nHamiltonian: Every VERTEX once\n\nEuler: Easy to check (degree conditions)\nHamiltonian: Hard to check (NP-complete)\n```\n\n**APPLICATIONS**\n• Euler: Optimal routing (mail delivery, snow plowing)\n• Hamiltonian: Traveling salesperson, circuit board drilling",
                keyPoints: [
                  'Euler: Every edge once; check vertex degrees',
                  'Euler circuit: All even degrees',
                  'Hamiltonian: Every vertex once; no easy test',
                  'TSP is finding minimum-weight Hamiltonian cycle'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAT 267 - Calculus III ====================
  {
    id: 'mat267',
    title: 'Calculus for Engineers III',
    code: 'MAT 267',
    subject: 'math',
    description: 'Multivariable calculus: vectors, partial derivatives, multiple integrals, vector calculus',
    chapters: [
      {
        id: 'mat267-ch1',
        number: 1,
        title: 'Vectors and Geometry',
        duration: '4hr',
        topics: [
          {
            id: 'mat267-ch1-t1',
            number: '1.1',
            title: 'Vectors in Space',
            lessons: [
              {
                id: 'mat267-ch1-t1-l1',
                title: 'Vector Operations',
                duration: '16 min',
                type: 'lesson',
                content: "**VECTORS IN 3D**\nA vector v = ⟨a, b, c⟩ has magnitude |v| = √(a² + b² + c²)\n\n**OPERATIONS**\n• Addition: ⟨a,b,c⟩ + ⟨d,e,f⟩ = ⟨a+d, b+e, c+f⟩\n• Scalar multiplication: k⟨a,b,c⟩ = ⟨ka, kb, kc⟩\n• Unit vector: v̂ = v/|v|\n\n**DOT PRODUCT**\nu · v = u₁v₁ + u₂v₂ + u₃v₃ = |u||v|cos θ\n\nProperties:\n• u · v = 0 iff u ⊥ v (orthogonal)\n• u · u = |u|²\n• Commutative: u · v = v · u\n• Distributive: u · (v + w) = u · v + u · w\n\n**PROJECTION**\nProjection of u onto v:\nproj_v(u) = (u · v / |v|²) v\n\nScalar component: comp_v(u) = u · v / |v|\n\n**CROSS PRODUCT**\nu × v = |i  j  k |\n        |u₁ u₂ u₃|\n        |v₁ v₂ v₃|\n\n= ⟨u₂v₃ - u₃v₂, u₃v₁ - u₁v₃, u₁v₂ - u₂v₁⟩\n\nProperties:\n• u × v is perpendicular to both u and v\n• |u × v| = |u||v|sin θ = area of parallelogram\n• u × v = -v × u (anti-commutative)\n• u × u = 0\n• NOT associative!\n\n**TRIPLE PRODUCTS**\n• Scalar triple: u · (v × w) = volume of parallelepiped\n• Coplanar iff u · (v × w) = 0",
                keyPoints: [
                  'Dot product: u·v = |u||v|cosθ, tests orthogonality',
                  'Cross product: u×v perpendicular to both, |u×v| = area',
                  'Projection: proj_v(u) = (u·v/|v|²)v',
                  'Triple product = volume'
                ],
                video: {
                  url: 'https://www.youtube.com/watch?v=eu6i7WJeinw',
                  embedType: 'youtube',
                  description: 'Dot and Cross Products'
                },
                visualExamples: [
                  {
                    title: 'Dot vs Cross Product',
                    mainFormula: 'Dot → Scalar | Cross → Vector',
                    formulaBoxes: [
                      { formula: 'u · v = |u||v|cos θ', description: 'Scalar result, measures alignment', highlight: true },
                      { formula: 'u × v', description: 'Vector perpendicular to both', highlight: true },
                      { formula: '|u × v| = |u||v|sin θ', description: 'Magnitude = parallelogram area', highlight: false }
                    ],
                    explanation: 'Dot product tells you about alignment; cross product gives a perpendicular direction.'
                  }
                ],
                flashcards: [
                  { id: 'mat267-fc1', front: 'When is u · v = 0?', back: 'When vectors u and v are orthogonal (perpendicular). The dot product measures how much the vectors point in the same direction; perpendicular vectors have no component in common.', hint: 'cos(90°) = 0' },
                  { id: 'mat267-fc2', front: 'What is the geometric meaning of |u × v|?', back: 'The area of the parallelogram formed by vectors u and v. |u × v| = |u||v|sin θ, which is base × height of the parallelogram.', hint: 'Think area' },
                  { id: 'mat267-fc3', front: 'How do you find the projection of u onto v?', back: 'proj_v(u) = (u · v / |v|²) v. First find the scalar component (u·v/|v|), then multiply by the unit vector in direction of v.', hint: 'Dot product over magnitude squared, times v' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat267-ch2',
        number: 2,
        title: 'Partial Derivatives',
        duration: '5hr',
        topics: [
          {
            id: 'mat267-ch2-t1',
            number: '2.1',
            title: 'Multivariable Functions',
            lessons: [
              {
                id: 'mat267-ch2-t1-l1',
                title: 'Partial Derivatives and Gradient',
                duration: '18 min',
                type: 'lesson',
                content: "**PARTIAL DERIVATIVES**\nFor f(x, y), partial derivatives are:\n• ∂f/∂x = fₓ: Derivative treating y as constant\n• ∂f/∂y = fᵧ: Derivative treating x as constant\n\nExample: f(x,y) = x²y + sin(xy)\n• fₓ = 2xy + y·cos(xy)\n• fᵧ = x² + x·cos(xy)\n\n**HIGHER ORDER PARTIALS**\nfₓₓ = ∂²f/∂x²\nfᵧᵧ = ∂²f/∂y²\nfₓᵧ = ∂²f/∂y∂x\n\nClairaut's Theorem: If fₓᵧ and fᵧₓ are continuous, then fₓᵧ = fᵧₓ\n\n**GRADIENT**\n∇f = ⟨∂f/∂x, ∂f/∂y, ∂f/∂z⟩\n\nProperties:\n• Points in direction of steepest increase\n• |∇f| = rate of maximum increase\n• ∇f ⊥ level curves/surfaces\n\n**DIRECTIONAL DERIVATIVE**\nRate of change in direction of unit vector u:\nD_u f = ∇f · u = |∇f| cos θ\n\nMaximum when u points in direction of ∇f.\n\n**TANGENT PLANE**\nFor z = f(x,y) at point (a, b, f(a,b)):\nz - f(a,b) = fₓ(a,b)(x-a) + fᵧ(a,b)(y-b)\n\nFor surface F(x,y,z) = 0:\n∇F · ⟨x-a, y-b, z-c⟩ = 0\n\n**CHAIN RULE**\nIf z = f(x,y) and x = x(t), y = y(t):\ndz/dt = (∂f/∂x)(dx/dt) + (∂f/∂y)(dy/dt)\n\nGeneral: dz/dt = ∇f · r'(t)",
                keyPoints: [
                  'Partial: Hold other variables constant',
                  'Gradient: Points toward max increase',
                  'Directional derivative: D_u f = ∇f · u',
                  'Tangent plane: z - z₀ = fₓ(x-x₀) + fᵧ(y-y₀)'
                ],
                visualExamples: [
                  {
                    title: 'Gradient Properties',
                    mainFormula: '∇f = ⟨fₓ, fᵧ, fᵤ⟩',
                    formulaBoxes: [
                      { formula: '∇f points toward steepest ascent', description: 'Direction of max increase', highlight: true },
                      { formula: '|∇f| = max rate of change', description: 'Magnitude of gradient', highlight: true },
                      { formula: '∇f ⊥ level curves', description: 'Perpendicular to contours', highlight: false }
                    ],
                    explanation: 'The gradient encodes both direction and rate of fastest increase.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat267-ch3',
        number: 3,
        title: 'Multiple Integrals',
        duration: '5hr',
        topics: [
          {
            id: 'mat267-ch3-t1',
            number: '3.1',
            title: 'Double and Triple Integrals',
            lessons: [
              {
                id: 'mat267-ch3-t1-l1',
                title: 'Setting Up Multiple Integrals',
                duration: '20 min',
                type: 'lesson',
                content: "**DOUBLE INTEGRALS**\n∬_R f(x,y) dA = Volume under surface over region R\n\n**ITERATED INTEGRALS**\nType I (integrate y first):\n∫_a^b ∫_{g₁(x)}^{g₂(x)} f(x,y) dy dx\n\nType II (integrate x first):\n∫_c^d ∫_{h₁(y)}^{h₂(y)} f(x,y) dx dy\n\n**POLAR COORDINATES**\nx = r cos θ, y = r sin θ\ndA = r dr dθ\n\n∬_R f(x,y) dA = ∬ f(r cos θ, r sin θ) r dr dθ\n\nUseful when:\n• Region is circular/sector\n• Integrand involves x² + y²\n\n**TRIPLE INTEGRALS**\n∭_E f(x,y,z) dV = Mass if f is density\n\nRectangular:\n∫∫∫ f(x,y,z) dz dy dx (integrate z first, etc.)\n\n**CYLINDRICAL COORDINATES**\nx = r cos θ, y = r sin θ, z = z\ndV = r dz dr dθ\n\nUseful for cylindrical symmetry.\n\n**SPHERICAL COORDINATES**\nx = ρ sin φ cos θ\ny = ρ sin φ sin θ\nz = ρ cos φ\ndV = ρ² sin φ dρ dφ dθ\n\nρ = distance from origin\nφ = angle from positive z-axis (0 to π)\nθ = angle in xy-plane (0 to 2π)\n\n**APPLICATIONS**\n• Volume: ∬ 1 dA (2D), ∭ 1 dV (3D)\n• Mass: ∬ ρ(x,y) dA\n• Center of mass: x̄ = (1/M)∬ x ρ dA\n• Moments of inertia",
                keyPoints: [
                  'Double: dA, integrate over 2D region',
                  'Polar: dA = r dr dθ, good for circles',
                  'Cylindrical: dV = r dz dr dθ',
                  'Spherical: dV = ρ² sin φ dρ dφ dθ'
                ],
                visualExamples: [
                  {
                    title: 'Coordinate System Choice',
                    mainFormula: 'Match symmetry to coordinates',
                    formulaBoxes: [
                      { formula: 'Rectangular', description: 'Boxes, no symmetry', highlight: false },
                      { formula: 'Cylindrical', description: 'Cylinders, z-axis symmetry', highlight: true },
                      { formula: 'Spherical', description: 'Spheres, origin symmetry', highlight: true }
                    ],
                    explanation: 'Choose coordinates that match the region\'s symmetry to simplify integrals.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat267-ch4',
        number: 4,
        title: 'Vector Calculus',
        duration: '5hr',
        topics: [
          {
            id: 'mat267-ch4-t1',
            number: '4.1',
            title: 'Line and Surface Integrals',
            lessons: [
              {
                id: 'mat267-ch4-t1-l1',
                title: 'Line Integrals and Green\'s Theorem',
                duration: '22 min',
                type: 'lesson',
                content: "**LINE INTEGRALS**\nIntegral along a curve C:\n\nScalar: ∫_C f ds = ∫_a^b f(r(t)) |r'(t)| dt\nVector: ∫_C F · dr = ∫_a^b F(r(t)) · r'(t) dt\n\n**WORK**\nWork done by force F along curve:\nW = ∫_C F · dr\n\n**CONSERVATIVE FIELDS**\nF is conservative if F = ∇f for some scalar potential f.\n\nEquivalent conditions:\n1. ∫_C F · dr is path-independent\n2. ∮_C F · dr = 0 for any closed curve\n3. ∂P/∂y = ∂Q/∂x (in 2D)\n\nFor conservative F = ∇f:\n∫_A^B F · dr = f(B) - f(A)\n\n**GREEN'S THEOREM**\nRelates line integral around closed curve to double integral over enclosed region.\n\n∮_C (P dx + Q dy) = ∬_D (∂Q/∂x - ∂P/∂y) dA\n\nApplications:\n• Area: A = ∮_C x dy = -∮_C y dx = ½∮_C (x dy - y dx)\n• If ∂Q/∂x = ∂P/∂y, then ∮_C F · dr = 0 (conservative)\n\n**DIVERGENCE AND CURL**\ndiv F = ∇ · F = ∂P/∂x + ∂Q/∂y + ∂R/∂z\n• Measures \"outflow\" at a point\n• Positive: source; Negative: sink\n\ncurl F = ∇ × F = |i  j  k |\n                 |∂/∂x ∂/∂y ∂/∂z|\n                 |P  Q  R |\n• Measures rotation/circulation\n• Conservative iff curl F = 0",
                keyPoints: [
                  'Line integral of F · dr = work',
                  'Conservative: F = ∇f, path-independent',
                  'Green: ∮(P dx + Q dy) = ∬(Qₓ - Pᵧ) dA',
                  'div F = ∇·F, curl F = ∇×F'
                ],
                visualExamples: [
                  {
                    title: 'Fundamental Theorems of Vector Calculus',
                    mainFormula: 'Boundary ↔ Interior',
                    formulaBoxes: [
                      { formula: 'Green\'s: ∮_C = ∬_D', description: '2D: Line integral = double integral', highlight: true },
                      { formula: 'Stokes\': ∮_C = ∬_S curl F', description: '3D: Line = surface of curl', highlight: false },
                      { formula: 'Divergence: ∬_S = ∭_E div F', description: 'Surface flux = volume of div', highlight: false }
                    ],
                    explanation: 'All relate integrals over boundaries to integrals over interiors.'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== PHY 241 - University Physics III ====================
  {
    id: 'phy241',
    title: 'University Physics III',
    code: 'PHY 241',
    subject: 'physics',
    description: 'Thermodynamics, waves, optics, and modern physics',
    chapters: [
      {
        id: 'phy241-ch1',
        number: 1,
        title: 'Thermodynamics',
        duration: '4hr',
        topics: [
          {
            id: 'phy241-ch1-t1',
            number: '1.1',
            title: 'Laws of Thermodynamics',
            lessons: [
              {
                id: 'phy241-ch1-t1-l1',
                title: 'First and Second Laws',
                duration: '18 min',
                type: 'lesson',
                content: "**FIRST LAW OF THERMODYNAMICS**\nEnergy conservation: ΔU = Q - W\n• U = internal energy\n• Q = heat added TO system (positive if in)\n• W = work done BY system (positive if out)\n\n**PROCESSES**\n• Isothermal (constant T): ΔU = 0, Q = W\n  W = nRT ln(V₂/V₁)\n• Isobaric (constant P): W = PΔV\n• Isochoric (constant V): W = 0, ΔU = Q\n• Adiabatic (no heat): Q = 0, ΔU = -W\n  PV^γ = constant, TV^(γ-1) = constant\n  γ = Cₚ/Cᵥ (1.4 for diatomic gases)\n\n**HEAT CAPACITIES**\nCᵥ = heat capacity at constant volume\nCₚ = heat capacity at constant pressure\nFor ideal gas: Cₚ - Cᵥ = R\n• Monatomic: Cᵥ = (3/2)R, γ = 5/3\n• Diatomic: Cᵥ = (5/2)R, γ = 7/5\n\n**SECOND LAW**\nHeat flows spontaneously from hot to cold, not reverse.\n\nKelvin-Planck: No cyclic process converts heat entirely to work.\nClausius: No cyclic process transfers heat from cold to hot without work.\n\n**ENTROPY**\nS = measure of disorder\nFor reversible process: dS = dQ/T\nFor irreversible: dS > dQ/T\nSecond law: ΔS_universe ≥ 0\n\n**HEAT ENGINES**\nEfficiency: e = W/Q_H = 1 - Q_C/Q_H\nCarnot efficiency (maximum): e_Carnot = 1 - T_C/T_H\n\n**REFRIGERATORS**\nCoefficient of performance: COP = Q_C/W\nCarnot COP: T_C/(T_H - T_C)",
                keyPoints: [
                  'First law: ΔU = Q - W (energy conservation)',
                  'Adiabatic: Q = 0, PVᵞ = constant',
                  'Carnot efficiency: 1 - T_C/T_H',
                  'Second law: ΔS_universe ≥ 0'
                ],
                video: {
                  url: 'https://www.youtube.com/watch?v=XGu5jlkV0E0',
                  embedType: 'youtube',
                  description: 'Thermodynamics Laws'
                },
                visualExamples: [
                  {
                    title: 'Thermodynamic Processes',
                    mainFormula: 'ΔU = Q - W',
                    formulaBoxes: [
                      { formula: 'Isothermal: ΔU = 0', description: 'All heat becomes work', highlight: true },
                      { formula: 'Adiabatic: Q = 0', description: 'No heat exchange', highlight: true },
                      { formula: 'Isochoric: W = 0', description: 'No volume change', highlight: false },
                      { formula: 'Isobaric: W = PΔV', description: 'Constant pressure', highlight: false }
                    ],
                    explanation: 'Each process type constrains one variable, simplifying the first law.'
                  }
                ],
                flashcards: [
                  { id: 'phy241-fc1', front: 'What is the Carnot efficiency?', back: 'e = 1 - T_C/T_H, where temperatures are in Kelvin. This is the maximum possible efficiency for any heat engine operating between temperatures T_H and T_C.', hint: 'Temperature ratio' },
                  { id: 'phy241-fc2', front: 'What happens in an adiabatic process?', back: 'No heat exchange (Q = 0). All work done changes the internal energy: ΔU = -W. The temperature changes as the gas expands/compresses.', hint: 'Q = 0' },
                  { id: 'phy241-fc3', front: 'State the second law in terms of entropy.', back: 'The total entropy of an isolated system can never decrease. For any spontaneous process, ΔS_universe ≥ 0. Entropy measures disorder.', hint: 'Entropy always increases or stays same' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy241-ch2',
        number: 2,
        title: 'Waves and Optics',
        duration: '5hr',
        topics: [
          {
            id: 'phy241-ch2-t1',
            number: '2.1',
            title: 'Wave Phenomena',
            lessons: [
              {
                id: 'phy241-ch2-t1-l1',
                title: 'Interference and Diffraction',
                duration: '20 min',
                type: 'lesson',
                content: "**WAVE EQUATIONS**\ny = A sin(kx - ωt + φ)\n• A = amplitude\n• k = 2π/λ (wave number)\n• ω = 2πf (angular frequency)\n• v = λf = ω/k\n\n**INTERFERENCE**\nWhen waves overlap, amplitudes add (superposition).\n\nConstructive: Waves in phase, reinforce\nPath difference = mλ (m = 0, 1, 2, ...)\n\nDestructive: Waves out of phase, cancel\nPath difference = (m + ½)λ\n\n**DOUBLE-SLIT INTERFERENCE (Young's)**\nd sin θ = mλ (bright fringes)\nd sin θ = (m + ½)λ (dark fringes)\n\n• d = slit separation\n• θ = angle from center\n• m = order (0, ±1, ±2, ...)\n\nOn screen at distance L:\ny_m = mλL/d (for small angles)\n\n**SINGLE-SLIT DIFFRACTION**\nDark fringes: a sin θ = mλ (m = ±1, ±2, ...)\n• a = slit width\n• Central maximum is twice as wide as others\n\n**DIFFRACTION GRATING**\nd sin θ = mλ (maxima)\n• Sharp, bright lines\n• Used in spectroscopy\n• Resolving power: R = mN (N = number of slits)\n\n**THIN FILM INTERFERENCE**\nPhase shift of π upon reflection from higher n medium.\n\nConstructive: 2t = (m + ½)λ/n (with one phase shift)\nDestructive: 2t = mλ/n (with one phase shift)\n\n(Swap if both or no phase shifts)",
                keyPoints: [
                  'Double-slit: d sin θ = mλ for bright',
                  'Single-slit: a sin θ = mλ for dark',
                  'Constructive: path difference = mλ',
                  'Thin film: account for phase shifts on reflection'
                ],
                visualExamples: [
                  {
                    title: 'Double-Slit Interference',
                    mainFormula: 'd sin θ = mλ (bright)',
                    formulaBoxes: [
                      { formula: 'm = 0, 1, 2, ...', description: 'Order of maximum', highlight: false },
                      { formula: 'y_m = mλL/d', description: 'Position on screen', highlight: true },
                      { formula: 'Δy = λL/d', description: 'Spacing between fringes', highlight: false }
                    ],
                    explanation: 'Bright fringes where path difference is a whole number of wavelengths.'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
