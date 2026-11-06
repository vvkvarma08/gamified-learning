import type { ModuleQuizVariant } from '../types';

export const pythonM9VariantA: ModuleQuizVariant = {
  "variant": "A",
  "mcq": [
    {
      "id": "py-m9-va-q1",
      "concept": "Generators & yield",
      "difficulty": "Easy",
      "question": "Which keyword transforms a regular Python function into a generator function?",
      "options": [
        "generate",
        "yield",
        "emit",
        "produce"
      ],
      "answer": 1,
      "explanation": "The presence of the `yield` keyword turns a function into a generator function."
    },
    {
      "id": "py-m9-va-q2",
      "concept": "Iterators & Iterables",
      "difficulty": "Easy",
      "question": "Which built-in function retrieves the next item from an iterator in Python?",
      "options": [
        "advance()",
        "step()",
        "next()",
        "pop()"
      ],
      "answer": 2,
      "explanation": "`next(iterator, default)` advances and yields the next item from an iterator."
    },
    {
      "id": "py-m9-va-q3",
      "concept": "Decorators & Wrappers",
      "difficulty": "Easy",
      "question": "What symbol prefixes a decorator function above a definition, such as `@my_decorator`?",
      "options": [
        "$",
        "#",
        "@",
        "&"
      ],
      "answer": 2,
      "explanation": "Decorators use the `@decorator_name` syntax placed directly above a function or class definition."
    },
    {
      "id": "py-m9-va-q7",
      "concept": "Advanced Functional Tools",
      "difficulty": "Easy",
      "question": "Which standard library module provides tools for working with iterators (e.g. `count`, `cycle`, `chain`)?",
      "options": [
        "functools",
        "itertools",
        "operator",
        "collections"
      ],
      "answer": 1,
      "explanation": "The `itertools` module provides memory-efficient looping primitives."
    },
    {
      "id": "py-m9-va-q9",
      "concept": "Decorators & Wrappers",
      "difficulty": "Intermediate",
      "question": "Why is `@functools.wraps(func)` commonly used inside custom decorators?",
      "options": [
        "To preserve the original function metadata such as `__name__` and `__doc__` on the wrapper",
        "To speed up execution by 50%",
        "To disallow recursion",
        "To enforce type checking"
      ],
      "answer": 0,
      "explanation": "`@wraps` copies over original function identity attributes (`__name__`, `__doc__`, `__module__`)."
    },
    {
      "id": "py-m9-va-q10",
      "concept": "Generators & yield",
      "difficulty": "Intermediate",
      "question": "What does `yield from iterable` do inside a generator function (PEP 380)?",
      "options": [
        "Delegates sub-generation directly to the target iterable/generator, transparently forwarding values and returns",
        "Converts the generator to a list",
        "Terminates the generator",
        "Raises StopIteration"
      ],
      "answer": 0,
      "explanation": "`yield from` establishes a bidirectional communication channel delegating generation to a sub-generator."
    },
    {
      "id": "py-m9-va-q11",
      "concept": "Iterators & Iterables",
      "difficulty": "Intermediate",
      "question": "What two methods define the complete Python Iterator Protocol on a class?",
      "options": [
        "__iter__() and __next__()",
        "__start__() and __step__()",
        "__enter__() and __exit__()",
        "__get__() and __set__()"
      ],
      "answer": 0,
      "explanation": "An iterator must implement `__iter__(self)` (returning self) and `__next__(self)` (returning next item or raising StopIteration)."
    },
    {
      "id": "py-m9-va-q16",
      "concept": "Generators & yield",
      "difficulty": "Difficult",
      "question": "How does Python handle a `return \"finished\"` statement inside a generator function in Python 3.3+?",
      "options": [
        "It sets the `value` attribute on the raised `StopIteration(\"finished\")` exception",
        "SyntaxError",
        "It yields the return value",
        "It deletes the generator"
      ],
      "answer": 0,
      "explanation": "A generator return statement terminates the generator and attaches its return value to `StopIteration.value`."
    },
    {
      "id": "py-m9-va-q17",
      "concept": "Decorators & Wrappers",
      "difficulty": "Difficult",
      "question": "In what order are stacked decorators evaluated: `@dec_a` followed by `@dec_b` above `def f():`?",
      "options": [
        "`dec_a(dec_b(f))` (bottom-up / inside-out)",
        "`dec_b(dec_a(f))` (top-down)",
        "Simultaneously in parallel threads",
        "Random order"
      ],
      "answer": 0,
      "explanation": "Stacked decorators evaluate bottom-up: `@dec_a` wraps the result of `@dec_b(f)`."
    },
    {
      "id": "py-m9-va-q18",
      "concept": "Closures & Scope",
      "difficulty": "Difficult",
      "question": "What is a cell object in Python CPython implementation (`__closure__[0]`)?",
      "options": [
        "A wrapper object allowing multiple scopes to share a mutable reference to the same lexical variable",
        "A spreadsheet table",
        "A CPU register alias",
        "A memory garbage collector pool"
      ],
      "answer": 0,
      "explanation": "Cell objects in CPython manage shared references to free variables closed over by nested functions."
    }
  ],
  "coding": [
    {
      "id": "py-m9-va-c1",
      "concept": "Generators & yield",
      "difficulty": "Easy",
      "title": "Batch Chunk Generator",
      "scenario": "Implement a generator function that yields successive chunks of a list with size n.",
      "functionName": "chunk_list_generator",
      "starterCode": "def chunk_list_generator(items: list, chunk_size: int) -> list:\n    # Return list of chunk lists of size chunk_size\n    pass\n",
      "visibleTests": [
        {
          "input": "([1, 2, 3, 4, 5], 2)",
          "expected": "[[1, 2], [3, 4], [5]]",
          "description": "Odd elements trailing chunk"
        },
        {
          "input": "([10, 20, 30], 3)",
          "expected": "[[10, 20, 30]]",
          "description": "Exact single chunk"
        },
        {
          "input": "([], 2)",
          "expected": "[]",
          "description": "Empty list"
        }
      ],
      "hiddenTests": [
        {
          "input": "([1, 2, 3, 4], 1)",
          "expected": "[[1], [2], [3], [4]]",
          "description": "Single element chunks"
        },
        {
          "input": "([1, 2], 5)",
          "expected": "[[1, 2]]",
          "description": "Chunk size exceeds length"
        },
        {
          "input": "([1, 2, 3, 4, 5, 6], 2)",
          "expected": "[[1, 2], [3, 4], [5, 6]]",
          "description": "Three even chunks"
        }
      ],
      "referenceSolution": "def chunk_list_generator(items: list, chunk_size: int) -> list:\n    if chunk_size <= 0:\n        return []\n    return [items[i:i + chunk_size] for i in range(0, len(items), chunk_size)]"
    },
    {
      "id": "py-m9-va-c2",
      "concept": "Advanced Functional Tools",
      "difficulty": "Easy",
      "title": "Cumulative Total Multiplier with Reduce",
      "scenario": "Compute the product of all non-zero numbers in a list, returning 1 for empty list.",
      "functionName": "multiply_all_nonzero",
      "starterCode": "def multiply_all_nonzero(numbers: list) -> int:\n    # Filter out 0s, return product of remaining numbers or 1 if empty\n    pass\n",
      "visibleTests": [
        {
          "input": "([2, 3, 4])",
          "expected": "24",
          "description": "2 * 3 * 4 = 24"
        },
        {
          "input": "([5, 0, 2, 0])",
          "expected": "10",
          "description": "Zeros filtered out"
        },
        {
          "input": "([])",
          "expected": "1",
          "description": "Empty list returns 1"
        }
      ],
      "hiddenTests": [
        {
          "input": "([0, 0, 0])",
          "expected": "1",
          "description": "All zeros filtered"
        },
        {
          "input": "([-2, 3, -1])",
          "expected": "6",
          "description": "Negative numbers"
        },
        {
          "input": "([100])",
          "expected": "100",
          "description": "Single number"
        }
      ],
      "referenceSolution": "def multiply_all_nonzero(numbers: list) -> int:\n    filtered = [n for n in numbers if n != 0]\n    if not filtered:\n        return 1\n    prod = 1\n    for n in filtered:\n        prod *= n\n    return prod"
    },
    {
      "id": "py-m9-va-c3",
      "concept": "Decorators & Wrappers",
      "difficulty": "Intermediate",
      "title": "Call Counter and Execution Tracker",
      "scenario": "Simulate a decorator that counts how many times a function is called, returning the total count along with result.",
      "functionName": "count_invocations_simulation",
      "starterCode": "def count_invocations_simulation(call_inputs: list) -> dict:\n    # For each integer x in call_inputs, compute x * 2. Return {\"results\": list_of_outputs, \"total_calls\": len(call_inputs)}\n    pass\n",
      "visibleTests": [
        {
          "input": "([1, 2, 3])",
          "expected": "{\"results\": [2, 4, 6], \"total_calls\": 3}",
          "description": "Three calls tracked"
        },
        {
          "input": "([])",
          "expected": "{\"results\": [], \"total_calls\": 0}",
          "description": "Zero calls"
        },
        {
          "input": "([10])",
          "expected": "{\"results\": [20], \"total_calls\": 1}",
          "description": "Single call"
        }
      ],
      "hiddenTests": [
        {
          "input": "([0, 0])",
          "expected": "{\"results\": [0, 0], \"total_calls\": 2}",
          "description": "Zero inputs"
        },
        {
          "input": "([-5, 5])",
          "expected": "{\"results\": [-10, 10], \"total_calls\": 2}",
          "description": "Negative inputs"
        },
        {
          "input": "([1, 1, 1, 1])",
          "expected": "{\"results\": [2, 2, 2, 2], \"total_calls\": 4}",
          "description": "Four calls"
        }
      ],
      "referenceSolution": "def count_invocations_simulation(call_inputs: list) -> dict:\n    return {\n        \"results\": [x * 2 for x in call_inputs],\n        \"total_calls\": len(call_inputs)\n    }"
    },
    {
      "id": "py-m9-va-c4",
      "concept": "Generators & yield",
      "difficulty": "Intermediate",
      "title": "Fibonacci Stream Generator Filter",
      "scenario": "Generate the first N Fibonacci numbers (starting 0, 1, 1, 2, 3...) that satisfy a condition (e.g. only even).",
      "functionName": "get_even_fibonacci",
      "starterCode": "def get_even_fibonacci(count: int) -> list:\n    # Return list of the first count even Fibonacci numbers\n    pass\n",
      "visibleTests": [
        {
          "input": "(3,)",
          "expected": "[0, 2, 8]",
          "description": "First 3 even Fibs: 0, 2, 8"
        },
        {
          "input": "(1,)",
          "expected": "[0]",
          "description": "First even Fib"
        },
        {
          "input": "(0,)",
          "expected": "[]",
          "description": "Zero count"
        }
      ],
      "hiddenTests": [
        {
          "input": "(4,)",
          "expected": "[0, 2, 8, 34]",
          "description": "First 4 even Fibs"
        },
        {
          "input": "(5,)",
          "expected": "[0, 2, 8, 34, 144]",
          "description": "First 5 even Fibs"
        },
        {
          "input": "(2,)",
          "expected": "[0, 2]",
          "description": "First 2 even Fibs"
        }
      ],
      "referenceSolution": "def get_even_fibonacci(count: int) -> list:\n    if count <= 0:\n        return []\n    evens = []\n    a, b = 0, 1\n    while len(evens) < count:\n        if a % 2 == 0:\n            evens.append(a)\n        a, b = b, a + b\n    return evens"
    },
    {
      "id": "py-m9-va-c5",
      "concept": "Advanced Functional Tools",
      "difficulty": "Difficult",
      "title": "Pipeline Stream Composition Engine",
      "scenario": "Compose a list of single-argument transformer functions into an end-to-end processing pipeline `f(g(h(x)))`.",
      "functionName": "compose_pipeline",
      "starterCode": "def compose_pipeline(functions_spec: list, initial_value: float) -> float:\n    # functions_spec is list of (\"ADD\", val), (\"MUL\", val), or (\"SUB\", val). Apply in order and return rounded to 2 decimals.\n    pass\n",
      "visibleTests": [
        {
          "input": "([(\"ADD\", 10.0), (\"MUL\", 2.0), (\"SUB\", 5.0)], 5.0)",
          "expected": "25.0",
          "description": "(5 + 10) * 2 - 5 = 25"
        },
        {
          "input": "([], 42.0)",
          "expected": "42.0",
          "description": "Identity on empty functions"
        },
        {
          "input": "([(\"MUL\", 0.0)], 100.0)",
          "expected": "0.0",
          "description": "Multiply by zero"
        }
      ],
      "hiddenTests": [
        {
          "input": "([(\"SUB\", 10.0), (\"MUL\", -1.0)], 5.0)",
          "expected": "5.0",
          "description": "(5 - 10) * -1 = 5"
        },
        {
          "input": "([(\"ADD\", 1.25), (\"ADD\", 2.5)], 0.0)",
          "expected": "3.75",
          "description": "Decimal accumulation"
        },
        {
          "input": "([(\"MUL\", 3.0), (\"ADD\", 10.0), (\"MUL\", 2.0)], 2.0)",
          "expected": "32.0",
          "description": "Multi-stage arithmetic"
        }
      ],
      "referenceSolution": "def compose_pipeline(functions_spec: list, initial_value: float) -> float:\n    val = initial_value\n    for op, arg in functions_spec:\n        if op == \"ADD\":\n            val += arg\n        elif op == \"MUL\":\n            val *= arg\n        elif op == \"SUB\":\n            val -= arg\n    return round(val, 2)"
    }
  ]
};

