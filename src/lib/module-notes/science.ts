import type { ModuleNotes } from './types';

export const scienceNotes: Record<string, ModuleNotes> = {
  'science-m1': {
    overview: [
      'Have you ever wondered where the yummy food on your plate comes from? All our food comes from either plants or animals.',
      'Plants are nature’s wonderful chefs, making food using sunlight, air, and water.',
    ],
    objectives: [
      'Identify different plant parts that we eat (roots, stems, leaves, flowers, seeds)',
      'List animal products used as food',
      'Classify animals into herbivores, carnivores, and omnivores',
    ],
    concepts: [
      {
        concept: 'Plant Parts as Food',
        explanation: 'We eat different parts of different plants! Carrots and radishes are roots; potatoes and ginger are stems; spinach and mint are leaves; mangoes and tomatoes are fruits; and rice and wheat are seeds.',
        example: 'When you crunch a carrot, you are eating a plant’s underground root that stored energy!',
        rememberThis: 'Potatoes and onions are underground stems, not roots!',
      },
      {
        concept: 'Animal Products as Food',
        explanation: 'Animals give us milk, eggs, honey, and meat. Cows, buffaloes, and goats provide milk, which is turned into butter, cheese, and curd. Honeybees collect sweet nectar from flowers to make honey.',
        example: 'Bees visit hundreds of flowers, make honey in their hives, and preserve it for food.',
        rememberThis: 'Honey is the only food that never spoils!',
      },
      {
        concept: 'Herbivore, Carnivore, Omnivore',
        explanation: 'Herbivores eat only plants (deer, cows, elephants). Carnivores eat other animals (lions, tigers). Omnivores eat both plants and animal products (bears, crows, humans).',
        example: 'A sparrow eats both grains (plant) and tiny worms (animal), so it is an omnivore.',
        rememberThis: 'Herb = plant, Carni = meat, Omni = all!',
      },
    ],
    keyTerms: ['Herbivore', 'Carnivore', 'Omnivore', 'Nectar', 'Edible Parts'],
    commonMistakes: ['Thinking that all vegetables are plant leaves (many are roots, stems, or fruits!).'],
    summary: 'Every bite we eat connects us to plants, soil, sunshine, and animal helpers in nature.',
    furtherReading: ['NCERT Science Class 6 Chapter 1', 'Telangana SCERT Class 6 Science Chapter 1'],
  },
  'science-m2': {
    overview: [
      'Food is our body’s fuel! To run fast, think clearly, and fight illnesses, our bodies need a mix of nutrients.',
      'A balanced diet gives us the right amounts of carbohydrates, proteins, fats, vitamins, and minerals.',
    ],
    objectives: [
      'Identify the main nutrients and their functions in our body',
      'Understand how to test for starch, protein, and fat in food samples',
      'Recognize deficiency diseases caused by missing vitamins or minerals',
    ],
    concepts: [
      {
        concept: 'Carbohydrates & Energy',
        explanation: 'Carbohydrates provide quick energy for running, playing, and studying. Foods rich in carbohydrates include rice, wheat, potatoes, and bananas.',
        example: 'Eating a bowl of warm rice or a roti before sports gives you instant stamina.',
        rememberThis: 'Iodine turns blue-black when added to starch (a carbohydrate)!',
      },
      {
        concept: 'Proteins & Body Building',
        explanation: 'Proteins are body-building nutrients. They help your muscles grow, heal cuts and wounds, and build strong hair and nails.',
        example: 'Pulses (dals), milk, paneer, eggs, and nuts are rich in proteins.',
        rememberThis: 'Growing children need lots of protein to build strong muscles!',
      },
      {
        concept: 'Deficiency Diseases',
        explanation: 'When our diet lacks a specific nutrient for a long time, we can get deficiency diseases. Vitamin A lack causes night blindness; Vitamin C lack causes scurvy; lack of Iron causes anaemia.',
        example: 'Eating carrots gives Vitamin A for sharp eyesight; oranges and amla give Vitamin C.',
        rememberThis: 'Amla (Indian gooseberry) is a champion source of Vitamin C!',
      },
    ],
    keyTerms: ['Nutrients', 'Carbohydrates', 'Proteins', 'Vitamins', 'Balanced Diet', 'Deficiency'],
    commonMistakes: ['Thinking all fats are bad. Healthy fats from nuts and milk protect our organs and keep us warm!'],
    summary: 'Eat a rainbow of colourful fruits, vegetables, and dals to give your body all its superhero nutrients.',
    furtherReading: ['NCERT Science Class 6 Chapter 2'],
  },
  'science-m3': {
    overview: [
      'Clothes protect us from heat, cold, rain, and dust. But how does a fluffy cotton boll turn into a cozy shirt?',
      'Fibres are thin hair-like strands that are twisted into yarn and woven into fabric.',
    ],
    objectives: [
      'Distinguish between natural fibres (cotton, jute, wool, silk) and synthetic fibres (nylon, polyester)',
      'Understand ginning, spinning, and weaving processes',
      'Follow the history of clothing from tree barks to modern fabrics',
    ],
    concepts: [
      {
        concept: 'Natural vs Synthetic Fibres',
        explanation: 'Natural fibres come from plants (cotton, jute) or animals (wool from sheep, silk from silkworms). Synthetic fibres are man-made from chemicals in factories (nylon, polyester, acrylic).',
        example: 'Cotton keeps us cool in summer because it absorbs sweat, while wool traps warm air in winter.',
        rememberThis: 'Silk was first discovered in ancient China and comes from cocoons of silkworms!',
      },
      {
        concept: 'Ginning & Spinning Yarn',
        explanation: 'Ginning separates cotton fibres from seeds. Spinning twists loose fibres together to make strong continuous threads called yarn, using tools like a takli or charkha.',
        example: 'Mahatma Gandhi used the spinning wheel (charkha) to spin khadi yarn.',
        rememberThis: 'Fibres make Yarn, and Yarn makes Fabric!',
      },
      {
        concept: 'Weaving and Knitting',
        explanation: 'Weaving arranges two sets of yarn together at right angles on looms. Knitting uses a single continuous yarn looped with needles to make sweaters or socks.',
        example: 'A handloom weaves warp and weft threads to make beautiful sarees.',
        rememberThis: 'Knitting uses one yarn; weaving uses two sets of yarn!',
      },
    ],
    keyTerms: ['Fibre', 'Yarn', 'Fabric', 'Ginning', 'Spinning', 'Weaving', 'Charkha'],
    commonMistakes: ['Confusing fibre (the raw strand) with fabric (the finished cloth).'],
    summary: 'From fluffy cotton fields to looms, spinning and weaving turn humble fibres into stylish clothes.',
    furtherReading: ['NCERT Science Class 6 Chapter 3'],
  },
  'science-m4': {
    overview: [
      'Why are cups made of steel or glass and not paper or cloth? Because materials have special properties!',
      'Sorting things into groups helps us find them quickly and study their similarities and differences.',
    ],
    objectives: [
      'Group objects based on lustre (shine), hardness, and solubility',
      'Test whether objects float or sink in water',
      'Distinguish transparent, translucent, and opaque materials',
    ],
    concepts: [
      {
        concept: 'Appearance & Lustre',
        explanation: 'Materials with a fresh shine are said to have lustre (like gold, copper, or polished aluminium). Materials like wood, rubber, and chalk have no lustre.',
        example: 'Freshly cut metal pipes shine brightly in the sun.',
        rememberThis: 'Metals generally have metallic lustre when freshly cut or polished!',
      },
      {
        concept: 'Soluble vs Insoluble',
        explanation: 'Substances that dissolve completely in water are soluble (salt, sugar). Substances that do not dissolve and stay separate are insoluble (sand, sawdust, chalk powder).',
        example: 'When making lemonade, sugar dissolves into the water, but lemon seeds stay solid and float.',
        rememberThis: 'Water is called a universal solvent because it dissolves many substances!',
      },
      {
        concept: 'Transparency (Opaque, Translucent, Transparent)',
        explanation: 'Transparent objects let light pass through clearly so you see across (clean glass, water). Translucent objects let some light through, looking hazy (butter paper, frosted glass). Opaque objects block all light (wood, metal, cardboard).',
        example: 'Shopkeepers store sweets in transparent glass jars so customers can see them easily.',
        rememberThis: 'You cannot see through opaque materials at all!',
      },
    ],
    keyTerms: ['Lustre', 'Soluble', 'Insoluble', 'Transparent', 'Translucent', 'Opaque'],
    commonMistakes: ['Thinking translucent and transparent mean the same thing (translucent is hazy/partial!).'],
    summary: 'Grouping materials by their properties helps scientists and builders pick the perfect material for every tool.',
    furtherReading: ['NCERT Science Class 6 Chapter 4'],
  },
  'science-m5': {
    overview: [
      'In everyday life, we often need to separate useful substances from mixtures or remove harmful dirt.',
      'From straining tea leaves to gathering salt from sea water, separation methods are all around us.',
    ],
    objectives: [
      'Differentiate handpicking, threshing, winnowing, and sieving',
      'Understand sedimentation, decantation, and filtration for water purification',
      'Explain how evaporation and condensation separate dissolved salt from water',
    ],
    concepts: [
      {
        concept: 'Handpicking & Threshing',
        explanation: 'Handpicking is used when impurities look different and are few in number (like stones in rice). Threshing beats dried stalks on hard stones or using machines to free grain seeds.',
        example: 'Picking black pebbles out of dried yellow dal before cooking.',
        rememberThis: 'Threshing beats stalks to separate grain seeds!',
      },
      {
        concept: 'Winnowing & Sieving',
        explanation: 'Winnowing uses wind to separate heavier grains from light chaff. Sieving separates particles of different sizes through a mesh (like flour from bran).',
        example: 'Farmers hold baskets high in the breeze so wind blows husk away while heavy grain falls straight down.',
        rememberThis: 'Winnowing relies on the wind to blow light husk away!',
      },
      {
        concept: 'Sedimentation & Decantation',
        explanation: 'In muddy water, heavy mud settles to the bottom (sedimentation). Carefully pouring the clear water on top into another cup without disturbing the mud is decantation.',
        example: 'Letting muddy pond water rest in a bucket so clear water rises to the top.',
        rememberThis: 'Filtration through fine filter paper works even better than decantation!',
      },
    ],
    keyTerms: ['Handpicking', 'Threshing', 'Winnowing', 'Sedimentation', 'Decantation', 'Filtration', 'Evaporation'],
    commonMistakes: ['Confusing decantation (pouring water out) with sedimentation (particles settling down).'],
    summary: 'Separation methods keep our food clean, our water pure, and supply us with table salt from oceans.',
    furtherReading: ['NCERT Science Class 6 Chapter 5'],
  },
  'science-m6': {
    overview: [
      'Changes happen all around us: balloons expand, ice melts, leaves fall, and food cooks.',
      'Can all changes be reversed, or are some changes forever permanent?',
    ],
    objectives: [
      'Distinguish between reversible and irreversible changes',
      'Understand how heating expands metal rims to fit wooden cart wheels',
      'Recognize changes that produce brand new substances',
    ],
    concepts: [
      {
        concept: 'Reversible Changes',
        explanation: 'A change that can be undone to get back the original object. Melting of ice into water, blowing air into a balloon, and folding paper into an airplane are reversible.',
        example: 'Freezing melted chocolate in the fridge turns it solid again!',
        rememberThis: 'If you can get the starting material back, the change is reversible!',
      },
      {
        concept: 'Irreversible Changes',
        explanation: 'A change that cannot be undone. Burning a piece of paper into ash, cooking an omelette, and baking bread are irreversible changes.',
        example: 'Once a raw mango ripens into a sweet yellow fruit, it can never become raw again.',
        rememberThis: 'Chemical reactions like burning, rusting, and cooking cannot be reversed!',
      },
      {
        concept: 'Expansion by Heating',
        explanation: 'Metals expand (get slightly larger) when heated and contract (shrink back) when cooled. Blacksmiths heat iron rims so they expand and slip over wooden wheels, then pour cold water to shrink them tight.',
        example: 'Running hot water over a stuck metal jar lid makes the lid expand slightly so it opens easily.',
        rememberThis: 'Heating causes expansion; cooling causes contraction!',
      },
    ],
    keyTerms: ['Reversible', 'Irreversible', 'Expansion', 'Contraction', 'Physical Change', 'Chemical Change'],
    commonMistakes: ['Thinking that tearing paper into pieces is irreversible in material (it is still paper, just in smaller pieces!).'],
    summary: 'Nature is always transforming. Knowing whether a change can be undone helps us cook, build, and invent safely.',
    furtherReading: ['NCERT Science Class 6 Chapter 6'],
  },
  'science-m7': {
    overview: [
      'Step into a garden and examine the plants! Some are tiny herbs, some are bushy shrubs, and some are giant trees.',
      'Plants have specialized organs: roots, stems, leaves, flowers, and fruits.',
    ],
    objectives: [
      'Classify plants into herbs, shrubs, and trees',
      'Compare taproot and fibrous root systems',
      'Identify parts of a flower: sepals, petals, stamens, and pistil',
    ],
    concepts: [
      {
        concept: 'Herbs, Shrubs and Trees',
        explanation: 'Herbs are small plants with green tender stems (coriander, mint). Shrubs have hard woody stems branching near the ground (rose, hibiscus). Trees are tall with a thick hard trunk (mango, banyan).',
        example: 'A tomato plant is a herb, a jasmine bush is a shrub, and a neem is a grand tree.',
        rememberThis: 'Herbs have soft green stems; trees have hard woody trunks!',
      },
      {
        concept: 'Roots: Taproot vs Fibrous',
        explanation: 'Taproot has one thick main root with small side roots (mustard, carrot). Fibrous roots have a bunch of similar thin roots growing from the stem base (grass, wheat, onion).',
        example: 'Plants with reticulate (netted) leaf veins have taproots; plants with parallel veins (like grass) have fibrous roots!',
        rememberThis: 'Leaf veins give away what kind of root hides underground!',
      },
      {
        concept: 'Parts of a Flower',
        explanation: 'Sepals are green outer leaves that protect the bud. Petals are colourful scented leaves that attract insects. Stamens are male parts (anther and filament). The pistil/carpel is the female center (stigma, style, ovary).',
        example: 'Dissecting a red hibiscus flower reveals yellow pollen on anthers and the sticky stigma.',
        rememberThis: 'Ovary at the base of the flower grows into the delicious fruit with seeds!',
      },
    ],
    keyTerms: ['Herb', 'Shrub', 'Tree', 'Taproot', 'Fibrous Root', 'Petal', 'Sepal', 'Stamen', 'Pistil'],
    commonMistakes: ['Believing that money plant or pumpkin are shrubs (they are climbers and creepers with weak stems!).'],
    summary: 'Roots anchor and drink, stems carry life, leaves cook with sunlight, and flowers bring forth seeds.',
    furtherReading: ['NCERT Science Class 6 Chapter 7'],
  },
  'science-m8': {
    overview: [
      'How do you kick a football, blink your eyes, or write with a pen? Our skeletal and muscular systems work together!',
      'Bones form a rigid framework, while flexible joints let us bend and turn smoothly.',
    ],
    objectives: [
      'Locate ball-and-socket, hinge, and pivotal joints in the human body',
      'Understand the protective function of the skull, rib cage, and backbone',
      'Observe how earthworms, snails, and birds move',
    ],
    concepts: [
      {
        concept: 'Ball-and-Socket Joint',
        explanation: 'A rounded ball end of one bone fits into a cup socket of another bone, allowing movement in all directions (360 degrees). Found in our shoulders and hips.',
        example: 'A cricket bowler swings their arm in a complete circle thanks to the shoulder’s ball-and-socket joint!',
        rememberThis: 'Shoulders and hips have ball-and-socket joints for circular motion!',
      },
      {
        concept: 'Hinge and Pivotal Joints',
        explanation: 'A hinge joint allows movement in only one direction, just like the hinges of a door (knees and elbows). A pivotal joint allows twisting and rotating (our neck joint where head meets backbone).',
        example: 'Opening and closing your arm at the elbow works exactly like a door hinge.',
        rememberThis: 'Hinge joints bend back and forth in one direction only!',
      },
      {
        concept: 'Gait of Animals',
        explanation: 'Earthworms move by contracting and expanding muscle segments with tiny bristles (setae). Snails glide on a slimy muscular foot. Birds have hollow light bones and strong flight muscles.',
        example: 'An earthworm stretches its front end, grips the soil, and pulls its rear end forward.',
        rememberThis: 'Birds have hollow bones which make them light enough to fly!',
      },
    ],
    keyTerms: ['Skeleton', 'Joint', 'Ball-and-Socket', 'Hinge Joint', 'Cartilage', 'Rib Cage'],
    commonMistakes: ['Thinking bones bend on their own (bones are rigid; movement happens only at joints with muscles!).'],
    summary: 'Our 206 bones, flexible cartilage, and pulling muscles give us agility, posture, and strength.',
    furtherReading: ['NCERT Science Class 6 Chapter 8'],
  },
  'science-m9': {
    overview: [
      'From scorching hot Thar deserts to snowy Himalayan heights and deep coral reefs, life thrives everywhere!',
      'A habitat is the natural home of a plant or animal, and adaptation helps them survive there.',
    ],
    objectives: [
      'Differentiate biotic (living) and abiotic (non-living) components of an ecosystem',
      'Explain how camels and desert cactus plants conserve water',
      'Identify adaptations of mountain trees, snow leopards, and fish',
    ],
    concepts: [
      {
        concept: 'Habitat & Adaptation',
        explanation: 'A habitat provides food, water, air, and shelter. Adaptations are special body features or habits that help an organism live comfortably in its habitat.',
        example: 'A camel has long legs to keep its body away from hot sand, wide padded feet to walk without sinking, and excretes very little water.',
        rememberThis: 'Adaptations develop slowly over thousands of years to suit the habitat!',
      },
      {
        concept: 'Desert & Aquatic Adaptations',
        explanation: 'Cactus leaves are modified into sharp spines to prevent water loss, and their green fleshy stems make food and store water. Fish have streamlined bodies, slippery scales, and gills to breathe oxygen dissolved in water.',
        example: 'Water lilies have hollow, light stems that float on the pond surface so leaves reach sunlight.',
        rememberThis: 'Gills help fish breathe underwater; lungs help land animals breathe air!',
      },
      {
        concept: 'Characteristics of Living Things',
        explanation: 'All living organisms need food, grow over time, respire (exchange gases), respond to stimuli (like pulling a hand from heat), reproduce, excrete wastes, and have a life span.',
        example: 'The "touch-me-not" (Mimosa) plant droops its leaves instantly when touched—a response to stimulus!',
        rememberThis: 'Living things respond to changes in their environment (stimuli)!',
      },
    ],
    keyTerms: ['Habitat', 'Adaptation', 'Biotic', 'Abiotic', 'Respiration', 'Stimulus'],
    commonMistakes: ['Thinking respiration is just breathing (breathing is taking in air; respiration releases energy inside cells!).'],
    summary: 'Every creature is wonderfully adapted to fit its ecological home on Earth.',
    furtherReading: ['NCERT Science Class 6 Chapter 9'],
  },
  'science-m10': {
    overview: [
      'Light travels in straight lines and lets us see our colourful world! When something blocks its path, a dark shadow is born.',
      'Mirrors bounce light beams to create crisp reflections of everything in front of them.',
    ],
    objectives: [
      'Distinguish luminous and non-luminous objects',
      'Explain how shadows are formed and why their size changes',
      'Understand image formation in a pinhole camera and plane mirror',
    ],
    concepts: [
      {
        concept: 'Luminous & Non-luminous Objects',
        explanation: 'Luminous objects emit their own light (the Sun, torch, glowing candle, firefly). Non-luminous objects do not give out light; we see them only when light bounces off them into our eyes.',
        example: 'The Moon is non-luminous! It does not produce light; it simply reflects the Sun’s bright rays.',
        rememberThis: 'The Moon shines by reflecting sunlight, not by making its own light!',
      },
      {
        concept: 'How Shadows are Formed',
        explanation: 'A shadow forms when an opaque object blocks light, because light travels only in straight lines! A shadow needs three things: a light source, an opaque object, and a screen (like a wall or ground).',
        example: 'Standing outside in morning sunlight casts a long shadow on the ground.',
        rememberThis: 'Shadows are always black or dark, no matter what colour the object is!',
      },
      {
        concept: 'Pinhole Camera & Mirrors',
        explanation: 'A pinhole camera forms an upside-down (inverted) image of bright outdoor objects on translucent tracing paper. A plane mirror reflects light in reverse left-to-right (lateral inversion).',
        example: 'Looking into a bathroom mirror, your right hand appears to be the reflection’s left hand!',
        rememberThis: 'Light travels in straight lines (rectilinear propagation of light)!',
      },
    ],
    keyTerms: ['Luminous', 'Non-luminous', 'Shadow', 'Pinhole Camera', 'Reflection', 'Lateral Inversion'],
    commonMistakes: ['Thinking shadows show the colour of clothes (shadows show only the dark silhouette/shape!).'],
    summary: 'Light travels straight, casts dramatic shadows, and bounces playfully off shiny mirrors.',
    furtherReading: ['NCERT Science Class 6 Chapter 10'],
  },
};
