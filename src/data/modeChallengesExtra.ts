import type { JavaChallengeDef } from '../types.ts';

export const EXTRA_DEBUG_CHALLENGES: JavaChallengeDef[] = [
  {
    id: 'dbg-21',
    modeLevel: 21,
    title: 'Missing Return Keyword',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Syntax Errors',
    bugType: 'Missing return keyword',
    symptom: 'Compile Error: not a statement / missing return statement.',
    problemStatement: 'Fix `multiply(int a, int b)` so it returns the product of `a` and `b`.',
    className: 'Solution',
    methodName: 'multiply',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static int multiply(int a, int b) {
    a * b;
  }
}`,
    hints: [
      'Non-void Java methods must explicitly send a value back.',
      'Look at the line computing `a * b;`.',
      'Add `return` before `a * b;`.',
    ],
    relatedTopicId: 'methods-basics',
    tokenReward: 20,
    testCases: [
      { id: 'd21-1', label: '3 * 4', args: [3, 4], expected: 12, isExample: true },
      { id: 'd21-2', label: '-2 * 5', args: [-2, 5], expected: -10, isExample: true },
      { id: 'd21-3', label: '0 * 9', args: [0, 9], expected: 0 },
    ],
  },
  {
    id: 'dbg-22',
    modeLevel: 22,
    title: 'Division Instead of Modulo',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Operators',
    bugType: 'Wrong Arithmetic Operator',
    symptom: 'Logic Error: `lastDigit(47)` returns `4` instead of `7`.',
    problemStatement: 'Fix `lastDigit(int n)` so it returns the ones digit of non-negative integer `n`.',
    className: 'Solution',
    methodName: 'lastDigit',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int lastDigit(int n) {
    return n / 10;
  }
}`,
    hints: [
      '`/` gives the quotient without the remainder.',
      'Use the remainder operator `%` with `10`.',
      'Replace `/` with `%`.',
    ],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 20,
    testCases: [
      { id: 'd22-1', label: 'n = 47', args: [47], expected: 7, isExample: true },
      { id: 'd22-2', label: 'n = 120', args: [120], expected: 0, isExample: true },
      { id: 'd22-3', label: 'n = 9', args: [9], expected: 9 },
    ],
  },
  {
    id: 'dbg-23',
    modeLevel: 23,
    title: 'Missing Block Opening Brace',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Syntax Errors',
    bugType: 'Unmatched Brace Error',
    symptom: 'Compile Error: missing opening `{` for the `if` block.',
    problemStatement: 'Fix `absVal(int x)` so it negates negative values and returns `x` otherwise.',
    className: 'Solution',
    methodName: 'absVal',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int absVal(int x) {
    if (x < 0)
      return -x;
    }
    return x;
  }
}`,
    hints: [
      'Notice the extra closing `}` on line 5.',
      'The `if (x < 0)` header needs its matching opening brace.',
      'Add `{` right after `if (x < 0)`.',
    ],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 20,
    testCases: [
      { id: 'd23-1', label: 'x = -8', args: [-8], expected: 8, isExample: true },
      { id: 'd23-2', label: 'x = 5', args: [5], expected: 5, isExample: true },
      { id: 'd23-3', label: 'x = 0', args: [0], expected: 0 },
    ],
  },
  {
    id: 'dbg-24',
    modeLevel: 24,
    title: 'OR vs AND Range Bug',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Logical Operators',
    bugType: 'Wrong Boolean Operator',
    symptom: 'Logic Error: `inRange(50)` returns `true` for every integer.',
    problemStatement: 'Fix `inRange(int x)` so it returns `true` only when `1 <= x <= 10`.',
    className: 'Solution',
    methodName: 'inRange',
    returnType: 'boolean',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static boolean inRange(int x) {
    return x >= 1 || x <= 10;
  }
}`,
    hints: [
      'Any number is either `>= 1` OR `<= 10`.',
      'Both conditions must hold at the same time.',
      'Replace `||` with `&&`.',
    ],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 20,
    testCases: [
      { id: 'd24-1', label: 'x = 5', args: [5], expected: true, isExample: true },
      { id: 'd24-2', label: 'x = 50', args: [50], expected: false, isExample: true },
      { id: 'd24-3', label: 'x = 0', args: [0], expected: false },
    ],
  },
  {
    id: 'dbg-25',
    modeLevel: 25,
    title: 'Skipped Index Zero in Array',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Arrays & Loops',
    bugType: '1-Based Index Bug',
    symptom: 'Logic Error: `countMatches({7, 2, 7}, 7)` returns `1` instead of `2`.',
    problemStatement: 'Fix `countMatches(int[] a, int target)` so index `0` is included in the count.',
    className: 'Solution',
    methodName: 'countMatches',
    returnType: 'int',
    paramTypes: ['int[]', 'int'],
    starterCode: `public class Solution {
  public static int countMatches(int[] a, int target) {
    int count = 0;
    for (int i = 1; i < a.length; i++) {
      if (a[i] == target) count++;
    }
    return count;
  }
}`,
    hints: [
      'Java arrays are 0-indexed.',
      'Starting at `i = 1` skips `a[0]`.',
      'Change `i = 1` to `i = 0`.',
    ],
    relatedTopicId: 'arrays-1d',
    tokenReward: 25,
    testCases: [
      { id: 'd25-1', label: '{7,2,7}, 7', args: [[7, 2, 7], 7], expected: 2, isExample: true },
      { id: 'd25-2', label: '{5}, 5', args: [[5], 5], expected: 1, isExample: true },
      { id: 'd25-3', label: '{1,2}, 9', args: [[1, 2], 9], expected: 0 },
    ],
  },
  {
    id: 'dbg-26',
    modeLevel: 26,
    title: 'Wrong Subtraction Operator',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Operators',
    bugType: 'Arithmetic Sign Bug',
    symptom: 'Logic Error: `subtract(10, 3)` returns `13` instead of `7`.',
    problemStatement: 'Fix `subtract(int a, int b)` so it returns `a` minus `b`.',
    className: 'Solution',
    methodName: 'subtract',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static int subtract(int a, int b) {
    return a + b;
  }
}`,
    hints: [
      'Check the operator between `a` and `b`.',
      'Addition `+` adds instead of subtracting.',
      'Change `+` to `-`.',
    ],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 20,
    testCases: [
      { id: 'd26-1', label: '10 - 3', args: [10, 3], expected: 7, isExample: true },
      { id: 'd26-2', label: '4 - 9', args: [4, 9], expected: -5, isExample: true },
      { id: 'd26-3', label: '0 - 0', args: [0, 0], expected: 0 },
    ],
  },
  {
    id: 'dbg-27',
    modeLevel: 27,
    title: 'Inverted Default Boolean',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Conditionals',
    bugType: 'Inverted Boolean Return',
    symptom: 'Logic Error: `isNegative(5)` returns `true`.',
    problemStatement: 'Fix `isNegative(int n)` so non-negative numbers return `false`.',
    className: 'Solution',
    methodName: 'isNegative',
    returnType: 'boolean',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static boolean isNegative(int n) {
    if (n < 0) return true;
    return true;
  }
}`,
    hints: [
      'What happens when `n < 0` is false?',
      'The fallback return statement returns the wrong boolean.',
      'Change the second `true` to `false`.',
    ],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 20,
    testCases: [
      { id: 'd27-1', label: 'n = -4', args: [-4], expected: true, isExample: true },
      { id: 'd27-2', label: 'n = 5', args: [5], expected: false, isExample: true },
      { id: 'd27-3', label: 'n = 0', args: [0], expected: false },
    ],
  },
  {
    id: 'dbg-28',
    modeLevel: 28,
    title: 'Add vs Multiply Square Bug',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Operators',
    bugType: 'Wrong Arithmetic Operator',
    symptom: 'Logic Error: `square(5)` returns `10` instead of `25`.',
    problemStatement: 'Fix `square(int n)` so it computes `n` squared.',
    className: 'Solution',
    methodName: 'square',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int square(int n) {
    return n + n;
  }
}`,
    hints: [
      '`n + n` doubles `n` instead of squaring it.',
      'Squaring multiplies `n` by itself.',
      'Replace `+` with `*`.',
    ],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 20,
    testCases: [
      { id: 'd28-1', label: 'n = 5', args: [5], expected: 25, isExample: true },
      { id: 'd28-2', label: 'n = -3', args: [-3], expected: 9, isExample: true },
      { id: 'd28-3', label: 'n = 0', args: [0], expected: 0 },
    ],
  },
  {
    id: 'dbg-29',
    modeLevel: 29,
    title: 'Exclusive Loop Bound in 1..N Sum',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Loops',
    bugType: 'Off-By-One Bound',
    symptom: 'Logic Error: `sumUpTo(4)` returns `6` instead of `10`.',
    problemStatement: 'Fix `sumUpTo(int n)` so `n` itself is included in the sum.',
    className: 'Solution',
    methodName: 'sumUpTo',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int sumUpTo(int n) {
    int sum = 0;
    for (int i = 1; i < n; i++) {
      sum += i;
    }
    return sum;
  }
}`,
    hints: [
      'When `n = 4`, the loop stops at `i = 3`.',
      'We need `i` to reach `n` as well.',
      'Change `<` to `<=`.',
    ],
    relatedTopicId: 'loops-for',
    tokenReward: 25,
    testCases: [
      { id: 'd29-1', label: 'n = 4', args: [4], expected: 10, isExample: true },
      { id: 'd29-2', label: 'n = 1', args: [1], expected: 1, isExample: true },
      { id: 'd29-3', label: 'n = 5', args: [5], expected: 15 },
    ],
  },
  {
    id: 'dbg-30',
    modeLevel: 30,
    title: 'Wrong Remainder Target',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Operators & Modulo',
    bugType: 'Wrong Remainder Value',
    symptom: 'Logic Error: `isDivisibleBy3(9)` returns `false`.',
    problemStatement: 'Fix `isDivisibleBy3(int n)` so multiples of 3 return `true`.',
    className: 'Solution',
    methodName: 'isDivisibleBy3',
    returnType: 'boolean',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static boolean isDivisibleBy3(int n) {
    return n % 3 == 1;
  }
}`,
    hints: [
      'What is the remainder when a number divides evenly by `3`?',
      'Comparing `n % 3` to `1` matches `1, 4, 7`, not multiples of `3`.',
      'Replace `1` with `0`.',
    ],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 25,
    testCases: [
      { id: 'd30-1', label: 'n = 9', args: [9], expected: true, isExample: true },
      { id: 'd30-2', label: 'n = 10', args: [10], expected: false, isExample: true },
      { id: 'd30-3', label: 'n = 0', args: [0], expected: true },
    ],
  },
  {
    id: 'dbg-31',
    modeLevel: 31,
    title: 'Overwrite Instead of Accumulate',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Loops & Operators',
    bugType: 'Assignment Overwrite Bug',
    symptom: 'Logic Error: `totalPoints({10, 20, 5})` returns `5` instead of `35`.',
    problemStatement: 'Fix `totalPoints(int[] pts)` so points are added together instead of overwritten.',
    className: 'Solution',
    methodName: 'totalPoints',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int totalPoints(int[] pts) {
    int total = 0;
    for (int p : pts) {
      total = p;
    }
    return total;
  }
}`,
    hints: [
      'Each iteration replaces `total` with only the current element `p`.',
      'Use a compound assignment operator to accumulate.',
      'Replace `=` with `+=`.',
    ],
    relatedTopicId: 'arrays-enhanced-for',
    tokenReward: 30,
    testCases: [
      { id: 'd31-1', label: '{10,20,5}', args: [[10, 20, 5]], expected: 35, isExample: true },
      { id: 'd31-2', label: '{7}', args: [[7]], expected: 7, isExample: true },
      { id: 'd31-3', label: '{}', args: [[]], expected: 0 },
    ],
  },
  {
    id: 'dbg-32',
    modeLevel: 32,
    title: 'Wrong First Array Index',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays',
    bugType: 'Index Out of Bounds Risk',
    symptom: 'Runtime/Logic Error: `firstOrZero({9})` crashes instead of returning `9`.',
    problemStatement: 'Fix `firstOrZero(int[] a)` so non-empty arrays return their very first item.',
    className: 'Solution',
    methodName: 'firstOrZero',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int firstOrZero(int[] a) {
    if (a.length == 0) return 0;
    return a[1];
  }
}`,
    hints: [
      'A 1-element array has only one valid index.',
      'Index `1` reads the second element, not the first.',
      'Replace `1` with `0`.',
    ],
    relatedTopicId: 'arrays-1d',
    tokenReward: 30,
    testCases: [
      { id: 'd32-1', label: '{9}', args: [[9]], expected: 9, isExample: true },
      { id: 'd32-2', label: '{4,8}', args: [[4, 8]], expected: 4, isExample: true },
      { id: 'd32-3', label: '{}', args: [[]], expected: 0 },
    ],
  },
  {
    id: 'dbg-33',
    modeLevel: 33,
    title: 'Missing Space in Full Name',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Strings',
    bugType: 'String Formatting Bug',
    symptom: 'Logic Error: `fullName("Ada", "Lovelace")` returns `"AdaLovelace"`.',
    problemStatement: 'Fix `fullName(String first, String last)` so a single space separates the two names.',
    className: 'Solution',
    methodName: 'fullName',
    returnType: 'String',
    paramTypes: ['String', 'String'],
    starterCode: `public class Solution {
  public static String fullName(String first, String last) {
    return first + "" + last;
  }
}`,
    hints: [
      '`""` is an empty string with zero characters.',
      'Insert a space character inside those quotes.',
      'Replace `""` with `" "`.',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 30,
    testCases: [
      { id: 'd33-1', label: 'Ada + Lovelace', args: ['Ada', 'Lovelace'], expected: 'Ada Lovelace', isExample: true },
      { id: 'd33-2', label: 'Alan + Turing', args: ['Alan', 'Turing'], expected: 'Alan Turing', isExample: true },
      { id: 'd33-3', label: 'A + B', args: ['A', 'B'], expected: 'A B' },
    ],
  },
  {
    id: 'dbg-34',
    modeLevel: 34,
    title: 'Backwards For-Loop Step',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Loops',
    bugType: 'Wrong Loop Step Direction',
    symptom: 'Runtime Error: ArrayIndexOutOfBoundsException at index -1.',
    problemStatement: 'Fix `countPositives(int[] nums)` so index `i` walks forward across the array.',
    className: 'Solution',
    methodName: 'countPositives',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int countPositives(int[] nums) {
    int c = 0;
    for (int i = 0; i < nums.length; i--) {
      if (nums[i] > 0) c++;
    }
    return c;
  }
}`,
    hints: [
      'Starting at `0` and decrementing moves into negative indices.',
      'The loop counter needs to move toward `nums.length`.',
      'Replace `i--` with `i++`.',
    ],
    relatedTopicId: 'loops-for',
    tokenReward: 30,
    testCases: [
      { id: 'd34-1', label: '{-1, 4, 2}', args: [[-1, 4, 2]], expected: 2, isExample: true },
      { id: 'd34-2', label: '{0, -3}', args: [[0, -3]], expected: 0, isExample: true },
      { id: 'd34-3', label: '{}', args: [[]], expected: 0 },
    ],
  },
  {
    id: 'dbg-35',
    modeLevel: 35,
    title: 'Wrong Case Conversion Method',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Strings',
    bugType: 'Wrong String Method',
    symptom: 'Logic Error: `shout("hello")` returns `"hello"` instead of `"HELLO"`.',
    problemStatement: 'Fix `shout(String s)` so all letters become uppercase.',
    className: 'Solution',
    methodName: 'shout',
    returnType: 'String',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static String shout(String s) {
    return s.toLowerCase();
  }
}`,
    hints: [
      '`toLowerCase()` converts letters to lowercase.',
      'We want uppercase letters instead.',
      'Replace `toLowerCase` with `toUpperCase`.',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 30,
    testCases: [
      { id: 'd35-1', label: '"hello"', args: ['hello'], expected: 'HELLO', isExample: true },
      { id: 'd35-2', label: '"Code"', args: ['Code'], expected: 'CODE', isExample: true },
      { id: 'd35-3', label: '""', args: [''], expected: '' },
    ],
  },
  {
    id: 'dbg-36',
    modeLevel: 36,
    title: 'Zero Identity in Product Loop',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays & Math',
    bugType: 'Wrong Initial Accumulator',
    symptom: 'Logic Error: `productArray({2, 3, 4})` always returns `0`.',
    problemStatement: 'Fix `productArray(int[] nums)` so multiplying elements produces `24` instead of `0`.',
    className: 'Solution',
    methodName: 'productArray',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int productArray(int[] nums) {
    int prod = 0;
    for (int x : nums) {
      prod *= x;
    }
    return prod;
  }
}`,
    hints: [
      'Anything multiplied by `0` stays `0`.',
      'What is the multiplicative identity in math?',
      'Change `0` in `int prod = 0;` to `1`.',
    ],
    relatedTopicId: 'loops-for',
    tokenReward: 35,
    testCases: [
      { id: 'd36-1', label: '{2, 3, 4}', args: [[2, 3, 4]], expected: 24, isExample: true },
      { id: 'd36-2', label: '{5}', args: [[5]], expected: 5, isExample: true },
      { id: 'd36-3', label: '{2, 0, 9}', args: [[2, 0, 9]], expected: 0 },
    ],
  },
  {
    id: 'dbg-37',
    modeLevel: 37,
    title: 'Missing Logical NOT Operator',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Strings & Booleans',
    bugType: 'Missing Negation Operator',
    symptom: 'Logic Error: `isNonEmpty("hi")` returns `false` and `isNonEmpty("")` returns `true`.',
    problemStatement: 'Fix `isNonEmpty(String s)` so non-empty strings return `true`.',
    className: 'Solution',
    methodName: 'isNonEmpty',
    returnType: 'boolean',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static boolean isNonEmpty(String s) {
    if (s == null) return false;
    return s.isEmpty();
  }
}`,
    hints: [
      '`s.isEmpty()` is true when the string has 0 characters.',
      'We want the opposite boolean result.',
      'Prefix `s.isEmpty()` with `!`.',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 35,
    testCases: [
      { id: 'd37-1', label: '"hi"', args: ['hi'], expected: true, isExample: true },
      { id: 'd37-2', label: '""', args: [''], expected: false, isExample: true },
      { id: 'd37-3', label: '" "', args: [' '], expected: true },
    ],
  },
  {
    id: 'dbg-38',
    modeLevel: 38,
    title: 'String length Property vs Method',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Strings & Syntax',
    bugType: 'Missing Parentheses on Method',
    symptom: 'Compile Error: cannot find symbol `length` on String.',
    problemStatement: 'Fix `strLen(String s)` so it properly calls the String length method.',
    className: 'Solution',
    methodName: 'strLen',
    returnType: 'int',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static int strLen(String s) {
    return s.length;
  }
}`,
    hints: [
      'Arrays use `.length` without parentheses, but Strings are objects with a method.',
      'Method calls require parentheses `()`.',
      'Replace `length` with `length()`.',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 35,
    testCases: [
      { id: 'd38-1', label: '"escape"', args: ['escape'], expected: 6, isExample: true },
      { id: 'd38-2', label: '""', args: [''], expected: 0, isExample: true },
      { id: 'd38-3', label: '"Java"', args: ['Java'], expected: 4 },
    ],
  },
  {
    id: 'dbg-39',
    modeLevel: 39,
    title: 'Broken Variable Swap',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Variables & Logic',
    bugType: 'Broken Temp Variable Swap',
    symptom: 'Logic Error: `swapPair(3, 8)` returns `"8,8"` instead of `"8,3"`.',
    problemStatement: 'Fix `swapPair(int a, int b)` so both values are swapped properly.',
    className: 'Solution',
    methodName: 'swapPair',
    returnType: 'String',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static String swapPair(int a, int b) {
    int temp = a;
    a = b;
    b = a;
    return a + "," + b;
  }
}`,
    hints: [
      'By line 4, `a` has already been overwritten with `b`.',
      'The original value of `a` was saved in `temp`.',
      'Change `b = a;` so `b` receives `temp`.',
    ],
    relatedTopicId: 'variables-types',
    tokenReward: 35,
    testCases: [
      { id: 'd39-1', label: '3, 8', args: [3, 8], expected: '8,3', isExample: true },
      { id: 'd39-2', label: '1, 0', args: [1, 0], expected: '0,1', isExample: true },
      { id: 'd39-3', label: '5, 5', args: [5, 5], expected: '5,5' },
    ],
  },
  {
    id: 'dbg-40',
    modeLevel: 40,
    title: 'Math.min vs Math.max Clamping',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Math & Conditionals',
    bugType: 'Wrong Math Method',
    symptom: 'Logic Error: `clampAtZero(12)` returns `0` and `clampAtZero(-5)` returns `-5`.',
    problemStatement: 'Fix `clampAtZero(int x)` so negative numbers clamp up to `0` while positives stay unchanged.',
    className: 'Solution',
    methodName: 'clampAtZero',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int clampAtZero(int x) {
    return Math.min(0, x);
  }
}`,
    hints: [
      '`Math.min(0, x)` picks the smaller of `0` and `x`.',
      'To ensure the result is never below `0`, pick the larger value.',
      'Replace `min` with `max`.',
    ],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 35,
    testCases: [
      { id: 'd40-1', label: 'x = 12', args: [12], expected: 12, isExample: true },
      { id: 'd40-2', label: 'x = -5', args: [-5], expected: 0, isExample: true },
      { id: 'd40-3', label: 'x = 0', args: [0], expected: 0 },
    ],
  },
  {
    id: 'dbg-41',
    modeLevel: 41,
    title: 'Countdown Loop Infinite Step',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Loops',
    bugType: 'Infinite Loop Direction',
    symptom: 'Runtime Error: Execution timed out / exceeded max steps.',
    problemStatement: 'Fix `countdownSum(int n)` so it sums from `n` down to `1` without looping forever.',
    className: 'Solution',
    methodName: 'countdownSum',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int countdownSum(int n) {
    int sum = 0;
    for (int i = n; i >= 1; i++) {
      sum += i;
    }
    return sum;
  }
}`,
    hints: [
      'Starting at `n` and checking `i >= 1`, incrementing `i++` never reaches `0`.',
      'A countdown must decrease `i` each step.',
      'Replace `i++` with `i--`.',
    ],
    relatedTopicId: 'loops-for',
    tokenReward: 40,
    testCases: [
      { id: 'd41-1', label: 'n = 4', args: [4], expected: 10, isExample: true },
      { id: 'd41-2', label: 'n = 1', args: [1], expected: 1, isExample: true },
      { id: 'd41-3', label: 'n = 0', args: [0], expected: 0 },
    ],
  },
  {
    id: 'dbg-42',
    modeLevel: 42,
    title: 'Missing Continue in Filter Loop',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Loops & Control Flow',
    bugType: 'Missing continue keyword',
    symptom: 'Logic Error: `sumSkipNegatives({-5, 10, -2, 3})` returns `6` instead of `13`.',
    problemStatement: 'Fix `sumSkipNegatives(int[] nums)` so negative elements are skipped.',
    className: 'Solution',
    methodName: 'sumSkipNegatives',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int sumSkipNegatives(int[] nums) {
    int sum = 0;
    for (int x : nums) {
      if (x < 0) { }
      sum += x;
    }
    return sum;
  }
}`,
    hints: [
      'When `x < 0`, the empty `{ }` block does nothing and `sum += x;` still executes.',
      'Which keyword jumps straight to the next loop iteration?',
      'Put `continue;` inside the `if (x < 0)` check.',
    ],
    relatedTopicId: 'loops-for',
    tokenReward: 40,
    testCases: [
      { id: 'd42-1', label: '{-5,10,-2,3}', args: [[-5, 10, -2, 3]], expected: 13, isExample: true },
      { id: 'd42-2', label: '{-1,-2}', args: [[-1, -2]], expected: 0, isExample: true },
      { id: 'd42-3', label: '{4,5}', args: [[4, 5]], expected: 9 },
    ],
  },
  {
    id: 'dbg-43',
    modeLevel: 43,
    title: 'Palindrome Mirror Index Sign',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Strings & Two Pointers',
    bugType: 'Index Out of Bounds (+ vs -)',
    symptom: 'Runtime Error: StringIndexOutOfBoundsException in `isSimplePal("abba")`.',
    problemStatement: 'Fix `isSimplePal(String s)` so the right-hand mirror index moves inward from the end.',
    className: 'Solution',
    methodName: 'isSimplePal',
    returnType: 'boolean',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static boolean isSimplePal(String s) {
    int n = s.length();
    for (int i = 0; i < n / 2; i++) {
      if (s.charAt(i) != s.charAt(n - 1 + i)) return false;
    }
    return true;
  }
}`,
    hints: [
      'When `i = 1`, `n - 1 + 1` becomes `n`, which is out of bounds!',
      'As `i` increases from the left, the right index must decrease from `n - 1`.',
      'Replace `+` with `-` in `n - 1 + i`.',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 40,
    testCases: [
      { id: 'd43-1', label: '"abba"', args: ['abba'], expected: true, isExample: true },
      { id: 'd43-2', label: '"abc"', args: ['abc'], expected: false, isExample: true },
      { id: 'd43-3', label: '"racecar"', args: ['racecar'], expected: true },
    ],
  },
  {
    id: 'dbg-44',
    modeLevel: 44,
    title: 'Missing new Keyword on Array Allocation',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays & Syntax',
    bugType: 'Missing new Keyword',
    symptom: 'Compile Error: missing `new` when creating an array of size `n`.',
    problemStatement: 'Fix `makeOnes(int n)` so it allocates an `int[]` array of length `n` filled with `1`s.',
    className: 'Solution',
    methodName: 'makeOnes',
    returnType: 'int[]',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int[] makeOnes(int n) {
    int[] res = int[n];
    for (int i = 0; i < n; i++) res[i] = 1;
    return res;
  }
}`,
    hints: [
      'Java arrays are objects allocated dynamically at runtime.',
      'What keyword allocates an array or object in Java?',
      'Insert `new` before `int[n]`.',
    ],
    relatedTopicId: 'arrays-1d',
    tokenReward: 40,
    testCases: [
      { id: 'd44-1', label: 'n = 3', args: [3], expected: [1, 1, 1], isExample: true },
      { id: 'd44-2', label: 'n = 0', args: [0], expected: [], isExample: true },
      { id: 'd44-3', label: 'n = 1', args: [1], expected: [1] },
    ],
  },
  {
    id: 'dbg-45',
    modeLevel: 45,
    title: 'Inverted Character Comparison',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Strings & Loops',
    bugType: 'Inverted Comparison Operator',
    symptom: 'Logic Error: `countCharA("banana")` returns `3` non-A letters instead of `3` A letters (`"cat"` returns `2`!).',
    problemStatement: 'Fix `countCharA(String s)` so it counts only lowercase `\'a\'` characters.',
    className: 'Solution',
    methodName: 'countCharA',
    returnType: 'int',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static int countCharA(String s) {
    int c = 0;
    for (int i = 0; i < s.length(); i++) {
      if (s.charAt(i) != 'a') c++;
    }
    return c;
  }
}`,
    hints: [
      '`!=` counts every character that is NOT `\'a\'`.',
      'Change the condition to check for equality.',
      'Replace `!=` with `==`.',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 40,
    testCases: [
      { id: 'd45-1', label: '"cat"', args: ['cat'], expected: 1, isExample: true },
      { id: 'd45-2', label: '"banana"', args: ['banana'], expected: 3, isExample: true },
      { id: 'd45-3', label: '"xyz"', args: ['xyz'], expected: 0 },
    ],
  },
  {
    id: 'dbg-46',
    modeLevel: 46,
    title: 'Integer Percentage Truncation',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Data Types & Casting',
    bugType: 'Integer Division Truncation',
    symptom: 'Logic Error: `percentOf(1, 4)` compiles/computes `25.0`, but `percentOf(1, 8)` returns `12.0` instead of `12.5`!',
    problemStatement: 'Fix `percentOf(int part, int total)` so fractional percentages are preserved.',
    className: 'Solution',
    methodName: 'percentOf',
    returnType: 'double',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static double percentOf(int part, int total) {
    if (total == 0) return 0.0;
    return part * 100 / total;
  }
}`,
    hints: [
      '`part * 100 / total` divides an `int` by an `int`.',
      'Make one operand a floating-point literal so Java performs decimal division.',
      'Replace `100` with `100.0`.',
    ],
    relatedTopicId: 'variables-types',
    tokenReward: 45,
    testCases: [
      { id: 'd46-1', label: '1 of 8', args: [1, 8], expected: 12.5, isExample: true },
      { id: 'd46-2', label: '3 of 4', args: [3, 4], expected: 75, isExample: true },
      { id: 'd46-3', label: '0 of 5', args: [0, 5], expected: 0 },
    ],
  },
  {
    id: 'dbg-47',
    modeLevel: 47,
    title: 'HashSet Never Populated',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Collections (HashSet)',
    bugType: 'Wrong Collection Method',
    symptom: 'Logic Error: `uniqueCount({5, 5, 9})` always returns `0`.',
    problemStatement: 'Fix `uniqueCount(int[] nums)` so distinct numbers are inserted into the `HashSet`.',
    className: 'Solution',
    methodName: 'uniqueCount',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `import java.util.HashSet;

