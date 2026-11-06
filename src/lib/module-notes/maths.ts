import type { ModuleNotes } from './types';

export const mathsNotes: Record<string, ModuleNotes> = {
  'maths-m1': {
    overview: [
      'Welcome to the wonderful world of big numbers! In this topic, we learn how to read, compare, and organize numbers with five, six, or more digits.',
      'Numbers help us count tickets at a cricket match, stars in the night sky, and seeds in a sunflower.',
    ],
    objectives: [
      'Read and write numbers using the Indian and International systems',
      'Compare two numbers and find which is greater',
      'Round off numbers to the nearest ten or hundred',
      'Discover how Roman numerals work on clocks and book chapters',
    ],
    concepts: [
      {
        concept: 'Place Value & Face Value',
        explanation: 'Face value is just what the digit looks like. Place value tells you how much that digit is worth depending on where it sits in the number. In 4,520, the face value of 5 is 5, but its place value is 500!',
        example: 'If you have five 100-rupee notes, the place value is 500 rupees.',
        rememberThis: 'Place value changes when the digit moves, but face value always stays the same!',
      },
      {
        concept: 'Comparing Numbers',
        explanation: 'To see which number is bigger, first count the number of digits. More digits always means a bigger number! If both have the same number of digits, compare from the leftmost digit towards the right.',
        example: 'At a cricket stadium, 42,500 fans attended on Saturday and 48,200 fans on Sunday. Sunday had more fans because 8 thousand is greater than 2 thousand.',
        rememberThis: 'The crocodile mouth > always opens towards the bigger number!',
      },
      {
        concept: 'Indian & International Systems',
        explanation: 'In the Indian system, we group digits into ones, thousands, lakhs, and crores with commas after 3 digits, then every 2 digits. In the International system, we group in threes: ones, thousands, and millions.',
        example: '1,00,000 in India is one lakh, while in the International system it is written as 100,000 (one hundred thousand).',
        rememberThis: 'Indian commas go 3, 2, 2. International commas always go 3, 3, 3!',
      },
      {
        concept: 'Estimation & Rounding',
        explanation: 'Rounding gives us a quick, sensible guess without counting every single tiny thing. If the next digit is 5 or more, round up. If it is 4 or less, round down.',
        example: 'If a bag of sweet mangoes costs 78 rupees, we round it to 80 rupees for quick mental math.',
        rememberThis: '5 or more, raise the score! 4 or less, let it rest!',
      },
      {
        concept: 'Roman Numerals',
        explanation: 'The Romans used 7 letters: I (1), V (5), X (10), L (50), C (100), D (500), and M (1000). Placing a smaller letter before a larger one means subtract; after means add!',
        example: 'VI is 5 + 1 = 6, while IV is 5 - 1 = 4.',
        rememberThis: 'Never repeat a Roman numeral symbol more than three times in a row!',
      },
    ],
    keyTerms: ['Place Value', 'Face Value', 'Lakh', 'Million', 'Estimation', 'Roman Numerals'],
    commonMistakes: [
      'Putting commas in the wrong spots when switching between Indian and International systems.',
      'Repeating symbols like V, L, or D in Roman numerals (they are never repeated!).',
    ],
    summary: 'Numbers help us measure the whole universe! Master their places, commas, and roman symbols to unlock math superpowers.',
    furtherReading: ['NCERT Mathematics Class 6 Chapter 1', 'Telangana SCERT Class 6 Ganitham Chapter 1'],
  },
  'maths-m2': {
    overview: [
      'Whole numbers start at 0 and go on forever: 0, 1, 2, 3, 4, and beyond! There are no fractions or negative numbers here.',
      'We can imagine whole numbers as steps on a straight line where every step moves forward by one.',
    ],
    objectives: [
      'Find the predecessor (step before) and successor (step after) of any number',
      'Draw and hop along the number line',
      'Add and multiply numbers using jumps on a number line',
    ],
    concepts: [
      {
        concept: 'Predecessor & Successor',
        explanation: 'The successor is the number that comes right after (add 1). The predecessor is the number that comes right before (subtract 1). Zero is special because it has no predecessor in whole numbers!',
        example: 'If you are on step 19, the next step is 20 (successor) and the step behind is 18 (predecessor).',
        rememberThis: 'Zero is the smallest whole number and has no predecessor in whole numbers!',
      },
      {
        concept: 'The Number Line',
        explanation: 'A number line is a straight line marked with numbers at equal spaces. Moving to the right makes numbers bigger. Moving to the left makes numbers smaller.',
        example: 'To add 3 + 4, stand on 3 and take 4 hops to the right to land on 7!',
        rememberThis: 'Hop right to add, hop left to subtract!',
      },
      {
        concept: 'Addition on Number Line',
        explanation: 'Start at the first number. Each hop to the right adds 1. When adding 5 + 2, start at 5, take two hops right: 6, then 7.',
        example: 'A frog on lily pad 4 jumps 3 pads to the right and lands on pad 7.',
        rememberThis: 'Keep your hops equally spaced so your number line is fair and neat.',
      },
      {
        concept: 'Properties of Whole Numbers',
        explanation: 'Adding whole numbers in any order gives the same answer: 3 + 5 is 8, and 5 + 3 is 8! This friendly rule is called the commutative property.',
        example: 'Putting 4 red marbles in a box then 6 blue marbles is the same as putting 6 blue first and 4 red after.',
        rememberThis: 'Order does not change the sum or product of whole numbers!',
      },
    ],
    keyTerms: ['Whole Numbers', 'Successor', 'Predecessor', 'Number Line', 'Commutative'],
    commonMistakes: [
      'Thinking that natural numbers and whole numbers are identical (whole numbers include zero!).',
    ],
    summary: 'Whole numbers are the friendly steps we use for everyday counting.',
    furtherReading: ['NCERT Mathematics Class 6 Chapter 2'],
  },
  'maths-m3': {
    overview: [
      'Numbers love to hide inside other numbers! Factors divide a number evenly with zero remainder, while multiples are the skip-counting steps.',
      'In this topic, we become number detectives solving prime and composite puzzles.',
    ],
    objectives: [
      'List all factors and multiples of a number',
      'Tell prime numbers from composite numbers',
      'Test divisibility by 2, 3, 5, and 10 in seconds',
      'Find Highest Common Factor (HCF) and Lowest Common Multiple (LCM)',
    ],
    concepts: [
      {
        concept: 'Factors & Multiples',
        explanation: 'A factor divides a number completely with no leftovers. A multiple is what you get when you multiply that number by 1, 2, 3, and so on.',
        example: 'Factors of 12 are 1, 2, 3, 4, 6, and 12. Multiples of 4 are 4, 8, 12, 16, 20...',
        rememberThis: '1 is a factor of every number, and every number is a factor of itself!',
      },
      {
        concept: 'Prime & Composite Numbers',
        explanation: 'A prime number has only two factors: 1 and itself (like 2, 3, 5, 7, 11). A composite number has more than two factors (like 4, 6, 8, 9). 1 is neither prime nor composite!',
        example: '2 is the only even prime number in the whole world!',
        rememberThis: '2 is the smallest prime number and the only even prime number!',
      },
      {
        concept: 'Divisibility Tests',
        explanation: 'Quick tricks: A number is divisible by 2 if it ends in an even digit (0, 2, 4, 6, 8); by 5 if it ends in 0 or 5; and by 3 if the sum of all its digits is divisible by 3!',
        example: 'Take 513: 5 + 1 + 3 = 9. Since 9 is in the 3 times table, 513 is divisible by 3 without any long division!',
        rememberThis: 'Add up the digits to quickly check if 3 divides any number!',
      },
      {
        concept: 'HCF and LCM',
        explanation: 'HCF is the largest factor shared by two numbers. LCM is the smallest common multiple that both numbers share.',
        example: 'For 6 and 8, the HCF is 2. The LCM is 24 (the first time their multiples meet!).',
        rememberThis: 'HCF is smaller or equal; LCM is bigger or equal to the numbers!',
      },
    ],
    keyTerms: ['Factor', 'Multiple', 'Prime', 'Composite', 'HCF', 'LCM'],
    commonMistakes: ['Calling 1 a prime number. Remember: prime numbers must have exactly two distinct factors!'],
    summary: 'Factors break numbers into building blocks, and multiples stretch them out into infinite rows.',
    furtherReading: ['NCERT Mathematics Class 6 Chapter 3'],
  },
  'maths-m4': {
    overview: [
      'Look around! The edge of your ruler, the corner of your notebook, and the wheels on a bicycle all have geometrical shapes.',
      'Geometry comes from words meaning "earth measuring" and begins with a simple tiny dot.',
    ],
    objectives: [
      'Distinguish between points, lines, rays, and line segments',
      'Identify parallel and intersecting lines',
      'Understand closed curves, polygons, and angles',
    ],
    concepts: [
      {
        concept: 'Point, Line & Ray',
        explanation: 'A point is a tiny dot with no size. A line goes on forever in both directions. A ray starts at one fixed point and travels endlessly in one direction like a beam of sunlight.',
        example: 'A laser pointer or sunbeam is a ray starting at the sun and shining into space.',
        rememberThis: 'A ray has one starting point, while a line goes both ways forever!',
      },
      {
        concept: 'Line Segment',
        explanation: 'A line segment is a piece of a line with two definite endpoints. You can measure its exact length with a ruler.',
        example: 'The edge of your textbook or pencil is a line segment.',
        rememberThis: 'A line segment has two fixed endpoints and a measurable length!',
      },
      {
        concept: 'Intersecting & Parallel Lines',
        explanation: 'Lines that cross each other at a point are intersecting lines. Lines that never ever meet, staying the same distance apart forever, are parallel lines.',
        example: 'Railway tracks are parallel lines. The letter X has intersecting lines.',
        rememberThis: 'Parallel lines never cross, just like train rails!',
      },
      {
        concept: 'Angles & Triangles',
        explanation: 'When two rays start from the same vertex point, they form an angle. A triangle is a closed shape made of three line segments and three angles.',
        example: 'Opening scissors wider creates a larger angle between the blades.',
        rememberThis: 'The vertex is the corner where two rays meet to make an angle!',
      },
    ],
    keyTerms: ['Point', 'Line', 'Ray', 'Line Segment', 'Parallel', 'Vertex'],
    commonMistakes: ['Confusing a ray (one endpoint) with a line segment (two endpoints).'],
    summary: 'Points, lines, and angles are the magic pencils that draw our entire physical world.',
    furtherReading: ['NCERT Mathematics Class 6 Chapter 4'],
  },
  'maths-m5': {
    overview: [
      'Angles give shapes their personality! Some are sharp, some stand straight like door frames, and some stretch wide open.',
      'In this topic, we classify angles and meet 2D polygons and 3D solid shapes.',
    ],
    objectives: [
      'Classify angles as acute, right, obtuse, or straight',
      'Identify equilateral, isosceles, and scalene triangles',
      'Explore 3D solids: cubes, cuboids, spheres, and cones',
    ],
    concepts: [
      {
        concept: 'Types of Angles',
        explanation: 'A right angle is exactly 90 degrees (like the corner of a square). An acute angle is smaller than 90 degrees. An obtuse angle is between 90 and 180 degrees. A straight angle is 180 degrees.',
        example: 'At 3 o’clock, clock hands make a neat 90-degree right angle.',
        rememberThis: 'Acute is cute and small; obtuse is wide and open!',
      },
      {
        concept: 'Classification of Triangles',
        explanation: 'By sides: Equilateral (all 3 sides equal), Isosceles (2 sides equal), Scalene (all sides different). By angles: Acute, Right, and Obtuse angled triangles.',
        example: 'A slice of pizza is roughly an isosceles triangle with two equal sides.',
        rememberThis: 'All three angles inside any triangle always add up to 180 degrees!',
      },
      {
        concept: '3D Solid Shapes',
        explanation: 'Solid shapes have faces (flat surfaces), edges (lines where faces meet), and vertices (corners). A cube has 6 square faces, 12 edges, and 8 vertices.',
        example: 'A playing die is a cube, a cricket ball is a sphere, and an ice-cream cone is a cone.',
        rememberThis: '3D shapes have length, width, and height!',
      },
    ],
    keyTerms: ['Acute Angle', 'Right Angle', 'Obtuse Angle', 'Equilateral', 'Face', 'Vertex'],
    commonMistakes: ['Thinking an obtuse angle can be greater than 180 degrees (that is a reflex angle!).'],
    summary: 'Angles and solid shapes build everything from tiny dice to grand monuments.',
    furtherReading: ['NCERT Mathematics Class 6 Chapter 5'],
  },
  'maths-m6': {
    overview: [
      'What happens when temperature drops below zero on snowy Himalayan peaks? We need negative numbers!',
      'Integers include positive numbers, negative numbers, and zero in the middle.',
    ],
    objectives: [
      'Locate positive and negative integers on a number line',
      'Compare integers and understand that -2 is greater than -10',
      'Add and subtract integers with confidence',
    ],
    concepts: [
      {
        concept: 'Positive & Negative Numbers',
        explanation: 'Numbers greater than zero are positive (+). Numbers less than zero are negative (-). Zero is neither positive nor negative; it is the neutral balance point.',
        example: 'Earning 100 rupees is +100; spending 50 rupees is -50.',
        rememberThis: 'Zero is the happy center between positive and negative numbers!',
      },
      {
        concept: 'Integers on Number Line',
        explanation: 'On a number line, zero sits in the center. Positive numbers go to the right, and negative numbers go to the left. Any number to the right is always greater.',
        example: '-1 is to the right of -5, so -1 is greater than -5!',
        rememberThis: 'The further right you go, the bigger the number gets!',
      },
      {
        concept: 'Addition of Integers',
        explanation: 'Adding two positive numbers gives a positive sum. Adding two negative numbers gives a negative sum. When signs differ, subtract the smaller value and keep the sign of the larger value.',
        example: '(-7) + (+10) = +3. You had 10 rupees and paid a 7-rupee debt, leaving you with 3 rupees.',
        rememberThis: 'Same signs add together; different signs find the difference!',
      },
    ],
    keyTerms: ['Integer', 'Negative', 'Positive', 'Zero', 'Number Line'],
    commonMistakes: ['Thinking -10 is bigger than -2 because 10 is bigger than 2. In debt, owing 2 rupees is better than owing 10!'],
    summary: 'Integers let us track temperatures below freezing, submarine depths, and financial balances.',
    furtherReading: ['NCERT Mathematics Class 6 Chapter 6'],
  },
  'maths-m7': {
    overview: [
      'When you share a round dosa or chocolate bar fairly among friends, you are using fractions!',
      'A fraction represents a part of a whole or part of a collection.',
    ],
    objectives: [
      'Identify numerator and denominator',
      'Differentiate proper, improper, and mixed fractions',
      'Find equivalent fractions by multiplying or dividing top and bottom',
    ],
    concepts: [
      {
        concept: 'Fraction of a Whole',
        explanation: 'In fraction a/b, the top number (numerator) tells how many parts you have. The bottom number (denominator) tells total equal parts the whole is divided into.',
        example: 'If a pizza has 8 slices and you eat 3, you ate 3/8 of the pizza.',
        rememberThis: 'The denominator can never be zero!',
      },
      {
        concept: 'Proper & Improper Fractions',
        explanation: 'In proper fractions, numerator < denominator (less than 1, like 3/4). In improper fractions, numerator >= denominator (1 or more, like 7/4).',
        example: '7/4 can also be written as 1 whole and 3/4 (a mixed fraction).',
        rememberThis: 'Proper fractions are always less than one whole!',
      },
      {
        concept: 'Equivalent Fractions',
        explanation: 'Fractions that look different but show the exact same amount. Multiply or divide both numerator and denominator by the same non-zero number.',
        example: '1/2 is the same amount as 2/4 or 4/8.',
        rememberThis: 'Whatever you do to the top, do the same to the bottom!',
      },
    ],
    keyTerms: ['Numerator', 'Denominator', 'Proper Fraction', 'Improper Fraction', 'Equivalent'],
    commonMistakes: ['Adding denominators when adding fractions. 1/4 + 2/4 = 3/4, NOT 3/8!'],
    summary: 'Fractions make sharing fair, delicious, and mathematically exact.',
    furtherReading: ['NCERT Mathematics Class 6 Chapter 7'],
  },
  'maths-m8': {
    overview: [
      'Decimals are fractions written in our base-10 number system using a tiny, powerful decimal dot.',
      'We use decimals every day when paying with rupees and paise or measuring height in meters.',
    ],
    objectives: [
      'Understand tenths (1/10) and hundredths (1/100)',
      'Convert fractions into decimals and back',
      'Add and subtract decimals by lining up the decimal points',
    ],
    concepts: [
      {
        concept: 'Tenths and Hundredths',
        explanation: 'One tenth (0.1) means 1 out of 10 equal parts. One hundredth (0.01) means 1 out of 100 equal parts. The dot separates whole units from fractional parts.',
        example: '50 paise is 0.50 rupees because 1 rupee = 100 paise.',
        rememberThis: 'Tenths come first after the dot, then hundredths, then thousandths!',
      },
      {
        concept: 'Comparing Decimals',
        explanation: 'First compare the whole number part. If equal, look at the tenths digit. If tenths are equal, look at the hundredths digit.',
        example: '0.7 is greater than 0.25 because 7 tenths beats 2 tenths!',
        rememberThis: 'You can add trailing zeros to compare easily: 0.7 = 0.70!',
      },
      {
        concept: 'Adding & Subtracting Decimals',
        explanation: 'Line up the decimal points straight in a column, just like buttons on a shirt! Then add or subtract normally and drop the dot straight down.',
        example: '2.50 + 1.25 = 3.75 rupees.',
        rememberThis: 'Always line up the dots before doing any addition or subtraction!',
      },
    ],
    keyTerms: ['Decimal Point', 'Tenths', 'Hundredths', 'Paise', 'Conversion'],
    commonMistakes: ['Thinking 0.15 is bigger than 0.7 because 15 is bigger than 7. Remember 0.70 has 7 tenths!'],
    summary: 'Decimals let us measure money and lengths with pin-point precision.',
    furtherReading: ['NCERT Mathematics Class 6 Chapter 8'],
  },
  'maths-m9': {
    overview: [
      'Data is a collection of facts, numbers, or observations gathered to answer questions.',
      'We organize data using tally marks, pictographs, and bar charts to spot patterns in a blink!',
    ],
    objectives: [
      'Record survey data using tally marks grouped in bundles of five',
      'Draw and interpret pictographs with keys',
      'Read and draw bar graphs with uniform width bars',
    ],
    concepts: [
      {
        concept: 'Tally Marks Tables',
        explanation: 'Tally marks are vertical strokes drawn to count items. We draw 4 vertical lines, and the 5th line crosses diagonally across them to make a neat bundle of 5.',
        example: 'To count 8 mangoes, draw a bundle of 5 and 3 extra strokes: ||||/ |||.',
        rememberThis: 'Every cross stroke completes a bundle of 5!',
      },
      {
        concept: 'Pictographs',
        explanation: 'A pictograph uses pictures or symbols to represent data. Always check the scale or key at the bottom to see how many items each picture represents.',
        example: 'If 1 book icon represents 10 library books, then 4 icons mean 40 books.',
        rememberThis: 'Always read the key first before counting pictures!',
      },
      {
        concept: 'Bar Graphs',
        explanation: 'A bar graph uses rectangular bars of equal width. The height or length of each bar shows how many items are in that category.',
        example: 'A bar reaching height 25 on the favorite sport chart shows 25 students love cricket.',
        rememberThis: 'Bars must have equal widths and equal spaces between them!',
      },
    ],
    keyTerms: ['Data', 'Tally Mark', 'Pictograph', 'Bar Graph', 'Scale/Key'],
    commonMistakes: ['Forgetting to check the key in a pictograph and counting each symbol as just 1.'],
    summary: 'Charts and graphs turn boring lists of numbers into exciting visual stories.',
    furtherReading: ['NCERT Mathematics Class 6 Chapter 9'],
  },
  'maths-m10': {
    overview: [
      'Perimeter is the walk around the fence, while area is the grass inside the yard!',
      'Mensuration is the branch of math that measures boundaries and flat surfaces.',
    ],
    objectives: [
      'Calculate the perimeter of rectangles, squares, and regular polygons',
      'Understand the concept of area as counting unit squares',
      'Apply Area = Length × Breadth for rectangles and Side × Side for squares',
    ],
    concepts: [
      {
        concept: 'Perimeter of Polygons',
        explanation: 'Perimeter is the total boundary distance around a closed figure. Just add up the lengths of all its outer sides!',
        example: 'Walking along all 4 boundary walls of a school playground gives its perimeter.',
        rememberThis: 'Perimeter is measured in simple length units like meters (m) or cm!',
      },
      {
        concept: 'Perimeter of Rectangle & Square',
        explanation: 'For a rectangle with length l and breadth b: Perimeter = 2 × (l + b). For a square with side s: Perimeter = 4 × s.',
        example: 'A square garden with side 5 meters has a fence perimeter of 4 × 5 = 20 meters.',
        rememberThis: 'A square has 4 equal sides, so its perimeter is simply 4 × side!',
      },
      {
        concept: 'Concept of Area',
        explanation: 'Area is the amount of flat surface enclosed inside a boundary. It is measured in square units (sq cm or sq m).',
        example: 'Rectangle Area = Length × Breadth. Square Area = Side × Side.',
        rememberThis: 'Area always uses square units (cm² or m²)!',
      },
    ],
    keyTerms: ['Perimeter', 'Area', 'Boundary', 'Square Centimeter', 'Regular Polygon'],
    commonMistakes: ['Confusing perimeter (distance around) with area (space inside).'],
    summary: 'Perimeter measures the boundary fence; area measures the land inside.',
    furtherReading: ['NCERT Mathematics Class 6 Chapter 10'],
  },
};
