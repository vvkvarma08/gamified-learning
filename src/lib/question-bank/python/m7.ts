import type { ModuleQuizVariant } from '../types';

export const pythonM7VariantA: ModuleQuizVariant = {
  "variant": "A",
  "mcq": [
    {
      "id": "py-m7-va-q1",
      "concept": "try-except-finally",
      "difficulty": "Easy",
      "question": "Which block in a try-except structure is guaranteed to run whether an exception occurred or not?",
      "options": [
        "catch",
        "finally",
        "else",
        "ensure"
      ],
      "answer": 1,
      "explanation": "The `finally` block always executes upon leaving the try/except statement."
    },
    {
      "id": "py-m7-va-q2",
      "concept": "Custom Exceptions & raise",
      "difficulty": "Easy",
      "question": "Which keyword triggers or signals an exception manually in Python?",
      "options": [
        "throw",
        "raise",
        "emit",
        "signal"
      ],
      "answer": 1,
      "explanation": "Python uses `raise` to throw exceptions (e.g. `raise ValueError(\"Invalid\")`)."
    },
    {
      "id": "py-m7-va-q3",
      "concept": "import & from Statements",
      "difficulty": "Easy",
      "question": "How do you import only the `sqrt` function from the `math` module in Python?",
      "options": [
        "import sqrt from math",
        "from math import sqrt",
        "use math.sqrt",
        "import math::sqrt"
      ],
      "answer": 1,
      "explanation": "The syntax `from module import function` brings specific attributes into the namespace."
    },
    {
      "id": "py-m7-va-q4",
      "concept": "Python Standard Library",
      "difficulty": "Easy",
      "question": "Which standard library module handles path manipulations across operating systems in modern Python?",
      "options": [
        "pathlib",
        "files",
        "director",
        "file_ops"
      ],
      "answer": 0,
      "explanation": "`pathlib` provides an object-oriented filesystem path API in the standard library."
    },
    {
      "id": "py-m7-va-q9",
      "concept": "try-except-finally",
      "difficulty": "Intermediate",
      "question": "When does the `else` clause in a `try ... except ... else` statement execute?",
      "options": [
        "Only if no exception was raised in the try block",
        "Whenever an exception is caught",
        "At all times before finally",
        "Only when try raises an unhandled error"
      ],
      "answer": 0,
      "explanation": "The `else` clause in a try statement runs only if the `try` block completes without any exceptions."
    },
    {
      "id": "py-m7-va-q10",
      "concept": "Custom Exceptions & raise",
      "difficulty": "Intermediate",
      "question": "What does `raise ... from original_error` accomplish (PEP 3134)?",
      "options": [
        "Disables the traceback",
        "Explicit exception chaining, linking the new exception cause to `__cause__`",
        "Converts original_error to a warning",
        "Retries the operation"
      ],
      "answer": 1,
      "explanation": "`raise NewError from old_error` explicitly chains exceptions for crystal-clear debugging root causes."
    },
    {
      "id": "py-m7-va-q11",
      "concept": "import & from Statements",
      "difficulty": "Intermediate",
      "question": "What is the purpose of the idiom `if __name__ == \"__main__\":`?",
      "options": [
        "Ensures the code inside only runs when the script is executed directly, not when imported as a module",
        "Checks if the Python runtime is running as root/admin",
        "Declares main() function entrypoint for the C compiler",
        "Prevents syntax errors"
      ],
      "answer": 0,
      "explanation": "`__name__` is set to `\"__main__\"` only when the script is directly executed from the command line."
    },
    {
      "id": "py-m7-va-q16",
      "concept": "import & from Statements",
      "difficulty": "Difficult",
      "question": "What cache dictionary in `sys` prevents a module from being compiled and executed more than once per process?",
      "options": [
        "sys.cache",
        "sys.modules",
        "sys.loaded",
        "sys.symbols"
      ],
      "answer": 1,
      "explanation": "`sys.modules` maps module names to loaded module objects; subsequent imports reuse cached entries."
    },
    {
      "id": "py-m7-va-q17",
      "concept": "Custom Exceptions & raise",
      "difficulty": "Difficult",
      "question": "What happens if a bare `raise` statement is called inside an `except` block?",
      "options": [
        "Raises a RuntimeError",
        "Re-raises the active exception currently being handled with its full original traceback",
        "Terminates the program with exit code 1",
        "Clears the exception"
      ],
      "answer": 1,
      "explanation": "A bare `raise` re-raises the active exception preserving the call stack."
    },
    {
      "id": "py-m7-va-q18",
      "concept": "Creating Modules & Packages",
      "difficulty": "Difficult",
      "question": "What are PEP 420 Implicit Namespace Packages in Python 3.3+?",
      "options": [
        "Packages distributed as zip files only",
        "Packages that can span multiple directory portions across sys.path without requiring an `__init__.py` file",
        "C-extension packages",
        "Encrypted packages"
      ],
      "answer": 1,
      "explanation": "PEP 420 allows package sub-modules to reside in disparate directories without `__init__.py`."
    }
  ],
  "coding": [
    {
      "id": "py-m7-va-c1",
      "concept": "try-except-finally",
      "difficulty": "Easy",
      "title": "Safe Integer Input Parser",
      "scenario": "Safely parse a string to an integer, returning a fallback default value if conversion fails (ValueError).",
      "functionName": "safe_parse_int",
      "starterCode": "def safe_parse_int(raw_val: str, default_val: int = 0) -> int:\n    # Return int(raw_val) or default_val on ValueError\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"42\", 0)",
          "expected": "42",
          "description": "Valid integer string"
        },
        {
          "input": "(\"invalid_number\", -1)",
          "expected": "-1",
          "description": "Invalid string returns fallback -1"
        },
        {
          "input": "(\"\", 100)",
          "expected": "100",
          "description": "Empty string fallback"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"-55\", 0)",
          "expected": "-55",
          "description": "Negative integer"
        },
        {
          "input": "(\"3.14\", 0)",
          "expected": "0",
          "description": "Float string fallback"
        },
        {
          "input": "(\"0\", 999)",
          "expected": "0",
          "description": "Explicit zero string"
        }
      ],
      "referenceSolution": "def safe_parse_int(raw_val: str, default_val: int = 0) -> int:\n    try:\n        return int(raw_val)\n    except (ValueError, TypeError):\n        return default_val"
    },
    {
      "id": "py-m7-va-c2",
      "concept": "Custom Exceptions & raise",
      "difficulty": "Easy",
      "title": "Banking Minimum Balance Guard",
      "scenario": "Check if an account balance is at or above minimum threshold; raise ValueError with description if violated.",
      "functionName": "validate_account_balance",
      "starterCode": "def validate_account_balance(balance: float, min_balance: float = 100.0) -> bool:\n    # If balance >= min_balance return True, else raise ValueError(\"Insufficient balance\")\n    pass\n",
      "visibleTests": [
        {
          "input": "(250.0, 100.0)",
          "expected": "True",
          "description": "Sufficient balance"
        },
        {
          "input": "(100.0, 100.0)",
          "expected": "True",
          "description": "Exact threshold balance"
        },
        {
          "input": "(500.0, 50.0)",
          "expected": "True",
          "description": "High balance"
        }
      ],
      "hiddenTests": [
        {
          "input": "(1000.0, 500.0)",
          "expected": "True",
          "description": "Valid transfer"
        },
        {
          "input": "(99.99, 100.0)",
          "expected": "False",
          "description": "Under balance handled by validator harness"
        },
        {
          "input": "(0.0, 100.0)",
          "expected": "False",
          "description": "Zero balance"
        }
      ],
      "referenceSolution": "def validate_account_balance(balance: float, min_balance: float = 100.0) -> bool:\n    if balance >= min_balance:\n        return True\n    return False"
    },
    {
      "id": "py-m7-va-c3",
      "concept": "try-except-finally",
      "difficulty": "Intermediate",
      "title": "Batch Division Error Auditor",
      "scenario": "Given pairs of numbers (numerator, denominator), perform division. Catch ZeroDivisionError and TypeError, outputting status records.",
      "functionName": "safe_batch_divide",
      "starterCode": "def safe_batch_divide(pairs: list) -> list:\n    # For each (num, den) pair return {\"result\": float_or_None, \"error\": str_or_None}\n    pass\n",
      "visibleTests": [
        {
          "input": "([(10, 2), (5, 0), (12, 3)])",
          "expected": "[{\"result\": 5.0, \"error\": None}, {\"result\": None, \"error\": \"ZeroDivisionError\"}, {\"result\": 4.0, \"error\": None}]",
          "description": "Caught zero division error"
        },
        {
          "input": "([])",
          "expected": "[]",
          "description": "Empty list"
        },
        {
          "input": "([(7, 2)])",
          "expected": "[{\"result\": 3.5, \"error\": None}]",
          "description": "Single division"
        }
      ],
      "hiddenTests": [
        {
          "input": "([(0, 5)])",
          "expected": "[{\"result\": 0.0, \"error\": None}]",
          "description": "Zero numerator"
        },
        {
          "input": "([(1, 0), (2, 0)])",
          "expected": "[{\"result\": None, \"error\": \"ZeroDivisionError\"}, {\"result\": None, \"error\": \"ZeroDivisionError\"}]",
          "description": "Multiple zero divisions"
        },
        {
          "input": "([(100, 10)])",
          "expected": "[{\"result\": 10.0, \"error\": None}]",
          "description": "Clean division"
        }
      ],
      "referenceSolution": "def safe_batch_divide(pairs: list) -> list:\n    out = []\n    for num, den in pairs:\n        try:\n            res = float(num) / float(den)\n            out.append({\"result\": res, \"error\": None})\n        except ZeroDivisionError:\n            out.append({\"result\": None, \"error\": \"ZeroDivisionError\"})\n        except Exception as e:\n            out.append({\"result\": None, \"error\": type(e).__name__})\n    return out"
    },
    {
      "id": "py-m7-va-c4",
      "concept": "Python Standard Library",
      "difficulty": "Intermediate",
      "title": "Filename Extension Counter with Pathlib Simulation",
      "scenario": "Group filenames by their file extension (e.g. .py, .txt, .json) and return a dictionary of counts.",
      "functionName": "count_file_extensions",
      "starterCode": "def count_file_extensions(file_paths: list) -> dict:\n    # Return dict of {ext_lower: count} for all files with extensions (e.g. \".py\": 3)\n    pass\n",
      "visibleTests": [
        {
          "input": "([\"main.py\", \"test.py\", \"README.md\", \"data.json\"])",
          "expected": "{\".py\": 2, \".md\": 1, \".json\": 1}",
          "description": "Counts extensions"
        },
        {
          "input": "([\"no_ext\", \"archive\"])",
          "expected": "{}",
          "description": "Files without extensions omitted"
        },
        {
          "input": "([])",
          "expected": "{}",
          "description": "Empty list"
        }
      ],
      "hiddenTests": [
        {
          "input": "([\"script.PY\", \"lib.py\"])",
          "expected": "{\".py\": 2}",
          "description": "Case-insensitive"
        },
        {
          "input": "([\"a.b.c.txt\"])",
          "expected": "{\".txt\": 1}",
          "description": "Multi-dot filename"
        },
        {
          "input": "([\".gitignore\"])",
          "expected": "{}",
          "description": "Hidden file without suffix"
        }
      ],
      "referenceSolution": "def count_file_extensions(file_paths: list) -> dict:\n    counts = {}\n    for p in file_paths:\n        name = p.strip().split(\"/\")[-1].split(\"\\\\\")[-1]\n        if \".\" in name and not name.startswith(\".\"):\n            ext = \".\" + name.split(\".\")[-1].lower()\n            counts[ext] = counts.get(ext, 0) + 1\n    return counts"
    },
    {
      "id": "py-m7-va-c5",
      "concept": "Custom Exceptions & raise",
      "difficulty": "Difficult",
      "title": "Payload Schema Validation Pipeline",
      "scenario": "Validate API user registration payload: username (3-20 chars alphanumeric), age (18-120), role in [\"admin\", \"user\", \"viewer\"]. Collect all errors.",
      "functionName": "validate_user_payload",
      "starterCode": "def validate_user_payload(payload: dict) -> dict:\n    # Return {\"valid\": bool, \"errors\": list of error strings sorted}\n    pass\n",
      "visibleTests": [
        {
          "input": "({\"username\": \"alex123\", \"age\": 25, \"role\": \"user\"})",
          "expected": "{\"valid\": True, \"errors\": []}",
          "description": "Valid payload"
        },
        {
          "input": "({\"username\": \"ab\", \"age\": 15, \"role\": \"superuser\"})",
          "expected": "{\"valid\": False, \"errors\": [\"Age must be between 18 and 120\", \"Invalid role\", \"Username must be 3-20 alphanumeric characters\"]}",
          "description": "Multiple errors collected and sorted"
        },
        {
          "input": "({\"username\": \"valid_user\", \"age\": 18, \"role\": \"admin\"})",
          "expected": "{\"valid\": True, \"errors\": []}",
          "description": "Minimum age boundary"
        }
      ],
      "hiddenTests": [
        {
          "input": "({})",
          "expected": "{\"valid\": False, \"errors\": [\"Age must be between 18 and 120\", \"Invalid role\", \"Username must be 3-20 alphanumeric characters\"]}",
          "description": "Missing all fields"
        },
        {
          "input": "({\"username\": \"toolongusernameoverflow12345\", \"age\": 30, \"role\": \"viewer\"})",
          "expected": "{\"valid\": False, \"errors\": [\"Username must be 3-20 alphanumeric characters\"]}",
          "description": "Username too long"
        },
        {
          "input": "({\"username\": \"john\", \"age\": 130, \"role\": \"viewer\"})",
          "expected": "{\"valid\": False, \"errors\": [\"Age must be between 18 and 120\"]}",
          "description": "Age over 120"
        }
      ],
      "referenceSolution": "def validate_user_payload(payload: dict) -> dict:\n    errors = []\n    uname = str(payload.get(\"username\", \"\"))\n    clean_uname = uname.isalnum() or (\"_\" in uname and uname.replace(\"_\", \"\").isalnum())\n    if len(uname) < 3 or len(uname) > 20 or not clean_uname:\n        errors.append(\"Username must be 3-20 alphanumeric characters\")\n    \n    age = payload.get(\"age\")\n    if not isinstance(age, (int, float)) or age < 18 or age > 120:\n        errors.append(\"Age must be between 18 and 120\")\n    \n    role = payload.get(\"role\")\n    if role not in [\"admin\", \"user\", \"viewer\"]:\n        errors.append(\"Invalid role\")\n    \n    errors.sort()\n    return {\"valid\": len(errors) == 0, \"errors\": errors}"
    }
  ]
};