export const pythonM9VariantB: ModuleQuizVariant = {
  "variant": "B",
  "mcq": [
    {
      "id": "py-m9-vb-q1",
      "concept": "Generators & yield",
      "difficulty": "Easy",
      "question": "What type of object does calling a generator function return?",
      "options": [
        "A generator object",
        "A list",
        "A tuple",
        "None"
      ],
      "answer": 0,
      "explanation": "Invoking a generator function creates and returns a generator iterator object without executing the body until `next()` is called."
    },
    {
      "id": "py-m9-vb-q2",
      "concept": "Decorators & Wrappers",
      "difficulty": "Easy",
      "question": "Which built-in decorator caches results of function calls based on input arguments?",
      "options": [
        "@lru_cache",
        "@static",
        "@memo",
        "@store"
      ],
      "answer": 0,
      "explanation": "`@functools.lru_cache` provides LRU memoization caching in the standard library."
    },
    {
      "id": "py-m9-vb-q3",
      "concept": "Iterators & Iterables",
      "difficulty": "Easy",
      "question": "Which built-in function converts an iterable into an iterator?",
      "options": [
        "iter()",
        "make_iter()",
        "to_iter()",
        "iterator()"
      ],
      "answer": 0,
      "explanation": "`iter(iterable)` returns an iterator object over the elements."
    },
    {
      "id": "py-m9-vb-q4",
      "concept": "Advanced Functional Tools",
      "difficulty": "Easy",
      "question": "What function in `itertools` creates an infinite arithmetic progression counter?",
      "options": [
        "itertools.count(start, step)",
        "itertools.range()",
        "itertools.infinite()",
        "itertools.step()"
      ],
      "answer": 0,
      "explanation": "`itertools.count(start, step)` produces an infinite iterator counting upwards."
    },
    {
      "id": "py-m9-vb-q9",
      "concept": "Advanced Functional Tools",
      "difficulty": "Intermediate",
      "question": "What does `itertools.groupby(iterable, key=None)` require to group consecutive elements accurately?",
      "options": [
        "The input iterable must be pre-sorted by the same key function",
        "The iterable must be a dictionary",
        "Elements must be unique",
        "It works only on integers"
      ],
      "answer": 0,
      "explanation": "`itertools.groupby` only groups consecutive matching elements; inputs must be sorted by key first."
    },
    {
      "id": "py-m9-vb-q10",
      "concept": "Generators & yield",
      "difficulty": "Intermediate",
      "question": "What does `generator.close()` do to an active generator?",
      "options": [
        "Raises a `GeneratorExit` exception at the point of the suspended yield statement",
        "Deletes the generator file",
        "Forces the generator to return 0",
        "Resets the generator to the beginning"
      ],
      "answer": 0,
      "explanation": "`gen.close()` raises `GeneratorExit` inside the generator to trigger cleanup blocks."
    },
    {
      "id": "py-m9-vb-q11",
      "concept": "Decorators & Wrappers",
      "difficulty": "Intermediate",
      "question": "How do you inspect the original unwrapped function when `@functools.wraps` was used?",
      "options": [
        "func.__wrapped__",
        "func.__original__",
        "func.__source__",
        "func.__base__"
      ],
      "answer": 0,
      "explanation": "`@wraps` sets the `__wrapped__` attribute to refer back to the original unwrapped target."
    },
    {
      "id": "py-m9-vb-q16",
      "concept": "Generators & yield",
      "difficulty": "Difficult",
      "question": "What method allows an exception to be injected into a suspended generator at its yield point?",
      "options": [
        "generator.throw(exc_type, exc_val, exc_tb)",
        "generator.raise_into()",
        "generator.inject()",
        "generator.fail()"
      ],
      "answer": 0,
      "explanation": "`gen.throw()` raises an exception at the point of the suspended yield expression."
    },
    {
      "id": "py-m9-vb-q17",
      "concept": "Advanced Functional Tools",
      "difficulty": "Difficult",
      "question": "What does `itertools.permutations([1, 2, 3], 2)` produce compared to `combinations`?",
      "options": [
        "All ordered pairs where order matters (6 items); combinations produces unordered subsets where order does not matter (3 items)",
        "They produce identical results",
        "Permutations allows duplicates of the same element",
        "Combinations includes empty sets"
      ],
      "answer": 0,
      "explanation": "Permutations takes order into account: `(1, 2)` and `(2, 1)` are distinct."
    },
    {
      "id": "py-m9-vb-q18",
      "concept": "Decorators & Wrappers",
      "difficulty": "Difficult",
      "question": "How do you create a decorator that can be used both with and without arguments: `@dec` and `@dec(option=True)`?",
      "options": [
        "Inspect if the first argument is callable: if so, decorate directly; otherwise, return a decorator closure",
        "It is impossible in Python",
        "Use sys.flags",
        "Define two classes with the same name"
      ],
      "answer": 0,
      "explanation": "Checking whether the first argument is a function determines whether arguments were provided."
    }
  ],
  "coding": [
    {
      "id": "py-m9-vb-c1",
      "concept": "Generators & yield",
      "difficulty": "Easy",
      "title": "Infinite Counter Stepper Generator",
      "scenario": "Create a generator yielding values starting from start, incrementing by step, up to max_val (inclusive).",
      "functionName": "stepper_series",
      "starterCode": "def stepper_series(start: int, step: int, max_val: int) -> list:\n    # Return list of values from start stepping by step while val <= max_val\n    pass\n",
      "visibleTests": [
        {
          "input": "(0, 5, 20)",
          "expected": "[0, 5, 10, 15, 20]",
          "description": "Step by 5"
        },
        {
          "input": "(1, 2, 7)",
          "expected": "[1, 3, 5, 7]",
          "description": "Odd sequence"
        },
        {
          "input": "(10, 2, 5)",
          "expected": "[]",
          "description": "Start exceeds max_val"
        }
      ],
      "hiddenTests": [
        {
          "input": "(0, 10, 0)",
          "expected": "[0]",
          "description": "Exact single match"
        },
        {
          "input": "(100, 50, 250)",
          "expected": "[100, 150, 200, 250]",
          "description": "Large step"
        },
        {
          "input": "(-10, 5, 5)",
          "expected": "[-10, -5, 0, 5]",
          "description": "Crossing zero"
        }
      ],
      "referenceSolution": "def stepper_series(start: int, step: int, max_val: int) -> list:\n    res = []\n    curr = start\n    while curr <= max_val:\n        res.append(curr)\n        curr += step\n    return res"
    },
    {
      "id": "py-m9-vb-c2",
      "concept": "Advanced Functional Tools",
      "difficulty": "Easy",
      "title": "List Dedup With Order Preservation",
      "scenario": "Deduplicate items from a list while strictly maintaining their first appearance order.",
      "functionName": "deduplicate_keep_order",
      "starterCode": "def deduplicate_keep_order(items: list) -> list:\n    # Return deduplicated list in original order of first occurrence\n    pass\n",
      "visibleTests": [
        {
          "input": "([1, 2, 2, 3, 1, 4])",
          "expected": "[1, 2, 3, 4]",
          "description": "Duplicates filtered"
        },
        {
          "input": "([\"a\", \"b\", \"a\", \"c\"])",
          "expected": "[\"a\", \"b\", \"c\"]",
          "description": "String duplicates"
        },
        {
          "input": "([])",
          "expected": "[]",
          "description": "Empty list"
        }
      ],
      "hiddenTests": [
        {
          "input": "([1, 1, 1])",
          "expected": "[1]",
          "description": "All identical"
        },
        {
          "input": "([5, 4, 3, 2, 1])",
          "expected": "[5, 4, 3, 2, 1]",
          "description": "Already unique"
        },
        {
          "input": "([10, -10, 10, -10])",
          "expected": "[10, -10]",
          "description": "Alternating duplicates"
        }
      ],
      "referenceSolution": "def deduplicate_keep_order(items: list) -> list:\n    seen = set()\n    res = []\n    for x in items:\n        if x not in seen:\n            seen.add(x)\n            res.append(x)\n    return res"
    },
    {
      "id": "py-m9-vb-c3",
      "concept": "Iterators & Iterables",
      "difficulty": "Intermediate",
      "title": "Interleaved Stream Multiplexer",
      "scenario": "Given two lists of equal or unequal length, interleave their elements alternately into a single merged list.",
      "functionName": "interleave_two_streams",
      "starterCode": "def interleave_two_streams(list_a: list, list_b: list) -> list:\n    # Return list alternating: a0, b0, a1, b1... appending remaining elements from longer list\n    pass\n",
      "visibleTests": [
        {
          "input": "([1, 2, 3], [\"A\", \"B\", \"C\"])",
          "expected": "[1, \"A\", 2, \"B\", 3, \"C\"]",
          "description": "Equal length interleave"
        },
        {
          "input": "([1, 2], [\"A\", \"B\", \"C\", \"D\"])",
          "expected": "[1, \"A\", 2, \"B\", \"C\", \"D\"]",
          "description": "B longer than A"
        },
        {
          "input": "([10, 20], [])",
          "expected": "[10, 20]",
          "description": "B empty"
        }
      ],
      "hiddenTests": [
        {
          "input": "([], [99])",
          "expected": "[99]",
          "description": "A empty"
        },
        {
          "input": "([], [])",
          "expected": "[]",
          "description": "Both empty"
        },
        {
          "input": "([1, 2, 3, 4], [\"Z\"])",
          "expected": "[1, \"Z\", 2, 3, 4]",
          "description": "A longer than B"
        }
      ],
      "referenceSolution": "def interleave_two_streams(list_a: list, list_b: list) -> list:\n    res = []\n    len_a = len(list_a)\n    len_b = len(list_b)\n    max_len = max(len_a, len_b)\n    for i in range(max_len):\n        if i < len_a:\n            res.append(list_a[i])\n        if i < len_b:\n            res.append(list_b[i])\n    return res"
    },
    {
      "id": "py-m9-vb-c4",
      "concept": "Closures & Scope",
      "difficulty": "Intermediate",
      "title": "Running Exponential Moving Average (EMA)",
      "scenario": "Simulate a moving average calculator with alpha weight: new_ema = alpha * val + (1 - alpha) * prev_ema.",
      "functionName": "calculate_ema_series",
      "starterCode": "def calculate_ema_series(values: list, alpha: float) -> list:\n    # First EMA is values[0]. Return list of EMA values rounded to 2 decimal places.\n    pass\n",
      "visibleTests": [
        {
          "input": "([10.0, 20.0, 30.0], 0.5)",
          "expected": "[10.0, 15.0, 22.5]",
          "description": "Alpha 0.5 series"
        },
        {
          "input": "([100.0], 0.2)",
          "expected": "[100.0]",
          "description": "Single element"
        },
        {
          "input": "([], 0.5)",
          "expected": "[]",
          "description": "Empty values"
        }
      ],
      "hiddenTests": [
        {
          "input": "([50.0, 50.0, 50.0], 0.8)",
          "expected": "[50.0, 50.0, 50.0]",
          "description": "Constant series"
        },
        {
          "input": "([0.0, 10.0], 1.0)",
          "expected": "[0.0, 10.0]",
          "description": "Alpha 1.0 memoryless"
        },
        {
          "input": "([10.0, 20.0, 10.0], 0.1)",
          "expected": "[10.0, 11.0, 10.9]",
          "description": "Low alpha smoothing"
        }
      ],
      "referenceSolution": "def calculate_ema_series(values: list, alpha: float) -> list:\n    if not values:\n        return []\n    res = [round(values[0], 2)]\n    curr = values[0]\n    for v in values[1:]:\n        curr = alpha * v + (1.0 - alpha) * curr\n        res.append(round(curr, 2))\n    return res"
    },
    {
      "id": "py-m9-vb-c5",
      "concept": "Generators & yield",
      "difficulty": "Difficult",
      "title": "Run-Length Encoding Compression Stream",
      "scenario": "Perform Run-Length Encoding (RLE) on a sequence of characters, outputting list of tuples `(char, count)`.",
      "functionName": "run_length_encode",
      "starterCode": "def run_length_encode(data: str) -> list:\n    # Return list of tuples: (character, count) for contiguous identical characters\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"AAABBBCCDAA\",)",
          "expected": "[(\"A\", 3), (\"B\", 3), (\"C\", 2), (\"D\", 1), (\"A\", 2)]",
          "description": "Standard RLE"
        },
        {
          "input": "(\"A\",)",
          "expected": "[(\"A\", 1)]",
          "description": "Single char"
        },
        {
          "input": "(\"\",)",
          "expected": "[]",
          "description": "Empty string"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"ABCDE\",)",
          "expected": "[(\"A\", 1), (\"B\", 1), (\"C\", 1), (\"D\", 1), (\"E\", 1)]",
          "description": "No consecutive repeats"
        },
        {
          "input": "(\"XXXXX\",)",
          "expected": "[(\"X\", 5)]",
          "description": "All identical"
        },
        {
          "input": "(\"aabb\",)",
          "expected": "[(\"a\", 2), (\"b\", 2)]",
          "description": "Two pairs"
        }
      ],
      "referenceSolution": "def run_length_encode(data: str) -> list:\n    if not data:\n        return []\n    encoded = []\n    curr_char = data[0]\n    curr_count = 1\n    for c in data[1:]:\n        if c == curr_char:\n            curr_count += 1\n        else:\n            encoded.append((curr_char, curr_count))\n            curr_char = c\n            curr_count = 1\n    encoded.append((curr_char, curr_count))\n    return encoded"
    }
  ]
};
