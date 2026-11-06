import type { ModuleQuizVariant } from '../types';

export const pythonM4VariantA: ModuleQuizVariant = {
  "variant": "A",
  "mcq": [
    {
      "id": "py-m4-va-q1",
      "concept": "Lists & Slicing",
      "difficulty": "Easy",
      "question": "What is the result of `my_list[-1]` on a non-empty Python list?",
      "options": [
        "The first element",
        "The last element",
        "IndexError",
        "None"
      ],
      "answer": 1,
      "explanation": "Negative indexing starts from the end of the sequence; -1 accesses the final element."
    },
    {
      "id": "py-m4-va-q2",
      "concept": "Tuples & Immutability",
      "difficulty": "Easy",
      "question": "How do you create a single-element tuple in Python?",
      "options": [
        "(42)",
        "(42,)",
        "tuple(42)",
        "[42]"
      ],
      "answer": 1,
      "explanation": "A trailing comma `(42,)` is required; without it, `(42)` is parsed as an integer in parentheses."
    },
    {
      "id": "py-m4-va-q3",
      "concept": "Dictionaries & Hash Maps",
      "difficulty": "Easy",
      "question": "What method safely retrieves a dictionary value with a default fallback if the key is missing?",
      "options": [
        "my_dict.find(key, default)",
        "my_dict.get(key, default)",
        "my_dict.lookup(key)",
        "my_dict[key]"
      ],
      "answer": 1,
      "explanation": "`dict.get(key, default)` returns the default value instead of raising a KeyError."
    },
    {
      "id": "py-m4-va-q4",
      "concept": "Sets & Set Theory",
      "difficulty": "Easy",
      "question": "Which operation produces the union of two sets `a` and `b`?",
      "options": [
        "a & b",
        "a | b",
        "a ^ b",
        "a + b"
      ],
      "answer": 1,
      "explanation": "The pipe operator `a | b` or `a.union(b)` computes set union."
    },
    {
      "id": "py-m4-va-q9",
      "concept": "Dictionaries & Hash Maps",
      "difficulty": "Intermediate",
      "question": "What requirements must a Python object satisfy to be used as a dictionary key?",
      "options": [
        "It must be a string or integer",
        "It must be hashable (__hash__ and __eq__ implemented, immutable throughout its lifetime)",
        "It must be iterable",
        "It must inherit from dict"
      ],
      "answer": 1,
      "explanation": "Dict keys must be hashable, meaning they have a hash value that never changes and can be compared for equality."
    },
    {
      "id": "py-m4-va-q10",
      "concept": "Lists & Slicing",
      "difficulty": "Intermediate",
      "question": "What is the time complexity of appending an element to a Python list versus inserting at index 0?",
      "options": [
        "Append is O(1) amortized, insert at 0 is O(N)",
        "Both are O(1)",
        "Append is O(N), insert at 0 is O(1)",
        "Both are O(N)"
      ],
      "answer": 0,
      "explanation": "Appending adds to the tail in O(1) amortized; inserting at 0 shifts all existing N elements, requiring O(N) time."
    },
    {
      "id": "py-m4-va-q11",
      "concept": "Sets & Set Theory",
      "difficulty": "Intermediate",
      "question": "What is the difference between `set.remove(x)` and `set.discard(x)`?",
      "options": [
        "`remove` raises KeyError if x is missing; `discard` silently ignores missing elements",
        "`discard` removes all occurrences",
        "`remove` is O(N), discard is O(1)",
        "There is no difference"
      ],
      "answer": 0,
      "explanation": "`set.remove(item)` throws KeyError if the item is absent, while `set.discard(item)` does not."
    },
    {
      "id": "py-m4-va-q16",
      "concept": "Dictionaries & Hash Maps",
      "difficulty": "Difficult",
      "question": "How does CPython 3.6+ achieve both insertion-order preservation and compact memory usage in dicts?",
      "options": [
        "Using a linked list overlay on top of red-black trees",
        "Separating an indices array from a dense array of entries (PyDictKeysObject)",
        "Re-sorting keys upon every iteration",
        "Converting keys to binary trie nodes"
      ],
      "answer": 1,
      "explanation": "Raymond Hettinger compact dict design uses a sparse indices hash table pointing into a dense entries array."
    },
    {
      "id": "py-m4-va-q17",
      "concept": "Sets & Set Theory",
      "difficulty": "Difficult",
      "question": "What data structure is `frozenset` in Python and where is it useful?",
      "options": [
        "A thread-safe set wrapper",
        "An immutable, hashable set that can be used as a dictionary key or element of another set",
        "A sorted set backed by a B-tree",
        "A deprecated legacy type"
      ],
      "answer": 1,
      "explanation": "`frozenset` is immutable and implements `__hash__`, allowing sets of sets or frozenset dict keys."
    },
    {
      "id": "py-m4-va-q18",
      "concept": "List Comprehensions",
      "difficulty": "Difficult",
      "question": "What is the difference in execution between `[x for x in data]` and `(x for x in data)`?",
      "options": [
        "The brackets construct an eager in-memory list; parentheses produce a lazy generator expression yielding on demand",
        "Parentheses construct an immutable tuple",
        "There is no performance difference",
        "Parentheses run multi-threaded"
      ],
      "answer": 0,
      "explanation": "`(...)` creates a generator object that evaluates lazily, preserving memory over large datasets."
    }
  ],
  "coding": [
    {
      "id": "py-m4-va-c1",
      "concept": "Dictionaries & Hash Maps",
      "difficulty": "Easy",
      "title": "Store Product Inventory Lookup",
      "scenario": "Look up product stock count in an inventory catalog dictionary, returning 0 if not found.",
      "functionName": "get_product_stock",
      "starterCode": "def get_product_stock(inventory: dict, sku: str) -> int:\n    # Return current stock count for sku, or 0 if missing\n    pass\n",
      "visibleTests": [
        {
          "input": "({\"SKU101\": 25, \"SKU102\": 5}, \"SKU101\")",
          "expected": "25",
          "description": "Found in stock"
        },
        {
          "input": "({\"SKU101\": 25}, \"SKU999\")",
          "expected": "0",
          "description": "Missing SKU fallback"
        },
        {
          "input": "({}, \"ANY\")",
          "expected": "0",
          "description": "Empty inventory"
        }
      ],
      "hiddenTests": [
        {
          "input": "({\"A\": 100, \"B\": 200}, \"B\")",
          "expected": "200",
          "description": "Second key found"
        },
        {
          "input": "({\"ZERO\": 0}, \"ZERO\")",
          "expected": "0",
          "description": "Explicit zero in inventory"
        },
        {
          "input": "({\"X\": 1}, \"x\")",
          "expected": "0",
          "description": "Case sensitive key"
        }
      ],
      "referenceSolution": "def get_product_stock(inventory: dict, sku: str) -> int:\n    return inventory.get(sku, 0)"
    },
    {
      "id": "py-m4-va-c2",
      "concept": "Sets & Set Theory",
      "difficulty": "Easy",
      "title": "Unique Visitor Counter",
      "scenario": "Given a list of IP address strings from web server access logs, return the total count of unique visitors.",
      "functionName": "count_unique_visitors",
      "starterCode": "def count_unique_visitors(ip_logs: list) -> int:\n    # Return number of distinct IP addresses\n    pass\n",
      "visibleTests": [
        {
          "input": "([\"192.168.1.1\", \"10.0.0.1\", \"192.168.1.1\"])",
          "expected": "2",
          "description": "Duplicate filtered"
        },
        {
          "input": "([\"1.1.1.1\"])",
          "expected": "1",
          "description": "Single visitor"
        },
        {
          "input": "([])",
          "expected": "0",
          "description": "Zero logs"
        }
      ],
      "hiddenTests": [
        {
          "input": "([\"A\", \"B\", \"C\", \"D\"])",
          "expected": "4",
          "description": "All unique"
        },
        {
          "input": "([\"SAME\", \"SAME\", \"SAME\", \"SAME\"])",
          "expected": "1",
          "description": "Repeated IP"
        },
        {
          "input": "([\"10.0.0.1\", \"10.0.0.2\", \"10.0.0.1\", \"10.0.0.3\"])",
          "expected": "3",
          "description": "Three unique"
        }
      ],
      "referenceSolution": "def count_unique_visitors(ip_logs: list) -> int:\n    return len(set(ip_logs))"
    },
    {
      "id": "py-m4-va-c3",
      "concept": "List Comprehensions",
      "difficulty": "Intermediate",
      "title": "Active Subscription Billing Extractor",
      "scenario": "Extract account IDs of all customers whose subscription status is \"active\" and monthly fee > $20.",
      "functionName": "get_premium_active_accounts",
      "starterCode": "def get_premium_active_accounts(customers: list) -> list:\n    # customers is a list of dicts with 'id', 'status', 'fee'. Return sorted list of ids.\n    pass\n",
      "visibleTests": [
        {
          "input": "([{\"id\": 1, \"status\": \"active\", \"fee\": 25.0}, {\"id\": 2, \"status\": \"canceled\", \"fee\": 30.0}, {\"id\": 3, \"status\": \"active\", \"fee\": 15.0}])",
          "expected": "[1]",
          "description": "Only customer 1 matches active & fee > 20"
        },
        {
          "input": "([{\"id\": 10, \"status\": \"active\", \"fee\": 50.0}, {\"id\": 5, \"status\": \"active\", \"fee\": 40.0}])",
          "expected": "[5, 10]",
          "description": "Sorted output"
        },
        {
          "input": "([])",
          "expected": "[]",
          "description": "Empty customers"
        }
      ],
      "hiddenTests": [
        {
          "input": "([{\"id\": 99, \"status\": \"active\", \"fee\": 20.0}])",
          "expected": "[]",
          "description": "Strictly greater than 20 requirement"
        },
        {
          "input": "([{\"id\": 7, \"status\": \"ACTIVE\", \"fee\": 25.0}])",
          "expected": "[]",
          "description": "Exact lowercase \"active\""
        },
        {
          "input": "([{\"id\": 1, \"status\": \"active\", \"fee\": 20.01}])",
          "expected": "[1]",
          "description": "Fractional margin match"
        }
      ],
      "referenceSolution": "def get_premium_active_accounts(customers: list) -> list:\n    matched = [c[\"id\"] for c in customers if c.get(\"status\") == \"active\" and c.get(\"fee\", 0) > 20.0]\n    return sorted(matched)"
    },
    {
      "id": "py-m4-va-c4",
      "concept": "Dictionaries & Hash Maps",
      "difficulty": "Intermediate",
      "title": "Word Frequency Histogram Analyzer",
      "scenario": "Build a frequency dictionary counting occurrences of normalized words (lowercase, punctuation stripped).",
      "functionName": "word_frequency",
      "starterCode": "def word_frequency(text: str) -> dict:\n    # Lowercase, split by whitespace, strip punctuation (.,!?), return word counts dict\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"Hello world, hello Python!\")",
          "expected": "{\"hello\": 2, \"world\": 1, \"python\": 1}",
          "description": "Punctuation stripped case folded"
        },
        {
          "input": "(\"Data data DATA\")",
          "expected": "{\"data\": 3}",
          "description": "Case normalized"
        },
        {
          "input": "(\"\")",
          "expected": "{}",
          "description": "Empty string"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"apple, apple! orange? banana\")",
          "expected": "{\"apple\": 2, \"orange\": 1, \"banana\": 1}",
          "description": "Mixed delimiters"
        },
        {
          "input": "(\"one\")",
          "expected": "{\"one\": 1}",
          "description": "Single word"
        },
        {
          "input": "(\"a b c a b a\")",
          "expected": "{\"a\": 3, \"b\": 2, \"c\": 1}",
          "description": "Multiple repetitions"
        }
      ],
      "referenceSolution": "def word_frequency(text: str) -> dict:\n    counts = {}\n    tokens = text.lower().split()\n    for token in tokens:\n        cleaned = token.strip(\".,!?\")\n        if cleaned:\n            counts[cleaned] = counts.get(cleaned, 0) + 1\n    return counts"
    },
    {
      "id": "py-m4-va-c5",
      "concept": "Lists & Slicing",
      "difficulty": "Difficult",
      "title": "Financial Transaction Sliding Window Anomaly Detector",
      "scenario": "Detect transaction spikes: return indices of transactions that exceed 3x the average of the preceding k transactions.",
      "functionName": "detect_transaction_spikes",
      "starterCode": "def detect_transaction_spikes(transactions: list, k: int) -> list:\n    # Return list of indices i (where i >= k) where transactions[i] > 3 * avg(transactions[i-k:i])\n    pass\n",
      "visibleTests": [
        {
          "input": "([10, 10, 10, 100, 10], 3)",
          "expected": "[3]",
          "description": "Index 3 (100) > 3 * avg(10,10,10)=30"
        },
        {
          "input": "([10, 20, 30, 40], 2)",
          "expected": "[]",
          "description": "Gradual increase, no spike"
        },
        {
          "input": "([100], 1)",
          "expected": "[]",
          "description": "List shorter than k + 1"
        }
      ],
      "hiddenTests": [
        {
          "input": "([5, 5, 50, 5, 5, 5, 50], 2)",
          "expected": "[2, 6]",
          "description": "Multiple spikes"
        },
        {
          "input": "([1, 1, 1, 1, 4], 3)",
          "expected": "[4]",
          "description": "Spike index 4"
        },
        {
          "input": "([], 5)",
          "expected": "[]",
          "description": "Empty list"
        }
      ],
      "referenceSolution": "def detect_transaction_spikes(transactions: list, k: int) -> list:\n    spikes = []\n    if len(transactions) <= k or k <= 0:\n        return spikes\n    for i in range(k, len(transactions)):\n        window = transactions[i - k : i]\n        avg = sum(window) / k\n        if transactions[i] > 3.0 * avg:\n            spikes.append(i)\n    return spikes"
    }
  ]
};

