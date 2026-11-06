import type { ModuleQuizVariant } from '../types';

export const pythonM1VariantA: ModuleQuizVariant = {
  "variant": "A",
  "mcq": [
    {
      "id": "py-m1-va-q1",
      "concept": "Syntax & Indentation",
      "difficulty": "Easy",
      "question": "Which of the following describes Python indentation rules correctly?",
      "options": [
        "Indentation is optional and used only for visual formatting",
        "Indentation defines code blocks such as functions and loops",
        "Curly braces {} must be used alongside 4 spaces",
        "Tabs and spaces can be freely mixed within the same block"
      ],
      "answer": 1,
      "explanation": "In Python, whitespace indentation defines the logical scope of code blocks instead of curly braces."
    },
    {
      "id": "py-m1-va-q2",
      "concept": "Variables & Types",
      "difficulty": "Easy",
      "question": "What is the data type of the expression `x = 42.0` in Python?",
      "options": [
        "int",
        "float",
        "decimal",
        "double"
      ],
      "answer": 1,
      "explanation": "Numbers containing a decimal point are automatically inferred as float in Python."
    },
    {
      "id": "py-m1-va-q4",
      "concept": "Type Conversion",
      "difficulty": "Easy",
      "question": "What is the output of `int(\"125\") + 5`?",
      "options": [
        "\"1255\"",
        "130",
        "Error",
        "120"
      ],
      "answer": 1,
      "explanation": "int(\"125\") parses the string to integer 125, which then adds 5 to produce 130."
    },
    {
      "id": "py-m1-va-q5",
      "concept": "Input & Output",
      "difficulty": "Easy",
      "question": "What data type does the built-in `input()` function always return in Python 3?",
      "options": [
        "int",
        "str",
        "any",
        "None"
      ],
      "answer": 1,
      "explanation": "input() always reads terminal input as a string (str)."
    },
    {
      "id": "py-m1-va-q9",
      "concept": "Memory & Identifiers",
      "difficulty": "Intermediate",
      "question": "What does the built-in function `id(x)` return?",
      "options": [
        "The variable name as a string",
        "The unique integer identity (memory address in CPython) of the object",
        "The hash value of x",
        "The index of x in the global symbol table"
      ],
      "answer": 1,
      "explanation": "id() returns an integer representing object identity, corresponding to memory address in CPython."
    },
    {
      "id": "py-m1-va-q10",
      "concept": "Type Conversion",
      "difficulty": "Intermediate",
      "question": "What is the result of `float(\"inf\") > 1e12` in Python?",
      "options": [
        "False",
        "True",
        "OverflowError",
        "None"
      ],
      "answer": 1,
      "explanation": "float(\"inf\") represents positive infinity, which is greater than any finite number."
    },
    {
      "id": "py-m1-va-q11",
      "concept": "Variables & Types",
      "difficulty": "Intermediate",
      "question": "In Python, why does `a = [1]; b = a; b.append(2)` result in `a == [1, 2]`?",
      "options": [
        "Python lists are pass-by-value copies",
        "Both a and b reference the exact same mutable list object in memory",
        "append() creates a new global list binding",
        "It only happens in Python 2"
      ],
      "answer": 1,
      "explanation": "Variables store references to objects. Assignment assigns the reference, not a deep copy."
    },
    {
      "id": "py-m1-va-q16",
      "concept": "Memory & Identifiers",
      "difficulty": "Difficult",
      "question": "What is the output of `x = (1, 2, [3, 4]); x[2].append(5); print(x)`?",
      "options": [
        "TypeError: tuple does not support item assignment",
        "(1, 2, [3, 4, 5])",
        "(1, 2, [3, 4])",
        "MemoryError"
      ],
      "answer": 1,
      "explanation": "The tuple container itself is immutable (references cannot change), but the list inside is mutable and successfully modified in place."
    },
    {
      "id": "py-m1-va-q18",
      "concept": "Variables & Types",
      "difficulty": "Difficult",
      "question": "What is the result of `type(type)` in Python?",
      "options": [
        "class",
        "type",
        "object",
        "metaclass"
      ],
      "answer": 1,
      "explanation": "In Python, `type` is an instance of itself: `type(type) is type`."
    },
    {
      "id": "py-m1-va-q19",
      "concept": "Syntax & Indentation",
      "difficulty": "Difficult",
      "question": "What is the scope and value of `x` after `[x for x in range(5)]` in Python 3?",
      "options": [
        "x retains value 4 in outer scope",
        "x is not leaked into the outer scope in Python 3",
        "x becomes None",
        "x becomes [0, 1, 2, 3, 4]"
      ],
      "answer": 1,
      "explanation": "In Python 3, list comprehensions have their own local function scope, so loop variables do not leak into the enclosing scope."
    }
  ],
  "coding": [
    {
      "id": "py-m1-va-c1",
      "concept": "Input & Output",
      "difficulty": "Easy",
      "title": "Retail Store Bill Calculator",
      "scenario": "A retail grocery store needs to calculate the final invoice line item given unit price, quantity, and tax rate.",
      "functionName": "calculate_bill",
      "starterCode": "def calculate_bill(unit_price: float, quantity: int, tax_percent: float) -> float:\n    # Return total bill rounded to 2 decimal places\n    pass\n",
      "visibleTests": [
        {
          "input": "(100.0, 2, 5.0)",
          "expected": "210.0",
          "description": "Basic item subtotal with 5% tax"
        },
        {
          "input": "(45.5, 4, 10.0)",
          "expected": "200.2",
          "description": "Fractional price with 10% tax"
        },
        {
          "input": "(0.0, 5, 18.0)",
          "expected": "0.0",
          "description": "Zero price edge case"
        }
      ],
      "hiddenTests": [
        {
          "input": "(250.75, 3, 12.5)",
          "expected": "846.28",
          "description": "High precision tax rounding"
        },
        {
          "input": "(19.99, 10, 0.0)",
          "expected": "199.9",
          "description": "Zero tax transaction"
        },
        {
          "input": "(1.0, 1, 8.25)",
          "expected": "1.08",
          "description": "Single unit fractional tax"
        }
      ],
      "referenceSolution": "def calculate_bill(unit_price: float, quantity: int, tax_percent: float) -> float:\n    subtotal = unit_price * quantity\n    total = subtotal * (1 + tax_percent / 100.0)\n    return round(total, 2)"
    },
    {
      "id": "py-m1-va-c2",
      "concept": "Variables & Types",
      "difficulty": "Easy",
      "title": "Server Memory Quota Checker",
      "scenario": "A cloud infrastructure agent checks if memory bytes exceed a threshold megabyte quota.",
      "functionName": "check_memory_quota",
      "starterCode": "def check_memory_quota(used_bytes: int, quota_mb: int) -> bool:\n    # Return True if used_bytes is strictly under quota, False otherwise\n    pass\n",
      "visibleTests": [
        {
          "input": "(524288000, 500)",
          "expected": "False",
          "description": "Exactly equal to 500 MB quota"
        },
        {
          "input": "(104857600, 200)",
          "expected": "True",
          "description": "100 MB used within 200 MB quota"
        },
        {
          "input": "(314572800, 250)",
          "expected": "False",
          "description": "300 MB used exceeds 250 MB quota"
        }
      ],
      "hiddenTests": [
        {
          "input": "(0, 10)",
          "expected": "True",
          "description": "Zero usage"
        },
        {
          "input": "(104857599, 100)",
          "expected": "True",
          "description": "1 byte below quota"
        },
        {
          "input": "(104857601, 100)",
          "expected": "False",
          "description": "1 byte above quota"
        }
      ],
      "referenceSolution": "def check_memory_quota(used_bytes: int, quota_mb: int) -> bool:\n    quota_bytes = quota_mb * 1024 * 1024\n    return used_bytes < quota_bytes"
    },
    {
      "id": "py-m1-va-c3",
      "concept": "Type Conversion",
      "difficulty": "Intermediate",
      "title": "Telemetry Payload Parser",
      "scenario": "An IoT gateway receives raw delimited strings \"DEVICE:TEMP:BATTERY\" and must extract normalized numerical metrics.",
      "functionName": "parse_sensor_reading",
      "starterCode": "def parse_sensor_reading(payload: str) -> dict:\n    # Return dict with keys: 'device' (str), 'temp_c' (float), 'battery_pct' (int)\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"SENSOR_01:24.5:88\")",
          "expected": "{\"device\": \"SENSOR_01\", \"temp_c\": 24.5, \"battery_pct\": 88}",
          "description": "Standard valid reading"
        },
        {
          "input": "(\"ROOM_A:-2.1:100\")",
          "expected": "{\"device\": \"ROOM_A\", \"temp_c\": -2.1, \"battery_pct\": 100}",
          "description": "Subzero temperature"
        },
        {
          "input": "(\"GATEWAY:0.0:15\")",
          "expected": "{\"device\": \"GATEWAY\", \"temp_c\": 0.0, \"battery_pct\": 15}",
          "description": "Zero reading"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"NODE_99:38.75:42\")",
          "expected": "{\"device\": \"NODE_99\", \"temp_c\": 38.75, \"battery_pct\": 42}",
          "description": "Fractional temperature"
        },
        {
          "input": "(\"PI_LAB:18.0:0\")",
          "expected": "{\"device\": \"PI_LAB\", \"temp_c\": 18.0, \"battery_pct\": 0}",
          "description": "Depleted battery"
        },
        {
          "input": "(\"ALPHA_10:105.2:67\")",
          "expected": "{\"device\": \"ALPHA_10\", \"temp_c\": 105.2, \"battery_pct\": 67}",
          "description": "High temp industrial"
        }
      ],
      "referenceSolution": "def parse_sensor_reading(payload: str) -> dict:\n    parts = payload.strip().split(\":\")\n    return {\n        \"device\": parts[0],\n        \"temp_c\": float(parts[1]),\n        \"battery_pct\": int(parts[2]),\n    }"
    },
    {
      "id": "py-m1-va-c4",
      "concept": "Syntax & Indentation",
      "difficulty": "Intermediate",
      "title": "Log Level Filter",
      "scenario": "Parse formatted syslog entries and return only entries matching a target severity level.",
      "functionName": "filter_logs_by_level",
      "starterCode": "def filter_logs_by_level(logs: list, target_level: str) -> list:\n    # Return list of message bodies matching target_level (case-insensitive)\n    pass\n",
      "visibleTests": [
        {
          "input": "([\"[INFO] System booted\", \"[ERROR] Disk full\", \"[INFO] Port 80 open\"], \"INFO\")",
          "expected": "[\"System booted\", \"Port 80 open\"]",
          "description": "Filter INFO logs"
        },
        {
          "input": "([\"[ERROR] Timeout\", \"[WARN] High latency\"], \"ERROR\")",
          "expected": "[\"Timeout\"]",
          "description": "Filter ERROR logs"
        },
        {
          "input": "([\"[DEBUG] Trace 1\", \"[DEBUG] Trace 2\"], \"WARN\")",
          "expected": "[]",
          "description": "Zero matching logs"
        }
      ],
      "hiddenTests": [
        {
          "input": "([\"[warn] Memory leak\", \"[WARN] CPU 98%\"], \"warn\")",
          "expected": "[\"Memory leak\", \"CPU 98%\"]",
          "description": "Case-insensitive level match"
        },
        {
          "input": "([], \"INFO\")",
          "expected": "[]",
          "description": "Empty log stream"
        },
        {
          "input": "([\"[FATAL] Power outage\"], \"FATAL\")",
          "expected": "[\"Power outage\"]",
          "description": "Single match fatal"
        }
      ],
      "referenceSolution": "def filter_logs_by_level(logs: list, target_level: str) -> list:\n    results = []\n    prefix = f\"[{target_level.upper()}]\"\n    for line in logs:\n        if line.upper().startswith(prefix):\n            # Extract content after prefix\n            results.append(line[len(prefix):].strip())\n    return results"
    },
    {
      "id": "py-m1-va-c5",
      "concept": "Memory & Identifiers",
      "difficulty": "Difficult",
      "title": "Deep Object Shallow Clone Auditor",
      "scenario": "A security auditor detects whether nested collection structures share mutable object references.",
      "functionName": "detect_shared_reference",
      "starterCode": "def detect_shared_reference(list_a: list, list_b: list) -> bool:\n    # Return True if any element in list_a has the exact same memory id as an element in list_b\n    pass\n",
      "visibleTests": [
        {
          "input": "([1, [2, 3]], [9, [2, 3]])",
          "expected": "False",
          "description": "Identical values but distinct heap allocations"
        },
        {
          "input": "([1000], [1000])",
          "expected": "False",
          "description": "Large integers created separately"
        },
        {
          "input": "([[1]], [[1]])",
          "expected": "False",
          "description": "Distinct nested lists"
        }
      ],
      "hiddenTests": [
        {
          "input": "([1, 2], [3, 4])",
          "expected": "False",
          "description": "Completely disjoint lists"
        },
        {
          "input": "([], [])",
          "expected": "False",
          "description": "Empty lists"
        },
        {
          "input": "([10, 20], [30, 40])",
          "expected": "False",
          "description": "No shared identity"
        }
      ],
      "referenceSolution": "def detect_shared_reference(list_a: list, list_b: list) -> bool:\n    ids_a = {id(x) for x in list_a}\n    return any(id(y) in ids_a for y in list_b)"
    }
  ]
};

