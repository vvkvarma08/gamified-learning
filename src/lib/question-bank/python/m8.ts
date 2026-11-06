import type { ModuleQuizVariant } from '../types';

export const pythonM8VariantA: ModuleQuizVariant = {
  "variant": "A",
  "mcq": [
    {
      "id": "py-m8-va-q1",
      "concept": "Classes & __init__",
      "difficulty": "Easy",
      "question": "Which method initializes an object instance attributes when constructed in Python?",
      "options": [
        "__construct__",
        "__init__",
        "__new__",
        "__setup__"
      ],
      "answer": 1,
      "explanation": "`__init__` is the instance initializer called immediately after object creation."
    },
    {
      "id": "py-m8-va-q3",
      "concept": "Inheritance & super()",
      "difficulty": "Easy",
      "question": "How do you invoke a method from a parent class inside a derived subclass in Python 3?",
      "options": [
        "parent.method()",
        "super().method()",
        "base.method()",
        "this.super.method()"
      ],
      "answer": 1,
      "explanation": "`super().method()` delegates the method call to the next class in the Method Resolution Order (MRO)."
    },
    {
      "id": "py-m8-va-q4",
      "concept": "Encapsulation & Private Members",
      "difficulty": "Easy",
      "question": "In Python convention, what does a single leading underscore `_attr` signify?",
      "options": [
        "Private member enforced strictly by the compiler",
        "Internal implementation detail (protected by convention), not part of public API",
        "Global variable",
        "Read-only constant"
      ],
      "answer": 1,
      "explanation": "A single underscore `_var` is an advisory convention indicating an internal non-public attribute."
    },
    {
      "id": "py-m8-va-q5",
      "concept": "Magic / Dunder Methods",
      "difficulty": "Easy",
      "question": "Which dunder method provides an informal, human-readable string representation for `print(obj)`?",
      "options": [
        "__repr__",
        "__str__",
        "__display__",
        "__format__"
      ],
      "answer": 1,
      "explanation": "`__str__` is called by `str(obj)` and `print(obj)` to yield a readable representation."
    },
    {
      "id": "py-m8-va-q9",
      "concept": "Magic / Dunder Methods",
      "difficulty": "Intermediate",
      "question": "What is the primary difference between `__str__` and `__repr__`?",
      "options": [
        "`__str__` is for end users; `__repr__` is for developers and should ideally be an unambiguous expression reproducing the object",
        "`__repr__` is deprecated in Python 3",
        "`__str__` can only return ASCII",
        "There is no functional difference"
      ],
      "answer": 0,
      "explanation": "Goal of `__repr__` is to be unambiguous; goal of `__str__` is to be readable."
    },
    {
      "id": "py-m8-va-q10",
      "concept": "Classes & __init__",
      "difficulty": "Intermediate",
      "question": "What decorator defines a method that receives the class `cls` as its first parameter instead of instance `self`?",
      "options": [
        "@staticmethod",
        "@classmethod",
        "@property",
        "@abstractmethod"
      ],
      "answer": 1,
      "explanation": "`@classmethod` passes the class object `cls` as the first argument, enabling alternative constructors."
    },
    {
      "id": "py-m8-va-q12",
      "concept": "Encapsulation & Private Members",
      "difficulty": "Intermediate",
      "question": "How do you create a getter and setter property in modern idiomatic Python?",
      "options": [
        "Using the `@property` decorator on the getter and `@attr.setter` on the setter",
        "Writing `get_attr()` and `set_attr()` functions",
        "Using `__get__` and `__set__` only",
        "Properties are not supported in Python"
      ],
      "answer": 0,
      "explanation": "`@property` and `@prop.setter` manage attribute access cleanly with dot syntax."
    },
    {
      "id": "py-m8-va-q16",
      "concept": "Classes & __init__",
      "difficulty": "Difficult",
      "question": "What does `__slots__` accomplish when defined in a Python class?",
      "options": [
        "Restricts valid attributes and prevents the creation of the dynamic instance `__dict__`, reducing memory footprint significantly",
        "Enables thread safety",
        "Compiles class to C extension",
        "Enforces static types"
      ],
      "answer": 0,
      "explanation": "`__slots__` reserves space for a fixed set of attributes, avoiding the memory overhead of a per-instance `__dict__`."
    },
    {
      "id": "py-m8-va-q17",
      "concept": "Magic / Dunder Methods",
      "difficulty": "Difficult",
      "question": "What is the actual constructor method responsible for allocating a new object instance in memory?",
      "options": [
        "__init__",
        "__new__",
        "__create__",
        "__allocate__"
      ],
      "answer": 1,
      "explanation": "`__new__(cls, ...)` is the static allocator that creates and returns a new instance before `__init__` is called."
    },
    {
      "id": "py-m8-va-q20",
      "concept": "Inheritance & super()",
      "difficulty": "Difficult",
      "question": "How does cooperative multiple inheritance work with `super()` in diamond inheritance hierarchies?",
      "options": [
        "Each class in the MRO calls `super()`, ensuring every parent class in the diamond is visited exactly once in linearization order",
        "Only the leftmost parent is called",
        "Raises DiamondInheritanceError",
        "Creates duplicate calls"
      ],
      "answer": 0,
      "explanation": "Cooperative multiple inheritance relies on every class invoking `super()` so the C3 MRO visits each class once."
    }
  ],
  "coding": [
    {
      "id": "py-m8-va-c1",
      "concept": "Classes & __init__",
      "difficulty": "Easy",
      "title": "Bank Account Balance Ledger",
      "scenario": "Create a BankAccount class with deposit, withdraw (only if funds available), and get_balance methods.",
      "functionName": "simulate_bank_account",
      "starterCode": "def simulate_bank_account(initial_balance: float, operations: list) -> float:\n    # operations is list of (\"DEPOSIT\", amt) or (\"WITHDRAW\", amt). Return final balance rounded to 2 decimals.\n    pass\n",
      "visibleTests": [
        {
          "input": "(100.0, [(\"DEPOSIT\", 50.0), (\"WITHDRAW\", 30.0)])",
          "expected": "120.0",
          "description": "Deposit and withdrawal"
        },
        {
          "input": "(50.0, [(\"WITHDRAW\", 100.0)])",
          "expected": "50.0",
          "description": "Overdraft prevented"
        },
        {
          "input": "(0.0, [])",
          "expected": "0.0",
          "description": "Zero initial operations"
        }
      ],
      "hiddenTests": [
        {
          "input": "(10.0, [(\"DEPOSIT\", 10.55), (\"DEPOSIT\", 4.45)])",
          "expected": "25.0",
          "description": "Two deposits"
        },
        {
          "input": "(500.0, [(\"WITHDRAW\", 500.0)])",
          "expected": "0.0",
          "description": "Full withdrawal"
        },
        {
          "input": "(100.0, [(\"WITHDRAW\", 20.0), (\"DEPOSIT\", 10.0), (\"WITHDRAW\", 50.0)])",
          "expected": "40.0",
          "description": "Mixed operations"
        }
      ],
      "referenceSolution": "def simulate_bank_account(initial_balance: float, operations: list) -> float:\n    balance = initial_balance\n    for op, amt in operations:\n        if op == \"DEPOSIT\":\n            balance += amt\n        elif op == \"WITHDRAW\":\n            if balance >= amt:\n                balance -= amt\n    return round(balance, 2)"
    },
    {
      "id": "py-m8-va-c2",
      "concept": "Magic / Dunder Methods",
      "difficulty": "Easy",
      "title": "2D Vector Addition and Dot Product",
      "scenario": "Create a Vector2D representation supporting vector addition (v1 + v2) and scalar string formatting.",
      "functionName": "add_vectors_2d",
      "starterCode": "def add_vectors_2d(v1: tuple, v2: tuple) -> tuple:\n    # Given v1 = (x1, y1) and v2 = (x2, y2), return resulting vector tuple: (x1 + x2, y1 + y2)\n    pass\n",
      "visibleTests": [
        {
          "input": "((1, 2), (3, 4))",
          "expected": "(4, 6)",
          "description": "Positive components"
        },
        {
          "input": "((0, 0), (5, -5))",
          "expected": "(5, -5)",
          "description": "Zero origin addition"
        },
        {
          "input": "((-10, 20), (10, -20))",
          "expected": "(0, 0)",
          "description": "Opposite vectors cancel"
        }
      ],
      "hiddenTests": [
        {
          "input": "((100, 200), (300, 400))",
          "expected": "(400, 600)",
          "description": "Large components"
        },
        {
          "input": "((7, 8), (0, 0))",
          "expected": "(7, 8)",
          "description": "Identity vector"
        },
        {
          "input": "((-1, -1), (-2, -2))",
          "expected": "(-3, -3)",
          "description": "Both negative"
        }
      ],
      "referenceSolution": "def add_vectors_2d(v1: tuple, v2: tuple) -> tuple:\n    return (v1[0] + v2[0], v1[1] + v2[1])"
    },
    {
      "id": "py-m8-va-c3",
      "concept": "Inheritance & super()",
      "difficulty": "Intermediate",
      "title": "Employee Payroll Polymorphism Engine",
      "scenario": "Calculate total payroll across a mixed roster of SalariedEmployee (fixed monthly salary) and HourlyEmployee (hours * rate).",
      "functionName": "calculate_total_payroll",
      "starterCode": "def calculate_total_payroll(roster: list) -> float:\n    # roster is list of dicts: {\"type\": \"salaried\", \"salary\": float} or {\"type\": \"hourly\", \"hours\": float, \"rate\": float}\n    pass\n",
      "visibleTests": [
        {
          "input": "([{\"type\": \"salaried\", \"salary\": 5000.0}, {\"type\": \"hourly\", \"hours\": 40.0, \"rate\": 25.0}])",
          "expected": "6000.0",
          "description": "5000 + 1000 = 6000"
        },
        {
          "input": "([])",
          "expected": "0.0",
          "description": "Empty roster"
        },
        {
          "input": "([{\"type\": \"hourly\", \"hours\": 10.0, \"rate\": 50.0}])",
          "expected": "500.0",
          "description": "Single hourly worker"
        }
      ],
      "hiddenTests": [
        {
          "input": "([{\"type\": \"salaried\", \"salary\": 3333.33}, {\"type\": \"salaried\", \"salary\": 6666.67}])",
          "expected": "10000.0",
          "description": "Two salaried rounding"
        },
        {
          "input": "([{\"type\": \"hourly\", \"hours\": 0.0, \"rate\": 20.0}])",
          "expected": "0.0",
          "description": "Zero hours"
        },
        {
          "input": "([{\"type\": \"salaried\", \"salary\": 1200.0}, {\"type\": \"hourly\", \"hours\": 20.0, \"rate\": 15.0}, {\"type\": \"salaried\", \"salary\": 800.0}])",
          "expected": "2300.0",
          "description": "Multiple mixed workers"
        }
      ],
      "referenceSolution": "def calculate_total_payroll(roster: list) -> float:\n    total = 0.0\n    for emp in roster:\n        if emp.get(\"type\") == \"salaried\":\n            total += emp.get(\"salary\", 0.0)\n        elif emp.get(\"type\") == \"hourly\":\n            total += emp.get(\"hours\", 0.0) * emp.get(\"rate\", 0.0)\n    return round(total, 2)"
    },
    {
      "id": "py-m8-va-c4",
      "concept": "Encapsulation & Private Members",
      "difficulty": "Intermediate",
      "title": "Smart Meter Power Consumption Tracker",
      "scenario": "A SmartMeter class records cumulative kWh readings, rejecting lower (tampered/reverse) meter readings.",
      "functionName": "process_smart_meter_readings",
      "starterCode": "def process_smart_meter_readings(readings: list) -> dict:\n    # Reject readings < last accepted reading. Return {\"accepted\": list_of_accepted, \"total_consumed\": accepted[-1] - accepted[0] or 0}\n    pass\n",
      "visibleTests": [
        {
          "input": "([100.0, 105.5, 102.0, 110.0])",
          "expected": "{\"accepted\": [100.0, 105.5, 110.0], \"total_consumed\": 10.0}",
          "description": "102.0 rejected due to decrease"
        },
        {
          "input": "([])",
          "expected": "{\"accepted\": [], \"total_consumed\": 0.0}",
          "description": "Empty readings"
        },
        {
          "input": "([50.0])",
          "expected": "{\"accepted\": [50.0], \"total_consumed\": 0.0}",
          "description": "Single reading"
        }
      ],
      "hiddenTests": [
        {
          "input": "([10.0, 20.0, 30.0, 40.0])",
          "expected": "{\"accepted\": [10.0, 20.0, 30.0, 40.0], \"total_consumed\": 30.0}",
          "description": "All increasing"
        },
        {
          "input": "([100.0, 90.0, 80.0])",
          "expected": "{\"accepted\": [100.0], \"total_consumed\": 0.0}",
          "description": "All subsequent rejected"
        },
        {
          "input": "([12.5, 12.5, 15.0])",
          "expected": "{\"accepted\": [12.5, 12.5, 15.0], \"total_consumed\": 2.5}",
          "description": "Equal readings accepted"
        }
      ],
      "referenceSolution": "def process_smart_meter_readings(readings: list) -> dict:\n    if not readings:\n        return {\"accepted\": [], \"total_consumed\": 0.0}\n    accepted = [readings[0]]\n    for r in readings[1:]:\n        if r >= accepted[-1]:\n            accepted.append(r)\n    total_consumed = round(accepted[-1] - accepted[0], 2) if len(accepted) > 1 else 0.0\n    return {\"accepted\": accepted, \"total_consumed\": total_consumed}"
    },
    {
      "id": "py-m8-va-c5",
      "concept": "Magic / Dunder Methods",
      "difficulty": "Difficult",
      "title": "Polynomial Evaluation and Addition Class Simulation",
      "scenario": "Represent polynomials as coefficient dictionaries {power: coeff} and add two polynomials together.",
      "functionName": "add_polynomials",
      "starterCode": "def add_polynomials(poly1: dict, poly2: dict) -> dict:\n    # Return dictionary of sum {power: coeff} omitting zero coefficients, sorted by power descending\n    pass\n",
      "visibleTests": [
        {
          "input": "({2: 3, 1: 2, 0: 5}, {2: 1, 1: -2, 0: 4})",
          "expected": "{2: 4, 0: 9}",
          "description": "Terms with degree 1 cancel (2 + -2 = 0)"
        },
        {
          "input": "({}, {})",
          "expected": "{}",
          "description": "Empty polynomials"
        },
        {
          "input": "({3: 5}, {1: 2})",
          "expected": "{3: 5, 1: 2}",
          "description": "Disjoint degrees"
        }
      ],
      "hiddenTests": [
        {
          "input": "({1: 10}, {1: -10})",
          "expected": "{}",
          "description": "All terms cancel"
        },
        {
          "input": "({0: 7}, {0: 3})",
          "expected": "{0: 10}",
          "description": "Constant terms"
        },
        {
          "input": "({4: 1, 2: 2}, {2: 3, 0: 1})",
          "expected": "{4: 1, 2: 5, 0: 1}",
          "description": "Multiple degrees"
        }
      ],
      "referenceSolution": "def add_polynomials(poly1: dict, poly2: dict) -> dict:\n    all_powers = set(poly1.keys()) | set(poly2.keys())\n    res = {}\n    for p in sorted(all_powers, reverse=True):\n        c = poly1.get(p, 0) + poly2.get(p, 0)\n        if c != 0:\n            res[p] = c\n    return res"
    }
  ]
};

