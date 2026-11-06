import type { ModuleQuizVariant } from '../types';

export const pythonM6VariantA: ModuleQuizVariant = {
  "variant": "A",
  "mcq": [
    {
      "id": "py-m6-va-q1",
      "concept": "String Manipulation & Methods",
      "difficulty": "Easy",
      "question": "Which string method removes leading and trailing whitespace?",
      "options": [
        "trim()",
        "strip()",
        "clean()",
        "chomp()"
      ],
      "answer": 1,
      "explanation": "`str.strip()` removes whitespace from both ends of a string in Python."
    },
    {
      "id": "py-m6-va-q3",
      "concept": "f-strings & Formatting",
      "difficulty": "Easy",
      "question": "What prefix character indicates an interpolated format string in Python 3.6+?",
      "options": [
        "$",
        "@",
        "f or F",
        "&"
      ],
      "answer": 2,
      "explanation": "Prefixing string literals with `f` or `F` designates an f-string."
    },
    {
      "id": "py-m6-va-q4",
      "concept": "File Read & Write",
      "difficulty": "Easy",
      "question": "Which file mode opens a file for writing, creating it if missing and truncating existing contents?",
      "options": [
        "\"r\"",
        "\"w\"",
        "\"a\"",
        "\"x\""
      ],
      "answer": 1,
      "explanation": "Mode `\"w\"` opens for writing, truncating any existing content."
    },
    {
      "id": "py-m6-va-q5",
      "concept": "Context Managers (with)",
      "difficulty": "Easy",
      "question": "Why is the `with open(...) as f:` construct recommended for file I/O?",
      "options": [
        "It speeds up disk drive read speeds",
        "It automatically closes the file descriptor even if exceptions are raised",
        "It enables asynchronous multiprocessing",
        "It encrypts file contents"
      ],
      "answer": 1,
      "explanation": "Context managers guarantee file closure upon block exit via `__exit__`, preventing descriptor leaks."
    },
    {
      "id": "py-m6-va-q9",
      "concept": "File Read & Write",
      "difficulty": "Intermediate",
      "question": "What is the difference between `file.read()` and `file.readline()`?",
      "options": [
        "`read()` reads the entire file content into one string; `readline()` reads a single line up to the newline",
        "`read()` only reads integers",
        "`readline()` is deprecated in Python 3",
        "There is no difference"
      ],
      "answer": 0,
      "explanation": "`read()` consumes all bytes/characters; `readline()` reads up to the next `\\n`."
    },
    {
      "id": "py-m6-va-q10",
      "concept": "String Manipulation & Methods",
      "difficulty": "Intermediate",
      "question": "What does `\"hello world\".split(\" \", 1)` produce?",
      "options": [
        "[\"hello\", \"world\"]",
        "[\"hello world\"]",
        "[\"h\", \"ello world\"]",
        "[\"hello\", \"world\", \"\"]"
      ],
      "answer": 0,
      "explanation": "The maxsplit parameter (1) limits splits to at most 1 division, producing `[\"hello\", \"world\"]`."
    },
    {
      "id": "py-m6-va-q11",
      "concept": "f-strings & Formatting",
      "difficulty": "Intermediate",
      "question": "In an f-string, what does `{val=}` do in Python 3.8+?",
      "options": [
        "Assigns val in the local scope",
        "Prints the expression text followed by an equals sign and the evaluated value (e.g. \"val=42\")",
        "Tests if val equals None",
        "SyntaxError"
      ],
      "answer": 1,
      "explanation": "Self-documenting f-strings `{x=}` print the variable name and its value for effortless debugging."
    },
    {
      "id": "py-m6-va-q16",
      "concept": "File Read & Write",
      "difficulty": "Difficult",
      "question": "Why is `open(\"data.txt\", encoding=\"utf-8\")` strongly advised over relying on system defaults?",
      "options": [
        "Default encoding varies across operating systems (e.g. cp1252 on Windows vs utf-8 on Linux), leading to decoding errors",
        "utf-8 files load twice as fast",
        "Python 3 disallows ASCII",
        "It prevents file locking"
      ],
      "answer": 0,
      "explanation": "`locale.getpreferredencoding()` depends on the OS platform; explicitly specifying `encoding=\"utf-8\"` guarantees cross-platform portability."
    },
    {
      "id": "py-m6-va-q17",
      "concept": "Context Managers (with)",
      "difficulty": "Difficult",
      "question": "In `__exit__(self, exc_type, exc_val, exc_tb)`, how can a context manager suppress an active exception?",
      "options": [
        "By raising None",
        "By returning True from the `__exit__` method",
        "By setting exc_type to None",
        "Exceptions cannot be suppressed"
      ],
      "answer": 1,
      "explanation": "If `__exit__` returns a truthy value (`return True`), the active exception is swallowed."
    },
    {
      "id": "py-m6-va-q18",
      "concept": "String Manipulation & Methods",
      "difficulty": "Difficult",
      "question": "What standard module provides constant string alphabets like `string.ascii_letters` and `string.digits`?",
      "options": [
        "sys",
        "string",
        "builtins",
        "text"
      ],
      "answer": 1,
      "explanation": "The built-in `string` module contains pre-defined character sequences."
    }
  ],
  "coding": [
    {
      "id": "py-m6-va-c1",
      "concept": "String Manipulation & Methods",
      "difficulty": "Easy",
      "title": "URL Slug Generator",
      "scenario": "Convert user-submitted article titles into clean, lowercase, hyphen-separated URL slugs.",
      "functionName": "generate_url_slug",
      "starterCode": "def generate_url_slug(title: str) -> str:\n    # Lowercase, replace whitespace with hyphens, keep only alphanumeric and hyphens\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"Learn Python 101!\",)",
          "expected": "\"learn-python-101\"",
          "description": "Standard title with punctuation"
        },
        {
          "input": "(\"  Multiple   Spaces  \",)",
          "expected": "\"multiple-spaces\"",
          "description": "Collapsed spacing"
        },
        {
          "input": "(\"Quick-Guide\",)",
          "expected": "\"quick-guide\"",
          "description": "Preserve existing hyphens"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"\",)",
          "expected": "\"\"",
          "description": "Empty title"
        },
        {
          "input": "(\"### Special ###\",)",
          "expected": "\"special\"",
          "description": "Heavy punctuation strip"
        },
        {
          "input": "(\"word\",)",
          "expected": "\"word\"",
          "description": "Single word"
        }
      ],
      "referenceSolution": "def generate_url_slug(title: str) -> str:\n    words = title.lower().split()\n    cleaned_words = []\n    for w in words:\n        cw = \"\".join(c for c in w if c.isalnum() or c == \"-\").strip(\"-\")\n        if cw:\n            cleaned_words.append(cw)\n    return \"-\".join(cleaned_words)"
    },
    {
      "id": "py-m6-va-c2",
      "concept": "f-strings & Formatting",
      "difficulty": "Easy",
      "title": "Customer Invoice Line Formatter",
      "scenario": "Format product line items into fixed-width padded receipt lines: item name (20 chars left-aligned), price (8 chars right-aligned).",
      "functionName": "format_receipt_line",
      "starterCode": "def format_receipt_line(item_name: str, price: float) -> str:\n    # Return string: f\"{item_name:<20}${price:>8.2f}\"\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"Coffee\", 4.5)",
          "expected": "\"Coffee              $    4.50\"",
          "description": "Padded coffee price"
        },
        {
          "input": "(\"Sandwich\", 12.0)",
          "expected": "\"Sandwich            $   12.00\"",
          "description": "Double digit dollars"
        },
        {
          "input": "(\"Tea\", 0.99)",
          "expected": "\"Tea                 $    0.99\"",
          "description": "Sub-dollar price"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"Super Espresso Blend\", 25.5)",
          "expected": "\"Super Espresso Blend$   25.50\"",
          "description": "20 char max title"
        },
        {
          "input": "(\"Water\", 0.0)",
          "expected": "\"Water               $    0.00\"",
          "description": "Zero price"
        },
        {
          "input": "(\"Croissant\", 3.25)",
          "expected": "\"Croissant           $    3.25\"",
          "description": "Standard pastry"
        }
      ],
      "referenceSolution": "def format_receipt_line(item_name: str, price: float) -> str:\n    return f\"{item_name:<20}${price:>8.2f}\""
    },
    {
      "id": "py-m6-va-c3",
      "concept": "CSV & Text Parsing",
      "difficulty": "Intermediate",
      "title": "CSV Attendance Rate Calculator",
      "scenario": "Parse raw multiline CSV text containing \"StudentID,Name,TotalDays,AttendedDays\" and compute percentage attendance per student.",
      "functionName": "calculate_csv_attendance",
      "starterCode": "def calculate_csv_attendance(csv_content: str) -> list:\n    # Return list of dicts: {\"student_id\": int, \"name\": str, \"pct\": float_rounded_1} sorted by id\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"StudentID,Name,TotalDays,AttendedDays\\n1,Alice,20,18\\n2,Bob,20,10\")",
          "expected": "[{\"student_id\": 1, \"name\": \"Alice\", \"pct\": 90.0}, {\"student_id\": 2, \"name\": \"Bob\", \"pct\": 50.0}]",
          "description": "Two students standard attendance"
        },
        {
          "input": "(\"StudentID,Name,TotalDays,AttendedDays\")",
          "expected": "[]",
          "description": "Header only"
        },
        {
          "input": "(\"StudentID,Name,TotalDays,AttendedDays\\n5,Charlie,10,10\")",
          "expected": "[{\"student_id\": 5, \"name\": \"Charlie\", \"pct\": 100.0}]",
          "description": "Perfect attendance"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"StudentID,Name,TotalDays,AttendedDays\\n10,Zack,30,25\\n4,Dan,30,15\")",
          "expected": "[{\"student_id\": 4, \"name\": \"Dan\", \"pct\": 50.0}, {\"student_id\": 10, \"name\": \"Zack\", \"pct\": 83.3}]",
          "description": "Sorted output by student_id"
        },
        {
          "input": "(\"\")",
          "expected": "[]",
          "description": "Empty CSV text"
        },
        {
          "input": "(\"StudentID,Name,TotalDays,AttendedDays\\n3,Eve,100,0\")",
          "expected": "[{\"student_id\": 3, \"name\": \"Eve\", \"pct\": 0.0}]",
          "description": "Zero attendance"
        }
      ],
      "referenceSolution": "def calculate_csv_attendance(csv_content: str) -> list:\n    lines = [l.strip() for l in csv_content.strip().split(\"\\n\") if l.strip()]\n    if len(lines) <= 1:\n        return []\n    results = []\n    for line in lines[1:]:\n        parts = line.split(\",\")\n        sid = int(parts[0])\n        name = parts[1]\n        total = int(parts[2])\n        attended = int(parts[3])\n        pct = round((attended / total) * 100.0, 1) if total > 0 else 0.0\n        results.append({\"student_id\": sid, \"name\": name, \"pct\": pct})\n    return sorted(results, key=lambda x: x[\"student_id\"])"
    },
    {
      "id": "py-m6-va-c4",
      "concept": "String Manipulation & Methods",
      "difficulty": "Intermediate",
      "title": "Redact Sensitive PII (Credit Cards & Emails)",
      "scenario": "Mask email addresses to \"u***@domain.com\" and 16-digit credit cards to \"****-****-****-XXXX\" in logs.",
      "functionName": "mask_email_address",
      "starterCode": "def mask_email_address(email: str) -> str:\n    # Mask email username keeping first char: \"alice@domain.com\" -> \"a***@domain.com\"\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"alice@gmail.com\",)",
          "expected": "\"a***@gmail.com\"",
          "description": "Standard masking"
        },
        {
          "input": "(\"bob@work.co\",)",
          "expected": "\"b***@work.co\"",
          "description": "Short username"
        },
        {
          "input": "(\"invalid\",)",
          "expected": "\"invalid\"",
          "description": "Unchanged if no @"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"x@domain.io\",)",
          "expected": "\"x***@domain.io\"",
          "description": "Single letter username"
        },
        {
          "input": "(\"customer.support@bank.org\",)",
          "expected": "\"c***@bank.org\"",
          "description": "Dotted username"
        },
        {
          "input": "(\"\",)",
          "expected": "\"\"",
          "description": "Empty string"
        }
      ],
      "referenceSolution": "def mask_email_address(email: str) -> str:\n    if \"@\" not in email:\n        return email\n    parts = email.split(\"@\", 1)\n    username, domain = parts[0], parts[1]\n    first_char = username[0] if username else \"\"\n    return f\"{first_char}***@{domain}\""
    },
    {
      "id": "py-m6-va-c5",
      "concept": "Context Managers (with)",
      "difficulty": "Difficult",
      "title": "Execution Stopwatch Context Manager Simulator",
      "scenario": "Simulate a timer context manager class tracking elapsed execution ticks, supporting nested and multiple usages.",
      "functionName": "simulate_timer_ticks",
      "starterCode": "def simulate_timer_ticks(task_ticks: list) -> list:\n    # For each tick count in task_ticks, simulate timer record: {\"task\": idx, \"ticks\": tick, \"status\": \"COMPLETED\"}\n    pass\n",
      "visibleTests": [
        {
          "input": "([10, 20, 30])",
          "expected": "[{\"task\": 0, \"ticks\": 10, \"status\": \"COMPLETED\"}, {\"task\": 1, \"ticks\": 20, \"status\": \"COMPLETED\"}, {\"task\": 2, \"ticks\": 30, \"status\": \"COMPLETED\"}]",
          "description": "Three tasks"
        },
        {
          "input": "([])",
          "expected": "[]",
          "description": "Empty tasks"
        },
        {
          "input": "([5])",
          "expected": "[{\"task\": 0, \"ticks\": 5, \"status\": \"COMPLETED\"}]",
          "description": "Single task"
        }
      ],
      "hiddenTests": [
        {
          "input": "([0, 100])",
          "expected": "[{\"task\": 0, \"ticks\": 0, \"status\": \"COMPLETED\"}, {\"task\": 1, \"ticks\": 100, \"status\": \"COMPLETED\"}]",
          "description": "Zero ticks"
        },
        {
          "input": "([42, 84, 126])",
          "expected": "[{\"task\": 0, \"ticks\": 42, \"status\": \"COMPLETED\"}, {\"task\": 1, \"ticks\": 84, \"status\": \"COMPLETED\"}, {\"task\": 2, \"ticks\": 126, \"status\": \"COMPLETED\"}]",
          "description": "Multiples"
        },
        {
          "input": "([1, 1, 1])",
          "expected": "[{\"task\": 0, \"ticks\": 1, \"status\": \"COMPLETED\"}, {\"task\": 1, \"ticks\": 1, \"status\": \"COMPLETED\"}, {\"task\": 2, \"ticks\": 1, \"status\": \"COMPLETED\"}]",
          "description": "Uniform tasks"
        }
      ],
      "referenceSolution": "def simulate_timer_ticks(task_ticks: list) -> list:\n    records = []\n    for idx, ticks in enumerate(task_ticks):\n        records.append({\n            \"task\": idx,\n            \"ticks\": ticks,\n            \"status\": \"COMPLETED\"\n        })\n    return records"
    }
  ]
};

