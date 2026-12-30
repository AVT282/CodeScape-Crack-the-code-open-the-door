import type { SyntaxTopicDef } from '../types.ts';

export const SYNTAX_CATEGORIES = [
  'Java Basics',
  'Data Types',
  'Operators',
  'Conditional Statements',
  'Loops',
  'Arrays',
  'Strings',
  'Methods',
  'Classes and Objects',
  'Inheritance',
  'Polymorphism',
  'Exception Handling',
  'Collections',
] as const;

export const SYNTAX_LIBRARY_TOPICS: SyntaxTopicDef[] = [
  {
    id: 'java-basics-structure',
    category: 'Java Basics',
    title: 'Class & Main Method Structure',
    summary: 'Every Java program lives inside a class and starts execution in main or a called method.',
    explanation:
      'In Java, code is organized inside classes. Statements end with a semicolon (;), and blocks of code are grouped inside curly braces { }. Output is printed with System.out.println().',
    syntax: `public class Solution {
  public static void main(String[] args) {
    System.out.println("CodeScape Ready");
  }
}`,
    exampleCode: `public class Solution {
  public static void main(String[] args) {
    int doorPin = 404;
    System.out.println("Door PIN: " + doorPin);
  }
}`,
    expectedOutput: 'Door PIN: 404',
    commonMistakes: [
      'Forgetting a semicolon (;) at the end of a statement.',
      'Mismatched curly braces { } or parentheses ( ).',
      'Misspelling System.out.println (Java is case-sensitive).',
    ],
  },
  {
    id: 'java-basics-comments',
    category: 'Java Basics',
    title: 'Comments & Readability',
    summary: 'Document clues and disable broken lines safely using single-line and multi-line comments.',
    explanation:
      'Comments are ignored by the Java compiler. Use // for a single-line note and /* ... */ for multi-line notes.',
    syntax: `// Single-line comment
/* Multi-line
   comment */`,
    exampleCode: `int clue = 7; // Key found under desk
/* Double the clue to unlock safe */
System.out.println(clue * 2);`,
    expectedOutput: '14',
    commonMistakes: [
      'Forgetting to close a /* comment with */.',
      'Writing // inside a String literal expecting it to be a comment.',
    ],
  },
  {
    id: 'data-types-primitives',
    category: 'Data Types',
    title: 'Primitive Types (int, double, boolean, char)',
    summary: 'Store whole numbers, decimals, true/false flags, and single characters.',
    explanation:
      'Java is statically typed: every variable must declare its type before use. Use int for integers, double for decimals, boolean for true/false, and char (single quotes) for one character.',
    syntax: `int count = 12;
double ratio = 3.5;
boolean unlocked = false;
char grade = 'A';`,
    exampleCode: `int keys = 3;
double weight = 1.5;
boolean hasCode = true;
char wing = 'B';
System.out.println(keys + "-" + wing + "-" + hasCode);`,
    expectedOutput: '3-B-true',
    commonMistakes: [
      'Assigning a decimal like 3.14 to an int variable without casting.',
      'Using double quotes "A" instead of single quotes \'A\' for a char.',
    ],
  },
  {
    id: 'data-types-casting',
    category: 'Data Types',
    title: 'Type Casting & Parsing',
    summary: 'Convert between int, double, and String values safely.',
    explanation:
      'Widening (int to double) happens automatically. Narrowing (double to int) requires an explicit cast like (int) value, which truncates the decimal part. Use Integer.parseInt(str) to turn text digits into an int.',
    syntax: `int n = (int) 9.8; // 9
int parsed = Integer.parseInt("42");`,
    exampleCode: `double exact = 7.9;
int truncated = (int) exact;
int code = Integer.parseInt("100") + truncated;
System.out.println(code);`,
    expectedOutput: '107',
    commonMistakes: [
      'Integer division: 5 / 2 produces 2, not 2.5, unless one operand is double (5.0 / 2).',
      'Passing non-numeric characters into Integer.parseInt().',
    ],
  },
  {
    id: 'operators-arithmetic',
    category: 'Operators',
    title: 'Arithmetic & Modulo (%)',
    summary: 'Perform math calculations and find remainders for ciphers and parity checks.',
    explanation:
      'Standard operators are +, -, *, /, and % (modulo/remainder). Modulo is essential in escape-room puzzles for checking even/odd numbers (n % 2 == 0) or wrapping clock dials (hour % 12).',
    syntax: `int rem = 17 % 5; // 2
count += 3; // shorthand for count = count + 3`,
    exampleCode: `int dial = (10 + 5) % 12;
boolean isEven = (dial % 2 == 0);
System.out.println("Dial: " + dial + ", Even: " + isEven);`,
    expectedOutput: 'Dial: 3, Even: false',
    commonMistakes: [
      'Dividing by zero (throws ArithmeticException).',
      'Confusing integer division 7 / 2 (3) with floating-point division.',
    ],
  },
  {
    id: 'operators-logical',
    category: 'Operators',
    title: 'Relational & Logical Operators',
    summary: 'Combine multiple conditions with && (AND), || (OR), and ! (NOT).',
    explanation:
      'Comparison operators (==, !=, <, <=, >, >=) evaluate to boolean. Logical operators combine booleans: && requires both true, || requires at least one true, and ! flips true/false.',
    syntax: `if (hasKey && code == 42) { ... }
if (isAdmin || override) { ... }`,
    exampleCode: `int age = 20;
boolean hasBadge = true;
boolean canEnter = age >= 18 && hasBadge;
System.out.println(canEnter);`,
    expectedOutput: 'true',
    commonMistakes: [
      'Using = (assignment) instead of == (equality comparison) inside an if condition.',
      'Using & instead of && for logical AND.',
    ],
  },
  {
    id: 'conditions-if-else',
    category: 'Conditional Statements',
    title: 'if, else if, and else',
    summary: 'Branch program execution based on puzzle clues and sensor thresholds.',
    explanation:
      'An if statement runs its block only when the condition is true. Chain else if for mutually exclusive checks and else as a fallback.',
    syntax: `if (temp > 100) {
  return "OVERHEAT";
} else if (temp < 0) {
  return "FROZEN";
} else {
  return "STABLE";
}`,
    exampleCode: `int pressure = 75;
if (pressure >= 90) {
  System.out.println("CRITICAL");
} else if (pressure >= 50) {
  System.out.println("ELEVATED");
} else {
  System.out.println("NORMAL");
}`,
    expectedOutput: 'ELEVATED',
    commonMistakes: [
      'Putting a semicolon right after if (cond); which creates an empty body.',
      'Checking conditions in the wrong order (e.g. > 50 before > 90).',
    ],
  },
  {
    id: 'conditions-switch',
    category: 'Conditional Statements',
    title: 'Switch & Ternary Operator',
    summary: 'Map discrete codes or choose between two values concisely.',
    explanation:
      'Use switch to match a variable against fixed case values (remember break!). Use the ternary operator (cond ? a : b) for compact expressions.',
    syntax: `String status = (code == 7) ? "OPEN" : "LOCKED";`,
    exampleCode: `int floor = 2;
String room;
switch (floor) {
  case 1: room = "Lobby"; break;
  case 2: room = "Archive"; break;
  default: room = "Roof";
}
System.out.println(room);`,
    expectedOutput: 'Archive',
    commonMistakes: [
      'Forgetting break; inside a switch case, causing unintended fall-through.',
    ],
  },
  {
    id: 'loops-for',
    category: 'Loops',
    title: 'The for Loop',
    summary: 'Repeat actions a known number of times or step through sequences.',
    explanation:
      'A for loop has three parts: initialization, continuation condition, and update. It is ideal for summing ranges, scanning arrays, and repeating cipher shifts.',
    syntax: `for (int i = 0; i < n; i++) {
  sum += i;
}`,
    exampleCode: `int sum = 0;
for (int i = 1; i <= 5; i++) {
  sum += i;
}
System.out.println(sum);`,
    expectedOutput: '15',
    commonMistakes: [
      'Off-by-one errors: using <= length instead of < length on arrays.',
      'Updating the loop variable in the wrong direction, causing an infinite loop.',
    ],
  },
  {
    id: 'loops-while',
    category: 'Loops',
    title: 'while & do-while Loops',
    summary: 'Repeat until a condition changes, such as extracting digits of a number.',
    explanation:
      'A while loop checks its condition before every iteration. Use n % 10 and n / 10 inside a while (n > 0) loop to process digits one by one.',
    syntax: `while (n > 0) {
  digitSum += n % 10;
  n /= 10;
}`,
    exampleCode: `int n = 428;
int sum = 0;
while (n > 0) {
  sum += n % 10;
  n /= 10;
}
System.out.println(sum);`,
    expectedOutput: '14',
    commonMistakes: [
      'Forgetting to update the condition variable inside the while loop (infinite loop).',
    ],
  },
  {
    id: 'arrays-1d',
    category: 'Arrays',
    title: '1D Arrays & Traversal',
    summary: 'Store fixed-size lists of values indexed from 0 to arr.length - 1.',
    explanation:
      'Arrays hold elements of the same type in contiguous slots. Access elements with arr[i] and check size with arr.length (no parentheses!).',
    syntax: `int[] codes = {4, 8, 15, 16};
int first = codes[0];
int len = codes.length;`,
    exampleCode: `int[] nums = {3, 9, 2, 7};
int max = nums[0];
for (int i = 1; i < nums.length; i++) {
  if (nums[i] > max) max = nums[i];
}
System.out.println(max);`,
    expectedOutput: '9',
    commonMistakes: [
      'Using arr.length() with parentheses (arrays use .length; Strings use .length()).',
      'Accessing arr[arr.length] which throws ArrayIndexOutOfBoundsException.',
    ],
  },
  {
    id: 'arrays-enhanced-for',
    category: 'Arrays',
    title: 'Enhanced For-Each Loop & Sorting',
    summary: 'Iterate cleanly over array elements and sort with Arrays.sort().',
    explanation:
      'The for-each loop (for (int x : arr)) reads each value directly without index math. Use Arrays.sort(arr) to sort an array in ascending order.',
    syntax: `Arrays.sort(arr);
for (int x : arr) {
  total += x;
}`,
    exampleCode: `int[] pins = {9, 2, 5, 1};
Arrays.sort(pins);
System.out.println(pins[0] + "-" + pins[pins.length - 1]);`,
    expectedOutput: '1-9',
    commonMistakes: [
      'Trying to modify array elements directly via the loop variable in a for-each loop.',
    ],
  },
  {
    id: 'strings-methods',
    category: 'Strings',
    title: 'String Methods & Equality',
    summary: 'Inspect, slice, and compare text clues without falling into == traps.',
    explanation:
      'Strings are immutable objects. Always compare String contents using .equals(), never ==. Useful methods: .length(), .charAt(i), .substring(start, end), .toLowerCase(), .trim(), .contains().',
    syntax: `if (input.equals("OPEN")) { ... }
char ch = word.charAt(0);
String sub = word.substring(1, 4);`,
    exampleCode: `String key = "  CodeScape  ".trim().toUpperCase();
System.out.println(key.substring(0, 4) + ":" + key.length());`,
    expectedOutput: 'CODE:9',
    commonMistakes: [
      'Comparing two Strings with == instead of .equals().',
      'Calling .charAt(str.length()) instead of .charAt(str.length() - 1).',
    ],
  },
  {
    id: 'strings-builder',
    category: 'Strings',
    title: 'StringBuilder & Character Checks',
    summary: 'Build or reverse Strings efficiently and test characters with Character helpers.',
    explanation:
      'Use StringBuilder when constructing strings inside loops, or Character.isDigit(c) / Character.isLetter(c) to filter characters from noisy clues.',
    syntax: `StringBuilder sb = new StringBuilder();
sb.append('A');
sb.reverse().toString();`,
    exampleCode: `String raw = "a1b2c3";
StringBuilder digits = new StringBuilder();
for (int i = 0; i < raw.length(); i++) {
  char c = raw.charAt(i);
  if (Character.isDigit(c)) digits.append(c);
}
System.out.println(digits.toString());`,
    expectedOutput: '123',
    commonMistakes: [
      'Forgetting .toString() when returning a StringBuilder as a String.',
    ],
  },
  {
    id: 'methods-definition',
    category: 'Methods',
    title: 'Defining & Calling Methods',
    summary: 'Break complex puzzles into reusable functions with parameters and return values.',
    explanation:
      'A method specifies a return type (or void), a name, and typed parameters. Every non-void execution path must execute a return statement.',
    syntax: `public static int doubleVal(int x) {
  return x * 2;
}`,
    exampleCode: `public class Solution {
  public static int combine(int a, int b) {
    return a * 10 + b;
  }
  public static void main(String[] args) {
    System.out.println(combine(4, 7));
  }
}`,
    expectedOutput: '47',
    commonMistakes: [
      'Missing a return statement on an else branch.',
      'Returning the wrong type (e.g. String instead of int).',
    ],
  },
  {
    id: 'methods-recursion',
    category: 'Methods',
    title: 'Helper Methods & Recursion',
    summary: 'Solve nested puzzles by calling a method from itself with a base case.',
    explanation:
      'A recursive method calls itself on a smaller subproblem and stops at a base case. Always define the base case first to prevent infinite recursion.',
    syntax: `public static int fact(int n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}`,
    exampleCode: `public class Solution {
  public static int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
  }
  public static void main(String[] args) {
    System.out.println(fib(6));
  }
}`,
    expectedOutput: '8',
    commonMistakes: [
      'Omitting the base case, causing a StackOverflowError.',
    ],
  },
  {
    id: 'oop-classes',
    category: 'Classes and Objects',
    title: 'Classes, Fields & Constructors',
    summary: 'Model lock mechanisms and inventory items as objects with state and behavior.',
    explanation:
      'A class is a blueprint defining fields (data) and methods (actions). Constructors share the class name and initialize fields using the this keyword.',
    syntax: `class VaultLock {
  int pin;
  VaultLock(int pin) { this.pin = pin; }
  boolean check(int guess) { return this.pin == guess; }
}`,
    exampleCode: `class KeyCard {
  int level;
  KeyCard(int level) { this.level = level; }
  boolean canOpen(int required) { return this.level >= required; }
}
KeyCard card = new KeyCard(3);
System.out.println(card.canOpen(2));`,
    expectedOutput: 'true',
    commonMistakes: [
      'Putting a return type (like void) on a constructor.',
      'Shadowing fields without using this.fieldName.',
    ],
  },
  {
    id: 'oop-inheritance',
    category: 'Inheritance',
    title: 'Extending Classes with extends & super',
    summary: 'Reuse shared room-device logic across specialized subclasses.',
    explanation:
      'A subclass inherits fields and methods from a parent class using extends. Call super(...) to invoke the parent constructor.',
    syntax: `class Device {
  int power;
  Device(int power) { this.power = power; }
}
class Scanner extends Device {
  Scanner(int power) { super(power); }
}`,
    exampleCode: `class Lock {
  int base;
  Lock(int base) { this.base = base; }
  int code() { return base; }
}
class CipherLock extends Lock {
  CipherLock(int base) { super(base); }
  int code() { return super.code() + 10; }
}
CipherLock cl = new CipherLock(32);
System.out.println(cl.code());`,
    expectedOutput: '42',
    commonMistakes: [
      'Calling super(...) after other statements in the constructor (it must be first).',
    ],
  },
  {
    id: 'oop-polymorphism',
    category: 'Polymorphism',
    title: 'Method Overriding & Overloading',
    summary: 'Provide specialized implementations for shared method signatures.',
    explanation:
      'Overriding replaces a parent method in a subclass with the same signature. Overloading defines multiple methods with the same name but different parameter lists.',
    syntax: `@Override
public int compute() {
  return value * 2;
}`,
    exampleCode: `class Sensor {
  int read() { return 5; }
}
class BoostSensor extends Sensor {
  @Override
  int read() { return 15; }
}
Sensor s = new BoostSensor();
System.out.println(s.read());`,
    expectedOutput: '15',
    commonMistakes: [
      'Changing parameter types when trying to override (which accidentally overloads instead).',
    ],
  },
  {
    id: 'exceptions-try-catch',
    category: 'Exception Handling',
    title: 'try, catch, and Safe Parsing',
    summary: 'Handle corrupted numeric inputs and division errors gracefully.',
    explanation:
      'Wrap risky code in try { ... } catch (Exception e) { ... } so invalid clues or division by zero do not crash the terminal.',
    syntax: `try {
  return Integer.parseInt(s);
} catch (Exception e) {
  return -1;
}`,
    exampleCode: `String[] tokens = {"12", "XX", "8"};
int sum = 0;
for (String t : tokens) {
  try {
    sum += Integer.parseInt(t);
  } catch (Exception e) {
    sum += 0;
  }
}
System.out.println(sum);`,
    expectedOutput: '20',
    commonMistakes: [
      'Catching an exception and silently returning the wrong fallback value.',
    ],
  },
  {
    id: 'collections-arraylist',
    category: 'Collections',
    title: 'ArrayList Dynamic Lists',
    summary: 'Store variable-length clue lists using add, get, size, and contains.',
    explanation:
      'Unlike fixed-size arrays, ArrayList<Integer> grows dynamically. Use .add(val), .get(i), .size(), and .contains(val).',
    syntax: `ArrayList<Integer> list = new ArrayList<>();
list.add(10);
int first = list.get(0);`,
    exampleCode: `ArrayList<Integer> clues = new ArrayList<>();
clues.add(4);
clues.add(9);
clues.add(4);
System.out.println("Count: " + clues.size() + ", Has 9: " + clues.contains(9));`,
    expectedOutput: 'Count: 3, Has 9: true',
    commonMistakes: [
      'Using list[0] or list.length instead of list.get(0) and list.size().',
    ],
  },
  {
    id: 'collections-hashmap',
    category: 'Collections',
    title: 'HashMap Frequency & Key Lookup',
    summary: 'Count symbol occurrences and map clue keys to values in O(1) time.',
    explanation:
      'HashMap<K, V> pairs keys to values. Use map.put(k, v), map.getOrDefault(k, 0), and map.containsKey(k) to decode cipher frequencies fast.',
    syntax: `HashMap<String, Integer> map = new HashMap<>();
map.put(key, map.getOrDefault(key, 0) + 1);`,
    exampleCode: `HashMap<String, Integer> freq = new HashMap<>();
String[] items = {"A", "B", "A", "C", "A"};
for (String s : items) {
  freq.put(s, freq.getOrDefault(s, 0) + 1);
}
System.out.println("A count: " + freq.get("A"));`,
    expectedOutput: 'A count: 3',
    commonMistakes: [
      'Calling map.get(key) without checking containsKey or using getOrDefault, causing a NullPointerException.',
    ],
  },
];
