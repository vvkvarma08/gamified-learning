import type { ModuleQuizVariant } from '../types';

export const pythonM2VariantA: ModuleQuizVariant = {
  "variant": "A",
  "mcq": [
    {
      "id": "py-m2-va-q1",
      "concept": "Arithmetic Operators",
      "difficulty": "Easy",
      "question": "What is the output of `17 // 3` in Python?",
      "options": [
        "5.666...",
        "5",
        "6",
        "2"
      ],
      "answer": 1,
      "explanation": "// performs floor division and truncates the decimal part, yielding 5."
    },
    {
      "id": "py-m2-va-q3",
      "concept": "Comparison Operators",
      "difficulty": "Easy",
      "question": "What operator checks if two values are not equal in Python?",
      "options": [
        "!=",
        "<>",
        "!==",
        "not =="
      ],
      "answer": 0,
      "explanation": "`!=` is the standard not-equal comparison operator in Python."
    },
    {
      "id": "py-m2-va-q4",
      "concept": "Logical Operators",
      "difficulty": "Easy",
      "question": "What is the result of `True and not False`?",
      "options": [
        "False",
        "True",
        "None",
        "Error"
      ],
      "answer": 1,
      "explanation": "not False is True, and True and True evaluates to True."
    },
    {
      "id": "py-m2-va-q6",
      "concept": "Precedence & Associativity",
      "difficulty": "Easy",
      "question": "What is the result of `10 + 2 * 3`?",
      "options": [
        "36",
        "16",
        "26",
        "60"
      ],
      "answer": 1,
      "explanation": "Multiplication (*) has higher precedence than addition (+), so 2*3=6, then 10+6=16."
    },
    {
      "id": "py-m2-va-q9",
      "concept": "Bitwise Operators",
      "difficulty": "Intermediate",
      "question": "What is the result of `5 ^ 3` in Python?",
      "options": [
        "125",
        "6",
        "15",
        "2"
      ],
      "answer": 1,
      "explanation": "^ is bitwise XOR: 5 (101_2) ^ 3 (011_2) = 6 (110_2)."
    },
    {
      "id": "py-m2-va-q10",
      "concept": "Logical Operators",
      "difficulty": "Intermediate",
      "question": "What is the value of `\"apple\" or \"banana\"` in Python?",
      "options": [
        "True",
        "\"apple\"",
        "\"banana\"",
        "None"
      ],
      "answer": 1,
      "explanation": "The `or` operator short-circuits and returns the first truthy operand."
    },
    {
      "id": "py-m2-va-q13",
      "concept": "Precedence & Associativity",
      "difficulty": "Intermediate",
      "question": "What is the value of `2 ** 3 ** 2` in Python?",
      "options": [
        "64",
        "512",
        "256",
        "Error"
      ],
      "answer": 1,
      "explanation": "The exponentiation operator ** has right-to-left associativity: `2 ** (3 ** 2) = 2 ** 9 = 512`."
    },
    {
      "id": "py-m2-va-q16",
      "concept": "Bitwise Operators",
      "difficulty": "Difficult",
      "question": "What is the value of `~0` (bitwise NOT of 0) in Python?",
      "options": [
        "0",
        "1",
        "-1",
        "-2147483648"
      ],
      "answer": 2,
      "explanation": "Bitwise NOT in two-complement representation computes `~x = -(x + 1)`. Thus `~0 = -1`."
    },
    {
      "id": "py-m2-va-q17",
      "concept": "Precedence & Associativity",
      "difficulty": "Difficult",
      "question": "What is the evaluation of `True is False == False`?",
      "options": [
        "True",
        "False",
        "TypeError",
        "None"
      ],
      "answer": 1,
      "explanation": "Chained comparison! It decomposes into `(True is False) and (False == False)`. Since `True is False` is False, the result is False."
    },
    {
      "id": "py-m2-va-q18",
      "concept": "Logical Operators",
      "difficulty": "Difficult",
      "question": "What is the walrus operator `:=` and what is its precedence relative to boolean `or`?",
      "options": [
        "Assignment expression; has lower precedence than `or`",
        "Identity equality; has higher precedence than `or`",
        "Bitwise assignment; identical precedence to `==`",
        "It is a comment annotation"
      ],
      "answer": 0,
      "explanation": "`:=` is the assignment expression operator (PEP 572), which has lower precedence than logical `or`."
    }
  ],
  "coding": [
    {
      "id": "py-m2-va-c1",
      "concept": "Arithmetic Operators",
      "difficulty": "Easy",
      "title": "Overtime Pay Calculator",
      "scenario": "An hourly wage payroll processor pays 1.5x regular pay for any hours worked above 40 hours per week.",
      "functionName": "calculate_weekly_pay",
      "starterCode": "def calculate_weekly_pay(hours: float, hourly_rate: float) -> float:\n    # Return total earnings rounded to 2 decimal places\n    pass\n",
      "visibleTests": [
        {
          "input": "(40.0, 20.0)",
          "expected": "800.0",
          "description": "Standard 40 hours no overtime"
        },
        {
          "input": "(50.0, 20.0)",
          "expected": "1100.0",
          "description": "10 hours overtime at 1.5x"
        },
        {
          "input": "(35.0, 15.0)",
          "expected": "525.0",
          "description": "Part-time hours"
        }
      ],
      "hiddenTests": [
        {
          "input": "(0.0, 25.0)",
          "expected": "0.0",
          "description": "Zero hours worked"
        },
        {
          "input": "(45.5, 30.0)",
          "expected": "1447.5",
          "description": "Fractional overtime"
        },
        {
          "input": "(60.0, 10.0)",
          "expected": "700.0",
          "description": "20 hours overtime"
        }
      ],
      "referenceSolution": "def calculate_weekly_pay(hours: float, hourly_rate: float) -> float:\n    if hours <= 40:\n        return round(hours * hourly_rate, 2)\n    regular = 40 * hourly_rate\n    overtime = (hours - 40) * (hourly_rate * 1.5)\n    return round(regular + overtime, 2)"
    },
    {
      "id": "py-m2-va-c2",
      "concept": "Comparison Operators",
      "difficulty": "Easy",
      "title": "E-Commerce Free Shipping Checker",
      "scenario": "An online store provides free shipping if order subtotal is >= $50 OR customer is a VIP member.",
      "functionName": "qualifies_for_free_shipping",
      "starterCode": "def qualifies_for_free_shipping(order_total: float, is_vip: bool) -> bool:\n    # Return True if qualifies for free shipping, False otherwise\n    pass\n",
      "visibleTests": [
        {
          "input": "(55.0, False)",
          "expected": "True",
          "description": "Subtotal over threshold"
        },
        {
          "input": "(30.0, True)",
          "expected": "True",
          "description": "VIP member below threshold"
        },
        {
          "input": "(49.99, False)",
          "expected": "False",
          "description": "Below threshold non-VIP"
        }
      ],
      "hiddenTests": [
        {
          "input": "(50.0, False)",
          "expected": "True",
          "description": "Exactly on threshold boundary"
        },
        {
          "input": "(0.0, False)",
          "expected": "False",
          "description": "Zero order non-VIP"
        },
        {
          "input": "(0.0, True)",
          "expected": "True",
          "description": "Zero order VIP"
        }
      ],
      "referenceSolution": "def qualifies_for_free_shipping(order_total: float, is_vip: bool) -> bool:\n    return order_total >= 50.0 or is_vip"
    },
    {
      "id": "py-m2-va-c3",
      "concept": "Bitwise Operators",
      "difficulty": "Intermediate",
      "title": "Network Subnet Host Counter",
      "scenario": "Given a CIDR prefix length (e.g. 24), calculate the total usable host IP addresses on an IPv4 subnet.",
      "functionName": "calculate_usable_hosts",
      "starterCode": "def calculate_usable_hosts(cidr_prefix: int) -> int:\n    # Return usable hosts (total addresses minus network & broadcast). For /31 and /32 return 0.\n    pass\n",
      "visibleTests": [
        {
          "input": "(24,)",
          "expected": "254",
          "description": "Class C subnet 2^(32-24) - 2"
        },
        {
          "input": "(30,)",
          "expected": "2",
          "description": "Point-to-point link /30"
        },
        {
          "input": "(32,)",
          "expected": "0",
          "description": "Host route /32"
        }
      ],
      "hiddenTests": [
        {
          "input": "(16,)",
          "expected": "65534",
          "description": "Class B /16"
        },
        {
          "input": "(28,)",
          "expected": "14",
          "description": "Small office /28"
        },
        {
          "input": "(31,)",
          "expected": "0",
          "description": "RFC 3021 /31 rule"
        }
      ],
      "referenceSolution": "def calculate_usable_hosts(cidr_prefix: int) -> int:\n    if cidr_prefix >= 31:\n        return 0\n    host_bits = 32 - cidr_prefix\n    total_addresses = 1 << host_bits\n    return total_addresses - 2"
    },
    {
      "id": "py-m2-va-c4",
      "concept": "Logical Operators",
      "difficulty": "Intermediate",
      "title": "Credit Card Application Approval Matrix",
      "scenario": "Approve credit card application if (score >= 700 and income >= 30000) or (score >= 650 and income >= 60000 and not has_bankruptcy).",
      "functionName": "evaluate_credit_card",
      "starterCode": "def evaluate_credit_card(credit_score: int, annual_income: float, has_bankruptcy: bool) -> bool:\n    # Return True if approved, False otherwise\n    pass\n",
      "visibleTests": [
        {
          "input": "(720, 45000.0, False)",
          "expected": "True",
          "description": "High score standard approval"
        },
        {
          "input": "(670, 65000.0, False)",
          "expected": "True",
          "description": "Medium score high income approval"
        },
        {
          "input": "(670, 65000.0, True)",
          "expected": "False",
          "description": "Disqualified by bankruptcy"
        }
      ],
      "hiddenTests": [
        {
          "input": "(700, 30000.0, True)",
          "expected": "True",
          "description": "Meets prime tier regardless"
        },
        {
          "input": "(580, 100000.0, False)",
          "expected": "False",
          "description": "Low credit score rejection"
        },
        {
          "input": "(649, 90000.0, False)",
          "expected": "False",
          "description": "Borderline credit score rejection"
        }
      ],
      "referenceSolution": "def evaluate_credit_card(credit_score: int, annual_income: float, has_bankruptcy: bool) -> bool:\n    cond1 = credit_score >= 700 and annual_income >= 30000\n    cond2 = credit_score >= 650 and annual_income >= 60000 and not has_bankruptcy\n    return bool(cond1 or cond2)"
    },
    {
      "id": "py-m2-va-c5",
      "concept": "Precedence & Associativity",
      "difficulty": "Difficult",
      "title": "Compound Tax Tier Surcharge Evaluator",
      "scenario": "Evaluate progressive income tax with luxury surcharge bracket while handling zero-income boundaries.",
      "functionName": "calculate_progressive_tax",
      "starterCode": "def calculate_progressive_tax(income: float) -> float:\n    # Bracket: 0-10000: 0%; 10001-50000: 10%; 50001-100000: 20%; 100001+: 30% plus 5% surcharge on total income if > 200000\n    pass\n",
      "visibleTests": [
        {
          "input": "(8000.0,)",
          "expected": "0.0",
          "description": "First zero bracket"
        },
        {
          "input": "(30000.0,)",
          "expected": "2000.0",
          "description": "10% on (30000-10000)"
        },
        {
          "input": "(60000.0,)",
          "expected": "6000.0",
          "description": "First tier + second tier"
        }
      ],
      "hiddenTests": [
        {
          "input": "(120000.0,)",
          "expected": "20000.0",
          "description": "All three basic tiers"
        },
        {
          "input": "(250000.0,)",
          "expected": "71500.0",
          "description": "Includes 5% luxury surcharge on total 250k"
        },
        {
          "input": "(0.0,)",
          "expected": "0.0",
          "description": "Zero income"
        }
      ],
      "referenceSolution": "def calculate_progressive_tax(income: float) -> float:\n    if income <= 10000:\n        tax = 0.0\n    elif income <= 50000:\n        tax = (income - 10000) * 0.10\n    elif income <= 100000:\n        tax = 40000 * 0.10 + (income - 50000) * 0.20\n    else:\n        tax = 40000 * 0.10 + 50000 * 0.20 + (income - 100000) * 0.30\n    \n    if income > 200000:\n        tax += income * 0.05\n    return round(tax, 2)"
    }
  ]
};

