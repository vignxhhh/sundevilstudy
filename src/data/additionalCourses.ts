import { Course } from '@/types/course';

// Additional courses for CSE, MAT, and other subjects
export const additionalCourses: Course[] = [
  // ==================== CSE 205 - Object-Oriented Programming ====================
  {
    id: 'cse205',
    title: 'Object-Oriented Programming and Data Structures',
    code: 'CSE 205',
    subject: 'cse',
    description: 'Object-oriented programming, data structures including lists, stacks, queues, trees, and introduction to algorithms',
    chapters: [
      {
        id: 'cse205-ch1',
        number: 1,
        title: 'Object-Oriented Programming Fundamentals',
        duration: '5hr',
        topics: [
          {
            id: 'cse205-ch1-t1',
            number: '1.1',
            title: 'Classes and Objects',
            lessons: [
              {
                id: 'cse205-ch1-t1-l1',
                title: 'Introduction to OOP',
                duration: '18 min',
                type: 'lesson',
                content: "Object-Oriented Programming (OOP) is a paradigm that organizes code around objects rather than functions. Think of objects as real-world entities with properties (data) and behaviors (methods).\n\nA class is a blueprint for creating objects. It defines what properties and methods objects of that type will have. For example, a 'Car' class might have properties like 'color', 'make', 'model', and methods like 'start()', 'drive()', 'stop()'.\n\nThe four pillars of OOP are:\n\n1. Encapsulation: Bundling data and methods together, hiding internal details. Use private fields and public getters/setters.\n\n2. Abstraction: Showing only essential features, hiding complexity. Users don't need to know HOW it works, just WHAT it does.\n\n3. Inheritance: Creating new classes based on existing ones. A 'SportsCar' class can inherit from 'Car' and add its own features.\n\n4. Polymorphism: Objects of different classes can be treated as objects of a common superclass. A method can work with Car, SportsCar, or Truck through their common interface.\n\nWhy use OOP? It promotes code reuse, makes maintenance easier, models real-world problems naturally, and supports modular design. Large systems become manageable when broken into objects that interact with each other.",
                keyPoints: [
                  'Classes are blueprints; objects are instances',
                  'Four pillars: Encapsulation, Abstraction, Inheritance, Polymorphism',
                  'OOP promotes reuse and maintainability'
                ],
                tips: ['Think of classes as cookie cutters and objects as the cookies. One cutter (class) can make many cookies (objects).'],
                video: {
                  url: 'https://www.youtube.com/watch?v=pTB0EiLXUC8',
                  embedType: 'youtube',
                  description: 'Object-Oriented Programming Explained'
                },
                visualExamples: [
                  {
                    title: 'OOP Concepts',
                    mainFormula: 'Class → Object → Methods',
                    formulaBoxes: [
                      { formula: 'class Car { }', description: 'Blueprint definition', highlight: true },
                      { formula: 'Car myCar = new Car();', description: 'Object instantiation', highlight: false },
                      { formula: 'myCar.drive();', description: 'Method invocation', highlight: false }
                    ],
                    annotations: [
                      { text: 'Objects are instances of classes with their own state', position: 'left', arrow: true }
                    ],
                    explanation: 'Classes define structure; objects are actual entities in memory with specific values.'
                  }
                ],
                flashcards: [
                  { id: 'fc1', front: 'What is encapsulation?', back: 'Bundling data and methods together while hiding internal implementation details using access modifiers (private, public, protected).', hint: 'Think of a capsule containing medicine' },
                  { id: 'fc2', front: 'What is the difference between a class and an object?', back: 'A class is a blueprint/template that defines properties and methods. An object is an instance of a class with actual values.', hint: 'Blueprint vs actual house' },
                  { id: 'fc3', front: 'What is polymorphism?', back: 'The ability of objects of different classes to respond to the same method call in different ways. "Many forms" - same interface, different implementations.', hint: 'Same method name, different behaviors' }
                ]
              },
              {
                id: 'cse205-ch1-t1-l2',
                title: 'Constructors and Access Modifiers',
                duration: '15 min',
                type: 'lesson',
                content: "Constructors are special methods that initialize objects when they're created. They have the same name as the class and no return type.\n\nDefault constructor: Takes no parameters, provides default values.\n```java\npublic Car() {\n    this.color = \"white\";\n    this.speed = 0;\n}\n```\n\nParameterized constructor: Takes arguments to set initial values.\n```java\npublic Car(String color, int speed) {\n    this.color = color;\n    this.speed = speed;\n}\n```\n\nConstructor overloading: Multiple constructors with different parameter lists.\n\nAccess Modifiers control visibility:\n- private: Only accessible within the same class. Use for internal data.\n- public: Accessible from anywhere. Use for methods others need to call.\n- protected: Accessible within package and by subclasses. Use for inheritance.\n- default (no modifier): Package-private, accessible within the same package.\n\nBest practice: Make fields private and provide public getter/setter methods. This is encapsulation in action. You can add validation in setters:\n```java\npublic void setSpeed(int speed) {\n    if (speed >= 0) {\n        this.speed = speed;\n    }\n}\n```",
                keyPoints: [
                  'Constructors initialize objects at creation time',
                  'private: class only; public: everywhere; protected: subclasses',
                  'Encapsulation: private fields + public getters/setters'
                ],
                visualExamples: [
                  {
                    title: 'Access Modifiers Visibility',
                    mainFormula: 'public > protected > default > private',
                    formulaBoxes: [
                      { formula: 'private', description: 'Same class only', highlight: false },
                      { formula: 'default', description: 'Same package', highlight: false },
                      { formula: 'protected', description: 'Same package + subclasses', highlight: false },
                      { formula: 'public', description: 'Everywhere', highlight: true }
                    ],
                    annotations: [
                      { text: 'Choose the most restrictive modifier that still allows needed access', position: 'left', arrow: true }
                    ],
                    explanation: 'Start with private and only increase visibility when necessary.'
                  }
                ]
              },
              {
                id: 'cse205-ch1-t1-l3',
                title: 'Inheritance and Method Overriding',
                duration: '16 min',
                type: 'lesson',
                content: "Inheritance lets a class inherit properties and methods from another class. The extending class is the subclass (child); the inherited class is the superclass (parent).\n\n```java\nclass Vehicle {\n    protected int speed;\n    public void move() { System.out.println(\"Moving...\"); }\n}\n\nclass Car extends Vehicle {\n    private int wheels = 4;\n    @Override\n    public void move() { System.out.println(\"Driving on \" + wheels + \" wheels\"); }\n}\n```\n\nThe 'extends' keyword establishes inheritance. Car inherits speed and move() from Vehicle.\n\nMethod Overriding: Subclass provides its own implementation of a method defined in the superclass. Use @Override annotation to ensure you're actually overriding.\n\nRules for overriding:\n- Same method signature (name and parameters)\n- Access modifier can be same or less restrictive\n- Return type must be same or a subtype (covariant return)\n\nThe 'super' keyword accesses superclass members:\n- super.method() calls parent's method\n- super() in constructor calls parent's constructor (must be first line)\n\n'this' vs 'super': 'this' refers to current object; 'super' refers to parent class.\n\nJava supports single inheritance only (one superclass), but a class can implement multiple interfaces.",
                keyPoints: [
                  'extends creates inheritance relationship',
                  '@Override indicates method overriding',
                  'super accesses parent class members'
                ],
                visualExamples: [
                  {
                    title: 'Inheritance Hierarchy',
                    mainFormula: 'Parent → Child (extends)',
                    formulaBoxes: [
                      { formula: 'class Animal { }', description: 'Superclass/Parent', highlight: false },
                      { formula: 'class Dog extends Animal { }', description: 'Subclass/Child', highlight: true },
                      { formula: 'Dog d = new Dog();', description: 'Dog IS-A Animal', highlight: false }
                    ],
                    annotations: [
                      { text: 'Subclass inherits all non-private members', position: 'left', arrow: true }
                    ],
                    explanation: 'Use inheritance for "is-a" relationships. A Dog IS-A Animal.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse205-ch1-t2',
            number: '1.2',
            title: 'Abstract Classes and Interfaces',
            lessons: [
              {
                id: 'cse205-ch1-t2-l1',
                title: 'Abstract Classes',
                duration: '14 min',
                type: 'lesson',
                content: "An abstract class cannot be instantiated - you can't create objects of it directly. It serves as a base class for other classes.\n\n```java\nabstract class Shape {\n    protected String color;\n    \n    // Regular method with implementation\n    public void setColor(String color) {\n        this.color = color;\n    }\n    \n    // Abstract method - no implementation\n    public abstract double getArea();\n}\n```\n\nAbstract methods have no body - subclasses MUST implement them. This enforces a contract: every Shape must have getArea().\n\n```java\nclass Circle extends Shape {\n    private double radius;\n    \n    @Override\n    public double getArea() {\n        return Math.PI * radius * radius;\n    }\n}\n```\n\nWhy use abstract classes?\n- Provide common functionality (regular methods)\n- Define a contract (abstract methods)\n- Prevent instantiation of incomplete classes\n- Share code among related classes\n\nAbstract class can have:\n- Abstract methods (no body)\n- Concrete methods (with body)\n- Instance variables\n- Constructors (called by subclasses via super())",
                keyPoints: [
                  'Abstract classes cannot be instantiated',
                  'Abstract methods must be implemented by subclasses',
                  'Can have both abstract and concrete methods'
                ]
              },
              {
                id: 'cse205-ch1-t2-l2',
                title: 'Interfaces',
                duration: '15 min',
                type: 'lesson',
                content: "An interface is a completely abstract contract. It defines WHAT a class must do, not HOW.\n\n```java\ninterface Drawable {\n    void draw();  // implicitly public abstract\n    int MAX_SIZE = 100;  // implicitly public static final\n}\n\ninterface Resizable {\n    void resize(double factor);\n}\n```\n\nA class implements interfaces:\n```java\nclass Circle implements Drawable, Resizable {\n    @Override\n    public void draw() { /* implementation */ }\n    \n    @Override\n    public void resize(double factor) { /* implementation */ }\n}\n```\n\nUnlike classes, you can implement MULTIPLE interfaces. This is Java's answer to multiple inheritance.\n\nInterface vs Abstract Class:\n- Interface: 100% abstract contract; multiple inheritance; no state (before Java 8)\n- Abstract class: partial implementation; single inheritance; can have state\n\nJava 8+ interfaces can have:\n- default methods (with implementation)\n- static methods\n\nWhen to use which?\n- Interface: Define capabilities (Drawable, Comparable, Runnable)\n- Abstract class: Share code among closely related classes\n\nProgram to interfaces, not implementations: Use interface types for variables when possible.",
                keyPoints: [
                  'Interface = pure contract, all methods abstract',
                  'A class can implement multiple interfaces',
                  'Use interfaces for capabilities; abstract classes for shared code'
                ],
                visualExamples: [
                  {
                    title: 'Interface vs Abstract Class',
                    mainFormula: 'implements interface | extends class',
                    formulaBoxes: [
                      { formula: 'interface', description: 'Multiple; no state; pure contract', highlight: true },
                      { formula: 'abstract class', description: 'Single; can have state; partial impl', highlight: true }
                    ],
                    annotations: [
                      { text: '"Can-do" relationship: use interface. "Is-a" relationship: use class.', position: 'left', arrow: true }
                    ],
                    explanation: 'A Dog IS-A Animal (extends). A Dog CAN-DO Tricks (implements).'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse205-ch2',
        number: 2,
        title: 'Data Structures',
        duration: '6hr',
        topics: [
          {
            id: 'cse205-ch2-t1',
            number: '2.1',
            title: 'Arrays and ArrayList',
            lessons: [
              {
                id: 'cse205-ch2-t1-l1',
                title: 'Dynamic Arrays with ArrayList',
                duration: '16 min',
                type: 'lesson',
                content: "Arrays have fixed size once created. ArrayList is a resizable array implementation from Java Collections.\n\n```java\nimport java.util.ArrayList;\n\nArrayList<String> names = new ArrayList<>();\nnames.add(\"Alice\");      // Add element\nnames.add(\"Bob\");\nnames.get(0);            // Access by index → \"Alice\"\nnames.set(1, \"Charlie\"); // Replace element\nnames.remove(0);         // Remove element\nnames.size();            // Get length\n```\n\nArrayList uses generics: ArrayList<Type> specifies what it holds. This provides type safety - the compiler catches type errors.\n\nHow it works internally:\n- Starts with initial capacity (default 10)\n- When full, creates larger array (1.5x size) and copies elements\n- This makes add() amortized O(1)\n\nTime complexities:\n- get(index): O(1) - direct access\n- add(element): O(1) amortized - just append\n- add(index, element): O(n) - shift elements right\n- remove(index): O(n) - shift elements left\n- contains(element): O(n) - linear search\n\nWhen to use ArrayList vs array?\n- Unknown size or frequently changing: ArrayList\n- Known fixed size, primitive types: array\n- Need to pass to legacy API: array",
                keyPoints: [
                  'ArrayList is a resizable array',
                  'get/add are O(1); insert/remove are O(n)',
                  'Use generics for type safety: ArrayList<Type>'
                ],
                visualExamples: [
                  {
                    title: 'ArrayList Operations',
                    mainFormula: 'ArrayList<T> Methods',
                    formulaBoxes: [
                      { formula: 'add(e)', description: 'O(1) amortized - append', highlight: true },
                      { formula: 'get(i)', description: 'O(1) - direct access', highlight: true },
                      { formula: 'remove(i)', description: 'O(n) - shift elements', highlight: false },
                      { formula: 'contains(e)', description: 'O(n) - linear search', highlight: false }
                    ],
                    explanation: 'ArrayList is great for random access and appending, but slow for insertions/deletions in the middle.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse205-ch2-t2',
            number: '2.2',
            title: 'Linked Lists',
            lessons: [
              {
                id: 'cse205-ch2-t2-l1',
                title: 'Singly and Doubly Linked Lists',
                duration: '18 min',
                type: 'lesson',
                content: "A linked list stores elements in nodes, where each node points to the next. Unlike arrays, elements are not contiguous in memory.\n\nSingly Linked List:\n```java\nclass Node {\n    int data;\n    Node next;\n}\n```\nEach node has data and a pointer to the next node. The last node points to null.\n\nDoubly Linked List:\n```java\nclass Node {\n    int data;\n    Node prev;\n    Node next;\n}\n```\nEach node has pointers to both previous and next. Allows traversal in both directions.\n\nOperations:\n- Insert at head: O(1) - just update head pointer\n- Insert at tail: O(n) singly / O(1) doubly with tail pointer\n- Delete node: O(1) if you have reference (O(n) to find it)\n- Access by index: O(n) - must traverse from head\n- Search: O(n) - linear traversal\n\nLinked List vs ArrayList:\n- LL: O(1) insert/delete (given position); O(n) access\n- AL: O(n) insert/delete; O(1) access\n\nUse linked list when you frequently insert/delete and rarely access by index. Use ArrayList for random access.\n\nJava's LinkedList class implements both List and Deque interfaces, allowing it to be used as a list, stack, or queue.",
                keyPoints: [
                  'Nodes connected by pointers, not contiguous',
                  'Insert/delete O(1) if position known; access O(n)',
                  'Doubly linked allows backward traversal'
                ],
                visualExamples: [
                  {
                    title: 'Linked List vs Array',
                    mainFormula: 'Nodes → Pointers → Dynamic Size',
                    formulaBoxes: [
                      { formula: 'Array', description: 'Contiguous memory, O(1) access', highlight: false },
                      { formula: 'Linked List', description: 'Node pointers, O(1) insert', highlight: true },
                      { formula: '[A|→]→[B|→]→[C|null]', description: 'Singly linked structure', highlight: false }
                    ],
                    explanation: 'Choose based on your dominant operation: random access → array; frequent inserts → linked list.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse205-ch2-t3',
            number: '2.3',
            title: 'Stacks and Queues',
            lessons: [
              {
                id: 'cse205-ch2-t3-l1',
                title: 'Stack: LIFO Data Structure',
                duration: '14 min',
                type: 'lesson',
                content: "A stack follows Last-In-First-Out (LIFO). Think of a stack of plates - you add and remove from the top.\n\nCore operations (all O(1)):\n- push(e): Add element to top\n- pop(): Remove and return top element\n- peek()/top(): View top element without removing\n- isEmpty(): Check if stack is empty\n\n```java\nStack<Integer> stack = new Stack<>();\nstack.push(1);\nstack.push(2);\nstack.push(3);\nstack.pop();   // Returns 3\nstack.peek();  // Returns 2 (doesn't remove)\n```\n\nApplications of stacks:\n1. Function call stack - each call pushes a frame, return pops it\n2. Undo operations - push each action, undo pops and reverses\n3. Expression evaluation - operands push, operators pop and compute\n4. Balanced parentheses - push open, pop for close\n5. Backtracking algorithms - DFS, maze solving\n\nImplementation options:\n- Array-based: Efficient, but fixed size or resize cost\n- Linked list: Dynamic, slight memory overhead per element\n\nIn Java, prefer Deque<E> as Stack class is legacy:\n```java\nDeque<Integer> stack = new ArrayDeque<>();\n```",
                keyPoints: [
                  'LIFO: Last In, First Out',
                  'push, pop, peek are all O(1)',
                  'Used for function calls, undo, parsing'
                ],
                flashcards: [
                  { id: 'stack-fc1', front: 'What does LIFO mean?', back: 'Last In, First Out. The most recently added element is the first to be removed.', hint: 'Think of a stack of plates' },
                  { id: 'stack-fc2', front: 'Name three applications of stacks', back: '1. Function call stack (recursion)\n2. Undo/redo operations\n3. Expression parsing/evaluation\n4. Balanced parentheses checking\n5. Backtracking algorithms', hint: 'Think about operations that need to "go back"' }
                ]
              },
              {
                id: 'cse205-ch2-t3-l2',
                title: 'Queue: FIFO Data Structure',
                duration: '14 min',
                type: 'lesson',
                content: "A queue follows First-In-First-Out (FIFO). Think of a line at a store - first person in line is served first.\n\nCore operations (all O(1)):\n- enqueue(e)/offer(e): Add element to rear\n- dequeue()/poll(): Remove and return front element\n- peek()/front(): View front element without removing\n- isEmpty(): Check if queue is empty\n\n```java\nQueue<String> queue = new LinkedList<>();\nqueue.offer(\"Alice\");  // Add to rear\nqueue.offer(\"Bob\");\nqueue.poll();          // Returns \"Alice\" (removes)\nqueue.peek();          // Returns \"Bob\" (doesn't remove)\n```\n\nApplications of queues:\n1. Task scheduling - processes wait in queue for CPU\n2. BFS traversal - visit nodes level by level\n3. Print queue - documents printed in order submitted\n4. Message queues - asynchronous communication\n5. Buffering - producer-consumer scenarios\n\nPriority Queue: Elements dequeued by priority, not FIFO.\n```java\nPriorityQueue<Integer> pq = new PriorityQueue<>();\n```\nImplemented as a heap. Useful for Dijkstra's algorithm, event simulation.\n\nDeque (Double-Ended Queue): Insert/remove from both ends. Can serve as stack or queue.",
                keyPoints: [
                  'FIFO: First In, First Out',
                  'enqueue (add rear), dequeue (remove front) are O(1)',
                  'Used for scheduling, BFS, buffering'
                ],
                visualExamples: [
                  {
                    title: 'Stack vs Queue',
                    mainFormula: 'LIFO vs FIFO',
                    formulaBoxes: [
                      { formula: 'Stack (LIFO)', description: 'Add/remove from same end (top)', highlight: true },
                      { formula: 'Queue (FIFO)', description: 'Add rear, remove front', highlight: true }
                    ],
                    annotations: [
                      { text: 'Stack: like plates. Queue: like a line.', position: 'left', arrow: true }
                    ],
                    explanation: 'Stack for backtracking/undo; Queue for scheduling/fairness.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse205-ch2-t4',
            number: '2.4',
            title: 'Trees and Binary Search Trees',
            lessons: [
              {
                id: 'cse205-ch2-t4-l1',
                title: 'Binary Trees and BST',
                duration: '18 min',
                type: 'lesson',
                content: "A tree is a hierarchical data structure with a root node and child nodes. A binary tree has at most 2 children per node.\n\nTerminology:\n- Root: Top node with no parent\n- Leaf: Node with no children\n- Height: Longest path from root to leaf\n- Depth: Distance from root to a node\n\nBinary Search Tree (BST) property:\n- Left subtree contains only nodes with keys less than parent\n- Right subtree contains only nodes with keys greater than parent\n- Both subtrees are also BSTs\n\n```java\nclass TreeNode {\n    int val;\n    TreeNode left, right;\n}\n```\n\nBST operations (average case O(log n), worst O(n)):\n- Search: Compare with root, go left if smaller, right if larger\n- Insert: Search for position, add as leaf\n- Delete: Three cases - leaf, one child, two children\n\nTree traversals:\n- In-order (L, Root, R): Gives sorted order for BST\n- Pre-order (Root, L, R): Copy tree, prefix expression\n- Post-order (L, R, Root): Delete tree, postfix expression\n- Level-order: BFS using queue\n\nBalanced BSTs (AVL, Red-Black) guarantee O(log n) by rebalancing after operations.",
                keyPoints: [
                  'BST: left < parent < right',
                  'Average O(log n) search, insert, delete',
                  'In-order traversal gives sorted sequence'
                ],
                visualExamples: [
                  {
                    title: 'BST Property',
                    mainFormula: 'left < node < right',
                    formulaBoxes: [
                      { formula: 'Search: O(log n) avg', description: 'Binary search principle', highlight: true },
                      { formula: 'Insert: O(log n) avg', description: 'Find position, add leaf', highlight: false },
                      { formula: 'Worst case: O(n)', description: 'Degenerate to linked list', highlight: false }
                    ],
                    annotations: [
                      { text: 'Balance is key - AVL/Red-Black trees guarantee O(log n)', position: 'left', arrow: true }
                    ],
                    explanation: 'BST enables efficient search by eliminating half the tree at each step.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse205-ch3',
        number: 3,
        title: 'Recursion and Algorithm Analysis',
        duration: '4hr',
        topics: [
          {
            id: 'cse205-ch3-t1',
            number: '3.1',
            title: 'Recursion',
            lessons: [
              {
                id: 'cse205-ch3-t1-l1',
                title: 'Understanding Recursion',
                duration: '16 min',
                type: 'lesson',
                content: "Recursion is when a method calls itself. Every recursive solution has:\n1. Base case: When to stop (prevents infinite recursion)\n2. Recursive case: The method calls itself with a simpler problem\n\nClassic example - Factorial:\n```java\nint factorial(int n) {\n    if (n <= 1) return 1;        // Base case\n    return n * factorial(n - 1);  // Recursive case\n}\n```\n\nHow it works:\nfactorial(4) → 4 * factorial(3)\n           → 4 * 3 * factorial(2)\n           → 4 * 3 * 2 * factorial(1)\n           → 4 * 3 * 2 * 1 = 24\n\nThe call stack stores each pending call. When base case is reached, results unwind back up.\n\nFibonacci (naive recursive):\n```java\nint fib(int n) {\n    if (n <= 1) return n;\n    return fib(n-1) + fib(n-2);\n}\n```\nThis is O(2^n) due to repeated calculations! Use memoization or iteration.\n\nWhen to use recursion:\n- Problem has recursive structure (trees, fractals)\n- Divide and conquer (merge sort, quick sort)\n- Backtracking (N-queens, sudoku)\n\nRecursion uses stack space - deep recursion can cause StackOverflowError. Tail recursion can be optimized (not in Java though).",
                keyPoints: [
                  'Base case + recursive case',
                  'Each call adds to the call stack',
                  'Watch for repeated work - use memoization'
                ],
                flashcards: [
                  { id: 'rec-fc1', front: 'What are the two essential parts of a recursive function?', back: '1. Base case - the condition that stops recursion\n2. Recursive case - the function calls itself with a smaller/simpler problem', hint: 'Without base case, infinite loop!' },
                  { id: 'rec-fc2', front: 'Why is naive recursive Fibonacci O(2^n)?', back: 'Each call makes two recursive calls, and the same subproblems are computed many times. For fib(5), fib(3) is computed twice, fib(2) three times, etc.', hint: 'Draw the call tree' }
                ]
              }
            ]
          },
          {
            id: 'cse205-ch3-t2',
            number: '3.2',
            title: 'Algorithm Analysis (Big-O)',
            lessons: [
              {
                id: 'cse205-ch3-t2-l1',
                title: 'Big-O Notation',
                duration: '18 min',
                type: 'lesson',
                content: "Big-O notation describes how an algorithm's runtime grows with input size. It's an upper bound on growth rate.\n\nCommon complexities (best to worst):\n- O(1): Constant - array access, hash lookup\n- O(log n): Logarithmic - binary search\n- O(n): Linear - single loop through data\n- O(n log n): Linearithmic - efficient sorts (merge, heap)\n- O(n²): Quadratic - nested loops, simple sorts\n- O(2^n): Exponential - recursive subsets\n- O(n!): Factorial - permutations\n\nRules for analysis:\n1. Drop constants: O(2n) = O(n)\n2. Drop lower terms: O(n² + n) = O(n²)\n3. Consider worst case (unless specified otherwise)\n\nExamples:\n```java\n// O(n)\nfor (int i = 0; i < n; i++) { ... }\n\n// O(n²)\nfor (int i = 0; i < n; i++)\n    for (int j = 0; j < n; j++) { ... }\n\n// O(log n)\nwhile (n > 0) { n = n / 2; }\n```\n\nSpace complexity: Memory used as function of input. Recursion uses O(depth) stack space.\n\nAmortized analysis: Average cost over many operations. ArrayList add is O(1) amortized even though resize is O(n).",
                keyPoints: [
                  'Big-O: upper bound on growth rate',
                  'Drop constants and lower-order terms',
                  'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n)'
                ],
                visualExamples: [
                  {
                    title: 'Big-O Complexity Scale',
                    mainFormula: 'O(1) → O(log n) → O(n) → O(n²) → O(2^n)',
                    formulaBoxes: [
                      { formula: 'O(1)', description: 'Constant - instant', highlight: true },
                      { formula: 'O(log n)', description: 'Logarithmic - very fast', highlight: true },
                      { formula: 'O(n)', description: 'Linear - reasonable', highlight: false },
                      { formula: 'O(n²)', description: 'Quadratic - gets slow', highlight: false },
                      { formula: 'O(2^n)', description: 'Exponential - unusable for large n', highlight: false }
                    ],
                    explanation: 'For n=1000: O(1)=1, O(log n)=10, O(n)=1000, O(n²)=1000000'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== CSE 240 - Programming Languages ====================
  {
    id: 'cse240',
    title: 'Introduction to Programming Languages',
    code: 'CSE 240',
    subject: 'cse',
    description: 'Comparative study of programming languages including procedural, object-oriented, functional, and logic paradigms',
    chapters: [
      {
        id: 'cse240-ch1',
        number: 1,
        title: 'Language Paradigms',
        duration: '4hr',
        topics: [
          {
            id: 'cse240-ch1-t1',
            number: '1.1',
            title: 'Imperative and Procedural Programming',
            lessons: [
              {
                id: 'cse240-ch1-t1-l1',
                title: 'C Programming Fundamentals',
                duration: '20 min',
                type: 'lesson',
                content: "C is the foundational imperative language. You give the computer explicit step-by-step instructions.\n\nKey C concepts:\n\nPointers - Variables that store memory addresses:\n```c\nint x = 10;\nint *p = &x;    // p points to x\n*p = 20;        // x is now 20\n```\n& gets address, * dereferences (follows pointer).\n\nArrays and pointer arithmetic:\n```c\nint arr[5] = {1, 2, 3, 4, 5};\nint *p = arr;       // p points to first element\np++;                // now points to second element\nprintf(\"%d\", *p);   // prints 2\n```\n\nDynamic memory allocation:\n```c\nint *arr = (int *)malloc(n * sizeof(int));\n// use arr...\nfree(arr);  // MUST free when done!\n```\nMemory leaks occur when you forget to free. Dangling pointers occur when you use freed memory.\n\nStructs group related data:\n```c\nstruct Point {\n    int x;\n    int y;\n};\nstruct Point p = {10, 20};\nprintf(\"%d\", p.x);  // 10\n```\n\nPass by value vs pass by reference:\n```c\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n```\nPass pointers to modify original values.",
                keyPoints: [
                  'Pointers store addresses; * dereferences, & takes address',
                  'malloc/free for dynamic memory - always free!',
                  'Pass pointers to modify arguments'
                ],
                visualExamples: [
                  {
                    title: 'Pointers in C',
                    mainFormula: 'int *p = &x; → *p accesses x',
                    formulaBoxes: [
                      { formula: '&x', description: 'Address of x', highlight: true },
                      { formula: '*p', description: 'Value at address p', highlight: true },
                      { formula: 'p++', description: 'Move to next memory location', highlight: false }
                    ],
                    annotations: [
                      { text: 'Pointers are powerful but dangerous - buffer overflows, memory leaks', position: 'left', arrow: true }
                    ],
                    explanation: 'Pointers give direct memory access. With great power comes great responsibility.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse240-ch1-t2',
            number: '1.2',
            title: 'Functional Programming',
            lessons: [
              {
                id: 'cse240-ch1-t2-l1',
                title: 'Functional Programming with Scheme/Lisp',
                duration: '18 min',
                type: 'lesson',
                content: "Functional programming treats computation as evaluation of mathematical functions. No side effects, no mutable state.\n\nScheme basics - everything is a list:\n```scheme\n(+ 1 2)           ; → 3 (prefix notation)\n(* 3 (+ 1 2))     ; → 9\n(define x 10)     ; bind x to 10\n```\n\nDefining functions:\n```scheme\n(define (square x)\n  (* x x))\n\n(square 5)  ; → 25\n```\n\nRecursion is fundamental (no loops!):\n```scheme\n(define (factorial n)\n  (if (<= n 1)\n      1\n      (* n (factorial (- n 1)))))\n```\n\nList operations:\n```scheme\n(car '(1 2 3))   ; → 1 (first element)\n(cdr '(1 2 3))   ; → (2 3) (rest of list)\n(cons 0 '(1 2))  ; → (0 1 2) (prepend)\n```\n\nHigher-order functions - functions that take/return functions:\n```scheme\n(map square '(1 2 3))    ; → (1 4 9)\n(filter even? '(1 2 3 4)) ; → (2 4)\n(reduce + 0 '(1 2 3))    ; → 6\n```\n\nLambda (anonymous functions):\n```scheme\n(lambda (x) (* x x))  ; anonymous square function\n```\n\nFP benefits: easier to reason about, naturally parallelizable, fewer bugs from shared state.",
                keyPoints: [
                  'No side effects, no mutable state',
                  'Recursion instead of loops',
                  'Higher-order functions: map, filter, reduce'
                ]
              }
            ]
          },
          {
            id: 'cse240-ch1-t3',
            number: '1.3',
            title: 'Logic Programming',
            lessons: [
              {
                id: 'cse240-ch1-t3-l1',
                title: 'Prolog Fundamentals',
                duration: '16 min',
                type: 'lesson',
                content: "Prolog is a logic programming language. You declare facts and rules; the system figures out the answers.\n\nFacts:\n```prolog\nparent(tom, mary).     % tom is parent of mary\nparent(tom, john).\nparent(mary, ann).\nmale(tom).\nfemale(mary).\n```\n\nRules (implications):\n```prolog\nfather(X, Y) :- parent(X, Y), male(X).\ngrandparent(X, Z) :- parent(X, Y), parent(Y, Z).\nsibling(X, Y) :- parent(Z, X), parent(Z, Y), X \\= Y.\n```\n\nQueries:\n```prolog\n?- parent(tom, mary).    % → true\n?- parent(tom, X).       % → X = mary; X = john\n?- grandparent(tom, X).  % → X = ann\n```\n\nHow Prolog works:\n1. Unification: Match terms by substituting variables\n2. Backtracking: If one path fails, try another\n\nLists in Prolog:\n```prolog\nfirst([H|_], H).        % H is first element\nrest([_|T], T).         % T is rest of list\nmember(X, [X|_]).       % X is first element, or...\nmember(X, [_|T]) :- member(X, T).  % X is in tail\n```\n\nProlog excels at:\n- Symbolic AI, expert systems\n- Natural language processing\n- Database queries\n- Solving constraint satisfaction problems",
                keyPoints: [
                  'Declarative: state WHAT, not HOW',
                  'Unification and backtracking',
                  'Facts + Rules → Queries'
                ],
                visualExamples: [
                  {
                    title: 'Programming Paradigms',
                    mainFormula: 'Imperative → OOP → Functional → Logic',
                    formulaBoxes: [
                      { formula: 'Imperative', description: 'Step-by-step instructions (C)', highlight: false },
                      { formula: 'OOP', description: 'Objects with state and behavior (Java)', highlight: false },
                      { formula: 'Functional', description: 'Pure functions, no side effects (Scheme)', highlight: true },
                      { formula: 'Logic', description: 'Facts and rules (Prolog)', highlight: true }
                    ],
                    explanation: 'Each paradigm offers different ways to think about problems.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse240-ch2',
        number: 2,
        title: 'Language Concepts',
        duration: '3hr',
        topics: [
          {
            id: 'cse240-ch2-t1',
            number: '2.1',
            title: 'Type Systems',
            lessons: [
              {
                id: 'cse240-ch2-t1-l1',
                title: 'Static vs Dynamic Typing',
                duration: '14 min',
                type: 'lesson',
                content: "Type systems define how a language handles data types and type checking.\n\nStatic typing (Java, C, C++):\n- Types checked at compile time\n- Must declare variable types\n- Catches type errors early\n- Better IDE support, refactoring\n\n```java\nint x = 10;        // type declared\nx = \"hello\";       // Compile error!\n```\n\nDynamic typing (Python, JavaScript, Scheme):\n- Types checked at runtime\n- No type declarations needed\n- More flexible, faster prototyping\n- Runtime type errors possible\n\n```python\nx = 10         # works\nx = \"hello\"    # also works!\n```\n\nStrong typing (Java, Python):\n- No implicit type conversions\n- \"1\" + 2 is an error in Python\n\nWeak typing (JavaScript, C):\n- Implicit conversions happen\n- \"1\" + 2 = \"12\" in JavaScript\n\nType inference: Compiler deduces types without explicit declarations.\n```java\nvar x = 10;  // Java infers int\n```\n\nGeneric types provide type safety with flexibility:\n```java\nList<String> names = new ArrayList<>();\n```",
                keyPoints: [
                  'Static: compile-time checks; Dynamic: runtime checks',
                  'Strong: no implicit conversion; Weak: implicit conversion',
                  'Trade-off: safety vs flexibility'
                ]
              }
            ]
          },
          {
            id: 'cse240-ch2-t2',
            number: '2.2',
            title: 'Memory Management',
            lessons: [
              {
                id: 'cse240-ch2-t2-l1',
                title: 'Stack, Heap, and Garbage Collection',
                duration: '16 min',
                type: 'lesson',
                content: "Memory is organized into stack and heap.\n\nStack:\n- Automatic allocation/deallocation\n- Function calls, local variables\n- LIFO - last in, first out\n- Fixed size per thread\n\nHeap:\n- Dynamic allocation\n- Objects, arrays (in Java)\n- Must be managed (manually or GC)\n- Larger, shared across threads\n\nManual memory management (C):\n```c\nint *p = malloc(sizeof(int));\n*p = 42;\nfree(p);  // YOU must free\n```\nDangling pointer: Using freed memory\nMemory leak: Forgetting to free\n\nGarbage Collection (Java, Python):\n- Automatic memory reclamation\n- Finds unreachable objects and frees them\n- No manual free, no memory leaks\n- But: GC pauses, less control\n\nGC algorithms:\n- Reference counting: Free when count hits 0. Problem: cycles.\n- Mark and sweep: Mark reachable objects, sweep unmarked.\n- Generational: Young objects die fast; focus GC there.\n\nRust's approach: Ownership system, memory freed when owner goes out of scope. No GC, no manual free.",
                keyPoints: [
                  'Stack: automatic, local; Heap: dynamic, must manage',
                  'Manual: full control but error-prone',
                  'GC: safe but less control and pauses'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== MAT 266 - Calculus II ====================
  {
    id: 'calc2',
    title: 'Calculus for Engineers II',
    code: 'MAT 266',
    subject: 'math',
    description: 'Techniques of integration, applications of integration, infinite sequences and series, parametric equations, and polar coordinates',
    chapters: [
      {
        id: 'calc2-ch1',
        number: 1,
        title: 'Techniques of Integration',
        duration: '5hr',
        topics: [
          {
            id: 'calc2-ch1-t1',
            number: '1.1',
            title: 'Integration by Parts',
            lessons: [
              {
                id: 'calc2-ch1-t1-l1',
                title: 'The Integration by Parts Formula',
                duration: '16 min',
                type: 'lesson',
                content: "Integration by parts is derived from the product rule for derivatives. If u and v are functions of x:\n\nd(uv)/dx = u(dv/dx) + v(du/dx)\n\nIntegrating both sides:\nuv = ∫u dv + ∫v du\n\nRearranging gives the formula:\n∫u dv = uv - ∫v du\n\nThe key is choosing u and dv wisely. Use LIATE to pick u (what to differentiate):\n- L: Logarithmic (ln x)\n- I: Inverse trig (arctan x)\n- A: Algebraic (x², x)\n- T: Trigonometric (sin x, cos x)\n- E: Exponential (eˣ)\n\nChoose u from earlier in the list, dv from later.\n\nExample: ∫x·eˣ dx\nLet u = x (algebraic), dv = eˣ dx\nThen du = dx, v = eˣ\n\n∫x·eˣ dx = x·eˣ - ∫eˣ dx = x·eˣ - eˣ + C = eˣ(x - 1) + C\n\nSometimes you need to apply integration by parts multiple times. For ∫x²·eˣ dx, you'd need it twice.\n\nSpecial case: ∫eˣ·sin x dx requires two applications and solving for the integral algebraically.",
                keyPoints: [
                  '∫u dv = uv - ∫v du',
                  'LIATE helps choose u',
                  'May need multiple applications'
                ],
                tips: ['After choosing u and dv, check that v is easy to find and ∫v du is simpler than the original.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=2I-_SV8cwsw',
                  embedType: 'youtube',
                  description: 'Integration by Parts - Clear explanation'
                },
                visualExamples: [
                  {
                    title: 'Integration by Parts',
                    mainFormula: '∫u dv = uv - ∫v du',
                    formulaBoxes: [
                      { formula: 'LIATE Rule', description: 'Log → InvTrig → Algebraic → Trig → Exp', highlight: true },
                      { formula: 'Choose u from earlier', description: 'This becomes simpler when differentiated', highlight: false },
                      { formula: 'Choose dv from later', description: 'This should be easy to integrate', highlight: false }
                    ],
                    annotations: [
                      { text: 'Goal: make ∫v du simpler than original', position: 'left', arrow: true }
                    ],
                    explanation: 'Integration by parts trades one integral for another, hopefully simpler one.'
                  }
                ],
                flashcards: [
                  { id: 'ibp-fc1', front: 'What is the integration by parts formula?', back: '∫u dv = uv - ∫v du\n\nDerived from the product rule: d(uv) = u dv + v du', hint: 'Product rule in reverse' },
                  { id: 'ibp-fc2', front: 'What does LIATE stand for and how is it used?', back: 'L: Logarithmic\nI: Inverse trig\nA: Algebraic\nT: Trigonometric\nE: Exponential\n\nChoose u from earlier in the list (it simplifies when differentiated).', hint: 'Priority for choosing u' }
                ]
              },
              {
                id: 'calc2-ch1-t1-l2',
                title: 'Examples: Integration by Parts',
                duration: '14 min',
                type: 'example',
                content: "Let's work through several examples.\n\nExample 1: ∫ln(x) dx\nu = ln(x), dv = dx\ndu = (1/x) dx, v = x\n\n∫ln(x) dx = x·ln(x) - ∫x·(1/x) dx\n         = x·ln(x) - ∫1 dx\n         = x·ln(x) - x + C\n         = x(ln(x) - 1) + C\n\nExample 2: ∫x²·sin(x) dx\nNeed parts twice!\n\nFirst application: u = x², dv = sin(x) dx\ndu = 2x dx, v = -cos(x)\n\n= -x²·cos(x) + ∫2x·cos(x) dx\n\nSecond application: u = 2x, dv = cos(x) dx\ndu = 2 dx, v = sin(x)\n\n= -x²·cos(x) + [2x·sin(x) - ∫2·sin(x) dx]\n= -x²·cos(x) + 2x·sin(x) + 2cos(x) + C\n\nExample 3: ∫eˣ·cos(x) dx (circular case)\nLet I = ∫eˣ·cos(x) dx\n\nu = eˣ, dv = cos(x) dx → v = sin(x)\nI = eˣ·sin(x) - ∫eˣ·sin(x) dx\n\nApply again: u = eˣ, dv = sin(x) dx → v = -cos(x)\nI = eˣ·sin(x) - [-eˣ·cos(x) + ∫eˣ·cos(x) dx]\nI = eˣ·sin(x) + eˣ·cos(x) - I\n2I = eˣ(sin(x) + cos(x))\nI = (eˣ/2)(sin(x) + cos(x)) + C",
                keyPoints: [
                  '∫ln(x) dx = x(ln(x) - 1) + C',
                  'Higher powers may need repeated parts',
                  'Circular cases: solve for I algebraically'
                ]
              }
            ]
          },
          {
            id: 'calc2-ch1-t2',
            number: '1.2',
            title: 'Trigonometric Integrals',
            lessons: [
              {
                id: 'calc2-ch1-t2-l1',
                title: 'Strategies for Trig Integrals',
                duration: '18 min',
                type: 'lesson',
                content: "Trigonometric integrals follow patterns based on powers.\n\n∫sinⁿ(x)·cosᵐ(x) dx:\n\nCase 1: n or m is odd\nPull out one sin or cos for du, convert rest using sin²+cos²=1.\n\nExample: ∫sin³(x)·cos²(x) dx\n= ∫sin²(x)·cos²(x)·sin(x) dx\n= ∫(1-cos²(x))·cos²(x)·sin(x) dx\n\nLet u = cos(x), du = -sin(x) dx\n= -∫(1-u²)·u² du = -∫(u² - u⁴) du\n= -(u³/3 - u⁵/5) + C\n= -cos³(x)/3 + cos⁵(x)/5 + C\n\nCase 2: Both n and m are even\nUse half-angle formulas:\nsin²(x) = (1 - cos(2x))/2\ncos²(x) = (1 + cos(2x))/2\n\nExample: ∫cos²(x) dx\n= ∫(1 + cos(2x))/2 dx\n= x/2 + sin(2x)/4 + C\n\n∫tanⁿ(x)·secᵐ(x) dx:\n- If m is even: save sec²(x) for du, convert rest to tan²(x) = sec²(x) - 1\n- If n is odd: save sec(x)tan(x) for du, convert tan² to sec² - 1\n\nImportant integrals to memorize:\n∫tan(x) dx = ln|sec(x)| + C\n∫sec(x) dx = ln|sec(x) + tan(x)| + C",
                keyPoints: [
                  'Odd power: save one for du, use sin²+cos²=1',
                  'Even powers: use half-angle formulas',
                  'tan/sec: depends on which power is even/odd'
                ],
                visualExamples: [
                  {
                    title: 'Trig Integral Strategies',
                    mainFormula: '∫sinⁿ(x)·cosᵐ(x) dx',
                    formulaBoxes: [
                      { formula: 'n odd', description: 'Save sin(x), convert sin² = 1 - cos²', highlight: true },
                      { formula: 'm odd', description: 'Save cos(x), convert cos² = 1 - sin²', highlight: true },
                      { formula: 'Both even', description: 'Half-angle: sin² = (1-cos2x)/2', highlight: false }
                    ],
                    explanation: 'The strategy depends on which exponents are odd or even.'
                  }
                ]
              }
            ]
          },
          {
            id: 'calc2-ch1-t3',
            number: '1.3',
            title: 'Partial Fractions',
            lessons: [
              {
                id: 'calc2-ch1-t3-l1',
                title: 'Decomposing Rational Functions',
                duration: '18 min',
                type: 'lesson',
                content: "Partial fractions breaks a complex rational function into simpler pieces.\n\n∫(2x+3)/((x+1)(x-2)) dx\n\nStep 1: Set up partial fractions\n(2x+3)/((x+1)(x-2)) = A/(x+1) + B/(x-2)\n\nStep 2: Clear denominators\n2x + 3 = A(x-2) + B(x+1)\n\nStep 3: Solve for A and B\nLet x = 2: 7 = 3B → B = 7/3\nLet x = -1: 1 = -3A → A = -1/3\n\nStep 4: Integrate\n∫[-1/(3(x+1)) + 7/(3(x-2))] dx\n= -(1/3)ln|x+1| + (7/3)ln|x-2| + C\n\nFour cases for denominator factors:\n1. Distinct linear: A/(x-a) + B/(x-b)\n2. Repeated linear: A/(x-a) + B/(x-a)²\n3. Irreducible quadratic: (Ax+B)/(x²+bx+c)\n4. Repeated quadratic: (Ax+B)/(x²+c) + (Cx+D)/(x²+c)²\n\nFor irreducible quadratics, you may need to complete the square and use arctan:\n∫1/(x²+1) dx = arctan(x) + C\n∫1/((x-a)²+b²) dx = (1/b)arctan((x-a)/b) + C",
                keyPoints: [
                  'Factor denominator, set up partial fractions',
                  'Solve coefficients by substitution or comparing',
                  'Irreducible quadratics lead to arctan'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'calc2-ch2',
        number: 2,
        title: 'Sequences and Series',
        duration: '6hr',
        topics: [
          {
            id: 'calc2-ch2-t1',
            number: '2.1',
            title: 'Infinite Sequences',
            lessons: [
              {
                id: 'calc2-ch2-t1-l1',
                title: 'Convergence of Sequences',
                duration: '14 min',
                type: 'lesson',
                content: "A sequence is an ordered list of numbers: a₁, a₂, a₃, ...\n\nA sequence converges to L if the terms get arbitrarily close to L:\nlim(n→∞) aₙ = L\n\nIf no such L exists, the sequence diverges.\n\nExamples:\n- aₙ = 1/n → 0 (converges)\n- aₙ = n → ∞ (diverges)\n- aₙ = (-1)ⁿ oscillates (diverges)\n- aₙ = (n+1)/n → 1 (converges)\n\nUseful limits:\n- lim(n→∞) (1 + 1/n)ⁿ = e\n- lim(n→∞) n^(1/n) = 1\n- lim(n→∞) r^n = 0 if |r| < 1\n- lim(n→∞) (ln n)/n = 0\n\nSquenze Theorem: If aₙ ≤ bₙ ≤ cₙ and lim aₙ = lim cₙ = L, then lim bₙ = L.\n\nMonotonic sequences: Always increasing or always decreasing.\nBounded sequences: Stay within fixed bounds.\n\nTheorem: A bounded, monotonic sequence converges.\n\nThis is crucial for proving convergence even when we can't find the exact limit.",
                keyPoints: [
                  'Convergent: terms approach a limit L',
                  'Squeeze theorem for tricky limits',
                  'Bounded + monotonic → convergent'
                ]
              }
            ]
          },
          {
            id: 'calc2-ch2-t2',
            number: '2.2',
            title: 'Infinite Series',
            lessons: [
              {
                id: 'calc2-ch2-t2-l1',
                title: 'Convergence Tests for Series',
                duration: '20 min',
                type: 'lesson',
                content: "A series is the sum of a sequence: Σaₙ = a₁ + a₂ + a₃ + ...\n\nPartial sums: Sₙ = a₁ + a₂ + ... + aₙ\nThe series converges if lim(n→∞) Sₙ = S (a finite number).\n\nGeometric series: Σ ar^(n-1) = a/(1-r) if |r| < 1, diverges if |r| ≥ 1\n\np-series: Σ 1/n^p converges if p > 1, diverges if p ≤ 1\n\nDivergence Test: If lim aₙ ≠ 0, the series diverges.\n(But lim aₙ = 0 doesn't guarantee convergence!)\n\nComparison Test: If 0 ≤ aₙ ≤ bₙ:\n- If Σbₙ converges, so does Σaₙ\n- If Σaₙ diverges, so does Σbₙ\n\nLimit Comparison: If lim(aₙ/bₙ) = c > 0, both series behave the same.\n\nRatio Test: Let L = lim |aₙ₊₁/aₙ|\n- L < 1: converges absolutely\n- L > 1: diverges\n- L = 1: inconclusive\n\nRoot Test: Let L = lim |aₙ|^(1/n)\nSame criteria as ratio test.\n\nIntegral Test: If f(n) = aₙ is positive, continuous, decreasing:\nΣaₙ converges ⟺ ∫f(x)dx converges\n\nAlternating Series Test: Σ(-1)ⁿbₙ converges if:\n1. bₙ > 0\n2. bₙ is decreasing\n3. lim bₙ = 0",
                keyPoints: [
                  'Geometric: |r|<1 converges; p-series: p>1 converges',
                  'Ratio test: |aₙ₊₁/aₙ| → L<1 converges',
                  'Alternating: decreasing to 0 converges'
                ],
                visualExamples: [
                  {
                    title: 'Series Convergence Tests',
                    mainFormula: 'Which test to use?',
                    formulaBoxes: [
                      { formula: 'Geometric (arⁿ)', description: '|r|<1 → converges to a/(1-r)', highlight: true },
                      { formula: 'p-series (1/nᵖ)', description: 'p>1 → converges', highlight: true },
                      { formula: 'Ratio Test', description: 'Best for factorials, exponentials', highlight: false },
                      { formula: 'Integral Test', description: 'When f(x) is easy to integrate', highlight: false }
                    ],
                    explanation: 'Choose the test based on the form of the series.'
                  }
                ],
                flashcards: [
                  { id: 'series-fc1', front: 'When does a geometric series Σarⁿ converge?', back: 'When |r| < 1. The sum is a/(1-r) where a is the first term.\n\nIf |r| ≥ 1, the series diverges.', hint: 'Common ratio must be "small"' },
                  { id: 'series-fc2', front: 'What does the Ratio Test say?', back: 'For L = lim|aₙ₊₁/aₙ|:\n• L < 1: absolutely convergent\n• L > 1: divergent\n• L = 1: inconclusive\n\nBest for factorials and exponentials!', hint: 'Compare consecutive terms' }
                ]
              }
            ]
          },
          {
            id: 'calc2-ch2-t3',
            number: '2.3',
            title: 'Power Series and Taylor Series',
            lessons: [
              {
                id: 'calc2-ch2-t3-l1',
                title: 'Taylor and Maclaurin Series',
                duration: '18 min',
                type: 'lesson',
                content: "A Taylor series represents a function as an infinite polynomial:\n\nf(x) = Σ[f⁽ⁿ⁾(a)/n!](x-a)ⁿ\n\nMaclaurin series is Taylor series at a = 0:\nf(x) = Σ[f⁽ⁿ⁾(0)/n!]xⁿ\n\nImportant Maclaurin series (memorize these!):\n\neˣ = 1 + x + x²/2! + x³/3! + ... = Σ xⁿ/n!\n(Converges for all x)\n\nsin(x) = x - x³/3! + x⁵/5! - ... = Σ (-1)ⁿx^(2n+1)/(2n+1)!\n(Converges for all x)\n\ncos(x) = 1 - x²/2! + x⁴/4! - ... = Σ (-1)ⁿx^(2n)/(2n)!\n(Converges for all x)\n\n1/(1-x) = 1 + x + x² + x³ + ... = Σ xⁿ\n(Converges for |x| < 1)\n\nln(1+x) = x - x²/2 + x³/3 - ... = Σ (-1)^(n+1)xⁿ/n\n(Converges for -1 < x ≤ 1)\n\nRadius of convergence R: Power series converges for |x-a| < R.\nUse ratio test on the series to find R.\n\nApplications:\n- Approximate functions near a point\n- Evaluate difficult limits\n- Integrate functions without elementary antiderivatives",
                keyPoints: [
                  'Taylor: f(x) = Σ[f⁽ⁿ⁾(a)/n!](x-a)ⁿ',
                  'Memorize: eˣ, sin x, cos x, 1/(1-x), ln(1+x)',
                  'Radius of convergence defines interval'
                ],
                visualExamples: [
                  {
                    title: 'Common Maclaurin Series',
                    mainFormula: 'f(x) = Σ[f⁽ⁿ⁾(0)/n!]xⁿ',
                    formulaBoxes: [
                      { formula: 'eˣ = Σ xⁿ/n!', description: 'Converges for all x', highlight: true },
                      { formula: 'sin x = Σ (-1)ⁿx^(2n+1)/(2n+1)!', description: 'Odd powers only', highlight: false },
                      { formula: '1/(1-x) = Σ xⁿ', description: 'Converges for |x|<1', highlight: true }
                    ],
                    explanation: 'These series are the building blocks for many applications.'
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

// Additional practice tests for new courses
export const additionalPracticeTests = [
  {
    id: 'cse205-midterm',
    title: 'CSE 205 Midterm: OOP & Data Structures',
    courseId: 'cse205',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'cse205-m-q1',
        question: 'Which of the following is NOT a pillar of OOP?',
        options: ['Encapsulation', 'Abstraction', 'Compilation', 'Polymorphism'],
        correctAnswer: 2,
        explanation: 'The four pillars are Encapsulation, Abstraction, Inheritance, and Polymorphism. Compilation is a process, not an OOP principle.',
        difficulty: 'easy',
        topic: 'OOP Fundamentals'
      },
      {
        id: 'cse205-m-q2',
        question: 'What is the time complexity of accessing an element in an ArrayList by index?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctAnswer: 0,
        explanation: 'ArrayList provides O(1) random access because it uses an underlying array with direct indexing.',
        difficulty: 'easy',
        topic: 'Data Structures'
      },
      {
        id: 'cse205-m-q3',
        question: 'In a Binary Search Tree, the in-order traversal gives:',
        options: ['Random order', 'Reverse sorted order', 'Sorted order', 'Level order'],
        correctAnswer: 2,
        explanation: 'In-order traversal (Left, Root, Right) of a BST visits nodes in ascending sorted order.',
        difficulty: 'medium',
        topic: 'Trees'
      },
      {
        id: 'cse205-m-q4',
        question: 'A Stack follows which principle?',
        options: ['FIFO', 'LIFO', 'Random access', 'Priority-based'],
        correctAnswer: 1,
        explanation: 'Stack follows Last-In-First-Out. The most recently pushed element is popped first.',
        difficulty: 'easy',
        topic: 'Stacks and Queues'
      },
      {
        id: 'cse205-m-q5',
        question: 'What happens if a recursive function has no base case?',
        options: ['It returns null', 'It runs forever or causes stack overflow', 'It returns 0', 'The compiler catches the error'],
        correctAnswer: 1,
        explanation: 'Without a base case, the function calls itself infinitely, eventually causing a StackOverflowError.',
        difficulty: 'easy',
        topic: 'Recursion'
      },
      {
        id: 'cse205-m-q6',
        question: 'Which access modifier makes a field visible only within the same class?',
        options: ['public', 'protected', 'private', 'default'],
        correctAnswer: 2,
        explanation: 'private restricts access to the declaring class only. This is key to encapsulation.',
        difficulty: 'easy',
        topic: 'Access Modifiers'
      },
      {
        id: 'cse205-m-q7',
        question: 'LinkedList vs ArrayList: Which is better for frequent insertions in the middle?',
        options: ['ArrayList', 'LinkedList', 'Both are equal', 'Neither supports middle insertion'],
        correctAnswer: 1,
        explanation: 'LinkedList has O(1) insertion (given position) vs ArrayList O(n) which requires shifting elements.',
        difficulty: 'medium',
        topic: 'Data Structures'
      },
      {
        id: 'cse205-m-q8',
        question: 'What is the worst-case time complexity of BST search?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctAnswer: 2,
        explanation: 'In worst case (degenerate tree like a linked list), BST search is O(n). Average case is O(log n).',
        difficulty: 'medium',
        topic: 'Trees'
      },
      {
        id: 'cse205-m-q9',
        question: 'An interface in Java can contain:',
        options: ['Instance variables', 'Abstract methods only', 'Abstract and default methods', 'Constructors'],
        correctAnswer: 2,
        explanation: 'Since Java 8, interfaces can have abstract methods, default methods (with body), and static methods.',
        difficulty: 'medium',
        topic: 'Interfaces'
      },
      {
        id: 'cse205-m-q10',
        question: 'What data structure would you use to implement a "undo" feature?',
        options: ['Queue', 'Stack', 'Linked List', 'Binary Tree'],
        correctAnswer: 1,
        explanation: 'Stack (LIFO) is perfect for undo - push each action, pop to undo the most recent one.',
        difficulty: 'easy',
        topic: 'Applications'
      }
    ]
  },
  {
    id: 'mat266-midterm',
    title: 'MAT 266 Midterm: Integration Techniques',
    courseId: 'calc2',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'mat266-m-q1',
        question: 'Using integration by parts, what would you choose as u for ∫x·eˣ dx?',
        options: ['eˣ', 'x', 'x·eˣ', 'dx'],
        correctAnswer: 1,
        explanation: 'By LIATE, algebraic (x) comes before exponential (eˣ), so u = x, dv = eˣdx.',
        difficulty: 'easy',
        topic: 'Integration by Parts'
      },
      {
        id: 'mat266-m-q2',
        question: 'Evaluate ∫cos²(x) dx',
        options: ['sin(x)cos(x) + C', 'x/2 + sin(2x)/4 + C', 'cos³(x)/3 + C', '-sin²(x) + C'],
        correctAnswer: 1,
        explanation: 'Use half-angle: cos²(x) = (1+cos(2x))/2. Integrate to get x/2 + sin(2x)/4 + C.',
        difficulty: 'medium',
        topic: 'Trig Integrals'
      },
      {
        id: 'mat266-m-q3',
        question: 'What is the partial fraction decomposition of 1/((x-1)(x+2))?',
        options: ['1/(x-1) + 1/(x+2)', 'A/(x-1) + B/(x+2) where A≠B', '1/(3(x-1)) - 1/(3(x+2))', '(x+1)/((x-1)(x+2))'],
        correctAnswer: 2,
        explanation: 'Solving 1 = A(x+2) + B(x-1): x=1 gives A=1/3, x=-2 gives B=-1/3.',
        difficulty: 'medium',
        topic: 'Partial Fractions'
      },
      {
        id: 'mat266-m-q4',
        question: 'Does the series Σ(1/n²) from n=1 to ∞ converge?',
        options: ['Yes, it is a p-series with p=2>1', 'No, it diverges', 'Cannot be determined', 'Yes, by comparison to Σ1/n'],
        correctAnswer: 0,
        explanation: 'This is a p-series with p=2. Since p>1, it converges. (Sum = π²/6)',
        difficulty: 'easy',
        topic: 'Series'
      },
      {
        id: 'mat266-m-q5',
        question: 'What is the Maclaurin series for eˣ?',
        options: ['Σ xⁿ', 'Σ xⁿ/n!', 'Σ (-1)ⁿxⁿ/n!', 'Σ xⁿ/n'],
        correctAnswer: 1,
        explanation: 'eˣ = 1 + x + x²/2! + x³/3! + ... = Σ xⁿ/n! for n=0 to ∞.',
        difficulty: 'easy',
        topic: 'Taylor Series'
      },
      {
        id: 'mat266-m-q6',
        question: 'Apply the Ratio Test to Σ n!/nⁿ. What is lim|aₙ₊₁/aₙ|?',
        options: ['0', '1/e', '1', 'e'],
        correctAnswer: 1,
        explanation: 'After simplification, the limit is 1/e < 1, so the series converges.',
        difficulty: 'hard',
        topic: 'Convergence Tests'
      },
      {
        id: 'mat266-m-q7',
        question: 'For the alternating series Σ(-1)ⁿ/n, which condition is NOT needed for convergence?',
        options: ['1/n > 0', '1/n is decreasing', 'lim(1/n) = 0', 'The series has finitely many terms'],
        correctAnswer: 3,
        explanation: 'Alternating Series Test needs: (1) positive terms, (2) decreasing, (3) limit to 0. Being finite is NOT required.',
        difficulty: 'medium',
        topic: 'Alternating Series'
      },
      {
        id: 'mat266-m-q8',
        question: 'What substitution works for ∫√(x²-9) dx?',
        options: ['x = 3sin(θ)', 'x = 3tan(θ)', 'x = 3sec(θ)', 'x = 3cos(θ)'],
        correctAnswer: 2,
        explanation: 'For √(x²-a²), use x = a·sec(θ). Here x = 3sec(θ) gives √(9sec²θ-9) = 3tan(θ).',
        difficulty: 'medium',
        topic: 'Trig Substitution'
      },
      {
        id: 'mat266-m-q9',
        question: 'The geometric series Σ(1/2)ⁿ from n=0 to ∞ sums to:',
        options: ['1', '2', '1/2', 'Diverges'],
        correctAnswer: 1,
        explanation: 'Geometric series with a=1, r=1/2. Sum = a/(1-r) = 1/(1-1/2) = 2.',
        difficulty: 'easy',
        topic: 'Geometric Series'
      },
      {
        id: 'mat266-m-q10',
        question: 'What is ∫ln(x) dx?',
        options: ['1/x + C', 'x·ln(x) - x + C', 'x·ln(x) + C', 'ln(x)/x + C'],
        correctAnswer: 1,
        explanation: 'Use integration by parts: u=ln(x), dv=dx. Result is x·ln(x) - x + C.',
        difficulty: 'medium',
        topic: 'Integration by Parts'
      }
    ]
  }
];
