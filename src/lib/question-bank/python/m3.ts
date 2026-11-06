import type { ModuleQuizVariant } from '../types';

export const pythonM3VariantA: ModuleQuizVariant = {
  "variant": "A",
  "mcq": [
    {
      "id": "py-m3-va-q1",
      "concept": "if-elif-else Conditions",
      "difficulty": "Easy",
      "question": "Which keyword in Python is used for chaining multiple conditional branches?",
      "options": [
        "else if",
        "elseif",
        "elif",
        "elsif"
      ],
      "answer": 2,
      "explanation": "Python uses `elif` as the keyword for else-if conditional branches."
    },
    {
      "id": "py-m3-va-q2",
      "concept": "for Loops & range()",
      "difficulty": "Easy",
      "question": "What sequence of numbers does `range(1, 5)` generate?",
      "options": [
        "1, 2, 3, 4, 5",
        "1, 2, 3, 4",
        "0, 1, 2, 3, 4",
        "2, 3, 4, 5"
      ],
      "answer": 1,
      "explanation": "The stop argument in range() is exclusive, so range(1, 5) yields 1, 2, 3, 4."
    },
    {
      "id": "py-m3-va-q3",
      "concept": "while Loops",
      "difficulty": "Easy",
      "question": "How many times will a `while False:` loop execute?",
      "options": [
        "1 time",
        "0 times",
        "Infinite times",
        "Throws an error"
      ],
      "answer": 1,
      "explanation": "The condition is False from the start, so the loop body never runs (0 times)."
    },
    {
      "id": "py-m3-va-q4",
      "concept": "break & continue",
      "difficulty": "Easy",
      "question": "What does the `break` statement do when encountered inside a loop?",
      "options": [
        "Skips to the next iteration",
        "Terminates the loop completely and transfers control to the statement following the loop",
        "Restarts the loop from the beginning",
        "Exits the entire Python program"
      ],
      "answer": 1,
      "explanation": "`break` immediately exits the innermost enclosing loop."
    },
    {
      "id": "py-m3-va-q9",
      "concept": "for Loops & range()",
      "difficulty": "Intermediate",
      "question": "When does the `else` clause attached to a `for` loop execute in Python?",
      "options": [
        "Whenever an exception is raised inside the loop",
        "Only if the loop terminates normally without encountering a `break`",
        "Only if the loop was broken by `break`",
        "At every single iteration"
      ],
      "answer": 1,
      "explanation": "In Python, a loop `else` block executes if and only if the loop finishes without hitting a `break` statement."
    },
    {
      "id": "py-m3-va-q10",
      "concept": "while Loops",
      "difficulty": "Intermediate",
      "question": "What happens in `while count < 5:` if `count` is never incremented inside the block?",
      "options": [
        "Python automatically increments integer counters",
        "An infinite loop occurs consuming CPU until stopped or timeout",
        "Python raises a LoopWarning",
        "The loop terminates after 100 iterations"
      ],
      "answer": 1,
      "explanation": "If loop state variables never change, the loop condition remains True indefinitely, creating an infinite loop."
    },
    {
      "id": "py-m3-va-q11",
      "concept": "if-elif-else Conditions",
      "difficulty": "Intermediate",
      "question": "What is the syntax for the ternary conditional expression in Python?",
      "options": [
        "condition ? val1 : val2",
        "val1 if condition else val2",
        "if condition then val1 else val2",
        "val1 ? condition : val2"
      ],
      "answer": 1,
      "explanation": "Python uses the inline ternary syntax: `value_if_true if condition else value_if_false`."
    },
    {
      "id": "py-m3-va-q16",
      "concept": "if-elif-else Conditions",
      "difficulty": "Difficult",
      "question": "What Python 3.10+ feature introduced structural pattern matching with `match` and `case`?",
      "options": [
        "PEP 572",
        "PEP 634",
        "PEP 484",
        "PEP 8"
      ],
      "answer": 1,
      "explanation": "PEP 634 added structural pattern matching (`match ... case`) in Python 3.10."
    },
    {
      "id": "py-m3-va-q17",
      "concept": "while Loops",
      "difficulty": "Difficult",
      "question": "How does Python handle a `while ... else:` loop if the loop body raises an unhandled exception?",
      "options": [
        "Executes the else block, then raises the exception",
        "The else block is skipped completely and the exception propagates immediately",
        "Converts the exception to a break",
        "Reruns the while condition once"
      ],
      "answer": 1,
      "explanation": "An unhandled exception unwinds the stack immediately; the loop `else` block is never executed."
    },
    {
      "id": "py-m3-va-q18",
      "concept": "Nested Loops",
      "difficulty": "Difficult",
      "question": "What is the time complexity of two nested loops where the outer runs N times and the inner runs from 0 to i?",
      "options": [
        "O(N)",
        "O(N^2)",
        "O(N log N)",
        "O(1)"
      ],
      "answer": 1,
      "explanation": "The sum of 1 + 2 + ... + N equals N*(N+1)/2, which is O(N^2)."
    }
  ],
  "coding": [
    {
      "id": "py-m3-va-c1",
      "concept": "for Loops & range()",
      "difficulty": "Easy",
      "title": "Class Attendance Register Auditor",
      "scenario": "An education portal counts the total present days marked as \"P\" in an attendance list.",
      "functionName": "count_present_days",
      "starterCode": "def count_present_days(records: list) -> int:\n    # Return the count of days where record equals \"P\" (case-insensitive)\n    pass\n",
      "visibleTests": [
        {
          "input": "([\"P\", \"A\", \"P\", \"p\", \"A\"])",
          "expected": "3",
          "description": "Mixed case attendance"
        },
        {
          "input": "([\"A\", \"A\", \"A\"])",
          "expected": "0",
          "description": "Zero attendance"
        },
        {
          "input": "([\"P\", \"P\", \"P\"])",
          "expected": "3",
          "description": "Full attendance"
        }
      ],
      "hiddenTests": [
        {
          "input": "([])",
          "expected": "0",
          "description": "Empty list"
        },
        {
          "input": "([\"p\", \"P\", \"p\", \"P\", \"p\"])",
          "expected": "5",
          "description": "All present alternating"
        },
        {
          "input": "([\"late\", \"P\", \"excused\"])",
          "expected": "1",
          "description": "Other status codes"
        }
      ],
      "referenceSolution": "def count_present_days(records: list) -> int:\n    return sum(1 for r in records if r.strip().upper() == \"P\")"
    },
    {
      "id": "py-m3-va-c2",
      "concept": "while Loops",
      "difficulty": "Easy",
      "title": "Atm Cash Dispenser Withdrawal Counter",
      "scenario": "An ATM dispenses maximum $20 bills until remaining amount is less than 20.",
      "functionName": "dispense_twenties",
      "starterCode": "def dispense_twenties(amount: int) -> int:\n    # Return count of $20 bills dispensed using a while loop decrement\n    pass\n",
      "visibleTests": [
        {
          "input": "(80,)",
          "expected": "4",
          "description": "Exact multiple of 20"
        },
        {
          "input": "(95,)",
          "expected": "4",
          "description": "Leaves $15 remainder"
        },
        {
          "input": "(10,)",
          "expected": "0",
          "description": "Amount less than 20"
        }
      ],
      "hiddenTests": [
        {
          "input": "(0,)",
          "expected": "0",
          "description": "Zero amount"
        },
        {
          "input": "(1000,)",
          "expected": "50",
          "description": "Large withdrawal"
        },
        {
          "input": "(21,)",
          "expected": "1",
          "description": "Borderline case"
        }
      ],
      "referenceSolution": "def dispense_twenties(amount: int) -> int:\n    count = 0\n    while amount >= 20:\n        amount -= 20\n        count += 1\n    return count"
    },
    {
      "id": "py-m3-va-c3",
      "concept": "Nested Loops",
      "difficulty": "Intermediate",
      "title": "Matrix Image Grayscale Inverter",
      "scenario": "Given a 2D matrix of pixel intensities (0-255), invert each pixel (255 - val) in-place or return a new matrix.",
      "functionName": "invert_image_matrix",
      "starterCode": "def invert_image_matrix(matrix: list) -> list:\n    # Invert each pixel intensity (255 - val) for all rows\n    pass\n",
      "visibleTests": [
        {
          "input": "([[0, 255], [100, 150]])",
          "expected": "[[255, 0], [155, 105]]",
          "description": "2x2 matrix inversion"
        },
        {
          "input": "([[255]])",
          "expected": "[[0]]",
          "description": "Single pixel"
        },
        {
          "input": "([[0, 0, 0]])",
          "expected": "[[255, 255, 255]]",
          "description": "Single row matrix"
        }
      ],
      "hiddenTests": [
        {
          "input": "([])",
          "expected": "[]",
          "description": "Empty matrix"
        },
        {
          "input": "([[50, 100], [200, 250]])",
          "expected": "[[205, 155], [55, 5]]",
          "description": "Arbitrary pixel grid"
        },
        {
          "input": "([[], []])",
          "expected": "[[], []]",
          "description": "Empty inner rows"
        }
      ],
      "referenceSolution": "def invert_image_matrix(matrix: list) -> list:\n    return [[255 - px for px in row] for row in matrix]"
    },
    {
      "id": "py-m3-va-c4",
      "concept": "break & continue",
      "difficulty": "Intermediate",
      "title": "Suspicious Transaction Filter",
      "scenario": "Process transactions: skip negative amounts (continue), stop processing immediately if fraud flag -999 appears (break).",
      "functionName": "sum_valid_transactions",
      "starterCode": "def sum_valid_transactions(tx_list: list) -> float:\n    # Sum positive transactions; skip negatives; terminate on -999. Return sum rounded to 2 decimals.\n    pass\n",
      "visibleTests": [
        {
          "input": "([100.0, -10.0, 50.0, -999, 500.0])",
          "expected": "150.0",
          "description": "Terminates at -999"
        },
        {
          "input": "([20.0, 30.0, 50.0])",
          "expected": "100.0",
          "description": "All positive transactions"
        },
        {
          "input": "([-999, 100.0])",
          "expected": "0.0",
          "description": "Immediate fraud termination"
        }
      ],
      "hiddenTests": [
        {
          "input": "([])",
          "expected": "0.0",
          "description": "Empty list"
        },
        {
          "input": "([-50.0, -20.0, 10.5])",
          "expected": "10.5",
          "description": "Negatives skipped"
        },
        {
          "input": "([12.34, 56.78])",
          "expected": "69.12",
          "description": "Precision rounding"
        }
      ],
      "referenceSolution": "def sum_valid_transactions(tx_list: list) -> float:\n    total = 0.0\n    for tx in tx_list:\n        if tx == -999:\n            break\n        if tx <= 0:\n            continue\n        total += tx\n    return round(total, 2)"
    },
    {
      "id": "py-m3-va-c5",
      "concept": "if-elif-else Conditions",
      "difficulty": "Difficult",
      "title": "Warehouse Bin Packing First-Fit Algorithm",
      "scenario": "Given item weights and maximum bin capacity, pack items using the First-Fit heuristic into minimum bins.",
      "functionName": "first_fit_bins",
      "starterCode": "def first_fit_bins(items: list, bin_capacity: int) -> int:\n    # Return the minimum number of bins required under the First-Fit algorithm\n    pass\n",
      "visibleTests": [
        {
          "input": "([4, 8, 1, 4, 2, 1], 10)",
          "expected": "2",
          "description": "Bin 1: 4+8(no,4+1+4=9), Bin 2: 8+2=10"
        },
        {
          "input": "([10, 10, 10], 10)",
          "expected": "3",
          "description": "Each item occupies entire bin"
        },
        {
          "input": "([], 10)",
          "expected": "0",
          "description": "Zero items"
        }
      ],
      "hiddenTests": [
        {
          "input": "([5, 5, 5, 5], 10)",
          "expected": "2",
          "description": "Pairwise complete fill"
        },
        {
          "input": "([1, 2, 3, 4, 5], 15)",
          "expected": "1",
          "description": "All fit in single bin"
        },
        {
          "input": "([6, 7, 8, 2, 3], 10)",
          "expected": "4",
          "description": "Multiple bins with leftover"
        }
      ],
      "referenceSolution": "def first_fit_bins(items: list, bin_capacity: int) -> int:\n    bins = []\n    for item in items:\n        placed = False\n        for i in range(len(bins)):\n            if bins[i] + item <= bin_capacity:\n                bins[i] += item\n                placed = True\n                break\n        if not placed:\n            bins.append(item)\n    return len(bins)"
    }
  ]
};