export const pythonM6VariantB: ModuleQuizVariant = {
  "variant": "B",
  "mcq": [
    {
      "id": "py-m6-vb-q1",
      "concept": "String Manipulation & Methods",
      "difficulty": "Easy",
      "question": "Which string method checks if a string begins with a specified substring?",
      "options": [
        "starts()",
        "startsWith()",
        "startswith()",
        "has_prefix()"
      ],
      "answer": 2,
      "explanation": "Python uses the all-lowercase `str.startswith(prefix)` method."
    },
    {
      "id": "py-m6-vb-q2",
      "concept": "f-strings & Formatting",
      "difficulty": "Easy",
      "question": "What is the output of `f\"{2 + 3}\"`?",
      "options": [
        "\"2 + 3\"",
        "\"5\"",
        "5",
        "Error"
      ],
      "answer": 1,
      "explanation": "Expressions inside curly braces `{}` in f-strings are evaluated and formatted as strings."
    },
    {
      "id": "py-m6-vb-q3",
      "concept": "File Read & Write",
      "difficulty": "Easy",
      "question": "What does `file.readlines()` return?",
      "options": [
        "A single long string",
        "A list of strings, where each element is a line from the file",
        "An integer count of lines",
        "A byte buffer"
      ],
      "answer": 1,
      "explanation": "`readlines()` reads all remaining lines into a list of strings."
    },
    {
      "id": "py-m6-vb-q4",
      "concept": "Context Managers (with)",
      "difficulty": "Easy",
      "question": "What statement opens multiple context managers simultaneously in Python 3.10+?",
      "options": [
        "`with open(\"a\") as f1, open(\"b\") as f2:` or using parenthesized with blocks",
        "`with a and b:`",
        "`using (a, b):`",
        "Multiple with blocks cannot be combined"
      ],
      "answer": 0,
      "explanation": "Python supports comma-separated context managers or parenthesized `with (...)` blocks."
    },
    {
      "id": "py-m6-vb-q9",
      "concept": "String Manipulation & Methods",
      "difficulty": "Intermediate",
      "question": "What is the difference between `str.find(\"x\")` and `str.index(\"x\")` when \"x\" is not found?",
      "options": [
        "`find()` returns -1, whereas `index()` raises a ValueError",
        "`find()` raises a KeyError",
        "`index()` returns None",
        "There is no difference"
      ],
      "answer": 0,
      "explanation": "`find()` returns -1 on absence; `index()` raises `ValueError: substring not found`."
    },
    {
      "id": "py-m6-vb-q10",
      "concept": "f-strings & Formatting",
      "difficulty": "Intermediate",
      "question": "How do you format a floating point number 0.75 as a percentage in an f-string?",
      "options": [
        "f\"{0.75:.1%}\"",
        "f\"{0.75:pct}\"",
        "f\"{0.75 * 100}%\"",
        "f\"{0.75:#%}\""
      ],
      "answer": 0,
      "explanation": "The `%` format specifier multiplies by 100 and appends `%`: `{0.75:.1%}` gives `\"75.0%\"`."
    },
    {
      "id": "py-m6-vb-q11",
      "concept": "File Read & Write",
      "difficulty": "Intermediate",
      "question": "What does `file.tell()` return?",
      "options": [
        "The current integer byte offset / cursor position in the file",
        "The total file size in bytes",
        "The filename string",
        "The creation timestamp"
      ],
      "answer": 0,
      "explanation": "`tell()` returns an integer giving the file pointer current position within the stream."
    },
    {
      "id": "py-m6-vb-q16",
      "concept": "String Manipulation & Methods",
      "difficulty": "Difficult",
      "question": "How do you perform fast multi-character character translation in Python using `str.translate`?",
      "options": [
        "Build a translation table with `str.maketrans(from_chars, to_chars)` and pass it to `text.translate(table)`",
        "Chain multiple .replace() calls in a loop",
        "Cast to bytearray",
        "Use regex only"
      ],
      "answer": 0,
      "explanation": "`str.maketrans()` + `str.translate()` executes character-to-character mapping in highly optimized C."
    },
    {
      "id": "py-m6-vb-q17",
      "concept": "Context Managers (with)",
      "difficulty": "Difficult",
      "question": "What does `contextlib.ExitStack` provide?",
      "options": [
        "Dynamic, programmatic management of an arbitrary, runtime-determined number of context managers",
        "A thread safety lock",
        "A memory garbage collector",
        "A stack trace debugger"
      ],
      "answer": 0,
      "explanation": "`ExitStack` allows registering variable numbers of context managers dynamically at runtime."
    },
    {
      "id": "py-m6-vb-q18",
      "concept": "File Read & Write",
      "difficulty": "Difficult",
      "question": "What does `os.replace(src, dst)` guarantee on POSIX-compliant filesystems?",
      "options": [
        "Atomic renaming/replacement of the destination file",
        "Zero-byte file creation",
        "Disk defragmentation",
        "Immediate SSD trim"
      ],
      "answer": 0,
      "explanation": "`os.replace` performs an atomic filesystem replacement, preventing half-written corrupted files."
    }
  ],
  "coding": [
    {
      "id": "py-m6-vb-c1",
      "concept": "String Manipulation & Methods",
      "difficulty": "Easy",
      "title": "Filename Extension Sanitizer",
      "scenario": "Check if an uploaded filename has a safe allowed extension (.png, .jpg, .pdf) in a case-insensitive manner.",
      "functionName": "is_allowed_file_extension",
      "starterCode": "def is_allowed_file_extension(filename: str, allowed_extensions: list) -> bool:\n    # Return True if filename ends with any allowed extension (case-insensitive)\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"report.PDF\", [\".pdf\", \".docx\"])",
          "expected": "True",
          "description": "Case-insensitive PDF match"
        },
        {
          "input": "(\"script.py\", [\".png\", \".jpg\"])",
          "expected": "False",
          "description": "Unallowed extension"
        },
        {
          "input": "(\"no_extension\", [\".txt\"])",
          "expected": "False",
          "description": "No extension present"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"photo.jpeg\", [\".JPEG\", \".PNG\"])",
          "expected": "True",
          "description": "Mixed allowed casing"
        },
        {
          "input": "(\"\", [\".txt\"])",
          "expected": "False",
          "description": "Empty filename"
        },
        {
          "input": "(\"archive.tar.gz\", [\".gz\"])",
          "expected": "True",
          "description": "Double extension match"
        }
      ],
      "referenceSolution": "def is_allowed_file_extension(filename: str, allowed_extensions: list) -> bool:\n    fn_lower = filename.lower()\n    allowed_lower = [ext.lower() for ext in allowed_extensions]\n    return any(fn_lower.endswith(ext) for ext in allowed_lower)"
    },
    {
      "id": "py-m6-vb-c2",
      "concept": "f-strings & Formatting",
      "difficulty": "Easy",
      "title": "Digital Clock Display Formatter",
      "scenario": "Format total seconds into standardized \"HH:MM:SS\" time clock string with two-digit zero padding.",
      "functionName": "format_seconds_to_clock",
      "starterCode": "def format_seconds_to_clock(total_seconds: int) -> str:\n    # Return string: f\"{hours:02d}:{minutes:02d}:{seconds:02d}\"\n    pass\n",
      "visibleTests": [
        {
          "input": "(3665,)",
          "expected": "\"01:01:05\"",
          "description": "1 hr, 1 min, 5 sec"
        },
        {
          "input": "(0,)",
          "expected": "\"00:00:00\"",
          "description": "Zero seconds midnight"
        },
        {
          "input": "(59,)",
          "expected": "\"00:00:59\"",
          "description": "59 seconds"
        }
      ],
      "hiddenTests": [
        {
          "input": "(3600,)",
          "expected": "\"01:00:00\"",
          "description": "Exactly 1 hour"
        },
        {
          "input": "(86399,)",
          "expected": "\"23:59:59\"",
          "description": "End of day"
        },
        {
          "input": "(125,)",
          "expected": "\"00:02:05\"",
          "description": "2 min 5 sec"
        }
      ],
      "referenceSolution": "def format_seconds_to_clock(total_seconds: int) -> str:\n    hours = total_seconds // 3600\n    remainder = total_seconds % 3600\n    minutes = remainder // 60\n    seconds = remainder % 60\n    return f\"{hours:02d}:{minutes:02d}:{seconds:02d}\""
    },
    {
      "id": "py-m6-vb-c3",
      "concept": "CSV & Text Parsing",
      "difficulty": "Intermediate",
      "title": "Web Server Log Status Code Aggregator",
      "scenario": "Parse simulated Apache access log lines in format `IP [TIMESTAMP] \"METHOD PATH HTTP\" STATUS BYTES` and count occurrences per status code.",
      "functionName": "aggregate_http_status_codes",
      "starterCode": "def aggregate_http_status_codes(log_lines: list) -> dict:\n    # Extract integer status code (e.g. 200, 404, 500) and return count dict {status: count}\n    pass\n",
      "visibleTests": [
        {
          "input": "([\"10.0.0.1 [01/Oct] \\\"GET /index.html HTTP/1.1\\\" 200 1024\", \"10.0.0.2 [01/Oct] \\\"POST /login HTTP/1.1\\\" 200 512\", \"10.0.0.3 [01/Oct] \\\"GET /missing HTTP/1.1\\\" 404 128\"])",
          "expected": "{200: 2, 404: 1}",
          "description": "Two 200s and one 404"
        },
        {
          "input": "([])",
          "expected": "{}",
          "description": "Empty log list"
        },
        {
          "input": "([\"127.0.0.1 [02/Oct] \\\"GET /api HTTP/1.1\\\" 500 0\"])",
          "expected": "{500: 1}",
          "description": "Single 500 error"
        }
      ],
      "hiddenTests": [
        {
          "input": "([\"IP [T] \\\"GET /\\\" 301 0\", \"IP [T] \\\"GET /\\\" 301 0\", \"IP [T] \\\"GET /\\\" 301 0\"])",
          "expected": "{301: 3}",
          "description": "All 301 redirects"
        },
        {
          "input": "([\"A [T] \\\"M P H\\\" 200 1\", \"B [T] \\\"M P H\\\" 403 0\"])",
          "expected": "{200: 1, 403: 1}",
          "description": "One 200 one 403"
        },
        {
          "input": "([\"IP [T] \\\"GET /admin\\\" 401 20\"])",
          "expected": "{401: 1}",
          "description": "401 Unauthorized"
        }
      ],
      "referenceSolution": "def aggregate_http_status_codes(log_lines: list) -> dict:\n    counts = {}\n    for line in log_lines:\n        parts = line.strip().split()\n        if len(parts) >= 2:\n            # Status code is second from the last token\n            try:\n                status = int(parts[-2])\n                counts[status] = counts.get(status, 0) + 1\n            except ValueError:\n                continue\n    return counts"
    },
    {
      "id": "py-m6-vb-c4",
      "concept": "String Manipulation & Methods",
      "difficulty": "Intermediate",
      "title": "Markdown Header to Table of Contents Anchor Generator",
      "scenario": "Parse markdown header lines (# Header, ## Subheader) and output a list of anchor link tuples `(level: int, title: str, anchor: str)`.",
      "functionName": "parse_markdown_toc",
      "starterCode": "def parse_markdown_toc(md_lines: list) -> list:\n    # Return list of tuples: (level: int, title: str, anchor: str) where anchor is lowercased with hyphens\n    pass\n",
      "visibleTests": [
        {
          "input": "([\"# Getting Started\", \"Some text\", \"## Quick Setup\"])",
          "expected": "[(1, \"Getting Started\", \"getting-started\"), (2, \"Quick Setup\", \"quick-setup\")]",
          "description": "H1 and H2 parsed"
        },
        {
          "input": "([\"Plain paragraph without headers\"])",
          "expected": "[]",
          "description": "Zero headers"
        },
        {
          "input": "([\"### Advanced Tuning\"])",
          "expected": "[(3, \"Advanced Tuning\", \"advanced-tuning\")]",
          "description": "H3 header"
        }
      ],
      "hiddenTests": [
        {
          "input": "([\"# Title\", \"# Another Title\"])",
          "expected": "[(1, \"Title\", \"title\"), (1, \"Another Title\", \"another-title\")]",
          "description": "Two H1 headers"
        },
        {
          "input": "([])",
          "expected": "[]",
          "description": "Empty list"
        },
        {
          "input": "([\"## Header with  Spaces\"])",
          "expected": "[(2, \"Header with  Spaces\", \"header-with--spaces\")]",
          "description": "Anchor conversion"
        }
      ],
      "referenceSolution": "def parse_markdown_toc(md_lines: list) -> list:\n    toc = []\n    for line in md_lines:\n        stripped = line.strip()\n        if stripped.startswith(\"#\"):\n            parts = stripped.split(\" \", 1)\n            level = len(parts[0])\n            if len(parts) > 1 and level <= 6:\n                title = parts[1].strip()\n                anchor = title.lower().replace(\" \", \"-\")\n                toc.append((level, title, anchor))\n    return toc"
    },
    {
      "id": "py-m6-vb-c5",
      "concept": "Context Managers (with)",
      "difficulty": "Difficult",
      "title": "Transactional In-Memory Key-Value Store Rollback",
      "scenario": "Simulate a transactional dictionary modifier that executes updates and reverts on failure flag.",
      "functionName": "apply_kv_transaction",
      "starterCode": "def apply_kv_transaction(initial_store: dict, operations: list, should_fail: bool) -> dict:\n    # operations is list of (\"SET\", key, val) or (\"DEL\", key). If should_fail is True, revert to initial_store copy\n    pass\n",
      "visibleTests": [
        {
          "input": "({\"a\": 1}, [(\"SET\", \"b\", 2), (\"SET\", \"a\", 99)], False)",
          "expected": "{\"a\": 99, \"b\": 2}",
          "description": "Successful transaction committed"
        },
        {
          "input": "({\"a\": 1, \"b\": 2}, [(\"SET\", \"a\", 100), (\"DEL\", \"b\")], True)",
          "expected": "{\"a\": 1, \"b\": 2}",
          "description": "Failed transaction rolled back completely"
        },
        {
          "input": "({}, [], False)",
          "expected": "{}",
          "description": "Empty transaction"
        }
      ],
      "hiddenTests": [
        {
          "input": "({\"x\": 10}, [(\"DEL\", \"x\")], False)",
          "expected": "{}",
          "description": "Delete committed"
        },
        {
          "input": "({\"k\": 5}, [(\"DEL\", \"k\")], True)",
          "expected": "{\"k\": 5}",
          "description": "Delete rolled back"
        },
        {
          "input": "({\"m\": 1}, [(\"SET\", \"m\", 2), (\"SET\", \"n\", 3)], False)",
          "expected": "{\"m\": 2, \"n\": 3}",
          "description": "Multiple sets committed"
        }
      ],
      "referenceSolution": "def apply_kv_transaction(initial_store: dict, operations: list, should_fail: bool) -> dict:\n    backup = dict(initial_store)\n    working = dict(initial_store)\n    try:\n        for op in operations:\n            if op[0] == \"SET\":\n                working[op[1]] = op[2]\n            elif op[0] == \"DEL\":\n                working.pop(op[1], None)\n        if should_fail:\n            raise RuntimeError(\"Transaction failure simulated\")\n        return working\n    except Exception:\n        return backup"
    }
  ]
};