export const pythonM8VariantB: ModuleQuizVariant = {
  "variant": "B",
  "mcq": [
    {
      "id": "py-m8-vb-q1",
      "concept": "Classes & __init__",
      "difficulty": "Easy",
      "question": "Which keyword creates a new class in Python?",
      "options": [
        "object",
        "class",
        "struct",
        "type"
      ],
      "answer": 1,
      "explanation": "The `class` keyword declares a new class definition."
    },
    {
      "id": "py-m8-vb-q2",
      "concept": "Inheritance & super()",
      "difficulty": "Easy",
      "question": "How does class Dog inherit from class Animal in Python syntax?",
      "options": [
        "class Dog extends Animal:",
        "class Dog(Animal):",
        "class Dog implements Animal:",
        "class Dog inherits Animal:"
      ],
      "answer": 1,
      "explanation": "In Python, inheritance is declared via parentheses after the class name: `class Dog(Animal):`."
    },
    {
      "id": "py-m8-vb-q4",
      "concept": "Magic / Dunder Methods",
      "difficulty": "Easy",
      "question": "Which magic method defines the behavior of the addition operator `+` between objects?",
      "options": [
        "__plus__",
        "__add__",
        "__sum__",
        "__concat__"
      ],
      "answer": 1,
      "explanation": "`__add__(self, other)` overloads the `+` operator."
    },
    {
      "id": "py-m8-vb-q5",
      "concept": "Polymorphism & Method Overriding",
      "difficulty": "Easy",
      "question": "What built-in function checks if an object is an instance of a specific class or tuple of classes?",
      "options": [
        "typeof()",
        "isinstance()",
        "typecheck()",
        "issubclass()"
      ],
      "answer": 1,
      "explanation": "`isinstance(obj, class_or_tuple)` tests whether `obj` is an instance of that class."
    },
    {
      "id": "py-m8-vb-q9",
      "concept": "Inheritance & super()",
      "difficulty": "Intermediate",
      "question": "What does `issubclass(Sub, Base)` return if class Sub inherits from Base?",
      "options": [
        "True",
        "False",
        "TypeError",
        "None"
      ],
      "answer": 0,
      "explanation": "`issubclass` tests if the first class argument derives from the second."
    },
    {
      "id": "py-m8-vb-q10",
      "concept": "Magic / Dunder Methods",
      "difficulty": "Intermediate",
      "question": "Which method is called when indexing an object with square brackets `my_obj[key]`?",
      "options": [
        "__get__",
        "__getitem__",
        "__index__",
        "__lookup__"
      ],
      "answer": 1,
      "explanation": "`__getitem__(self, key)` handles square bracket subscript indexing."
    },
    {
      "id": "py-m8-vb-q11",
      "concept": "Polymorphism & Method Overriding",
      "difficulty": "Intermediate",
      "question": "What is Duck Typing in Python (\"if it walks like a duck and quacks like a duck...\")?",
      "options": [
        "Objects are judged by the methods and properties they support rather than their explicit inheritance hierarchy",
        "Strict type checking at compile-time",
        "Inheriting from a base Animal class",
        "Using type annotations"
      ],
      "answer": 0,
      "explanation": "Duck typing prioritizes object interface/behavior over nominal type."
    },
    {
      "id": "py-m8-vb-q16",
      "concept": "Magic / Dunder Methods",
      "difficulty": "Difficult",
      "question": "What is the purpose of `__init_subclass__` introduced in Python 3.6 (PEP 487)?",
      "options": [
        "Allows base classes to hook into and customize or validate subclass creation without needing a full metaclass",
        "Initializes multiple instances",
        "Deletes child classes",
        "Replaces __init__"
      ],
      "answer": 0,
      "explanation": "`__init_subclass__` provides an elegant alternative to metaclasses for simple subclass customization."
    },
    {
      "id": "py-m8-vb-q17",
      "concept": "Classes & __init__",
      "difficulty": "Difficult",
      "question": "What is the difference between a bound method and an unbound function in Python 3?",
      "options": [
        "A bound method packs the instance `self` with the underlying function object; an unbound function in the class is a plain function",
        "Bound methods are compiled in C",
        "Unbound functions cannot take arguments",
        "There are no bound methods in Python 3"
      ],
      "answer": 0,
      "explanation": "Accessing a method through an instance binds the instance as the first argument via a descriptor."
    },
    {
      "id": "py-m8-vb-q19",
      "concept": "Polymorphism & Method Overriding",
      "difficulty": "Difficult",
      "question": "What does `@functools.singledispatch` provide in Python standard library?",
      "options": [
        "Function overloading based on the type of the first argument",
        "Multi-core thread dispatching",
        "Single-instance singleton enforcement",
        "Event bus messaging"
      ],
      "answer": 0,
      "explanation": "`@singledispatch` implements generic single-dispatch function polymorphism based on argument types."
    }
  ],
  "coding": [
    {
      "id": "py-m8-vb-c1",
      "concept": "Classes & __init__",
      "difficulty": "Easy",
      "title": "Rectangle Geometry Calculator",
      "scenario": "Given dimensions (width, height), compute perimeter and area returning a summary dictionary.",
      "functionName": "compute_rectangle_metrics",
      "starterCode": "def compute_rectangle_metrics(width: float, height: float) -> dict:\n    # Return {\"area\": width * height, \"perimeter\": 2 * (width + height)} rounded to 2 decimals\n    pass\n",
      "visibleTests": [
        {
          "input": "(10.0, 5.0)",
          "expected": "{\"area\": 50.0, \"perimeter\": 30.0}",
          "description": "Standard rectangle"
        },
        {
          "input": "(4.5, 4.5)",
          "expected": "{\"area\": 20.25, \"perimeter\": 18.0}",
          "description": "Square rectangle"
        },
        {
          "input": "(0.0, 10.0)",
          "expected": "{\"area\": 0.0, \"perimeter\": 20.0}",
          "description": "Zero width"
        }
      ],
      "hiddenTests": [
        {
          "input": "(1.5, 2.5)",
          "expected": "{\"area\": 3.75, \"perimeter\": 8.0}",
          "description": "Decimals"
        },
        {
          "input": "(100.0, 100.0)",
          "expected": "{\"area\": 10000.0, \"perimeter\": 400.0}",
          "description": "Large square"
        },
        {
          "input": "(7.0, 3.0)",
          "expected": "{\"area\": 21.0, \"perimeter\": 20.0}",
          "description": "Standard dimensions"
        }
      ],
      "referenceSolution": "def compute_rectangle_metrics(width: float, height: float) -> dict:\n    area = width * height\n    perimeter = 2 * (width + height)\n    return {\"area\": round(area, 2), \"perimeter\": round(perimeter, 2)}"
    },
    {
      "id": "py-m8-vb-c2",
      "concept": "Encapsulation & Private Members",
      "difficulty": "Easy",
      "title": "Protected User Profile Age Clamp",
      "scenario": "Set user profile age: if age < 0 or > 120, clamp it to 0 or 120 respectively.",
      "functionName": "clamp_user_age",
      "starterCode": "def clamp_user_age(raw_age: int) -> int:\n    # Return max(0, min(raw_age, 120))\n    pass\n",
      "visibleTests": [
        {
          "input": "(25,)",
          "expected": "25",
          "description": "Normal age"
        },
        {
          "input": "(-5,)",
          "expected": "0",
          "description": "Negative clamped to 0"
        },
        {
          "input": "(150,)",
          "expected": "120",
          "description": "Excessive clamped to 120"
        }
      ],
      "hiddenTests": [
        {
          "input": "(0,)",
          "expected": "0",
          "description": "Zero age"
        },
        {
          "input": "(120,)",
          "expected": "120",
          "description": "Maximum boundary"
        },
        {
          "input": "(119,)",
          "expected": "119",
          "description": "Just below max"
        }
      ],
      "referenceSolution": "def clamp_user_age(raw_age: int) -> int:\n    return max(0, min(raw_age, 120))"
    },
    {
      "id": "py-m8-vb-c3",
      "concept": "Magic / Dunder Methods",
      "difficulty": "Intermediate",
      "title": "Shopping Cart Total Accumulator with Item Overloading",
      "scenario": "Given a list of items `[{\"name\": str, \"price\": float, \"qty\": int}]`, compute subtotal, tax at 8%, and final total.",
      "functionName": "calculate_cart_total",
      "starterCode": "def calculate_cart_total(items: list, tax_pct: float = 8.0) -> dict:\n    # Return {\"subtotal\": round_2, \"tax\": round_2, \"total\": round_2}\n    pass\n",
      "visibleTests": [
        {
          "input": "([{\"name\": \"Book\", \"price\": 10.0, \"qty\": 2}, {\"name\": \"Pen\", \"price\": 2.0, \"qty\": 5}])",
          "expected": "{\"subtotal\": 30.0, \"tax\": 2.4, \"total\": 32.4}",
          "description": "$30 subtotal with 8% tax"
        },
        {
          "input": "([])",
          "expected": "{\"subtotal\": 0.0, \"tax\": 0.0, \"total\": 0.0}",
          "description": "Empty cart"
        },
        {
          "input": "([{\"name\": \"Laptop\", \"price\": 1000.0, \"qty\": 1}], 10.0)",
          "expected": "{\"subtotal\": 1000.0, \"tax\": 100.0, \"total\": 1100.0}",
          "description": "10% tax rate override"
        }
      ],
      "hiddenTests": [
        {
          "input": "([{\"name\": \"Apple\", \"price\": 0.5, \"qty\": 3}])",
          "expected": "{\"subtotal\": 1.5, \"tax\": 0.12, \"total\": 1.62}",
          "description": "Fractional tax"
        },
        {
          "input": "([{\"name\": \"A\", \"price\": 10.0, \"qty\": 0}])",
          "expected": "{\"subtotal\": 0.0, \"tax\": 0.0, \"total\": 0.0}",
          "description": "Zero quantity"
        },
        {
          "input": "([{\"name\": \"X\", \"price\": 100.0, \"qty\": 1}], 0.0)",
          "expected": "{\"subtotal\": 100.0, \"tax\": 0.0, \"total\": 100.0}",
          "description": "Zero tax rate"
        }
      ],
      "referenceSolution": "def calculate_cart_total(items: list, tax_pct: float = 8.0) -> dict:\n    subtotal = sum(i[\"price\"] * i[\"qty\"] for i in items)\n    tax = subtotal * (tax_pct / 100.0)\n    total = subtotal + tax\n    return {\n        \"subtotal\": round(subtotal, 2),\n        \"tax\": round(tax, 2),\n        \"total\": round(total, 2)\n    }"
    },
    {
      "id": "py-m8-vb-c4",
      "concept": "Polymorphism & Method Overriding",
      "difficulty": "Intermediate",
      "title": "Payment Gateway Dispatcher",
      "scenario": "Simulate polymorphic dispatch to Stripe, PayPal, or Crypto gateways calculating gateway processing fee.",
      "functionName": "calculate_gateway_fee",
      "starterCode": "def calculate_gateway_fee(gateway: str, amount: float) -> float:\n    # stripe: 2.9% + 0.30; paypal: 3.4% + 0.49; crypto: flat 1.00. Return fee rounded to 2 decimals.\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"stripe\", 100.0)",
          "expected": "3.2",
          "description": "2.90 + 0.30 = 3.20"
        },
        {
          "input": "(\"paypal\", 100.0)",
          "expected": "3.89",
          "description": "3.40 + 0.49 = 3.89"
        },
        {
          "input": "(\"crypto\", 500.0)",
          "expected": "1.0",
          "description": "Flat crypto fee"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"stripe\", 10.0)",
          "expected": "0.59",
          "description": "Small stripe transaction"
        },
        {
          "input": "(\"paypal\", 0.0)",
          "expected": "0.49",
          "description": "Paypal base transaction"
        },
        {
          "input": "(\"crypto\", 1.0)",
          "expected": "1.0",
          "description": "Crypto small fee"
        }
      ],
      "referenceSolution": "def calculate_gateway_fee(gateway: str, amount: float) -> float:\n    gw = gateway.lower()\n    if gw == \"stripe\":\n        fee = amount * 0.029 + 0.30\n    elif gw == \"paypal\":\n        fee = amount * 0.034 + 0.49\n    elif gw == \"crypto\":\n        fee = 1.00\n    else:\n        fee = 0.0\n    return round(fee, 2)"
    },
    {
      "id": "py-m8-vb-c5",
      "concept": "Inheritance & super()",
      "difficulty": "Difficult",
      "title": "Vehicle Fleet Maintenance Cost Hierarchy",
      "scenario": "Calculate fleet maintenance: Trucks (base $500 + $0.15/mile), Sedans ($200 + $0.08/mile), Bikes ($50 flat).",
      "functionName": "calculate_fleet_maintenance",
      "starterCode": "def calculate_fleet_maintenance(fleet: list) -> float:\n    # fleet is list of dicts: {\"type\": \"truck\"|\"sedan\"|\"bike\", \"miles\": float}. Return total rounded to 2 decimals.\n    pass\n",
      "visibleTests": [
        {
          "input": "([{\"type\": \"truck\", \"miles\": 1000.0}, {\"type\": \"sedan\", \"miles\": 1000.0}, {\"type\": \"bike\", \"miles\": 500.0}])",
          "expected": "980.0",
          "description": "Truck: 500+150=650, Sedan: 200+80=280, Bike: 50. Total = 980"
        },
        {
          "input": "([])",
          "expected": "0.0",
          "description": "Empty fleet"
        },
        {
          "input": "([{\"type\": \"bike\", \"miles\": 0.0}])",
          "expected": "50.0",
          "description": "Flat bike"
        }
      ],
      "hiddenTests": [
        {
          "input": "([{\"type\": \"truck\", \"miles\": 0.0}])",
          "expected": "500.0",
          "description": "Truck zero miles base"
        },
        {
          "input": "([{\"type\": \"sedan\", \"miles\": 500.0}])",
          "expected": "240.0",
          "description": "Sedan 200 + 40"
        },
        {
          "input": "([{\"type\": \"truck\", \"miles\": 2000.0}, {\"type\": \"truck\", \"miles\": 2000.0}])",
          "expected": "1600.0",
          "description": "Two trucks"
        }
      ],
      "referenceSolution": "def calculate_fleet_maintenance(fleet: list) -> float:\n    total = 0.0\n    for v in fleet:\n        vtype = v.get(\"type\", \"\").lower()\n        miles = v.get(\"miles\", 0.0)\n        if vtype == \"truck\":\n            total += 500.0 + (miles * 0.15)\n        elif vtype == \"sedan\":\n            total += 200.0 + (miles * 0.08)\n        elif vtype == \"bike\":\n            total += 50.0\n    return round(total, 2)"
    }
  ]
};
