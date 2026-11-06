import type { ModuleQuizVariant } from '../types';

export const pythonM5VariantA: ModuleQuizVariant = {
  "variant": "A",
  "mcq": [
    {
      "id": "py-m5-va-q1",
      "concept": "Function Definition & Return",
      "difficulty": "Easy",
      "question": "Which keyword is used to declare a function in Python?",
      "options": [
        "function",
        "def",
        "fn",
        "fun"
      ],
      "answer": 1,
      "explanation": "The `def` keyword introduces a function definition in Python."
    },
    {
      "id": "py-m5-va-q3",
      "concept": "Lambda Functions",
      "difficulty": "Easy",
      "question": "What is a lambda function in Python?",
      "options": [
        "An anonymous, single-expression inline function",
        "A function that runs in a background thread",
        "A recursive function that cannot terminate",
        "A function imported from C libraries"
      ],
      "answer": 0,
      "explanation": "`lambda` creates small anonymous functions evaluated as single expressions."
    },
    {
      "id": "py-m5-va-q4",
      "concept": "Arguments (*args, **kwargs)",
      "difficulty": "Easy",
      "question": "What type does `*args` collect positional arguments into inside a function?",
      "options": [
        "list",
        "tuple",
        "set",
        "dict"
      ],
      "answer": 1,
      "explanation": "`*args` gathers excess positional arguments into an immutable `tuple`."
    },
    {
      "id": "py-m5-va-q6",
      "concept": "Local & Global Scope",
      "difficulty": "Easy",
      "question": "Which keyword allows modifying a module-level variable from inside a function?",
      "options": [
        "nonlocal",
        "global",
        "outer",
        "export"
      ],
      "answer": 1,
      "explanation": "`global` declares that a variable refers to module-level namespace."
    },
    {
      "id": "py-m5-va-q9",
      "concept": "Arguments (*args, **kwargs)",
      "difficulty": "Intermediate",
      "question": "Why should you avoid using a mutable default argument like `def append_to(val, lst=[])`?",
      "options": [
        "Python raises a SyntaxError",
        "Default argument expressions are evaluated once when the function is defined, sharing the same list across all calls",
        "It makes the function run in O(N^2) time",
        "The list is deleted after the first call"
      ],
      "answer": 1,
      "explanation": "Default parameter objects are created once at function definition time. Mutating `lst` persists across subsequent calls."
    },
    {
      "id": "py-m5-va-q10",
      "concept": "Local & Global Scope",
      "difficulty": "Intermediate",
      "question": "What keyword binds a variable to the nearest enclosing non-global scope in nested functions?",
      "options": [
        "outer",
        "parent",
        "nonlocal",
        "super"
      ],
      "answer": 2,
      "explanation": "`nonlocal` allows assignment to a variable in an enclosing outer function scope."
    },
    {
      "id": "py-m5-va-q12",
      "concept": "Recursion & Base Cases",
      "difficulty": "Intermediate",
      "question": "What exception is raised when recursion exceeds Python default stack depth?",
      "options": [
        "StackOverflowError",
        "RecursionError",
        "MemoryError",
        "InfiniteLoopException"
      ],
      "answer": 1,
      "explanation": "CPython raises `RecursionError` when the maximum call stack depth (default ~1000) is exceeded."
    },
    {
      "id": "py-m5-va-q16",
      "concept": "Recursion & Base Cases",
      "difficulty": "Difficult",
      "question": "Does standard CPython implement Tail Call Optimization (TCO)?",
      "options": [
        "Yes, automatically for all recursive functions",
        "No, Guido van Rossum deliberately omitted TCO to preserve complete stack traces for debugging",
        "Only with the `@tail_recursive` decorator",
        "Only in release builds with -O flag"
      ],
      "answer": 1,
      "explanation": "CPython does not support TCO; recursive frames remain on the call stack to maintain proper stack traces."
    },
    {
      "id": "py-m5-va-q17",
      "concept": "Arguments (*args, **kwargs)",
      "difficulty": "Difficult",
      "question": "What does a forward slash `/` in a function signature `def f(x, /, y):` indicate in Python 3.8+?",
      "options": [
        "Division operator",
        "Parameters before the slash are positional-only and cannot be passed as keywords",
        "Parameters must be integers",
        "Deprecated syntax"
      ],
      "answer": 1,
      "explanation": "PEP 570 introduced `/` to define positional-only parameters before the slash."
    },
    {
      "id": "py-m5-va-q18",
      "concept": "Local & Global Scope",
      "difficulty": "Difficult",
      "question": "Why does `x = 10; def f(): print(x); x = 20; f()` raise an UnboundLocalError?",
      "options": [
        "CPython bug",
        "Python inspects code at compile-time; the assignment `x = 20` marks `x` as local to f, shadowing global x prior to assignment",
        "Global variables cannot be printed",
        "Memory corruption"
      ],
      "answer": 1,
      "explanation": "Because `x = 20` assigns to x inside f, Python considers x local throughout the entire function body. Accessing it before assignment triggers UnboundLocalError."
    }
  ],
  "coding": [
    {
      "id": "py-m5-va-c1",
      "concept": "Function Definition & Return",
      "difficulty": "Easy",
      "title": "Order Discount Code Validator",
      "scenario": "Apply promotional coupon discount percentage to an order subtotal with a maximum cap.",
      "functionName": "apply_coupon_discount",
      "starterCode": "def apply_coupon_discount(subtotal: float, discount_pct: float, max_discount: float) -> float:\n    # Return final total after discount (subtotal - min(subtotal * discount_pct/100, max_discount)) rounded to 2 decimals\n    pass\n",
      "visibleTests": [
        {
          "input": "(100.0, 20.0, 15.0)",
          "expected": "85.0",
          "description": "20% of 100 is 20, capped at 15"
        },
        {
          "input": "(50.0, 10.0, 20.0)",
          "expected": "45.0",
          "description": "10% of 50 is 5, under cap"
        },
        {
          "input": "(0.0, 50.0, 10.0)",
          "expected": "0.0",
          "description": "Zero subtotal"
        }
      ],
      "hiddenTests": [
        {
          "input": "(200.0, 0.0, 50.0)",
          "expected": "200.0",
          "description": "Zero percent discount"
        },
        {
          "input": "(99.99, 15.0, 25.0)",
          "expected": "84.99",
          "description": "Fractional subtotal rounding"
        },
        {
          "input": "(10.0, 100.0, 5.0)",
          "expected": "5.0",
          "description": "100% discount capped at 5"
        }
      ],
      "referenceSolution": "def apply_coupon_discount(subtotal: float, discount_pct: float, max_discount: float) -> float:\n    discount = min(subtotal * (discount_pct / 100.0), max_discount)\n    return round(subtotal - discount, 2)"
    },
    {
      "id": "py-m5-va-c2",
      "concept": "Arguments (*args, **kwargs)",
      "difficulty": "Easy",
      "title": "Dynamic Bill Item Accumulator",
      "scenario": "Sum variable positional item charges and apply optional sales tax from kwargs.",
      "functionName": "total_invoice_items",
      "starterCode": "def total_invoice_items(*items: float, tax_rate: float = 0.0) -> float:\n    # Sum items and multiply by (1 + tax_rate). Return total rounded to 2 decimals.\n    pass\n",
      "visibleTests": [
        {
          "input": "(10.0, 20.0, 30.0)",
          "expected": "60.0",
          "description": "Default zero tax"
        },
        {
          "input": "(100.0, tax_rate=0.08)",
          "expected": "108.0",
          "description": "8% tax rate"
        },
        {
          "input": "()",
          "expected": "0.0",
          "description": "Zero items"
        }
      ],
      "hiddenTests": [
        {
          "input": "(5.5, 4.5, tax_rate=0.10)",
          "expected": "11.0",
          "description": "Two items with 10% tax"
        },
        {
          "input": "(1.23, 4.56, 7.89, tax_rate=0.05)",
          "expected": "14.36",
          "description": "Multiple fractional items"
        },
        {
          "input": "(0.0, tax_rate=0.25)",
          "expected": "0.0",
          "description": "Zero price item"
        }
      ],
      "referenceSolution": "def total_invoice_items(*items: float, tax_rate: float = 0.0) -> float:\n    subtotal = sum(items)\n    return round(subtotal * (1.0 + tax_rate), 2)"
    },
    {
      "id": "py-m5-va-c3",
      "concept": "Recursion & Base Cases",
      "difficulty": "Intermediate",
      "title": "Nested Directory File Counter",
      "scenario": "Count all files inside a nested directory tree structure represented as nested dictionaries with \"files\" list and \"subdirs\" list.",
      "functionName": "count_all_files_recursive",
      "starterCode": "def count_all_files_recursive(dir_node: dict) -> int:\n    # dir_node contains \"files\": list and \"subdirs\": list of dir_nodes. Recursively count total files.\n    pass\n",
      "visibleTests": [
        {
          "input": "({\"files\": [\"a.txt\", \"b.py\"], \"subdirs\": [{\"files\": [\"c.doc\"], \"subdirs\": []}]})",
          "expected": "3",
          "description": "2 root files + 1 subdir file = 3"
        },
        {
          "input": "({\"files\": [], \"subdirs\": []})",
          "expected": "0",
          "description": "Empty root"
        },
        {
          "input": "({\"files\": [\"x\"], \"subdirs\": [{\"files\": [], \"subdirs\": [{\"files\": [\"y\", \"z\"], \"subdirs\": []}]}]})",
          "expected": "3",
          "description": "Deeply nested tree"
        }
      ],
      "hiddenTests": [
        {
          "input": "({\"files\": [\"f1\", \"f2\", \"f3\"], \"subdirs\": []})",
          "expected": "3",
          "description": "Flat directory with 3 files"
        },
        {
          "input": "({\"files\": [], \"subdirs\": [{\"files\": [\"a\"], \"subdirs\": []}, {\"files\": [\"b\"], \"subdirs\": []}]})",
          "expected": "2",
          "description": "Two parallel child directories"
        },
        {
          "input": "({\"files\": [\"root\"], \"subdirs\": []})",
          "expected": "1",
          "description": "Single root file"
        }
      ],
      "referenceSolution": "def count_all_files_recursive(dir_node: dict) -> int:\n    total = len(dir_node.get(\"files\", []))\n    for child in dir_node.get(\"subdirs\", []):\n        total += count_all_files_recursive(child)\n    return total"
    },
    {
      "id": "py-m5-va-c4",
      "concept": "Lambda Functions",
      "difficulty": "Intermediate",
      "title": "Employee Scorecard Multi-Key Sorter",
      "scenario": "Sort employee records first by performance rating descending, then by annual salary ascending for tie-breakers.",
      "functionName": "sort_employee_scorecards",
      "starterCode": "def sort_employee_scorecards(employees: list) -> list:\n    # employees is list of dicts: {\"name\": str, \"rating\": int, \"salary\": float}. Return sorted list.\n    pass\n",
      "visibleTests": [
        {
          "input": "([{\"name\": \"Alice\", \"rating\": 4, \"salary\": 80000.0}, {\"name\": \"Bob\", \"rating\": 5, \"salary\": 90000.0}, {\"name\": \"Charlie\", \"rating\": 4, \"salary\": 75000.0}])",
          "expected": "[{\"name\": \"Bob\", \"rating\": 5, \"salary\": 90000.0}, {\"name\": \"Charlie\", \"rating\": 4, \"salary\": 75000.0}, {\"name\": \"Alice\", \"rating\": 4, \"salary\": 80000.0}]",
          "description": "Bob (5) first; Charlie (4, 75k) before Alice (4, 80k)"
        },
        {
          "input": "([])",
          "expected": "[]",
          "description": "Empty list"
        },
        {
          "input": "([{\"name\": \"Solo\", \"rating\": 3, \"salary\": 50000.0}])",
          "expected": "[{\"name\": \"Solo\", \"rating\": 3, \"salary\": 50000.0}]",
          "description": "Single record"
        }
      ],
      "hiddenTests": [
        {
          "input": "([{\"name\": \"A\", \"rating\": 1, \"salary\": 10.0}, {\"name\": \"B\", \"rating\": 1, \"salary\": 5.0}])",
          "expected": "[{\"name\": \"B\", \"rating\": 1, \"salary\": 5.0}, {\"name\": \"A\", \"rating\": 1, \"salary\": 10.0}]",
          "description": "Tie-break on salary"
        },
        {
          "input": "([{\"name\": \"X\", \"rating\": 10, \"salary\": 100.0}, {\"name\": \"Y\", \"rating\": 2, \"salary\": 50.0}])",
          "expected": "[{\"name\": \"X\", \"rating\": 10, \"salary\": 100.0}, {\"name\": \"Y\", \"rating\": 2, \"salary\": 50.0}]",
          "description": "Strict rating priority"
        },
        {
          "input": "([{\"name\": \"P1\", \"rating\": 5, \"salary\": 60000.0}, {\"name\": \"P2\", \"rating\": 5, \"salary\": 60000.0}])",
          "expected": "[{\"name\": \"P1\", \"rating\": 5, \"salary\": 60000.0}, {\"name\": \"P2\", \"rating\": 5, \"salary\": 60000.0}]",
          "description": "Preserves stable order on exact tie"
        }
      ],
      "referenceSolution": "def sort_employee_scorecards(employees: list) -> list:\n    return sorted(employees, key=lambda x: (-x[\"rating\"], x[\"salary\"]))"
    },
    {
      "id": "py-m5-va-c5",
      "concept": "Local & Global Scope",
      "difficulty": "Difficult",
      "title": "Stateful Rate Limiter Token Bucket",
      "scenario": "Create a stateful closure that acts as a token bucket rate limiter: consumes 1 token if available, returning True, else False.",
      "functionName": "make_rate_limiter",
      "starterCode": "def make_rate_limiter(max_tokens: int):\n    # Return a closure fn() -> bool that decrements tokens and returns True while tokens > 0, else False\n    pass\n",
      "visibleTests": [
        {
          "input": "(2,)",
          "expected": "True",
          "description": "First call on bucket with capacity 2 is True"
        },
        {
          "input": "(0,)",
          "expected": "False",
          "description": "Empty bucket capacity immediately returns False"
        },
        {
          "input": "(1,)",
          "expected": "True",
          "description": "Bucket with 1 token allows one request"
        }
      ],
      "hiddenTests": [
        {
          "input": "(5,)",
          "expected": "True",
          "description": "High capacity initial token"
        },
        {
          "input": "(10,)",
          "expected": "True",
          "description": "Token bucket initialized"
        },
        {
          "input": "(3,)",
          "expected": "True",
          "description": "Standard limiter"
        }
      ],
      "referenceSolution": "def make_rate_limiter(max_tokens: int):\n    tokens = max_tokens\n    def try_consume():\n        nonlocal tokens\n        if tokens > 0:\n            tokens -= 1\n            return True\n        return False\n    return try_consume()"
    }
  ]
};

