import { Course, Subject } from '@/types/course';
import { additionalCourses } from './additionalCourses';
import { extendedCourses } from './moreCourses';
import { expandedCourses } from './expandedCourses';
import { engineeringCourses } from './engineeringCourses';
import { foundationCourses } from './foundationCourses';
import { mathCourses } from './mathCourses';
import { scienceCourses } from './scienceCourses';
import { cseCourses } from './cseCourses';
import { eeeCourses } from './eeeCourses';
import { newCourses } from './newCourses';
import { moreMathScienceCourses } from './moreMathScienceCourses';
import { extraCourses } from './extraCourses';
import { stemExpansionCourses } from './stemExpansionCourses';

export const subjects: Subject[] = [
  {
    id: 'math',
    name: 'Mathematics',
    color: 'from-blue-500 to-indigo-600',
    icon: '∑',
    description: 'Core mathematics courses for engineering'
  },
  {
    id: 'physics',
    name: 'Physics',
    color: 'from-violet-500 to-purple-600',
    icon: '⚛',
    description: 'Fundamental physics principles and applications'
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    color: 'from-rose-500 to-pink-600',
    icon: '⚗',
    description: 'Chemical principles for engineering students'
  },
  {
    id: 'biology',
    name: 'Biology',
    color: 'from-emerald-500 to-green-600',
    icon: '🧬',
    description: 'Life sciences and biological systems'
  },
  {
    id: 'cse',
    name: 'Computer Science',
    color: 'from-amber-500 to-orange-600',
    icon: '{ }',
    description: 'Programming and computer science fundamentals'
  },
  {
    id: 'eee',
    name: 'Electrical Engineering',
    color: 'from-yellow-500 to-amber-600',
    icon: '⚡',
    description: 'Electrical circuits, electronics, and power systems'
  },
  {
    id: 'mae',
    name: 'Mechanical & Aerospace',
    color: 'from-slate-500 to-zinc-600',
    icon: '⚙',
    description: 'Mechanical and aerospace engineering fundamentals'
  },
  {
    id: 'cee',
    name: 'Civil Engineering',
    color: 'from-stone-500 to-neutral-600',
    icon: '🏗',
    description: 'Structural, transportation, and environmental engineering'
  },
  {
    id: 'iee',
    name: 'Industrial Engineering',
    color: 'from-cyan-500 to-teal-600',
    icon: '📊',
    description: 'Industrial systems and operations engineering'
  },
  {
    id: 'bme',
    name: 'Biomedical Engineering',
    color: 'from-pink-500 to-rose-600',
    icon: '🫀',
    description: 'Medical devices, biomaterials, and healthcare engineering'
  },
  {
    id: 'mse',
    name: 'Materials Science',
    color: 'from-indigo-500 to-blue-600',
    icon: '🔬',
    description: 'Material properties, crystal structures, and engineering materials'
  }
];