public class Solution {
  public static int uniqueCount(int[] nums) {
    HashSet<Integer> set = new HashSet<>();
    for (int x : nums) set.contains(x);
    return set.size();
  }
}`,
    hints: [
      '`set.contains(x)` only checks membership without inserting `x`.',
      'Use the HashSet method that inserts an element.',
      'Replace `contains` with `add`.',
    ],
    relatedTopicId: 'collections-hashmap',
    tokenReward: 45,
    testCases: [
      { id: 'd47-1', label: '{5,5,9}', args: [[5, 5, 9]], expected: 2, isExample: true },
      { id: 'd47-2', label: '{1,2,3}', args: [[1, 2, 3]], expected: 3, isExample: true },
      { id: 'd47-3', label: '{}', args: [[]], expected: 0 },
    ],
  },
  {
    id: 'dbg-48',
    modeLevel: 48,
    title: 'Early Return False When Found',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays & Searching',
    bugType: 'Wrong Return Value on Match',
    symptom: 'Logic Error: `containsTarget({4, 7, 9}, 7)` returns `false`!',
    problemStatement: 'Fix `containsTarget(int[] nums, int target)` so finding `target` returns `true`.',
    className: 'Solution',
    methodName: 'containsTarget',
    returnType: 'boolean',
    paramTypes: ['int[]', 'int'],
    starterCode: `public class Solution {
  public static boolean containsTarget(int[] nums, int target) {
    for (int x : nums) {
      if (x == target) return false;
    }
    return false;
  }
}`,
    hints: [
      'Both the match return and the miss return give `false`.',
      'When `x == target`, we found the element!',
      'Change the first `false` to `true`.',
    ],
    relatedTopicId: 'arrays-enhanced-for',
    tokenReward: 45,
    testCases: [
      { id: 'd48-1', label: '{4,7,9}, 7', args: [[4, 7, 9], 7], expected: true, isExample: true },
      { id: 'd48-2', label: '{4,7,9}, 2', args: [[4, 7, 9], 2], expected: false, isExample: true },
      { id: 'd48-3', label: '{}, 1', args: [[], 1], expected: false },
    ],
  },
  {
    id: 'dbg-49',
    modeLevel: 49,
    title: 'Ternary Operator Picking Max Instead of Min',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Operators & Conditionals',
    bugType: 'Inverted Ternary Comparison',
    symptom: 'Logic Error: `minOfTwo(3, 9)` returns `9` instead of `3`.',
    problemStatement: 'Fix `minOfTwo(int a, int b)` so it returns the smaller integer.',
    className: 'Solution',
    methodName: 'minOfTwo',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static int minOfTwo(int a, int b) {
    return (a > b) ? a : b;
  }
}`,
    hints: [
      '`(a > b) ? a : b` returns `a` when `a` is larger—so it computes the maximum.',
      'Reverse the comparison operator to pick the smaller value.',
      'Replace `>` with `<`.',
    ],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 45,
    testCases: [
      { id: 'd49-1', label: '3, 9', args: [3, 9], expected: 3, isExample: true },
      { id: 'd49-2', label: '-1, -5', args: [-1, -5], expected: -5, isExample: true },
      { id: 'd49-3', label: '4, 4', args: [4, 4], expected: 4 },
    ],
  },
  {
    id: 'dbg-50',
    modeLevel: 50,
    title: 'Substring Off-by-One Start Index',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Strings',
    bugType: 'Wrong Substring Start Index',
    symptom: 'Logic Error: `firstTwo("CodeScape")` returns `"o"` instead of `"Co"`.',
    problemStatement: 'Fix `firstTwo(String s)` so it returns the first two characters (or `s` if shorter than 2).',
    className: 'Solution',
    methodName: 'firstTwo',
    returnType: 'String',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static String firstTwo(String s) {
    if (s.length() <= 2) return s;
    return s.substring(1, 2);
  }
}`,
    hints: [
      'In Java, character indices start at `0`, not `1`.',
      '`s.substring(1, 2)` only takes the character at index `1`.',
      'Replace `1` with `0` in `s.substring(1, 2)`.',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 45,
    testCases: [
      { id: 'd50-1', label: '"CodeScape"', args: ['CodeScape'], expected: 'Co', isExample: true },
      { id: 'd50-2', label: '"Java"', args: ['Java'], expected: 'Ja', isExample: true },
      { id: 'd50-3', label: '"A"', args: ['A'], expected: 'A' },
    ],
  },
  {
    id: 'dbg-51',
    modeLevel: 51,
    title: 'Binary Search Missed Single Element',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Searching Algorithms',
    bugType: 'Strict Bound Bug (< vs <=)',
    symptom: 'Logic Error: `hasTarget({5}, 5)` returns `false` and edge targets are missed.',
    problemStatement: 'Fix `hasTarget(int[] nums, int target)` so binary search checks when `l == r`.',
    className: 'Solution',
    methodName: 'hasTarget',
    returnType: 'boolean',
    paramTypes: ['int[]', 'int'],
    starterCode: `public class Solution {
  public static boolean hasTarget(int[] nums, int target) {
    int l = 0, r = nums.length - 1;
    while (l < r) {
      int m = l + (r - l) / 2;
      if (nums[m] == target) return true;
      if (nums[m] < target) l = m + 1;
      else r = m - 1;
    }
    return false;
  }
}`,
    hints: [
      'When `nums` has 1 item (`l = 0, r = 0`), `l < r` is immediately false.',
      'The search space is still non-empty when `l == r`.',
      'Replace `<` with `<=` in `while (l < r)`.',
    ],
    relatedTopicId: 'loops-while',
    tokenReward: 50,
    testCases: [
      { id: 'd51-1', label: '{5}, 5', args: [[5], 5], expected: true, isExample: true },
      { id: 'd51-2', label: '{1,3,5,7}, 7', args: [[1, 3, 5, 7], 7], expected: true, isExample: true },
      { id: 'd51-3', label: '{1,3,5}, 4', args: [[1, 3, 5], 4], expected: false },
    ],
  },
  {
    id: 'dbg-52',
    modeLevel: 52,
    title: 'Binary Search Right Pointer Loops Forever',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Searching Algorithms',
    bugType: 'Wrong Pointer Update',
    symptom: 'Runtime Error: Binary search loops infinitely when `target < nums[m]`.',
    problemStatement: 'Fix `findIndex(int[] nums, int target)` so `r` shrinks past `m` when searching the left half.',
    className: 'Solution',
    methodName: 'findIndex',
    returnType: 'int',
    paramTypes: ['int[]', 'int'],
    starterCode: `public class Solution {
  public static int findIndex(int[] nums, int target) {
    int l = 0, r = nums.length - 1;
    while (l <= r) {
      int m = l + (r - l) / 2;
      if (nums[m] == target) return m;
      if (nums[m] < target) l = m + 1;
      else r = m + 1;
    }
    return -1;
  }
}`,
    hints: [
      'If `nums[m] > target`, the target must be strictly to the LEFT of `m`.',
      'Setting `r = m + 1` moves `r` RIGHT instead of LEFT!',
      'Replace `+` with `-` in `r = m + 1;`.',
    ],
    relatedTopicId: 'loops-while',
    tokenReward: 50,
    testCases: [
      { id: 'd52-1', label: '{2,4,6,8}, 2', args: [[2, 4, 6, 8], 2], expected: 0, isExample: true },
      { id: 'd52-2', label: '{2,4,6,8}, 1', args: [[2, 4, 6, 8], 1], expected: -1, isExample: true },
      { id: 'd52-3', label: '{2,4,6,8}, 6', args: [[2, 4, 6, 8], 6], expected: 2 },
    ],
  },
  {
    id: 'dbg-53',
    modeLevel: 53,
    title: 'Kadane All-Negative Failure',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Dynamic Programming',
    bugType: 'Wrong Initial Best Value',
    symptom: 'Logic Error: `maxSub({-5, -2, -9})` returns `0` instead of `-2`.',
    problemStatement: 'Fix `maxSub(int[] nums)` so all-negative arrays return the largest negative subarray sum.',
    className: 'Solution',
    methodName: 'maxSub',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int maxSub(int[] nums) {
    int cur = nums[0];
    int best = 0;
    for (int i = 1; i < nums.length; i++) {
      cur = Math.max(nums[i], cur + nums[i]);
      best = Math.max(best, cur);
    }
    return best;
  }
}`,
    hints: [
      'Initializing `best = 0` assumes a positive sum exists.',
      'A valid non-empty subarray starts with at least the first element.',
      'Replace `0` in `int best = 0;` with `nums[0]`.',
    ],
    relatedTopicId: 'arrays-1d',
    tokenReward: 55,
    testCases: [
      { id: 'd53-1', label: '{-5,-2,-9}', args: [[-5, -2, -9]], expected: -2, isExample: true },
      { id: 'd53-2', label: '{-2,1,-3,4,-1,2,1}', args: [[-2, 1, -3, 4, -1, 2, 1]], expected: 6, isExample: true },
      { id: 'd53-3', label: '{-4}', args: [[-4]], expected: -4 },
    ],
  },
  {
    id: 'dbg-54',
    modeLevel: 54,
    title: 'Recursion Addition Instead of Multiplication',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Recursion',
    bugType: 'Wrong Recursive Combine Operator',
    symptom: 'Logic Error: `power(2, 4)` returns `9` instead of `16`.',
    problemStatement: 'Fix `power(int base, int exp)` so recursive calls multiply by `base`.',
    className: 'Solution',
    methodName: 'power',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static int power(int base, int exp) {
    if (exp == 0) return 1;
    return base + power(base, exp - 1);
  }
}`,
    hints: [
      '`base^exp` equals `base` times `base^(exp - 1)`.',
      'Using `+` adds `base` repeatedly instead of multiplying.',
      'Replace `+` with `*` before `power(...)`.',
    ],
    relatedTopicId: 'methods-recursion',
    tokenReward: 55,
    testCases: [
      { id: 'd54-1', label: '2^4', args: [2, 4], expected: 16, isExample: true },
      { id: 'd54-2', label: '3^3', args: [3, 3], expected: 27, isExample: true },
      { id: 'd54-3', label: '5^0', args: [5, 0], expected: 1 },
    ],
  },
  {
    id: 'dbg-55',
    modeLevel: 55,
    title: 'Fibonacci Base Case Zero Bug',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Recursion',
    bugType: 'Broken Base Case Return',
    symptom: 'Logic Error: `fib(5)` returns `0` for every input!',
    problemStatement: 'Fix `fib(int n)` so `fib(0) == 0` and `fib(1) == 1`.',
    className: 'Solution',
    methodName: 'fib',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int fib(int n) {
    if (n <= 1) return 0;
    return fib(n - 1) + fib(n - 2);
  }
}`,
    hints: [
      'When `n` reaches `1` or `0`, the base case currently returns `0` for both!',
      'For `n = 0`, return `0`; for `n = 1`, return `1`.',
      'Change `return 0;` in the base case to `return n;`.',
    ],
    relatedTopicId: 'methods-recursion',
    tokenReward: 55,
    testCases: [
      { id: 'd55-1', label: 'n = 5', args: [5], expected: 5, isExample: true },
      { id: 'd55-2', label: 'n = 6', args: [6], expected: 8, isExample: true },
      { id: 'd55-3', label: 'n = 1', args: [1], expected: 1 },
    ],
  },
  {
    id: 'dbg-56',
    modeLevel: 56,
    title: 'ArrayList size() Method Name Bug',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Collections (ArrayList)',
    bugType: 'Wrong Collection Size Method',
    symptom: 'Compile Error: ArrayList has no `.length()` method.',
    problemStatement: 'Fix `filterPosCount(int[] nums)` so it returns the count of positive elements stored in `list`.',
    className: 'Solution',
    methodName: 'filterPosCount',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `import java.util.ArrayList;

public class Solution {
  public static int filterPosCount(int[] nums) {
    ArrayList<Integer> list = new ArrayList<>();
    for (int x : nums) {
      if (x > 0) list.add(x);
    }
    return list.length();
  }
}`,
    hints: [
      'Strings use `.length()`, arrays use `.length`, and Java Collections (`ArrayList`, `HashMap`, `HashSet`) use something else.',
      'What method returns the number of items in an `ArrayList`?',
      'Replace `length` with `size`.',
    ],
    relatedTopicId: 'collections-arraylist',
    tokenReward: 60,
    testCases: [
      { id: 'd56-1', label: '{-2, 5, 0, 8}', args: [[-2, 5, 0, 8]], expected: 2, isExample: true },
      { id: 'd56-2', label: '{-1}', args: [[-1]], expected: 0, isExample: true },
      { id: 'd56-3', label: '{1, 2, 3}', args: [[1, 2, 3]], expected: 3 },
    ],
  },
  {
    id: 'dbg-57',
    modeLevel: 57,
    title: 'HashMap containsValue vs containsKey',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Collections (HashMap)',
    bugType: 'Wrong Map Lookup Method',
    symptom: 'Logic Error: `hasKey({"alpha", "beta"}, "alpha")` returns `false`!',
    problemStatement: 'Fix `hasKey(String[] keys, String query)` so it checks whether `query` is a key in the map.',
    className: 'Solution',
    methodName: 'hasKey',
    returnType: 'boolean',
    paramTypes: ['String[]', 'String'],
    starterCode: `import java.util.HashMap;

public class Solution {
  public static boolean hasKey(String[] keys, String query) {
    HashMap<String, Integer> map = new HashMap<>();
    for (String k : keys) map.put(k, 1);
    return map.containsValue(query);
  }
}`,
    hints: [
      'The keys in `map` are strings, while all values are the integer `1`.',
      'Use the method that searches keys instead of values.',
      'Replace `containsValue` with `containsKey`.',
    ],
    relatedTopicId: 'collections-hashmap',
    tokenReward: 60,
    testCases: [
      { id: 'd57-1', label: '{"alpha","beta"}, "alpha"', args: [['alpha', 'beta'], 'alpha'], expected: true, isExample: true },
      { id: 'd57-2', label: '{"alpha","beta"}, "gamma"', args: [['alpha', 'beta'], 'gamma'], expected: false, isExample: true },
      { id: 'd57-3', label: '{}, "a"', args: [[], 'a'], expected: false },
    ],
  },
  {
    id: 'dbg-58',
    modeLevel: 58,
    title: 'Two-Pointer Right Index Moves Out of Bounds',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Two Pointers',
    bugType: 'Pointer Direction Error',
    symptom: 'Runtime Error: ArrayIndexOutOfBoundsException when sum exceeds `target`.',
    problemStatement: 'Fix `hasSortedPair(int[] a, int target)` so when `sum > target`, the right pointer steps inward.',
    className: 'Solution',
    methodName: 'hasSortedPair',
    returnType: 'boolean',
    paramTypes: ['int[]', 'int'],
    starterCode: `public class Solution {
  public static boolean hasSortedPair(int[] a, int target) {
    int l = 0, r = a.length - 1;
    while (l < r) {
      int sum = a[l] + a[r];
      if (sum == target) return true;
      if (sum < target) l++;
      else r++;
    }
    return false;
  }
}`,
    hints: [
      'When `sum > target`, we need a smaller sum.',
      'Since `a` is sorted, moving `r` left decreases the sum.',
      'Replace `r++` with `r--`.',
    ],
    relatedTopicId: 'arrays-1d',
    tokenReward: 65,
    testCases: [
      { id: 'd58-1', label: '{1,2,4,9}, target 6', args: [[1, 2, 4, 9], 6], expected: true, isExample: true },
      { id: 'd58-2', label: '{1,2,4,9}, target 8', args: [[1, 2, 4, 9], 8], expected: false, isExample: true },
      { id: 'd58-3', label: '{2,7,11}, target 9', args: [[2, 7, 11], 9], expected: true },
    ],
  },
  {
    id: 'dbg-59',
    modeLevel: 59,
    title: 'StringBuilder Return Conversion Bug',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Strings & Objects',
    bugType: 'Wrong Method on StringBuilder',
    symptom: 'Compile Error: cannot call `.length()` when returning `String`.',
    problemStatement: 'Fix `repeatWord(String w, int k)` so it converts the `StringBuilder` to a `String`.',
    className: 'Solution',
    methodName: 'repeatWord',
    returnType: 'String',
    paramTypes: ['String', 'int'],
    starterCode: `public class Solution {
  public static String repeatWord(String w, int k) {
    StringBuilder sb = new StringBuilder();
    for (int i = 0; i < k; i++) sb.append(w);
    return sb.length();
  }
}`,
    hints: [
      '`sb.length()` returns an `int`, not a `String`.',
      'Use the standard method that builds a `String` from a `StringBuilder`.',
      'Replace `length()` with `toString()`.',
    ],
    relatedTopicId: 'strings-builder',
    tokenReward: 65,
    testCases: [
      { id: 'd59-1', label: '"hi", 3', args: ['hi', 3], expected: 'hihihi', isExample: true },
      { id: 'd59-2', label: '"x", 0', args: ['x', 0], expected: '', isExample: true },
      { id: 'd59-3', label: '"go", 2', args: ['go', 2], expected: 'gogo' },
    ],
  },
  {
    id: 'dbg-60',
    modeLevel: 60,
    title: 'Master Vault Wrap-Around Bug',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Modulo & Algorithms',
    bugType: 'Division vs Modulo Wrap Bug',
    symptom: 'Logic Error: `cyclicIndex(4, 2, 5)` returns `1` instead of `1` — wait `cyclicIndex(3, 1, 5)` returns `0` instead of `4`!',
    problemStatement: 'Fix `cyclicIndex(int idx, int shift, int len)` so indices wrap cleanly around `0..len-1`.',
    className: 'Solution',
    methodName: 'cyclicIndex',
    returnType: 'int',
    paramTypes: ['int', 'int', 'int'],
    starterCode: `public class Solution {
  public static int cyclicIndex(int idx, int shift, int len) {
    return (idx + shift) / len;
  }
}`,
    hints: [
      'Dividing `(idx + shift)` by `len` counts full laps instead of the wrapped index.',
      'Use the modulo operator to wrap within `0` to `len - 1`.',
      'Replace `/` with `%`.',
    ],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 75,
    testCases: [
      { id: 'd60-1', label: 'idx=3, shift=1, len=5', args: [3, 1, 5], expected: 4, isExample: true },
      { id: 'd60-2', label: 'idx=4, shift=2, len=5', args: [4, 2, 5], expected: 1, isExample: true },
      { id: 'd60-3', label: 'idx=0, shift=5, len=5', args: [0, 5, 5], expected: 0 },
    ],
  },
];