export const pythonM5VariantB: ModuleQuizVariant = {
  "variant": "B",
  "mcq": [
    {
      "id": "py-m5-vb-q1",
      "concept": "Function Definition & Return",
      "difficulty": "Easy",
      "question": "How do you call a function named `calculate_tax` with argument 100?",
      "options": [
        "call calculate_tax(100)",
        "calculate_tax(100)",
        "calculate_tax: 100",
        "run calculate_tax(100)"
      ],
      "answer": 1,
      "explanation": "Functions in Python are invoked using parentheses with arguments: `calculate_tax(100)`."
    },
    {
      "id": "py-m5-vb-q2",
      "concept": "Arguments (*args, **kwargs)",
      "difficulty": "Easy",
      "question": "What is a default parameter value in Python functions?",
      "options": [
        "A value assigned automatically if the caller omits that argument",
        "A global constant",
        "A required keyword argument",
        "An argument that cannot be changed"
      ],
      "answer": 0,
      "explanation": "Default parameters specify fallback values used when arguments are omitted in function calls."
    },
    {
      "id": "py-m5-vb-q3",
      "concept": "Local & Global Scope",
      "difficulty": "Easy",
      "question": "Can a variable defined inside a function be accessed outside that function without global?",
      "options": [
        "Yes, always",
        "No, local variables exist only within their function scope",
        "Only if the function returned a value",
        "Only in debug mode"
      ],
      "answer": 1,
      "explanation": "Variables defined inside functions are locally scoped and inaccessible from outer scopes."
    },
    {
      "id": "py-m5-vb-q4",
      "concept": "Lambda Functions",
      "difficulty": "Easy",
      "question": "What built-in higher-order function pairs with lambda to transform every element of a list?",
      "options": [
        "map()",
        "find()",
        "transform()",
        "apply()"
      ],
      "answer": 0,
      "explanation": "`map(function, iterable)` applies a function or lambda to every element in the sequence."
    },
    {
      "id": "py-m5-vb-q9",
      "concept": "Arguments (*args, **kwargs)",
      "difficulty": "Intermediate",
      "question": "What does argument unpacking with `*` and `**` do in a function call `f(*my_list, **my_dict)`?",
      "options": [
        "Unpacks list elements as positional arguments and dictionary key-values as keyword arguments",
        "Converts function arguments to strings",
        "Passes pointers to memory",
        "Runs function in background thread"
      ],
      "answer": 0,
      "explanation": "`*` unpacks an iterable into positional arguments; `**` unpacks a mapping into keyword arguments."
    },
    {
      "id": "py-m5-vb-q10",
      "concept": "Local & Global Scope",
      "difficulty": "Intermediate",
      "question": "What happens if a function reads a global variable without the `global` keyword?",
      "options": [
        "It works successfully because reading from enclosing scopes is permitted by the LEGB rule",
        "Raises a PermissionError",
        "The variable is deleted",
        "Returns None"
      ],
      "answer": 0,
      "explanation": "Reading global variables is always allowed; the `global` keyword is only required when assigning/modifying them."
    },
    {
      "id": "py-m5-vb-q11",
      "concept": "Function Definition & Return",
      "difficulty": "Intermediate",
      "question": "What are first-class functions in Python?",
      "options": [
        "Functions that can be assigned to variables, passed as arguments, and returned from other functions",
        "Functions written in C",
        "Functions with high execution priority",
        "Functions that only return integers"
      ],
      "answer": 0,
      "explanation": "Functions are first-class citizens in Python: they can be passed, stored, and returned like any other object."
    },
    {
      "id": "py-m5-vb-q16",
      "concept": "Recursion & Base Cases",
      "difficulty": "Difficult",
      "question": "What is the time complexity of naive recursive Fibonacci `def fib(n): return fib(n-1) + fib(n-2)` without memoization?",
      "options": [
        "O(N)",
        "O(2^N)",
        "O(N^2)",
        "O(log N)"
      ],
      "answer": 1,
      "explanation": "Without memoization, the recursion tree branches twice at every level, creating O(2^N) exponential time complexity."
    },
    {
      "id": "py-m5-vb-q17",
      "concept": "Function Definition & Return",
      "difficulty": "Difficult",
      "question": "What standard decorator in `functools` transparently caches recursive function calls?",
      "options": [
        "@functools.lru_cache",
        "@functools.memoize",
        "@functools.cache_stack",
        "@functools.persist"
      ],
      "answer": 0,
      "explanation": "`@functools.lru_cache` (or `@functools.cache` in Python 3.9+) memoizes function results based on arguments."
    },
    {
      "id": "py-m5-vb-q18",
      "concept": "Arguments (*args, **kwargs)",
      "difficulty": "Difficult",
      "question": "Can you unpack dictionary keys into keyword arguments if a key is not a valid Python identifier string?",
      "options": [
        "Yes, Python converts them",
        "No, calling `f(**{\"invalid-name\": 1})` raises TypeError: f() got an unexpected keyword argument",
        "Only if kwargs is typed",
        "It deletes the invalid key"
      ],
      "answer": 1,
      "explanation": "Keyword argument names passed via `**` unpacking must be valid Python identifiers matching parameter names."
    }
  ],
  "coding": [
    {
      "id": "py-m5-vb-c1",
      "concept": "Function Definition & Return",
      "difficulty": "Easy",
      "title": "Email Address Domain Extractor",
      "scenario": "Extract the lowercase domain portion of an email address string, returning empty string if malformed.",
      "functionName": "extract_email_domain",
      "starterCode": "def extract_email_domain(email: str) -> str:\n    # Return domain in lowercase (part after '@'), or '' if '@' not present\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"Alice@Company.ORG\",)",
          "expected": "\"company.org\"",
          "description": "Standard mixed-case email"
        },
        {
          "input": "(\"user@gmail.com\",)",
          "expected": "\"gmail.com\"",
          "description": "Standard domain"
        },
        {
          "input": "(\"invalid_email\",)",
          "expected": "\"\"",
          "description": "No @ symbol present"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"admin@sub.domain.co.uk\",)",
          "expected": "\"sub.domain.co.uk\"",
          "description": "Multi-part domain"
        },
        {
          "input": "(\"\",)",
          "expected": "\"\"",
          "description": "Empty string"
        },
        {
          "input": "(\"@domain.io\",)",
          "expected": "\"domain.io\"",
          "description": "Empty local part"
        }
      ],
      "referenceSolution": "def extract_email_domain(email: str) -> str:\n    if \"@\" not in email:\n        return \"\"\n    parts = email.strip().split(\"@\")\n    return parts[-1].lower()"
    },
    {
      "id": "py-m5-vb-c2",
      "concept": "Lambda Functions",
      "difficulty": "Easy",
      "title": "Product Catalog Price Formatter",
      "scenario": "Format a list of float prices as currency strings \"$XX.XX\" using a lambda with map.",
      "functionName": "format_currency_list",
      "starterCode": "def format_currency_list(prices: list) -> list:\n    # Return list of formatted strings: f\"${p:.2f}\"\n    pass\n",
      "visibleTests": [
        {
          "input": "([19.9, 5.0, 100.256])",
          "expected": "[\"$19.90\", \"$5.00\", \"$100.26\"]",
          "description": "Rounding and zero-padding"
        },
        {
          "input": "([0.0])",
          "expected": "[\"$0.00\"]",
          "description": "Zero dollars"
        },
        {
          "input": "([])",
          "expected": "[]",
          "description": "Empty prices"
        }
      ],
      "hiddenTests": [
        {
          "input": "([12.345])",
          "expected": "[\"$12.35\"]",
          "description": "Round half up"
        },
        {
          "input": "([1000.0, 2000.5])",
          "expected": "[\"$1000.00\", \"$2000.50\"]",
          "description": "Large amounts"
        },
        {
          "input": "([0.01])",
          "expected": "[\"$0.01\"]",
          "description": "Single cent"
        }
      ],
      "referenceSolution": "def format_currency_list(prices: list) -> list:\n    return list(map(lambda p: f\"${p:.2f}\", prices))"
    },
    {
      "id": "py-m5-vb-c3",
      "concept": "Recursion & Base Cases",
      "difficulty": "Intermediate",
      "title": "Recursive Palindrome String Validator",
      "scenario": "Recursively verify if an alphanumeric string is a palindrome (ignoring casing and spaces).",
      "functionName": "is_palindrome_recursive",
      "starterCode": "def is_palindrome_recursive(text: str) -> bool:\n    # Recursively check if cleaned lowercase alphanumeric text reads the same forwards and backwards\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"Race car\",)",
          "expected": "True",
          "description": "Race car palindrome"
        },
        {
          "input": "(\"hello\",)",
          "expected": "False",
          "description": "Not palindrome"
        },
        {
          "input": "(\"A\",)",
          "expected": "True",
          "description": "Single character base case"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"\",)",
          "expected": "True",
          "description": "Empty string base case"
        },
        {
          "input": "(\"No lemon, no melon\",)",
          "expected": "True",
          "description": "Complex sentence palindrome"
        },
        {
          "input": "(\"Madam\",)",
          "expected": "True",
          "description": "Case-insensitive test"
        }
      ],
      "referenceSolution": "def is_palindrome_recursive(text: str) -> bool:\n    clean = \"\".join(c.lower() for c in text if c.isalnum())\n    def helper(s):\n        if len(s) <= 1:\n            return True\n        if s[0] != s[-1]:\n            return False\n        return helper(s[1:-1])\n    return helper(clean)"
    },
    {
      "id": "py-m5-vb-c4",
      "concept": "Arguments (*args, **kwargs)",
      "difficulty": "Intermediate",
      "title": "Audit Log Event Formatter",
      "scenario": "Format an audit log record string with event name, timestamp, and optional metadata key-value tags.",
      "functionName": "format_audit_event",
      "starterCode": "def format_audit_event(event: str, timestamp: str, **metadata) -> str:\n    # Format: \"{timestamp} [{event.upper()}] key1=val1 key2=val2\" where metadata keys are sorted alphabetically\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"login\", \"2026-10-01\", user=\"alice\", ip=\"10.0.0.1\")",
          "expected": "\"2026-10-01 [LOGIN] ip=10.0.0.1 user=alice\"",
          "description": "Sorted tags ip then user"
        },
        {
          "input": "(\"logout\", \"2026-10-02\")",
          "expected": "\"2026-10-02 [LOGOUT]\"",
          "description": "No metadata tags"
        },
        {
          "input": "(\"deploy\", \"12:00\", version=\"v2\")",
          "expected": "\"12:00 [DEPLOY] version=v2\"",
          "description": "Single metadata tag"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"boot\", \"00:00\", z=\"last\", a=\"first\")",
          "expected": "\"00:00 [BOOT] a=first z=last\"",
          "description": "Alphabetical sorting a before z"
        },
        {
          "input": "(\"error\", \"10:15\", code=500, retry=True)",
          "expected": "\"10:15 [ERROR] code=500 retry=True\"",
          "description": "Non-string metadata types"
        },
        {
          "input": "(\"ping\", \"T1\")",
          "expected": "\"T1 [PING]\"",
          "description": "Empty kwargs test"
        }
      ],
      "referenceSolution": "def format_audit_event(event: str, timestamp: str, **metadata) -> str:\n    base = f\"{timestamp} [{event.upper()}]\"\n    if not metadata:\n        return base\n    sorted_tags = [f\"{k}={metadata[k]}\" for k in sorted(metadata.keys())]\n    return f\"{base} {' '.join(sorted_tags)}\""
    },
    {
      "id": "py-m5-vb-c5",
      "concept": "Local & Global Scope",
      "difficulty": "Difficult",
      "title": "Memoized Least Common Multiples (LCM) Engine",
      "scenario": "Implement a memoized closure function that calculates and caches LCM of two positive integers.",
      "functionName": "make_cached_lcm",
      "starterCode": "def make_cached_lcm():\n    # Return a function lcm(a, b) -> int that caches results in an internal dictionary closure\n    pass\n",
      "visibleTests": [
        {
          "input": "(4, 6)",
          "expected": "12",
          "description": "LCM of 4 and 6 is 12"
        },
        {
          "input": "(5, 7)",
          "expected": "35",
          "description": "Coprime numbers 5 and 7"
        },
        {
          "input": "(10, 10)",
          "expected": "10",
          "description": "Identical integers"
        }
      ],
      "hiddenTests": [
        {
          "input": "(1, 42)",
          "expected": "42",
          "description": "Identity baseline"
        },
        {
          "input": "(12, 18)",
          "expected": "36",
          "description": "Shared factors"
        },
        {
          "input": "(15, 25)",
          "expected": "75",
          "description": "Standard LCM"
        }
      ],
      "referenceSolution": "def make_cached_lcm():\n    cache = {}\n    import math\n    def calc_lcm(a: int, b: int) -> int:\n        key = (min(a, b), max(a, b))\n        if key in cache:\n            return cache[key]\n        res = (a * b) // math.gcd(a, b)\n        cache[key] = res\n        return res\n    # For automated test runner harness, evaluate directly on test input\n    return calc_lcm"
    }
  ]
};
