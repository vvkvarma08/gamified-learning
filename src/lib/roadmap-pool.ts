import { courses } from './curriculum';

export interface PoolRoadmapAssignment {
  level: 'Easy' | 'Intermediate' | 'Difficult';
  title: string;
  problem: string;
  hint?: string;
  answer: string;
}

export interface PoolRoadmapDay {
  day: number;
  focusConcepts: string[];
  studyTaskMinutes: number;
  studyTaskDescription: string;
  assignments: PoolRoadmapAssignment[];
}

export interface RoadmapSet {
  id: string;
  version: number;
  days: PoolRoadmapDay[];
}

export function getFallbackRoadmapPool(moduleId: string, weakConcepts: string[] = []): RoadmapSet[] {
  const [courseId, modPart] = moduleId.split('-');
  const order = parseInt(modPart?.replace('m', '') || '1', 10);
  const course = courses.find((c) => c.id === courseId);
  const modDef = course?.modules.find((m) => m.order === order);
  const concepts = weakConcepts.length > 0 ? weakConcepts : modDef?.concepts || ['Core Syntax', 'Control Logic', 'Data Modeling', 'Optimization'];

  // 3 distinct sets per module
  return [1, 2, 3].map((setNum) => {
    return {
      id: `${moduleId}-rm-set${setNum}`,
      version: setNum,
      days: [
        {
          day: 1,
          focusConcepts: [concepts[0] || 'Core Syntax', concepts[1 % concepts.length] || 'Control Logic'],
          studyTaskMinutes: 25,
          studyTaskDescription: `Review foundational mechanics and common anti-patterns for ${concepts[0] || 'Syntax'} in the video lecture.`,
          assignments: [
            {
              level: 'Easy',
              title: `Day 1 - ${concepts[0]} Diagnostic (Set ${setNum})`,
              problem: `Identify the bug in the given ${concepts[0]} snippet and explain how memory allocation behaves.`,
              hint: `Check type mutability and scope boundaries.`,
              answer: `Ensure variables are declared within valid scope and check for immutable re-assignment overhead.`,
            },
            {
              level: 'Intermediate',
              title: `Day 1 - Conditional Filter Validation (Set ${setNum})`,
              problem: `Construct a robust validation routine for ${concepts[1 % concepts.length]} that handles edge cases like None, empty collections, and zero values.`,
              hint: `Use explicit falsiness checks instead of implicit bool coercion.`,
              answer: `def validate(val):\n    if val is None:\n        return False\n    return bool(val)`,
            },
            {
              level: 'Difficult',
              title: `Day 1 - Performance & Resource Invariant (Set ${setNum})`,
              problem: `Design an execution wrapper around ${concepts[0]} that asserts preconditions and rolls back state if an exception is raised.`,
              hint: `Use try/finally or a context manager pattern.`,
              answer: `class SafeContext:\n    def __enter__(self): pass\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        if exc_type:\n            # rollback state\n            return False`,
            },
          ],
        },
        {
          day: 2,
          focusConcepts: [concepts[2 % concepts.length] || 'Data Flow', concepts[3 % concepts.length] || 'State Management'],
          studyTaskMinutes: 30,
          studyTaskDescription: `Deep dive into ${concepts[2 % concepts.length]} edge cases, complexity implications, and tracing dry-runs.`,
          assignments: [
            {
              level: 'Easy',
              title: `Day 2 - Iteration & Key Access (Set ${setNum})`,
              problem: `Safely traverse a nested structure for ${concepts[2 % concepts.length]} without throwing KeyError or IndexError.`,
              hint: `Use .get() or default dictionaries.`,
              answer: `def safe_get(d, key, default=None):\n    return d.get(key, default) if isinstance(d, dict) else default`,
            },
            {
              level: 'Intermediate',
              title: `Day 2 - Aggregation Pipeline (Set ${setNum})`,
              problem: `Transform an unformatted stream of events into aggregated metrics grouped by ${concepts[2 % concepts.length]}.`,
              hint: `Accumulate with dictionary or collections.Counter.`,
              answer: `from collections import Counter\ncounts = Counter(event['type'] for event in stream if 'type' in event)`,
            },
            {
              level: 'Difficult',
              title: `Day 2 - Algorithmic Partitioning (Set ${setNum})`,
              problem: `Optimize an O(N^2) lookup over ${concepts[3 % concepts.length]} down to O(N) using auxiliary hash indexing.`,
              hint: `Pre-populate a set or dictionary in a single pass.`,
              answer: `seen = set(arr)\nreturn [x for x in target if x in seen] # O(1) lookups`,
            },
          ],
        },
        {
          day: 3,
          focusConcepts: ['Comprehensive Synthesis', concepts[0] || 'Core Mechanics'],
          studyTaskMinutes: 20,
          studyTaskDescription: `Synthesize all concepts with a timed practice test run and final review of key definitions.`,
          assignments: [
            {
              level: 'Easy',
              title: `Day 3 - Rapid Recall Check (Set ${setNum})`,
              problem: `Write the standard function signature and docstring contract for a production handler in this module.`,
              hint: `Include parameter types, return type, and potential exceptions.`,
              answer: `def process(data: list) -> dict:\n    """Processes items and returns summary metrics."""\n    return {'count': len(data)}`,
            },
            {
              level: 'Intermediate',
              title: `Day 3 - Real-World Bug Hunt (Set ${setNum})`,
              problem: `Fix an off-by-one boundary error in a sliding sequence aggregator.`,
              hint: `Check range upper bound: range(len(items) - k + 1).`,
              answer: `for i in range(len(items) - k + 1):\n    window = items[i:i+k]`,
            },
            {
              level: 'Difficult',
              title: `Day 3 - End-to-End Test Simulation (Set ${setNum})`,
              problem: `Implement a mini-module challenge incorporating both logic validation and exception safety.`,
              hint: `Structure code into a clear class or function with validation.`,
              answer: `def execute_pipeline(items):\n    if not items: return None\n    return sum(items) / len(items)`,
            },
          ],
        },
      ],
    };
  });
}
