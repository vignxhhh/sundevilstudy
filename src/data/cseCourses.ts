import { Course } from '@/types/course';

// Computer Science courses for ASU Engineering
export const cseCourses: Course[] = [
  // ==================== CSE 240 - Introduction to Programming Languages ====================
  {
    id: 'cse240',
    title: 'Introduction to Programming Languages',
    code: 'CSE 240',
    subject: 'cse',
    description: 'Programming paradigms: procedural, object-oriented, functional. C, C++, Scheme/Lisp, Prolog',
    chapters: [
      {
        id: 'cse240-ch1',
        number: 1,
        title: 'C Programming Fundamentals',
        duration: '5hr',
        topics: [
          {
            id: 'cse240-ch1-t1',
            number: '1.1',
            title: 'C Language Basics',
            lessons: [
              {
                id: 'cse240-ch1-t1-l1',
                title: 'Pointers and Memory Management',
                duration: '25 min',
                type: 'lesson',
                content: "Pointers are variables that store memory addresses—fundamental to C programming.\n\n**POINTER BASICS**\n```c\nint x = 10;\nint *p;       // Declare pointer to int\np = &x;       // p holds address of x\nprintf(\"%d\", *p);  // Dereference: prints 10\n```\n\n**KEY OPERATORS**\n• & (address-of): gives memory address\n• * (dereference): accesses value at address\n• * (declaration): declares a pointer\n\n**POINTER ARITHMETIC**\n```c\nint arr[] = {10, 20, 30};\nint *p = arr;      // p points to arr[0]\np++;               // p now points to arr[1]\nprintf(\"%d\", *p);  // prints 20\n```\n\np + n moves n × sizeof(*p) bytes forward.\n\n**ARRAYS AND POINTERS**\nArray name is a pointer to first element:\n```c\narr[i] is equivalent to *(arr + i)\n&arr[i] is equivalent to (arr + i)\n```\n\n**DYNAMIC MEMORY ALLOCATION**\n```c\nint *p = (int *)malloc(n * sizeof(int));\nif (p == NULL) { /* handle error */ }\n// use p...\nfree(p);  // MUST free to avoid memory leak\np = NULL; // good practice\n```\n\n**malloc vs calloc**\n• malloc(size): uninitialized memory\n• calloc(n, size): zero-initialized memory\n• realloc(ptr, size): resize allocation\n\n**COMMON MISTAKES**\n• Dereferencing NULL pointer\n• Memory leaks (not freeing)\n• Dangling pointers (using after free)\n• Buffer overflow (writing past allocated space)\n• Double free\n\n**POINTERS TO POINTERS**\n```c\nint x = 5;\nint *p = &x;\nint **pp = &p;  // pointer to pointer\nprintf(\"%d\", **pp);  // prints 5\n```",
                keyPoints: [
                  '& gets address, * dereferences',
                  'Array name is pointer to first element',
                  'malloc/free for dynamic allocation',
                  'Always check NULL, always free memory'
                ],
                tips: ['Draw memory diagrams when working with pointers—visualize what\'s happening at each address.'],
                visualExamples: [
                  {
                    title: 'Pointer Operations',
                    mainFormula: 'int *p = &x; *p = 10;',
                    formulaBoxes: [
                      { formula: '&x', description: 'Address of x (e.g., 0x7fff)', highlight: true },
                      { formula: '*p', description: 'Value at address p (dereference)', highlight: true },
                      { formula: 'p++', description: 'Move to next element', highlight: false }
                    ],
                    explanation: 'Pointers hold addresses. Dereferencing accesses the value at that address.'
                  }
                ],
                flashcards: [
                  { id: 'cse240-fc1', front: 'What is the difference between int *p and *p in C?', back: 'int *p is a DECLARATION: it declares p as a pointer to int. *p is DEREFERENCING: it accesses the value stored at the address p points to. Same symbol, very different meanings!', hint: 'Declaration vs operation' },
                  { id: 'cse240-fc2', front: 'What happens if you don\'t call free() on malloc\'d memory?', back: 'Memory leak: the allocated memory remains reserved but inaccessible after you lose the pointer. In long-running programs, this causes memory to be consumed until the system runs out.', hint: 'Memory that can\'t be reused' },
                  { id: 'cse240-fc3', front: 'Why is arr[i] equivalent to *(arr + i)?', back: 'Array name is a pointer to first element. arr + i advances i positions (i × sizeof(element) bytes). Then * dereferences to get the value. This is why array indexing starts at 0!', hint: 'Array as pointer' }
                ],
                practiceQuestions: [
                  {
                    id: 'cse240-pq1',
                    question: 'What does this code print?\nint a = 5, b = 10;\nint *p = &a, *q = &b;\n*p = *q;\nprintf("%d %d", a, b);',
                    options: ['5 10', '10 10', '5 5', '10 5'],
                    correctAnswer: 1,
                    explanation: '*p = *q copies the VALUE at q to the location pointed by p. So a becomes 10, b stays 10. Both print as 10.',
                    topic: 'Pointers'
                  },
                  {
                    id: 'cse240-pq2',
                    question: 'What is the output?\nint arr[] = {1, 2, 3};\nint *p = arr + 1;\nprintf("%d", *(p + 1));',
                    options: ['1', '2', '3', 'Undefined'],
                    correctAnswer: 2,
                    explanation: 'arr + 1 points to arr[1] (value 2). p + 1 moves to arr[2] (value 3). Dereferencing gives 3.',
                    topic: 'Pointer Arithmetic'
                  }
                ]
              },
              {
                id: 'cse240-ch1-t1-l2',
                title: 'Structs and File I/O',
                duration: '20 min',
                type: 'lesson',
                content: "**STRUCTURES**\nGroup related data of different types.\n\n```c\nstruct Student {\n    char name[50];\n    int id;\n    float gpa;\n};\n\n// Declaration and initialization\nstruct Student s1 = {\"Alice\", 1234, 3.8};\n\n// Access members\nprintf(\"%s\", s1.name);\ns1.gpa = 3.9;\n\n// Pointer to struct\nstruct Student *p = &s1;\nprintf(\"%d\", p->id);  // Arrow operator\nprintf(\"%d\", (*p).id); // Equivalent\n```\n\n**TYPEDEF**\n```c\ntypedef struct {\n    int x, y;\n} Point;\n\nPoint p1 = {3, 4};  // No need for 'struct' keyword\n```\n\n**FILE I/O**\n\n**Opening files:**\n```c\nFILE *fp = fopen(\"data.txt\", \"r\");\nif (fp == NULL) {\n    perror(\"Error opening file\");\n    return 1;\n}\n```\n\nModes: \"r\" (read), \"w\" (write), \"a\" (append), \"rb\" (binary read)\n\n**Reading:**\n```c\n// Character by character\nint c;\nwhile ((c = fgetc(fp)) != EOF) {\n    putchar(c);\n}\n\n// Line by line\nchar line[256];\nwhile (fgets(line, sizeof(line), fp)) {\n    printf(\"%s\", line);\n}\n\n// Formatted\nint x; float y;\nfscanf(fp, \"%d %f\", &x, &y);\n```\n\n**Writing:**\n```c\nfprintf(fp, \"Value: %d\\n\", 42);\nfputs(\"Hello\\n\", fp);\nfputc('A', fp);\n```\n\n**Always close files:**\n```c\nfclose(fp);\n```\n\n**BINARY I/O**\n```c\nfwrite(&s1, sizeof(struct Student), 1, fp);\nfread(&s2, sizeof(struct Student), 1, fp);\n```",
                keyPoints: [
                  'struct groups different types',
                  'Arrow operator: p->member for pointer access',
                  'fopen/fclose for file handling',
                  'Always check if fopen returns NULL'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse240-ch2',
        number: 2,
        title: 'C++ Object-Oriented Programming',
        duration: '5hr',
        topics: [
          {
            id: 'cse240-ch2-t1',
            number: '2.1',
            title: 'Classes and Objects',
            lessons: [
              {
                id: 'cse240-ch2-t1-l1',
                title: 'Classes, Constructors, and Encapsulation',
                duration: '22 min',
                type: 'lesson',
                content: "C++ adds object-oriented features to C.\n\n**CLASS DEFINITION**\n```cpp\nclass Rectangle {\nprivate:\n    double width, height;\n    \npublic:\n    // Constructor\n    Rectangle(double w, double h) : width(w), height(h) {}\n    \n    // Default constructor\n    Rectangle() : width(0), height(0) {}\n    \n    // Member functions\n    double area() const { return width * height; }\n    \n    // Getters/Setters\n    double getWidth() const { return width; }\n    void setWidth(double w) { width = w; }\n};\n```\n\n**ENCAPSULATION**\n• private: only accessible within class\n• public: accessible from anywhere\n• protected: accessible in class and subclasses\n\n**CONSTRUCTORS**\n```cpp\n// Default constructor\nRectangle();\n\n// Parameterized constructor\nRectangle(double w, double h);\n\n// Copy constructor\nRectangle(const Rectangle& other);\n\n// Initializer list (preferred)\nRectangle(double w, double h) : width(w), height(h) {}\n```\n\n**DESTRUCTOR**\n```cpp\n~Rectangle() {\n    // Cleanup code (free resources)\n}\n```\nCalled automatically when object goes out of scope.\n\n**OBJECT CREATION**\n```cpp\n// Stack allocation\nRectangle r1(3.0, 4.0);\ncout << r1.area();  // 12\n\n// Heap allocation\nRectangle *r2 = new Rectangle(5.0, 6.0);\ncout << r2->area();  // 30\ndelete r2;  // Must delete!\n```\n\n**CONST MEMBER FUNCTIONS**\n```cpp\ndouble area() const { ... }\n```\nPromises not to modify object. Can be called on const objects.\n\n**THIS POINTER**\n```cpp\nvoid setWidth(double width) {\n    this->width = width;  // Distinguish from parameter\n}\n```",
                keyPoints: [
                  'class with private/public access control',
                  'Constructor initializes, destructor cleans up',
                  'new/delete for heap allocation',
                  'const member functions don\'t modify object'
                ]
              },
              {
                id: 'cse240-ch2-t1-l2',
                title: 'Inheritance and Polymorphism',
                duration: '25 min',
                type: 'lesson',
                content: "**INHERITANCE**\n```cpp\nclass Shape {\nprotected:\n    string color;\npublic:\n    Shape(string c) : color(c) {}\n    virtual double area() const = 0;  // Pure virtual\n    virtual ~Shape() {}  // Virtual destructor\n};\n\nclass Circle : public Shape {\nprivate:\n    double radius;\npublic:\n    Circle(double r, string c) : Shape(c), radius(r) {}\n    double area() const override { return 3.14159 * radius * radius; }\n};\n\nclass Rectangle : public Shape {\nprivate:\n    double width, height;\npublic:\n    Rectangle(double w, double h, string c) : Shape(c), width(w), height(h) {}\n    double area() const override { return width * height; }\n};\n```\n\n**INHERITANCE TYPES**\n• public: maintains access levels\n• protected: public → protected\n• private: everything → private\n\n**POLYMORPHISM**\n```cpp\nvoid printArea(const Shape& s) {\n    cout << s.area() << endl;  // Calls correct version!\n}\n\nCircle c(5.0, \"red\");\nRectangle r(3.0, 4.0, \"blue\");\n\nprintArea(c);  // 78.54\nprintArea(r);  // 12\n```\n\n**VIRTUAL FUNCTIONS**\n• virtual: can be overridden, resolved at runtime\n• = 0: pure virtual, makes class abstract\n• override: explicitly marks override (C++11)\n\n**ABSTRACT CLASSES**\nClass with at least one pure virtual function.\nCannot be instantiated directly.\n\n**VIRTUAL DESTRUCTOR**\nAlways make base class destructor virtual!\n```cpp\nShape* s = new Circle(5.0, \"red\");\ndelete s;  // Without virtual destructor, Circle's destructor won't be called!\n```\n\n**FUNCTION OVERLOADING**\nSame name, different parameters:\n```cpp\nint add(int a, int b);\ndouble add(double a, double b);\nint add(int a, int b, int c);\n```",
                keyPoints: [
                  'class Derived : public Base',
                  'virtual for runtime polymorphism',
                  '= 0 makes function pure virtual (abstract)',
                  'Always use virtual destructor in base class'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse240-ch3',
        number: 3,
        title: 'Functional Programming with Scheme',
        duration: '4hr',
        topics: [
          {
            id: 'cse240-ch3-t1',
            number: '3.1',
            title: 'Scheme Basics',
            lessons: [
              {
                id: 'cse240-ch3-t1-l1',
                title: 'Lists, Recursion, and Higher-Order Functions',
                duration: '25 min',
                type: 'lesson',
                content: "Scheme is a functional language—everything is an expression that returns a value.\n\n**BASIC SYNTAX**\n```scheme\n(operator operand1 operand2 ...)\n\n(+ 1 2 3)       ; 6\n(* 2 (+ 3 4))   ; 14\n(define x 10)   ; bind x to 10\n```\n\n**FUNCTIONS**\n```scheme\n(define (square x)\n  (* x x))\n\n(square 5)  ; 25\n\n; Lambda (anonymous function)\n(lambda (x) (* x x))\n\n((lambda (x) (* x x)) 5)  ; 25\n```\n\n**CONDITIONALS**\n```scheme\n(if (> x 0) \"positive\" \"non-positive\")\n\n(cond\n  ((< x 0) \"negative\")\n  ((= x 0) \"zero\")\n  (else \"positive\"))\n```\n\n**LISTS**\n```scheme\n'(1 2 3)         ; list literal\n(list 1 2 3)     ; same thing\n(cons 1 '(2 3))  ; (1 2 3) - prepend\n(car '(1 2 3))   ; 1 - first element\n(cdr '(1 2 3))   ; (2 3) - rest of list\n(null? '())      ; #t - empty list?\n```\n\n**RECURSION**\n```scheme\n(define (length lst)\n  (if (null? lst)\n      0\n      (+ 1 (length (cdr lst)))))\n\n(define (sum lst)\n  (if (null? lst)\n      0\n      (+ (car lst) (sum (cdr lst)))))\n```\n\n**HIGHER-ORDER FUNCTIONS**\n```scheme\n(map square '(1 2 3 4))   ; (1 4 9 16)\n(filter even? '(1 2 3 4)) ; (2 4)\n(foldl + 0 '(1 2 3 4))    ; 10\n\n; Apply function to all elements\n(map (lambda (x) (* x 2)) '(1 2 3))  ; (2 4 6)\n```\n\n**KEY CONCEPTS**\n• No mutation (pure functions)\n• Recursion instead of loops\n• Functions are first-class citizens\n• Composition over iteration",
                keyPoints: [
                  'Everything is (operator operands...)',
                  'cons/car/cdr for list manipulation',
                  'Recursion with base case + recursive case',
                  'map/filter/fold are higher-order functions'
                ],
                flashcards: [
                  { id: 'cse240-sch-fc1', front: 'What do car and cdr do in Scheme?', back: 'car returns the first element of a list. cdr returns the rest of the list (everything except first). (car \'(1 2 3)) → 1. (cdr \'(1 2 3)) → (2 3). Used for recursive list processing.', hint: 'First and rest' },
                  { id: 'cse240-sch-fc2', front: 'What is cons in Scheme?', back: 'cons constructs a new list by prepending an element to an existing list. (cons 1 \'(2 3)) → (1 2 3). It\'s the opposite of car/cdr: (cons (car lst) (cdr lst)) gives back lst.', hint: 'Construct a list' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse240-ch4',
        number: 4,
        title: 'Logic Programming with Prolog',
        duration: '3hr',
        topics: [
          {
            id: 'cse240-ch4-t1',
            number: '4.1',
            title: 'Prolog Fundamentals',
            lessons: [
              {
                id: 'cse240-ch4-t1-l1',
                title: 'Facts, Rules, and Queries',
                duration: '20 min',
                type: 'lesson',
                content: "Prolog is a logic programming language. You declare facts and rules; Prolog finds solutions.\n\n**FACTS**\n```prolog\nparent(tom, mary).    % tom is mary's parent\nparent(tom, john).\nparent(mary, ann).\nmale(tom).\nmale(john).\nfemale(mary).\nfemale(ann).\n```\n\n**RULES**\n```prolog\nfather(X, Y) :- parent(X, Y), male(X).\nmother(X, Y) :- parent(X, Y), female(X).\n\ngrandparent(X, Z) :- parent(X, Y), parent(Y, Z).\n\nsibling(X, Y) :- parent(P, X), parent(P, Y), X \\= Y.\n```\n\n:- means \"if\"\n, means \"and\"\n; means \"or\"\n\n**QUERIES**\n```prolog\n?- parent(tom, mary).     % yes\n?- parent(mary, tom).     % no\n?- parent(tom, X).        % X = mary; X = john\n?- grandparent(tom, ann). % yes\n```\n\n**LISTS**\n```prolog\n[1, 2, 3]           % list\n[H|T]               % head and tail\n[1, 2, 3] = [H|T]   % H = 1, T = [2, 3]\n\n% Length of list\nlength([], 0).\nlength([_|T], N) :- length(T, N1), N is N1 + 1.\n\n% Member of list\nmember(X, [X|_]).\nmember(X, [_|T]) :- member(X, T).\n\n% Append lists\nappend([], L, L).\nappend([H|T], L, [H|R]) :- append(T, L, R).\n```\n\n**UNIFICATION**\nProlog matches patterns by unification:\n• Variables match anything\n• Atoms match identical atoms\n• Structures match if functor and args match\n\n**BACKTRACKING**\nProlog tries alternatives. If one fails, it backtracks and tries next.\nUse ; to get next solution interactively.",
                keyPoints: [
                  'Facts: relationships between entities',
                  'Rules: derive new facts from existing',
                  'Queries: ask what\'s true',
                  '[H|T] splits list into head and tail'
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
    description: 'Process management, memory management, file systems, I/O, synchronization',
    chapters: [
      {
        id: 'cse330-ch1',
        number: 1,
        title: 'Process Management',
        duration: '5hr',
        topics: [
          {
            id: 'cse330-ch1-t1',
            number: '1.1',
            title: 'Processes and Threads',
            lessons: [
              {
                id: 'cse330-ch1-t1-l1',
                title: 'Process Concepts and States',
                duration: '20 min',
                type: 'lesson',
                content: "**WHAT IS A PROCESS?**\nA process is a program in execution. It includes:\n• Code (text section)\n• Data section (global variables)\n• Heap (dynamically allocated memory)\n• Stack (function calls, local variables)\n• Program counter (PC)\n• CPU registers\n\n**PROCESS CONTROL BLOCK (PCB)**\nOS data structure containing:\n• Process ID (PID)\n• Process state\n• CPU registers\n• CPU scheduling information\n• Memory management info\n• I/O status\n• Accounting information\n\n**PROCESS STATES**\n• New: being created\n• Ready: waiting for CPU\n• Running: executing on CPU\n• Waiting/Blocked: waiting for I/O or event\n• Terminated: finished execution\n\n**STATE TRANSITIONS**\nNew → Ready: admitted\nReady → Running: scheduler dispatch\nRunning → Ready: interrupt (time slice expired)\nRunning → Waiting: I/O or wait\nWaiting → Ready: I/O complete\nRunning → Terminated: exit\n\n**CONTEXT SWITCH**\nSaving state of current process and loading state of next process.\n• Save PCB of current process\n• Load PCB of next process\n• Overhead: typically microseconds\n\n**PROCESS CREATION**\n• fork(): creates child process (copy of parent)\n• exec(): replaces process with new program\n• Parent can wait() for child\n\n```c\npid_t pid = fork();\nif (pid == 0) {\n    // Child process\n    exec(\"program\", args);\n} else {\n    // Parent process\n    wait(NULL);\n}\n```",
                keyPoints: [
                  'Process = program + execution state',
                  'PCB stores all process information',
                  'States: new, ready, running, waiting, terminated',
                  'fork() creates child, exec() replaces program'
                ],
                flashcards: [
                  { id: 'cse330-fc1', front: 'What are the five main process states?', back: 'New (being created), Ready (waiting for CPU), Running (executing), Waiting/Blocked (waiting for I/O), Terminated (finished). Transitions controlled by scheduler and system calls.', hint: 'New → Ready → Running → (Waiting) → Terminated' },
                  { id: 'cse330-fc2', front: 'What does fork() return?', back: 'In the child process: 0. In the parent process: the child\'s PID. On error: -1. This allows parent and child to execute different code using if statements.', hint: 'Different values for parent and child' }
                ]
              },
              {
                id: 'cse330-ch1-t1-l2',
                title: 'Threads and Concurrency',
                duration: '22 min',
                type: 'lesson',
                content: "**THREADS VS PROCESSES**\nThread = lightweight process\n• Shares code, data, files with other threads in same process\n• Has own stack, registers, PC\n• Faster creation/switching than processes\n\n**BENEFITS OF MULTITHREADING**\n• Responsiveness: UI remains responsive\n• Resource sharing: threads share memory\n• Economy: less overhead than processes\n• Scalability: parallel execution on multi-core\n\n**USER VS KERNEL THREADS**\n\nUser-level threads:\n• Managed by user library\n• Fast creation/switching\n• If one blocks, all block\n\nKernel threads:\n• Managed by OS\n• Can run on multiple CPUs\n• More overhead\n\n**THREADING MODELS**\n• Many-to-One: many user threads → one kernel thread\n• One-to-One: each user thread → kernel thread (Linux, Windows)\n• Many-to-Many: many user → many kernel\n\n**PTHREAD EXAMPLE**\n```c\nvoid *thread_func(void *arg) {\n    printf(\"Thread running\\n\");\n    return NULL;\n}\n\nint main() {\n    pthread_t tid;\n    pthread_create(&tid, NULL, thread_func, NULL);\n    pthread_join(tid, NULL);  // Wait for thread\n    return 0;\n}\n```\n\n**THREAD SAFETY ISSUES**\n• Race conditions\n• Deadlocks\n• Need synchronization (mutexes, semaphores)\n\n**THREAD POOL**\nPre-created threads wait for work.\nAvoids overhead of creating threads repeatedly.",
                keyPoints: [
                  'Thread shares code/data, has own stack/PC',
                  'Faster than processes, shares memory',
                  'One-to-One model: each user thread = kernel thread',
                  'Need synchronization for shared data'
                ]
              }
            ]
          },
          {
            id: 'cse330-ch1-t2',
            number: '1.2',
            title: 'CPU Scheduling',
            lessons: [
              {
                id: 'cse330-ch1-t2-l1',
                title: 'Scheduling Algorithms',
                duration: '25 min',
                type: 'lesson',
                content: "**SCHEDULING CRITERIA**\n• CPU utilization: keep CPU busy\n• Throughput: processes completed per time\n• Turnaround time: submission to completion\n• Waiting time: time in ready queue\n• Response time: submission to first response\n\n**FIRST-COME, FIRST-SERVED (FCFS)**\nNon-preemptive. Simple FIFO queue.\n• Problem: convoy effect (short jobs wait for long)\n\n**SHORTEST JOB FIRST (SJF)**\nRun shortest job next.\n• Optimal for average waiting time\n• Problem: requires knowing burst time in advance\n• Preemptive version: Shortest Remaining Time First (SRTF)\n\n**ROUND ROBIN (RR)**\nTime quantum (typically 10-100ms). Preemptive.\n• Process runs for quantum or until done/blocked\n• Then goes to back of queue\n• Higher q → more like FCFS\n• Lower q → more context switches\n\n**PRIORITY SCHEDULING**\nHigher priority runs first.\n• Problem: starvation of low priority\n• Solution: aging (increase priority over time)\n\n**MULTILEVEL QUEUE**\nMultiple queues with different priorities.\nE.g., foreground (interactive) vs background (batch)\n\n**MULTILEVEL FEEDBACK QUEUE**\nProcesses can move between queues.\n• CPU-bound processes move to lower priority\n• I/O-bound stay at high priority\n• Most flexible, used in practice\n\n**EXAMPLE: Round Robin**\nProcesses: P1(24), P2(3), P3(3). Quantum = 4.\n\nGantt: P1(0-4), P2(4-7), P3(7-10), P1(10-14), P1(14-18), P1(18-22), P1(22-26), P1(26-30)\n\nWaiting times: P1 = 6, P2 = 4, P3 = 7\nAverage = 5.67",
                keyPoints: [
                  'FCFS: simple but convoy effect',
                  'SJF: optimal waiting time',
                  'RR: fair, time quantum important',
                  'Multilevel feedback: most flexible'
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
            title: 'Mutual Exclusion and Synchronization',
            lessons: [
              {
                id: 'cse330-ch2-t1-l1',
                title: 'Race Conditions and Critical Sections',
                duration: '20 min',
                type: 'lesson',
                content: "**RACE CONDITION**\nOutcome depends on order of execution. Multiple processes access shared data concurrently.\n\nExample:\n```c\n// counter initially 5\n// Thread 1: counter++\n// Thread 2: counter++\n// Expected: 7. Possible: 6 (if interleaved)\n```\n\n**CRITICAL SECTION PROBLEM**\nEnsure only one process in critical section at a time.\n\nRequirements:\n1. Mutual Exclusion: only one process at a time\n2. Progress: if none in CS, one waiting must enter\n3. Bounded Waiting: limit on waiting time\n\n**PETERSON'S SOLUTION**\n```c\nint turn;\nbool flag[2];\n\nvoid enter_critical_section(int i) {\n    int j = 1 - i;\n    flag[i] = true;\n    turn = j;  // Give other process a chance\n    while (flag[j] && turn == j);\n}\n\nvoid exit_critical_section(int i) {\n    flag[i] = false;\n}\n```\n\n**MUTEX (MUTUAL EXCLUSION)**\n```c\npthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;\n\npthread_mutex_lock(&lock);\n// Critical section\npthread_mutex_unlock(&lock);\n```\n\n**SEMAPHORES**\nInteger variable with atomic operations:\n• wait(S): while (S <= 0) {}; S--;\n• signal(S): S++;\n\n**Binary semaphore** (mutex): S = 0 or 1\n**Counting semaphore**: S can be any non-negative value\n\n```c\nsem_t sem;\nsem_init(&sem, 0, 1);  // Initial value 1\n\nsem_wait(&sem);  // P operation\n// Critical section\nsem_post(&sem);  // V operation\n```\n\n**DEADLOCK**\nCircular waiting: P1 holds R1, waits for R2; P2 holds R2, waits for R1.\n\nConditions (all required):\n1. Mutual exclusion\n2. Hold and wait\n3. No preemption\n4. Circular wait",
                keyPoints: [
                  'Race condition: outcome depends on timing',
                  'Critical section: only one process at a time',
                  'Mutex and semaphores for synchronization',
                  'Deadlock: circular waiting for resources'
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
        duration: '4hr',
        topics: [
          {
            id: 'cse330-ch3-t1',
            number: '3.1',
            title: 'Virtual Memory',
            lessons: [
              {
                id: 'cse330-ch3-t1-l1',
                title: 'Paging and Page Tables',
                duration: '22 min',
                type: 'lesson',
                content: "**VIRTUAL MEMORY CONCEPT**\nProcess sees large, contiguous address space.\nActual physical memory can be:\n• Smaller than virtual space\n• Non-contiguous\n• Shared with other processes\n\n**PAGING**\nVirtual memory divided into pages (typically 4KB).\nPhysical memory divided into frames (same size).\n\n**ADDRESS TRANSLATION**\nVirtual address = (page number, offset)\nPhysical address = (frame number, offset)\n\nPage table maps page → frame.\n\n**PAGE TABLE ENTRY (PTE)**\n• Frame number\n• Valid/Invalid bit\n• Protection bits (read, write, execute)\n• Dirty bit (page modified)\n• Reference bit (recently accessed)\n\n**TRANSLATION LOOKASIDE BUFFER (TLB)**\nCache for page table entries.\nHit: fast translation\nMiss: access page table in memory\n\n**PAGE FAULT**\nPage not in memory (invalid bit set).\n1. Trap to OS\n2. Find free frame (or replace existing page)\n3. Load page from disk\n4. Update page table\n5. Restart instruction\n\n**PAGE REPLACEMENT ALGORITHMS**\n\n**FIFO:** Replace oldest page\n• Simple but may replace frequently used pages\n• Belady's anomaly: more frames can mean more faults\n\n**LRU (Least Recently Used):**\n• Replace least recently accessed\n• Good performance, expensive to implement\n\n**Clock (Second Chance):**\n• FIFO with reference bit\n• Skip pages with reference bit = 1\n• Approximates LRU\n\n**Optimal:** Replace page used farthest in future\n• Used for comparison only (requires future knowledge)",
                keyPoints: [
                  'Virtual → physical via page table',
                  'TLB caches page table entries',
                  'Page fault: load from disk on miss',
                  'LRU replaces least recently used'
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
