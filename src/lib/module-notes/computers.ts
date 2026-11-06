import type { ModuleNotes } from './types';

export const computersNotes: Record<string, ModuleNotes> = {
  'computers-m1': {
    overview: [
      'Welcome to the magical world of computers! A computer is a smart electronic machine that takes data, processes it, and gives accurate answers in a flash.',
      'Computers have two main partners: hardware (parts you can touch) and software (programs that think).',
    ],
    objectives: [
      'Understand what a computer does and how it helps humans',
      'Distinguish physical hardware from intangible software',
      'Recognize types of computers: desktops, laptops, tablets, and smartphones',
    ],
    concepts: [
      {
        concept: 'What is a Computer?',
        explanation: 'A computer is an electronic device that accepts input (data), processes it according to stored instructions, and produces output (information) with incredible speed and zero tiredness.',
        example: 'Like an electric mixer that takes fruits (input), blends them (processing), and pours delicious juice (output)!',
        rememberThis: 'Computers follow the IPO cycle: Input -> Process -> Output!',
      },
      {
        concept: 'Hardware Components',
        explanation: 'Hardware is any physical part of the computer that you can see and touch with your hands: the monitor, keyboard, mouse, system unit, speakers, and cables.',
        example: 'Holding the computer mouse in your palm is touching hardware.',
        rememberThis: 'If you can touch it with your fingers, it is Hardware!',
      },
      {
        concept: 'Software & Operating Systems',
        explanation: 'Software is a set of programs that tells hardware what to do. The Operating System (like Windows, Android, or macOS) is the chief manager that lets you run games and drawing apps.',
        example: 'Playing a puzzle game or drawing in MS Paint is using software.',
        rememberThis: 'Software gives life to hardware; without software, hardware cannot do anything!',
      },
    ],
    keyTerms: ['Computer', 'Hardware', 'Software', 'Operating System', 'IPO Cycle'],
    commonMistakes: ['Thinking songs or video files are hardware (they are digital data/software!).'],
    summary: 'Hardware is the body, software is the mind: together they create digital magic.',
    furtherReading: ['Computer Basics for Young Learners Chapter 1'],
  },
  'computers-m2': {
    overview: [
      'How do we communicate with a computer? We give it instructions using input devices and receive answers through output devices.',
      'In this lesson, we test mice, keyboards, webcams, monitors, and printers.',
    ],
    objectives: [
      'Identify common input devices: keyboard, mouse, microphone, webcam, scanner',
      'Identify common output devices: monitor, speakers, headphones, printer',
      'Learn about storage devices that save your work safely',
    ],
    concepts: [
      {
        concept: 'Keyboard and Mouse Types',
        explanation: 'The keyboard lets you type words, numbers, and symbols. The mouse is a pointing device that lets you point, click, double-click, right-click, and drag objects on screen.',
        example: 'Clicking and dragging an icon across your desktop uses your mouse.',
        rememberThis: 'Left-click selects; double-click opens; right-click shows a helpful menu!',
      },
      {
        concept: 'Monitor Displays & Speakers',
        explanation: 'The monitor (visual display unit) shows what you type and draw. Speakers and headphones let you hear music, game sound effects, and voice messages.',
        example: 'Watching a colourful science animation video on your screen is output.',
        rememberThis: 'Output devices show or play the results of your work!',
      },
      {
        concept: 'Storage Devices (USB, Hard Disk)',
        explanation: 'Storage devices keep your drawings, stories, and school projects safe even after the computer is turned off. Examples: Hard Disk Drive, Solid State Drive (SSD), USB Flash Drive, and Memory Card.',
        example: 'Carrying your school science presentation to class on a pocket USB flash drive.',
        rememberThis: 'Storage devices keep your work safe forever, even when power is off!',
      },
    ],
    keyTerms: ['Input Device', 'Output Device', 'Monitor', 'Printer', 'Storage', 'USB Flash Drive'],
    commonMistakes: ['Calling a touch screen just an output device (a touch screen is both an input AND an output device!).'],
    summary: 'Input devices give commands, output devices show results, and storage devices keep memories safe.',
    furtherReading: ['NCERT / SCERT Computer Basics Class 6 Devices'],
  },
  'computers-m3': {
    overview: [
      'Inside the computer case sits the CPU (Central Processing Unit) - the brilliant brain of the computer!',
      'The CPU performs billions of calculations every second without ever making an addition mistake.',
    ],
    objectives: [
      'Understand the three parts of the CPU: ALU, CU, and Memory',
      'Differentiate volatile RAM (temporary memory) from permanent ROM',
      'Follow the Input-Process-Output (IPO) cycle',
    ],
    concepts: [
      {
        concept: 'What is the CPU?',
        explanation: 'The CPU is a tiny silicon chip called a microprocessor that does all the thinking, calculating, and decision making for the entire computer.',
        example: 'Just like your brain tells your hands to catch a ball, the CPU directs all parts of the computer.',
        rememberThis: 'CPU stands for Central Processing Unit and is the brain of the computer!',
      },
      {
        concept: 'ALU and Control Unit (CU)',
        explanation: 'The ALU (Arithmetic Logic Unit) does math (+, -, ×, ÷) and logical comparisons (is 10 > 5?). The Control Unit (CU) acts like a traffic policeman, guiding data to the right parts.',
        example: 'When calculating your quiz score, the ALU adds up your correct answers.',
        rememberThis: 'ALU does the math; CU directs traffic!',
      },
      {
        concept: 'Memory: RAM and ROM',
        explanation: 'RAM (Random Access Memory) is fast temporary memory that holds what you are working on right now, but erases when power is turned off. ROM (Read Only Memory) holds permanent startup instructions that never erase.',
        example: 'A blackboard that gets wiped clean after class is like RAM; printed textbook words are like ROM.',
        rememberThis: 'Always save your file to storage so your work is not lost when RAM clears!',
      },
    ],
    keyTerms: ['CPU', 'Microprocessor', 'ALU', 'Control Unit', 'RAM', 'ROM', 'Memory'],
    commonMistakes: ['Calling the entire metal computer tower the CPU (the CPU is the tiny smart chip inside!).'],
    summary: 'The CPU orchestrates calculations at the speed of light, making modern technology possible.',
    furtherReading: ['Computer Architecture Basics for Middle School'],
  },
  'computers-m4': {
    overview: [
      'Just like you have subject notebooks and pencil pouches in your school bag, a computer keeps work tidy using files and folders.',
      'Organized files save you time and make finding homework fun and effortless.',
    ],
    objectives: [
      'Understand what a file and a file extension mean (.txt, .png, .mp3)',
      'Create, rename, copy, and move folders in File Explorer',
      'Safely delete files and restore them from the Recycle Bin',
    ],
    concepts: [
      {
        concept: 'What is a File and File Extension?',
        explanation: 'A file is a collection of saved data with a unique name. The dot and letters at the end (extension) tell the computer what type of file it is: .docx for text, .png/.jpg for pictures, and .mp4 for video.',
        example: 'Drawing.png is a picture file; MyStory.docx is a written story document.',
        rememberThis: 'File extensions tell the computer which program can open that file!',
      },
      {
        concept: 'Creating & Renaming Folders',
        explanation: 'A folder is a digital container that holds files and other subfolders. Right-click on empty desktop space -> New -> Folder, then type a name like "Science Projects".',
        example: 'Having separate folders for "Maths Notes", "Drawings", and "Stories" keeps your desktop neat.',
        rememberThis: 'Folders keep your computer clean, just like tidy drawers in your room!',
      },
      {
        concept: 'Recycle Bin & Safe Deleting',
        explanation: 'When you delete a file, it moves to the Recycle Bin (trash can). If you deleted it by mistake, you can right-click and choose "Restore" to bring it right back!',
        example: 'Accidentally deleting your drawing is okay—just open the Recycle Bin and click Restore!',
        rememberThis: 'The Recycle Bin gives you a second chance to restore accidentally deleted files!',
      },
    ],
    keyTerms: ['File', 'Folder', 'File Extension', 'Subfolder', 'Recycle Bin', 'File Explorer'],
    commonMistakes: ['Giving files vague names like "Document1" or "asdf" instead of descriptive names like "Science_Plants_Notes".'],
    summary: 'Good file organization is a superpower that keeps your school projects neat and easy to find.',
    furtherReading: ['Windows File Management for School Students'],
  },
  'computers-m5': {
    overview: [
      'Your keyboard is your typing paintbrush! When you learn to type with both hands, words appear on screen as fast as you think them.',
      'In this lesson, we practice the home row keys and handy keyboard shortcuts.',
    ],
    objectives: [
      'Place fingers correctly on the Home Row (A S D F and J K L ;)',
      'Use special keys: Spacebar, Enter, Backspace, Delete, Shift, and Caps Lock',
      'Master essential shortcut keys: Ctrl+C (Copy), Ctrl+V (Paste), Ctrl+Z (Undo), and Ctrl+S (Save)',
    ],
    concepts: [
      {
        concept: 'Home Row Finger Placement',
        explanation: 'Rest your left hand fingers on A, S, D, F and your right hand fingers on J, K, L, ;. Notice the tiny raised bumps on the F and J keys? They help your index fingers find home without looking down!',
        example: 'Feel the small bumps on F and J with your index fingers right now!',
        rememberThis: 'The F and J keys have tiny bumps to guide your index fingers home!',
      },
      {
        concept: 'Special Function Keys',
        explanation: 'Spacebar adds a blank space between words. Enter jumps to the next line. Backspace erases characters to the left of the cursor; Delete erases to the right. Shift makes single capital letters.',
        example: 'Hold Shift and press A to type a capital "A" without turning on Caps Lock.',
        rememberThis: 'Backspace deletes to the left; Delete deletes to the right!',
      },
      {
        concept: 'Helpful Shortcuts (Ctrl+C, Ctrl+V, Ctrl+Z)',
        explanation: 'Ctrl+S saves your file instantly. Ctrl+C copies selected text. Ctrl+V pastes it anywhere. Ctrl+Z undoes your last action if you make a mistake!',
        example: 'If you accidentally erase a paragraph, press Ctrl+Z to magically bring it back!',
        rememberThis: 'Ctrl+S saves your work; Ctrl+Z undoes any oops mistake!',
      },
    ],
    keyTerms: ['Touch Typing', 'Home Row', 'Cursor', 'Backspace', 'Shift Key', 'Shortcut Keys'],
    commonMistakes: ['Typing with only two index fingers ("hunting and pecking") instead of using all ten fingers.'],
    summary: 'Touch typing saves hours of homework time and makes writing stories a joy.',
    furtherReading: ['Keyboarding and Typing Skills middle school tutorial'],
  },
  'computers-m6': {
    overview: [
      'Turn your computer screen into a glowing artist’s canvas! Digital paint software lets you draw without spilling a single drop of paint.',
      'Explore shape tools, color palettes, spray brushes, and the magic fill bucket.',
    ],
    objectives: [
      'Use pencil, brush, eraser, and color picker tools',
      'Draw geometric shapes: rectangles, circles, stars, and polygons',
      'Fill closed shapes with colors and save artwork as image files',
    ],
    concepts: [
      {
        concept: 'Paint & Drawing Tools',
        explanation: 'Pencil draws freehand lines. Brushes give calligraphy and watercolor effects. Eraser cleans mistakes. Magnifier zooms in close to edit tiny details.',
        example: 'Using the calligraphy brush to sign your name with stylish curves.',
        rememberThis: 'Change brush thickness from the Size menu to draw thick or thin strokes!',
      },
      {
        concept: 'Geometric Shapes & Fill Bucket',
        explanation: 'Click a shape (oval, star, rectangle), then click and drag on canvas. The "Fill with Color" paint bucket fills an entire closed area with your chosen colour instantly.',
        example: 'Draw a circle, pick yellow from the palette, and click inside with the fill bucket to make a bright sun!',
        rememberThis: 'Make sure your shape is completely closed before using the paint bucket, or colour will spill everywhere!',
      },
      {
        concept: 'Color Palette & Custom Colors',
        explanation: 'Color 1 is your foreground outline colour. Color 2 is your background colour. Click "Edit Colors" to mix custom pastel shades of mint green, sky blue, or sunset orange.',
        example: 'Mixing red and yellow creates a warm golden orange for a tiger’s stripes.',
        rememberThis: 'Save your completed painting as a PNG or JPG file so you can share it with family!',
      },
    ],
    keyTerms: ['Canvas', 'Brush', 'Fill Tool', 'Palette', 'Foreground Color', 'PNG'],
    commonMistakes: ['Leaving a small gap in a drawn shape, causing paint from the fill bucket to flood the entire background.'],
    summary: 'Digital painting combines mathematical shapes and artistic imagination into beautiful creations.',
    furtherReading: ['Digital Art with Canvas and Paint Tools'],
  },
  'computers-m7': {
    overview: [
      'The Internet is a colossal global web linking millions of computers across continents, oceans, and cities.',
      'Through the web, you can read library books, take virtual tours of space museums, and learn new subjects.',
    ],
    objectives: [
      'Understand what the Internet and the World Wide Web (WWW) are',
      'Learn how web browsers (Chrome, Edge, Firefox) display web pages',
      'Understand URLs, search engines, and hyperlinks',
    ],
    concepts: [
      {
        concept: 'What is the Internet?',
        explanation: 'The Internet is a worldwide network of computers connected by cables, satellites, and wireless signals that share information with each other.',
        example: 'Sending an email from Hyderabad that reaches a friend in London in two seconds!',
        rememberThis: 'The Internet is the network of computers; the Web is the collection of web pages on it!',
      },
      {
        concept: 'Web Browsers & URLs',
        explanation: 'A web browser is a software application used to view websites (Google Chrome, Microsoft Edge). A URL (Uniform Resource Locator) is the unique web address of a page.',
        example: 'https://ncert.nic.in is the URL address of the official NCERT educational website.',
        rememberThis: 'Every website has a unique URL address, just like your house has a street address!',
      },
      {
        concept: 'Search Engines & Hyperlinks',
        explanation: 'A search engine helps you find information when you don’t know the exact URL. A hyperlink is clickable blue underlined text or an image that transports you to another page.',
        example: 'Clicking a blue link on Wikipedia instantly jumps to a page about elephants.',
        rememberThis: 'The mouse cursor changes into a pointing hand when hovering over a clickable hyperlink!',
      },
    ],
    keyTerms: ['Internet', 'World Wide Web', 'Browser', 'URL', 'Search Engine', 'Hyperlink'],
    commonMistakes: ['Thinking Google is the internet (Google is a search engine; Chrome is a browser; the internet is the whole network!).'],
    summary: 'The Internet is humanity’s largest library and communication bridge, connecting billions of learners.',
    furtherReading: ['Internet Basics for Middle School'],
  },
  'computers-m8': {
    overview: [
      'The internet is an exciting playground, but just like crossing a busy street, you need safety rules!',
      'In this lesson, we earn our Cyber Safety Superhero Badge by learning how to protect private information.',
    ],
    objectives: [
      'Create strong, unguessable passwords using letters, numbers, and symbols',
      'Identify personal information that must never be shared with online strangers',
      'Recognize suspicious links, spam pop-ups, and when to ask adults for help',
    ],
    concepts: [
      {
        concept: 'Strong Passwords & Secret Keys',
        explanation: 'A strong password is at least 8 characters long and mixes uppercase letters, lowercase letters, numbers, and symbols. Never use your birthday, pet’s name, or "123456"!',
        example: 'Instead of "ravi123", use a memorable passphrase like "Blue#Mango79!".',
        rememberThis: 'Never share your passwords with anyone except your parents!',
      },
      {
        concept: 'Protecting Personal Information',
        explanation: 'Private information includes: your full name, home address, school name, phone number, and parents’ bank details. Never post or share these on public websites or games.',
        example: 'Use a fun avatar and nickname in online games instead of your real photo and home city.',
        rememberThis: 'Keep personal details private: your safety is your superpower!',
      },
      {
        concept: 'Suspicious Links & Asking for Help',
        explanation: 'If a pop-up claims "You won a free iPad! Click here!", it is a trick. Never click unknown links. If anything online makes you feel uncomfortable, confused, or scared, always tell a parent or teacher immediately.',
        example: 'Closing a flashing pop-up window without clicking inside it.',
        rememberThis: 'When in doubt, stop and ask a parent or trusted teacher!',
      },
    ],
    keyTerms: ['Cyber Safety', 'Password', 'Personal Information', 'Phishing', 'Stranger Danger', 'Privacy'],
    commonMistakes: ['Using the same simple password for all accounts, or sharing a password with friends at school.'],
    summary: 'Be smart, be kind, and guard your privacy to explore the digital world safely.',
    furtherReading: ['Cyber Safety Guide for Children - Indian Cyber Crime Coordination'],
  },
  'computers-m9': {
    overview: [
      'Coding is like writing recipes that a computer follows! In Scratch, you don’t type complicated code—you snap colorful puzzle blocks together.',
      'Create dancing animals, animated greetings, and interactive stories in minutes.',
    ],
    objectives: [
      'Understand what sprites, costumes, and stages are in Scratch',
      'Use Motion, Looks, and Sound blocks to animate characters',
      'Trigger actions with the "When Green Flag Clicked" event block',
    ],
    concepts: [
      {
        concept: 'What is Scratch?',
        explanation: 'Scratch is a free visual programming language made by MIT for kids. Instead of typing syntax, you drag colorful command blocks and snap them together like Lego bricks.',
        example: 'Scratch’s mascot is a friendly orange cat sprite.',
        rememberThis: 'Scratch lets you create animations and games by snapping blocks together!',
      },
      {
        concept: 'Sprites and Stage',
        explanation: 'The Stage is the background where your story happens. A Sprite is an actor or character (like a cat, ball, or dinosaur) that moves and speaks on the stage.',
        example: 'Adding a underwater backdrop and a clownfish sprite to create an ocean scene.',
        rememberThis: 'The stage is the theater background; sprites are the actors!',
      },
      {
        concept: 'Motion & Looks Blocks',
        explanation: 'Blue Motion blocks make sprites move steps, turn degrees, or glide. Purple Looks blocks make them say "Hello!", change costumes, or switch colors.',
        example: 'Snapping [move 10 steps] inside a [repeat 10] block makes the sprite walk smoothly.',
        rememberThis: 'The "When Green Flag Clicked" block is the starting whistle that begins your project!',
      },
    ],
    keyTerms: ['Scratch', 'Sprite', 'Stage', 'Motion Block', 'Looks Block', 'Green Flag Event'],
    commonMistakes: ['Forgetting to put a "When Green Flag Clicked" block on top of your code script.'],
    summary: 'Scratch turns you from a player of games into a creator of interactive stories and games.',
    furtherReading: ['Scratch.mit.edu starter guides for kids'],
  },
  'computers-m10': {
    overview: [
      'Before a chef cooks a feast or an astronaut launches a rocket, they follow a step-by-step recipe.',
      'An algorithm is a clear, ordered list of instructions to solve a problem from start to finish.',
    ],
    objectives: [
      'Define what an algorithm is and write daily life algorithms',
      'Understand step sequencing and decision making (if/else)',
      'Read and draw simple flowcharts using standard flowchart shapes',
    ],
    concepts: [
      {
        concept: 'What is an Algorithm?',
        explanation: 'An algorithm is a step-by-step sequence of clear instructions to solve a specific problem. If the order of steps is jumbled, the result fails!',
        example: 'Algorithm to brush teeth: 1. Take brush, 2. Put paste on bristles, 3. Brush teeth gently for 2 minutes, 4. Rinse mouth with water.',
        rememberThis: 'Every step must be clear, precise, and in the correct order!',
      },
      {
        concept: 'Introduction to Flowcharts',
        explanation: 'A flowchart is a picture diagram showing an algorithm. An Oval represents Start/Stop. A Rectangle represents a Process/Action. A Diamond represents a Decision question with Yes/No arrows.',
        example: 'Oval [Start] -> Rectangle [Check if it rains] -> Diamond [Is it raining? Yes -> Take umbrella; No -> Wear hat].',
        rememberThis: 'Ovals start and stop; Rectangles do actions; Diamonds make decisions!',
      },
      {
        concept: 'Loops and Repetition',
        explanation: 'When a step needs to be repeated multiple times, we use a loop instead of writing the same instruction over and over.',
        example: '"Repeat 5 times: Jump rope once!" is much shorter than writing "Jump rope" five separate times.',
        rememberThis: 'Loops save time and keep your instructions compact and elegant!',
      },
    ],
    keyTerms: ['Algorithm', 'Flowchart', 'Sequence', 'Decision', 'Loop', 'Process'],
    commonMistakes: ['Putting steps in the wrong order (like trying to put shoes on before socks!).'],
    summary: 'Algorithmic thinking teaches you how to break big, complicated problems into bite-sized, solvable steps.',
    furtherReading: ['Computational Thinking for Young Problem Solvers'],
  },
};
