import type { GameData } from './types';

export const mathsGames: Record<string, GameData> = {
  'maths-m1': {
    moduleId: 'maths-m1',
    gameType: 'projectile',
    title: { en: 'Place Value 3D Trajectory Quest', te: 'Place Value 3D Trajectory Quest' },
    instructions: {
      en: 'Calculate the launch elevation angle and velocity to hit the target place value board.',
      te: 'Calculate the launch elevation angle and velocity to hit the target place value board.',
    },
    hint: {
      en: 'Use a 45 degree angle for maximum range, then fine-tune velocity!',
      te: 'Use a 45 degree angle for maximum range, then fine-tune velocity!',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Try angle 45° and velocity 14 m/s to reach the 20m target.', te: 'Try angle 45° and velocity 14 m/s to reach the 20m target.' },
        data: {
          targetDistance: 20,
          targetHeight: 2,
          targetLabel: 'Target: 1 Lakh = 100,000 (20m away)',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Target is 28m away! Increase velocity to around 17 m/s.', te: 'Target is 28m away! Increase velocity to around 17 m/s.' },
        data: {
          targetDistance: 28,
          targetHeight: 2.5,
          targetLabel: 'Target: 1 Crore = 10,000,000 (28m away)',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
      {
        level: 'hard',
        hint: { en: 'High platform at 35m! Aim higher angle (50°) with high velocity.', te: 'High platform at 35m! Aim higher angle (50°) with high velocity.' },
        data: {
          targetDistance: 35,
          targetHeight: 3.5,
          targetLabel: 'Target: 100 Million International System (35m away)',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
    ],
  },

  'maths-m2': {
    moduleId: 'maths-m2',
    gameType: 'number-escape',
    title: { en: 'Whole Numbers 3D Escape', te: 'Whole Numbers 3D Escape' },
    instructions: {
      en: 'Select the glowing number crystals that satisfy the whole number equation to unlock the cyber laser gate.',
      te: 'Select the glowing number crystals that satisfy the whole number equation to unlock the cyber laser gate.',
    },
    hint: {
      en: 'Look for the combination of numbers that sum or multiply to the target value.',
      te: 'Look for the combination of numbers that sum or multiply to the target value.',
    },
    defaultTimerSeconds: 200,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Find numbers that add up to 25.', te: 'Find numbers that add up to 25.' },
        data: {
          challenge: 'Sum of Consecutive Whole Numbers',
          condition: 'Select crystals that sum to 25: (12 + 13)',
          crystals: [
            { id: 'c1', val: 12, isCorrect: true },
            { id: 'c2', val: 13, isCorrect: true },
            { id: 'c3', val: 7, isCorrect: false },
            { id: 'c4', val: 9, isCorrect: false },
          ],
        },
      },
      {
        level: 'medium',
        hint: { en: 'Select prime factors that multiply to 42.', te: 'Select prime factors that multiply to 42.' },
        data: {
          challenge: 'Prime Factor Multiplication',
          condition: 'Select crystals that multiply to 42: (2 × 3 × 7)',
          crystals: [
            { id: 'c1', val: 2, isCorrect: true },
            { id: 'c2', val: 3, isCorrect: true },
            { id: 'c3', val: 5, isCorrect: false },
            { id: 'c4', val: 7, isCorrect: true },
            { id: 'c5', val: 11, isCorrect: false },
          ],
        },
      },
      {
        level: 'hard',
        hint: { en: 'Select factors that satisfy the distributive property.', te: 'Select factors that satisfy the distributive property.' },
        data: {
          challenge: 'Distributive Property Lock: 6 × (10 + 5) = 90',
          condition: 'Select crystals for 6, 10, and 5',
          crystals: [
            { id: 'c1', val: 6, isCorrect: true },
            { id: 'c2', val: 10, isCorrect: true },
            { id: 'c3', val: 5, isCorrect: true },
            { id: 'c4', val: 8, isCorrect: false },
            { id: 'c5', val: 15, isCorrect: false },
          ],
        },
      },
    ],
  },

  'maths-m3': {
    moduleId: 'maths-m3',
    gameType: 'projectile',
    title: { en: 'Factors & Multiples 3D Cannon', te: 'Factors & Multiples 3D Cannon' },
    instructions: {
      en: 'Calculate trajectory to land directly on the correct common multiple target.',
      te: 'Calculate trajectory to land directly on the correct common multiple target.',
    },
    hint: {
      en: 'Find the LCM or HCF indicated on the target board!',
      te: 'Find the LCM or HCF indicated on the target board!',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Target distance 18m: LCM of 6 and 9 is 18.', te: 'Target distance 18m: LCM of 6 and 9 is 18.' },
        data: {
          targetDistance: 18,
          targetHeight: 2,
          targetLabel: 'Target: LCM(6, 9) = 18m',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Target distance 24m: Common multiple of 4, 6, and 8.', te: 'Target distance 24m: Common multiple of 4, 6, and 8.' },
        data: {
          targetDistance: 24,
          targetHeight: 2.2,
          targetLabel: 'Target: LCM(4, 6, 8) = 24m',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Target distance 30m: Common multiple of 5, 6, and 10.', te: 'Target distance 30m: Common multiple of 5, 6, and 10.' },
        data: {
          targetDistance: 30,
          targetHeight: 3,
          targetLabel: 'Target: LCM(5, 6, 10) = 30m',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
    ],
  },

  'maths-m4': {
    moduleId: 'maths-m4',
    gameType: 'number-escape',
    title: { en: 'Geometry Chamber 3D Escape', te: 'Geometry Chamber 3D Escape' },
    instructions: {
      en: 'Select the polygon and angle degree crystals that open the chamber door.',
      te: 'Select the polygon and angle degree crystals that open the chamber door.',
    },
    hint: {
      en: 'Remember: Angles of a triangle sum to 180°!',
      te: 'Remember: Angles of a triangle sum to 180°!',
    },
    defaultTimerSeconds: 190,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Select angles that sum to 180° for an equilateral triangle.', te: 'Select angles that sum to 180° for an equilateral triangle.' },
        data: {
          challenge: 'Equilateral Triangle Angles',
          condition: 'Select three 60° angle crystals: 60° + 60° + 60° = 180°',
          crystals: [
            { id: 'c1', val: 60, isCorrect: true },
            { id: 'c2', val: 90, isCorrect: false },
            { id: 'c3', val: 45, isCorrect: false },
          ],
        },
      },
      {
        level: 'medium',
        hint: { en: 'Right triangle angles: 90° + 45° + 45°.', te: 'Right triangle angles: 90° + 45° + 45°.' },
        data: {
          challenge: 'Isosceles Right Triangle',
          condition: 'Select crystals 90 and 45',
          crystals: [
            { id: 'c1', val: 90, isCorrect: true },
            { id: 'c2', val: 45, isCorrect: true },
            { id: 'c3', val: 30, isCorrect: false },
            { id: 'c4', val: 75, isCorrect: false },
          ],
        },
      },
      {
        level: 'hard',
        hint: { en: 'Quadrilateral interior angles sum to 360°.', te: 'Quadrilateral interior angles sum to 360°.' },
        data: {
          challenge: 'Quadrilateral Angle Sum: 360°',
          condition: 'Select crystals that sum to 360: 120 + 80 + 160',
          crystals: [
            { id: 'c1', val: 120, isCorrect: true },
            { id: 'c2', val: 80, isCorrect: true },
            { id: 'c3', val: 160, isCorrect: true },
            { id: 'c4', val: 50, isCorrect: false },
          ],
        },
      },
    ],
  },

  'maths-m5': {
    moduleId: 'maths-m5',
    gameType: 'projectile',
    title: { en: 'Elementary Shapes 3D Trajectory', te: 'Elementary Shapes 3D Trajectory' },
    instructions: {
      en: 'Launch the cannonball towards target vertices and face count boards.',
      te: 'Launch the cannonball towards target vertices and face count boards.',
    },
    hint: {
      en: 'A cube has 6 faces and 8 vertices!',
      te: 'A cube has 6 faces and 8 vertices!',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Cube faces target at 16m.', te: 'Cube faces target at 16m.' },
        data: {
          targetDistance: 16,
          targetHeight: 2,
          targetLabel: 'Target: Cube Faces = 6 (16m)',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Cube vertices target at 24m.', te: 'Cube vertices target at 24m.' },
        data: {
          targetDistance: 24,
          targetHeight: 2.2,
          targetLabel: 'Target: Cube Vertices = 8 (24m)',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Cube edges target at 32m.', te: 'Cube edges target at 32m.' },
        data: {
          targetDistance: 32,
          targetHeight: 3,
          targetLabel: 'Target: Cube Edges = 12 (32m)',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
    ],
  },

  'maths-m6': {
    moduleId: 'maths-m6',
    gameType: 'number-escape',
    title: { en: 'Integers 3D Laser Chamber', te: 'Integers 3D Laser Chamber' },
    instructions: {
      en: 'Balance positive and negative integers to achieve net zero charge and unlock the laser gate.',
      te: 'Balance positive and negative integers to achieve net zero charge and unlock the laser gate.',
    },
    hint: {
      en: 'Positive and negative values cancel each other out: (+5) + (-5) = 0.',
      te: 'Positive and negative values cancel each other out: (+5) + (-5) = 0.',
    },
    defaultTimerSeconds: 200,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Pair +8 with its additive inverse.', te: 'Pair +8 with its additive inverse.' },
        data: {
          challenge: 'Additive Inverse Balance',
          condition: 'Select crystals that cancel to zero: (+8) and (-8)',
          crystals: [
            { id: 'c1', val: 8, isCorrect: true },
            { id: 'c2', val: -8, isCorrect: true },
            { id: 'c3', val: 4, isCorrect: false },
          ],
        },
      },
      {
        level: 'medium',
        hint: { en: 'Evaluate (-15) + (+25) = +10.', te: 'Evaluate (-15) + (+25) = +10.' },
        data: {
          challenge: 'Integer Addition to +10',
          condition: 'Select crystals (-15) and (+25)',
          crystals: [
            { id: 'c1', val: -15, isCorrect: true },
            { id: 'c2', val: 25, isCorrect: true },
            { id: 'c3', val: -10, isCorrect: false },
            { id: 'c4', val: 5, isCorrect: false },
          ],
        },
      },
      {
        level: 'hard',
        hint: { en: 'Evaluate (-4) × (-5) = +20.', te: 'Evaluate (-4) × (-5) = +20.' },
        data: {
          challenge: 'Negative Multiplication Product',
          condition: 'Select crystals (-4) and (-5)',
          crystals: [
            { id: 'c1', val: -4, isCorrect: true },
            { id: 'c2', val: -5, isCorrect: true },
            { id: 'c3', val: 10, isCorrect: false },
            { id: 'c4', val: -20, isCorrect: false },
          ],
        },
      },
    ],
  },

  'maths-m7': {
    moduleId: 'maths-m7',
    gameType: 'projectile',
    title: { en: 'Fractions 3D Parabola Quest', te: 'Fractions 3D Parabola Quest' },
    instructions: {
      en: 'Fire the projectile to match equivalent fraction target distances.',
      te: 'Fire the projectile to match equivalent fraction target distances.',
    },
    hint: {
      en: '1/2 of 40m is 20m! 3/4 of 40m is 30m.',
      te: '1/2 of 40m is 20m! 3/4 of 40m is 30m.',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Half distance (1/2 of 40) = 20m.', te: 'Half distance (1/2 of 40) = 20m.' },
        data: {
          targetDistance: 20,
          targetHeight: 2,
          targetLabel: 'Target: 1/2 of 40m = 20m',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Three quarters distance (3/4 of 36) = 27m.', te: 'Three quarters distance (3/4 of 36) = 27m.' },
        data: {
          targetDistance: 27,
          targetHeight: 2.4,
          targetLabel: 'Target: 3/4 of 36m = 27m',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Five sixths distance (5/6 of 42) = 35m.', te: 'Five sixths distance (5/6 of 42) = 35m.' },
        data: {
          targetDistance: 35,
          targetHeight: 3.2,
          targetLabel: 'Target: 5/6 of 42m = 35m',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
    ],
  },

  'maths-m8': {
    moduleId: 'maths-m8',
    gameType: 'number-escape',
    title: { en: 'Decimals 3D Cyber Vault', te: 'Decimals 3D Cyber Vault' },
    instructions: {
      en: 'Combine decimal crystals to reach the exact target sum and escape the chamber.',
      te: 'Combine decimal crystals to reach the exact target sum and escape the chamber.',
    },
    hint: {
      en: 'Line up tenths and hundredths carefully when adding decimals.',
      te: 'Line up tenths and hundredths carefully when adding decimals.',
    },
    defaultTimerSeconds: 200,
    levels: [
      {
        level: 'easy',
        hint: { en: '0.75 + 0.25 = 1.0.', te: '0.75 + 0.25 = 1.0.' },
        data: {
          challenge: 'Decimal Sum to Whole Number 1.0',
          condition: 'Select crystals 0.75 and 0.25',
          crystals: [
            { id: 'c1', val: 0.75, isCorrect: true },
            { id: 'c2', val: 0.25, isCorrect: true },
            { id: 'c3', val: 0.45, isCorrect: false },
          ],
        },
      },
      {
        level: 'medium',
        hint: { en: '1.4 + 2.6 = 4.0.', te: '1.4 + 2.6 = 4.0.' },
        data: {
          challenge: 'Tenths Addition to 4.0',
          condition: 'Select crystals 1.4 and 2.6',
          crystals: [
            { id: 'c1', val: 1.4, isCorrect: true },
            { id: 'c2', val: 2.6, isCorrect: true },
            { id: 'c3', val: 1.8, isCorrect: false },
            { id: 'c4', val: 3.2, isCorrect: false },
          ],
        },
      },
      {
        level: 'hard',
        hint: { en: '5.25 + 4.75 = 10.0.', te: '5.25 + 4.75 = 10.0.' },
        data: {
          challenge: 'Hundredths Balance to 10.0',
          condition: 'Select crystals 5.25 and 4.75',
          crystals: [
            { id: 'c1', val: 5.25, isCorrect: true },
            { id: 'c2', val: 4.75, isCorrect: true },
            { id: 'c3', val: 6.15, isCorrect: false },
            { id: 'c4', val: 3.95, isCorrect: false },
          ],
        },
      },
    ],
  },

  'maths-m9': {
    moduleId: 'maths-m9',
    gameType: 'projectile',
    title: { en: 'Data Handling 3D Trajectory', te: 'Data Handling 3D Trajectory' },
    instructions: {
      en: 'Calculate the average (mean) or median value to find the correct target distance.',
      te: 'Calculate the average (mean) or median value to find the correct target distance.',
    },
    hint: {
      en: 'Mean = Sum of observations / Total count.',
      te: 'Mean = Sum of observations / Total count.',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Mean of (15, 20, 25) = 20m.', te: 'Mean of (15, 20, 25) = 20m.' },
        data: {
          targetDistance: 20,
          targetHeight: 2,
          targetLabel: 'Target: Mean(15, 20, 25) = 20m',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Median of (18, 22, 26, 30, 34) = 26m.', te: 'Median of (18, 22, 26, 30, 34) = 26m.' },
        data: {
          targetDistance: 26,
          targetHeight: 2.5,
          targetLabel: 'Target: Median = 26m',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Mean of (25, 30, 35, 40) = 32.5m ≈ 33m.', te: 'Mean of (25, 30, 35, 40) = 32.5m ≈ 33m.' },
        data: {
          targetDistance: 33,
          targetHeight: 3.2,
          targetLabel: 'Target: Mean = 33m',
          equation: 'Range ≈ v² · sin(2θ) / 9.8',
        },
      },
    ],
  },

  'maths-m10': {
    moduleId: 'maths-m10',
    gameType: 'number-escape',
    title: { en: 'Perimeter & Area 3D Escape', te: 'Perimeter & Area 3D Escape' },
    instructions: {
      en: 'Select the dimension crystals that produce the required perimeter or area to open the exit.',
      te: 'Select the dimension crystals that produce the required perimeter or area to open the exit.',
    },
    hint: {
      en: 'Rectangle Perimeter = 2 × (Length + Breadth); Area = Length × Breadth.',
      te: 'Rectangle Perimeter = 2 × (Length + Breadth); Area = Length × Breadth.',
    },
    defaultTimerSeconds: 200,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Square side 6 has perimeter 24 (4 × 6).', te: 'Square side 6 has perimeter 24 (4 × 6).' },
        data: {
          challenge: 'Square Perimeter: 24m',
          condition: 'Select side length crystal: 6',
          crystals: [
            { id: 'c1', val: 6, isCorrect: true },
            { id: 'c2', val: 8, isCorrect: false },
            { id: 'c3', val: 12, isCorrect: false },
          ],
        },
      },
      {
        level: 'medium',
        hint: { en: 'Rectangle with length 8 and breadth 5 has area 40.', te: 'Rectangle with length 8 and breadth 5 has area 40.' },
        data: {
          challenge: 'Rectangle Area = 40 sq m',
          condition: 'Select crystals 8 and 5',
          crystals: [
            { id: 'c1', val: 8, isCorrect: true },
            { id: 'c2', val: 5, isCorrect: true },
            { id: 'c3', val: 7, isCorrect: false },
            { id: 'c4', val: 10, isCorrect: false },
          ],
        },
      },
      {
        level: 'hard',
        hint: { en: 'Rectangle with perimeter 36: 2 × (11 + 7) = 36.', te: 'Rectangle with perimeter 36: 2 × (11 + 7) = 36.' },
        data: {
          challenge: 'Perimeter = 36m: 2 × (L + B)',
          condition: 'Select crystals 11 and 7',
          crystals: [
            { id: 'c1', val: 11, isCorrect: true },
            { id: 'c2', val: 7, isCorrect: true },
            { id: 'c3', val: 9, isCorrect: false },
            { id: 'c4', val: 14, isCorrect: false },
          ],
        },
      },
    ],
  },
};
