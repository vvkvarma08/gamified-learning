import type { GameData } from './types';

export const computersGames: Record<string, GameData> = {
  'computers-m1': {
    moduleId: 'computers-m1',
    gameType: 'coding-robot',
    title: { en: 'Coding Robot 3D: Computer Fundamentals & Hardware', te: 'Coding Robot 3D: Computer Fundamentals & Hardware' },
    instructions: {
      en: 'Program robot Byte to navigate the CPU grid, collect memory caches, and avoid hardware bus contention.',
      te: 'Program robot Byte to navigate the CPU grid, collect memory caches, and avoid hardware bus contention.',
    },
    hint: {
      en: 'Assemble step-by-step algorithms using sequence blocks: Forward, Turn, and Collect!',
      te: 'Assemble step-by-step algorithms using sequence blocks: Forward, Turn, and Collect!',
    },
    defaultTimerSeconds: 210,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Move forward twice to reach the CPU RAM register cache.', te: 'Move forward twice to reach the CPU RAM register cache.' },
        data: {
          title: 'Fetch RAM Register Cache',
          objective: 'Move forward 2 steps and collect the CPU register cache.',
          solution: ['FORWARD', 'FORWARD', 'COLLECT'],
        },
      },
      {
        level: 'medium',
        hint: { en: 'Turn right, advance, and extract the ALU accumulator value.', te: 'Turn right, advance, and extract the ALU accumulator value.' },
        data: {
          title: 'ALU Accumulator Data Fetch',
          objective: 'Advance 1 step, turn right, advance, and collect the ALU data.',
          solution: ['FORWARD', 'TURN_RIGHT', 'FORWARD', 'COLLECT'],
        },
      },
      {
        level: 'hard',
        hint: { en: 'Navigate past bus bottleneck: Forward, Turn Left, Forward, Turn Right, Forward, Collect.', te: 'Navigate past bus bottleneck: Forward, Turn Left, Forward, Turn Right, Forward, Collect.' },
        data: {
          title: 'I/O Bus Routing Protocol',
          objective: 'Navigate through motherboard trace pathways to extract GPU buffer.',
          solution: ['FORWARD', 'TURN_LEFT', 'FORWARD', 'TURN_RIGHT', 'FORWARD', 'COLLECT'],
        },
      },
    ],
  },

  'computers-m2': {
    moduleId: 'computers-m2',
    gameType: 'circuit-master',
    title: { en: 'Circuit Master 3D: Binary Logic & AND Gates', te: 'Circuit Master 3D: Binary Logic & AND Gates' },
    instructions: {
      en: 'Interact with breadboard switches to power electronic logic gates and illuminate LED signal lamps.',
      te: 'Interact with breadboard switches to power electronic logic gates and illuminate LED signal lamps.',
    },
    hint: {
      en: 'An AND gate requires both inputs to be HIGH (1) to produce an output signal of 1.',
      te: 'An AND gate requires both inputs to be HIGH (1) to produce an output signal of 1.',
    },
    defaultTimerSeconds: 200,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Turn Switch A and Switch B to ON (1) to complete the AND circuit.', te: 'Turn Switch A and Switch B to ON (1) to complete the AND circuit.' },
        data: {
          title: 'Basic 2-Input AND Gate',
          gate: 'AND',
          prompt: 'Power the LED using an AND gate: both Switch A and Switch B must be closed (ON).',
          explanation: 'In binary logic, 1 AND 1 = 1. Any input of 0 results in 0 (LED off).',
        },
      },
      {
        level: 'medium',
        hint: { en: 'An OR gate requires either Switch A OR Switch B to be ON.', te: 'An OR gate requires either Switch A OR Switch B to be ON.' },
        data: {
          title: 'Flexible OR Logic Circuit',
          gate: 'OR',
          prompt: 'Power the LED using an OR gate: at least one switch (A or B) must be closed (ON).',
          explanation: 'In binary logic, an OR gate outputs 1 if either input or both inputs are HIGH (1).',
        },
      },
      {
        level: 'hard',
        hint: { en: 'A NOT gate inverts the signal: when input is OFF (0), output is ON (1)!', te: 'A NOT gate inverts the signal: when input is OFF (0), output is ON (1)!' },
        data: {
          title: 'Inverter (NOT) Logic Circuit',
          gate: 'NOT',
          prompt: 'Power the LED using a NOT gate: leave Switch A open (OFF) to invert signal to HIGH (1).',
          explanation: 'A NOT gate inverts binary input: NOT 0 = 1; NOT 1 = 0.',
        },
      },
    ],
  },

  'computers-m3': {
    moduleId: 'computers-m3',
    gameType: 'coding-robot',
    title: { en: 'Coding Robot 3D: Algorithms & Step Sequences', te: 'Coding Robot 3D: Algorithms & Step Sequences' },
    instructions: {
      en: 'Design unambiguous step-by-step algorithms guiding Byte through complex labyrinth obstacles.',
      te: 'Design unambiguous step-by-step algorithms guiding Byte through complex labyrinth obstacles.',
    },
    hint: {
      en: 'An algorithm is a finite sequence of well-defined computer-implementable instructions.',
      te: 'An algorithm is a finite sequence of well-defined computer-implementable instructions.',
    },
    defaultTimerSeconds: 210,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Direct path: Move forward 2 units and collect.', te: 'Direct path: Move forward 2 units and collect.' },
        data: {
          title: 'Linear Sequential Algorithm',
          objective: 'Execute straight linear execution path: Forward -> Forward -> Collect.',
          solution: ['FORWARD', 'FORWARD', 'COLLECT'],
        },
      },
      {
        level: 'medium',
        hint: { en: 'Turn around obstacle: Forward, Turn Left, Forward, Turn Right, Collect.', te: 'Turn around obstacle: Forward, Turn Left, Forward, Turn Right, Collect.' },
        data: {
          title: 'Obstacle Avoidance Path',
          objective: 'Bypass firewall obstruction using sequential turns.',
          solution: ['FORWARD', 'TURN_LEFT', 'FORWARD', 'TURN_RIGHT', 'COLLECT'],
        },
      },
      {
        level: 'hard',
        hint: { en: 'Loop traversal: Forward, Forward, Turn Right, Forward, Collect.', te: 'Loop traversal: Forward, Forward, Turn Right, Forward, Collect.' },
        data: {
          title: 'Perimeter Scanning Sequence',
          objective: 'Traverse cyber perimeter corners to retrieve encrypted packet.',
          solution: ['FORWARD', 'FORWARD', 'TURN_RIGHT', 'FORWARD', 'COLLECT'],
        },
      },
    ],
  },

  'computers-m4': {
    moduleId: 'computers-m4',
    gameType: 'circuit-master',
    title: { en: 'Circuit Master 3D: Operating Systems & Memory Control', te: 'Circuit Master 3D: Operating Systems & Memory Control' },
    instructions: {
      en: 'Wire kernel interrupt circuits and privilege level switches on the motherboard.',
      te: 'Wire kernel interrupt circuits and privilege level switches on the motherboard.',
    },
    hint: {
      en: 'The OS manages hardware resources, process scheduling, and system calls.',
      te: 'The OS manages hardware resources, process scheduling, and system calls.',
    },
    defaultTimerSeconds: 200,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Both hardware interrupt line and CPU enable must be HIGH (AND gate).', te: 'Both hardware interrupt line and CPU enable must be HIGH (AND gate).' },
        data: {
          title: 'Kernel Interrupt Request (IRQ)',
          gate: 'AND',
          prompt: 'Activate the CPU Interrupt Handler: Switch A (IRQ) and Switch B (CPU Ready) must be ON.',
          explanation: 'Interrupt requests are acknowledged only when the CPU is ready to service high-priority signals.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Either User Mode or Kernel Mode request can wake the display driver (OR gate).', te: 'Either User Mode or Kernel Mode request can wake the display driver (OR gate).' },
        data: {
          title: 'Device Driver Access Bus',
          gate: 'OR',
          prompt: 'Trigger display driver wake signal using either User or System call (Switch A or Switch B).',
          explanation: 'Device drivers accept wake commands initiated from either application calls or kernel timers.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'A NOT gate asserts Active-Low chip reset (0 at input produces 1).', te: 'A NOT gate asserts Active-Low chip reset (0 at input produces 1).' },
        data: {
          title: 'Active-Low Reset Logic',
          gate: 'NOT',
          prompt: 'Assert system initialization using an active-low inverter: leave Switch A OFF to output HIGH (1).',
          explanation: 'Many microprocessors use active-low logic where logic 0 triggers hardware reset circuits.',
        },
      },
    ],
  },

  'computers-m5': {
    moduleId: 'computers-m5',
    gameType: 'coding-robot',
    title: { en: 'Coding Robot 3D: Flowcharts & Decision Loops', te: 'Coding Robot 3D: Flowcharts & Decision Loops' },
    instructions: {
      en: 'Implement conditional branching and loop iterations to automate Byte’s data collection runs.',
      te: 'Implement conditional branching and loop iterations to automate Byte’s data collection runs.',
    },
    hint: {
      en: 'Diamond symbols in flowcharts represent binary IF-THEN conditional decisions.',
      te: 'Diamond symbols in flowcharts represent binary IF-THEN conditional decisions.',
    },
    defaultTimerSeconds: 210,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Straight line algorithm: 2 forward steps then collect.', te: 'Straight line algorithm: 2 forward steps then collect.' },
        data: {
          title: 'Decision Branch: True Path',
          objective: 'Follow the True decision branch forward to collect energy node.',
          solution: ['FORWARD', 'FORWARD', 'COLLECT'],
        },
      },
      {
        level: 'medium',
        hint: { en: 'Condition False: Divert left, forward, turn right, collect.', te: 'Condition False: Divert left, forward, turn right, collect.' },
        data: {
          title: 'Else Branching Routine',
          objective: 'Divert through secondary error-handling branch to recover lost packet.',
          solution: ['TURN_LEFT', 'FORWARD', 'TURN_RIGHT', 'COLLECT'],
        },
      },
      {
        level: 'hard',
        hint: { en: 'Repeat loop iteration: Forward, Turn Right, Forward, Turn Left, Forward, Collect.', te: 'Repeat loop iteration: Forward, Turn Right, Forward, Turn Left, Forward, Collect.' },
        data: {
          title: 'Nested Iteration Loop',
          objective: 'Execute multi-stage loop iteration across zigzag memory banks.',
          solution: ['FORWARD', 'TURN_RIGHT', 'FORWARD', 'TURN_LEFT', 'FORWARD', 'COLLECT'],
        },
      },
    ],
  },

  'computers-m6': {
    moduleId: 'computers-m6',
    gameType: 'circuit-master',
    title: { en: 'Circuit Master 3D: Scratch Block Coding Logic', te: 'Circuit Master 3D: Scratch Block Coding Logic' },
    instructions: {
      en: 'Wire visual block logic connectors simulating Scratch broadcast events and sprite triggers.',
      te: 'Wire visual block logic connectors simulating Scratch broadcast events and sprite triggers.',
    },
    hint: {
      en: 'Scratch logic blocks include AND, OR, and NOT Boolean operators in green operator palettes.',
      te: 'Scratch logic blocks include AND, OR, and NOT Boolean operators in green operator palettes.',
    },
    defaultTimerSeconds: 200,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Both green flag and key pressed (AND gate).', te: 'Both green flag and key pressed (AND gate).' },
        data: {
          title: 'When Key Pressed AND Sprite Touched',
          gate: 'AND',
          prompt: 'Trigger sprite jump animation: Switch A (Key Pressed) AND Switch B (Sprite Clicked) must be ON.',
          explanation: 'Compound Boolean logic evaluates to true only when both conditions are satisfied simultaneously.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Touching edge OR touching obstacle triggers game over.', te: 'Touching edge OR touching obstacle triggers game over.' },
        data: {
          title: 'Touching Edge OR Barrier',
          gate: 'OR',
          prompt: 'Trigger game collision: activate either Switch A (Edge) or Switch B (Barrier).',
          explanation: 'In Scratch, an OR block triggers an action if any one of the specified events happens.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'NOT touching color green keeps sprite falling.', te: 'NOT touching color green keeps sprite falling.' },
        data: {
          title: 'NOT Touching Ground Platform',
          gate: 'NOT',
          prompt: 'Apply gravity while NOT on ground: leave Switch A OFF so inverter outputs HIGH (1).',
          explanation: 'The NOT block inverts Boolean conditions, perfect for gravity checks (NOT on ground).',
        },
      },
    ],
  },

  'computers-m7': {
    moduleId: 'computers-m7',
    gameType: 'coding-robot',
    title: { en: 'Coding Robot 3D: Python Syntax & Variables', te: 'Coding Robot 3D: Python Syntax & Variables' },
    instructions: {
      en: 'Construct algorithm sequences reflecting clean indentation and variable assignment in Python.',
      te: 'Construct algorithm sequences reflecting clean indentation and variable assignment in Python.',
    },
    hint: {
      en: 'Python uses 4-space indentation instead of curly braces to define code blocks!',
      te: 'Python uses 4-space indentation instead of curly braces to define code blocks!',
    },
    defaultTimerSeconds: 210,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Step forward 2 times to reach the string variable value.', te: 'Step forward 2 times to reach the string variable value.' },
        data: {
          title: 'Variable Assignment: count = 2',
          objective: 'Execute loop range(2): Move Forward 2 steps and collect value.',
          solution: ['FORWARD', 'FORWARD', 'COLLECT'],
        },
      },
      {
        level: 'medium',
        hint: { en: 'Turn right, step, turn left, step, collect.', te: 'Turn right, step, turn left, step, collect.' },
        data: {
          title: 'Function Definition: def navigate():',
          objective: 'Execute function body: turn right, step, turn left, step, collect.',
          solution: ['TURN_RIGHT', 'FORWARD', 'TURN_LEFT', 'FORWARD', 'COLLECT'],
        },
      },
      {
        level: 'hard',
        hint: { en: 'Step, step, turn left, step, collect.', te: 'Step, step, turn left, step, collect.' },
        data: {
          title: 'List Indexing: values[2]',
          objective: 'Access array index [2] across memory grid.',
          solution: ['FORWARD', 'FORWARD', 'TURN_LEFT', 'FORWARD', 'COLLECT'],
        },
      },
    ],
  },

  'computers-m8': {
    moduleId: 'computers-m8',
    gameType: 'circuit-master',
    title: { en: 'Circuit Master 3D: Internet & Networking Hardware', te: 'Circuit Master 3D: Internet & Networking Hardware' },
    instructions: {
      en: 'Wire router ethernet interfaces and packet routing logic gates.',
      te: 'Wire router ethernet interfaces and packet routing logic gates.',
    },
    hint: {
      en: 'Routers connect different networks using IP addresses, routing packets across packet-switched channels.',
      te: 'Routers connect different networks using IP addresses, routing packets across packet-switched channels.',
    },
    defaultTimerSeconds: 200,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Both DNS resolution and TCP handshake required (AND gate).', te: 'Both DNS resolution and TCP handshake required (AND gate).' },
        data: {
          title: 'TCP Handshake & DNS Resolution',
          gate: 'AND',
          prompt: 'Establish secure web connection: Switch A (DNS OK) and Switch B (TCP ACK) must both be ON.',
          explanation: 'Web browsers require successful DNS domain name resolution and TCP 3-way handshakes to transfer data.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Data can route via Wi-Fi OR Ethernet cable (OR gate).', te: 'Data can route via Wi-Fi OR Ethernet cable (OR gate).' },
        data: {
          title: 'Dual-Path Network Uplink',
          gate: 'OR',
          prompt: 'Send packet via redundant connection: enable either Switch A (Wi-Fi) or Switch B (Ethernet).',
          explanation: 'Redundant networking routes internet packets seamlessly across alternate physical mediums.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Firewall blocks packet when blocked_list is false (NOT gate).', te: 'Firewall blocks packet when blocked_list is false (NOT gate).' },
        data: {
          title: 'Firewall Packet Inspection',
          gate: 'NOT',
          prompt: 'Allow packet passing when NOT blacklisted: leave Switch A (Blacklist) OFF so inverter passes packet (1).',
          explanation: 'Network firewalls inspect incoming packets and permit entry only when no security blacklist rule is triggered.',
        },
      },
    ],
  },

  'computers-m9': {
    moduleId: 'computers-m9',
    gameType: 'coding-robot',
    title: { en: 'Coding Robot 3D: HTML & Web Structure', te: 'Coding Robot 3D: HTML & Web Structure' },
    instructions: {
      en: 'Assemble DOM tree hierarchy blocks to render a valid HTML webpage.',
      te: 'Assemble DOM tree hierarchy blocks to render a valid HTML webpage.',
    },
    hint: {
      en: 'HTML provides the semantic skeleton of web pages with opening and closing tags!',
      te: 'HTML provides the semantic skeleton of web pages with opening and closing tags!',
    },
    defaultTimerSeconds: 210,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Enter body tag: forward 2 steps and collect heading element.', te: 'Enter body tag: forward 2 steps and collect heading element.' },
        data: {
          title: 'DOM Element: <h1> Heading</h1>',
          objective: 'Navigate inside <body> tree: Forward -> Forward -> Collect <h1>.',
          solution: ['FORWARD', 'FORWARD', 'COLLECT'],
        },
      },
      {
        level: 'medium',
        hint: { en: 'Step into <div class="card">: turn right, step, turn left, collect.', te: 'Step into <div class="card">: turn right, step, turn left, collect.' },
        data: {
          title: 'Container Nesting: <div class="grid">',
          objective: 'Navigate into nested container element to fetch paragraph node.',
          solution: ['TURN_RIGHT', 'FORWARD', 'TURN_LEFT', 'COLLECT'],
        },
      },
      {
        level: 'hard',
        hint: { en: 'Forward, turn left, forward, turn right, forward, collect.', te: 'Forward, turn left, forward, turn right, forward, collect.' },
        data: {
          title: 'Interactive Button: <button onClick>',
          objective: 'Route event listener click handler to form submission endpoint.',
          solution: ['FORWARD', 'TURN_LEFT', 'FORWARD', 'TURN_RIGHT', 'FORWARD', 'COLLECT'],
        },
      },
    ],
  },

  'computers-m10': {
    moduleId: 'computers-m10',
    gameType: 'circuit-master',
    title: { en: 'Circuit Master 3D: Cyber Safety & Cryptography', te: 'Circuit Master 3D: Cyber Safety & Cryptography' },
    instructions: {
      en: 'Configure two-factor authentication (2FA) and cryptographic cipher logic circuits.',
      te: 'Configure two-factor authentication (2FA) and cryptographic cipher logic circuits.',
    },
    hint: {
      en: 'Strong cybersecurity uses Two-Factor Authentication (something you know + something you have) and end-to-end encryption.',
      te: 'Strong cybersecurity uses Two-Factor Authentication (something you know + something you have) and end-to-end encryption.',
    },
    defaultTimerSeconds: 200,
    levels: [
      {
        level: 'easy',
        hint: { en: '2FA requires both Password AND OTP Code (AND gate).', te: '2FA requires both Password AND OTP Code (AND gate).' },
        data: {
          title: 'Two-Factor Authentication (2FA)',
          gate: 'AND',
          prompt: 'Unlock secure vault: both Switch A (Password) and Switch B (Biometric / OTP) must be ON.',
          explanation: 'Two-factor authentication ensures accounts remain secure even if passwords are leaked.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Alert triggers if malware detected OR phishing link clicked (OR gate).', te: 'Alert triggers if malware detected OR phishing link clicked (OR gate).' },
        data: {
          title: 'Intrusion Detection System',
          gate: 'OR',
          prompt: 'Trigger security defense: either Switch A (Malware) or Switch B (Phishing Click) activates alarm.',
          explanation: 'Intrusion prevention triggers defense protocols immediately upon detecting any threat vector.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Encrypted tunnel is secure when NOT compromised (NOT gate).', te: 'Encrypted tunnel is secure when NOT compromised (NOT gate).' },
        data: {
          title: 'End-to-End Encryption Tunnel',
          gate: 'NOT',
          prompt: 'Maintain encryption tunnel: keep Switch A (Tamper Probe) OFF so inverter sustains green secure connection (1).',
          explanation: 'Cryptographic hash functions alert systems if a single bit has been altered or tampered with in transit.',
        },
      },
    ],
  },
};