export const pythonM4VariantB: ModuleQuizVariant = {
  "variant": "B",
  "mcq": [
    {
      "id": "py-m4-vb-q1",
      "concept": "Lists & Slicing",
      "difficulty": "Easy",
      "question": "What method removes and returns the last element of a Python list?",
      "options": [
        "remove()",
        "pop()",
        "delete()",
        "shift()"
      ],
      "answer": 1,
      "explanation": "`list.pop()` removes and returns the last item (or item at specified index)."
    },
    {
      "id": "py-m4-vb-q2",
      "concept": "Tuples & Immutability",
      "difficulty": "Easy",
      "question": "Which of the following operations will raise a TypeError on a tuple `t = (1, 2, 3)`?",
      "options": [
        "len(t)",
        "t[0]",
        "t[1] = 99",
        "t + (4,)"
      ],
      "answer": 2,
      "explanation": "Tuples are immutable; item assignment `t[1] = 99` raises a TypeError."
    },
    {
      "id": "py-m4-vb-q3",
      "concept": "Dictionaries & Hash Maps",
      "difficulty": "Easy",
      "question": "How do you check if a key `\"username\"` exists in a dictionary `user`?",
      "options": [
        "\"username\" in user",
        "user.contains(\"username\")",
        "user.hasKey(\"username\")",
        "user.exists(\"username\")"
      ],
      "answer": 0,
      "explanation": "`key in dict` tests for key membership in O(1) average time."
    },
    {
      "id": "py-m4-vb-q4",
      "concept": "Sets & Set Theory",
      "difficulty": "Easy",
      "question": "What is the result of `set([1, 2, 2, 3, 3, 3])`?",
      "options": [
        "{1, 2, 3}",
        "[1, 2, 3]",
        "{1: 1, 2: 2, 3: 3}",
        "TypeError"
      ],
      "answer": 0,
      "explanation": "Sets deduplicate input items, producing `{1, 2, 3}`."
    },
    {
      "id": "py-m4-vb-q9",
      "concept": "Sets & Set Theory",
      "difficulty": "Intermediate",
      "question": "What does `set_a - set_b` compute?",
      "options": [
        "Set difference: elements in set_a that are not in set_b",
        "Symmetric difference",
        "Intersection",
        "Cartesian product"
      ],
      "answer": 0,
      "explanation": "`-` computes set difference (elements present in `a` but absent in `b`)."
    },
    {
      "id": "py-m4-vb-q10",
      "concept": "Dictionaries & Hash Maps",
      "difficulty": "Intermediate",
      "question": "What does the dictionary merge operator `a | b` do in Python 3.9+?",
      "options": [
        "Creates a new dict merging a and b, with values from b overriding conflicts in a",
        "Bitwise OR of integer keys only",
        "Modifies a in-place",
        "Finds common keys"
      ],
      "answer": 0,
      "explanation": "PEP 584 introduced `|` for dict union, where right-hand values overwrite left-hand conflicts."
    },
    {
      "id": "py-m4-vb-q11",
      "concept": "Lists & Slicing",
      "difficulty": "Intermediate",
      "question": "What is the result of `lst = [1, 2]; lst2 = lst * 2; lst[0] = 9; print(lst2)`?",
      "options": [
        "[1, 2, 1, 2]",
        "[9, 2, 9, 2]",
        "[9, 2, 1, 2]",
        "[1, 2]"
      ],
      "answer": 0,
      "explanation": "`lst * 2` shallow-copied the integer elements; modifying `lst[0]` does not affect `lst2`."
    },
    {
      "id": "py-m4-vb-q16",
      "concept": "Lists & Slicing",
      "difficulty": "Difficult",
      "question": "Why does `grid = [[0] * 3] * 3; grid[0][0] = 1; print(grid)` modify all rows?",
      "options": [
        "CPython compiler bug",
        "The outer multiplication repeats references to the exact same inner list object 3 times",
        "Because 0 is interned",
        "All 2D lists behave this way in Python"
      ],
      "answer": 1,
      "explanation": "The `*` operator on a list copies object references; all 3 outer list slots reference the identical inner list object."
    },
    {
      "id": "py-m4-vb-q17",
      "concept": "Dictionaries & Hash Maps",
      "difficulty": "Difficult",
      "question": "How do you preserve insertion order when creating a unique collection in Python 3.7+?",
      "options": [
        "`list(dict.fromkeys(sequence))`",
        "`list(set(sequence))`",
        "`sequence.unique()`",
        "`sorted(set(sequence))`"
      ],
      "answer": 0,
      "explanation": "`dict.fromkeys(seq)` builds a dict deduplicating keys while preserving original insertion order in O(N) time."
    },
    {
      "id": "py-m4-vb-q18",
      "concept": "Sets & Set Theory",
      "difficulty": "Difficult",
      "question": "What does `set_a ^ set_b` compute in Python?",
      "options": [
        "Set exponentiation",
        "Symmetric difference (elements in either set_a or set_b, but not in both)",
        "Bitwise intersection",
        "Power set"
      ],
      "answer": 1,
      "explanation": "`^` computes symmetric difference: `(A | B) - (A & B)`."
    }
  ],
  "coding": [
    {
      "id": "py-m4-vb-c1",
      "concept": "Lists & Slicing",
      "difficulty": "Easy",
      "title": "Top K Exam Scorers Extractor",
      "scenario": "Given a list of numeric test scores, return the top k highest scores in descending order.",
      "functionName": "get_top_k_scores",
      "starterCode": "def get_top_k_scores(scores: list, k: int) -> list:\n    # Return list of top k highest scores sorted descending\n    pass\n",
      "visibleTests": [
        {
          "input": "([78, 92, 85, 64, 99], 3)",
          "expected": "[99, 92, 85]",
          "description": "Top 3 scores"
        },
        {
          "input": "([50, 60], 5)",
          "expected": "[60, 50]",
          "description": "k exceeds list length"
        },
        {
          "input": "([10, 20, 30], 0)",
          "expected": "[]",
          "description": "k is 0"
        }
      ],
      "hiddenTests": [
        {
          "input": "([], 2)",
          "expected": "[]",
          "description": "Empty list"
        },
        {
          "input": "([100, 100, 95], 2)",
          "expected": "[100, 100]",
          "description": "Handles duplicates"
        },
        {
          "input": "([5, 1, 9, 3, 7], 1)",
          "expected": "[9]",
          "description": "Top 1 single max"
        }
      ],
      "referenceSolution": "def get_top_k_scores(scores: list, k: int) -> list:\n    if k <= 0:\n        return []\n    return sorted(scores, reverse=True)[:k]"
    },
    {
      "id": "py-m4-vb-c2",
      "concept": "Dictionaries & Hash Maps",
      "difficulty": "Easy",
      "title": "Grade Book Average Calculator",
      "scenario": "Calculate the average score across all students recorded in a grade book dictionary.",
      "functionName": "calculate_class_average",
      "starterCode": "def calculate_class_average(grades: dict) -> float:\n    # Return class average rounded to 2 decimal places. Return 0.0 if empty.\n    pass\n",
      "visibleTests": [
        {
          "input": "({\"Alice\": 90, \"Bob\": 80, \"Charlie\": 85})",
          "expected": "85.0",
          "description": "Three student average"
        },
        {
          "input": "({\"Solo\": 94})",
          "expected": "94.0",
          "description": "Single student"
        },
        {
          "input": "({})",
          "expected": "0.0",
          "description": "Empty class"
        }
      ],
      "hiddenTests": [
        {
          "input": "({\"A\": 100, \"B\": 95, \"C\": 92, \"D\": 88})",
          "expected": "93.75",
          "description": "Four students"
        },
        {
          "input": "({\"A\": 0, \"B\": 100})",
          "expected": "50.0",
          "description": "Includes zero"
        },
        {
          "input": "({\"A\": 75, \"B\": 75, \"C\": 75})",
          "expected": "75.0",
          "description": "Uniform grades"
        }
      ],
      "referenceSolution": "def calculate_class_average(grades: dict) -> float:\n    if not grades:\n        return 0.0\n    return round(sum(grades.values()) / len(grades), 2)"
    },
    {
      "id": "py-m4-vb-c3",
      "concept": "Sets & Set Theory",
      "difficulty": "Intermediate",
      "title": "Mutual Friends Recommendation Engine",
      "scenario": "Given friendship lists for two social media users, identify mutual friends (intersection) and unique recommendations.",
      "functionName": "find_mutual_and_recommended",
      "starterCode": "def find_mutual_and_recommended(friends_a: list, friends_b: list) -> dict:\n    # Return dict: {\"mutual\": sorted list of common, \"recommended_for_a\": sorted list of friends of b not in a}\n    pass\n",
      "visibleTests": [
        {
          "input": "([\"Sam\", \"Alex\", \"Jordan\"], [\"Jordan\", \"Taylor\", \"Morgan\"])",
          "expected": "{\"mutual\": [\"Jordan\"], \"recommended_for_a\": [\"Morgan\", \"Taylor\"]}",
          "description": "Single mutual friend Jordan"
        },
        {
          "input": "([\"A\", \"B\"], [\"C\", \"D\"])",
          "expected": "{\"mutual\": [], \"recommended_for_a\": [\"C\", \"D\"]}",
          "description": "No common friends"
        },
        {
          "input": "([], [])",
          "expected": "{\"mutual\": [], \"recommended_for_a\": []}",
          "description": "Empty networks"
        }
      ],
      "hiddenTests": [
        {
          "input": "([\"A\", \"B\"], [\"A\", \"B\"])",
          "expected": "{\"mutual\": [\"A\", \"B\"], \"recommended_for_a\": []}",
          "description": "Identical friend lists"
        },
        {
          "input": "([\"Z\"], [\"A\", \"Z\"])",
          "expected": "{\"mutual\": [\"Z\"], \"recommended_for_a\": [\"A\"]}",
          "description": "Sorted recommendation"
        },
        {
          "input": "([\"X\", \"Y\", \"Z\"], [])",
          "expected": "{\"mutual\": [], \"recommended_for_a\": []}",
          "description": "User B has no friends"
        }
      ],
      "referenceSolution": "def find_mutual_and_recommended(friends_a: list, friends_b: list) -> dict:\n    set_a = set(friends_a)\n    set_b = set(friends_b)\n    mutual = sorted(list(set_a & set_b))\n    rec = sorted(list(set_b - set_a))\n    return {\"mutual\": mutual, \"recommended_for_a\": rec}"
    },
    {
      "id": "py-m4-vb-c4",
      "concept": "Dictionaries & Hash Maps",
      "difficulty": "Intermediate",
      "title": "Department Expense Rollup",
      "scenario": "Group expense transaction records by department name and sum total expenditure per department.",
      "functionName": "group_expenses_by_dept",
      "starterCode": "def group_expenses_by_dept(expenses: list) -> dict:\n    # expenses is list of dicts: {\"dept\": str, \"amount\": float}. Return dict of {dept: total_rounded_to_2}\n    pass\n",
      "visibleTests": [
        {
          "input": "([{\"dept\": \"ENG\", \"amount\": 100.5}, {\"dept\": \"HR\", \"amount\": 50.0}, {\"dept\": \"ENG\", \"amount\": 200.25}])",
          "expected": "{\"ENG\": 300.75, \"HR\": 50.0}",
          "description": "Rollup ENG across 2 expenses"
        },
        {
          "input": "([])",
          "expected": "{}",
          "description": "Empty expenses"
        },
        {
          "input": "([{\"dept\": \"SALES\", \"amount\": 12.0}])",
          "expected": "{\"SALES\": 12.0}",
          "description": "Single department"
        }
      ],
      "hiddenTests": [
        {
          "input": "([{\"dept\": \"A\", \"amount\": 1.111}, {\"dept\": \"A\", \"amount\": 2.222}])",
          "expected": "{\"A\": 3.33}",
          "description": "Rounding precision check"
        },
        {
          "input": "([{\"dept\": \"X\", \"amount\": 0.0}])",
          "expected": "{\"X\": 0.0}",
          "description": "Zero expense"
        },
        {
          "input": "([{\"dept\": \"MKT\", \"amount\": 500.0}, {\"dept\": \"OPS\", \"amount\": 300.0}])",
          "expected": "{\"MKT\": 500.0, \"OPS\": 300.0}",
          "description": "Distinct departments"
        }
      ],
      "referenceSolution": "def group_expenses_by_dept(expenses: list) -> dict:\n    totals = {}\n    for item in expenses:\n        dept = item.get(\"dept\", \"UNKNOWN\")\n        amt = item.get(\"amount\", 0.0)\n        totals[dept] = totals.get(dept, 0.0) + amt\n    return {k: round(v, 2) for k, v in totals.items()}"
    },
    {
      "id": "py-m4-vb-c5",
      "concept": "List Comprehensions",
      "difficulty": "Difficult",
      "title": "Relational In-Memory Hash Join",
      "scenario": "Perform an inner hash join between users and orders collections matching on user_id.",
      "functionName": "inner_join_users_orders",
      "starterCode": "def inner_join_users_orders(users: list, orders: list) -> list:\n    # Return list of combined dicts: {\"user_id\": int, \"name\": str, \"order_id\": int, \"amount\": float} sorted by order_id\n    pass\n",
      "visibleTests": [
        {
          "input": "([{\"id\": 1, \"name\": \"Alice\"}, {\"id\": 2, \"name\": \"Bob\"}], [{\"order_id\": 101, \"user_id\": 1, \"amount\": 45.0}, {\"order_id\": 102, \"user_id\": 1, \"amount\": 90.0}])",
          "expected": "[{\"user_id\": 1, \"name\": \"Alice\", \"order_id\": 101, \"amount\": 45.0}, {\"user_id\": 1, \"name\": \"Alice\", \"order_id\": 102, \"amount\": 90.0}]",
          "description": "Alice joined with 2 orders"
        },
        {
          "input": "([{\"id\": 9, \"name\": \"NoOrders\"}], [])",
          "expected": "[]",
          "description": "No orders empty join"
        },
        {
          "input": "([], [{\"order_id\": 1, \"user_id\": 1, \"amount\": 10.0}])",
          "expected": "[]",
          "description": "No matching users"
        }
      ],
      "hiddenTests": [
        {
          "input": "([{\"id\": 3, \"name\": \"Charlie\"}], [{\"order_id\": 50, \"user_id\": 3, \"amount\": 12.5}])",
          "expected": "[{\"user_id\": 3, \"name\": \"Charlie\", \"order_id\": 50, \"amount\": 12.5}]",
          "description": "Single match"
        },
        {
          "input": "([{\"id\": 1, \"name\": \"A\"}, {\"id\": 2, \"name\": \"B\"}], [{\"order_id\": 200, \"user_id\": 2, \"amount\": 20.0}, {\"order_id\": 100, \"user_id\": 1, \"amount\": 10.0}])",
          "expected": "[{\"user_id\": 1, \"name\": \"A\", \"order_id\": 100, \"amount\": 10.0}, {\"user_id\": 2, \"name\": \"B\", \"order_id\": 200, \"amount\": 20.0}]",
          "description": "Sorted by order_id output"
        },
        {
          "input": "([], [])",
          "expected": "[]",
          "description": "Empty inputs"
        }
      ],
      "referenceSolution": "def inner_join_users_orders(users: list, orders: list) -> list:\n    user_map = {u[\"id\"]: u[\"name\"] for u in users}\n    results = []\n    for ord_item in orders:\n        uid = ord_item.get(\"user_id\")\n        if uid in user_map:\n            results.append({\n                \"user_id\": uid,\n                \"name\": user_map[uid],\n                \"order_id\": ord_item[\"order_id\"],\n                \"amount\": float(ord_item[\"amount\"])\n            })\n    return sorted(results, key=lambda x: x[\"order_id\"])"
    }
  ]
};