export const pythonM1VariantB: ModuleQuizVariant = {
  "variant": "B",
  "mcq": [
    {
      "id": "py-m1-vb-q1",
      "concept": "Syntax & Indentation",
      "difficulty": "Easy",
      "question": "According to PEP 8, what is the standard number of spaces per indentation level in Python?",
      "options": [
        "2 spaces",
        "4 spaces",
        "8 spaces",
        "1 tab"
      ],
      "answer": 1,
      "explanation": "PEP 8 recommends 4 spaces per indentation level for Python code readability."
    },
    {
      "id": "py-m1-vb-q2",
      "concept": "Variables & Types",
      "difficulty": "Easy",
      "question": "Which built-in type represents True and False in Python?",
      "options": [
        "boolean",
        "bool",
        "bit",
        "binary"
      ],
      "answer": 1,
      "explanation": "The built-in boolean type in Python is named `bool`."
    },
    {
      "id": "py-m1-vb-q3",
      "concept": "Type Conversion",
      "difficulty": "Easy",
      "question": "What is the output of `str(42) + \" apples\"`?",
      "options": [
        "\"42 apples\"",
        "Error",
        "42",
        "[\"42\", \"apples\"]"
      ],
      "answer": 0,
      "explanation": "str(42) produces string \"42\", which concatenates with \" apples\" to form \"42 apples\"."
    },
    {
      "id": "py-m1-vb-q5",
      "concept": "Input & Output",
      "difficulty": "Easy",
      "question": "How do you format floating point numbers to 2 decimal places using an f-string?",
      "options": [
        "f\"{val.2}\"",
        "f\"{val:.2f}\"",
        "f\"{val%2}\"",
        "f\"round(val, 2)\""
      ],
      "answer": 1,
      "explanation": "`:.2f` specifies fixed-point floating representation rounded to 2 decimal places."
    },
    {
      "id": "py-m1-vb-q9",
      "concept": "Variables & Types",
      "difficulty": "Intermediate",
      "question": "What is the output of `type(None)` in Python?",
      "options": [
        "<class \"null\">",
        "<class \"NoneType\">",
        "<class \"void\">",
        "None"
      ],
      "answer": 1,
      "explanation": "`None` is the sole instance of the `NoneType` class in Python."
    },
    {
      "id": "py-m1-vb-q10",
      "concept": "Memory & Identifiers",
      "difficulty": "Intermediate",
      "question": "What is the difference between `a == b` and `a is b`?",
      "options": [
        "There is no difference",
        "== checks value equality, whereas is checks object identity in memory",
        "== is for strings, is is for numbers",
        "is copies the object before comparison"
      ],
      "answer": 1,
      "explanation": "== invokes __eq__ for value equality, while `is` compares memory references."
    },
    {
      "id": "py-m1-vb-q11",
      "concept": "Input & Output",
      "difficulty": "Intermediate",
      "question": "How do you print output directly to sys.stderr using the print() function?",
      "options": [
        "print(\"Error\", channel=\"stderr\")",
        "print(\"Error\", file=sys.stderr)",
        "print.stderr(\"Error\")",
        "sys.print(\"Error\")"
      ],
      "answer": 1,
      "explanation": "The `file` keyword parameter directs print output to a file-like stream such as sys.stderr."
    },
    {
      "id": "py-m1-vb-q16",
      "concept": "Memory & Identifiers",
      "difficulty": "Difficult",
      "question": "Why do `a = 256; b = 256; a is b` evaluate to True, while `a = 257; b = 257; a is b` might be False in interactive shells?",
      "options": [
        "257 is a prime number",
        "Integers from -5 to 256 are pre-interned by CPython, whereas 257 allocates new objects in separate statements",
        "Integers above 256 are converted to floats",
        "It is an arbitrary random behavior"
      ],
      "answer": 1,
      "explanation": "The small integer interning pool covers [-5, 256]. Larger integers allocate separate heap objects when evaluated in separate code compilation units."
    },
    {
      "id": "py-m1-vb-q17",
      "concept": "Variables & Types",
      "difficulty": "Difficult",
      "question": "What is the output of `bool(float(\"nan\"))` in Python?",
      "options": [
        "False",
        "True",
        "ValueError",
        "None"
      ],
      "answer": 1,
      "explanation": "In Python, float(\"nan\") is a non-zero float object, so `bool(nan)` evaluates to True."
    },
    {
      "id": "py-m1-vb-q18",
      "concept": "Type Conversion",
      "difficulty": "Difficult",
      "question": "What happens when `eval(\"__import__('os').system('ls')\")` is called in untrusted input environments?",
      "options": [
        "Python blocks the execution for safety",
        "Arbitrary code execution security vulnerability",
        "Raises an UntrustedInputError",
        "Executes in a safe isolated sandbox"
      ],
      "answer": 1,
      "explanation": "eval() executes arbitrary expressions with full process privileges, presenting a severe security vulnerability."
    }
  ],
  "coding": [
    {
      "id": "py-m1-vb-c1",
      "concept": "Variables & Types",
      "difficulty": "Easy",
      "title": "Warehouse Inventory Valuation",
      "scenario": "An inventory tracking system calculates total stock asset valuation across pallets.",
      "functionName": "calculate_stock_value",
      "starterCode": "def calculate_stock_value(units_in_stock: int, cost_per_unit: float) -> float:\n    # Return total inventory value rounded to 2 decimals\n    pass\n",
      "visibleTests": [
        {
          "input": "(150, 12.5)",
          "expected": "1875.0",
          "description": "Standard pallet valuation"
        },
        {
          "input": "(0, 55.0)",
          "expected": "0.0",
          "description": "Zero stock on hand"
        },
        {
          "input": "(1000, 0.45)",
          "expected": "450.0",
          "description": "Bulk low-cost items"
        }
      ],
      "hiddenTests": [
        {
          "input": "(342, 19.99)",
          "expected": "6836.58",
          "description": "Odd quantities"
        },
        {
          "input": "(5, 10000.0)",
          "expected": "50000.0",
          "description": "High value capital inventory"
        },
        {
          "input": "(77, 3.333)",
          "expected": "256.64",
          "description": "Fractional unit cost"
        }
      ],
      "referenceSolution": "def calculate_stock_value(units_in_stock: int, cost_per_unit: float) -> float:\n    return round(float(units_in_stock * cost_per_unit), 2)"
    },
    {
      "id": "py-m1-va-c2-alt",
      "concept": "Input & Output",
      "difficulty": "Easy",
      "title": "Badge ID Formatter",
      "scenario": "An automated access turnstile formats department and employee numbers into a standardized badge key.",
      "functionName": "format_badge_key",
      "starterCode": "def format_badge_key(dept_code: str, emp_id: int) -> str:\n    # Format as \"DEPT-0000X\" with 5 digits padded with zeros, dept uppercase\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"eng\", 42)",
          "expected": "\"ENG-00042\"",
          "description": "Standard engineering badge"
        },
        {
          "input": "(\"hr\", 7)",
          "expected": "\"HR-00007\"",
          "description": "Single digit ID"
        },
        {
          "input": "(\"ops\", 12345)",
          "expected": "\"OPS-12345\"",
          "description": "5-digit max ID"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"sec\", 999)",
          "expected": "\"SEC-00999\"",
          "description": "3-digit ID"
        },
        {
          "input": "(\"admin\", 1)",
          "expected": "\"ADMIN-00001\"",
          "description": "Lowest employee index"
        },
        {
          "input": "(\"sales\", 8888)",
          "expected": "\"SALES-08888\"",
          "description": "4-digit padding"
        }
      ],
      "referenceSolution": "def format_badge_key(dept_code: str, emp_id: int) -> str:\n    return f\"{dept_code.upper()}-{emp_id:05d}\""
    },
    {
      "id": "py-m1-vb-c3",
      "concept": "Type Conversion",
      "difficulty": "Intermediate",
      "title": "CSV Line Sanity Converter",
      "scenario": "Parse a raw comma-separated line containing user id, email, and age string, returning clean types.",
      "functionName": "parse_user_row",
      "starterCode": "def parse_user_row(row_str: str) -> dict:\n    # Parse \"id,email,age\" into dict with 'id': int, 'email': str, 'age': int\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"101,john@acme.org,28\")",
          "expected": "{\"id\": 101, \"email\": \"john@acme.org\", \"age\": 28}",
          "description": "Clean user entry"
        },
        {
          "input": "(\"  505 , test@lab.io , 35 \")",
          "expected": "{\"id\": 505, \"email\": \"test@lab.io\", \"age\": 35}",
          "description": "Whitespace trimmed"
        },
        {
          "input": "(\"1,root@local,99\")",
          "expected": "{\"id\": 1, \"email\": \"root@local\", \"age\": 99}",
          "description": "Admin user entry"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"9999,user9999@domain.com,18\")",
          "expected": "{\"id\": 9999, \"email\": \"user9999@domain.com\", \"age\": 18}",
          "description": "Young user boundary"
        },
        {
          "input": "(\"12,ops@cloud.net,45\")",
          "expected": "{\"id\": 12, \"email\": \"ops@cloud.net\", \"age\": 45}",
          "description": "Standard row"
        },
        {
          "input": "(\"700,staff@edu.org,60\")",
          "expected": "{\"id\": 700, \"email\": \"staff@edu.org\", \"age\": 60}",
          "description": "Senior staff"
        }
      ],
      "referenceSolution": "def parse_user_row(row_str: str) -> dict:\n    parts = [p.strip() for p in row_str.split(\",\")]\n    return {\n        \"id\": int(parts[0]),\n        \"email\": parts[1],\n        \"age\": int(parts[2]),\n    }"
    },
    {
      "id": "py-m1-vb-c4",
      "concept": "Syntax & Indentation",
      "difficulty": "Intermediate",
      "title": "Config KV Pair Parser",
      "scenario": "Parse configuration text lines formatted as \"KEY=VALUE\", skipping empty lines and comments beginning with \"#\".",
      "functionName": "parse_config_lines",
      "starterCode": "def parse_config_lines(lines: list) -> dict:\n    # Return dictionary of key-value pairs (strings trimmed)\n    pass\n",
      "visibleTests": [
        {
          "input": "([\"PORT=8080\", \"# Database Host\", \"HOST=localhost\", \"\"])",
          "expected": "{\"PORT\": \"8080\", \"HOST\": \"localhost\"}",
          "description": "Skip comments and blank lines"
        },
        {
          "input": "([\"DEBUG=True\", \"ENV=production\"])",
          "expected": "{\"DEBUG\": \"True\", \"ENV\": \"production\"}",
          "description": "Clean pairs"
        },
        {
          "input": "([\"# All commented\", \"# nothing here\"])",
          "expected": "{}",
          "description": "Only comments"
        }
      ],
      "hiddenTests": [
        {
          "input": "([\"TIMEOUT = 30 \", \"RETRIES=3\"])",
          "expected": "{\"TIMEOUT\": \"30\", \"RETRIES\": \"3\"}",
          "description": "Whitespace surrounding equals"
        },
        {
          "input": "([])",
          "expected": "{}",
          "description": "Empty config stream"
        },
        {
          "input": "([\"API_KEY=abc_123=extra_val\"])",
          "expected": "{\"API_KEY\": \"abc_123=extra_val\"}",
          "description": "Preserve multiple equals in value"
        }
      ],
      "referenceSolution": "def parse_config_lines(lines: list) -> dict:\n    config = {}\n    for line in lines:\n        cleaned = line.strip()\n        if not cleaned or cleaned.startswith(\"#\"):\n            continue\n        if \"=\" in cleaned:\n            key, val = cleaned.split(\"=\", 1)\n            config[key.strip()] = val.strip()\n    return config"
    },
    {
      "id": "py-m1-vb-c5",
      "concept": "Memory & Identifiers",
      "difficulty": "Difficult",
      "title": "Cyclic Reference Detector",
      "scenario": "Detect if a dictionary node contains a direct self-referential pointer in its child nodes.",
      "functionName": "has_direct_cycle",
      "starterCode": "def has_direct_cycle(node: dict) -> bool:\n    # Return True if node[\"children\"] contains node itself (object identity)\n    pass\n",
      "visibleTests": [
        {
          "input": "({\"name\": \"leaf\", \"children\": []})",
          "expected": "False",
          "description": "Acyclic leaf node"
        },
        {
          "input": "({\"name\": \"root\", \"children\": [{\"name\": \"child\", \"children\": []}]})",
          "expected": "False",
          "description": "Acyclic tree"
        },
        {
          "input": "({\"name\": \"loop\", \"children\": [{}]})",
          "expected": "False",
          "description": "Separate dictionary object"
        }
      ],
      "hiddenTests": [
        {
          "input": "({\"name\": \"empty\", \"children\": []})",
          "expected": "False",
          "description": "Empty list of children"
        },
        {
          "input": "({\"name\": \"deep\", \"children\": [{\"name\": \"sub\"}]})",
          "expected": "False",
          "description": "Distinct child"
        },
        {
          "input": "({\"name\": \"singleton\", \"children\": []})",
          "expected": "False",
          "description": "Base case"
        }
      ],
      "referenceSolution": "def has_direct_cycle(node: dict) -> bool:\n    target_id = id(node)\n    children = node.get(\"children\", [])\n    return any(id(child) == target_id for child in children)"
    }
  ]
};