export const EXTRA_WRITE_CODE_CHALLENGES: JavaChallengeDef[] = [
  {
    id: 'wrt-21',
    modeLevel: 21,
    title: 'Cube of a Number',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Basics & Arithmetic',
    constraints: ['-100 <= n <= 100'],
    problemStatement: 'Write a method `cube(int n)` that returns `n` cubed (`n * n * n`).',
    className: 'Solution',
    methodName: 'cube',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int cube(int n) {
    // Return n * n * n
    return 0;
  }
}`,
    hints: ['Multiply `n` by itself three times.', 'Watch negative signs (`-2 * -2 * -2 == -8`).', 'Return `n * n * n;`.'],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 20,
    testCases: [
      { id: 'w21-1', label: 'n = 3', args: [3], expected: 27, isExample: true },
      { id: 'w21-2', label: 'n = -2', args: [-2], expected: -8, isExample: true },
      { id: 'w21-3', label: 'n = 0', args: [0], expected: 0 },
    ],
  },
  {
    id: 'wrt-22',
    modeLevel: 22,
    title: 'Divisibility Check',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Operators & Modulo',
    constraints: ['-10^6 <= a, b <= 10^6'],
    problemStatement: 'Given integers `a` and `b`, return `true` if `b != 0` and `a` is evenly divisible by `b`, otherwise return `false`.',
    className: 'Solution',
    methodName: 'isDivisible',
    returnType: 'boolean',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static boolean isDivisible(int a, int b) {
    // Return true if b != 0 and a % b == 0
    return false;
  }
}`,
    hints: ['Guard against division by zero first (`b != 0`).', 'Check `a % b == 0`.', 'Return `b != 0 && a % b == 0;`.'],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 20,
    testCases: [
      { id: 'w22-1', label: '12 divisible by 4', args: [12, 4], expected: true, isExample: true },
      { id: 'w22-2', label: '10 divisible by 3', args: [10, 3], expected: false, isExample: true },
      { id: 'w22-3', label: '5 divisible by 0', args: [5, 0], expected: false },
    ],
  },
  {
    id: 'wrt-23',
    modeLevel: 23,
    title: 'Celsius to Fahrenheit',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Data Types & Math',
    constraints: ['-100 <= c <= 200'],
    problemStatement: 'Convert temperature `c` from Celsius to Fahrenheit using `F = c * 9.0 / 5.0 + 32.0` and return a `double`.',
    className: 'Solution',
    methodName: 'toFahrenheit',
    returnType: 'double',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static double toFahrenheit(int c) {
    // Convert Celsius to Fahrenheit
    return 0.0;
  }
}`,
    hints: ['Avoid integer division (`9 / 5` truncates to `1`!).', 'Use `9.0 / 5.0` or `1.8`.', 'Return `c * 9.0 / 5.0 + 32.0;`.'],
    relatedTopicId: 'variables-types',
    tokenReward: 20,
    testCases: [
      { id: 'w23-1', label: 'c = 0', args: [0], expected: 32, isExample: true },
      { id: 'w23-2', label: 'c = 100', args: [100], expected: 212, isExample: true },
      { id: 'w23-3', label: 'c = 25', args: [25], expected: 77 },
    ],
  },
  {
    id: 'wrt-24',
    modeLevel: 24,
    title: 'Smallest of Three Integers',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Conditions',
    constraints: ['-10^6 <= a, b, c <= 10^6'],
    problemStatement: 'Given three integers `a`, `b`, and `c`, return the minimum of the three.',
    className: 'Solution',
    methodName: 'minOfThree',
    returnType: 'int',
    paramTypes: ['int', 'int', 'int'],
    starterCode: `public class Solution {
  public static int minOfThree(int a, int b, int c) {
    // Return the smallest of a, b, c
    return 0;
  }
}`,
    hints: ['Track `int m = a;`.', 'Compare `if (b < m) m = b;` and `if (c < m) m = c;`.', 'Or nest `Math.min(a, Math.min(b, c))`.'],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 20,
    testCases: [
      { id: 'w24-1', label: '7, 2, 9', args: [7, 2, 9], expected: 2, isExample: true },
      { id: 'w24-2', label: '-1, -5, 0', args: [-1, -5, 0], expected: -5, isExample: true },
      { id: 'w24-3', label: '4, 4, 4', args: [4, 4, 4], expected: 4 },
    ],
  },
  {
    id: 'wrt-25',
    modeLevel: 25,
    title: 'Absolute Difference',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Math & Operators',
    constraints: ['-10^6 <= a, b <= 10^6'],
    problemStatement: 'Given two integers `a` and `b`, return the non-negative difference `|a - b|`.',
    className: 'Solution',
    methodName: 'absDiff',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static int absDiff(int a, int b) {
    // Return |a - b|
    return 0;
  }
}`,
    hints: ['Compute `a - b` or compare `a > b ? a - b : b - a`.', 'Or use `Math.abs(a - b)`.', 'Return `Math.abs(a - b);`.'],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 20,
    testCases: [
      { id: 'w25-1', label: '10, 3', args: [10, 3], expected: 7, isExample: true },
      { id: 'w25-2', label: '3, 10', args: [3, 10], expected: 7, isExample: true },
      { id: 'w25-3', label: '-4, 5', args: [-4, 5], expected: 9 },
    ],
  },
  {
    id: 'wrt-26',
    modeLevel: 26,
    title: 'Repeat Character N Times',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Strings & Loops',
    constraints: ['0 <= times <= 100'],
    problemStatement: 'Given a string `ch` and integer `times`, return `ch` concatenated `times` times.',
    className: 'Solution',
    methodName: 'repeatStr',
    returnType: 'String',
    paramTypes: ['String', 'int'],
    starterCode: `public class Solution {
  public static String repeatStr(String ch, int times) {
    // Repeat ch times times
    return "";
  }
}`,
    hints: ['Create `StringBuilder sb = new StringBuilder();`.', 'Loop `for (int i = 0; i < times; i++) sb.append(ch);`.', 'Return `sb.toString();`.'],
    relatedTopicId: 'strings-builder',
    tokenReward: 25,
    testCases: [
      { id: 'w26-1', label: '"*", 4', args: ['*', 4], expected: '****', isExample: true },
      { id: 'w26-2', label: '"ab", 2', args: ['ab', 2], expected: 'abab', isExample: true },
      { id: 'w26-3', label: '"x", 0', args: ['x', 0], expected: '' },
    ],
  },
  {
    id: 'wrt-27',
    modeLevel: 27,
    title: 'Last Element of Array',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Arrays',
    constraints: ['0 <= nums.length <= 10^4'],
    problemStatement: 'Return the last integer in `nums`, or `-1` if `nums` is empty.',
    className: 'Solution',
    methodName: 'lastElement',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int lastElement(int[] nums) {
    // Return last element or -1 if empty
    return -1;
  }
}`,
    hints: ['Check `if (nums.length == 0) return -1;`.', 'The last valid index is `nums.length - 1`.', 'Return `nums[nums.length - 1];`.'],
    relatedTopicId: 'arrays-1d',
    tokenReward: 25,
    testCases: [
      { id: 'w27-1', label: '{4, 8, 15}', args: [[4, 8, 15]], expected: 15, isExample: true },
      { id: 'w27-2', label: '{}', args: [[]], expected: -1, isExample: true },
      { id: 'w27-3', label: '{99}', args: [[99]], expected: 99 },
    ],
  },
  {
    id: 'wrt-28',
    modeLevel: 28,
    title: 'Count Odd Numbers in Array',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Arrays & Loops',
    constraints: ['0 <= nums.length <= 10^4'],
    problemStatement: 'Given an integer array `nums`, return how many odd integers it contains.',
    className: 'Solution',
    methodName: 'countOdds',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int countOdds(int[] nums) {
    // Count odd integers (handle negative odd numbers too)
    return 0;
  }
}`,
    hints: ['Remember in Java `-3 % 2` is `-1`, not `1`!', 'Use `x % 2 != 0` to catch both positive and negative odds.', 'Increment a counter for each matching `x`.'],
    relatedTopicId: 'arrays-enhanced-for',
    tokenReward: 25,
    testCases: [
      { id: 'w28-1', label: '{1, 2, 3, 4, 5}', args: [[1, 2, 3, 4, 5]], expected: 3, isExample: true },
      { id: 'w28-2', label: '{-3, 0, -7}', args: [[-3, 0, -7]], expected: 2, isExample: true },
      { id: 'w28-3', label: '{2, 4}', args: [[2, 4]], expected: 0 },
    ],
  },
  {
    id: 'wrt-29',
    modeLevel: 29,
    title: 'Average of Array Elements',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Arrays & Math',
    constraints: ['Return 0.0 if array is empty'],
    problemStatement: 'Given an integer array `nums`, return the arithmetic mean as a `double` (or `0.0` if `nums` is empty).',
    className: 'Solution',
    methodName: 'arrayAverage',
    returnType: 'double',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static double arrayAverage(int[] nums) {
    // Compute average as double
    return 0.0;
  }
}`,
    hints: ['If `nums.length == 0`, return `0.0`.', 'Accumulate into `double sum = 0.0;`.', 'Return `sum / nums.length;`.'],
    relatedTopicId: 'arrays-1d',
    tokenReward: 25,
    testCases: [
      { id: 'w29-1', label: '{2, 5}', args: [[2, 5]], expected: 3.5, isExample: true },
      { id: 'w29-2', label: '{}', args: [[]], expected: 0, isExample: true },
      { id: 'w29-3', label: '{10, 20, 30}', args: [[10, 20, 30]], expected: 20 },
    ],
  },
  {
    id: 'wrt-30',
    modeLevel: 30,
    title: 'Ends With Exclamation',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Strings',
    constraints: ['0 <= s.length() <= 10^3'],
    problemStatement: 'Return `true` if string `s` is non-empty and ends with `"!"`, or `false` otherwise.',
    className: 'Solution',
    methodName: 'endsWithBang',
    returnType: 'boolean',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static boolean endsWithBang(String s) {
    // Return true if s ends with "!"
    return false;
  }
}`,
    hints: ['Handle `s == null || s.isEmpty()` cleanly.', 'Use `s.endsWith("!")` or `s.charAt(s.length() - 1) == \'!\'`.', 'Return `s != null && s.endsWith("!");`.'],
    relatedTopicId: 'strings-methods',
    tokenReward: 25,
    testCases: [
      { id: 'w30-1', label: '"Alert!"', args: ['Alert!'], expected: true, isExample: true },
      { id: 'w30-2', label: '"Hello"', args: ['Hello'], expected: false, isExample: true },
      { id: 'w30-3', label: '""', args: [''], expected: false },
    ],
  },
  {
    id: 'wrt-31',
    modeLevel: 31,
    title: 'Factorial N!',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Loops & Math',
    constraints: ['0 <= n <= 12'],
    problemStatement: 'Given non-negative integer `n`, return `n!` (`1 * 2 * ... * n`), where `0! = 1`.',
    className: 'Solution',
    methodName: 'factorial',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int factorial(int n) {
    // Compute n!
    return 1;
  }
}`,
    hints: ['Start with `int ans = 1;`.', 'Loop `for (int i = 2; i <= n; i++) ans *= i;`.', 'Return `ans`.'],
    relatedTopicId: 'loops-for',
    tokenReward: 30,
    testCases: [
      { id: 'w31-1', label: 'n = 5', args: [5], expected: 120, isExample: true },
      { id: 'w31-2', label: 'n = 0', args: [0], expected: 1, isExample: true },
      { id: 'w31-3', label: 'n = 6', args: [6], expected: 720 },
    ],
  },
  {
    id: 'wrt-32',
    modeLevel: 32,
    title: 'Integer Power (base^exp)',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Loops & Math',
    constraints: ['0 <= exp <= 15'],
    problemStatement: 'Compute `base` raised to the non-negative power `exp` without calling `Math.pow`.',
    className: 'Solution',
    methodName: 'powerInt',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static int powerInt(int base, int exp) {
    // Return base^exp
    return 1;
  }
}`,
    hints: ['Initialize `int res = 1;`.', 'Multiply `res *= base` inside a loop that runs `exp` times.', 'Return `res`.'],
    relatedTopicId: 'loops-for',
    tokenReward: 30,
    testCases: [
      { id: 'w32-1', label: '2^5', args: [2, 5], expected: 32, isExample: true },
      { id: 'w32-2', label: '7^0', args: [7, 0], expected: 1, isExample: true },
      { id: 'w32-3', label: '3^4', args: [3, 4], expected: 81 },
    ],
  },
  {
    id: 'wrt-33',
    modeLevel: 33,
    title: 'Prime Number Check',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Math & Loops',
    constraints: ['-10^4 <= n <= 10^6'],
    problemStatement: 'Given an integer `n`, return `true` if `n` is a prime number, or `false` otherwise.',
    className: 'Solution',
    methodName: 'isPrime',
    returnType: 'boolean',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static boolean isPrime(int n) {
    // Return true if n is prime
    return false;
  }
}`,
    hints: ['Any `n <= 1` is NOT prime.', 'Check divisors `i` from `2` while `i * i <= n`.', 'If `n % i == 0`, return `false`; after the loop, return `true`.'],
    relatedTopicId: 'loops-for',
    tokenReward: 35,
    testCases: [
      { id: 'w33-1', label: 'n = 17', args: [17], expected: true, isExample: true },
      { id: 'w33-2', label: 'n = 1', args: [1], expected: false, isExample: true },
      { id: 'w33-3', label: 'n = 15', args: [15], expected: false },
    ],
  },
  {
    id: 'wrt-34',
    modeLevel: 34,
    title: 'Greatest Common Divisor (GCD)',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Algorithms & Math',
    constraints: ['a > 0, b > 0'],
    problemStatement: 'Given two positive integers `a` and `b`, return their Greatest Common Divisor using the Euclidean algorithm.',
    className: 'Solution',
    methodName: 'gcd',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static int gcd(int a, int b) {
    // Implement Euclidean GCD
    return 1;
  }
}`,
    hints: ['Loop `while (b != 0)`.', 'Store `int temp = a % b; a = b; b = temp;`.', 'Return `a` when `b` reaches `0`.'],
    relatedTopicId: 'loops-while',
    tokenReward: 35,
    testCases: [
      { id: 'w34-1', label: 'gcd(24, 36)', args: [24, 36], expected: 12, isExample: true },
      { id: 'w34-2', label: 'gcd(13, 7)', args: [13, 7], expected: 1, isExample: true },
      { id: 'w34-3', label: 'gcd(45, 15)', args: [45, 15], expected: 15 },
    ],
  },
  {
    id: 'wrt-35',
    modeLevel: 35,
    title: 'Sum of Digits',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Loops & Math',
    constraints: ['-10^9 <= n <= 10^9'],
    problemStatement: 'Given an integer `n`, return the sum of all digits of `|n|`. For example, `-405` -> `4 + 0 + 5 = 9`.',
    className: 'Solution',
    methodName: 'sumOfDigits',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int sumOfDigits(int n) {
    // Sum digits of |n|
    return 0;
  }
}`,
    hints: ['Set `n = Math.abs(n);` first.', 'Loop `while (n > 0)`: add `n % 10` to `sum`, then `n /= 10;`.', 'Return `sum`.'],
    relatedTopicId: 'loops-while',
    tokenReward: 35,
    testCases: [
      { id: 'w35-1', label: 'n = 9075', args: [9075], expected: 21, isExample: true },
      { id: 'w35-2', label: 'n = -405', args: [-405], expected: 9, isExample: true },
      { id: 'w35-3', label: 'n = 0', args: [0], expected: 0 },
    ],
  },
  {
    id: 'wrt-36',
    modeLevel: 36,
    title: 'Reverse Integer Digits',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Loops & Math',
    constraints: ['-10^6 <= n <= 10^6'],
    problemStatement: 'Given an integer `n`, return the integer formed by reversing its digits (preserving negative sign).',
    className: 'Solution',
    methodName: 'reverseNumber',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int reverseNumber(int n) {
    // Reverse digits of n
    return 0;
  }
}`,
    hints: ['Remember `int sign = n < 0 ? -1 : 1;` and work on `n = Math.abs(n)`.', 'Loop `while (n > 0)`: `rev = rev * 10 + (n % 10); n /= 10;`.', 'Return `rev * sign;`.'],
    relatedTopicId: 'loops-while',
    tokenReward: 40,
    testCases: [
      { id: 'w36-1', label: 'n = 123', args: [123], expected: 321, isExample: true },
      { id: 'w36-2', label: 'n = -450', args: [-450], expected: -54, isExample: true },
      { id: 'w36-3', label: 'n = 0', args: [0], expected: 0 },
    ],
  },
  {
    id: 'wrt-37',
    modeLevel: 37,
    title: 'Leap Year Validator',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Conditions & Modulo',
    constraints: ['1 <= year <= 9999'],
    problemStatement: 'Return `true` if `year` is a leap year (divisible by 400, OR divisible by 4 and not 100), else `false`.',
    className: 'Solution',
    methodName: 'isLeapYear',
    returnType: 'boolean',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static boolean isLeapYear(int year) {
    // Return true if leap year
    return false;
  }
}`,
    hints: ['Divisible by 400 is ALWAYS a leap year.', 'Otherwise divisible by 4 AND NOT divisible by 100.', 'Return `(year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);`.'],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 35,
    testCases: [
      { id: 'w37-1', label: '2024', args: [2024], expected: true, isExample: true },
      { id: 'w37-2', label: '1900', args: [1900], expected: false, isExample: true },
      { id: 'w37-3', label: '2000', args: [2000], expected: true },
    ],
  },
  {
    id: 'wrt-38',
    modeLevel: 38,
    title: 'Count Target Occurrences',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays & Loops',
    constraints: ['0 <= nums.length <= 10^4'],
    problemStatement: 'Given an integer array `nums` and integer `target`, return the number of times `target` appears in `nums`.',
    className: 'Solution',
    methodName: 'countOccurrences',
    returnType: 'int',
    paramTypes: ['int[]', 'int'],
    starterCode: `public class Solution {
  public static int countOccurrences(int[] nums, int target) {
    // Count how many times target appears
    return 0;
  }
}`,
    hints: ['Initialize `int count = 0;`.', 'Loop over `x` in `nums`.', 'If `x == target`, increment `count`.'],
    relatedTopicId: 'arrays-enhanced-for',
    tokenReward: 35,
    testCases: [
      { id: 'w38-1', label: '{1,2,2,3,2}, 2', args: [[1, 2, 2, 3, 2], 2], expected: 3, isExample: true },
      { id: 'w38-2', label: '{4,5}, 9', args: [[4, 5], 9], expected: 0, isExample: true },
      { id: 'w38-3', label: '{}, 1', args: [[], 1], expected: 0 },
    ],
  },
  {
    id: 'wrt-39',
    modeLevel: 39,
    title: 'First Index of Target',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays & Searching',
    constraints: ['0 <= nums.length <= 10^4'],
    problemStatement: 'Return the first index where `target` appears in `nums`, or `-1` if it is not present.',
    className: 'Solution',
    methodName: 'firstIndexOf',
    returnType: 'int',
    paramTypes: ['int[]', 'int'],
    starterCode: `public class Solution {
  public static int firstIndexOf(int[] nums, int target) {
    // Return first index of target or -1
    return -1;
  }
}`,
    hints: ['Loop `for (int i = 0; i < nums.length; i++)`.', 'As soon as `nums[i] == target`, `return i;`.', 'If the loop finishes without returning, `return -1;`.'],
    relatedTopicId: 'arrays-1d',
    tokenReward: 35,
    testCases: [
      { id: 'w39-1', label: '{8,3,5,3}, 3', args: [[8, 3, 5, 3], 3], expected: 1, isExample: true },
      { id: 'w39-2', label: '{1,2}, 9', args: [[1, 2], 9], expected: -1, isExample: true },
      { id: 'w39-3', label: '{7}, 7', args: [[7], 7], expected: 0 },
    ],
  },
  {
    id: 'wrt-40',
    modeLevel: 40,
    title: 'Check Array Sorted Ascending',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays & Logic',
    constraints: ['0 <= nums.length <= 10^4'],
    problemStatement: 'Return `true` if `nums` is sorted in non-decreasing order (`nums[i] <= nums[i + 1]` for all valid `i`), else `false`.',
    className: 'Solution',
    methodName: 'isSortedAscending',
    returnType: 'boolean',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static boolean isSortedAscending(int[] nums) {
    // Check non-decreasing order
    return true;
  }
}`,
    hints: ['Loop from `i = 0` up to `nums.length - 2` (`i + 1 < nums.length`).', 'If any pair violates `nums[i] > nums[i + 1]`, return `false`.', 'Return `true` after the loop.'],
    relatedTopicId: 'arrays-1d',
    tokenReward: 40,
    testCases: [
      { id: 'w40-1', label: '{1,2,2,5}', args: [[1, 2, 2, 5]], expected: true, isExample: true },
      { id: 'w40-2', label: '{3,1,4}', args: [[3, 1, 4]], expected: false, isExample: true },
      { id: 'w40-3', label: '{}', args: [[]], expected: true },
    ],
  },
  {
    id: 'wrt-41',
    modeLevel: 41,
    title: 'Second Largest Distinct Element',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays & Tracking',
    constraints: ['Array has at least 2 distinct integers'],
    problemStatement: 'Given an integer array `nums` with at least two distinct elements, find and return the second largest distinct integer.',
    className: 'Solution',
    methodName: 'secondLargest',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int secondLargest(int[] nums) {
    // Track largest and secondLargest distinct values
    return 0;
  }
}`,
    hints: ['Initialize `int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;`.', 'If `x > first`, shift `second = first; first = x;`.', 'Else if `x > second && x != first`, set `second = x;`.'],
    relatedTopicId: 'arrays-enhanced-for',
    tokenReward: 45,
    testCases: [
      { id: 'w41-1', label: '{10, 5, 20, 20}', args: [[10, 5, 20, 20]], expected: 10, isExample: true },
      { id: 'w41-2', label: '{-1, -5, -2}', args: [[-1, -5, -2]], expected: -2, isExample: true },
      { id: 'w41-3', label: '{3, 9}', args: [[3, 9]], expected: 3 },
    ],
  },
  {
    id: 'wrt-42',
    modeLevel: 42,
    title: 'Count Distinct Elements',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Collections (HashSet)',
    constraints: ['0 <= nums.length <= 10^4'],
    problemStatement: 'Given an integer array `nums`, return the count of unique values in `nums`.',
    className: 'Solution',
    methodName: 'countDistinct',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `import java.util.HashSet;

