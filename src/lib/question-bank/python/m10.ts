import type { ModuleQuizVariant } from '../types';

export const pythonM10VariantA: ModuleQuizVariant = {
  "variant": "A",
  "mcq": [
    {
      "id": "py-m10-va-q1",
      "concept": "Virtual Environments (venv)",
      "difficulty": "Easy",
      "question": "Which built-in Python command creates a new isolated virtual environment named `.venv`?",
      "options": [
        "python -m venv .venv",
        "python create env .venv",
        "pip install venv",
        "virtualenv make"
      ],
      "answer": 0,
      "explanation": "`python -m venv <directory>` creates a clean virtual environment using the standard library `venv` module."
    },
    {
      "id": "py-m10-va-q2",
      "concept": "JSON Serialization",
      "difficulty": "Easy",
      "question": "Which method in the `json` module parses a JSON-formatted string into a Python dictionary?",
      "options": [
        "json.parse()",
        "json.loads()",
        "json.read()",
        "json.decode()"
      ],
      "answer": 1,
      "explanation": "`json.loads()` (\"load string\") parses JSON text into Python data types."
    },
    {
      "id": "py-m10-va-q3",
      "concept": "HTTP Requests & REST APIs",
      "difficulty": "Easy",
      "question": "What popular third-party library is commonly used for making HTTP requests in Python?",
      "options": [
        "requests",
        "http_fetch",
        "pycurl",
        "web_get"
      ],
      "answer": 0,
      "explanation": "The `requests` library is the most widely adopted HTTP client for Python."
    },
    {
      "id": "py-m10-va-q4",
      "concept": "Testing & pytest",
      "difficulty": "Easy",
      "question": "In `pytest`, which built-in Python statement is used to assert test conditions?",
      "options": [
        "assert condition",
        "expect(condition)",
        "test(condition)",
        "verify(condition)"
      ],
      "answer": 0,
      "explanation": "pytest uses Python standard `assert` statements, using AST inspection for rich failure reporting."
    },
    {
      "id": "py-m10-va-q9",
      "concept": "JSON Serialization",
      "difficulty": "Intermediate",
      "question": "What parameter in `json.dumps(data, indent=2)` pretty-prints the output with indentation?",
      "options": [
        "spaces=2",
        "indent=2",
        "format=True",
        "pretty=2"
      ],
      "answer": 1,
      "explanation": "The `indent` argument specifies the number of whitespace characters used for pretty-printing."
    },
    {
      "id": "py-m10-va-q10",
      "concept": "HTTP Requests & REST APIs",
      "difficulty": "Intermediate",
      "question": "What does `response.raise_for_status()` do in the `requests` library?",
      "options": [
        "Raises an `HTTPError` if the HTTP request returned an unsuccessful status code (4xx or 5xx)",
        "Prints the status code to console",
        "Retries the request 3 times",
        "Converts response body to text"
      ],
      "answer": 0,
      "explanation": "`response.raise_for_status()` verifies response code and throws an exception on client/server error codes."
    },
    {
      "id": "py-m10-va-q11",
      "concept": "Testing & pytest",
      "difficulty": "Intermediate",
      "question": "What is a pytest fixture (`@pytest.fixture`)?",
      "options": [
        "A reusable setup and teardown function that provides baseline data or dependencies to test functions",
        "A mock server running in Docker",
        "A database migration",
        "A compiler flag"
      ],
      "answer": 0,
      "explanation": "Fixtures in pytest provide fixed baselines, data models, or resources needed across tests."
    },
    {
      "id": "py-m10-va-q16",
      "concept": "HTTP Requests & REST APIs",
      "difficulty": "Difficult",
      "question": "Why should `requests.Session()` be preferred when making multiple requests to the same host?",
      "options": [
        "It reuses underlying TCP connections (HTTP Keep-Alive), drastically reducing network latency and TLS handshake overhead",
        "It runs requests in multi-threading mode",
        "It encrypts query parameters",
        "It prevents rate limiting"
      ],
      "answer": 0,
      "explanation": "`requests.Session()` pools TCP connections with Keep-Alive, saving significant latency across multiple calls."
    },
    {
      "id": "py-m10-va-q17",
      "concept": "Testing & pytest",
      "difficulty": "Difficult",
      "question": "What pytest decorator runs a single test function against multiple parameter sets?",
      "options": [
        "@pytest.mark.parametrize",
        "@pytest.mark.repeat",
        "@pytest.mark.matrix",
        "@pytest.mark.cases"
      ],
      "answer": 0,
      "explanation": "`@pytest.mark.parametrize(\"input,expected\", [...])` generates distinct test cases from data tables."
    },
    {
      "id": "py-m10-va-q18",
      "concept": "JSON Serialization",
      "difficulty": "Difficult",
      "question": "How can you deserialize JSON while preserving custom decimal precision instead of standard IEEE-754 floats?",
      "options": [
        "`json.loads(text, parse_float=decimal.Decimal)`",
        "`json.loads(text, precision=\"exact\")`",
        "`json.use_decimal(True)`",
        "JSON cannot handle decimals"
      ],
      "answer": 0,
      "explanation": "`parse_float=decimal.Decimal` directs the JSON parser to use `Decimal` instances for all floating-point numbers."
    }
  ],
  "coding": [
    {
      "id": "py-m10-va-c1",
      "concept": "JSON Serialization",
      "difficulty": "Easy",
      "title": "User Configuration JSON Stringifier",
      "scenario": "Given user configuration parameters, produce a sorted, compact JSON string without extra whitespace.",
      "functionName": "serialize_user_config",
      "starterCode": "def serialize_user_config(theme: str, font_size: int, show_hints: bool) -> str:\n    # Return JSON string with sorted keys: {\"font_size\": ..., \"show_hints\": ..., \"theme\": ...}\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"dark\", 14, True)",
          "expected": "{\"font_size\": 14, \"show_hints\": true, \"theme\": \"dark\"}",
          "description": "Standard dark theme"
        },
        {
          "input": "(\"light\", 12, False)",
          "expected": "{\"font_size\": 12, \"show_hints\": false, \"theme\": \"light\"}",
          "description": "Light theme"
        },
        {
          "input": "(\"high-contrast\", 18, True)",
          "expected": "{\"font_size\": 18, \"show_hints\": true, \"theme\": \"high-contrast\"}",
          "description": "Accessibility"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"system\", 10, False)",
          "expected": "{\"font_size\": 10, \"show_hints\": false, \"theme\": \"system\"}",
          "description": "System default"
        },
        {
          "input": "(\"custom\", 24, True)",
          "expected": "{\"font_size\": 24, \"show_hints\": true, \"theme\": \"custom\"}",
          "description": "Large font"
        },
        {
          "input": "(\"dark\", 16, False)",
          "expected": "{\"font_size\": 16, \"show_hints\": false, \"theme\": \"dark\"}",
          "description": "Standard size"
        }
      ],
      "referenceSolution": "def serialize_user_config(theme: str, font_size: int, show_hints: bool) -> str:\n    import json\n    data = {\"theme\": theme, \"font_size\": font_size, \"show_hints\": show_hints}\n    return json.dumps(data, sort_keys=True)"
    },
    {
      "id": "py-m10-va-c2",
      "concept": "HTTP Requests & REST APIs",
      "difficulty": "Easy",
      "title": "API Query Parameter URL Builder",
      "scenario": "Construct a URL query string from base endpoint and dictionary of query parameters in alphabetical order.",
      "functionName": "build_api_url",
      "starterCode": "def build_api_url(base_url: str, params: dict) -> str:\n    # Return f\"{base_url}?key1=val1&key2=val2\" with sorted keys. If params empty, return base_url.\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"https://api.example.com/v1/search\", {\"q\": \"python\", \"limit\": \"10\"})",
          "expected": "\"https://api.example.com/v1/search?limit=10&q=python\"",
          "description": "Sorted params"
        },
        {
          "input": "(\"https://api.example.com/status\", {})",
          "expected": "\"https://api.example.com/status\"",
          "description": "No params"
        },
        {
          "input": "(\"https://service.io/ping\", {\"ts\": \"123\"})",
          "expected": "\"https://service.io/ping?ts=123\"",
          "description": "Single parameter"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"http://localhost:8000/items\", {\"b\": \"2\", \"a\": \"1\"})",
          "expected": "\"http://localhost:8000/items?a=1&b=2\"",
          "description": "Keys ordered"
        },
        {
          "input": "(\"https://test.io\", {\"x\": \"y\"})",
          "expected": "\"https://test.io?x=y\"",
          "description": "Simple query"
        },
        {
          "input": "(\"https://base.org\", {})",
          "expected": "\"https://base.org\"",
          "description": "Empty params"
        }
      ],
      "referenceSolution": "def build_api_url(base_url: str, params: dict) -> str:\n    if not params:\n        return base_url\n    query_parts = [f\"{k}={params[k]}\" for k in sorted(params.keys())]\n    return f\"{base_url}?{'&'.join(query_parts)}\""
    },
    {
      "id": "py-m10-va-c3",
      "concept": "JSON Serialization",
      "difficulty": "Intermediate",
      "title": "API JSON Response Field Filter",
      "scenario": "Parse JSON text and filter out keys not present in the allowed_fields whitelist.",
      "functionName": "filter_json_response",
      "starterCode": "def filter_json_response(json_text: str, allowed_fields: list) -> dict:\n    # Parse json_text into dict, keep only keys in allowed_fields, return clean dict\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"{\\\"id\\\": 1, \\\"token\\\": \\\"secret\\\", \\\"name\\\": \\\"Alice\\\"}\", [\"id\", \"name\"])",
          "expected": "{\"id\": 1, \"name\": \"Alice\"}",
          "description": "Secret token filtered out"
        },
        {
          "input": "(\"{}\", [\"id\"])",
          "expected": "{}",
          "description": "Empty JSON"
        },
        {
          "input": "(\"{\\\"x\\\": 10, \\\"y\\\": 20}\", [\"x\", \"y\", \"z\"])",
          "expected": "{\"x\": 10, \"y\": 20}",
          "description": "Missing allowed key z ignored"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"{\\\"a\\\": 1, \\\"b\\\": 2, \\\"c\\\": 3}\", [\"b\"])",
          "expected": "{\"b\": 2}",
          "description": "Single field match"
        },
        {
          "input": "(\"{\\\"a\\\": 1}\", [])",
          "expected": "{}",
          "description": "Empty allowed list"
        },
        {
          "input": "(\"{\\\"role\\\": \\\"admin\\\", \\\"hash\\\": \\\"xyz\\\"}\", [\"role\"])",
          "expected": "{\"role\": \"admin\"}",
          "description": "Security field strip"
        }
      ],
      "referenceSolution": "def filter_json_response(json_text: str, allowed_fields: list) -> dict:\n    import json\n    data = json.loads(json_text)\n    allowed_set = set(allowed_fields)\n    return {k: v for k, v in data.items() if k in allowed_set}"
    },
    {
      "id": "py-m10-va-c4",
      "concept": "Testing & pytest",
      "difficulty": "Intermediate",
      "title": "Test Result Suite Summary Reporter",
      "scenario": "Given test execution records `[{\"test_name\": str, \"status\": \"PASSED\"|\"FAILED\"|\"SKIPPED\"}]`, generate summary metrics.",
      "functionName": "summarize_test_results",
      "starterCode": "def summarize_test_results(test_runs: list) -> dict:\n    # Return {\"total\": N, \"passed\": P, \"failed\": F, \"skipped\": S, \"pass_rate_pct\": float_rounded_1}\n    pass\n",
      "visibleTests": [
        {
          "input": "([{\"test_name\": \"t1\", \"status\": \"PASSED\"}, {\"test_name\": \"t2\", \"status\": \"FAILED\"}, {\"test_name\": \"t3\", \"status\": \"PASSED\"}])",
          "expected": "{\"total\": 3, \"passed\": 2, \"failed\": 1, \"skipped\": 0, \"pass_rate_pct\": 66.7}",
          "description": "2 of 3 passed"
        },
        {
          "input": "([])",
          "expected": "{\"total\": 0, \"passed\": 0, \"failed\": 0, \"skipped\": 0, \"pass_rate_pct\": 0.0}",
          "description": "Zero runs"
        },
        {
          "input": "([{\"test_name\": \"t1\", \"status\": \"PASSED\"}])",
          "expected": "{\"total\": 1, \"passed\": 1, \"failed\": 0, \"skipped\": 0, \"pass_rate_pct\": 100.0}",
          "description": "100% pass"
        }
      ],
      "hiddenTests": [
        {
          "input": "([{\"test_name\": \"a\", \"status\": \"SKIPPED\"}, {\"test_name\": \"b\", \"status\": \"SKIPPED\"}])",
          "expected": "{\"total\": 2, \"passed\": 0, \"failed\": 0, \"skipped\": 2, \"pass_rate_pct\": 0.0}",
          "description": "All skipped"
        },
        {
          "input": "([{\"test_name\": \"t1\", \"status\": \"FAILED\"}])",
          "expected": "{\"total\": 1, \"passed\": 0, \"failed\": 1, \"skipped\": 0, \"pass_rate_pct\": 0.0}",
          "description": "All failed"
        },
        {
          "input": "([{\"test_name\": \"1\", \"status\": \"PASSED\"}, {\"test_name\": \"2\", \"status\": \"PASSED\"}, {\"test_name\": \"3\", \"status\": \"PASSED\"}, {\"test_name\": \"4\", \"status\": \"PASSED\"}])",
          "expected": "{\"total\": 4, \"passed\": 4, \"failed\": 0, \"skipped\": 0, \"pass_rate_pct\": 100.0}",
          "description": "4 of 4 passed"
        }
      ],
      "referenceSolution": "def summarize_test_results(test_runs: list) -> dict:\n    total = len(test_runs)\n    if total == 0:\n        return {\"total\": 0, \"passed\": 0, \"failed\": 0, \"skipped\": 0, \"pass_rate_pct\": 0.0}\n    passed = sum(1 for t in test_runs if t.get(\"status\") == \"PASSED\")\n    failed = sum(1 for t in test_runs if t.get(\"status\") == \"FAILED\")\n    skipped = sum(1 for t in test_runs if t.get(\"status\") == \"SKIPPED\")\n    pct = round((passed / total) * 100.0, 1)\n    return {\n        \"total\": total,\n        \"passed\": passed,\n        \"failed\": failed,\n        \"skipped\": skipped,\n        \"pass_rate_pct\": pct\n    }"
    },
    {
      "id": "py-m10-va-c5",
      "concept": "Packaging & CLI Tools",
      "difficulty": "Difficult",
      "title": "Semantic Version (SemVer) Comparator",
      "scenario": "Compare two SemVer strings (e.g. \"1.2.3\" vs \"1.10.0\"). Return -1 if v1 < v2, 0 if v1 == v2, 1 if v1 > v2.",
      "functionName": "compare_semver",
      "starterCode": "def compare_semver(v1: str, v2: str) -> int:\n    # Return -1 if v1 < v2, 0 if v1 == v2, 1 if v1 > v2 (e.g. \"1.2.0\" < \"1.10.0\")\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"1.2.0\", \"1.10.0\")",
          "expected": "-1",
          "description": "Numeric 2 < 10 (not lexicographical)"
        },
        {
          "input": "(\"2.0.0\", \"1.9.9\")",
          "expected": "1",
          "description": "Major version priority"
        },
        {
          "input": "(\"1.0.0\", \"1.0.0\")",
          "expected": "0",
          "description": "Equal versions"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"0.1.2\", \"0.1.3\")",
          "expected": "-1",
          "description": "Patch comparison"
        },
        {
          "input": "(\"10.0.0\", \"9.99.99\")",
          "expected": "1",
          "description": "Double digit major"
        },
        {
          "input": "(\"1.2.3\", \"1.2.3\")",
          "expected": "0",
          "description": "Exact match"
        }
      ],
      "referenceSolution": "def compare_semver(v1: str, v2: str) -> int:\n    t1 = tuple(int(x) for x in v1.strip().split(\".\"))\n    t2 = tuple(int(x) for x in v2.strip().split(\".\"))\n    if t1 < t2:\n        return -1\n    elif t1 > t2:\n        return 1\n    return 0"
    }
  ]
};

