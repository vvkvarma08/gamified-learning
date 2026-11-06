import type { GameData } from './types';

export const scienceGames: Record<string, GameData> = {
  'science-m1': {
    moduleId: 'science-m1',
    gameType: 'body-explorer',
    title: { en: 'Human Body 3D Explorer: Nutrition & Digestion', te: 'Human Body 3D Explorer: Nutrition & Digestion' },
    instructions: {
      en: 'Inspect the 3D anatomical human model to identify organs responsible for digestion and nutrient absorption.',
      te: 'Inspect the 3D anatomical human model to identify organs responsible for digestion and nutrient absorption.',
    },
    hint: {
      en: 'Proteins are broken down in the stomach and nutrients absorbed in the intestines.',
      te: 'Proteins are broken down in the stomach and nutrients absorbed in the intestines.',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'The stomach secretes hydrochloric acid and digestive enzymes.', te: 'The stomach secretes hydrochloric acid and digestive enzymes.' },
        data: {
          question: 'Which organ produces hydrochloric acid to break down food proteins?',
          targetOrgan: 'stomach',
          explanation: 'The Stomach secretes hydrochloric acid (HCl) and pepsin to break down food proteins.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'The heart pumps oxygen and nutrients carried by blood to all cells.', te: 'The heart pumps oxygen and nutrients carried by blood to all cells.' },
        data: {
          question: 'Which muscular organ pumps nutrient-rich blood throughout the body?',
          targetOrgan: 'heart',
          explanation: 'The Heart acts as a double pump circulating nutrient and oxygen-rich blood to tissues.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'The brain coordinates digestive reflexes and hunger signals.', te: 'The brain coordinates digestive reflexes and hunger signals.' },
        data: {
          question: 'Which organ controls hunger signals and nervous system digestive regulation?',
          targetOrgan: 'brain',
          explanation: 'The Brain contains the hypothalamus which regulates hunger, satiety, and digestive reflexes.',
        },
      },
    ],
  },

  'science-m2': {
    moduleId: 'science-m2',
    gameType: 'space-mission',
    title: { en: 'Space Mission 3D: Planetary Science & Orbit', te: 'Space Mission 3D: Planetary Science & Orbit' },
    instructions: {
      en: 'Navigate your scientific spacecraft probe to rendezvous with targeted planets in the solar system.',
      te: 'Navigate your scientific spacecraft probe to rendezvous with targeted planets in the solar system.',
    },
    hint: {
      en: 'Observe planetary distances from the central Sun and unique surface compositions.',
      te: 'Observe planetary distances from the central Sun and unique surface compositions.',
    },
    defaultTimerSeconds: 210,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Mars is famously known as the Red Planet due to iron oxide.', te: 'Mars is famously known as the Red Planet due to iron oxide.' },
        data: {
          missionBrief: 'Navigate the probe to the Red Planet famous for iron oxide dust.',
          targetPlanet: 'mars',
          explanation: 'Mars is known as the Red Planet because iron minerals in its soil oxidize (rust).',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Saturn has the most spectacular and extensive planetary ring system.', te: 'Saturn has the most spectacular and extensive planetary ring system.' },
        data: {
          missionBrief: 'Fly to the gas giant renowned for its magnificent icy ring system.',
          targetPlanet: 'saturn',
          explanation: 'Saturn has stunning rings composed of billions of chunks of ice, rock, and dust.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Mercury is the closest planet to the Sun with the fastest revolution period.', te: 'Mercury is the closest planet to the Sun with the fastest revolution period.' },
        data: {
          missionBrief: 'Rendezvous with the innermost terrestrial planet closest to the Sun.',
          targetPlanet: 'mercury',
          explanation: 'Mercury orbits the Sun in just 88 Earth days, the fastest in the solar system.',
        },
      },
    ],
  },

  'science-m3': {
    moduleId: 'science-m3',
    gameType: 'body-explorer',
    title: { en: 'Body 3D Explorer: Respiration & Gas Exchange', te: 'Body 3D Explorer: Respiration & Gas Exchange' },
    instructions: {
      en: 'Explore the thoracic cavity to locate organs responsible for pulmonary gas exchange.',
      te: 'Explore the thoracic cavity to locate organs responsible for pulmonary gas exchange.',
    },
    hint: {
      en: 'Alveoli in the lungs transfer oxygen into capillaries and remove carbon dioxide.',
      te: 'Alveoli in the lungs transfer oxygen into capillaries and remove carbon dioxide.',
    },
    defaultTimerSeconds: 220,
    levels: [
      {
        level: 'easy',
        hint: { en: 'The lungs expand and contract during breathing.', te: 'The lungs expand and contract during breathing.' },
        data: {
          question: 'Which paired organs absorb oxygen from inhaled air into the bloodstream?',
          targetOrgan: 'lungs',
          explanation: 'The Lungs contain millions of microscopic alveoli where oxygen and carbon dioxide are exchanged.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'The heart receives oxygenated blood from the pulmonary veins.', te: 'The heart receives oxygenated blood from the pulmonary veins.' },
        data: {
          question: 'Which organ receives oxygen-rich blood from the lungs to distribute to the body?',
          targetOrgan: 'heart',
          explanation: 'The left side of the Heart receives oxygenated blood from the lungs and pumps it into the aorta.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'The brain stem (medulla oblongata) regulates respiratory rhythm automatically.', te: 'The brain stem (medulla oblongata) regulates respiratory rhythm automatically.' },
        data: {
          question: 'Which master organ monitors blood CO2 levels and controls automatic breathing rate?',
          targetOrgan: 'brain',
          explanation: 'The Brain stem (medulla oblongata) detects blood pH and automatically regulates breathing rate.',
        },
      },
    ],
  },

  'science-m4': {
    moduleId: 'science-m4',
    gameType: 'space-mission',
    title: { en: 'Space Mission 3D: Earth Atmosphere & Satellite Orbits', te: 'Space Mission 3D: Earth Atmosphere & Satellite Orbits' },
    instructions: {
      en: 'Guide your space satellite into planetary orbit around terrestrial and atmospheric bodies.',
      te: 'Guide your space satellite into planetary orbit around terrestrial and atmospheric bodies.',
    },
    hint: {
      en: 'Earth is the Goldilocks planet with liquid oceans and breathable nitrogen-oxygen atmosphere.',
      te: 'Earth is the Goldilocks planet with liquid oceans and breathable nitrogen-oxygen atmosphere.',
    },
    defaultTimerSeconds: 210,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Earth is our home planet, third from the Sun.', te: 'Earth is our home planet, third from the Sun.' },
        data: {
          missionBrief: 'Place the weather research satellite into orbit around the Blue Marble with liquid oceans.',
          targetPlanet: 'earth',
          explanation: 'Earth is the only known planet in the universe confirmed to harbor liquid surface water and life.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Venus is veiled in thick carbon dioxide clouds creating extreme greenhouse heating.', te: 'Venus is veiled in thick carbon dioxide clouds creating extreme greenhouse heating.' },
        data: {
          missionBrief: 'Deploy atmospheric probe to the hottest planet enveloped in runaway greenhouse clouds.',
          targetPlanet: 'venus',
          explanation: 'Venus has dense CO2 clouds that trap solar heat, driving surface temperatures over 460°C.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Jupiter is the massive gas giant with a Great Red Spot storm.', te: 'Jupiter is the massive gas giant with a Great Red Spot storm.' },
        data: {
          missionBrief: 'Orbit the largest planet in our solar system possessing massive gravitational shielding.',
          targetPlanet: 'jupiter',
          explanation: 'Jupiter is more than twice as massive as all other solar system planets combined.',
        },
      },
    ],
  },

  'science-m5': {
    moduleId: 'science-m5',
    gameType: 'body-explorer',
    title: { en: 'Body 3D Explorer: Skeletal System & Protection', te: 'Body 3D Explorer: Skeletal System & Protection' },
    instructions: {
      en: 'Identify skeletal bone frameworks safeguarding delicate internal visceral organs.',
      te: 'Identify skeletal bone frameworks safeguarding delicate internal visceral organs.',
    },
    hint: {
      en: 'The rib cage protects the heart and lungs; the cranium protects the brain.',
      te: 'The rib cage protects the heart and lungs; the cranium protects the brain.',
    },
    defaultTimerSeconds: 220,
    levels: [
      {
        level: 'easy',
        hint: { en: 'The cranium / skull encases the cerebrum.', te: 'The cranium / skull encases the cerebrum.' },
        data: {
          question: 'Which critical cognitive organ is safeguarded inside the bony skull (cranium)?',
          targetOrgan: 'brain',
          explanation: 'The skull (cranium) is composed of 8 fused cranial bones that protect the brain.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'The rib cage arches around the thoracic organs.', te: 'The rib cage arches around the thoracic organs.' },
        data: {
          question: 'Which delicate respiratory organs are shielded inside the thoracic rib cage?',
          targetOrgan: 'lungs',
          explanation: 'The 12 pairs of ribs form a protective cage around the lungs and thoracic cavity.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'The sternum and ribs protect the central pumping organ.', te: 'The sternum and ribs protect the central pumping organ.' },
        data: {
          question: 'Which circulatory organ lies directly protected behind the breastbone (sternum)?',
          targetOrgan: 'heart',
          explanation: 'The heart is positioned centrally in the mediastinum behind the sternum and rib cage.',
        },
      },
    ],
  },

  'science-m6': {
    moduleId: 'science-m6',
    gameType: 'space-mission',
    title: { en: 'Space Mission 3D: Light, Shadows & Eclipses', te: 'Space Mission 3D: Light, Shadows & Eclipses' },
    instructions: {
      en: 'Position spacecraft between celestial bodies to analyze solar and lunar shadow umbras.',
      te: 'Position spacecraft between celestial bodies to analyze solar and lunar shadow umbras.',
    },
    hint: {
      en: 'Light travels in straight lines (rectilinear propagation), forming dark umbra shadows.',
      te: 'Light travels in straight lines (rectilinear propagation), forming dark umbra shadows.',
    },
    defaultTimerSeconds: 210,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Navigate to Earth during a lunar shadow alignment.', te: 'Navigate to Earth during a lunar shadow alignment.' },
        data: {
          missionBrief: 'Navigate to Earth where shadows demonstrate rectilinear propagation of light.',
          targetPlanet: 'earth',
          explanation: 'Light rays cast sharp shadows because light travels along straight line paths.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Mercury has virtually no atmosphere to scatter light, so shadows are pitch black.', te: 'Mercury has virtually no atmosphere to scatter light, so shadows are pitch black.' },
        data: {
          missionBrief: 'Inspect the airless planet where sunlight casts intensely sharp black shadows.',
          targetPlanet: 'mercury',
          explanation: 'Without an atmosphere to scatter photons, shadows on airless bodies like Mercury are pitch black.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Saturn’s rings cast colossal shadows across its cloud bands.', te: 'Saturn’s rings cast colossal shadows across its cloud bands.' },
        data: {
          missionBrief: 'Investigate the planet whose massive planetary rings cast vast shadows across its cloud tops.',
          targetPlanet: 'saturn',
          explanation: 'Saturn’s expansive ring plane casts dramatic seasonal shadow bands across its atmosphere.',
        },
      },
    ],
  },

  'science-m7': {
    moduleId: 'science-m7',
    gameType: 'body-explorer',
    title: { en: 'Body 3D Explorer: Circulatory Velocity & Pulse', te: 'Body 3D Explorer: Circulatory Velocity & Pulse' },
    instructions: {
      en: 'Analyze cardiovascular pressure waves and pulse rates across the human vascular system.',
      te: 'Analyze cardiovascular pressure waves and pulse rates across the human vascular system.',
    },
    hint: {
      en: 'A healthy resting child heart beats approximately 70-90 times per minute.',
      te: 'A healthy resting child heart beats approximately 70-90 times per minute.',
    },
    defaultTimerSeconds: 220,
    levels: [
      {
        level: 'easy',
        hint: { en: 'The heart generates the arterial pulse wave.', te: 'The heart generates the arterial pulse wave.' },
        data: {
          question: 'Which organ beats rhythmically to generate the radial pulse felt at the wrist?',
          targetOrgan: 'heart',
          explanation: 'Each ventricular contraction generates a systolic pressure wave through the arterial tree.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'The lungs oxygenate blood before it returns to the left atrium.', te: 'The lungs oxygenate blood before it returns to the left atrium.' },
        data: {
          question: 'Where does deoxygenated blood travel through the pulmonary artery to receive fresh oxygen?',
          targetOrgan: 'lungs',
          explanation: 'Pulmonary circulation delivers deoxygenated blood from right ventricle to lung capillary beds.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'The brain receives ~20% of resting cardiac output.', te: 'The brain receives ~20% of resting cardiac output.' },
        data: {
          question: 'Which demanding organ requires 20% of your total oxygenated blood flow even at rest?',
          targetOrgan: 'brain',
          explanation: 'The human brain consumes roughly 20% of the body’s total metabolic energy and blood flow.',
        },
      },
    ],
  },

  'science-m8': {
    moduleId: 'science-m8',
    gameType: 'space-mission',
    title: { en: 'Space Mission 3D: Electricity & Planetary Magnetism', te: 'Space Mission 3D: Electricity & Planetary Magnetism' },
    instructions: {
      en: 'Track magnetic fields and electrical auroras across the solar system.',
      te: 'Track magnetic fields and electrical auroras across the solar system.',
    },
    hint: {
      en: 'Earth’s molten iron core creates a geomagnetic shield that deflects solar wind into auroras.',
      te: 'Earth’s molten iron core creates a geomagnetic shield that deflects solar wind into auroras.',
    },
    defaultTimerSeconds: 210,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Earth’s geomagnetic poles guide magnetic compass needles.', te: 'Earth’s geomagnetic poles guide magnetic compass needles.' },
        data: {
          missionBrief: 'Navigate probe to the planet with a protective geomagnetic field deflecting solar radiation.',
          targetPlanet: 'earth',
          explanation: 'Geodynamo action in Earth’s outer molten iron core generates our protective magnetosphere.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Jupiter possesses the most immensely powerful magnetic field in the solar system.', te: 'Jupiter possesses the most immensely powerful magnetic field in the solar system.' },
        data: {
          missionBrief: 'Orbit the planetary giant generating a magnetic field 20,000 times stronger than Earth’s.',
          targetPlanet: 'jupiter',
          explanation: 'Metallic liquid hydrogen swirling deep inside Jupiter creates a gigantic, intense magnetosphere.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Mars lost most of its global magnetic field billions of years ago.', te: 'Mars lost most of its global magnetic field billions of years ago.' },
        data: {
          missionBrief: 'Inspect the planet whose lost magnetic field allowed solar wind to strip away its ancient atmosphere.',
          targetPlanet: 'mars',
          explanation: 'When Mars’ core cooled and geodynamo shut down, solar wind gradually eroded its atmosphere.',
        },
      },
    ],
  },

  'science-m9': {
    moduleId: 'science-m9',
    gameType: 'body-explorer',
    title: { en: 'Body 3D Explorer: Water & Waste Filtration', te: 'Body 3D Explorer: Water & Waste Filtration' },
    instructions: {
      en: 'Discover how water, nutrients, and metabolic waste are filtered and balanced inside the human body.',
      te: 'Discover how water, nutrients, and metabolic waste are filtered and balanced inside the human body.',
    },
    hint: {
      en: 'Water constitutes approximately 60-70% of healthy human body weight.',
      te: 'Water constitutes approximately 60-70% of healthy human body weight.',
    },
    defaultTimerSeconds: 220,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Water is absorbed in the digestive tract.', te: 'Water is absorbed in the digestive tract.' },
        data: {
          question: 'Which gastrointestinal organ completes digestive fluid digestion and fluid absorption?',
          targetOrgan: 'stomach',
          explanation: 'The stomach churns food into chyme before fluids pass into intestinal tracts for absorption.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Blood plasma is over 90% water.', te: 'Blood plasma is over 90% water.' },
        data: {
          question: 'Which pump moves liters of fluid plasma maintaining blood pressure and hydration?',
          targetOrgan: 'heart',
          explanation: 'The heart circulates approximately 5 liters of fluid through adult blood vessels every minute.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Hypothalamus in brain controls thirst sensations.', te: 'Hypothalamus in brain controls thirst sensations.' },
        data: {
          question: 'Which control center triggers the sensation of thirst when body water percentage drops?',
          targetOrgan: 'brain',
          explanation: 'Osmoreceptors in the brain’s hypothalamus detect blood concentration and trigger thirst signals.',
        },
      },
    ],
  },

  'science-m10': {
    moduleId: 'science-m10',
    gameType: 'space-mission',
    title: { en: 'Space Mission 3D: Air & Planetary Atmospheres', te: 'Space Mission 3D: Air & Planetary Atmospheres' },
    instructions: {
      en: 'Analyze chemical atmospheric compositions across planetary destinations.',
      te: 'Analyze chemical atmospheric compositions across planetary destinations.',
    },
    hint: {
      en: 'Clean dry air on Earth contains 78% Nitrogen, 21% Oxygen, and 1% trace argon/carbon dioxide.',
      te: 'Clean dry air on Earth contains 78% Nitrogen, 21% Oxygen, and 1% trace argon/carbon dioxide.',
    },
    defaultTimerSeconds: 210,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Earth’s atmosphere has 21% life-sustaining oxygen.', te: 'Earth’s atmosphere has 21% life-sustaining oxygen.' },
        data: {
          missionBrief: 'Deploy atmospheric sensors to the world with 78% Nitrogen and 21% Oxygen atmosphere.',
          targetPlanet: 'earth',
          explanation: 'Earth’s atmosphere uniquely balances Nitrogen (78%) and Oxygen (21%) produced by photosynthesis.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Mars has a thin 95% carbon dioxide atmosphere with low atmospheric pressure.', te: 'Mars has a thin 95% carbon dioxide atmosphere with low atmospheric pressure.' },
        data: {
          missionBrief: 'Sample the tenuous atmosphere where surface pressure is less than 1% of Earth’s.',
          targetPlanet: 'mars',
          explanation: 'Mars has a thin atmosphere dominated by 95% Carbon Dioxide with surface pressure of only ~6 millibars.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Venus has an oppressive 90-atmosphere crushing surface pressure.', te: 'Venus has an oppressive 90-atmosphere crushing surface pressure.' },
        data: {
          missionBrief: 'Enter the super-dense atmosphere with crushing surface pressure equal to 900m under water.',
          targetPlanet: 'venus',
          explanation: 'Venus has massive atmospheric pressure (92 bar) equivalent to being 900 meters underwater on Earth.',
        },
      },
    ],
  },
};
