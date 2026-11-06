import type { GameData } from './types';

export const socialGames: Record<string, GameData> = {
  'social-m1': {
    moduleId: 'social-m1',
    gameType: 'civilization-builder',
    title: { en: 'Civilization Builder 3D: What, Where, How & When', te: 'Civilization Builder 3D: What, Where, How & When' },
    instructions: {
      en: 'Construct ancient riverside settlements and manage historical trade routes to cultivate early civilizations.',
      te: 'Construct ancient riverside settlements and manage historical trade routes to cultivate early civilizations.',
    },
    hint: {
      en: 'Early hunter-gatherers settled along fertile river valleys like the Indus and Narmada for water and agriculture.',
      te: 'Early hunter-gatherers settled along fertile river valleys like the Indus and Narmada for water and agriculture.',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Water and fertile alluvium made riverbanks ideal for early agriculture.', te: 'Water and fertile alluvium made riverbanks ideal for early agriculture.' },
        data: {
          title: 'River Valley Settlement',
          prompt: 'Why did early human farming communities establish their first permanent settlements along riverbanks?',
          targetStructure: 'drainage',
          explanation: 'Rivers provided consistent freshwater for drinking, irrigation, fishing, and water transport.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Step pyramids and granaries housed surplus grain harvest.', te: 'Step pyramids and granaries housed surplus grain harvest.' },
        data: {
          title: 'Surplus Granary Storage',
          prompt: 'Which civic infrastructure allowed ancient city populations to survive droughts and seasonal floods?',
          targetStructure: 'drainage',
          explanation: 'Massive civic granaries stored surplus wheat and barley, supporting trade and food security.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Monuments and stepwells were constructed with kiln-baked bricks.', te: 'Monuments and stepwells were constructed with kiln-baked bricks.' },
        data: {
          title: 'Urban Architecture & Sanitation',
          prompt: 'Which architectural innovation distinguished the Indus Valley cities from other contemporary bronze age empires?',
          targetStructure: 'drainage',
          explanation: 'Standardized baked-brick masonry with covered street drainage channels was unique to Harappan cities.',
        },
      },
    ],
  },

  'social-m2': {
    moduleId: 'social-m2',
    gameType: 'world-explorer',
    title: { en: 'World Explorer 3D: The Earth in the Solar System', te: 'World Explorer 3D: The Earth in the Solar System' },
    instructions: {
      en: 'Rotate the 3D Earth globe to identify cardinal coordinates, axis tilt, and celestial orbital alignments.',
      te: 'Rotate the 3D Earth globe to identify cardinal coordinates, axis tilt, and celestial orbital alignments.',
    },
    hint: {
      en: 'Earth rotates from west to east on its 23.5° tilted axis, producing the diurnal cycle of day and night.',
      te: 'Earth rotates from west to east on its 23.5° tilted axis, producing the diurnal cycle of day and night.',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'The Equator is the 0° latitude baseline dividing northern and southern hemispheres.', te: 'The Equator is the 0° latitude baseline dividing northern and southern hemispheres.' },
        data: {
          title: 'Equatorial Coordinate Marker',
          question: 'Which zero-degree latitude line divides the globe into Northern and Southern Hemispheres?',
          targetGeo: 'equator',
          explanation: 'The Equator (0° latitude) circles the widest circumference of the Earth.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'The Prime Meridian passes through the Royal Observatory in Greenwich, London.', te: 'The Prime Meridian passes through the Royal Observatory in Greenwich, London.' },
        data: {
          title: 'Prime Meridian Reference',
          question: 'Which reference line serves as 0° longitude for calculating international standard time zones (UTC)?',
          targetGeo: 'prime-meridian',
          explanation: 'The Prime Meridian at Greenwich (0° longitude) is the starting point for international time zones.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'The Tropic of Cancer lies at 23.5° North latitude.', te: 'The Tropic of Cancer lies at 23.5° North latitude.' },
        data: {
          title: 'Tropical Solar Boundary',
          question: 'Which latitude marks the northernmost boundary where the Sun can appear directly overhead at zenith?',
          targetGeo: 'tropic-cancer',
          explanation: 'The Tropic of Cancer (23.5° N) marks the northern limit of the tropical torrid zone.',
        },
      },
    ],
  },

  'social-m3': {
    moduleId: 'social-m3',
    gameType: 'civilization-builder',
    title: { en: 'Civilization Builder 3D: From Gathering to Growing Food', te: 'Civilization Builder 3D: From Gathering to Growing Food' },
    instructions: {
      en: 'Transition ancient tribes from nomadic foraging to settled Neolithic farming villages.',
      te: 'Transition ancient tribes from nomadic foraging to settled Neolithic farming villages.',
    },
    hint: {
      en: 'Domestication of wheat, barley, sheep, and cattle enabled humans to build permanent brick dwellings.',
      te: 'Domestication of wheat, barley, sheep, and cattle enabled humans to build permanent brick dwellings.',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Mehrgarh in Balochistan is one of the earliest known farming sites.', te: 'Mehrgarh in Balochistan is one of the earliest known farming sites.' },
        data: {
          title: 'Neolithic Agricultural Dawn',
          prompt: 'Which technological advancement marked the historic transition from Paleolithic foraging to Neolithic civilization?',
          targetStructure: 'drainage',
          explanation: 'Intentional cultivation of crops and animal husbandry allowed humans to store food and build villages.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Pottery and granaries preserved seasonal grain harvests.', te: 'Pottery and granaries preserved seasonal grain harvests.' },
        data: {
          title: 'Pottery & Storage Craft',
          prompt: 'Why did Neolithic humans begin crafting clay pottery, woven baskets, and stone-lined storage pits?',
          targetStructure: 'drainage',
          explanation: 'Cooked grain storage and safe seed preservation required durable clay vessels and granary pits.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Polished stone tools with sharp cutting edges improved agricultural yields.', te: 'Polished stone tools with sharp cutting edges improved agricultural yields.' },
        data: {
          title: 'Specialized Labor & Tools',
          prompt: 'How did polished stone axes, sickles, and grinding stones advance early community productivity?',
          targetStructure: 'drainage',
          explanation: 'Specialized tools allowed clearing dense forests, harvesting grasses, and grinding flour efficiently.',
        },
      },
    ],
  },

  'social-m4': {
    moduleId: 'social-m4',
    gameType: 'world-explorer',
    title: { en: 'World Explorer 3D: Globe Latitudes & Longitudes', te: 'World Explorer 3D: Globe Latitudes & Longitudes' },
    instructions: {
      en: 'Pin geographical coordinates on the rotating Earth globe to navigate heat zones and hemispheres.',
      te: 'Pin geographical coordinates on the rotating Earth globe to navigate heat zones and hemispheres.',
    },
    hint: {
      en: 'Lines of latitude are parallel circles; lines of longitude are meridians converging at the poles.',
      te: 'Lines of latitude are parallel circles; lines of longitude are meridians converging at the poles.',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'The Torrid Zone lies between the Tropic of Cancer and Tropic of Capricorn.', te: 'The Torrid Zone lies between the Tropic of Cancer and Tropic of Capricorn.' },
        data: {
          title: 'Torrid Zone Coordinates',
          question: 'Which global latitude receives maximum vertical solar insolation throughout the entire year?',
          targetGeo: 'equator',
          explanation: 'The Equator and surrounding Torrid Zone receive direct rays of the sun, creating warm climates.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'The South Pole is located on the Antarctic continental ice sheet.', te: 'The South Pole is located on the Antarctic continental ice sheet.' },
        data: {
          title: 'Frigid Zone Polar Axis',
          question: 'Which coordinate represents 90° South latitude surrounded by the southern Frigid Zone?',
          targetGeo: 'south-pole',
          explanation: 'The South Pole (90° S) marks the southernmost point on the Earth’s rotational axis in Antarctica.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Standard time changes by 4 minutes for every 1° of longitude.', te: 'Standard time changes by 4 minutes for every 1° of longitude.' },
        data: {
          title: 'Longitude Time Calculations',
          question: 'Which central meridian is used as the universal zero reference for global maritime navigation?',
          targetGeo: 'prime-meridian',
          explanation: 'The Greenwich Prime Meridian (0° Longitude) is the universal origin for global time calculations.',
        },
      },
    ],
  },

  'social-m5': {
    moduleId: 'social-m5',
    gameType: 'civilization-builder',
    title: { en: 'Civilization Builder 3D: In the Earliest Cities (Harappa)', te: 'Civilization Builder 3D: In the Earliest Cities (Harappa)' },
    instructions: {
      en: 'Construct Harappan citadels, Great Baths, and standardized residential grid layouts.',
      te: 'Construct Harappan citadels, Great Baths, and standardized residential grid layouts.',
    },
    hint: {
      en: 'Harappan cities were divided into a raised Citadel for public ceremonies and a Lower Town for residential living.',
      te: 'Harappan cities were divided into a raised Citadel for public ceremonies and a Lower Town for residential living.',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Mohenjo-daro featured the famous Great Bath lined with natural bitumen tar.', te: 'Mohenjo-daro featured the famous Great Bath lined with natural bitumen tar.' },
        data: {
          title: 'The Great Bath of Mohenjo-daro',
          prompt: 'Which famous water reservoir was sealed with natural tar bitumen for ceremonial community purification?',
          targetStructure: 'drainage',
          explanation: 'The Great Bath was a brick-lined water tank waterproofed with bitumen, showcasing civil engineering.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'The Citadel was built on an elevated mud-brick platform.', te: 'The Citadel was built on an elevated mud-brick platform.' },
        data: {
          title: 'The Western Citadel',
          prompt: 'Why were the administrative and civic buildings of Harappan cities built on elevated western platforms?',
          targetStructure: 'drainage',
          explanation: 'The raised Citadel protected administrative buildings and warehouses from river floods.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Standard 4:2:1 ratio baked bricks were used across thousands of miles.', te: 'Standard 4:2:1 ratio baked bricks were used across thousands of miles.' },
        data: {
          title: 'Standardized Measurements',
          prompt: 'What evidence proves advanced trade standards and central administration across Indus Valley settlements?',
          targetStructure: 'drainage',
          explanation: 'Standardized weights, measures, seals, and brick ratios (4:2:1) were used across the entire civilization.',
        },
      },
    ],
  },

  'social-m6': {
    moduleId: 'social-m6',
    gameType: 'world-explorer',
    title: { en: 'World Explorer 3D: Motions of the Earth & Seasons', te: 'World Explorer 3D: Motions of the Earth & Seasons' },
    instructions: {
      en: 'Observe Earth’s 365.25-day elliptical revolution around the Sun and equinox seasonal variations.',
      te: 'Observe Earth’s 365.25-day elliptical revolution around the Sun and equinox seasonal variations.',
    },
    hint: {
      en: 'Earth’s revolution around the Sun combined with its tilted axis causes the changing seasons.',
      te: 'Earth’s revolution around the Sun combined with its tilted axis causes the changing seasons.',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'On March 21 and September 23 (Equinox), day and night are equal everywhere.', te: 'On March 21 and September 23 (Equinox), day and night are equal everywhere.' },
        data: {
          title: 'Equinox Sun Position',
          question: 'Where do the direct rays of the Sun fall on the Equinox dates when day and night are equal across Earth?',
          targetGeo: 'equator',
          explanation: 'On Equinoxes, the Sun shines directly over the Equator, making day and night equal worldwide (12 hrs each).',
        },
      },
      {
        level: 'medium',
        hint: { en: 'During the June Summer Solstice, the Northern Hemisphere tilts towards the Sun.', te: 'During the June Summer Solstice, the Northern Hemisphere tilts towards the Sun.' },
        data: {
          title: 'Summer Solstice Overhead Sun',
          question: 'Which northern parallel receives direct vertical sunlight during the June Summer Solstice?',
          targetGeo: 'tropic-cancer',
          explanation: 'On June 21, the Sun reaches its northernmost overhead position at the Tropic of Cancer (23.5° N).',
        },
      },
      {
        level: 'hard',
        hint: { en: 'During northern summer, the South Pole experiences 6 months of continuous night.', te: 'During northern summer, the South Pole experiences 6 months of continuous night.' },
        data: {
          title: 'Polar Night Phenomenon',
          question: 'Which polar region tilts completely away from the Sun during the June Solstice experiencing continuous darkness?',
          targetGeo: 'south-pole',
          explanation: 'The South Pole and Antarctic Circle tilt away from the Sun in June, experiencing continuous polar night.',
        },
      },
    ],
  },

  'social-m7': {
    moduleId: 'social-m7',
    gameType: 'civilization-builder',
    title: { en: 'Civilization Builder 3D: Kingdoms, Kings & Early Republics', te: 'Civilization Builder 3D: Kingdoms, Kings & Early Republics' },
    instructions: {
      en: 'Construct the fortified capital of Magadha with iron metallurgy, stone walls, and elephant corps.',
      te: 'Construct Magadha’s capital with iron metallurgy, stone ramparts, and civic administration.',
    },
    hint: {
      en: 'Magadha flourished because of rich iron ore deposits in Jharkhand, fertile Ganga soil, and river transport.',
      te: 'Magadha flourished because of rich iron ore deposits in Jharkhand, fertile Ganga soil, and river transport.',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Magadha was situated in the fertile Gangetic plain with access to iron ore.', te: 'Magadha was situated in the fertile Gangetic plain with access to iron ore.' },
        data: {
          title: 'Rise of Mahajanapadas',
          prompt: 'Which geographic advantages propelled Magadha into the most powerful Mahajanapada kingdom in ancient India?',
          targetStructure: 'drainage',
          explanation: 'Access to iron ore for weapons/tools, fertile Ganga alluvium for crops, and natural river defenses.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Vajji had a republican Gana or Sangha form of government.', te: 'Vajji had a republican Gana or Sangha form of government.' },
        data: {
          title: 'The Vajji Democratic Republic',
          prompt: 'Unlike monarchies where a single king ruled, how was the Vajji confederacy governed?',
          targetStructure: 'drainage',
          explanation: 'Vajji was governed by a Sangha or assembly of thousands of Rajas who debated state decisions together.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Taxes on crops were fixed at 1/6th of produce (Bhaga or share).', te: 'Taxes on crops were fixed at 1/6th of produce (Bhaga or share).' },
        data: {
          title: 'Royal Taxation System',
          prompt: 'How did kings fund large standing armies and massive stone-fortified capital walls?',
          targetStructure: 'drainage',
          explanation: 'Kings collected regular taxes: farmers paid 1/6th of their yield (Bhaga), alongside craft and trade levies.',
        },
      },
    ],
  },

  'social-m8': {
    moduleId: 'social-m8',
    gameType: 'world-explorer',
    title: { en: 'World Explorer 3D: Major Domains of the Earth', te: 'World Explorer 3D: Major Domains of the Earth' },
    instructions: {
      en: 'Navigate the four interconnected global environmental spheres: Lithosphere, Hydrosphere, Atmosphere, and Biosphere.',
      te: 'Navigate the four interconnected global environmental spheres: Lithosphere, Hydrosphere, Atmosphere, and Biosphere.',
    },
    hint: {
      en: 'The Biosphere is the narrow zone of contact where land, water, and air interact to sustain all living life.',
      te: 'The Biosphere is the narrow zone of contact where land, water, and air interact to sustain all living life.',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'The Pacific Ocean is the largest and deepest body of water on Earth.', te: 'The Pacific Ocean is the largest and deepest body of water on Earth.' },
        data: {
          title: 'Hydrosphere Mariana Trench',
          question: 'Which ocean domain contains the Mariana Trench, the deepest point on Earth (11,022 meters)?',
          targetGeo: 'equator',
          explanation: 'The Pacific Ocean contains the Mariana Trench Challenger Deep, plunging deeper than Mount Everest is tall.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Antarctica is the coldest, windiest, and driest polar continent.', te: 'Antarctica is the coldest, windiest, and driest polar continent.' },
        data: {
          title: 'The Polar Ice Continent',
          question: 'Which immense southern continent is permanently blanketed beneath thick continental ice sheets?',
          targetGeo: 'south-pole',
          explanation: 'Antarctica holds over 70% of Earth’s freshwater locked as immense polar ice sheets centered at the South Pole.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Asia is the largest continent, occupying one-third of global land area.', te: 'Asia is the largest continent, occupying one-third of global land area.' },
        data: {
          title: 'The Great Himalayan Belt',
          question: 'Which colossal mountain system in Asia hosts Mount Everest (8,848.86m), the highest peak on Earth?',
          targetGeo: 'tropic-cancer',
          explanation: 'The Himalayas, formed by the tectonic collision of the Indian and Eurasian plates, host the world’s highest peaks.',
        },
      },
    ],
  },

  'social-m9': {
    moduleId: 'social-m9',
    gameType: 'civilization-builder',
    title: { en: 'Civilization Builder 3D: Ashoka, The Emperor Who Gave Up War', te: 'Civilization Builder 3D: Ashoka, The Emperor Who Gave Up War' },
    instructions: {
      en: 'Construct Mauryan pillars, hospitals, roads, and rock edicts preaching Dhamma and non-violence.',
      te: 'Construct Mauryan pillars, hospitals, roads, and rock edicts preaching Dhamma and non-violence.',
    },
    hint: {
      en: 'After the devastating Kalinga War, Ashoka embraced Buddhism and propagated Ahimsa (non-violence) and moral Dhamma.',
      te: 'After the devastating Kalinga War, Ashoka embraced Buddhism and propagated Ahimsa (non-violence) and moral Dhamma.',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Ashoka was deeply grief-stricken by the bloodshed in the Kalinga War.', te: 'Ashoka was deeply grief-stricken by the bloodshed in the Kalinga War.' },
        data: {
          title: 'The Transformation at Kalinga',
          prompt: 'What historical event caused Emperor Ashoka to renounce military conquest and dedicate his reign to peace?',
          targetStructure: 'drainage',
          explanation: 'The suffering, death, and exile of over 100,000 people in the Kalinga War led Ashoka to embrace Ahimsa.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Dhamma Mahamattas were appointed to teach moral ethics and civic harmony.', te: 'Dhamma Mahamattas were appointed to teach moral ethics and civic harmony.' },
        data: {
          title: 'Edicts & Dhamma Mahamattas',
          prompt: 'How did Emperor Ashoka communicate his principles of tolerance, truthfulness, and kindness to his citizens?',
          targetStructure: 'drainage',
          explanation: 'He carved rock and pillar edicts in Prakrit and appointed Dhamma Mahamatta officials to guide communities.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'The Sarnath Lion Capital is modern India’s national emblem.', te: 'The Sarnath Lion Capital is modern India’s national emblem.' },
        data: {
          title: 'The Lion Capital of Sarnath',
          prompt: 'Which famous Ashokan stone sculpture features four back-to-back Asiatic lions adopted as India’s National Emblem?',
          targetStructure: 'drainage',
          explanation: 'The Lion Capital at Sarnath, carved from polished Chunar sandstone, symbolizes truth, peace, and justice.',
        },
      },
    ],
  },

  'social-m10': {
    moduleId: 'social-m10',
    gameType: 'world-explorer',
    title: { en: 'World Explorer 3D: India - Our Country', te: 'World Explorer 3D: India - Our Country' },
    instructions: {
      en: 'Explore India’s physical geography on the 3D globe: Himalayas, Northern Plains, Thar Desert, and Peninsular Plateau.',
      te: 'Explore India’s physical geography on the 3D globe: Himalayas, Northern Plains, Thar Desert, and Peninsular Plateau.',
    },
    hint: {
      en: 'India is bordered by the Himalayas in the north, Arabian Sea in the west, Bay of Bengal in the east, and Indian Ocean in the south.',
      te: 'India is bordered by the Himalayas in the north, Arabian Sea in the west, Bay of Bengal in the east, and Indian Ocean in the south.',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'The Tropic of Cancer (23.5° N) passes almost halfway through India.', te: 'The Tropic of Cancer (23.5° N) passes almost halfway through India.' },
        data: {
          title: 'Tropic of Cancer across India',
          question: 'Which major latitude line passes almost midway through India, across eight states?',
          targetGeo: 'tropic-cancer',
          explanation: 'The Tropic of Cancer (23°30’ N) passes through Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, WB, Tripura, and Mizoram.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'India’s Standard Meridian is 82°30’ E passing through Mirzapur, UP.', te: 'India’s Standard Meridian is 82°30’ E passing through Mirzapur, UP.' },
        data: {
          title: 'Indian Standard Time (IST) Meridian',
          question: 'What is the longitude of the Standard Meridian of India used to establish Indian Standard Time (IST)?',
          targetGeo: 'prime-meridian',
          explanation: 'The 82°30’ E meridian is chosen as the standard time for the entire country, which is UTC +5:30.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Indira Point at 6°45’ N in the Andaman and Nicobar Islands is the southernmost point.', te: 'Indira Point at 6°45’ N in the Andaman and Nicobar Islands is the southernmost point.' },
        data: {
          title: 'Southernmost Territorial Edge',
          question: 'Which island archipelago in the Bay of Bengal houses the southernmost tip of the Republic of India?',
          targetGeo: 'equator',
          explanation: 'Indira Point on Great Nicobar Island (6°45’ N) represents the southernmost point of Indian territory.',
        },
      },
    ],
  },
};