export const pythonM2VariantB: ModuleQuizVariant = {
  "variant": "B",
  "mcq": [
    {
      "id": "py-m2-vb-q1",
      "concept": "Arithmetic Operators",
      "difficulty": "Easy",
      "question": "What is the output of `2 ** 4` in Python?",
      "options": [
        "8",
        "16",
        "6",
        "32"
      ],
      "answer": 1,
      "explanation": "2 ** 4 calculates 2 raised to the 4th power = 16."
    },
    {
      "id": "py-m2-vb-q2",
      "concept": "Comparison Operators",
      "difficulty": "Easy",
      "question": "Which of the following expressions evaluates to False?",
      "options": [
        "10 >= 10",
        "5 < 6",
        "4 == 4.0",
        "7 != 7.0"
      ],
      "answer": 3,
      "explanation": "7 is equal in value to 7.0 in Python, so `7 != 7.0` is False."
    },
    {
      "id": "py-m2-vb-q3",
      "concept": "Logical Operators",
      "difficulty": "Easy",
      "question": "What is the result of `False or False or True`?",
      "options": [
        "False",
        "True",
        "None",
        "Error"
      ],
      "answer": 1,
      "explanation": "The logical `or` operator returns True if at least one operand is True."
    },
    {
      "id": "py-m2-vb-q5",
      "concept": "Bitwise Operators",
      "difficulty": "Easy",
      "question": "Which symbol represents bitwise OR in Python?",
      "options": [
        "||",
        "|",
        "or",
        "OR"
      ],
      "answer": 1,
      "explanation": "A single pipe (|) is the bitwise OR operator."
    },
    {
      "id": "py-m2-vb-q9",
      "concept": "Bitwise Operators",
      "difficulty": "Intermediate",
      "question": "What is the result of `16 >> 2` in Python?",
      "options": [
        "32",
        "8",
        "4",
        "64"
      ],
      "answer": 2,
      "explanation": "Right shifting by 2 divides by 2^2 = 4 (16 // 4 = 4)."
    },
    {
      "id": "py-m2-vb-q10",
      "concept": "Logical Operators",
      "difficulty": "Intermediate",
      "question": "What is the return value of `0 or \"\" or [] or 42`?",
      "options": [
        "0",
        "\"\"",
        "42",
        "True"
      ],
      "answer": 2,
      "explanation": "The `or` chain evaluates operands sequentially and returns the first truthy value, which is 42."
    },
    {
      "id": "py-m2-vb-q11",
      "concept": "Arithmetic Operators",
      "difficulty": "Intermediate",
      "question": "What is the result of `7 % -3` in Python?",
      "options": [
        "1",
        "-2",
        "2",
        "-1"
      ],
      "answer": 1,
      "explanation": "In Python modulo, the sign of the result matches the divisor: `7 = (-3 * -3) + (-2)`. Thus `7 % -3 = -2`."
    },
    {
      "id": "py-m2-vb-q16",
      "concept": "Precedence & Associativity",
      "difficulty": "Difficult",
      "question": "What does `not 0 == 1` evaluate to in Python?",
      "options": [
        "True",
        "False",
        "SyntaxError",
        "1"
      ],
      "answer": 0,
      "explanation": "`==` has higher precedence than `not`. So `0 == 1` is False, and `not False` is True."
    },
    {
      "id": "py-m2-vb-q17",
      "concept": "Bitwise Operators",
      "difficulty": "Difficult",
      "question": "What does the expression `x & -x` isolate in a non-zero integer x?",
      "options": [
        "The most significant bit of x",
        "The lowest set bit (rightmost 1-bit) of x",
        "The sign bit of x",
        "Zero always"
      ],
      "answer": 1,
      "explanation": "In two-complement arithmetic, `x & -x` isolates the lowest set bit of integer x."
    },
    {
      "id": "py-m2-vb-q18",
      "concept": "Comparison Operators",
      "difficulty": "Difficult",
      "question": "What is the result of `float(\"nan\") == float(\"nan\")`?",
      "options": [
        "True",
        "False",
        "NaN",
        "ValueError"
      ],
      "answer": 1,
      "explanation": "Per the IEEE-754 floating point standard, NaN is not equal to any value, including itself."
    }
  ],
  "coding": [
    {
      "id": "py-m2-vb-c1",
      "concept": "Arithmetic Operators",
      "difficulty": "Easy",
      "title": "Restaurant Tip and Split Billing",
      "scenario": "Split a restaurant dining bill evenly among party members including gratuity percentage.",
      "functionName": "split_restaurant_bill",
      "starterCode": "def split_restaurant_bill(bill_amount: float, tip_percent: float, num_people: int) -> float:\n    # Return per-person cost rounded to 2 decimal places\n    pass\n",
      "visibleTests": [
        {
          "input": "(100.0, 20.0, 4)",
          "expected": "30.0",
          "description": "$100 + 20% tip split 4 ways"
        },
        {
          "input": "(60.0, 15.0, 3)",
          "expected": "23.0",
          "description": "$60 + 15% tip split 3 ways"
        },
        {
          "input": "(50.0, 0.0, 2)",
          "expected": "25.0",
          "description": "Zero tip split 2 ways"
        }
      ],
      "hiddenTests": [
        {
          "input": "(145.75, 18.0, 5)",
          "expected": "34.4",
          "description": "Odd party size rounding"
        },
        {
          "input": "(12.0, 10.0, 1)",
          "expected": "13.2",
          "description": "Single diner"
        },
        {
          "input": "(240.0, 25.0, 6)",
          "expected": "50.0",
          "description": "Even party 6 split"
        }
      ],
      "referenceSolution": "def split_restaurant_bill(bill_amount: float, tip_percent: float, num_people: int) -> float:\n    total = bill_amount * (1 + tip_percent / 100.0)\n    return round(total / num_people, 2)"
    },
    {
      "id": "py-m2-vb-c2",
      "concept": "Comparison Operators",
      "difficulty": "Easy",
      "title": "Student Grade Pass Threshold",
      "scenario": "Determine if a student satisfies graduation criteria: GPA >= 2.5 and completed credits >= 120.",
      "functionName": "is_eligible_for_graduation",
      "starterCode": "def is_eligible_for_graduation(gpa: float, credits_completed: int) -> bool:\n    # Return True if eligible, False otherwise\n    pass\n",
      "visibleTests": [
        {
          "input": "(3.2, 128)",
          "expected": "True",
          "description": "Eligible honors student"
        },
        {
          "input": "(2.4, 130)",
          "expected": "False",
          "description": "GPA under threshold"
        },
        {
          "input": "(3.8, 110)",
          "expected": "False",
          "description": "Credits under threshold"
        }
      ],
      "hiddenTests": [
        {
          "input": "(2.5, 120)",
          "expected": "True",
          "description": "Exact threshold boundary"
        },
        {
          "input": "(0.0, 0)",
          "expected": "False",
          "description": "Zero baseline"
        },
        {
          "input": "(4.0, 160)",
          "expected": "True",
          "description": "Maximum credits"
        }
      ],
      "referenceSolution": "def is_eligible_for_graduation(gpa: float, credits_completed: int) -> bool:\n    return gpa >= 2.5 and credits_completed >= 120"
    },
    {
      "id": "py-m2-vb-c3",
      "concept": "Bitwise Operators",
      "difficulty": "Intermediate",
      "title": "File Permission Bitmask Modifier",
      "scenario": "Check if a specific permission bit is enabled in an octal mode integer, and grant it if missing.",
      "functionName": "ensure_permission",
      "starterCode": "def ensure_permission(current_mask: int, required_bit: int) -> tuple:\n    # Return tuple: (had_permission: bool, updated_mask: int)\n    pass\n",
      "visibleTests": [
        {
          "input": "(4, 2)",
          "expected": "(False, 6)",
          "description": "Missing write permission granted"
        },
        {
          "input": "(6, 2)",
          "expected": "(True, 6)",
          "description": "Already had write permission"
        },
        {
          "input": "(0, 1)",
          "expected": "(False, 1)",
          "description": "Granted execute on zero mask"
        }
      ],
      "hiddenTests": [
        {
          "input": "(7, 4)",
          "expected": "(True, 7)",
          "description": "Full permission check read"
        },
        {
          "input": "(0, 4)",
          "expected": "(False, 4)",
          "description": "Read permission on empty mask"
        },
        {
          "input": "(5, 1)",
          "expected": "(True, 5)",
          "description": "Already had execute bit"
        }
      ],
      "referenceSolution": "def ensure_permission(current_mask: int, required_bit: int) -> tuple:\n    had_permission = bool(current_mask & required_bit)\n    updated_mask = current_mask | required_bit\n    return (had_permission, updated_mask)"
    },
    {
      "id": "py-m2-vb-c4",
      "concept": "Logical Operators",
      "difficulty": "Intermediate",
      "title": "Thermostat HVAC Controller",
      "scenario": "A smart thermostat triggers AC if temp > 75 and humidity > 60%, or heater if temp < 62.",
      "functionName": "get_hvac_mode",
      "starterCode": "def get_hvac_mode(current_temp: float, humidity_pct: float) -> str:\n    # Return 'COOL', 'HEAT', or 'OFF'\n    pass\n",
      "visibleTests": [
        {
          "input": "(78.0, 65.0)",
          "expected": "\"COOL\"",
          "description": "High heat and humidity"
        },
        {
          "input": "(60.0, 40.0)",
          "expected": "\"HEAT\"",
          "description": "Cold temp"
        },
        {
          "input": "(72.0, 50.0)",
          "expected": "\"OFF\"",
          "description": "Comfortable range"
        }
      ],
      "hiddenTests": [
        {
          "input": "(76.0, 55.0)",
          "expected": "\"OFF\"",
          "description": "Warm but low humidity"
        },
        {
          "input": "(62.0, 50.0)",
          "expected": "\"OFF\"",
          "description": "Exact 62 lower comfort bound"
        },
        {
          "input": "(50.0, 90.0)",
          "expected": "\"HEAT\"",
          "description": "Freezing temperature"
        }
      ],
      "referenceSolution": "def get_hvac_mode(current_temp: float, humidity_pct: float) -> str:\n    if current_temp > 75.0 and humidity_pct > 60.0:\n        return \"COOL\"\n    if current_temp < 62.0:\n        return \"HEAT\"\n    return \"OFF\""
    },
    {
      "id": "py-m2-vb-c5",
      "concept": "Precedence & Associativity",
      "difficulty": "Difficult",
      "title": "Parity and Bit Inversion Checksum",
      "scenario": "Compute an 8-bit longitudinal parity checksum with odd parity enforcement for financial transactions.",
      "functionName": "compute_8bit_checksum",
      "starterCode": "def compute_8bit_checksum(data_bytes: list) -> int:\n    # XOR all bytes together, invert the result (~val & 0xFF), and return integer checksum\n    pass\n",
      "visibleTests": [
        {
          "input": "([10, 20, 30])",
          "expected": "255",
          "description": "XOR cancels to 0, inverted to 255"
        },
        {
          "input": "([0xFF, 0x00])",
          "expected": "0",
          "description": "Inversion of 0xFF is 0"
        },
        {
          "input": "([1])",
          "expected": "254",
          "description": "Inversion of 1 is 254"
        }
      ],
      "hiddenTests": [
        {
          "input": "([])",
          "expected": "255",
          "description": "Empty sequence baseline"
        },
        {
          "input": "([128, 64, 32, 16])",
          "expected": "15",
          "description": "Multi-byte bitmask"
        },
        {
          "input": "([42, 42])",
          "expected": "255",
          "description": "Identical bytes cancel to 0"
        }
      ],
      "referenceSolution": "def compute_8bit_checksum(data_bytes: list) -> int:\n    acc = 0\n    for b in data_bytes:\n        acc ^= b\n    return (~acc) & 0xFF"
    }
  ]
};