export const pythonM3VariantB: ModuleQuizVariant = {
  "variant": "B",
  "mcq": [
    {
      "id": "py-m3-vb-q1",
      "concept": "if-elif-else Conditions",
      "difficulty": "Easy",
      "question": "Which of the following is executed when none of the `if` or `elif` conditions evaluate to True?",
      "options": [
        "then",
        "default",
        "else",
        "finally"
      ],
      "answer": 2,
      "explanation": "The `else` branch serves as the fallback catch-all in an if-elif chain."
    },
    {
      "id": "py-m3-vb-q2",
      "concept": "for Loops & range()",
      "difficulty": "Easy",
      "question": "How do you iterate in reverse from 5 down to 1 using range()?",
      "options": [
        "range(5, 1)",
        "range(5, 0, -1)",
        "range(1, 5, -1)",
        "range(-5, -1)"
      ],
      "answer": 1,
      "explanation": "`range(5, 0, -1)` starts at 5, stops before 0, decrementing by 1 on each step."
    },
    {
      "id": "py-m3-vb-q3",
      "concept": "while Loops",
      "difficulty": "Easy",
      "question": "What is required in a while loop to ensure it does not run infinitely?",
      "options": [
        "The loop must have at least 10 lines of code",
        "A statement that eventually causes the condition to evaluate to False or a break statement",
        "An else clause",
        "A global variable declaration"
      ],
      "answer": 1,
      "explanation": "The loop condition must eventually become False or hit a break to terminate."
    },
    {
      "id": "py-m3-vb-q4",
      "concept": "break & continue",
      "difficulty": "Easy",
      "question": "Can `break` be used outside of loops (e.g. inside a plain if statement)?",
      "options": [
        "Yes, it exits the if statement",
        "No, it raises a SyntaxError: \"break\" outside loop",
        "Yes, it exits the function",
        "Only in Python 3.12+"
      ],
      "answer": 1,
      "explanation": "`break` is syntactically illegal outside of `for` and `while` loop blocks."
    },
    {
      "id": "py-m3-vb-q9",
      "concept": "while Loops",
      "difficulty": "Intermediate",
      "question": "What does `while True:` combined with an internal conditional `break` emulate?",
      "options": [
        "A do-while loop structure",
        "A recursive generator",
        "A threaded worker",
        "A stack overflow"
      ],
      "answer": 0,
      "explanation": "`while True:` with a break at the bottom is the standard Python pattern to emulate a do-while loop."
    },
    {
      "id": "py-m3-vb-q10",
      "concept": "for Loops & range()",
      "difficulty": "Intermediate",
      "question": "What happens when `zip([1, 2], [\"a\", \"b\", \"c\"])` is iterated?",
      "options": [
        "Raises a ValueError due to length mismatch",
        "Stops at the end of the shortest sequence, yielding (1, \"a\") and (2, \"b\")",
        "Fills missing entries with None",
        "Cycles the shorter sequence"
      ],
      "answer": 1,
      "explanation": "Default `zip()` terminates as soon as the shortest input iterable is exhausted."
    },
    {
      "id": "py-m3-vb-q11",
      "concept": "Nested Loops",
      "difficulty": "Intermediate",
      "question": "What is the Cartesian product of `[1, 2]` and `[\"X\", \"Y\"]` generated by nested loops?",
      "options": [
        "[(1, \"X\"), (1, \"Y\"), (2, \"X\"), (2, \"Y\")]",
        "[(1, \"X\"), (2, \"Y\")]",
        "[1, 2, \"X\", \"Y\"]",
        "[(1, 2), (\"X\", \"Y\")]"
      ],
      "answer": 0,
      "explanation": "Nested loops pair every element of the first list with every element of the second list."
    },
    {
      "id": "py-m3-vb-q16",
      "concept": "Nested Loops",
      "difficulty": "Difficult",
      "question": "What is the time complexity of the Floyd-Warshall algorithm which uses three nested loops over V vertices?",
      "options": [
        "O(V^2)",
        "O(V^3)",
        "O(V log V)",
        "O(2^V)"
      ],
      "answer": 1,
      "explanation": "Three nested loops each iterating V times yields O(V^3) time complexity."
    },
    {
      "id": "py-m3-vb-q17",
      "concept": "break & continue",
      "difficulty": "Difficult",
      "question": "What is the output of `for i in range(2): try: continue finally: print(i)`?",
      "options": [
        "Nothing",
        "0 then 1",
        "0 only",
        "SyntaxError"
      ],
      "answer": 1,
      "explanation": "The `finally` block is guaranteed to execute before the `continue` statement branches to the next iteration, printing 0 and 1."
    },
    {
      "id": "py-m3-vb-q18",
      "concept": "if-elif-else Conditions",
      "difficulty": "Difficult",
      "question": "In Python 3.10+ pattern matching, what does the wildcard `_` represent in `case _:`?",
      "options": [
        "Private variable",
        "Default catch-all pattern matching anything",
        "Syntax comment",
        "Unused integer"
      ],
      "answer": 1,
      "explanation": "`case _:` acts as the default wildcard pattern matching any expression."
    }
  ],
  "coding": [
    {
      "id": "py-m3-vb-c1",
      "concept": "if-elif-else Conditions",
      "difficulty": "Easy",
      "title": "Customer Loyalty Tier Classifier",
      "scenario": "Classify shopper annual spend: >= $1000 \"Platinum\", >= $500 \"Gold\", >= $100 \"Silver\", else \"Bronze\".",
      "functionName": "classify_loyalty_tier",
      "starterCode": "def classify_loyalty_tier(annual_spend: float) -> str:\n    # Return tier string\n    pass\n",
      "visibleTests": [
        {
          "input": "(1200.0,)",
          "expected": "\"Platinum\"",
          "description": "Top tier"
        },
        {
          "input": "(750.0,)",
          "expected": "\"Gold\"",
          "description": "Gold tier"
        },
        {
          "input": "(50.0,)",
          "expected": "\"Bronze\"",
          "description": "Bronze baseline"
        }
      ],
      "hiddenTests": [
        {
          "input": "(1000.0,)",
          "expected": "\"Platinum\"",
          "description": "Exact 1000 boundary"
        },
        {
          "input": "(500.0,)",
          "expected": "\"Gold\"",
          "description": "Exact 500 boundary"
        },
        {
          "input": "(100.0,)",
          "expected": "\"Silver\"",
          "description": "Exact 100 boundary"
        }
      ],
      "referenceSolution": "def classify_loyalty_tier(annual_spend: float) -> str:\n    if annual_spend >= 1000.0:\n        return \"Platinum\"\n    elif annual_spend >= 500.0:\n        return \"Gold\"\n    elif annual_spend >= 100.0:\n        return \"Silver\"\n    return \"Bronze\""
    },
    {
      "id": "py-m3-vb-c2",
      "concept": "for Loops & range()",
      "difficulty": "Easy",
      "title": "Even Minute Alert Scheduler",
      "scenario": "Generate all even minute intervals from 0 up to max_minutes (inclusive) for periodic sensor polling.",
      "functionName": "generate_polling_intervals",
      "starterCode": "def generate_polling_intervals(max_minutes: int) -> list:\n    # Return list of even integers from 0 to max_minutes inclusive\n    pass\n",
      "visibleTests": [
        {
          "input": "(6,)",
          "expected": "[0, 2, 4, 6]",
          "description": "Even endpoint included"
        },
        {
          "input": "(7,)",
          "expected": "[0, 2, 4, 6]",
          "description": "Odd endpoint excluded"
        },
        {
          "input": "(0,)",
          "expected": "[0]",
          "description": "Zero baseline"
        }
      ],
      "hiddenTests": [
        {
          "input": "(1,)",
          "expected": "[0]",
          "description": "Only zero"
        },
        {
          "input": "(10,)",
          "expected": "[0, 2, 4, 6, 8, 10]",
          "description": "Up to 10"
        },
        {
          "input": "(14,)",
          "expected": "[0, 2, 4, 6, 8, 10, 12, 14]",
          "description": "Up to 14"
        }
      ],
      "referenceSolution": "def generate_polling_intervals(max_minutes: int) -> list:\n    return list(range(0, max_minutes + 1, 2))"
    },
    {
      "id": "py-m3-vb-c3",
      "concept": "while Loops",
      "difficulty": "Intermediate",
      "title": "Exponential Backoff Retry Calculator",
      "scenario": "Simulate API retry delays: base delay 1.0s, doubles each failed attempt, capped at max_delay.",
      "functionName": "calculate_total_retry_wait",
      "starterCode": "def calculate_total_retry_wait(attempts: int, base_delay: float, max_delay: float) -> float:\n    # Return total cumulative seconds waited over N failed attempts rounded to 2 decimals\n    pass\n",
      "visibleTests": [
        {
          "input": "(3, 1.0, 10.0)",
          "expected": "7.0",
          "description": "Delays: 1 + 2 + 4 = 7.0"
        },
        {
          "input": "(1, 1.0, 10.0)",
          "expected": "1.0",
          "description": "Single attempt"
        },
        {
          "input": "(4, 2.0, 8.0)",
          "expected": "22.0",
          "description": "Delays: 2 + 4 + 8 + 8(capped) = 22.0"
        }
      ],
      "hiddenTests": [
        {
          "input": "(0, 1.0, 10.0)",
          "expected": "0.0",
          "description": "Zero attempts"
        },
        {
          "input": "(5, 0.5, 2.0)",
          "expected": "7.5",
          "description": "Delays: 0.5 + 1.0 + 2.0 + 2.0 + 2.0 = 7.5"
        },
        {
          "input": "(2, 5.0, 6.0)",
          "expected": "11.0",
          "description": "Delays: 5.0 + 6.0(capped) = 11.0"
        }
      ],
      "referenceSolution": "def calculate_total_retry_wait(attempts: int, base_delay: float, max_delay: float) -> float:\n    total = 0.0\n    current = base_delay\n    i = 0\n    while i < attempts:\n        total += min(current, max_delay)\n        current *= 2.0\n        i += 1\n    return round(total, 2)"
    },
    {
      "id": "py-m3-vb-c4",
      "concept": "Nested Loops",
      "difficulty": "Intermediate",
      "title": "Classroom Seating Pair Generator",
      "scenario": "Given a list of student names, generate all unique pairwise peer combinations (no self-pairing, order invariant).",
      "functionName": "generate_peer_pairs",
      "starterCode": "def generate_peer_pairs(students: list) -> list:\n    # Return list of tuples: (studentA, studentB) where A appears before B in input\n    pass\n",
      "visibleTests": [
        {
          "input": "([\"Ann\", \"Bob\", \"Cal\"])",
          "expected": "[(\"Ann\", \"Bob\"), (\"Ann\", \"Cal\"), (\"Bob\", \"Cal\")]",
          "description": "3 students yield 3 pairs"
        },
        {
          "input": "([\"A\", \"B\"])",
          "expected": "[(\"A\", \"B\")]",
          "description": "Single pair"
        },
        {
          "input": "([\"Solo\"])",
          "expected": "[]",
          "description": "No pairs possible"
        }
      ],
      "hiddenTests": [
        {
          "input": "([])",
          "expected": "[]",
          "description": "Empty cohort"
        },
        {
          "input": "([\"W\", \"X\", \"Y\", \"Z\"])",
          "expected": "[(\"W\", \"X\"), (\"W\", \"Y\"), (\"W\", \"Z\"), (\"X\", \"Y\"), (\"X\", \"Z\"), (\"Y\", \"Z\")]",
          "description": "4 students 6 pairs"
        },
        {
          "input": "([\"P1\", \"P2\", \"P3\"])",
          "expected": "[(\"P1\", \"P2\"), (\"P1\", \"P3\"), (\"P2\", \"P3\")]",
          "description": "Standard 3 pairs"
        }
      ],
      "referenceSolution": "def generate_peer_pairs(students: list) -> list:\n    pairs = []\n    n = len(students)\n    for i in range(n):\n        for j in range(i + 1, n):\n            pairs.append((students[i], students[j]))\n    return pairs"
    },
    {
      "id": "py-m3-vb-c5",
      "concept": "break & continue",
      "difficulty": "Difficult",
      "title": "Longest Contiguous Subarray with Sum Constraint",
      "scenario": "Find the maximum length of a contiguous subarray whose sum does not exceed max_sum using a two-pointer sliding window.",
      "functionName": "max_subarray_length_under_sum",
      "starterCode": "def max_subarray_length_under_sum(nums: list, max_sum: int) -> int:\n    # Return maximum window length where sum(nums[left:right+1]) <= max_sum (all nums positive)\n    pass\n",
      "visibleTests": [
        {
          "input": "([1, 2, 3, 4, 5], 9)",
          "expected": "3",
          "description": "Subarray [2, 3, 4] sum=9 length=3"
        },
        {
          "input": "([5, 5, 5], 4)",
          "expected": "0",
          "description": "No single element <= 4"
        },
        {
          "input": "([1, 1, 1, 1], 10)",
          "expected": "4",
          "description": "Entire array fits"
        }
      ],
      "hiddenTests": [
        {
          "input": "([], 5)",
          "expected": "0",
          "description": "Empty array"
        },
        {
          "input": "([8, 2, 4, 1, 1, 1], 5)",
          "expected": "3",
          "description": "Tail [1, 1, 1] length 3"
        },
        {
          "input": "([10], 10)",
          "expected": "1",
          "description": "Single matching element"
        }
      ],
      "referenceSolution": "def max_subarray_length_under_sum(nums: list, max_sum: int) -> int:\n    left = 0\n    current_sum = 0\n    max_len = 0\n    for right in range(len(nums)):\n        current_sum += nums[right]\n        while current_sum > max_sum and left <= right:\n            current_sum -= nums[left]\n            left += 1\n        if current_sum <= max_sum:\n            max_len = max(max_len, right - left + 1)\n    return max_len"
    }
  ]
};