public class Solution {
  public static int countDistinct(int[] nums) {
    // Use a HashSet to count unique numbers
    return 0;
  }
}`,
    hints: ['Create `HashSet<Integer> set = new HashSet<>();`.', 'Add every `x` in `nums` with `set.add(x)`.', 'Return `set.size()`.'],
    relatedTopicId: 'collections-hashmap',
    tokenReward: 40,
    testCases: [
      { id: 'w42-1', label: '{4,4,1,2,1}', args: [[4, 4, 1, 2, 1]], expected: 3, isExample: true },
      { id: 'w42-2', label: '{}', args: [[]], expected: 0, isExample: true },
      { id: 'w42-3', label: '{7,7,7}', args: [[7, 7, 7]], expected: 1 },
    ],
  },
  {
    id: 'wrt-43',
    modeLevel: 43,
    title: 'Intersection Count of Two Arrays',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Collections (HashSet)',
    constraints: ['0 <= a.length, b.length <= 10^4'],
    problemStatement: 'Return how many distinct integers appear in BOTH array `a` and array `b`.',
    className: 'Solution',
    methodName: 'intersectionCount',
    returnType: 'int',
    paramTypes: ['int[]', 'int[]'],
    starterCode: `import java.util.HashSet;

public class Solution {
  public static int intersectionCount(int[] a, int[] b) {
    // Count distinct common elements between a and b
    return 0;
  }
}`,
    hints: ['Insert all elements of `a` into `HashSet<Integer> setA`.', 'Iterate `b`: if `setA.contains(x)`, add `x` into `common` `HashSet`.', 'Return `common.size()`.'],
    relatedTopicId: 'collections-hashmap',
    tokenReward: 45,
    testCases: [
      { id: 'w43-1', label: '{1,2,2,3} & {2,3,4}', args: [[1, 2, 2, 3], [2, 3, 4]], expected: 2, isExample: true },
      { id: 'w43-2', label: '{1,2} & {3,4}', args: [[1, 2], [3, 4]], expected: 0, isExample: true },
      { id: 'w43-3', label: '{} & {1}', args: [[], [1]], expected: 0 },
    ],
  },
  {
    id: 'wrt-44',
    modeLevel: 44,
    title: 'Reverse an Array',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays & Two Pointers',
    constraints: ['0 <= nums.length <= 10^4'],
    problemStatement: 'Given an integer array `nums`, return a new `int[]` array with elements in reverse order.',
    className: 'Solution',
    methodName: 'reverseArray',
    returnType: 'int[]',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int[] reverseArray(int[] nums) {
    // Return new reversed array
    return new int[0];
  }
}`,
    hints: ['Allocate `int[] res = new int[nums.length];`.', 'Set `res[i] = nums[nums.length - 1 - i]`.', 'Return `res`.'],
    relatedTopicId: 'arrays-1d',
    tokenReward: 40,
    testCases: [
      { id: 'w44-1', label: '{1,2,3,4}', args: [[1, 2, 3, 4]], expected: [4, 3, 2, 1], isExample: true },
      { id: 'w44-2', label: '{}', args: [[]], expected: [], isExample: true },
      { id: 'w44-3', label: '{9}', args: [[9]], expected: [9] },
    ],
  },
  {
    id: 'wrt-45',
    modeLevel: 45,
    title: 'Running Sum of 1D Array',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Prefix Sums',
    constraints: ['0 <= nums.length <= 10^4'],
    problemStatement: 'Given an array `nums`, return a prefix-sum array `res` where `res[i] = nums[0] + ... + nums[i]`.',
    className: 'Solution',
    methodName: 'runningSum',
    returnType: 'int[]',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int[] runningSum(int[] nums) {
    // Return running prefix sums
    return new int[0];
  }
}`,
    hints: ['Create `int[] res = new int[nums.length];`.', 'Maintain `int acc = 0;` and set `acc += nums[i]; res[i] = acc;`.', 'Return `res`.'],
    relatedTopicId: 'arrays-1d',
    tokenReward: 40,
    testCases: [
      { id: 'w45-1', label: '{1,2,3,4}', args: [[1, 2, 3, 4]], expected: [1, 3, 6, 10], isExample: true },
      { id: 'w45-2', label: '{3,1,2,10,1}', args: [[3, 1, 2, 10, 1]], expected: [3, 4, 6, 16, 17], isExample: true },
      { id: 'w45-3', label: '{}', args: [[]], expected: [] },
    ],
  },
  {
    id: 'wrt-46',
    modeLevel: 46,
    title: 'Squares of a Sorted Array',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Two Pointers & Sorting',
    constraints: ['nums is sorted in ascending order'],
    problemStatement: 'Given a sorted integer array `nums`, return a new `int[]` array of the squares of each number sorted in ascending order.',
    className: 'Solution',
    methodName: 'sortedSquares',
    returnType: 'int[]',
    paramTypes: ['int[]'],
    starterCode: `import java.util.Arrays;

