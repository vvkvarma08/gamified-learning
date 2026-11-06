import type { ModuleNotes } from './types';

export const socialNotes: Record<string, ModuleNotes> = {
  'social-m1': {
    overview: [
      'Gaze up into the clear night sky! Our home planet Earth is a tiny blue jewel dancing in a magnificent cosmic neighbourhood.',
      'The solar system consists of the fiery Sun at the centre, eight planets, moons, asteroids, and meteors.',
    ],
    objectives: [
      'Identify the eight planets in order from the Sun',
      'Understand why Earth is called a unique blue planet with life',
      'Explain the phases of the Moon and differences between asteroids and meteoroids',
    ],
    concepts: [
      {
        concept: 'The Sun and Planets',
        explanation: 'The Sun is a massive ball of hot glowing gases that pulls everything with its gravity. The eight planets in order are: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.',
        example: 'Jupiter is the biggest planet, so huge that all other planets could fit inside it!',
        rememberThis: 'Memory trick: My Very Educated Mother Just Served Us Nuts!',
      },
      {
        concept: 'The Earth: A Unique Planet',
        explanation: 'Earth is the third planet from the Sun and the only known place in the universe with life! It is not too hot and not too cold, has drinkable liquid water, and an atmosphere with oxygen.',
        example: 'From space, Earth looks dazzling blue and white because two-thirds of its surface is water.',
        rememberThis: 'Earth is called the "Blue Planet" because 71% of its surface is water!',
      },
      {
        concept: 'The Moon & Phases',
        explanation: 'The Moon is Earth’s only natural satellite. It circles Earth in about 27 days. As it moves, the lit-up side visible to us grows from a thin crescent to a full moon (Poornima) and shrinks to new moon (Amavasya).',
        example: 'Poornima is a full round glowing moon; Amavasya is a dark sky night.',
        rememberThis: 'The Moon has no atmosphere or liquid water, which is why footprints left on it stay for millions of years!',
      },
    ],
    keyTerms: ['Solar System', 'Orbit', 'Satellite', 'Poornima', 'Amavasya', 'Asteroid'],
    commonMistakes: ['Thinking the Moon shines with its own light (it reflects sunlight like a mirror!).'],
    summary: 'Our Earth sits in the perfect "Goldilocks zone" where temperatures allow water and life to flourish.',
    furtherReading: ['NCERT Geography The Earth Our Habitat Chapter 1'],
  },
  'social-m2': {
    overview: [
      'Earth is a giant sphere slightly flattened at the poles and bulging at the equator (called a geoid).',
      'A globe is a true three-dimensional miniature model of Earth that lets us find continents, oceans, and cities.',
    ],
    objectives: [
      'Locate the Equator, Tropic of Cancer, Tropic of Capricorn, and the Poles',
      'Understand how latitudes create Torrid, Temperate, and Frigid heat zones',
      'Explain how longitudes and the Prime Meridian calculate local time',
    ],
    concepts: [
      {
        concept: 'Equator & Important Parallels',
        explanation: 'The Equator is an imaginary horizontal belt at 0° latitude dividing Earth into the Northern and Southern Hemispheres. Tropic of Cancer is at 23½° N; Tropic of Capricorn is at 23½° S; Arctic Circle is at 66½° N.',
        example: 'India lies in the Northern Hemisphere, with the Tropic of Cancer passing right through the middle.',
        rememberThis: 'Latitudes run flat and parallel like rungs on a ladder (latitudes are flat-itudes)!',
      },
      {
        concept: 'Heat Zones of the Earth',
        explanation: 'Torrid Zone (between the two tropics) gets direct vertical sun rays and is very hot. Temperate Zones get slanting rays with moderate climates. Frigid Zones (near the poles) are extremely cold and covered in ice.',
        example: 'Chennai in the Torrid Zone is warm year-round, while Antarctica in the Frigid Zone is freezing.',
        rememberThis: 'Direct rays give intense heat; slanting rays give mild warmth!',
      },
      {
        concept: 'Longitude and Time Zones',
        explanation: 'Longitudes are vertical semicircles running from North to South Pole. The Prime Meridian passes through Greenwich, England at 0°. For every 15° of longitude we move east, time advances by 1 hour (4 minutes per degree).',
        example: 'Indian Standard Time (IST) is based on 82½° E longitude, which is exactly 5 hours and 30 minutes ahead of Greenwich Mean Time (GMT).',
        rememberThis: 'Earth rotates 360° in 24 hours, which is 15° every hour or 1° every 4 minutes!',
      },
    ],
    keyTerms: ['Globe', 'Geoid', 'Latitude', 'Longitude', 'Equator', 'Prime Meridian', 'IST'],
    commonMistakes: ['Thinking latitudes and longitudes are real physical lines drawn on the ground (they are imaginary lines for navigation!).'],
    summary: 'The grid of latitude and longitude lets GPS and pilots pinpoint any spot on Earth in seconds.',
    furtherReading: ['NCERT Geography The Earth Our Habitat Chapter 2'],
  },
  'social-m3': {
    overview: [
      'Earth never stands still! It spins like a top on its tilted axis while simultaneously racing around the Sun.',
      'These two motions give us our daily sunrise and sunset, as well as changing seasons throughout the year.',
    ],
    objectives: [
      'Distinguish rotation (daily spin) from revolution (yearly orbit)',
      'Explain how leap years are created from 365¼ days',
      'Understand summer solstice, winter solstice, and equinoxes',
    ],
    concepts: [
      {
        concept: 'Rotation and Day/Night',
        explanation: 'Rotation is the spinning of Earth on its axis from West to East, taking 24 hours (one Earth day). The half facing the Sun experiences day; the half in shadow experiences night.',
        example: 'When it is afternoon in Hyderabad, it is midnight in New York on the other side of Earth!',
        rememberThis: 'Rotation gives day and night; Revolution gives seasons!',
      },
      {
        concept: 'Revolution and Leap Year',
        explanation: 'Revolution is Earth’s journey around the Sun in an elliptical orbit, taking 365 days and 6 hours. We count 365 days in a year and save the 6 hours. Every 4 years, four 6-hour chunks make 24 hours (1 full day), added to February as a leap year (29 days)!',
        example: 'Years divisible by 4, like 2024 and 2028, are leap years with 366 days.',
        rememberThis: 'A leap year has 366 days and occurs every four years!',
      },
      {
        concept: 'Why Seasons Change',
        explanation: 'Earth’s axis is tilted at 23½ degrees. When the Northern Hemisphere tilts towards the Sun, it enjoys longer, warmer summer days. Six months later, it tilts away, receiving slanting rays and experiencing winter.',
        example: 'On 21st June (Summer Solstice), the Northern Hemisphere has the longest day of the year.',
        rememberThis: 'Seasons happen because Earth is tilted as it orbits the Sun!',
      },
    ],
    keyTerms: ['Rotation', 'Revolution', 'Leap Year', 'Solstice', 'Equinox', 'Axis Tilt'],
    commonMistakes: ['Thinking seasons change because Earth gets closer or farther from the Sun (it is the tilt that matters!).'],
    summary: 'Earth’s spin brings each morning’s light, and its tilted orbit brings summer mangoes and cozy winters.',
    furtherReading: ['NCERT Geography The Earth Our Habitat Chapter 3'],
  },
  'social-m4': {
    overview: [
      'A globe cannot fit in your pocket, but a map folds up neatly! A map is a flat drawing of Earth or a part of it.',
      'Learn how cartographers use scales, cardinal directions, and symbols to guide explorers.',
    ],
    objectives: [
      'Differentiate physical, political, and thematic maps',
      'Use the four cardinal and four intermediate directions',
      'Interpret map scales and conventional symbols',
    ],
    concepts: [
      {
        concept: 'Types of Maps',
        explanation: 'Physical maps show natural features like mountains, plateaus, plains, and rivers. Political maps show towns, cities, states, and country borders. Thematic maps focus on specific topics like rainfall, roads, or forests.',
        example: 'A map showing India’s state capitals is a political map.',
        rememberThis: 'Physical shows nature; Political shows borders and cities; Thematic shows specific themes!',
      },
      {
        concept: 'Cardinal & Intermediate Directions',
        explanation: 'The four cardinal directions are North (top), South (bottom), East (right), and West (left). Between them sit the intermediate directions: North-East (NE), South-East (SE), South-West (SW), and North-West (NW).',
        example: 'Looking at an India map, the Himalayas are North, Sri Lanka is South, and the Bay of Bengal is East.',
        rememberThis: 'Never Eat Soggy Waffles helps you remember North, East, South, West clockwise!',
      },
      {
        concept: 'Map Scale & Conventional Symbols',
        explanation: 'Map scale shows the ratio between the distance on paper and actual ground distance (e.g., 1 cm = 100 km). Conventional symbols use universal colors: blue for water, brown for mountains, green for plains, and yellow for plateaus.',
        example: 'Blue lines on a map represent rivers and streams.',
        rememberThis: 'Blue is water, green is vegetation, brown is mountains, and yellow is plateau!',
      },
    ],
    keyTerms: ['Map', 'Scale', 'Cardinal Direction', 'Physical Map', 'Political Map', 'Legend'],
    commonMistakes: ['Forgetting that north is almost always at the top of a modern printed map.'],
    summary: 'Maps are treasure chests of geographic knowledge that help us navigate our world.',
    furtherReading: ['NCERT Geography The Earth Our Habitat Chapter 4'],
  },
  'social-m5': {
    overview: [
      'Earth is the only planet endowed with life, supported by four interacting realms or spheres.',
      'From the solid rocks under our feet to the high sky and sparkling blue seas, every realm has an essential role.',
    ],
    objectives: [
      'Name the 7 continents and 5 oceans of the world',
      'Describe the atmosphere and its gas composition',
      'Explain the biosphere as the narrow zone supporting all living things',
    ],
    concepts: [
      {
        concept: 'The 7 Continents',
        explanation: 'The large landmasses: Asia (largest), Africa, North America, South America, Antarctica (icy white), Europe, and Australia (island continent). The highest peak on Earth is Mount Everest (8,848 m) in Asia.',
        example: 'India is located in Southern Asia.',
        rememberThis: 'Asia is the largest continent, and Australia is the smallest continent!',
      },
      {
        concept: 'The 5 Oceans',
        explanation: 'Vast bodies of saline water: Pacific Ocean (largest and deepest, home to Mariana Trench), Atlantic Ocean (‘S’ shaped with busy shipping ports), Indian Ocean (named after our country!), Southern Ocean, and Arctic Ocean.',
        example: 'The Indian Ocean is the only ocean named after a country—India!',
        rememberThis: 'The Pacific Ocean is the largest ocean in the world!',
      },
      {
        concept: 'Atmosphere & Biosphere',
        explanation: 'The atmosphere is the blanket of air surrounding Earth, composed of 78% Nitrogen, 21% Oxygen, and 1% other gases. The Biosphere is the narrow zone where land, water, and air meet and support all living life.',
        example: 'Fish in the water, birds in the air, and tigers in the forest all live in the biosphere.',
        rememberThis: 'Oxygen supports breathing; Nitrogen supports plant growth!',
      },
    ],
    keyTerms: ['Lithosphere', 'Hydrosphere', 'Atmosphere', 'Biosphere', 'Everest', 'Mariana Trench'],
    commonMistakes: ['Thinking the atmosphere is mostly oxygen (it is 78% Nitrogen; Oxygen is 21%!).'],
    summary: 'The harmony between land, water, and air creates the miracle of life in our biosphere.',
    furtherReading: ['NCERT Geography The Earth Our Habitat Chapter 5'],
  },
  'social-m6': {
    overview: [
      'How do we know what people ate, wore, and built thousands of years ago before cameras or computers existed?',
      'History is the exciting detective story of human life in the past, pieced together from ancient clues.',
    ],
    objectives: [
      'Learn how early humans lived along river valleys like Narmada and Indus',
      'Understand how historians use manuscripts, inscriptions, and archaeology',
      'Decipher historical dates using BCE (Before Common Era) and CE (Common Era)',
    ],
    concepts: [
      {
        concept: 'Manuscripts and Inscriptions',
        explanation: 'Manuscripts are ancient books written by hand on dried palm leaves or birch bark. Inscriptions are writings engraved with a chisel on hard surfaces like stone pillars, temple walls, or metal plates.',
        example: 'Emperor Ashoka carved his messages of peace on stone pillars across India.',
        rememberThis: 'Manuscripts are on leaves or bark; Inscriptions are carved on stone or metal!',
      },
      {
        concept: 'Archaeology & Excavations',
        explanation: 'Archaeologists are historical detectives who dig into the earth to find buried ruins, pots, pans, ornaments, tools, and coins left by ancient people.',
        example: 'Finding charred grains of wheat proves that early people farmed crops at that site.',
        rememberThis: 'Archaeologists dig up ancient artifacts to uncover the story of the past!',
      },
      {
        concept: 'Dates in History (BCE and CE)',
        explanation: 'We count years from the estimated birth of Jesus Christ. Years before are labeled BCE (Before Common Era), counting backward (500 BCE was before 300 BCE). Years after are CE (Common Era).',
        example: 'The year 2026 CE is over two thousand years into the Common Era.',
        rememberThis: 'BCE counts backward towards zero; CE counts forward into the future!',
      },
    ],
    keyTerms: ['History', 'Manuscript', 'Inscription', 'Archaeology', 'BCE', 'CE'],
    commonMistakes: ['Thinking BCE and BC mean different eras (they refer to the same timeframe; BCE is the modern neutral term).'],
    summary: 'Pots, coins, and carved stones whisper stories of kings, farmers, and children who lived long ago.',
    furtherReading: ['NCERT History Our Pasts I Chapter 1'],
  },
  'social-m7': {
    overview: [
      'For hundreds of thousands of years, humans lived as hunter-gatherers, moving constantly in search of wild fruits and game.',
      'Then came the biggest revolution in human history: learning to plant seeds and tame friendly animals!',
    ],
    objectives: [
      'Understand why hunter-gatherers moved from place to place',
      'Discover the beginnings of agriculture and animal domestication',
      'Explore early settled villages like Mehrgarh with mud-brick homes',
    ],
    concepts: [
      {
        concept: 'Hunter-Gatherer Life & Cave Paintings',
        explanation: 'Early people moved constantly because plant foods varied with seasons and animals migrated. They sheltered in rock caves like Bhimbetka in Madhya Pradesh and painted lively running animals on cave walls.',
        example: 'Bhimbetka caves have paintings of bisons and deer made with mineral colours thousands of years ago.',
        rememberThis: 'Bhimbetka rock shelters protected early humans from rain, heat, and wild beasts!',
      },
      {
        concept: 'Beginnings of Farming and Herding',
        explanation: 'When the climate warmed, grasses like wheat and barley grew naturally. Humans noticed seeds falling, sprouting, and growing. They started planting seeds and domesticating dogs, sheep, goats, and cattle.',
        example: 'Dogs were the very first animals to be tamed because of their loyalty and protective barking.',
        rememberThis: 'The dog was the first animal to be domesticated by humans!',
      },
      {
        concept: 'Settled Life: Houses & Pots',
        explanation: 'Because crops take months to grow, humans had to stay in one place. They built circular or rectangular mud-brick houses and made clay pots to store grains and cook porridge.',
        example: 'At Mehrgarh (near Bolan Pass), archaeologists found rectangular houses with storage rooms for wheat.',
        rememberThis: 'Farming forced humans to settle down, leading to the birth of the first villages!',
      },
    ],
    keyTerms: ['Hunter-Gatherer', 'Domestication', 'Bhimbetka', 'Mehrgarh', 'Neolithic', 'Pottery'],
    commonMistakes: ['Assuming early farmers immediately stopped hunting (they continued hunting and foraging alongside farming!).'],
    summary: 'The discovery of farming transformed wandering humans into cooperative village builders.',
    furtherReading: ['NCERT History Our Pasts I Chapter 2'],
  },
  'social-m8': {
    overview: [
      'Around 4,700 years ago, India’s first grand cities flourished along the Indus river valley!',
      'Harappa and Mohenjo-Daro were marvels of civil engineering with baked brick buildings and covered sewers.',
    ],
    objectives: [
      'Explore Harappan town planning: Citadel, Lower Town, and covered drains',
      'Examine the Great Bath at Mohenjo-Daro and large granaries',
      'Learn about Harappan crafts, terracotta toys, and enigmatic seal stamps',
    ],
    concepts: [
      {
        concept: 'City Layout & Covered Drainage',
        explanation: 'Harappan cities were divided into two parts: a higher western Citadel with public buildings, and a larger Lower Town with residential homes. Straight streets had covered brick drains with inspection holes for cleaning!',
        example: 'Every Harappan house had its own bathroom with drains connecting to street gutters.',
        rememberThis: 'Harappa had the world’s first covered underground drainage system!',
      },
      {
        concept: 'The Great Bath at Mohenjo-Daro',
        explanation: 'A large rectangular water tank made of baked bricks, coated with natural bitumen tar to make it completely waterproof. Steps led down from two sides, likely used for special community or ritual baths.',
        example: 'Natural tar tar was applied between bricks so not a single drop of water leaked out.',
        rememberThis: 'The Great Bath was made watertight using natural bitumen tar!',
      },
      {
        concept: 'Life in the City: Crafts & Seals',
        explanation: 'Harappan craftspeople worked with copper, bronze, gold, and carnelian beads. Merchants used square steatite seals with carved animal emblems (like the humped bull) to stamp cargo bundles for trade with Mesopotamia.',
        example: 'Terracotta toy carts with rolling wheels were enjoyed by Harappan school children!',
        rememberThis: 'Harappan seals carried carvings of animals and an ancient script that is still a puzzle to decode!',
      },
    ],
    keyTerms: ['Indus Valley', 'Harappa', 'Mohenjo-Daro', 'Citadel', 'Great Bath', 'Seals', 'Bitumen'],
    commonMistakes: ['Thinking Harappans used iron (they lived in the Bronze Age and did not know iron!).'],
    summary: 'Harappa and Mohenjo-Daro show that Indian city planning was thousands of years ahead of its time.',
    furtherReading: ['NCERT History Our Pasts I Chapter 3'],
  },
  'social-m9': {
    overview: [
      'India is a vibrant tapestry of different languages, delicious foods, traditional attires, and joyful festivals.',
      'Diversity means differences in backgrounds, cultures, and traditions that enrich our shared human family.',
    ],
    objectives: [
      'Understand what diversity means and how geography shapes culture',
      'Compare life in cold Ladakh with coastal spice-rich Kerala',
      'Appreciate Jawaharlal Nehru’s inspiring phrase "Unity in Diversity"',
    ],
    concepts: [
      {
        concept: 'Comparison: Ladakh and Kerala',
        explanation: 'Ladakh is a high cold desert in Jammu & Kashmir where people rear pashmina goats for wool and drink yak milk tea. Kerala is a coastal green paradise where farmers grow cardamoms, pepper, and cloves, and fish with Chinese fishing nets (cheenavala).',
        example: 'Ladakh’s culture was shaped by mountain trade passes; Kerala’s culture was shaped by sea traders.',
        rememberThis: 'Geography and history work together to create unique local cultures!',
      },
      {
        concept: 'Unity in Diversity',
        explanation: 'Despite having different languages, foods, and religions, Indians stood shoulder to shoulder during the freedom struggle against British rule. Our national anthem and tricolour flag represent this collective pride.',
        example: 'During the freedom movement, songs were composed and sung in all languages across India.',
        rememberThis: '"Unity in Diversity" was coined by Pandit Jawaharlal Nehru in his book The Discovery of India!',
      },
      {
        concept: 'Prejudice and Discrimination',
        explanation: 'Prejudice means judging others unfavourably before knowing them. When we treat someone unfairly because of their caste, religion, or gender, it becomes discrimination. Our Constitution guarantees equality for all citizens.',
        example: 'Dr. B.R. Ambedkar fought tirelessly so that all children, regardless of background, have equal rights to study.',
        rememberThis: 'Our Indian Constitution guarantees equality and freedom for every citizen!',
      },
    ],
    keyTerms: ['Diversity', 'Ladakh', 'Kerala', 'Unity in Diversity', 'Constitution', 'Equality'],
    commonMistakes: ['Thinking diversity causes division (diversity makes a society richer and more creative!).'],
    summary: 'Like flowers of many colours in a single garden, India’s diversity unites us in beauty and strength.',
    furtherReading: ['NCERT Civics Social and Political Life I Chapter 1 & 2'],
  },
  'social-m10': {
    overview: [
      'Who builds streetlights, ensures drinking water in taps, runs government schools, and delivers letters to our doors?',
      'Government is the system of people and laws that organize society and work for public welfare.',
    ],
    objectives: [
      'Identify the three levels of government: Local, State, and National',
      'Understand democracy as government of the people, by the people, and for the people',
      'Learn how the Gram Sabha and Gram Panchayat solve problems in villages',
    ],
    concepts: [
      {
        concept: 'Levels of Government',
        explanation: 'Local level manages village or town needs (cleaning drains, fixing local roads). State level manages entire states like Telangana or Andhra Pradesh (state highways, police). National level manages the whole country (defence, railways, relations with other nations).',
        example: 'Fixing a pothole on your street is a local government job; defending the country is a national government job.',
        rememberThis: 'Three levels: Local (village/city), State, and National (central)!',
      },
      {
        concept: 'Democracy vs Monarchy',
        explanation: 'In a monarchy, a king or queen inherits power and makes all decisions. In a democracy, the citizens elect their own leaders by voting. In India, every citizen aged 18 or above has the right to vote (Universal Adult Suffrage).',
        example: 'During elections, citizens cast votes to choose their MLA or MP representatives.',
        rememberThis: 'Universal Adult Suffrage gives every Indian citizen aged 18 and above one vote!',
      },
      {
        concept: 'The Gram Sabha & Panchayat',
        explanation: 'In villages, the Gram Sabha is a meeting of all adult villagers. They discuss water problems, roads, and welfare schemes. The elected village council is the Gram Panchayat, led by the Sarpanch.',
        example: 'Villagers in a Gram Sabha meeting vote to deepen the village pond before monsoon rains begin.',
        rememberThis: 'The Gram Sabha keeps an eye on the Panchayat to ensure fair and honest work!',
      },
    ],
    keyTerms: ['Government', 'Democracy', 'Monarchy', 'Gram Sabha', 'Panchayat', 'Sarpanch', 'Suffrage'],
    commonMistakes: ['Thinking only landowners can vote in village meetings (every adult aged 18+ is a Gram Sabha member!).'],
    summary: 'Democracy thrives when informed citizens participate kindly, actively, and responsibly.',
    furtherReading: ['NCERT Civics Social and Political Life I Chapter 3 & 5'],
  },
};