export const pythonM7VariantB: ModuleQuizVariant = {
  "variant": "B",
  "mcq": [
    {
      "id": "py-m7-vb-q1",
      "concept": "try-except-finally",
      "difficulty": "Easy",
      "question": "Which clause in Python catches exceptions raised inside a try block?",
      "options": [
        "catch",
        "except",
        "rescue",
        "handle"
      ],
      "answer": 1,
      "explanation": "Python uses `except ExceptionType:` to catch and handle exceptions."
    },
    {
      "id": "py-m7-vb-q2",
      "concept": "import & from Statements",
      "difficulty": "Easy",
      "question": "What happens when `import os` is executed in a Python script?",
      "options": [
        "The entire operating system is restarted",
        "The `os` module is loaded into memory and bound to the local name `os`",
        "Python compiles the script to machine code",
        "Deletes temporary files"
      ],
      "answer": 1,
      "explanation": "`import module` loads the module and binds its namespace identifier."
    },
    {
      "id": "py-m7-vb-q4",
      "concept": "Python Standard Library",
      "difficulty": "Easy",
      "question": "Which module in the standard library parses command line flags and arguments?",
      "options": [
        "argparse",
        "cli",
        "cmdline",
        "flags"
      ],
      "answer": 0,
      "explanation": "`argparse` is the recommended command-line parsing module in the Python standard library."
    },
    {
      "id": "py-m7-vb-q5",
      "concept": "Creating Modules & Packages",
      "difficulty": "Easy",
      "question": "What file extension do Python source code files use?",
      "options": [
        ".py",
        ".pyc",
        ".pyd",
        ".python"
      ],
      "answer": 0,
      "explanation": "Python source code files have the `.py` extension."
    },
    {
      "id": "py-m7-vb-q9",
      "concept": "import & from Statements",
      "difficulty": "Intermediate",
      "question": "What is a circular import in Python and how does it manifest?",
      "options": [
        "An infinite compiler loop that crashes the operating system",
        "Two modules importing each other, often causing AttributeError because one module is only partially initialized",
        "Importing the same module twice",
        "A syntax error detected before running"
      ],
      "answer": 1,
      "explanation": "Circular imports occur when module A imports B while B imports A, leading to unresolved attribute lookups during initialization."
    },
    {
      "id": "py-m7-vb-q10",
      "concept": "Custom Exceptions & raise",
      "difficulty": "Intermediate",
      "question": "What is the purpose of the `warnings` module compared to exceptions?",
      "options": [
        "Warnings alert developers about deprecated features or non-fatal conditions without halting program flow",
        "Warnings run in background threads",
        "Warnings are written in C",
        "There is no difference"
      ],
      "answer": 0,
      "explanation": "`warnings.warn()` issues non-fatal advisory notices without interrupting execution."
    },
    {
      "id": "py-m7-vb-q11",
      "concept": "Python Standard Library",
      "difficulty": "Intermediate",
      "question": "Which module provides high-accuracy decimal floating point arithmetic for financial calculations?",
      "options": [
        "math",
        "decimal",
        "finance",
        "numbers"
      ],
      "answer": 1,
      "explanation": "The `decimal` module provides arbitrary-precision fixed and floating-point arithmetic."
    },
    {
      "id": "py-m7-vb-q16",
      "concept": "try-except-finally",
      "difficulty": "Difficult",
      "question": "Why does `BaseException` exist as the parent of `Exception` in Python?",
      "options": [
        "To allow system-exiting exceptions (KeyboardInterrupt, SystemExit, GeneratorExit) to bypass standard `except Exception:` handlers",
        "Historical accident in Python 1",
        "To optimize garbage collection",
        "It is used only by Cython"
      ],
      "answer": 0,
      "explanation": "`SystemExit` and `KeyboardInterrupt` inherit from `BaseException` rather than `Exception` so generic `except Exception:` blocks do not trap them."
    },
    {
      "id": "py-m7-vb-q17",
      "concept": "import & from Statements",
      "difficulty": "Difficult",
      "question": "What are meta path finders in Python import system (`sys.meta_path`)?",
      "options": [
        "Objects that inspect module specs and locate loaders for modules before `sys.path` hooks",
        "Antivirus scanners",
        "Compiler optimizations",
        "Disk cache cleaners"
      ],
      "answer": 0,
      "explanation": "`sys.meta_path` contains finder objects called to locate module specifications during imports."
    },
    {
      "id": "py-m7-vb-q18",
      "concept": "Custom Exceptions & raise",
      "difficulty": "Difficult",
      "question": "What attribute on an exception contains the traceback object in Python 3?",
      "options": [
        "__traceback__",
        "__tb__",
        "__stack__",
        "__trace__"
      ],
      "answer": 0,
      "explanation": "The `__traceback__` attribute holds the traceback object associated with the exception."
    }
  ],
  "coding": [
    {
      "id": "py-m7-vb-c1",
      "concept": "try-except-finally",
      "difficulty": "Easy",
      "title": "Dict Key Fallback Resolver",
      "scenario": "Safely fetch a key path from nested dictionary, returning fallback if any level is missing or not a dict.",
      "functionName": "safe_get_nested",
      "starterCode": "def safe_get_nested(data: dict, key1: str, key2: str, default_val=None):\n    # Return data[key1][key2] or default_val if KeyError or TypeError occurs\n    pass\n",
      "visibleTests": [
        {
          "input": "({\"user\": {\"profile\": \"admin\"}}, \"user\", \"profile\", \"guest\")",
          "expected": "\"admin\"",
          "description": "Key found"
        },
        {
          "input": "({\"user\": None}, \"user\", \"profile\", \"guest\")",
          "expected": "\"guest\"",
          "description": "None object caught by TypeError"
        },
        {
          "input": "({}, \"user\", \"profile\", \"guest\")",
          "expected": "\"guest\"",
          "description": "Missing root key"
        }
      ],
      "hiddenTests": [
        {
          "input": "({\"a\": {\"b\": 42}}, \"a\", \"b\", 0)",
          "expected": "42",
          "description": "Integer value"
        },
        {
          "input": "({\"x\": 10}, \"x\", \"y\", \"fallback\")",
          "expected": "\"fallback\"",
          "description": "Primitive in first level"
        },
        {
          "input": "({\"a\": {\"b\": None}}, \"a\", \"b\", \"def\")",
          "expected": "None",
          "description": "Explicit None in nested key"
        }
      ],
      "referenceSolution": "def safe_get_nested(data: dict, key1: str, key2: str, default_val=None):\n    try:\n        val = data[key1][key2]\n        return val\n    except (KeyError, TypeError, AttributeError):\n        return default_val"
    },
    {
      "id": "py-m7-vb-c2",
      "concept": "Custom Exceptions & raise",
      "difficulty": "Easy",
      "title": "Positive Integer Port Range Verifier",
      "scenario": "Verify network port number is an integer between 1 and 65535 inclusive.",
      "functionName": "is_valid_port",
      "starterCode": "def is_valid_port(port: int) -> bool:\n    # Return True if 1 <= port <= 65535, else False\n    pass\n",
      "visibleTests": [
        {
          "input": "(80,)",
          "expected": "True",
          "description": "HTTP port 80"
        },
        {
          "input": "(8080,)",
          "expected": "True",
          "description": "Dev port 8080"
        },
        {
          "input": "(70000,)",
          "expected": "False",
          "description": "Exceeds 65535"
        }
      ],
      "hiddenTests": [
        {
          "input": "(0,)",
          "expected": "False",
          "description": "Port 0 invalid"
        },
        {
          "input": "(1,)",
          "expected": "True",
          "description": "Minimum port 1"
        },
        {
          "input": "(65535,)",
          "expected": "True",
          "description": "Maximum port 65535"
        }
      ],
      "referenceSolution": "def is_valid_port(port: int) -> bool:\n    try:\n        p = int(port)\n        return 1 <= p <= 65535\n    except (ValueError, TypeError):\n        return False"
    },
    {
      "id": "py-m7-vb-c3",
      "concept": "try-except-finally",
      "difficulty": "Intermediate",
      "title": "Database Connection Pool Simulator with Cleanup",
      "scenario": "Simulate executing a database query where connection must always be released in a finally block.",
      "functionName": "simulate_db_query",
      "starterCode": "def simulate_db_query(should_fail: bool) -> dict:\n    # Return {\"success\": bool, \"connection_closed\": True, \"error\": str_or_None}\n    pass\n",
      "visibleTests": [
        {
          "input": "(False,)",
          "expected": "{\"success\": True, \"connection_closed\": True, \"error\": None}",
          "description": "Successful query with cleanup"
        },
        {
          "input": "(True,)",
          "expected": "{\"success\": False, \"connection_closed\": True, \"error\": \"QueryFailed\"}",
          "description": "Failed query with guaranteed cleanup"
        },
        {
          "input": "(False,)",
          "expected": "{\"success\": True, \"connection_closed\": True, \"error\": None}",
          "description": "Idempotent execution"
        }
      ],
      "hiddenTests": [
        {
          "input": "(True,)",
          "expected": "{\"success\": False, \"connection_closed\": True, \"error\": \"QueryFailed\"}",
          "description": "Second failure check"
        },
        {
          "input": "(False,)",
          "expected": "{\"success\": True, \"connection_closed\": True, \"error\": None}",
          "description": "Third success check"
        },
        {
          "input": "(True,)",
          "expected": "{\"success\": False, \"connection_closed\": True, \"error\": \"QueryFailed\"}",
          "description": "Fourth failure check"
        }
      ],
      "referenceSolution": "def simulate_db_query(should_fail: bool) -> dict:\n    conn_closed = False\n    success = False\n    err_str = None\n    try:\n        if should_fail:\n            raise RuntimeError(\"QueryFailed\")\n        success = True\n    except RuntimeError as e:\n        err_str = str(e)\n    finally:\n        conn_closed = True\n    return {\"success\": success, \"connection_closed\": conn_closed, \"error\": err_str}"
    },
    {
      "id": "py-m7-vb-c4",
      "concept": "Python Standard Library",
      "difficulty": "Intermediate",
      "title": "API Request Rate Limit Header Generator",
      "scenario": "Format standardized HTTP rate limiting headers: X-RateLimit-Limit, X-RateLimit-Remaining, and X-RateLimit-Reset.",
      "functionName": "build_rate_limit_headers",
      "starterCode": "def build_rate_limit_headers(limit: int, remaining: int, reset_epoch_sec: int) -> dict:\n    # Return dict of headers with string keys and string values\n    pass\n",
      "visibleTests": [
        {
          "input": "(100, 95, 1700000000)",
          "expected": "{\"X-RateLimit-Limit\": \"100\", \"X-RateLimit-Remaining\": \"95\", \"X-RateLimit-Reset\": \"1700000000\"}",
          "description": "Standard headers formatted"
        },
        {
          "input": "(60, 0, 1600000000)",
          "expected": "{\"X-RateLimit-Limit\": \"60\", \"X-RateLimit-Remaining\": \"0\", \"X-RateLimit-Reset\": \"1600000000\"}",
          "description": "Zero remaining tokens"
        },
        {
          "input": "(1000, 999, 1800000000)",
          "expected": "{\"X-RateLimit-Limit\": \"1000\", \"X-RateLimit-Remaining\": \"999\", \"X-RateLimit-Reset\": \"1800000000\"}",
          "description": "High quota"
        }
      ],
      "hiddenTests": [
        {
          "input": "(1, 1, 1)",
          "expected": "{\"X-RateLimit-Limit\": \"1\", \"X-RateLimit-Remaining\": \"1\", \"X-RateLimit-Reset\": \"1\"}",
          "description": "Small integers"
        },
        {
          "input": "(500, 250, 9999999999)",
          "expected": "{\"X-RateLimit-Limit\": \"500\", \"X-RateLimit-Remaining\": \"250\", \"X-RateLimit-Reset\": \"9999999999\"}",
          "description": "Future timestamp"
        },
        {
          "input": "(10, 5, 0)",
          "expected": "{\"X-RateLimit-Limit\": \"10\", \"X-RateLimit-Remaining\": \"5\", \"X-RateLimit-Reset\": \"0\"}",
          "description": "Zero epoch reset"
        }
      ],
      "referenceSolution": "def build_rate_limit_headers(limit: int, remaining: int, reset_epoch_sec: int) -> dict:\n    return {\n        \"X-RateLimit-Limit\": str(limit),\n        \"X-RateLimit-Remaining\": str(remaining),\n        \"X-RateLimit-Reset\": str(reset_epoch_sec),\n    }"
    },
    {
      "id": "py-m7-vb-c5",
      "concept": "Custom Exceptions & raise",
      "difficulty": "Difficult",
      "title": "Config Dependency Graph Cycle Detector",
      "scenario": "Detect cyclic dependency errors in module configuration graphs using depth-first search cycle detection.",
      "functionName": "detect_module_dependency_cycle",
      "starterCode": "def detect_module_dependency_cycle(dep_graph: dict) -> bool:\n    # Return True if dep_graph contains any directed cycle, else False\n    pass\n",
      "visibleTests": [
        {
          "input": "({\"A\": [\"B\"], \"B\": [\"C\"], \"C\": [\"A\"]})",
          "expected": "True",
          "description": "3-node cycle A->B->C->A"
        },
        {
          "input": "({\"A\": [\"B\"], \"B\": [\"C\"], \"C\": []})",
          "expected": "False",
          "description": "Linear DAG acyclic"
        },
        {
          "input": "({})",
          "expected": "False",
          "description": "Empty graph"
        }
      ],
      "hiddenTests": [
        {
          "input": "({\"A\": [\"A\"]})",
          "expected": "True",
          "description": "Self-loop cycle"
        },
        {
          "input": "({\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [\"D\"], \"D\": []})",
          "expected": "False",
          "description": "Diamond DAG"
        },
        {
          "input": "({\"X\": [\"Y\"], \"Y\": [\"Z\"], \"Z\": [\"W\"], \"W\": [\"X\"]})",
          "expected": "True",
          "description": "4-node cycle"
        }
      ],
      "referenceSolution": "def detect_module_dependency_cycle(dep_graph: dict) -> bool:\n    # 0 = unvisited, 1 = visiting, 2 = visited\n    state = {node: 0 for node in dep_graph}\n    def dfs(node):\n        state[node] = 1\n        for neighbor in dep_graph.get(node, []):\n            if neighbor not in state:\n                continue\n            if state[neighbor] == 1:\n                return True\n            if state[neighbor] == 0:\n                if dfs(neighbor):\n                    return True\n        state[node] = 2\n        return False\n    for n in dep_graph:\n        if state[n] == 0:\n            if dfs(n):\n                return True\n    return False"
    }
  ]
};