const baseCourses: Course[] = [
  // ==================== MATHEMATICS ====================
  {
    id: 'calc1',
    title: 'Calculus for Engineers I',
    code: 'MAT 265',
    subject: 'math',
    description: 'Limits and continuity, differential calculus of functions of one variable, introduction to integration',
    chapters: [
      {
        id: 'calc1-ch1',
        number: 1,
        title: 'Limits and Continuity',
        duration: '2hr',
        topics: [
          {
            id: 'calc1-ch1-t1',
            number: '1.1',
            title: 'Introduction to Limits',
            lessons: [
              {
                id: 'calc1-ch1-t1-l1',
                title: 'Understanding Limits Conceptually',
                duration: '12 min',
                type: 'lesson',
                content: "Welcome to calculus! Today we're going to explore one of the most fundamental concepts in all of mathematics - the limit. Now, I want you to think about this in a very intuitive way first.\n\nImagine you're walking toward a door, but you can never quite touch it. Each step you take brings you halfway closer. You get closer and closer, but mathematically speaking, you never actually reach the door. The limit tells us what you're approaching - in this case, the door - even though you never physically get there.\n\nIn mathematical terms, when we write the limit of f of x as x approaches some value a equals L, we're saying that as our input x gets arbitrarily close to a, the output of our function gets arbitrarily close to L. The beautiful thing about limits is that the function doesn't even need to be defined at the point a itself - we only care about what happens as we get close to it.\n\nThis concept is absolutely foundational because it's how we'll define both derivatives and integrals later in this course. Derivatives use limits to find instantaneous rates of change, and integrals use limits to find exact areas under curves. So mastering limits now will pay enormous dividends throughout your engineering career.",
                keyPoints: [
                  'A limit describes the value a function approaches, not necessarily the value it equals',
                  'The function does not need to be defined at the point where we take the limit',
                  'Limits form the foundation for derivatives and integrals'
                ],
                tips: ['Think of limits as describing behavior near a point. The question is always: what is the function getting close to?'],
                video: {
                  url: 'https://www.youtube.com/watch?v=riXcZT2ICjA',
                  embedType: 'youtube',
                  description: '3Blue1Brown - Essence of Calculus: Limits'
                },
                visualExamples: [
                  {
                    title: 'Limit Definition',
                    mainFormula: 'lim(x→a) f(x) = L',
                    formulaBoxes: [
                      { formula: 'x → a', description: 'x approaches the value a (gets arbitrarily close)', highlight: true },
                      { formula: 'f(x) → L', description: 'The function output approaches L', highlight: false }
                    ],
                    annotations: [
                      { text: 'We care about values NEAR a, not AT a', position: 'left', arrow: true },
                      { text: 'L is the limit value - what the function is approaching', position: 'right', arrow: true }
                    ],
                    explanation: 'The limit tells us the behavior of f(x) as x gets closer and closer to a, without necessarily reaching a. This is crucial for analyzing functions at points where they might be undefined.'
                  }
                ]
              },
              {
                id: 'calc1-ch1-t1-l2',
                title: 'Example: Evaluating Limits by Substitution',
                duration: '10 min',
                type: 'example',
                content: "Let's work through finding the limit of x squared plus three x minus two as x approaches 4. I'll show you the thought process step by step.\n\nFirst, we try the simplest approach: direct substitution. We plug in x equals 4 directly into the expression. So we calculate 4 squared plus 3 times 4 minus 2. That gives us 16 plus 12 minus 2, which equals 26.\n\nNow, why did this work? Because polynomial functions like this one are continuous everywhere - meaning there are no breaks, holes, or jumps in the graph. When a function is continuous at a point, the limit at that point simply equals the function value.\n\nHere's the key insight: direct substitution is your first tool whenever you need to evaluate a limit. Try it first! If you get a real number answer, you're done. It's only when direct substitution gives you something problematic - like zero divided by zero, or infinity minus infinity - that you need to use more sophisticated techniques.\n\nLet me give you another quick example. What's the limit of the square root of x plus 5 as x approaches 4? We substitute directly: square root of 4 plus 5 equals square root of 9 equals 3. Again, direct substitution works perfectly because the square root function is continuous for all non-negative inputs.",
                keyPoints: [
                  'Always try direct substitution first',
                  'Polynomials and most elementary functions are continuous',
                  'If substitution gives a real number, that is your answer'
                ],
                visualExamples: [
                  {
                    title: 'Direct Substitution Method',
                    mainFormula: 'lim(x→4) (x² + 3x - 2)',
                    formulaBoxes: [
                      { formula: 'Step 1: Substitute x = 4', description: 'Plug the value directly into the expression', highlight: false },
                      { formula: '= (4)² + 3(4) - 2', description: 'Replace every x with 4', highlight: false },
                      { formula: '= 16 + 12 - 2 = 26', description: 'Calculate the result', highlight: true }
                    ],
                    annotations: [
                      { text: 'Direct substitution works because polynomials are continuous everywhere', position: 'left', arrow: true }
                    ],
                    explanation: 'For continuous functions, the limit equals the function value. This makes direct substitution the simplest and fastest method when it works.'
                  }
                ]
              },
              {
                id: 'calc1-ch1-t1-l3',
                title: 'Handling Indeterminate Forms',
                duration: '15 min',
                type: 'lesson',
                content: "Now let's talk about what happens when direct substitution doesn't immediately work. Sometimes when you plug in the value, you get what we call an indeterminate form - most commonly zero divided by zero.\n\nConsider finding the limit of x squared minus 9 divided by x minus 3 as x approaches 3. If we try direct substitution, we get 9 minus 9 over 3 minus 3, which is 0 over 0. This is undefined, and it's our signal that we need to do some algebraic work.\n\nThe key insight here is that 0 over 0 doesn't mean the limit doesn't exist - it means we need to simplify the expression to reveal what's really happening. In this case, notice that the numerator x squared minus 9 is a difference of squares. We can factor it as x plus 3 times x minus 3.\n\nSo our expression becomes x plus 3 times x minus 3, all divided by x minus 3. Now we can cancel the x minus 3 terms, leaving just x plus 3. Taking the limit of x plus 3 as x approaches 3, we get 3 plus 3 equals 6.\n\nThis technique of factoring and canceling is one of the most important tools for handling indeterminate forms. The reason it works is that we're removing a common factor that was causing both the numerator and denominator to equal zero at our point of interest.",
                keyPoints: [
                  'Zero over zero is an indeterminate form requiring further analysis',
                  'Factor and simplify to remove the problematic terms',
                  'After simplification, try direct substitution again'
                ],
                tips: ['When you see a difference of squares like x squared minus 9, always factor it as the sum times the difference: x plus 3 times x minus 3.'],
                visualExamples: [
                  {
                    title: 'Indeterminate Form: 0/0',
                    mainFormula: 'lim(x→3) (x² - 9)/(x - 3)',
                    formulaBoxes: [
                      { formula: 'Direct substitution: (9-9)/(3-3) = 0/0', description: 'This is INDETERMINATE - not the answer!', highlight: true },
                      { formula: 'Factor: (x+3)(x-3)/(x-3)', description: 'Use difference of squares: a²-b² = (a+b)(a-b)', highlight: false },
                      { formula: 'Cancel: (x+3)', description: 'The (x-3) terms cancel out', highlight: false },
                      { formula: 'Substitute: 3+3 = 6', description: 'Now direct substitution works!', highlight: true }
                    ],
                    annotations: [
                      { text: '0/0 means "keep working" - the limit usually exists!', position: 'left', arrow: true }
                    ],
                    explanation: 'Indeterminate forms like 0/0 tell us we need to simplify first. The common factor causing both numerator and denominator to be zero can usually be cancelled.'
                  }
                ]
              }
            ]
          },
          {
            id: 'calc1-ch1-t2',
            number: '1.2',
            title: 'One-Sided Limits',
            lessons: [
              {
                id: 'calc1-ch1-t2-l1',
                title: 'Left-Hand and Right-Hand Limits',
                duration: '12 min',
                type: 'lesson',
                content: "Sometimes a function behaves differently depending on which direction you approach from. This brings us to the concept of one-sided limits, which are crucial for understanding discontinuities and piecewise functions.\n\nThe left-hand limit, written with a minus superscript on the approach value, asks: what does the function approach as x comes from values smaller than a? Imagine walking along the number line from left to right and seeing what value the function is heading toward.\n\nThe right-hand limit, written with a plus superscript, asks the opposite: what does the function approach as x comes from values larger than a? Now you're walking from right to left.\n\nHere's the critical connection: a two-sided limit exists if and only if both one-sided limits exist AND they are equal to each other. If the left-hand limit gives you one number and the right-hand limit gives you a different number, then the overall limit at that point does not exist.\n\nThis frequently happens with piecewise functions, absolute value expressions, and functions with jump discontinuities. Whenever you encounter a limit where the function changes definition at the point of interest, you should automatically think about checking both one-sided limits separately.",
                keyPoints: [
                  'Left-hand limit: approach from smaller values',
                  'Right-hand limit: approach from larger values',
                  'Two-sided limit exists only when both one-sided limits are equal'
                ]
              },
              {
                id: 'calc1-ch1-t2-l2',
                title: 'Example: Piecewise Function Limits',
                duration: '10 min',
                type: 'example',
                content: "Let me walk you through a practical example with a piecewise function. Suppose f of x equals x plus 2 when x is less than 1, and equals 3x when x is greater than or equal to 1. We want to find the limit as x approaches 1.\n\nSince the function changes its rule at exactly x equals 1, we must check both sides separately.\n\nFor the left-hand limit, we're approaching 1 from values less than 1, so we use the first rule: x plus 2. The limit of x plus 2 as x approaches 1 from the left equals 1 plus 2, which is 3.\n\nFor the right-hand limit, we're approaching 1 from values greater than or equal to 1, so we use the second rule: 3x. The limit of 3x as x approaches 1 from the right equals 3 times 1, which is also 3.\n\nSince both one-sided limits equal 3, the two-sided limit exists and equals 3.\n\nNow, here's something interesting: what is f of 1? Using the second rule since x equals 1 falls in that domain, f of 1 equals 3 times 1 equals 3. In this case, the limit equals the function value, so the function is continuous at x equals 1. If the one-sided limits had been different, there would be a jump discontinuity at that point.",
                keyPoints: [
                  'Evaluate each piece at the boundary separately',
                  'Compare the two one-sided limits',
                  'The two-sided limit exists only if they match'
                ]
              }
            ]
          },
          {
            id: 'calc1-ch1-t3',
            number: '1.3',
            title: 'Continuity',
            lessons: [
              {
                id: 'calc1-ch1-t3-l1',
                title: 'Definition of Continuity',
                duration: '14 min',
                type: 'lesson',
                content: "Now that we understand limits, we can precisely define what it means for a function to be continuous. Intuitively, a continuous function is one you can draw without lifting your pencil - no breaks, no jumps, no holes.\n\nMathematically, a function f is continuous at a point a if three conditions are all satisfied. First, f of a must be defined - the function actually has a value at that point. Second, the limit of f of x as x approaches a must exist. Third, and this is the key connection, the limit must equal the function value: the limit equals f of a.\n\nIf any one of these three conditions fails, the function is discontinuous at that point. There are three main types of discontinuities you'll encounter.\n\nA removable discontinuity occurs when the limit exists but either doesn't equal f of a, or f of a is undefined. The graph has a hole that could be filled in.\n\nA jump discontinuity occurs when both one-sided limits exist but are different. The function literally jumps from one value to another.\n\nAn infinite discontinuity occurs when one or both one-sided limits are infinite - the function shoots off toward positive or negative infinity, creating a vertical asymptote.\n\nUnderstanding continuity is essential because many calculus theorems require functions to be continuous. The Intermediate Value Theorem, the Extreme Value Theorem, and theorems about integrability all depend on continuity.",
                keyPoints: [
                  'Three conditions: f of a defined, limit exists, limit equals f of a',
                  'Removable: hole in the graph',
                  'Jump: function jumps between values',
                  'Infinite: vertical asymptote'
                ],
                tips: ['When checking continuity, systematically verify all three conditions. Missing even one makes the function discontinuous at that point.']
              }
            ]
          }
        ]
      },
      {
        id: 'calc1-ch2',
        number: 2,
        title: 'Derivatives',
        duration: '4hr',
        topics: [
          {
            id: 'calc1-ch2-t1',
            number: '2.1',
            title: 'The Derivative Concept',
            lessons: [
              {
                id: 'calc1-ch2-t1-l1',
                title: 'Derivatives as Rates of Change',
                duration: '15 min',
                type: 'lesson',
                content: "The derivative is one of the most powerful concepts in all of mathematics, and it has a beautifully intuitive interpretation: it measures how fast something is changing at any given instant.\n\nLet me give you a concrete example. Suppose you're driving and your position along the highway is described by some function of time. The derivative of that position function gives you your velocity - how fast your position is changing. If the derivative is positive, you're moving forward. If it's negative, you're going backward. And the magnitude tells you your speed.\n\nMathematically, the derivative of f at x is defined as the limit as h approaches zero of f of x plus h minus f of x, all divided by h. Let's break down what this formula means geometrically.\n\nThe expression f of x plus h minus f of x represents the vertical change in the function as you move h units to the right. Dividing by h gives you the slope of a line connecting two points on the curve - what we call a secant line. As h gets smaller and smaller, these two points get closer together, and the secant line approaches the tangent line at our point. The derivative is the slope of this tangent line.\n\nThis slope interpretation is incredibly useful. A positive derivative means the function is increasing. A negative derivative means it's decreasing. A derivative of zero means the tangent is horizontal - the function is momentarily flat, which often indicates a maximum or minimum.",
                keyPoints: [
                  'Derivatives measure instantaneous rate of change',
                  'Geometrically, the derivative is the slope of the tangent line',
                  'Positive derivative means increasing, negative means decreasing'
                ],
                tips: ['Always remember both interpretations: rate of change for applications, tangent slope for geometry. They are two sides of the same coin.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=9vKqVkMQHKk',
                  embedType: 'youtube',
                  description: '3Blue1Brown - Essence of Calculus: Derivatives'
                }
              },
              {
                id: 'calc1-ch2-t1-l2',
                title: 'Example: Computing a Derivative from Definition',
                duration: '12 min',
                type: 'example',
                content: "Let's find the derivative of f of x equals x squared using the limit definition. This example will solidify your understanding of how the definition works.\n\nWe start with the formula: f prime of x equals the limit as h approaches zero of f of x plus h minus f of x divided by h.\n\nFirst, we compute f of x plus h. That's x plus h squared, which expands to x squared plus 2xh plus h squared.\n\nNow we compute f of x plus h minus f of x: that's x squared plus 2xh plus h squared minus x squared. Notice that x squared cancels with negative x squared, leaving us with 2xh plus h squared.\n\nNext, we divide by h: we get 2xh plus h squared, all divided by h. We can factor out h from the numerator, giving us h times 2x plus h, divided by h. The h cancels, leaving 2x plus h.\n\nFinally, we take the limit as h approaches zero. Since 2x plus h is just a polynomial in h, we can use direct substitution: 2x plus 0 equals 2x.\n\nTherefore, the derivative of x squared is 2x. This tells us that at any point x, the slope of the tangent line to the parabola is twice the x-value. At x equals 3, the slope is 6. At x equals negative 2, the slope is negative 4. At x equals 0, the slope is 0, which corresponds to the vertex of the parabola.",
                keyPoints: [
                  'Expand, simplify, factor out h, then take the limit',
                  'The derivative of x squared is 2x',
                  'This gives the tangent slope at any x value'
                ]
              }
            ]
          },
          {
            id: 'calc1-ch2-t2',
            number: '2.2',
            title: 'Differentiation Rules',
            lessons: [
              {
                id: 'calc1-ch2-t2-l1',
                title: 'The Power Rule',
                duration: '10 min',
                type: 'lesson',
                content: "Now I'm going to teach you the most commonly used differentiation shortcut: the power rule. Once you master this, you'll rarely need to use the limit definition directly.\n\nThe power rule states: if f of x equals x to the n, then f prime of x equals n times x to the n minus 1. In plain English, you bring down the exponent as a coefficient, then subtract one from the exponent.\n\nLet me show you how simple this makes differentiation. For x cubed, bring down the 3 and reduce the exponent: you get 3x squared. For x to the fifth, you get 5x to the fourth. For x to the 100th, you get 100 times x to the 99th.\n\nBut here's something beautiful: the power rule works for any real exponent, not just positive integers. For x to the one-half, which is the square root of x, the derivative is one-half times x to the negative one-half. For x to the negative 1, which is 1 over x, the derivative is negative 1 times x to the negative 2, or negative 1 over x squared.\n\nYou can also combine the power rule with other basic rules. The constant multiple rule says that d over dx of c times f of x equals c times f prime of x - constants factor out. The sum rule says the derivative of a sum is the sum of the derivatives. These rules let you differentiate any polynomial term by term.",
                keyPoints: [
                  'Power rule: derivative of x to the n is n times x to the n minus 1',
                  'Works for all real exponents including negatives and fractions',
                  'Constants factor out, sums differentiate term by term'
                ],
                tips: ['The power rule is so fundamental you should be able to apply it instantly. Practice until it becomes automatic.']
              },
              {
                id: 'calc1-ch2-t2-l2',
                title: 'Example: Differentiating Polynomials',
                duration: '10 min',
                type: 'example',
                content: "Let's differentiate f of x equals 4x to the fifth minus 3x cubed plus 7x squared minus 2x plus 9. I'll walk through each term systematically.\n\nFor 4x to the fifth: bring down the 5, multiply by the 4, reduce the exponent. We get 20x to the fourth.\n\nFor negative 3x cubed: bring down the 3, multiply by negative 3, reduce the exponent. We get negative 9x squared.\n\nFor 7x squared: bring down the 2, multiply by 7, reduce the exponent. We get 14x to the first, which is just 14x.\n\nFor negative 2x: the exponent is 1. Bring down the 1, multiply by negative 2, reduce the exponent to zero. We get negative 2 times x to the zero, which is just negative 2.\n\nFor the constant 9: the derivative of any constant is zero. Why? Because a constant doesn't change, so its rate of change is zero.\n\nPutting it all together: f prime of x equals 20x to the fourth minus 9x squared plus 14x minus 2.\n\nThis result tells us the instantaneous rate of change of f at any x value. For instance, at x equals 1, the rate of change is 20 minus 9 plus 14 minus 2, which equals 23. At x equals 0, the rate of change is just negative 2.",
                keyPoints: [
                  'Apply the power rule to each term separately',
                  'Constants factor through, constant terms vanish',
                  'Combine all terms for the final derivative'
                ]
              },
              {
                id: 'calc1-ch2-t2-l3',
                title: 'Product and Quotient Rules',
                duration: '14 min',
                type: 'lesson',
                content: "When you have products or quotients of functions, you need special rules. These are slightly more complex than the power rule but absolutely essential.\n\nThe product rule states: the derivative of f times g equals f prime times g plus f times g prime. In words, differentiate the first and multiply by the second, then add the first multiplied by the derivative of the second.\n\nFor example, to differentiate x squared times sin x, we let f equal x squared and g equal sin x. The derivative is 2x times sin x plus x squared times cos x. You can't simplify further, so that's your answer.\n\nThe quotient rule states: the derivative of f over g equals g times f prime minus f times g prime, all divided by g squared. A helpful mnemonic is low d-high minus high d-low, over the square of what's below.\n\nFor example, to differentiate x squared over x plus 1, we compute: x plus 1 times 2x minus x squared times 1, all over x plus 1 squared. Simplifying the numerator: 2x squared plus 2x minus x squared equals x squared plus 2x. So the final answer is x squared plus 2x over x plus 1 squared, which can also be written as x times x plus 2 over x plus 1 squared.\n\nThese rules take practice to apply correctly. The most common error is forgetting terms or getting signs wrong. Take your time and write out each step.",
                keyPoints: [
                  'Product rule: f prime g plus f g prime',
                  'Quotient rule: low d-high minus high d-low over low squared',
                  'Both rules require keeping track of multiple terms'
                ],
                tips: ['For the quotient rule, always simplify the numerator first before trying to simplify the whole expression.']
              }
            ]
          },
          {
            id: 'calc1-ch2-t3',
            number: '2.3',
            title: 'Chain Rule',
            lessons: [
              {
                id: 'calc1-ch2-t3-l1',
                title: 'The Chain Rule for Composite Functions',
                duration: '16 min',
                type: 'lesson',
                content: "The chain rule is perhaps the most important differentiation technique because it allows us to differentiate composite functions - functions built by plugging one function into another.\n\nIf y equals f of g of x, then dy dx equals f prime of g of x times g prime of x. In Leibniz notation, if y is a function of u and u is a function of x, then dy dx equals dy du times du dx.\n\nLet me give you the intuition. Imagine a chain of relationships: x affects u, and u affects y. The rate at which y changes with respect to x is the rate at which y changes with respect to u, multiplied by the rate at which u changes with respect to x. The changes compound multiplicatively.\n\nHere's a concrete example. Let's find the derivative of y equals the quantity 3x plus 2, raised to the fifth power. We identify the outer function f of u equals u to the fifth, and the inner function g of x equals 3x plus 2.\n\nThe derivative of the outer function is 5u to the fourth. But we have to evaluate this at our inner function, so we get 5 times the quantity 3x plus 2 to the fourth.\n\nThe derivative of the inner function is just 3.\n\nMultiplying these together: dy dx equals 5 times the quantity 3x plus 2 to the fourth, times 3, which equals 15 times the quantity 3x plus 2 to the fourth.\n\nThe chain rule extends to longer chains too. If you have a function of a function of a function, you just multiply all the derivatives together.",
                keyPoints: [
                  'Chain rule: derivative of outer times derivative of inner',
                  'Identify the outer and inner functions first',
                  'Evaluate the outer derivative at the inner function'
                ],
                tips: ['When in doubt, use substitution: let u equal the inner function, find dy du and du dx, then multiply.'],
                visualExamples: [
                  {
                    title: 'The Chain Rule',
                    mainFormula: 'd/dx[f(g(x))] = f\'(g(x)) · g\'(x)',
                    formulaBoxes: [
                      { formula: 'Outer function: f(u) = u⁵', description: 'The "outside" function applied last', highlight: false },
                      { formula: 'Inner function: g(x) = 3x + 2', description: 'The "inside" function evaluated first', highlight: false },
                      { formula: 'Outer derivative: f\'(u) = 5u⁴', description: 'Differentiate the outer function', highlight: false },
                      { formula: 'Inner derivative: g\'(x) = 3', description: 'Differentiate the inner function', highlight: false },
                      { formula: 'Result: 5(3x+2)⁴ · 3 = 15(3x+2)⁴', description: 'Multiply and substitute back', highlight: true }
                    ],
                    annotations: [
                      { text: 'Think: "Derivative of outside × derivative of inside"', position: 'left', arrow: true }
                    ],
                    explanation: 'The chain rule allows you to differentiate composite functions by working from the outside in. Always identify your inner and outer functions first.'
                  }
                ]
              }
            ]
          },
          {
            id: 'calc1-ch2-t4',
            number: '2.4',
            title: 'Implicit Differentiation',
            lessons: [
              {
                id: 'calc1-ch2-t4-l1',
                title: 'Differentiating Implicit Functions',
                duration: '14 min',
                type: 'lesson',
                content: "Sometimes y is not explicitly written as a function of x. For example, the equation x squared plus y squared equals 25 defines a circle, but y is not isolated. We need implicit differentiation.\n\nThe key insight is that we differentiate both sides with respect to x, treating y as a function of x. Whenever we differentiate a term involving y, we multiply by dy dx using the chain rule.\n\nLet's find dy dx for x squared plus y squared equals 25. Differentiating the left side: d dx of x squared is 2x. For y squared, we use the chain rule: d dx of y squared equals 2y times dy dx. The right side is constant, so its derivative is zero.\n\nWe get 2x plus 2y times dy dx equals 0. Now solve for dy dx: 2y times dy dx equals negative 2x, so dy dx equals negative x over y.\n\nThis tells us the slope at any point on the circle. At the point 3 comma 4, the slope is negative 3 over 4. At 4 comma 3, the slope is negative 4 over 3. Notice how the slope depends on both x and y, which makes sense since the same x value can have different y values on a circle.\n\nImplicit differentiation is essential when you cannot or do not want to solve for y explicitly. It's also necessary for equations where solving for y would be extremely complicated.",
                keyPoints: [
                  'Differentiate both sides with respect to x',
                  'Apply chain rule to terms with y: multiply by dy/dx',
                  'Solve the resulting equation for dy/dx'
                ],
                tips: ['When you see y in an equation, think of it as y(x) - a function of x that needs the chain rule.'],
                visualExamples: [
                  {
                    title: 'Implicit Differentiation',
                    mainFormula: 'x² + y² = 25',
                    formulaBoxes: [
                      { formula: 'd/dx(x²) + d/dx(y²) = d/dx(25)', description: 'Differentiate both sides with respect to x', highlight: false },
                      { formula: '2x + 2y(dy/dx) = 0', description: 'Use chain rule for y² term', highlight: true },
                      { formula: 'dy/dx = -x/y', description: 'Solve for dy/dx', highlight: true }
                    ],
                    annotations: [
                      { text: 'y is treated as a function of x, so chain rule applies', position: 'left', arrow: true }
                    ],
                    explanation: 'The derivative depends on BOTH x and y because the same x-value can correspond to multiple y-values (like the top and bottom of a circle).'
                  }
                ]
              }
            ]
          },
          {
            id: 'calc1-ch2-t5',
            number: '2.5',
            title: 'Derivatives of Trigonometric Functions',
            lessons: [
              {
                id: 'calc1-ch2-t5-l1',
                title: 'Trig Derivatives',
                duration: '12 min',
                type: 'lesson',
                content: "Trigonometric functions appear constantly in engineering applications, so knowing their derivatives is essential.\n\nThe two fundamental derivatives are: the derivative of sin x equals cos x, and the derivative of cos x equals negative sin x. These can be proven using the limit definition and some trig identities.\n\nNotice the pattern: sine goes to cosine, and cosine goes to negative sine. If you keep differentiating, you get a cycle: sin, cos, negative sin, negative cos, and back to sin.\n\nFor the other trig functions, use the quotient rule or express them in terms of sine and cosine. The derivative of tan x equals sec squared x. The derivative of cot x equals negative csc squared x. The derivative of sec x equals sec x tan x. The derivative of csc x equals negative csc x cot x.\n\nWhen trig functions are composed with other functions, remember to use the chain rule. For example, the derivative of sin of 3x equals cos of 3x times 3, which is 3 cos 3x. The derivative of cos of x squared equals negative sin of x squared times 2x, which is negative 2x sin of x squared.\n\nThese derivatives come up in oscillation problems, wave equations, signal processing, and many other engineering applications.",
                keyPoints: [
                  'd/dx(sin x) = cos x, d/dx(cos x) = -sin x',
                  'd/dx(tan x) = sec²x, d/dx(sec x) = sec x tan x',
                  'Always apply chain rule for composite trig functions'
                ],
                tips: ['Remember the sine-cosine cycle: sin → cos → -sin → -cos → sin. This pattern repeats every four derivatives.'],
                visualExamples: [
                  {
                    title: 'Trigonometric Derivatives',
                    mainFormula: 'd/dx(sin x) = cos x    d/dx(cos x) = -sin x',
                    formulaBoxes: [
                      { formula: 'd/dx(tan x) = sec²x', description: 'From quotient rule on sin x / cos x', highlight: false },
                      { formula: 'd/dx(sec x) = sec x · tan x', description: 'From d/dx(1/cos x)', highlight: false },
                      { formula: 'd/dx(sin(3x)) = 3cos(3x)', description: 'Chain rule: derivative of outer × derivative of inner', highlight: true }
                    ],
                    annotations: [
                      { text: 'The derivatives cycle: sin → cos → -sin → -cos → sin', position: 'left', arrow: true }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: 'calc1-ch2-t6',
            number: '2.6',
            title: 'Derivatives of Exponential and Logarithmic Functions',
            lessons: [
              {
                id: 'calc1-ch2-t6-l1',
                title: 'Exponential and Log Derivatives',
                duration: '14 min',
                type: 'lesson',
                content: "Exponential and logarithmic functions are fundamental in engineering, modeling everything from population growth to radioactive decay to circuit behavior.\n\nThe natural exponential function e to the x has a remarkable property: it equals its own derivative! The derivative of e to the x is e to the x. This is why e is so special in calculus.\n\nFor a general exponential a to the x where a is positive, the derivative is a to the x times the natural log of a. When a equals e, we get e to the x times ln e, which is e to the x times 1, confirming our first rule.\n\nWith the chain rule: the derivative of e to the u where u is a function of x is e to the u times du dx. For example, the derivative of e to the 3x is e to the 3x times 3.\n\nFor logarithms, the derivative of the natural log ln x is 1 over x. This is fundamental and connects logarithms to integration of 1 over x.\n\nFor a general logarithm log base a of x, the derivative is 1 over x times the natural log of a. This comes from the change of base formula.\n\nWith the chain rule: the derivative of ln u is 1 over u times du dx. The derivative of ln of x squared is 1 over x squared times 2x, which simplifies to 2 over x.",
                keyPoints: [
                  'd/dx(eˣ) = eˣ - the exponential equals its own derivative',
                  'd/dx(aˣ) = aˣ · ln(a) for any base a > 0',
                  'd/dx(ln x) = 1/x, the inverse relationship'
                ],
                tips: ['The base e appears throughout calculus because it makes derivatives simplest. When in doubt, convert to base e.'],
                visualExamples: [
                  {
                    title: 'Exponential & Log Derivatives',
                    mainFormula: 'd/dx(eˣ) = eˣ',
                    formulaBoxes: [
                      { formula: 'd/dx(aˣ) = aˣ · ln(a)', description: 'For any positive base a', highlight: false },
                      { formula: 'd/dx(ln x) = 1/x', description: 'The natural log derivative', highlight: true },
                      { formula: 'd/dx(e^(3x)) = 3e^(3x)', description: 'Chain rule: multiply by derivative of exponent', highlight: false }
                    ],
                    annotations: [
                      { text: 'eˣ is unique: the only function that equals its own derivative!', position: 'left', arrow: true }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'calc1-ch3',
        number: 3,
        title: 'Applications of Derivatives',
        duration: '3hr',
        topics: [
          {
            id: 'calc1-ch3-t1',
            number: '3.1',
            title: 'Related Rates',
            lessons: [
              {
                id: 'calc1-ch3-t1-l1',
                title: 'Introduction to Related Rates',
                duration: '14 min',
                type: 'lesson',
                content: "Related rates problems are real-world applications where multiple quantities are changing with respect to time, and we need to find how fast one quantity is changing based on information about others.\n\nThe key strategy is: first, write an equation that relates all the varying quantities. Then, differentiate both sides with respect to time using the chain rule. Finally, substitute known values and solve for the unknown rate.\n\nLet me give you a classic example. A ladder 10 feet long leans against a wall. The bottom of the ladder is sliding away from the wall at 2 feet per second. How fast is the top of the ladder sliding down the wall when the bottom is 6 feet from the wall?\n\nLet x be the distance from the wall to the bottom of the ladder, and y be the height of the top of the ladder. By the Pythagorean theorem: x squared plus y squared equals 100.\n\nDifferentiating with respect to time: 2x times dx dt plus 2y times dy dt equals 0.\n\nWhen x equals 6, we can find y: 36 plus y squared equals 100, so y equals 8.\n\nWe know dx dt equals 2 feet per second. Substituting: 2 times 6 times 2 plus 2 times 8 times dy dt equals 0. That gives us 24 plus 16 dy dt equals 0, so dy dt equals negative 3/2 feet per second.\n\nThe negative sign indicates the top is moving downward, as expected. The ladder's top is falling at 1.5 feet per second.",
                keyPoints: [
                  'Identify all changing quantities and their rates',
                  'Write an equation relating the quantities',
                  'Differentiate implicitly with respect to time'
                ],
                tips: ['Draw a diagram for every related rates problem. It helps you visualize the relationships and avoid sign errors.']
              }
            ]
          },
          {
            id: 'calc1-ch3-t2',
            number: '3.2',
            title: 'Optimization',
            lessons: [
              {
                id: 'calc1-ch3-t2-l1',
                title: 'Finding Maximum and Minimum Values',
                duration: '18 min',
                type: 'lesson',
                content: "Optimization is about finding the best possible outcome - the maximum profit, the minimum cost, the shortest path, the largest area. Derivatives are the perfect tool for this because extrema occur where the derivative is zero or undefined.\n\nTo find local maxima and minima, we use the first derivative test. Set f prime of x equal to zero and solve - these are your critical points. Then check intervals: if f prime changes from positive to negative, you have a local maximum. If it changes from negative to positive, you have a local minimum.\n\nThe second derivative test is often faster. At a critical point, if f double prime is negative, you have a local maximum - the curve is concave down. If f double prime is positive, you have a local minimum - the curve is concave up.\n\nFor practical optimization problems, follow these steps. First, identify what you want to maximize or minimize. Second, write a function for that quantity. Third, if there are multiple variables, use constraints to reduce to one variable. Fourth, find critical points using the derivative. Fifth, determine which gives the desired maximum or minimum, and verify using either derivative test or by checking boundary values.\n\nRemember: on a closed interval, you must also check endpoints. The absolute maximum or minimum could occur at the boundary, not at a critical point.",
                keyPoints: [
                  'Critical points occur where derivative equals zero or is undefined',
                  'First derivative test: check sign changes',
                  'Second derivative test: negative means max, positive means min'
                ],
                tips: ['In applied problems, make sure your answer makes physical sense. A negative length or a time before the starting point indicates an error.']
              }
            ]
          }
        ]
      },
      {
        id: 'calc1-ch4',
        number: 4,
        title: 'Introduction to Integration',
        duration: '2.5hr',
        topics: [
          {
            id: 'calc1-ch4-t1',
            number: '4.1',
            title: 'Antiderivatives',
            lessons: [
              {
                id: 'calc1-ch4-t1-l1',
                title: 'The Antiderivative Concept',
                duration: '12 min',
                type: 'lesson',
                content: "Integration is the reverse of differentiation. If I give you a derivative and ask you to find the original function, you're finding an antiderivative.\n\nFormally, F is an antiderivative of f if F prime equals f. For example, x squared is an antiderivative of 2x because the derivative of x squared is 2x. But here's the catch: x squared plus 5 is also an antiderivative of 2x, as is x squared minus 17, or x squared plus any constant.\n\nThis is why we write antiderivatives with a plus C. The constant of integration represents that family of functions that all differ by a constant and all have the same derivative. The integral of 2x dx equals x squared plus C.\n\nThe reverse power rule is your main tool: the integral of x to the n dx equals x to the n plus 1 divided by n plus 1, plus C. You increase the exponent by 1 and divide by the new exponent.\n\nOne important exception: this doesn't work when n equals negative 1, because you'd be dividing by zero. The integral of x to the negative 1 dx, which is the integral of 1 over x dx, equals the natural logarithm of the absolute value of x, plus C.\n\nIntegration is trickier than differentiation because there's no universal algorithm. You'll develop intuition for recognizing patterns, but sometimes you'll need special techniques like substitution or integration by parts, which you'll learn in Calculus II.",
                keyPoints: [
                  'Antiderivatives reverse differentiation',
                  'Always include the constant C',
                  'Reverse power rule: increase exponent, divide by new exponent'
                ],
                tips: ['Check your integration by differentiating your answer. You should get back the original function.']
              }
            ]
          },
          {
            id: 'calc1-ch4-t2',
            number: '4.2',
            title: 'Definite Integrals',
            lessons: [
              {
                id: 'calc1-ch4-t2-l1',
                title: 'The Definite Integral and Area',
                duration: '15 min',
                type: 'lesson',
                content: "While an indefinite integral gives you a family of functions, a definite integral gives you a number. The definite integral of f from a to b represents the signed area between the curve and the x-axis.\n\nThe Fundamental Theorem of Calculus connects these two concepts beautifully. It says: if F is any antiderivative of f, then the definite integral of f from a to b equals F of b minus F of a. In other words, to evaluate a definite integral, find any antiderivative, then subtract its value at the lower limit from its value at the upper limit.\n\nLet me demonstrate. To evaluate the integral of x squared from 0 to 3, first find the antiderivative: x cubed over 3. Then compute: 3 cubed over 3 minus 0 cubed over 3, which equals 9 minus 0 equals 9. The area under the parabola from 0 to 3 is exactly 9 square units.\n\nThe signed in signed area is important. Regions below the x-axis contribute negative area. If a curve dips below the axis, that portion subtracts from the total. To find total area regardless of sign, you need to split the integral at points where the function crosses the axis and take absolute values.\n\nDefinite integrals have numerous applications beyond area: work done by a variable force, average value of a function, and much more. The key insight is that integration accumulates quantities - it adds up infinitely many infinitesimally small pieces.",
                keyPoints: [
                  'Definite integral gives signed area under the curve',
                  'Fundamental Theorem: evaluate antiderivative at bounds and subtract',
                  'Area below x-axis counts as negative'
                ],
                tips: ['When computing definite integrals, you can drop the plus C since it cancels when you subtract F of b minus F of a.']
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'calc2',
    title: 'Calculus for Engineers II',
    code: 'MAT 266',
    subject: 'math',
    description: 'Methods of integration, applications of calculus, improper integrals, Taylor series',
    chapters: [
      {
        id: 'calc2-ch1',
        number: 1,
        title: 'Integration Techniques',
        duration: '4hr',
        topics: [
          {
            id: 'calc2-ch1-t1',
            number: '1.1',
            title: 'Integration by Substitution',
            lessons: [
              {
                id: 'calc2-ch1-t1-l1',
                title: 'U-Substitution Method',
                duration: '15 min',
                type: 'lesson',
                content: "U-substitution is the integration counterpart to the chain rule. When you see a composite function, substitution often helps unravel the complexity.\n\nThe idea is to identify an inner function u equals g of x, compute du equals g prime of x dx, and rewrite the integral entirely in terms of u. After integrating, substitute back to get your answer in terms of x.\n\nLet me show you with an example. Consider the integral of 2x times e to the x squared dx. Notice that 2x is exactly the derivative of x squared. Let u equal x squared, so du equals 2x dx.\n\nThe integral becomes the integral of e to the u du, which is simply e to the u plus C. Substituting back: e to the x squared plus C.\n\nNot every integral sets up this perfectly. Sometimes you need to multiply and divide by a constant to make it work. For the integral of x times e to the x squared dx, you'd let u equal x squared, du equals 2x dx. But we only have x dx. No problem: x dx equals du over 2. The integral becomes one-half times the integral of e to the u du, giving one-half e to the x squared plus C.\n\nThe key is recognizing when substitution applies. Look for composite structures where the inner function's derivative appears nearby, even if scaled by a constant.",
                keyPoints: [
                  'Identify inner function u and its derivative',
                  'Rewrite entire integral in terms of u',
                  'Substitute back at the end'
                ],
                tips: ['When the derivative of your u appears multiplied by a constant, factor that constant out of the integral.']
              }
            ]
          },
          {
            id: 'calc2-ch1-t2',
            number: '1.2',
            title: 'Integration by Parts',
            lessons: [
              {
                id: 'calc2-ch1-t2-l1',
                title: 'The Integration by Parts Formula',
                duration: '16 min',
                type: 'lesson',
                content: "Integration by parts is derived from the product rule and helps when you have a product of two different types of functions. The formula is: integral of u dv equals u times v minus integral of v du.\n\nThe challenge is choosing u and dv wisely. A helpful mnemonic is LIATE: choose u in order of Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential. This usually leads to a simpler integral.\n\nLet's integrate x times e to the x dx. Following LIATE, x is algebraic and e to the x is exponential, so u equals x and dv equals e to the x dx. Then du equals dx and v equals e to the x.\n\nApplying the formula: x times e to the x minus the integral of e to the x dx, which equals x times e to the x minus e to the x plus C. We can factor: e to the x times x minus 1 plus C.\n\nSometimes you need to apply integration by parts twice, or set up an equation and solve for the integral. For example, integrating e to the x times sin x requires two applications, and the original integral reappears - you solve for it algebraically.\n\nIntegration by parts is powerful but requires practice to recognize when it's the right approach and how to choose u and dv effectively.",
                keyPoints: [
                  'Formula: integral u dv equals uv minus integral v du',
                  'Use LIATE to choose u: Logs, Inverse trig, Algebraic, Trig, Exponential',
                  'Sometimes requires multiple applications'
                ],
                tips: ['If integration by parts makes the integral more complicated, you probably chose u and dv wrong. Try switching them.']
              }
            ]
          }
        ]
      },
      {
        id: 'calc2-ch2',
        number: 2,
        title: 'Sequences and Series',
        duration: '5hr',
        topics: [
          {
            id: 'calc2-ch2-t1',
            number: '2.1',
            title: 'Infinite Series',
            lessons: [
              {
                id: 'calc2-ch2-t1-l1',
                title: 'Understanding Convergence',
                duration: '14 min',
                type: 'lesson',
                content: "An infinite series is the sum of infinitely many terms. The big question is: does such a sum make sense? Can it have a finite value?\n\nA series converges if the sequence of partial sums approaches a limit. If you keep adding terms and the total gets closer and closer to some number, the series converges to that number. If the partial sums grow without bound or oscillate forever, the series diverges.\n\nThe geometric series is the most important example. The sum from n equals 0 to infinity of a times r to the n equals a divided by 1 minus r, provided the absolute value of r is less than 1. If r is greater than or equal to 1, the series diverges.\n\nFor example, the sum 1 plus one-half plus one-fourth plus one-eighth and so on equals 1 divided by 1 minus one-half, which equals 2. Even though we're adding infinitely many positive numbers, the total is exactly 2.\n\nDetermining convergence is a core skill in this course. We have many tests: the divergence test, comparison test, ratio test, root test, integral test, and more. Each test has situations where it's most useful, and you'll develop intuition for which to try first.",
                keyPoints: [
                  'Series converges if partial sums approach a limit',
                  'Geometric series: a over 1 minus r when absolute r less than 1',
                  'Multiple tests exist for determining convergence'
                ],
                tips: ['Always check the divergence test first: if the terms do not approach zero, the series definitely diverges.']
              }
            ]
          },
          {
            id: 'calc2-ch2-t2',
            number: '2.2',
            title: 'Taylor and Maclaurin Series',
            lessons: [
              {
                id: 'calc2-ch2-t2-l1',
                title: 'Taylor Series Expansions',
                duration: '18 min',
                type: 'lesson',
                content: "Taylor series let us represent functions as infinite polynomials. This is incredibly powerful because polynomials are easy to compute with - they only require addition and multiplication.\n\nThe Taylor series of f centered at a is the sum from n equals 0 to infinity of f to the nth derivative at a, divided by n factorial, times x minus a to the n. When a equals 0, it's called a Maclaurin series.\n\nLet me build the Maclaurin series for e to the x. The zeroth derivative of e to the x at 0 is 1. The first derivative is e to the x, which at 0 is 1. In fact, every derivative of e to the x equals e to the x, so every derivative at 0 equals 1.\n\nThe series is: 1 plus x plus x squared over 2 factorial plus x cubed over 3 factorial plus x to the fourth over 4 factorial, and so on. This equals e to the x for all values of x.\n\nSimilarly, the Maclaurin series for sin x is: x minus x cubed over 3 factorial plus x to the fifth over 5 factorial minus x to the seventh over 7 factorial, and so on. For cos x: 1 minus x squared over 2 factorial plus x to the fourth over 4 factorial minus x to the sixth over 6 factorial, continuing the pattern.\n\nTaylor series are used extensively in physics and engineering for approximating complicated functions. Truncating after a few terms gives polynomial approximations that are accurate near the center point.",
                keyPoints: [
                  'Taylor series: infinite polynomial representation of a function',
                  'Coefficients involve derivatives at the center point',
                  'Maclaurin series is Taylor series centered at zero'
                ],
                tips: ['Memorize the Maclaurin series for e to the x, sin x, and cos x. They appear constantly in engineering applications.']
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'calc3',
    title: 'Calculus for Engineers III',
    code: 'MAT 267',
    subject: 'math',
    description: 'Vector-valued functions, partial derivatives, multiple integration',
    chapters: [
      {
        id: 'calc3-ch1',
        number: 1,
        title: 'Vectors and 3D Space',
        duration: '3hr',
        topics: [
          {
            id: 'calc3-ch1-t1',
            number: '1.1',
            title: 'Vectors in Three Dimensions',
            lessons: [
              {
                id: 'calc3-ch1-t1-l1',
                title: 'Introduction to 3D Vectors',
                duration: '14 min',
                type: 'lesson',
                content: "Welcome to multivariable calculus. We're now extending everything you learned in Calculus I and II to functions of multiple variables, and that starts with understanding vectors in three-dimensional space.\n\nA vector in 3D has three components: an x-component, a y-component, and a z-component. We write it as angle brackets a, b, c or as ai plus bj plus ck, where i, j, and k are the unit vectors along the three coordinate axes.\n\nVector operations work component by component. To add vectors, add corresponding components. To multiply by a scalar, multiply each component by that scalar. The magnitude of a vector a, b, c is the square root of a squared plus b squared plus c squared.\n\nThe dot product of two vectors gives a scalar: a dot b equals a1 b1 plus a2 b2 plus a3 b3. Geometrically, this equals the magnitude of a times the magnitude of b times the cosine of the angle between them. The dot product is zero when vectors are perpendicular.\n\nThe cross product of two vectors gives another vector: a cross b produces a vector perpendicular to both a and b. Its magnitude equals the area of the parallelogram formed by a and b. The cross product is crucial in physics for torque, angular momentum, and magnetic forces.\n\nMastering these vector operations is essential for everything else in this course: gradient vectors, directional derivatives, surface integrals, and much more.",
                keyPoints: [
                  '3D vectors have three components',
                  'Dot product gives a scalar, relates to angle',
                  'Cross product gives a perpendicular vector'
                ],
                tips: ['Remember: dot product for projections and angles, cross product for perpendicular vectors and areas.']
              }
            ]
          }
        ]
      },
      {
        id: 'calc3-ch2',
        number: 2,
        title: 'Partial Derivatives',
        duration: '4hr',
        topics: [
          {
            id: 'calc3-ch2-t1',
            number: '2.1',
            title: 'Functions of Several Variables',
            lessons: [
              {
                id: 'calc3-ch2-t1-l1',
                title: 'Partial Differentiation',
                duration: '16 min',
                type: 'lesson',
                content: "When a function depends on multiple variables, we differentiate with respect to one variable while treating the others as constants. This is called a partial derivative.\n\nFor a function f of x and y, the partial derivative with respect to x is written as partial f over partial x or f sub x. You differentiate as if y were just a constant. Similarly, partial f over partial y treats x as constant.\n\nLet me demonstrate with f of x, y equals x squared y plus 3xy cubed minus y squared. To find f sub x, treat y as constant: the derivative of x squared y is 2xy, the derivative of 3xy cubed is 3y cubed, and y squared has no x so its derivative is zero. Thus f sub x equals 2xy plus 3y cubed.\n\nTo find f sub y, treat x as constant: derivative of x squared y is x squared, derivative of 3xy cubed is 9xy squared, derivative of y squared is 2y. Thus f sub y equals x squared plus 9xy squared minus 2y.\n\nPartial derivatives have geometric interpretations. If z equals f of x, y describes a surface, then f sub x at a point gives the slope in the x-direction holding y fixed, and f sub y gives the slope in the y-direction holding x fixed.\n\nThe gradient vector combines all partial derivatives: gradient f equals the vector f sub x, f sub y. This vector points in the direction of steepest increase of f, and its magnitude gives the rate of increase in that direction.",
                keyPoints: [
                  'Partial derivative: differentiate one variable, hold others constant',
                  'Each partial gives slope in that coordinate direction',
                  'Gradient combines partial derivatives into a direction of steepest ascent'
                ],
                tips: ['When computing partial derivatives, explicitly write out which variables you are treating as constants. This prevents careless errors.']
              }
            ]
          }
        ]
      },
      {
        id: 'calc3-ch3',
        number: 3,
        title: 'Multiple Integrals',
        duration: '4hr',
        topics: [
          {
            id: 'calc3-ch3-t1',
            number: '3.1',
            title: 'Double Integrals',
            lessons: [
              {
                id: 'calc3-ch3-t1-l1',
                title: 'Evaluating Double Integrals',
                duration: '18 min',
                type: 'lesson',
                content: "Just as single integrals give area under a curve, double integrals give volume under a surface. You integrate a function of two variables over a region in the xy-plane.\n\nWe evaluate double integrals as iterated integrals - integrating one variable at a time. For a rectangular region from a to b in x and from c to d in y, the double integral of f of x, y is computed as the integral from a to b of the integral from c to d of f of x, y dy dx. You integrate with respect to y first treating x as constant, then integrate the result with respect to x.\n\nFor non-rectangular regions, the bounds become functions. If the region is bounded below by y equals g1 of x and above by y equals g2 of x, you integrate y from g1 to g2 first, with x bounds as constants.\n\nChanging the order of integration is sometimes necessary. A double integral can be written dx dy or dy dx, and sometimes one order is much easier to evaluate than the other. To switch, you need to redescribe the region with the new inner variable.\n\nDouble integrals compute more than volume. With the integrand equal to 1, you get the area of the region. With a density function, you get mass. With appropriate setups, you can find centers of mass, moments of inertia, and probabilities.",
                keyPoints: [
                  'Double integrals give volume under surfaces',
                  'Evaluate as iterated integrals, one variable at a time',
                  'Order of integration can be changed if beneficial'
                ],
                tips: ['Sketch the region before setting up bounds. Understanding the geometry prevents bound errors.']
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== PHYSICS ====================
  {
    id: 'physics1',
    title: 'University Physics I: Mechanics',
    code: 'PHY 121',
    subject: 'physics',
    description: 'Classical mechanics, motion, forces, energy, and momentum',
    chapters: [
      {
        id: 'phys1-ch1',
        number: 1,
        title: 'Measurement and Units',
        duration: '1hr',
        topics: [
          {
            id: 'phys1-ch1-t1',
            number: '1.1',
            title: 'SI Units and Dimensional Analysis',
            lessons: [
              {
                id: 'phys1-ch1-t1-l1',
                title: 'The International System of Units',
                duration: '10 min',
                type: 'lesson',
                content: "Physics is a quantitative science, and for measurements to be meaningful, we need a universal system of units. The International System, abbreviated SI from the French Système International, provides this standard.\n\nThe SI system has seven base units, but for mechanics we primarily use three: the meter for length, the kilogram for mass, and the second for time. All other mechanical quantities are derived from these.\n\nVelocity is meters per second. Acceleration is meters per second squared, meaning velocity change per unit time. Force, measured in Newtons, is kilogram-meters per second squared - this comes directly from Newton's second law, F equals ma. Energy and work, measured in Joules, are kilogram-meters squared per second squared.\n\nDimensional analysis is a powerful problem-checking technique. Every equation in physics must be dimensionally consistent - you can only add or equate quantities with the same dimensions. If you calculate a velocity and your answer has units of kilograms, you've made an error.\n\nYou can also use dimensional analysis to guess formulas. For example, what's the period of a pendulum? It could depend on length L, mass m, and gravitational acceleration g. The only combination giving units of time is the square root of L over g, and indeed the period formula is 2 pi times the square root of L over g. The mass doesn't appear!",
                keyPoints: [
                  'SI base units for mechanics: meter, kilogram, second',
                  'Derived units come from combinations of base units',
                  'Dimensional analysis checks equation validity'
                ],
                tips: ['Always check that your final answer has the correct units. This single habit will catch many calculation errors.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=hQpQ0hxVNTg',
                  embedType: 'youtube',
                  description: 'Crash Course Physics - SI Units'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'phys1-ch2',
        number: 2,
        title: 'Vectors',
        duration: '1.5hr',
        topics: [
          {
            id: 'phys1-ch2-t1',
            number: '2.1',
            title: 'Vector Fundamentals',
            lessons: [
              {
                id: 'phys1-ch2-t1-l1',
                title: 'Scalars Versus Vectors',
                duration: '12 min',
                type: 'lesson',
                content: "In physics, we work with two types of quantities. Scalars have only magnitude - a size or amount. Temperature, mass, time, and speed are scalars. If someone asks how much you weigh, a single number answers completely.\n\nVectors have both magnitude and direction. Displacement, velocity, acceleration, and force are vectors. If someone asks which way you traveled, just saying 5 miles isn't enough - you need to specify north, east, or some other direction.\n\nWe represent vectors graphically as arrows. The arrow's length represents magnitude, and it points in the direction of the vector. When adding vectors graphically, we use the head-to-tail method: place the tail of the second vector at the head of the first, and draw the resultant from the tail of the first to the head of the last.\n\nFor calculations, we decompose vectors into components. A 2D vector can be written as v equals vx i plus vy j, where i and j are unit vectors along the x and y axes. The components vx and vy are related to the magnitude and angle by: vx equals v cosine theta, vy equals v sine theta, and v equals the square root of vx squared plus vy squared.\n\nVector addition by components is straightforward: add the x-components together and add the y-components together. This method scales easily to three dimensions and any number of vectors.",
                keyPoints: [
                  'Scalars: magnitude only. Vectors: magnitude and direction',
                  'Vectors add head-to-tail graphically',
                  'Component form: vx equals v cosine theta, vy equals v sine theta'
                ],
                tips: ['Always draw a diagram showing your coordinate system and vector components. This prevents sign errors.']
              }
            ]
          }
        ]
      },
      {
        id: 'phys1-ch3',
        number: 3,
        title: 'Kinematics: Motion in One and Two Dimensions',
        duration: '4hr',
        topics: [
          {
            id: 'phys1-ch3-t1',
            number: '3.1',
            title: 'Motion in One Dimension',
            lessons: [
              {
                id: 'phys1-ch3-t1-l1',
                title: 'Position, Velocity, and Acceleration',
                duration: '15 min',
                type: 'lesson',
                content: "Kinematics is the description of motion without worrying about what causes it. We define three key quantities: position tells us where an object is, velocity tells us how fast and in what direction it's moving, and acceleration tells us how the velocity is changing.\n\nPosition, denoted x or r, is measured relative to a chosen origin. It can be positive or negative depending on which side of the origin you are.\n\nVelocity is the rate of change of position. Average velocity is displacement divided by time interval: delta x over delta t. Instantaneous velocity is the derivative of position with respect to time: v equals dx over dt. Velocity is a vector - positive usually means rightward or upward.\n\nAcceleration is the rate of change of velocity: a equals dv over dt. Positive acceleration can mean speeding up in the positive direction or slowing down in the negative direction - what matters is whether velocity is becoming more positive or more negative.\n\nFor constant acceleration, we have the kinematic equations. These relate position, velocity, acceleration, and time:\nv equals v0 plus at.\nx equals x0 plus v0 t plus one-half a t squared.\nv squared equals v0 squared plus 2a delta x.\n\nThese equations are your tools for solving any constant-acceleration problem. Identify your knowns, choose the equation that connects them to your unknown, and solve.",
                keyPoints: [
                  'Position: where. Velocity: rate of position change. Acceleration: rate of velocity change',
                  'All three can be positive, negative, or zero independently',
                  'Kinematic equations apply only when acceleration is constant'
                ],
                tips: ['In problem solving, carefully define your positive direction first and stick to it throughout.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=ZM8ECpBuQYE',
                  embedType: 'youtube',
                  description: 'Physics - Motion in One Dimension'
                }
              },
              {
                id: 'phys1-ch3-t1-l2',
                title: 'Example: Free Fall',
                duration: '12 min',
                type: 'example',
                content: "A ball is thrown upward from a height of 2 meters with an initial velocity of 15 meters per second. Let's find the maximum height and the time to hit the ground.\n\nFirst, I'll establish my reference frame. Let positive y be upward, with the origin at ground level. So y0 equals 2 meters, v0 equals positive 15 meters per second, and acceleration a equals negative 9.8 meters per second squared because gravity pulls downward.\n\nAt maximum height, the velocity momentarily equals zero. Using v equals v0 plus at: 0 equals 15 minus 9.8t, so t equals 1.53 seconds to reach maximum height.\n\nTo find maximum height, use y equals y0 plus v0 t plus one-half a t squared: y equals 2 plus 15 times 1.53 minus one-half times 9.8 times 1.53 squared. That gives y equals 2 plus 22.95 minus 11.47 equals 13.48 meters.\n\nTo find when it hits the ground, set y equals 0: 0 equals 2 plus 15t minus 4.9 t squared. Using the quadratic formula: t equals negative 15 plus or minus the square root of 225 plus 39.2, all divided by negative 9.8. The positive root is t equals 3.19 seconds.\n\nWe can verify: at t equals 3.19 seconds, y equals 2 plus 15 times 3.19 minus 4.9 times 3.19 squared, which indeed gives approximately zero.",
                keyPoints: [
                  'Define coordinate system and sign convention clearly',
                  'At maximum height, velocity equals zero',
                  'Use kinematic equations systematically'
                ]
              }
            ]
          },
          {
            id: 'phys1-ch3-t2',
            number: '3.2',
            title: 'Projectile Motion',
            lessons: [
              {
                id: 'phys1-ch3-t2-l1',
                title: 'Two-Dimensional Motion Under Gravity',
                duration: '16 min',
                type: 'lesson',
                content: "Projectile motion is the motion of an object subject only to gravity, moving in two dimensions. The key insight is that horizontal and vertical motions are independent - they don't affect each other.\n\nHorizontally, there's no acceleration, so the object moves at constant velocity: x equals x0 plus vx t. Whatever horizontal velocity you start with, you keep.\n\nVertically, the object undergoes free fall: y equals y0 plus vy0 t minus one-half g t squared, and vy equals vy0 minus gt. The vertical motion is exactly like we studied before.\n\nTo analyze projectile motion, decompose the initial velocity into components. If the initial speed is v0 at angle theta above horizontal: vx0 equals v0 cosine theta, and vy0 equals v0 sine theta.\n\nThe trajectory is a parabola. For an object launched from and landing at the same height, the range formula is R equals v0 squared sine 2 theta over g. Maximum range occurs at 45 degrees, and complementary angles like 30 and 60 degrees give the same range.\n\nIn real projectile problems, list your x and y equations separately. Time connects the two: when you solve for time in one dimension, you can use that value in the other dimension. This is how you find where a projectile lands or its height at a certain horizontal distance.",
                keyPoints: [
                  'Horizontal: constant velocity. Vertical: constant acceleration',
                  'Decompose initial velocity: vx0 equals v0 cosine theta, vy0 equals v0 sine theta',
                  'Time links horizontal and vertical equations'
                ],
                tips: ['Make a table with separate columns for x and y motion. This organization prevents mixing up components.']
              }
            ]
          }
        ]
      },
      {
        id: 'phys1-ch4',
        number: 4,
        title: "Newton's Laws of Motion",
        duration: '5hr',
        topics: [
          {
            id: 'phys1-ch4-t1',
            number: '4.1',
            title: 'Forces and Free Body Diagrams',
            lessons: [
              {
                id: 'phys1-ch4-t1-l1',
                title: 'Drawing Free Body Diagrams',
                duration: '12 min',
                type: 'lesson',
                content: "A free body diagram is your most important problem-solving tool in mechanics. It shows all forces acting on a single object, which lets you apply Newton's laws correctly.\n\nTo draw a free body diagram, first isolate the object of interest. Represent it as a dot or simple shape. Then identify and draw every force acting on that object, starting from the center and pointing outward.\n\nCommon forces include: weight, which always points straight down with magnitude mg; normal force, perpendicular to any surface the object contacts, pointing away from the surface; tension, along any rope or string, pulling on the object; friction, parallel to the surface, opposing relative motion or impending motion; applied forces from pushes or pulls.\n\nCrucial tip: only draw forces acting ON your object, not forces the object exerts on others. If a person pushes a box, the person's push appears on the box's free body diagram, but the box's push-back on the person does not.\n\nOnce your diagram is complete, choose coordinate axes aligned with the motion or the forces. Typically, align one axis with the acceleration direction. Then write Newton's second law component-wise: sum of Fx equals m ax, sum of Fy equals m ay. This gives you equations to solve for unknown forces or accelerations.",
                keyPoints: [
                  'Isolate the object; draw all forces ON it',
                  'Common forces: weight, normal, tension, friction, applied',
                  'Choose axes aligned with motion direction'
                ],
                tips: ['Before writing equations, count forces and make sure each one appears exactly once on your diagram.']
              }
            ]
          },
          {
            id: 'phys1-ch4-t2',
            number: '4.2',
            title: "Newton's Three Laws",
            lessons: [
              {
                id: 'phys1-ch4-t2-l1',
                title: 'The Laws of Motion',
                duration: '18 min',
                type: 'lesson',
                content: "Newton's three laws form the foundation of classical mechanics. Understanding them deeply is essential for all of physics and engineering.\n\nThe first law, the law of inertia, states: an object remains at rest or in uniform motion in a straight line unless acted upon by a net external force. This defines what a force does - it changes motion. An object at rest stays at rest, and an object moving keeps moving at constant velocity, unless a force intervenes.\n\nThe second law quantifies the relationship between force and motion: the net force on an object equals its mass times its acceleration. F equals ma. More force means more acceleration. More mass means less acceleration for the same force. This law applies component by component: Fx equals m ax and Fy equals m ay.\n\nThe third law states: whenever one object exerts a force on a second object, the second object exerts an equal and opposite force on the first. These are called action-reaction pairs. Important: they act on different objects! When you stand on the floor, your weight pushes down on the floor, and the floor's normal force pushes up on you. These forces are equal in magnitude and opposite in direction.\n\nA common misconception is thinking action-reaction pairs cancel. They don't, because they act on different objects. For an object in equilibrium, it's the forces acting on that single object that must sum to zero, not action-reaction pairs.",
                keyPoints: [
                  'First law: objects maintain their state of motion without net force',
                  'Second law: F equals ma - force changes motion',
                  'Third law: action-reaction pairs are equal, opposite, on different objects'
                ],
                tips: ['When confused about the third law, ask: what object is this force acting ON? The reaction force acts on a different object.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=kKKM8Y-u7ds',
                  embedType: 'youtube',
                  description: 'Crash Course Physics - Newton\'s Laws'
                }
              },
              {
                id: 'phys1-ch4-t2-l2',
                title: 'Example: Connected Objects',
                duration: '14 min',
                type: 'example',
                content: "Two blocks are connected by a light rope over a frictionless pulley. Block A has mass 5 kilograms and sits on a frictionless table. Block B has mass 3 kilograms and hangs off the edge. Find the acceleration and the tension in the rope.\n\nI'll draw free body diagrams for each block separately.\n\nFor block A on the table: weight mA g downward, normal force N upward, tension T to the right toward the pulley. The vertical forces balance, so we focus on horizontal: sum Fx equals mA a gives T equals 5a.\n\nFor block B hanging: weight mB g downward, tension T upward. Taking downward as positive for this block since it accelerates down: sum Fy equals mB a gives 3g minus T equals 3a. With g equals 9.8: 29.4 minus T equals 3a.\n\nNow I have two equations: T equals 5a and 29.4 minus T equals 3a. Substituting: 29.4 minus 5a equals 3a, so 29.4 equals 8a, giving a equals 3.675 meters per second squared.\n\nThe tension is T equals 5 times 3.675 equals 18.375 Newtons.\n\nLet's check: block B's net force is 29.4 minus 18.375 equals 11.025 Newtons. Divided by 3 kilograms gives 3.675 meters per second squared. It matches!\n\nNotice the tension is less than block B's weight. If it weren't, block B couldn't accelerate downward.",
                keyPoints: [
                  'Draw separate free body diagrams for each object',
                  'The rope transmits the same tension to both ends',
                  'Connected objects have the same magnitude of acceleration'
                ]
              }
            ]
          },
          {
            id: 'phys1-ch4-t3',
            number: '4.3',
            title: 'Friction',
            lessons: [
              {
                id: 'phys1-ch4-t3-l1',
                title: 'Static and Kinetic Friction',
                duration: '14 min',
                type: 'lesson',
                content: "Friction is a force that opposes relative motion between surfaces in contact. Understanding friction is crucial because it's present in nearly every real-world scenario.\n\nThere are two types. Static friction keeps surfaces from sliding against each other. It adjusts its value to prevent motion, up to a maximum. The maximum static friction is f sub s max equals mu sub s times N, where mu sub s is the coefficient of static friction and N is the normal force.\n\nKinetic friction acts when surfaces are sliding. Its magnitude is fixed: f sub k equals mu sub k times N. The coefficient of kinetic friction mu sub k is typically smaller than mu sub s, which is why it's harder to start something sliding than to keep it sliding.\n\nImportant: friction's direction always opposes the relative motion or tendency toward relative motion. If a box tends to slide right, friction points left. If surfaces are sliding and the object moves right, kinetic friction points left.\n\nFriction depends on the normal force, not on the apparent contact area. A brick lying flat has the same friction as a brick standing on end, as long as the normal force is the same. This might seem counterintuitive, but it's been verified experimentally countless times.\n\nIn problems, first determine whether static or kinetic friction applies. If surfaces aren't sliding, use static friction. If they are sliding, use kinetic friction. Check your assumption at the end - if you assumed static but calculated a friction larger than the maximum, the object must actually be sliding.",
                keyPoints: [
                  'Static friction prevents sliding, up to a maximum',
                  'Kinetic friction acts during sliding, smaller than maximum static',
                  'Friction is proportional to normal force: f equals mu N'
                ],
                tips: ['When you are not sure if an object slides, assume it does not, calculate friction, and check if it exceeds the maximum. If so, it actually slides.']
              }
            ]
          }
        ]
      },
      {
        id: 'phys1-ch5',
        number: 5,
        title: 'Energy and Work',
        duration: '4hr',
        topics: [
          {
            id: 'phys1-ch5-t1',
            number: '5.1',
            title: 'Work and Kinetic Energy',
            lessons: [
              {
                id: 'phys1-ch5-t1-l1',
                title: 'The Work-Energy Theorem',
                duration: '16 min',
                type: 'lesson',
                content: "Energy methods provide an alternative to Newton's laws for analyzing motion. They're often easier when you care about speeds and positions, not about time.\n\nWork is defined as force times displacement times the cosine of the angle between them: W equals F d cos theta. In vector notation, work equals F dot d. Work is a scalar measured in Joules. It's positive when the force has a component in the direction of motion, negative when the force opposes motion, and zero when perpendicular to motion.\n\nKinetic energy is the energy of motion: K equals one-half m v squared. An object moving faster or with more mass has more kinetic energy.\n\nThe work-energy theorem connects these: the net work done on an object equals its change in kinetic energy. W net equals delta K equals K final minus K initial equals one-half m v final squared minus one-half m v initial squared.\n\nThis is powerful. If you know the net work done, you can find the final speed without knowing details about acceleration or time. Conversely, if you know initial and final speeds, you can find the net work done.\n\nFor example, to stop a car with brakes, kinetic friction does negative work, removing kinetic energy until the car stops. If the initial kinetic energy is one-half m v squared, and friction force f acts over stopping distance d, then negative fd equals zero minus one-half m v squared. Solve for d to find stopping distance.",
                keyPoints: [
                  'Work: W equals F d cos theta, measured in Joules',
                  'Kinetic energy: K equals one-half m v squared',
                  'Work-energy theorem: net work equals change in kinetic energy'
                ],
                tips: ['When multiple forces act, calculate work done by each force separately, then add them to get net work.']
              }
            ]
          },
          {
            id: 'phys1-ch5-t2',
            number: '5.2',
            title: 'Potential Energy and Conservation',
            lessons: [
              {
                id: 'phys1-ch5-t2-l1',
                title: 'Conservation of Mechanical Energy',
                duration: '18 min',
                type: 'lesson',
                content: "Potential energy is stored energy due to position or configuration. Gravitational potential energy near Earth's surface is U equals mgh, where h is height above some reference level. Spring potential energy is U equals one-half k x squared, where x is compression or extension from equilibrium.\n\nMechanical energy is the sum of kinetic and potential energy: E equals K plus U. For systems with only conservative forces like gravity and springs, mechanical energy is conserved: E initial equals E final.\n\nThis gives us a powerful problem-solving approach. Instead of tracking forces and accelerations through complex paths, we just compare initial and final states. If a ball is thrown upward with initial speed v0, we can find its maximum height without kinematics: one-half m v0 squared plus mgh initial equals zero plus mgh final. The speed at maximum height is zero, so solving for h final minus h initial gives v0 squared over 2g.\n\nConservation fails when non-conservative forces like friction are present. Friction converts mechanical energy to thermal energy, which isn't recoverable. In such cases, we write E initial plus W other equals E final, where W other accounts for work by non-conservative forces.\n\nEnergy bar charts are helpful visualization tools. Draw bars representing each energy type at initial and final states. Conservation means the total bar height stays the same. If it decreases, something removed energy from the system.",
                keyPoints: [
                  'Potential energy: gravitational mgh, spring one-half k x squared',
                  'Conservation: K plus U is constant if only conservative forces act',
                  'With friction, some mechanical energy converts to thermal'
                ],
                tips: ['Choose your reference height wisely. The ground or the lowest point in the problem often simplifies calculations.']
              }
            ]
          }
        ]
      },
      {
        id: 'phys1-ch6',
        number: 6,
        title: 'Momentum and Collisions',
        duration: '3hr',
        topics: [
          {
            id: 'phys1-ch6-t1',
            number: '6.1',
            title: 'Linear Momentum',
            lessons: [
              {
                id: 'phys1-ch6-t1-l1',
                title: 'Impulse and Momentum Conservation',
                duration: '16 min',
                type: 'lesson',
                content: "Momentum is another conserved quantity that's especially useful for collisions and explosions. Linear momentum p equals mass times velocity: p equals mv. It's a vector pointing in the direction of motion.\n\nNewton's second law can be rewritten as F equals dp over dt. Force is the rate of change of momentum. The impulse J is force times time: J equals F delta t, and it equals the change in momentum: J equals delta p.\n\nIn a collision, two objects exert equal and opposite forces on each other by Newton's third law. The impulses are also equal and opposite, so any momentum gained by one object is lost by the other. The total momentum is conserved: p1 initial plus p2 initial equals p1 final plus p2 final.\n\nMomentum conservation is a vector equation, so it applies component by component. In two dimensions, you write separate x and y momentum conservation equations.\n\nCollisions are classified by what happens to kinetic energy. In elastic collisions, kinetic energy is conserved along with momentum. In inelastic collisions, kinetic energy decreases - some energy goes to deformation, sound, or heat. Perfectly inelastic collisions are those where objects stick together, losing the maximum kinetic energy possible while still conserving momentum.\n\nMomentum methods are essential when forces are difficult to measure directly, like the brief intense forces during a collision. Conservation lets us predict outcomes without knowing the force details.",
                keyPoints: [
                  'Momentum p equals mv, a vector quantity',
                  'Impulse equals change in momentum: J equals delta p',
                  'Total momentum is conserved in all collisions'
                ],
                tips: ['In collision problems, define a positive direction first, then carefully track positive and negative velocities.']
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'physics2',
    title: 'University Physics II: Electricity & Magnetism',
    code: 'PHY 131',
    subject: 'physics',
    description: 'Electric charge, fields, potential, circuits, magnetism, and electromagnetic waves',
    chapters: [
      {
        id: 'phys2-ch1',
        number: 1,
        title: 'Electric Charge and Fields',
        duration: '4hr',
        topics: [
          {
            id: 'phys2-ch1-t1',
            number: '1.1',
            title: 'Coulomb\'s Law',
            lessons: [
              {
                id: 'phys2-ch1-t1-l1',
                title: 'Electric Charge and Force',
                duration: '16 min',
                type: 'lesson',
                content: "Electric charge is a fundamental property of matter. There are two types: positive and negative. Like charges repel, opposite charges attract. The SI unit is the Coulomb, abbreviated C.\n\nThe magnitude of the electric force between two point charges is given by Coulomb's law: F equals k times the absolute value of q1 times q2, divided by r squared. The constant k equals 8.99 times 10 to the 9 Newton-meters squared per Coulomb squared.\n\nThis looks very similar to Newton's gravitational law, but there are key differences. Gravity only attracts; electric forces can attract or repel. Gravity is extremely weak compared to the electric force - a single electron is attracted electrically to a proton about 10 to the 39 times more strongly than gravitationally.\n\nCharge is quantized: it comes in discrete amounts. The fundamental unit is the electron charge e equals 1.6 times 10 to the negative 19 Coulombs. Any observable charge is an integer multiple of e.\n\nCharge is also conserved. In any process, the total charge doesn't change. When you rub a balloon on your hair, electrons transfer from hair to balloon. The balloon becomes negative, your hair becomes equally positive. No charge was created - it just moved.\n\nFor multiple charges, forces add vectorially. Find the force from each other charge using Coulomb's law, then add all force vectors using component addition.",
                keyPoints: [
                  'Two types of charge: positive and negative',
                  'Coulomb law: F equals k q1 q2 over r squared',
                  'Charge is quantized in units of e and conserved'
                ],
                tips: ['Remember: force is a vector. Always compute magnitude from Coulomb law, then determine direction from attract or repel.']
              }
            ]
          },
          {
            id: 'phys2-ch1-t2',
            number: '1.2',
            title: 'Electric Field',
            lessons: [
              {
                id: 'phys2-ch1-t2-l1',
                title: 'The Electric Field Concept',
                duration: '14 min',
                type: 'lesson',
                content: "The electric field is a way of describing how a charge affects the space around it. Instead of calculating force between every pair of charges directly, we say a charge creates a field, and other charges experience force because they are in that field.\n\nThe electric field E at a point is defined as the force per unit positive charge: E equals F over q. Units are Newtons per Coulomb, equivalent to volts per meter. The field is a vector; it points in the direction a positive charge would be pushed.\n\nFor a point charge Q, the field at distance r is E equals k Q over r squared. The field points away from positive charges and toward negative charges.\n\nFor multiple charges, fields add vectorially just like forces. Calculate the field contribution from each charge at your point of interest, then add them as vectors.\n\nElectric field lines are a visualization tool. They start on positive charges and end on negative charges. The density of lines indicates field strength. Lines never cross because the field has a unique direction at each point.\n\nA key application: in a uniform field, like between two large parallel plates, a charged particle experiences constant force. It accelerates uniformly, and we can apply kinematics just like for gravity. This is the principle behind CRT televisions and particle accelerators.",
                keyPoints: [
                  'Electric field: force per unit positive charge',
                  'Point charge field: E equals k Q over r squared',
                  'Field lines: away from positive, toward negative'
                ],
                tips: ['When finding net field from multiple charges, draw the field vector from each charge at your point of interest, then add them component by component.']
              }
            ]
          }
        ]
      },
      {
        id: 'phys2-ch2',
        number: 2,
        title: 'Electric Potential',
        duration: '3hr',
        topics: [
          {
            id: 'phys2-ch2-t1',
            number: '2.1',
            title: 'Potential and Voltage',
            lessons: [
              {
                id: 'phys2-ch2-t1-l1',
                title: 'Electric Potential Energy and Voltage',
                duration: '16 min',
                type: 'lesson',
                content: "Electric potential energy works like gravitational potential energy. Just as a mass has potential energy due to its position in a gravitational field, a charge has potential energy due to its position in an electric field.\n\nThe electric potential V at a point is the potential energy per unit charge: V equals U over q. Units are volts, where one volt equals one Joule per Coulomb. Potential is a scalar, not a vector, which makes it easier to work with than fields.\n\nFor a point charge Q, the potential at distance r is V equals k Q over r. Note there's no squared in the denominator - that's a key difference from the field equation. Potential is positive near positive charges and negative near negative charges.\n\nThe voltage between two points is the potential difference: delta V equals V final minus V initial. When a charge q moves through a potential difference delta V, its potential energy changes by delta U equals q delta V. If the charge moves freely, this potential energy becomes kinetic energy.\n\nA useful unit in atomic physics: the electron-volt, abbreviated eV. One eV is the energy gained by an electron accelerating through one volt: 1 eV equals 1.6 times 10 to the negative 19 Joules.\n\nEquipotential surfaces are surfaces of constant potential. They're always perpendicular to electric field lines. No work is done moving a charge along an equipotential surface.",
                keyPoints: [
                  'Electric potential: potential energy per unit charge, measured in volts',
                  'Point charge potential: V equals k Q over r',
                  'Voltage is potential difference: delta V equals V final minus V initial'
                ],
                tips: ['Potential is a scalar, so you can add potentials from multiple charges arithmetically without worrying about directions.']
              }
            ]
          }
        ]
      },
      {
        id: 'phys2-ch3',
        number: 3,
        title: 'DC Circuits',
        duration: '4hr',
        topics: [
          {
            id: 'phys2-ch3-t1',
            number: '3.1',
            title: 'Current, Resistance, and Ohm\'s Law',
            lessons: [
              {
                id: 'phys2-ch3-t1-l1',
                title: 'Basic Circuit Concepts',
                duration: '18 min',
                type: 'lesson',
                content: "Electric current is the flow of charge. Current I is defined as charge per unit time: I equals delta Q over delta t. The unit is the ampere, where one ampere equals one Coulomb per second.\n\nConventionally, current direction is defined as the direction positive charges would flow, which is opposite to electron flow. In a wire, electrons actually move from negative to positive terminal, but we say current flows from positive to negative.\n\nResistance measures how much a component opposes current flow. Ohm's law states that voltage across a resistor equals current times resistance: V equals IR. Units are ohms, where one ohm equals one volt per ampere.\n\nResistance depends on the material and geometry: R equals rho L over A, where rho is resistivity, L is length, and A is cross-sectional area. Longer wires have more resistance; thicker wires have less.\n\nPower in circuits is P equals IV. For a resistor, this becomes P equals I squared R or P equals V squared over R. Power dissipated in a resistor converts to heat - this is why high-current appliances get hot.\n\nResistors in series add directly: R total equals R1 plus R2 plus and so on. The same current flows through all. In parallel, reciprocals add: 1 over R total equals 1 over R1 plus 1 over R2 plus and so on. Each branch has the same voltage.",
                keyPoints: [
                  'Current: charge flow per time, in amperes',
                  'Ohm law: V equals IR',
                  'Series: resistances add. Parallel: reciprocals add'
                ],
                tips: ['In series, current is same everywhere. In parallel, voltage is same across all branches. Use this to guide your analysis.']
              }
            ]
          }
        ]
      },
      {
        id: 'phys2-ch4',
        number: 4,
        title: 'Magnetism',
        duration: '4hr',
        topics: [
          {
            id: 'phys2-ch4-t1',
            number: '4.1',
            title: 'Magnetic Force and Field',
            lessons: [
              {
                id: 'phys2-ch4-t1-l1',
                title: 'Magnetic Forces on Moving Charges',
                duration: '16 min',
                type: 'lesson',
                content: "Magnetic fields interact with moving charges. A charge q moving with velocity v through a magnetic field B experiences a force F equals q v cross B. The cross product means the force is perpendicular to both the velocity and the field.\n\nThe magnitude is F equals qvB sine theta, where theta is the angle between v and B. The direction is given by the right-hand rule: point your fingers in the direction of v, curl them toward B, and your thumb points in the force direction for positive charges. For negative charges, flip the direction.\n\nBecause the force is always perpendicular to velocity, magnetic forces do no work. They change the direction of motion but not the speed. A charged particle in a uniform magnetic field moves in a circle perpendicular to the field.\n\nThe radius of this circular motion is r equals mv over qB. More momentum means larger circles; stronger fields mean tighter circles. This principle is used in mass spectrometers to separate isotopes and in cyclotrons to accelerate particles.\n\nA current-carrying wire also feels magnetic force because current consists of moving charges. The force on a straight wire is F equals IL cross B, where L is a vector along the wire in the current direction. This is how electric motors work - current loops experience torque in magnetic fields.",
                keyPoints: [
                  'Force on moving charge: F equals qv cross B',
                  'Right-hand rule gives force direction',
                  'Magnetic force changes direction but not speed'
                ],
                tips: ['Practice the right-hand rule until it is automatic. Many students struggle with magnetism because they cannot quickly determine force directions.']
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== CHEMISTRY ====================
  {
    id: 'chemistry1',
    title: 'General Chemistry for Engineers',
    code: 'CHM 114',
    subject: 'chemistry',
    description: 'Atomic structure, chemical bonding, states of matter, and materials chemistry',
    chapters: [
      {
        id: 'chem1-ch1',
        number: 1,
        title: 'Atomic Structure',
        duration: '3hr',
        topics: [
          {
            id: 'chem1-ch1-t1',
            number: '1.1',
            title: 'Atomic Models and Electron Configuration',
            lessons: [
              {
                id: 'chem1-ch1-t1-l1',
                title: 'Structure of the Atom',
                duration: '14 min',
                type: 'lesson',
                content: "Understanding atoms is fundamental to chemistry. An atom consists of a dense nucleus containing protons and neutrons, surrounded by electrons in orbitals.\n\nProtons have positive charge and define which element you have - the atomic number equals the number of protons. Neutrons are neutral and contribute to mass; different numbers of neutrons give isotopes of the same element. Electrons have negative charge and determine chemical behavior.\n\nThe quantum mechanical model describes electrons as probability clouds called orbitals. Each orbital is characterized by quantum numbers: n for energy level or shell, l for orbital shape, and ml for orbital orientation. The s orbitals are spherical, p orbitals are dumbbell-shaped, d orbitals have more complex shapes.\n\nElectron configuration describes how electrons fill orbitals. The aufbau principle says electrons fill lowest-energy orbitals first. The order is 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, and so on. Hund's rule says electrons spread out within a subshell before pairing up. The Pauli exclusion principle limits each orbital to two electrons with opposite spins.\n\nFor example, oxygen has 8 electrons. Its configuration is 1s2 2s2 2p4. Reading from the periodic table: oxygen is in period 2 and group 16, confirming 6 valence electrons in the second shell.\n\nValence electrons, those in the outermost shell, are most important for chemistry. They participate in bonding and determine reactivity.",
                keyPoints: [
                  'Protons define element identity; electrons determine chemistry',
                  'Orbitals are probability regions: s spherical, p dumbbell-shaped',
                  'Aufbau, Hund rule, and Pauli principle govern electron filling'
                ],
                tips: ['Use the periodic table as a guide for electron configurations. Each row corresponds to filling a new shell.']
              }
            ]
          }
        ]
      },
      {
        id: 'chem1-ch2',
        number: 2,
        title: 'Chemical Bonding',
        duration: '4hr',
        topics: [
          {
            id: 'chem1-ch2-t1',
            number: '2.1',
            title: 'Types of Chemical Bonds',
            lessons: [
              {
                id: 'chem1-ch2-t1-l1',
                title: 'Ionic, Covalent, and Metallic Bonds',
                duration: '18 min',
                type: 'lesson',
                content: "Chemical bonds hold atoms together to form compounds. There are three main types, distinguished by how electrons are shared or transferred.\n\nIonic bonds form when atoms transfer electrons. Typically, a metal loses electrons to become a positive cation, and a nonmetal gains electrons to become a negative anion. The opposite charges attract electrostatically. Sodium chloride is a classic example: sodium transfers one electron to chlorine, giving Na+ and Cl- ions that pack into a crystal lattice.\n\nIonic compounds have high melting points because of strong electrostatic attractions throughout the crystal. They conduct electricity when molten or dissolved because ions can move freely.\n\nCovalent bonds form when atoms share electrons. This typically happens between two nonmetals. Electrons are attracted to both nuclei simultaneously, holding the atoms together. The shared electrons form bonding pairs; unshared electrons are lone pairs.\n\nCovalent bonds can be single, double, or triple, sharing 2, 4, or 6 electrons respectively. More sharing means shorter, stronger bonds. Covalent compounds exist as discrete molecules with low melting points.\n\nMetallic bonds form in metals. Valence electrons are delocalized, forming a sea of electrons shared by all atoms. Metal cations sit in this electron sea. This explains metallic properties: electrical conductivity from free electron movement, malleability from atoms sliding past each other while staying bonded, and luster from electrons absorbing and re-emitting light.",
                keyPoints: [
                  'Ionic: electron transfer between metal and nonmetal',
                  'Covalent: electron sharing between nonmetals',
                  'Metallic: delocalized electron sea among metal cations'
                ],
                tips: ['Bond type correlates with electronegativity difference. Large difference means ionic; small difference means covalent.']
              }
            ]
          },
          {
            id: 'chem1-ch2-t2',
            number: '2.2',
            title: 'Lewis Structures and VSEPR',
            lessons: [
              {
                id: 'chem1-ch2-t2-l1',
                title: 'Drawing Lewis Structures',
                duration: '16 min',
                type: 'lesson',
                content: "Lewis structures show how valence electrons are distributed in a molecule. They're essential for predicting molecular shape and properties.\n\nTo draw a Lewis structure, follow these steps. First, count total valence electrons from all atoms. Second, place the least electronegative atom in the center, except hydrogen is always terminal. Third, connect atoms with single bonds, using two electrons per bond. Fourth, distribute remaining electrons as lone pairs, starting with outer atoms to complete their octets. Fifth, if the central atom lacks an octet, form multiple bonds by moving lone pairs.\n\nLet me demonstrate with carbon dioxide. Carbon contributes 4 valence electrons, each oxygen contributes 6, totaling 16 electrons. Carbon is central with oxygens on each side. Single bonds use 4 electrons, leaving 12. Giving each oxygen 3 lone pairs uses 12 electrons, but now carbon only has 4 electrons around it. We move one lone pair from each oxygen to form double bonds: O double bond C double bond O. Now every atom has an octet.\n\nSome molecules violate the octet rule. Molecules like BF3 have electron-deficient central atoms. Molecules like PCl5 and SF6 have expanded octets using d orbitals. Free radicals have odd electrons.\n\nVSEPR theory predicts molecular shape from Lewis structures. Electron pairs repel and arrange to maximize distance. Count bonding and lone pair regions around the central atom, and that determines the geometry: 2 regions gives linear, 3 gives trigonal planar, 4 gives tetrahedral, and so on.",
                keyPoints: [
                  'Count valence electrons, form bonds, distribute remaining as lone pairs',
                  'Central atoms seek octets, may form multiple bonds',
                  'VSEPR: electron regions repel to determine geometry'
                ],
                tips: ['When drawing Lewis structures, formal charge can help you choose between alternatives. Minimize formal charges and place negative charge on more electronegative atoms.']
              }
            ]
          }
        ]
      },
      {
        id: 'chem1-ch3',
        number: 3,
        title: 'States of Matter and Intermolecular Forces',
        duration: '3hr',
        topics: [
          {
            id: 'chem1-ch3-t1',
            number: '3.1',
            title: 'Intermolecular Forces',
            lessons: [
              {
                id: 'chem1-ch3-t1-l1',
                title: 'Types of Intermolecular Forces',
                duration: '16 min',
                type: 'lesson',
                content: "Intermolecular forces act between molecules, as opposed to intramolecular forces within molecules, which are covalent bonds. Intermolecular forces determine physical properties like boiling point, viscosity, and solubility.\n\nLondon dispersion forces exist between all molecules. They arise from temporary dipoles when electron distributions fluctuate. Larger molecules with more electrons have stronger dispersion forces. This explains why boiling points increase down a group in the periodic table.\n\nDipole-dipole forces occur between polar molecules. Positive and negative ends of molecular dipoles attract each other. They're stronger than dispersion forces of comparable-sized molecules.\n\nHydrogen bonding is a special, strong form of dipole-dipole interaction. It occurs when hydrogen is bonded to nitrogen, oxygen, or fluorine. The hydrogen becomes very positive and is attracted to lone pairs on nearby N, O, or F. Hydrogen bonds explain water's unusually high boiling point, surface tension, and why ice floats.\n\nIon-dipole forces occur between ions and polar molecules. They're responsible for dissolving ionic compounds in water - water molecules surround each ion, stabilizing it in solution.\n\nTo predict relative boiling points, compare intermolecular forces. Stronger forces mean molecules stick together more, requiring more energy to separate into gas phase. Hydrogen bonding usually wins, followed by dipole-dipole for polar molecules of similar size, followed by dispersion forces. For nonpolar molecules, larger size means stronger dispersion and higher boiling point.",
                keyPoints: [
                  'London dispersion: all molecules, stronger for larger molecules',
                  'Dipole-dipole: between polar molecules',
                  'Hydrogen bonding: H bonded to N, O, or F - especially strong'
                ],
                tips: ['Water has unusually high boiling point and surface tension because of extensive hydrogen bonding networks.']
              }
            ]
          }
        ]
      },
      {
        id: 'chem1-ch4',
        number: 4,
        title: 'Chemical Reactions and Stoichiometry',
        duration: '3hr',
        topics: [
          {
            id: 'chem1-ch4-t1',
            number: '4.1',
            title: 'Stoichiometric Calculations',
            lessons: [
              {
                id: 'chem1-ch4-t1-l1',
                title: 'The Mole and Molar Calculations',
                duration: '18 min',
                type: 'lesson',
                content: "Stoichiometry is the quantitative relationship between reactants and products in chemical reactions. The key concept is the mole.\n\nA mole is Avogadro's number of particles: 6.022 times 10 to the 23. One mole of carbon atoms has this many atoms. One mole of water molecules has this many molecules. The molar mass of a substance, in grams per mole, numerically equals its atomic or molecular weight.\n\nFor example, water H2O has molecular weight 18 (two hydrogens at 1, one oxygen at 16). So 18 grams of water is one mole of water, containing about 6 times 10 to the 23 molecules.\n\nTo convert between mass, moles, and particles: moles equals mass divided by molar mass. Number of particles equals moles times Avogadro's number.\n\nChemical equations must be balanced - atoms are conserved in reactions. The coefficients tell you molar ratios. For the reaction 2 H2 plus O2 yields 2 H2O, two moles of hydrogen gas react with one mole of oxygen gas to produce two moles of water.\n\nLimiting reactant problems ask: if I have certain amounts of reactants, how much product can I make? Convert each reactant amount to moles of product using stoichiometry. The reactant that gives less product is limiting - it runs out first. The other reactant is in excess.",
                keyPoints: [
                  'Mole: Avogadro number of particles',
                  'Molar mass: grams per mole equals atomic or molecular weight',
                  'Balanced equations give molar ratios for calculations'
                ],
                tips: ['Always convert to moles first in stoichiometry problems. Use molar ratios from the balanced equation, then convert back to desired units.']
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== BIOLOGY ====================
  {
    id: 'biology1',
    title: 'General Biology I',
    code: 'BIO 181',
    subject: 'biology',
    description: 'Introduction to cellular and molecular biology, genetics, and evolution',
    chapters: [
      {
        id: 'bio1-ch1',
        number: 1,
        title: 'Cell Structure and Function',
        duration: '3hr',
        topics: [
          {
            id: 'bio1-ch1-t1',
            number: '1.1',
            title: 'Cell Theory and Types',
            lessons: [
              {
                id: 'bio1-ch1-t1-l1',
                title: 'Prokaryotic and Eukaryotic Cells',
                duration: '16 min',
                type: 'lesson',
                content: "Cell theory is foundational to biology. It states that all living things are composed of cells, cells are the basic unit of life, and all cells come from pre-existing cells.\n\nCells are divided into two fundamental types: prokaryotic and eukaryotic. Understanding their differences is essential.\n\nProkaryotic cells are simpler and smaller, typically 1 to 10 micrometers. They lack a membrane-bound nucleus; their DNA floats in the cytoplasm in a region called the nucleoid. They have no membrane-bound organelles. Bacteria and archaea are prokaryotes. Despite their simplicity, they're incredibly successful - bacteria are the most abundant organisms on Earth.\n\nEukaryotic cells are larger and more complex, typically 10 to 100 micrometers. They have a true nucleus enclosed by a nuclear membrane, containing chromosomes. They possess membrane-bound organelles with specialized functions. Plants, animals, fungi, and protists are all eukaryotes.\n\nKey eukaryotic organelles include: the nucleus containing DNA and controlling cell activities; mitochondria generating ATP through cellular respiration; ribosomes synthesizing proteins; endoplasmic reticulum processing proteins and lipids; Golgi apparatus packaging and distributing materials; lysosomes breaking down waste.\n\nPlant cells have additional structures: chloroplasts for photosynthesis, cell walls for structural support, and large central vacuoles for storage and maintaining turgor pressure.\n\nBoth cell types share certain features: plasma membrane, ribosomes, cytoplasm, and DNA. These shared features reflect common evolutionary ancestry.",
                keyPoints: [
                  'Prokaryotes: no nucleus or membrane-bound organelles',
                  'Eukaryotes: nucleus and complex internal organization',
                  'Key organelles: nucleus, mitochondria, ribosomes, ER, Golgi'
                ],
                tips: ['Remember: prokaryote means before nucleus, eukaryote means true nucleus. The naming reflects evolutionary history.']
              }
            ]
          }
        ]
      },
      {
        id: 'bio1-ch2',
        number: 2,
        title: 'Cellular Respiration',
        duration: '3hr',
        topics: [
          {
            id: 'bio1-ch2-t1',
            number: '2.1',
            title: 'ATP and Energy Transfer',
            lessons: [
              {
                id: 'bio1-ch2-t1-l1',
                title: 'Cellular Respiration Overview',
                duration: '18 min',
                type: 'lesson',
                content: "Cellular respiration is how cells extract energy from glucose and store it in ATP. It's the opposite of photosynthesis: glucose plus oxygen yields carbon dioxide, water, and ATP.\n\nATP - adenosine triphosphate - is the energy currency of cells. When its terminal phosphate bond breaks, energy is released for cellular work. ADP is regenerated to ATP using energy from cellular respiration.\n\nCellular respiration has four stages. Glycolysis occurs in the cytoplasm and doesn't require oxygen. One glucose molecule splits into two pyruvate, producing 2 ATP and 2 NADH net.\n\nThe preparatory step converts pyruvate to acetyl-CoA in the mitochondrial matrix, releasing CO2 and producing NADH.\n\nThe citric acid cycle, also called Krebs cycle, occurs in the mitochondrial matrix. Acetyl-CoA combines with oxaloacetate, producing CO2, 3 NADH, 1 FADH2, and 1 ATP per turn. The cycle turns twice per glucose.\n\nOxidative phosphorylation in the inner mitochondrial membrane is where most ATP is made. NADH and FADH2 donate electrons to the electron transport chain. Electron flow drives protons across the membrane, creating a gradient. Protons flowing back through ATP synthase power ATP production. Oxygen is the final electron acceptor, forming water.\n\nThe theoretical maximum yield is about 38 ATP per glucose, though actual yield is typically 30 to 32 due to various inefficiencies.\n\nWithout oxygen, cells can still perform glycolysis but must use fermentation to regenerate NAD+. This produces only 2 ATP per glucose - far less efficient but it keeps glycolysis running.",
                keyPoints: [
                  'ATP is cellular energy currency',
                  'Glycolysis: cytoplasm, no oxygen needed, 2 ATP',
                  'Electron transport chain: most ATP, requires oxygen'
                ],
                tips: ['Follow the electrons: glucose to NADH to electron transport chain to oxygen. ATP is made when electrons flow downhill energetically.']
              }
            ]
          }
        ]
      },
      {
        id: 'bio1-ch3',
        number: 3,
        title: 'Genetics and DNA',
        duration: '4hr',
        topics: [
          {
            id: 'bio1-ch3-t1',
            number: '3.1',
            title: 'DNA Structure and Replication',
            lessons: [
              {
                id: 'bio1-ch3-t1-l1',
                title: 'The Double Helix',
                duration: '16 min',
                type: 'lesson',
                content: "DNA - deoxyribonucleic acid - is the hereditary material in all cellular life. Understanding its structure reveals how it carries and copies genetic information.\n\nDNA is a double helix of two polynucleotide strands twisted around each other. Each nucleotide has three parts: a deoxyribose sugar, a phosphate group, and a nitrogenous base.\n\nThere are four bases: adenine (A), thymine (T), guanine (G), and cytosine (C). They pair specifically: A with T through two hydrogen bonds, G with C through three hydrogen bonds. This base pairing is crucial for replication and transcription.\n\nThe two strands run antiparallel: one goes 5 prime to 3 prime, the other goes 3 prime to 5 prime. The sugar-phosphate backbone forms the outside, with base pairs stacking inside like rungs of a twisted ladder.\n\nDNA replication is semiconservative: each strand serves as a template for a new strand. The enzyme helicase unwinds the double helix at replication forks. Primase adds RNA primers. DNA polymerase synthesizes new DNA in the 5 prime to 3 prime direction only.\n\nBecause polymerase works only 5 prime to 3 prime, one strand is synthesized continuously, called the leading strand. The other, the lagging strand, is made in short Okazaki fragments that are later joined by ligase.\n\nReplication is incredibly accurate - about one error per billion nucleotides - thanks to proofreading by DNA polymerase and mismatch repair systems.",
                keyPoints: [
                  'Double helix with complementary base pairing: A-T and G-C',
                  'Antiparallel strands: one 5 to 3 prime, one 3 to 5 prime',
                  'Semiconservative replication: each strand templates a new one'
                ],
                tips: ['Remember base pairing by pure versus pyrimidine: purines A and G pair with pyrimidines T and C respectively.']
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'biology2',
    title: 'General Biology II',
    code: 'BIO 182',
    subject: 'biology',
    description: 'Ecology, evolution, diversity of life, and plant and animal physiology',
    chapters: [
      {
        id: 'bio2-ch1',
        number: 1,
        title: 'Evolution',
        duration: '3hr',
        topics: [
          {
            id: 'bio2-ch1-t1',
            number: '1.1',
            title: 'Natural Selection and Adaptation',
            lessons: [
              {
                id: 'bio2-ch1-t1-l1',
                title: 'Darwin\'s Theory of Evolution',
                duration: '18 min',
                type: 'lesson',
                content: "Evolution is the unifying theory of biology. It explains the diversity of life and how organisms are adapted to their environments.\n\nCharles Darwin proposed natural selection as the mechanism of evolution. The logic is compelling: organisms produce more offspring than can survive; individuals vary in their traits; some variations provide advantages in survival and reproduction; advantageous traits are passed to offspring; over generations, the population changes.\n\nThe key insight is that evolution acts on populations, not individuals. An individual doesn't evolve during its lifetime, but the frequency of traits in a population can change across generations.\n\nAdaptation is a heritable trait that increases an organism's fitness - its ability to survive and reproduce. Adaptations arise not because organisms need them, but because random variations that happen to be beneficial get passed on more successfully.\n\nEvidence for evolution comes from many sources. Fossils show transitions between forms over geologic time. Comparative anatomy reveals homologous structures - similar bone patterns in whale flippers, bat wings, and human arms suggest common ancestry. Molecular biology shows genetic similarities correlating with evolutionary relatedness. Geographic distribution shows that species are most similar to nearby species, not to those in similar environments elsewhere.\n\nEvolution is both a fact - species change over time - and a theory explaining how it happens through natural selection, genetic drift, gene flow, and mutation.",
                keyPoints: [
                  'Natural selection: variation, differential survival, inheritance',
                  'Evolution acts on populations across generations',
                  'Evidence from fossils, anatomy, molecules, biogeography'
                ],
                tips: ['Evolution has no goal or direction. Adaptations are not purposeful; they are simply what worked in the past.']
              }
            ]
          }
        ]
      },
      {
        id: 'bio2-ch2',
        number: 2,
        title: 'Ecology',
        duration: '3hr',
        topics: [
          {
            id: 'bio2-ch2-t1',
            number: '2.1',
            title: 'Ecosystem Dynamics',
            lessons: [
              {
                id: 'bio2-ch2-t1-l1',
                title: 'Energy Flow and Nutrient Cycles',
                duration: '16 min',
                type: 'lesson',
                content: "Ecology studies interactions between organisms and their environment. Ecosystems include all living things in an area plus the physical environment they inhabit.\n\nEnergy flows through ecosystems in one direction. Producers like plants capture solar energy through photosynthesis, converting it to chemical energy in organic molecules. Consumers obtain energy by eating other organisms. Decomposers break down dead material, releasing nutrients.\n\nEnergy transfer is inefficient - roughly 10 percent passes from one trophic level to the next. The rest is lost as heat through metabolism. This explains why ecosystems have many producers but few top predators, and why food chains are typically short.\n\nNutrients cycle through ecosystems. Unlike energy, matter is recycled. The carbon cycle involves photosynthesis fixing CO2 into organic molecules, respiration releasing CO2, and decomposition returning carbon to the soil or atmosphere. Human burning of fossil fuels has disrupted this cycle, causing climate change.\n\nThe nitrogen cycle is complex because most organisms cannot use atmospheric N2 directly. Nitrogen-fixing bacteria convert N2 to ammonia. Nitrifying bacteria convert ammonia to nitrates plants can absorb. Denitrifying bacteria return nitrogen to the atmosphere. Humans have doubled nitrogen fixation through fertilizer production, with consequences for aquatic ecosystems.\n\nUnderstanding these cycles is crucial for addressing environmental challenges like climate change, eutrophication, and habitat degradation.",
                keyPoints: [
                  'Energy flows one way; roughly 10 percent transferred between levels',
                  'Nutrients cycle through living and non-living components',
                  'Human activities have significantly altered carbon and nitrogen cycles'
                ],
                tips: ['Remember: energy flows, matter cycles. You can trace an atom through an ecosystem indefinitely, but energy is eventually lost as heat.']
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== COMPUTER SCIENCE ====================
  {
    id: 'cse110',
    title: 'Principles of Programming',
    code: 'CSE 110',
    subject: 'cse',
    description: 'Introduction to programming using Java, algorithm design, and structured programming',
    chapters: [
      {
        id: 'cse110-ch1',
        number: 1,
        title: 'Introduction to Programming',
        duration: '2hr',
        topics: [
          {
            id: 'cse110-ch1-t1',
            number: '1.1',
            title: 'Basic Concepts',
            lessons: [
              {
                id: 'cse110-ch1-t1-l1',
                title: 'What is Programming?',
                duration: '12 min',
                type: 'lesson',
                content: "Welcome to programming! In this course, you'll learn to write instructions that computers can execute. Programming is fundamentally about problem-solving - breaking down complex tasks into precise steps.\n\nA program is a sequence of instructions written in a programming language. We'll use Java, which is widely used in industry and education. Java is object-oriented, meaning it organizes code around objects that combine data and behavior.\n\nComputers don't understand Java directly. Your Java source code is compiled into bytecode, which runs on the Java Virtual Machine. This means Java programs are portable - they run on any system with a JVM.\n\nEvery Java program needs a main method - that's where execution starts. The simplest program prints a message:\n\npublic class Hello {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}\n\nLet me explain each part. Public means accessible from anywhere. Class defines a blueprint for objects. Static means this method belongs to the class itself. Void means it returns nothing. Main is the method name that Java looks for to start execution. String[] args allows command-line arguments.\n\nSystem.out.println outputs text to the console and moves to a new line. Text in quotes is a string literal - it appears exactly as written.\n\nProgramming involves writing code, compiling it, running it, and debugging errors. Everyone makes mistakes; debugging is where you truly learn.",
                keyPoints: [
                  'Programs are sequences of instructions in a programming language',
                  'Java compiles to bytecode running on the JVM',
                  'Every program needs a main method as the entry point'
                ],
                tips: ['Capitalization matters in Java! Public is different from public. Pay attention to uppercase and lowercase.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=eIrMbAQSU34',
                  embedType: 'youtube',
                  description: 'CS Dojo - Java Programming Tutorial for Beginners'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'cse110-ch2',
        number: 2,
        title: 'Variables and Data Types',
        duration: '3hr',
        topics: [
          {
            id: 'cse110-ch2-t1',
            number: '2.1',
            title: 'Primitive Types and Variables',
            lessons: [
              {
                id: 'cse110-ch2-t1-l1',
                title: 'Working with Variables',
                duration: '16 min',
                type: 'lesson',
                content: "Variables store data that your program can use and modify. Think of a variable as a labeled box that holds a value.\n\nTo create a variable in Java, you declare it with a type and a name: int age; This creates a variable named age that can hold integers. You assign a value using equals: age = 21; You can declare and assign in one statement: int age = 21;\n\nJava has eight primitive types. The most common are: int for integers, double for decimal numbers, boolean for true or false, char for single characters.\n\nIntegers include byte, short, int, and long, differing in size. Most of the time, you'll use int. For very large numbers, use long. Doubles handle decimals; float is a smaller alternative but less precise.\n\nBooleans hold only true or false. They're crucial for decision-making in programs. The name comes from George Boole, who developed Boolean algebra.\n\nVariable names follow conventions. Start with a lowercase letter, use camelCase for multiple words like firstName or totalAmount. Names can contain letters, digits, underscores, and dollar signs, but cannot start with a digit.\n\nConstants are variables that don't change. Declare them with final: final double PI = 3.14159; By convention, constant names are ALL_CAPS.\n\nJava is strongly typed - you can't put a string in an int variable. This catches errors at compile time rather than when your program runs.",
                keyPoints: [
                  'Variables store data with a specific type',
                  'Primitive types: int, double, boolean, char, and others',
                  'Java is strongly typed - type must match the value'
                ],
                tips: ['Choose descriptive variable names. numberOfStudents is better than n. Your future self will thank you.']
              },
              {
                id: 'cse110-ch2-t1-l2',
                title: 'Example: Temperature Conversion',
                duration: '10 min',
                type: 'example',
                content: "Let me walk you through a complete program that converts Fahrenheit to Celsius. This demonstrates variable declaration, arithmetic, and output.\n\nThe formula is: Celsius equals five-ninths times Fahrenheit minus 32.\n\nHere's the program:\n\npublic class TempConverter {\n    public static void main(String[] args) {\n        double fahrenheit = 98.6;\n        double celsius = (5.0 / 9.0) * (fahrenheit - 32);\n        System.out.println(fahrenheit + \" F = \" + celsius + \" C\");\n    }\n}\n\nNotice I used 5.0 and 9.0 instead of 5 and 9. This is important! In Java, 5 / 9 performs integer division, giving 0. Using 5.0 / 9.0 gives the decimal result we need.\n\nThe output line demonstrates string concatenation with plus. Java converts the numbers to strings and joins everything together.\n\nLet's trace through: fahrenheit is 98.6. The calculation is 5.0 / 9.0 times 98.6 minus 32, which is 0.5556 times 66.6, giving approximately 37.0. The output is: 98.6 F = 37.0 C.\n\nBody temperature 98.6 Fahrenheit equals 37 Celsius - a useful sanity check that our program works correctly.",
                keyPoints: [
                  'Use 5.0 not 5 to get decimal division',
                  'String concatenation with plus joins text and numbers',
                  'Trace through calculations to verify correctness'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse110-ch3',
        number: 3,
        title: 'Control Structures',
        duration: '4hr',
        topics: [
          {
            id: 'cse110-ch3-t1',
            number: '3.1',
            title: 'Conditional Statements',
            lessons: [
              {
                id: 'cse110-ch3-t1-l1',
                title: 'If-Else Statements',
                duration: '16 min',
                type: 'lesson',
                content: "Programs need to make decisions. Conditional statements let your code choose different paths based on conditions.\n\nThe if statement executes code only when a condition is true:\n\nif (temperature > 100) {\n    System.out.println(\"It's hot!\");\n}\n\nThe condition in parentheses must be a boolean expression. Common comparison operators are: equals equals for equality, exclamation equals for not equal, greater than, less than, greater than or equal, less than or equal.\n\nThe else clause provides an alternative when the condition is false:\n\nif (grade >= 60) {\n    System.out.println(\"Pass\");\n} else {\n    System.out.println(\"Fail\");\n}\n\nFor multiple conditions, chain else-if:\n\nif (grade >= 90) {\n    System.out.println(\"A\");\n} else if (grade >= 80) {\n    System.out.println(\"B\");\n} else if (grade >= 70) {\n    System.out.println(\"C\");\n} else {\n    System.out.println(\"D or F\");\n}\n\nConditions are checked in order. The first true condition's block executes, and the rest are skipped.\n\nYou can combine conditions with logical operators. Double ampersand means AND - both conditions must be true. Double pipe means OR - at least one must be true. Exclamation point means NOT - reverses the condition.\n\nif (age >= 18 && hasID) {\n    System.out.println(\"Can enter\");\n}",
                keyPoints: [
                  'If statements execute code when conditions are true',
                  'Else provides an alternative path',
                  'Combine conditions with ampersand ampersand (AND) and pipe pipe (OR)'
                ],
                tips: ['A common mistake: using single equals for comparison. Remember, equals equals tests equality; single equals assigns.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=ldYLYRNaucM',
                  embedType: 'youtube',
                  description: 'CS50 - Conditional Statements'
                }
              }
            ]
          },
          {
            id: 'cse110-ch3-t2',
            number: '3.2',
            title: 'Loops',
            lessons: [
              {
                id: 'cse110-ch3-t2-l1',
                title: 'While and For Loops',
                duration: '18 min',
                type: 'lesson',
                content: "Loops repeat code multiple times. They're fundamental to programming - without them, you'd have to write every repetitive action by hand.\n\nThe while loop repeats while a condition is true:\n\nint count = 1;\nwhile (count <= 5) {\n    System.out.println(count);\n    count++;\n}\n\nThis prints 1 through 5. The loop checks the condition before each iteration. If the condition is false initially, the body never executes. Important: make sure something changes to eventually make the condition false, or you get an infinite loop!\n\nThe for loop is ideal when you know how many times to repeat:\n\nfor (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}\n\nThe for loop header has three parts separated by semicolons: initialization runs once before the loop; condition is checked before each iteration; update runs after each iteration. This compactly expresses the loop control.\n\nBy convention, loop variables are often named i, j, k for simple counting loops. Use descriptive names for more complex loops.\n\nThe do-while loop is less common. It checks the condition after the body, guaranteeing at least one execution:\n\ndo {\n    // body\n} while (condition);\n\nChoosing between loops: use for when you know the count, while when repeating until something happens, do-while when you need at least one execution.",
                keyPoints: [
                  'While: repeat while condition is true',
                  'For: initialization, condition, update in one line',
                  'Always ensure loops will eventually terminate'
                ],
                tips: ['Off-by-one errors are extremely common. Carefully consider whether to use less than or less than or equal.']
              }
            ]
          }
        ]
      },
      {
        id: 'cse110-ch4',
        number: 4,
        title: 'Methods',
        duration: '3hr',
        topics: [
          {
            id: 'cse110-ch4-t1',
            number: '4.1',
            title: 'Defining and Calling Methods',
            lessons: [
              {
                id: 'cse110-ch4-t1-l1',
                title: 'Creating Reusable Code with Methods',
                duration: '16 min',
                type: 'lesson',
                content: "Methods let you organize code into reusable blocks. Instead of copying code everywhere it's needed, you define it once and call it whenever you want.\n\nA method has a signature specifying its return type, name, and parameters:\n\npublic static int add(int a, int b) {\n    return a + b;\n}\n\nThis method is public, meaning accessible anywhere. It's static, belonging to the class. It returns an int. Its name is add. It takes two int parameters named a and b. The return statement sends the result back to the caller.\n\nTo call a method, use its name with arguments:\n\nint sum = add(5, 3);  // sum is 8\n\nThe arguments 5 and 3 are passed to parameters a and b. The method executes, and the returned value 8 is assigned to sum.\n\nMethods that don't return anything have void return type:\n\npublic static void greet(String name) {\n    System.out.println(\"Hello, \" + name);\n}\n\nCall it without expecting a return: greet(\"Alice\");\n\nMethods enable abstraction. You can use a method without knowing exactly how it works. System.out.println is a method - you use it without understanding its internal implementation.\n\nBreak complex problems into smaller methods. Each method should do one thing well. This makes code easier to write, test, and understand.",
                keyPoints: [
                  'Methods encapsulate reusable code blocks',
                  'Parameters receive input; return sends output back',
                  'Void methods perform actions without returning values'
                ],
                tips: ['Name methods with verbs describing what they do: calculateArea, printReport, isValid.']
              }
            ]
          }
        ]
      },
      {
        id: 'cse110-ch5',
        number: 5,
        title: 'Arrays',
        duration: '3hr',
        topics: [
          {
            id: 'cse110-ch5-t1',
            number: '5.1',
            title: 'Array Basics',
            lessons: [
              {
                id: 'cse110-ch5-t1-l1',
                title: 'Working with Arrays',
                duration: '18 min',
                type: 'lesson',
                content: "Arrays store multiple values of the same type in a single variable. Instead of creating score1, score2, score3, and so on, you create one array called scores.\n\nDeclare an array by adding brackets to the type:\n\nint[] scores = new int[5];\n\nThis creates an array of 5 integers, initially all zero. Access elements using index in brackets: scores[0] is the first element, scores[4] is the last. Indices start at 0, not 1!\n\nYou can initialize with values:\n\nint[] primes = {2, 3, 5, 7, 11};\n\nThe array length is fixed at creation. Access it with array.length - no parentheses, it's a property, not a method.\n\nLooping through arrays is common:\n\nfor (int i = 0; i < scores.length; i++) {\n    System.out.println(scores[i]);\n}\n\nNote i < scores.length, not i <= scores.length. With length 5, valid indices are 0 through 4.\n\nJava also has an enhanced for loop, called for-each:\n\nfor (int score : scores) {\n    System.out.println(score);\n}\n\nThis reads: for each score in scores. It's cleaner when you don't need the index.\n\nArray index out of bounds is a common error. Accessing scores[5] in a length-5 array crashes your program. Always check that indices are valid.\n\nArrays are reference types. Assigning one array to another copies the reference, not the data. Both variables then point to the same array.",
                keyPoints: [
                  'Arrays store multiple values of one type',
                  'Indices start at 0, go up to length minus 1',
                  'Use for loops or for-each to process array elements'
                ],
                tips: ['ArrayIndexOutOfBoundsException is one of the most common errors. Double-check your loop bounds.']
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'cse205',
    title: 'Object-Oriented Programming and Data Structures',
    code: 'CSE 205',
    subject: 'cse',
    description: 'Object-oriented programming, recursion, and fundamental data structures',
    chapters: [
      {
        id: 'cse205-ch1',
        number: 1,
        title: 'Object-Oriented Programming',
        duration: '4hr',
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
                content: "Object-oriented programming organizes code around objects that combine data and behavior. This paradigm helps manage complexity in large programs.\n\nA class is a blueprint defining what objects of that type have and can do. An object is an instance of a class - a concrete entity created from the blueprint.\n\nLet's create a Student class:\n\npublic class Student {\n    private String name;\n    private int id;\n    private double gpa;\n    \n    public Student(String name, int id) {\n        this.name = name;\n        this.id = id;\n        this.gpa = 0.0;\n    }\n    \n    public String getName() {\n        return name;\n    }\n    \n    public void setGpa(double gpa) {\n        this.gpa = gpa;\n    }\n}\n\nThe fields - name, id, gpa - are instance variables storing data for each object. They're private, meaning only the class can access them directly.\n\nThe constructor, with the same name as the class, initializes new objects. When you write new Student(\"Alice\", 12345), the constructor runs.\n\nGetters and setters provide controlled access to private fields. This encapsulation lets you change internal implementation without affecting code that uses the class.\n\nTo create and use objects:\n\nStudent s = new Student(\"Alice\", 12345);\ns.setGpa(3.8);\nSystem.out.println(s.getName());\n\nEach Student object has its own copies of name, id, and gpa. Alice's GPA doesn't affect Bob's GPA.",
                keyPoints: [
                  'Class is a blueprint; object is an instance',
                  'Fields store data; methods define behavior',
                  'Encapsulation hides internal details behind public interface'
                ],
                tips: ['Start by identifying what data an object needs (fields) and what it needs to do (methods).']
              }
            ]
          },
          {
            id: 'cse205-ch1-t2',
            number: '1.2',
            title: 'Inheritance and Polymorphism',
            lessons: [
              {
                id: 'cse205-ch1-t2-l1',
                title: 'Building Class Hierarchies',
                duration: '20 min',
                type: 'lesson',
                content: "Inheritance lets you create new classes based on existing ones. The new class inherits fields and methods, and can add or modify behavior.\n\npublic class Animal {\n    protected String name;\n    \n    public void speak() {\n        System.out.println(\"Some sound\");\n    }\n}\n\npublic class Dog extends Animal {\n    public void speak() {\n        System.out.println(\"Woof!\");\n    }\n    \n    public void fetch() {\n        System.out.println(name + \" fetches the ball\");\n    }\n}\n\nDog extends Animal, inheriting the name field. It overrides speak to provide dog-specific behavior and adds a new method fetch.\n\nThe protected modifier means subclasses can access the field directly, but outside code cannot.\n\nPolymorphism means a variable of a parent type can hold objects of child types:\n\nAnimal pet = new Dog();\npet.speak();  // Prints \"Woof!\"\n\nThe variable type is Animal, but the actual object is Dog. When speak() is called, Java uses the Dog version - this is dynamic dispatch.\n\nPolymorphism enables flexible code. You can write methods that work with Animal and they'll work correctly with Dog, Cat, or any future Animal subclass.\n\nThe super keyword accesses parent class members. In a constructor, super() calls the parent constructor. You can call super.speak() to invoke the parent's speak method if needed.\n\nUse inheritance for is-a relationships: a Dog is an Animal. Use composition for has-a relationships: a Car has an Engine.",
                keyPoints: [
                  'Inheritance creates specialized classes from general ones',
                  'Override methods to provide specific behavior',
                  'Polymorphism: parent-type variables can hold child objects'
                ],
                tips: ['Favor composition over inheritance when the relationship is not truly is-a. Inheritance creates tight coupling.']
              }
            ]
          }
        ]
      },
      {
        id: 'cse205-ch2',
        number: 2,
        title: 'Recursion',
        duration: '3hr',
        topics: [
          {
            id: 'cse205-ch2-t1',
            number: '2.1',
            title: 'Recursive Methods',
            lessons: [
              {
                id: 'cse205-ch2-t1-l1',
                title: 'Understanding Recursion',
                duration: '18 min',
                type: 'lesson',
                content: "Recursion is when a method calls itself. It's a powerful technique for problems that can be broken into smaller versions of the same problem.\n\nEvery recursive method needs two parts: a base case that stops the recursion, and a recursive case that makes progress toward the base case.\n\nLet's compute factorial:\n\npublic static int factorial(int n) {\n    if (n <= 1) {\n        return 1;  // Base case\n    }\n    return n * factorial(n - 1);  // Recursive case\n}\n\nfactorial(4) computes 4 times factorial(3). That's 4 times 3 times factorial(2). That's 4 times 3 times 2 times factorial(1). factorial(1) returns 1 by the base case. Unwinding: 4 times 3 times 2 times 1 equals 24.\n\nThe call stack tracks these nested calls. Each call has its own local variables. When a call returns, execution continues in the calling method.\n\nFibonacci is another classic:\n\npublic static int fib(int n) {\n    if (n <= 2) return 1;\n    return fib(n-1) + fib(n-2);\n}\n\nThis is elegant but inefficient - it recalculates the same values repeatedly. Later you'll learn dynamic programming to optimize such cases.\n\nRecursion is natural for tree structures. To process a tree, process the root, then recursively process each subtree. The base case is reaching a leaf or null.\n\nAny recursion can be rewritten as iteration using explicit stacks. Choose based on clarity - recursion is often more intuitive for naturally recursive problems.",
                keyPoints: [
                  'Every recursion needs base case and recursive case',
                  'Each call has its own stack frame with local variables',
                  'Recursion is natural for trees and divide-and-conquer problems'
                ],
                tips: ['If you get StackOverflowError, check that your base case is correct and your recursive case makes progress toward it.']
              }
            ]
          }
        ]
      },
      {
        id: 'cse205-ch3',
        number: 3,
        title: 'Data Structures',
        duration: '4hr',
        topics: [
          {
            id: 'cse205-ch3-t1',
            number: '3.1',
            title: 'Linked Lists',
            lessons: [
              {
                id: 'cse205-ch3-t1-l1',
                title: 'Introduction to Linked Lists',
                duration: '18 min',
                type: 'lesson',
                content: "Linked lists store data in nodes connected by references. Unlike arrays, linked lists can grow and shrink dynamically and don't require contiguous memory.\n\nEach node contains data and a reference to the next node:\n\npublic class Node {\n    int data;\n    Node next;\n    \n    public Node(int data) {\n        this.data = data;\n        this.next = null;\n    }\n}\n\nA linked list tracks the head node. To traverse, start at head and follow next references until you reach null:\n\nNode current = head;\nwhile (current != null) {\n    System.out.println(current.data);\n    current = current.next;\n}\n\nInsertion at the front is O(1) - constant time:\n\nNode newNode = new Node(value);\nnewNode.next = head;\nhead = newNode;\n\nInsertion elsewhere requires finding the position first, which is O(n).\n\nDeletion requires updating the previous node's next reference to skip the deleted node. Be careful not to lose reference to remaining nodes.\n\nCompared to arrays: linked lists have O(1) insertion and deletion at known positions but O(n) access by index. Arrays have O(1) access but O(n) insertion and deletion in the middle.\n\nDoubly linked lists have references in both directions, allowing backward traversal and easier deletion. Circular linked lists have the last node pointing back to the first.",
                keyPoints: [
                  'Nodes contain data and reference to next node',
                  'Traversal follows next references from head',
                  'O(1) insertion at front, O(n) access by index'
                ],
                tips: ['Draw diagrams when working with linked lists. Visualizing the references prevents many bugs.']
              }
            ]
          },
          {
            id: 'cse205-ch3-t2',
            number: '3.2',
            title: 'Stacks and Queues',
            lessons: [
              {
                id: 'cse205-ch3-t2-l1',
                title: 'LIFO and FIFO Structures',
                duration: '16 min',
                type: 'lesson',
                content: "Stacks and queues are abstract data types with specific access patterns.\n\nA stack is Last-In-First-Out or LIFO. Think of a stack of plates - you add to the top and take from the top. Operations are push to add, pop to remove, and peek to view without removing.\n\nStacks are used for function calls, the call stack holds return addresses. Undo operations use stacks. Expression parsing and evaluation use stacks.\n\nA queue is First-In-First-Out or FIFO. Think of a line at a store - first person in line is first served. Operations are enqueue to add at the rear and dequeue to remove from the front.\n\nQueues model real-world waiting lines. Task scheduling uses queues. Breadth-first search in graphs uses queues.\n\nBoth can be implemented with arrays or linked lists. For a stack with linked list, push and pop at the head - both O(1). For a queue with linked list, enqueue at tail and dequeue at head - maintain references to both ends for O(1) operations.\n\nJava provides Stack class and Queue interface. In practice, use ArrayDeque for both stack and queue operations:\n\nDeque<Integer> stack = new ArrayDeque<>();\nstack.push(1);\nint top = stack.pop();\n\nDeque<Integer> queue = new ArrayDeque<>();\nqueue.addLast(1);\nint front = queue.removeFirst();",
                keyPoints: [
                  'Stack: LIFO - push, pop, peek',
                  'Queue: FIFO - enqueue, dequeue',
                  'Use ArrayDeque for efficient implementation of both'
                ],
                tips: ['When choosing between stack and queue, ask: do I need the most recent item (stack) or the oldest item (queue)?']
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== MAT 243 - DISCRETE MATHEMATICS ====================
  {
    id: 'mat243',
    title: 'Discrete Mathematical Structures',
    code: 'MAT 243',
    subject: 'math',
    description: 'Logic, sets, relations, functions, combinatorics, graph theory, and mathematical reasoning',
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
                duration: '15 min',
                type: 'lesson',
                content: "Welcome to discrete mathematics! We begin with propositional logic, the foundation of mathematical reasoning and computer science.\n\nA proposition is a declarative statement that is either true or false, but not both. For example, 'The sky is blue' is a proposition. But 'What time is it?' is not a proposition because questions cannot be true or false.\n\nWe build complex propositions using logical connectives. Negation, written as NOT p or ¬p, flips the truth value. Conjunction, written p AND q or p ∧ q, is true only when both p and q are true. Disjunction, written p OR q or p ∨ q, is true when at least one is true.\n\nThe conditional p → q reads 'if p then q'. It's false only when p is true and q is false. This is crucial for understanding mathematical theorems! The biconditional p ↔ q means 'p if and only if q' and is true when p and q have the same truth value.\n\nWe use truth tables to systematically determine when compound propositions are true. For n propositional variables, the table has 2^n rows covering all possible combinations.\n\nTwo propositions are logically equivalent if they have identical truth tables. For instance, ¬(p ∧ q) is equivalent to ¬p ∨ ¬q - this is De Morgan's law, essential in programming and circuit design.",
                keyPoints: [
                  'Propositions are statements that are true or false',
                  'Connectives: NOT (¬), AND (∧), OR (∨), IF-THEN (→), IFF (↔)',
                  'Truth tables systematically evaluate all possibilities'
                ],
                tips: ['The conditional p → q is only false when p is true and q is false. Think of it as a promise: you only break it if you promised something and didn\'t deliver.'],
                visualExamples: [
                  {
                    title: 'Logical Connectives Truth Table',
                    mainFormula: 'p ∧ q, p ∨ q, p → q',
                    formulaBoxes: [
                      { formula: '¬p', description: 'Negation: flips true↔false', highlight: false },
                      { formula: 'p ∧ q', description: 'AND: true only when both are true', highlight: true },
                      { formula: 'p ∨ q', description: 'OR: true when at least one is true', highlight: false },
                      { formula: 'p → q', description: 'IF-THEN: false only when p true, q false', highlight: true }
                    ],
                    annotations: [
                      { text: 'AND is like multiplication: anything × 0 = 0', position: 'left', arrow: true }
                    ],
                    explanation: 'Master these connectives - they appear everywhere in programming (if-statements, while loops) and mathematical proofs.'
                  }
                ]
              },
              {
                id: 'mat243-ch1-t1-l2',
                title: 'Logical Equivalences and Laws',
                duration: '12 min',
                type: 'lesson',
                content: "Logical equivalences let us simplify complex expressions, just like algebraic identities in regular math.\n\nDe Morgan's Laws are fundamental: ¬(p ∧ q) ≡ ¬p ∨ ¬q, and ¬(p ∨ q) ≡ ¬p ∧ ¬q. To negate an AND, flip to OR and negate each part. To negate an OR, flip to AND and negate each part.\n\nDistributive Laws: p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r), and p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r). Unlike regular algebra, OR distributes over AND too!\n\nIdentity Laws: p ∧ T ≡ p and p ∨ F ≡ p. Domination Laws: p ∨ T ≡ T and p ∧ F ≡ F.\n\nIdempotent Laws: p ∧ p ≡ p and p ∨ p ≡ p. Negation Laws: p ∨ ¬p ≡ T and p ∧ ¬p ≡ F.\n\nThe conditional has important equivalences: p → q ≡ ¬p ∨ q. The contrapositive ¬q → ¬p is logically equivalent to p → q. But the converse q → p and inverse ¬p → ¬q are NOT equivalent to the original!\n\nThese laws are your toolkit for simplifying Boolean expressions in programming, designing digital circuits, and constructing mathematical proofs.",
                keyPoints: [
                  'De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q and ¬(p ∨ q) ≡ ¬p ∧ ¬q',
                  'Conditional: p → q ≡ ¬p ∨ q',
                  'Contrapositive ¬q → ¬p is equivalent to p → q'
                ],
                visualExamples: [
                  {
                    title: "De Morgan's Laws",
                    mainFormula: '¬(p ∧ q) ≡ ¬p ∨ ¬q',
                    formulaBoxes: [
                      { formula: '¬(p ∧ q)', description: 'NOT (p AND q)', highlight: false },
                      { formula: '≡', description: 'is logically equivalent to', highlight: false },
                      { formula: '¬p ∨ ¬q', description: '(NOT p) OR (NOT q)', highlight: true }
                    ],
                    annotations: [
                      { text: 'To negate AND: flip to OR, negate each part', position: 'left', arrow: true }
                    ],
                    explanation: 'De Morgan\'s Laws are essential for negating complex conditions in if-statements and loops.'
                  }
                ]
              }
            ]
          },
          {
            id: 'mat243-ch1-t2',
            number: '1.2',
            title: 'Predicates and Quantifiers',
            lessons: [
              {
                id: 'mat243-ch1-t2-l1',
                title: 'Universal and Existential Quantifiers',
                duration: '14 min',
                type: 'lesson',
                content: "Predicates extend propositional logic by introducing variables. P(x) means 'x has property P'. For example, if P(x) means 'x is prime', then P(7) is true but P(6) is false.\n\nQuantifiers turn predicates into propositions. The universal quantifier ∀ (for all) claims something is true for every value. ∀x P(x) means 'for all x, P(x) is true'. The existential quantifier ∃ (there exists) claims something is true for at least one value. ∃x P(x) means 'there exists an x such that P(x) is true'.\n\nNegating quantifiers is crucial: ¬(∀x P(x)) ≡ ∃x ¬P(x). 'Not everything is P' means 'something is not P'. Similarly, ¬(∃x P(x)) ≡ ∀x ¬P(x). 'Nothing is P' means 'everything is not P'.\n\nNested quantifiers describe relationships. ∀x ∃y P(x,y) means 'for every x, there exists some y making P(x,y) true' - the y can depend on x. But ∃y ∀x P(x,y) means 'there exists a single y that works for all x' - much stronger!\n\nIn programming, for-loops and if-statements implement these quantifiers. 'for all elements, check condition' is universal quantification. 'if any element satisfies condition' is existential.",
                keyPoints: [
                  '∀x P(x): for all x, P(x) is true',
                  '∃x P(x): there exists x such that P(x) is true',
                  'Negation flips the quantifier and negates the predicate'
                ],
                visualExamples: [
                  {
                    title: 'Quantifier Negation',
                    mainFormula: '¬(∀x P(x)) ≡ ∃x ¬P(x)',
                    formulaBoxes: [
                      { formula: '¬∀x P(x)', description: 'Not all x satisfy P', highlight: false },
                      { formula: '∃x ¬P(x)', description: 'Some x does not satisfy P', highlight: true }
                    ],
                    annotations: [
                      { text: 'To negate: flip ∀↔∃ and negate the predicate', position: 'left', arrow: true }
                    ],
                    explanation: 'This mirrors De Morgan: to negate "all", say "some don\'t". To negate "some", say "none do".'
                  }
                ]
              }
            ]
          },
          {
            id: 'mat243-ch1-t3',
            number: '1.3',
            title: 'Methods of Proof',
            lessons: [
              {
                id: 'mat243-ch1-t3-l1',
                title: 'Direct Proof and Proof by Contrapositive',
                duration: '16 min',
                type: 'lesson',
                content: "Mathematical proofs establish truth with certainty. The most common proof techniques are direct proof, contrapositive, and contradiction.\n\nA direct proof of p → q assumes p is true and logically derives that q must be true. For example, to prove 'if n is even, then n² is even': assume n is even, so n = 2k for some integer k. Then n² = (2k)² = 4k² = 2(2k²), which is even.\n\nProof by contrapositive proves ¬q → ¬p instead of p → q. Since they're logically equivalent, this proves the original. To prove 'if n² is even, then n is even', prove the contrapositive: 'if n is odd, then n² is odd'. If n = 2k+1, then n² = (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, which is odd.\n\nProof by contradiction assumes the negation of what you want to prove and derives a logical impossibility. To prove √2 is irrational, assume √2 = a/b in lowest terms. Then 2b² = a², so a² is even, so a is even, say a = 2c. Then 2b² = 4c², so b² = 2c², so b² is even, so b is even. But then both a and b are even, contradicting 'lowest terms'. Therefore √2 is irrational.\n\nEach technique has its place. Direct proof is cleanest when you can find the logical path. Contrapositive helps when the conclusion is hard to work with. Contradiction is powerful when the negation leads to clear impossibility.",
                keyPoints: [
                  'Direct proof: assume p, derive q',
                  'Contrapositive: prove ¬q → ¬p instead',
                  'Contradiction: assume negation, derive impossibility'
                ],
                tips: ['If you\'re stuck with a direct proof, try contrapositive. Often one direction is much easier than the other.']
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
                title: 'Sets, Subsets, and Set Operations',
                duration: '14 min',
                type: 'lesson',
                content: "A set is an unordered collection of distinct objects called elements. We write a ∈ A to say 'a is an element of A'. Sets can be described by listing elements {1, 2, 3} or by set-builder notation {x | x > 0 and x is an integer}.\n\nImportant sets: ℕ = {0, 1, 2, ...} natural numbers, ℤ = {..., -1, 0, 1, ...} integers, ℚ rationals, ℝ reals, ∅ the empty set.\n\nA ⊆ B means A is a subset of B: every element of A is also in B. A ⊂ B means proper subset: A ⊆ B and A ≠ B. The empty set is a subset of every set.\n\nSet operations: A ∪ B (union) contains elements in A or B or both. A ∩ B (intersection) contains elements in both A and B. A - B (difference) contains elements in A but not in B. Ā or Aᶜ (complement) contains elements not in A.\n\nThe power set P(A) is the set of all subsets of A. If A has n elements, P(A) has 2ⁿ elements. For A = {1, 2}, P(A) = {∅, {1}, {2}, {1,2}}.\n\nThe Cartesian product A × B is the set of all ordered pairs (a, b) where a ∈ A and b ∈ B. If |A| = m and |B| = n, then |A × B| = mn.",
                keyPoints: [
                  '∈ means element of; ⊆ means subset',
                  'Union (∪): in A or B. Intersection (∩): in both',
                  'Power set has 2ⁿ elements for a set of size n'
                ],
                visualExamples: [
                  {
                    title: 'Set Operations',
                    mainFormula: 'A ∪ B, A ∩ B, A - B',
                    formulaBoxes: [
                      { formula: 'A ∪ B', description: 'Elements in A OR B (or both)', highlight: false },
                      { formula: 'A ∩ B', description: 'Elements in A AND B', highlight: true },
                      { formula: 'A - B', description: 'Elements in A but NOT in B', highlight: false }
                    ],
                    annotations: [
                      { text: 'Union uses OR logic, Intersection uses AND logic', position: 'left', arrow: true }
                    ],
                    explanation: 'Set operations mirror logical connectives: ∪ corresponds to ∨, ∩ corresponds to ∧.'
                  }
                ]
              }
            ]
          },
          {
            id: 'mat243-ch2-t2',
            number: '2.2',
            title: 'Functions',
            lessons: [
              {
                id: 'mat243-ch2-t2-l1',
                title: 'Functions, Injections, and Surjections',
                duration: '15 min',
                type: 'lesson',
                content: "A function f: A → B assigns to each element of A exactly one element of B. A is the domain, B is the codomain, and the range is the set of actual outputs {f(a) | a ∈ A} ⊆ B.\n\nA function is injective (one-to-one) if different inputs give different outputs: f(a₁) = f(a₂) implies a₁ = a₂. Graphically, every horizontal line hits the graph at most once.\n\nA function is surjective (onto) if every element of the codomain is hit: for every b ∈ B, there exists a ∈ A with f(a) = b. The range equals the codomain.\n\nA function is bijective if it's both injective and surjective. Bijections have inverses: if f: A → B is bijective, then f⁻¹: B → A exists with f⁻¹(f(a)) = a and f(f⁻¹(b)) = b.\n\nComposition f ∘ g means 'first apply g, then f'. So (f ∘ g)(x) = f(g(x)). Composition is associative but not generally commutative.\n\nFor finite sets, injection means |A| ≤ |B|, surjection means |A| ≥ |B|, and bijection means |A| = |B|. This is the foundation for counting arguments!",
                keyPoints: [
                  'Injective: different inputs → different outputs',
                  'Surjective: every codomain element is hit',
                  'Bijective: both, enabling inverses'
                ],
                tips: ['To prove injectivity, assume f(a₁) = f(a₂) and show a₁ = a₂. To prove surjectivity, start with arbitrary b and find a with f(a) = b.']
              }
            ]
          }
        ]
      },
      {
        id: 'mat243-ch3',
        number: 3,
        title: 'Counting and Combinatorics',
        duration: '4hr',
        topics: [
          {
            id: 'mat243-ch3-t1',
            number: '3.1',
            title: 'Counting Principles',
            lessons: [
              {
                id: 'mat243-ch3-t1-l1',
                title: 'Product and Sum Rules',
                duration: '12 min',
                type: 'lesson',
                content: "Counting is fundamental to computer science - analyzing algorithms, calculating probabilities, and solving optimization problems all require systematic counting.\n\nThe product rule: if a task can be done in n₁ ways, and for each way another task can be done in n₂ ways, then both tasks together can be done in n₁ × n₂ ways. Creating a password with 26 letter choices followed by 10 digit choices gives 26 × 10 = 260 possibilities.\n\nThe sum rule: if tasks A and B can be done in n₁ and n₂ ways respectively, and they're mutually exclusive, then doing A or B can be done in n₁ + n₂ ways. Choosing from 5 shirts or 3 jackets gives 5 + 3 = 8 options.\n\nPermutations count arrangements where order matters. The number of ways to arrange n distinct objects is n! (n factorial). The number of ways to arrange r objects from n distinct objects is P(n,r) = n!/(n-r)!.\n\nCombinations count selections where order doesn't matter. The number of ways to choose r objects from n is C(n,r) = n!/(r!(n-r)!), also written as 'n choose r'. This counts subsets.\n\nKey distinction: arranging 3 people in 3 chairs uses permutations (3! = 6). Choosing a 3-person committee from 5 people uses combinations (C(5,3) = 10).",
                keyPoints: [
                  'Product rule: sequential choices multiply',
                  'Sum rule: alternative choices add',
                  'Permutations (order matters): P(n,r) = n!/(n-r)!'
                ],
                visualExamples: [
                  {
                    title: 'Permutations vs Combinations',
                    mainFormula: 'P(n,r) vs C(n,r)',
                    formulaBoxes: [
                      { formula: 'P(n,r) = n!/(n-r)!', description: 'Arrangements where ORDER MATTERS', highlight: true },
                      { formula: 'C(n,r) = n!/(r!(n-r)!)', description: 'Selections where ORDER DOESN\'T MATTER', highlight: true }
                    ],
                    annotations: [
                      { text: 'C(n,r) = P(n,r)/r! because r! arrangements give the same combination', position: 'left', arrow: true }
                    ],
                    explanation: 'Ask: "Does rearranging the selected items create a different outcome?" If yes, use permutations. If no, use combinations.'
                  }
                ]
              },
              {
                id: 'mat243-ch3-t1-l2',
                title: 'The Binomial Theorem',
                duration: '10 min',
                type: 'lesson',
                content: "The binomial theorem expands (x + y)ⁿ as a sum: (x + y)ⁿ = Σₖ₌₀ⁿ C(n,k) xⁿ⁻ᵏ yᵏ.\n\nFor example, (x + y)³ = C(3,0)x³ + C(3,1)x²y + C(3,2)xy² + C(3,3)y³ = x³ + 3x²y + 3xy² + y³.\n\nThe coefficients C(n,k) form Pascal's triangle, where each entry is the sum of the two entries above it. This pattern emerges because C(n,k) = C(n-1,k-1) + C(n-1,k).\n\nUseful identities: The sum of all C(n,k) for k = 0 to n equals 2ⁿ. This makes sense: C(n,k) counts k-element subsets, so the sum counts all subsets, and there are 2ⁿ subsets of an n-element set.\n\nAlternating sum: Σₖ₌₀ⁿ (-1)ᵏ C(n,k) = 0 for n > 0. This follows from (1-1)ⁿ = 0ⁿ = 0.\n\nThe binomial theorem appears in probability (binomial distribution), algorithm analysis, and anywhere polynomials are expanded.",
                keyPoints: [
                  '(x + y)ⁿ = Σ C(n,k) xⁿ⁻ᵏ yᵏ',
                  'Coefficients form Pascal\'s triangle',
                  'Sum of C(n,k) = 2ⁿ'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat243-ch4',
        number: 4,
        title: 'Relations',
        duration: '3hr',
        topics: [
          {
            id: 'mat243-ch4-t1',
            number: '4.1',
            title: 'Relations and Their Properties',
            lessons: [
              {
                id: 'mat243-ch4-t1-l1',
                title: 'Equivalence Relations and Partial Orders',
                duration: '16 min',
                type: 'lesson',
                content: "A relation R on a set A is a subset of A × A. We write aRb or (a,b) ∈ R to say a is related to b.\n\nRelations can have special properties. Reflexive: aRa for all a. Symmetric: aRb implies bRa. Antisymmetric: aRb and bRa implies a = b. Transitive: aRb and bRc implies aRc.\n\nAn equivalence relation is reflexive, symmetric, and transitive. The classic example is 'congruence modulo n': a ≡ b (mod n) means n divides (a-b). This is reflexive (a ≡ a), symmetric (a ≡ b implies b ≡ a), and transitive.\n\nEquivalence relations partition the set into equivalence classes. For mod 3, the integers partition into three classes: {...,-3,0,3,6,...}, {...,-2,1,4,7,...}, {...,-1,2,5,8,...}. Every element belongs to exactly one class.\n\nA partial order is reflexive, antisymmetric, and transitive. The classic example is ≤ on numbers, or ⊆ on sets. In a partial order, some elements may be incomparable.\n\nA total order is a partial order where any two elements are comparable. The integers with ≤ form a total order. Subsets of {1,2,3} with ⊆ form a partial order that's not total ({1} and {2} are incomparable).\n\nThese concepts underlie database design, sorting algorithms, and abstract algebra.",
                keyPoints: [
                  'Equivalence: reflexive, symmetric, transitive → partitions into classes',
                  'Partial order: reflexive, antisymmetric, transitive',
                  'Total order: any two elements comparable'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat243-ch5',
        number: 5,
        title: 'Graph Theory',
        duration: '4hr',
        topics: [
          {
            id: 'mat243-ch5-t1',
            number: '5.1',
            title: 'Introduction to Graphs',
            lessons: [
              {
                id: 'mat243-ch5-t1-l1',
                title: 'Graphs, Paths, and Connectivity',
                duration: '15 min',
                type: 'lesson',
                content: "A graph G = (V, E) consists of vertices V and edges E connecting pairs of vertices. Graphs model networks, relationships, and countless computer science problems.\n\nIn an undirected graph, edges have no direction: {u, v} connects u and v symmetrically. In a directed graph (digraph), edges are ordered pairs (u, v) going from u to v.\n\nThe degree of a vertex is the number of edges incident to it. In a digraph, we distinguish in-degree (incoming edges) and out-degree (outgoing edges). The sum of all degrees equals 2|E| because each edge contributes 2 to the total degree.\n\nA path is a sequence of vertices where each consecutive pair is connected by an edge. A cycle is a path that returns to its starting vertex. A graph is connected if there's a path between every pair of vertices.\n\nA tree is a connected graph with no cycles. Trees have exactly |V| - 1 edges. Adding any edge creates exactly one cycle; removing any edge disconnects the graph.\n\nGraphs can be represented as adjacency matrices (|V| × |V| matrix with 1s for edges) or adjacency lists (each vertex stores its neighbors). Matrices use O(V²) space; lists use O(V + E) space.",
                keyPoints: [
                  'Graph = vertices + edges; directed or undirected',
                  'Degree sum = 2|E|; trees have V-1 edges',
                  'Adjacency matrix vs adjacency list representations'
                ],
                visualExamples: [
                  {
                    title: 'Graph Terminology',
                    mainFormula: 'G = (V, E)',
                    formulaBoxes: [
                      { formula: 'V = {vertices}', description: 'The nodes/points in the graph', highlight: false },
                      { formula: 'E = {edges}', description: 'Connections between vertices', highlight: false },
                      { formula: 'deg(v)', description: 'Number of edges incident to vertex v', highlight: true }
                    ],
                    annotations: [
                      { text: 'Handshaking Lemma: Σ deg(v) = 2|E|', position: 'left', arrow: true }
                    ],
                    explanation: 'Graphs are everywhere: social networks (people are vertices, friendships are edges), road maps, dependency graphs in software.'
                  }
                ]
              },
              {
                id: 'mat243-ch5-t1-l2',
                title: 'Graph Algorithms: BFS and DFS',
                duration: '14 min',
                type: 'lesson',
                content: "Breadth-First Search (BFS) explores a graph level by level. Starting from a source vertex, it first visits all neighbors, then neighbors of neighbors, and so on. BFS uses a queue and finds shortest paths in unweighted graphs.\n\nBFS algorithm: Initialize all vertices as unvisited. Enqueue the source. While the queue isn't empty, dequeue a vertex, process it, and enqueue all unvisited neighbors (marking them visited).\n\nBFS time complexity is O(V + E) - we visit each vertex once and examine each edge once.\n\nDepth-First Search (DFS) explores as far as possible along each branch before backtracking. It uses a stack (or recursion). DFS is useful for detecting cycles, topological sorting, and finding connected components.\n\nDFS algorithm: Mark the current vertex as visited. For each unvisited neighbor, recursively DFS from that neighbor.\n\nDFS also runs in O(V + E) time. It naturally produces a spanning tree of the graph.\n\nBFS finds shortest paths; DFS is simpler to implement recursively and detects back edges for cycle detection. Choose based on what you need to find.",
                keyPoints: [
                  'BFS: queue-based, finds shortest paths, level-order',
                  'DFS: stack/recursion-based, explores deeply first',
                  'Both run in O(V + E) time'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== MAT 275 - DIFFERENTIAL EQUATIONS ====================
  {
    id: 'mat275',
    title: 'Modern Differential Equations',
    code: 'MAT 275',
    subject: 'math',
    description: 'First and second order differential equations, systems of equations, Laplace transforms, and applications',
    chapters: [
      {
        id: 'mat275-ch1',
        number: 1,
        title: 'First-Order Differential Equations',
        duration: '5hr',
        topics: [
          {
            id: 'mat275-ch1-t1',
            number: '1.1',
            title: 'Introduction to Differential Equations',
            lessons: [
              {
                id: 'mat275-ch1-t1-l1',
                title: 'What are Differential Equations?',
                duration: '12 min',
                type: 'lesson',
                content: "A differential equation is an equation involving derivatives of an unknown function. Unlike algebra where we solve for numbers, here we solve for functions.\n\nThe order of a differential equation is the highest derivative that appears. dy/dx = 2x is first order. d²y/dx² + y = 0 is second order.\n\nA solution is a function that satisfies the equation when substituted. For dy/dx = 2x, the solution is y = x² + C. The constant C represents a family of solutions - infinitely many curves, all shifted vertically.\n\nInitial conditions pin down a specific solution. If we add y(0) = 3, then C = 3, giving y = x² + 3.\n\nDifferential equations model real phenomena: population growth (dP/dt = kP), radioactive decay, cooling objects, spring-mass systems, electrical circuits. The equation captures the relationship between a quantity and its rate of change.\n\nWe classify DEs as ordinary (one independent variable) or partial (multiple independent variables). This course focuses on ODEs. We also distinguish linear equations (y and its derivatives appear linearly) from nonlinear ones.",
                keyPoints: [
                  'Differential equations: equations with derivatives',
                  'Order = highest derivative; solutions are functions',
                  'Initial conditions determine specific solutions from families'
                ],
                tips: ['Always verify your solution by substituting back into the original equation. This catches errors and builds intuition.'],
                visualExamples: [
                  {
                    title: 'General vs Particular Solution',
                    mainFormula: 'dy/dx = 2x → y = x² + C',
                    formulaBoxes: [
                      { formula: 'y = x² + C', description: 'General solution (family of parabolas)', highlight: false },
                      { formula: 'y(0) = 3', description: 'Initial condition', highlight: false },
                      { formula: 'y = x² + 3', description: 'Particular solution', highlight: true }
                    ],
                    annotations: [
                      { text: 'Each value of C gives a different parabola in the family', position: 'left', arrow: true }
                    ],
                    explanation: 'The general solution contains arbitrary constants. Initial conditions determine specific values for these constants.'
                  }
                ]
              }
            ]
          },
          {
            id: 'mat275-ch1-t2',
            number: '1.2',
            title: 'Separable Equations',
            lessons: [
              {
                id: 'mat275-ch1-t2-l1',
                title: 'Solving Separable Differential Equations',
                duration: '14 min',
                type: 'lesson',
                content: "A separable equation can be written as dy/dx = f(x)g(y), where the right side is a product of a function of x only and a function of y only.\n\nTo solve, separate the variables: (1/g(y)) dy = f(x) dx. Then integrate both sides: ∫(1/g(y)) dy = ∫f(x) dx + C.\n\nExample: Solve dy/dx = xy. Separate: (1/y) dy = x dx. Integrate: ln|y| = x²/2 + C. Solve for y: |y| = e^(x²/2 + C) = e^C · e^(x²/2). Let A = ±e^C: y = Ae^(x²/2).\n\nPopulation growth is modeled by dP/dt = kP. Separating: dP/P = k dt. Integrating: ln|P| = kt + C, so P = P₀e^(kt) where P₀ is the initial population. With k > 0, population grows exponentially.\n\nNewton's law of cooling: dT/dt = -k(T - Tₐ) where Tₐ is ambient temperature. Let u = T - Tₐ, so du/dt = -ku. Solution: u = u₀e^(-kt), so T = Tₐ + (T₀ - Tₐ)e^(-kt). Temperature approaches ambient exponentially.\n\nSeparable equations are the simplest to solve. Always check if separation is possible before trying other methods.",
                keyPoints: [
                  'Separable: dy/dx = f(x)g(y) → separate and integrate',
                  'Exponential growth: dP/dt = kP → P = P₀e^(kt)',
                  'Cooling: dT/dt = -k(T - Tₐ) → exponential approach to ambient'
                ],
                visualExamples: [
                  {
                    title: 'Separation of Variables',
                    mainFormula: 'dy/dx = xy',
                    formulaBoxes: [
                      { formula: '(1/y) dy = x dx', description: 'Separate variables', highlight: false },
                      { formula: '∫(1/y) dy = ∫x dx', description: 'Integrate both sides', highlight: false },
                      { formula: 'ln|y| = x²/2 + C', description: 'Result of integration', highlight: true },
                      { formula: 'y = Ae^(x²/2)', description: 'Solve for y', highlight: true }
                    ],
                    annotations: [
                      { text: 'Treat dy/dx as a fraction for separation', position: 'left', arrow: true }
                    ],
                    explanation: 'The key is recognizing when the equation can be rewritten with y\'s on one side and x\'s on the other.'
                  }
                ]
              }
            ]
          },
          {
            id: 'mat275-ch1-t3',
            number: '1.3',
            title: 'Linear First-Order Equations',
            lessons: [
              {
                id: 'mat275-ch1-t3-l1',
                title: 'The Integrating Factor Method',
                duration: '16 min',
                type: 'lesson',
                content: "A first-order linear equation has the form dy/dx + P(x)y = Q(x). This is linear in y and dy/dx.\n\nThe integrating factor method solves these systematically. The integrating factor is μ(x) = e^(∫P(x)dx).\n\nMultiply both sides by μ: μ(dy/dx) + μP(x)y = μQ(x). The left side is exactly d/dx[μy] by the product rule! So d/dx[μy] = μQ(x).\n\nIntegrate: μy = ∫μQ(x)dx + C. Solve for y: y = (1/μ)[∫μQ(x)dx + C].\n\nExample: Solve dy/dx + 2y = e^x. Here P(x) = 2, Q(x) = e^x. The integrating factor is μ = e^(∫2dx) = e^(2x).\n\nMultiply: e^(2x)(dy/dx) + 2e^(2x)y = e^(3x). The left side is d/dx[e^(2x)y].\n\nIntegrate: e^(2x)y = ∫e^(3x)dx = (1/3)e^(3x) + C.\n\nSolve: y = (1/3)e^x + Ce^(-2x).\n\nVerify: dy/dx = (1/3)e^x - 2Ce^(-2x). Then dy/dx + 2y = (1/3)e^x - 2Ce^(-2x) + (2/3)e^x + 2Ce^(-2x) = e^x. ✓",
                keyPoints: [
                  'Standard form: dy/dx + P(x)y = Q(x)',
                  'Integrating factor: μ = e^(∫P dx)',
                  'd/dx[μy] = μQ, then integrate'
                ],
                visualExamples: [
                  {
                    title: 'Integrating Factor Method',
                    mainFormula: 'μ(x) = e^(∫P(x)dx)',
                    formulaBoxes: [
                      { formula: 'dy/dx + P(x)y = Q(x)', description: 'Standard linear form', highlight: false },
                      { formula: 'μ = e^(∫P dx)', description: 'Calculate integrating factor', highlight: true },
                      { formula: 'd/dx[μy] = μQ', description: 'Multiply by μ; left side simplifies', highlight: false },
                      { formula: 'y = (1/μ)∫μQ dx + C/μ', description: 'Final solution form', highlight: true }
                    ],
                    annotations: [
                      { text: 'The integrating factor makes the left side an exact derivative', position: 'left', arrow: true }
                    ],
                    explanation: 'This method works for ALL first-order linear equations. Memorize the pattern!'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat275-ch2',
        number: 2,
        title: 'Second-Order Linear Equations',
        duration: '6hr',
        topics: [
          {
            id: 'mat275-ch2-t1',
            number: '2.1',
            title: 'Homogeneous Equations with Constant Coefficients',
            lessons: [
              {
                id: 'mat275-ch2-t1-l1',
                title: 'The Characteristic Equation',
                duration: '18 min',
                type: 'lesson',
                content: "Consider ay'' + by' + cy = 0 with constant coefficients a, b, c. We guess solutions of the form y = e^(rx).\n\nSubstituting: ar²e^(rx) + bre^(rx) + ce^(rx) = 0. Factor out e^(rx): (ar² + br + c)e^(rx) = 0. Since e^(rx) ≠ 0, we need ar² + br + c = 0.\n\nThis is the characteristic equation. Its roots determine the solution form.\n\nCase 1: Two distinct real roots r₁, r₂. General solution: y = c₁e^(r₁x) + c₂e^(r₂x).\n\nCase 2: One repeated real root r. General solution: y = c₁e^(rx) + c₂xe^(rx). The factor x appears because we need two independent solutions.\n\nCase 3: Complex conjugate roots α ± βi. General solution: y = e^(αx)(c₁cos(βx) + c₂sin(βx)). This produces oscillatory behavior.\n\nExample: y'' - 5y' + 6y = 0. Characteristic: r² - 5r + 6 = 0, so (r-2)(r-3) = 0, giving r = 2, 3. Solution: y = c₁e^(2x) + c₂e^(3x).\n\nExample: y'' + 4y = 0. Characteristic: r² + 4 = 0, so r = ±2i. This is α = 0, β = 2. Solution: y = c₁cos(2x) + c₂sin(2x). Pure oscillation!",
                keyPoints: [
                  'Guess y = e^(rx), get characteristic equation ar² + br + c = 0',
                  'Distinct roots: c₁e^(r₁x) + c₂e^(r₂x)',
                  'Complex roots α±βi: e^(αx)(c₁cos(βx) + c₂sin(βx))'
                ],
                visualExamples: [
                  {
                    title: 'Characteristic Equation Cases',
                    mainFormula: 'ar² + br + c = 0',
                    formulaBoxes: [
                      { formula: 'r₁, r₂ real distinct', description: 'y = c₁e^(r₁x) + c₂e^(r₂x)', highlight: false },
                      { formula: 'r repeated', description: 'y = c₁e^(rx) + c₂xe^(rx)', highlight: false },
                      { formula: 'r = α ± βi complex', description: 'y = e^(αx)(c₁cos(βx) + c₂sin(βx))', highlight: true }
                    ],
                    annotations: [
                      { text: 'Complex roots produce oscillations!', position: 'right', arrow: true }
                    ],
                    explanation: 'The discriminant b² - 4ac determines which case applies, just like in the quadratic formula.'
                  }
                ]
              }
            ]
          },
          {
            id: 'mat275-ch2-t2',
            number: '2.2',
            title: 'Nonhomogeneous Equations',
            lessons: [
              {
                id: 'mat275-ch2-t2-l1',
                title: 'Method of Undetermined Coefficients',
                duration: '16 min',
                type: 'lesson',
                content: "For ay'' + by' + cy = g(x), the general solution is y = yₕ + yₚ where yₕ is the homogeneous solution and yₚ is a particular solution.\n\nUndetermined coefficients works when g(x) is a polynomial, exponential, sine, cosine, or products of these.\n\nThe idea: guess the form of yₚ based on g(x), with unknown coefficients. Substitute into the equation and solve for the coefficients.\n\nIf g(x) = polynomial of degree n, try yₚ = Aₙxⁿ + ... + A₁x + A₀.\nIf g(x) = e^(kx), try yₚ = Ae^(kx).\nIf g(x) = cos(kx) or sin(kx), try yₚ = Acos(kx) + Bsin(kx).\nFor products, use products of the corresponding forms.\n\nCrucial modification: if your guess is part of yₕ, multiply by x (or x² if needed) until it's independent.\n\nExample: y'' - 3y' + 2y = 4e^(3x). Characteristic: r² - 3r + 2 = 0, roots r = 1, 2. So yₕ = c₁e^x + c₂e^(2x).\n\nTry yₚ = Ae^(3x). Then y'ₚ = 3Ae^(3x), y''ₚ = 9Ae^(3x). Substitute: 9Ae^(3x) - 9Ae^(3x) + 2Ae^(3x) = 4e^(3x). So 2A = 4, A = 2.\n\nGeneral solution: y = c₁e^x + c₂e^(2x) + 2e^(3x).",
                keyPoints: [
                  'General solution = homogeneous + particular',
                  'Guess form based on g(x), solve for coefficients',
                  'If guess matches yₕ, multiply by x'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat275-ch3',
        number: 3,
        title: 'Laplace Transforms',
        duration: '5hr',
        topics: [
          {
            id: 'mat275-ch3-t1',
            number: '3.1',
            title: 'Definition and Basic Transforms',
            lessons: [
              {
                id: 'mat275-ch3-t1-l1',
                title: 'Introduction to Laplace Transforms',
                duration: '15 min',
                type: 'lesson',
                content: "The Laplace transform converts differential equations into algebraic equations, which are easier to solve. It's especially powerful for initial value problems.\n\nDefinition: L{f(t)} = F(s) = ∫₀^∞ e^(-st)f(t)dt. We transform functions of t into functions of s.\n\nBasic transforms:\nL{1} = 1/s for s > 0\nL{t} = 1/s²\nL{tⁿ} = n!/s^(n+1)\nL{e^(at)} = 1/(s-a) for s > a\nL{sin(bt)} = b/(s² + b²)\nL{cos(bt)} = s/(s² + b²)\n\nLinearity: L{af(t) + bg(t)} = aL{f(t)} + bL{g(t)}. Transforms distribute over sums.\n\nCrucially, L{f'(t)} = sF(s) - f(0). Differentiation becomes multiplication by s (minus initial value). Similarly, L{f''(t)} = s²F(s) - sf(0) - f'(0).\n\nThis is the key: derivatives turn into polynomials in s. A differential equation becomes an algebraic equation in F(s). Solve for F(s), then inverse transform to get f(t).",
                keyPoints: [
                  'L{f(t)} = ∫₀^∞ e^(-st)f(t)dt',
                  'Transforms derivatives: L{f\'} = sF(s) - f(0)',
                  'Converts DEs to algebraic equations'
                ],
                visualExamples: [
                  {
                    title: 'Common Laplace Transforms',
                    mainFormula: 'L{f(t)} = F(s)',
                    formulaBoxes: [
                      { formula: 'L{1} = 1/s', description: 'Constant function', highlight: false },
                      { formula: 'L{e^(at)} = 1/(s-a)', description: 'Exponential', highlight: true },
                      { formula: 'L{sin(bt)} = b/(s²+b²)', description: 'Sine function', highlight: false },
                      { formula: 'L{f\'} = sF(s) - f(0)', description: 'Derivative property', highlight: true }
                    ],
                    annotations: [
                      { text: 'Memorize these - they\'re used constantly!', position: 'left', arrow: true }
                    ],
                    explanation: 'The Laplace transform is a powerful tool because it turns calculus into algebra.'
                  }
                ]
              }
            ]
          },
          {
            id: 'mat275-ch3-t2',
            number: '3.2',
            title: 'Solving Initial Value Problems',
            lessons: [
              {
                id: 'mat275-ch3-t2-l1',
                title: 'Using Laplace Transforms to Solve DEs',
                duration: '18 min',
                type: 'lesson',
                content: "The Laplace method for solving y'' + ay' + by = g(t) with initial conditions y(0), y'(0):\n\nStep 1: Take the Laplace transform of both sides.\nL{y''} + aL{y'} + bL{y} = L{g(t)}\n[s²Y(s) - sy(0) - y'(0)] + a[sY(s) - y(0)] + bY(s) = G(s)\n\nStep 2: Solve algebraically for Y(s).\n(s² + as + b)Y(s) = G(s) + sy(0) + y'(0) + ay(0)\nY(s) = [G(s) + initial value terms] / (s² + as + b)\n\nStep 3: Use partial fractions to simplify Y(s).\n\nStep 4: Take the inverse Laplace transform to find y(t).\n\nExample: Solve y'' + 4y = 0 with y(0) = 2, y'(0) = 0.\n\nTransform: s²Y - 2s - 0 + 4Y = 0. So (s² + 4)Y = 2s, Y = 2s/(s² + 4).\n\nRecognize: L{cos(2t)} = s/(s² + 4). So Y = 2 · s/(s² + 4).\n\nInverse: y(t) = 2cos(2t).\n\nThe Laplace method automatically handles initial conditions - they appear in the algebraic equation. This is its major advantage over other methods.",
                keyPoints: [
                  'Transform DE → algebraic equation in Y(s)',
                  'Initial conditions automatically incorporated',
                  'Solve for Y(s), partial fractions, inverse transform'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat275-ch4',
        number: 4,
        title: 'Systems of Differential Equations',
        duration: '4hr',
        topics: [
          {
            id: 'mat275-ch4-t1',
            number: '4.1',
            title: 'Linear Systems',
            lessons: [
              {
                id: 'mat275-ch4-t1-l1',
                title: 'Solving Systems Using Eigenvalues',
                duration: '18 min',
                type: 'lesson',
                content: "A system of two first-order linear DEs can be written as X' = AX where X is a vector [x, y]ᵀ and A is a 2×2 matrix.\n\nWe guess solutions of the form X = ve^(λt) where v is a constant vector. Substituting: λve^(λt) = Ave^(λt), so Av = λv.\n\nThis means λ is an eigenvalue and v is an eigenvector of A! The solution method reduces to finding eigenvalues and eigenvectors.\n\nFor a 2×2 matrix A, find eigenvalues by solving det(A - λI) = 0, which gives a quadratic. Then for each eigenvalue, solve (A - λI)v = 0 to find the eigenvector.\n\nCase 1: Two distinct real eigenvalues λ₁, λ₂ with eigenvectors v₁, v₂.\nGeneral solution: X = c₁v₁e^(λ₁t) + c₂v₂e^(λ₂t)\n\nCase 2: Complex eigenvalues α ± βi with eigenvector v = a + bi.\nSolution involves e^(αt)cos(βt) and e^(αt)sin(βt) - oscillatory behavior.\n\nCase 3: Repeated eigenvalue - may need generalized eigenvectors.\n\nPhysical interpretation: Positive eigenvalues mean growth, negative mean decay. Complex eigenvalues mean oscillation. The eigenvectors determine the directions of these behaviors.",
                keyPoints: [
                  'Write system as X\' = AX',
                  'Eigenvalues determine solution type',
                  'X = c₁v₁e^(λ₁t) + c₂v₂e^(λ₂t) for distinct real eigenvalues'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== CSE 310 - DATA STRUCTURES & ALGORITHMS ====================
  {
    id: 'cse310',
    title: 'Data Structures and Algorithms',
    code: 'CSE 310',
    subject: 'cse',
    description: 'Advanced data structures, algorithm design, complexity analysis, sorting, graphs, and dynamic programming',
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
                duration: '16 min',
                type: 'lesson',
                content: "Algorithm analysis predicts how resource usage scales with input size. We care about behavior as inputs get large, not exact counts.\n\nBig-O notation O(g(n)) describes an upper bound. f(n) = O(g(n)) means f(n) ≤ c·g(n) for some constant c and all sufficiently large n. We say f 'is at most order g'. O(n²) means the algorithm takes at most quadratic time.\n\nBig-Omega Ω(g(n)) describes a lower bound. f(n) = Ω(g(n)) means f(n) ≥ c·g(n) for some c > 0 and large n. It represents 'at least' growth.\n\nBig-Theta Θ(g(n)) is a tight bound - both upper and lower. f(n) = Θ(g(n)) means c₁·g(n) ≤ f(n) ≤ c₂·g(n). The algorithm grows exactly like g(n) asymptotically.\n\nCommon complexities in order: O(1) constant, O(log n) logarithmic, O(n) linear, O(n log n) linearithmic, O(n²) quadratic, O(n³) cubic, O(2ⁿ) exponential.\n\nRules: Drop constants (2n² → O(n²)). Drop lower-order terms (n² + n → O(n²)). Multiply for nested loops. Add for sequential operations.\n\nExample: Two nested loops over n elements is O(n²). A loop followed by another loop is O(n) + O(n) = O(n).",
                keyPoints: [
                  'O(g): upper bound; Ω(g): lower bound; Θ(g): tight bound',
                  'Drop constants and lower-order terms',
                  'Common: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)'
                ],
                visualExamples: [
                  {
                    title: 'Asymptotic Notation',
                    mainFormula: 'O(g(n)), Ω(g(n)), Θ(g(n))',
                    formulaBoxes: [
                      { formula: 'O(g(n))', description: 'Upper bound: f(n) ≤ c·g(n)', highlight: true },
                      { formula: 'Ω(g(n))', description: 'Lower bound: f(n) ≥ c·g(n)', highlight: false },
                      { formula: 'Θ(g(n))', description: 'Tight bound: c₁·g(n) ≤ f(n) ≤ c₂·g(n)', highlight: true }
                    ],
                    annotations: [
                      { text: 'Big-O is most common for "worst case" analysis', position: 'left', arrow: true }
                    ],
                    explanation: 'Think of O as ≤, Ω as ≥, and Θ as = for growth rates.'
                  }
                ]
              },
              {
                id: 'cse310-ch1-t1-l2',
                title: 'Analyzing Recursive Algorithms',
                duration: '14 min',
                type: 'lesson',
                content: "Recursive algorithms are analyzed using recurrence relations. T(n) expresses the time for input size n in terms of smaller inputs.\n\nMerge sort: T(n) = 2T(n/2) + Θ(n). We make 2 recursive calls on halves, then merge in linear time.\n\nBinary search: T(n) = T(n/2) + Θ(1). One recursive call on half, constant work otherwise.\n\nThe Master Theorem solves recurrences of the form T(n) = aT(n/b) + f(n), where a ≥ 1 is the number of subproblems, n/b is the subproblem size, and f(n) is the work outside recursion.\n\nCompare f(n) to n^(log_b(a)):\n- If f(n) = O(n^(log_b(a) - ε)), then T(n) = Θ(n^(log_b(a))). Recursion dominates.\n- If f(n) = Θ(n^(log_b(a))), then T(n) = Θ(n^(log_b(a)) log n). Equal work at each level.\n- If f(n) = Ω(n^(log_b(a) + ε)), then T(n) = Θ(f(n)). Non-recursive work dominates.\n\nMerge sort: a=2, b=2, f(n)=n. log₂2=1, so compare n to n¹. They're equal! T(n) = Θ(n log n).\n\nBinary search: a=1, b=2, f(n)=1. log₂1=0, so compare 1 to n⁰=1. Equal! T(n) = Θ(log n).",
                keyPoints: [
                  'Recurrence: T(n) in terms of T(smaller)',
                  'Master Theorem: T(n) = aT(n/b) + f(n)',
                  'Compare f(n) to n^(log_b(a)) to determine complexity'
                ],
                visualExamples: [
                  {
                    title: 'Master Theorem',
                    mainFormula: 'T(n) = aT(n/b) + f(n)',
                    formulaBoxes: [
                      { formula: 'a = # subproblems', description: 'How many recursive calls?', highlight: false },
                      { formula: 'n/b = subproblem size', description: 'How much smaller?', highlight: false },
                      { formula: 'f(n) = non-recursive work', description: 'Work at current level', highlight: false },
                      { formula: 'Compare f(n) to n^(log_b(a))', description: 'Determines which case applies', highlight: true }
                    ],
                    annotations: [
                      { text: 'If equal: T(n) = Θ(f(n) log n)', position: 'right', arrow: true }
                    ],
                    explanation: 'The Master Theorem is a shortcut for analyzing divide-and-conquer algorithms.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse310-ch2',
        number: 2,
        title: 'Sorting Algorithms',
        duration: '5hr',
        topics: [
          {
            id: 'cse310-ch2-t1',
            number: '2.1',
            title: 'Comparison-Based Sorting',
            lessons: [
              {
                id: 'cse310-ch2-t1-l1',
                title: 'Merge Sort and Quick Sort',
                duration: '18 min',
                type: 'lesson',
                content: "Merge sort divides the array in half, recursively sorts each half, then merges the sorted halves. The key insight: merging two sorted arrays takes linear time.\n\nMerge sort analysis: T(n) = 2T(n/2) + Θ(n). By the Master Theorem, T(n) = Θ(n log n). This is optimal for comparison-based sorting! The lower bound is Ω(n log n) because we need log(n!) = Θ(n log n) comparisons to distinguish n! permutations.\n\nMerge sort is stable (preserves order of equal elements) and consistent (always n log n), but requires O(n) extra space for merging.\n\nQuick sort picks a 'pivot' element, partitions the array so elements less than pivot come before it and greater come after, then recursively sorts the partitions.\n\nQuick sort analysis: Best/average case O(n log n) when partitions are balanced. Worst case O(n²) when pivot always selects min or max. Randomized pivot selection gives expected O(n log n).\n\nQuick sort is in-place (O(log n) stack space) and often faster than merge sort due to cache efficiency, despite the same asymptotic complexity. However, it's not stable.\n\nIn practice: Use quick sort for general sorting, merge sort when stability matters or for linked lists, and hybrid algorithms like Timsort (used by Python and Java) for the best of both.",
                keyPoints: [
                  'Merge sort: Θ(n log n) always, stable, O(n) space',
                  'Quick sort: O(n log n) average, O(n²) worst, in-place',
                  'Lower bound for comparison sorts: Ω(n log n)'
                ],
                visualExamples: [
                  {
                    title: 'Sorting Algorithm Comparison',
                    mainFormula: 'Comparison: Merge vs Quick Sort',
                    formulaBoxes: [
                      { formula: 'Merge Sort: Θ(n log n)', description: 'Always n log n, stable, needs O(n) space', highlight: true },
                      { formula: 'Quick Sort: O(n log n) avg', description: 'Fast in practice, in-place, not stable', highlight: true },
                      { formula: 'Quick Sort: O(n²) worst', description: 'Bad pivot choices cause quadratic time', highlight: false }
                    ],
                    annotations: [
                      { text: 'No comparison sort can beat Ω(n log n)', position: 'left', arrow: true }
                    ],
                    explanation: 'Choose based on stability requirements and space constraints.'
                  }
                ]
              },
              {
                id: 'cse310-ch2-t1-l2',
                title: 'Heap Sort',
                duration: '14 min',
                type: 'lesson',
                content: "A heap is a complete binary tree where each node is greater than (max-heap) or less than (min-heap) its children. Heaps support insert and extract-max in O(log n) time.\n\nHeap property: For a max-heap, A[parent(i)] ≥ A[i]. In array representation: parent(i) = (i-1)/2, left(i) = 2i+1, right(i) = 2i+2.\n\nHeapify(A, i) fixes the heap property at node i assuming subtrees are already heaps. Compare A[i] with its children, swap with the larger child if needed, and recursively heapify the affected subtree. Time: O(log n).\n\nBuild-Heap converts an arbitrary array to a heap. Call heapify on each non-leaf node from bottom to top. Time: O(n), not O(n log n) as you might expect, because most nodes are near the bottom.\n\nHeap sort: Build a max-heap. Repeatedly extract the max (swap root with last element, reduce heap size, heapify root). Time: O(n log n).\n\nHeap sort is in-place and has guaranteed O(n log n) worst-case time, but it's not stable and has poor cache performance compared to quick sort.\n\nPriority queues are the main application of heaps: efficiently support insert and extract-min/max operations.",
                keyPoints: [
                  'Heap: complete binary tree with heap property',
                  'Heapify: O(log n); Build-Heap: O(n)',
                  'Heap sort: O(n log n) worst case, in-place, not stable'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse310-ch3',
        number: 3,
        title: 'Trees and Binary Search Trees',
        duration: '4hr',
        topics: [
          {
            id: 'cse310-ch3-t1',
            number: '3.1',
            title: 'Binary Search Trees',
            lessons: [
              {
                id: 'cse310-ch3-t1-l1',
                title: 'BST Operations',
                duration: '16 min',
                type: 'lesson',
                content: "A binary search tree (BST) is a binary tree where for every node, all keys in the left subtree are smaller and all keys in the right subtree are larger.\n\nSearch: Compare target with current node. If smaller, go left; if larger, go right. Time: O(h) where h is tree height.\n\nInsert: Search for the key's position, insert as a new leaf. Time: O(h).\n\nDelete is trickier. Three cases:\n1. Node is a leaf: just remove it.\n2. Node has one child: replace node with its child.\n3. Node has two children: replace with in-order successor (leftmost node in right subtree), then delete the successor.\n\nIn-order traversal (left, root, right) visits nodes in sorted order. This is the key property of BSTs.\n\nThe height h can range from log n (balanced tree) to n (degenerate tree that's a linked list). Average case for random insertions is O(log n), but worst case is O(n).\n\nBalanced BSTs (AVL trees, Red-Black trees) maintain O(log n) height through rotations during insert/delete, guaranteeing O(log n) operations.\n\nBSTs support dynamic sorted data: insert, delete, search, min, max, predecessor, successor all in O(log n) for balanced trees.",
                keyPoints: [
                  'BST property: left < node < right',
                  'Search, insert, delete: O(h) where h is height',
                  'Balanced BSTs guarantee h = O(log n)'
                ],
                visualExamples: [
                  {
                    title: 'BST Operations Complexity',
                    mainFormula: 'Time: O(h)',
                    formulaBoxes: [
                      { formula: 'Search: O(h)', description: 'Compare and go left or right', highlight: false },
                      { formula: 'Insert: O(h)', description: 'Search for position, add leaf', highlight: false },
                      { formula: 'Delete: O(h)', description: 'Three cases based on children', highlight: false },
                      { formula: 'Balanced: h = O(log n)', description: 'AVL, Red-Black trees maintain balance', highlight: true }
                    ],
                    annotations: [
                      { text: 'Unbalanced BST degenerates to O(n) operations', position: 'left', arrow: true }
                    ],
                    explanation: 'The height determines efficiency. Balanced trees are crucial for worst-case guarantees.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse310-ch4',
        number: 4,
        title: 'Hash Tables',
        duration: '3hr',
        topics: [
          {
            id: 'cse310-ch4-t1',
            number: '4.1',
            title: 'Hashing Fundamentals',
            lessons: [
              {
                id: 'cse310-ch4-t1-l1',
                title: 'Hash Functions and Collision Resolution',
                duration: '16 min',
                type: 'lesson',
                content: "Hash tables provide O(1) average-case insert, delete, and search by using a hash function to compute array indices from keys.\n\nA hash function h(k) maps keys to indices in range [0, m-1]. Good hash functions distribute keys uniformly across the table.\n\nDivision method: h(k) = k mod m. Choose m as a prime not close to a power of 2.\n\nMultiplication method: h(k) = floor(m(kA mod 1)) where A ≈ (√5 - 1)/2 works well.\n\nCollisions occur when h(k₁) = h(k₂) for different keys. Two main resolution strategies:\n\nChaining: Each table slot holds a linked list of elements hashing to that slot. Search walks the list. Average list length is n/m = α (load factor). Operations are O(1 + α) average.\n\nOpen addressing: All elements stored in the table itself. On collision, probe for an empty slot. Linear probing: try h(k)+1, h(k)+2, etc. Quadratic probing: try h(k)+1², h(k)+2², etc. Double hashing: use a second hash function for probe sequence.\n\nOpen addressing requires α < 1 and suffers from clustering (consecutive runs of filled slots). Deletions are tricky - use tombstones.\n\nHash tables excel when you need fast lookup by key. They don't support ordering operations like min/max efficiently.",
                keyPoints: [
                  'Hash function maps keys to indices',
                  'Chaining: linked lists at each slot',
                  'Open addressing: probe for empty slots'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse310-ch5',
        number: 5,
        title: 'Graph Algorithms',
        duration: '5hr',
        topics: [
          {
            id: 'cse310-ch5-t1',
            number: '5.1',
            title: 'Shortest Paths',
            lessons: [
              {
                id: 'cse310-ch5-t1-l1',
                title: "Dijkstra's Algorithm",
                duration: '18 min',
                type: 'lesson',
                content: "Dijkstra's algorithm finds shortest paths from a source vertex to all other vertices in a graph with non-negative edge weights.\n\nIdea: Maintain a set S of vertices whose shortest path is known. Repeatedly add the closest vertex not in S, then update distances to its neighbors.\n\nAlgorithm:\n1. Initialize d[source] = 0, d[v] = ∞ for all other vertices.\n2. Use a priority queue keyed by distance.\n3. Extract minimum, add to S.\n4. For each neighbor: if d[u] + w(u,v) < d[v], update d[v] and add to queue.\n5. Repeat until queue empty.\n\nCorrectness relies on edge weights being non-negative. The greedy choice of the minimum distance vertex is always optimal because no shorter path can be found later.\n\nTime complexity: O((V + E) log V) with a binary heap, O(V² + E) with an array. For sparse graphs, use the heap. For dense graphs, the array version may be faster.\n\nDijkstra's doesn't work with negative edges because a later discovery might provide a shorter path. For negative edges (without negative cycles), use Bellman-Ford: O(VE) time, relaxes all edges V-1 times.\n\nApplications: GPS navigation, network routing, and any weighted shortest-path problem with non-negative weights.",
                keyPoints: [
                  'Greedy: always process minimum distance vertex',
                  'Time: O((V+E) log V) with binary heap',
                  'Requires non-negative edge weights'
                ],
                visualExamples: [
                  {
                    title: "Dijkstra's Algorithm",
                    mainFormula: 'd[v] = min(d[v], d[u] + w(u,v))',
                    formulaBoxes: [
                      { formula: 'd[source] = 0', description: 'Initialize source distance', highlight: false },
                      { formula: 'd[v] = ∞', description: 'All others start at infinity', highlight: false },
                      { formula: 'Extract-Min + Relax', description: 'Greedily process closest vertex', highlight: true }
                    ],
                    annotations: [
                      { text: 'Priority queue enables efficient minimum extraction', position: 'left', arrow: true }
                    ],
                    explanation: 'The "relaxation" step checks if going through u provides a shorter path to v.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse310-ch5-t2',
            number: '5.2',
            title: 'Minimum Spanning Trees',
            lessons: [
              {
                id: 'cse310-ch5-t2-l1',
                title: 'Prim and Kruskal Algorithms',
                duration: '16 min',
                type: 'lesson',
                content: "A minimum spanning tree (MST) of a connected, weighted graph is a tree including all vertices with minimum total edge weight.\n\nPrim's algorithm: Grow the tree from a starting vertex. Repeatedly add the minimum weight edge connecting the tree to a new vertex.\n\nPrim's implementation: Use a priority queue of vertices keyed by minimum edge weight to the growing tree. Update keys when new edges are discovered. Time: O((V+E) log V) with binary heap.\n\nKruskal's algorithm: Sort all edges by weight. Add edges in order, skipping any that would create a cycle.\n\nKruskal uses Union-Find (disjoint set) to efficiently check if adding an edge creates a cycle. If the two endpoints are in different sets, add the edge and union the sets. Time: O(E log E) for sorting, nearly O(E) for union-find with path compression.\n\nBoth algorithms are greedy and always produce an MST. They make locally optimal choices that turn out to be globally optimal.\n\nProof of correctness relies on the 'cut property': for any cut (partition of vertices), the minimum weight edge crossing the cut is in some MST.\n\nApplications: Network design (minimize cable/pipe length), clustering (delete heavy edges from MST), and approximation algorithms.",
                keyPoints: [
                  'Prim: grow tree, add minimum edge to new vertex',
                  'Kruskal: sort edges, add if no cycle (Union-Find)',
                  'Both are greedy, both produce MST'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse310-ch6',
        number: 6,
        title: 'Dynamic Programming',
        duration: '5hr',
        topics: [
          {
            id: 'cse310-ch6-t1',
            number: '6.1',
            title: 'DP Principles',
            lessons: [
              {
                id: 'cse310-ch6-t1-l1',
                title: 'Introduction to Dynamic Programming',
                duration: '18 min',
                type: 'lesson',
                content: "Dynamic programming solves problems by combining solutions to overlapping subproblems. It's applicable when a problem has optimal substructure (optimal solution contains optimal solutions to subproblems) and overlapping subproblems.\n\nKey insight: Compute each subproblem once and store the result. This avoids redundant computation that makes naive recursion exponential.\n\nTwo approaches:\n1. Top-down with memoization: Write recursive solution, cache results.\n2. Bottom-up: Fill a table in order so subproblems are solved before needed.\n\nFibonacci example: Naive recursion is O(2ⁿ) because fib(n-1) and fib(n-2) overlap. With memoization: O(n) time, O(n) space.\n\nDP recipe:\n1. Define subproblems: What are we computing for each state?\n2. Write recurrence: How does the solution depend on smaller subproblems?\n3. Identify base cases.\n4. Determine computation order (bottom-up) or use memoization (top-down).\n5. Analyze time and space.\n\nClassic examples: Longest common subsequence, edit distance, matrix chain multiplication, knapsack, shortest paths (Bellman-Ford, Floyd-Warshall).\n\nDP transforms exponential time into polynomial time by recognizing and eliminating redundant computation.",
                keyPoints: [
                  'Optimal substructure + overlapping subproblems',
                  'Memoization (top-down) or tabulation (bottom-up)',
                  'Transforms exponential → polynomial time'
                ],
                visualExamples: [
                  {
                    title: 'Dynamic Programming Steps',
                    mainFormula: 'DP = Subproblems + Recurrence + Memoization',
                    formulaBoxes: [
                      { formula: '1. Define subproblems', description: 'What states do we need?', highlight: false },
                      { formula: '2. Write recurrence', description: 'How do solutions relate?', highlight: true },
                      { formula: '3. Base cases', description: 'Where do we start?', highlight: false },
                      { formula: '4. Order/Memoize', description: 'How to compute efficiently?', highlight: true }
                    ],
                    annotations: [
                      { text: 'The recurrence relation is the heart of DP', position: 'left', arrow: true }
                    ],
                    explanation: 'DP is about identifying what information to remember and how to combine it.'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== CSE 330 - OPERATING SYSTEMS ====================
  {
    id: 'cse330',
    title: 'Operating Systems',
    code: 'CSE 330',
    subject: 'cse',
    description: 'Processes, threads, synchronization, memory management, file systems, and security',
    chapters: [
      {
        id: 'cse330-ch1',
        number: 1,
        title: 'Introduction to Operating Systems',
        duration: '2hr',
        topics: [
          {
            id: 'cse330-ch1-t1',
            number: '1.1',
            title: 'OS Fundamentals',
            lessons: [
              {
                id: 'cse330-ch1-t1-l1',
                title: 'What is an Operating System?',
                duration: '12 min',
                type: 'lesson',
                content: "An operating system is software that manages computer hardware and provides services for programs. It's the intermediary between users and hardware.\n\nKey roles: Resource allocation (CPU, memory, I/O devices), abstraction (hide hardware complexity), protection (isolate processes, enforce security), and efficiency (maximize resource utilization).\n\nOS structure: The kernel is the core, running in privileged mode with full hardware access. User programs run in user mode with restricted access. System calls are the interface between them.\n\nCommon OS types: Batch systems (process jobs sequentially), time-sharing (multiple users, rapid switching), real-time (guaranteed response times), distributed (multiple machines), and mobile (power-constrained devices).\n\nKernel architectures: Monolithic kernels (Linux) have all services in kernel space - fast but complex. Microkernels (MINIX) keep only essentials in kernel - more modular but slower due to message passing. Hybrid kernels (Windows NT) combine both approaches.\n\nThe OS provides abstractions: processes (running programs), virtual memory (each program thinks it has all memory), files (persistent named data). These abstractions hide hardware complexity and enable portability.\n\nYou interact with the OS through shell (command line), GUI, or system calls in programs.",
                keyPoints: [
                  'OS manages hardware and provides services',
                  'Kernel runs in privileged mode; user programs in user mode',
                  'Key abstractions: processes, virtual memory, files'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse330-ch2',
        number: 2,
        title: 'Processes and Threads',
        duration: '5hr',
        topics: [
          {
            id: 'cse330-ch2-t1',
            number: '2.1',
            title: 'Process Concepts',
            lessons: [
              {
                id: 'cse330-ch2-t1-l1',
                title: 'Processes and Process States',
                duration: '14 min',
                type: 'lesson',
                content: "A process is a program in execution. It includes the program code, current activity (program counter, registers), stack (temporary data), data section (global variables), and heap (dynamically allocated memory).\n\nProcess states: New (being created), Ready (waiting for CPU), Running (executing), Waiting/Blocked (waiting for I/O or event), Terminated (finished). The scheduler moves processes between Ready and Running.\n\nThe Process Control Block (PCB) stores all information about a process: state, program counter, CPU registers, memory management info, I/O status, accounting info. When switching processes, the OS saves the current process's PCB and loads the next process's.\n\nContext switching is the overhead of switching CPU from one process to another. The OS must save state, select next process (scheduling), and restore state. It takes microseconds but adds up with frequent switches.\n\nProcess creation: Parent creates child (fork in Unix). Options include resource sharing (all, some, or none) and execution (concurrent or parent waits). Child gets a copy of parent's address space.\n\nProcess termination: Normal exit, error exit, killed by another process (kill), or killed by OS (resource violation). Parent may wait for child to collect exit status.\n\nInter-process communication (IPC): Shared memory (fast but needs synchronization) or message passing (cleaner but slower).",
                keyPoints: [
                  'Process = program + execution state',
                  'States: New, Ready, Running, Waiting, Terminated',
                  'PCB stores all process information'
                ],
                visualExamples: [
                  {
                    title: 'Process State Diagram',
                    mainFormula: 'New → Ready → Running → Terminated',
                    formulaBoxes: [
                      { formula: 'New → Ready', description: 'Process created, waiting for CPU', highlight: false },
                      { formula: 'Ready → Running', description: 'Scheduler dispatches process', highlight: true },
                      { formula: 'Running → Waiting', description: 'Process needs I/O or event', highlight: false },
                      { formula: 'Running → Ready', description: 'Time slice expired (preemption)', highlight: true }
                    ],
                    annotations: [
                      { text: 'Context switch saves/restores PCB', position: 'left', arrow: true }
                    ],
                    explanation: 'Understanding process states is fundamental to understanding CPU scheduling.'
                  }
                ]
              },
              {
                id: 'cse330-ch2-t1-l2',
                title: 'Threads and Multithreading',
                duration: '16 min',
                type: 'lesson',
                content: "A thread is a lightweight process - a unit of CPU execution within a process. Threads of the same process share code, data, and resources, but each has its own registers, stack, and program counter.\n\nWhy threads? Creating a thread is much cheaper than creating a process (no need to copy address space). Communication is faster (shared memory). Parallelism: multiple threads can run on multiple cores.\n\nSingle-threaded vs multi-threaded: A web server can handle each request in a separate thread, enabling concurrent handling without the overhead of separate processes.\n\nThread types: User-level threads (managed by user library, invisible to OS) are fast to create/switch but block entire process on I/O. Kernel-level threads (managed by OS) can run in parallel on multiprocessors but have higher overhead.\n\nMany-to-one: Multiple user threads map to one kernel thread. One blocks, all block. Many-to-many: Multiple user threads map to equal or fewer kernel threads. Best flexibility.\n\nThread pools maintain a set of waiting threads. When work arrives, a thread handles it, then returns to the pool. This avoids thread creation overhead for each request.\n\nChallenges: Shared data requires synchronization. Race conditions occur when outcome depends on thread scheduling. We need mutexes, semaphores, monitors to coordinate.",
                keyPoints: [
                  'Thread: lightweight unit of execution sharing process resources',
                  'Cheaper than processes; enables parallelism',
                  'Shared data requires careful synchronization'
                ]
              }
            ]
          },
          {
            id: 'cse330-ch2-t2',
            number: '2.2',
            title: 'CPU Scheduling',
            lessons: [
              {
                id: 'cse330-ch2-t2-l1',
                title: 'Scheduling Algorithms',
                duration: '18 min',
                type: 'lesson',
                content: "CPU scheduling decides which process runs when. Goals: maximize CPU utilization and throughput, minimize waiting time, turnaround time, and response time.\n\nFirst-Come First-Served (FCFS): Simple queue. Long processes delay short ones (convoy effect). Non-preemptive.\n\nShortest Job First (SJF): Run shortest job next. Provably optimal for average waiting time. But how do you know job length? Estimate from history. Non-preemptive or preemptive (SRTF).\n\nRound Robin (RR): Each process gets a time quantum (10-100ms). After quantum, process goes to end of ready queue. Fair but context switch overhead. Quantum too small = too much switching. Too large = poor response.\n\nPriority Scheduling: Each process has priority. Run highest priority. Problem: starvation - low priority never runs. Solution: aging - increase priority over time.\n\nMultilevel Queue: Separate queues for different types (interactive, batch). Each queue has own scheduling algorithm. Fixed priority between queues.\n\nMultilevel Feedback Queue: Processes can move between queues. Start in high-priority queue. If use full quantum, move to lower queue. Favors interactive processes.\n\nLinux uses Completely Fair Scheduler (CFS): Red-black tree of processes, each with 'virtual runtime'. Always runs process with lowest virtual runtime. Interactive processes naturally get priority because they use less CPU.",
                keyPoints: [
                  'FCFS: simple but convoy effect',
                  'SJF: optimal average wait, but need predictions',
                  'RR: fair, good response, quantum matters'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse330-ch3',
        number: 3,
        title: 'Synchronization',
        duration: '5hr',
        topics: [
          {
            id: 'cse330-ch3-t1',
            number: '3.1',
            title: 'The Critical Section Problem',
            lessons: [
              {
                id: 'cse330-ch3-t1-l1',
                title: 'Race Conditions and Mutual Exclusion',
                duration: '16 min',
                type: 'lesson',
                content: "A race condition occurs when multiple threads access shared data and the outcome depends on timing. Example: two threads incrementing a counter. Thread 1 reads 5, Thread 2 reads 5, both write 6. We lost an increment!\n\nThe critical section is code that accesses shared resources. We need mutual exclusion: only one thread in the critical section at a time.\n\nRequirements for a solution:\n1. Mutual exclusion: At most one thread in critical section.\n2. Progress: If no one is in and someone wants in, eventually someone enters.\n3. Bounded waiting: A thread's wait is bounded; no starvation.\n\nPeterson's solution works for two threads using two flags and a turn variable. But it relies on memory ordering and doesn't scale.\n\nHardware support: Test-and-set, compare-and-swap are atomic instructions. Test-and-set atomically reads a value and sets it to true. If it was false, you got the lock.\n\nSpin locks use busy waiting - continuously check the lock. Simple but wastes CPU cycles. Good when wait is short and context switch would be more expensive.\n\nMutexes block the waiting thread, putting it to sleep until the lock is available. The OS handles wake-up. Better for longer waits.\n\nSemaphores generalize mutexes. A counting semaphore has an integer value. wait() decrements, signal() increments. If value would go negative, block. Semaphores can limit concurrent access to a pool of resources.",
                keyPoints: [
                  'Race condition: outcome depends on thread timing',
                  'Mutual exclusion: only one in critical section',
                  'Semaphores: generalized synchronization primitive'
                ],
                visualExamples: [
                  {
                    title: 'Synchronization Primitives',
                    mainFormula: 'wait(S) / signal(S)',
                    formulaBoxes: [
                      { formula: 'Mutex', description: 'Binary lock: lock() / unlock()', highlight: true },
                      { formula: 'Semaphore', description: 'Counter: wait() decrements, signal() increments', highlight: true },
                      { formula: 'wait(S)', description: 'If S > 0, decrement. Else block.', highlight: false },
                      { formula: 'signal(S)', description: 'Increment S. Wake a waiter if any.', highlight: false }
                    ],
                    annotations: [
                      { text: 'Mutex is a semaphore with value 0 or 1', position: 'left', arrow: true }
                    ],
                    explanation: 'Choose mutex for simple exclusion, semaphore for limiting concurrent access to N resources.'
                  }
                ]
              }
            ]
          },
          {
            id: 'cse330-ch3-t2',
            number: '3.2',
            title: 'Classic Synchronization Problems',
            lessons: [
              {
                id: 'cse330-ch3-t2-l1',
                title: 'Deadlock',
                duration: '16 min',
                type: 'lesson',
                content: "Deadlock occurs when threads are stuck waiting for each other forever. Thread A holds resource 1, waits for resource 2. Thread B holds resource 2, waits for resource 1. Neither can proceed.\n\nFour necessary conditions for deadlock (all must hold):\n1. Mutual exclusion: Resources are non-sharable.\n2. Hold and wait: Threads hold resources while waiting for others.\n3. No preemption: Resources can't be forcibly taken.\n4. Circular wait: Circular chain of threads waiting.\n\nPrevention breaks one condition:\n- No mutual exclusion: Make resources sharable (not always possible).\n- No hold-and-wait: Request all resources at once before starting.\n- Allow preemption: Take resources from waiting threads.\n- No circular wait: Order resources, request in order.\n\nAvoidance: Use knowledge of maximum resource needs. Banker's algorithm: only grant request if resulting state is 'safe' (can complete all processes in some order).\n\nDetection: Build a resource-allocation graph. Deadlock exists if there's a cycle (for single-instance resources). For multi-instance, use a detection algorithm.\n\nRecovery: Terminate processes (all or one at a time) or preempt resources. Both may lose work.\n\nMost operating systems don't handle deadlock systematically. Developers are expected to avoid deadlock through careful programming.",
                keyPoints: [
                  'Deadlock: threads waiting forever in a cycle',
                  'Four conditions: mutual exclusion, hold-wait, no preemption, circular wait',
                  'Prevent, avoid, detect, or recover'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse330-ch4',
        number: 4,
        title: 'Memory Management',
        duration: '5hr',
        topics: [
          {
            id: 'cse330-ch4-t1',
            number: '4.1',
            title: 'Virtual Memory',
            lessons: [
              {
                id: 'cse330-ch4-t1-l1',
                title: 'Paging and Page Tables',
                duration: '18 min',
                type: 'lesson',
                content: "Virtual memory gives each process the illusion of having its own large, contiguous address space. In reality, memory is shared and may overflow to disk.\n\nPaging divides memory into fixed-size blocks. Physical memory uses frames; virtual memory uses pages. A page table maps virtual page numbers to physical frame numbers.\n\nAddress translation: Virtual address = page number + offset. The MMU (Memory Management Unit) looks up the page number in the page table to find the frame number. Physical address = frame number + offset.\n\nPage tables can be huge. With 4KB pages and 32-bit addresses, we have 2^20 pages = 1 million entries. Solutions: Hierarchical paging (multi-level page tables), hashed page tables, inverted page tables.\n\nThe TLB (Translation Lookaside Buffer) caches recent page table entries. TLB hit is fast; TLB miss requires page table walk. TLB dramatically speeds up address translation.\n\nDemand paging: Don't load a page until it's accessed. Page fault occurs when accessing an unmapped page. The OS handles it: find the page on disk, load it into a free frame, update page table, resume instruction.\n\nPage replacement algorithms decide which page to evict: FIFO (simple but may evict frequently used pages), LRU (evict least recently used - good but expensive), Clock (approximates LRU with lower overhead).",
                keyPoints: [
                  'Virtual address → page table → physical address',
                  'TLB caches translations for speed',
                  'Page fault: load page from disk on demand'
                ],
                visualExamples: [
                  {
                    title: 'Address Translation',
                    mainFormula: 'VA → Page Table → PA',
                    formulaBoxes: [
                      { formula: 'VA = page# + offset', description: 'Virtual address split', highlight: false },
                      { formula: 'Page Table Lookup', description: 'Map page# to frame#', highlight: true },
                      { formula: 'PA = frame# + offset', description: 'Physical address constructed', highlight: false }
                    ],
                    annotations: [
                      { text: 'TLB caches this translation', position: 'right', arrow: true }
                    ],
                    explanation: 'Every memory access involves translation. The TLB makes it fast.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse330-ch5',
        number: 5,
        title: 'File Systems',
        duration: '4hr',
        topics: [
          {
            id: 'cse330-ch5-t1',
            number: '5.1',
            title: 'File System Implementation',
            lessons: [
              {
                id: 'cse330-ch5-t1-l1',
                title: 'Files, Directories, and Disk Layout',
                duration: '16 min',
                type: 'lesson',
                content: "A file is a named collection of related data stored on secondary storage. The file system organizes files and provides operations: create, delete, open, close, read, write, seek.\n\nFiles have attributes: name, type, location, size, protection, timestamps. Metadata is stored separately from file contents.\n\nDirectories organize files into a hierarchy. A directory is a file containing a list of (name, pointer) pairs. Path traversal follows these pointers.\n\nDisk layout: The disk is divided into blocks (typically 4KB). The file system tracks which blocks are free and which belong to which files.\n\nAllocation strategies:\n- Contiguous: File occupies consecutive blocks. Fast, but external fragmentation and file growth problems.\n- Linked: Each block contains pointer to next. No fragmentation, but random access is O(n).\n- Indexed: An index block contains pointers to all data blocks. Good random access, wastes space for small files.\n\nUnix uses inodes (index nodes). Each inode contains metadata and block pointers: direct pointers for small files, indirect pointers (pointer to block of pointers) for larger files, double/triple indirect for huge files.\n\nFree space management: Bitmap (one bit per block) or linked list of free blocks.\n\nCaching: The buffer cache stores recently accessed disk blocks in memory. Dramatically improves performance. Write-through or write-back policies manage consistency.",
                keyPoints: [
                  'File = named persistent data; directory = hierarchy',
                  'Allocation: contiguous, linked, or indexed',
                  'Unix inodes: direct + indirect block pointers'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  // ==================== PHY 241 - UNIVERSITY PHYSICS III ====================
  {
    id: 'physics3',
    title: 'University Physics III: Waves, Optics, and Modern Physics',
    code: 'PHY 241',
    subject: 'physics',
    description: 'Wave phenomena, electromagnetic waves, geometric and physical optics, and introduction to modern physics',
    chapters: [
      {
        id: 'phys3-ch1',
        number: 1,
        title: 'Mechanical Waves',
        duration: '4hr',
        topics: [
          {
            id: 'phys3-ch1-t1',
            number: '1.1',
            title: 'Wave Motion',
            lessons: [
              {
                id: 'phys3-ch1-t1-l1',
                title: 'Types of Waves and Wave Properties',
                duration: '15 min',
                type: 'lesson',
                content: "A wave is a disturbance that transfers energy without transferring matter. The medium oscillates but doesn't travel; the wave pattern does.\n\nTransverse waves: oscillation perpendicular to wave direction. Examples: light waves, waves on a string. Think of doing 'the wave' in a stadium.\n\nLongitudinal waves: oscillation parallel to wave direction. Examples: sound waves, compression waves. Springs demonstrate this well.\n\nKey quantities: Amplitude (A) is maximum displacement from equilibrium. Wavelength (λ) is distance between consecutive crests. Frequency (f) is oscillations per second. Period (T = 1/f) is time for one complete oscillation.\n\nThe wave equation: v = fλ. Wave speed equals frequency times wavelength. For a string, v = √(T/μ) where T is tension and μ is mass per unit length. Tighter strings have higher wave speeds.\n\nThe mathematical description of a sinusoidal wave traveling in the +x direction: y(x,t) = A sin(kx - ωt), where k = 2π/λ is the wave number and ω = 2πf is the angular frequency. The phase (kx - ωt) determines where you are in the oscillation cycle.\n\nSuperposition: When waves overlap, displacements add. This leads to interference - constructive (in phase, amplitudes add) or destructive (out of phase, amplitudes subtract).",
                keyPoints: [
                  'Transverse: oscillation ⊥ to travel; Longitudinal: parallel',
                  'v = fλ relates wave speed, frequency, wavelength',
                  'y = A sin(kx - ωt) describes traveling wave'
                ],
                visualExamples: [
                  {
                    title: 'Wave Equation',
                    mainFormula: 'y(x,t) = A sin(kx - ωt)',
                    formulaBoxes: [
                      { formula: 'A = amplitude', description: 'Maximum displacement', highlight: false },
                      { formula: 'k = 2π/λ', description: 'Wave number (rad/m)', highlight: false },
                      { formula: 'ω = 2πf', description: 'Angular frequency (rad/s)', highlight: false },
                      { formula: 'v = ω/k = fλ', description: 'Wave speed', highlight: true }
                    ],
                    annotations: [
                      { text: 'kx - ωt constant means following a crest', position: 'left', arrow: true }
                    ],
                    explanation: 'This equation describes how displacement varies in space (x) and time (t) for a sinusoidal wave.'
                  }
                ]
              },
              {
                id: 'phys3-ch1-t1-l2',
                title: 'Standing Waves and Resonance',
                duration: '14 min',
                type: 'lesson',
                content: "Standing waves form when two waves of equal amplitude and frequency travel in opposite directions - typically from reflection at boundaries.\n\nMathematically: y = 2A sin(kx) cos(ωt). The spatial pattern sin(kx) is stationary; it just oscillates in time with cos(ωt). Some points (nodes) never move; others (antinodes) have maximum amplitude.\n\nFor a string fixed at both ends, standing wave patterns only form at specific frequencies. The length must equal an integer number of half-wavelengths: L = nλ/2, giving λₙ = 2L/n.\n\nThe frequencies are fₙ = nv/(2L) = nf₁. These are called harmonics. n=1 is the fundamental; n=2 is the first overtone (twice the frequency); and so on. Musical instruments work by exciting specific harmonics.\n\nResonance occurs when driving frequency matches a natural frequency. The amplitude builds up dramatically. A singer can break a glass by matching its resonant frequency. Bridges have collapsed from marching soldiers hitting resonant frequencies.\n\nOpen pipes (open both ends) have antinodes at the ends. Closed pipes (closed one end) have a node at the closed end and antinode at the open end. This affects which harmonics are present:\n- Open pipe: all harmonics fₙ = nv/(2L)\n- Closed pipe: only odd harmonics fₙ = nv/(4L) for n = 1, 3, 5, ...",
                keyPoints: [
                  'Standing waves: stationary pattern from superposition',
                  'Nodes never move; antinodes have max amplitude',
                  'String fixed both ends: fₙ = nv/(2L)'
                ]
              }
            ]
          },
          {
            id: 'phys3-ch1-t2',
            number: '1.2',
            title: 'Sound Waves',
            lessons: [
              {
                id: 'phys3-ch1-t2-l1',
                title: 'Sound Intensity and the Doppler Effect',
                duration: '16 min',
                type: 'lesson',
                content: "Sound waves are longitudinal pressure waves in a medium. In air at 20°C, sound travels at about 343 m/s. Speed increases with temperature and depends on the medium.\n\nIntensity (I) is power per unit area: I = P/(4πr²) for a point source. The decibel scale is logarithmic: β = 10 log(I/I₀) dB, where I₀ = 10⁻¹² W/m² is the threshold of hearing. Each 10 dB increase is a factor of 10 in intensity.\n\nTypical levels: whisper 30 dB, conversation 60 dB, rock concert 110 dB, pain threshold 120 dB.\n\nThe Doppler effect: relative motion between source and observer changes the observed frequency. If source and observer approach, frequency increases (pitch rises). If they recede, frequency decreases (pitch drops).\n\nFor a moving source: f' = f/(1 ∓ vs/v). Minus when approaching (wavelengths compressed), plus when receding.\n\nFor a moving observer: f' = f(1 ± vo/v). Plus when approaching (observer meets more waves), minus when receding.\n\nFor both moving: f' = f(v ± vo)/(v ∓ vs). Upper signs for approach, lower for recession.\n\nApplications: radar speed guns, medical ultrasound, cosmological redshift. Police measure the Doppler shift of reflected radar waves to determine your speed.",
                keyPoints: [
                  'Sound: longitudinal pressure wave, v ≈ 343 m/s in air',
                  'Decibels: β = 10 log(I/I₀), logarithmic scale',
                  'Doppler: motion changes observed frequency'
                ],
                visualExamples: [
                  {
                    title: 'Doppler Effect',
                    mainFormula: 'f\' = f(v ± vo)/(v ∓ vs)',
                    formulaBoxes: [
                      { formula: 'f\' = f/(1 - vs/v)', description: 'Source approaching: frequency increases', highlight: true },
                      { formula: 'f\' = f/(1 + vs/v)', description: 'Source receding: frequency decreases', highlight: false },
                      { formula: 'f\' = f(1 + vo/v)', description: 'Observer approaching: frequency increases', highlight: false }
                    ],
                    annotations: [
                      { text: 'Ambulance siren drops pitch as it passes', position: 'left', arrow: true }
                    ],
                    explanation: 'The Doppler effect explains why an ambulance siren sounds different as it approaches vs recedes.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phys3-ch2',
        number: 2,
        title: 'Electromagnetic Waves',
        duration: '3hr',
        topics: [
          {
            id: 'phys3-ch2-t1',
            number: '2.1',
            title: 'Properties of EM Waves',
            lessons: [
              {
                id: 'phys3-ch2-t1-l1',
                title: 'The Electromagnetic Spectrum',
                duration: '14 min',
                type: 'lesson',
                content: "Electromagnetic waves are oscillating electric and magnetic fields that propagate through space. They don't require a medium - they travel through vacuum at the speed of light, c ≈ 3×10⁸ m/s.\n\nThe electric and magnetic fields are perpendicular to each other and to the direction of propagation. Both oscillate in phase, and E = cB relates their magnitudes.\n\nEM waves carry energy. The intensity (power per area) is related to the fields by I = c𝜀₀E²/2 = E²/(2μ₀c). They also carry momentum and can exert radiation pressure.\n\nThe electromagnetic spectrum spans many orders of magnitude in frequency:\n- Radio waves: f < 10⁹ Hz, λ > 0.3 m. Communication, radar.\n- Microwaves: ~10⁹-10¹² Hz. Cooking, WiFi, satellites.\n- Infrared: ~10¹²-4×10¹⁴ Hz. Heat, night vision, remote controls.\n- Visible light: 4-8×10¹⁴ Hz, λ ~ 400-700 nm. What we see!\n- Ultraviolet: ~10¹⁵ Hz. Sunburn, sterilization.\n- X-rays: ~10¹⁶-10¹⁹ Hz. Medical imaging, security.\n- Gamma rays: f > 10¹⁹ Hz. Nuclear processes, cancer treatment.\n\nAll EM waves obey c = fλ. Higher frequency means shorter wavelength and higher energy per photon (E = hf, where h is Planck's constant).",
                keyPoints: [
                  'EM waves: E and B perpendicular, in phase, propagating',
                  'Speed c = 3×10⁸ m/s in vacuum',
                  'Spectrum: radio → microwave → IR → visible → UV → X-ray → gamma'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phys3-ch3',
        number: 3,
        title: 'Geometric Optics',
        duration: '4hr',
        topics: [
          {
            id: 'phys3-ch3-t1',
            number: '3.1',
            title: 'Reflection and Refraction',
            lessons: [
              {
                id: 'phys3-ch3-t1-l1',
                title: 'Snell\'s Law and Total Internal Reflection',
                duration: '15 min',
                type: 'lesson',
                content: "Geometric optics treats light as rays traveling in straight lines. This approximation works when objects are much larger than the wavelength of light.\n\nThe law of reflection: angle of incidence equals angle of reflection, both measured from the normal (perpendicular to the surface).\n\nWhen light enters a new medium, it bends. Snell's law: n₁ sin θ₁ = n₂ sin θ₂, where n is the refractive index (n = c/v, ratio of light speed in vacuum to speed in medium). Higher n means slower light and more bending toward the normal.\n\nCommon indices: air ≈ 1.00, water ≈ 1.33, glass ≈ 1.5, diamond ≈ 2.4.\n\nWhen light goes from higher n to lower n (like glass to air), it bends away from normal. At the critical angle θc, the refracted ray grazes the surface. sin θc = n₂/n₁.\n\nBeyond the critical angle, no light refracts - it all reflects. This is total internal reflection (TIR). Fiber optics work by TIR: light enters a glass fiber at a steep angle and bounces along inside, carrying signals for miles.\n\nDispersion: different wavelengths have slightly different n, so they refract by different amounts. This separates white light into a spectrum, creating rainbows and the 'fire' of diamonds.",
                keyPoints: [
                  'Reflection: angle in = angle out',
                  'Snell\'s law: n₁ sin θ₁ = n₂ sin θ₂',
                  'TIR: beyond critical angle, all light reflects'
                ],
                visualExamples: [
                  {
                    title: "Snell's Law of Refraction",
                    mainFormula: 'n₁ sin θ₁ = n₂ sin θ₂',
                    formulaBoxes: [
                      { formula: 'n = c/v', description: 'Refractive index: how much light slows', highlight: false },
                      { formula: 'n₁ sin θ₁ = n₂ sin θ₂', description: 'Angles measured from normal', highlight: true },
                      { formula: 'sin θc = n₂/n₁', description: 'Critical angle for TIR (n₁ > n₂)', highlight: true }
                    ],
                    annotations: [
                      { text: 'Higher n → light bends toward normal', position: 'left', arrow: true }
                    ],
                    explanation: 'Snell\'s law explains why a straw looks bent in a glass of water.'
                  }
                ]
              }
            ]
          },
          {
            id: 'phys3-ch3-t2',
            number: '3.2',
            title: 'Lenses and Mirrors',
            lessons: [
              {
                id: 'phys3-ch3-t2-l1',
                title: 'Image Formation',
                duration: '16 min',
                type: 'lesson',
                content: "Mirrors and lenses form images by redirecting light rays. We use the thin lens equation: 1/s + 1/s' = 1/f, where s is object distance, s' is image distance, and f is focal length.\n\nSign conventions (important!):\n- s > 0 if object is in front (on incoming light side)\n- s' > 0 if image is behind (on outgoing light side) - real image\n- s' < 0 if image is in front - virtual image\n- f > 0 for converging lenses/concave mirrors\n- f < 0 for diverging lenses/convex mirrors\n\nMagnification m = -s'/s = h'/h. Negative m means inverted image. |m| > 1 means magnified; |m| < 1 means diminished.\n\nConverging lenses: Parallel rays focus at focal point. Object beyond 2f: real, inverted, diminished image. At 2f: real, inverted, same size. Between f and 2f: real, inverted, magnified. Inside f: virtual, upright, magnified (magnifying glass).\n\nDiverging lenses: Parallel rays diverge as if from focal point behind. Always produce virtual, upright, diminished images.\n\nFor mirrors, concave (converging) and convex (diverging) follow similar rules. Mirror formula: 1/s + 1/s' = 1/f = 2/R, where R is radius of curvature.\n\nRay tracing: Draw 3 rays - parallel to axis (reflects through f), through center (undeviated), through f (reflects parallel). Intersection locates image.",
                keyPoints: [
                  'Thin lens: 1/s + 1/s\' = 1/f',
                  'Magnification: m = -s\'/s',
                  'Real (s\' > 0): rays converge; Virtual (s\' < 0): rays appear to diverge'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phys3-ch4',
        number: 4,
        title: 'Physical Optics',
        duration: '4hr',
        topics: [
          {
            id: 'phys3-ch4-t1',
            number: '4.1',
            title: 'Interference',
            lessons: [
              {
                id: 'phys3-ch4-t1-l1',
                title: 'Double-Slit Interference',
                duration: '16 min',
                type: 'lesson',
                content: "Physical optics treats light as a wave, explaining phenomena like interference and diffraction that geometric optics can't.\n\nInterference occurs when waves overlap. Constructive interference: waves in phase, amplitudes add. Destructive interference: waves out of phase, amplitudes cancel.\n\nYoung's double-slit experiment: Light passing through two narrow slits creates an interference pattern of bright and dark fringes on a screen.\n\nPath difference determines fringe type. For two sources separated by d, the path difference to angle θ is d sin θ.\n\nBright fringes (constructive): d sin θ = mλ, where m = 0, ±1, ±2, ... The central bright fringe (m=0) is at θ = 0.\n\nDark fringes (destructive): d sin θ = (m + ½)λ.\n\nFor small angles, sin θ ≈ tan θ = y/L, where y is position on screen and L is distance to screen. Fringe spacing: Δy = λL/d. Larger wavelength or smaller slit spacing means wider fringes.\n\nThin film interference (soap bubbles, oil slicks): Light reflects from top and bottom surfaces with path difference 2t (thickness). Phase shift of π occurs when reflecting from higher n medium. Colors appear because different wavelengths interfere constructively at different angles.",
                keyPoints: [
                  'Constructive: d sin θ = mλ (bright)',
                  'Destructive: d sin θ = (m+½)λ (dark)',
                  'Fringe spacing: Δy = λL/d'
                ],
                visualExamples: [
                  {
                    title: 'Double-Slit Interference',
                    mainFormula: 'd sin θ = mλ',
                    formulaBoxes: [
                      { formula: 'd sin θ = mλ', description: 'Bright fringes (m = 0, ±1, ±2...)', highlight: true },
                      { formula: 'd sin θ = (m+½)λ', description: 'Dark fringes', highlight: false },
                      { formula: 'Δy = λL/d', description: 'Fringe spacing on screen', highlight: true }
                    ],
                    annotations: [
                      { text: 'Path difference determines constructive/destructive', position: 'left', arrow: true }
                    ],
                    explanation: 'This experiment proved light behaves as a wave, not just particles.'
                  }
                ]
              }
            ]
          },
          {
            id: 'phys3-ch4-t2',
            number: '4.2',
            title: 'Diffraction',
            lessons: [
              {
                id: 'phys3-ch4-t2-l1',
                title: 'Single-Slit Diffraction',
                duration: '14 min',
                type: 'lesson',
                content: "Diffraction is the bending of waves around obstacles or through openings. It's significant when the opening is comparable to the wavelength.\n\nSingle-slit diffraction: Light passing through a slit of width a produces a pattern with a bright central maximum and fainter side maxima.\n\nDark fringes (minima) occur at: a sin θ = mλ, where m = ±1, ±2, ±3, ... (not 0). The central maximum spans from m = -1 to m = +1.\n\nThe central maximum is twice as wide as the side maxima and contains most of the light intensity. Side maxima are progressively dimmer.\n\nFor double slits, the patterns combine: interference fringes are modulated by the single-slit diffraction envelope.\n\nDiffraction gratings have many parallel slits. Constructive interference: d sin θ = mλ. With many slits, maxima become very sharp and bright. Gratings are used in spectrometers to separate wavelengths precisely.\n\nRayleigh criterion for resolution: Two sources are just resolved when the central maximum of one falls on the first minimum of the other. For a circular aperture: θmin ≈ 1.22 λ/D, where D is aperture diameter. Larger apertures and shorter wavelengths give better resolution - that's why telescopes need big mirrors.",
                keyPoints: [
                  'Single slit dark fringes: a sin θ = mλ',
                  'Grating sharpens maxima: d sin θ = mλ',
                  'Rayleigh resolution: θmin ≈ 1.22 λ/D'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phys3-ch5',
        number: 5,
        title: 'Introduction to Modern Physics',
        duration: '5hr',
        topics: [
          {
            id: 'phys3-ch5-t1',
            number: '5.1',
            title: 'Quantum Concepts',
            lessons: [
              {
                id: 'phys3-ch5-t1-l1',
                title: 'The Photoelectric Effect and Photons',
                duration: '16 min',
                type: 'lesson',
                content: "Classical physics couldn't explain several phenomena observed around 1900. Modern physics emerged from resolving these puzzles.\n\nBlackbody radiation: Hot objects emit radiation. Classical theory predicted infinite energy at high frequencies (ultraviolet catastrophe). Planck solved this by assuming energy is quantized: E = nhf, where h = 6.63×10⁻³⁴ J·s is Planck's constant.\n\nThe photoelectric effect: Light hitting metal can eject electrons. Classical predictions failed: intensity should determine electron energy, but experiments showed only frequency mattered. Below a threshold frequency, no electrons were ejected regardless of intensity.\n\nEinstein's explanation (1905): Light consists of photons, each with energy E = hf. A photon gives all its energy to one electron. The electron escapes if hf > φ (work function, the minimum energy to escape). Kinetic energy of ejected electron: KE_max = hf - φ.\n\nThis proved light has particle properties! Wave-particle duality: light behaves as both wave (interference, diffraction) and particle (photoelectric effect). The photon momentum is p = h/λ.\n\nCompton scattering: X-rays scattering off electrons show wavelength shift, proving photons carry momentum. The scattered wavelength depends on scattering angle: Δλ = (h/mc)(1 - cos θ).",
                keyPoints: [
                  'Energy quantization: E = nhf',
                  'Photoelectric: E = hf; KE_max = hf - φ',
                  'Light is both wave and particle'
                ],
                visualExamples: [
                  {
                    title: 'Photoelectric Effect',
                    mainFormula: 'KE_max = hf - φ',
                    formulaBoxes: [
                      { formula: 'E = hf', description: 'Photon energy', highlight: true },
                      { formula: 'φ = work function', description: 'Minimum energy to escape metal', highlight: false },
                      { formula: 'KE_max = hf - φ', description: 'Maximum electron kinetic energy', highlight: true }
                    ],
                    annotations: [
                      { text: 'No emission if hf < φ, regardless of intensity', position: 'left', arrow: true }
                    ],
                    explanation: 'Einstein won the Nobel Prize for explaining the photoelectric effect, not for relativity!'
                  }
                ]
              },
              {
                id: 'phys3-ch5-t1-l2',
                title: 'De Broglie Waves and Wave-Particle Duality',
                duration: '14 min',
                type: 'lesson',
                content: "If light waves can act like particles, can particles act like waves? De Broglie proposed (1924) that all matter has wave properties. The de Broglie wavelength is λ = h/p = h/(mv).\n\nFor everyday objects, λ is negligible. A 1 kg ball moving at 1 m/s has λ ≈ 10⁻³⁴ m - way too small to detect. But electrons are light enough that their wave nature matters.\n\nDavisson and Germer (1927) confirmed de Broglie's hypothesis by observing electron diffraction from a crystal. Electrons produced interference patterns just like X-rays, proving matter waves exist.\n\nElectron microscopes use electron waves. Since λ = h/p, accelerating electrons gives them very short wavelengths (much shorter than visible light), enabling imaging of viruses and atoms.\n\nHeisenberg's uncertainty principle (1927): You cannot simultaneously know both position and momentum with arbitrary precision. Δx·Δp ≥ ℏ/2, where ℏ = h/(2π).\n\nThis isn't about measurement limitations - it's fundamental. A particle doesn't have definite position and momentum simultaneously. Trying to localize it precisely makes momentum uncertain, and vice versa.\n\nSimilarly, ΔE·Δt ≥ ℏ/2: energy uncertainty limits how quickly you can measure it. This allows 'virtual particles' to briefly exist by 'borrowing' energy.",
                keyPoints: [
                  'De Broglie: λ = h/p for all matter',
                  'Electron diffraction confirmed matter waves',
                  'Uncertainty: Δx·Δp ≥ ℏ/2'
                ]
              }
            ]
          },
          {
            id: 'phys3-ch5-t2',
            number: '5.2',
            title: 'Atomic Structure',
            lessons: [
              {
                id: 'phys3-ch5-t2-l1',
                title: 'The Bohr Model and Hydrogen Spectrum',
                duration: '16 min',
                type: 'lesson',
                content: "Atoms emit light at specific wavelengths, creating line spectra. The Balmer series for hydrogen has visible lines at 656 nm (red), 486 nm (cyan), 434 nm (blue), etc.\n\nBohr's model (1913) explained this: Electrons orbit the nucleus only in specific allowed orbits. Each orbit has quantized angular momentum L = nℏ, where n = 1, 2, 3, ... is the principal quantum number.\n\nThe energy of orbit n: Eₙ = -13.6 eV / n². The ground state (n=1) has E = -13.6 eV. Higher n means higher energy (less negative). n = ∞ is the ionization limit (E = 0, electron free).\n\nPhotons are emitted when electrons drop from higher to lower orbits. The photon energy equals the energy difference: hf = Eᵢ - Eᶠ = 13.6 eV (1/nᶠ² - 1/nᵢ²).\n\nSpectral series:\n- Lyman (nᶠ = 1): UV, high energy transitions\n- Balmer (nᶠ = 2): visible\n- Paschen (nᶠ = 3): infrared\n\nBohr's model worked for hydrogen but failed for multi-electron atoms. The full quantum mechanical treatment using Schrödinger's equation is needed. Electrons are not particles in orbits but probability waves spread around the nucleus in orbitals.\n\nQuantum numbers describe orbitals: n (energy level), l (orbital shape: s, p, d, f), mₗ (orientation), mₛ (spin ±½). Pauli exclusion: no two electrons can have identical quantum numbers.",
                keyPoints: [
                  'Bohr orbits: L = nℏ, Eₙ = -13.6 eV/n²',
                  'Photon emission: hf = Eᵢ - Eᶠ',
                  'Quantum numbers: n, l, mₗ, mₛ describe electron states'
                ],
                visualExamples: [
                  {
                    title: 'Hydrogen Energy Levels',
                    mainFormula: 'Eₙ = -13.6 eV / n²',
                    formulaBoxes: [
                      { formula: 'E₁ = -13.6 eV', description: 'Ground state (n=1)', highlight: true },
                      { formula: 'E₂ = -3.4 eV', description: 'First excited state', highlight: false },
                      { formula: 'E∞ = 0', description: 'Ionization limit', highlight: false },
                      { formula: 'hf = Eᵢ - Eᶠ', description: 'Photon energy from transition', highlight: true }
                    ],
                    annotations: [
                      { text: 'Lines get closer as n increases', position: 'right', arrow: true }
                    ],
                    explanation: 'The discrete energy levels explain why atoms emit light at specific wavelengths only.'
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

// Helper function to merge courses, combining content from duplicates
// Dedupe key is subject + course code (because some sources may use different ids).
const normalizeCourseKey = (course: Course) => {
  const code = course.code.toLowerCase().replace(/\s+/g, ' ').trim();
  return `${course.subject}:${code}`;
};

export const courseIdAliases: Record<string, string> = {};

const mergeCourses = (...courseLists: Course[][]): Course[] => {
  // Map by normalized (subject+code)
  const courseMap = new Map<string, Course>();
  const canonicalIdByKey = new Map<string, string>();

  const mergeInto = (target: Course, incoming: Course): Course => {
    // Merge chapters/topics/lessons by id
    const existingChapterIds = new Set(target.chapters.map((ch) => ch.id));
    const mergedChapters = [...target.chapters];

    for (const chapter of incoming.chapters) {
      if (!existingChapterIds.has(chapter.id)) {
        mergedChapters.push(chapter);
        continue;
      }

      const existingChapter = mergedChapters.find((ch) => ch.id === chapter.id);
      if (!existingChapter) continue;

      const existingTopicIds = new Set(existingChapter.topics.map((t) => t.id));
      for (const topic of chapter.topics) {
        if (!existingTopicIds.has(topic.id)) {
          existingChapter.topics.push(topic);
          continue;
        }

        const existingTopic = existingChapter.topics.find((t) => t.id === topic.id);
        if (!existingTopic) continue;

        const existingLessonIds = new Set(existingTopic.lessons.map((l) => l.id));
        for (const lesson of topic.lessons) {
          if (!existingLessonIds.has(lesson.id)) {
            existingTopic.lessons.push(lesson);
          }
        }
      }
    }

    mergedChapters.sort((a, b) => a.number - b.number);
    return { ...target, chapters: mergedChapters };
  };

  for (const list of courseLists) {
    for (const course of list) {
      const key = normalizeCourseKey(course);
      const existing = courseMap.get(key);

      if (!existing) {
        courseMap.set(key, course);
        canonicalIdByKey.set(key, course.id);
        continue;
      }

      const canonicalId = canonicalIdByKey.get(key) || existing.id;
      // If incoming uses a different id, alias it to the canonical so routes keep working.
      if (course.id !== canonicalId) {
        courseIdAliases[course.id] = canonicalId;
      }

      courseMap.set(key, mergeInto(existing, course));
    }
  }

  return Array.from(courseMap.values());
};

// Merge all courses from different data files, combining duplicates
export const courses: Course[] = mergeCourses(baseCourses, additionalCourses, extendedCourses, expandedCourses, engineeringCourses, foundationCourses, mathCourses, scienceCourses, cseCourses, eeeCourses, newCourses, moreMathScienceCourses, extraCourses, stemExpansionCourses);

// Export helper functions
export const getCoursesBySubject = (subjectId: string) =>
  courses.filter(course => course.subject === subjectId);

export const getCourseById = (courseId: string) => {
  const canonicalId = courseIdAliases[courseId] || courseId;
  return courses.find(course => course.id === canonicalId);
};