export const pythonM10VariantB: ModuleQuizVariant = {
  "variant": "B",
  "mcq": [
    {
      "id": "py-m10-vb-q1",
      "concept": "Virtual Environments (venv)",
      "difficulty": "Easy",
      "question": "Which shell command deactivates an active Python virtual environment?",
      "options": [
        "deactivate",
        "exit venv",
        "quit",
        "stop"
      ],
      "answer": 0,
      "explanation": "Running `deactivate` restores the parent shell original environment settings."
    },
    {
      "id": "py-m10-vb-q2",
      "concept": "HTTP Requests & REST APIs",
      "difficulty": "Easy",
      "question": "Which HTTP method is conventionally used to update an existing resource partially?",
      "options": [
        "GET",
        "PATCH",
        "DELETE",
        "OPTIONS"
      ],
      "answer": 1,
      "explanation": "HTTP PATCH is specified for applying partial modifications to an existing resource."
    },
    {
      "id": "py-m10-vb-q3",
      "concept": "JSON Serialization",
      "difficulty": "Easy",
      "question": "Which Python standard library method writes serialized JSON directly into an open file pointer?",
      "options": [
        "json.dump(obj, file)",
        "json.write(obj, file)",
        "json.export(obj, file)",
        "json.dumps(obj, file)"
      ],
      "answer": 0,
      "explanation": "`json.dump(obj, fp)` streams serialized JSON data into a file object."
    },
    {
      "id": "py-m10-vb-q4",
      "concept": "Testing & pytest",
      "difficulty": "Easy",
      "question": "By convention, what prefix do test files and test functions use so pytest discovers them automatically?",
      "options": [
        "test_",
        "spec_",
        "check_",
        "run_"
      ],
      "answer": 0,
      "explanation": "pytest automatically discovers files named `test_*.py` and functions named `test_*()`."
    },
    {
      "id": "py-m10-vb-q9",
      "concept": "HTTP Requests & REST APIs",
      "difficulty": "Intermediate",
      "question": "What header is sent to declare that a POST request payload is formatted as JSON?",
      "options": [
        "Content-Type: application/json",
        "Accept-Format: json",
        "Payload-Type: text/json",
        "Format: raw"
      ],
      "answer": 0,
      "explanation": "`Content-Type: application/json` is the standard MIME type for JSON payloads."
    },
    {
      "id": "py-m10-vb-q10",
      "concept": "Packaging & CLI Tools",
      "difficulty": "Intermediate",
      "question": "In `pyproject.toml`, under which section are command-line executable scripts configured for pip installation?",
      "options": [
        "[project.scripts]",
        "[build.bin]",
        "[cli.executables]",
        "[pip.entrypoints]"
      ],
      "answer": 0,
      "explanation": "`[project.scripts]` maps command-line commands to python module callable entrypoints."
    },
    {
      "id": "py-m10-vb-q11",
      "concept": "Testing & pytest",
      "difficulty": "Intermediate",
      "question": "What does `pytest -v --cov` typically do in an automated CI/CD pipeline?",
      "options": [
        "Runs tests in verbose mode and outputs code coverage analysis",
        "Compiles code to C",
        "Converts tests to HTML",
        "Deletes failed tests"
      ],
      "answer": 0,
      "explanation": "`-v` enables verbose logging and `--cov` (pytest-cov) measures statement execution coverage."
    },
    {
      "id": "py-m10-vb-q16",
      "concept": "Testing & pytest",
      "difficulty": "Difficult",
      "question": "What does `unittest.mock.patch` do during automated testing?",
      "options": [
        "Temporarily intercepts and replaces target objects, modules, or network calls with mock objects during test execution",
        "Applies git patches to codebase",
        "Updates Python version",
        "Creates temporary SQLite databases"
      ],
      "answer": 0,
      "explanation": "`mock.patch` replaces designated objects during tests, preventing real HTTP requests or disk writes."
    },
    {
      "id": "py-m10-vb-q17",
      "concept": "HTTP Requests & REST APIs",
      "difficulty": "Difficult",
      "question": "How do you handle exponential backoff and automatic retries in `requests` without manual loops?",
      "options": [
        "Mount an `HTTPAdapter` configured with `urllib3.util.retry.Retry` onto the `requests.Session`",
        "Set `requests.RETRY = 5`",
        "Use the `@retry` decorator from builtins",
        "Requests does not support retries"
      ],
      "answer": 0,
      "explanation": "`HTTPAdapter` combined with `urllib3.util.retry.Retry` handles status-based retries and backoff natively."
    },
    {
      "id": "py-m10-vb-q18",
      "concept": "Packaging & CLI Tools",
      "difficulty": "Difficult",
      "question": "What is the purpose of Twine in modern Python package distribution?",
      "options": [
        "A utility for securely uploading built distribution packages (wheels and sdists) to PyPI over HTTPS/TLS",
        "A code linter",
        "A type checker",
        "A virtual environment creator"
      ],
      "answer": 0,
      "explanation": "`twine` securely uploads pre-built wheels and source archives to PyPI."
    }
  ],
  "coding": [
    {
      "id": "py-m10-vb-c1",
      "concept": "JSON Serialization",
      "difficulty": "Easy",
      "title": "Config Sanitizer with Sensitive Key Stripping",
      "scenario": "Parse JSON configuration text, remove blacklisted secret keys (\"password\", \"api_key\", \"secret\"), and re-serialize to JSON.",
      "functionName": "sanitize_config_json",
      "starterCode": "def sanitize_config_json(raw_json: str) -> str:\n    # Return JSON string with sensitive keys removed, sorted keys\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"{\\\"host\\\": \\\"localhost\\\", \\\"password\\\": \\\"12345\\\", \\\"port\\\": 8080}\")",
          "expected": "{\"host\": \"localhost\", \"port\": 8080}",
          "description": "password stripped"
        },
        {
          "input": "(\"{}\")",
          "expected": "{}",
          "description": "Empty JSON"
        },
        {
          "input": "(\"{\\\"api_key\\\": \\\"xyz\\\", \\\"app\\\": \\\"web\\\"}\")",
          "expected": "{\"app\": \"web\"}",
          "description": "api_key stripped"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"{\\\"secret\\\": \\\"shh\\\", \\\"debug\\\": true}\")",
          "expected": "{\"debug\": true}",
          "description": "secret stripped"
        },
        {
          "input": "(\"{\\\"a\\\": 1, \\\"b\\\": 2}\")",
          "expected": "{\"a\": 1, \"b\": 2}",
          "description": "No sensitive keys"
        },
        {
          "input": "(\"{\\\"password\\\": \\\"p\\\", \\\"api_key\\\": \\\"k\\\", \\\"secret\\\": \\\"s\\\"}\")",
          "expected": "{}",
          "description": "All sensitive keys"
        }
      ],
      "referenceSolution": "def sanitize_config_json(raw_json: str) -> str:\n    import json\n    data = json.loads(raw_json)\n    blacklist = {\"password\", \"api_key\", \"secret\"}\n    cleaned = {k: v for k, v in data.items() if k.lower() not in blacklist}\n    return json.dumps(cleaned, sort_keys=True)"
    },
    {
      "id": "py-m10-vb-c2",
      "concept": "HTTP Requests & REST APIs",
      "difficulty": "Easy",
      "title": "HTTP Status Code Category Classifier",
      "scenario": "Given an integer HTTP status code, classify it into standard category: 2xx \"SUCCESS\", 3xx \"REDIRECT\", 4xx \"CLIENT_ERROR\", 5xx \"SERVER_ERROR\", else \"UNKNOWN\".",
      "functionName": "classify_status_code",
      "starterCode": "def classify_status_code(code: int) -> str:\n    # Return category string\n    pass\n",
      "visibleTests": [
        {
          "input": "(200,)",
          "expected": "\"SUCCESS\"",
          "description": "200 OK"
        },
        {
          "input": "(404,)",
          "expected": "\"CLIENT_ERROR\"",
          "description": "404 Not Found"
        },
        {
          "input": "(502,)",
          "expected": "\"SERVER_ERROR\"",
          "description": "502 Bad Gateway"
        }
      ],
      "hiddenTests": [
        {
          "input": "(301,)",
          "expected": "\"REDIRECT\"",
          "description": "301 Moved Permanently"
        },
        {
          "input": "(101,)",
          "expected": "\"UNKNOWN\"",
          "description": "101 Switching Protocols"
        },
        {
          "input": "(204,)",
          "expected": "\"SUCCESS\"",
          "description": "204 No Content"
        }
      ],
      "referenceSolution": "def classify_status_code(code: int) -> str:\n    if 200 <= code <= 299:\n        return \"SUCCESS\"\n    elif 300 <= code <= 399:\n        return \"REDIRECT\"\n    elif 400 <= code <= 499:\n        return \"CLIENT_ERROR\"\n    elif 500 <= code <= 599:\n        return \"SERVER_ERROR\"\n    return \"UNKNOWN\""
    },
    {
      "id": "py-m10-vb-c3",
      "concept": "Packaging & CLI Tools",
      "difficulty": "Intermediate",
      "title": "CLI Key-Value Flag Parser",
      "scenario": "Parse a list of command line arguments (e.g. `[\"--port\", \"8080\", \"--host=localhost\", \"-v\"]`) into a dictionary.",
      "functionName": "parse_cli_arguments",
      "starterCode": "def parse_cli_arguments(args_list: list) -> dict:\n    # Parse --key val, --key=val, or boolean flags -v. Return dict of {key: val}\n    pass\n",
      "visibleTests": [
        {
          "input": "([\"--port\", \"8080\", \"--host=localhost\"])",
          "expected": "{\"host\": \"localhost\", \"port\": \"8080\"}",
          "description": "Both space and equals formats"
        },
        {
          "input": "([])",
          "expected": "{}",
          "description": "Empty arguments"
        },
        {
          "input": "([\"--env=prod\", \"--debug\", \"false\"])",
          "expected": "{\"debug\": \"false\", \"env\": \"prod\"}",
          "description": "Standard options"
        }
      ],
      "hiddenTests": [
        {
          "input": "([\"--key=a=b=c\"])",
          "expected": "{\"key\": \"a=b=c\"}",
          "description": "Value contains equals"
        },
        {
          "input": "([\"--name\", \"Alice\"])",
          "expected": "{\"name\": \"Alice\"}",
          "description": "Single key-value pair"
        },
        {
          "input": "([\"--timeout\", \"30\", \"--retries\", \"3\"])",
          "expected": "{\"retries\": \"3\", \"timeout\": \"30\"}",
          "description": "Multiple space-delimited"
        }
      ],
      "referenceSolution": "def parse_cli_arguments(args_list: list) -> dict:\n    parsed = {}\n    i = 0\n    while i < len(args_list):\n        arg = args_list[i]\n        if arg.startswith(\"--\"):\n            clean = arg[2:]\n            if \"=\" in clean:\n                k, v = clean.split(\"=\", 1)\n                parsed[k] = v\n            else:\n                if i + 1 < len(args_list) and not args_list[i + 1].startswith(\"-\"):\n                    parsed[clean] = args_list[i + 1]\n                    i += 1\n                else:\n                    parsed[clean] = \"true\"\n        i += 1\n    return parsed"
    },
    {
      "id": "py-m10-vb-c4",
      "concept": "Testing & pytest",
      "difficulty": "Intermediate",
      "title": "Continuous Integration Test Flakiness Detector",
      "scenario": "Detect flaky tests: tests that have both at least one \"PASSED\" and at least one \"FAILED\" run across history.",
      "functionName": "detect_flaky_tests",
      "starterCode": "def detect_flaky_tests(history: list) -> list:\n    # history is list of {\"test_id\": str, \"outcome\": \"PASSED\"|\"FAILED\"}. Return sorted list of flaky test_ids.\n    pass\n",
      "visibleTests": [
        {
          "input": "([{\"test_id\": \"test_login\", \"outcome\": \"PASSED\"}, {\"test_id\": \"test_login\", \"outcome\": \"FAILED\"}, {\"test_id\": \"test_auth\", \"outcome\": \"PASSED\"}])",
          "expected": "[\"test_login\"]",
          "description": "test_login has both pass and fail"
        },
        {
          "input": "([{\"test_id\": \"t1\", \"outcome\": \"PASSED\"}, {\"test_id\": \"t2\", \"outcome\": \"FAILED\"}])",
          "expected": "[]",
          "description": "Consistently passed and consistently failed"
        },
        {
          "input": "([])",
          "expected": "[]",
          "description": "Empty history"
        }
      ],
      "hiddenTests": [
        {
          "input": "([{\"test_id\": \"A\", \"outcome\": \"FAILED\"}, {\"test_id\": \"A\", \"outcome\": \"PASSED\"}, {\"test_id\": \"B\", \"outcome\": \"FAILED\"}, {\"test_id\": \"B\", \"outcome\": \"PASSED\"}])",
          "expected": "[\"A\", \"B\"]",
          "description": "Two flaky tests sorted"
        },
        {
          "input": "([{\"test_id\": \"X\", \"outcome\": \"PASSED\"}, {\"test_id\": \"X\", \"outcome\": \"PASSED\"}])",
          "expected": "[]",
          "description": "All passes"
        },
        {
          "input": "([{\"test_id\": \"Z\", \"outcome\": \"FAILED\"}])",
          "expected": "[]",
          "description": "Single fail"
        }
      ],
      "referenceSolution": "def detect_flaky_tests(history: list) -> list:\n    outcomes = {}\n    for entry in history:\n        tid = entry[\"test_id\"]\n        out = entry[\"outcome\"]\n        if tid not in outcomes:\n            outcomes[tid] = set()\n        outcomes[tid].add(out)\n    flaky = [tid for tid, s in outcomes.items() if \"PASSED\" in s and \"FAILED\" in s]\n    return sorted(flaky)"
    },
    {
      "id": "py-m10-vb-c5",
      "concept": "JSON Serialization",
      "difficulty": "Difficult",
      "title": "JSON Lines Aggregator and Metric Reducer",
      "scenario": "Parse multiline JSONL records, calculate total request count, total bytes transferred, and average response latency.",
      "functionName": "aggregate_jsonl_metrics",
      "starterCode": "def aggregate_jsonl_metrics(jsonl_text: str) -> dict:\n    # Each line has {\"bytes\": int, \"latency_ms\": float}. Return {\"count\": N, \"total_bytes\": B, \"avg_latency_ms\": float_round_2}\n    pass\n",
      "visibleTests": [
        {
          "input": "(\"{\\\"bytes\\\": 100, \\\"latency_ms\\\": 10.5}\\n{\\\"bytes\\\": 200, \\\"latency_ms\\\": 20.5}\")",
          "expected": "{\"count\": 2, \"total_bytes\": 300, \"avg_latency_ms\": 15.5}",
          "description": "Two line average latency"
        },
        {
          "input": "(\"\")",
          "expected": "{\"count\": 0, \"total_bytes\": 0, \"avg_latency_ms\": 0.0}",
          "description": "Empty JSONL text"
        },
        {
          "input": "(\"{\\\"bytes\\\": 50, \\\"latency_ms\\\": 5.0}\")",
          "expected": "{\"count\": 1, \"total_bytes\": 50, \"avg_latency_ms\": 5.0}",
          "description": "Single record"
        }
      ],
      "hiddenTests": [
        {
          "input": "(\"{\\\"bytes\\\": 1000, \\\"latency_ms\\\": 100.0}\\n{\\\"bytes\\\": 1000, \\\"latency_ms\\\": 200.0}\\n{\\\"bytes\\\": 1000, \\\"latency_ms\\\": 300.0}\")",
          "expected": "{\"count\": 3, \"total_bytes\": 3000, \"avg_latency_ms\": 200.0}",
          "description": "Three records"
        },
        {
          "input": "(\"{\\\"bytes\\\": 0, \\\"latency_ms\\\": 1.25}\\n{\\\"bytes\\\": 0, \\\"latency_ms\\\": 2.25}\")",
          "expected": "{\"count\": 2, \"total_bytes\": 0, \"avg_latency_ms\": 1.75}",
          "description": "Zero bytes transferred"
        },
        {
          "input": "(\"{\\\"bytes\\\": 45, \\\"latency_ms\\\": 33.333}\")",
          "expected": "{\"count\": 1, \"total_bytes\": 45, \"avg_latency_ms\": 33.33}",
          "description": "Latency rounding"
        }
      ],
      "referenceSolution": "def aggregate_jsonl_metrics(jsonl_text: str) -> dict:\n    import json\n    lines = [l.strip() for l in jsonl_text.strip().split(\"\\n\") if l.strip()]\n    if not lines:\n        return {\"count\": 0, \"total_bytes\": 0, \"avg_latency_ms\": 0.0}\n    total_bytes = 0\n    total_lat = 0.0\n    for line in lines:\n        record = json.loads(line)\n        total_bytes += int(record.get(\"bytes\", 0))\n        total_lat += float(record.get(\"latency_ms\", 0.0))\n    count = len(lines)\n    avg_lat = round(total_lat / count, 2)\n    return {\n        \"count\": count,\n        \"total_bytes\": total_bytes,\n        \"avg_latency_ms\": avg_lat\n    }"
    }
  ]
};