public class Solution {
  public static int[] sortedSquares(int[] nums) {
    // Square every item and sort ascending
    return new int[0];
  }
}`,
    hints: ['Square each element into `res[i] = nums[i] * nums[i]`.', 'Either use two pointers from ends or call `Arrays.sort(res)`.', 'Return `res`.'],
    relatedTopicId: 'arrays-1d',
    tokenReward: 45,
    testCases: [
      { id: 'w46-1', label: '{-4,-1,0,3,10}', args: [[-4, -1, 0, 3, 10]], expected: [0, 1, 9, 16, 100], isExample: true },
      { id: 'w46-2', label: '{-7,-3,2,3,11}', args: [[-7, -3, 2, 3, 11]], expected: [4, 9, 9, 49, 121], isExample: true },
      { id: 'w46-3', label: '{2}', args: [[2]], expected: [4] },
    ],
  },
  {
    id: 'wrt-47',
    modeLevel: 47,
    title: 'Count Words in Sentence',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Strings',
    constraints: ['Handle extra spaces gracefully'],
    problemStatement: 'Given a string `s` of words separated by spaces (possibly leading/trailing/multiple spaces), return the number of words.',
    className: 'Solution',
    methodName: 'countWords',
    returnType: 'int',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static int countWords(String s) {
    // Count non-empty space-separated words
    return 0;
  }
}`,
    hints: ['Trim `s`: if empty return `0`.', 'Split with `s.trim().split(" ")` and count non-empty parts (`!p.isEmpty()`).', 'Return the word count.'],
    relatedTopicId: 'strings-methods',
    tokenReward: 45,
    testCases: [
      { id: 'w47-1', label: '"  Hello   CodeScape world  "', args: ['  Hello   CodeScape world  '], expected: 3, isExample: true },
      { id: 'w47-2', label: '"   "', args: ['   '], expected: 0, isExample: true },
      { id: 'w47-3', label: '"Java"', args: ['Java'], expected: 1 },
    ],
  },
  {
    id: 'wrt-48',
    modeLevel: 48,
    title: 'Capitalize Single Word',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Strings',
    constraints: ['0 <= w.length() <= 100'],
    problemStatement: 'Given a word `w`, return it in Title Case (first letter uppercase, all remaining characters lowercase). Return `""` if empty.',
    className: 'Solution',
    methodName: 'capitalizeWord',
    returnType: 'String',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static String capitalizeWord(String w) {
    // Uppercase first char, lowercase rest
    return "";
  }
}`,
    hints: ['If `w == null || w.isEmpty()`, return `""`.', 'Take `w.substring(0, 1).toUpperCase()` plus `w.substring(1).toLowerCase()`.', 'Handle length-1 strings naturally.'],
    relatedTopicId: 'strings-methods',
    tokenReward: 40,
    testCases: [
      { id: 'w48-1', label: '"jAVA"', args: ['jAVA'], expected: 'Java', isExample: true },
      { id: 'w48-2', label: '"a"', args: ['a'], expected: 'A', isExample: true },
      { id: 'w48-3', label: '""', args: [''], expected: '' },
    ],
  },
  {
    id: 'wrt-49',
    modeLevel: 49,
    title: 'Length of Longest Word',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Strings & Loops',
    constraints: ['Words separated by spaces'],
    problemStatement: 'Given a sentence `s`, return the length of the longest word in `s` (or `0` if there are no words).',
    className: 'Solution',
    methodName: 'longestWordLength',
    returnType: 'int',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static int longestWordLength(String s) {
    // Return max word length
    return 0;
  }
}`,
    hints: ['Split `s.trim().split(" ")`.', 'Track `int best = 0;` and update `best = Math.max(best, word.length())`.', 'Return `best`.'],
    relatedTopicId: 'strings-methods',
    tokenReward: 45,
    testCases: [
      { id: 'w49-1', label: '"escape the secret vault"', args: ['escape the secret vault'], expected: 6, isExample: true },
      { id: 'w49-2', label: '"  hi  "', args: ['  hi  '], expected: 2, isExample: true },
      { id: 'w49-3', label: '""', args: [''], expected: 0 },
    ],
  },
  {
    id: 'wrt-50',
    modeLevel: 50,
    title: 'Character Frequency in String',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Strings & Loops',
    constraints: ['target is a 1-character String'],
    problemStatement: 'Given a string `s` and a 1-character string `target`, return how many times `target` appears in `s`.',
    className: 'Solution',
    methodName: 'charFrequency',
    returnType: 'int',
    paramTypes: ['String', 'String'],
    starterCode: `public class Solution {
  public static int charFrequency(String s, String target) {
    // Count occurrences of target.charAt(0) in s
    return 0;
  }
}`,
    hints: ['Extract `char ch = target.charAt(0);`.', 'Loop over `i = 0` to `s.length() - 1` and compare `s.charAt(i) == ch`.', 'Return the count.'],
    relatedTopicId: 'strings-methods',
    tokenReward: 40,
    testCases: [
      { id: 'w50-1', label: '"mississippi", "s"', args: ['mississippi', 's'], expected: 4, isExample: true },
      { id: 'w50-2', label: '"java", "z"', args: ['java', 'z'], expected: 0, isExample: true },
      { id: 'w50-3', label: '"aaa", "a"', args: ['aaa', 'a'], expected: 3 },
    ],
  },
  {
    id: 'wrt-51',
    modeLevel: 51,
    title: 'Nth Fibonacci Number',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Dynamic Programming',
    constraints: ['0 <= n <= 30'],
    problemStatement: 'Return the `n`-th Fibonacci number where `F(0) = 0`, `F(1) = 1`, and `F(n) = F(n - 1) + F(n - 2)`.',
    className: 'Solution',
    methodName: 'fibonacci',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int fibonacci(int n) {
    // Return F(n) iteratively
    return 0;
  }
}`,
    hints: ['Handle `n <= 1` by returning `n`.', 'Maintain `int a = 0, b = 1;` and loop from `2` to `n`.', 'Each step compute `int c = a + b; a = b; b = c;` and return `b`.'],
    relatedTopicId: 'methods-recursion',
    tokenReward: 55,
    testCases: [
      { id: 'w51-1', label: 'n = 6', args: [6], expected: 8, isExample: true },
      { id: 'w51-2', label: 'n = 0', args: [0], expected: 0, isExample: true },
      { id: 'w51-3', label: 'n = 10', args: [10], expected: 55 },
    ],
  },
  {
    id: 'wrt-52',
    modeLevel: 52,
    title: 'Climbing Stairs (DP)',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Dynamic Programming',
    constraints: ['1 <= n <= 45'],
    problemStatement: 'You are climbing a staircase with `n` steps, taking `1` or `2` steps at a time. Return the number of distinct ways to reach the top.',
    className: 'Solution',
    methodName: 'climbStairs',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int climbStairs(int n) {
    // Return distinct ways to climb n stairs
    return 0;
  }
}`,
    hints: ['Base cases: `n == 1` -> `1`, `n == 2` -> `2`.', 'For `i = 3..n`, `ways[i] = ways[i-1] + ways[i-2]`.', 'Track the previous two values in a loop.'],
    relatedTopicId: 'methods-recursion',
    tokenReward: 60,
    testCases: [
      { id: 'w52-1', label: 'n = 3', args: [3], expected: 3, isExample: true },
      { id: 'w52-2', label: 'n = 5', args: [5], expected: 8, isExample: true },
      { id: 'w52-3', label: 'n = 1', args: [1], expected: 1 },
    ],
  },
  {
    id: 'wrt-53',
    modeLevel: 53,
    title: 'Majority Element (> n/2)',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Algorithms & Arrays',
    constraints: ['A majority element always exists in nums'],
    problemStatement: 'Given an array `nums` of size `n`, return the element appearing strictly more than `n / 2` times.',
    className: 'Solution',
    methodName: 'majorityElement',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int majorityElement(int[] nums) {
    // Boyer-Moore voting or sort
    return 0;
  }
}`,
    hints: ['Boyer-Moore: keep `cand = 0, count = 0;`.', 'If `count == 0`, set `cand = x;`; add `1` if `x == cand` else `-1`.', 'Return `cand`.'],
    relatedTopicId: 'arrays-enhanced-for',
    tokenReward: 60,
    testCases: [
      { id: 'w53-1', label: '{3,2,3}', args: [[3, 2, 3]], expected: 3, isExample: true },
      { id: 'w53-2', label: '{2,2,1,1,1,2,2}', args: [[2, 2, 1, 1, 1, 2, 2]], expected: 2, isExample: true },
      { id: 'w53-3', label: '{9}', args: [[9]], expected: 9 },
    ],
  },
  {
    id: 'wrt-54',
    modeLevel: 54,
    title: 'Move Zeroes to End',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Two Pointers',
    constraints: ['Preserve relative order of non-zero elements'],
    problemStatement: 'Return a new `int[]` array with all `0`s moved to the end while keeping the order of non-zero elements.',
    className: 'Solution',
    methodName: 'moveZeroes',
    returnType: 'int[]',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int[] moveZeroes(int[] nums) {
    // Move all zeroes to the end
    return new int[0];
  }
}`,
    hints: ['Create `int[] res = new int[nums.length];`.', 'Keep `int idx = 0;` and copy every `x != 0` into `res[idx++]`.', 'Trailing slots stay `0`.'],
    relatedTopicId: 'arrays-1d',
    tokenReward: 60,
    testCases: [
      { id: 'w54-1', label: '{0,1,0,3,12}', args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0], isExample: true },
      { id: 'w54-2', label: '{0}', args: [[0]], expected: [0], isExample: true },
      { id: 'w54-3', label: '{4,0,5,0}', args: [[4, 0, 5, 0]], expected: [4, 5, 0, 0] },
    ],
  },
  {
    id: 'wrt-55',
    modeLevel: 55,
    title: 'Contains Duplicate',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Collections (HashSet)',
    constraints: ['0 <= nums.length <= 10^5'],
    problemStatement: 'Return `true` if any integer appears at least twice in `nums`, or `false` if all elements are distinct.',
    className: 'Solution',
    methodName: 'containsDuplicate',
    returnType: 'boolean',
    paramTypes: ['int[]'],
    starterCode: `import java.util.HashSet;

public class Solution {
  public static boolean containsDuplicate(int[] nums) {
    // Return true if any duplicate exists
    return false;
  }
}`,
    hints: ['Use `HashSet<Integer> seen = new HashSet<>();`.', '`if (!seen.add(x)) return true;` inside the loop.', 'Return `false` if no duplicates were seen.'],
    relatedTopicId: 'collections-arraylist',
    tokenReward: 60,
    testCases: [
      { id: 'w55-1', label: '{1,2,3,1}', args: [[1, 2, 3, 1]], expected: true, isExample: true },
      { id: 'w55-2', label: '{1,2,3,4}', args: [[1, 2, 3, 4]], expected: false, isExample: true },
      { id: 'w55-3', label: '{}', args: [[]], expected: false },
    ],
  },
  {
    id: 'wrt-56',
    modeLevel: 56,
    title: 'Single Unique Element',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Collections (HashMap)',
    constraints: ['Every element appears twice except one'],
    problemStatement: 'In a non-empty array `nums` where every number appears twice except one, find and return that unique element.',
    className: 'Solution',
    methodName: 'singleNumber',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `import java.util.HashMap;

public class Solution {
  public static int singleNumber(int[] nums) {
    // Find the single unique number
    return 0;
  }
}`,
    hints: ['Count frequencies with a `HashMap<Integer, Integer>` (or `^` XOR!).', 'For XOR: `int ans = 0; for (int x : nums) ans ^= x;`.', 'With HashMap: return the key whose count is `1`.'],
    relatedTopicId: 'collections-hashmap',
    tokenReward: 65,
    testCases: [
      { id: 'w56-1', label: '{2,2,1}', args: [[2, 2, 1]], expected: 1, isExample: true },
      { id: 'w56-2', label: '{4,1,2,1,2}', args: [[4, 1, 2, 1, 2]], expected: 4, isExample: true },
      { id: 'w56-3', label: '{7}', args: [[7]], expected: 7 },
    ],
  },
  {
    id: 'wrt-57',
    modeLevel: 57,
    title: 'Longest Common Prefix',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Strings',
    constraints: ['1 <= strs.length <= 200'],
    problemStatement: 'Find the longest common prefix string amongst `strs`, or return `""` if none exists.',
    className: 'Solution',
    methodName: 'longestCommonPrefix',
    returnType: 'String',
    paramTypes: ['String[]'],
    starterCode: `public class Solution {
  public static String longestCommonPrefix(String[] strs) {
    // Return longest common prefix
    return "";
  }
}`,
    hints: ['Start with `String prefix = strs[0];`.', 'For each string `s`, shrink `prefix` while `!s.startsWith(prefix)`.', 'Return `prefix`.'],
    relatedTopicId: 'strings-methods',
    tokenReward: 65,
    testCases: [
      { id: 'w57-1', label: '{"flower","flow","flight"}', args: [['flower', 'flow', 'flight']], expected: 'fl', isExample: true },
      { id: 'w57-2', label: '{"dog","racecar","car"}', args: [['dog', 'racecar', 'car']], expected: '', isExample: true },
      { id: 'w57-3', label: '{"code","coder"}', args: [['code', 'coder']], expected: 'code' },
    ],
  },
  {
    id: 'wrt-58',
    modeLevel: 58,
    title: 'Rotate Array Right by K',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Arrays & Modulo',
    constraints: ['k >= 0'],
    problemStatement: 'Given array `nums` and non-negative `k`, return a new `int[]` rotated right by `k` steps.',
    className: 'Solution',
    methodName: 'rotateArray',
    returnType: 'int[]',
    paramTypes: ['int[]', 'int'],
    starterCode: `public class Solution {
  public static int[] rotateArray(int[] nums, int k) {
    // Rotate array right by k
    return new int[0];
  }
}`,
    hints: ['If `nums.length == 0` return `nums`; normalize `k %= nums.length;`.', 'Allocate `int[] res = new int[nums.length];`.', 'Assign `res[(i + k) % nums.length] = nums[i];`.'],
    relatedTopicId: 'arrays-1d',
    tokenReward: 70,
    testCases: [
      { id: 'w58-1', label: '{1,2,3,4,5}, k=2', args: [[1, 2, 3, 4, 5], 2], expected: [4, 5, 1, 2, 3], isExample: true },
      { id: 'w58-2', label: '{10,20}, k=5', args: [[10, 20], 5], expected: [20, 10], isExample: true },
      { id: 'w58-3', label: '{7,8,9}, k=0', args: [[7, 8, 9], 0], expected: [7, 8, 9] },
    ],
  },
  {
    id: 'wrt-59',
    modeLevel: 59,
    title: 'Reverse Words in a Sentence',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Strings',
    constraints: ['Collapse extra whitespace to single space'],
    problemStatement: 'Reverse the order of words in `s`, joining them with single spaces and trimming leading/trailing spaces.',
    className: 'Solution',
    methodName: 'reverseWords',
    returnType: 'String',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static String reverseWords(String s) {
    // Reverse words and join with single space
    return "";
  }
}`,
    hints: ['Split `s.trim().split(" ")`.', 'Walk backwards from `parts.length - 1` down to `0`, skipping empty strings.', 'Join words with `" "` in a `StringBuilder`.'],
    relatedTopicId: 'strings-builder',
    tokenReward: 70,
    testCases: [
      { id: 'w59-1', label: '"the sky is blue"', args: ['the sky is blue'], expected: 'blue is sky the', isExample: true },
      { id: 'w59-2', label: '"  hello   world  "', args: ['  hello   world  '], expected: 'world hello', isExample: true },
      { id: 'w59-3', label: '"Java"', args: ['Java'], expected: 'Java' },
    ],
  },
  {
    id: 'wrt-60',
    modeLevel: 60,
    title: 'Product of Array Except Self',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Prefix & Suffix Arrays',
    constraints: ['Solve without using division'],
    problemStatement: 'Given integer array `nums`, return an array `res` where `res[i]` is the product of all elements of `nums` except `nums[i]`.',
    className: 'Solution',
    methodName: 'productExceptSelf',
    returnType: 'int[]',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int[] productExceptSelf(int[] nums) {
    // Compute prefix and suffix products without division
    return new int[0];
  }
}`,
    hints: ['First pass left-to-right: store prefix product before `i` in `res[i]`.', 'Second pass right-to-left: track running `rightProd` and multiply `res[i] *= rightProd`.', 'Return `res`.'],
    relatedTopicId: 'arrays-1d',
    tokenReward: 85,
    testCases: [
      { id: 'w60-1', label: '{1,2,3,4}', args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6], isExample: true },
      { id: 'w60-2', label: '{-1,1,0,-3,3}', args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0], isExample: true },
      { id: 'w60-3', label: '{2,5}', args: [[2, 5]], expected: [5, 2] },
    ],
  },
];
