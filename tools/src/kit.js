// Story Fairy: every story piece, in its final form.
// V1.75: flattened from the layered kit (V0.13 to V1.74), so each piece is written once, exactly as the stories use it.
// V1.76: one version of each piece: the one-child and company forms come from self-adjusting words like {tThey} and {tEvery}.
// Change pieces here directly. (The old layered file is kept as kit_layered.js, for history only.)
const KIT_LITTLE = {
    heroes: {
        dragon: {
            label: "Dragon",
            emoji: "🐉",
            a_hero: "a little dragon",
            name: "Ember",
            pron: "she",
            home: "a warm, snug cave",
            bed: "a nest of soft blankets",
            traits: [
                "{Name} was not a scary dragon at all. {He} had soft green scales and a curly tail. When {he} was happy, {he} puffed out little clouds of smoke. The clouds were warm and sparkly. They smelled of toast and honey.",
                "Most dragons love treasure, but {Name} loved something much better: friends. {He} had a great big heart, and wings that were just big enough for short, wobbly flights."
            ]
        },
        bunny: {
            label: "Bunny",
            emoji: "🐰",
            a_hero: "a little bunny",
            name: "Pip",
            pron: "he",
            home: "a cosy burrow under an old oak tree",
            bed: "a bed of soft, sweet-smelling hay",
            traits: [
                "{Name} had the fluffiest ears in the whole wide world, and a nose that never stopped twitching. {He} could hop higher than anyone, and {he} always shared {his} carrots.",
                "{Name} was small, but very brave and very kind. When {he} was happy, {his} fluffy tail went wiggle, wiggle, wiggle."
            ]
        },
        hedgehog: {
            label: "Hedgehog",
            emoji: "🦔",
            a_hero: "a little hedgehog",
            name: "Prickles",
            pron: "she",
            home: "a cosy nest of leaves under the garden hedge",
            bed: "a soft bed of crunchy autumn leaves",
            traits: [
                "{Name} had a coat of prickles and a little pointy nose that was always sniffing. When {he} felt shy, {he} curled up into a tight, prickly ball.",
                "{Name} loved beetles, blackberries and long walks in the moonlight. {He} was the best snuffler in the whole garden."
            ]
        },
        wolfy: {
            label: "Wolfy",
            emoji: "🐕",
            a_hero: "a big, friendly dog",
            name: "Wolfy",
            pron: "he",
            home: "a cosy kennel at the bottom of the garden",
            bed: "a soft, round dog bed",
            traits: [
                "{Name} was big and shaggy, with a waggy tail and a nose that could sniff out anything. {He} looked a little bit like a wolf, but {he} was the gentlest dog you ever met.",
                "{Name} loved long walks, muddy puddles and tummy tickles, and {he} was always, always ready for an adventure."
            ]
        },
        buttercup: {
            label: "Buttercup",
            emoji: "🧚",
            a_hero: "a tiny fairy",
            name: "Buttercup",
            pron: "she",
            home: "a toadstool house in Fairyland",
            bed: "a bed made from a soft yellow buttercup petal",
            traits: [
                "{Name} was no bigger than your thumb. {Name} had wings that shimmered like a soap bubble. {Name} had a dress made from a yellow flower.",
                "{Name} could flutter faster than a bee. And wherever {he} went, {he} left a little trail of golden sparkles."
            ]
        },
        knight: {
            label: "Little Knight",
            emoji: "🛡️",
            a_hero: "a little knight",
            name: "Sir Bramble",
            pron: "he",
            home: "a small stone tower at the edge of the castle",
            bed: "a bed with a patchwork quilt. A wooden sword hung on the bedpost",
            traits: [
                "{Name} had shiny armour that was a little bit too big. It went clank, clank, clank when {he} walked. But {he} had the bravest heart in the land.",
                "{Name} was always polite, and always kind. {He} was always ready to help anyone in trouble, from the king to the smallest mouse."
            ]
        },
        pirate: {
            label: "Pirate",
            emoji: "🏴‍☠️",
            a_hero: "a little pirate",
            name: "Captain Molly",
            pron: "she",
            home: "a little ship called the Sleepy Gull",
            bed: "a gently swinging hammock",
            traits: [
                "{Name} was the kindest pirate on all the seven seas. Instead of gold, {he} collected seashells and smiles. And {his} parrot, Pickle, sat on {his} shoulder and said \"Ahoy!\" to everyone.",
                "{Name} had a big pirate hat, a stripy shirt, and a treasure map that never led to gold. It only ever led to lovely places for a picnic."
            ]
        },
        robot: {
            label: "Robot",
            emoji: "🤖",
            a_hero: "a little robot",
            name: "Bolt",
            pron: "he",
            home: "a little workshop full of blinking lights",
            bed: "a soft charging bed that hummed a lullaby",
            traits: [
                "{Name} was a shiny little robot with round blue eyes, springy arms and wheels that went whirr. When {he} was happy, {his} lights flashed all the colours of the rainbow.",
                "{Name} could do all sorts of clever things. {Name} could count stars, and mend toys. But {his} favourite thing of all was helping friends."
            ]
        }
    },
    places: {
        garden: {   // V3.57: the garden at its real size; shrinking happens only in Fairy Land (Laurence, Muse)
            label: "In the Garden",
            emoji: "🌷",
            place: "the garden",
            Place: "The garden",
            inPlace: "in the garden",
            trainStop: "at the little station by the garden gate",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the lily pond",
            helper: "Mr Robin, in his bright red waistcoat",
            helperShort: "Mr Robin",
            seed: [
                "Nearby lived {helper}. {HShe} was by the apple tree, watching over the garden. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "he",
            spots: ["the apple tree", "the old shed", "the vegetable patch"],
            snug: "the dry little corner under the apple tree",
            sound: "Somewhere, a blackbird sang a sleepy evening song.",
            storm: "Big raindrops began to fall, splash, splash, splash. They fell on the leaves and the path and the roof of the shed.",
            high: "the top of the apple tree",
            groundIn: "into the soft, brown earth of the vegetable patch",
            bridge: "the stepping stones across the lily pond",
            arrive: [
                "One evening, {Name} went out into the garden. The first stars were just coming out.",
                "After tea, {Name} slipped out of the back door and into the garden. The evening was soft and still."
            ],
            there: [
                "In the evening light, the garden looked different. The shadows were long. The flowers had closed up for the night. The old shed seemed full of secrets.",
                "The garden was full of little evening sounds. There was the hum of a late bee. There was a rustle in the hedge. There was the plop of a frog in the lily pond."
            ],
            wander: [
                "{Name} hopped across the stepping stones on the lily pond. One, two, three, and a big jump for the last one.",
                "{Name} peeped into the old shed. The flowerpots were stacked like towers, and a spider was busy mending her web.",
                "A ladybird landed on a leaf, right next to {Name}. {Name} counted her spots. One, two, three, four, five, six, seven!"
            ],
            heavy: "the big stone by the lily pond",
            snugPrep: "in",
            snugShort: "the dry little corner",
            highShort: "the top of the apple tree"
        },
        park: {
            label: "The Park",
            emoji: "🛝",
            place: "the park",
            Place: "The park",
            inPlace: "in the park",
            trainStop: "at the park station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the duck pond",
            helper: "Mr Parkin the park keeper, with a jingly bunch of keys",
            helperShort: "Mr Parkin",
            seed: [
                "Nearby lived {helper}. {HShe} was doing {hhis} last round of the paths. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "he",
            spots: ["the swings", "the big slide", "the bandstand"],
            snug: "a cosy corner of the bandstand",
            sound: "Somewhere, a duck gave a sleepy quack.",
            storm: "Rain began to fall, pitter-patter on the leaves, and the wind sent the swings swinging all by themselves.",
            high: "the top of the tallest climbing frame",
            groundIn: "into a flower bed by the gate",
            bridge: "the little bridge over the duck pond",
            arrive: [
                "One evening, just as the park was closing, {Name} slipped in through the gate. {He} wanted one last go on the swings.",
                "{Name} walked to the park with a bag of crusts for the ducks. The street lamps were just coming on."
            ],
            there: [
                "The park was quiet and golden in the evening light. The swings creaked gently. The ducks were settling down on the pond. The lamps along the paths were just flickering on.",
                "In the park, the big slide gleamed. The roundabout went slowly round, all by itself. The trees whispered to each other in the evening breeze."
            ],
            wander: [
                "{Name} went down the big slide. Wheee! And {he} landed in a pile of soft leaves.",
                "{Name} fed the ducks, one crust each, and they quacked a thank-you.",
                "{Name} had a go on the swings, higher and higher, until {his} toes almost touched the first star."
            ],
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the bandstand",
            highShort: "the top of the climbing frame"
        },
        forest: {
            label: "Forest",
            emoji: "🌲",
            place: "the forest",
            Place: "The forest",
            helper: "Old Owl",
            helperShort: "Old Owl",
            seed: [
                "Nearby lived {helper}. {HShe} was sitting high in the old oak tree, watching the paths below. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "he",   // V4.92: Old Owl is male, everywhere and in every telling (Laurence's ruling, 2026-12-10: "he is better for a building project") - the forest helper's pronouns ride on this one field, so the bespoke forest lullaby and every other forest telling take he/him from here
            spots: ["a mossy log", "a pile of crunchy leaves", "the roots of a big oak tree"],
            snug: "a cosy hollow in another old oak tree",
            sound: "The leaves whispered in the breeze.",
            storm: "The wind went whoosh through the treetops, and big raindrops began to pitter-patter on the leaves.",
            high: "the tops of the tallest trees",
            groundIn: "into the soft earth",
            arrive: [
                "One evening, {Name} went for a walk in the forest. The trees were tall and friendly. The moss was soft underfoot. The fireflies were just switching on their little lights, one by one.",
                "{Name} skipped along the forest path, where the bluebells nodded. And the leaves made a rustly green roof overhead. Somewhere far away, a bird sang goodnight."
            ],
            wander: [
                "Along the way, {Name} met a family of hedgehogs going for an evening stroll. \"Good evening,\" said {Name}. \"Good evening,\" they snuffled, and the littlest one gave a tiny wave.",
                "{Name} counted the fireflies as they twinkled: one, two, three, four, five. Then the fireflies all flew off together, like a little string of fairy lights.",
                "A gentle breeze blew through the forest, and the leaves whispered a soft, sleepy song. It was the forest getting ready for bed."
            ],
            bridge: "a little wooden bridge over a stream",
            inPlace: "in the forest",
            trainStop: "at the forest railway station",   // V4.76: a train stops at a station, not "at the forest" (Laurence's lullaby reader pass); the shared train journey climbs out of the train at {trainStop}, which falls back to inPlace at every other place
            there: [
                "The forest was tall and green, with soft moss underfoot. The fireflies were just switching on their little lights, one by one.",
                "In the forest, the bluebells nodded, and the leaves made a rustly green roof overhead."
            ],
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the hollow",
            highShort: "the treetops"
        },
        river: {
            label: "The River",
            emoji: "🛶",
            place: "the river",
            Place: "The river",
            inPlace: "by the river",
            trainStop: "at the little station by the river",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the river",
            helper: "Grandpa Vole, who had lived by the river all his life",
            helperShort: "Grandpa Vole",
            seed: [
                "Nearby lived {helper}. {HShe} was sitting on the little wooden jetty, dangling {hhis} feet over the water. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "he",
            spots: ["the old willow tree", "the little wooden jetty", "the tall reeds by the bank"],
            snug: "a cosy hollow under the willow roots",
            sound: "Somewhere, the river gurgled a sleepy song.",
            storm: "Rain began to patter on the water, making a thousand little rings. The wind went whispering through the reeds.",
            high: "the top of the old willow tree",
            groundIn: "into the soft riverbank",
            bridge: "the little humpbacked bridge",
            arrive: [
                "{Name} followed a little path, down through the meadow. The path led all the way to the river. There, the water sparkled in the evening sun."
            ],
            there: [
                "The river wound between green fields and tall trees, slow and sparkly. Dragonflies zipped over the water, fish jumped for the evening flies, and ducks paddled by in a row.",
                "On the river, everything was calm and green and gentle. Willow branches trailed in the water, and otters played by the bank. The water went gurgle, gurgle, all day long."
            ],
            wander: [
                "{Name} waved to the ducks as they paddled by, and the ducks quacked hello.",
                "A family of otters showed {Name} how to float on {his} back, looking up at the sky.",
                "{Name} had twig races, from the little humpbacked bridge. {Name} dropped twigs in one side. {Name} cheered, as they came floating out the other."
            ],
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the hollow",
            highShort: "the top of the willow"
        },
        beach: {
            label: "Beach",
            emoji: "🏖️",
            place: "the beach",
            Place: "The beach",
            helper: "Clem the crab",
            helperShort: "Clem",
            seed: [
                "Nearby lived {helper}. {HShe} was by the rock pools. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "he",
            spots: ["a rock pool", "the high cliffs", "a cave in the cliffs"],
            snug: "an old rowing boat",
            sound: "The waves went swish, swash on the shore.",
            storm: "The wind began to whistle, and the waves rolled in, splish, splash, splosh.",
            high: "the top of the lighthouse",
            groundIn: "into the warm sand",
            arrive: [
                "{Name} went down to the beach as the sun was setting. The sand was still warm. The sky was pink and orange. The waves came in, swish, and went out, swash. It was as if the sea was breathing slowly.",
                "At the end of a sunny day, {Name} walked along the beach, collecting shells. There was a white one, a pink one, and a stripy one shaped like a fan. The lighthouse was just starting to shine."
            ],
            wander: [
                "{Name} peeped into a rock pool. Inside were tiny fish, a wiggly shrimp and a starfish, all getting ready for bed. \"Night night,\" whispered {Name}.",
                "{Name} built a little sandcastle with four towers and a moat, and decorated it with shells. A tiny crab moved in at once, and waved a claw to say thank you.",
                "{Name} paddled at the very edge of the sea. The water was cool, and the waves tickled {his} toes, then slipped away again, swish, swash, swish."
            ],
            bridge: "a bridge of stepping stones across a stream",
            inPlace: "on the beach",
            trainStop: "onto the beach station platform",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            there: [
                "The sand was warm. The sky was pink and orange. The waves came in, swish, and went out, swash. It was as if the sea was breathing slowly.",
                "The beach was full of treasures. There was a white shell, a pink shell, and a stripy one shaped like a fan. The lighthouse was just starting to shine."
            ],
            water: "the sparkling sea",
            heavy: "a great big boulder",
            sticks: "long pieces of driftwood",
            leafy: "big beach towels",
            snugPrep: "under",
            snugShort: "the upturned boat",
            highShort: "the top of the lighthouse"
        },
        farm: {
            label: "The Farm",
            emoji: "🚜",
            place: "the farm",
            Place: "The farm",
            inPlace: "on the farm",
            trainStop: "at the farm station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the duck pond",
            helper: "Farmer Meg, who had the kindest smile in the county",
            helperShort: "Farmer Meg",
            seed: [
                "Nearby lived {helper}. {HShe} was feeding the ducks at the muddy duck pond. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["the big red barn", "the hay bales", "the muddy duck pond"],
            snug: "a warm corner of the barn, full of soft hay",
            sound: "Somewhere, a sleepy cow said, \"Moo.\"",
            storm: "The wind blew, and the rain came pelting down on the barn roof: rat-a-tat-tat.",
            high: "the top of the tallest haystack",
            groundIn: "into the soft, muddy field",
            bridge: "a little wooden bridge over the stream",
            arrive: [
                "{Name} climbed over a stile, and there was the farm. It had a big red barn, and fields full of sheep."
            ],
            there: [
                "The farm was full of happy noises: cows mooing, and sheep baaing. Hens were clucking as they settled down for the night. The big red barn glowed in the evening sun.",
                "On the farm, the fields were green and gold. The pigs were rolling in the mud. The farm dog wagged his tail at everyone."
            ],
            wander: [
                "{Name} fed the hens, and they clucked a thank-you, one by one.",
                "{Name} helped a little piglet out of a muddy puddle. {He} got splashed from head to toe, which was very funny.",
                "{Name} stroked a gentle old horse, who nuzzled {him} with her soft nose."
            ],
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the barn",
            highShort: "the top of the haystack"
        },
        zoo: {
            label: "The Zoo",
            emoji: "🦒",
            place: "the zoo",
            Place: "The zoo",
            inPlace: "at the zoo",
            trainStop: "at the zoo station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the penguin pool",
            helper: "Zara the zookeeper, who knew every animal by name",
            helperShort: "Zara",
            seed: [
                "Nearby lived {helper}. {HShe} was at the penguin pool, watching the penguins waddle. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["the penguin pool", "the elephant house", "the monkey trees"],
            snug: "a warm corner of the elephant house, full of soft straw",
            sound: "Somewhere, a lion gave a big, sleepy yawn.",
            storm: "Rain began to drum on the roofs of the animal houses, and the penguins splashed about, delighted.",
            high: "the top of the giraffe house",
            groundIn: "into the soft earth by the monkey trees",
            bridge: "the little bridge over the flamingo pond",
            arrive: [
                "One evening, {Name} went to the zoo, just as it was closing.",
                "{Name} had been looking forward to the zoo all week. At last, there it was. There were the big gates, and the flags. An elephant trumpeted hello."
            ],
            there: [
                "At the zoo, the animals were getting ready for bed. The giraffes were nibbling their last leaves. The penguins were having one last swim. The monkeys were swinging sleepily in the trees.",
                "The zoo was full of animals, big and small. There were tall giraffes, and wrinkly elephants. There were stripy zebras and waddly penguins. All of them looked very pleased to have visitors."
            ],
            wander: [
                "{Name} watched the penguins whizz down their slide, one after another. Splash!",
                "A baby elephant held out its trunk, and gently shook {Name}'s hand.",
                "{Name} stood on tiptoe, to say hello to a giraffe. The giraffe bent its long neck right down. The giraffe said hello back."
            ],
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the elephant house",
            highShort: "the top of the giraffe house"
        },
        mountain: {
            label: "Mountain",
            emoji: "⛰️",
            place: "the mountain",
            Place: "The mountain",
            inPlace: "on the mountain",
            trainStop: "at the mountain station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            helper: "Mo the marmot, who knew every rock on the mountain",
            helperShort: "Mo",
            seed: [
                "Nearby lived {helper}. {HShe} was sitting on a mossy boulder, looking out over the valley. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a mossy boulder", "a little mountain stream", "a patch of purple heather"],
            snug: "a cosy cave with a view of the valley",
            sound: "A little stream went trickle, trickle down the mountainside.",
            storm: "Clouds rolled down the mountain, and the rain went splish, splash on the rocks.",
            high: "the very top of the mountain",
            groundIn: "into the soft earth beside the stream",
            bridge: "a wobbly wooden bridge over a mountain stream",
            arrive: [
                "{Name} went for a walk up the mountain, along a winding path, with a little stream trickling alongside.",
                "{Name} climbed up the mountain, step by step, until the whole world was spread out below. It looked like a map."
            ],
            there: [
                "The mountain was tall and green. A little stream trickled down its side. Fluffy clouds rested on its top, like a hat.",
                "On the mountain, the air was fresh and cool, and eagles soared slowly overhead, round and round."
            ],
            wander: [
                "{Name} found a patch of wild strawberries, tiny and sweet, and {tShareBerries}.",
                "A mountain goat skipped past, hopping from rock to rock as if it were dancing.",
                "{Name} shouted \"Hello!\" and the mountain shouted back, \"Hello, hello, hello!\" It was an echo, and it made {tEveryObj} giggle."
            ],
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the cave",
            highShort: "the top"
        },
        castle: {
            label: "Castle",
            emoji: "🏰",
            place: "the castle",
            Place: "The castle",
            helper: "Sir Whiskers, the castle cat",
            helperShort: "Sir Whiskers",
            seed: [
                "Nearby lived {helper}. {HShe} was curled on the big squashy armchair by the fire. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "he",
            spots: ["a velvet curtain", "a shiny suit of armour", "the long dining table"],
            snug: "the big squashy armchair by the fire",
            sound: "The old clock in the hall went tick, tock.",
            storm: "Rain began to drum on the castle windows, and the wind hooted down the chimneys.",
            high: "the top of the tallest tower",
            groundIn: "into a flowerpot by the window",
            arrive: [
                "Up on a hill stood a grand old castle with tall towers. And its flags fluttered in the breeze. {Name} crossed the wooden drawbridge, tip-tap, tip-tap. Inside, candles flickered in the long, quiet halls.",
                "That evening, {Name} was invited to visit the castle. A smiling guard opened the great wooden doors. Inside, it was warm and golden. There was a crackling fire, and soft rugs. There were paintings that seemed to smile."
            ],
            wander: [
                "{Name} explored the castle kitchen, where the cook was baking bread. The whole room smelled warm and sweet. The cook gave {Name} a tiny bun with a cherry on top.",
                "In the great hall, a little band was playing soft music. {Name} danced a slow dance, round and round, until {he} felt as light as a feather.",
                "{Name} climbed the winding stairs to the top of the tallest tower. From there, {he} could see the whole kingdom. All its little houses were turning off their lights, one by one."
            ],
            bridge: "the old stone bridge by the castle gate",
            inPlace: "in the castle",
            trainStop: "at the castle station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            there: [
                "The castle stood on a hill, with tall towers and flags that fluttered in the breeze. Inside, candles flickered in the long, quiet halls.",
                "A smiling guard opened the great wooden doors of the castle. Inside, it was warm and golden. There was a crackling fire, and soft rugs."
            ],
            heavy: "an enormous old treasure chest",
            sticks: "old broom handles",
            leafy: "thick, cosy tapestries",
            snugPrep: "in",
            snugShort: "the armchair",
            highShort: "the top of the tower"
        },
        palace: {
            label: "The Palace",
            emoji: "👑",
            place: "the palace",
            Place: "The palace",
            inPlace: "at the palace",
            trainStop: "at the palace station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the palace fountain",
            helper: "the Queen, who was very kind and loved a good cup of tea",
            helperShort: "the Queen",
            seed: [
                "Nearby lived {helper}. {HShe} was coming down the grand staircase. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["the grand staircase", "the throne room", "the royal rose garden"],
            snug: "a cosy window seat, piled with velvet cushions",
            sound: "Somewhere, a clock chimed, bong, bong, and a guard gave a little yawn.",
            storm: "Rain began to patter on the hundreds of palace windows. The flag on the roof flapped about in the wind.",
            high: "the top of the palace roof, right by the flagpole",
            groundIn: "into the royal flower bed",
            bridge: "the little bridge over the palace lake",
            arrive: [
                "One morning, a letter arrived with a golden seal. It was an invitation: {Name} was invited to tea at the palace!",
                "{Name} walked up the long, wide road to the palace. The guards stood very still, in their tall furry hats. One of them gave {him} a tiny wink."
            ],
            there: [
                "The palace was enormous. Hundreds of windows glowed gold. A flag flew on the roof. Guards in red coats stood very straight, by the gates.",
                "Inside the palace, there were chandeliers. The chandeliers sparkled like stars. There were carpets, as red as strawberries. There were paintings of kings and queens, from long, long ago."
            ],
            wander: [
                "{Name} slid all the way down the grand banister. Wheee! The King, watching from the stairs, laughed so much that his crown wobbled.",
                "In the royal kitchen, the cook let {Name} put the cherries on top of the royal cakes.",
                "{Name} sat on the throne, just for a moment, and it was very big, and very comfy."
            ],
            heavy: "an enormous marble statue",
            sticks: "long curtain poles",
            leafy: "soft velvet curtains",
            snugPrep: "on",
            snugShort: "the window seat",
            highShort: "the palace roof"
        },
        desert: {
            label: "Desert",
            emoji: "🏜️",
            place: "the desert",
            Place: "The desert",
            inPlace: "in the desert",
            trainStop: "at the little station in the desert",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            helper: "Cleo the camel",
            helperShort: "Cleo",
            seed: [
                "Nearby lived {helper}. {HShe} was resting in the shade of a tall cactus. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a tall cactus", "a golden sand dune", "a smooth red rock"],
            snug: "the shady palm trees by the oasis",
            sound: "The warm wind whispered over the sand.",
            storm: "The wind began to swirl, and a sandstorm whirled across the dunes, hiss, hiss, hiss.",
            high: "the top of the tallest sand dune",
            groundIn: "into the soft earth by the oasis",
            bridge: "a little rope bridge over a dry riverbed",
            arrive: [
                "One warm evening, {Name} went exploring in the desert. Golden sand dunes rolled away there. They rolled as far as the eye could see.",
                "{Name} rode a friendly camel across the desert, swaying gently from side to side. Then the sun began to set."
            ],
            there: [
                "The desert was golden and warm, with sand dunes rolling away like waves on a sea of sand. The sky was turning orange and pink.",
                "In the desert, the sand was soft and warm underfoot. A row of camels plodded past. The camels swayed from side to side."
            ],
            wander: [
                "{Name} found an oasis, a little pool of cool water surrounded by palm trees. {He} had a long, refreshing drink.",
                "A little lizard scuttled past and stopped to look at {Name}. It blinked once, twice, then scampered away across the sand.",
                "As the sun went down, the desert sky filled with stars. It filled with more stars than {Name} had ever seen. They looked like sugar, spilled on a dark blue cloth."
            ],
            heavy: "a great big boulder",
            sticks: "long palm sticks",
            leafy: "big palm leaves",
            snugPrep: "under",
            snugShort: "the palm trees",
            highShort: "the top of the dune"
        },
        jungle: {
            label: "Jungle",
            emoji: "🐒",
            place: "the jungle",
            Place: "The jungle",
            inPlace: "in the jungle",
            trainStop: "at the jungle station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the wide, green river",
            helper: "Old Mother Elephant, who remembered everything",
            helperShort: "Mother Elephant",
            seed: [
                "Nearby lived {helper}. {HShe} was standing in the shade of a giant leaf. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a giant leaf", "a twisty vine", "a big hollow log"],
            snug: "a cosy hollow between the roots of a giant tree",
            sound: "Somewhere, a parrot squawked a sleepy goodnight.",
            storm: "The sky grew dark, and warm rain poured down through the leaves, pitter-patter, louder and louder.",
            high: "the top of the tallest tree",
            groundIn: "into the soft, warm earth",
            bridge: "a wobbly rope bridge across the river",
            arrive: [
                "One evening, {Name} followed a bright blue butterfly through a curtain of leaves. Then {he} found {him}self in the jungle!",
                "{Name} swung on a long, twisty vine, wheee! and landed right in the middle of the jungle."
            ],
            there: [
                "The jungle was warm and green, full of giant leaves, twisty vines and colourful flowers. Monkeys chattered in the trees, and parrots flashed past in red and blue.",
                "In the jungle, everything was big and bright and busy. Frogs croaked, crickets chirped, and somewhere, a tiger purred like a big, friendly cat."
            ],
            wander: [
                "{Name} swung from vine to vine, with the monkeys cheering {him} on.",
                "A big, friendly toucan let {Name} count the colours on its beak.",
                "{Name} watched a sloth hanging upside down. It moved so slowly that it took a whole minute to wave hello."
            ],
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the hollow",
            highShort: "the top of the tree"
        },
        sea: {
            label: "Under the Sea",
            emoji: "🐠",
            place: "the sea",
            Place: "The sea",
            inPlace: "under the sea",
            trainStop: "at the little station by the sea",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the deep blue water",
            helper: "Grandma Turtle, who was a hundred and one years old",
            helperShort: "Grandma Turtle",
            seed: [
                "Nearby lived {helper}. {HShe} was swimming slowly over the big pink coral. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a big pink coral", "a sunken treasure chest", "a forest of waving seaweed"],
            snug: "a cosy cave of shells",
            sound: "Somewhere, a whale sang a long, low lullaby.",
            storm: "A great wave rolled overhead, and the water swirled and tumbled, round and round.",
            high: "the top of the tallest coral tower",
            groundIn: "into the soft, sandy sea floor",
            bridge: "a bridge of shells across a deep, dark trench",
            arrive: [
                "One evening, {Name} found a magic shell on the beach. {He} held it to {his} ear, and whoosh! {He} was under the sea, and could breathe as easily as a fish.",
                "{Name} followed a friendly dolphin down, down, down, under the waves, and found that {he} could breathe underwater!"
            ],
            there: [
                "Under the sea, everything was blue and green and shimmering. Fish of every colour darted between the coral. And the seaweed waved gently, as if it was saying hello.",
                "Under the sea, it was quiet and peaceful. Crabs scuttled across the sand, and a starfish gave a sleepy wave. Little bubbles floated up towards the moonlit waves above."
            ],
            wander: [
                "{Name} rode on the back of a gentle sea turtle, gliding over the coral.",
                "A family of seahorses showed {Name} their favourite game: hide and seek in the seaweed.",
                "{Name} found a shell that sang a little song when you held it close."
            ],
            dest: "the bottom of the sea",
            heavy: "a great big barnacly rock",
            sticks: "long pieces of driftwood",
            leafy: "great big floppy seaweed",
            snugPrep: "in",
            snugShort: "the cave of shells",
            highShort: "the top of the coral tower"
        },
        northpole: {
            label: "North Pole",
            emoji: "❄️",
            place: "the North Pole",
            Place: "The North Pole",
            inPlace: "at the North Pole",
            trainStop: "at the North Pole station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            helper: "Pola the polar bear",
            helperShort: "Pola",
            seed: [
                "Nearby lived {helper}. {HShe} was walking across the big snowdrifts. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a big snowdrift", "a sparkly ice cave", "a frozen pond"],
            snug: "a cosy igloo with a lantern inside",
            sound: "The snow crunched softly underfoot.",
            storm: "Snowflakes began to swirl, and the wind howled, whooo, whooo.",
            high: "the top of a snowy hill",
            groundIn: "into a little pot of earth inside the igloo",
            bridge: "a bridge of solid blue ice",
            arrive: [
                "{Name} went to the North Pole, where everything was white and sparkly, and the snow crunched softly underfoot.",
                "{Name} slid on a sledge, whoosh, all the way to the North Pole. There, the snow was as soft as icing sugar."
            ],
            there: [
                "The North Pole was white and sparkly, with snow as soft as icing sugar. In the sky, the northern lights danced in ribbons of green and pink.",
                "At the North Pole, a family of polar bear cubs came sliding past. They slid on their tummies, wheee. A snowy owl hooted hello."
            ],
            wander: [
                "{Name} built a snowman with a carrot nose and a stripy scarf. It looked so friendly that {Name} gave it a hug.",
                "{Name} slid down a snowy slope, wheee, all the way to the bottom, laughing.",
                "Above, the northern lights danced across the sky in ribbons of green and pink, like a magical curtain."
            ],
            water: "the icy blue sea",
            heavy: "a great big block of ice",
            sticks: "big blocks of snow",
            leafy: "soft, fluffy blankets",
            snugPrep: "in",
            snugShort: "the igloo",
            highShort: "the top of the hill"
        },
        france: {
            label: "France",
            emoji: "🇫🇷",
            place: "France",
            Place: "France",
            inPlace: "in France",
            trainStop: "at the little station in France",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the river Seine",
            helper: "Madame Colette, who ran the little bakery by the river",
            helperShort: "Madame Colette",
            seed: [
                "Nearby lived {helper}. {HShe} was in the little bakery, where the warm smell of bread filled the air. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["the Eiffel Tower", "the little bakery", "the old carousel by the river"],
            snug: "a cosy corner of the bakery, warm from the ovens",
            sound: "Somewhere, the bells of a big old church rang softly: dong, dong.",
            storm: "Rain began to fall on the rooftops of Paris, and everyone hurried under the striped café awnings.",
            high: "the very top of the Eiffel Tower",
            groundIn: "into a window box full of red flowers",
            bridge: "a pretty old bridge over the river Seine",
            arrive: [
                "One evening, {Name} arrived in Paris, the capital of France. The lights on the Eiffel Tower were beginning to twinkle.",
                "{Name} came to France on a summer's evening. The streets smelled of fresh bread, and the river glittered gold."
            ],
            there: [
                "France was beautiful. In Paris, the Eiffel Tower stood tall and twinkly. The cafés smelled of fresh bread and hot chocolate. Boats glided slowly along the river.",
                "In France, there were little cafés with striped awnings. There were markets, full of cheeses and peaches. There was the tall, twinkly Eiffel Tower. It reached right up into the sky."
            ],
            wander: [
                "{Name} had a warm croissant from the bakery, flaky and buttery, and brushed the crumbs off {his} chin.",
                "{Name} rode on the old carousel by the river. Round and round {he} went, on a painted horse with a golden mane.",
                "{Name} went up the Eiffel Tower, higher and higher, and saw the whole of Paris twinkling below."
            ],
            hello: "As {he} explored, {he} learned some new words. \"Bonjour!\" said a lady with a basket of long, crusty loaves. \"Bonjour!\" said {Name}. That's French for hello. And when the lady gave {tEveryObj} a little cake, {tAllSaid} \"Merci!\", which means thank you.",
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the bakery",
            highShort: "the top of the Eiffel Tower"
        },
        australia: {
            label: "Australia",
            emoji: "🇦🇺",
            place: "Australia",
            Place: "Australia",
            inPlace: "in Australia",
            trainStop: "at the little station in Australia",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the warm blue sea",
            helper: "Mrs Koala, who was very sleepy but very wise",
            helperShort: "Mrs Koala",
            seed: [
                "Nearby lived {helper}. {HShe} was resting under the big gum tree. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a big gum tree", "the golden beach", "the edge of the bush"],
            snug: "a cosy hollow in an old gum tree",
            sound: "Somewhere, a kookaburra laughed: koo-koo-koo-ka-ka-ka!",
            storm: "Big, warm raindrops came pattering down, and all the kangaroos huddled under the gum trees.",
            high: "the top of the tallest gum tree",
            groundIn: "into the warm red earth",
            bridge: "a little wooden bridge over a creek",   // V3.78: no city landmark in the bush (Muse)
            arrive: [
                "{Name} landed in Australia. It was right on the other side of the world. The evening was warm there. The sky was big and soft.",
                "One evening, {Name} found {him}self in Australia, on a golden beach, with the waves going swoosh, swoosh."
            ],
            there: [
                "Australia was sunny and wide, with golden beaches, red earth and tall gum trees. Kangaroos went bounding by, boing, boing, and koalas snoozed in the branches.",
                "In Australia, there were animals you can't find anywhere else. There were kangaroos, with joeys in their pouches. There were sleepy koalas. A cheeky kookaburra laughed and laughed."
            ],
            wander: [
                "A mother kangaroo let {Name} peep into her pouch, where a tiny joey peeped back.",
                "{Name} watched the boats in Sydney Harbour. They sailed by the great white Opera House. Its roof was like the sails of a ship.",
                "{Name} went to the beach and built a sandcastle, and a friendly little crab came to help."
            ],
            hello: "When {tThey} arrived, everyone was so friendly! \"G'day!\" called a man in a big, floppy sun hat, waving. \"G'day!\" said {Name}, grinning, because it was such a fun way to say hello.",
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the hollow",
            highShort: "the top of the gum tree"
        },
        kenya: {
            label: "Kenya",
            emoji: "🇰🇪",
            place: "Kenya",
            Place: "Kenya",
            inPlace: "in Kenya",
            trainStop: "at the little station in Kenya",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the watering hole",
            helper: "Tembo, the wise old elephant",
            helperShort: "Tembo",
            seed: [
                "Nearby lived {helper}. {HShe} was standing in the shade of the big acacia tree. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a big acacia tree", "the watering hole", "the tall golden grass"],
            snug: "a cool, shady spot under a big acacia tree",
            sound: "Somewhere, a lion gave a deep, sleepy rumble.",
            storm: "Dark clouds rolled across the wide sky. Warm rain came pouring down. All the animals were glad. Rain means fresh green grass.",
            high: "the top of the tallest acacia tree",
            groundIn: "into the warm red earth",
            bridge: "a little wooden bridge over the river",
            arrive: [
                "{Name} arrived in Kenya, far away in Africa. {Name} set off on safari in a bumpy truck. The truck bumped along a dusty red road.",
                "One evening, {Name} found {him}self in Kenya. The grassland stretched out golden and wide, all the way to the mountains."
            ],
            there: [
                "Kenya was wide and golden, with grassland stretching all the way to a great snowy mountain. Giraffes nibbled the treetops, zebras grazed in stripy herds, and elephants splashed at the watering hole.",
                "On safari in Kenya, there were animals everywhere you looked. There were tall giraffes, and stripy zebras. There were lions, dozing in the shade. A family of elephants walked slowly by, trunk to tail."
            ],
            wander: [
                "A baby elephant squirted {Name} with water from its trunk, splash! And everyone laughed.",
                "{Name} tried to count the zebras, but they kept moving about, and all the stripes got muddled up.",
                "{Name} watched the sun go down over the grassland, big and orange, like a giant glowing ball."
            ],
            hello: "As {he} explored, {he} learned some new words. \"Jambo!\" said a smiling girl on her way home from school. \"Jambo!\" said {Name}. That's Swahili for hello.",
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the shade",
            highShort: "the top of the acacia tree"
        },
        japan: {
            label: "Japan",
            emoji: "🇯🇵",
            place: "Japan",
            Place: "Japan",
            inPlace: "in Japan",
            trainStop: "at the little station in Japan",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the koi pond",
            helper: "Grandma Hana, who made the best rice balls in the whole of Japan",
            helperShort: "Grandma Hana",
            seed: [
                "Nearby lived {helper}. {HShe} was by the koi pond, scattering crumbs for the fish. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["the cherry blossom trees", "the little red bridge", "the koi pond"],
            snug: "a cosy little tea house with paper walls",
            sound: "Somewhere, a little bell tinkled: ting, ting.",
            storm: "Rain began to fall, pitter-patter on the paper umbrellas. And the cherry blossom petals swirled about like pink snow.",
            high: "the top of the tallest cherry tree",
            groundIn: "into a little pot in the temple garden",
            bridge: "the little red bridge over the koi pond",
            arrive: [
                "{Name} arrived in Japan on a bullet train. Whoosh! It was so smooth and fast that it felt like flying.",
                "One evening, {Name} found {him}self in Japan. {Name} was in a garden full of cherry blossom. Mount Fuji stood far away in the distance. It was all snowy on top."
            ],
            there: [
                "Japan was beautiful. The cherry blossom trees were covered in soft pink flowers. A tall red pagoda stood by the river. Far away, a snowy mountain watched over everything. The mountain was called Mount Fuji.",
                "In Japan, the bullet trains whooshed by, as fast as arrows. The gardens were neat and peaceful. Big orange and white fish swam slowly round the ponds."
            ],
            wander: [
                "{Name} rode on the bullet train. Whoosh! It went so fast that the fields went by in a green blur.",
                "{Name} sat under the cherry blossom, and pink petals floated down like soft, gentle snow.",
                "{Name} fed the big orange fish in the koi pond, and they opened their mouths, pop, pop, pop."
            ],
            hello: "As {he} explored, {he} learned some new words. \"Konnichiwa!\" said a boy, with a little bow. \"Konnichiwa!\" said {Name}, bowing too. That's Japanese for hello. And when the boy shared his rice crackers, {tAllSaid} \"Arigatō!\", which means thank you.",
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the tea house",
            highShort: "the top of the cherry tree"
        },
        usa: {
            label: "The USA",
            emoji: "🇺🇸",
            place: "America",
            Place: "America",
            inPlace: "in America",
            trainStop: "at the little station in America",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the wide river",
            helper: "Grandpa Bison, big and shaggy and very kind",
            helperShort: "Grandpa Bison",
            seed: [
                "Nearby lived {helper}. {HShe} was standing by the big yellow taxi. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "he",
            spots: ["the Statue of Liberty", "a big yellow taxi", "a diner with shiny red seats"],
            snug: "a cosy booth in the diner, with squashy red seats",
            sound: "Somewhere, a big yellow school bus gave a friendly honk.",
            storm: "Thunder rumbled over the tall buildings, and rain came pouring down. And the yellow taxis splashed through the puddles.",
            high: "the top of the tallest skyscraper",
            groundIn: "into the soft earth in the park",
            bridge: "the great big Brooklyn Bridge",
            arrive: [
                "{Name} arrived in America, in the big city of New York. The buildings were so tall they touched the clouds.",
                "One evening, {Name} found {him}self in America. {Name} stood at the edge of the Grand Canyon. The sun went down, red and gold."
            ],
            there: [
                "America was enormous! In New York, the buildings were so tall they touched the clouds. The yellow taxis honked. The Statue of Liberty held her torch up high.",
                "In America, there was so much to see. There were tall cities and wide deserts. There was a canyon, so deep and grand. It took your breath away. Big shaggy bison grazed on the plains."
            ],
            wander: [
                "{Name} had pancakes in a diner, a tall stack, with a big blob of butter and sticky syrup.",
                "{Name} looked out over the Grand Canyon, so deep and wide. And {he} shouted \"Hello!\", and the canyon shouted \"Hello!\" back.",
                "{Name} rode in a yellow taxi through the busy city, past buildings that went up, up, up."
            ],
            hello: "When {tThey} arrived, everyone was so friendly! \"Howdy!\" said a lady in a big hat, waving. \"Howdy!\" said {Name}, giggling, because it was a fun way to say hello. \"Have a nice day!\" the lady called.",
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the diner",
            highShort: "the top of the skyscraper"
        },
        moon: {
            label: "Moon",
            emoji: "🌙",
            place: "the Moon",
            Place: "The Moon",
            helper: "Luna the moon-rabbit",
            helperShort: "Luna",
            seed: [
                "Nearby lived {helper}. {HShe} was hopping between the silver craters. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a silver crater", "a sparkly moon-rock", "a little dusty hill"],
            snug: "a little crater shaped like a smile",
            sound: "The stars hummed softly overhead.",
            storm: "A shower of tiny shooting stars began to fizz and whizz across the sky.",
            high: "the top of the highest moon-hill",
            groundIn: "into the silver moon-dust",
            arrive: [
                "That night, {Name} climbed into a little silver rocket. Three, two, one... whoosh! Up, up, up it went. It went past the clouds and the twinkling stars. It landed softly on the Moon, with a gentle bump.",
                "A moonbeam came down from the sky, as smooth as a slide. {Name} floated all the way up it, to the Moon. Everything there was silver and quiet. When {Name} jumped, {he} floated, light as a feather."
            ],
            wander: [
                "{Name} bounced across the Moon in great big floaty jumps. Boing... boing... boing. {He} gave the faraway Earth a little wave.",
                "{Name} found a crater full of glittering moon-pebbles. {He}{each} picked up a smooth one and put it in {his} {pocket}, to remember the Moon by.",
                "The stars were so close that {Name} could hear them humming. Each star had its own tune, and together they made the softest music in the whole sky."
            ],
            bridge: "a silver bridge over a deep crater",
            inPlace: "on the Moon",
            trainStop: "at the Moon station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            there: [
                "The Moon was silver and quiet. When {Name} jumped, {he} floated, as light as a feather, and landed with a soft puff of moon-dust.",
                "Everything on the Moon was silver and still. Far away, the Earth hung in the sky. It hung like a beautiful blue and green marble."
            ],
            heavy: "a great big moon rock",
            sticks: "long silver moon-sticks",
            leafy: "shiny silver sheets",
            snugPrep: "in",
            snugShort: "the crater",
            highShort: "the top of the moon-hill"
        },
        space: {
            label: "Space",
            emoji: "🪐",
            place: "space",
            Place: "Space",
            inPlace: "on a tiny planet, far out in space",
            trainStop: "at the little space station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            helper: "Nova the friendly alien",
            helperShort: "Nova",
            seed: [
                "Nearby lived {helper}. {HShe} was floating among the shining space dust. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a ring of shining space dust", "a twinkly comet tail", "a bumpy purple space rock"],
            snug: "a cosy little moon shaped like a cushion",
            sound: "The stars hummed a soft, sparkly tune.",
            storm: "A storm of glittering space dust swirled past, fizz, crackle, pop.",
            high: "the top of a tall space tower",
            groundIn: "into the soft purple soil of the tiny planet",
            bridge: "a bridge made of starlight between two little planets",
            arrive: [
                "That night, {Name} floated up, up, up. {Name} floated past the clouds and the Moon. {Name} floated all the way out into space. {Name} landed softly on a tiny purple planet.",
                "A shooting star swooped down, and gave {Name} a ride. Whoosh, they went out into space. The star set {him} down gently, on a tiny planet."
            ],
            there: [
                "The tiny planet was soft and purple. All around it, the stars twinkled. They twinkled so close, they almost seemed to whisper.",
                "Out in space, everything floated gently. Planets drifted by, some with rings, some with spots, and one that was striped like a sweet."
            ],
            wander: [
                "{Name} bounced from one tiny planet to the next, boing, boing, boing, as if they were stepping stones.",
                "A comet whizzed past, with a long, sparkly tail. {Name} waved, and the comet waved its tail back.",
                "{Name} floated on {his} back, and watched the planets drifting by. There was a red one, and a blue one. There was one with shiny rings."
            ],
            heavy: "a great big space rock",
            sticks: "long silver space-poles",
            leafy: "soft, fluffy star-blankets",
            snugPrep: "on",
            snugShort: "the little moon",
            highShort: "the top of the tower"
        },
        planet: {
            label: "Planet Wobble",
            emoji: "🟣",
            place: "Planet Wobble",
            Place: "Planet Wobble",
            inPlace: "on Planet Wobble",
            trainStop: "at the station on Planet Wobble",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the bubbling pink pond",
            helper: "Blip, a friendly Wobbler with one big eye and a jelly-wobbly body",
            helperShort: "Blip",
            seed: [
                "Nearby lived {helper}. {HShe} was wobbling by the bubbling pink pond. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["the giant purple jelly-tree", "the bubbling pink pond", "the crater full of glowing pebbles"],
            snug: "a cosy bubble-house, as soft as a marshmallow",
            sound: "Somewhere, a sleepy Wobbler hummed a wobbly tune.",
            storm: "A storm of tiny shooting stars began to fizz across the sky: whizz, pop, crackle!",
            high: "the top of the tallest jelly-tree",
            groundIn: "into the soft, bouncy purple ground",
            bridge: "a wobbly bridge made of jelly",
            arrive: [
                "One evening, a little round spaceship landed in the garden. A friendly voice said, \"All aboard for Planet Wobble!\" {Name} climbed in, and whoosh! Off they went, up past the clouds and out among the stars.",
                "{Name} was looking through {his} telescope when {he} saw it: a little purple planet, winking at {him}. And the next thing {he} knew, {he} was standing on it!"
            ],
            there: [
                "Planet Wobble was purple and bouncy, with two moons in the sky, one pink and one blue. When you walked, the ground went boing, boing, under your feet.",
                "On Planet Wobble, the trees were made of jelly. The pond bubbled like lemonade. The friendly Wobblers bounced about everywhere. They waved their wiggly antennae."
            ],
            wander: [
                "{Name} bounced on the purple ground, boing, boing, and giggled at every wobble.",
                "A little Wobbler taught {Name} the Wobble Dance: wiggle, wobble, bounce, and spin!",
                "{Name} found a glowing pebble that changed colour when you held it: green, then gold, then sparkly blue."
            ],
            heavy: "a great big wobbly jelly boulder",
            sticks: "long wobbly jelly-sticks",
            leafy: "big floppy jelly-leaves",
            snugPrep: "in",
            snugShort: "the bubble-house",
            highShort: "the top of the jelly-tree"
        },
        faraway: {
            label: "A Faraway Land",
            emoji: "🔮",
            make() {
        const FA = KIT_LITTLE.faraway, r = a => a[Math.floor(Math.random() * a.length)], sc = FA.scenes.slice().sort(() => Math.random() - .5).slice(0, 3);
        const name = 'the Land of ' + r(FA.names), Name = 'The Land of ' + name.slice(12), cr = r(FA.creatures), wet = sc.find(s => s.water);
        return Object.assign({ place: name, Place: Name, inPlace: 'in ' + name, trainStop: 'at the little station in ' + name, water: wet ? wet.water : 'the giggling stream',   // V4.86: even an invented land's train arrives at its station
            spots: sc.map(s => s.spot), high: sc[0].high, snug: sc[1].snug, snugShort: sc[1].snugShort, groundIn: 'into the soft, sparkly ground', bridge: 'a little bridge over the giggling stream',
            sound: 'Somewhere, a sleepy creature hummed a tune nobody had ever heard before.', storm: 'The sky turned a strange shade of green, and big, soft raindrops came floating down, as slowly as feathers.',
            arrive: [`One evening, {Name} found a door at the bottom of the garden that had never been there before. On it, in curly golden letters, it said: ${Name}. {He} opened it, and stepped through.`,
                     `{Name} closed {his} eyes and made a wish, and when {he} opened them again, {he} was somewhere new: ${name}, a land nobody had ever visited before.`],
            there: [`${Name} was like nowhere else in the world. ${/^an? /.test(sc[0].f) ? 'There was' : 'There were'} ${sc[0].f}. ${/^an? /.test(sc[1].f) ? 'There was' : 'There were'} ${sc[1].f}. And everywhere you looked, there were ${cr}.`,  // V4.152: class 9 - each wonder its own sentence
                    `In ${name}, nothing was quite the way you'd expect. ${/^an? /.test(sc[2].f) ? 'There was' : 'There were'} ${sc[2].f}. ${/^an? /.test(sc[0].f) ? 'There was' : 'There were'} ${sc[0].f}. And ${cr} came out to say hello.`],
            wander: sc.map(s => s.w) }, r(FA.helpers));
    },
            heavy: "a great big boulder"
        },
        dino: {
            label: "Dinosaur Valley",
            emoji: "🦕",
            place: "Dinosaur Valley",
            Place: "Dinosaur Valley",
            inPlace: "in Dinosaur Valley",
            trainStop: "at the little station in Dinosaur Valley",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            water: "the warm, steamy lake",
            helper: "Grandma Diplodocus, the tallest and gentlest dinosaur of all",
            helperShort: "Grandma Diplodocus",
            seed: [
                "Nearby lived {helper}. {HShe} was among the giant ferns. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["the giant ferns", "the warm springs", "a big nest of speckled eggs"],
            snug: "a cosy cave behind the waterfall",
            sound: "Somewhere, a baby dinosaur gave a tiny, sleepy roar.",
            storm: "The sky rumbled, and warm, heavy rain came pouring down on the giant ferns, pitter-patter, louder and louder.",
            high: "the top of the tallest tree fern",
            groundIn: "into the warm, dark earth",
            bridge: "a log bridge over the steamy stream",
            arrive: [
                "One evening, {Name} found a strange, bumpy stone in the garden. {He} picked it up, and it was a dinosaur egg, still warm! It gave a little wobble, and whoosh! {Name} was in Dinosaur Valley.",
                "{Name} was looking at the dinosaur bones in the museum when one of them winked. And in a twinkling, {Name} was far, far back in time, in Dinosaur Valley."
            ],
            there: [
                "Dinosaur Valley was warm and green, full of giant ferns and steaming springs. Far away, a sleepy old volcano puffed little clouds, like a teapot. Dinosaurs were everywhere. There were big ones, and small ones. There were spiky ones and stripy ones.",
                "In Dinosaur Valley, the ferns were taller than houses. The ground went thump, thump, as the big dinosaurs walked by. Little dinosaurs played chase among the trees."
            ],
            wander: [
                "A friendly triceratops let {Name} ride on its back, bumpety-bump, through the giant ferns.",
                "{Name} counted the plates on a stegosaurus's back: one, two, three... all the way to seventeen!",
                "A baby dinosaur followed {Name} everywhere, copying everything {he} did, and giving tiny squeaky roars."
            ],
            heavy: "an enormous old dinosaur bone",
            snugPrep: "in",
            snugShort: "the cave",
            highShort: "the top of the tree fern"
        },
        toyshop: {
            label: "The Toyshop",
            emoji: "🧸",
            place: "the toyshop",
            Place: "The toyshop",
            inPlace: "in the toyshop",
            trainStop: "at the toyshop station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            helper: "Patch, a rag doll with button eyes and a kind, stitched smile",
            helperShort: "Patch",
            seed: [
                "Nearby lived {helper}. {HShe} was among the shelves of teddy bears. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["the dolls' house", "the toy train set", "the shelf of teddy bears"],
            snug: "the little bed in the dolls' house",
            sound: "Somewhere, a music box played a sleepy little tune.",
            storm: "Outside, the rain drummed on the shop window, and the wind rattled the door. But inside, it was warm and dry.",
            high: "the very top shelf",
            groundIn: "into a flowerpot on the windowsill",
            bridge: "the toy train's little wooden bridge",
            arrive: [
                "One evening, {Name} walked past the toyshop. The toyshop was just closing. The little bell on the door went ding-a-ling, all by itself. It rang as if to say, \"Come in!\"",
                "{Name} pressed {his} nose against the toyshop window, and saw something amazing: a toy soldier waved! And the door swung gently open."
            ],
            there: [
                "In the toyshop at night, the moonlight came in through the window. Every toy was waking up. The dolls were stretching. The toy soldiers were marching. The teddy bears were rubbing their eyes.",
                "The toyshop was full of wonderful things. There were spinning tops and kites. There were puppets and puzzles. A toy train went chuff, chuff, chuff. It went all round the shop, on its own little track."
            ],
            wander: [
                "{Name} rode on the toy train, all round the shop. Chuff, chuff, it went under the counter, and back again.",
                "The toy soldiers showed {Name} how to march, left, right, left, right. And the little drum went rat-a-tat.",
                "{Name} had a dolls' tea party, with tiny cups and tiny cakes. And everyone said please and thank you."
            ],
            heavy: "a great big wooden toy box",
            sticks: "building blocks",
            leafy: "soft dolls' blankets",
            snugPrep: "in",
            snugShort: "the dolls' house",
            highShort: "the top shelf"
        },
        museum: {   // V3.23: Muse. The Natural History and Science Museums in one, for Frankie and Flora's London visit
            label: "The Museum",
            emoji: "🏛️",
            place: "the museum",
            Place: "The museum",
            inPlace: "at the museum",
            trainStop: "at the museum station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            helper: "Walter the curator, who knew every room in the museum",
            helperShort: "Walter",
            seed: [
                "Nearby lived {helper}. {HShe} was walking through the quiet halls. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)   // V4.45: Walter is the museum's curator, its boss, not a watchman (Laurence's reader redesign of the museum Lost Teddy)
            hshe: "he",
            spots: ["the dinosaur hall", "the rocket gallery", "the room of old toys"],
            snug: "a cosy corner of the dinosaur hall, right under the great tail",
            sound: "Somewhere in the quiet halls, a great clock ticked, slow and grand.",
            storm: "Rain began to drum on the glass roof, far above the dinosaur's head.",
            high: "the top of the rocket",
            groundIn: "into a big plant pot by the entrance",
            bridge: "the high bridge across the dinosaur hall",
            arrive: [
                "On a wet and windy day, {Name} went to the museum. Inside, it was warm and dry. Every room was full of wonders.",
                "The museum! {Name} ran up the wide steps, past the carved stone animals. {Name} ran in through the tall doors. There, the dinosaur was waiting."
            ],
            there: [
                "The museum was full of wonders, room after room. There was a dinosaur as long as a bus. There was a whale as big as a house. There were rockets and trains. There were clocks that had ticked for two hundred years.",
                "At the museum, everything was enormous, or tiny, or very, very old. A great blue whale floated overhead. A rocket reached to the roof. A tiny clock was no bigger than a thimble."
            ],
            wander: [
                "{Name} stood under the great blue whale. {He} looked up, and up, and felt very small, and very safe.",   // V4.47: split for the 18-word rule of thumb
                "{Name} pressed a big brass button. And the old steam engine took a deep breath, and turned its great wheels, just once.",   // V4.47: split, same pass
                "The dinosaur skeleton grinned down at {Name} from high above. And {Name} grinned bravely back."   // V4.47: split, same pass
            ],
            heavy: "a great big meteorite",
            sticks: "long whale ribs",
            leafy: "soft cushions from the story corner",
            snugPrep: "in",
            snugShort: "the dinosaur hall",
            highShort: "the top of the rocket"
        },
        fairyland: {
            label: "Fairyland",
            emoji: "🍄",
            place: "Fairyland",
            Place: "Fairyland",
            inPlace: "in Fairyland",
            trainStop: "at the Fairyland station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            helper: "Buttercup the fairy, who lived in a toadstool house",
            helperShort: "Buttercup",
            seed: [
                "Nearby lived {helper}. {HShe} was dancing round the ring of toadstools. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            helperAlt: "the Fairy Queen, with her silver crown",
            helperAltShort: "the Fairy Queen",
            hsheAlt: "she",
            spots: ["a ring of toadstools", "a little chocolate stream", "a bush covered in sweets"],
            snug: "a cosy toadstool house",
            sound: "Tiny bells tinkled in the flowers.",
            storm: "It hardly ever rains in Fairyland. But just this once, the sky rumbled. The fairies hurried to shelter under the toadstools. Big raindrops began to fall.",
            high: "the top of the tallest foxglove",
            groundIn: "into the soft, sparkly earth",
            bridge: "a little bridge of woven grass over a babbling brook",
            arrive: [
                "One evening, {Name} found a ring of toadstools at the bottom of the garden. {He} stepped inside it, and with a twinkle and a whoosh, {he} was in Fairyland!",
                "{Name} followed a trail of golden sparkles. The trail led over the hill, and into Fairyland. There, the sun was warm. The hills were green. The flowers were taller than houses."
            ],
            there: [
                "Fairyland was all rolling green hills and warm, golden sunshine, because in Fairyland the sun stays out late. The streams were made of chocolate and lemonade, and they changed to whichever one you wanted. Every tree and bush grew sweets and chocolates. The best thing of all was this. You could eat as much as you liked. You would never, ever feel full.",
                "In Fairyland, the evening sun still shone warm and golden. It shone over the gentle green hills. It always does, in Fairyland. The bushes were covered in sweets, the trees grew chocolates, and all the animals could talk. \"Good evening!\" said a rabbit, hopping by. \"Lovely evening for an adventure.\""
            ],
            wander: [
                "{Name} knelt by a little stream. \"Chocolate, please,\" {he} whispered, and the water turned into warm, smooth chocolate. Then, \"Lemonade, please,\" and it fizzed and sparkled into lemonade instead.",
                "{Name} picked a toffee from a toffee bush, and a chocolate button from a chocolate tree. Yum!",
                "A wise old badger stopped for a chat. \"In Fairyland, all the animals can talk,\" he said with a wink. \"We just don't tell anyone else.\"",
                "{Name} watched the fairies dancing in a ring, and the fairies waved {him} in for one twirl."
            ],
            water: "a stream of fizzy lemonade",
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the toadstool house",
            highShort: "the top of the foxglove"
        },
        giantland: {
            label: "Giant Land",
            emoji: "🌻",
            place: "Giant Land",
            Place: "Giant Land",
            inPlace: "in Giant Land",
            trainStop: "at the Giant Land station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            helper: "Granny Giant, who was the gentlest giant of all",
            helperShort: "Granny Giant",
            seed: [
                "Nearby lived {helper}. {HShe} was sitting in {hhis} huge, cosy armchair by the fire. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a daisy as tall as a tree", "a giant's welly boot", "a pebble as big as a house"],
            snug: "a huge, cosy armchair by the fire",   // V4.81: "in his house" cut (the matrix sweep) - the snug is spoken by Rumble himself in the helpers' datum, and a man does not call his own house "his house" in his own speech; his seed has already placed the armchair in his house, so the phrase only repeated it from the narrator's chair (class 94 guards it)
            sound: "Far away, a giant snored, like soft, rumbly thunder.",
            storm: "A giant sneezed, AAAH-CHOO! and the wind roared through the giant grass.",
            high: "the top of a giant beanstalk",
            groundIn: "into the soft, deep earth",
            bridge: "a bridge made from a giant's walking stick, laid across a stream",
            arrive: [
                "One evening, {Name} climbed up and up a hill. And when {he} reached the top, everything suddenly became enormous. {He} had found Giant Land!",
                "{Name} followed some enormous footprints, each one as big as a paddling pool. They led all the way into Giant Land."
            ],
            there: [
                "Giant Land had great big rolling hills, and wide, flat plains that went on for ever. Everything was enormous. The daisies were as tall as trees. The grass was as high as a house. A ladybird the size of a car flew politely past.",
                "Giant Land was huge and gentle. It had enormous hills, and long, grassy plains. The giants' cows grazed on the plains. Each cow was as big as a barn. The giants walked very carefully, so as not to tread on anyone small."
            ],
            wander: [
                "{Name} found a giant strawberry, so big that everyone could have a bite. And there was still lots left over.",
                "A giant's cat strolled past, as big as a bus, and purred so loudly that the ground hummed.",
                "{Name} rolled all the way down a giant hill. {Name} rolled over and over, giggling. {Name} landed in a pile of giant dandelion fluff. The pile was at the bottom."
            ],
            heavy: "a giant's lost marble, as big as a car",
            sticks: "giant's lost pencils",
            leafy: "giant's spotty hankies",
            snugPrep: "in",
            snugShort: "the armchair",
            highShort: "the top of the beanstalk"
        },
        witchland: {
            label: "Witch Land",
            emoji: "🧹",
            place: "Witch Land",
            Place: "Witch Land",
            inPlace: "in Witch Land",
            trainStop: "at the Witch Land station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            helper: "Old Mother Moss, a kind old witch",
            helperShort: "Mother Moss",
            seed: [
                "Nearby lived {helper}. {HShe} was by the bubbling cauldron. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "she",
            spots: ["a bubbling cauldron", "a crooked chimney", "a pumpkin patch"],
            snug: "a cosy cottage with a crooked chimney and a crackling fire",
            sound: "Somewhere, a cauldron bubbled: blip, blop, blip.",
            storm: "The thunder crashed, the lightning flashed, and the rain came pouring down, even harder than usual.",
            high: "the top of the tallest, darkest mountain",
            groundIn: "into the soft earth of the pumpkin patch",
            bridge: "a crooked wooden bridge over a bubbling purple stream",
            arrive: [
                "One evening, {Name} followed a black cat with bright green eyes. {Name} followed it up a twisty mountain path. The path went through the rain and the rumbling thunder. It led all the way into Witch Land.",
                "{Name} found a broomstick leaning against the garden gate. {He} climbed on, and whoosh! It whisked {him} off to Witch Land."
            ],
            there: [
                "Witch Land was high up in the dark mountains, where the rain poured down and the thunder grumbled. Crooked cottages clung to the rocky slopes, and their windows glowed green and purple through the gloom.",
                "In Witch Land, it was nearly always dark and stormy. Rain lashed against the crooked chimneys. Lightning flickered over the mountain tops. The witches' cats stayed snug indoors, by the fire."
            ],
            wander: [
                "{Name} sheltered under a big, dripping mushroom while the rain drummed down: plip, plop, plip.",
                "{Name} peeped through a cosy, candle-lit window and watched a little witch practising her spells. Pop! A frog turned into a teapot. Pop! The teapot turned back into a frog, who looked very surprised.",
                "{Name} warmed {his} hands by a cauldron bubbling over a fire. It was full of hot chocolate, which was just the thing on a stormy night."
            ],
            endWeather: "Then, just for a little while, the rain stopped. The storm clouds rolled away. The stars peeped out, over the dark mountains of Witch Land.",
            water: "the bubbling purple stream",
            heavy: "a great big boulder",
            snugPrep: "in",
            snugShort: "the cottage",
            highShort: "the top of the mountain",
            endWeatherNeeds: "\\b(storm|stormy|rain|raining|rainy)\\b"
        },
        pudding: {
            label: "Pudding Land",
            emoji: "🍮",
            place: "Pudding Land",
            Place: "Pudding Land",
            inPlace: "in Pudding Land",
            trainStop: "at the Pudding Land station",   // V4.86: a train arrives at the place's station (Laurence's second Treasure Hunt pass: trains stop at stations)
            helper: "Mr Crumble the gingerbread man",
            helperShort: "Mr Crumble",
            seed: [
                "Nearby lived {helper}. {HShe} was wobbling down from the jelly hill. {HShe} knew {place} well, and {hshe} led the way."
            ],   // V4.44: P1 - a place-flavoured seed of this place's own (the polish study): the helper is met in her place, never promising help (class 38 stands)
            hshe: "he",
            spots: ["a wobbly jelly hill", "the warm custard river", "a heap of fluffy marshmallows"],
            snug: "a cosy cottage made of gingerbread",
            sound: "The jelly hills went wibble, wobble in the breeze.",
            storm: "Big fluffy clouds of whipped cream rolled in, and sprinkles began to fall like rain.",
            high: "the top of a giant ice-cream cone",
            groundIn: "into the soft chocolate-cake earth",
            bridge: "a bridge made of chocolate fingers over the custard river",
            arrive: [
                "{Name} found a secret door at the back of the kitchen cupboard. And {he} stepped through it into Pudding Land.",
                "{Name} followed a trail of sprinkles all the way into Pudding Land. It was the most delicious place in the world."
            ],
            there: [
                "Pudding Land was the most delicious place in the world. The hills were made of wobbly jelly, the river was warm custard, and the trees grew lollipops.",
                "In Pudding Land, the paths were made of biscuits, and the houses were gingerbread. The clouds were made of candyfloss."
            ],
            wander: [
                "{Name} bounced on a jelly hill, boing, wobble, boing, and it was more fun than a trampoline.",
                "{Name} had a little paddle in the warm custard river. It was lovely and smooth, and it smelled of vanilla.",
                "The lollipop trees jingled in the breeze. {Name} picked a strawberry one, just a small one. {Name} licked it all the way along the path."
            ],
            water: "the warm custard river",
            heavy: "an enormous chocolate boulder",
            sticks: "long crunchy breadsticks",
            leafy: "big flat wafers",
            snugPrep: "in",
            snugShort: "the gingerbread cottage",
            highShort: "the top of the ice-cream cone"
        }
    },
    mishearNames: {   // V4.104: a kindly deaf guide mishears a child's name (Laurence's toy game, 2026-12-10: Flora becomes Dora, Frankie becomes Hankie - his spelling, V4.105 - and Hankie is asked to tell Dora to speak more clearly). Every mishearing is near, funny and kind; a name with no good mishearing is simply not here, and the beat then rests on the other child, on the grown-up, or on a shouted hello - never a strained rhyme, never unkind. V4.105: the joke keeps running - from the meeting until the guide's goodbye he calls the children by these names every time he speaks to them, while the narration keeps their right names, so the listener holds both and enjoys knowing better
        frankie: "Hankie", flora: "Dora", poppy: "Puppy", sam: "Jam", evie: "Kiwi", noah: "Boa",
        abigail: "A big tail", adam: "Madam", alex: "All eggs", alfie: "Selfie", alice: "Palace",
        amelia: "Camellia", anna: "Banana", aria: "Area", ava: "Lava", bella: "Umbrella",
        ben: "Hen", beth: "Breath", betty: "Spaghetti", billy: "Lily", bonnie: "Bunny",
        callum: "Column", cameron: "Camera", charlie: "Barley", charlotte: "Shallot", chloe: "Snowy",
        clara: "Tiara", daniel: "Spaniel", dylan: "Chilling", edward: "Headboard", ella: "Umbrella",
        ellie: "Jelly", emily: "Family", emma: "Grandma", erin: "Herring", esme: "Excuse me",
        felix: "Sea legs", finley: "Finally", finn: "Chin", freddie: "Teddy", george: "Porridge",
        georgia: "Gorgeous", grace: "Place", hannah: "Banana", harriet: "Carrot", harry: "Berry",
        henry: "Pantry", holly: "Lolly", hugo: "Pogo", imogen: "Imagine", iris: "Pirate",
        isla: "Island", jack: "Quack", jake: "Cake", james: "Games", jayden: "Play den",
        joe: "Toe", jude: "Food", julia: "Jeweller", katie: "Cake tea", kayla: "Sailor",
        lara: "Llama", laura: "Flora", layla: "Sailor", leo: "Cleo", leon: "Lion",
        lily: "Chilly", logan: "Slogan", lola: "Cola", louie: "Chewy", louis: "Chewy",
        louisa: "Squeezer", lucy: "Juicy", luke: "Duke", luna: "Tuna", madeline: "Magazine",
        madeleine: "Magazine", maisie: "Daisy", margaret: "Marmalade", martha: "Arthur",
        mary: "Fairy", mason: "Bacon", matthew: "Achoo", maya: "Fire", melissa: "My sister",
        mia: "Deer", michael: "Bicycle", millie: "Lily", milo: "Pillow", molly: "Lolly",
        nathan: "Bacon", nicole: "Pickle", nina: "Cleaner", olivia: "Olive, yeah", oscar: "Hot car",
        owen: "Going", patrick: "Hat trick", penny: "Many", phoebe: "Freebie", rachel: "Bagel",
        reggie: "Veggie", reuben: "Ribbon", richard: "Orchard", robert: "Rabbit", rory: "Story",
        rosa: "Toaster", rose: "Toes", rosie: "Cosy", rowan: "Rowing", ryan: "Lion",
        sadie: "Lady", sally: "Alley", sarah: "Sahara", scarlett: "Carrot", simon: "Diamond",
        sophia: "Sofa", sofia: "Sofa", sophie: "Trophy", stanley: "Family", stella: "Umbrella",
        stephen: "Even", steven: "Even", summer: "Drummer", teddy: "Ready", theo: "Leo",
        thomas: "Pyjamas", tilly: "Lily", timothy: "Sympathy", toby: "Wobbly",
        tom: "Pom-pom", tommy: "Tummy", tyler: "Smiler", victoria: "A story, ah", violet: "Pilot",
        willow: "Pillow", zack: "Quack", zach: "Quack", zara: "Tiara", zoe: "Snowy",
        papa: "Paper", mummy: "Tummy", daddy: "Paddy", mum: "Plum", dad: "Lad",
        grandad: "Grand hat", grandpa: "Grandma", granny: "Cranny", nanna: "Banana"
    },
    lifeStock: {   // V4.127: LIFE STOCK (Laurence's direction, 2026-12-12, all true) - small dangers on the way, lost things travelling into the future, Friday-swimming ears, and the Magic Diary. Drawn occasionally, never every telling; fitted honestly to place, transport and cast, or the beat rests. The grown-up along earns the looking-after: catching, plastering, mending, lifting out of the way, getting between the children and the danger. Nothing here steals the guide's tour or the child's solve: dangers live on the way, lost things live at the rushed leaving. {A} and {B} are the first and second child, fitted by the engine with their pronouns; every other token is the story's own.
        dangers: [
            { key: 'snake', places: ['forest', 'jungle', 'park', 'garden', 'farm', 'river', 'mountain', 'faraway', 'dino', 'kenya', 'australia', 'france', 'japan', 'usa'], text: "The path went through dry leaves. Something in the leaves went hiss. {papa} stopped at once. {PapaHe} put {papaHis} arms out. \"Stop,\" {papaHe} said, very quietly. In the leaves, a snake lifted its head. It hissed once. {papa} stepped between {Name} and the snake. \"We shall go the long way round,\" {papaHe} said. They walked quickly past, on the other side. The snake slid away into the leaves. It had not bitten anybody. It had only said hiss." },
            { key: 'ditch', places: ['park', 'forest', 'river', 'farm', 'mountain', 'garden', 'jungle', 'france', 'kenya'], text: "The path ran beside a ditch. {A} stepped back to look at a bird. {Ahe} slipped on the wet grass. Down {Ahe} went, into the ditch. {papa} caught {Ahis} hand. {PapaHe} pulled {A} out again, muddy and surprised. \"Are you hurt?\" {papaHe} asked. {A} shook {Ahis} head. Only {Ahis} boots were muddy. {papa} wiped the mud off with a hanky. \"Mind the edge,\" {papaHe} said. And on they went." },
            { key: 'puddle', places: ['park', 'forest', 'farm', 'river', 'garden', 'zoo', 'mountain'], noSnow: true, text: "A big puddle lay right across the path. {A} tried to jump it. {Ahe} landed in the middle, splash! {papa} lifted {A} out by both hands. Water ran out of {Ahis} boots. \"That puddle was deeper than it looked,\" said {papa}. {A} laughed, with wet socks. {papa} had dry socks in {papaHis} bag. Of course {papaHe} did. They walked round the next puddle." },
            { key: 'dog', places: ['park', 'beach', 'farm', 'forest', 'river', 'garden', 'mountain'], text: "A big dog came running down the path. It barked and barked. {papa} stepped in front of {Name}. \"Stand still,\" {papaHe} said. The dog stopped. It wagged its tail, hard. It had only wanted to say hello. {papa} let it sniff {papaHis} hand first. Then {A} stroked its ears. Off it trotted, very pleased with itself." },
            { key: 'cows', places: ['farm', 'park', 'forest', 'river', 'mountain', 'kenya'], text: "Some cows stood in the field by the path. Then they all came running. Their hooves went thump, thump, thump. {papa} stood between {Name} and the fence. \"They only want to look,\" {papaHe} said. The cows stopped at the fence. They stared with big, kind eyes. {A} waved. One cow mooed, very loudly. Everybody jumped. Then everybody laughed." },
            { key: 'car', places: ['park', 'forest', 'river', 'beach', 'farm', 'zoo', 'mountain'], text: "A car came round the bend. It was going too fast. It passed too close, whoosh! {papa} pulled {Name} right into the hedge. Leaves tickled {A}'s ears. \"Cars should slow down for people,\" said {papa}. {A}'s heart went thump, thump. {papa} held {Ahis} hand until the lane was quiet again. Then they went on, on the grassy side." },
            { key: 'brakes', places: ['park', 'forest', 'river', 'beach', 'farm', 'zoo', 'mountain', 'castle', 'palace', 'museum', 'toyshop', 'desert'], bikeOnly: true, text: "The path went down a little hill. {A} squeezed {Ahis} brakes. The bike did not slow down much. \"{papa}!\" called {A}. {papa} stopped and stepped off. {PapaHe} caught {A}'s handlebar as {Ahe} rolled past. The bike stopped, wobbling. \"Rubbish brakes,\" said {papa}. {PapaHe} took out a little spanner. {PapaHe} mended the brakes by the hedge. {A} squeezed them. This time, the bike stopped at once." },
            { key: 'tree', places: ['forest', 'park', 'garden', 'farm', 'jungle', 'mountain'], text: "{A} climbed onto a low branch. {Ahe} sat there, swinging {Ahis} legs. Then {Ahis} boot slipped. \"{papa}!\" called {A}. {papa} was already underneath. {PapaHe} caught {A} in both arms. \"Got you,\" {papaHe} said. {A}'s heart went thump, thump. {papa} set {Ahim} down, safe on the grass. \"Low branches only,\" said {papa}. \"And I stand underneath.\"" },
            { key: 'cutknee', places: ['park', 'forest', 'river', 'farm', 'beach', 'garden', 'mountain', 'zoo', 'jungle', 'desert', 'faraway', 'dino', 'kenya', 'australia', 'france', 'japan', 'usa'], cutKnee: true }
        ],
        cutKnee: {   // a small cut, easily fixed, retold with pride; antiseptic cream, then a plaster; plaster envy; the shop errand buys TWO boxes, not one (Laurence, 2026-12-12)
            fall: "{A} tripped on a stone. Down {Ahe} went, bump. {Ahis} knee had a small cut. It stung. {papa} sat {Ahim} down on a rock.",
            shop: "{papa} opened {papaHis} little tin. There were no plasters left. \"To the shop,\" {papaHe} said. The little shop was just up the lane. {papa} bought two boxes of plasters, not one. \"One for my bag,\" {papaHe} said. \"And one for home.\"",
            mend: "{papa} cleaned the cut, very gently. Then {papaHe} put on antiseptic cream. Then {papaHe} put on a plaster. \"There,\" {papaHe} said. \"All mended.\" {A} bent {Ahis} knee, to try it. It worked.",
            envy: "{B} looked at the plaster. \"I want one too,\" {Bhe} said. \"But you have not got a cut,\" said {papa}. {B} held out {Bhis} knee anyway. {papa} put a plaster on it too. Now both knees had plasters.",
            pride: "{A} told the whole story again at once. \"I fell down. It stung. Look at my plaster!\" And on they went, very proud."
        },
        lost: [   // things lost are not lost: they are travelling into the future (Laurence's saying, 2026-12-12). Discovered at the rushed leaving, found somewhere silly. Where Papa is along, the thing is named an Easy - easy come, easy go, never said, always meant. A cause may stand beside the return - Papa's finger click, or a baddy's spell practised far away - never stated as the cause; the listener holds it.
            { key: 'keys', text: "And now it was time to leave. {papa} patted {papaHis} pockets. \"Keys,\" {papaHe} said. \"Where are my keys?\" They looked on the kitchen table. No keys. They looked under the coats. No keys. They looked on the table again. Still no keys. \"We shall be late,\" said {A}. \"Keys do that,\" said {papa}. \"They are not lost. They are travelling into the future.\" {pointer} pointed at the table. \"{papa}!\" {pointerHe} said. There were the keys. They were on the table, where everybody had looked twice. \"See?\" said {papa}. \"Back from the future.\"{cause}{easy} And off they went." },
            { key: 'wallet', text: "And now it was time to leave. {papa} patted {papaHis} pockets. \"My {walletWord},\" {papaHe} said. \"Where is my {walletWord}?\" They looked by the door. No {walletWord}. They looked on the stairs. No {walletWord}. \"Did you leave it behind,\" asked {A}, \"or have you forgotten it?\" \"Both,\" said {papa}. They retraced their steps to the kitchen. {pointer} opened the fruit bowl. There was the {walletWord}, under an apple.{cause} \"It has been travelling,\" said {papa}. \"Into the future and back.\"{easy} And off they went." },
            { key: 'toy', twoKids: true, text: "And now it was time to leave. But {A} and {B} both wanted the little red bus. \"Mine!\" said {A}. \"I had it first!\" said {B}. Then the bus was gone. Nobody had seen it go. They looked under the sofa. No bus. They looked behind the cushions. No bus. \"It is travelling into the future,\" said {papa}. Coats on. Shoes on. {B} looked out of the window at a bird. {A} forgot all about the bus. Then {A} sat down to do up {Ahis} shoes. The little red bus was on the bottom stair. It had come back, all by itself.{cause}{easy} And off they went." },
            { key: 'map', text: "And now it was time to leave. {papa} patted {papaHis} pockets. \"The map,\" {papaHe} said. \"I had the map just now.\" They looked in the hall. No map. They looked in the kitchen. No map. \"Have we left it behind,\" asked {A}, \"or forgotten it?\" \"We shall retrace our steps,\" said {papa}. They retraced their steps to the hall. {pointer} pointed at {papa}'s hat. The map was tucked inside it.{cause} \"Travelling,\" said {papa}. \"Into the future, and back under my hat.\"{easy} And off they went." },
            { key: 'shoe', text: "And now it was time to leave. {A} had one shoe on. The other shoe was gone. \"We shall be late,\" said {papa}. They looked under the bed. No shoe. They looked in the bathroom. No shoe. They retraced their steps, room by room. {pointer} opened the toy box. There was the shoe. The teddy was wearing it.{cause} \"It has been travelling,\" said {papa}. \"Into the future and back.\"{easy} Shoe on. And off they went." },
            { key: 'wand', wandOnly: true, text: "And now it was time to leave. {papa} patted {papaHis} pocket. Then {papaHe} patted the other pocket. \"My wand,\" {papaHe} said. \"I have mislaid my wand.\" They looked in the kitchen. No wand. They looked by the door. No wand. {A} opened the umbrella stand. There was the wand, among the umbrellas. It gave a tiny sparkle. \"There you are,\" said {papa}. \"You have been travelling.\" {PapaHe} tucked it into {papaHis} pocket. And off they went." },
            { key: 'bike', bikeOnly: true, rare: true, text: "And now it was time to leave. {papa}'s bike was not by the gate. \"Where is my bike?\" said {papa}. They looked round the side of the house. No bike. They looked behind the hedge. No bike. {pointer} pointed at the shed. There was the bike, in the shed. {papa} had put it there {papaHimself}.{cause} \"It has been travelling,\" said {papa}. \"Into the future and back into the shed.\"{easy} And off they went." },
            { key: 'car', carOnly: true, rare: true, text: "And now it was time to leave. The car was not outside the house. \"Where is the car?\" said {papa}. They looked up the lane. No car. They looked down the lane. No car. {pointer} pointed round the corner. There was the car, round the corner. {papa} had parked it there {papaHimself}.{cause} \"It has been travelling,\" said {papa}. \"Into the future and back round the corner.\"{easy} And off they went." }
        ],
        rhymeFamilies: {   // V4.127: rhyme families built as stock, like the mishearing names (Laurence, 2026-12-12) - the Friday-swimming ears shout them between floors, the real word shouted back, panto fashion, until the ear pops. The keys family is Laurence's own: fleas, knees, breeze.
            keys: ['keys', 'fleas', 'knees', 'breeze', 'trees', 'cheese'],
            coat: ['coat', 'boat', 'goat'],
            shoes: ['shoes', 'news'],
            hat: ['hat', 'cat', 'mat'],
            bag: ['bag', 'flag']
        },
        swim: [   // the girls swim on Fridays; water in the ears; a bit deaf next day (Laurence, 2026-12-12, all true)
            { key: 'keys', text: "{A} and {B} swam every Friday. Yesterday had been Friday. {B} still had water in {Bhis} ears. {Bhe} was a bit deaf today. {papa} was downstairs in the kitchen. {A} and {B} were upstairs, getting ready. \"{kidsWord}, get your coats,\" called {papa}. \"There is quite a breeze.\" \"I can't,\" called {B}. \"I am still looking for the keys!\" \"Coats!\" shouted {A}. \"{PapaHe} said coats!\" \"Goats?\" called {B}. \"Where are the goats?\" \"Who has found the fleas?\" called {papa}. \"Nobody has found any fleas!\" shouted {A}. \"Fleas?\" called {B}. \"I have not got fleas!\" {B} shook {Bhis} head. Pop! The water came out of {Bhis} ear. \"Coats,\" said {B}. \"I can hear coats now.\" Everybody laughed. Coats on. Shoes on. And off they went." },
            { key: 'coat', text: "{A} and {B} swam every Friday. Yesterday had been Friday. {B} still had water in {Bhis} ears. {Bhe} was a bit deaf today. {papa} was downstairs in the kitchen. {A} and {B} were upstairs, getting ready. \"Put your coat on, {B},\" called {papa}. \"Boat?\" called {B}. \"I have not got a boat!\" \"Coat!\" shouted {A}. \"COAT!\" \"Goat?\" called {B}. \"Where is the goat?\" \"Who said goat?\" called {papa}. {B} shook {Bhis} head. Pop! The water came out of {Bhis} ear. \"Coat,\" said {B}. \"I can hear coat now.\" Everybody laughed. Coats on. Shoes on. And off they went." },
            { key: 'shoes', text: "{A} and {B} swam every Friday. Yesterday had been Friday. {B} still had water in {Bhis} ears. {Bhe} was a bit deaf today. {papa} was downstairs in the kitchen. {A} and {B} were upstairs, getting ready. \"Shoes on, please,\" called {papa}. \"News?\" called {B}. \"What news?\" \"SHOES!\" shouted {A}. \"Whose?\" called {B}. \"Whose shoes?\" \"Your shoes!\" shouted {A}. {B} shook {Bhis} head. Pop! The water came out of {Bhis} ear. \"Shoes,\" said {B}. \"I can hear shoes now.\" Everybody laughed. Shoes on. Coats on. And off they went." },
            { key: 'hat', text: "{A} and {B} swam every Friday. Yesterday had been Friday. {B} still had water in {Bhis} ears. {Bhe} was a bit deaf today. {papa} was downstairs in the kitchen. {A} and {B} were upstairs, getting ready. \"Do not forget your hat, {B},\" called {papa}. \"Cat?\" called {B}. \"We have not got a cat!\" \"Hat!\" shouted {A}. \"HAT!\" \"That cat?\" called {B}. \"Which cat?\" \"There is no cat!\" shouted {A}. {B} shook {Bhis} head. Pop! The water came out of {Bhis} ear. \"Hat,\" said {B}. \"I can hear hat now.\" Everybody laughed. Hat on. Coats on. And off they went." }
        ],
        worries128: [   // V4.128: CHILDREN'S WORRIES (Laurence's direction, 2026-12-12) - shown at their cause, handled kindly, ages 4-5. Drawn occasionally, one at most, fitted to cast, place and transport or resting; never in the guide's tour or the child's solve. The grown-up along handles each one without fuss or shame.
            { key: 'toilet', seat: 'way', transports: ['bike', 'none'], places: ['park', 'forest', 'river', 'beach', 'farm', 'garden', 'zoo', 'mountain', 'jungle', 'castle', 'france', 'kenya', 'australia', 'japan', 'usa', 'faraway', 'dino'], text: "{A} stopped. \"{papa},\" {Ahe} said, very quietly. \"I need a wee.\" {Ahe} looked at the ground. {papa} did not make a fuss. \"Then we shall stop,\" {papaHe} said. \"Everybody needs a wee sometimes.\" {PapaHe} found a big tree, away from the path. {A} went behind the tree. {B} waited with {papa}, looking at the sky. Soon {A} came back, smiling. \"Better?\" asked {papa}. \"Much better,\" said {A}. And on they went.", soloText: "{A} stopped. \"{papa},\" {Ahe} said, very quietly. \"I need a wee.\" {Ahe} looked at the ground. {papa} did not make a fuss. \"Then we shall stop,\" {papaHe} said. \"Everybody needs a wee sometimes.\" {PapaHe} found a big tree, away from the path. {A} went behind the tree. {papa} waited, looking at the sky. Soon {A} came back, smiling. \"Better?\" asked {papa}. \"Much better,\" said {A}. And on they went." },
            { key: 'toilet-train', seat: 'way', transports: ['train'], text: "The train went clickety-clack. {A} wriggled in {Ahis} seat. \"{papa},\" {Ahe} whispered. \"I need a wee.\" {Ahe} looked at the floor. {papa} did not make a fuss. \"Then we shall find the toilet,\" {papaHe} said. They walked along the train, hand in hand. The toilet was at the end. {papa} waited outside the door. Soon {A} came out, smiling. \"Better?\" asked {papa}. \"Much better,\" said {A}. Back they went to their seats." },
            { key: 'toilet-car', seat: 'way', transports: ['car'], text: "The car went along the lane. {A} wriggled in {Ahis} seat. \"{papa},\" {Ahe} whispered. \"I need a wee.\" {Ahe} looked at the floor. {papa} did not make a fuss. \"Then we shall stop,\" {papaHe} said. {PapaHe} stopped the car in a quiet layby. {A} went behind a big hedge. {papa} waited by the car. Soon {A} came back, smiling. \"Better?\" asked {papa}. \"Much better,\" said {A}. And off they went again." },
            { key: 'boasted', seat: 'leaving', text: "At the gate, {papa} met a neighbour. \"{A} can read whole books now,\" {papaHe} said. \"And {Ahe} never gets a word wrong.\" {A}'s ears went hot. {Ahe} pulled at {papaHis} sleeve. {papa} looked down. {PapaHe} saw {A}'s red face. \"Sorry,\" {papaHe} said at once. \"I was showing off. That was not fair.\" The neighbour smiled kindly. \"Reading is a fine thing,\" she said. {A} nodded, and {Ahis} ears cooled down." },
            { key: 'food', seat: 'leaving', notPlaces: ['garden'], text: "{papa} had made egg sandwiches for later. {A} looked at {Ahis} sandwich. {Ahe} pulled a face. \"I hate egg,\" {Ahe} said. {Ahe} said it very quietly. {papa} did not say, \"Eat it up.\" \"You do not have to like everything,\" {papaHe} said. {PapaHe} swapped the sandwiches round. {A} had the cheese one. {papa} ate the egg one {papaHimself}. \"Better?\" asked {papa}. \"Much better,\" said {A}, with {Ahis} mouth full." },
            { key: 'bestfriend', seat: 'leaving', payoff: true, notProblems: ['duckling', 'alien', 'treasure', 'lullaby', 'trick', 'den'], text: "{papa} had noticed that {A} had been a bit quiet in the last few days. As they were leaving, {Ahe} stopped at the gate. \"{papa},\" {Ahe} said. \"I wish I had a best friend.\" {papa} smiled. \"You do lots of stuff,\" {papaHe} said. \"Swimming club. Cubs. Holidays. Going to the park. You meet people doing things you like. One day, you will find a best friend.\" {A} thought about that. \"One day,\" {Ahe} said.", payoffText: "After the dance, breathless, they all sat in the sand for a rest. {sam} came close beside {A}. \"Will you be my friend?\" {sam} asked. {A} smiled all the way to {Ahis} ears. \"Yes,\" {Ahe} said. \"And will you be mine?\" \"I will,\" said {sam}. They had chosen each other." }
        ],
        parents128: [   // V4.128: PARENTS ARE PEOPLE (Laurence's standing principle, 2026-12-12) - not infallible, limited time, money and patience; they make mistakes and mend them; sacrifice is shown small, never announced; plans do not always work out and the day still ends kindly. Drawn occasionally, one at most, fitted honestly or resting.
            { key: 'mistake-bike', seat: 'way', transports: ['bike'], text: "{papa} rode in front, leading the way. Then {papaHe} stopped. {PapaHe} looked left. {PapaHe} looked right. \"Oh,\" {papaHe} said. \"I have taken us the wrong way.\" {A} stared. \"You?\" {Ahe} said. \"Me,\" said {papa}. \"Sorry. Grown-ups get lost too.\" They turned the bikes round together. {B} spotted the right path first. \"There!\" {Bhe} shouted. \"Well spotted,\" said {papa}. And off they pedalled, the right way.", soloText: "{papa} rode in front, leading the way. Then {papaHe} stopped. {PapaHe} looked left. {PapaHe} looked right. \"Oh,\" {papaHe} said. \"I have taken us the wrong way.\" {A} stared. \"You?\" {Ahe} said. \"Me,\" said {papa}. \"Sorry. Grown-ups get lost too.\" They turned the bikes round together. {A} spotted the right path first. \"There!\" {Ahe} shouted. \"Well spotted,\" said {papa}. And off they pedalled, the right way." },
            { key: 'mistake-foot', seat: 'way', transports: ['none'], places: ['park', 'forest', 'river', 'beach', 'farm', 'zoo', 'mountain', 'jungle', 'castle', 'palace', 'museum', 'toyshop', 'france', 'kenya', 'australia', 'japan', 'usa', 'faraway', 'dino', 'fairyland', 'witchland', 'pudding', 'giantland'], text: "{papa} led the way along the path. Then {papaHe} stopped. {PapaHe} looked left. {PapaHe} looked right. \"Oh,\" {papaHe} said. \"I have taken us the wrong way.\" {A} stared. \"You?\" {Ahe} said. \"Me,\" said {papa}. \"Sorry. Grown-ups get lost too.\" They turned round together. {B} spotted the right path first. \"There!\" {Bhe} shouted. \"Well spotted,\" said {papa}. And on they went, the right way.", soloText: "{papa} led the way along the path. Then {papaHe} stopped. {PapaHe} looked left. {PapaHe} looked right. \"Oh,\" {papaHe} said. \"I have taken us the wrong way.\" {A} stared. \"You?\" {Ahe} said. \"Me,\" said {papa}. \"Sorry. Grown-ups get lost too.\" They turned round together. {A} spotted the right path first. \"There!\" {Ahe} shouted. \"Well spotted,\" said {papa}. And on they went, the right way." },
            { key: 'sacrifice', seat: 'leaving', twoKids: true, text: "There was one biscuit left in the tin. {papa} broke it into two halves. {PapaHe} gave one half to {A}. {PapaHe} gave one half to {B}. \"What about you?\" asked {A}. \"I had a big breakfast,\" said {papa}. {PapaHe} ate the crumbs from the tin. They were very small crumbs. {A} broke {Ahis} half in two. {Ahe} gave a piece back to {papa}. \"Now we all have some,\" {Ahe} said." },
            { key: 'sacrifice-solo', seat: 'leaving', soloOnly: true, text: "There was one biscuit left in the tin. {papa} gave it to {A}. \"What about you?\" asked {A}. \"I had a big breakfast,\" said {papa}. {PapaHe} ate the crumbs from the tin. They were very small crumbs. {A} broke the biscuit in two. {Ahe} gave half back to {papa}. \"Now we both have some,\" {Ahe} said." },
            { key: 'planfail', seat: 'way', transports: ['bike', 'none'], places: ['park', 'beach', 'farm', 'zoo', 'river', 'forest', 'mountain'], text: "{papa} had put a flask in {papaHis} bag before they set off, just in case. {papa} had planned a stop at the little cafe. {PapaHe} had promised hot chocolate. But the cafe was shut. A sign said, \"Closed today.\" {A}'s face fell. \"Oh,\" {Ahe} said. {papa} looked at the shut door. Then {papaHe} looked at the bench. \"Bench hot chocolate, then,\" {papaHe} said. {PapaHe} took a flask from {papaHis} bag. {PapaHe} poured drinks into little cups. They sat on the bench together. The drinks were warm. The day was still a good day." },
            { key: 'money', seat: 'leaving', twoKids: true, text: "At the little shop, {A} chose a postcard. {B} chose a sticker. {papa} counted {papaHis} coins. {PapaHe} counted them again. Then {papaHe} put {papaHis} own postcard back. \"One each is plenty,\" {papaHe} said. Nobody minded. Their treasures went safe in {papaHis} pocket." }
        ],
        notes128: {   // V4.128: the parent note (Laurence, 2026-12-12) - a brief note for the grown-up above the story, fitted to the adventure. It is computed at render from the plan and is never part of the story: not in the paragraphs, not read by the phone's voice, not in the recording script, not saved with the story text.
            trick: "Read Bertram like pantomime. Give every NO a bigger voice. Pause, and let them shout, \"It's behind you!\"",
            duckling: "Say the wrong names with great confidence. Pause after each one. Let them shout the right names back.",
            lullaby: "Sing every note as la. Make each one lower and longer. Pause before the last, lowest, longest la. Answer them: where did the last note go? Let them sing along with you.",
            den: "Sing the building song together each time. Let them join in with the words they know.",
            alien: "Make the beep, boop sounds together. Pause, and let them answer the star with you.",
            teddy: "Read the searching words slowly. Pause, and let them call out with you.",
            treasure: "Read the clue words slowly. Pause before each clue is solved. Let them guess first.",
            jungleriver: "Read the bridge part slowly. Let them join in with the words: \"Hold tight. Look up. One step at a time.\" Do not explain the click. The goodnight comes last.",
            firstlesson: "Read each POP with a little jump in your voice. Pause before Mr Buttons appears. Let them guess what has come back. Whisper the last line really quietly. The goodnight comes last.",
            firstlessonone: "Read each POP with a little jump in your voice. Pause before Mr Buttons appears. Let them guess what has come back. Whisper the last line really quietly. The goodnight comes last.",   // V4.186: the one-child lesson
            teddy2c2a: "Chant the searching words very loudly together. Pause, and let them chant with you. Whisper the last question really quietly. The goodnight comes last.",
            teddy2c1a: "Chant the searching words very loudly together. Pause, and let them chant with you. Whisper the last question really quietly. The goodnight comes last.",
            teddy1c2a: "Chant the searching words very loudly together. Pause, and let them chant with you. Whisper the last question really quietly. The goodnight comes last.",
            teddy2c: "Chant the searching words very loudly together. Pause, and let them chant with you. Whisper the last question really quietly. The goodnight comes last.",
            teddy1c1a: "Chant the searching words very loudly together. Pause, and let them chant with you. Whisper the last question really quietly. The goodnight comes last.",
            teddy2a: "Chant the searching words very loudly together. Pause, and let them chant with you. Whisper the last question really quietly. The goodnight comes last.",
            teddy1c: "Chant the searching words very loudly together. Pause, and let them chant with you. Whisper the last question really quietly. The goodnight comes last.",
            teddy1a: "Chant the searching words very loudly together. Pause, and let them chant with you. Whisper the last question really quietly. The goodnight comes last.",
            generic: "Read the repeated words slowly. Pause, and let them join in where they can.",
            join: "Pause at the special words. Let them say those words with you, every time.",
            asks: "Pause at each question. Give them time to answer before you read on.",
            whisper: "Whisper the last question really quietly. The goodnight comes last.",
            predict: "Pause just before the answer is revealed. Let them predict how it will be solved, then read on and see.",
            // V4.157: RESEARCH C - one recall or distancing prompt for tomorrow's reread (dialogic reading: recall and distancing suit ages 4-5), fitted to the adventure, in the parent note only. Tonight's first reading is not interrupted with questions; the prompt is saved for tomorrow. No name that may not stand in this telling, and never a mention of an Easy.
            tomorrow_teddy: "Have you ever lost a favourite toy? Where did you look first?",
            tomorrow_treasure: "If you had a treasure map, where would yours lead?",
            tomorrow_jungleriver: "What words would you say to help someone cross a bridge?",
            tomorrow_firstlesson: "If a lost toy came back, which one would you choose?",
            tomorrow_firstlessonone: "If a lost toy came back, which one would you choose?",
            tomorrow_teddy2c2a: "Have you ever lost a favourite toy? Where did you look first?",
            tomorrow_teddy2c1a: "Have you ever lost a favourite toy? Where did you look first?",
            tomorrow_teddy1c2a: "Have you ever lost a favourite toy? Where did you look first?",
            tomorrow_teddy2c: "Have you ever lost a favourite toy? Where did you look first?",
            tomorrow_teddy1c1a: "Have you ever lost a favourite toy? Where did you look first?",
            tomorrow_teddy2a: "Have you ever lost a favourite toy? Where did you look first?",
            tomorrow_teddy1c: "Have you ever lost a favourite toy? Where did you look first?",
            tomorrow_teddy1a: "Have you ever lost a favourite toy? Where did you look first?",
            tomorrow_duckling: "How did they find the duckling in the end?",
            tomorrow_lullaby: "Can you sing the notes back, lower and longer each time?",
            tomorrow_trick: "How did they get past in the end?",
            tomorrow_den: "Where would your den be, and what would you build it from?",
            tomorrow_alien: "What sound would your star make?",
            tomorrow_generic: "What would you do if that happened to you?"
        },
        proverbs130: [   // V4.130: WRONG PROVERBS (Laurence's direction, 2026-12-12) - stock built in advance like the mishearing names. The deaf guide says them wrong in earnest; Papa says them wrong on purpose and waits; a grown-up starts one, leaves it unsaid, and a child finishes it wrong with confidence; the listening children shout the real one. Laurence's three stand first. Full stories contrived round a saying are a later pass; the sayings are planted where they fit now.
            { key: 'bird', real: 'A bird in the hand is worth two in the bush.', wrong: 'A bird in the band is worth two in the mush.', start: 'A bird in the hand is worth...', finishWrong: 'Two in the mush!' },
            { key: 'penny', real: 'In for a penny, in for a pound.', wrong: 'In for a penny, into a pond.', start: 'In for a penny...', finishWrong: 'Into a pond!' },
            { key: 'hans', real: 'Many hands make light work.', wrong: 'Many Hans makes the fight work.', start: 'Many hands make...', finishWrong: 'The fight work!' },
            { key: 'earlybird', real: 'The early bird catches the worm.', wrong: 'The early bird catches the bus.', start: 'The early bird catches...', finishWrong: 'The bus!' },
            { key: 'practice', real: 'Practice makes perfect.', wrong: 'Practice makes pancakes.', start: 'Practice makes...', finishWrong: 'Pancakes!' },
            { key: 'look', real: 'Look before you leap.', wrong: 'Look before you sleep.', start: 'Look before you...', finishWrong: 'Sleep!' },
            { key: 'heads', real: 'Two heads are better than one.', wrong: 'Two heads are better than a hat.', start: 'Two heads are better than...', finishWrong: 'A hat!' },
            { key: 'stitch', real: 'A stitch in time saves nine.', wrong: 'A stitch in time saves the washing line.', start: 'A stitch in time saves...', finishWrong: 'The washing line!' }
        ],
        jokes130: [   // V4.130: DAD JOKES (Laurence, 2026-12-12) - really bad Christmas-cracker jokes, stock built in advance. The children cringe; the more they cringe, the more the grown-up cannot resist another. Escalation by groan, drawn where a journey or a wait needs filling, grown-up along.
            { key: 'snowman', q: 'What do you get when a snowman bites you?', a: 'Frostbite!' },
            { key: 'fish', q: 'What do you call a fish with no eyes?', a: 'A fsh!' },
            { key: 'teddy', q: 'Why is the teddy never hungry?', a: 'Because he is stuffed!' },
            { key: 'bee', q: 'What does a bee use to brush its hair?', a: 'A honeycomb!' },
            { key: 'skeleton', q: 'Why did the skeleton have no friends?', a: 'Because he had no body!' },
            { key: 'penguin', q: 'Where does a penguin keep its money?', a: 'In a snow bank!' },
            { key: 'cat', q: 'What do you call a cat at the seaside?', a: 'Santa Claws!' },
            { key: 'dog', q: 'What does a dog say to a tree?', a: 'Bark!' },
            { key: 'frog', q: 'What happens when a frog breaks down?', a: 'It gets toad away!' },
            { key: 'duck', q: 'What time does a duck wake up?', a: 'At the quack of dawn!' }
        ],
        nursery130: [   // V4.130: CORRUPTED NURSERY GAMES (Laurence, 2026-12-12, real play) - the little piggy who never quite gets reached, round and round the tummy button, blow blow blow the boat. Drawn where a wait needs filling; the children never know if the last little piggy will be reached.
            { key: 'piggy', text: "Shoes were not on yet. {A} sat on the bottom stair. {papa} took {Ahis} foot, very gently. \"This little piggy went to market,\" {papaHe} said. \"This little piggy stayed at home. This little piggy... ah, I am bored now. Let's go to the tickle bit!\" {A} squealed and pulled {Ahis} foot away. \"You never reach the last piggy!\" {Ahe} laughed. \"The one who wants to go home!\" {papa} grinned. \"One day,\" {papaHe} said. \"Maybe.\"" },
            { key: 'tummy', text: "{A} lay on the sofa, waiting. {papa} drew a circle round {Ahis} tummy button. \"Round and round the tummy button,\" {papaHe} sang. {A} was ticklish from the very start. {Ahe} wriggled and giggled. \"Round and round...\" {papa} sang again. {A} grabbed {papaHis} hand, laughing. \"No more!\" {Ahe} said. \"My tummy button is dizzy!\"" },
            { key: 'boat', text: "{A} sat in the big chair, waiting. {papa} held {Ahis} hands. \"Blow, blow, blow the boat,\" {papaHe} sang. They rocked forwards. They rocked backwards. \"Gently down the stream,\" sang {B}. \"Blow, blow, blow the boat!\" sang {papa}. {A} laughed so much {Ahe} nearly fell off. {papa} caught {Ahim}, of course.", soloText: "{A} sat in the big chair, waiting. {papa} held {Ahis} hands. \"Blow, blow, blow the boat,\" {papaHe} sang. They rocked forwards. They rocked backwards. \"Gently down the stream,\" sang {A}. \"Blow, blow, blow the boat!\" sang {papa}. {A} laughed so much {Ahe} nearly fell off. {papa} caught {Ahim}, of course." }
        ],
        tickle130: {   // V4.130: THE FAKE PUNISHMENT TICKLE (Laurence, 2026-12-12) - the tickle that will not stop immediately. Same scene family as the Dad Jokes: groan turning to giggles.
            text: "{A} groaned about the shoes. {B} groaned about the coats. {papa} put on {papaHis} crossest face. \"Right,\" {papaHe} said. \"That is quite enough groaning.\" {PapaHe} wiggled {papaHis} fingers. \"They laugh, or I make them laugh!\" The tickling would not stop at once. It went on and on. Groans turned into giggles. Giggles turned into squeals. \"Stop!\" laughed {A}. \"We are laughing!\" {papa} stopped at last, grinning.",
            soloText: "{A} groaned about the shoes. {Ahe} groaned about the coat too. {papa} put on {papaHis} crossest face. \"Right,\" {papaHe} said. \"That is quite enough groaning.\" {PapaHe} wiggled {papaHis} fingers. \"They laugh, or I make them laugh!\" The tickling would not stop at once. It went on and on. Groans turned into giggles. Giggles turned into squeals. \"Stop!\" laughed {A}. \"I am laughing!\" {papa} stopped at last, grinning."
        },
        insist130: [   // V4.130: CHILD INSISTENCES (Laurence, 2026-12-12) - minor things, a minor explosion, and the grown-up mends it as families do. Never mocking: the insistence is part of who the child is, like the stubborn-but truth. The red cup is Helen's, true: about three, any drink in a red cup with a top, filled to the very top, and the family still reminds her thirty years later.
            { key: 'redcup', seat: 'leaving', text: "{papa} poured {A} a drink. It was in a blue cup, and it was only three quarters full. {A} looked at it. {Ahe} pushed it away. \"No!\" {Ahe} said. \"Cup with a top, filled up to the top!!\" {papa} did not argue. {PapaHe} found the red cup with a top. {PapaHe} filled it right up to the top. {A} drank it down through the top, without stopping. \"There,\" said {papa}. \"Red cup. Top on. Filled to the top.\" {A} nodded. That was exactly right." },
            { key: 'laceups', seat: 'leaving', text: "{papa} put out {A}'s shoes. They had sticky straps. {A} shook {Ahis} head. \"Lace-up shoes,\" {Ahe} said. \"Only lace-up shoes.\" {papa} found the lace-up shoes. {PapaHe} did the laces up, twice. {A} stamped once, to try them. \"Good,\" {Ahe} said. \"These ones know the way.\"" },
            { key: 'pinkcoat', seat: 'leaving', text: "{papa} held out a smart new coat. {A} shook {Ahis} head. {Ahe} wanted the baggy pink coat. It was years old. The sleeves came over {Ahis} hands. \"That one,\" {Ahe} said. \"Only that one.\" {papa} helped {Ahim} into the pink coat. The sleeves flapped like little wings. {A} smiled inside it. \"Now I am ready,\" {Ahe} said." },
            { key: 'lefthand', seat: 'way', transports: ['none'], text: "On the path, {papa} held out {papaHis} hand. {A} took it with {Ahis} right hand. Then {Ahe} stopped. \"No,\" {Ahe} said. \"Left hand only.\" {Ahe} swapped hands at once. {papa} swapped too, without a fuss. \"Left hand it is,\" {papaHe} said. And on they went, hand in left hand." },
            { key: 'ketchup', seat: 'way', transports: ['bike', 'none'], places: ['park', 'beach', 'farm', 'zoo', 'garden', 'forest', 'river'], text: "They stopped for chips on the way. {A}'s chips had no ketchup. {A} looked at them. \"No ketchup?\" {Ahe} said. \"Chips must have ketchup!\" {papa} found the ketchup bottle. {PapaHe} squeezed a big red splodge on. {A} ate a chip, very seriously. \"Now they are chips,\" {Ahe} said." }
        ],
        journey130: {   // V4.130: THE JOURNEY, NOT THE DESTINATION (Laurence, 2026-12-12) - sometimes the place is a bit rubbish, or the transport is old, noisy and slow. The rubbishness and the rattling are shown first, the complaint is earned, and the grown-up's line is the keeper. Occasionally, never every telling.
            vehicles: { train: ['The train', 'train', 'Rattle, creak, rattle'], car: ['The car', 'car', 'Rattle, bump, rattle'], boat: ['The motorboat', 'motorboat', 'Putt, splash, putt'], bike: ["{papa}'s bike", 'bike', 'Squeak, rattle, squeak'], tractor: ['The tractor', 'tractor', 'Chug, rattle, chug'], rocket: ['The rocket', 'rocket', 'Rattle, hum, rattle'], hovercraft: ['The hovercraft', 'hovercraft', 'Whirr, rattle, whirr'], submarine: ['The submarine', 'submarine', 'Clank, hum, clank'], balloon: ['The balloon', 'balloon', 'Creak, sigh, creak'], horse: ['Chestnut', 'horse', 'Clip, clop, clip'] },
            places: ['park', 'forest', 'farm', 'zoo', 'garden', 'river', 'mountain', 'castle', 'palace', 'museum', 'toyshop'],
            destination: "The gate was muddy. The path was puddly. A sign hung crooked. \"Is this it?\" asked {A}. \"It looks a bit rubbish,\" said {B}. {papa} smiled. \"It's the journey, not the destination,\" {papaHe} said. {A} looked at the muddy gate again. Then {Ahe} heard something interesting ahead.",
            destinationSolo: "The gate was muddy. The path was puddly. A sign hung crooked. \"Is this it?\" asked {A}. \"It looks a bit rubbish.\" {papa} smiled. \"It's the journey, not the destination,\" {papaHe} said. {A} looked at the muddy gate again. Then {Ahe} heard something interesting ahead."
        },
        clothes130: {   // V4.130: THE CLOTHES TWINS (Laurence, 2026-12-12) - party clothes insisted on, then a muddy puddle to watch; or scruffy clothes insisted on, a party discovered late, and someone lending. Never both in one telling. Nobody mocking: watching is the feeling at its cause, and lending is the heart beat.
            party: { leaving: "{A} wanted to wear {Ahis} party clothes. The smart shoes. The best top. \"Party clothes!\" {Ahe} said. {Ahe} stamped {Ahis} foot. \"I am wearing them!\" {papa} looked at the sky. {PapaHe} looked at the puddles by the gate. \"There will be puddles,\" {papaHe} said. \"I don't care!\" said {A}. \"Party clothes it is,\" said {papa}.",
                payoff: "A great muddy puddle lay across the path. {B} jumped in, splash! {papa} jumped in too, splash, splash! {A} stood on the dry grass. {Ahe} looked at {Ahis} party shoes. {Ahe} could only watch. {B} jumped again, and again. {papa} laughed with wet socks. At last they climbed out. Their shoes squelched. Their socks were soaked. {papa} wrung out {papaHis} socks on the grass. {A}'s party shoes stayed clean and dry.",
                payoffSolo: "A great muddy puddle lay across the path. {papa} jumped in, splash, splash! {A} stood on the dry grass. {Ahe} looked at {Ahis} party shoes. {Ahe} could only watch. {papa} jumped again, and again. At last {papaHe} climbed out. {PapaHis} shoes squelched. {PapaHis} socks were soaked. {papa} wrung out {papaHis} socks on the grass. {A}'s party shoes stayed clean and dry." },
            scruffy: { leaving: "{A} wanted the old scruffy clothes. The jumper with the hole. The trousers with the patch. \"These ones,\" {Ahe} said. {Ahe} folded {Ahis} arms. \"Only these ones!\" {papa} smiled. \"Scruffy it is,\" {papaHe} said.",
                payoff: "\"And now,\" said {helperName}, \"it is nearly party time.\" {A} looked down at {Ahis} scruffy jumper. \"I cannot go to a party like this,\" {Ahe} said. {helperName} had brought a big bag for the party. Out of it came a party costume. It sparkled in the light. \"For you,\" {hshe} said. \"You can borrow it.\" {A} put it on over the scruffy jumper. The sleeves were too long. {A} rolled them up. Now {Ahe} sparkled too. \"Thank you,\" {Ahe} said." }
        },
        mirror130: {   // V4.130: MIRROR FUN AND MIRROR DRESSING (Laurence, 2026-12-12) - the child tests the mirror, or only the listening child notices; and the grown-up who dresses behind a locked door at impossible speed, left-handed in pyjamas and right-handed dressed. Shown, never explained. The nose-blowing answer is always given, even to sleeping girls. The two mirror scenes never crowd one telling.
            notice: "In the bathroom, {A} brushed {Ahis} hair. In the mirror, {A}'s reflection scratched its nose. {A} stopped brushing. The reflection stopped too. {A} brushed {Ahis} teeth instead. The reflection brushed its hair. \"{papa}!\" called {A}. \"My mirror is doing it wrong!\" {A} waved one hand. The reflection waved the other hand. {A} stuck out {Ahis} tongue. The reflection smiled a big smile. Nobody could explain it at all.",
            miss: "In the bathroom, {A} brushed {Ahis} hair. In the mirror, {A}'s reflection scratched its nose. {A} did not notice. {Ahe} brushed {Ahis} teeth instead. The reflection brushed its hair. {A} rinsed and spat, humming. The reflection hummed a different tune. {A} went out, quite happy. The reflection stayed a moment longer. Then it hurried after {Ahim}."
        }        ,
        gina136: [   // V4.136: GINA STOCK (Laurence, 2026-12-13, all true of Gina) - black dress, fancy rings, leather jackets never the same twice and never counted, elephants and teapots. Drawn singly, never all at once; witch-kind grown-up only; suspected, never confirmed - the friend who turned elephants into teapots would have to be a witch, and nobody says so. Scenes where dressing, going out or tea honestly stand, at the leaving.
            { key: 'dress', text: "{papa} wore {papaHis} black dress. {PapaHe} always wore a black dress. {A} looked at it carefully. \"Is it the same dress?\" {Ahe} asked. {papa} smoothed the skirt. \"It is a black dress,\" {papaHe} said. And that was all {papaHe} would say." },
            { key: 'rings', text: "{papa} had fancy rings on {papaHis} fingers. One sparkled like a star. One shone like the moon. {A} counted them, very carefully. \"Where did they come from?\" {Ahe} asked. {papa} turned one round slowly. \"From a friend,\" {papaHe} said. And that was all {papaHe} would say." },
            { key: 'jackets', text: "{papa} put on a leather jacket. It was not the jacket from yesterday. It was never the same jacket twice. \"How many leather jackets have you got?\" asked {A}. {papa} thought about it. \"How many small elephants will fit in a teapot?\" {papaHe} asked. \"Well, how big is the teapot?\" said {A}. \"No,\" said {papa}. \"The question is, how small are the elephants?\" Soon the arguing was all about elephants. Nobody remembered the jackets at all." },
            { key: 'teapot', text: "{papa} poured the tea. The teapot sat in the middle of the table. \"I had a friend once,\" said {papa}. \"She turned elephants into teapots. Think about it. They are exactly the same shape.\" {A} looked at the teapot. \"But teapots don't have ears,\" {Ahe} said. \"They do on the inside,\" said {papa}. \"If you turn a teapot inside out, you get an elephant.\" {A} looked at the spout. {Ahe} looked at the handle. Nobody said anything about the friend." }
        ]

    },
    problems: {
        staircase: {
            "label": "The Staircase That Counts Wrong",
            "emoji": "🪜",
            "title": "{Name} and the Staircase That Counts Wrong",
            "part": "Finding the last step?",
            "waitFor": "the last step to be found",
            "hard": "The staircase was climbed, the lamp was waiting, and the last step was nowhere to be found.",
            "step": "a silent painted step",
            "powerStep": "a smell of fresh paint, hanging in the air over the stairs",
            "steps": [
                "a silent painted step",
                "a flat silent painted step"
            ],
            "refrain": [
                "\"Step by step, and count with care,\" said {Name}. \"One step's missing, one step's not there!\"",
                "\"Step by step, and count with care,\" said {Name}, very quietly. \"One step's hiding, one step's not there!\"",
                "\"Step by step, and count with care!\" sang {NameAll}. \"We found the step that wasn't there!\""
            ],
            "start": [
                "Just after tea, there was a worried crowd {inPlace}. The crowd stood at the foot of the great staircase. The staircase climbs and climbs. It climbs to the night lamp at the top. The lamp-lighter had climbed it three times. The lamp-lighter had counted it three times. Every time, the staircase came up one step short. The lamp stayed out of reach, and unlit. The lamp had to be lit before moonrise. Or nobody in the place would find their way home in the dark. \"Steps do not just vanish,\" said {Name}. \"Not whole ones.\"",
                "That evening, {Name} stood {inPlace} at the foot of the great staircase and looked up. The staircase climbed to the night lamp. The night lamp called everyone home. Tonight, the lamp could not be lit. The staircase has a hundred steps. The staircase had counted itself at ninety-nine. \"A staircase cannot lose a step,\" said {Name}. \"But it might be able to hide one.\""
            ],
            "search": [
                "{Name} searched {inPlace} the way counters do. {Name} searched at the foot of the staircase, by {spot1}. {Name} searched halfway up, by {spot2}. {Name} searched near the top, by {spot3}. {Name} counted every step out loud. A hundred going up. Ninety-nine coming down. A hundred going up again, very slowly, touching each one. The staircase could not agree with itself.",
                "Then {Name} climbed the staircase the way detectives do: tapping. Every step answered back, tock, tock, tock, all the way up. One step did not. Near the top was {step}, still as a picture. It was thin as a page. When {Name} pressed it, it felt nothing like a step at all. It felt like paint. \"Found you,\" said {Name}. \"Flat as a painting, and silent as a picture. But I do not think you are only paint.\"",
                "{Name} tried the shadow test, which is the scientific way to check a step: look at the shadows. Every real step threw a small, neat shadow of its own. But the painted step threw a shadow. The shadow was as big and dark as a doorway. It was far too big for a flat painting. Something solid might be hiding inside it. It might be holding its breath."
            ],
            "setback": [
                "{Name} climbed all the way up the staircase, and stopped, one step short of the top. The lamp was right there, close enough to wave at. But there was no step left to stand on. The last stretch was too high to climb. Near enough to see. Nowhere near enough to reach.",
                "{Name} tried counting the steps in twos. That made forty-nine pairs, and one left over. {Name} tried counting them in a song. The song came out one note short. {Name} tried counting them backwards. That count was lost at the silent step. There was nothing there to count. The staircase kept its secret in every direction.",
                "Then the light began to thin. The lamps in the windows below were lit, one by one. The great lamp at the top stayed dark. If it was not lit by moonrise, the whole place would feel its way home. The whole place would feel its way like moles. The whole place would bump into the furniture of the world."
            ],
            "helper": [
                "{helper} stood at the foot of the stairs, listening. \"I heard you climbing,\" {hshe} said. \"Step, step, step, all the way up. But there was one quiet place in it, where your foot made no sound at all. Like a missing tooth in a smile.\" \"A step that makes no sound when you tread on it,\" said {Name} slowly. \"It is a step with something to hide.\"",
                "{helper} looked up the stairs for a long moment. \"Those steps were painted all one grey, years ago, every single one the same,\" {hshe} said. \"I have looked at them every day since. And one of them is a different grey now. A newer grey.\" \"A newer grey,\" said {Name}. \"Somebody has painted one step since, and left all the others worn. You do not paint a step to mend it. You paint one to hide one.\""
            ],
            "helperFound": "{helper} stopped on the stairs and looked down. \"Mind this one,\" said {helper}. \"The moths settle on every step of these stairs to warm themselves. Every step but that one. Nothing with wings will land on it, and nothing ever has.\" \"The moths know!\" said {Name}. \"Nothing lands on it because it only looks like a step. And its shadow is too big for a painting. The real step is hiding there, folded flat and painted over!\" \"A staircase that counts wrong,\" said {helper}, \"and beaten by a child who understood the moths. Up you go, carefully.\"",
            "solve": [
                "{Name} climbed to the silent step, and stepped onto it, just where its shadow lay darkest. And it held. It was a real step all along. It lay folded flat against the staircase under its coat of paint, solid as stone. Up {he} went, one last step, to the very top. {He} lit the night lamp. The light went out over {place}, like a yawn of gold. Everybody below looked up. \"Every staircase has one shy step,\" said {Name}.",
                "{Name} climbed to the silent step and pressed it, gently, the way you press a secret. The painted step folded down, click, into a real one. It was solid and true. It had been a real step all along. It had been hinged, and hidden under its own painting. Up went {Name}, one last step, to the very top. {Name} lit the night lamp. From below came a great cheer. It was the sound of a whole place setting off for home. The whole place set off at once. \"Every staircase has one shy step,\" said {Name}."
            ],
            "strong": "The lamp-lighter's spare lamp oil was stored in a great barrel. The barrel stood at {bridge}. The barrel had rolled across the path. It had wedged itself fast. It was far too heavy to shift. {Name} lifted it with {his} super strength and stood it upright. Then {he} rolled it kindly to the side of the path.",
            "fly": "{Name} flew up high and looked down over {place}. The staircase climbed in a long zigzag. Every step threw its little shadow. One place near the top was different. There, the shadow was as big as a doorway. It was all on its own. \"There,\" {he} said. \"One of those shadows is not a shadow.\" And {he} floated gently back down.",
            "flyEarly": "{Name} flew up high and looked down over {place}. From above, the staircase was all zigzag and evening. Every step looked exactly like every other step. The wrong one kept its secret. \"Steps are for climbing, not for flying over,\" {he} said, and floated gently back down.",
            "setbackAfter": [
                2
            ],
            "papa": "{papa} climbed the staircase, counting out loud, very grandly. {PapaHe} arrived at the top, one step short. {PapaHe} sat down on the highest step, to think. \"Ninety-nine,\" said {papa}. \"I have counted it with my own feet, and my feet are never wrong.\" Then {papa} counted {papaHis} feet, just to check, and there were two, and {papaHe} felt much better.",
            "ages": [
                "junior",
                "older"
            ],
            "keep": "step",
            "stepSense": "smell"
        },
        compass: {
            "label": "The Compass That Points to Jam",
            "emoji": "🧭",
            "title": "{Name} and the Compass That Points to Jam",
            "part": "Finding the hamper?",
            "waitFor": "the hamper to be found",
            "hard": "The hamper was missing, the picnic was waiting, and the only compass in the place pointed at jam.",
            "step": "a line of jammy paw prints",
            "powerStep": "a warm smell of jam, hanging in the air",
            "steps": [
                "a line of jammy paw prints",
                "a sticky line of jammy paw prints"
            ],
            "refrain": [
                "\"Needle, needle, point the way,\" said {Name}. \"Point to jam, and save the day!\"",
                "\"Needle, needle, point the way,\" said {Name}, very quietly. \"Point to jam, and don't go astray!\"",
                "\"Needle, needle, point the way!\" sang {NameAll}. \"You pointed to jam, and you saved the day!\""
            ],
            "start": [
                "Just after tea, there was a dreadful discovery {inPlace}. The great picnic hamper had vanished from where it was left. It was packed for tonight's Picnic Under the Stars. Hamper, cloth, sandwiches and all had gone. In its place was one jammy paw print. If the hamper was not found before moonrise, there would be no picnic. Somebody, somewhere, would be eating it all alone. There was one hope of tracking it. It was the old compass, whose needle had never in its life pointed north. It pointed to jam.",
                "That evening, {Name} held the old compass {inPlace}. {Name} watched its needle swing, and stop, and point. It pointed as steady as a finger. It did not point north. It had never pointed north. It pointed to the nearest jam, wherever the nearest jam might be. Tonight, that was either a disaster or a map. It depended on how you looked at it. The picnic hamper was lost. The hamper was full of jam. The Picnic Under the Stars could not start without it."
            ],
            "search": [
                "{Name} searched {inPlace} the way jam-hunters do. {Name} searched by {spot1}, and behind {spot2}. {Name} searched near {spot3}. {Name} held the compass flat, and followed its needle. It pointed to an empty jam jar by {spot1}. It pointed to a jam tart behind {spot2}. It pointed to one jammy thumbprint near {spot3}. All jam, all small, all somebody else's. Once, {Name} turned back towards where the hamper had been left. The needle leaned, hard. It leaned harder than it had leaned for anything. It leaned at the empty place itself. It would not tremble, and would not twitch. {Name} looked. Nothing there but the empty place, and a warm smell of jam in the air. So {he} tapped the glass, the way you do, and the needle wobbled, and behaved. \"Sticky,\" said {Name}. \"It does that.\"",
                "Then the needle did something new. It tipped, and pointed down at the ground. It pointed at {Name}'s feet, as if the jam were underneath. There, pressed into the path, was {step}. It went away in a dotted, sticky line. Each print was fresh and shining. Each print smelled of strawberries.",
                "{Name} tried the leaning test, the scientific way to read a jam compass. Walk slowly, and watch the needle. For a smear, it trembled. For a tart, it twitched. But every few steps it leaned, hard, in one particular direction. It leaned the way a dog leans towards a walk. \"That lean,\" said {Name}, \"is a hamper.\" Then {he} stopped. \"It did that at the start,\" said {Name} slowly. \"By the empty place. I tapped the glass and called it sticky. The hamper was close then. It isn't now.\""
            ],
            "setback": [
                "Then {Name} passed the place where the picnic things were kept. The needle gave up entirely. It spun in happy circles. There was jam in jars all around. It was in every direction at once. A compass can only point one way at a time.",
                "{Name} followed the needle to a perfect jam sandwich. The sandwich sat by {spot1}, all by itself. For one hopeful moment, the search was over. But the sandwich was somebody's tea, left to cool. Its owner came back for it. The needle swung on, past it. The needle was still leaning, still looking.",
                "Then the light began to thin. The picnic rugs were spread in rows. The plates were laid out, with nothing to put on them. If the hamper was not found by moonrise, there would be no Picnic Under the Stars. Somewhere out there, a whole picnic would sit in the dark. It would sit unfound, while everyone waited."
            ],
            "helper": [
                "The needle swung towards {helper} as {hshe} came near, and settled, and swung again. \"It does that to me every time,\" said {helper}. \"I had a jam tart at tea. Your compass has been pointing at me ever since, whenever I pass.\" \"It points at all jam,\" said {Name} slowly. \"Even a whole tart's worth, on a person. So I cannot just follow where it points. I have to follow where it points hardest.\"",
                "{helper} studied the needle for a while. \"I watched the hamper go out at breakfast time,\" {hshe} said. \"Two of them carried it between them, it was that heavy. And nobody has carried it back past me since. So wherever they set it down, there it still is.\" \"Still out there, and heavy with jam,\" said {Name}. \"A whole hamper pulls harder than a thumbprint. I have been following the little pulls.\""
            ],
            "helperFound": "{helper} watched the compass needle, then looked down at the ground. \"The needle points that way, steady as a plumb line,\" said {helper}. \"And the ground agrees with it: jammy pawprints, going the same way. One set. All alone.\" \"The needle points to jam, and the prints belong to whoever has been eating it!\" said {Name}. \"Follow the pair of them: the needle above, and the prints below. They will both arrive at the same place. Somebody is having a picnic, with nobody to share it!\" \"Two guides and one picnic,\" said {helper}. \"I do not think that compass was ever really for finding jam. It was for finding whoever was waiting.\"",
            "solve": [
                "{Name} followed the jammy paw prints and the leaning needle. They led all the way to {snug}. There was the hamper. There was a little bear, too. The cloth was spread neatly, and the sandwiches were in a row. The bear was eating one jam sandwich very slowly, to make it last. \"I found it,\" said the bear. \"And then nobody came, so I thought the picnic was just for me.\" \"It is for everyone,\" said {Name}, \"and especially for you.\" In {Name}'s hand, the needle leaned at the hamper, hard and steady. It leaned as it had leaned at the very start of the evening. \"It was never sticky,\" said {Name}. \"It leaned like that when you were still close enough to touch. I tapped the glass, and I told it off. It was telling the truth from the first minute. I was only learning to read it.\" And the Picnic Under the Stars had a bear at the head of the cloth. It was where a bear should be. \"Jam tastes better with company,\" said {Name}.",
                "{Name} followed the jammy paw prints up, and up, to {high}. There, at the very top, was the hamper. A little bear sat beside it. The cloth was spread out like a table. The bear looked out over {place}. The bear was watching for somebody to share it with. \"You are late,\" said the bear, with enormous relief. \"The jam was getting lonely.\" In {Name}'s hand, the needle leaned at the hamper, hard and steady. It leaned as it had leaned at the very start of the evening. \"It was never sticky,\" said {Name}. \"It leaned like that when you were still close enough to touch. I tapped the glass, and I told it off. It was telling the truth from the first minute. I was only learning to read it.\" So they all sat down together at the top of the world. The picnic began under the stars, exactly on time. \"Jam tastes better with company,\" said {Name}."
            ],
            "strong": "An enormous jar of pickles had rolled off the picnic hamper. The jar was for the picnic. It settled squarely in the middle of the path at {bridge}. It was far too heavy to roll away. It was too big to climb over. {Name} lifted it with {his} super strength. {Name} carried it to the side. {Name} set it down the right way up. All the pickles were still swimming inside.",
            "fly": "{Name} flew up high and looked down over {place}. The jammy paw prints shone in the low light. They made a sticky dotted line. The line curled away across the ground. It stopped and started, where the carrier had stopped and tasted. \"It is a map you could read with your tongue,\" {he} said, and floated gently back down.",
            "flyEarly": "{Name} flew up high with the compass. Up there, the needle could smell jam in every direction. It could smell jam all at once. The needle spun like a top. \"It is a walking compass,\" {he} said. \"It only works with your feet on the ground.\" And {he} floated gently back down.",
            "papa": "{papa} held the compass very carefully. The needle swung round and pointed at {papa}, dead on, and would not budge. \"I have jam on my chin,\" said {papa}, with dignity. \"From tea. The compass is quite right.\"",
            "ages": [
                "junior",
                "older"
            ],
            "keep": "hamper",
            "stepSense": "smell"
        },
        bell: {
            "label": "The Bell Nobody Can Hear",
            "emoji": "🔔",
            "title": "{Name} and the Bell Nobody Can Hear",
            "part": "Finding the bell?",
            "waitFor": "the bell to be found",
            "hard": "The bell was ringing, the dark was coming, and not one grown-up in the place could hear it.",
            "step": "a ringing too high for grown-up ears",
            "powerStep": "the ringing again, high and faint, on the edge of hearing",
            "steps": [
                "a ringing too high for grown-up ears",
                "a thin ringing too high for grown-up ears"
            ],
            "refrain": [
                "\"Ring, ring, ring, too high to hear,\" said {Name}. \"Only the youngest ears are near!\"",
                "\"Ring, ring, ring, too high to hear,\" said {Name}, very quietly. \"Follow the sound, for home is near!\"",
                "\"Ring, ring, ring, too high to hear!\" sang {NameAll}. \"We found the bell, and home is near!\""
            ],
            "start": [
                "Just after tea, there was a most peculiar muddle {inPlace}. The little home bell was rung every evening, to call everyone in before dark. It had been taken down to be polished. When they shook it, the grown-ups heard no sound at all. The polisher's little dog had sat up at the shaking. Her ears were high, and she was staring. Dogs stare that way at nothing. Nobody took any notice of a dog. The grown-ups said it did not matter. Now nobody could find where it had been put. But {Name} could hear it: a thin, high ringing, somewhere far away, still swinging, still calling. If the bell was not found and rung before moonrise, nobody would be called home. The whole place would be out in the dark, past bedtime.",
                "That evening, {Name} stood very still {inPlace}, and listened. {Name} heard what no grown-up could hear. It was a thin, high ringing, far away. The little home bell had been taken down in the morning. It was taken down to be polished. The polisher was a grown-up. He hung it up again, wherever he happened to finish. Then he went home. His little dog had sat up at the swinging bell. Her ears were high, and she was staring. Dogs stare that way at nothing. He had only laughed, and scratched her ears. He could not hear it ringing. He could not find it by ear. By teatime, he had forgotten where he had left it. And a bell that is not found cannot call anybody home."
            ],
            "search": [
                "{Name} searched {inPlace} the way listeners do. {Name} searched by {spot1}, and behind {spot2}. {Name} searched near {spot3}. {Name} stood very still in every place. {Name} listened with both ears. The grown-ups heard nothing at all, anywhere. But in every place, {Name} heard the same thin ringing. It rang far away and high, like a thread of sound. It never came a step nearer, however still {he} stood.",
                "Then {Name} stopped walking and started turning, slowly, like a lighthouse, listening all the way round. One way, the ringing was a thread. Round a little more, it was a ribbon. Round a little more, it was a rope, strong and clear. \"It is not everywhere any more,\" said {Name}. \"It is from somewhere.\" And it was: {step}, pouring out of one particular somewhere. It was as if it had been waiting to be listened at properly.",
                "{Name} tried the two-ear test. It is the scientific way to find a sound. Listen, cover one ear. Listen, cover the other. With both ears, the ringing had a direction. With one, it was just a weather of sound, everywhere and nowhere. \"Two ears,\" said {Name}, \"are a compass.\""
            ],
            "at": {"france": {"search": ["{Name} searched {inPlace} the way listeners do. {Name} searched by {spot1}, and behind {spot2}. {Name} searched near {spot3}. {Name} stood very still in every place. {Name} listened with both ears. Near the bakery, the air smelled of the day's bread. The smell was warm and buttery. Madame Colette swept her step, and hummed. She heard nothing. But in every place, {Name} heard the same thin ringing. It rang far away and high, like a thread of sound. It never came a step nearer, however still {he} stood.", "Then {Name} stopped walking and started turning, slowly, like a lighthouse, listening all the way round. One way, the ringing was a thread. Round a little more, it was a ribbon. Round a little more, it was a rope, strong and clear. \"It is not everywhere any more,\" said {Name}. \"It is from somewhere.\" And it was: {step}, pouring out of one particular somewhere. It was as if it had been waiting to be listened at properly.", "{Name} tried the two-ear test. It is the scientific way to find a sound. Listen, cover one ear. Listen, cover the other. With both ears, the ringing had a direction. With one, it was just a weather of sound, everywhere and nowhere. \"Two ears,\" said {Name}, \"are a compass.\""]}},
            "setback": [
                "Then the band began to warm up for the evening. They warmed up all together, and all at once, with drums. For a whole minute, the thin ringing was drowned. It was drowned as completely as a whisper in a waterfall. When the band stopped to breathe, the thread of sound was still there. But {Name} had lost the way of it. {Name} had to start turning, all over again. For a moment {Name} thought of the polisher's dog, sitting up and staring at nothing at all. But dogs stare at all sorts of nothing.",
                "High sounds play tricks. They bounce off hard things and arrive from the wrong direction, smiling. Twice, {Name} followed the ringing all the way to {spot2}. Twice, it seemed not to be there at all. The sound had bounced. The real ringing sounded somewhere else entirely. It sounded quiet, and high, and pleased with itself.",
                "Then the light began to thin, and the lamps were lit one by one. Still nobody had been called home. If the bell was not found and rung by moonrise, the whole place would be out past bedtime. The whole place would be in the dark. The whole place would grow colder, and tireder. The whole place would grow more and more lost. The dark does not give directions."
            ],
            "helper": [
                "{helper} listened, and heard nothing at all, and was not a bit surprised. \"My ears are too old for the top of hearing,\" {hshe} said. \"Young ears reach higher, the way young legs reach further. I will follow your face, and you follow the sound, and between us we shall manage.\"",
                "{helper} stopped, and looked up, surprised. \"The birds,\" {hshe} said. \"A moment ago, every bird in {place} turned its head the same way. All the birds turned at once. Birds do that at a whistle. Only I heard no whistle. Grown-up ears are no use at all, suddenly.\" \"The birds heard it,\" said {Name}. \"So it is ringing. It is only too high for grown-up ears. Mine are younger. I shall listen the way the birds listened.\""
            ],
            "helperFound": "{helper} stood very still, listening. \"Nothing reaches my ears,\" said {helper}. \"Not a whisper. But I felt it all over, just then, and I was quiet back there. And the feeling is stronger here. Something is ringing that I cannot hear, and it is nearer here than there.\" \"Too high for grown-up ears, but not for grown-up skin!\" said {Name}. \"Then it has a where, and the where can be followed. It is louder in one ear. The feeling is stronger, the nearer we come!\" \"Two young ears, and one old skin,\" said {helper}. \"That is how we shall find it. The bell was only waiting for the right listener.\"",
            "solve": [
                "{Name} followed the ringing, thread to ribbon to rope. It led all the way to {snug}. There hung the little home bell, polished and shining. It still swung in the draught. It still rang its high, thin note. {Name} rang it out, clear and strong. From every corner of {place}, the children and the animals came hurrying home. The animals came fastest of all. \"The dog heard it all along!\" said {Name}. \"It was never silent. It was only unheard.\" And the grown-ups, who had not heard a single note, followed the children. Then everybody was in before dark. \"Some things can only be heard by the young, and home is one of them,\" said {Name}.",
                "{Name} followed the ringing up, and up, to {high}. There hung the little home bell. The polisher had left it there. It swung gently. It rang at the very top of hearing. {Name} rang it out from the top, clear and high. Below, {inPlace}, the children and the animals turned for home. The animals turned first of all. \"The dog heard it all along!\" said {Name}. \"It was never silent. It was only unheard.\" And the grown-ups turned with them, not knowing why, only that home felt suddenly and exactly right. \"Some things can only be heard by the young, and home is one of them,\" said {Name}."
            ],
            "strong": "The polisher's cart had tipped over, across the path at {bridge}. It was loaded with polishing cloths and buckets. It carried one extremely heavy tin of polish. Nobody had ever finished that tin. {Name} lifted the cart with {his} super strength. {He} set it back on its wheels, and rolled it kindly out of the way.",
            "fly": "{Name} flew up high and listened over {place}. From up there, the ringing spread out in a ring. It spread like ripples when a stone drops into a pond. A ring must have a middle. The middle was the place to look. \"It makes a picture you can only see by hearing,\" {he} said, and floated gently back down.",
            "flyEarly": "{Name} flew up high and listened over {place}. Up in the wind, the ringing was only a thread. The thread came and went. Twice, it blew away altogether. \"Ears work better down low,\" {he} said, and floated gently back down.",
            "papa": "{papa} listened with all {papaHis} might. {PapaHe} had one hand cupped round each ear. {PapaHe} heard nothing at all. {PapaHe} laughed out loud. \"Not a squeak,\" said {papa}. \"My ears are too old and too sensible. Yours are new. Lead on, and I will follow, and try not to trip over anything.\"",
            "ages": [
                "junior",
                "older"
            ],
            "keep": "bell",
            "stepSense": "sound"
        },
        postbox: {
            "label": "The Postbox to Yesterday",
            "emoji": "📮",
            "title": "{Name} and the Postbox to Yesterday",
            "part": "Posting the warning?",
            "waitFor": "the warning to be posted",
            "hard": "The warning was written, the stone was waiting, and the postbox to yesterday was nowhere to be found.",
            "step": "a trail of dropped letters",
            "powerStep": "one dropped letter, lying face-down on the path",
            "steps": [
                "a trail of dropped letters",
                "a scattered trail of dropped letters"
            ],
            "refrain": [
                "\"Post it, post it, back a day,\" said {Name}. \"Send the warning on its way!\"",
                "\"Post it, post it, back a day,\" said {Name}, very quietly. \"Yesterday is slipping away!\"",
                "\"Post it, post it, back a day!\" sang {NameAll}. \"And the warning is on its way!\""
            ],
            "start": [
                "Just after tea, {Name} heard the story of the morning {inPlace}. It was not a happy one. The storyteller was on the way to practise by the fire. By the gate, a loose stone tripped the storyteller up. The storyteller's foot was sore, so the storyteller went home. Tonight there would be no story. There was one hope: the old postbox, the one that delivers every letter one day early. A warning posted tonight would arrive this morning, before the stone. But nobody had seen the postbox for weeks. It had been taken away to be mended. Nobody knew where it had been put.",
                "That evening, {Name} sat by the cold fire {inPlace} and thought about the morning. This morning, the storyteller had tripped over a loose stone. It happened by the gate, on the way to practise. Tonight there would be no story. A night without a story is like a sky without a moon. \"Yesterday is not finished,\" said {Name} suddenly. \"Not if the postbox is found. A letter posted tonight arrives yesterday morning, in time to warn about the stone.\""
            ],
            "search": [
                "{Name} searched {inPlace} the way postmen do. {Name} searched by {spot1}, and behind {spot2}. {Name} searched near {spot3}. {Name} looked for a postbox that was not where it should be. {He} found three ordinary postboxes, bright and smug. Every one of them delivered tomorrow, which was no use at all.",
                "Then {Name} found {step}, lying in a dotted line. The line led away from the old postbox's usual place. There, the sack had torn, as the box was carried off to be mended. Every letter in the trail was bound for Yesterday.",
                "{Name} read one of the letters, just the outside, which is allowed. \"To the Keeper,\" it said. \"From the Keeper. You will lose your keys today. Look under the mat.\" {Name} put it back very carefully. \"It worked,\" {he} whispered. \"It really worked.\""
            ],
            "helperLate": true,
            "setback": [
                "Then the trail of letters stopped, dead, by {spot2}. The sack had been mended for a stretch of the way. Along that stretch, hardly a letter had fallen. There were no dots, no clues at all. There was just a long, empty stretch. The box had been carried along it. But where it had been put down, nobody could tell.",
                "A loose letter lifted in a little wind. It fluttered ahead of {Name}, always one corner away. It led {him} in a wide, silly circle. The circle ended where {he} had started. That was the place where the old postbox usually stood. The letter settled down, very pleased with itself. It was addressed to {Name}, from {Name}, and it said: KEEP GOING.",
                "Then the light began to thin. The fire stood unlit. The cushions were laid out in a sad, empty circle. If the warning was not posted before moonrise, this morning would stay exactly as it was. The sore foot would be sore for ever. It would stay sore in the past. Nobody there could rub it better."
            ],
            "helper": [
                "{helper} picked up one of the fallen letters, and turned it over. {HShe} put it gently back where it lay. \"The old postbox was carried away to be mended,\" {hshe} said. \"The letters in it went into a sack. The sack had a hole in the corner. The hole was small as a mouse's door. The man lost one at every corner, poor fellow, and never knew.\" \"Then the letters are not lost,\" said {Name} slowly. \"They are the road he walked, dropped one by one. Follow the fallen letters, and they lead to wherever he put the postbox down.\"",
                "{helper} read the address on a fallen letter, and nodded slowly. \"Yesterday,\" {hshe} said. \"In wobbly writing. You are on the right road. Nobody writes to Yesterday by accident.\" \"Yesterday letters, spilled along the road,\" said {Name}. \"They fell while the postbox was being carried away. So they do not lead back to its corner. They lead on, to wherever it was carried. We follow them forwards.\""
            ],
            "helperFound": "{helper} spread the letters out along the path and studied them. \"Not a muddle at all,\" said {helper}. \"Look at the dates. Every letter is one day older than the one before it. They run all the way along, like stepping stones in a row.\" \"Stepping stones made of days!\" said {Name}. \"Then the letters are a path, and a path has two ends. Follow the dates towards today, one by one, and the very last step lands at the postbox itself!\" \"Yesterday at one end and today at the other,\" said {helper}. \"And you walked it the right way round.\"",
            "solve": [
                "{Name} followed the trail of letters, all the way to {snug}. There stood the old postbox, freshly mended. Its mouth was open, like a yawn. {Name} wrote the warning in {his} best writing. DEAR STORYTELLER, MIND THE LOOSE STONE BY THE GATE THIS MORNING. LOVE FROM TONIGHT. In it went, with a soft whoomph, like a sigh going backwards. And that evening, the storyteller arrived at the fire with two good feet, saying, \"Funniest thing. I stepped clean over that stone, as if somebody had warned me in a dream.\" \"A warning is never late, if it travels far enough back,\" said {Name}.",
                "{Name} followed the trail of letters, all the way to {high}. There stood the old postbox, left there while it was mended. {Name} wrote the warning in {his} best writing. DEAR STORYTELLER, MIND THE LOOSE STONE BY THE GATE THIS MORNING. LOVE FROM TONIGHT. In it went, with a soft whoomph, like a sigh going backwards. When the storyteller came to the fire that night, the foot was not sore at all. There was a neat chalk ring round the stone by the gate. The story went on for hours. \"A warning is never late, if it travels far enough back,\" said {Name}."
            ],
            "strong": "The postman's cart had tipped over at {bridge}. Its whole load of letter-sacks spilled across the path. The sacks were far too heavy to drag. The sacks were far too full to climb over. {Name} lifted them one by one, with {his} super strength. {Name} stacked them neatly at the side. Not one of them was addressed to today.",
            "fly": "{Name} flew up high and looked down over {place}. The dropped letters made a dotted line across the ground. Dot, dot, dot. It looked like the start of a picture, waiting to be joined up. The dots led away from the old corner. They led off towards somewhere new. \"It is a map,\" {he} said, \"drawn by accident.\" And {he} floated gently back down.",
            "flyEarly": "{Name} flew up high and looked down over {place}. Far below, there were pale dots scattered across the ground. The dots were too small to read. There were too many to be an accident. All of them were drifting away from the old corner. They were drifting towards somewhere new. \"Something has been dropping things,\" {he} said, and floated gently back down.",
            "setbackAfter": [1, 2],
            "papa": "{papa} wrote a letter to {papa}, from {papa}. {PapaHe} posted it in an ordinary postbox, to see what would happen. DEAR ME, it said. DO NOT EAT THE THIRD BISCUIT. \"It will arrive tomorrow,\" said {papa} sadly. \"That is exactly one day too late to do me any good at all.\"",
            "ages": [
                "junior",
                "older"
            ],
            "keep": "warning"
        },
        shrinkgiant: {
            "label": "The Shrinking Giant",
            "emoji": "👣",
            "title": "{Name} and the Shrinking Giant",
            "part": "Finding the giant?",
            "waitFor": "the giant to be found",
            "hard": "The footprints were shrinking, the party was waiting, and the guest of honour was nowhere to be found.",
            "step": "a line of enormous footprints",
            "powerStep": "a deep, gentle humming, coming from somewhere close by",
            "steps": [
                "a line of enormous footprints",
                "a long line of enormous footprints"
            ],
            "refrain": [
                "\"Stomp, stomp, stomp, the prints are small,\" said {Name}. \"But the giant is the biggest of all!\"",
                "\"Stomp, stomp, stomp, the prints are small,\" said {Name}, very quietly. \"Is the giant shrinking, toes and all?\"",
                "\"Stomp, stomp, stomp, the prints are small!\" sang {NameAll}. \"But the giant is the biggest of all!\""
            ],
            "start": [
                "Just after tea, there was a rumble of worrying news {inPlace}. Tonight there was to be a surprise party. The party was for the giant with the long silver beard. There would be cake, and banners, and a band. But the giant had gone out for an evening walk. The giant had not come back. If {Name} could not find the giant before moonrise, the party would have no guest of honour. The giant would think nobody had remembered at all.",
                "That evening, {Name} was helping to hang the banners {inPlace}. The banners were for a surprise party. The party was for the giant with the long silver beard. Then word came: the giant had gone walking. The giant had not come back. The party could not start without the guest of honour. \"A giant cannot simply vanish,\" said {Name}. \"Giants are far too big to vanish.\""
            ],
            "search": [
                "{Name} searched {inPlace} the way trackers do: by {spot1}, behind {spot2}, and near {spot3}. {He} was looking for the giant's footprints. {He} looked for a print as long as a boat. {He} looked for a bent sapling, and a flattened bush. The ground at the start of the trail told nothing clearly. The party had scuffed it all.",
                "Then {Name} found {step}, marching away in a great, confident line, each print as long as a boat. And a smell of warm cake drifted past, but that was probably somebody's tea. {He} followed the prints happily for ten whole steps, and then stopped, and stared. The prints were getting smaller.",
                "So {Name} measured the prints, the scientific way, with a stick. Boat-long, at the start. Bed-long, a little further on. Bath-long, further still. The prints were getting shorter, steadily and seriously. The heel marks were fading as they went, lighter and lighter. And the smell of warm cake drifted past again, stronger now, but {Name} was busy measuring."
            ],
            "helperLate": true,
            "setbackAfter": [1],
            "papaAfter": ["are not a shrinking giant's prints|not a shrinking giant|whole giant's, creeping"],
            "flyAfter": "marching away in a great, confident line",
            "at": {"park": {"search": ["{Name} searched {inPlace} the way trackers do: by {spot1}, behind {spot2}, and near {spot3}. {He} was looking for the giant's footprints. From the bandstand, the band was practising for the party. The band played the same tune twice. Then came a wrong note, and a laugh. Then came the tune again. {He} looked for a print as long as a boat. {He} looked for a bent sapling, and a flattened bush. The ground at the start of the trail told nothing clearly. The party had scuffed it all.", "Then {Name} found {step}, marching away in a great, confident line, each print as long as a boat. And a smell of warm cake drifted past, but that was probably somebody's tea. {He} followed the prints happily for ten whole steps, and then stopped, and stared. The prints were getting smaller.", "So {Name} measured the prints, the scientific way, with a stick. Boat-long, at the start. Bed-long, a little further on. Bath-long, further still. The prints were getting shorter, steadily and seriously. The heel marks were fading as they went, lighter and lighter. And the smell of warm cake drifted past again, stronger now, but {Name} was busy measuring."]}},
            "setback": [
                "Then the prints changed their shape as well as their size. The heels vanished. Then the middles vanished. Until all that was left was a line of round toe prints. The prints were no bigger than dinner plates. They tiptoed along, as if the ground were asleep. The ground must not be woken.",
                "{Name} searched all the small places. The giant might have shrunk to the size of a mouse. {Name} searched by {spot2The} again, and in every nook and cranny. Once, {Name} searched inside a teapot, very politely. There was no giant anywhere, of any size at all.",
                "Then the light began to thin. The party stood ready. The band warmed up its instruments, and put them down again. If the giant was not found by moonrise, the surprise would melt like ice cream. The giant would go to bed, thinking the whole place had forgotten."
            ],
            "helper": [
                "{helper} studied the smallest print for a long time. \"My grandchildren's prints are all over my garden,\" {hshe} said. \"When they run, the whole foot lands, heel and all. When they creep downstairs to peek at their presents, only the front of the foot lands. The prints look half the size. The prints look twice as quiet.\" \"Half the size, and twice as quiet,\" said {Name} slowly. \"These are not a shrinking giant's prints. They are a whole giant's, creeping.\"",
                "{helper} looked at the toe prints, and then looked all around, up and down the path. \"Somebody has been carrying chairs in the dark,\" {hshe} said. \"I found one this morning, left behind by {spot2}. I found a paper streamer in a bush. There was not a soul anywhere about.\" \"Chairs in the dark, and a streamer in a bush,\" said {Name}. \"Somebody is getting ready for something. And doing it as quietly as the giant is walking.\""
            ],
            "helperFound": "{helper} bent down for a closer look at the footprints. \"Queer,\" said {helper}. \"The toes dig deep, and the heels barely touch at all. And the steps between them get shorter, though the feet stay the same size.\" \"Toes down, heels up,\" said {Name}. \"That's tiptoeing! The footprints only look smaller because he is creeping. He isn't shrinking at all. He is keeping a secret, and giants only creep when the secret is a happy one!\" \"Creeping, at his size, and nobody guessed,\" said {helper}. \"Whatever waits at the end of this trail, he thinks it is worth being quiet for.\"",
            "solve": [
                "{Name} followed the toe prints, on tiptoe to match. They led all the way to {snug}. There was the giant, silver beard and all. The giant was up on tiptoe. The giant was peeking over it at the party. The giant was trying not to be seen spoiling it. And there, quite close now, was the smell of warm cake. \"You could smell it!\" said {Name}. \"That is what you were tiptoeing towards!\" \"Is it, is it for me?\" said the giant. \"SURPRISE!\" shouted {Name}. The band struck up. The giant cried two enormous happy tears, one from each eye. The giant was the biggest guest of honour there has ever been. \"You cannot measure a giant by his footprints,\" said {Name}.",
                "{Name} followed the toe prints on, and on. They led all the way to the edge of the party clearing. There was the giant, silver beard and all. The giant stood on tiptoe. The giant craned to see the party lights. And there, quite close now, was the smell of warm cake. \"There you are!\" said {Name}. \"We followed your prints, all the way!\" \"I heard music,\" said the giant, a little shyly. \"I hoped it might be for me.\" {Name} led the giant in, step by careful step, and the moment they arrived, everybody shouted SURPRISE! And the giant laughed a laugh as big as a thunderstorm clearing. \"You cannot measure a giant by his footprints,\" said {Name}."
            ],
            "strong": "An enormous picnic basket had been left at {bridge}. It lay right across the path. The basket was for the party. It was full, and heavy as a small hill. {Name} lifted it with {his} super strength. {He} carried it to one side, and set it down without squashing a single sandwich.",
            "fly": "{Name} flew up high and looked down over {place}. The footprints made a trail. The trail curled across the ground. First it was enormous, then smaller, then smallest. It curled like the shell of a snail. Every size of footprint was heading the same way. \"Shrinking, but going somewhere on purpose,\" {he} said, and floated gently back down.",
            "papa": "{papa} walked through a patch of dust twice. {PapaHe} walked once flat-footed, and once on tiptoe. The tiptoe prints were half the size. They were twice as sneaky. \"Same feet,\" said {papa}, looking back at them. \"Different walking.\"",
            "ages": [
                "junior",
                "older"
            ],
            "keep": "giant"
        },
        shadow: {
            "label": "The Runaway Shadow",
            "emoji": "🕯️",
            "title": "{Name} and the Runaway Shadow",
            "part": "Finding the runaway shadow?",
            "waitFor": "the runaway shadow to be found",
            "hard": "The runaway shadow was growing paler, moonrise was coming, and nobody could catch a shadow in a blanket.",
            "step": "a shadow standing all alone",
            "powerStep": "the runaway shadow, leaning over as if it were pointing",
            "steps": [
                "a shadow standing all alone",
                "a long shadow standing all alone"
            ],
            "refrain": [
                "\"Shadow, shadow, all alone,\" said {Name}. \"Come back, come back, follow me home!\"",
                "\"Shadow, shadow, all alone,\" said {Name}, very quietly. \"Moonrise is coming, oh, follow me home!\"",
                "\"Shadow, shadow, never alone!\" sang {NameAll}. \"Safe with your somebody, all the way home!\""
            ],
            "start": [
                "There was whispered and worrying news {inPlace}: the lamp-lighter's shadow had run away. It had been seen dancing by {spot1}. Nobody was anywhere near it. It danced in little stops and starts, quick, then slow. It danced like a flag in a gusty wind. But the evening was perfectly still. If {Name} could not coax it back before moonrise, it would fade away to nothing. The lamp-lighter would be shadowless, and lopsided, for ever."
            ],
            "search": [
                "{Name} searched {inPlace} by watching the ground, which is where shadows live. {He} searched by {spot1}, behind {spot2}, and near {spot3}. {He} found a great many shadows. But every single one of them had somebody standing at the top of it.",
                "Then, by {spot3}, {Name} stopped. There was {step}, waving one long arm, with nobody at the top of it at all. {He} looked all round, twice. Nobody. Just the shadow, doing a small, lonely dance.",
                "Then {Name} did a sensible, scientific thing, and lined the shadows up. {Name} stood in the light, and checked them one by one. This one stretched towards {spot1}. That one stretched towards {spot1} too. But one stretched quite the other way. \"Shadows point away from their light,\" said {Name} slowly. \"So whose light is that one pointing away from?\""
            ],
            "setback": [
                "Every time {Name} crept close to the runaway shadow, it melted quietly away. A moment later, it was somewhere else entirely. It waved in little stops and starts, quick, then slow. Nobody could feel a breath of wind. It was always exactly as far away as it had been before.",
                "{Name} went off and came back with a big blanket. {He} flung it over the shadow, to catch it like a net. But when {he} lifted the blanket, the shadow was on top of it, waving. You cannot catch a shadow. You can only cover it for a moment.",
                "Then the light began to thin, and the runaway shadow grew paler and paler at the edges. If moonrise came and it was still lost, there would be nothing left of it but a smudge."
            ],
            "setbackAfter": [1, 2],
            "helper": [
                "{helper} looked at the runaway shadow for a long moment, and nodded slowly. \"That is a tidy shadow,\" {hshe} said. \"Sharp all round the edges, as if it had been cut out with scissors. Far-off light makes soft, blurry shadows. Sharp ones are made close by.\" \"Sharp means close,\" said {Name}. \"Then whatever is making it is close by too. A light of its own, standing somewhere near, and forgotten.\"",
                "{helper} stood in the lamplight to talk. \"Watch a moment,\" {hshe} said, and walked slowly past the great lamp, lantern in hand. And {Name} watched the lantern's shadow swing and wander, quite separate from the steady shadow the lamp made. \"Two,\" said {Name}. \"You have two. One from the lamp, standing still, and one from your lantern, wandering as you walk. The lamp-lighter's shadow never ran away. It belongs to some other light, standing all alone somewhere.\""
            ],
            "helperFound": "{helper} stood and watched the shadow for a while. \"It never does what you do,\" said {helper} at last. \"Wave, and it does not wave back. But it leans, always the same way, that way. It is as if something bright were standing there, out of sight, pushing it out.\" \"A shadow is only a light with something standing in its way,\" said {Name}. \"This one is being made over there.\" \"Follow it home, and what we find at the end of it is not a person. It is the light that made it!\" \"All that chasing,\" said {helper}, \"and it was never running away. It was pointing.\"",
            "solve": [
                "{Name} stood the lamp-lighter in the lamplight. \"There,\" said {Name}. \"Two lights, two shadows. It was never running away. It was only standing where the second light put it.\" The second light was a lantern in {snug}. It had been forgotten since teatime. Its flame flickered and wobbled. It flickered quick, then slow, then quick again. \"The waving!\" said {Name}. \"It was the lantern all along, flickering to be noticed!\" {Name} set it beside the great lamp, safe and sheltered. Its flame stood steady, the shadow lay still, and the lamp-lighter was whole again. The lamp-lighter patted his shadow, the way you pat a dog that has come home. \"Stay,\" he said. And it did. \"Follow a shadow home, and you will find a light,\" said {Name}.",
                "{Name} followed the runaway shadow backwards, all the way to {high}. There was the second light. It was a little lantern, left burning and forgotten. Its flame flickered and wobbled up there. It flickered quick, then slow, then quick again. \"The waving!\" said {Name}. \"It was the lantern all along, flickering to be noticed!\" {He} carried it down and set it beside the great lamp, safe and sheltered. Its flame stood steady. The shadow slid home across the ground. It settled into its proper place at his feet. It settled neat as a puzzle piece, and lay still. The lamp-lighter danced a small dance, and the shadow danced it too, exactly underneath, where a shadow belongs. Then the lamp-lighter patted his shadow, the way you pat a dog that has come home. \"Stay,\" he said. And it did. \"Follow a shadow home, and you will find a light,\" said {Name}."
            ],
            "strong": "The great lamp at {bridge} had toppled over and lay dark and heavy across the path. {Name} lifted it with {his} super strength. {Name} set it upright and steady. Just then, the lamp-lighter came hurrying up. He had seen his lamp going up. {Name} stood back, while the lamp-lighter lit it. The light spread out over everything, like a yawn.",
            "fly": "{Name} flew up high and looked down over {place}. Every shadow down there was short and neat. One shadow was not. The runaway shadow was stretched out, long and thin. It was stretched the way a shadow stretches. It had wandered a long way from the lamp-lighter who owned it. \"It has wandered a long way from him,\" {he} said, and floated gently back down.",
            "papa": "{papa} stood under the lamp. {PapaHe} turned round slowly, three times. {Name} watched the shadow swing round. It swung like the hand of a clock. \"One light, one shadow, and it follows me everywhere,\" said {papa}. \"That is how shadows behave.\"",
            "ages": [
                "junior",
                "older"
            ],
            "keep": "shadow"
        },
        recipe: {
            "label": "The Blank Recipe",
            "emoji": "🧁",
            "title": "{Name} and the Blank Recipe",
            "part": "Finding the secret ingredient?",
            "waitFor": "the secret ingredient to be found",
            "hard": "The page was blank, the bowls were ready, and moonrise was coming with no secret in the cake.",
            "step": "a blank recipe page",
            "powerStep": "one faint, lemony smell, hanging in the air",
            "steps": [
                "a blank recipe page",
                "a smooth blank recipe page"
            ],
            "refrain": [
                "\"Turn the page, turn the page, let {meUs} take a look,\" said {Name}. \"Secret, secret, hiding in the book!\"",
                "\"Turn the page, turn the page, let {meUs} take a look,\" said {Name}, very quietly. \"Secret, secret, still hiding in the book!\"",
                "\"Turned the page, turned the page, and {weI} took a look!\" sang {NameAll}. \"Secret, secret, out of the book!\""
            ],
            "start": [
                "Just after tea, there was a delicious smell and a dreadful muddle {inPlace}. Tonight was the Night of the Big Bake. The sleepy cake could not be finished. The first Cook's recipe ended with the words ADD THE SECRET INGREDIENT. Nobody alive knew what it was. Right at the back of the book was a page. The page had nothing on it at all. It had only one brownish mark, like an old watermark. If the cake was not baked before moonrise, there would be no sleepy cake. Nobody would dream a single dream, all night. Everyone knew that {snug} was the cosiest place {inPlace}.",
                "{Name} had been chosen to help with the Big Bake {inPlace}. The bowls were ready, and the spoons were ready. The first Cook's recipe book lay open at one page. The page said ADD THE SECRET INGREDIENT, in enormous letters. Underneath was a great empty space, and nothing else at all. \"A space is not an ingredient,\" said {Name}. Everyone knew that {snug} was the cosiest place {inPlace}. Right at the back of the book was a page. The page had nothing on it at all. It had only one brownish mark, like an old watermark. If the cake was not baked before moonrise, there would be no sleepy cake. Nobody would dream a single dream, all night."
            ],
            "search": [
                "{Name} searched {inPlace} the way cooks and detectives do. {Name} searched by {spot1}, and behind {spot2}. {Name} searched near {spot3}. {Name} opened jar after jar, tin after tin, pot after pot. There were jams, and beans, and a very surprising number of buttons, but no secret ingredient.",
                "Then {Name} went back to the recipe book. {Name} turned the pages, one by one. {Name} looked for a page that behaved differently. And there it lay, right at the back: {step}, pale and empty, except for the old brownish mark.",
                "Then {Name} tried reading the page in every way a page can be read. {Name} read it forwards, and backwards. {Name} read it sideways, and with one eye shut. {He} held it up, held it down, and shook it gently, in case the words were hiding. The page stayed blank, and ever so slightly smug."
            ],
            "at": {"mountain": {"search": ["{Name} searched {inPlace} the way cooks and detectives do. {Name} searched by {spot1}, and behind {spot2}. {Name} searched near {spot3}. {Name} opened jar after jar, tin after tin, pot after pot. In the climber's hut, the jars stood in a row. They stood on a shelf of rough wood. Rope lay coiled underneath. Somebody's boots were drying by the stove. There were jams, and beans, and a very surprising number of buttons, but no secret ingredient.", "Then {Name} went back to the recipe book. {Name} turned the pages, one by one. {Name} looked for a page that behaved differently. And there it lay, right at the back: {step}, pale and empty, except for the old brownish mark.", "Then {Name} tried reading the page in every way a page can be read. {Name} read it forwards, and backwards. {Name} read it sideways, and with one eye shut. {He} held it up to the bright mountain sky. {He} read it by eagle-light. The eagles soared round and round above it. Then {he} held it down, and shook it gently. The words might be hiding. The page stayed blank, and ever so slightly smug."]}},
            "setback": [
                "{Name} read the recipe aloud from the beginning, very slowly. The secret might be hiding in an ordinary word. Flour: check. Honey: check. Three yawns and a pinch of quiet: check. The list ended, and the secret was not in it.",
                "Then the light began to thin. The bowls stood ready. The empty cake tin sat waiting, like an open mouth. If the cake was not in the oven by moonrise, there would be no sleepy cake. There would be no dreams. There would be a great many disappointed yawns."
            ],
            "helper": [
                "{helper} looked at the blank page, and smiled a cook's smile. \"The first Cook kept that book away from the oven all her life,\" {hshe} said. \"Too warm for that book, she used to say. It would talk.\" \"It would talk,\" said {Name} slowly. \"Then the page is not empty. It is only keeping quiet. And if warmth makes it talk, warmth is what we try, gently. That is the way you would coax anything shy.\"",
                "{helper} was carrying a mug of something warm, and held it for a moment before setting it down. \"Funny thing,\" {hshe} said. \"Hold a cold page near a warm mug, and the page starts to look different. Almost as if it were remembering something.\""
            ],
            "helperFound": "{helper} held the page up to the light and turned it slowly. \"Not blank,\" said {helper}. \"Look closely. The paper shines in patches, as if something was written on it once and dried away to nothing.\" \"Written, then dried!\" said {Name}. \"That is what secret writing does. It hides while it is cold and dry, and it comes back when it is warmed. Warm the page, gently, and the recipe will tell us itself!\" \"A recipe that keeps its own secret until it is cooked a little,\" said {helper}. \"Whoever wrote it trusted the baker to be curious.\"",
            "solve": [
                "{Name} held the blank page in the warm lamplight, close but not too close, and waited. Slowly, slowly, brown letters bloomed across the page. They bloomed like toast browning. The first letter bloomed where the old mark had always been. \"The watermark!\" said {Name}. \"It was a word all along, just waiting for a little warmth!\" MOON-MINT, it said. IN THE JAR AT, and an arrow, pointing up. \"Up,\" said {Name}. \"To the highest place of all!\" And there, up at {high}, was the little jar, dusty and patient. {Name} climbed up, and up, and brought the little jar down. One spoonful went into the cake. The cake went into the oven. The smell that came out was the smell of dreams beginning. \"A blank page is only a secret that has not been warmed yet,\" said {Name}.",
                "{Name} pressed the blank page gently against a mug of hot chocolate, warm as warm, and watched. Brown letters crept across it, one by one. The first letter crept out where the old mark had always been. \"The watermark!\" said {Name}. \"It was a word all along, just waiting for a little warmth!\" THE SECRET, they said, SLEEPS WHERE IT LIKES BEST. \"Where it likes best,\" said {Name}. \"The cosiest place there is!\" {He} ran to {snug}, and there, tucked away, was a little jar labelled MOON-MINT in wobbly letters. One spoonful went into the cake, and by moonrise the whole place smelled of baking and bedtime. \"A blank page is only a secret that has not been warmed yet,\" said {Name}."
            ],
            "strong": "The big washing-up bowl, full to the brim with bubbles, was far too heavy for anyone to lift. {Name} lifted it with {his} super strength, and carried it steady as a table. Not one bubble so much as wobbled.",
            "fly": "{Name} flew up high and looked down over {place}. Below were all the jars, tins and pots. They were lined up like a small, shiny city. \"If I were a secret ingredient,\" {he} said, \"I would not hide in the open.\" And {he} floated gently back down.",
            "papa": "{papa} arrived with a flask of hot chocolate. {PapaHe} poured {Name} a mug, to warm {his} hands on. {PapaHe} held the recipe book open at the blank page. {PapaHe} held it very patiently, for as long as {Name} needed. \"Take your time,\" said {papa}. \"Secrets keep.\"",
            "ages": [
                "junior",
                "older"
            ],
            "keep": "ingredient",
            "stepSense": "smell"
        },
        echo: {
            "label": "The Echo",
            "emoji": "👻",
            "title": "{Name} and the Echo",
            "part": "Finding the night door key?",
            "waitFor": "the night door key to be found",
            "hard": "The voice knew every word {Name} said, the light was going, and the night door stood open.",
            "step": "an echo that answered twice",
            "powerStep": "a second voice, answering softly under the first",
            "steps": [
                "an echo that answered twice",
                "a strange echo that answered twice"
            ],
            "refrain": [
                "\"Call, call, who can it be?\" said {Name}. \"Voice in the dark, answer me!\"",
                "\"Call, call, who can it be?\" said {Name}, very quietly. \"Voice in the dark, answer me!\"",
                "\"Call, call, now I can see!\" sang {NameAll}. \"The voice in the dark was an echo of me!\""
            ],
            "start": [
                "Just after tea, there was hushed and worrying news {inPlace}. The little silver key of the night door was lost. If {Name} could not find it before moonrise, the night door could not be locked. The dark would keep wandering in and out all night. It would put its cold feet on everything.",
                "That evening, {Name} was helping to look for the little silver key. The key of the night door was lost somewhere {inPlace}. Then a voice spoke out of the shadows, by {spot1}. \"Who is there?\" called {Name}. \"There!\" answered the voice. \"Show yourself!\" called {Name}. \"Yourself!\" answered the voice, exactly like {Name}, only thinner."
            ],
            "search": [
                "{Name} searched {inPlace} by listening. Listening is searching with your eyes shut. {Name} searched by {spot1}, and behind {spot2}. {Name} searched near {spot3}, calling softly and listening hard. Mostly, nothing answered at all.",
                "Then {Name} called out near {spot3}: \"Is anyone there?\" And back came the answer, twice over: \"There... there!\" {He} had found {step}, and it seemed to come from two places at the same time.",
                "Then {Name} tried an experiment, because experiments are how you argue with a spooky thing. \"Hello, echo!\" {he} called. \"Echo!\" said the voice. \"Bananas!\" called {Name}. \"Bananas!\" said the voice, in exactly the same voice, only thinner and further away."
            ],
            "helperLate": true,
            "flyAfter": "not once but twice",
            "setback": [
                "{Name} heard the voice call from by {spot1}. {Name} hurried there, heart thumping. The shadows were empty. A moment later, the voice spoke from somewhere else entirely. It sounded as if it could be anywhere it liked.",
                "\"Stop following me!\" called {Name}, crossly. \"Following me!\" said the voice, at once. The voice could not start anything. It could only finish things, and somehow, that was the spookiest part of all.",
                "Then the light began to thin. The night door stood open. A cold little draught came wandering in. It put its cold feet on everything it passed. If the key was not found by moonrise, the draught would have the whole night to wander in."
            ],
            "helper": [
                "{helper} listened to the voice for a while, smiling. \"That is no ghost,\" {hshe} said. \"Listen.\" {Name} called out, and the answer came back twice: once, and then once more, smaller. \"One answer is a wall,\" said {Name} slowly. \"But two... two means something hollow, bouncing it again. And a hollow is just the right size for hiding a key!\" \"Your own voice, coming home the long way round,\" said {helper}. \"And you followed it.\"",
                "\"Answer me!\" called {Name}. And back came the voice, clear as a bell: \"Me!\" \"It only ever says the end of what you say,\" said {helper}. \"Then I'll end with something useful,\" said {Name}. \"It answers twice, so that isn't a voice at all. That's a place, talking!\" \"A place, talking,\" said {helper}. \"Well, I never.\""
            ],
            "helperFound": "{helper} called out once, softly, where {step} sounded strangest, and the answer came back twice. \"Twice,\" {hshe} said, puzzled. \"Your voice comes back twice just here, and nowhere else.\" \"Once is a wall,\" said {Name} slowly. \"So twice means something hollow, bouncing it again! A hollow, just the size of a hiding place!\" \"A place that talks back twice,\" said {helper}. \"I have heard it all my life, and never once asked why.\"",
            "solve": [
                "{Name} went back to the place where the echo doubled, and called out once, clearly: \"Key!\" \"Key... key!\" came the answer. The second, smaller answer came from a hollow, just the size of a hiding place. {Name} peeped into the hollow, and there, tucked deep inside it, was the little silver key, shining dully. {He} lifted it out, ran to the night door, and turned it in the lock: click. Locked, safe, and bedtime could begin. \"An echo that answers twice is a place, telling you where it lives,\" said {Name}.",
                "{Name} climbed up to {high}, where the echoes were clearest, and called down: \"Bedtime!\" \"Bedtime... bedtime!\" sang the dark. The second voice, the small one, was coming from a hollow. The hollow was just below, at the perfect height for hiding. {He} climbed down to it, reached in, and there was the little silver key. One turn in the night door's lock, click, and the wandering dark could wander no more. \"An echo that answers twice is a place, telling you where it lives,\" said {Name}."
            ],
            "strong": "A heavy fallen beam had blocked the old listening hollow at {bridge}. Every echo came out muffled and muddled. {Name} lifted it with {his} super strength, and set it down softly. The very next call came back clear and true.",
            "fly": "{Name} flew up high and called down over {place}: \"Hello!\" And two hellos came back, one a breath after the other, overlapping like a round in a song. \"It answers twice,\" {he} said, and floated gently back down.",
            "papa": "{papa} stood at {spot1} and called out in a big, round voice: \"Little key, little key!\" and then stood perfectly still while {Name} did the listening. \"A good caller,\" said {papa}, \"is like a lighthouse: loud when it matters, and never moving.\"",
            "ages": [
                "junior",
                "older"
            ],
            "keep": "key",
            "stepSense": "sound"
        },
        upsidedown: {
            "label": "The Upside-Down Map",
            "emoji": "🗺️",
            "title": "{Name} and the Upside-Down Map",
            "part": "Finding the bedtime bell?",
            "waitFor": "the bedtime bell to be found",
            "hard": "The map was backwards, and the light was going. And bedtime was coming with no bell to ring it in.",
            "step": "a little stone arrow",
            "powerStep": "a signpost standing on its head",
            "steps": [
                "a little stone arrow",
                "a mossy little stone arrow"
            ],
            "refrain": [
                "\"Show {meUs} the way, show {meUs} the way,\" said {Name}. \"Little lost bell, {weI} will find you today!\"",
                "\"Show {meUs} the way, show {meUs} the way,\" said {Name}, very quietly. \"Bedtime is coming, at the end of the day!\"",
                "\"{We} found the way, {weI} found the way!\" sang {NameAll}. \"Little gold bell, you are ringing today!\""
            ],
            "start": [
                "Just after tea, a very old map was delivered {inPlace}, smelling of dust and secrets. It showed the whole place, with an X by {spot1}, and underneath, in wobbly letters: THE BEDTIME BELL. And under that, a second line, wobblier still. {Name} could not read it at all, however hard {he} squinted. Long ago, the first Keeper had hidden the little golden bell. If {Name} could not find it before moonrise, nobody would hear the bedtime bell. Nobody would know when bedtime was.",
                "The map had been drawn a hundred years ago. The first Keeper of {place} drew it. The Keeper hid the little golden bedtime bell. The Keeper marked its place with an X. {Name} unfolded it eagerly, and frowned. On the map, {bridge} lay on quite the wrong side. Nothing at all was where the map said it should be. Under the X it said, in wobbly letters: THE BEDTIME BELL. And under that, a second line, wobblier still, that nobody could read."
            ],
            "search": [
                "{Name} searched {inPlace} the sensible way first, map or no map. {Name} searched by {spot1}, and behind {spot2}. {Name} searched near {spot3}, listening for the smallest tinkle. There were plenty of small sounds, but not one of them was a bell.",
                "Then {Name} followed the map exactly, step by step. Across {bridge}, past {spot2}, and straight to the X by {spot1}. {He} looked, and peered, and patted all around. There was nothing there at all. There was only {step}, pointing back the way {tThey} had come.",
                "Then {Name} sat down and compared the map with the real place, thing by thing. On the map, {spot3} stood where {spot1} ought to be, and {bridge} crossed in quite the wrong direction. For a moment, {Name} pictured the whole place upside down. It was like tipping a teapot up, to read the writing underneath. {Name} giggled at how silly it looked. \"It is all backwards,\" said {Name}. \"Every single thing.\""
            ],
            "setback": [
                "The writing on the map was the hardest part of all. {Name} turned the map sideways to read a wobbly label. The X jumped away to a whole new place. Turned it back, and the X jumped home again. Once, just for a moment, the wobbly second line almost stood up straight. Then it was wobbly again. {Name} could not catch it. Reading it was like trying to read a book on a merry-go-round.",
                "{Name} followed the map's path, in the map's own order. But {he} had only reached the third drawing when the path doubled back. It led straight back to where {tThey} had started. {Name} arrived very exactly. The whole search was still to do. The map's opening path was a perfect, useless little loop.",
                "Then the light began to thin, and somewhere far off, a clock struck the hour before bedtime. If the bell was not found by moonrise, there would be no bedtime bell at all. The whole place would stay up far too late. The whole place would be very grumpy in the morning."
            ],
            "helper": [
                "{helper} studied the map for a long moment. \"The first Keeper drew that map sitting on the far side of his table,\" {hshe} said. \"Everyone knew it. He liked to draw the place exactly as it lay. It lay in front of him. He never once turned the paper round.\" \"He drew it as it lay in front of him,\" said {Name} slowly. \"From his side of the table.\"",
            ],
            "papaAfter": ["Then the map has to turn|turn the map, not the world"],
            "helperFound": "{helper} looked from the little stone arrow to the map and back again. \"The arrow points that way, plain as plain,\" said {helper}. \"But the path drawn on your map points this way. One of them is upside down, and a stone cannot turn itself.\" \"Then the map has to turn!\" said {Name}. \"Once the drawn path points where the arrow points, everything turns the right way up. At last!\" \"The map was right all along,\" said {helper}. \"It was only being held wrong. The stone knew. Stones generally do.\"",
            "at": {"witchland": {"search": ["{Name} searched {inPlace} the sensible way first, map or no map. {Name} searched by {spot1}, and behind {spot2}. {Name} searched near {spot3}, listening for the smallest tinkle. Inside the cauldron, the bubbles rose and popped, plip, plip, plippety-plip. It was like a tiny orchestra tuning up under the lid. There were plenty of small sounds, but not one of them was a bell.", "Then {Name} followed the map exactly, step by step. Across {bridge}, past {spot2}, and straight to the X by {spot1}. {He} looked, and peered, and patted all around. There was nothing there at all. There was only {step}, pointing back the way {tThey} had come.", "Then {Name} sat down and compared the map with the real place, thing by thing. On the map, {spot3} stood where {spot1} ought to be, and {bridge} crossed in quite the wrong direction. For a moment, {Name} pictured the whole place upside down. It was like tipping a teapot up, to read the writing underneath. {Name} giggled at how silly it looked. \"It is all backwards,\" said {Name}. \"Every single thing.\""]}},
            "solve": [
                "{Name} turned the map upside down, and everything clicked into place, like a key turning. The spots stood in the right order, and {bridge} crossed the right way. The X sat squarely on {snug}. And the second line stood up straight at last. It said: IF YOU CAN READ THIS, RING TWICE. {Name} ran there and peeped in, and there was the little golden bell, bright as a polished penny. As {he} lifted it out, the little bell could not wait one second longer: ting! it went, all by itself. Then {Name} rang it twice, ting-a-ling, ting-a-ling. {Name} rang it just as the map had asked. From every corner of {place} came a great, sleepy sigh. Bedtime, at last. \"If nothing is where it should be, turn the map, not the world,\" said {Name}.",
                "{Name} laid the map flat. {Name} walked round to the other side of it. {Name} read it from there, and laughed out loud. From that side, everything was the right way up. And the second line stood up straight at last. It said: IF YOU CAN READ THIS, RING TWICE. The X pointed up, up, up to {high}. {He} climbed up to {high}. There was the little golden bell, waiting as patiently as a bell can wait. But the moment {he} reached for it, it could not wait one second longer: ting! it went, all by itself. Then {Name} rang it twice, ting-a-ling, ting-a-ling. {Name} rang it just as the map had asked. Then {Name} rang it all the way down. Everybody below could hear bedtime coming. \"If nothing is where it should be, turn the map, not the world,\" said {Name}."
            ],
            "strong": "The last marker stone on the mapmaker's path had tipped over. It lay face down, far too heavy to budge. {Name} lifted it with {his} super strength, and set it upright with a grunt of satisfaction. It was back where it belonged.",
            "fly": "{Name} flew up high and looked down over {place}. From above, {bridge} lay on the other side. Down there, {spot1} and {spot2} had quite swapped places. It was exactly as if the whole place had been turned. The place had been turned like a page. \"It is not the place that is wrong,\" {he} said, and floated gently back down.",
            "ages": [
                "junior",
                "older"
            ],
            "keep": "bell"
        },
        clockwork: {
            "label": "The Clockwork Mouse",
            "emoji": "🐭",
            "title": "{Name} and the Clockwork Mouse",
            "part": "Finding the clockwork mouse?",
            "waitFor": "the clockwork mouse to be found",
            "hard": "The tiny tracks went round and round in circles, and the ticking was getting fainter and slower.",
            "step": "a trail of tiny zigzag tracks",
            "powerStep": "a faint ticking, coming from somewhere ahead",
            "steps": [
                "a trail of tiny zigzag tracks",
                "a neat trail of tiny zigzag tracks"
            ],
            "refrain": [
                "\"Tick, tock, tick, can you hear the sound?\" said {Name}. \"Little mouse, little mouse, where are you bound?\"",
                "\"Tick, tock, tick, it is a fainter sound,\" said {Name}, very quietly. \"Little mouse, little mouse, where are you bound?\"",
                "\"Tick, tock, tick, you are safe and sound!\" sang {NameAll}. \"Little mouse, little mouse, homeward bound!\""
            ],
            "start": [
                "Just after supper, there was worrying news {inPlace}. The little clockwork mouse carries the bedtime goodnight notes. The mouse had a tiny scarf, knotted on one side. Now the mouse could only turn left. If {Name} could not find it before its key ran down, it would stop. It would stop wherever it stopped. It would be all alone in the dark.",
                "That evening, {Name} saw the little clockwork mouse set off. It was on its Bedtime Round. A tiny scarf was knotted on one side of it. {Name} watched it turn left, and left, and left again. It vanished {inPlace}. It was going round and round, instead of straight home."
            ],
            "search": [
                "{Name} searched {inPlace} properly, the way detectives do. The search went by {spot1}, and behind {spot2}. It went near every small sound. Each sound turned out to be something else. One was a clicking beetle. One was a chiming bell. One was somebody's heart, going thump with excitement.",
                "Then {Name} stopped following sounds, and started following signs instead. There, crossing {bridge}, was {step}. It ran neat as stitching. It turned left, and left, and left again.",
                "Then {Name} stood very still and listened with both ears. A faint ticking came from near {spot3}. Then it faded. Then it came again, from somewhere completely different. The mouse might be walking in a great big ring. It might be passing every side of the ring in turn."
            ],
            "setbackAfter": [1, 3],
            "flyEarly": "{Name} flew up high, and hung in the air, listening. From up there, the ticking came and went, like a thread in the wind. Three ticks sounded, clear as bells. Then came nothing. Then came three more, from somewhere {he} could not place. It told {him} the mouse was still going. It told {him} nothing about where it had been, or where it was going. It said nothing about what shape its road was making. {He} floated gently back down.",
            "papaAfter": ["It's running round|Then chasing it is no use|Then it keeps coming back to the same places", "started following signs instead"],
            "setback": [
                "{Name} followed {step} at a brisk trot. Then {Name} followed at a hopeful run. Then came the exact speed of somebody arriving somewhere completely wrong. {Name} was back at {spot1}, where the search had started. The tracks marched on past, as if nothing had happened.",
                "Then, all at once, the ticking stopped. {Name} held {his} breath and counted ten whole seconds of silence. Then, far away and very faint, it started again, slower than before. The key was running down.",
                "The tiny tracks crossed over themselves, again and again. {Name} followed the same loop twice, without knowing. Then {spot3} came round for the second time. It came round from the wrong side. Only then did {Name} realise."
            ],
            "helper": [
                "{helper} listened to the story. \"That mouse has gone past us twice now,\" {hshe} said. \"It was in a hurry to get somewhere it had already been.\" \"Then it isn't running away,\" said {Name}. \"It's running round! And a circle always comes back to where it has been.\" \"Ha!\" said {helper}. \"You are the first chaser who ever stopped to think.\"",
                "{helper} sat down for a rest, and would not chase another step. \"That mouse has gone past this very spot twice,\" {hshe} said kindly. \"Once on our way here, and once just now. Chasing is a young person's game, and I am done with it.\" \"Past here twice!\" said {Name}. \"Then chasing it is no use at all. A circle always comes back to where it has been.\" \"It does,\" said {helper}. \"You are the first chaser who worked it out.\""
            ],
            "helperFound": "{helper} bent over {step} beside {Name}. \"Look how it curves,\" {hshe} said. \"It has crossed its own tracks three times, just here.\" \"Crossed its own tracks!\" said {Name}. \"Then it keeps coming back to the same places. I don't have to find it. I have to be in one of its places when it comes back.\" \"It's all written in the tracks,\" said {helper}. \"Every word of it.\"",
            "solve": [
                "{Name} stopped running. {Name} picked the place where the tracks crossed thickest. The place was by {spot3}. {Name} sat down there to wait, quiet as a stone. Round came the ticking, nearer and nearer. Round came the mouse, turning left. It came straight to {Name}. {Name} scooped it up, as gently as an egg. {He} untied the draggy scarf. {He} wound the key up tight. {He} set the mouse down, facing home. Off it ran, straight as a ruler, with its tail high. Every goodnight note on its round was delivered after all. \"Good things come round,\" said {Name}.",
                "\"{We} shall go the lazy way,\" said {Name}. And {he} set off round the loop the opposite way, against the tracks. Halfway round, a ticking came towards {tThem}. It was the little clockwork mouse, turning left as always, on its way to meet {tThem}. {Name} gathered it up and untied the scarf. {Name} wound the key up tight. The mouse ran home in a line so straight. It looked surprised at itself. Every goodnight note on its round was delivered after all. \"Good things come round,\" said {Name}."
            ],
            "strong": "A heavy fallen beam blocked the way at {bridge}. {Name} lifted it with {his} super strength. {Name} held it steady, while a faint ticking went on somewhere beyond. Then {Name} set it down softly, well out of the way.",
            "fly": "{Name} flew up high and looked down at the tracks below. The tracks ran loop upon loop upon loop. They crossed and re-crossed. They looked like the scribbles of a very determined spider. \"It is not running away in lines at all,\" {he} said, and floated gently back down.",
            "papa": "{papa} brought a cushion and a flask of hot chocolate. {PapaHe} sat down a little way off, where {papaHe} could see the crossing-places. From there, {papaHe} kept watch. {PapaHe} never once called out. {PapaHe} understood about waiting quietly, for small clockwork things.",
            "ages": [
                "junior",
                "older"
            ],
            "keep": "mouse"
        },
        comet: {
            "label": "The Backwards Comet",
            "emoji": "☄️",
            "title": "{Name} and the Backwards Comet",
            "part": "Finding the little comet?",
            "waitFor": "the little comet to be found",
            "hard": "The moon was climbing fast, and the little comet's light was fading. The spark trail seemed to point the wrong way.",
            "step": "a trail of silver sparks",
            "powerStep": "one bright spark, winking in the shadows",
            "steps": [
                "a trail of silver sparks",
                "a warm trail of silver sparks"
            ],
            "refrain": [
                "\"Trail of silver, spark and gleam,\" said {Name}. \"Find the comet, chase the dream!\"",
                "\"Trail of silver, spark and gleam,\" said {Name}, very quietly. \"Find the comet, chase the dream.\"",
                "\"Trail of silver, spark and gleam,\" sang {NameAll}. \"Found the comet, bright as a dream!\""
            ],
            "start": [
                "Just after tea, alarming news arrived. The little comet pulls the first starlight across the sky. It had slipped its silver harness and shot past {bridge}. It had hidden somewhere {inPlace}. If {Name} could not find it before moonrise, the sky would manage without its brightest beginner.",
                "{Name} heard three tiny sneezes overhead. Then came a shower of silver sparks. Then came a very embarrassed silence. The little comet had come down far too fast. It had lost its nerve. It had hidden {inPlace}. Its tail was tucked under itself, like a frightened cat."
            ],
            "search": [
                "{Name} searched {inPlace} properly, the way detectives do. The search went by {spot1}, and behind {spot2}. It went inside every shadow that looked even slightly comet-shaped. But every sparkle turned out to be something else. One was a shiny pebble. One was a lamp. One was an extremely pleased beetle.",
                "Then {Name} stopped walking and started noticing. Noticing is often the cleverer half of searching. Ahead, {step} stretched away towards {spot3}. It twinkled, as if it were pointing with great confidence.",
                "{Name} tried calling in a voice suitable for comets, royalty, and cats stuck up trees: \"Little comet! {We} come in peace, and {weI} have brought a blanket!\" Only the echo answered, plus a small sneeze from nowhere in particular, which was encouraging and completely unhelpful."
            ],
            "helperLate": true,
            "setbackAfter": [1, 2],
            "flyEarly": "{Name} flew up high, and looked down over the dark. The sparks showed from up there, but only just. There was a glint, and a glint. Then came a long stretch of nothing. Then came a glint again. They were too small to join into any shape. They were too far apart, as well. If they were saying something, the sky was too high to hear it in. {He} floated gently back down.",
            "setback": [
                "Then the light began to thin over {bridge}, and {step} faded. Only every third spark still winked. If {Name} waited much longer, the little comet would be too sleepy to fly. It would have to spend the night away from home.",
                "{Name} followed {step} at a brisk trot. Then {Name} followed at a hopeful run. Then came the exact speed of somebody arriving somewhere completely wrong. There was a notice board, and a locked gate. There was a view of the very place {tThey} had started from.",
                "At {spot2} came a tremendous sneeze, achoo! and a puff of silver dust burst out. By the time {Name} reached the spot, the little comet had gone. It had sneezed itself somewhere else. It left only warm air behind. The air smelled faintly of toasted marshmallow."
            ],
            "helper": [
                "{helper} had brought a lantern and a long scarf. \"I found the far end of your sparkle trail,\" {hshe} said. \"The sparks there do not fade out, the way the end of a trail should. They stop all of a heap, thick and bright, like a sentence that ran out. Trails end in whispers, mostly. A heap is where something started.\" \"A heap is not an ending,\" said {Name} slowly. \"It is a beginning, wearing ending's clothes. This trail starts at its far end. It was laid backwards!\"",
                "{helper} brushed sparks off {hhis} sleeves. \"I followed your trail a little way, the way anyone would,\" {hshe} said. \"And the further I went, the older the sparks looked. Cooler, and dimmer, and more spread about. Fresh sparks are bright and close and warm, and I was not walking towards anything fresh.\" \"You were walking into yesterday,\" said {Name}. \"The sparks grow older the way everyone walks. So everyone walks the wrong way. The fresh end is the start of it. We follow it backwards, from old to new!\""
            ],
            "helperFound": "{helper} stopped where {step} ended, and looked at the shining. \"Look at that,\" said {helper}. \"A trail should fade away, little by little. This one stops all at once, just here.\" \"Stops all at once!\" said {Name}. \"Then this isn't the end of the trail. It's the beginning, laid backwards! A frightened comet lays its sparks the wrong way round. The way home to it is the way the sparks came!\" \"A story told backwards,\" said {helper}, \"and you have just read it from the first page.\"",
            "solve": [
                "{Name} turned round and followed {step} backwards. The trail went past {spot3} and {spot2}. The sparks grew brighter. They stopped at {snug}. There sat the little comet, tail first, nose last. It pretended to be a very sparkly stone. \"I was not hiding,\" it said. \"I was practising being lost.\" {Name} sat beside it until the trembling stopped. Then {Name} pointed gently skywards. With a hiccup and a brave wiggle, it rose into the dark. It drew one silver line, all the way home. \"Backwards is a way home too,\" said {Name}.",
                "{Name} followed the trail the other way, up to {high}. The sparks were thickening under {tTheir} feet. Behind a curtain of sparks sat the little comet. It held its own tail like a teddy. \"The dark is very big,\" it whispered. \"Then stay close to my light,\" said {Name}. And {leadPoss} brave voice was light enough for both of them. That turned out to be close enough. The comet practised three small loops. Then it practised one enormous one. It streaked home, with its tail streaming properly behind it. \"Backwards is a way home too,\" said {Name}."
            ],
            "strong": "A fallen star-beam blocked the way at {bridge}. It was as long as a bus. {Name} lifted it with {his} super strength. {Name} held it while the sparks streamed past underneath. Then {Name} set it down, so gently. Not one spark was squashed.",
            "fly": "{Name} flew up above {place}. {Name} did not follow the trail forwards, like everyone else. {Name} looked down instead. {Name} looked for where the sparks stopped being a line. There, the sparks started being a pool.",
            "papa": "{papa} arrived with a flask of hot chocolate. {PapaHe} asked no questions at all. {PapaHe} climbed up to {high} with {Name}. They searched for sparks from above. {PapaHe} was as steady as a lighthouse. {PapaHe} pretended not to mind the view.",
            "ages": [
                "junior",
                "older",
                "adult"
            ]
        },
        teddy: {
            label: "Lost Teddy",
            emoji: "🧸",
            title: "{Name} and the Lost Teddy",
            songFor: "a search",   // V4.83: the refrain's introduction names the undertaking (Laurence's reader pass), never the blanket "journey"
            "ages": [
                "little",
                "junior",
                "older"
            ],
            start: [
                "{Name} had brought Mr Buttons along. But when {he} turned round, Mr Buttons was gone! \"Oh dear,\" said {Name}. \"Don't worry, Mr Buttons. We're coming to find you.\"",   // V4.49: no joint bringing - the old line had the party bring "their favourite teddy along", but the boarding paragraph names one carrier (Mr Buttons, the lead hero's teddy, under the lead hero's arm); a party does not jointly own or carry him, and at the museum this start no longer appears at all (the museum always tells its own telling now)
                "{Name} sat down to rest, with Mr Buttons, {leadPoss} soft old teddy with one button eye, beside {him}. {He} closed {his} eyes, just for a moment. Then {he} reached out to give Mr Buttons a little squeeze. But the teddy wasn't there. \"He must be somewhere close by,\" said {Name} bravely. \"I'll find him before bedtime.\""
            ],
            search: [
                "{Name} looked all round {spot1}, high and low. No sign of Mr Buttons. {He} peeped round {spot2}. No sign there either. {He} even checked near {spot3}, just in case. \"Mr Buttons!\" {he} called softly. \"Where are you?\" {sound}"
            ],
            helper: [
                ["{helper} had been searching too, up and down, and now {hshe} came back from {snug}. \"I glimpsed something there,\" {hshe} said. \"Something small and brown, tucked away where I could not quite see it.\"", "\"Small and brown,\" said {Name}, \"and tucked away in the cosy place. That is Mr Buttons, waiting to be found!\""],   // V4.68: the hero's deduction stands in its own paragraph, not run onto the end of the helper's speech (V4.67 comparison, L1)
            ],
            solve: [
                "And there he was! Mr Buttons was sitting by {snug}, as if he had been waiting all along. {Name} scooped him up and gave him the biggest, squeeziest hug. \"We're all together again!\" said {Name}.",
                "There, all snuggled up by {snug}, was Mr Buttons! He looked very comfy indeed. \"You found a cosy spot, didn't you?\" laughed {NameAll}. {He} hugged him tight, and tucked Mr Buttons under {leadPoss} arm, right where he belonged."
            ],
            powerStep: "a little trail of brown fluff, leading towards {snug}",   // V4.19: friend and power beats point at this, never at the plotted step - plot 2's step is a footprint trail the story itself ends, and a beat that "found" more footprints after the trail stopped contradicted it and dangled (Phase 3, random round 3)   // V4.37: the trail leads towards the snug, where the helper's glimpse and the find both are, so a pointing beat pays off instead of dangling on an unidentified "something small" (Laurence's third Report to Muse)
            step: "a little button, shining on the ground, just like Mr Buttons's eye",
            steps: ["a little button, shining on the ground, just like Mr Buttons's eye"],
            setback: [
                "Then {Name} spotted something brown and fluffy, peeping out from behind {heavy}. \"Mr Buttons!\" {he} cried, and ran to look. But it wasn't Mr Buttons at all. It was only a fluffy brown pom-pom, fallen off a winter hat. \"Oh,\" sighed {Name}. \"Not Mr Buttons after all.\"",
            ],
            notTeddy: [
                [
                    /had brought Mr Buttons along, a soft brown bear with one button eye/g,
                    "had brought Ellie along, a soft grey elephant with one floppy ear"
                ],
                [/I thought we'd found him/g, "I thought we'd found her"],
                [/right where he belonged/g, "right where she belonged"],
                [/Where can you be/g, "Where can you be"],
                [
                    /Mr Buttons, \{leadPoss\} soft old teddy with one button eye/g,
                    "Ellie, {leadPoss} soft old toy elephant with one floppy ear"
                ],
                [/But the teddy wasn't there\. "He must/g, "But Ellie wasn't there. \"She must"],
                [/I'll find him before bedtime/g, "I'll find her before bedtime"],
                [/a little brown bear/g, "a little grey elephant"],
                [/brown fluff/g, "grey fluff"],
                [/brown and fluffy/g, "grey and fluffy"],
                [/fluffy brown pom-pom/g, "fluffy grey pom-pom"],
                [/And there he was! Mr Buttons/g, "And there she was! Ellie"],
                [/as if he had been waiting/g, "as if she had been waiting"],
                [/one of his button eyes/g, "one of her button eyes"],
                [/tucked him up/g, "tucked her up"],
                [/tucked him in/g, "tucked her in"],
                [/scooped him up/g, "scooped her up"],
                [/He looked very comfy/g, "She looked very comfy"],
                [/hugged him tight/g, "hugged her tight"],
                [/Mr Buttons's waistcoat/g, "Ellie's little coat"],
                [/pointing at the teddy bear/g, "pointing at the toy elephant"],   // V4.50: the museum solve's pointing line (Laurence's third reader pass) names a teddy bear; Ellie is pointed at as what she is
                [/can't find him/g, "can't find her"],   // V4.50: the museum telling's feelSwap target names the lost one "him"; for Ellie the worry says "her" (swapWords walks the merged telling's arrays, feelSwap included)
                [/they have borrowed him/g, "they have borrowed her"],   // V4.72: the deduction's pronouns for the lost one were never swapped - every Ellie telling (museum, generic, and now the river) had the hero conclude "they have borrowed him" and "singing him to sleep" about a she (found by the V4.72 Ellie draws, in the live build)
                [/they are singing him to sleep/g, "they are singing her to sleep"],
                [/he might not be lost, or stolen/g, "she might not be lost, or stolen"],
                [/I hummed him a lullaby/g, "I hummed her a lullaby"],
                [/because he looked lonely/g, "because she looked lonely"],
                [/borrowed the little key and took him out/g, "borrowed the little key and took her out"],
                [/dropped him in, he would float away/g, "dropped her in, she would float away"],   // V4.72: the river telling's own phrases, below
                [/And he would be lost for ever/g, "And she would be lost for ever"],
                [/I saw him tucked in the reeds/g, "I saw her tucked in the reeds"],
                [/I thought he looked lonely/g, "I thought she looked lonely"],
                [/He was nearly as big as me/g, "She was nearly as big as me"],
                [/hugged him close and pulled him along/g, "hugged her close and pulled her along"],
                [/a lost teddy bear/g, "a lost toy elephant"],
                [/Have you seen him\?/g, "Have you seen her?"],
                [/help you find him/g, "help you find her"],
                [/sung to sleep with him/g, "sung to sleep with her"],   // V4.75: the one deduction phrase the V4.72 sixteen missed - the generic helper's second variant, owned by no pair, so Ellie was sung to sleep with a "him" in half her generic stories (the V4.74 dense draw's flag; closed under Laurence's concurrence rule, a wrong pronoun being a CLEAN-gate fault). The audit behind this build drew 440 Ellie stories across the three tellings and read every masculine form in them; the pairs below are the rest of what it found, each a phrase about the lost one that no pair owned
                [/doing his job/g, "doing her job"],   // V4.75: the same paragraph's other half - "Then Ellie is doing his job"
                [/He was a soft brown bear, with one button eye/g, "She was a soft grey elephant, with one floppy ear"],   // V4.75: plot 2's own start sentence - the pairs owned plot 1's comma form and the {leadPoss} form, never this one, so she arrived as a he and a bear in half the generic draws
                [/{teddyClick}puffed himself slowly back up/g, "{teddyClick}puffed herself slowly back up"],   // V4.75: the solve's last beat, shared by all three tellings
                [/very pleased with himself/g, "very pleased with herself"],   // V4.75: the same beat's tail
                [/I shall keep him quite safe/g, "I shall keep her quite safe"],   // V4.75: the museum keeper's pronoun for the lost one - flagged at V4.72 and left standing there for the flagship's sake; closed now under the same ruling, because in an Ellie story the keeper keeps a she
                [/He was locked safely away/g, "She was locked safely away"],   // V4.75: the museum start's narration, the hero speaking of the lost one
                [/He can't be gone/g, "She can't be gone"],   // V4.75: its next sentence
                [/But he was\./g, "But she was."],   // V4.75: its last
                [/safe place to hide him/g, "safe place to hide her"],   // V4.75: the river keeper's twin of Walter's line (class 83's placement guard admits both forms now)
                [/listening might find him/g, "listening might find her"],   // V4.75: the river setback's hope names the lost one
                [/our teddy bear/g, "our toy elephant"],   // V4.75: the river claim names what she is, as the wonNaughty pair already did for "a lost teddy bear"
                [/He is called Mr Buttons and he only has one eye/g, "She is called Ellie and she has one floppy ear"],
                [/Mr Buttons/g, "Ellie"],
                [/\bLost Teddy\b/g, "Lost Toy"],
                [/\bBorrowed Teddy\b/g, "Borrowed Toy"],
                [/soft old teddy with one button eye/g, "soft old toy elephant with one floppy ear"],
                [/a soft brown bear called/g, "a soft grey elephant called"],
                [
                    /a button\. A button! But no, it was only an ordinary button\./g,
                    "a scrap of grey wool. Grey wool! But no, it was only an ordinary scrap of wool."
                ],
                [/soft old teddy with one button eye/g, "soft old toy elephant with one floppy ear"],
                [/and gave him the biggest/g, "and gave her the biggest"]
            ],
            plot2: {
                always: true,
                premise: "{Name} had a friend. It was {helper}. {HShe} had asked {NameAll} to come and visit {place}. {HShe} had said {hshe} would be watching for {tThem}. While {Name} {wasW} getting ready, {oneName} decided to take Mr Buttons. He was {leadPoss} soft old teddy. He had only one eye.",   // cluster B: the premise stands before the journey - a planned day, the guide promised and watching, and the teddy introduced once, here, with his carrier named; boarding and start no longer describe him again
                premisePapa: "{papa} said {papaHe} would come along too. {PapaHe} would look after {Name} on the way.",   // cluster B: the grown-up's real work, stated in the premise and shown in papaTour and the lead-back - nobody is furniture
                papaTour: "{papa} led the way in. {Name} followed close behind.",   // cluster B: the premise's promise shown, before the guide is met
                seedAfterPapaTour: true,
                seed: ["Nearby lived {helper}. {HShe} was watching for {tThem}, just as {hshe} had said {hshe} would. {guideHello} {HShe} was waiting to show {tThem} all the interesting places {inPlace}."],   // cluster B: met as arranged, watching, with the tour as the stated purpose - no nearby/invited join; the cousin is placed before she is found, so the solve does not invent her
                cousinVisit: "",   // V4.131: the cousin is met at the solve, never introduced early and left unused   // cluster B: where the keeper is the helper, the seed stands down (no second introduction) and this line alone places the cousin before the solve
                noHelperTag: true,   // cluster B: no presence tag - the guide tours, searches beside them, and leads them back
                noWander: true,   // cluster B: the tour carries the place; a stock wander would show the sights twice
                tourByPlace: {   // cluster B: one fitted picture per place (museum and river keep their own told tours in their starts, so they stand down here)
                garden: "{helperName} showed {tThem} around {place}. First came the apple tree. Its branches spread wide overhead. Then came the old shed. Its door stood open. Last came the vegetable patch. Green rows marched away in lines.",
                park: "{helperName} showed {tThem} around {place}. First came the swings. They creaked gently in the breeze. Their chains rattled softly. Then came the big slide. It was tall and shiny. From the top, you could see over the whole park. Last came the bandstand. Its roof was painted red. Music played there on sunny days.",
                forest: "{helperName} showed {tThem} around {place}. First came a mossy log. Tiny mushrooms grew along it. Then came a pile of crunchy leaves. They rustled underfoot. Last came the roots of a big oak tree. They curled like sleeping snakes.",
                beach: "{helperName} showed {tThem} around {place}. First came a rock pool. Tiny crabs hid under the stones. Then came the high cliffs. Gulls nested halfway up, calling down. Last came a cave in the cliffs. It was cool and dark inside.",
                farm: "{helperName} showed {tThem} around {place}. First came the big red barn. Its doors stood wide open. Then came the hay bales. They smelled sweet and dry. Last came the muddy duck pond. Ducks paddled round and round.",
                zoo: "{helperName} showed {tThem} around {place}. First came the penguin pool. Penguins waddled round it. Then came the elephant house. Its doors were very big. Last came the monkey trees. Monkeys swung between the branches.",
                castle: "{helperName} showed {tThem} around {place}. First came a velvet curtain. It swayed very gently. Then came a shiny suit of armour. It gleamed in the light. Last came the long dining table. It stretched away and away.",
                palace: "{helperName} showed {tThem} around {place}. First came the grand staircase. It curved up and up. Then came the throne room. The throne stood tall and golden. Last came the royal rose garden. It smelled sweet and rosy.",
                toyshop: "{helperName} showed {tThem} around {place}. First came the dolls' house. Its tiny windows were lit. Then came the toy train set. The little train waited on its track. Last came the shelf of teddy bears. Soft bears sat in a row.",
                mountain: "{helperName} showed {tThem} around {place}. First came a mossy boulder. It was soft as a cushion. Then came a little mountain stream. It sparkled over the stones. Last came a patch of purple heather. Bees hummed over it.",
                desert: "{helperName} showed {tThem} around {place}. First came a tall cactus. It wore a pink flower. Then came a golden sand dune. Its top curved like a wave. Last came a smooth red rock. It was warm from the sun.",
                jungle: "{helperName} showed {tThem} around {place}. First came a giant leaf. It was big as an umbrella. Then came a twisty vine. It curled round and round. Last came a big hollow log. Something rustled inside it.",
                northpole: "{helperName} showed {tThem} around {place}. First came a big snowdrift. It sparkled in the light. Then came a sparkly ice cave. Its walls shone blue. Last came a frozen pond. It was smooth as glass.",
                france: "{helperName} showed {tThem} around {place}. First came the Eiffel Tower. It stood tall over the roofs. Then came the little bakery. Warm bread smells drifted out. Last came the old carousel by the river. Its horses went round and round.",
                australia: "{helperName} showed {tThem} around {place}. First came a big gum tree. Its bark peeled in ribbons. Then came the golden beach. The sand shone in the light. Last came the edge of the bush. Birds called from the leaves.",
                kenya: "{helperName} showed {tThem} around {place}. First came a big acacia tree. Its shade spread wide. Then came the watering hole. Footprints marked the mud. Last came the tall golden grass. It whispered in the breeze.",
                japan: "{helperName} showed {tThem} around {place}. First came the cherry blossom trees. Petals drifted down like snow. Then came the little red bridge. It curved over the water. Last came the koi pond. Orange fish glided underneath.",
                usa: "{helperName} showed {tThem} around {place}. First came the Statue of Liberty. She held her torch high. Then came a big yellow taxi. It beeped in the traffic. Last came the diner. Its shiny red seats gleamed.",
                faraway: "{helperName} showed {tThem} around {place}. First came {spot1}. {tourWonder1} Then came {spot2}. {tourWonder2} Last came {spot3}. {tourWonder3}",
                dino: "{helperName} showed {tThem} around {place}. First came the giant ferns. They stood tall and green. Then came the warm springs. Steam rose in soft clouds. Last came a big nest of speckled eggs. It was warm and quiet.",
                fairyland: "{helperName} showed {tThem} around {place}. First came a ring of toadstools. Their caps were red and spotty. Then came a little chocolate stream. It sparkled brown in the light. Last came a bush covered in sweets. Bright sweets hung from its branches.",
                giantland: "{helperName} showed {tThem} around {place}. First came a daisy as tall as a tree. Its petals were wide and white. Then came a giant's welly boot. It stood taller than a house. Last came a pebble as big as a house. Moss grew soft on top.",
                witchland: "{helperName} showed {tThem} around {place}. First came a bubbling cauldron. Green bubbles popped and steamed. Then came a crooked chimney. It leaned a little to one side. Last came a pumpkin patch. Orange pumpkins glowed among the leaves.",
                pudding: "{helperName} showed {tThem} around {place}. First came a wobbly jelly hill. It trembled as they passed. Then came the warm custard river. Custard rippled, warm and golden. Last came a heap of fluffy marshmallows. They were soft and white."
                },
                leadBack: {   // cluster B: the guide leads them back to the way out, goodbye said there in person
                garden: { secret: "back along the garden path to the leaf door", other: "back along the garden path to the back door" },
                park: { secret: "back along the park path to the big iron gates", other: "back along the park path to the park gate" },
                forest: { secret: "back along the forest path to the little round door", other: "back along the forest path to the edge of the forest" },
                river: { secret: "back along the towpath to the little wooden jetty", other: "back along the towpath to the little wooden jetty" },
                beach: { secret: "back along the sandy path to the clam-shell door", other: "back along the sandy path to the cliff path" },
                farm: { secret: "back along the farm lane to the farm gate", other: "back along the farm lane to the farm gate" },
                zoo: { secret: "back along the zoo path to the big wooden gate", other: "back along the zoo path to the zoo gate" },
                castle: { secret: "back along the castle passage to the great door", other: "back along the castle passage to the great door" },
                palace: { secret: "back through the palace to the palace steps", other: "back through the palace to the palace steps" },
                toyshop: { secret: "back through the toyshop to the toyshop door", other: "back through the toyshop to the toyshop door" },
                museum: { secret: "back through the museum to the tall doors", other: "back through the museum to the tall doors" },
                mountain: { secret: "back along the mountain path to the way out", other: "back along the mountain path to the way out" },
                desert: { secret: "back along the desert track to the way out", other: "back along the desert track to the way out" },
                jungle: { secret: "back along the jungle path to the way out", other: "back along the jungle path to the way out" },
                northpole: { secret: "back along the snowy path to the way out", other: "back along the snowy path to the way out" },
                france: { secret: "back along the little lane to the way out", other: "back along the little lane to the way out" },
                australia: { secret: "back along the dusty track to the way out", other: "back along the dusty track to the way out" },
                kenya: { secret: "back along the grassland path to the way out", other: "back along the grassland path to the way out" },
                japan: { secret: "back along the garden path to the way out", other: "back along the garden path to the way out" },
                usa: { secret: "back along the pavement to the way out", other: "back along the pavement to the way out" },
                faraway: { secret: "back along the sparkly path to the way out", other: "back along the sparkly path to the way out" },
                dino: { secret: "back along the valley path to the way out", other: "back along the valley path to the way out" },
                fairyland: { secret: "back along the fairy path to the big, heavy door", other: "back along the fairy path to the edge of Fairyland" },
                giantland: { secret: "back along the giant path to the beanstalk", other: "back along the giant path to the beanstalk" },
                witchland: { secret: "back along the crooked path to the creaky iron gate", other: "back along the crooked path to the edge of Witch Land" },
                pudding: { secret: "back along the pudding path to the chocolate door", other: "back along the pudding path to the edge of Pudding Land" }
                },
                endingScenes: {
                party: "Then it was time for a party! {helperName} fetched a little party bag. Out came tiny sandwiches and a cake with pink icing. Paper lanterns glowed above them. {party} and {sam} shared the sandwiches and cake. They laughed and played games together.",
                dance: "Then {helperName} hummed a different song, a lively one. {party} and {sam} danced round and round. {sam} was in the middle of it all. They bumped into each other and laughed. {oneName2} was laughing so much {oneName2he} struggled to stop.",
                singsong: "Then {party} and {sam} gathered round for a sing-song. {helperName} hummed the tune. {Name} sang along, softer and sleepier. Soon everyone was swaying gently.",
                picnic: "Then {helperName} fetched a picnic basket. {party} and {sam} sat down for a picnic under the first stars. Inside were jam sandwiches, warm drinks and sweet strawberries. {helperName} told stories while they munched happily."
            },
                refrainIntro: "{helperName} said {hshe} knew a song that would help with a search. {HShe} called it a tiptoe song. \"Sing it very softly as you go,\" {hshe} said.",   // cluster B: the song is owned and taught by the guide (the river model), never found among rubbish or slipped from a pocket; V4.145: the listening-for-the-lullaby deduction is cut from this telling (Laurence, 2026-12-14) - footprints, the tiptoe song and the little bed lead to Sam; the museum and river bespoke tellings keep their own humming
                rideFlight: "\"Climb on my back,\" said {friend}. \"We can look from up here.\" {Name} climbed on and held on tight. {friend} trotted slowly behind {helperName}, who led the way. Clip, clop, clip, clop, ever so softly. Then {friend} stopped, and {Name} slid down from {fhis} back.",   // cluster B: the ride listens, the guide still leads, and everybody gets down again - nobody vanishes mid-search
                   // V4.73: plot 1 is extinct (Laurence's "Go", 2026-12-08, on the frame principle: one proven frame per adventure, the inferior variants killed). The museum (V4.49) and the river (V4.72) already always told this telling; now every place does - the engine honours "always" as it honours an at-place forcing, and the alternation never reaches this plot. Plot 1's pieces stay in the problem above, unreachable, as a parked adventure's pieces stay in the kit.
                title: "{Name} and the Lost Teddy",
                start: [
                    "Before the tour, {Name} had tucked Mr Buttons up for a rest. He rested by {spot1}. After the tour, {Name} came back. To their horror, Mr Buttons was gone! In his place was a shiny pebble. It lay there like a little thank-you. A row of footprints went away from it. They were small, childlike footprints. \"Somebody has taken Mr Buttons,\" said {Name}. \"Let's find out who.\"",   // V4.49: the same joint-bringing claim as plot 1's start, dropped for the same reason - one carrier brings him (named at the boarding), never the whole party jointly
                    "Before the tour, {Name} had left Mr Buttons resting. He rested by {spot1}. After the tour, {Name} looked round. To their horror, Mr Buttons was gone! In his place was a shiny pebble. It lay there like a little thank-you. A row of footprints went away. They were small, childlike footprints. \"Somebody has taken Mr Buttons,\" said {Name}. \"Let's find out who.\""
                ],
                search: [
                    "{helperName} led the way and started the search for Mr Buttons. {Name} followed the footprints. The footprints went past {spot2}. Then they went round {spot3}.{papaSearch} The footprints went on and on. \"Whoever took him walked this way,\" said {oneName}.",   // V4.74: the search no longer announces what the singing is for - the museum/river treatment extended to the generic telling (Laurence's concurrence rule, 2026-12-08: Paper Laurence predicted the extension, Muse agreed, and that was the decision). The singing is heard, the singer is to be asked, and the conclusion stays staged in the helper beat that follows, as this telling already stages it. The Ellie form rides the same swaps as the museum's line ("seen Ellie")
                    "They continued to follow the footprints. {helperName} led on, ever so quietly.{teddyBoat}{teddyLead}"   // V4.145: footprints, song and bed lead to Sam; listening cut (Laurence, 2026-12-14)
                ],
                setback: [
                    "Then the footprints vanished on the bare stones. {Name} looked all round. {helperName} looked too. \"There!\" said {oneName}. \"One footprint, over there. They start again over there.\"",
                    "Then {Name} found a little bed somebody had made, all soft and snug. It was just the right size for Mr Buttons. \"Somebody made this for Mr Buttons,\" said {Name}. \"And not very long ago.\"",
                    "Then the footprints went round in a little circle. {Name} stopped and looked. \"Somebody turned round here,\" said {oneName}. \"Then they went on again.\" {helperName} found where the footprints went on."
                ],
                helper: [
                    "{helperName} looked at the shiny pebble. \"Somebody left that very carefully,\" {hshe} said. \"And somebody made that little bed.\" {oneName} thought hard. \"Then whoever took Mr Buttons was being kind,\" {oneNamehe} said. \"They wanted a cuddle. Not to keep him. Just to cuddle him.\"",   // V4.145: datum is the pebble and the bed, deduction is the child's (Laurence, 2026-12-14)
                    "{helperName} looked at the footprints. \"Those are a child's footprints,\" {hshe} said. \"And that little bed was just the right size.\" {oneName2} thought hard. \"A child made that bed for Mr Buttons,\" {oneName2he} said. \"And a child took him.\""   // V4.145: as above
                ],
                solve: [
                    "In {snugThe}, fast asleep, was a child. He was giving Mr Buttons a great big hug. {Name} did not wake him at once. {He} sat down and waited. Soon he opened his eyes. He saw {Name} waiting there. \"I'm sorry,\" he said. \"I am {sam}. I have no friends. I wanted a cuddle. I left my shiniest pebble to say thank you. I made the little bed for Teddy too.\" {oneName} looked at Mr Buttons. Then {oneNamehe} looked at {sam}. \"You should not have taken him,\" {oneNamehe} said. \"But I forgive you.\" {sam} gave Mr Buttons one last squeeze. Then he gave him back to {oneName}. Mr Buttons was squeezed quite flat. {teddyClick}Then he puffed himself slowly back up. He looked very pleased with himself. {sam} waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {Name}."
                ],
                step: "some more footprints",
                steps: ["some more footprints", "the little bed, all soft and snug"],
                refrain: [
                    "\"Tiptoe, tiptoe, quiet as a mouse,\" sang {Name} softly. \"Who's got Mr Buttons in their house?\"",
                    "They continued the search. They carried on singing the song, very softly. \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",   // V4.123: a taught song is sung at every appearance, softly where the search needs softness (Laurence, 2026-12-12)   // V4.47: a searching frame for the refrain's second appearance, not the vague "so on they went" (Laurence's second reader pass; the refrain's words are untouched)
                ],
                hard: "The footprints had run out, and Mr Buttons was still missing.",
                part: "Finding who took Mr Buttons?",
                avoid: "fork in the path|which way",
                solveByStep: null,
                at: {   // V4.45: the museum telling, retold to Laurence's reader redesign (2026-12-07). He read the generic telling live and dictated the shape: Mr Buttons is precious, so he is given to Walter for safe keeping and locked in a cupboard; Walter's tour is told; the refrain is a finding-spell the upset party chants; the trail is the dirty footprints on the floor Gobbo polished; the bed is arrived at, and the footprints end there; the deduction is staged in steps; and the littlest cousin confesses - puddles, keys, humming, footprints and all. These pieces replace the plot's own for the museum only; every other place keeps the generic telling above.
                    museum: {
                        seed: [
                            "Close to the museum lived {helper}. {Name} had asked {hher} for a tour of the museum. So {hshe} was waiting by the tall doors to meet {tThem}. Her shoes were muddy from the puddles outside."   // V4.47: Walter is anchored to the museum, not floating "nearby" (Laurence's second reader pass; the seed-recognition checks admit this opening too)   // V4.50: the seed ENDS at the meeting (Laurence's third reader pass) - "and he came along with them" was the stock helper ending pasted onto a man who is already home: Walter is not coming along anywhere, he is meeting them at his own doors. Class 56 admits this one seed without the came-along clause; class 68 guards its shape
                        ],
                        feelSwap: [["What if we can't do it?", "What if we can't find him?"]],   // V4.50: in this telling the worry names its object (Laurence's third reader pass) - "can't do it" feared nothing in particular; the shared feelings line stands elsewhere, where the fear is doing-shaped. Under the notTeddy swap the pair's own words are swapped too ("can't find her" for Ellie), because swapWords walks the merged telling's arrays
                        naughtyByeInFarewell: true,   // V4.50: the won-over naughty one's goodbye is folded into the helper's "Before going home" farewell beat in this telling (he waves goodbye too, there), never a standalone line beside it - two waves in a row (Laurence's third reader pass; the fold is in app_main)
                        start: [
                            "Inside the museum, {Name} gave Mr Buttons carefully to {helper}. Mr Buttons was much too precious to lose. \"I shall keep him quite safe,\" said {helperS}. And {hshe} put Mr Buttons in a cupboard, and locked the door with a little key. Then {hshe} hung the little key on its hook beside the cupboard. Then {helperS} showed {tThem} all round the museum. {TThey} saw the dinosaur, as long as a bus. {TThey} saw the great blue whale, floating overhead. {TThey} saw the rockets, and the clocks that had ticked for two hundred years. The tour took a whole hour, and every minute of it was wonderful. But when the tour was over, they came back to the cupboard. {helperS} turned the little key, click, and opened the door — and the cupboard was empty. Mr Buttons was gone! \"Oh no,\" said {Name}. \"He was locked safely away. He can't be gone.\" But he was."   // V4.47: the handover and the tour list are cut into short sentences, all four sights kept (Laurence's second reader pass)
                        ],
                        refrainIntro: "{Name} {wasW} very upset. But {Name} knew a spell for finding, a spell for finding lost and precious things. And {he} chanted it, clear and strong:",   // V4.47: one subject, no they/the-friends stumble; and the long second sentence is split (Laurence's second reader pass)
                        refrain: [
                            "\"Tiptoe, tiptoe, quiet as a mouse,\" chanted {Name}. \"Who's got Mr Buttons in their house?\"",   // V4.60: the telling carries its own refrain - the plot's own opens whispered, but this telling's introduction has just said the friends chanted the spell "clear and strong", and both cannot be the manner of the same chant (the V4.47 Improve comparison's blind grader caught it; Laurence ruled for Muse's version, 2026-12-08: a spell is spoken out loud). The words are the plot's own, only the delivery changes; the second and third appearances keep the whisper, which is true there - by then they are tiptoeing and searching
                            "{TThey} continued searching, very softly: \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",
                            "And as they tiptoed away, {Name} whispered. \"Tiptoe, tiptoe, quiet as a mouse, Mr Buttons is coming back to our house.\""
                        ],
                        search: [
                            "As soon as the spell was finished, {Name} looked down. And there, across the polished floor, was a trail of dirty footprints, tiny ones, going away. The floor had been polished that very morning, and Gobbo the cleaner would not be pleased at all. \"Somebody has been walking in mud,\" said {Name}. \"Let's follow the footprints, and see where they go.\" So {helperName} led the way and started the search for Mr Buttons. A child called {sam} was nearby. {sam} asked to help with the search. {sam} searched beside them. {Name} followed them, past {spot2} and round {spot3}.{papaSearch} {helperName} listened too. Then {he} heard something: a tiny voice, humming a lullaby, very softly, somewhere close by. \"Listen,\" whispered {Name}. \"Somebody is singing. Let's ask them if they have seen Mr Buttons.\"",   // V4.47: the first sentence ran to 28 words; split for the 18-word rule of thumb   // V4.73: the search no longer announces what the singing is for ("Somebody is singing Mr Buttons to sleep") - the river treatment (Laurence's "Go", 2026-12-08): the singing is heard, the singer is to be asked, and the conclusion is staged in the helper beat that follows, as this telling already stages it. The Ellie form rides the same swaps as the river's line ("seen Ellie")
                            "{helperName} led on, ever so quietly. {Name} tiptoed on, this way and that, listening hard. Soon {he} could hear the humming again, closer and closer."   // V4.50: the hope line deleted here too (Laurence's third reader pass) - even as a hope it presumed the answer; see the generic telling's search for the full reason
                        ],
                        setback: [
                            "Then {Name} turned a corner, and pushed open a little door. Inside was a little bed, all soft and snug, just the right size for Mr Buttons. And the dirty footprints ended right beside it. But the bed was empty. \"Somebody was here,\" said {Name}. \"And not very long ago.\" {His} shoulders went down. \"Hmmmph,\" {he} said, very disappointed."
                        ],
                        helper: [
                            "{helperName} stopped, and listened. \"That humming,\" {hshe} said softly. \"I heard it a little while ago, on my rounds. I thought it was only the wind in the chimneys.\" \"Oh,\" said {oneName}. \"What if it is not the wind? What if someone is humming a lullaby?\" {oneName2} thought hard. \"And if Mr Buttons is here, he might not be lost, or stolen, after all,\" said {oneName2}. \"Nobody sings a lullaby to something they have stolen. Whoever it is, they have borrowed him. And I think they are singing him to sleep.\"",   // V4.47: the deduction rewritten to Laurence's approved draft - Walter heard the humming once, a little while ago, and mistook it for the wind; no more "most nights" (he would have investigated, and nobody was being sung to before Mr Buttons came)   // V4.50: the echo is deleted here too, as in the generic telling - the deduction ends at "singing him to sleep"
                        ],
                        solve: [
                            "In {snug} someone was fast asleep. It was a little cousin. She was {helper}'s littlest cousin. She was very small, and she was giving Mr Buttons a great big hug. {Name} didn't have the heart to wake the little one, so {he} sat down and waited. When she woke up, she rubbed her eyes. She saw {Name} waiting there, and sat up with a little gasp. \"I'm sorry,\" she said. \"I got ever so tired, playing in the muddy puddles outside. I was hiding behind the dinosaur when {helperS} put Mr Buttons in the cupboard. I saw {hher} lock the door with the little key. I saw {hher} hang the key on its hook. I wanted a nap and a cuddle, so I took the key down and took him out. Then I hung the key back on its hook. I hummed him a lullaby, because he looked lonely. I'm sorry about the muddy footprints. I have cleaned some of them already. And I shall clean the rest now that I have had my nap.\" \"That's Mr Buttons,\" said {Name} gently, pointing at the teddy bear. \"Mr Buttons lives with {meUs}, but you can come and visit whenever you like.\" She gave Mr Buttons one last squeeze, and gave {Name} a shy little smile. Mr Buttons was squeezed quite flat. {teddyClick}Then he puffed himself slowly back up, very pleased with himself. She waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {Name}."   // V4.48: the confession made clear (Laurence's ruling) - she SAW the putting-in: she was hiding behind the dinosaur when Walter put Mr Buttons in the cupboard, and saw him lock the door with the little key; only then did she borrow the key. "I saw Mr Buttons locked away in the cupboard" claimed a sight of a teddy shut inside a locked cupboard, which nobody could have had (the V4.47 comparison's blind grader rated the locked-cupboard solution Severe on exactly this)   // V4.50: the third reader pass over this piece (Laurence) - the find stands IN the snug, not by it; she is GIVING the hug, not "with" it; she sees the friends and sits up with a little gasp before her sorry, so the apology has someone to land on; her confession's And-chain is broken (no two sentences in a row open with And - the last And survives, on her closing promise); the hero points at the teddy bear as he names him; and the best of friends are NAMED - she and Mr Buttons, the pair the cuddle made
                        ],
                        powerStep: "a humming sound, coming from the dinosaur hall",   // V4.48: the second footprint is REMOVED (Laurence's ruling) - the trail ends at the little bed, and no footprint may come after it; Gobbo's pointing now pays off on the humming, towards the dinosaur hall (the snug's short name, class 50's own standard), and the second search follows the sound, as it already did   // V4.50: a humming SOUND (Laurence's third reader pass) - nobody can point at "the humming"; they point at where a humming sound is coming from
                        step: "the humming, sounding a tiny bit closer",   // V4.48: the telling's own step is the humming too - plot 2's "some more tiny footprints" may not be drawn here, or a {step} beat could put footprints back after the trail ended at the bed
                        steps: ["the humming, sounding a tiny bit closer"],
                        rideFlight: "\"Climb on my back,\" said {friend}. \"I have an idea.\" {Name} climbed on and held on tight. And up flew {friend}, higher and higher, until the museum below looked tiny. From up there, they could see everything. And they looked and looked, all round the museum, searching for Mr Buttons. Then {friend} flew down, down, and landed very gently. {Name} slid down from {friend}'s back.",
                        rideFlightGobbo: "\"Climb on my back,\" said {friend}. \"I have an idea.\" {Name} climbed on and held on tight. And up flew {friend}, higher and higher, until the museum below looked tiny. From up there, they could see everything. And they looked and looked, all round the museum, searching for Mr Buttons. And then {Name} noticed something, far below: a little goblin, bossing all the museum people about. \"Look,\" said {Name}. \"Down there.\" So {friend} flew down, down, and landed very gently. {Name} slid down from {friend}'s back, and went over to the goblin. {Name} knew that a bossy goblin could not be a very happy goblin.",   // V4.50: one descent each (Laurence's third reader pass) - they flew down, then they SLID down from her back; "climbed down" after "flew down" was the same down twice
                        meetGobbo: "The goblin was called {naughty}, and {nhe} was still bossing all the museum people about. {NHe} pointed at {Name}. \"You! Carry this box for me! You! Fetch my hat! And nobody flies here unless I say so!\"",   // V4.47: when the party has just flown down to Gobbo (rideFlightGobbo), the meeting CONTINUES from the landing instead of re-introducing him (Laurence's second reader pass); the engine puts this in place of the global meet when the flight beat is in the story   // V4.50: he was bossing the MUSEUM PEOPLE about (Laurence's third reader pass) - the piece said "everybody", and the crowd pass expands a bare everybody into the named cast, so the printed line bossed the party and Walter about, though the party had only just landed and Walter was never his to boss
                        feelAvoid: "taking ages",   // V4.47: the "it's taking ages" feelings beat is cut from this telling - unearned here, they have only followed some footprints
                        noHelperTag: true   // V4.47: no "Walter was still with them" presence tag in this telling - of course he is still with them; it is his museum, and Mr Buttons is his charge
                    },
                    river: {   // V4.72: the river telling, retold to Laurence's reader pass of 2026-12-08 on the museum model (his notes are in river-teddy-reader-pass-2026-12-08.md). The meeting at the jetty is prearranged, not a bare "came along"; the placement is the museum shape - a stated worry (the river would carry him away) and a knower of a safe place (the long reeds), with the tour of interesting things told between the tucking and the finding-gone; the trail answers its own plausibility (tiny footprints, and between them the smooth line where a nearly-as-big teddy was hugged and pulled along); nothing is asserted before it can be known (no "borrowed" in the start, the singing is heard and then the singer is to be asked, the deduction is staged or softened to a possibility); the approached humming grows louder, never softer; the find is a finding, after a short walk; the departure walks back through the jetty; and the frustrated breathing beat is ruled out of this telling (feelAvoid), its turning point carrying hope instead. These pieces replace the plot's own for the river only; every other place keeps the generic telling above.
                        seed: [
                            "Down by the river lived {helper}. {HShe} knew {Name} {wasW} coming to the river today. {Name} and {helperS} had agreed to meet down by the jetty. So {hshe} was waiting on the little wooden jetty, dangling {hhis} feet over the water, to meet {tThem}."   // V4.72: the meeting is prearranged (Laurence: "he knew Frankie and Flora were coming today and they had all agreed to meet down by the jetty") - the seed ends at the meeting, like the museum's (class 83 guards its shape; classes 34/38/51/56 admit the opening)
                        ],
                        feelSwap: [["What if we can't do it?", "What if we can't find him?"]],   // V4.72: the museum model's named worry (class 68's ground), carried to the river telling too
                        feelAvoid: "frustrated",   // V4.72: the "Hmmph! I feel frustrated" breathing beat may not land in this telling - at the search's turning point the feeling is hope, which the telling's own third setback carries (Laurence's reader pass)
                        start: [
                            "{TThey} {tWere} all a bit worried about Mr Buttons. The river was deep, and the water ran fast. If {tThey} dropped him in, he would float away. And he would be lost for ever. \"I know a safe place to hide him,\" said {helperS}. \"Tucked away in some long reeds, where the water never reaches.\" So {Name} tucked Mr Buttons into the long reeds, soft and safe. Then {helperS} showed {tThem} all round the river. {TThey} saw a kingfisher, flashing blue over the water. {TThey} saw the otters, sliding down the muddy bank. {TThey} saw a heron's footprint, as big as a dinner plate. There were so many interesting things that the time flew by. But when {tThey} came back to the reeds, Mr Buttons was gone! In the very same spot lay a tiny shiny pebble. It lay there like a little thank-you. A row of tiny footprints went away from it, through the soft mud. Between the footprints ran a smooth line, where something soft had been dragged. And a few threads of brown fluff were caught on the reeds, leading away. \"Somebody has been here,\" said {Name}. \"Let's follow the footprints, and see where they go.\""   // V4.72: Laurence's shape, near his words - the worry first, the Vole's safe place, the tour told (no bare "when they came back"), then the loss; the pebble stands from the generic start, and the drag line between the footprints is the trail's own answer to "can someone that small carry a teddy?" (his note 4), confirmed in the cousin's confession
                        ],
                        refrainIntro: "{helperS} knew a little song for searching, a tiptoe song. \"Sing it very softly as you go,\" {hshe} said, \"so you can still hear the river.\"",   // V4.72: the refrain is introduced properly, taught by the Vole in one short paragraph (Laurence: "Either introduce it properly or cut it") - it earns its place: the tiptoe singing is how the search stays quiet enough to hear the humming
                        refrain: [
                            "\"Tiptoe, tiptoe, quiet as a mouse,\" sang {Name} softly. \"Who's got Mr Buttons in their house?\"",
                            "They continued the search. They carried on singing the song, very softly. \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",
                            "And as {tThey} walked back together, {Name} sang, very softly. \"Tiptoe, tiptoe, quiet as a mouse, Mr Buttons is coming back to our house.\""   // V4.72: the words are the plot's own and the third appearance keeps its difference; only the frame changes - nobody tiptoes away from a found friend (Laurence's note 18): they walk back to the jetty, where the goodbyes are said
                        ],
                        search: [
                            "{helperName} led the way and started the search for Mr Buttons. A child called {sam} was nearby. {sam} asked to help with the search. {sam} searched beside them. {Name} followed the tiny footprints. The footprints went past {spot2}. Then they went round {spot3}. Between the footprints ran the smooth line, all the way.{papaSearch} {helperName} listened too. Then {he} heard something: a tiny voice, singing a lullaby, very softly, somewhere close by. \"Listen,\" whispered {Name}. \"Somebody is singing. Let's ask them if they have seen Mr Buttons.\"",   // V4.72: the deduction is staged (Laurence's note 7) - somebody is singing; the plan is to ask them, not to announce what the singing is for
                            "{helperName} led on, ever so quietly. {Name} started following the trail of fluff, and soon {he} could hear the humming again. This time though, it was louder."   // V4.72: Laurence's line, the party named by the story's own subject - the fluff was planted at the reeds in the start and is pointed at by the pointing beats (the plot's powerStep), and the humming approached is louder (his notes 10-11)
                        ],
                        setback: [
                            "Then the humming stopped. {Name} stood very still and listened, but there was nothing to hear at all. \"Oh,\" whispered {Name}. \"Now which way do we go?\"",
                            "Then {Name} found a little bed of reeds and moss. It was just the right size for Mr Buttons. But it was empty. \"Somebody was here,\" said {Name}. \"And not very long ago.\"",
                            "Then the tiny footprints stopped, right in the middle of nowhere. There were no more footprints at all, not one. \"Oh,\" whispered {Name}. \"Now we shall have to listen instead. And listening might find him, even if looking cannot.\""   // V4.72: the turn to listening carries hope, not frustration (Laurence's note 8)
                        ],
                        helper: [
                            "{helperName} stopped, and listened. \"That humming,\" {hshe} said softly. \"I heard it a little while ago, down by the reeds. I thought it was only the wind in the reeds.\" \"Oh,\" said {oneName}. \"What if it is not the wind? What if someone is humming a lullaby?\" {oneName2} thought hard. \"And if Mr Buttons is here, he might not be lost, or stolen, after all,\" said {oneName2}. \"Nobody sings a lullaby to something they have stolen. Whoever it is, they have borrowed him. And I think they are singing him to sleep.\"",   // V4.72: the museum model's staged deduction, its datum made river-true - heard once, a little while ago, and mistook for the wind in the reeds (the reeds are this place's own weather; no chimneys are claimed anywhere)
                            "{helperName} stopped, and listened. \"Listen,\" {hshe} whispered. \"It keeps stopping, and starting again, louder every time.\" \"It is possible someone is singing to Mr Buttons,\" whispered {Name}. \"Let's follow the humming a bit further.\" \"Let's be as quiet as possible in case it stops,\" said {helper}."   // V4.72: Laurence's replacement lines, verbatim (his notes 11-14) - louder every time, a possibility not a conclusion, and the quiet given its reason
                        ],
                        solve: [
                            "After a short walk, {tThey} found {snug}. Curled up inside, fast asleep, was {helper}'s littlest cousin. She was very small, and she was giving Mr Buttons a great big hug. {Name} didn't have the heart to wake the little one, so {he} sat down and waited. When the little one woke up she looked startled and hugged Mr Buttons even more tightly. \"Don't be scared,\" said {Name} softly, pointing at the teddy bear. \"We are looking for Mr Buttons, our teddy bear. That is Mr Buttons.\" \"I'm sorry,\" she said. \"I saw him tucked in the reeds, all alone. I thought he looked lonely, so I came for a cuddle. He was nearly as big as me. So I hugged him close and pulled him along, ever so gently. I left my shiniest pebble to say thank you. Then I hummed him a lullaby, and we were soon both fast asleep.\" The little one gave Mr Buttons one last squeeze, and gave {Name} a shy little smile. Mr Buttons was squeezed quite flat. {teddyClick}Then he puffed himself slowly back up, very pleased with himself. She waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {Name}."   // V4.72: the hollow is FOUND, after a short walk, not assumed (Laurence's note 15); the waking and the gentle claim are his lines (notes 16-17); the confession answers the footprint question (note 4: nearly as big as her, hugged and pulled along gently - the drag line in the start) and owns the pebble
                        ],
                        step: "the humming, sounding a tiny bit closer",   // V4.72: the museum model's step (class 64's ground) - plot 2's "some more tiny footprints" may not be drawn here, or a {step} beat could put footprints back after the trail ran out
                        steps: ["the humming, sounding a tiny bit closer"],
                        wonNaughty: [
                            [
                                "\"Hello, {naughty},\" said {Name}. \"We are sorry to hurry past. We are looking for a lost teddy bear. Maybe you can help? Have you seen him? He is called Mr Buttons and he only has one eye.\"",
                                "And the grumpy troll smiled the biggest, happiest smile you've ever seen. \"I would love to help you find him,\" {nhe} said. \"I would hate to lose my teddy bear.\""
                            ]
                        ],   // V4.72: Laurence's exchange (his note 9) - Grizzle is apologised to for the hurrying past that is his whole complaint, asked properly, and given the identifying detail; he agrees from his own heart. Spent only where the troll blocks this telling (the engine's wonNaughty gate, troll only); every other story keeps his stock won
                        naughtyByeInFarewell: true,   // V4.72: as in the museum telling - a won-over naughty one's goodbye folds into the helper's farewell beat rather than standing in a line of its own beside it
                        noHelperTag: true   // V4.72: no "Grandpa Vole was still with them" tag in this telling - of course he is still with them; it is his river, and Mr Buttons was his charge (the museum model's ground)
                    }
                }
            },
            refrain: [
                "{Name} called out, as loud as could be, \"Mr Buttons, Mr Buttons, where can you be? Mr Buttons, Mr Buttons, come back to me!\"",
                "But {Name} didn't give up. \"Mr Buttons, Mr Buttons, where can you be? Mr Buttons, Mr Buttons, come back to me!\"",
                "\"Mr Buttons, Mr Buttons, here you'll be,\" sang {Name} happily, \"snuggled up safe, right here with me!\""
            ],
            hard: "The looking went on and on, and still there was no sign of Mr Buttons.",
            part: "Finding Mr Buttons?",
            waitFor: "to find Mr Buttons",
            avoid: "fork in the path|which way",
            solveByStep: [
                [
                    "a little button, shining on the ground, just like Mr Buttons's eye",
                    "And there he was! Mr Buttons was sitting by {snug}. It was as if he had been waiting all along. But one of his button eyes was missing! \"So that's where it went,\" laughed {NameAll}. And {he} pressed the little button back into place, click, just where it belonged. Then {he} scooped him up and gave him the biggest, squeeziest hug. \"We're all together again!\" said {Name}."
                ]
            ]
        },
        storm: {
            label: "Big Storm",
            emoji: "⛈️",
            title: "{Name} and the Big Storm",
            start: [
                "Suddenly, the sky began to change. {storm} \"Oh my,\" said {Name}. \"A big storm is coming!\" But {Name} wasn't frightened, not really. {He} knew that storms are just the sky having a busy, noisy moment, and that every storm ends.",
                "Big grey clouds rolled in, soft and puffy like giant pillows. {storm} {Name} looked up at the sky. \"{We}'d better find somewhere cosy to wait,\" said {Name}."
            ],
            search: [
                "{Name} looked for a place to shelter. {He} tried {spot1}, but there was no room. {He} tried {spot2}, but the wind whistled straight through it, and it was far too draughty. \"Hmm,\" said {Name}. \"{We} need somewhere just right.\"",
                "Lots of little creatures were hurrying about, looking for somewhere safe and snug. \"Come with me,\" said {Name}. \"We'll find somewhere together.\" Soon {Name} had a little line of friends following behind."
            ],
            helper: [
                "Then a friendly voice called out. \"Over here!\" It was {helper}. \"Come and shelter with me,\" {hshe} said. \"It's warm and snug, and there's room for everyone.\"",
                "Just then, {helper} appeared, with a big, kind smile. \"I know somewhere warm and snug,\" {hshe} said, \"and there is room for every single one of you. Follow me, quickly now.\""
            ],
            solve: [
                "So everyone squeezed in together by {snug}. It was snug and warm. {helper} told a funny story. \"The thunder,\" {hshe} said, \"is only the clouds' tummies rumbling, because they missed their tea. And the rain is the clouds clapping, because they can hear us singing.\" Everyone laughed, and after that, the thunder did sound rather hungry. Then {Name} hummed a little song, and nobody minded the storm at all. Bit by bit, the noise grew quieter. At last, the storm had gone. The sky was clear, and full of twinkling stars.",
                "They all sat together, cosy and close, and listened to the storm. Whoosh... pitter-patter... whoosh. It sounded almost like a lullaby. \"Storms aren't so bad when you have friends,\" said {Name}. Soon the clouds drifted away, and the stars came out to say goodnight."
            ],
            at: {
                sea: {
                    start: [
                        "Suddenly, far up above, the water began to grow dark. {storm} \"Oh my,\" said {Name}. \"There's a big storm up on top of the sea!\" But {Name} wasn't frightened, not really. {He} knew that every storm ends, and that down below, it would soon be calm again.",
                        "Far above, at the top of the sea, big grey clouds were rolling in. {storm} \"I think we'd better find somewhere cosy to wait,\" said {Name}."
                    ],
                    search: [
                        "{Name} looked for a place to shelter. {He} tried {spot1}, but there was no room. {He} tried {spot2}, but the wind whistled straight through it, and it was far too draughty. \"Hmm,\" said {Name}. \"{We} need somewhere just right.\"",
                        "Lots of little creatures were hurrying about, looking for somewhere calm. \"Come with me,\" said {Name}. \"We'll find somewhere together.\" Soon {Name} had a little line of friends following behind."
                    ],
                    helper: [
                        "Then a friendly voice called out. \"Over here!\" It was {helper}. \"Come and shelter in {snug},\" {hshe} said. \"It's quiet and calm, and there's room for everyone.\""
                    ],
                    solve: [
                        "So everyone squeezed in together, in {snug}. It was snug and safe. {helper} told a funny story. \"The thunder,\" {hshe} said, \"is only the clouds' tummies rumbling, because they missed their tea. And the rain is the clouds clapping, because they can hear us singing.\" Everyone laughed, and after that, the thunder did sound rather hungry. Then {Name} hummed a little song, and nobody minded the storm at all. Bit by bit, the swirling grew gentler. At last, the storm had gone. Moonlight came shimmering down, through the still, calm water.",
                        "They all sat together, cosy and close, and listened to the storm far above. Whoosh... swish... whoosh. It sounded almost like a lullaby. \"Storms aren't so bad when you have friends,\" said {Name}. Soon the water was calm again, and the moonlight came shimmering down to say goodnight."
                    ]
                },
                museum: {   // V3.23: Claude's draft, checked by Muse
                    start: [
                        "Big grey clouds rolled across the moon. {storm} Then drip, drip, drip went a little leak high above. A chilly draught whistled down the long halls. \"Oh my,\" said {Name}. \"We'd better find somewhere cosy to wait for the storm to pass.\"",
                        "Suddenly, the moon disappeared behind the clouds. {storm} A little leak high above went drip, drip, drip. \"I think we'd better find somewhere cosy to wait,\" said {Name}."
                    ]
                },
                toyshop: {
                    start: [
                        "Big grey clouds rolled across the moon. {storm} Then drip, drip, drip went a leak in the roof. A chilly draught whistled across the floor. The draught made the little toys shiver. \"Oh my,\" said {Name}. \"We'd better find somewhere cosy to wait for the storm to pass.\"",
                        "Suddenly, the moon disappeared behind the clouds. {storm} A little leak in the roof went drip, drip, drip. \"I think we'd better find somewhere cosy to wait,\" said {Name}."
                    ]
                }
            },
            step: "a little light, twinkling far away",
            steps: ["a little light, twinkling far away", "a line of little footprints, hurrying away towards shelter"],
            setback: [
                "Then the storm grew louder and wilder, and everyone huddled close together. \"Which way now?\" asked {Name}. Nobody knew, and somewhere cosy still felt very far away.",
                "Then {Name} found a place that looked just right. But when {he} peeped inside, somebody was already fast asleep in there. The somebody was snoring gently. There was no room for anyone else. \"Oh dear,\" whispered {Name}, tiptoeing away. \"We'll have to keep looking.\"",
                "Then the storm gave a great big WHOOSH. The whole party had to stop where they were. The whole party held on to each other, until it passed. \"Is everyone all right?\" called {Name}, and everyone was."
            ],
            refrain: [
                "{Name} took a deep breath and said, very bravely, \"Pitter, patter, rumble and roar, we'll sing at the storm till it storms no more!\"",
                "When the thunder rumbled again, {tSaidTogether}. \"Pitter, patter, rumble and roar, roar all you like, we can roar back more!\"",
                "As the last cloud drifted away, {Name} whispered, \"Pitter, patter, rumble and roar... and the storm isn't here any more.\""
            ],
            strong: "A great gust of wind came whooshing by. {Name} held on tight to everyone, with {his} super strength. Nobody blew away.",
            hard: "The wind blew so hard that everyone had to hold hands just to keep going.",
            part: "Sheltering from the storm?",
            waitFor: "the storm to stop",
            fly: "{Name} peeped over the top of {spot2}, and spotted {step}. \"Over there!\" {he} called. \"Quick!\""
        },
        door: {
            label: "Magic Door",
            emoji: "🚪",
            title: "{Name} and the Magic Door",
            start: [
                "Then {Name} noticed something very strange. There, beside {spot1}, was a little door. It was painted blue, with a round golden handle. \"I've never seen that door before,\" {he} whispered. {He} knocked gently. Knock, knock. The door swung open with a friendly creak.",
                "As the evening light faded, {Name} spotted a soft golden glow coming from {spot2}. {He} went closer, and found a tiny door with a key in the lock. On the door was a little sign. It said: Please come in. So {Name} turned the key, and the little door swung open."
            ],
            search: [
                "Behind the door was a winding path lit by tiny lanterns. {Name} followed it, step by step. {Name} passed flowers that glowed like night-lights. {Name} crossed a little bridge. The bridge played a tune, when {he} walked on it. Plink, plonk, plink.",
                "Next, the path led indoors, into a tall, twisty tower, where a staircase went round and round. On every step, there was something new. There was a painting that winked. There was a clock that yawned. There was a window that showed a different sky. It showed a different sky each time {he} looked."
            ],
            helper: [
                "Waiting with a lantern was {helper}. \"Welcome, {Name}!\" {hshe} said. \"We were hoping you'd find the door. We've saved something very special for you.\"",
                "{helper} came along the winding path, carrying a lantern. \"You found the little door!\" {hshe} said. \"Not many people do. Come along — it isn't far now, and something very special is waiting.\""
            ],
            solve: [
                "Through one more door was a garden full of friends, all sitting on blankets under the stars. There were warm buns, honey and cups of cocoa. Everyone sang songs and played gentle games. {Name} told them all about the little door. {Name} told them about the lanterns. {Name} told them about the tower, where the clock yawned. Everyone listened with their mouths wide open. When the picnic was over, {helper} gave {Name} a tiny silver key. \"So you can come back whenever you like,\" {hshe} said. \"Something is always waiting behind a little door,\" said {Name}.",
                "The room at the very end was full of dreams, floating like soap bubbles. Each one had a picture inside: a sunny meadow, a sailing boat, a castle made of clouds. \"Choose one to take home,\" said {helper}. {Name} chose a dream about flying with the birds, and tucked it carefully away for later. \"Something is always waiting behind a little door,\" said {Name}."
            ],
            solveTags: [
                ["picnic", "party"],
                []
            ],
            step: "the light ahead",
            steps: ["the light ahead", "a little sign that said \"This way\""],
            setback: [
                "Then the path split into three, and every way looked the same. \"Which way now?\" wondered {Name}. {He} tried one way, but it went round in a big circle, right back where {he} had started. \"Hmm,\" said {Name}. \"That's not it.\"",
                "Just then, the tiny lanterns flickered, and one by one, they went out. It was very dark. \"Hello?\" called {Name}, in a small voice. {friend} pressed close, warm and soft. So {Name} stood very still, and waited bravely for {his} eyes to get used to the dark. And very slowly, {he} could just see the path again, pale and grey."
            ],
            refrain: [
                "\"Little door, little door,\" whispered {Name}, \"what are you for?\"",
                "{Name} whispered: \"Little door, little door, what are you for?\"",
                "\"Little door, little door,\" whispered {Name}, \"now I know what you're for. You're for adventures, and so much more!\""
            ],
            strong: "Further along, a great stone gate was shut tight. With {his} super strength, {Name} pushed it open, as easily as a feather. Creak!",
            hard: "The path behind the door went up and up, steeper and steeper.",
            part: "Going through the magic door?",
            waitFor: "to see what was behind the door",
            avoid: "fork in the path|which way",
            fly: "{Name} flew up above the winding path, and looked ahead. \"I can see the path, winding on and on, all the way!\" {he} called, and floated gently back down."
        },
        bean: {
            label: "Magic Bean",
            emoji: "🌱",
            title: "{Name} and the Magic Bean",
            start: [
                "On the ground, {Name} found something tiny and shiny. It was a bean, and it glowed a soft green, like a little night-light. \"A magic bean!\" said {Name}. {He} pressed it gently {groundIn}, gave it a sprinkle of water, and waited. Wiggle, wiggle... up popped a green shoot, and it grew, and grew, and GREW!",
                "{Name} noticed a tiny bean lying by {spot2}. When {he} picked it up, it whispered, \"Plant me!\" So {Name} pressed it {groundIn}. And before you could say \"beanstalk\", a green stalk curled up and up. It went past {high}, all the way into the clouds."
            ],
            search: [
                "{Name} began to climb{papaClimb}. Up, up, up {he} went, holding on to the big green leaves. At the very top was a fluffy white cloud, soft as a pillow. The cloud was bouncy, like walking on a giant marshmallow. On it stood a tall, crooked cottage. Smoke curled from the cottage chimney.",
                "From inside the cottage came a small sound. Sniff. Sniff. Someone was a little bit sad."
            ],
            helper: [
                "{helper} was standing at the bottom of the beanstalk, and called up to them. \"I climbed up once, years ago,\" {hshe} called. \"I knocked at that cottage. A voice called out, 'Nobody ever comes to see me,' and the door stayed shut. I never knocked again.\" \"She thinks nobody would climb all this way for her!\" said {Name}. \"A knock could be anybody, or nobody. I have to call out who I am, so she knows it's a visitor!\" \"I knocked, and went away,\" said {helper}. \"It never once crossed my mind to call out.\"",
                "{helper} was standing at the bottom of the beanstalk, and called up to them. \"From my garden, I can see that cottage,\" {hshe} said. \"One light, in one little window, on very late, every night, as if somebody up there cannot sleep.\" \"One light, late, and the sniffing we heard,\" said {Name} slowly. \"She isn't frightening. She's lonely. I'll knock, and call out, so she knows a friend has come.\" \"I watched that light for years, and only wondered,\" said {helper}. \"You listened once, and knew.\""
            ],
            solve: [
                "{Name} knocked on the door, and called out, \"It's only {Name}! {We}'ve climbed the beanstalk to visit you!\" A gentle giant with a smile as wide as a rainbow opened it. \"Visitors!\" she cried happily. She made them tea in thimble-sized cups, and gave them slices of cake as big as pillows. \"You weren't lonely,\" said {Name}. \"You were just waiting for a visitor.\" They laughed and talked until the stars came out. \"Come back soon,\" said the Giant. \"We will,\" promised {Name}. Then {he} climbed all the way back down, one leaf at a time. Soon {his} feet touched the ground again.",
                "So {Name} knocked, very gently, and called out, \"A visitor, come for tea!\" and the door creaked open. The Cloud Giant was so happy to have visitors. She poured them each a tiny cup of tea. The teapot was as big as a bathtub. Then she sang them her favourite song. It was a lullaby, so soft and sweet. Hearing it, the clouds began to sway. And when it was time to go, she set out two cups, ready for next time. \"You weren't lonely,\" said {Name}. \"You were just waiting for a visitor.\" Then she waved goodbye, and {Name} climbed all the way back down, one leaf at a time."
            ],
            solveTags: [
                ["party"],
                ["singsong"]
            ],
            step: "a little window, with a light on inside",
            steps: ["a little window, with a light on inside", "a little path of stepping-stone clouds"],
            setback: [
                "{Name} bounced, very carefully, all the way to the little cottage, and knocked on the door. Knock, knock. Nobody came. {He} knocked again, a little louder. KNOCK, KNOCK. Still nobody came. \"Perhaps nobody is at home,\" said {Name}, and {he} turned sadly away.",
                "The cloud was so bouncy. {Name} bounced right off the path: boing, boing, boing. {Name} landed in a soft, fluffy heap. \"Oops,\" giggled {Name}. But now the little cottage looked very small, and very far away, and the cloud was getting misty.",
                "Then a big, soft cloud drifted slowly across the path. And {Name} couldn't see the little cottage at all. {He} waited, and waited, on the soft, bouncy cloud, until the mist drifted away again. And there the cottage was."
            ],
            refrain: [
                "{Name} looked up, and up, and up. \"Up and up and up we climb,\" {he} said, \"one leaf, two leaves, one at a time!\"",
                "{Name} sang the beanstalk song again, and it made {tEveryObj} feel braver: \"Up and up and up we climb, one leaf, two leaves, one at a time!\"",
                "And all the way back down, {Name} sang it the other way round: \"Down and down and down we climb, one leaf, two leaves, one at a time!\""
            ],
            strong: "The cloud gave a great big bounce. {Name} held on tight, with {his} super strength. The cloud bounced and bounced. Nobody fell off.",
            hard: "The beanstalk swayed and wobbled in the wind, and the cloud still looked very far away.",
            tripOver: "a lumpy bit of cloud",
            part: "Tea with the Cloud Giant?",
            waitFor: "the beanstalk to finish growing",
            swap: [
                [/behind a bush/g, "behind a puff of cloud"]
            ]
        },
        wishes: {
            label: "Three Wishes",
            emoji: "⭐",
            title: "{Name} and the Three Wishes",
            start: [
                "High above, a thin silver moonbeam was already slanting down through the sky, waiting like a slide. As night fell, a tiny star came tumbling down, twinkle, twinkle, bump, and landed by {spot1}. It was no bigger than a button. \"Oh dear,\" said the star. \"I've fallen out of the sky, and I don't know how to get back up.\"",
                "High above, a thin silver moonbeam was already slanting down through the sky, waiting like a slide. Something was glinting by {spot2}. {Name} went to look, and found a little star that had fallen out of the sky. \"Please help me,\" said the star in a tinkly voice. \"If you help me get home to the sky, I'll give you three wishes.\""
            ],
            search: [
                "{Name} held the little star carefully and looked around. \"We need somewhere high,\" {he} said. They climbed up to {high}. But the sky was still far, far away, and the little star sighed.",
                "\"Maybe you need a really big jump,\" said {Name}. The star jumped. Boing! It came back down. It tried again. Boing! \"It's no good,\" said the star."
            ],
            solve: [
                "The little star hopped onto the moonbeam. The star floated up, sliding up, up, up. That made it giggle. Sliding up is not what slides are for. \"Thank you!\" it called. \"Now make your three wishes!\" {Name} thought hard. {He} wished that every child in the world would sleep well tonight. {He} wished for a big, warm goodnight hug. For {his} third wish, {he} wished for one more twinkly star in the sky, right over home. When {he} looked up, there it was, twinkling. \"The best wishes,\" said {Name}, \"are the ones you give away.\""
            ],
            solveTags: [
                []
            ],
            step: "a trail of silvery stardust, sprinkled down from the sky",
            steps: ["a trail of silvery stardust, sprinkled down from the sky", "a tiny silver sparkle from the little star's tail, glinting in the grass"],
            setback: [
                "Then the little star began to shiver. \"I'm so tired,\" it whispered, \"and my twinkle is going out.\" {Name} cupped it gently in {his} hands, to keep it warm. \"Don't give up,\" said {Name}. \"We'll think of something.\"",
                "Then a big, soft cloud drifted over the sky. And the little star couldn't see its home at all. \"Where is it?\" it whispered. \"Don't worry,\" said {Name}. \"Clouds always drift away again.\""
            ],
            refrain: [
                "{Name} smiled at the little star. \"Twinkle bright and twinkle high,\" {he} said, \"we'll get you home into the sky!\"",
                "\"Twinkle bright and twinkle high,\" said {Name}, gently. \"We'll get you home into the sky.\"",
                "\"Twinkle bright and twinkle high,\" whispered {Name}. \"Goodnight, little star, up in the sky.\""
            ],
            strong: "{Name} lifted the little star up onto {his} strong shoulders, as high as could be. But the sky was still much too far away.",
            hard: "The little star was getting dimmer, and home still looked very far away.",
            part: "Making the wishes?",
            fly: "{Name} flew up as high as {he} could, holding the little star very gently. But the sky was much too far away, even for flying.",
            arriveLast: true,
            waitFor: "the little star to get home",
        },
        elves: {
            label: "Night-time Elves",
            emoji: "🧵",
            title: "{Name} and the Night-time Elves",
            start: [
                "Then {Name} noticed something about {his} cosy old scarf. It had a big hole in it. And {his} favourite toy had a wobbly wheel. \"I'll try to fix them tomorrow,\" {he} yawned, and put them carefully by {spot2}."
            ],
            search: [
                "When {Name} looked again a little later, something wonderful had happened. {mended} \"Who could have done this?\" wondered {Name}.",
                "So {Name} curled up and pretended to be asleep, as still as a statue, and waited very quietly. Then out came two tiny elves, no bigger than teaspoons, tiptoeing. They peeped at their mending, and nodded, very pleased with it. Their own tiny coats were full of holes. And one little hat had a tear right across the front. \"Stitch and sew, stitch and sew, mend it up and off we go!\" they sang, very quietly. {Name} hardly dared to breathe. They were the tiniest, neatest people in the whole world. Their boots were no bigger than berries. {He} thought {his} heart might burst, just watching them."
            ],
            helper: [
                "{helper} came to sit beside {Name}. \"They mended my old blanket last winter,\" {hshe} whispered, \"and never told a soul. I only knew it by the stitching.\" \"They mend for everybody,\" said {Name} slowly. \"And their own coats are full of holes. Nobody mends for them. We will.\""
            ],
            solve: [
                "In a pocket was a scrap of soft cloth, brought from home for mending. So {Name} had an idea. With {helper}'s help, {he} made two pairs of tiny socks. {He} left them out with a note that said: Thank you. When the elves found them, they danced with joy. One very small elf put a sock on his head by mistake. He wore it all the way home, very proud. \"Thank you,\" they squeaked. \"Kindness is the best mending of all.\" Then the elves skipped all the way home.",
                "{Name} left out a little thank-you present: two tiny coats. The coats were sewn from a scrap of soft cloth. {Name} left out two crumbs of honey cake, too. The elves were so delighted that they sang their happiest song and gave {Name} a tiny bow. One very small elf ate a whole crumb, all by himself. Then he had to sit down. He held his tummy, beaming. \"Thank you,\" they squeaked. \"Kindness is the best mending of all.\""
            ],
            solveTags: [
                ["gifts"],
                ["singsong"]
            ],
            step: "tiny footprints, no bigger than a thimble, leading away from {spot2}",
            steps: [
                "tiny footprints, no bigger than a thimble, leading away from {spot2}",
                "a tiny, tiny hat, dropped by an elf"
            ],
            setback: [
                "{Name} watched and watched, but nobody came. {He} waited, and waited, until {his} eyes grew heavy, and {his} head began to nod. \"I'm not asleep,\" {he} mumbled. \"I'm just resting my eyes.\""
            ],
            startTok: {
                mended: [
                    "{His} boots had been mended! The hole was sewn up with tiny, tiny stitches, and the laces were tied in a neat bow.",
                    "The hole in {his} scarf was sewn up with tiny, tiny stitches. And {his} toy's wheel didn't wobble at all."
                ]
            },
            stay: true,
            refrain: [
                "\"Snip and snap and stitch and sew,\" said {Name} sleepily. \"Who could mend them? I'd love to know!\"",
                "\"Snip and snap and stitch and sew,\" whispered {Name}. \"Who's been mending? I'd love to know!\"",
                "And from far away came a tiny song: \"Snip and snap and stitch and sew, thank you, thank you, now off we go!\""
            ],
            hard: "Staying awake was very, very hard, and everyone's eyes kept closing.",
            part: "Meeting the elves?",
            waitFor: "the elves to come",
            avoid: "wanted to hurry|slowcoach",
            fly: "{Name} flew up a little way, very quietly. And {he} hovered there, watching and watching, as still as could be. But nobody came, not while {he} was up in the air. So down {he} floated again, to wait on the ground.",
            solveByStep: [
                [
                    "a tiny, tiny hat, dropped by an elf",
                    "In a pocket was a scrap of soft cloth, brought from home for mending. So {Name} had an idea. With {helper}'s help, {he} made two pairs of tiny socks. {He} tucked in the tiny hat an elf had dropped. {He} tucked it in with the socks. Its owner would be sure to find it there. {He} left them out with a note that said: Thank you. When the elves found them, they danced with joy. One very small elf snatched up the lost hat. The elf popped it straight back on. \"Thank you,\" they squeaked. \"Kindness is the best mending of all.\" Then they all skipped all the way home."
                ]
            ]
        },
        treasure: {
            label: "Treasure Hunt",
            emoji: "🗺️",
            title: "{Name} and the Treasure Hunt",
            premise: "{Name} had a friend. It was {helper}. {HShe} had asked {NameAll} to come and visit {place}. {HShe} had said {hshe} would be watching for {tThem}.",   // cluster B: a planned day and the guide promised and watching, before the journey - no nearby/invited join
            premisePapa: "{papa} said {papaHe} would come along too. {PapaHe} would look after {Name} on the way.",
            papaTour: "{papa} led the way in. {Name} followed close behind.",
            seedAfterPapaTour: true,
            seed: ["Nearby lived {helper}. {HShe} was watching for {tThem}, just as {hshe} had said {hshe} would. {HShe} was waiting to show {tThem} all the interesting places {inPlace}."],   // cluster B: met as arranged, tour as stated purpose (the beach telling keeps Clem's own seed)
            noTags: true,   // cluster B: no presence tags - the guide tours, counts, digs and leads back
            noWander: true,
            tourByPlace: {   // cluster B: one fitted picture per place (the beach keeps Clem's told tour in its start)
                garden: "{helperName} showed {tThem} around {place}. First came the apple tree. Its branches spread wide overhead. Then came the old shed. Its door stood open. Last came the vegetable patch. Green rows marched away in lines.",
                park: "{helperName} showed {tThem} around {place}. First came the swings. They creaked gently in the breeze. Their chains rattled softly. Then came the big slide. It was tall and shiny. From the top, you could see over the whole park. Last came the bandstand. Its roof was painted red. Music played there on sunny days.",
                forest: "{helperName} showed {tThem} around {place}. First came a mossy log. Tiny mushrooms grew along it. Then came a pile of crunchy leaves. They rustled underfoot. Last came the roots of a big oak tree. They curled like sleeping snakes.",
                river: "{helperName} showed {tThem} around {place}. First came the little wooden jetty. Little boats bobbed beside it. It creaked under their feet. Then came the old willow tree. Its leaves trailed in the river. Underneath, the light was green and cool. Last came the tall reeds. They whispered in the breeze. Dragonflies zipped between them.",
                farm: "{helperName} showed {tThem} around {place}. First came the big red barn. Its doors stood wide open. Then came the hay bales. They smelled sweet and dry. Last came the muddy duck pond. Ducks paddled round and round.",
                zoo: "{helperName} showed {tThem} around {place}. First came the penguin pool. Penguins waddled round it. Then came the elephant house. Its doors were very big. Last came the monkey trees. Monkeys swung between the branches.",
                mountain: "{helperName} showed {tThem} around {place}. First came a mossy boulder. It was soft as a cushion. Then came a little mountain stream. It sparkled over the stones. Last came a patch of purple heather. Bees hummed over it.",
                desert: "{helperName} showed {tThem} around {place}. First came a tall cactus. It wore a pink flower. Then came a golden sand dune. Its top curved like a wave. Last came a smooth red rock. It was warm from the sun.",
                jungle: "{helperName} showed {tThem} around {place}. First came a giant leaf. It was big as an umbrella. Then came a twisty vine. It curled round and round. Last came a big hollow log. Something rustled inside it.",
                australia: "{helperName} showed {tThem} around {place}. First came a big gum tree. Its bark peeled in ribbons. Then came the golden beach. The sand shone in the light. Last came the edge of the bush. Birds called from the leaves.",
                kenya: "{helperName} showed {tThem} around {place}. First came a big acacia tree. Its shade spread wide. Then came the watering hole. Footprints marked the mud. Last came the tall golden grass. It whispered in the breeze.",
                faraway: "{helperName} showed {tThem} around {place}. First came {spot1}. {tourWonder1} Then came {spot2}. {tourWonder2} Last came {spot3}. {tourWonder3}",
                dino: "{helperName} showed {tThem} around {place}. First came the giant ferns. They stood tall and green. Then came the warm springs. Steam rose in soft clouds. Last came a big nest of speckled eggs. It was warm and quiet.",
                fairyland: "{helperName} showed {tThem} around {place}. First came a ring of toadstools. Their caps were red and spotty. Then came a little chocolate stream. It sparkled brown in the light. Last came a bush covered in sweets. Bright sweets hung from its branches."
            },
            leadBack: {   // cluster B: the guide leads them back to the way out (the beach keeps Clem's own farewell, and the engine stands this down there)
                garden: { secret: "back along the garden path to the leaf door", other: "back along the garden path to the back door" },
                park: { secret: "back along the park path to the big iron gates", other: "back along the park path to the park gate" },
                forest: { secret: "back along the forest path to the little round door", other: "back along the forest path to the edge of the forest" },
                river: { secret: "back along the towpath to the little wooden jetty", other: "back along the towpath to the little wooden jetty" },
                beach: { secret: "back along the sandy path to the clam-shell door", other: "back along the sandy path to the cliff path" },
                farm: { secret: "back along the farm lane to the farm gate", other: "back along the farm lane to the farm gate" },
                zoo: { secret: "back along the zoo path to the big wooden gate", other: "back along the zoo path to the zoo gate" },
                mountain: { secret: "back along the mountain path to the way out", other: "back along the mountain path to the way out" },
                desert: { secret: "back along the desert track to the way out", other: "back along the desert track to the way out" },
                jungle: { secret: "back along the jungle path to the way out", other: "back along the jungle path to the way out" },
                australia: { secret: "back along the dusty track to the way out", other: "back along the dusty track to the way out" },
                kenya: { secret: "back along the grassland path to the way out", other: "back along the grassland path to the way out" },
                faraway: { secret: "back along the sparkly path to the way out", other: "back along the sparkly path to the way out" },
                dino: { secret: "back along the valley path to the way out", other: "back along the valley path to the way out" },
                fairyland: { secret: "back along the fairy path to the big, heavy door", other: "back along the fairy path to the edge of Fairyland" }
            },
            endingScenes: {
                party: "Then it was time for a party! {helperName} fetched a little party bag. Out came tiny sandwiches and a cake with pink icing. Paper lanterns glowed above them. {party} shared the sandwiches and cake. They laughed and played games together.",
                dance: "Then {helperName} sang the map song, fast and loud, clapping the beat. {party} stamped and spun and bumped into each other, laughing. They danced until they were breathless and their legs ached.",
                singsong: "Then {party} gathered round for a sing-song. {helperName} hummed the tune. {Name} sang along, softer and sleepier. Soon everyone was swaying gently.",
                picnic: "Then {helperName} fetched a picnic basket. {party} sat down for a picnic under the first stars. Inside were jam sandwiches, warm drinks and sweet strawberries. {helperName} told stories while they munched happily."
            },
            refrainIntro: "{oneName} read out the words at the top of the map. The words had a rhyme. \"Shall we sing it?\" said {oneName2}.",   // cluster B: the words are read, then sung in their own paragraph - the reading never quotes them, so the refrain stands exactly three times, all sung, the third changed
            refrainIntroPapa: "{papa} looked at the words on the map. \"Shall I read it?\" {papaHe} said.",   // V4.177: Laurence - only the grown-up reads the words first; the girls cannot know them yet, and sing them once they do
            refrainIntroSolo: "{Name} read out the words at the top of the map. The words had a rhyme. \"I shall sing it,\" {he} said.",
            start: [
                "Lying on the ground by {spot1} was an old treasure map, with clues written on it. It was rolled up and tied with a red ribbon. {Name} unrolled it. It showed {place}. At the top were some rhyming words. Underneath was the first clue.",
                "By {spot1} lay a bottle with a cork in the top. Inside it was a treasure map, with clues written on it! It showed {place}. At the top were some rhyming words. \"A treasure hunt!\" said {Name}. \"Let's go!\""
            ],
            search: [
                "\"Let's follow the map,\" said {Name}. The first clue said: Count ten steps from {spot1}, then look down. {helperName} counted with {tThem}. One, two, three... all the way to ten. After ten steps, there was a big pebble by {spot2}. {wolfySniff} {oneName} lifted the pebble. Underneath it was the second clue! It said: Now look for somewhere cosy and quiet.",   // V4.11: the clue's "round" is extinct across the clue family (Muse takeover, Step 3 loop 3): the answer is the place's {snug}, which is a corner or a boat or a palm shade at most treasure places, so the shape demand could never be earned
                "On the map, a line of dots had appeared. The dots were glowing. \"Look!\" said {oneName}. \"I think the dots are showing us the way.\" Step by step, {tThey} followed the dots, past {spot3}. \"Cosy and quiet,\" said {oneName2}. \"Not one or the other. Both at once.\" Then the dots stopped beside {snug}. And there the dots made a big red X."
            ],
            helper: [
                "\"The X is here,\" said {oneName2}. \"So the treasure is under the X. We dig here.\" {helperName} nodded. \"Treasure is never lying on top,\" {hshe} said. So everyone dug together. They dug and dug, until {oneName} felt something hard.",
            ],   // cluster B: the child's idea from the X, the guide's knowledge, hands digging (the beach model) - no spade fetched from nowhere
            helperPapa: "\"The X is here,\" said {oneName2}. \"So the treasure is under the X. We dig here.\" {helperName} nodded. \"Treasure is never lying on top,\" {hshe} said. So everyone dug together. They dug and dug, until {oneName} felt something hard.",
            solve: [
                "{party} pulled it out together. It was a wooden chest, banded with iron. Inside the chest was a golden key, a bag of chocolate coins, and a music box. The key was the key for the music box! {party} wound it up, and it played a melody that would be great to dance to. Tucked into the lid of the treasure chest was a note. It said: Well done, you are the best, please share what's in my treasure chest! So everyone had a chocolate coin each, and listened to the music box."
            ],   // cluster B: the chest the hands found is pulled out - digging never turns into looking, and there is one solve
            solveTags: [[]],
            step: "the next clue",
            powerStep: "an arrow scratched on a stone, pointing just the way the map said",
            steps: ["the next clue", "a tiny dotted line, just like the one on the map"],
            setback: [
                "The second clue was tricky. {TThey} looked in the cosiest corner {tThey} could find, but it wasn't quiet. {TThey} looked in the quietest place {tThey} could find, but it wasn't cosy. \"Hmm,\" said {Name}. \"Cosy and quiet. Where can it be?\" Then {friend} remembered the map. \"What about the words on the map?\" {fhe} asked. \"Let's sing them,\" said {oneName2}. \"It might help.\"",
                "Then, whoosh! The map slipped out of {Name}'s hands and went tumbling away. {TThey} chased it this way, and that way, round and round. At last, it landed by {spot3}, with a soft flump. \"Got it!\" puffed {Name}. Then {friend} remembered the map. \"What about the words on the map?\" {fhe} asked. \"Let's sing them,\" said {oneName2}. \"It might help.\""
            ],   // cluster B: the friend's idea earns the second singing, and the singing wakes the dots - causality, not a restated clue
            setbackSolo: "The second clue was tricky. {TThey} looked in the cosiest corner {tThey} could find, but it wasn't quiet. {TThey} looked in the quietest place {tThey} could find, but it wasn't cosy. \"Hmm,\" said {Name}. \"Cosy and quiet. Where can it be?\" Then {oneName2} looked at the map again. \"The words on the map!\" {oneName2he} said. \"Let's sing them. It might help.\"",
            setbackPapa: "The second clue was tricky. {TThey} looked in the cosiest corner {tThey} could find, but it wasn't quiet. {TThey} looked in the quietest place {tThey} could find, but it wasn't cosy. \"Hmm,\" said {Name}. \"Cosy and quiet. Where can it be?\" {papa} held the map steady for {tThem}. Then {oneName2} looked at the words again. \"The words on the map!\" {oneName2he} said. \"Let's sing them. It might help.\"",
            sbBefore: true,
            refrain: [
                "\"X marks the spot,\" sang {NameAll}{togetherWord}. \"X marks the spot, whatever is there, you'll find the lot!\"",   // cluster B: sung, in its own paragraph, the map's words unchanged   // V4.83: the song is placed and discovered (Laurence's beach reader pass) - the words stand at the top of the map (the adventure's found object, route (a) of the found-words pattern), they are READ OUT, and then they are SUNG; before V4.83 they were only read aloud and nobody sang   // V4.86: the singing is motivated by the rhyme (Laurence's second pass: "As the words had a rhyme, Flora decided to sing them") - the reader of the words is the one who decides   // V4.88: the map's words say YOU'LL (Laurence's third pass) - the map speaks to the finders, and every singing quotes them unchanged; only the ending's reply changes them, into the party's own report ("And we found the lot!")
                "\"X marks the spot,\" sang {NameAll} again. \"X marks the spot, whatever is there, you'll find the lot!\"",
                "{oneName} smiled and cried, \"X marks the spot!\" And everybody shouted, \"And we found the lot!\" in reply."   // V4.86: the cheer is call and reply (Laurence's second pass) - the lead hero cries the first line, smiling, and everybody shouts the second back; before, "everybody cheered" spent both lines at once
            ],
            songFor: "a treasure hunt",   // V4.83: the refrain's introduction names the undertaking (Laurence's reader pass), never the blanket "journey"
            foundObject: true,   // V4.83: route (a) of the found-words pattern - the map itself carries the song's words, so no pocket or rubbish discovery is built for this adventure
            mapOut: "{Name} shook the treasure map out of the bottle.",   // V4.88: the map is taken OUT before its words are read (Laurence's third Treasure Hunt pass) - spent by the engine between the start and the first refrain appearance, only where the drawn start found the map inside the bottle (mapOutIf); the beach telling carries its own, spent on every draw
            mapOutPapa: "{papa} shook the treasure map out of the bottle.",   // V4.88: Laurence's own beat, fitted to the grown-up who reads the words where he came along
            mapOutIf: [1],   // V4.88: only the bottle start (start[1]) keeps the map inside a bottle; the rolled-up map of start[0] is already out
            strong: "{Name} moved {heavy} out of the way, as easily as a feather. Now everyone could follow the dotted line again.",
            arriveLast: true,
            softHome: { train: "With tired steps, {tThey} climbed into the steam train. {TThey} chugged home through the evening. The magic had softened the clickety-clack into a little lullaby. Slicky-slack, slicky-slack, we're coming back." },   // V4.83: the homeward softening comes to the Treasure Hunt too (Laurence's last note of the beach reader pass: "We just need the slicky-slack changes to the noise") - the lullaby's own text, with its hour fitted to this story's day (the lullaby travels home through the night; the beach party travels home through the evening)
            at: {
                beach: {   // V4.83: the beach telling, rebuilt on Laurence's reader pass (2026-12-09) - the trip is planned to see Clem, Clem waits and gives the tour, the bottle is found on the tour and opened in stages, Clem finds the second clue with his claws, and the cave chain runs as Laurence designed it
                    premise: "Their friend {helper} had asked {tThem} to come down to the beach today. {HShe} had promised {tThem} a guided tour of the beach.",   // cluster B: the settled tripLead stands as the premise, so it is said once, before the journey
                    papaTour: null,   // cluster B: Papa's work here is his own boarding and opening the bottle; no path-leading beat is pasted onto the settled staging
                    seedAfterPapaTour: false,   // the lullaby's shape (V4.77's ground): the planned trip names the friend by design, and the seed - not the tripLead - is where he is introduced and found waiting; a second naming here beyond the plan would make the first-mention pass swap the seed's full introduction into it and leave the seed bare (class 51)   // V4.89: split into two sentences, one idea each (Laurence's fourth pass, and his new standing rule beside the 18-word guard) - the trip in the first, its purpose in the second; "another friend" goes (in the Papa form there is no other friend for Clem to be another of)
                    seed: ["On the beach, {helper} was waiting in a rock pool, watching for {tThem}."],   // V4.86: Clem is PLACED, not "Nearby" (Laurence's second pass) - on the beach, close to the station the train has just brought them to, waiting in his rock pool and watching for the party, as arranged
                    start: [[
                        "\"Welcome to the beach!\" said {helperName}, clicking {hhis} claws. \"Let me show you round.\" First came the high cliffs. Gulls nested halfway up, calling down. Then came the rock pools. Crabs no bigger than thumbs hid under the stones. \"I used to live there when I was young,\" said {helperName}. After the rock pools, they came to the ice-cream place. It was Kerry's Ice Cream Shop. {HShe} showed them the smelly seaweed. It popped when they trod on it. Last came the sand castles. They looked just like miniature palaces.",   // V4.89: the shop is NAMED (Laurence's fourth pass) - Kerry's Ice Cream Shop, so the first clue can start from it by name; a named place is findable again, "the shops to buy ice-cream" was only a description
                        "{helperName} hated rubbish on {hhis} beach. As {tThey} explored, {tThey} picked up what people had left behind. There were crisp packets, and an old sock, and a bottle. The bottle was green and cloudy. It had a cork in the top.",   // V4.89: "As they explored the beach" (Laurence's fourth pass) - "as they went" went nowhere in particular; they were exploring, on Clem's tour of his beach
                        "As {tThey} turned it round and looked more closely, {tThey} could see something inside."   // V4.88: the bottle is picked up ONCE (Laurence's third pass) - it was gathered with the rubbish in the paragraph before, so the closer look continues from hands already holding it; the second picking-up is cut   // V4.89: Laurence's fourth-pass staging replaces the closer look - the discovery is earned step by step (turn it, look closer, something inside), in short sentences (a discovery should hurry a little, his note in the same pass); the "with Papa close by" presence tag that stood here is cut, and what comes out of the bottle is spent by the bottleOut beat glued to this paragraph, in the form of whoever opens it
                    ]],
                    search: [
                        "\"Let's follow the map,\" said {Name}. The first clue said: Count ten steps from Kerry's Ice Cream Shop towards the sea, then look down. One, two, three... all the way to ten. After ten steps, there was a pile of seaweed and a big pebble. {wolfySniff} {helperName} lifted the big pebble with {hhis} claws. And underneath it was the second clue! It said: Now look for somewhere cool and quiet.",   // V4.86: the place is shown before anything is used from it (Laurence's second pass) - first the pile of seaweed and the big pebble are SEEN, then Clem lifts the pebble; before, the pebble was lifted from beside an unseen {spot2}   // V4.88: cool, not cosy, in this telling (Laurence's third pass)   // V4.89: the clue starts from a fixed point (Laurence's fourth pass) - the bottle could have washed up anywhere, so the steps are counted from Kerry's Ice Cream Shop, the named shop Clem showed them on the tour; Count, not Walk, because the counting aloud is the join-in
                        "On the map, a line of dots had appeared. The dots were glowing. \"Look!\" said {oneName}. \"I think the dots are showing us the way.\" Step by step, {tThey} followed the dots. Then {oneName2} looked up and pointed. \"Look!\" {oneName2he} said. \"We are heading to one of the caves. That one over there. And the entrance is shaped like an X!\""   // V4.89: the magic is SHOWN, not announced (Laurence's fourth pass, his exact staging) - the song wakes the map, the dots appear and glow, and a child works out what they mean; the two-sides cave checking and the empty caves are RETIRED (the dots lead, so checking empty caves is machinery the story no longer needs), and the inside of the cave is spent by the postSearch beat, after the run to it
                    ],
                    setback: [
                        "\"Somewhere cool and quiet,\" said {Name}. \"Where could that be?\" \"The caves in the cliffs are cool and quiet,\" said {helperName}. \"Except for the drips.\" \"Caves!\" cried {Name}, pointing along the beach. \"Look! There are four caves. Two on this side of the beach, and two on the other.\" But which way should they go? Nobody knew. Then {friend} remembered the map. \"What about the words on the map?\" {fhe} asked. \"Let's sing them,\" said {oneName2}. \"It might help.\""   // V4.86: the chain runs as dialogue (Laurence's second pass) - the pointing belongs to the child who cried "Look!" (singular, folded into the cry); the kicked sand and the spoiled day are KILLED (a good day has not earned a feel beat at a puzzle); Sparkle remembers the map and ASKS, the one who read the words answers with the first line and proposes the singing, and the refrain that follows is the singing. The answer carries {fhim} so that, with no friend along, it falls with the question and the proposal stands alone   // V4.88: cool, not cosy (Laurence's third pass)
                    ],
                    setbackPapa: "\"Somewhere cool and quiet,\" said {Name}. \"Where could that be?\" \"The caves in the cliffs are cool and quiet,\" said {helperName}. \"Except for the drips.\" \"Caves!\" cried {Name}, pointing along the beach. \"Look! There are four caves. Two on this side of the beach, and two on the other.\" But which way should they go? Nobody knew. {papa} held the map steady for {tThem}. \"The words on the map!\" said {oneName2}. \"Let's sing them. It might help.\"",   // V4.86: with Papa along, Papa read the words (the papaRefrain), so Papa answers the question - spent by the engine's setbackPapa hook at the setback pick, the twin of the papaRefrain hook   // V4.88: cool, not cosy (Laurence's third pass)   // V4.89: the exchange is cast from whoever is present (Laurence's fourth pass, repairing the floating proposal of the V4.88 demonstration, where the friend's question and its {fhim} answer fell away together and "Let's sing it altogether. It might help." stood with no owner): a hero remembers the map and asks, Papa repeats the words VERBATIM (he read them out in the first place, so he is the one who remembers them exactly), and the same hero proposes the singing. No speech in this telling floats unattributed
                    setbackSolo: "\"Somewhere cool and quiet,\" said {Name}. \"Where could that be?\" \"The caves in the cliffs are cool and quiet,\" said {helperName}. \"Except for the drips.\" \"Caves!\" cried {Name}, pointing along the beach. \"Look! There are four caves. Two on this side of the beach, and two on the other.\" But which way should they go? Nobody knew. \"The words on the map!\" said {oneName2}. \"Let's sing them. It might help.\"",   // V4.89: the heroes-alone form of the same exchange (no grown-up, no friend) - one hero remembers and asks, the lead hero answers with the words verbatim, and the rememberer proposes the singing; spent by the engine's setbackSolo hook where neither the Papa form nor the friend form can stand, so the proposal never floats in this form either. With one hero the two roles are hers alone, and the exchange reads as thinking aloud
                    rideFlight: "\"I have an idea!\" said {friend}. \"Climb on my back. We shall search the whole beach, and take a closer look at those caves.\" {oneName} picked {helperName} up, and held {hher} safely. Up they flew, over the sand and the rock pools. And there, on one side of the beach, was a cave with an entrance shaped like an X! \"Just like the map!\" cried {Name}. {friend} landed softly on the sand. {Name} slid down from {friend}'s back. Inside the cave, cool and quiet, stood an old rowing boat. Painted on its side was a big red X. And an arrow, pointing down.",   // V4.86: the idea states its errand (Laurence's second pass: search the whole beach AND take a close look at those caves), and Clem flies too - the lead hero picks him up and holds him safely, so nobody in the party is left behind on the beach   // V4.88: a CLOSER look (Laurence's third pass), and the cave is cool and quiet, not cosy   // V4.89: the X is painted on the BOAT's side, with an arrow pointing down (Laurence's fourth pass) - the boat itself is the marker, a picture a child keeps, in place of an X standing beside it
                    rideFlightPapa: "And the magic, or whatever it was, seemed to work at once. \"I have an idea!\" said {friend}. \"Climb on my back. We shall search the whole beach, and take a closer look at those caves.\" {papa} picked {helperName} up, and climbed on too, holding {hher} safely. Up they flew, over the sand and the rock pools. And there, on one side of the beach, was a cave with an entrance shaped like an X! \"Just like the map!\" cried {Name}. {friend} landed softly on the sand. {Name} slid down from {friend}'s back. Inside the cave, cool and quiet, stood an old rowing boat. Painted on its side was a big red X. And an arrow, pointing down.",   // V4.86: with Papa along, Papa picks Clem up and carries him (Laurence's second pass: "Papa can pick him up?") - spent by the engine's rideFlight hook where the telling carries one and Papa came along   // V4.88: a closer look, and cool and quiet, as in the flight's other form   // V4.89: the painted X and the arrow, as in the flight's other form
                    searchAlt: [
                        null,
                        "\"X marks the spot!\" said {Name}. \"Just like the song!\" {TThey} looked at the boat, and at the big red X painted on its side. This was the place, cool and quiet at last."   // V4.89: the X they look at is the painted one, on the boat's side (Laurence's fourth pass), not an X beside it
                    ],
                    searchAltIf: "shaped like an X",
                    mapOut: null,   // V4.89: this telling no longer takes the map out in a beat of its own - Laurence's fourth-pass staging brings the paper out inside the discovery itself (the bottleOut beat below, glued to the bottle paragraph), cork and all; the generic mapOut stands for the other places' bottle start, and this telling's null keeps it out of here
                    bottleOut: "{oneName} pulled out the cork and tipped out a piece of paper. The paper looked very old. At the top were some words. Underneath was a drawing of the beach, with clues written to the side. Everyone crowded in closer. \"It's a treasure map!\" cried {oneName2}. \"With clues!\"",   // V4.89: the rest of Laurence's fourth-pass discovery, glued to the bottle paragraph by the engine's bottleOut spend - the paper comes out, is seen to be old, its words at the TOP and its drawing underneath (he corrected his own "underneath" slip in the pass), everyone leans in, and the hero who has been looking closest cries what it is. The words are read by the refrain that follows, as before
                    bottleOutPapa: "{papa} pulled out the cork and tipped out a piece of paper. The paper looked very old. At the top were some words. Underneath was a drawing of the beach, with clues written to the side. Everyone crowded in closer. \"It's a treasure map!\" cried {oneName2}. \"With clues!\"",   // V4.89: with Papa along, Papa opens the bottle (his hands do the grown-up's work, as his map-reading does below) - the same staging, in the form of whoever opens it, the twin of the mapOutPapa hook it replaces here
                    boardPapa: "{papa} took {Name} to the station. {TThey} climbed aboard a shiny green steam train.",   // V4.89: the grown-up's own boarding (Laurence's fourth pass, his exact sentences) - he takes the children to the station and they climb aboard together; spent by the engine in place of the stock setoff's fitted boarding sentence on the train, the whistle and the chug following as before. The grown-up leads or walks with the children; he is never "close behind" them
                    postSearch: "{oneName} picked up {helperName}. Then {tThey} all ran across the beach to the cave. Inside the cave, cool and quiet, stood an old rowing boat. The only noise was the splash of the water as it dripped from the ceiling. Painted on its side was a big red X. And an arrow, pointing down.",   // V4.179: Laurence - the only noise is the splash of the water as it drips from the ceiling // V4.89: after the dots have led and the X cave is spotted (Laurence's fourth pass) - the lead hero picks Clem up and they all run to the cave, and inside stands the boat with the X painted on its side. Spent by the engine's postSearch hook only where the ground (dots) form of the search was spent; the flight form lands them inside already and never takes this beat
                    postSearchPapa: "{papa} picked up {helperName}. Then {tThey} all ran across the beach to the cave. Inside the cave, cool and quiet, stood an old rowing boat. The only noise was the splash of the water as it dripped from the ceiling. Painted on its side was a big red X. And an arrow, pointing down.",   // V4.179: the drips, as above // V4.89: with Papa along, Papa picks Clem up (Laurence's second pass ruled Clem is not left behind; the fourth pass gives the carrying to Papa and the running to everyone) - Clem is carried, not left, and not luggage either: at the close he walks home by his own choice
                    helper: [
                        "\"Is this where we dig?\" asked {oneName2}. \"Treasure is never lying on top,\" said {helperName}. So {tThey} dug with {tTheir} hands. {TThey} dug and dug, until {oneName} felt something hard."   // V4.89: the digging (Laurence's fourth pass) - Clem's spade errand is CUT (a carried crab cannot run errands, and a crab's spade would dig nothing); Clem contributes what a guide can, his knowledge ("Treasure is always a little way down"), the party digs with their hands, and the lead hero's hands find what is hard. The chest itself is this telling's solve, below
                    ],
                    helperPapa: "\"Is this where we dig?\" asked {oneName2}. \"Treasure is never lying on top,\" said {helperName}. So {tThey} dug with {tTheir} hands. {TThey} dug and dug, until {oneName} felt something hard.",   // V4.89: with Papa along, it is Papa's hand that finds the hard thing (Laurence's fourth pass, his staging) - spent by the engine's helperPapa hook at the helper spend, the twin of setbackPapa
                    solve: [
                        "{TThey} pulled it out together. It was a wooden chest, banded with iron. Inside the chest was a golden key, a bag of chocolate coins, and a music box. The key was the key for the music box! {Name} wound it up, and it played a melody that would be great to dance to. Tucked into the lid of the treasure chest was a note. It said: Well done, you are the best, please share what's in my treasure chest! So {Name} had a chocolate coin each, and listened to the music box."   // V4.168: hands wind, children eat; the chest sequence as before (Laurence's fourth pass: key, coins, music box, note, a coin each, then the call-and-reply cheer), opened from this telling's own digging - the generic solve's "They dug and dug... clonk!" would dig a second time, with a spade's sound, after hands have already found the chest
                    ],
                    farewell: "But now it was time to go home. The light was going. {helperName} scuttled sideways home to {hhis} rock pool, waving one claw. \"Come back and we'll dig somewhere else next time,\" {hshe} called. {Name} waved back.",   // V4.89: the telling's own farewell (Laurence's fourth pass, his text) - the summing-up in the narrator's bedtime voice, the day's lateness as the clock, and Clem walking home by his own choice (not left behind, not luggage). Spent by the engine in the home section, before the journey home; the stock "Before going home" farewell is not inserted after it, because this paragraph farewells him in the closing passes' own scan (his name with a waved goodbye in it)
                    // V4.90: the wizardEnd flag stood here in V4.89 and is gone - the grown-up frame is engine-wide now (Laurence's ruling), so no telling carries it or needs it: the introduction and the whispered ending travel together in every adventure, whenever a grown-up comes along, spent by the engine's closing pass. Clem's talking in this telling is licensed by the introduction itself ("magic seemed to follow him"), so no extra magic announcement stands here
                    // V4.88: the boulder paragraph stood here in the pass notes - it was the strong power's use, and the chosen power is now killed whole (Laurence, later the same day), so no strength beat of any kind stands in this telling, or in any other
                    noFeel: true,   // V4.86: no feelings beat fires after this telling's setback (Laurence's second pass killed the caves frustration outright: a good day has not earned a feel beat at a puzzle) - this closes the beat slot here entirely, superseding V4.83's feelAvoid, which only filtered the frustrated wording out of the pool and left a disappointed or worried beat possible
                    noTags: true   // V4.83: no presence reminder tags in this telling (Laurence's ruling, extended from the Lost Lullaby's at V4.82) - Clem is placed by his tour, his waiting and his claw-work, never by a "Clem was still with them"
                }
            },
            hard: "The clues got harder and harder, and nobody could work out the next one.",
            part: "Finding the treasure?",
            waitFor: "to find the treasure",
            avoid: "fork in the path|which way",
            fly: "\"Hold on!\" said {Name}, and up {he} flew. From high above, {he} could see the dotted line, going on and on. \"It goes that way!\" {he} called, and floated gently back down to tell everyone."
        },
        birthday: {
            label: "Birthday Surprise",
            emoji: "🎂",
            title: "{Name} and the Birthday Surprise",
            start: [
                "{Name} had a secret. Today was {friend}'s birthday, and {Name} wanted to give {fhim} the best surprise ever. \"{We}'ll need a cake, some decorations, and lots of friends,\" {he} thought.",
                "While {friend} was busy looking at everything, {Name} whispered to a little bird, \"It's {friend}'s birthday today. {We} want to make a surprise party, but it has to be a secret!\" The little bird nodded, and promised not to tell."
            ],
            search: [
                "While {friend} was having a little nap, {Name} gathered everything for a cake. {He} found sweet berries by {spot1}, and a little pot of honey by {spot2}. \"Perfect,\" whispered {Name}, and {he} hid them carefully away.",
                "Next, {Name} tiptoed round, inviting everyone to the party. \"It's a secret,\" {he} whispered to them all. And everyone smiled, and promised to keep the secret."
            ],
            helper: [
                "{helper} helped with the decorations. They hung paper chains and little lanterns around {snug}. And {helper} baked the cake. The cake had berries on top. It had {friend}'s name in pink icing.",
                "{helper} came bustling in, smiling all over {hhis} face. \"A party!\" {hshe} said. \"Then you will need these!\" And {hshe} tied a bunch of bright balloons all round {snug}. The party place looked cheerful and ready."
            ],
            solve: [
                "\"Keep your eyes closed,\" said {Name}, leading {friend} slowly along. \"Now... open them!\" \"SURPRISE!\" shouted everyone. {friend} was so happy that {fhe} did a little dance. It was the best birthday party ever.",
                "When {friend} saw the lanterns, the cake and all {fhis} friends, {fhe} gasped. \"Is this for me?\" \"Happy birthday!\" everyone sang. {friend} blew out the candle and made a wish. And {fhe} gave {Name} the biggest thank-you hug in the world."
            ],
            solveTags: [
                ["party"],
                ["party"]
            ],
            step: "some pretty flowers for the party table",
            steps: ["some pretty flowers for the party table", "a tall candle for the birthday cake"],
            setback: [
                "Then {Name} went to the hiding place, and oh no! Some hungry little creatures had found the berries, and gobbled up every single one. \"Never mind,\" said {Name}, taking a deep breath. \"I'll find some more.\" And {he} did, though it took a very long time.",
                "Then, uh-oh! The pot of honey tipped over, and honey went everywhere. It went on the ground, on the berries, and all over {Name}'s fingers. \"Oh no,\" said {Name}. Then {he} licked {his} fingers, and giggled. \"Well, at least it's delicious.\""
            ],
            alone: {
                start: [
                    "{Name} had a secret. Today was the birthday of {helper}, and {Name} wanted to give {hher} the best surprise ever. There would need to be a cake, some decorations, and lots of friends."
                ],
                search: [
                    "While {helper} was busy, {Name} gathered everything for a cake. {He} found sweet berries by {spot1}, and a little pot of honey by {spot2}. \"Perfect,\" whispered {Name}, and {he} hid them carefully away.",
                    "Next, {Name} tiptoed round, inviting everyone to the party. \"It's a secret,\" {he} whispered to them all. And everyone smiled, and promised to keep the secret."
                ],
                helper: [
                    "Everyone helped with the decorations. They hung paper chains and little lanterns around {snug}. Together, they made a cake. The cake had berries on top. It had {helper}'s name in pink icing."
                ],
                solve: [
                    "\"Keep your eyes closed,\" said {Name}, leading {helper} slowly along. \"Now... open them!\" \"SURPRISE!\" shouted everyone. {helper} was so happy that {hshe} did a little dance. It was the best birthday party ever."
                ]
            },
            plot2: {
                title: "{Name} and the Birthday Present",
                start: [
                    "It was {friend}'s birthday, and {Name} wanted to find {fhim} the most wonderful present in the world. \"But what?\" wondered {Name}. \"It has to be something really, really special.\"",
                    "\"It's {friend}'s birthday today,\" whispered {Name}, \"and I haven't found {fhim} a present yet!\" So, while {friend} was busy, {Name} set off to find the perfect one."
                ],
                search: [
                    "First, {Name} looked by {spot1}. There was a shiny pebble. \"Too small,\" said {Name}. Then {he} looked by {spot2}. There was a great big floppy hat. \"Too floppy,\" said {Name}. \"It has to be just right.\"",
                    "{Name} asked all the creatures {inPlace}. \"What's the best present in the world?\" \"Something sweet,\" said one. \"Something shiny,\" said another. \"Something you can bounce,\" said a third. \"Oh dear,\" said {Name}. \"Now I really don't know.\""
                ],
                setback: [
                    "At last, {Name} found something lovely by {spot3}: a beautiful bubble, shimmering with every colour. \"Perfect!\" said {Name}, and cradled it in {his} hands. But then... pop! The bubble was gone. \"Oh no,\" sighed {Name}.",
                    "Then {Name} picked a bunch of pretty flowers. But by the time {he} looked again, the flowers had gone all droopy and sleepy. \"Oh,\" said {Name}. \"They're tired too.\""
                ],
                helper: [
                    "Then {helper} came along, and saw how worried {he} looked. \"I can't find the perfect present,\" said {Name}. {helper} smiled, and showed {him} a very old card, a bit faded, with a wobbly drawing on it. \"A friend made this for me when I was small,\" {hshe} said. \"I keep it by my bed.\" \"You kept it!\" said {Name}. \"Not the sweet things, not the shiny things: the made thing! The perfect present isn't found at all. It's made, just for one person!\" \"Made for me, and kept for ever,\" said {helper}. \"That is the whole of it.\"",
                    "Then {helper} came along, and saw how worried {he} looked. \"I can't find the perfect present,\" said {Name}. {helper} smiled. {hshe} was wearing a very wonky scarf, with one end longer than the other. \"A friend made this for me,\" {hshe} said. \"It is my favourite thing I own.\" \"Your favourite, and it's wonky!\" said {Name}. \"Because it was made for you! That's it. I don't have to find the perfect present. I have to make one, just for {friend}!\" \"Wonky, and worn every single day,\" said {helper}. \"Made things are like that.\""
                ],
                solve: [
                    "So {Name} made a present. It was a picture of {friend} and {Name} together, side by side. It had a big yellow sun, and a heart in the corner. In it, {friend}'s ears were drawn much too big. Then, at a little birthday party {inPlace}, {friend} opened it, and laughed and laughed at the ears. And {fhis} eyes went wide. \"You made this? For me?\" {fhe} said. \"It's the best present I've ever had.\" And {fhe} kept it for ever and ever. \"Found is for anybody,\" said {Name}, happily. \"Made is for somebody.\"",
                    "So {Name} made up a birthday song, all about {friend}. The song had a twirly bit in the middle. It had a great big \"HOORAY!\" at the end. At the party, everyone gathered round, and {Name} sang it, loud and proud. At the twirly bit, everyone twirled. {friend} laughed and clapped, and joined in with the hooray. \"Nobody has ever made me a song before,\" {fhe} said. And {fhe} gave {Name} the biggest hug in the world. \"Found is for anybody,\" said {Name}, happily. \"Made is for somebody.\""
                ],
                solveTags: [
                    ["party"],
                    ["party", "singsong"]
                ],
                step: "some paper and crayons, just right for making something",
                steps: ["some paper and crayons, just right for making something", "a ribbon, just right for a bow"],
                alone: {
                    start: [
                        "It was the birthday of {helper}. And {Name} wanted to find {hher} the most wonderful present in the world. \"But what?\" wondered {Name}. \"It has to be something really, really special.\""
                    ],
                    helper: [
                        "Then {Name} sat down to think. {Name} thought about the pebble that was too small. {Name} thought about the hat that was too floppy. {Name} thought about the bubble that went pop. \"None of them were for anybody,\" said {Name} slowly. \"The perfect present isn't found at all. It's made, just for one person!\""
                    ],
                    solve: [
                        "So {Name} made a present. It was a picture of everyone together, side by side. It had a big yellow sun, and a heart in the corner. In it, {helper}'s ears were drawn much too big. Then, at a little birthday party {inPlace}, {helper} opened it, and laughed and laughed at the ears. And {hhis} eyes went wide. \"You made this? For me?\" {hshe} said. \"It's the best present I've ever had.\" \"Found is for anybody,\" said {Name}, happily. \"Made is for somebody.\"",
                        "So {Name} made up a birthday song, all about {helper}. The song had a twirly bit in the middle. It had a great big \"HOORAY!\" at the end. At the party, {Name} sang it, loud and proud. At the twirly bit, everyone twirled, {helper} too. And everyone joined in with the hooray. \"Nobody has ever made me a song before,\" said {helper}. And {helper} gave {Name} the biggest hug in the world. \"Found is for anybody,\" said {Name}, happily. \"Made is for somebody.\""
                    ]
                },
                strong: "With {his} super strength, {Name} lifted {heavy}, to see if there was a present hiding underneath. There wasn't, only a very surprised beetle. \"No presents under there,\" giggled {Name}, and set it gently back down.",
                refrain: [
                    "\"Not too big and not too small,\" said {Name}, setting off. \"The perfect present, best of all!\"",
                    "{Name} said it again, to keep everyone's spirits up: \"Not too big and not too small, the perfect present, best of all!\"",
                    "\"Not too big and not too small,\" said {Name}, smiling. \"A present made with love is best of all.\""
                ],
                part: "The birthday present?",
                hard: "Nothing seemed quite right for a present.",
                solveStepIf: "a ribbon, just right for a bow",
                solveStep: "So {Name} made a present. It was a picture of {friend} and {Name} together, side by side. It had a big yellow sun, and a heart in the corner. In it, {friend}'s ears were drawn much too big. {Name} tied it up with the ribbon, in a big, beautiful bow. Then, at a little birthday party {inPlace}, {friend} untied the bow, and laughed and laughed at the ears. And {fhis} eyes went wide. \"You made this? For me?\" {fhe} said. \"It's the best present I've ever had.\" And {fhe} kept it for ever and ever. \"Found is for anybody,\" said {Name}, happily. \"Made is for somebody.\"",
                solveByStep: [
                    ["some paper and crayons, just right for making something", "So {Name} took the paper and crayons, and made a present. It was a picture of {friend} and {Name} together, side by side. It had a big yellow sun, and a heart in the corner. In it, {friend}'s ears were drawn much too big. Then, at a little birthday party {inPlace}, {friend} opened it, and laughed and laughed at the ears. And {fhis} eyes went wide. \"You made this? For me?\" {fhe} said. \"It's the best present I've ever had.\" And {fhe} kept it for ever and ever. \"Found is for anybody,\" said {Name}, happily. \"Made is for somebody.\""]
                ]
            },
            stay: true,
            strong: "{Name} carried the great big party table, all by {him}self. {Name} carried it as easily as a feather. {Name} set it down, right in the middle of everything. It stood ready for the party.",
            refrain: [
                "{Name} put a finger to {his} lips. \"Hush, hush, not a peep,\" {he} whispered. \"The party is a secret we must keep!\"",
                "And {Name} whispered it again, very softly. \"Hush, hush, not a peep, the party is a secret we must keep!\"",
                "\"Happy birthday!\" laughed {NameAll}. \"No more hush and no more peep, that was the secret we had to keep!\""
            ],
            part: "The surprise party?",
            hard: "There was so much still to do, and the party was nearly here.",
            waitFor: "the party to start",
            solveStep: "The lanterns were lit, and the cake was ready. The party table stood there, with pretty flowers in the middle. All {fhis} friends were there. When {friend} saw it all, {fhe} gasped. \"Is this for me?\" \"Happy birthday!\" everyone sang. {friend} blew out the candle and made a wish. And {fhe} gave {Name} the biggest thank-you hug in the world.",
            solveByStep: [
                [
                    "a tall candle for the birthday cake",
                    "The lanterns were lit, and the cake was ready. The tall candle stood right in the middle of the cake. All {fhis} friends were there. When {friend} saw it all, {fhe} gasped. \"Is this for me?\" \"Happy birthday!\" everyone sang. {friend} blew out the tall candle, and made a wish. And {friend} gave {Name} the biggest thank-you hug in the world."
                ]
            ]
        },
        rainbow: {
            label: "Rainbow's End",
            emoji: "🌈",
            title: "{Name} and the End of the Rainbow",
            start: [
                "Just then, a beautiful rainbow appeared over {place}. Red, orange, yellow, green, blue, indigo and violet. \"They say there's something magical at the end of a rainbow,\" said {Name}. \"Let's find out!\"",
                "{Name} saw a moonbow, a rainbow made of moonlight. It was so close that it seemed to start right by {spot1}. \"I've always wanted to find the end of a rainbow,\" {he} said. So off {tThey} went to find it."
            ],
            search: [
                "But the end of a rainbow is a tricky thing. Every time {tThey} got close, it seemed to move a little further away. \"Let's keep going,\" said {Name}. And step by step, {tThey} followed the colours.",
                "At last, the colours were all around {tThem}, like walking through a soft, glowing mist. Red on {tTheir} {tNoses}, yellow on {tTheir} toes, and blue and green in {tTheir} hair. It tickled, and {tThey} giggled."
            ],
            helper: [
                "{helper} was following the colours too. \"Its end keeps stepping away from me,\" {hshe} said. \"If you find it, I should very much like to see it.\"",
                "{helper} was walking the rainbow path too, looking up, and down, and all around. \"The end never comes,\" {hshe} said, \"and yet the colours are all around me. Whatever can it mean?\""
            ],
            solve: [
                "Then {Name} stopped. \"The colours are all over {tUs},\" {he} said slowly. \"The end isn't running away. The end is where the rainbow comes down, and it has come down here.\" \"{helper} beamed. \"You worked it out,\" {hshe} said. There, right in front of {tThem}, was a pot. The pot was full not of gold, but of colours. The colours were bright and swirly. Each one turned slowly into the next. {Name} painted a picture of everyone {he} loved, and it shone like a rainbow. And the drips painted {helper} rainbow-striped, head to foot, and {hshe} wore them proudly.",
                "Then {Name} stopped. \"The colours are all over {tUs},\" {he} said slowly. \"The end isn't running away. The end is where the rainbow comes down, and it has come down here.\" \"{helper} beamed. \"You worked it out,\" {hshe} said. There, right in front of {tThem}, was a little pot of rainbow drops. Each drop was a different colour. Inside every drop, its colour turned slowly into the next. The colours turned like the sky at bedtime. {Name} chose the softest, sleepiest colours of all. {Name} kept them under {his} pillow, for rainbow dreams. One drop splashed {helper} rainbow-striped, head to foot. And {hshe} wore the stripes proudly."
            ],
            at: {
                sea: {
                    start: [
                        "Down through the water came a shimmer of sunlight. There, curving across the sea floor, was a beautiful underwater rainbow. Red, orange, yellow, green, blue, indigo and violet. \"They say there's something magical at the end of a rainbow,\" said {Name}. \"Let's find out!\"",
                        "{Name} saw a moonbow, a rainbow made of moonlight. It was so close that it seemed to start right by {spot1}. \"I've always wanted to find the end of a rainbow,\" {he} said. So off {tThey} went to find it."
                    ]
                },
                moon: {
                    start: [
                        "A comet came whizzing past. Behind it, it left a trail of colours, curving across the stars: a beautiful rainbow. Red, orange, yellow, green, blue, indigo and violet. \"They say there's something magical at the end of a rainbow,\" said {Name}. \"Let's find out!\"",
                        "{Name} saw a moonbow, a rainbow made of moonlight. It was so close that it seemed to start right by {spot1}. \"I've always wanted to find the end of a rainbow,\" {he} said. So off {tThey} went to find it."
                    ]
                },
                space: {
                    start: [
                        "A comet came whizzing past. Behind it, it left a trail of colours, curving across the stars: a beautiful rainbow. Red, orange, yellow, green, blue, indigo and violet. \"They say there's something magical at the end of a rainbow,\" said {Name}. \"Let's find out!\"",
                        "{Name} saw a moonbow, a rainbow made of moonlight. It was so close that it seemed to start right by {spot1}. \"I've always wanted to find the end of a rainbow,\" {he} said. So off {tThey} went to find it."
                    ]
                },
                planet: null
            },
            step: "the very end of the rainbow, twinkling far away",
            powerStep: "a shimmer of rainbow colours, showing the way",
            steps: [
                "the very end of the rainbow, twinkling far away",
                "a trail of tiny, coloured sparkles, sprinkled on the ground"
            ],
            setback: [
                "Then the light grew dim, and the rainbow began to fade. \"Oh no!\" said {Name}. \"Don't go!\" {TEvery} held {tTheir} breath, and waited, and waited, until at last the colours came shining back again.",
                " \"{tAreWe} nearly there?\" asked {Name}. But the end of the rainbow seemed just as far away as ever."
            ],
            refrain: [
                "{Name} sang out, \"Red and orange, yellow and green, the brightest rainbow {tWeve} ever seen!\"",
                "\"Red and orange, yellow and green,\" {tThey} sang softly, \"the brightest rainbow {tWeve} ever seen!\"",
                "\"Red and orange, yellow and green,\" yawned {Name}, \"the best adventure {tWeve} ever seen.\""
            ],
            arriveLast: true,
            sbBefore: true,
            hard: "The rainbow kept moving further away, however far they walked.",
            part: "The end of the rainbow?",
            waitFor: "to reach the end of the rainbow",
            fly: "{Name} flew up high, to see where the rainbow ended. But from up in the air, the rainbow had no end at all. It went round in a great big circle! \"We'll have to walk, then,\" said {Name}, and floated gently back down."
        },
        duckling: {
            flyAfter: "they heard a sound: \"Quack! Quack! Quack!\"",
            label: "Lost Duckling",
            emoji: "🐣",
            title: "{Name} and the Lost Duckling",
            songFor: "a search",
            dayTrip: true, askEarly: true, datumBeforeSearch: true, keeperStays: true, papaTourAfterTour: true, seedOwnPara: true, swap: [[/into the evening sky/g, "into the blue sky"], [/up and up among the twinkling stars/g, "up and up among the fluffy clouds"], [/past the sleeping ducks/g, "past the paddling ducks"], [/the lamps were just beginning to glow/g, "the lamps stood quiet in the sunshine"], [/closed tight for the night/g, "closed tight"], [/the park at night, glowing under the lamps/g, "the park in the sunshine"], [/glowing in the evening sun/g, "glowing in the sunshine"], [/glowing in the evening light/g, "glowing in the sunshine"], [/past the sleepy cows/g, "past the cows"], [/for the rest of the evening/g, "for the rest of the day"], [/being kind and fair to everyone, all evening/g, "being kind and fair to everyone, all day"]],
            refrainIntroAlone: "{helperName} taught {tThem} a little song for the search. {HShe} sang it once, slowly. Then {party} sang it back together.",
            arriveByPlace: { garden: "{Name} went out into the garden in the sunshine. At the far end was the lily pond. Reeds grew round its edge, and the path bent round the pond.", park: "{Name} walked through the park gate in the sunshine. Ahead was the duck pond. Reeds grew round its edge, and the path bent round the pond.", river: "{Name} followed a little path, down through the meadow. The path led all the way to the river. There, the water sparkled in the sunshine.", farm: "{Name} climbed over a stile, and there was the farm. It had a big red barn, and fields full of sheep. Down the lane was the duck pond. Reeds grew round its edge, and the path bent round the pond." },
            storeByPlace: { garden: "the old shed", park: "the bandstand", river: "the little wooden jetty", farm: "the big red barn" },
            endingScenes: {
                party: "Then {party} had a little party by the water. They sang the waddle song. They played a looking game. And the light turned dusky around them. {naughtyJoin}",
                dance: "{helperName} hummed the waddle song, slowly. {party} danced round in a gentle circle. And the light turned dusky around them. {naughtyJoin}",
                gifts: "{Name} picked {giftGive} and gave it to {helperName}. {helperName} picked up a soft duck feather by the water. {HShe} gave it to {Name}, to remember the day. {naughtyJoin}",
                picnic: "{helperName} fetched a picnic basket from {store}. {party} sat down together as the first stars came out. There were jam sandwiches, warm drinks and sweet strawberries. {naughtyJoin}",
                fireworks: "Far away beyond {place}, fireworks began. They went pop and fizz, red, gold and green. {party} sat by the water and watched quietly. {naughtyJoin}",
                singsong: "Then {party} gathered round for a sing-song. {helperName} led the waddle song, softer and softer. And everyone swayed gently in the dusky light. {naughtyJoin}"
            },   // V4.83: the refrain's introduction names the undertaking (Laurence's reader pass), never the blanket "journey"
            premise: "{Name} had a friend. It was {helper}. {HShe} had asked {NameAll} to come down {duckDown}. {HShe} needed help to search. A mummy duck had been searching {inPlace}. She had been calling and calling. {HShe} thought a little duckling might be lost.",   // V4.133: asked down, reason stated once (Laurence, 2026-12-13) - an invitation to help in the search, not a planned trip with a friend in it,   // V4.132: the duckling is planted in the premise (Laurence, 2026-12-13: the story was fine, then a completely different theme started) - the search is the promised story, not a second one; the mummy is heard calling, never the faint peep the deaf guide cannot pick out,   // V4.102 lessons-applied pass: the premise stands before the journey (the den/lullaby/teddy frame) - a planned day, and the helper promised and watching, never invited out of nowhere before a problem exists
            premisePapa: "{papa} said {papaHe} would come along too. {PapaHe} would look after {Name} on the path and near the water.",   // V4.132: fitted to where the danger is (Laurence, 2026-12-13)   // V4.102: the grown-up's real work in this adventure, stated in the premise and shown on the path (papaTour) - nobody is furniture
            papaTour: "{papa} walked between {Name} and the water, where the path ran narrow.",   // V4.102: the premise's promise shown - the grown-up leads and keeps the party safe by the water
            seed: ["{duckNear} lived {helper}. {HShe} was watching for {tThem}, just as {hshe} had said {hshe} would. {HShe} was waiting to start the search. Then {hshe} would show {tThem} all the interesting places {inPlace}."],   // V4.133: waiting to start the search first, tour after (Laurence, 2026-12-13),   // V4.103: the helper is met as the premise arranged, after the grown-up has led the way in (Laurence's reader note: a paragraph later, in sequence), and the join states its purpose - the keeper's tour follows; no bare "came along with them" (V4.102: watching, as promised) - watching for them, as he said he would (the forest Owl / river Vole model); no bare invitation, no promise of help before the problem
            noHelperTag: true,   // V4.102: no presence tag in a finished telling - the guide is introduced, shown working, and leads them back; "was still with them" states the obvious (the lullaby/den precedent)
            deafGuides: { "Grandpa Vole": "a paw", "Mr Parkin": "a hand" },   // V4.104: the guides whose deafness suits them (Laurence's design) - Grandpa Vole at the river and Mr Parkin in the park are a bit deaf, kindly, and mishear the children's names at the meeting; Mr Robin and Farmer Meg keep their hearing, and the laugh rests with the river and the park tellings. V4.106: Mr Parkin is DEFINITELY deaf - Laurence's ruling, 2026-12-10 ("This is too good to lose"), the flag closed; the laugh stands in both tellings as settled
            helperDeaf: [   // V4.132: the deaf joke keeps the listening; the solve is looking and following (Laurence, 2026-12-13: far too much listening) - the guide brings what he SAW, a mummy searching and the footprints she leaves, and the children do the looking
                "{helperName} pointed at the mud. \"I saw her searching this morning,\" {hshe} said. \"A mummy duck leaves big footprints. Webbed ones, bigger than a duckling's.\" {HShe} smiled at {Name}. \"{duckYours} have sharp eyes. You will have to do the looking.\""
            ],
            helperWax: [   // V4.132: as the deaf guide's datum - seen, not heard; the wax keeps the name joke, the children keep the looking
                "{helperName} pointed at the mud. \"I saw her searching this morning,\" {hshe} said. \"A mummy duck leaves big footprints. Webbed ones, bigger than a duckling's.\" {papa} cupped a hand round one ear. \"It is the wax,\" {papaHe} said. {PapaHe} smiled at {Name}. \"{duckYours} have sharp eyes. You will have to do the looking.\""
            ],
            leadBack: {   // V4.102: the guide leads them back (Laurence's den ruling applied) - to the way out, goodbye said there in person, before the journey home; never signs left behind, never a wave at the spot
                garden: { secret: "back along the garden path to the leaf door", other: "back along the garden path to the back door" },
                park: { secret: "back along the park path to the big iron gates", other: "back along the park path to the park gate" },
                river: { secret: "back along the towpath to the little wooden jetty", other: "back along the towpath to the little wooden jetty" },
                farm: { secret: "back along the farm lane to the farm gate", other: "back along the farm lane to the farm gate" }
            },
            leadBackTransport: { train: { garden: "back along the garden path to the little station by the garden gate", park: "back along the park path to the park station", river: "back along the towpath to the little station by the river", farm: "back along the farm lane to the farm station" } },
            seedAfterPapaTour: true,   // V4.103: sequence (Laurence's reader note) - the grown-up leads the party in first, and only then is the keeper met, watching as promised
            tourByPlace: {   // V4.103: the keeper's tour (Laurence's reader note: "Grandpa Vole has to show them around"), fitted to the place, carrying wonder and the ground the search will cross - the jetty, bridge, reeds and willow are shown before the peep is heard among them
                river: "{helperName} showed {tThem} around the river. First came the little wooden jetty. Little boats bobbed beside it. It creaked under their feet. Then came the humpbacked bridge. It curved over the water. Then came the tall reeds. They whispered in the breeze. Last came the old willow tree. Its leaves trailed in the river. Dragonflies zipped over the water.",
                garden: "{helperName} showed {tThem} around the garden. First came the old shed. A blackbird sang somewhere nearby. Then came the vegetable patch. Green rows marched away in lines. Then came the apple tree. Its branches spread wide overhead. Last came the lily pond. Round leaves floated on the water.",
                park: "{helperName} showed {tThem} around the park. First came the swings. They creaked gently in the breeze. Their chains rattled softly. Then came the big slide. It was tall and shiny. From the top, you could see over the whole park. Then came the bandstand. Its roof was painted red. Music played there on sunny days. Last came the duck pond. Ducks paddled round and round. One duck shook water off its tail.",
                farm: "{helperName} showed {tThem} around the farm. First came the farm gate. Hens scratched in the yard. Then came the big red barn. Its doors stood wide open. Then came the hay bales. They smelled sweet and dry. Last came the muddy duck pond. Ducks paddled round and round."
            },
            deafTour: {   // V4.105: on the tour the deaf guide gets every place wrong (Laurence's second duckling read: "wooden Betty" for the wooden jetty, "Humpbacked Fridge" for the Humpbacked Bridge, and so on) - he learnt the place's names by ear, long ago, and names each stop wrong with complete confidence; the children correct him at every stop, a join-in the listening child shouts with them, and each stop still carries its picture. [wrong name as he says it, the correction the children shout, the stop's picture, his summary clause]. At the tour's end he summarises everything they have seen and gets it all wrong again (Laurence's shaping, same read), and where they came by bike he mishears the bike too - "Where is your Mike?" - for the pantomime line the children shout back. Every misnaming is near, funny and kind, fitted to the stop; the garden and farm guides keep their hearing, so their tours stand as narration above
                river: { around: "the river", tail: "Dragonflies zipped over the water.", stops: [
                    ["the little wooden Betty", "Jetty", "Little boats bobbed beside it.", "The Wooden Betty is there", "the little wooden jetty"],
                    ["the Humpbacked Fridge", "Bridge", "It curved over the water.", "The Humpbacked Fridge is to my left", "the humpbacked bridge"],
                    ["the tall beads", "Reeds", "They whispered in the breeze.", "The tall beads are behind me", "the tall reeds"],
                    ["the old pillow tree", "Willow", "Its leaves trailed in the river.", "the old pillow tree is just here", "the old willow tree"]
                ] },
                park: { around: "the park", tail: "", stops: [
                    ["the wings", "Swings", "They creaked gently in the breeze.", "The wings are there", "the swings"],
                    ["the big glide", "Slide", "It shone in the light.", "The big glide is to my left", "the big slide"],
                    ["the handstand", "Bandstand", "Its roof was painted red.", "The handstand is behind me", "the bandstand"],
                    ["the cluck pond", "Duck pond", "Ducks paddled round and round.", "the cluck pond is just here", "the duck pond"]
                ] },
                garden: { around: "the garden", tail: "", stops: [   // V4.107: the garden and farm tours' misnamings stand ready for the grown-up's wax (Laurence's variant, 2026-12-10) - Mr Robin and Farmer Meg keep their hearing, so here it is Papa joining the tour who gets every place wrong, and the children who correct him
                    ["the old bed", "Old shed", "A blackbird sang somewhere nearby.", "The old bed is there", "the old shed"],
                    ["the vegetable hatch", "Vegetable patch", "Green rows marched away in lines.", "The vegetable hatch is to my left", "the vegetable patch"],
                    ["the snapple tree", "Apple tree", "Its branches spread wide overhead.", "The snapple tree is behind me", "the apple tree"],
                    ["the silly pond", "Lily pond", "Round leaves floated on the water.", "the silly pond is just here", "the lily pond"]
                ] },
                farm: { around: "the farm", tail: "", stops: [
                    ["the farm plate", "Farm gate", "Hens scratched in the yard.", "The farm plate is there", "the farm gate"],
                    ["the big red yarn", "Big red barn", "Its doors stood wide open.", "The big red yarn is to my left", "the big red barn"],
                    ["the hay snails", "Hay bales", "They smelled sweet and dry.", "The hay snails are behind me", "the hay bales"],
                    ["the muddy cluck pond", "Muddy duck pond", "Ducks paddled round and round.", "the muddy cluck pond is just here", "the muddy duck pond"]
                ] }
            },
            hideByPlace: {   // V4.103: where the peep comes from (Laurence's reader note: a rabbit hole, or the place's equivalent) - the sound is heard before the duckling is seen
                river: "a rabbit hole under the willow roots",
                garden: "a rabbit hole under the garden hedge",
                park: "the tall reeds at the edge of the duck pond",
                farm: "the soft hay in a corner of the barn"
            },
            lookByPlace: {
                river: "{oneName} knelt down and peeped in.",
                garden: "{oneName} knelt down and peeped in.",
                park: "{oneName} parted the reeds very gently.",
                farm: "{oneName} lifted a little of the hay."
            },
            worryPapa: "\"What if we can't find her mummy?\" whispered {oneName}. {papa} put a kind hand on {oneNameHis} shoulder. \"Then we shall keep looking together,\" {papaHe} said. \"All along the water, and in the mud.\"",   // V4.103: the worry names the feared thing (Laurence's reader note), fitted to the lead child, and the grown-up reassures her in kind - looking, and listening home; no generic "can't do it", no therapeutic announcement
            worryHelper: "\"What if we can't find her mummy?\" whispered {oneName}. {helperName} nodded slowly. \"Then we shall keep looking together,\" {hshe} said. \"{duckListen}\"",   // V4.105: where the guide is deaf, the reassurance is spoken to Hankie and Dora by their wrong names ({duckListen}); where he keeps his hearing it stands as it did ("And we shall listen all along the water.")
            start: [
                "\"Peep, peep!\" came a tiny voice. It came from {duckHide}. {party} stopped. They listened. \"Peep, peep!\" {duckLook} There was a fluffy yellow duckling. It was all on its own. \"I've lost my mummy,\" it peeped. \"Don't worry,\" said {oneName} gently. \"We'll help you find her.\"",
                "\"Peep,\" said a tiny voice. It came from {duckHide}. {party} stayed very still. \"Peep, peep!\" {duckLook} A little lost duckling was hiding there. \"Mummy took me out for a walk. I stopped to look at a butterfly. Now I can't find her,\" it said. {oneName} gave it a gentle stroke. \"We'll help you find her,\" {oneName} said."
            ],   // V4.103: discovery staged (Laurence's reader note) - the peep is heard first, from the rabbit hole or its equivalent; short sentences hurry; only then is the duckling seen, and it speaks after it is found
            search: [
                "{helperName} led the way along the water, watching out for Mummy Duck. The duckling waddled close behind {Name}.{friendLook} \"Let's look as we go,\" said {oneName2}. \"Footprints in the mud. Feathers. Ripples.\" And there, in the mud, were footprints. Big webbed footprints, going this way and that. {TThey} followed the footprints. The footprints took {tThem} to a junction in the path. Then the footprints stopped. Mummy Duck had taken off and flown.",   // V4.133: watching out for Mummy, footprints to the junction, trail ends where she flew (Laurence, 2026-12-13)
                "Then {tThey} picked up the footprints again, where Mummy Duck had landed. \"Look,\" said {oneName2}. Beside the footprints lay a soft white feather. The duckling looked hard. \"That is my mummy's feather,\" it peeped. \"She went this way!\""   // V4.132: wonder before concluding, by looking - footprints and feather seen first, then known; short sentences hurry at the discovery
            ],
            helper: [
                "{helperName} pointed at the mud. \"I saw her searching this morning,\" {hshe} said. \"A mummy duck leaves big footprints. Webbed ones, bigger than a duckling's.\""   // V4.102: the helper brings data and confirms; the false timeline ("the sound I heard as I came to join you" - he never came, he was watching) and the repeated coming-along are gone; the idea stays the children's
            ],
            solve: [
                "{oneName2} had an idea. \"The footprints go this way,\" {oneName2he} said. \"Then they come back. She is searching, round and round.\" {oneName2} looked at the duckling. \"Let's follow the big footprints. Slowly. So we do not miss a turn.\" They followed the footprints in the mud. Past the reeds. Round the bend. The ripples spread wider. Then, round the reeds, came Mummy Duck. She was still searching. She saw her baby. \"That's Mummy Duck!\" cried the duckling. Mummy Duck gathered her baby under her wing. \"Following the footprints worked,\" said {oneName2}. \"A footprint is small,\" said {oneName}, \"but it points home.\""
            ],   // V4.103: one proven solve (Laurence's reader notes) - in flew Mummy Duck, never in came; no helper confirmation ("That's it exactly" is extinct); the duckling knows her, and the children's method is credited in words
            setback: [
                "The duckling looked at the empty mud. \"Oh no,\" it peeped. \"Which way did she go?\" They stayed close round it. {oneName} looked at the sign again. \"The sign knows,\" {oneNamehe} said. \"We followed the Mummy sign.\"",   // V4.133: no trail where she flew; the sign decided it
                "The duckling was getting tired, and moving slower and slower. \"I can't keep up any more,\" it peeped, and stopped still. So they all sat down for a little rest, until the duckling was ready to waddle on.",
                "The little duckling began to peep, sadly, sadly, because it missed its mummy so much. So they all stopped for a cuddle. The duckling lifted its head. \"Peep!\" it said, louder this time. Then they went on their way again."   // V4.102: feelings shown, not announced - no "felt a little bit braver"; the louder peep shows it
            ],
            refrain: [
                "\"Waddle, waddle, quack, quack, quack,\" sang {NameAll}. \"We'll find your mummy and bring you back!\"",
                "\"Waddle, waddle, quack, quack, quack,\" sang {NameAll} again. \"We'll find your mummy and bring you back!\"",   // V4.102: the second appearance stands in its own paragraph and is sung, not said (performance verb matches what is performed)
                "\"Waddle, waddle, quack, quack, quack,\" laughed {NameAll}. \"You got your mummy back!\""   // V4.133: third appearance pays off in its own words (Laurence, 2026-12-13)
            ],
            hard: "The duckling's peeps were getting smaller. And Mummy Duck was nowhere to be seen.",
            part: "Finding Mummy Duck?",
            waitFor: "to find Mummy Duck",
            fly: "{Name} flew up high and looked very hard. \"I can see the water,\" {he} called down, \"but I cannot see under the reeds. We shall have to look from down here.\""
        },
        lullaby: {
            label: "Lost Lullaby",
            emoji: "🎵",
            title: "{Name} and the Lost Lullaby",
            tripLead: ["Today {tThey} had planned a trip to {dest} to see {helperName}. And now it was time to leave."],   // V4.77: the visit is the trip's purpose, in Laurence's own line (his second lullaby reader pass: "Today they had planned a trip to the forest to see another friend Old Owl") - the helper is expecting them, which her seed then shows
            askEarly: true, keeperStays: true, noFeel: true, noHelperTag: true, tourFromPlace: true, seedAfterPapaTour: true, seedOwnPara: true, eveningTrip: true,
            premise: "{Name} had a friend. It was {helper}. {HShe} had asked {tThem} to come {askedDown} today. {HShe} had said {hshe} would be watching for {tThem}. {HShe} had promised to show {tThem} around. And when evening came, {tThey} would hear the Lullaby Bird sing {place} to sleep.",   // V4.126: the premise promises the song as well as the tour (Laurence, 2026-12-12: "The lost lullaby, it loses the plot, it builds up towards building a den. Then suddenly it is about the lullaby bird") - the Bird and her song are the trip's point from the first planning line, so the silence lands as the promised story, not a new one
            premisePapa: "{papa} said {papaHe} would come along too. {PapaHe} would lead the way along the path.",
            papaTour: "{papa} led the way along the path. {Name} walked close behind {papaHim}.",
            seed: ["Nearby lived {helper}. {HShe} was watching for {tThem}, just as {hshe} had said {hshe} would. {guideHello} {HShe} was waiting to show {tThem} all the interesting places {inPlace}."],
            perchByPlace: { garden: "a branch of the apple tree", park: "the bandstand roof", forest: "her branch in the hollow tree", river: "a branch of the tall alder tree", beach: "a wooden post by the rock pools", farm: "the big red barn roof", zoo: "a branch of the monkey trees", mountain: "a branch of a tall pine tree", desert: "the arm of a tall cactus", jungle: "a branch of the giant tree", northpole: "her snowy ledge", france: "the old carousel roof", australia: "her branch in the old gum tree", kenya: "a branch of the big acacia tree", japan: "a branch of the cherry blossom trees", usa: "the top of a lamp post", faraway: "her branch in the whispering tree", dino: "a giant fern", fairyland: "a big toadstool", giantland: "the top of a giant's welly boot", witchland: "a crooked chimney", pudding: "a wobbly jelly hill" },
            neighboursByPlace: { garden: "A slim pear tree stood a little way off. A bushy plum tree leaned over the fence.", park: "A broad chestnut tree spread its branches nearby. A young lime tree stood beside the path.", forest: "A straight ash tree rose up nearby. A crooked hazel leaned over the path.", river: "A tall alder leaned over the water nearby. A round hawthorn stood a little way off. Its branches were full of dark red berries.", beach: "A windswept tamarisk tree stood back from the sand. A bent pine leaned away from the sea wind.", farm: "A tall poplar stood by the lane. A bent elder tree grew beside the hedge.", zoo: "A feathery palm tree stood nearby. A fat baobab tree spread its branches wide.", mountain: "A grey larch stood among the rocks. A stunted rowan clung to the slope.", desert: "A feathery mesquite tree gave thin shade. A young palm stood near the water.", jungle: "A clump of slim bamboo rattled softly. A broad fig tree spread over the path.", northpole: "Two smooth ice pinnacles stood nearby. A drift of snow curled like a wave.", france: "Clipped lime trees lined the path. A tall plane tree shaded the grass.", australia: "A pale paperbark tree stood nearby. A spiky banksia bush grew beside the path.", kenya: "A flat-topped thorn tree stood nearby. A young baobab spread its branches wide.", japan: "A dark pine tree stood very still. A red maple leaned over the path.", usa: "Tall plane trees lined the street. A young cherry tree stood by the diner.", faraway: "A silver birch shivered in the breeze. A sleepy willow trailed its leaves nearby.", dino: "Tall tree ferns spread overhead. A straight cycad stood beside the path.", fairyland: "A silver birch sparkled nearby. A round oak tree spread its branches wide.", giantland: "A tree as tall as a house stood nearby. A hedge taller than a bus ran along the path.", witchland: "A crooked apple tree leaned over the fence. A blackthorn bush grew beside the path.", pudding: "A lollipop tree stood nearby, stripy and round. A candyfloss tree wobbled in the breeze." },   // V4.139: more trees around the Bird's home, varied adjectives, not all old, fitted per place (Laurence, 2026-12-13: the search centred too much on the old willow)
                        tourWonderBySpot: {
                "the apple tree": "Its branches spread wide over the grass. Apples hung among the leaves, red and round.",
                "the old shed": "Its door creaked when {helperName} opened it. Inside smelled of wood and old flowerpots.",
                "the vegetable patch": "Green rows marched away in lines. Carrot tops waved like tiny green flags.",
                "the swings": "They creaked gently as they swung. Empty swings were practising, {helperName} said.",
                "the big slide": "It shone all the way down. A leaf slid down first, to show the way.",
                "the bandstand": "Music lived under its round roof. When a band played, the whole park listened.",
                "a mossy log": "It was soft as a green cushion. Tiny mushrooms grew along its side like steps.",
                "a pile of crunchy leaves": "Every step went crunch, crunch, crunch. The leaves were the forest's noisy carpet.",
                "the roots of a big oak tree": "They curled over the ground like sleepy snakes. Between them were dark, secret gaps.",
                "the old willow tree": "Its branches trailed down to the water. They brushed the river as it went past.",
                "the little wooden jetty": "Its planks thumped softly underfoot. Little boats bobbed beside it, nodding and smiling. They seemed to say hello as people walked by.",
                "the tall reeds by the bank": "They whispered when the river breeze passed. A moorhen slipped between them, quiet as a shadow.",
                "a rock pool": "Tiny crabs hid under its stones. The water held a whole small sea.",
                "a big sandcastle": "It had towers, a moat and a shell door. The sea had not knocked it down yet.",
                "a heap of seaweed": "It smelled salty and strong. Tiny sandhoppers jumped in it, pop, pop, pop.",
                "the big red barn": "Its big doors stood open. Inside smelled warm, of hay and animals.",
                "the hay bales": "They were round and golden and scratchy. A cat slept on top of one.",
                "the muddy duck pond": "Ducks paddled round and round on it. Their feet made little ripples behind them.",
                "the penguin pool": "Penguins dived in with happy splashes. They shot through the water like little torpedoes.",
                "the elephant house": "It was big enough for giants. Straw rustled softly inside it.",
                "the monkey trees": "Monkeys swung from branch to branch. One hung upside down and grinned.",
                "a mossy boulder": "Green moss grew on its shady side. It felt cool and soft to touch.",
                "a little mountain stream": "It splashed over stones, cold and clear. Every splash sounded like a tiny bell.",
                "a patch of purple heather": "Purple flowers covered it like a blanket. Bees hummed slowly over the flowers.",
                "a tall cactus": "It stood tall with its arms up. A tiny bird had made a nest in it.",
                "a golden sand dune": "Wind had smoothed it into a golden wave. Footprints stayed in it, one by one.",
                "a smooth red rock": "It was warm from the day. Its shadow was cool and blue.",
                "a giant leaf": "It was bigger than an umbrella. Rain would run off it like a roof.",
                "a twisty vine": "It curled up and up into the trees. Monkeys used it as a climbing rope.",
                "a big hollow log": "Something small had made a home inside. Two bright eyes peeped out, then hid.",
                "a big snowdrift": "It sparkled where the light touched it. It was soft, but very, very cold.",
                "a sparkly ice cave": "Its walls shone blue and green. Every drip inside went plink, plink.",
                "a frozen pond": "Its ice was smooth as glass. Bubbles were trapped under it, perfectly still.",
                "the Eiffel Tower": "It rose up and up into the sky. Its top seemed to tickle the clouds.",
                "the little bakery": "Warm bread smells came out of its door. Cakes sat in the window like jewels.",
                "the old carousel by the river": "Painted horses waited in a circle. Their manes were gold, red and blue.",
                "a big gum tree": "Its bark peeled away in curly strips. It smelled clean, like cough sweets.",
                "the golden beach": "Its sand was warm and soft. Little waves came in, hush, hush, hush.",
                "the edge of the bush": "Tall trees stood close together there. Birds called from somewhere deep inside.",
                "a big acacia tree": "It spread its branches like a flat umbrella. Its shade was cool and wide.",
                "the watering hole": "Animals came there to drink. Their footprints crowded the muddy edge.",
                "the tall golden grass": "It waved and whispered in the breeze. Something small rustled through it, unseen.",
                "the cherry blossom trees": "Pink petals drifted down like soft snow. They landed everywhere, soft and pink.",
                "the little red bridge": "It curved over the water like a smile. Its boards went tap, tap underfoot.",
                "the koi pond": "Orange fish glided under the surface. They opened their mouths, round and slow.",
                "the Statue of Liberty": "She held her torch high over the water. She seemed to welcome all the boats.",
                "a big yellow taxi": "It tooted its horn, beep, beep. Its driver waved as it went past.",
                "a diner with shiny red seats": "Its windows glowed warm and red. Inside smelled of pancakes and hot chocolate.",
                "the giant ferns": "They spread overhead like green umbrellas. Water dripped from their leaves, plip, plop.",
                "the warm springs": "Steam curled up from the water. It smelled warm and eggy, just a little.",
                "a big nest of speckled eggs": "The eggs were big and speckled all over. Something inside one gave a tiny tap.",
                "a ring of toadstools": "They stood in a perfect circle. Fairy dancing happened inside it, {helperName} said.",
                "a little chocolate stream": "It flowed thick and brown and sweet. It smelled like hot chocolate.",
                "a bush covered in sweets": "Sweets grew on it like berries. Red ones, green ones and stripy ones.",
                "a daisy as tall as a tree": "Its petals were white sails overhead. Its middle was yellow as sunshine.",
                "a giant's welly boot": "It was taller than a house. Rainwater sloshed about inside it.",
                "a pebble as big as a house": "It was smooth and round and enormous. A mouse could live under it, quite happily.",
                "a bubbling cauldron": "It bubbled and muttered to itself. Green steam curled up in spirals.",
                "a crooked chimney": "It leaned one way, then the other. Smoke came out in little purple puffs.",
                "a pumpkin patch": "Pumpkins sat there, orange and round. One was as big as a wheelbarrow.",
                "a wobbly jelly hill": "It wobbled when they walked near it. Wibble, wobble, went the whole hill.",
                "the warm custard river": "It flowed warm and yellow and slow. It smelled of vanilla and Sundays.",
                "a heap of fluffy marshmallows": "They were soft as pillows. One bounced away, boing, down the path.",
                "a giant mushroom": "Its little door had a round window. Mice lived inside, {helperName} said.",
                "a floating island": "Silver ribbons tied it to the ground. It bobbed gently, high in the sky.",
                "a whispering tree": "\"Put your ear to it,\" said {helperName}. \"It tells secrets, and stories about pirates and puddings.\"",
                "the upside-down waterfall": "Its water splashed up into the clouds. It tickled toes on its way up.",
                "the bouncy mossy hills": "They were soft and springy as trampolines. Every step went boing, very gently.",
                "a singing flower": "It sang softly in the breeze. Its petals opened and closed with the tune.",
                "the sparkly purple lake": "Tiny stars sparkled in its purple water. They swirled wherever the water moved."
            },   // V4.129: every tour stop's wonder told (Laurence, 2026-12-12: "The story should say more about each place or thing that they visit. For example, if you put your ear to the tree it would tell you secrets and stories about pirates and puddings") - introduced, explained, exemplified, one picture per stop, keyed by the spot so the shuffle keeps it true
            homeWonderByPlace: {
                "garden": "No wind could reach in there. Dry leaves made a soft bed inside.",
                "park": "Its roof kept the rain off. The boards there were warm and dry.",
                "forest": "Inside were dry leaves, soft and deep. No wind could reach in there.",
                "river": "Dry leaves lined it, soft and deep. The river flowed past, very quietly.",
                "beach": "Under it was dry sand, soft and warm. The sea sounded far away in there.",
                "farm": "Soft hay filled it, warm and dry. It smelled sweet, like summer fields.",
                "zoo": "Soft straw filled it, warm and dry. Big, slow breathing sounded nearby.",
                "mountain": "Inside was dry and still. The valley lay far below, quiet and small.",
                "desert": "Shade lay cool under the leaves. Water sparkled nearby, soft and quiet.",
                "jungle": "Soft leaves lined it, deep and dry. Rain could not reach in there.",
                "northpole": "Inside, a lantern glowed warm and gold. Snow walls kept the cold wind out.",
                "france": "Ovens warmed it, soft and steady. It smelled of bread and cakes.",
                "australia": "Dry leaves lined it, soft and deep. No wind could reach in there.",
                "kenya": "Cool shade lay under the branches. Soft grass made a bed there.",
                "japan": "Paper walls glowed soft and warm. Inside was quiet as a held breath.",
                "usa": "Squashy seats waited there, warm and red. The diner hummed quietly around it.",
                "faraway": "Inside were soft leaves, deep and dry. The tree whispered over it, very gently.",
                "dino": "Water sang outside it, soft and steady. Inside was dry, warm and still.",
                "fairyland": "Its round walls kept the wind out. Inside glowed warm and golden.",
                "giantland": "Its cushions were deep as beds. Firelight warmed it, soft and steady.",
                "witchland": "Firelight warmed it through its windows. Smoke curled up, slow and sleepy.",
                "pudding": "It smelled of ginger and warm sugar. Its windows glowed soft and golden."
            },   // V4.129: why the Bird's home is cosy, shown on the tour - the word cosiest is saved for the child's deduction, so the solve is earned, not announced twice
            comfortByPlace: {
                "garden": "The slim pear tree rustled very softly overhead. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "park": "The bandstand boards creaked very softly. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "forest": "The straight ash tree rustled very softly overhead. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "river": "The tall alder tree rustled very softly overhead. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "beach": "The upturned boat creaked very softly. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "farm": "The barn timbers creaked very softly. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "zoo": "Somewhere inside, an elephant breathed out, slow and soft. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "mountain": "Water dripped in the cave, slow and soft. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "desert": "Palm leaves rustled very softly overhead. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "jungle": "The broad fig tree rustled very softly overhead. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "northpole": "Snow settled on the igloo, soft as feathers. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "france": "The ovens ticked as they cooled, very softly. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "australia": "The pale paperbark tree rustled very softly overhead. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "kenya": "The flat-topped thorn tree rustled very softly overhead. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "japan": "Paper walls rustled very softly. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "usa": "The diner hummed very softly around it. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "faraway": "The silver birch spoke in a gentle voice. It was telling the lost note that everything would be alright in the morning.",
                "dino": "The waterfall sang very softly outside. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "fairyland": "The toadstool house hummed very softly. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "giantland": "The fire crackled very softly beside it. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "witchland": "The cottage fire crackled very softly. It sounded like a voice telling the lost note that everything would be alright in the morning.",
                "pudding": "The gingerbread cottage creaked very softly. It sounded like a voice telling the lost note that everything would be alright in the morning."
            },   // V4.129: the home comforting the lost note (Laurence: "In a gentle voice it was telling the lost note that everything would be alright in the morning") - the place's soft sounds like a voice in every place (V4.158: a tree speaking in words before any magic or click was a talking tree; leaves rustling like a voice is the note being comforted, and the faraway whispering tree stands because that magic place introduces it whispering on the tour)
            leadBack: { garden: { secret: "back along the garden path to the leaf door", other: "back along the garden path to the back door" } },
            leadBackRoute: "back along the {signJunction} to the way home",
            farewell: "They waved to the Lullaby Bird. {naughtyJoinFarewell} \"Goodnight, Lullaby Bird,\" said {oneName}. The Lullaby Bird tucked her head under her wing. Her eyes were already closing.",
            worryPapa: "\"What if we can't find the last note?\" whispered {oneName}. {papa} put a kind hand on {oneNameHis} shoulder. \"Then we shall keep looking together,\" {papaHe} said.",
            worryHelper: "\"What if we can't find the last note?\" whispered {oneName}. {helperName} nodded slowly. \"Then we shall keep looking together,\" {hshe} said. \"I know every path {inPlace}.\"",
            endingScenes: {
                party: "Then {party} had a little quiet party near the Lullaby Bird. They whispered their games, so as not to wake {place}. Soon everyone was yawning. {naughtyJoin}",
                dance: "{helperName} hummed \"La, Laa, Laaa, Laaaa\", very softly. {party} danced round, slower and slower. Soon everyone was yawning. {naughtyJoin}",
                gifts: "{Name} picked up a pretty leaf and gave it to {helperName}. {helperName} found a soft feather the Lullaby Bird had dropped. {HShe} gave it to {Name}, to remember the night. {naughtyJoin}",
                picnic: "{helperName} took a flask and little cups from {hhis} bag. {party} had a quiet picnic under the stars. They munched sandwiches and whispered, so as not to wake {place}. {naughtyJoin}",
                fireworks: "Far away beyond {place}, gentle fireworks began. They sparkled red, gold and green. {party} watched quietly, so as not to wake the Lullaby Bird. {naughtyJoin}",
                singsong: "And {party} sang the lullaby again, softer and softer. \"La, Laa, Laaa, Laaaa...\" Soon everyone was yawning. {naughtyJoin}"
            },
            papaTicket: "{papa} had bought the tickets at the station.",   // V4.78: Papa does the grown-up's work (Laurence's third lullaby reader pass: nobody in the cast is furniture) - where the party rides the train and Papa came along, he bought the tickets; the engine spends this in the boarding paragraph, after his introduction and before the setoff
            challenge: "{knight} stepped bravely forward, and lifted his wooden sword. \"Who goes there?\" he called. \"Who dares to block the way across this bridge?\"",   // V4.78: the knight does the knightly thing first (Laurence's third lullaby reader pass) - Sir Bramble challenges Grizzle at the bridge, gentle-scary, never frightening, and Frankie's greeting (the telling's own wonNaughty) is the intervention that turns the scene. The engine spends this only in troll draws where a knight rides along, naming him through the {knight} slot
            meetTroll: "{Name} decided to carry on searching, and followed a path. The path brought {tThem} to {bridge}. But sitting in the middle of it, with {nhis} arms folded, was {naughtyFull}. \"Nobody crosses my bridge!\" {nhe} grumbled. \"Nobody, nobody, nobody!\"",   // V4.79: the bridge is REACHED, not arrived at (Laurence's fourth lullaby reader pass) - the party decides to carry on searching and follows a path, and the path brings them to the bridge; the stock meeting's "Soon they came to" jump is not spent in this telling. The engine spends this in the lullaby's troll meetings only, as it spends the museum's meetGobbo in that telling   // V4.81: the path is place-neutral now (the matrix sweep) - Laurence's "through the trees" is the FOREST's line and stands verbatim in at.forest below; spent at the other twenty-one places it planted trees in deserts and on beaches, the V4.73 chimneys fault in a new coat (class 90 guards both shapes)
            naughtyAnswer: "{naughty} folded {nhis} arms tighter. \"My name is {naughty},\" {nhe} said. \"I am guarding this bridge.\" And then, a little sadly, {nhe} added, \"It is the only job I have.\"",   // V4.79: Grizzle ANSWERS (Laurence's fourth lullaby reader pass, his own lines) - a challenge is answered before it is charmed away: he gives his name and his post, guarding the bridge, and then, a little sadly, the reason under the grumpiness - it is the only job he has. Spent after the knight's challenge where one is made, and straight after the meeting where none is, so his introduction stands ahead of the greeting either way
            naughtyHelp: [
                "{naughty} had ideas of {nhis} own. \"From my bridge, I can see for miles and miles,\" {nhe} said. \"And I am tall. I can peer over everything, all around.\" {NHe} stood up tall, and peered over everything, and pointed. {Name} looked. And there, just where {naughty} pointed, was {step}."
            ],   // V4.78: no "turned out to be a big help after all" in this adventure (Laurence's third lullaby reader pass: "after all" is nonsense once he has been asked and invited, and the announcement tells what the story can show) - Grizzle earns the help instead, with ideas of his own for how to look and where to look: his bridge, his height, his knowledge of the forest's edges. The pointing datum stays staged, and the child still concludes in the helper beat that follows. The engine spends this in the lullaby's troll draws only; every other telling keeps the character's own helps   // V4.81: the stream and the ferns and brambles are the FOREST's edges and stand verbatim in at.forest below (the matrix sweep: at the desert the same story's bridge crossed a dry riverbed while Grizzle claimed the whole stream - a line must be true of its place); the base keeps his bridge, his height and his pointing, which are true everywhere
            naughtyBye: "It was time to go home. {naughty} thanked the friends, and waved goodbye. Then {nhe} set off back to {nhis} bridge.",   // V4.78: Grizzle's goodbye has a clock and a destination (Laurence's third lullaby reader pass, his own shape: getting late, the sun low, time to go home; he thanks the friends and sets off FOR THE BRIDGE, not vaguely on his way). The engine spends this where the farewell pass would have inserted the stock line, in this adventure's troll draws only
            softHome: { train: "With tired steps, {tThey} climbed into the steam train. {TThey} chugged home through the night. The magic had softened the clickety-clack into a little lullaby. Slicky-slack, slicky-slack, we're coming back." },   // V4.77: at the story's edge the homeward sound soothes rather than clatters (Laurence's sketch: "Slicky Slack we're coming back")   // V4.79: the boarding itself carries the day's tiredness (Laurence's fourth lullaby reader pass: "with tired steps they climbed into") - the head is no longer the stock home's, so the farewell and favourite-part passes find this telling's home paragraph by the softHome head itself (their HL prefers Q.softHome where a telling carries one)
            wonNaughty: [[
                "\"Hello, {naughty},\" said {Name}. \"We are sorry to hurry past. We are looking for a lost note. It is the last note of the lullaby, and the softest of all. Have you heard it?\"",
                "\"Come with us, {naughty},\" said {Name}. \"Come and join the search!\"",
                "And the grumpy troll smiled the biggest, happiest smile you've ever seen. \"I will!\" {nhe} said. \"I would love to help you find it. I would hate for {place} to lose its lullaby.\" And {nhe} climbed down off {nhis} bridge, to help them look for it."
            ]],   // V4.77: the river pattern, written for this errand (Laurence's second lullaby reader pass, under his concurrence rule): greet him, explain the lost note, ask; he agrees from his own feeling - he would hate for the place to lose its lullaby. Not the teddy's line: the lost thing here is a note   // V4.78: and he is INVITED (Laurence's third lullaby reader pass: he can't just barge in) - the party asks him to join the search and he accepts, before he contributes anything; only then does he climb down off his bridge and come along   // V4.79: the invitation stands BEFORE his volunteering (Laurence's fourth lullaby reader pass) - greeting, apology, the errand, the question, then the invitation, and only then his pleased acceptance; at V4.78 he offered his help in the smiling paragraph before anyone had asked him, and the invitation trailed after as a formality
            at: { forest: { seed: ["Nearby lived {helper}. {HShe} was sitting high in the old oak tree, watching for {tThem}. {guideHello} {HShe} was waiting to show {tThem} all the interesting places in the forest."],   // V4.77: Old Owl is expecting them and watching for them (Laurence's line); the seed keeps the class 38/51/56 shape - met in her place, joins with "came along with", promises no help   // V4.78: the seed's last two sentences are cut (Laurence's third lullaby reader pass: "the last two sentences are rubbish") - the watching stands alone, and she joins the party without announcement; this seed is the third meeting-seed exception to class 56, guarded by class 89 as classes 68/83 guard the museum's and the river's
                rideFlight: "\"I have an idea!\" said {friend}. \"From my back, we can search the whole forest. Climb on my back!\" And {Name} climbed on and held on tight. {helper} flew on ahead, leading the way through the forest. And they searched and searched, looking for the last lost note. Then {friend} swooped down and landed softly, and {Name} slid down from {friend}'s back.",   // V4.78: the ride is the friend's IDEA for the search (Laurence's third lullaby reader pass) - not a bare lift: from her back they can search the WHOLE forest, and Old Owl leads the search from the air, flying on ahead through the forest she knows - which is what earns her knowing, at the solve, where the shyest note settles. The bridge is reached on this search, as the meeting that follows it shows   // V4.79: the flight LANDS before the solve walks (Paper Laurence's concurrence item at the V4.78 delivery) - she swoops down and lands softly, and the hero slides down from her back, so the short walk that finds the hollow starts on the ground   // V4.80: the idea leads and the climb follows (Laurence's V4.79 read, carried by Paper Laurence) - the offer opened with the command and gave its reason after; now she thinks first ("I have an idea!"), says what the flight is for (the whole-forest search), and only then calls them up ("Climb on my back!")
                // V4.121: no forest papaTour override. The V4.78 grown-up tour (cave, lake, glade) is killed: the premise promises Old Owl will show them around, so the tour is Old Owl's, and the grown-up's beat is the base lead-in - leading the way along the path and keeping the children safely together (Laurence, 2026-12-12). Nobody does another's promised job.
                meetTroll: "{Name} decided to carry on searching, and followed a path through the trees. The path brought {tThem} to {bridge}. But sitting in the middle of it, with {nhis} arms folded, was {naughtyFull}. \"Nobody crosses my bridge!\" {nhe} grumbled. \"Nobody, nobody, nobody!\"",   // V4.81: Laurence's forest text, verbatim as it stood adventure-wide to V4.80 - the trees are true here, so here they stay (the matrix sweep moved the place-bound lines to the place they are true of, as the seed, flight and tour already were)
                naughtyHelp: [
                    "{naughty} had ideas of {nhis} own. \"From my bridge, I can see the whole stream,\" {nhe} said. \"And I am tall. I can peer over the ferns and the brambles.\" {NHe} stood up tall, and peered over everything, and pointed. {Name} looked. And there, just where {naughty} pointed, was {step}."
                ] } },   // V4.81: the forest's own help, verbatim - the stream under his bridge and the ferns and brambles at the forest's edges are his to claim here and nowhere else
            start: [
                "But tonight, when evening came, {party} listened and listened. There was no song at all. \"The Lullaby Bird has not sung,\" said {oneName}. \"Something must be wrong.\" {oneName} looked at {birdPerch}. The Lullaby Bird was still sitting there. Her beak opened. No note came out. \"My notes have blown away,\" she said, very quietly."
            ],   // V4.78: the Bird is NOTICED before she is searched for (Laurence's third lullaby reader pass) - the silence is remarked, the party goes to her, and her trouble is heard from her; only then does the search begin ("So {Name} went looking")   // V4.126: the start no longer re-explains the song the premise promised and the tour planted - it turns straight on the silence, say it once
            search: [
                "So {party} went looking for the lost notes. First, {helperName} led {tThem} back to {spot1The}. {oneName} looked all round. {oneName2} listened very hard. Very faintly came a high, short \"La\". There it was, tucked beside {spot1The}. {helperName} tucked it {noteStore}, to keep it warm. Then they searched by {spot2The}. They looked behind {spot2The}. They listened again. Very faintly came a lower, longer \"Laa\". And there it was, hiding by {spot2The}. {helperName} tucked that one {noteStore} too. Last, they searched by {spot3The}. Nobody spoke. They listened and listened. Very faintly came a lower, longer still \"Laaa\". And there it was, tucked beside {spot3The}. {helperName} tucked that one {noteStore} with the others.",
                "{helperName} took the three notes {noteOut}. {party} lined the three notes up in a row. Then they counted them, very carefully.{ginaCount} The first was high and short. The second was lower and longer. The third was lower and longer still. \"One, two, three,\" said {Name}. \"But a lullaby needs four. There is one more note to find!\" {helperName} tucked the three notes {noteStore} again, to keep them warm."
            ],   // V4.79: the looking party is the WHOLE party (Laurence's fourth lullaby reader pass: "So Frankie, Flora and Sir Bramble went looking - what about the others? Papa, Sparkle, the Owl?") - the search and the lining-up spend {party}: the heroes and companion, the grown-up who came along, the friend and the helper, everyone the story has brought on by then, named in one list, so nobody vanishes between beats. The count's speech stays the hero's own ({Name})
            helper: [
                "{helperName} stopped and listened. \"I think I heard the last note go right past us,\" {hshe} said. \"It's heading back the way we came.\" {oneName} thought of the tour. \"Back the way we came is {snugShort},\" {oneName} said. \"The Lullaby Bird's home. That is the cosiest place {inPlace}. Then it has gone there!\"",
                "{helperName} stopped and listened. \"There,\" {hshe} said. \"I heard it go past us, very softly. It is heading back the way we came.\" {oneName} thought of the tour. \"{snugShortCap} {snugIs} back that way,\" {oneName} said. \"The Lullaby Bird's home. That is the cosiest place {inPlace}. Then it has gone there!\""
            ],
            solve: [
                "After a short walk, they found themselves back at {snugShort}. {birdComfort} Curled up there, in the Lullaby Bird's home, fast asleep, was the last lost note. It sounded like the lowest, longest \"Laaaa\". {oneName} lifted it very gently. The Lullaby Bird was waiting on {birdPerch}, close by. {helperName} took the three warm notes {noteOut}. {Name} gave all the notes to the Lullaby Bird. {lullClick}The bird fluffed her feathers, and sang: \"La, Laa, Laaa, Laaaa...\" It was the softest, sweetest song in the world. It was so soft that the Lullaby Bird's own eyes began to close. She sang the last line sitting down. \"A song is only lost things, found in the right order,\" she murmured."
            ],
            solveTags: [],
            step: "a soft, sleepy glow: the last lost note, drifting away, too quick and too quiet to follow",
            steps: [
                "a soft, sleepy glow: the last lost note, drifting away, too quick and too quiet to follow",
                "a tiny humming sound: the last lost note, drifting away, too quick and too quiet to follow"
            ],
            setback: [   // V4.11: the drop-and-catch setback is extinct (Muse takeover, Step 3 loop 3): it restaged the adventure's own loss (notes lost, then caught again) as a mid-story beat
                "{Name} hummed the notes together, in their right order. \"La, Laa, Laaa...\" Then {tThey} stopped. There was a gap where the last note should be. {party} listened into the quiet. No soft answering note came back.",
                "{Name} hummed the notes together, in their right order. \"La, Laa, Laaa...\" The three notes sounded small in the quiet. {party} waited for the last note to answer. Nothing answered at all."   // V4.76: the muddle's cause is the party's own sleepiness - the line's subject was {tEvery}, which the place-folk swap rewrote into an unintroduced crowd ("the forest animals were so sleepy...") and spent as a cause (Laurence's lullaby reader pass: a crowd cannot be spent before it has been brought on)   // V4.78: the sleepiness gets its hour (Laurence's third lullaby reader pass, his own wording approved as his: it was getting late, and they were near their bedtime) - the feeling stands on its cause, and the clock is honest
            ],
            refrainIntro: "Three notes were safe and warm. One note was still missing.",   // V4.76: the refrain's own introduction, at its occasion (Laurence's lullaby reader pass, the museum's refrain-timing principle): the generic journey-song introduction ("knew a little song for a journey like this") named a journey that had not begun. The engine seats this and the first appearance just after the count, when the three notes are found and the fourth is known missing
            feelSwap: [["What if we can't do it?", "What if we can't find it?"]],   // V4.76: the worry names its object (the museum's V4.50 shape, carried to this adventure): at the worry's place in the story the party holds three notes and knows the fourth is missing, so what they fear is not finding it - "can't do it" feared nothing in particular, and the thread of the search was lost there (Laurence stopped reading at this beat)
            refrain: [
                "{Name} sang softly, \"La, laa, laaa, soft and low.\" And {answerers} answered, \"Where did the last note go?\"",   // V4.82: the refrain stands in TWO VOICES in the kit itself - the heroes and companion sing the first line, the rest of the party present (named by the {answerers} token the engine sets from the drawn party) answer with the second. The one-voice appearances that stood here to V4.81 are KILLED: the matrix sweep found the fallback that used them never fired in 572 draws, and the composition that could fire it (a hero entirely alone, no seeded helper) is one this adventure cannot produce. Class 97 guards both sides
                "\"La, laa, laaa, soft and low,\" sang {Name}, a little bit sadly. And {answerers} answered, \"Where did the last note go?\"",
                "\"La, laa, laaa, laaaa, soft and low,\" sang {Name}, softly, softly. And {answerers} answered, \"Home again, home we go.\""
            ],
            hard: "The last note had slipped away, and nobody knew where it had gone.",
            part: "Finding the lost notes?",
            waitFor: "to find the last note",
            fly: "{Name} flew up high and listened very hard. Far, far away, there was the softest little hum. \"One more note is out there somewhere,\" {he} said.",
            arriveLast: false
        },
        trick: {
            label: "Clever Trick",
            emoji: "💡",
            title: "{Name} and the Boastful Toad",
            premise: "{Name} had a friend. It was {helper}. {HShe} had asked {NameAll} to come and visit {place}. {HShe} had said {hshe} would be watching for {tThem}. {HShe} had promised to show {tThem} around. Then {hshe} would take {tThem} to the {signDest}.",   // V4.111 lessons-applied pass: the premise stands before the journey - a planned day, the guide promised and watching, a tour promised, and a destination beyond the bridge that makes getting past matter. The signpost's tonight arm is that destination, so premise, signpost and arrival name one place
            premisePapa: "{papa} said {papaHe} would come along too. {PapaHe} would look after {Name} on the path.",   // V4.111: the grown-up's real work, stated in the premise and shown on the path and at the bridge - nobody is furniture, and the child still thinks of the trick
            papaTour: "{papa} led the way along the path. {Name} walked close behind {papaHim}.",   // V4.111: the premise's promise shown before the guide is met, in sequence
            seed: ["Nearby lived {helper}. {HShe} was watching for {tThem}, just as {hshe} had said {hshe} would."],   // Cluster D: the premise already promised the tour and the destination, so the seed is the meeting only - say it once, then show it (the tour follows). V4.111: the guide is met as the premise arranged - watching, with the tour and the destination as the stated purpose; no invitation before a problem exists, and no bare join
            seedAfterPapaTour: true,
            noHelperTag: true,
            noFeel: true,   // V4.111: no generic feelings beat at the puzzle - the day is going well, and Bertram's NO is the obstacle, not a frustration to announce
            noWander: true,   // V4.111: the guide's tour carries the wonder; a stock wander line would say the sights twice and can smear the clock
            tourByPlace: {   // V4.111: the keeper's tour at every trick place, fitted to the place, wonder only, each stop carrying a picture; it ends by naming the way on, so the bridge is reached, not jumped to. The destination itself is not toured early - it waits beyond Bertram
                garden: "{helperName} showed {tThem} around the garden. First came the old shed. Its door stood open. Then came the vegetable patch. Green rows marched away in lines. Last came the lily pond. Round leaves floated on the water. Ahead lay {bridge}.",
                park: "{helperName} showed {tThem} around the park. First came the swings. They creaked gently in the breeze. Their chains rattled softly. Then came the big slide. It was tall and shiny. From the top, you could see over the whole park. Last came the duck pond. Ducks paddled round and round. One duck shook water off its tail. Ahead lay {bridge}.",
                forest: "{helperName} showed {tThem} around the forest. First came a mossy log. Tiny mushrooms grew along it. Then came a pile of crunchy leaves. They rustled underfoot. Last came the roots of a big oak tree. They curled like sleeping snakes. Ahead lay {bridge}.",
                river: "{helperName} showed {tThem} around the river. First came the little wooden jetty. Little boats bobbed beside it. It creaked under their feet. Then came the old willow tree. Its leaves trailed in the river. Underneath, the light was green and cool. Last came the old lock gate. It creaked as the water pushed it. Water trickled through its cracks. Ahead lay {bridge}.",
                beach: "{helperName} showed {tThem} around the beach. First came a big sandcastle. Its towers stood up bravely. Then came the high cliffs. Gulls nested halfway up, calling down. Last came a cave in the cliffs. It was cool and dark inside. Ahead lay {bridge}.",
                farm: "{helperName} showed {tThem} around the farm. First came the hay bales. They smelled sweet and dry. Then came the muddy duck pond. Ducks paddled round and round. Last came the farm gate. Hens scratched in the yard. Ahead lay {bridge}.",
                zoo: "{helperName} showed {tThem} around the zoo. First came the penguin pool. Penguins slid in, one by one. Then came the monkey trees. Tails curled round the branches. Last came the flamingo pond. Pink birds stood on one leg. Ahead lay {bridge}.",
                mountain: "{helperName} showed {tThem} around the mountain. First came a mossy boulder. It was soft as a cushion. Then came a patch of purple heather. Bees hummed over it. Last came a little mountain stream. It sparkled over the stones. Ahead lay {bridge}.",
                desert: "{helperName} showed {tThem} around the desert. First came a tall cactus. It wore a pink flower. Then came a golden sand dune. Its top curved like a wave. Last came a smooth red rock. It was warm from the sun. Ahead lay {bridge}.",
                jungle: "{helperName} showed {tThem} around the jungle. First came a giant leaf. It was big as an umbrella. Then came a twisty vine. It curled round and round. Last came a big hollow log. Something rustled inside it. Ahead lay {bridge}.",
                northpole: "{helperName} showed {tThem} around the North Pole. First came a big snowdrift. It sparkled in the light. Then came a sparkly ice cave. Its walls shone blue. Last came a frozen pond. It was smooth as glass. Ahead lay {bridge}.",
                france: "{helperName} showed {tThem} around the little town. First came the Eiffel Tower. It stood tall over the roofs. Then came the old carousel by the river. Its horses went round and round. Last came the river bank. Boats bobbed on the water. Ahead lay {bridge}.",
                australia: "{helperName} showed {tThem} around the bush. First came a big gum tree. Its bark peeled in ribbons. Then came the edge of the bush. Birds called from the leaves. Last came a creek. It chuckled over the stones. Ahead lay {bridge}.",
                kenya: "{helperName} showed {tThem} around the grassland. First came a big acacia tree. Its shade spread wide. Then came the tall golden grass. It whispered in the wind. Last came the river bank. Footprints marked the mud. Ahead lay {bridge}.",
                japan: "{helperName} showed {tThem} around the garden. First came the cherry blossom trees. Petals drifted down like snow. Then came the koi pond. Orange fish glided underneath. Last came the garden path. Smooth stones marked the way. Ahead lay {bridge}.",
                usa: "{helperName} showed {tThem} around the town. First came a big yellow taxi. It beeped in the traffic. Then came the Statue of Liberty. She held her torch high. Last came the wide pavement. People hurried this way and that. Ahead lay {bridge}.",
                faraway: "{helperName} showed {tThem} around {place}. First came {spot1}. {tourWonder1} Then came {spot2}. {tourWonder2} Last came {spot3}. {tourWonder3} Ahead lay {bridge}.",
                dino: "{helperName} showed {tThem} around the valley. First came the giant ferns. They waved over their heads. Then came a big nest of speckled eggs. It was warm and still. Last came the steamy stream. It bubbled round the stones. Ahead lay {bridge}.",
                fairyland: "{helperName} showed {tThem} around Fairy Land. First came a little chocolate stream. It smelled sweet and warm. Then came a bush covered in sweets. They glittered in the light. Last came the babbling brook. It sang over the stones. Ahead lay {bridge}.",
                witchland: "{helperName} showed {tThem} around Witch Land. First came a bubbling cauldron. Purple bubbles popped on top. Then came a crooked chimney. It leaned a little sideways. Last came the bubbling purple stream. It sparkled as it ran. Ahead lay {bridge}.",
                pudding: "{helperName} showed {tThem} around Pudding Land. First came a wobbly jelly hill. It trembled when they laughed. Then came a heap of fluffy marshmallows. They were soft as pillows. Last came a path of chocolate fingers. It smelled sweet and warm. Ahead lay {bridge}."
            },
            destByPlace: {   // V4.111: the destination is REACHED after the solve, with its own wonder, so getting past Bertram matters; the guide shows the best place to stand, and the children look
                garden: "At last they reached the Apple Tree. {helperName} showed {tThem} the best branch. Apples hung there, red and round. {Name} looked and looked.",
                park: "At last they reached the Bandstand. {helperName} showed {tThem} the steps up. The roof was painted red. {Name} looked and looked.",
                forest: "At last they reached the Ancient Forest. {helperName} showed {tThem} the oldest trees. Their trunks were wide as houses. {Name} looked and looked.",
                river: "At last they reached the Reeds. {helperName} showed {tThem} the best place to stand. Dragonflies zipped over the water. {Name} looked and looked.",
                beach: "At last they reached the Rock Pools. {helperName} showed {tThem} the clearest pool. Tiny fish darted in it. {Name} looked and looked.",
                farm: "At last they reached the Big Red Barn. {helperName} showed {tThem} the open doors. Hay smelled sweet inside. {Name} looked and looked.",
                zoo: "At last they reached the Elephant House. {helperName} showed {tThem} the best place to stand. An elephant flapped its great ears. {Name} looked and looked.",
                mountain: "At last they reached the Summit. {helperName} showed {tThem} the highest stone. The whole world spread out below. {Name} looked and looked.",
                desert: "At last they reached the Oasis. {helperName} showed {tThem} the cool water. Palm leaves rustled overhead. {Name} looked and looked.",
                jungle: "At last they reached the Waterfall. {helperName} showed {tThem} the best place to stand. Mist sparkled in the air. {Name} looked and looked.",
                northpole: "At last they reached the Igloo Village. {helperName} showed {tThem} the roundest igloo. Its doorway glowed warmly. {Name} looked and looked.",
                france: "At last they reached the Little Bakery. {helperName} showed {tThem} the window. Warm rolls steamed inside. {Name} looked and looked.",
                australia: "At last they reached the Golden Beach. {helperName} showed {tThem} the softest sand. Waves curled in, one by one. {Name} looked and looked.",
                kenya: "At last they reached the Watering Hole. {helperName} showed {tThem} the best place to stand. Animals drank at the edge. {Name} looked and looked.",
                japan: "At last they stood on the Little Red Bridge. {helperName} showed {tThem} the koi below. Orange fish glided underneath. {Name} looked and looked.",
                usa: "At last they reached the Diner. {helperName} showed {tThem} the shiny red seats. Milkshakes stood tall and pink. {Name} looked and looked.",
                faraway: "At last they reached the Giggling Stream. {helperName} showed {tThem} the best place to stand. The water giggled over the stones. {Name} looked and looked.",
                dino: "At last they reached the Warm Springs. {helperName} showed {tThem} the steamiest pool. Bubbles rose, one by one. {Name} looked and looked.",
                fairyland: "At last they reached the Toadstool Ring. {helperName} showed {tThem} the middle of the ring. Tiny lights danced there. {Name} looked and looked.",
                witchland: "At last they reached the Pumpkin Patch. {helperName} showed {tThem} the biggest pumpkin. It was round as a house. {Name} looked and looked.",
                pudding: "At last they reached the Custard River. {helperName} showed {tThem} the best place to stand. Custard rippled, warm and golden. {Name} looked and looked."
            },
            leadBack: {   // V4.111: the guide leads the party back across the bridge to the way out, and the goodbye is said there in person; Bertram is thanked at his bridge on the way back in the solve's own words, and nobody is waved at from a distance
                garden: { secret: "back over {bridge}, past {trickName} waving them through, and along the garden path to the leaf door", other: "back over {bridge}, past {trickName} waving them through, and along the garden path to the back door" },
                park: { secret: "back over {bridge}, past {trickName} waving them through, and along the park path to the big iron gates", other: "back over {bridge}, past {trickName} waving them through, and along the park path to the park gate" },
                forest: { secret: "back over {bridge}, past {trickName} waving them through, and along the forest path to the little round door", other: "back over {bridge}, past {trickName} waving them through, and along the forest path to the edge of the forest" },
                river: { secret: "back over {bridge}, past {trickName} waving them through, and along the towpath to the little wooden jetty", other: "back over {bridge}, past {trickName} waving them through, and along the towpath to the little wooden jetty" },
                beach: { secret: "back over {bridge}, past {trickName} waving them through, and along the sandy path to the clam-shell door", other: "back over {bridge}, past {trickName} waving them through, and along the sandy path to the cliff path" },
                farm: { secret: "back over {bridge}, past {trickName} waving them through, and along the farm lane to the farm gate", other: "back over {bridge}, past {trickName} waving them through, and along the farm lane to the farm gate" },
                zoo: { secret: "back over {bridge}, past {trickName} waving them through, and along the zoo path to the big wooden gate", other: "back over {bridge}, past {trickName} waving them through, and along the zoo path to the zoo gate" },
                mountain: { secret: "back over {bridge}, past {trickName} waving them through, and along the mountain path to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the mountain path to the way out" },
                desert: { secret: "back over {bridge}, past {trickName} waving them through, and along the desert track to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the desert track to the way out" },
                jungle: { secret: "back over {bridge}, past {trickName} waving them through, and along the jungle path to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the jungle path to the way out" },
                northpole: { secret: "back over {bridge}, past {trickName} waving them through, and along the snowy path to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the snowy path to the way out" },
                france: { secret: "back over {bridge}, past {trickName} waving them through, and along the little lane to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the little lane to the way out" },
                australia: { secret: "back over {bridge}, past {trickName} waving them through, and along the dusty track to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the dusty track to the way out" },
                kenya: { secret: "back over {bridge}, past {trickName} waving them through, and along the grassland path to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the grassland path to the way out" },
                japan: { secret: "back over {bridge}, past {trickName} waving them through, and along the garden path to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the garden path to the way out" },
                usa: { secret: "back over {bridge}, past {trickName} waving them through, and along the pavement to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the pavement to the way out" },
                faraway: { secret: "back over {bridge}, past {trickName} waving them through, and along the sparkly path to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the sparkly path to the way out" },
                dino: { secret: "back over {bridge}, past {trickName} waving them through, and along the valley path to the way out", other: "back over {bridge}, past {trickName} waving them through, and along the valley path to the way out" },
                fairyland: { secret: "back over {bridge}, past {trickName} waving them through, and along the fairy path to the big, heavy door", other: "back over {bridge}, past {trickName} waving them through, and along the fairy path to the edge of Fairyland" },
                witchland: { secret: "back over {bridge}, past {trickName} waving them through, and along the crooked path to the creaky iron gate", other: "back over {bridge}, past {trickName} waving them through, and along the crooked path to the edge of Witch Land" },
                pudding: { secret: "back over {bridge}, past {trickName} waving them through, and along the pudding path to the chocolate door", other: "back over {bridge}, past {trickName} waving them through, and along the pudding path to the edge of Pudding Land" }
            },
            refrainIntro: "Bertram puffed out his great big chest. He held his head high. Then he sang his boastful little song.",   // V4.111: the boast is introduced by visible magic - the impossible puffing and the shadow across the bridge - so the grown-up's click, where no earlier magic claimed it, stands beside something happening, never bare; the name and pronouns follow the blocker, so a chosen baddy is never called Bertram here
            start: [
                "Then {helperName} led {tThem} to {bridge}. {trickOnlyWay} Someone was sitting right in the middle of it. It was {trickBlocker}. {trickBlockerSize} \"This is MY bridge!\" he croaked. \"I am the biggest, best and cleverest toad {inPlace}!\""
            ],   // V4.111: one proven start - the bridge on the way to the destination; the path start, which blocked nothing in particular, is killed
            search: [
                "{oneName} stepped forward. \"Hello, Bertram,\" {oneName} said. \"Please will you let {tUs} past?\" \"NO,\" croaked Bertram. He held both arms wide. He grinned a great big grin. {oneName2} gave him {oneName2his} friendliest smile. \"Please?\" {oneName2he} said. \"NO!\" croaked Bertram, even louder. He held both arms wider. His grin grew bigger. He turned to see who had heard. {trickPanto} \"We'll have to be clever,\" whispered {oneName}.",
                "{oneName2} watched Bertram carefully. He kept turning this way and that. He looked round for an audience. He was still grinning."
            ],   // V4.111: the children are cast by role - one asks, the other smiles and watches; the observation is shown, and the conclusion waits for the guide's datum and the child's idea in the solve. V4.115 (Laurence's pantomime shaping): each loud NO throws the arms wider and the grin bigger; the grown-up names the pantomime, a child heckles for a twirl, and Bertram lifts one foot but puts it down again because nobody is clapping - the twirl is planted, and the clapping that will earn it waits for the children's idea
            helper: [
                "{helperName} nodded. \"You should have seen him at teatime,\" {hshe} said. \"He puffed himself up for all the world to see. He puffed bigger and bigger. He would not stop, until every eye was on him. Then he bowed. His nose touched the bridge.\""
            ],   // V4.111: the guide brings data, not a sudden arrival and not a confirmation; the bow plants the laugh, and the child works out what to do with it
            solve: [
                ["\"He wants everyone to look,\" {oneName2} whispered. \"He wants {trickClapUs} to clap.\" {oneName} smiled. \"Then let's clap him on,\" {oneName} said. {trickClap} Bertram threw both arms widest of all. His grin was biggest of all. He shut his eyes. He was still grinning. Then he twirled. Round he went. Round and round. Splash! He fell off the bridge into the {trickWater}. He came up covered in {trickWeed}. A long strand hung over one eye. But Bertram carried on with the show. He waved both arms. He grinned through the {trickWeed}. {trickCross} {trickBehind}",
                 "Bertram bowed in the {trickWater}. His nose touched the {trickWaterSurface}. {trickWeedCap} dripped from his chin. Then he laughed and laughed. \"You looked,\" he said. \"{trickYouAll} And you clapped!!\" Bertram bowed again. His nose dipped down. His whole face went into the {trickWaterSurface}. Up he came, smiling. A bit of {trickWeed} hung out of his mouth. \"You can come past any time,\" said Bertram. \"Thank you, Bertram,\" said {oneName}. {trickEncore} Then Bertram climbed back onto the bridge. {trickDest} \"There's always a clever way past,\" said {oneName2}."]
            ],   // V4.111: one proven solve - the trait does the work, the laugh is the boast itself turned upside down, the change takes more than one line, the destination is reached, and the keeper line belongs to the child who saw what Bertram wanted. The counting solve stands only where a chosen baddy's counting is the trait, and the stone solve is killed as an inferior duplicate. V4.115 (Laurence's pantomime shaping): the clapping crowns the heckle - arms widest, grin biggest, eyes shut, still grinning, the twirl, the splash, the weed, and the show carried on from the water while the party crosses; the teatime bow is paid off in the water, nose to the surface, and he climbs back onto his bridge before the destination, the third refrain and the lead-back wave. V4.116 (Laurence's encore): "And you clapped!!" answers the clapping already given - the old extra clap is retired into his own line, so the close is not spent twice - then another bow, nose dipped, whole face in the water, up smiling with a bit of weed hanging out of his mouth; in Pudding Land the weed is custard throughout ({trickWeed}), fitted kindly to the place's own wet stuff; and as they walk away the heckler turns fan - turns, smiles, shouts "Encore!" - Bertram answering with one distant bow in the water before he climbs back, no goodbye spent twice ({trickEncore}, resting where no child heckled)
            step: "a clever way past Bertram",
            setback: [
                "Then {oneName} tried {trickSneak} round the side. But Bertram stuck out one big, lumpy foot. \"I SAW that!\" he croaked.",
                "Then {Name} waited, very politely. Bertram just sat there, humming happily to himself. He hummed as if he had all day. Because he did."
            ],
            refrain: [
                "\"Croak, croak, nobody gets past me!\" sang Bertram. \"Not you, not you, and not even a flea!\"",
                "\"Croak, croak, nobody gets past me!\" sang Bertram again, grinning. \"Not you, not you, and not even a flea!\"",
                "\"Croak, croak,\" sang Bertram from the bridge. \"You got past me, and so did the flea!\""
            ],
            fly: "{oneName} tried flying over the top. But Bertram puffed out a great big breath. He blew {oneName} gently back down again. \"We'll have to be clever instead,\" said {oneName}.",
            withNaughty: {
                title: "{Name} and the Clever Trick",
                refrainIntro: "Bertram sat up very straight. He counted the party, one by one. Then he sang his boastful little song.",
                search: [
                    "{oneName} stepped forward. \"Hello, Bertram,\" {oneName} said. \"Please will you let {tUs} past?\" \"NO,\" croaked Bertram. {oneName2} gave him {oneName2his} friendliest smile. \"Please?\" {oneName2he} said. \"NO!\" croaked Bertram, even louder. He counted the party again, one by one. \"We'll have to be clever,\" whispered {oneName}.",
                    "{oneName2} watched Bertram carefully. He counted the stones on the bridge. He counted the clouds over the bridge. He even counted his own toes."
                ],
                helper: [
                    "{helperName} nodded. \"He counted every step home once,\" {hshe} said. \"He missed his tea entirely. The count had not finished. Once Bertram starts counting, he has to get to the end.\""
                ],
                solve: [
                    ["{oneName2} watched Bertram count his toes again. \"He has to finish,\" {oneName2he} whispered. {oneName} smiled. \"Bertram,\" {oneName} said. \"I bet you cannot count to a hundred with your eyes shut.\" \"Of course I can!\" croaked Bertram. He shut his eyes tight. \"One... two... three...\" {trickCountFriend} {trickCross} Behind them, Bertram counted on. \"Four... five... six...\"",
                     "Behind them, Bertram counted on and on. \"Ninety-eight... ninety-nine... one hundred!\" Then Bertram opened his eyes. He blinked at the empty bridge. Then he chuckled. \"Clever, very clever,\" he said. \"You can come past any time.\" \"Thank you, Bertram,\" said {oneName}. {trickDest} \"There's always a clever way past,\" said {oneName2}."]
                ],
                solveTags: [
                    []
                ]
            },
            avoid: "fork in the path|wanted to hurry|tCleverLook|So that's where it is|I can see the way from up here|enormous shadow",
            hard: "Nothing they tried would get them past: not asking, not tiptoeing, nothing.",
            part: "The clever trick?",
            sbBefore: true,
            waitFor: "to get past"
        },
        tries: {
            label: "Three Tries",
            emoji: "3️⃣",
            title: "{Name} and the Three Tries",
            start: [
                "\"Boo-hoo!\" Sitting by {spot1} was a little rabbit called Nibbles, crying big rabbit tears. \"My red ball is stuck right up on a high ledge,\" sniffed Nibbles, \"and I can't reach it.\" \"Don't worry,\" said {Name}. \"We'll get it down.\"",
                "{Name} heard a sniffle. It was a little rabbit called Nibbles, looking up and up at a high ledge. Stuck right on the edge was a shiny red ball. \"It's my favourite,\" sniffed Nibbles. \"Don't worry,\" said {Name}. \"We'll get it down.\""
            ],
            search: [
                "First, {Name} tried jumping. Boing! Boing! BOING! But that wasn't nearly high enough. Then {Name} tried standing on {friend}'s back, very carefully. Wibble, wobble... bump! Down they tumbled, giggling. That was two tries, and the ball was still stuck.",
                "\"Shall we give up?\" asked Nibbles in a small voice. \"No,\" said {Name}. \"When something is tricky, you take a deep breath, and you have one more try.\" So everyone sat down and had a good think."
            ],
            helper: [
                "Then {helper} came along, and saw the problem. \"Two tries already?\" said {helper}. \"You put me in mind of the frogs at the pond. Their ball of weed had rolled onto the high leaf. Not one of them could reach it. Not even the longest legs among them could reach it. So one frog stood at the bottom. One frog climbed onto him. One frog climbed onto her. The littlest frog was at the very top. The littlest frog stretched out a foot. Down came the ball.\" \"That is the way!\" cried {Name}. \"Not one more try by myself. A together try: everybody reaching at once!\""
            ],
            solve: [
                "So for the third try, everybody helped. {friend} stood very still. {Name} climbed up very carefully. {helper} held them steady, and they all stretched up, up, up... and got it! Then {Name} passed the red ball carefully down, right into Nibbles's paws. \"Third time lucky!\" cheered everyone, and Nibbles did a little hop of joy. Nibbles cuddled the red ball tight. \"Thank you,\" said Nibbles. \"I'll play with it down here from now on.\""
            ],
            step: "a higher step, a little further along the ledge",
            steps: ["a higher step, a little further along the ledge"],
            setback: [],
            alone: {
                search: [
                    "First, {Name} tried jumping. Boing! Boing! BOING! But that wasn't nearly high enough. Then {Name} tried standing on the low step at the foot of the ledge. {He} stretched up as high as {he} could. Wibble, wobble... bump! Down {he} tumbled, giggling. That was two tries, and the ball was still stuck.",
                    "\"Shall we give up?\" asked Nibbles in a small voice. \"No,\" said {Name}. \"When something is tricky, you take a deep breath, and you have one more try.\" So everyone sat down and had a good think."
                ],
                solve: [
                    "So for the third try, they did it just like the frogs. {helper} stood at the bottom, very still and very strong, and {Name} climbed up carefully onto {hhis} shoulders. Up {Name} stretched, up, up, up... and got it! Then {Name} passed the red ball carefully down, right into Nibbles's paws. \"Third time lucky!\" cheered everyone, and Nibbles did a little hop of joy. Nibbles cuddled the red ball tight. \"Thank you,\" said Nibbles. \"I'll play with it down here from now on.\""
                ]
            },
            magicHelper: "Then {helper} came along, and saw the problem. \"Two tries already?\" {hshe} said, with a twinkle in {hhis} eye. \"Well, the third try is often the lucky one. Is there anything special about you tonight, I wonder?\"",
            magicSolve: "So for the third try, {Name} had a wonderful idea. Tonight, {Name} {wasW} {changeMany}, and {changeCan}! That was just what was needed. Up {he} {changeGo}, up, up, up, while Nibbles and {helper} cheered from below... and got it! Then down {he} came again, and put the red ball gently into Nibbles's paws. \"Third time lucky!\" cheered everyone, and Nibbles did a little hop of joy. Nibbles cuddled the red ball tight. \"Thank you,\" said Nibbles. \"I'll play with it down here from now on.\"",
            stay: true,
            papa: "{papa} stood right underneath the ledge, ready in case anyone wobbled. \"Careful now,\" {papaHe} said, puffing a bit. {papa} was a hero, as always.",
            fly: "{Name} flew up to have a closer look, and called down, \"It's right on the very edge! It's too big for me to carry, all by myself, while I fly!\" Then {he} floated back down to help.",
            refrain: [
                "\"One try, two tries, don't be shy,\" said {Name}. \"Third time lucky: try, try, try!\"",
                "\"One try, two tries, don't be shy,\" said {Name}. \"Don't give up! Try, try, try!\"",
                "\"One try, two tries, way up high,\" laughed {NameAll}. \"Third time lucky, oh my, my!\""
            ],
            hard: "The ball was so high, and two tries had already gone wrong.",
            part: "The third try?",
            waitFor: "the ball to come down",
            solveStep: "So for the third try, {Name} stood on {step}. {helper} held {Name} steady, and Nibbles cheered. Up {Name} stretched, up, up, up... and got it! Then {Name} passed the red ball carefully down, right into Nibbles's paws. \"Third time lucky!\" cheered everyone, and Nibbles did a little hop of joy. Nibbles cuddled the red ball tight. \"Thank you,\" said Nibbles. \"I'll play with it down here from now on.\""
        },
        oops: {
            label: "Oops, Sorry!",
            emoji: "🙈",
            title: "{Name} and the Hidden Hat",
            start: [
                "Nearby, {helperS} was having a snooze by {spot1}, with {hhis} best hat beside {hher}. {Name} had a cheeky idea. \"Let's hide the hat,\" {he} giggled. \"Just for a joke!\" So {Name} tiptoed over, picked up the hat, and hid it somewhere very clever.",
                "{Name} was feeling cheeky tonight. {helper} had dozed off by {spot1}, with {hhis} best hat beside {hher}. {Name} crept up, took the hat, and ran off to hide it, giggling. \"Just for a joke,\" {he} whispered."
            ],
            search: [
                "But when {Name} went to fetch the hat, {he} couldn't remember where it was hidden! Was it by {spot2}? No. Was it by {spot3}? No. \"Oh dear,\" said {Name}. \"Oops.\"",
                "{Name} sat down very still. \"Think, think, think,\" {he} whispered. But the more {he} thought, the further away the hiding place seemed."
            ],
            helper: [
                "Then {helper} woke up, and looked all around. \"My hat,\" {hshe} said sadly. \"My special hat. It was a present from my grandma, and now it's gone.\" {Name} felt a big wobbly feeling inside, and took a deep breath. \"{We} hid it,\" said {Name} in a small voice. \"It was meant to be a joke. {Were} really sorry.\"",
                "Then {helper} woke up, and looked all around, and patted the ground beside {hher}. \"My hat,\" {hshe} said, in a small, sad voice. \"My special hat. It was a present from my grandma, and now it's gone.\" {Name} felt a big wobbly feeling inside, and took a deep breath. \"{We} hid it,\" said {Name} in a small voice. \"It was meant to be a joke. Please forgive {meUs}.\""
            ],
            solve: [
                "{helper} was quiet for a moment. Then {hshe} smiled. \"Thank you for telling me the truth,\" {hshe} said. \"That was very brave. Now, let's look together.\" And there it was, all along, perched on {high}. It was in plain sight, where everyone had walked straight past underneath it. Everyone laughed, even {helper}. {Name} gave the hat back very gently. {He} decided that the best jokes are the ones that make everyone laugh.",
                "{helper} gave {Name} a big hug. \"Everybody makes mistakes,\" {hshe} said. \"Saying sorry is the brave part.\" Then everybody looked together. Soon the hat was found, tucked away in {snug}, just where {Name} had left it. {Name} gave it back with a big sorry smile. From then on, {Name} only played jokes that made everyone laugh."
            ],
            step: "a clue to where the hat was hidden",
            steps: ["a clue to where the hat was hidden", "the little blue feather from the hat"],
            setback: [
                "Then {Name} had an idea. \"I'm sure {weI} hid it somewhere high,\" {he} said. So up {he} climbed {highUp}, very carefully, and peeped over the top. But the hat wasn't there. There was only an old, empty box, with nothing inside it at all.",
                "{Name} looked in all the cosy places, and all the dark places, and all the tall places. But the hat was nowhere at all. \"What if we never find it?\" {he} whispered.",
                "Then the joke began to feel less and less funny. {Name}'s tummy felt all wobbly, and {his} eyes felt hot and prickly. \"This isn't a good joke any more,\" {he} whispered."
            ],
            alone: {
                solve: [
                    "{helper} was quiet for a moment. Then {hshe} smiled. \"Thank you for telling me the truth,\" {hshe} said. \"That was very brave. Now, let's look together.\" And there it was, all along, perched on top of a sleepy snail, like a big floppy tent! Everyone laughed, even {helper}. {Name} gave the hat back very gently. {He} decided that the best jokes are the ones that make everyone laugh."
                ]
            },
            refrain: [
                "\"Hee hee,\" giggled {Name}. \"Hide the hat, hide the hat, where's the hat? Nobody knows that!\"",
                "{Name} didn't feel like giggling any more. \"Hide the hat, hide the hat,\" {he} mumbled. \"Where's the hat? I don't even know that!\"",
                "\"Hide the hat?\" said {Name}, with a smile. \"Never again, and that is that!\""
            ],
            strong: "{Name} lifted {heavy}, and everything else nearby, one after another, as easily as feathers. But the hat wasn't under any of them.",
            hard: "The hat was nowhere at all, and the wobbly feeling was getting bigger.",
            part: "Finding the hat?",
            fly: "{Name} flew up high to look for the hat. But from up there, everything looked tiny, and the hat was nowhere to be seen. \"Oh dear,\" said {Name}, floating back down.",
            avoid: "blocked the way",
            stay: true,
            waitFor: "to find the hat",
            solveByStep: [
                [
                    "a clue to where the hat was hidden",
                    "{helper} was quiet for a moment. Then {hshe} smiled. \"Thank you for telling me the truth,\" {hshe} said. \"That was very brave.\" And now that the truth was out, {Name} remembered the clue at last. It made sense straight away. {Name} led everyone to {snug}, and there was the hat, just where {he} had left it. {Name} gave it back very gently, and {helper} put it on, and wore it all evening."
                ],
                [
                    "the little blue feather from the hat",
                    "{helper} gave {Name} a big hug. \"Everybody makes mistakes,\" {hshe} said. \"Saying sorry is the brave part.\" Then {Name} held up the little blue feather, very carefully. \"This fell off your hat,\" said {Name}. \"So your hat must be somewhere near.\" And there it was, tucked away in {snug}, with one more little blue feather lying beside it. {Name} stuck both feathers safely back where they belonged. {Name} gave the hat back, with a big sorry smile. From then on, {Name} only played jokes that made everyone laugh."
                ]
            ]
        },
        den: {
            label: "Making a Den",
            emoji: "🏕️",
            title: "{Name} and the Best Den Ever",
            songFor: "making a den",   // V4.83: the refrain's introduction names the undertaking (Laurence's reader pass), never the blanket "journey"
            premise: "{Name} had had an idea. {TThey} wanted to build a den {inPlace}. {helperName}, who knew about dens, had said {hshe} would show {tThem} how to do it.",   // V4.92: the den's premise, stated before the journey in Laurence's sentences (2026-12-10) - the children's idea, and the place's guide as the promised teacher; the forest telling's own premise below says "deep in the forest"
            premisePapa: "{papa} said {papaHe} would come along too. {PapaHe} would lift anything that was heavy.",   // V4.92: the grown-up's half of the premise - his work in this adventure is the heavy lifting, and the tour and the building show it (Laurence's design)
            noHelperTag: true,   // Cluster D: the guide is on stage from the meeting to the lead-back (site, materials, song, lesson, inside, goodbye), so no presence tag may glue itself to a paragraph - the forest telling already stood this way
            refrainIntro: "{helper} had a little song for making a den, and {hshe} taught it to {tThem}. {HShe} sang it first, all the way through, so {tThey} could learn the words.",   // V4.92: the Spell Book is DUMPED for this adventure (Laurence's design) - no found-words beat stands in a den story; the guide teaches the building song instead, the way Grandpa Vole taught the tiptoe song (Laurence's ruling, 2026-12-10, agreeing Paper Laurence: the song cannot fall from a pocket in this adventure, so the promised teacher teaches it; the verdict is closed). Setting refrainIntro also retires the found-words plan for the adventure (buildStory)
            seed: ["Nearby lived {helper}. {HShe} was watching for {tThem}, just as {hshe} had said {hshe} would."],   // Cluster D: the premise already promised the teaching, so the seed is the meeting only. V4.92: the den's guide is met as the premise arranged - watching for them, as he said he would; the seed keeps the class 38/51/56 shape (met in his place, joins with "came along with", promises no help)
            noWander: true,   // V4.123: the guide's tour carries the wonder in every den place, as the forest telling already did (Laurence, 2026-12-12: tour before materials, in every den place)
            tourByPlace: {   // V4.123: wonder first, then the site is named, then the signpost's choice means something, then materials are gathered (Nicola's Pudding Land den went signpost, site, materials with no tour and no reason for the arm taken). The forest telling keeps its own tour inside its start, signpost and all, and stands down here
                garden: "{helperName} showed {tThem} around the garden first. First came the lily pond. A frog plopped in and vanished. Rings spread over the water. Then came the vegetable patch. Green rows marched away in lines. Bees hummed over the flowers. \"And the best place for a den is just along here,\" said {helperName}.",
                park: "{helperName} showed {tThem} around the park first. First came the duck pond. The ducks came paddling over, hoping for crumbs. One duck shook water off its tail. Then came the big slide. It was tall and shiny. From the top, you could see over the whole park. Then came the roundabout. It turned slowly, creak, creak, creak. Its painted horses rose and fell. \"And the best place for a den is just along here,\" said {helperName}.",
                river: "{helperName} showed {tThem} around the river first. First came the old willow tree. Its leaves trailed in the water. Underneath, the light was green and cool. Then came the little wooden jetty. It creaked under their feet. Little boats bobbed beside it. \"And the best place for a den is just along here,\" said {helperName}.",
                beach: "{helperName} showed {tThem} around the beach first. First came the tall cliffs. Gulls wheeled and cried overhead. Their shadows raced over the sand. Then came the waves. They rushed in and whispered back. White foam fizzed round their feet. \"And the best place for a den is just along here,\" said {helperName}.",
                farm: "{helperName} showed {tThem} around the farm first. First came the duck pond. The ducks splashed and quacked. One duckling hurried after its mummy. Then came the orchard. Apples hung in the trees. A ladder leaned against the biggest tree. \"And the best place for a den is just along here,\" said {helperName}.",
                zoo: "{helperName} showed {tThem} around the zoo first. First came the penguin pool. The penguins dived and splashed. One shook water off its feathers. Then came the monkey trees. A monkey swung overhead, chattering. It hung upside down by its tail. \"And the best place for a den is just along here,\" said {helperName}.",
                fairyland: "{helperName} showed {tThem} around Fairyland first. First came the chocolate stream. It bubbled, sweet and brown. It smelled of cocoa and warm milk. Then came the sweet trees. Chocolates hung from every branch. They twinkled in their wrappers. \"And the best place for a den is just along here,\" said {helperName}.",
                witchland: "{helperName} showed {tThem} around Witch Land first. First came the crooked chimney. Purple smoke curled out of it. The smoke curled into a question mark. Then came the twisty trees. Their branches reached like fingers. An owl blinked from a hollow. \"And the best place for a den is just along here,\" said {helperName}.",
                pudding: "{helperName} showed {tThem} around Pudding Land first. First came the jelly hill. It wobbled, wibble, wobble. The jelly hill bounced a little as they passed. Then came the marshmallow heap. It was soft as a pillow. It smelled sweet and warm. \"And the best place for a den is just along here,\" said {helperName}."
            },
            leadBack: {   // V4.101: the guide leads the party back to the way out (Laurence's reader note on the V4.100 demonstration: better if Old Owl leads them back himself than signs left behind; Paper Laurence agreed, and Laurence agreed them all) - the route is fitted to the place and to the way home: by the Secret Way the guide leads them to the gate's far-side door or gate and is said goodbye to there, before the return through it and the keeper's goodbye on the home side; by any other way, to that place's way out, and the journey home follows. The set-off is told in short pieces, one idea to a sentence (buildStory spends the paragraph)
                garden: { secret: "back along the garden path to the leaf door", other: "back along the garden path to the back door" },
                park: { secret: "back along the park path to the big iron gates", other: "back along the park path to the park gate" },
                forest: { secret: "back along the forest path to the little round door", other: "back along the forest path to the edge of the forest" },
                river: { secret: "back along the towpath to the lock gate", other: "back along the towpath to the riverbank" },
                beach: { secret: "back along the sandy path to the clam-shell door", other: "back along the sandy path to the cliff path" },
                farm: { secret: "back along the farm lane to the big farm gate", other: "back along the farm lane to the farm gate" },
                zoo: { secret: "back along the zoo path to the big wooden gate", other: "back along the zoo path to the zoo gate" },
                fairyland: { secret: "back along the fairy path to the big, heavy door", other: "back along the fairy path to the edge of Fairyland" },
                witchland: { secret: "back along the crooked path to the creaky iron gate", other: "back along the crooked path to the edge of Witch Land" },
                pudding: { secret: "back along the pudding path to the chocolate door", other: "back along the pudding path to the edge of Pudding Land" }
            },
            start: [[
                 "{helperName} led {tThem} to {denSite}. {denSitePicture} \"What a place for a den,\" said {oneName}.",
                 "{helperName} showed {tThem} everything {tThey} would need to build a den. {denMaterials}",
                 "First, {denWorkers} gathered {sticks}. {denFriendGather} \"For the walls,\" said {helperName}. Then {denWorkers} gathered {leafy}. \"For the roof,\" said {helperName}. {Name} gathered {denFloorThings}. \"For the floor,\" said {helperName}."
            ]],   // Cluster D: one proven start, as the trick has - the signpost's tonight arm is the den site and it is REACHED, with its own picture (the zoo's elephant, the farm's barn, the beach's rock pools); the materials are seen lying there before anyone gathers them, so nothing comes from nowhere; and the whole travelling party gathers, grown-up or friend named, nobody absent from the collecting. The spot1 start, which built beside a random spot the signpost never pointed at, is killed. V4.95: the collecting happens at the site, each thing's use explained as it is collected (Laurence's reordering)
            search: [
                "{denWorkers} began with {sticks}, for the walls. {denHold} Then {denWorkers} laid {leafy} over the top, for the roof. And {Name} covered the floor with {denFloorThings}. Bit by bit, the den began to grow.",   // Cluster D: the walls are held steady while they are fixed, BEFORE the roof goes on - the grown-up's holding stood after the roof in the moments, an order no den can be built in; the workers are named, so a friend or grown-up is present in the building, not only in the fall's crowd
                "But then, uh-oh! {oneName} leaned on {denBroken}. Snap! {denSnap} The den wobbled... and wobbled... and fell down flat. \"Oh no!\" said {oneName}. Then everyone gazed at the damage to the den, in silence."   // V4.95: the fall's cause corrected (Laurence) - ONE child leans, on a thin, weak, rotten stick, and it gives way; the two children do not lean on the same stick. V4.96: the deep-breaths sentence is deleted (Laurence: it does not add anything) and his stillness stands in its place - everyone was silent and gazed at the damage to the den - before the guide's lesson
            ],
            helper: [
                "{helperName} took a good look. {HShe} picked up {denBrokenPiece}. {HShe} turned it over slowly. \"{denRotten} through,\" {hshe} said. \"I have been using {denOldWay} for years.\" {HShe} shook {hhis} head. \"That was my old way. Today I have learnt better.\" \"Come on,\" said {oneName}. \"Let's build a better one!\" So {denBuilders} set to again, with {denSound}."   // V4.95: the lesson is the teacher's (Laurence) - the guide has been using rotten sticks for years, owns it honestly, and has learnt better today; V4.96: the leaning-together section is DELETED (Laurence: "They are not meant to lean together... it is almost meaningless") and the lead child's rallying line stands in its place - "Come on, let's build a better one!" - the child's difference is the will to rebuild, and the better den comes from the guide's lesson and everyone setting to again with sound sticks. The guide is undiminished: honest, not foolish
            ],
            solve: [
                "At last, the den was finished. It had a good strong roof, and a doorway just the right size. {denFloorLine} {denClick}{denInsideLine} {helper} got the cosiest corner. They snuggled together. And then it felt like home. {oneName} grinned. \"We built it,\" {oneNamehe} said. {denClose}"
            ],
            step: "the best pieces for the den",
            steps: ["the best pieces for the den", "armfuls of soft things for the den floor"],   // Cluster D: pieces, not sticks - at the beach the walls are driftwood and in Pudding Land breadsticks, and a finder may not announce sticks there
            setback: [],   // V4.11: both den setbacks are extinct (Muse takeover, Step 3 loop 3): each seeded a second building problem (the sliding roof branches; sticks too short, to be tied end to end) that the solve never dramatised, so the finished den was asserted, not earned. The den's one problem is now the falling-down den itself, solved on the page by the guide's lesson and the rebuild (V4.96: the leaning-together section is deleted, Laurence).
            stay: true,
            part: "Making the den?",
            refrain: [
                "\"Bit by bit, and side by side,\" sang {Name}. \"We will build a den to snuggle inside!\"",
                "\"Bit by bit, and side by side,\" sang {Name} again. \"We will build a den to snuggle inside!\"",   // V4.123: the building song is SUNG at every appearance (Laurence, 2026-12-12, Nicola's den) - the guide taught a song, so nobody says it or whispers it
                "\"Bit by bit, and side by side,\" sang {Name} very softly. \"We built a den to snuggle inside.\""
            ],
            hard: "The den kept falling down, again and again and again.",   // V4.11: the falling-down den is the problem the solve answers (Muse takeover)
            waitFor: "the den to be finished",
            solveByStep: [
                ["the best pieces for the den", "At last, the den was finished. {denSoundCap} stood all round, for its walls. The den had a good strong roof. It had a doorway, just the right size. {denFloorLine} {denClick}{denInsideLine} {helper} got the cosiest corner. They snuggled together. And then it felt like home. {oneName} grinned. \"We built it,\" {oneNamehe} said. {denClose}"],
                ["armfuls of soft things for the den floor", "{denBuilders} worked together, passing and holding and fixing. {denFriendBuild} At last, the den was finished. It was strong and cosy. {denFloorLine} {denClick}{denInsideLine} {helper} got the cosiest corner. They snuggled together. And then it felt like home. \"We made it together,\" said {oneName}. {denClose}"]
            ],
            at: { forest: {   // V4.92: the forest telling of the den, on Laurence's design (2026-12-10) - the premise deep in the forest, the log that turns into a tunnel, the elves' hats and their letters, Old Owl waiting, and his tour. V4.95: the collecting and building are reordered and corrected (Laurence, 2026-12-10) - the tour is wonder only, nothing collected on it and nobody carrying anything through it; at the glade Owl takes them around it, showing them everything they would need, and all the collecting and building takes place in the glade, each thing's use explained as it is collected, the rocks collected once and used once in the ring, the grown-up's heavy work in the glade. V4.94: his reader notes on the V4.93 demonstration are built in full - the click heard in the hollow LOG (the log becomes the tunnel only when the magic changes it, and the click comes first), the transformation in his sequence, the grown-up's faintly glowing eyes in the darkness (the squirrel line is dropped), the bare came-along join replaced by the tour's purpose, and the tour itself in his writing (the ancient paths, the waterfall, the tallest tree, the signpost, the sunny glade; V4.98: not the entry oak)
                premise: "{Name} had had an idea. {TThey} wanted to build a wooden den, deep in the forest. {helperName}, who knew about dens, had said {hshe} would show {tThem} how to do it.",
                seed: ["Nearby lived {helper}. {HShe} was watching for {tThem}, just as {hshe} had said {hshe} would."],   // V4.94: the seed ends at the meeting (Laurence's reader note) - the bare join "And he came along with them" is replaced by the tour's purpose, stated where the tour starts; the watching-for shape is the forest lullaby's own (class 56 admits it here, as there)
                gatePassage: "It smelled of moss and rain.",   // the log has not turned yet - the telling's own change below carries the turning, so the stock passage (which spends the turning in one line) stands down
                gateChange: [
                    "As {tThey} crawled through the hollow log, it magically turned into a long, winding tunnel.",   // V4.94: Laurence's sentence - the click has already been heard in the log (buildStory's interior beat), and the log becomes the tunnel only now, when the magic changes it
                    "Then {changePeople} turned into {changeMany}. {changeLookSentence}",   // the children turn into elves with pointy hats (the forest look, count-fitted by the engine - a lone changer takes the singular, class 96); the letters stand on the hats in the beat that follows the glow
                    "Elves are small. And as {tThey} got smaller, {tThey} {tWere} able to stand up and walk through the tunnel. No need to crawl any more."   // Laurence's sequence: the smallness is stated, then spent - smaller, stand, walk, no need to crawl any more
                ],
                gateChangePapa: "The magic was everywhere. Even {papa} turned into an elf, with a pointy hat.",   // V4.94: Laurence's sentences, fitted to the grown-up's name - spent by buildStory between the children's change and "Elves are small", so the sequence runs log, tunnel, elves, magic everywhere, small, stand and walk. With no grown-up along, the magic-everywhere line stands alone in the same seat
                gateGlowPapa: "In the darkness, {papa}'s eyes had a faint glow. It was just enough light to see by. {TThey} walked carefully through the tunnel. {TThey} ducked under the roots growing down from the tunnel roof.",   // V4.94: the elf thing the grown-up can do (Laurence's reader note) - "climb trees like a squirrel" is dropped, in the forest change data as here; the glow is just enough light to see by, and it licenses seeing the hat letters in the tunnel
                gateGlow: "In the darkness, tiny glow-worms shone along the tunnel roof. Their light was just enough to see by. {TThey} walked carefully through the tunnel. {TThey} ducked under the roots growing down from the tunnel roof.",   // the same walk with no grown-up along: the tunnel's own glow-worms carry the light the grown-up's eyes carry in his form
                start: [[
                    "Then {helperName} started {hhis} tour of the forest. {HShe} wanted to show {tThem} all the wonderful things that nature had created. {HShe} followed the ancient paths through the forest. Little feet had made those paths, walking there for generations.",   // V4.94: the tour's purpose stated in Laurence's sentences, in place of the bare came-along join; the ancient paths made by little feet are his writing, one idea per sentence. V4.95: the tour is WONDER ONLY (Laurence's reordering, 2026-12-10) - nothing is collected on it and nobody carries anything through it, or it gets confused and Papa is carrying heavy rocks for ages
                    "The path led {tThem} to the river, with its big waterfall. The water tumbled down over the rocks. It splashed into a deep, dark pool.",   // the waterfall is the tour's first wonder, and only a wonder - the rocks for the den are found at the glade, not gathered here
                    "Then the path showed {tThem} the tallest tree in the forest. It was so tall its top almost tickled the clouds. They stood and looked up at it.",   // V4.98: Laurence's reader note on the V4.97 demonstration - the tour does NOT return them to the oak they had just come out of; its great tree is another tree, the tallest tree in the forest, in his line: "It was so tall its top almost tickled the clouds." The oldest-oak material and its entry-door sentence are gone everywhere
                    "Further on, the path split in two. A signpost stood at the junction. One sign said, \"Fairy Land — this way.\" The other sign said, \"Ancient Forest.\" {helperName} took the Ancient Forest path. {oneName} made a note to come back for the Fairy Land way another day.",   // Laurence's signpost, in his form, fitted to the cast: one way Fairy Land, the other Ancient Forest; the guide takes the Ancient Forest path, and the lead child makes a note to come back another day
                    "After a few minutes' walk, {tThey} came upon a beautiful sunny glade. \"What a lovely place for a den,\" said {oneName}.",   // the glade is the building site, and the tour ends there - Frankie's line, fitted to the lead child
                    "{helperName} took {tThem} around the glade, showing {tThem} everything {tThey} would need to build a den.",   // V4.95: Laurence's sentence - the tour of wonder ends in the survey of the building site, and the collecting and building follow from it, all in the glade
                    "At the edge of the glade lay a pile of big rocks. \"Rocks first,\" said {helperName}. \"They will hold the bottom of the den to the forest floor.\" {rockPick}",   // the collecting happens in the glade, each thing's use explained as it is collected; the rocks are the grown-up's heavy work where he came along, in the glade only
                    "Under the trees at the glade's edge lay long, straight sticks. \"Sticks for the walls,\" said {helperName}. {denWorkers} gathered as many as {tThey} could carry. {denFriendGather} Nearby lay big leafy branches. \"Branches for the roof,\" said {helperName}. {denWorkers} gathered those too. Then {Name} gathered fresh grass and flowers. \"For the floor,\" said {helperName}."
                ]],
                hats: true,   // the hats carry letters in this telling - the children's own initials, the grown-up's the frame letter; buildStory spends the noticing in the tunnel and the asking at the meeting
                noHelperTag: true,   // in this telling the guide is met at the door and is on stage from the meeting to the farewell, so he never needs a presence reminder - and the keeper's clock, which starts at the gatekeeper's own paragraph ("looked after the Secret Way"), would otherwise tag him as still with the party while they are still in the tunnel, before he is met
                hatConfirm: "\"What does the {hatLetter} stand for?\" asked {oneName}. {helper} looked at {papa}. \"{hatLetter} can stand for many things,\" {hshe} said.",
                search: [
                    "{denRing}Then {denWorkers} began with the long sticks, for the walls. {denHold} Then {denWorkers} laid the big leafy branches over the top, for the roof. And {Name} covered the floor with {denFloorThings}. Bit by bit, the den began to grow.",   // Cluster D: walls held before roof, workers named, in the forest telling too. V4.95: the building itself, all in the glade (Laurence's reordering) - the collecting is done and explained above, so the building begins straight away, V4.96: the old blanket is killed (Laurence: nothing introduced and carried for one use) and the children cover the floor with fresh grass and flowers gathered in the glade, their own work in the making
                    "But then, uh-oh! {oneName} leaned on {denBroken}. Snap! {denSnap} The den wobbled... and wobbled... and fell down flat. \"Oh no!\" said {oneName}. Then everyone gazed at the damage to the den, in silence."   // V4.95: the fall's cause corrected (Laurence) - ONE child leans, on a thin, weak, rotten stick, and it gives way; the two children do not lean on the same stick. V4.96: the deep-breaths sentence is deleted (Laurence: it does not add anything) and his stillness stands in its place - everyone was silent and gazed at the damage to the den - before the guide's lesson
                ],
                solve: [
                    "At last, the den was finished. The big rocks held the bottom of the den fast to the forest floor. It had a good strong roof, and a doorway just the right size. {denFloorLine} {denClick}{denInsideLine} {helper} got the cosiest corner. They snuggled together. And then it felt like home. {oneName} grinned. \"We built it,\" {oneNamehe} said. {denClose}"
                ],
                solveByStep: [
                    ["the best pieces for the den", "At last, the den was finished. {denSoundCap} stood all round, for its walls. The big rocks held the bottom of the den fast to the forest floor. The den had a good strong roof. It had a doorway, just the right size. {denFloorLine} {denClick}{denInsideLine} {helper} got the cosiest corner. They snuggled together. And then it felt like home. {oneName} grinned. \"We built it,\" {oneNamehe} said. {denClose}"],
                    ["armfuls of soft things for the den floor", "{denBuilders} worked together, passing and holding and fixing. {denFriendBuild} At last, the den was finished. The big rocks held the bottom of the den fast to the forest floor. It was strong and cosy. {denFloorLine} {denClick}{denInsideLine} {helper} got the cosiest corner. They snuggled together. And then it felt like home. \"We made it together,\" said {oneName}. {denClose}"]
                ]
            } }
        },
        star: {
            label: "Star Rescue",
            emoji: "🌟",
            title: "{Name} and the Fallen Star",
            start: [
                "Something was glowing by {spot1}. {Name} went closer, and found a little star, lying on the ground. Its light was all flickery and faint. \"I fell out of the sky,\" it said in a tiny, tinkly voice. \"And I don't know the way back.\" \"Don't worry,\" said {Name}.",
                "Whoosh! Something small and bright came tumbling out of the sky and landed with a bump by {spot1}. It was a little star, and it looked very lost. \"Please help me,\" it tinkled. \"I need to get back into the sky before morning.\" \"Don't worry,\" said {Name}."
            ],
            search: [
                "{Name} picked up the little star very gently. It felt warm, like a cup of cocoa. \"The highest place here is {high},\" said {Name}. \"If we take you there, you can jump back into the sky.\" So off they went, carefully, carefully.",
                "But the star's light was growing dimmer and dimmer. \"Quick,\" said {Name}, \"let's sing to it.\" So they sang Twinkle, Twinkle, Little Star. And with every word, the little star glowed a tiny bit brighter."
            ],
            helper: [
                "{helper} had once tried to put a star back. \"I threw it,\" {hshe} said. \"It fell, and I caught it, and I threw it again, all the way down. Throwing doesn't work. Whatever does work, I never found it.\""
            ],
            solve: [
                "At last {tThey} reached {high}. \"Wait,\" said {Name}. \"Stars don't jump. They float, when they're shining. Sing it bright!\" So {tThey} sang, and the little star glowed brighter and brighter. Up it floated, slow as a bubble, but sideways. \"{helper} beamed. \"You sang it home,\" {hshe} said. \"Sing it straight!\" laughed {Name}, and {tThey} sang it round the corner and home. \"A song is a ladder that only stars can climb,\" said {Name}.",
                "At {high}, {Name} smiled. \"Stars don't jump,\" {he} said. \"They float, when they're shining. Sing it bright!\" And {tThey} sang, and the star glowed brighter, and up it floated, slow as a bubble, but sideways. \"{helper} beamed. \"You sang it home,\" {hshe} said. \"Sing it straight!\" laughed {Name}, and {tThey} sang it round the corner and home. \"I'll always shine for you,\" it tinkled. \"A song is a ladder that only stars can climb,\" said {Name}. And every night after that, {Name} could see it, twinkling hello."
            ],
            step: "a little silvery trail of stardust, leading up and up",
            steps: [
                "a little silvery trail of stardust, leading up and up",
                "a tiny, twinkling light, far above, showing where the little star's home was"
            ],
            setback: [
                "But the way up was steep and twisty, and soon {Name} wasn't sure which way to go. Was it this way? No. Was it that way? No. \"I think we're lost,\" whispered the little star.",
                "Halfway up, the path was blocked by a big, prickly bush. {Name} tried to squeeze round it, but it was much too prickly. \"Ouch,\" said {Name}. \"We'll have to find another way.\"",
                "Then the little star rolled, very slowly, away down the slope, twinkle, twinkle, twinkle. \"Wait for us, little light!\" called {Name}, and hurried after it, and picked it up again, very gently."
            ],
            refrain: [
                "{Name} smiled at the little star. \"Hold on tight, little light,\" {he} said. \"We'll get you home tonight!\"",
                "\"Hold on tight, little light,\" said {Name} again. \"We'll get you home tonight!\"",
                "\"Hold on tight, little light,\" whispered {Name}, as it twinkled away. \"Goodnight!\""
            ],
            fly: "{Name} flew up high, holding the little star, to see if it could reach the sky from there. But the sky was still much too far away. \"We'll have to find another way,\" said {Name}.",
            hard: "The path up was steep and twisty, and the little star was getting dimmer.",
            part: "Sending the star home?",
            waitFor: "the little star to get home",
            helperFound: "{helper} came to see the little star. \"You found the way yourselves!\" {hshe} said, smiling. \"Then I will walk beside you, all the way to {high}. And I will keep you safe on the steep parts.\""
        },
        race: {
            label: "The Big Race",
            emoji: "🏁",
            title: "{Name} and the Big Race",
            start: [
                "Everyone {inPlace} was getting ready for the Big Race. The way went once round {spot1}, past {spot2}, and over the finishing line by {spot3}. \"Can we join in?\" asked {Name}. \"Of course!\" said everybody.",
                "There was great excitement {inPlace}: it was the day of the Big Race! All sorts of creatures were lined up, ready to go. There were big ones and little ones, fast ones and slow ones. {Name} and {friend} lined up too."
            ],
            search: [
                "\"Ready, steady, GO!\" Off they went, as fast as they could go. {Name} and {friend} were near the front, laughing as they went, side by side.",
                "Round the bend they went, puffing and panting, over {bridge}. Everyone was getting tired, but they kept going, puff, puff, puff. And right at the back was the littlest runner of all, puffing bravely on, not giving up."
            ],
            helper: [
                "{helper} was the judge, waiting at the finishing line with a big bag of shiny medals. \"Keep going!\" {hshe} called. \"Nearly there!\"",
                "{helper} stood beside {bridge}, clapping and cheering for every single runner, fast ones and slow ones alike. \"You're doing wonderfully!\" {hshe} called, as {Name} puffed past, and {Name} found a little more puff, and ran on."
            ],
            solve: [
                "Then, just before the finishing line, the little runner tripped and fell down with a bump. Everyone else rushed past, but {Name} stopped. \"Are you all right?\" {he} asked, and helped the little runner up. Then they crossed the line together. The little runner crossed too, right at the very back. But {helper} gave them the shiniest medals of all. \"These are for kindness,\" {hshe} said. \"And kindness is the best way to win.\" The little runner's medal was nearly as big as the little runner. It clanked happily all the way home.",
                "Near the end, {Name} saw that the little runner had got stuck in a sticky patch. {Name} stopped, and gently lifted the little runner out. {Name} set them safely back on the path. Then they all crossed the line together. They crossed right at the very back. The little runner crossed too. {helper} gave {Name} and the little runner a special gold medal each. \"For stopping to help,\" {hshe} said. \"The kindest runners in the whole race, and kindness is the best way to win.\" And everybody cheered. The little runner's medal was nearly as big as the little runner. It clanked happily all the way home."
            ],
            step: "the way round the course",
            steps: ["the way round the course", "the next flag on the course"],
            setback: [
                "Then {Name} got a stitch, and had to stop and catch {his} breath. Everyone else went whizzing past. \"Oh no,\" said {Name}. \"Now I'm right at the back!\" But after a big deep breath, {he} was off again.",
                "Halfway round, {Name} took a wrong turn, and ran the wrong way round {spot2}! \"Not that way!\" everybody shouted. So {Name} turned round, and puffed back again, giggling.",
                "Then {Name}'s legs felt heavier and heavier, and the finishing line seemed very far away. But {he} thought of everyone waiting and cheering, and kept going, one step, then another step, then another."
            ],
            alone: {
                search: [
                    "\"Ready, steady, GO!\" Off they went, as fast as they could go. {Name} was near the front, laughing all the way.",
                    "Round the bend they went, puffing and panting, over {bridge}. Everyone was getting tired, but they kept going, puff, puff, puff. And right at the back was the littlest runner of all, puffing bravely on, not giving up."
                ]
            },
            refrain: [
                "{Name} sang a little song to get ready. \"Ready, steady, off we go, not too fast and not too slow!\"",
                "{Name} sang it again, to keep going. \"Ready, steady, off we go, not too fast and not too slow!\"",
                "\"Ready, steady, there we go,\" said {Name}. \"Kindness wins, and now we know!\""
            ],
            strong: "With {his} super strength, {Name} could have picked everyone up and carried them over the finish line. But {he} remembered: that wouldn't be fair. So {he} ran just like everybody else.",
            fly: "{Name} flew up high, just for a moment, and waved to everybody below. Then {he} floated back down to run with everyone else, because that was fairer.",
            hard: "The last part of the race went uphill, and everyone's legs were tired.",
            part: "The big race?",
            waitFor: "the race to start"
        },
        poorly: {
            label: "Poorly Friend",
            emoji: "🤧",
            title: "{Name} and the Sniffly Cold",
            start: [
                "When {Name} got to a little house by {spot1}, there was {helper}. {HShe} was tucked up in bed with a sniffly, sneezy cold. \"Achoo!\" went {helper}. \"Oh dear,\" said {Name}. \"Don't worry. We'll look after you.\"",
                "{Name} heard a big \"ACHOO!\" coming from {snug}. There, feeling poorly, was {helper}, with a red nose and a sniffly cold. \"I feel all wibbly,\" {hshe} croaked. \"Don't worry,\" said {Name}. \"We'll look after you.\""
            ],
            search: [
                "{Name} plumped up the pillows, and {friend} fetched a cosy blanket. And together they tucked {helper} in, nice and snug. Then they made a warm drink of honey and lemon. And they blew on it, so it wasn't too hot.",
                "{Name} fetched a big pile of soft tissues, and {helper} blew {hhis} nose, long and loud. \"Ahhh,\" {hshe} croaked. \"That's better.\""
            ],
            helper: [
                "{helper} sipped the warm drink, and gave a little smile. \"Now,\" {hshe} said in a croaky voice, \"the very best medicine of all is a story. Would you tell me one?\""
            ],
            solve: [
                "So {Name} told {helper} a story. It was all about a brave little hero. The hero went on an adventure. {Name} did all the funny voices. By the end, {helper}'s nose wasn't so red, and {hshe} was smiling a big smile. \"I feel better already,\" {hshe} said. \"The first medicine is asking,\" said {Name}.",
                "So {Name} told {helper} a story. Then {Name} sang a gentle song. {Name} tucked the blanket in snugly. Soon {hshe} felt sleepy and cosy. When {hshe} woke up, {hshe} gave a big stretch. \"I feel so much better!\" {hshe} said. \"You were the best nurses ever.\" \"The first medicine is asking,\" said {Name}."
            ],
            solveTags: [
                [],
                ["singsong"]
            ],
            step: "a pair of cosy bed socks",
            steps: ["a pair of cosy bed socks"],
            setback: [
                "But oh dear, {helper}'s cold got worse. \"Achoo! Achoo! ACHOO!\" Three sneezes in a row, so big that the blanket flew right off the bed. {Name} tucked it back again, and gave {helper} a gentle pat.",
                "{Name} sang a little song, to help {helper} feel better. But {helper} just sniffed, and sneezed, and didn't smile at all. \"Hmm,\" thought {Name}. \"What else could help?\"",
                "Then the warm drink had gone quite cold, and {helper} didn't want it any more. So {Name} made a fresh one, warm and sweet, and blew on it, so it wasn't too hot."
            ],
            alone: {
                search: [
                    "{Name} plumped up the pillows, fetched a cosy blanket, and tucked {helper} in, nice and snug. Then {he} made a warm drink of honey and lemon. And {he} blew on it, so it wasn't too hot."
                ],
                solve: [
                    "So {Name} told {helper} a story. It was all about a brave little hero. The hero went on an adventure. {Name} did all the funny voices. By the end, {helper}'s nose wasn't so red, and {hshe} was smiling a big smile. \"I feel better already,\" {hshe} said. \"The first medicine is asking,\" said {Name}."
                ]
            },
            stay: true,
            papa: "{papa} felt {helper}'s forehead, puffing a bit, and nodded wisely. \"Doctor {papa}, at your service,\" {papaHe} said, with a little bow, and everybody giggled. {papa} was a hero, as always.",
            refrain: [
                "{Name} gave {helper} a gentle pat. \"Sniffle, sneeze, and a blow of the nose,\" {he} said. \"We'll look after you, from your head to your toes!\"",
                "\"Sniffle, sneeze, and a blow of the nose,\" said {Name}. \"We'll look after you, from your head to your toes!\"",
                "\"No more sniffles, and no more sneeze,\" laughed {helper}. \"I'm better from my head to my knees!\""
            ],
            hard: "The sneezes kept coming, and nothing seemed to help.",
            part: "Helping {helper} feel better?",
            waitFor: "{helper} to feel better",
            fly: "{Name} flew round and round, in slow, gentle circles. The giggling made {helper} forget all about feeling poorly. It lasted just for a little while.",
            solveStep: "So {Name} put the cosy bed socks on {helper}'s cold, shivery feet. Then {Name} told a story. It was all about a brave little hero. The hero went on an adventure. {Name} did all the funny voices. By the end, {helper}'s nose wasn't so red, and {hshe} was smiling a big smile. \"I feel better already,\" {hshe} said, snuggling down with warm, cosy toes. \"The first medicine is asking,\" said {Name}."
        },
        alien: {
            label: "Little Lost Alien",
            emoji: "👽",
            title: "{Name} and the Little Lost Alien",
            eveningTrip: true,   // V4.114 (mill): the premise fixes an evening trip, so the opening keeps the evening clock even on a vehicle journey - no "And today" bridge against a planned evening
            songFor: "getting Pling home",   // V4.113: the refrain's introduction names the undertaking, as the finished tellings do
            premise: "{Name} had a friend. It was {helper}. {HShe} had asked {NameAll} to come and visit {place} this evening. {HShe} had said {hshe} would be watching for {tThem}. {HShe} had promised to show {tThem} around. Then they would {alienWatch}. {alienSnackPlant}",   // V4.113 lessons-applied pass: the premise stands before the journey - a planned evening, the guide promised and watching, a tour promised, and the first star to watch for, so the starlight the ship needs is planted before Pling lands and the clock is honest everywhere
            premisePapa: "{papa} said {papaHe} would come along too. {PapaHe} would look after {Name} as it grew dark.",   // V4.113: the grown-up's real work, stated in the premise and shown on the path and at the spaceship - nobody is furniture, and the child still has the idea
            signTonightByPlace: { garden: "Old Shed", park: "Big Slide", forest: "Crunchy Leaves", river: "Old Willow Tree", beach: "Big Sandcastle", farm: "Hay Bales", zoo: "Elephant House", mountain: "Mountain Stream", desert: "Golden Sand Dune", jungle: "Twisty Vine", northpole: "Ice Cave", france: "Little Bakery", australia: "Golden Beach", kenya: "Watering Hole", japan: "Little Red Bridge", usa: "Big Yellow Taxi", dino: "Warm Springs", fairyland: "Chocolate Stream", giantland: "Giant's Welly Boot", witchland: "Crooked Chimney", pudding: "Custard River", moon: "Moon-Rock", space: "Comet Tail", planet: "Pink Pond" },   // alien corners: tonight's signpost arm names the middle tour stop, where the button is found - the choice pays off in the geography the tour already showed (Faraway Land derives its arm from its own middle spot)
            rideFlight: "\"Climb on my back,\" said {friend}. {Name} climbed on and held on tight. Pling climbed on too. She held her little spaceship tight. {helperName} came along beside them. {friend} carried them on slowly and carefully, so nobody wobbled. Then {friend} stopped, and they all slid down.",   // alien corners: the friend's ride carries the whole party - Pling, her spaceship and the guide are never vanished by a skill moment
            endingScenes: {   // alien corners: the chosen ending stands in things the story already has - Pling's song, the stars, the wish jar, the guide - never furniture brought in from nowhere (music, picnic food, party cake)
                party: "Then {party} had a little party under the stars. {helperName} held up the wish jar. It twinkled in the starlight. {clapParty} Soon they were yawning.",
                dance: "{helperName} hummed Pling's little song. {party} danced round and round, slow and sleepy. They danced until they were yawning.",
                gifts: "Before it was time to go, {oneName} looked round {inPlace}. {oneName} was looking for a present. {Name} found {giftGive} and gave it to {helperName}. {helperName} looked round too. {helperName} found {giftGet}. In return, {helperName} gave it to {Name}, so that {he} would always remember this night.",
                picnic: "Then {party} sat down under the stars for a picnic. {helperName} told stories, soft and slow. Far away, they watched for one last blink, blink.",
                fireworks: "Then shooting stars came whizzing silently across the sky. They sparkled red, gold and green, like the quietest fireworks ever. {party} sat together and said \"Ooooh\" and \"Aaaah\" at every one.",
                singsong: "Then {party} gathered round for a sing-song. {helperName} hummed Pling's little tune. {clapAlong} They swayed gently, softer and sleepier.",
                promise: "Before they set off back, \"Will we see you again?\" asked {oneName}. \"Of course,\" said {helperName}. \"Promise?\" \"I promise.\" And that was a proper promise."
            },
            papaTour: "{papa} led the way along the path. {Name} walked close behind {papaHim}.",   // V4.113: the premise's promise shown before the guide is met, in sequence
            seed: ["Nearby lived {helper}. {HShe} was watching for {tThem}, just as {hshe} had said {hshe} would. {HShe} was waiting to show {tThem} all the interesting places {inPlace}."],   // V4.113: the guide is met as the premise arranged - watching, with the tour as the stated purpose; no invitation before a problem exists, and no bare join
            seedAfterPapaTour: true,
            noHelperTag: true,
            noFeel: true,   // V4.113: no generic feelings beat at the puzzle - the worry names its feared thing instead (worryPapa below)
            noWander: true,   // V4.113: the guide's tour carries the wonder; a stock wander line would say the sights twice
            tourByPlace: {   // V4.113: the keeper's tour at every alien place, fitted to the place, wonder only, one picture per place (Laurence's ruling, 2026-12-11: keep complexity low until the adventures are finished); it ends at the star-watching, and the guide's wish jar is introduced here, before it is needed
                garden: "{helperName} showed {tThem} around the garden. First came the apple tree. Its branches spread wide overhead. Then came the old shed. Its door stood open. Last came the vegetable patch. Green rows marched away in lines. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                park: "{helperName} showed {tThem} around the park. First came the swings. They creaked gently in the breeze. Their chains rattled softly. Then came the big slide. It was tall and shiny. From the top, you could see over the whole park. Last came the bandstand. Its roof was painted red. Music played there on sunny days. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                forest: "{helperName} showed {tThem} around the forest. First came a mossy log. Tiny mushrooms grew along it. Then came a pile of crunchy leaves. They rustled underfoot. Last came the roots of a big oak tree. They curled like sleeping snakes. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                river: "{helperName} showed {tThem} around the river. First came the little wooden jetty. Little boats bobbed beside it. It creaked under their feet. Then came the old willow tree. Its leaves trailed in the river. Underneath, the light was green and cool. Last came the tall reeds. They whispered in the breeze. Dragonflies zipped between them. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                beach: "{helperName} showed {tThem} around the beach. First came a rock pool. Tiny fish darted in it. Then came the high cliffs. Gulls nested halfway up, calling down. Last came a cave in the cliffs. It was cool and dark inside. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                farm: "{helperName} showed {tThem} around the farm. First came the big red barn. Its doors stood wide open. Then came the hay bales. They smelled sweet and dry. Last came the muddy duck pond. Ducks paddled round and round. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                zoo: "{helperName} showed {tThem} around the zoo. First came the penguin pool. Penguins slid in, one by one. Then came the elephant house. An elephant flapped its great ears. Last came the monkey trees. Tails curled round the branches. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                mountain: "{helperName} showed {tThem} around the mountain. First came a mossy boulder. It was soft as a cushion. Then came a little mountain stream. It sparkled over the stones. Last came a patch of purple heather. Bees hummed over it. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                desert: "{helperName} showed {tThem} around the desert. First came a tall cactus. It wore a pink flower. Then came a golden sand dune. Its top curved like a wave. Last came a smooth red rock. It was warm from the sun. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                jungle: "{helperName} showed {tThem} around the jungle. First came a giant leaf. It was big as an umbrella. Then came a twisty vine. It curled round and round. Last came a big hollow log. Something rustled inside it. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                northpole: "{helperName} showed {tThem} around the North Pole. First came a big snowdrift. It sparkled in the light. Then came a sparkly ice cave. Its walls shone blue. Last came a frozen pond. It was smooth as glass. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                france: "{helperName} showed {tThem} around the little town. First came the Eiffel Tower. It stood tall over the roofs. Then came the little bakery. Warm rolls steamed inside. Last came the old carousel by the river. Its horses went round and round. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                australia: "{helperName} showed {tThem} around the bush. First came a big gum tree. Its bark peeled in ribbons. Then came the golden beach. Waves curled in, one by one. Last came the edge of the bush. Birds called from the leaves. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                kenya: "{helperName} showed {tThem} around the grassland. First came a big acacia tree. Its shade spread wide. Then came the watering hole. Animals drank at the edge. Last came the tall golden grass. It whispered in the wind. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                japan: "{helperName} showed {tThem} around the garden. First came the cherry blossom trees. Petals drifted down like snow. Then came the little red bridge. It curved over the water. Last came the koi pond. Orange fish glided underneath. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                usa: "{helperName} showed {tThem} around the town. First came the Statue of Liberty. She held her torch high. Then came a big yellow taxi. It beeped in the traffic. Last came a diner with shiny red seats. Milkshakes stood tall and pink. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                faraway: "{helperName} showed {tThem} around {place}. First came {spot1}. {tourWonder1} Then came {spot2}. {tourWonder2} Last came {spot3}. {tourWonder3} {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                dino: "{helperName} showed {tThem} around the valley. First came the giant ferns. They waved over their heads. Then came the warm springs. Bubbles rose, one by one. Last came a big nest of speckled eggs. It was warm and still. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                fairyland: "{helperName} showed {tThem} around Fairy Land. First came a ring of toadstools. Tiny lights danced there. Then came a little chocolate stream. It smelled sweet and warm. Last came a bush covered in sweets. They glittered in the light. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                giantland: "{helperName} showed {tThem} around Giant Land. First came a daisy as tall as a tree. Its petals shone white. Then came a giant's welly boot. It stood taller than a house. Last came a pebble as big as a house. It was smooth and round. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                witchland: "{helperName} showed {tThem} around Witch Land. First came a bubbling cauldron. Purple bubbles popped on top. Then came a crooked chimney. It leaned a little sideways. Last came a pumpkin patch. Pumpkins glowed orange in rows. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                pudding: "{helperName} showed {tThem} around Pudding Land. First came a wobbly jelly hill. It trembled when they laughed. Then came the warm custard river. Custard rippled, warm and golden. Last came a heap of fluffy marshmallows. They were soft as pillows. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                moon: "{helperName} showed {tThem} around the Moon. First came a silver crater. Its edge shone pale. Then came a sparkly moon-rock. It glittered in the dust. Last came a little dusty hill. Footprints marked the way up. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                space: "{helperName} showed {tThem} around the tiny planet. First came a ring of shining space dust. It sparkled all around. Then came a twinkly comet tail. It streamed past slowly. Last came a bumpy purple space rock. It was smooth to touch. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\"",
                planet: "{helperName} showed {tThem} around Planet Wobble. First came the giant purple jelly-tree. It wobbled in the breeze. Then came the bubbling pink pond. Bubbles popped, one by one. Last came a crater full of glowing pebbles. They shone like little lamps. {helperName} carried a little glass jar. \"For wishes,\" {hshe} said. \"You never know.\""
            },
            leadBack: {   // V4.113: the guide leads the party back to the way out, and the goodbye is said there in person; never signs left behind, never a wave at the spot
                garden: { secret: "back along the garden path to the leaf door", other: "back along the garden path to the back door" },
                park: { secret: "back along the park path to the big iron gates", other: "back along the park path to the park gate" },
                forest: { secret: "back along the forest path to the little round door", other: "back along the forest path to the edge of the forest" },
                river: { secret: "back along the towpath to the little wooden jetty", other: "back along the towpath to the little wooden jetty" },
                beach: { secret: "back along the sandy path to the clam-shell door", other: "back along the sandy path to the cliff path" },
                farm: { secret: "back along the farm lane to the farm gate", other: "back along the farm lane to the farm gate" },
                zoo: { secret: "back along the zoo path to the big wooden gate", other: "back along the zoo path to the zoo gate" },
                mountain: { secret: "back along the mountain path to the way out", other: "back along the mountain path to the way out" },
                desert: { secret: "back along the desert track to the way out", other: "back along the desert track to the way out" },
                jungle: { secret: "back along the jungle path to the way out", other: "back along the jungle path to the way out" },
                northpole: { secret: "back along the snowy path to the way out", other: "back along the snowy path to the way out" },
                france: { secret: "back along the little lane to the way out", other: "back along the little lane to the way out" },
                australia: { secret: "back along the dusty track to the way out", other: "back along the dusty track to the way out" },
                kenya: { secret: "back along the grassland path to the way out", other: "back along the grassland path to the way out" },
                japan: { secret: "back along the garden path to the way out", other: "back along the garden path to the way out" },
                usa: { secret: "back along the pavement to the way out", other: "back along the pavement to the way out" },
                faraway: { secret: "back along the sparkly path to the way out", other: "back along the sparkly path to the way out" },
                dino: { secret: "back along the valley path to the way out", other: "back along the valley path to the way out" },
                fairyland: { secret: "back along the fairy path to the big, heavy door", other: "back along the fairy path to the edge of Fairyland" },
                giantland: { secret: "back along the giant path to the way out", other: "back along the giant path to the way out" },
                witchland: { secret: "back along the crooked path to the creaky iron gate", other: "back along the crooked path to the edge of Witch Land" },
                pudding: { secret: "back along the pudding path to the chocolate door", other: "back along the pudding path to the edge of Pudding Land" },
                moon: { secret: "back across the dusty path to the round silver door", other: "back across the dusty path to the silver rocket" },
                space: { secret: "back along the path of space dust to the silver door", other: "back along the path of space dust to the silver rocket" },
                planet: { secret: "back along the wobbly path to the round silver door", other: "back along the wobbly path to the edge of Planet Wobble" }
            },
            worryPapa: "\"What if we can't get Pling home?\" whispered {oneName}. {papa} put a kind hand on {oneNameHis} shoulder. \"Then we shall stay with her,\" {papaHe} said. \"And we shall watch for her mummy's light.\"",   // V4.114 (Laurence's reader note): "keep mending together" did not make sense - nobody is mending yet, and the reassurance must answer the feared thing in kind: if Pling cannot get home, they stay with her, and watch for her mummy's light
            worryHelper: "\"What if we can't get Pling home?\" whispered {oneName}. {helperName} nodded slowly. \"Then we shall stay with her,\" {hshe} said. \"And we shall watch for her mummy's light.\"",   // V4.114: the same reassurance in the guide's mouth where no grown-up came along
            signBridge: "But where was the big red button? It had popped off somewhere. They would have to look for it. {alienCarry} Pling trotted along beside {Name}. So off they went to look for the button.",   // V4.114 (Laurence's reader note): the disconnect between the inspection and the signpost - a stationary beat may not hand straight to a junction; the search is introduced with its purpose, the ship is carried by whoever held her steady, and Pling is seen setting off with the party, so the signpost is met on a walk the listener has been told about
            refrain2Intro: "{Name} sang the little song to cheer Pling up.",   // V4.114 (Laurence's reader note): the second appearance is introduced - after the worry, the song may not simply arrive; the refrain keeps its own "again" tag (an identical paragraph would be deduped away, and the first appearance with it)
            endingsPool: [   // V4.114 (Laurence's shaping): the alien homecoming close - finally home, tired, teeth brushed, jumped into bed; the telling carries its own close pools so the routine is said once, never doubled against the generic pool's home and teeth
                "Finally, {tThey} got home. {Name} {a_heroNamedWas} tired. {He} brushed {his} teeth and jumped into {bedShort}. {friendBed} {Name} thought about Pling, blinking home through the dark. {His} eyes grew heavy... and heavier... and soon {Name} was fast asleep, dreaming happy dreams. Goodnight, {NameAll}.",
                "Finally, {tThey} got home. {Name} {a_heroNamedWas} tired. {He} brushed {his} teeth and jumped into {bedShort}. {friendBed} Outside, the first star twinkled. {Name} closed {his} eyes and drifted off to sleep. Sweet dreams, {NameAll}."
            ],
            goodnightPool: [
                "Finally, {tThey} got home. {Name} {a_heroNamedWas} tired. {He} brushed {his} teeth and jumped into {bedShort}. {friendBed} {Name} snuggled down and closed {his} eyes. Goodnight, {NameAll}. Sweet dreams.",
                "Finally, {tThey} got home. {Name} {a_heroNamedWas} tired. {He} brushed {his} teeth and jumped into {bedShort}. {friendBed} {Name} gave a big yawn. And soon {he} was fast asleep. Night night, {NameAll}."
            ],
            endingsPoolHome: [   // alien corners: in the garden they are already home - the close keeps Laurence's tired, teeth, bed shaping without a second arrival
                "{Name} {a_heroNamedWas} tired. {He} brushed {his} teeth and jumped into {bedShort}. {friendBed} {Name} thought about Pling, blinking home through the dark. {His} eyes grew heavy... and heavier... and soon {Name} was fast asleep, dreaming happy dreams. Goodnight, {NameAll}.",
                "{Name} {a_heroNamedWas} tired. {He} brushed {his} teeth and jumped into {bedShort}. {friendBed} Outside, the first star twinkled. {Name} closed {his} eyes and drifted off to sleep. Sweet dreams, {NameAll}."
            ],
            goodnightPoolHome: [
                "{Name} {a_heroNamedWas} tired. {He} brushed {his} teeth and jumped into {bedShort}. {friendBed} {Name} snuggled down and closed {his} eyes. Goodnight, {NameAll}. Sweet dreams.",
                "{Name} {a_heroNamedWas} tired. {He} brushed {his} teeth and jumped into {bedShort}. {friendBed} {Name} gave a big yawn. And soon {he} was fast asleep. Night night, {NameAll}."
            ],
            start: [
                "Then they stopped to {alienWatch}. Bump! Something small and round landed by {spot3}. It landed with a puff of glittery smoke. A little door opened. Out climbed a tiny green alien. \"Hello,\" said the alien, in a squeaky toy voice. \"My name is Pling.\" She had three eyes. She had two wiggly antennae. \"My spaceship has broken,\" said Pling. \"I don't know how to get home. And my mummy will be waiting for me.\""
            ],   // V4.113: one proven start - the landing, staged in short sentences that hurry at the discovery; the found-sitting start, which arrived nowhere, is killed
            search: [
                "So {tThey} looked all round the little spaceship. One wing was bent. The big red button had popped right off. {alienHold} Pling's antennae wiggled to the song. They wiggled this way and that. Pling held them still with both hands. One eye watched the left one. One eye watched the right one. The third eye watched {Name}.",
                "All the while, they had been looking for the big red button. They looked high and low for it. At last, there it was. The big red button shone by {spot2}. {alienPick} {alienPickVerb} carefully. But one thing was still missing. \"My ship runs on starlight,\" said Pling sadly. \"There is hardly a blink left in it.\" Pling's antennae turned to the sky. They turned to the {alienStar}."
            ],   // V4.114 (Laurence's reader note): the button search opens with its reminder - the button is lost too, said again after the snack, the worry and the song have carried the listener away from it. V4.113: the laugh is Pling's antennae - they dance to the song, and her three eyes each watch something different; the trait does story work too, turning to the star the ship is asking for
            helper: [
                "{helperName} looked up too. \"Look at Pling's antennae,\" {hshe} said. \"They keep turning to that star. The star keeps blinking. And Pling's ship blinks back at it. Faint as you like, the ship is trying to answer the star.\" Pling's antennae wiggled faster and faster."
            ],   // V4.114 (Laurence's reader note): the datum names who is trying to answer and what the question was - the star keeps blinking, Pling's ship blinks back, the ship is trying to answer the star; no floating "it" answering an unasked question. V4.113: the guide brings data, not a sudden arrival with a jar and not a confirmation; the jar was introduced on the tour, and the child works out what to do with it
            solve: [
                ["{oneName2} watched Pling's antennae turn again. \"She is asking the star for light,\" {oneName2he} whispered. {oneName} looked at the little jar. \"The wish jar!\" said {oneName}. \"Hold it up. Catch the sparkle!\" \"Catch starlight in a wish jar!\" said {helperName}. \"All these years I have made wishes. I never once thought of catching one.\" {helperName} held the jar up high. The star dropped one sparkle in. It shone like a tiny lamp.",
                 "{alienPour} {alienPourVerb} the sparkle into the spaceship. Blink, blink, blink went the lights! {alienMend} {alienMendVerb} the wing back gently. {alienPress} {alienPressVerb} the red button in. Click! Pling's antennae wiggled with joy. They wiggled so fast they tied in a bow. \"Thank you!\" said Pling. {alienUntie} {alienUntieVerb} the bow very gently. \"Goodbye, Pling,\" said {oneName}. \"Goodbye,\" said Pling, and she waved. Then Pling climbed in. Whoosh! The little spaceship zoomed away. It left a trail of twinkles behind it. Far away came one last blink, blink. Then a bigger light blinked back. It was Pling's mummy, awake and watching. \"Blink, blink,\" said {oneName}. \"Home safe.\""]
            ],   // V4.113: one proven solve in two paragraphs - observation, datum, child's idea; the wish jar pays off, the antennae's dance pays off in the bow, and the keeper line is the child's
            step: "a bright star, twinkling just above {spot3}",
            steps: [
                "a bright star, twinkling just above {spot3}",
                "a tiny sparkle of starlight, shining in the sky"
            ],
            powerStep: "the little spaceship's light, blinking on and off",
            setback: [
                "Then Pling's tummy rumbled, very loudly. \"Oh dear,\" said Pling. \"I am so hungry. My dinner is all the way at home.\" {oneName} dug deep into {oneNameHis} pocket. There was the little snack inside, saved just in case. Pling nibbled it gratefully. The rumbling stopped. Pling's antennae wiggled happily."
            ],
            stay: true,
            strong: "{Name} pushed the bent wing with {his} super strength. {He} pushed gently, gently. The wing moved, just a tiny bit. \"It's loosening!\" said Pling. All three of her eyes shone. \"But it isn't straight yet.\"",
            refrain: [
                "\"Beep, boop, zoom, zoom,\" sang {NameAll}. \"We'll get you home, and soon, soon, soon!\"",
                "\"Beep, boop, zoom, zoom,\" sang {NameAll} again. \"We'll get you home, and soon, soon, soon!\"",
                "\"Beep, boop, blink, blink,\" sang {NameAll} very softly. \"Home safe, home safe, quick as a wink!\""
            ],   // V4.114 (Laurence's reader note): the third appearance rhymes - blink and wink; the second is introduced in its own sentence and keeps its "again" tag. V4.113: sung, not said, at every appearance; the third is meant to be different
            hard: "The wing was bent, the button was missing, and Pling was getting very sad.",
            part: "Helping Pling get home?",
            waitFor: "the spaceship to be mended",
            fly: "{Name} flew all the way round the little spaceship. {He} looked at it from every side. \"The wing is the only bend,\" {he} called down. \"And I can see just where the button goes!\"",
            // V4.67: BX - Witch Land is stormy until its own settle paragraph stops the rain, so at Witch Land the star is seen through a gap in the clouds, in the helper pieces, the solve and the step
            "at": {"witchland": {
                "helper": [
                    "{helperName} looked up too. \"Look at Pling's antennae,\" {hshe} said. \"They keep turning to the clouds. The clouds have opened, just a crack. A star is shining through it. The star keeps blinking. And Pling's ship blinks back at it. Faint as you like, the ship is trying to answer the star.\" Pling's antennae wiggled faster and faster."
                ],
                "solve": [
                    ["{oneName2} watched Pling's antennae turn again. \"She is asking the star for light,\" {oneName2he} whispered. {oneName} looked at the little jar. \"The wish jar!\" said {oneName}. \"Hold it up. Catch the sparkle!\" \"Catch starlight in a wish jar!\" said {helperName}. \"All these years I have made wishes. I never once thought of catching one.\" {helperName} held the jar up high. Through the gap in the clouds, the star dropped one sparkle in. It shone like a tiny lamp.",
                     "{alienPour} {alienPourVerb} the sparkle into the spaceship. Blink, blink, blink went the lights! {alienMend} {alienMendVerb} the wing back gently. {alienPress} {alienPressVerb} the red button in. Click! Pling's antennae wiggled with joy. They wiggled so fast they tied in a bow. \"Thank you!\" said Pling. {alienUntie} {alienUntieVerb} the bow very gently. \"Goodbye, Pling,\" said {oneName}. \"Goodbye,\" said Pling, and she waved. Then Pling climbed in. Whoosh! The little spaceship zoomed away. It left a trail of twinkles behind it. Far away came one last blink, blink. Then a bigger light blinked back. It was Pling's mummy, awake and watching. \"Blink, blink,\" said {oneName}. \"Home safe.\""]
                ],
                "step": "a bright star, twinkling through a gap in the clouds",
                "steps": [
                    "a bright star, twinkling through a gap in the clouds",
                    "a tiny sparkle of starlight, shining through the clouds"
                ]
            }}
        },
        jungleriver: {   // V4.183: Laurence's jungle sacrifice story (2026-12-16), placed in the engine so the characters can be changed. A special story: it needs two children, a second grown-up who is lost, and a witch-kind grown-up who saves the day and explains nothing. The engine builds it only when that cast is chosen (specialCast183); it is never picked for you and never forced on the wrong cast. {W} is the witch, {L} is the grown-up who is lost.
            label: "The River in the Jungle",
            emoji: "🌴",
            title: "{A}, {B} and the River in the Jungle",   // V4.185: the jungle mill - the original title, fitted to the children
            special183: true,
            part: "Holding the bridge?",
            paras183: [
                "Once upon a time there were {twoKids} called {A} and {B}. They lived in a small house in a picturesque town that was close to the sea. But this story happened far away from home.",
                "{L} had taken them to see a jungle waterfall. {W} had come too. {Wrelation} {WHe} had promised to help look after them. {WHe} wore a {Wdress} and strong boots. Some people thought {Whe} might be a witch. {W} would not say, but magic seemed to follow {Whim}.",
                "The jungle was hot and green and noisy. Monkeys shouted in the trees. Bright birds flashed between the leaves. The path smelled of rain and warm earth.",
                "{L} carried the map. {A} carried the water bottle. {B} carried a notebook for drawing anything interesting. {W} carried sandwiches, because explorers get hungry.",
                "They crossed a rope bridge over a deep gorge. Far below them, a river rushed between the rocks. The bridge swayed as they walked. \"Hold tight,\" said {L}. \"Look up. One step at a time.\"",
                "{A} and {B} said it with {Lhim}. \"Hold tight. Look up. One step at a time.\" Soon they were safely across. Then they followed the path towards the waterfall.",
                "The waterfall was taller than a house. White water crashed into a pool below. Spray drifted through the trees and cooled their faces. {B} drew it in {Bhis} notebook. {A} stood with {Ahis} arms wide and laughed. Then they sat on a warm rock and ate {W}'s sandwiches.",
                "Then {L} looked at the river. It had turned brown. Broken branches were racing past in the water. Rain must have fallen far away in the hills. \"We need to go back now,\" said {L}. \"The river is rising.\"",
                "They hurried along the path. The monkeys had stopped shouting. The birds had gone quiet. From the gorge came a deep, growing roar.",
                "When they reached the bridge, they stopped. A fallen branch had smashed three planks near the far end. The ropes were still holding, but the bridge twisted in the wind. Below it, the river had become a torrent.",
                "{L} tested the first plank with {Lhis} boot. It creaked, but it held. \"{W} first,\" {Lhe} said. \"Then {A}. Then {B}. I will come last.\"",
                "{W} crossed slowly, holding both ropes. The bridge dipped under {Whis} boots. At the broken planks, {Whe} stepped carefully from one side to the other. At last {Whe} reached the far bank and turned round.",
                "{A} crossed next. {AHe} did not look down. \"Hold tight,\" {Ahe} whispered. \"Look up. One step at a time.\" {W} caught {Ahis} hand and pulled {Ahim} safely onto the bank.",
                "{B} was halfway across when there was a sharp crack. One of the side ropes snapped. The bridge twisted sideways, and {B} clung to the planks. \"{L}!\" {Bhe} cried.",
                "{L} ran onto the bridge. {LHe} caught the two ends of the snapped rope and pulled them together. {LHe} braced {Lhis} boots against the planks and held the bridge steady. \"Crawl past me, {B},\" {Lhe} called. \"Hold tight. Look up. One step at a time.\"",
                "{B} crawled past {L} on {Bhis} hands and knees. {BHe} crossed the broken planks one by one. {W} reached out and caught {Bhim}. {A} held {W} round the waist so {Whe} would not slip. Together, they pulled {B} onto the bank.",
                "Now {L} was alone in the middle of the bridge. {LHe} held the snapped rope together with both hands. {LHis} arms were already shaking. If {Lhe} let go, the bridge would twist and fall.",
                "\"I cannot let go,\" {Lhe} called. Below {Lhim}, the brown water smashed against the rocks. A whole tree rushed past, turning over and over.",
                "{W} looked along the bank for another rope. There was none. {A} looked for a long branch. Every branch was too short. {B} shouted for help, but nobody answered. There was only the roar of the river.",
                "Then they heard a deeper sound from upstream. A wall of water was coming round the bend. It carried branches, leaves and white foam. It was moving faster than anyone could run.",
                "{L} saw it too. {LHe} looked at {A}. {LHe} looked at {B}. Then {Lhe} smiled at them, even though {Lhis} hands were shaking. \"{W},\" {Lhe} called, \"take them up the path. Do not stop. Do not come back.\"",
                "\"{L}!\" screamed {A}. {B} tried to run towards the bridge. {W} caught {bothOnes} and held them tightly. They clung to {Whis} {WdressPlain}. {WHis} face was white. {WHe} was looking only at {L}.",
                "{L} was still holding the snapped rope together. {LHe} was still smiling for them. The wall of water rushed into the gorge. {W} raised one hand. {WHe} clicked {Whis} fingers.",
                "POP!",
                "{L} was gone.",
                "The water smashed into the bridge. Ropes snapped. Planks flew into the air. The whole bridge tore away and vanished into the torrent. In a few seconds, there was nothing left of it at all.",
                "{A} and {B} screamed {L}'s name. They screamed it again and again. The river roared back at them. {W} held them while they cried. {WHe} did not let go.",
                "\"Where is {Lhe}?\" sobbed {B}. \"Where did {L} go?\" {W} looked at the empty gorge. Tears were running down {Whis} face. {WHe} said nothing at all.",
                "At last, {W} led them up the path. Their legs shook. Their clothes were wet with spray. Every few steps, {A} looked back. There was nobody behind them.",
                "They reached the camp as the light was fading. {W} made hot drinks. {WHe} wrapped {bothOnes} in blankets. {WHe} sat between them while they cried themselves quiet.",
                "{L}'s cup stood beside the fire. Nobody touched it. {LHis} sleeping mat lay empty beside theirs. {B} held {Bhis} notebook against {Bhis} chest. \"{LHe} held the bridge for us,\" {Bhe} whispered.",
                "\"Yes,\" said {W}. \"{LHe} did.\"",
                "That night, {theOnes} slept in the tent with {W} between them. Whenever one of them woke crying, {W} was already awake. {WHe} held their hands until they slept again.",
                "In the morning, the rain had stopped. Sunlight shone through the wet leaves. Birds were calling again. The river below the gorge was still high, but it was no longer roaring.",
                "{W} packed the camp. {WHe} packed the tent. {WHe} packed the blankets. {WHe} packed the water bottle and {B}'s notebook. Then {Whe} picked up {L}'s shirt.",
                "{WHe} folded it very carefully. {WHe} smoothed out every crease. Then {Whe} put it in the bag with their own clothes. {A} watched {Whim}. \"Why are you packing {L}'s shirt?\" {Ahe} asked.",
                "{W} looked at the shirt for a long time. \"Because it is {Lhis},\" {Whe} said.",
                "Many days later, they were home again. The house was quiet. {L}'s chair stood empty by the table. {W} made tea. {WHe} made toast. {WHe} stayed with {A} and {B}, just as {Whe} had promised.",
                "That evening, {B} opened {Bhis} notebook. There was {Bhis} drawing of the waterfall. Underneath it, {Bhe} wrote {L}'s words in big letters. HOLD TIGHT. LOOK UP. ONE STEP AT A TIME.",
                "{A} read them aloud. Then {B} read them too. Their voices shook at first. Then they grew stronger. {W} listened with {Whis} eyes closed.",
                "Later, {W} put them to bed. {A} cuddled Mr Buttons. {W} tucked the covers round {bothOnes} and sat beside them. \"Tell us about {L},\" said {A}.",
                "So {W} told them about {L} carrying the map. {WHe} told them about {L} testing the bridge. {WHe} told them about {L} smiling, even when {Lhis} hands were shaking. Then {Whe} told them {Lhis} worst joke.",
                "{A} laughed before {Ahe} could stop {Ahimself}. {B} laughed too. Then they both cried a little. {W} held one hand from {eachOne} and waited until they were calm.",
                "\"Where did {L} go?\" mumbled {B}. {BHis} eyes were closing. {A} was already nearly asleep. {W} put {Whis} finger to {Whis} lips. {WHe} did not answer.",
                "Outside the window, the first star appeared. Inside the room, all was quiet. {A} and {B} slept safely in their beds, with {W} watching over them.",
                "Goodnight, {A}. Goodnight, {B}."
            ]
        },
        firstlesson: {   // V4.183: Laurence's future lesson (2026-12-16), the jungle story's pair, twenty-five years on. Same special cast. Here the Easy is explained, in the lesson, by the witch herself - the childhood stories still never explain it.
            label: "The First Lesson (two children)",   // V4.186: each cast shape has its own retelling
            emoji: "🪄",
            title: "{A}, {B} and the First Lesson",   // V4.184: the mill - the original title, fitted to the children
            special183: true,
            part: "The first lesson?",
            paras183: [
                "Once upon a time there were {youngOnes} called {A} and {B}. Twenty-five years had passed since they were {littleOnes}. They had jobs and homes of their own. But some things had not changed at all.",
                "{W} had not changed. {Wstock} {A} and {B} had worked that out years ago.",
                "One wet Thursday evening, {W} asked them to meet {Whim} in an empty classroom. Rain tapped on the windows. {Wjacket}On the teacher's table lay a wand. Beside it lay a pencil and an apple.",
                "\"You know I am special,\" said {W}. \"You have known for a long time.\" {WHe} looked at {A}. Then {Whe} looked at {B}. \"What you do not know is that you are too.\"",
                "Nobody spoke. Outside, the rain tapped harder. \"It is time,\" said {W}, \"for you to start learning basic witch skills.\" {WHe} picked up the wand. \"Lesson one. Lost things.\"",
                "{W} pointed the wand at the table. POP! Mr Buttons appeared. He sat on the table, just as he always had. One button eye looked up at them.",
                "\"Mr Buttons!\" yelled {A}. \"I lost you years ago!\" {AHe} picked him up very carefully. His fur was worn in exactly the right places. {B} put one hand over {Bhis} mouth.",
                "{W} pointed the wand again. POP! POP! POP! Three more loved, lost toys appeared on the table. There was a clockwork mouse with one bent ear. There was a wooden boat with a red sail. There was a rag doll in a yellow dress.",
                "\"My mouse,\" said {B}. \"You vanished under the sofa.\" \"My boat,\" said {A}. \"We searched the whole beach.\" {B} picked up the rag doll. \"And you,\" {Bhe} said. \"I cried for you.\"",
                "\"Lost things are not always lost,\" said {W}. \"Some of them are travelling into the future. That is why your keys turn up on the table. You searched there twice. Then they arrive.\"",
                "\"We call things like that Easys,\" said {W}. \"Easy come, easy go. They come easily, and they go easily. An Easy does not need a wand to disappear. It does not need a wand to come back either. Easys do what they want.\"",
                "\"Then how did you bring them here?\" asked {A}. {W} smiled. \"I asked very politely. And I pointed in the right direction.\" {WHe} held out the wand. \"Your turn.\"",
                "{A} took the wand first. {AHe} pointed it at the pencil on the table. POP! The pencil vanished. {AHe} counted one, two under {Ahis} breath. POP! The pencil was back, rolling towards {B}.",
                "\"Two seconds,\" said {W}. \"Very good. Now {B}.\" {B} pointed the wand at the apple. POP! The apple vanished. This time, {bothOnes} counted. POP! The apple came back with a leaf on top.",
                "\"It did not have a leaf before,\" said {B}. \"Easys do what they want,\" said {W}. \"Even when a witch is helping.\" {A} laughed. Then {Ahe} stopped laughing.",
                "{AHe} was looking at Mr Buttons. \"All those years,\" {Ahe} said. \"Where was he?\" \"Travelling,\" said {W}. \"He was never gone for good. He was only on his way here.\"",
                "The rain had stopped. The classroom was very quiet. {W} took back the wand. \"I have one more thing to show you,\" {Whe} said.",
                "{WHe} pointed the wand at the empty space beside the table. As the wand went POP, {W} clicked {Whis} fingers. {Lappeared}. {LHe} stood blinking in the classroom light.",
                "{A} made a small sound. {B} grabbed {siblingHand}. {A} started to cry. \"{L}?\" {Ahe} said. \"{L}, we thought you had died. You disappeared that day in the jungle.\"",
                "{L} looked at {A}. {LHe} looked at {B}. Slowly, {Lhe} began to recognise them. \"{cryOut}\" {Lhe} said. \"You are all grown up!\" Then {L} started to cry too.",
                "{A} and {B} ran to {Lhim}. {LHe} hugged them both at once. Mr Buttons was squashed between them. Nobody minded. For a long time, nobody said anything at all.",
                "At last, {L} turned to {W}. {LHis} voice was shaky. \"{W},\" {Lhe} said. \"What happened?\" {W} put {Whis} finger to {Whis} lips. \"Perhaps it was a witch,\" {Whe} whispered.",
                "Goodnight, {A}. Goodnight, {B}. Goodnight, {L}."
            ]
        },
        firstlessonone: {   // V4.186: the First Lesson retold for one child (Laurence, 2026-12-17), guided by the two-child original and put through the new mill. It is its own excellent story, never the two-child story with a child missing: one chair facing the table, every lost toy the one child's own, both tries hers, and her question - "Can people be Easys too?" - unanswered before the return.
            label: "The First Lesson (one child)",
            emoji: "🪄",
            title: "{A} and the First Lesson",
            special183: true,
            part: "The first lesson?",
            paras183: [
                "Once upon a time there was a {youngOne} called {A}. Twenty-five years had passed since {Ahe} was a {littleOne}. {AHe} had a job and a home of {Ahis} own. But some things had not changed at all.",
                "{W} had not changed. {Wstock} {A} had worked that out years ago.",
                "One wet Thursday evening, {W} asked {Ahim} to meet {Whim} in an empty classroom. Rain tapped on the windows. {Wjacket}On the teacher's table lay a wand. Beside it lay a pencil and an apple. One chair stood facing the table.",
                "{A} sat down facing {Whim}. \"You know I am special,\" said {W}. \"You have known for a long time.\" {WHe} looked at {A}. \"What you do not know is that you are too.\"",
                "Nobody spoke. Outside, the rain tapped harder. \"It is time,\" said {W}, \"for you to start learning basic witch skills.\" {WHe} picked up the wand. \"Lesson one. Lost things.\"",
                "{W} pointed the wand at the table. POP! Mr Buttons appeared. He sat on the table, just as he always had. One button eye looked up at {Ahim}.",
                "\"Mr Buttons!\" yelled {A}. \"I lost you years ago!\" {AHe} picked him up very carefully. His fur was worn in exactly the right places. Then {Ahe} put one hand over {Ahis} mouth.",
                "{W} pointed the wand again. POP! POP! POP! Three more loved, lost toys appeared on the table. There was a clockwork mouse with one bent ear. There was a wooden boat with a red sail. There was a rag doll in a yellow dress.",
                "\"My mouse,\" said {A}. \"You vanished under the sofa.\" {AHe} touched the wooden boat. \"I searched the whole beach for you.\" {AHe} picked up the rag doll. \"And you,\" {Ahe} said. \"I cried for you.\"",
                "\"Lost things are not always lost,\" said {W}. \"Some of them are travelling into the future. That is why your keys turn up on the table. You searched there twice. Then they arrive.\"",
                "\"We call things like that Easys,\" said {W}. \"Easy come, easy go. They come easily, and they go easily. An Easy does not need a wand to disappear. It does not need a wand to come back either. Easys do what they want.\"",
                "\"Then how did you bring them here?\" asked {A}. {W} smiled. \"I asked very politely. And I pointed in the right direction.\" {WHe} held out the wand. \"Your turn.\"",
                "{A} took the wand. {AHe} pointed it at the pencil on the table. POP! The pencil vanished. {AHe} counted one, two under {Ahis} breath. POP! The pencil was back, rolling towards {W}.",
                "\"Two seconds,\" said {W}. \"Very good. Now try the apple.\" {A} pointed the wand at the apple. POP! The apple vanished. This time, {W} counted with {Ahim}. POP! The apple came back with a leaf on top.",
                "\"It did not have a leaf before,\" said {A}. \"Easys do what they want,\" said {W}. \"Even when a witch is helping.\" {A} laughed. Then {Ahe} stopped laughing.",
                "{AHe} was looking at Mr Buttons. \"All those years,\" {Ahe} said. \"Where was he?\" \"Travelling,\" said {W}. \"He was never gone for good. He was only on his way here.\"",
                "The rain had stopped. The classroom was very quiet. {W} took back the wand. \"Can people be Easys too?\" asked {A}. {W} did not answer. \"I have one more thing to show you,\" {Whe} said.",
                "{WHe} pointed the wand at the empty space beside the table. As the wand went POP, {W} clicked {Whis} fingers. {Lappeared}. {LHe} stood blinking in the classroom light.",
                "{A} made a small sound. {AHe} held Mr Buttons tightly. {AHe} started to cry. \"{L}?\" {Ahe} said. \"{L}, I thought you had died. You disappeared that day in the jungle.\"",
                "{L} looked at {A}. Slowly, {Lhe} began to recognise {Ahim}. \"{A}!\" {Lhe} said. \"You are all grown up!\" Then {L} started to cry too.",
                "{A} ran to {Lhim}. {LHe} hugged {Ahim}. Mr Buttons was squashed between them. Nobody minded. For a long time, nobody said anything at all.",
                "At last, {L} turned to {W}. {LHis} voice was shaky. \"{W},\" {Lhe} said. \"What happened?\" {W} put {Whis} finger to {Whis} lips. \"Perhaps it was a witch,\" {Whe} whispered.",
                "Goodnight, {A}. Goodnight, {L}."
            ]
        },
        teddy2c2a: {   // V4.187: Lost Teddy through the new mill, 2 child(ren) and 2 grown-up(s) - a retelling of the beach telling. Its own excellent story, built only with this cast shape (teddyCast187).
            label: "Lost Teddy (2 children, 2 grown-ups)",
            emoji: "🧸",
            title: "{A}, {B} and the Lost Teddy",
            special187: true,
            part: "Finding Mr Buttons?",
            paras187: [
                "Once upon a time there were {twoKids} called {A} and {B}. They lived in a small house in a picturesque town that was close to the sea. They liked to explore. They had had lots of adventures.",
                "{M} and {P} were the grown-ups who lived with {A} and {B}. They came along on all their adventures. They were always there to look after them. {M} always wore a {Mdress}. Some people thought that {Mhe} might be a {MkindLow}. {M} would not say, but magic seemed to follow {Mhim}.",
                "{P} always wore a {Pdress}. Some people thought that {Phe} might be a {PkindLow}. {P} would not say either. {A} and {B} slept in the back bedroom in bunk beds. They were tidy children and looked after their things. They did not like anyone moving their toys and books.",
                "{M} had promised to show them around the beach today. While they were getting ready, {A} decided to take Mr Buttons. He was {A}'s soft old teddy. He had only one button eye.",
                "{M} had noticed that {B} had been a bit quiet in the last few days. As they were leaving, {Bhe} stopped at the gate. \"{M},\" {Bhe} said. \"I wish I had a best friend.\" {M} smiled. \"You do lots of stuff,\" {Mhe} said. \"Swimming club. Cubs. Holidays. Going to the park. You meet people doing things you like. One day, you will find a best friend.\" {B} thought about that. \"One day,\" {Bhe} said.",
                "At the town harbour, tied to the harbour wall, floated {M}'s motor boat. They were going to use it to go to the beach. It was an unusual way to travel, but it was fun. Life jackets went on, one for {A}, {B}, {M} and {P}. Nobody would climb aboard without one. Then they jumped into the boat, and {P} started the engine.",
                "It was quite noisy in the boat. The engine went phut, phut, phut, and the sea crashed against the side as the boat cut through the waves. Seagulls called overhead. Once, a dolphin leapt out of the water beside them. It made a big splash as it went back in. The water splattered over the boat and soaked Mr Buttons. The beach grew nearer. After a little while, the boat bumped against the sand. {P} jumped into the water and pulled the boat up onto the sand. Then the children stepped onto the beach.",
                "Mr Buttons had been soaked by the dolphin's splash. So they decided to leave him in the boat to dry out. They would come back for him after the tour.",
                "{M} showed them around the beach. First came the rock pools. Huge rocks held the pools, colourful with green seaweed, grey brown limpets and red anemones. {A} and {B} looked carefully to see if there were any tiny fish. In one pool sat Clem the crab. He walked sideways across the pool, with his claws up. Then came the high cliffs, where gulls nested halfway up. Last came a cave in the cliffs. It was cool and dark inside. They wondered if pirates had ever hidden treasure in the cave.",
                "After the tour, they went back to the boat. To their horror, Mr Buttons was gone. In his place was a shiny pebble. It lay there like a little thank-you. A row of small, childlike footprints went away from the boat. \"Somebody has taken Mr Buttons,\" said {A}. \"Let's find out who.\" \"We have to find him before bedtime,\" {Ahe} said. \"Tonight will feel all wrong without him.\"",
                "{M} said {Mhe} knew a song that would help with a search. {MHe} called it a tiptoe song, but it was fun to chant it very loudly.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" chanted {A} and {B} very loudly. \"Who's got Mr Buttons in their house?\"",
                "{M} led the way and started the search. {P} kept {bothKids} together. {A} and {B} followed the footprints past a rock pool and round the high cliffs. The footprints went on and on. \"Whoever took him walked this way,\" said {A}.",
                "They followed the footprints along a sandy path until it came to a junction. Here the path split two ways, and pointing the way was a signpost. {M} clicked {Mhis} fingers. One sign said Mr Buttons. The other sign said Sandy Cove. \"Mr Buttons!\" said {B}. \"That is our way.\" {A} looked back once at the Sandy Cove sign. Another day would do.",
                "Then, in the shade of a big rock, {A} and {B} found a castle that someone had made. It was made of rocks, pebbles and seaweed. It was too small for a child. But it was just right for a teddy to stand in and defend. Inside it was a bed somebody had made, all soft and snug. It was just the right size for Mr Buttons. \"Somebody made this for Mr Buttons,\" said {B}. \"And not very long ago.\"",
                "They carried on chanting the song, very loudly. \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",
                "{P} looked at the footprints. \"Those are a child's footprints,\" {Phe} said. \"And that castle and bed were just the right size.\" {B} thought hard. \"A child made that bed for Mr Buttons,\" {Bhe} said. \"And a child took him.\"",
                "{M} led the way, still chanting the song. {P} walked beside {bothKids}. The footprints led straight to an old rowing boat on the beach.",
                "They looked inside the old rowing boat at once. Fast asleep inside was a child. He was giving Mr Buttons a great big hug. His breathing went in and out, in and out. {A} and {B} did not wake him at once. They sat down and waited. Soon he opened his eyes and saw them waiting there.",
                "\"I'm sorry,\" he said. \"I am Sam. I have no friends. I wanted a cuddle. I left my shiniest pebble to say thank you. I made the castle and the bed for Teddy too. He was going to stand in it and defend it.\" {A} looked at Mr Buttons. Then {Ahe} looked at Sam. \"You should not have taken him,\" {Ahe} said. \"But I forgive you.\" Sam gave Mr Buttons one last squeeze. Then he gave him back to {A}. Mr Buttons was squeezed quite flat. Then he puffed himself slowly back up. Sam waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {A}.",
                "To celebrate getting Mr Buttons back, {M} started to sing a happy dance song. All the children got up to dance. {A}, {B}, {M}, {P} and Sam danced round and round. Sam was in the middle of it all. They bumped into each other and laughed. {B} was laughing so much {Bhe} struggled to stop.",
                "After the dance, breathless, they all sat down in the sand for a rest. Sam came close beside {B}. \"Will you be my friend?\" Sam asked. {B} smiled all the way to {Bhis} ears. \"Yes,\" {Bhe} said. \"And will you be mine?\" \"I will,\" said Sam. They had chosen each other.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" they chanted very loudly. \"We found Mr Buttons, and we found a friend!\"",
                "Sam lived nearby in the town. Just then, Sam's parents came to find him, bringing an ice cream for him. \"Sorry we were so long,\" said Sam's mum. \"There was a long queue at the ice-cream place. The queue was long because it is hard to get the ice cream you want there. It was hard to make ourselves understood.\" \"Would you mind having this one, Sam?\" she said. \"We think it is raspberry nipple.\" \"Raspberry ripple?\" said {M}. Sam took it and had a lick. \"Raspberry ripple,\" he said. \"Just right.\" \"This is our rowing boat,\" said Sam's dad. \"I like it,\" said {P}. {PHe} pointed. \"And over there is our motor boat.\" {M}, {P} and Sam's parents started talking about boats.",
                "{M} said ice creams were called for. The ice-cream shop was just a short walk away. {A}, {B} and Sam went with {M} and {P} to the counter. The shopkeeper cupped one ear and smiled. \"I am a bit deaf,\" he said. \"Shout nicely, and we shall get there.\"",
                "\"Vanilla and strawberry, please,\" said {A}. The shopkeeper leaned closer, one hand to his ear. \"Manilla?\" he said. \"That is a place, not an ice cream.\" \"VANILLA!\" shouted {B}. \"Vanilla it is,\" he said, grinning. \"And a straw hat?\" \"STRAWBERRY!\" shouted {A}, louder. \"You cannot eat a straw hat,\" he said. \"Sprinkles on top, please,\" said {A}. He cupped his ear again, looking puzzled. \"Wrinkles?\" he said. \"I have quite enough of those.\" \"SPRINKLES!\" shouted {B}, louder still. He finally understood and poured sprinkles all over the ice cream.",
                "\"Mango and chocolate, please,\" said {B}. The shopkeeper took a little dance step. \"Tango?\" he said. \"That is a dance, not an ice cream.\" \"MANGO!\" shouted {A}. \"Mango it is,\" he said, still grinning. \"And a clock?\" \"CHOCOLATE!\" shouted {B}, louder. \"It is not time for a clock,\" he said. \"A flake in it, please,\" said {B}. He looked out towards the sea. \"A lake?\" he said. \"We have only just come from the water.\" \"FLAKE!\" shouted {A}, louder still. He got a flake ready, like a little flag waiting to fly.",
                "\"Blueberry and mint for me,\" said {M}. The shopkeeper cupped his ear, then shook his head. \"Blue Dairy?\" he said. \"There is no such place.\" \"BLUEBERRY!\" shouted {B}. \"Blue cherry?\" he said, looking very puzzled. \"Cherries are red, not blue.\" \"BLUEBERRY!\" shouted {A}, louder than ever. \"Blueberry it is,\" he said, laughing. \"And skint?\" \"MINT!\" shouted {B}. \"I hope nobody is skint,\" he said. \"Tub or cone?\" he asked. \"CONE!\" shouted {A}. \"A phone?\" he said. \"You cannot eat ice cream out of a phone.\" \"CONE!\" they all shouted together. \"Cones all round,\" he said. \"We got there in the end.\"",
                "Then they all ate their ice creams together in the sunshine. {M}, {P} and Sam's parents arranged for the children to meet the very next day.",
                "\"Goodbye, Sam,\" said {A}. \"Goodbye, Sam,\" said {B}. \"Goodbye,\" said Sam. \"Thank you for forgiving me.\" He waved until they could not see him any more.",
                "On the way back, they came to the signpost again. One sign said Sandy Cove. The other sign said Motor Boat. {M} followed the sign to take them to the motor boat. They passed the rock pool on the way. Clem walked sideways across it, with his claws up. {A} and {B} waved to him as they went by.",
                "By then the sky was turning pink. Mr Buttons was tucked safely under {A}'s arm. They walked back to the boat and put on their life jackets. {P} started the engine, and they motored home. The harbour lights came nearer and nearer, and {bothKids} yawned.",
                "{A} and {B} were tired, and Mr Buttons was safe. {M} and {P} gave them a big hug and put them to bed. {A} cuddled Mr Buttons as {Ahe} was falling asleep. \"{M},\" mumbled {A}. \"Where did the magic come from today?\" {M} put {Mhis} finger to {Mhis} lips. \"{Mwhisper}\" {Mhe} whispered. But the children did not hear {Mhim}. They were fast asleep. Sweet dreams, {A} and {B}. Goodnight."
            ]
        },
        teddy2c1a: {   // V4.187: Lost Teddy through the new mill, 2 child(ren) and 1 grown-up(s) - a retelling of the beach telling. Its own excellent story, built only with this cast shape (teddyCast187).
            label: "Lost Teddy (2 children, 1 grown-up)",
            emoji: "🧸",
            title: "{A}, {B} and the Lost Teddy",
            special187: true,
            part: "Finding Mr Buttons?",
            paras187: [
                "Once upon a time there were {twoKids} called {A} and {B}. They lived in a small house in a picturesque town that was close to the sea. They liked to explore. They had had lots of adventures.",
                "{M} was the grown-up who lived with {A} and {B}. {MHe} came along on all their adventures. {MHe} was always there to look after them. {M} always wore a {Mdress}. Some people thought that {Mhe} might be a {MkindLow}. {M} would not say, but magic seemed to follow {Mhim}.",
                "{A} and {B} slept in the back bedroom in bunk beds. {M} slept in the front bedroom. {A} and {B} were tidy children and looked after their things. They did not like anyone moving their toys and books. If something got lost, they were very unhappy.",
                "{M} had promised to show them around the beach today. While they were getting ready, {A} decided to take Mr Buttons. He was {A}'s soft old teddy. He had only one button eye.",
                "{M} had noticed that {B} had been a bit quiet in the last few days. As they were leaving, {Bhe} stopped at the gate. \"{M},\" {Bhe} said. \"I wish I had a best friend.\" {M} smiled. \"You do lots of stuff,\" {Mhe} said. \"Swimming club. Cubs. Holidays. Going to the park. You meet people doing things you like. One day, you will find a best friend.\" {B} thought about that. \"One day,\" {Bhe} said.",
                "At the town harbour, tied to the harbour wall, floated {M}'s motor boat. They were going to use it to go to the beach. It was an unusual way to travel, but it was fun. Life jackets went on, one for {A}, {B} and {M}. Nobody would climb aboard without one. Then they jumped into the boat, and {M} started the engine.",
                "It was quite noisy in the boat. The engine went phut, phut, phut, and the sea crashed against the side as the boat cut through the waves. Seagulls called overhead. Once, a dolphin leapt out of the water beside them. It made a big splash as it went back in. The water splattered over the boat and soaked Mr Buttons. The beach grew nearer. After a little while, the boat bumped against the sand. {M} jumped into the water and pulled the boat up onto the sand. Then the children stepped onto the beach.",
                "Mr Buttons had been soaked by the dolphin's splash. So they decided to leave him in the boat to dry out. They would come back for him after the tour.",
                "{M} showed them around the beach. First came the rock pools. Huge rocks held the pools, colourful with green seaweed, grey brown limpets and red anemones. {A} and {B} looked carefully to see if there were any tiny fish. In one pool sat Clem the crab. He walked sideways across the pool, with his claws up. Then came the high cliffs, where gulls nested halfway up. Last came a cave in the cliffs. It was cool and dark inside. They wondered if pirates had ever hidden treasure in the cave.",
                "After the tour, they went back to the boat. To their horror, Mr Buttons was gone. In his place was a shiny pebble. It lay there like a little thank-you. A row of small, childlike footprints went away from the boat. \"Somebody has taken Mr Buttons,\" said {A}. \"Let's find out who.\" \"We have to find him before bedtime,\" {Ahe} said. \"Tonight will feel all wrong without him.\"",
                "{M} said {Mhe} knew a song that would help with a search. {MHe} called it a tiptoe song, but it was fun to chant it very loudly.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" chanted {A} and {B} very loudly. \"Who's got Mr Buttons in their house?\"",
                "{M} led the way and started the search, keeping {bothKids} together. {A} and {B} followed the footprints past a rock pool and round the high cliffs. The footprints went on and on. \"Whoever took him walked this way,\" said {A}.",
                "They followed the footprints along a sandy path until it came to a junction. Here the path split two ways, and pointing the way was a signpost. {M} clicked {Mhis} fingers. One sign said Mr Buttons. The other sign said Sandy Cove. \"Mr Buttons!\" said {B}. \"That is our way.\" {A} looked back once at the Sandy Cove sign. Another day would do.",
                "Then, in the shade of a big rock, {A} and {B} found a castle that someone had made. It was made of rocks, pebbles and seaweed. It was too small for a child. But it was just right for a teddy to stand in and defend. Inside it was a bed somebody had made, all soft and snug. It was just the right size for Mr Buttons. \"Somebody made this for Mr Buttons,\" said {B}. \"And not very long ago.\"",
                "They carried on chanting the song, very loudly. \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",
                "{M} looked at the footprints. \"Those are a child's footprints,\" {Mhe} said. \"And that castle and bed were just the right size.\" {B} thought hard. \"A child made that bed for Mr Buttons,\" {Bhe} said. \"And a child took him.\"",
                "{M} led the way, still chanting the song. The footprints led straight to an old rowing boat on the beach.",
                "They looked inside the old rowing boat at once. Fast asleep inside was a child. He was giving Mr Buttons a great big hug. His breathing went in and out, in and out. {A} and {B} did not wake him at once. They sat down and waited. Soon he opened his eyes and saw them waiting there.",
                "\"I'm sorry,\" he said. \"I am Sam. I have no friends. I wanted a cuddle. I left my shiniest pebble to say thank you. I made the castle and the bed for Teddy too. He was going to stand in it and defend it.\" {A} looked at Mr Buttons. Then {Ahe} looked at Sam. \"You should not have taken him,\" {Ahe} said. \"But I forgive you.\" Sam gave Mr Buttons one last squeeze. Then he gave him back to {A}. Mr Buttons was squeezed quite flat. Then he puffed himself slowly back up. Sam waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {A}.",
                "To celebrate getting Mr Buttons back, {M} started to sing a happy dance song. All the children got up to dance. {A}, {B}, {M} and Sam danced round and round. Sam was in the middle of it all. They bumped into each other and laughed. {B} was laughing so much {Bhe} struggled to stop.",
                "After the dance, breathless, they all sat down in the sand for a rest. Sam came close beside {B}. \"Will you be my friend?\" Sam asked. {B} smiled all the way to {Bhis} ears. \"Yes,\" {Bhe} said. \"And will you be mine?\" \"I will,\" said Sam. They had chosen each other.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" they chanted very loudly. \"We found Mr Buttons, and we found a friend!\"",
                "Sam lived nearby in the town. Just then, Sam's parents came to find him, bringing an ice cream for him. \"Sorry we were so long,\" said Sam's mum. \"There was a long queue at the ice-cream place. The queue was long because it is hard to get the ice cream you want there. It was hard to make ourselves understood.\" \"Would you mind having this one, Sam?\" she said. \"We think it is raspberry nipple.\" \"Raspberry ripple?\" said {M}. Sam took it and had a lick. \"Raspberry ripple,\" he said. \"Just right.\" \"This is our rowing boat,\" said Sam's dad. \"I like it,\" said {M}. {MHe} pointed. \"And over there is our motor boat.\" {M} and Sam's parents started talking about boats.",
                "{M} said ice creams were called for. The ice-cream shop was just a short walk away. {A}, {B} and Sam went with {M} to the counter. The shopkeeper cupped one ear and smiled. \"I am a bit deaf,\" he said. \"Shout nicely, and we shall get there.\"",
                "\"Vanilla and strawberry, please,\" said {A}. The shopkeeper leaned closer, one hand to his ear. \"Manilla?\" he said. \"That is a place, not an ice cream.\" \"VANILLA!\" shouted {B}. \"Vanilla it is,\" he said, grinning. \"And a straw hat?\" \"STRAWBERRY!\" shouted {A}, louder. \"You cannot eat a straw hat,\" he said. \"Sprinkles on top, please,\" said {A}. He cupped his ear again, looking puzzled. \"Wrinkles?\" he said. \"I have quite enough of those.\" \"SPRINKLES!\" shouted {B}, louder still. He finally understood and poured sprinkles all over the ice cream.",
                "\"Mango and chocolate, please,\" said {B}. The shopkeeper took a little dance step. \"Tango?\" he said. \"That is a dance, not an ice cream.\" \"MANGO!\" shouted {A}. \"Mango it is,\" he said, still grinning. \"And a clock?\" \"CHOCOLATE!\" shouted {B}, louder. \"It is not time for a clock,\" he said. \"A flake in it, please,\" said {B}. He looked out towards the sea. \"A lake?\" he said. \"We have only just come from the water.\" \"FLAKE!\" shouted {A}, louder still. He got a flake ready, like a little flag waiting to fly.",
                "\"Blueberry and mint for me,\" said {M}. The shopkeeper cupped his ear, then shook his head. \"Blue Dairy?\" he said. \"There is no such place.\" \"BLUEBERRY!\" shouted {B}. \"Blue cherry?\" he said, looking very puzzled. \"Cherries are red, not blue.\" \"BLUEBERRY!\" shouted {A}, louder than ever. \"Blueberry it is,\" he said, laughing. \"And skint?\" \"MINT!\" shouted {B}. \"I hope nobody is skint,\" he said. \"Tub or cone?\" he asked. \"CONE!\" shouted {A}. \"A phone?\" he said. \"You cannot eat ice cream out of a phone.\" \"CONE!\" they all shouted together. \"Cones all round,\" he said. \"We got there in the end.\"",
                "Then they all ate their ice creams together in the sunshine. {M} and Sam's parents arranged for the children to meet the very next day.",
                "\"Goodbye, Sam,\" said {A}. \"Goodbye, Sam,\" said {B}. \"Goodbye,\" said Sam. \"Thank you for forgiving me.\" He waved until they could not see him any more.",
                "On the way back, they came to the signpost again. One sign said Sandy Cove. The other sign said Motor Boat. {M} followed the sign to take them to the motor boat. They passed the rock pool on the way. Clem walked sideways across it, with his claws up. {A} and {B} waved to him as they went by.",
                "By then the sky was turning pink. Mr Buttons was tucked safely under {A}'s arm. They walked back to the boat and put on their life jackets. {M} started the engine, and they motored home. The harbour lights came nearer and nearer, and {bothKids} yawned.",
                "{A} and {B} were tired, and Mr Buttons was safe. {M} gave them a big hug and put them to bed. {A} cuddled Mr Buttons as {Ahe} was falling asleep. \"{M},\" mumbled {A}. \"Where did the magic come from today?\" {M} put {Mhis} finger to {Mhis} lips. \"{Mwhisper}\" {Mhe} whispered. But the children did not hear {Mhim}. They were fast asleep. Sweet dreams, {A} and {B}. Goodnight."
            ]
        },
        teddy1c2a: {   // V4.187: Lost Teddy through the new mill, 1 child(ren) and 2 grown-up(s) - a retelling of the beach telling. Its own excellent story, built only with this cast shape (teddyCast187).
            label: "Lost Teddy (1 child, 2 grown-ups)",
            emoji: "🧸",
            title: "{A} and the Lost Teddy",
            special187: true,
            part: "Finding Mr Buttons?",
            paras187: [
                "Once upon a time there was a {kidWordA} called {A}. {AHe} lived in a small house in a picturesque town that was close to the sea. {AHe} liked to explore. {AHe} had had lots of adventures.",
                "{M} and {P} were the grown-ups who lived with {A}. They came along on all {Ahis} adventures. They were always there to look after {Ahim}. {M} always wore a {Mdress}. Some people thought that {Mhe} might be a {MkindLow}. {M} would not say, but magic seemed to follow {Mhim}.",
                "{P} always wore a {Pdress}. Some people thought that {Phe} might be a {PkindLow}. {P} would not say either. {A} slept in the back bedroom. {AHe} was a tidy {kidWordA} and looked after {Ahis} things. {AHe} did not like anyone moving {Ahis} toys and books.",
                "{M} had promised to show {Ahim} around the beach today. While {Ahe} was getting ready, {A} decided to take Mr Buttons. He was {A}'s soft old teddy. He had only one button eye.",
                "{M} had noticed that {A} had been a bit quiet in the last few days. As they were leaving, {Ahe} stopped at the gate. \"{M},\" {Ahe} said. \"I wish I had a best friend.\" {M} smiled. \"You do lots of stuff,\" {Mhe} said. \"Swimming club. Cubs. Holidays. Going to the park. You meet people doing things you like. One day, you will find a best friend.\" {A} thought about that. \"One day,\" {Ahe} said.",
                "At the town harbour, tied to the harbour wall, floated {M}'s motor boat. They were going to use it to go to the beach. It was an unusual way to travel, but it was fun. Life jackets went on, one for {A}, {M} and {P}. Nobody would climb aboard without one. Then they jumped into the boat, and {P} started the engine.",
                "It was quite noisy in the boat. The engine went phut, phut, phut, and the sea crashed against the side as the boat cut through the waves. Seagulls called overhead. Once, a dolphin leapt out of the water beside them. It made a big splash as it went back in. The water splattered over the boat and soaked Mr Buttons. The beach grew nearer. After a little while, the boat bumped against the sand. {P} jumped into the water and pulled the boat up onto the sand. Then {A} stepped onto the beach.",
                "Mr Buttons had been soaked by the dolphin's splash. So they decided to leave him in the boat to dry out. They would come back for him after the tour.",
                "{M} showed {A} around the beach. First came the rock pools. Huge rocks held the pools, colourful with green seaweed, grey brown limpets and red anemones. {A} looked carefully to see if there were any tiny fish. In one pool sat Clem the crab. He walked sideways across the pool, with his claws up. Then came the high cliffs, where gulls nested halfway up. Last came a cave in the cliffs. It was cool and dark inside. {A} wondered if pirates had ever hidden treasure in the cave.",
                "After the tour, they went back to the boat. To their horror, Mr Buttons was gone. In his place was a shiny pebble. It lay there like a little thank-you. A row of small, childlike footprints went away from the boat. \"Somebody has taken Mr Buttons,\" said {A}. \"Let's find out who.\" \"We have to find him before bedtime,\" {Ahe} said. \"Tonight will feel all wrong without him.\"",
                "{M} said {Mhe} knew a song that would help with a search. {MHe} called it a tiptoe song, but it was fun to chant it very loudly.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" chanted {A} very loudly. \"Who's got Mr Buttons in their house?\"",
                "{M} led the way and started the search. {P} walked beside {A}. {A} followed the footprints past a rock pool and round the high cliffs. The footprints went on and on. \"Whoever took him walked this way,\" said {A}.",
                "They followed the footprints along a sandy path until it came to a junction. Here the path split two ways, and pointing the way was a signpost. {M} clicked {Mhis} fingers. One sign said Mr Buttons. The other sign said Sandy Cove. \"Mr Buttons!\" said {A}. \"That is our way.\" {AHe} looked back once at the Sandy Cove sign. Another day would do.",
                "Then, in the shade of a big rock, {A} found a castle that someone had made. It was made of rocks, pebbles and seaweed. It was too small for a child. But it was just right for a teddy to stand in and defend. Inside it was a bed somebody had made, all soft and snug. It was just the right size for Mr Buttons. \"Somebody made this for Mr Buttons,\" said {A}. \"And not very long ago.\"",
                "They carried on chanting the song, very loudly. \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",
                "{P} looked at the footprints. \"Those are a child's footprints,\" {Phe} said. \"And that castle and bed were just the right size.\" {A} thought hard. \"A child made that bed for Mr Buttons,\" {Ahe} said. \"And a child took him.\"",
                "{M} led the way, still chanting the song. {P} walked beside {A}. The footprints led straight to an old rowing boat on the beach.",
                "They looked inside the old rowing boat at once. Fast asleep inside was a child. He was giving Mr Buttons a great big hug. His breathing went in and out, in and out. {A} did not wake him at once. {AHe} sat down and waited. Soon he opened his eyes and saw {Ahim} waiting there.",
                "\"I'm sorry,\" he said. \"I am Sam. I have no friends. I wanted a cuddle. I left my shiniest pebble to say thank you. I made the castle and the bed for Teddy too. He was going to stand in it and defend it.\" {A} looked at Mr Buttons. Then {Ahe} looked at Sam. \"You should not have taken him,\" {Ahe} said. \"But I forgive you.\" Sam gave Mr Buttons one last squeeze. Then he gave him back to {A}. Mr Buttons was squeezed quite flat. Then he puffed himself slowly back up. Sam waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {A}.",
                "To celebrate getting Mr Buttons back, {M} started to sing a happy dance song. {A} and Sam got up to dance. {A}, {M}, {P} and Sam danced round and round. Sam was in the middle of it all. They bumped into each other and laughed. {A} was laughing so much {Ahe} struggled to stop.",
                "After the dance, breathless, they all sat down in the sand for a rest. Sam came close beside {A}. \"Will you be my friend?\" Sam asked. {A} smiled all the way to {Ahis} ears. \"Yes,\" {Ahe} said. \"And will you be mine?\" \"I will,\" said Sam. They had chosen each other.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" they chanted very loudly. \"We found Mr Buttons, and we found a friend!\"",
                "Sam lived nearby in the town. Just then, Sam's parents came to find him, bringing an ice cream for him. \"Sorry we were so long,\" said Sam's mum. \"There was a long queue at the ice-cream place. The queue was long because it is hard to get the ice cream you want there. It was hard to make ourselves understood.\" \"Would you mind having this one, Sam?\" she said. \"We think it is raspberry nipple.\" \"Raspberry ripple?\" said {M}. Sam took it and had a lick. \"Raspberry ripple,\" he said. \"Just right.\" \"This is our rowing boat,\" said Sam's dad. \"I like it,\" said {P}. {PHe} pointed. \"And over there is our motor boat.\" {M}, {P} and Sam's parents started talking about boats.",
                "{M} said ice creams were called for. The ice-cream shop was just a short walk away. {A} and Sam went with {M} and {P} to the counter. The shopkeeper cupped one ear and smiled. \"I am a bit deaf,\" he said. \"Shout nicely, and we shall get there.\"",
                "\"Vanilla and strawberry, please,\" said {A}. The shopkeeper leaned closer, one hand to his ear. \"Manilla?\" he said. \"That is a place, not an ice cream.\" \"VANILLA!\" shouted Sam. \"Vanilla it is,\" he said, grinning. \"And a straw hat?\" \"STRAWBERRY!\" shouted {A}, louder. \"You cannot eat a straw hat,\" he said. \"Sprinkles on top, please,\" said {A}. He cupped his ear again, looking puzzled. \"Wrinkles?\" he said. \"I have quite enough of those.\" \"SPRINKLES!\" shouted Sam, louder still. He finally understood and poured sprinkles all over the ice cream.",
                "\"Mango and chocolate, please,\" said Sam. The shopkeeper took a little dance step. \"Tango?\" he said. \"That is a dance, not an ice cream.\" \"MANGO!\" shouted {A}. \"Mango it is,\" he said, still grinning. \"And a clock?\" \"CHOCOLATE!\" shouted Sam, louder. \"It is not time for a clock,\" he said. \"A flake in it, please,\" said Sam. He looked out towards the sea. \"A lake?\" he said. \"We have only just come from the water.\" \"FLAKE!\" shouted {A}, louder still. He got a flake ready, like a little flag waiting to fly.",
                "\"Blueberry and mint for me,\" said {M}. The shopkeeper cupped his ear, then shook his head. \"Blue Dairy?\" he said. \"There is no such place.\" \"BLUEBERRY!\" shouted Sam. \"Blue cherry?\" he said, looking very puzzled. \"Cherries are red, not blue.\" \"BLUEBERRY!\" shouted {A}, louder than ever. \"Blueberry it is,\" he said, laughing. \"And skint?\" \"MINT!\" shouted Sam. \"I hope nobody is skint,\" he said. \"Tub or cone?\" he asked. \"CONE!\" shouted {A}. \"A phone?\" he said. \"You cannot eat ice cream out of a phone.\" \"CONE!\" they all shouted together. \"Cones all round,\" he said. \"We got there in the end.\"",
                "Then they all ate their ice creams together in the sunshine. {M}, {P} and Sam's parents arranged for the children to meet the very next day.",
                "\"Goodbye, Sam,\" said {A}. \"Goodbye,\" said Sam. \"Thank you for forgiving me.\" He waved until they could not see him any more.",
                "On the way back, they came to the signpost again. One sign said Sandy Cove. The other sign said Motor Boat. {M} followed the sign to take them to the motor boat. They passed the rock pool on the way. Clem walked sideways across it, with his claws up. {A} waved to him as they went by.",
                "By then the sky was turning pink. Mr Buttons was tucked safely under {A}'s arm. They walked back to the boat and put on their life jackets. {P} started the engine, and they motored home. The harbour lights came nearer and nearer, and {A} yawned.",
                "{A} was tired, and Mr Buttons was safe. {M} and {P} gave {Ahim} a big hug and put {Ahim} to bed. {A} cuddled Mr Buttons as {Ahe} was falling asleep. \"{M},\" mumbled {A}. \"Where did the magic come from today?\" {M} put {Mhis} finger to {Mhis} lips. \"{Mwhisper}\" {Mhe} whispered. But {A} did not hear {Mhim}. {AHe} was fast asleep. Sweet dreams, {A}. Goodnight."
            ]
        },
        teddy2c: {   // V4.187: Lost Teddy through the new mill, 2 child(ren) and 0 grown-up(s) - a retelling of the beach telling. Its own excellent story, built only with this cast shape (teddyCast187).
            label: "Lost Teddy (2 children)",
            emoji: "🧸",
            title: "{A}, {B} and the Lost Teddy",
            special187: true,
            part: "Finding Mr Buttons?",
            paras187: [
                "Once upon a time there were {twoKids} called {A} and {B}. They lived in a small house in a picturesque town that was close to the sea. The beach was a short walk from their street. They liked to explore. They had had lots of adventures.",
                "{A} and {B} slept in the back bedroom in bunk beds. They were tidy children and looked after their things. They did not like anyone moving their toys and books. If something got lost, they were very unhappy.",
                "One morning, {A} decided to take Mr Buttons to the beach. He was {A}'s soft old teddy. He had only one button eye. {B} had been a bit quiet in the last few days. At the gate, {Bhe} stopped. \"I wish I had a best friend,\" {Bhe} said. {A} thought about swimming club, cubs, holidays and the park. \"You meet people doing things you like,\" {Ahe} said. \"One day, you will find one.\" \"One day,\" said {B}.",
                "They walked down to the beach together. {A} carried Mr Buttons under one arm. The sea was flat and shining. Gulls called over the harbour wall. At the edge of the water, {A} and {B} paddled in the shallows. A wave rushed in bigger than the rest. It splashed right over Mr Buttons and soaked him through.",
                "So they decided to leave him on a warm flat rock to dry out. They would come back for him after the tour. {A} set him facing the sea, so he could watch the boats.",
                "{A} and {B} showed each other around the beach. First came the rock pools. Huge rocks held the pools, colourful with green seaweed, grey brown limpets and red anemones. They looked carefully to see if there were any tiny fish. In one pool sat Clem the crab. He walked sideways across the pool, with his claws up. Then came the high cliffs, where gulls nested halfway up. Last came a cave in the cliffs. It was cool and dark inside. They wondered if pirates had ever hidden treasure in the cave.",
                "After the tour, they went back to the warm flat rock. To their horror, Mr Buttons was gone. In his place was a shiny pebble. It lay there like a little thank-you. A row of small, childlike footprints went away across the sand. \"Somebody has taken Mr Buttons,\" said {A}. \"Let's find out who.\" \"We have to find him before bedtime,\" {Ahe} said. \"Tonight will feel all wrong without him.\"",
                "{A} knew a song that would help with a search. {AHe} called it a tiptoe song, but it was fun to chant it very loudly.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" chanted {A} and {B} very loudly. \"Who's got Mr Buttons in their house?\"",
                "{A} led the way and started the search. {B} walked close beside {Ahim}. They followed the footprints past a rock pool and round the high cliffs. The footprints went on and on. \"Whoever took him walked this way,\" said {A}.",
                "They followed the footprints along a sandy path until it came to a junction. Here the path split two ways, and pointing the way was a signpost. {A} and {B} clicked their fingers in time with the chanting. One sign said Mr Buttons. The other sign said Sandy Cove. \"Mr Buttons!\" said {B}. \"That is our way.\" {A} looked back once at the Sandy Cove sign. Another day would do.",
                "Then, in the shade of a big rock, {A} and {B} found a castle that someone had made. It was made of rocks, pebbles and seaweed. It was too small for a child. But it was just right for a teddy to stand in and defend. Inside it was a bed somebody had made, all soft and snug. It was just the right size for Mr Buttons. \"Somebody made this for Mr Buttons,\" said {B}. \"And not very long ago.\"",
                "They carried on chanting the song, very loudly. \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",
                "{A} looked at the footprints. \"Those are a child's footprints,\" {Ahe} said. \"And that castle and bed were just the right size.\" {B} thought hard. \"A child made that bed for Mr Buttons,\" {Bhe} said. \"And a child took him.\"",
                "{A} led the way, still chanting the song. {B} walked close beside {Ahim}. The footprints led straight to an old rowing boat on the beach.",
                "They looked inside the old rowing boat at once. Fast asleep inside was a child. He was giving Mr Buttons a great big hug. His breathing went in and out, in and out. {A} and {B} did not wake him at once. They sat down and waited. Soon he opened his eyes and saw them waiting there.",
                "\"I'm sorry,\" he said. \"I am Sam. I have no friends. I wanted a cuddle. I left my shiniest pebble to say thank you. I made the castle and the bed for Teddy too. He was going to stand in it and defend it.\" {A} looked at Mr Buttons. Then {Ahe} looked at Sam. \"You should not have taken him,\" {Ahe} said. \"But I forgive you.\" Sam gave Mr Buttons one last squeeze. Then he gave him back to {A}. Mr Buttons was squeezed quite flat. Then he puffed himself slowly back up. Sam waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {A}.",
                "To celebrate getting Mr Buttons back, {A} started to sing a happy dance song. All the children got up to dance. {A}, {B} and Sam danced round and round. Sam was in the middle of it all. They bumped into each other and laughed. {B} was laughing so much {Bhe} struggled to stop.",
                "After the dance, breathless, they all sat down in the sand for a rest. Sam came close beside {B}. \"Will you be my friend?\" Sam asked. {B} smiled all the way to {Bhis} ears. \"Yes,\" {Bhe} said. \"And will you be mine?\" \"I will,\" said Sam. They had chosen each other.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" they chanted very loudly. \"We found Mr Buttons, and we found a friend!\"",
                "Sam lived nearby in the town. Just then, Sam's parents came to find him, bringing an ice cream for him. \"Sorry we were so long,\" said Sam's mum. \"There was a long queue at the ice-cream place. The queue was long because it is hard to get the ice cream you want there. It was hard to make ourselves understood.\" \"Would you mind having this one, Sam?\" she said. \"We think it is raspberry nipple.\" \"Raspberry ripple?\" said {A}. Sam took it and had a lick. \"Raspberry ripple,\" he said. \"Just right.\" Sam's parents said the children could all have ice creams, and they walked to the shop together.",
                "The ice-cream shop was just a short walk away. The shopkeeper cupped one ear and smiled. \"I am a bit deaf,\" he said. \"Shout nicely, and we shall get there.\"",
                "\"Vanilla and strawberry, please,\" said {A}. The shopkeeper leaned closer, one hand to his ear. \"Manilla?\" he said. \"That is a place, not an ice cream.\" \"VANILLA!\" shouted {B}. \"Vanilla it is,\" he said, grinning. \"And a straw hat?\" \"STRAWBERRY!\" shouted {A}, louder. \"You cannot eat a straw hat,\" he said. \"Sprinkles on top, please,\" said {A}. He cupped his ear again, looking puzzled. \"Wrinkles?\" he said. \"I have quite enough of those.\" \"SPRINKLES!\" shouted {B}, louder still. He finally understood and poured sprinkles all over the ice cream.",
                "\"Mango and chocolate, please,\" said {B}. The shopkeeper took a little dance step. \"Tango?\" he said. \"That is a dance, not an ice cream.\" \"MANGO!\" shouted {A}. \"Mango it is,\" he said, still grinning. \"And a clock?\" \"CHOCOLATE!\" shouted {B}, louder. \"It is not time for a clock,\" he said. \"A flake in it, please,\" said {B}. He looked out towards the sea. \"A lake?\" he said. \"We have only just come from the water.\" \"FLAKE!\" shouted {A}, louder still. He got a flake ready, like a little flag waiting to fly.",
                "Then they all ate their ice creams together in the sunshine. Sam's parents arranged for the children to meet the very next day. \"Goodbye, Sam,\" said {A}. \"Goodbye, Sam,\" said {B}. \"Goodbye,\" said Sam. \"Thank you for forgiving me.\" He waved until they could not see him any more.",
                "On the way back, {A} and {B} came to the signpost again. One sign said Sandy Cove. The other sign said Home. They clicked their fingers in time with their walking. Then they followed the Home sign. They passed the rock pool on the way. Clem walked sideways across it, with his claws up. {A} and {B} waved to him as they went by.",
                "By then the sky was turning pink. Mr Buttons was tucked safely under {A}'s arm. {A} and {B} walked home through the town. The harbour lights came on behind them, and {bothKids} yawned.",
                "{A} and {B} were tired, and Mr Buttons was safe. They climbed into their bunk beds. {A} cuddled Mr Buttons as {Ahe} was falling asleep. \"Where did the magic come from today?\" mumbled {B}. Nobody answered. {A} was already fast asleep. Sweet dreams, {A} and {B}. Goodnight."
            ]
        },
        teddy1c1a: {   // V4.187: Lost Teddy through the new mill, 1 child(ren) and 1 grown-up(s) - a retelling of the beach telling. Its own excellent story, built only with this cast shape (teddyCast187).
            label: "Lost Teddy (1 child, 1 grown-up)",
            emoji: "🧸",
            title: "{A} and the Lost Teddy",
            special187: true,
            part: "Finding Mr Buttons?",
            paras187: [
                "Once upon a time there was a {kidWordA} called {A}. {AHe} lived in a small house in a picturesque town that was close to the sea. {AHe} liked to explore. {AHe} had had lots of adventures.",
                "{M} was the grown-up who lived with {A}. {MHe} came along on all {Ahis} adventures. {MHe} was always there to look after {Ahim}. {M} always wore a {Mdress}. Some people thought that {Mhe} might be a {MkindLow}. {M} would not say, but magic seemed to follow {Mhim}.",
                "{A} slept in the back bedroom. {M} slept in the front bedroom. {A} was a tidy {kidWordA} and looked after {Ahis} things. {AHe} did not like anyone moving {Ahis} toys and books. If something got lost, {Ahe} was very unhappy.",
                "{M} had promised to show {Ahim} around the beach today. While {Ahe} was getting ready, {A} decided to take Mr Buttons. He was {A}'s soft old teddy. He had only one button eye.",
                "{M} had noticed that {A} had been a bit quiet in the last few days. As they were leaving, {Ahe} stopped at the gate. \"{M},\" {Ahe} said. \"I wish I had a best friend.\" {M} smiled. \"You do lots of stuff,\" {Mhe} said. \"Swimming club. Cubs. Holidays. Going to the park. You meet people doing things you like. One day, you will find a best friend.\" {A} thought about that. \"One day,\" {Ahe} said.",
                "At the town harbour, tied to the harbour wall, floated {M}'s motor boat. They were going to use it to go to the beach. It was an unusual way to travel, but it was fun. Life jackets went on, one for {A} and one for {M}. Nobody would climb aboard without one. Then they jumped into the boat, and {M} started the engine.",
                "It was quite noisy in the boat. The engine went phut, phut, phut, and the sea crashed against the side as the boat cut through the waves. Seagulls called overhead. Once, a dolphin leapt out of the water beside them. It made a big splash as it went back in. The water splattered over the boat and soaked Mr Buttons. The beach grew nearer. After a little while, the boat bumped against the sand. {M} jumped into the water and pulled the boat up onto the sand. Then {A} stepped onto the beach.",
                "Mr Buttons had been soaked by the dolphin's splash. So they decided to leave him in the boat to dry out. They would come back for him after the tour.",
                "{M} showed {A} around the beach. First came the rock pools. Huge rocks held the pools, colourful with green seaweed, grey brown limpets and red anemones. {A} looked carefully to see if there were any tiny fish. In one pool sat Clem the crab. He walked sideways across the pool, with his claws up. Then came the high cliffs, where gulls nested halfway up. Last came a cave in the cliffs. It was cool and dark inside. {A} wondered if pirates had ever hidden treasure in the cave.",
                "After the tour, they went back to the boat. To their horror, Mr Buttons was gone. In his place was a shiny pebble. It lay there like a little thank-you. A row of small, childlike footprints went away from the boat. \"Somebody has taken Mr Buttons,\" said {A}. \"Let's find out who.\" \"We have to find him before bedtime,\" {Ahe} said. \"Tonight will feel all wrong without him.\"",
                "{M} said {Mhe} knew a song that would help with a search. {MHe} called it a tiptoe song, but it was fun to chant it very loudly.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" chanted {A} very loudly. \"Who's got Mr Buttons in their house?\"",
                "{M} led the way and started the search, keeping close beside {A}. {A} followed the footprints past a rock pool and round the high cliffs. The footprints went on and on. \"Whoever took him walked this way,\" said {A}.",
                "They followed the footprints along a sandy path until it came to a junction. Here the path split two ways, and pointing the way was a signpost. {M} clicked {Mhis} fingers. One sign said Mr Buttons. The other sign said Sandy Cove. \"Mr Buttons!\" said {A}. \"That is our way.\" {AHe} looked back once at the Sandy Cove sign. Another day would do.",
                "Then, in the shade of a big rock, {A} found a castle that someone had made. It was made of rocks, pebbles and seaweed. It was too small for a child. But it was just right for a teddy to stand in and defend. Inside it was a bed somebody had made, all soft and snug. It was just the right size for Mr Buttons. \"Somebody made this for Mr Buttons,\" said {A}. \"And not very long ago.\"",
                "They carried on chanting the song, very loudly. \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",
                "{M} looked at the footprints. \"Those are a child's footprints,\" {Mhe} said. \"And that castle and bed were just the right size.\" {A} thought hard. \"A child made that bed for Mr Buttons,\" {Ahe} said. \"And a child took him.\"",
                "{M} led the way, still chanting the song. The footprints led straight to an old rowing boat on the beach.",
                "They looked inside the old rowing boat at once. Fast asleep inside was a child. He was giving Mr Buttons a great big hug. His breathing went in and out, in and out. {A} did not wake him at once. {AHe} sat down and waited. Soon he opened his eyes and saw {Ahim} waiting there.",
                "\"I'm sorry,\" he said. \"I am Sam. I have no friends. I wanted a cuddle. I left my shiniest pebble to say thank you. I made the castle and the bed for Teddy too. He was going to stand in it and defend it.\" {A} looked at Mr Buttons. Then {Ahe} looked at Sam. \"You should not have taken him,\" {Ahe} said. \"But I forgive you.\" Sam gave Mr Buttons one last squeeze. Then he gave him back to {A}. Mr Buttons was squeezed quite flat. Then he puffed himself slowly back up. Sam waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {A}.",
                "To celebrate getting Mr Buttons back, {M} started to sing a happy dance song. {A} and Sam got up to dance. {A}, {M} and Sam danced round and round. Sam was in the middle of it all. They bumped into each other and laughed. {A} was laughing so much {Ahe} struggled to stop.",
                "After the dance, breathless, they all sat down in the sand for a rest. Sam came close beside {A}. \"Will you be my friend?\" Sam asked. {A} smiled all the way to {Ahis} ears. \"Yes,\" {Ahe} said. \"And will you be mine?\" \"I will,\" said Sam. They had chosen each other.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" they chanted very loudly. \"We found Mr Buttons, and we found a friend!\"",
                "Sam lived nearby in the town. Just then, Sam's parents came to find him, bringing an ice cream for him. \"Sorry we were so long,\" said Sam's mum. \"There was a long queue at the ice-cream place. The queue was long because it is hard to get the ice cream you want there. It was hard to make ourselves understood.\" \"Would you mind having this one, Sam?\" she said. \"We think it is raspberry nipple.\" \"Raspberry ripple?\" said {M}. Sam took it and had a lick. \"Raspberry ripple,\" he said. \"Just right.\" \"This is our rowing boat,\" said Sam's dad. \"I like it,\" said {M}. {MHe} pointed. \"And over there is our motor boat.\" {M} and Sam's parents started talking about boats.",
                "{M} said ice creams were called for. The ice-cream shop was just a short walk away. {A} and Sam went with {M} to the counter. The shopkeeper cupped one ear and smiled. \"I am a bit deaf,\" he said. \"Shout nicely, and we shall get there.\"",
                "\"Vanilla and strawberry, please,\" said {A}. The shopkeeper leaned closer, one hand to his ear. \"Manilla?\" he said. \"That is a place, not an ice cream.\" \"VANILLA!\" shouted Sam. \"Vanilla it is,\" he said, grinning. \"And a straw hat?\" \"STRAWBERRY!\" shouted {A}, louder. \"You cannot eat a straw hat,\" he said. \"Sprinkles on top, please,\" said {A}. He cupped his ear again, looking puzzled. \"Wrinkles?\" he said. \"I have quite enough of those.\" \"SPRINKLES!\" shouted Sam, louder still. He finally understood and poured sprinkles all over the ice cream.",
                "\"Mango and chocolate, please,\" said Sam. The shopkeeper took a little dance step. \"Tango?\" he said. \"That is a dance, not an ice cream.\" \"MANGO!\" shouted {A}. \"Mango it is,\" he said, still grinning. \"And a clock?\" \"CHOCOLATE!\" shouted Sam, louder. \"It is not time for a clock,\" he said. \"A flake in it, please,\" said Sam. He looked out towards the sea. \"A lake?\" he said. \"We have only just come from the water.\" \"FLAKE!\" shouted {A}, louder still. He got a flake ready, like a little flag waiting to fly.",
                "\"Blueberry and mint for me,\" said {M}. The shopkeeper cupped his ear, then shook his head. \"Blue Dairy?\" he said. \"There is no such place.\" \"BLUEBERRY!\" shouted Sam. \"Blue cherry?\" he said, looking very puzzled. \"Cherries are red, not blue.\" \"BLUEBERRY!\" shouted {A}, louder than ever. \"Blueberry it is,\" he said, laughing. \"And skint?\" \"MINT!\" shouted Sam. \"I hope nobody is skint,\" he said. \"Tub or cone?\" he asked. \"CONE!\" shouted {A}. \"A phone?\" he said. \"You cannot eat ice cream out of a phone.\" \"CONE!\" they all shouted together. \"Cones all round,\" he said. \"We got there in the end.\"",
                "Then they all ate their ice creams together in the sunshine. {M} and Sam's parents arranged for the children to meet the very next day.",
                "\"Goodbye, Sam,\" said {A}. \"Goodbye,\" said Sam. \"Thank you for forgiving me.\" He waved until they could not see him any more.",
                "On the way back, they came to the signpost again. One sign said Sandy Cove. The other sign said Motor Boat. {M} followed the sign to take them to the motor boat. They passed the rock pool on the way. Clem walked sideways across it, with his claws up. {A} waved to him as they went by.",
                "By then the sky was turning pink. Mr Buttons was tucked safely under {A}'s arm. They walked back to the boat and put on their life jackets. {M} started the engine, and they motored home. The harbour lights came nearer and nearer, and {A} yawned.",
                "{A} was tired, and Mr Buttons was safe. {M} gave {Ahim} a big hug and put {Ahim} to bed. {A} cuddled Mr Buttons as {Ahe} was falling asleep. \"{M},\" mumbled {A}. \"Where did the magic come from today?\" {M} put {Mhis} finger to {Mhis} lips. \"{Mwhisper}\" {Mhe} whispered. But {A} did not hear {Mhim}. {AHe} was fast asleep. Sweet dreams, {A}. Goodnight."
            ]
        },
        teddy2a: {   // V4.187: Lost Teddy through the new mill, 0 child(ren) and 2 grown-up(s) - a new story, teddy kept since childhood. Its own excellent story, built only with this cast shape (teddyCast187).
            label: "Lost Teddy (2 grown-ups)",
            emoji: "🧸",
            title: "{M}, {P} and the Lost Teddy",
            special187: true,
            part: "Finding Mr Buttons?",
            paras187: [
                "Once upon a time there were two grown-ups called {M} and {P}. They lived in a small house in a picturesque town that was close to the sea. They liked to explore. They had had lots of adventures.",
                "{M} always wore a {Mdress}. Some people thought that {Mhe} might be a {MkindLow}. {M} would not say, but magic seemed to follow {Mhim}. {P} always wore a {Pdress}. Some people thought that {Phe} might be a {PkindLow}. {P} would not say either.",
                "{P} had a teddy called Mr Buttons. He was {P}'s soft old teddy, and he had only one button eye. {P} had kept him since {Phe} was a {kidWordP}. When thunder used to frighten {P}, {Phe} would hold Mr Buttons' paw under the blanket. Mr Buttons never complained. He simply stayed close until morning.",
                "One morning, {M} promised to show {P} around the beach. {P} decided to take Mr Buttons. {PHe} tucked him under {Phis} coat. \"People might laugh at a grown-up with a teddy,\" {Phe} said. {M} took {Phis} hand. \"Let them,\" {Mhe} said.",
                "At the town harbour, tied to the harbour wall, floated {M}'s motor boat. They were going to use it to go to the beach. It was an unusual way to travel, but it was fun. Life jackets went on, one for {M} and one for {P}. Nobody would climb aboard without one. Then they jumped into the boat, and {P} started the engine.",
                "It was quite noisy in the boat. The engine went phut, phut, phut, and the sea crashed against the side as the boat cut through the waves. Seagulls called overhead. Once, a dolphin leapt out of the water beside them. It made a big splash as it went back in. The water splattered over the boat and soaked Mr Buttons. The beach grew nearer. After a little while, the boat bumped against the sand. {P} jumped into the water and pulled the boat up onto the sand. Then {M} stepped onto the beach.",
                "Mr Buttons had been soaked by the dolphin's splash. So they decided to leave him in the boat to dry out. {P} set him facing the sea, so he could watch the boats. They would come back for him after the tour.",
                "{M} showed {P} around the beach. First came the rock pools. Huge rocks held the pools, colourful with green seaweed, grey brown limpets and red anemones. {P} looked carefully to see if there were any tiny fish. In one pool sat Clem the crab. He walked sideways across the pool, with his claws up. Then came the high cliffs, where gulls nested halfway up. Last came a cave in the cliffs. It was cool and dark inside. {P} wondered if pirates had ever hidden treasure in the cave.",
                "After the tour, they went back to the boat. To their horror, Mr Buttons was gone. In his place was a shiny pebble. It lay there like a little thank-you. A row of small, childlike footprints went away from the boat. \"Somebody has taken Mr Buttons,\" said {P}. \"Let's find out who.\" \"We have to find him before bedtime,\" {Phe} said. \"Tonight will feel all wrong without him.\"",
                "{M} said {Mhe} knew a song that would help with a search. {MHe} called it a tiptoe song, but it was fun to chant it very loudly.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" chanted {M} and {P} very loudly. \"Who's got Mr Buttons in their house?\"",
                "{M} led the way and started the search. {P} walked close beside {Mhim}. They followed the footprints past a rock pool and round the high cliffs. The footprints went on and on. \"Whoever took him walked this way,\" said {P}.",
                "They followed the footprints along a sandy path until it came to a junction. Here the path split two ways, and pointing the way was a signpost. {M} clicked {Mhis} fingers. One sign said Mr Buttons. The other sign said Sandy Cove. \"Mr Buttons!\" said {P}. \"That is our way.\" {M} looked back once at the Sandy Cove sign. Another day would do.",
                "Then, in the shade of a big rock, {M} and {P} found a castle that someone had made. It was made of rocks, pebbles and seaweed. It was too small for a child. But it was just right for a teddy to stand in and defend. Inside it was a bed somebody had made, all soft and snug. It was just the right size for Mr Buttons. \"Somebody made this for Mr Buttons,\" said {P}. \"And not very long ago.\"",
                "They carried on chanting the song, very loudly. \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",
                "{M} looked at the footprints. \"Those are a child's footprints,\" {Mhe} said. \"And that castle and bed were just the right size.\" {P} thought hard. \"A child made that bed for Mr Buttons,\" {Phe} said. \"And a child took him.\"",
                "{M} led the way, still chanting the song. {P} walked close beside {Mhim}. The footprints led straight to an old rowing boat on the beach.",
                "They looked inside the old rowing boat at once. Fast asleep inside was a child. He was giving Mr Buttons a great big hug. His breathing went in and out, in and out. {M} and {P} did not wake him at once. They sat down and waited. Soon he opened his eyes and saw them waiting there.",
                "\"I'm sorry,\" he said. \"I am Sam. I have no friends. I wanted a cuddle. I left my shiniest pebble to say thank you. I made the castle and the bed for Teddy too. He was going to stand in it and defend it.\" {P} looked at Mr Buttons. Then {Phe} looked at Sam. \"You should not have taken him,\" {Phe} said. \"But I forgive you.\" Sam gave Mr Buttons one last squeeze. Then he gave him back to {P}. Mr Buttons was squeezed quite flat. Then he puffed himself slowly back up. Sam waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {P}.",
                "To celebrate getting Mr Buttons back, {M} started to sing a happy dance song. Sam got up to dance. {M}, {P} and Sam danced round and round. Sam was in the middle of it all. They bumped into each other and laughed. {P} held Mr Buttons high as {Phe} danced. Nobody laughed unkindly.",
                "After the dance, breathless, they all sat down in the sand for a rest. Sam came close beside {P}. \"Will you be my friend?\" Sam asked. {P} smiled all the way to {Phis} ears. \"Yes,\" {Phe} said. \"And will you be mine?\" \"I will,\" said Sam. They had chosen each other.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" they chanted very loudly. \"We found Mr Buttons, and we found a friend!\"",
                "Sam lived nearby in the town. Just then, Sam's parents came to find him, bringing an ice cream for him. \"Sorry we were so long,\" said Sam's mum. \"There was a long queue at the ice-cream place. The queue was long because it is hard to get the ice cream you want there. It was hard to make ourselves understood.\" \"Would you mind having this one, Sam?\" she said. \"We think it is raspberry nipple.\" \"Raspberry ripple?\" said {M}. Sam took it and had a lick. \"Raspberry ripple,\" he said. \"Just right.\" \"This is our rowing boat,\" said Sam's dad. \"I like it,\" said {P}. {PHe} pointed. \"And over there is our motor boat.\" {M}, {P} and Sam's parents started talking about boats.",
                "{M} said ice creams were called for. The ice-cream shop was just a short walk away. Sam went with {M} and {P} to the counter. The shopkeeper cupped one ear and smiled. \"I am a bit deaf,\" he said. \"Shout nicely, and we shall get there.\"",
                "\"Vanilla and strawberry, please,\" said {M}. The shopkeeper leaned closer, one hand to his ear. \"Manilla?\" he said. \"That is a place, not an ice cream.\" \"VANILLA!\" shouted {P}. \"Vanilla it is,\" he said, grinning. \"And a straw hat?\" \"STRAWBERRY!\" shouted {M}, louder. \"You cannot eat a straw hat,\" he said. \"Sprinkles on top, please,\" said {M}. He cupped his ear again, looking puzzled. \"Wrinkles?\" he said. \"I have quite enough of those.\" \"SPRINKLES!\" shouted {P}, louder still. He finally understood and poured sprinkles all over the ice cream.",
                "\"Mango and chocolate, please,\" said {P}. The shopkeeper took a little dance step. \"Tango?\" he said. \"That is a dance, not an ice cream.\" \"MANGO!\" shouted {M}. \"Mango it is,\" he said, still grinning. \"And a clock?\" \"CHOCOLATE!\" shouted {P}, louder. \"It is not time for a clock,\" he said. \"A flake in it, please,\" said {P}. He looked out towards the sea. \"A lake?\" he said. \"We have only just come from the water.\" \"FLAKE!\" shouted {M}, louder still. He got a flake ready, like a little flag waiting to fly.",
                "Then they all ate their ice creams together in the sunshine. {M}, {P} and Sam's parents arranged for Sam to visit Mr Buttons the very next day.",
                "\"Goodbye, Sam,\" said {M}. \"Goodbye, Sam,\" said {P}. \"Goodbye,\" said Sam. \"Thank you for forgiving me.\" He waved until they could not see him any more.",
                "On the way back, they came to the signpost again. One sign said Sandy Cove. The other sign said Motor Boat. {M} followed the sign to take them to the motor boat. They passed the rock pool on the way. Clem walked sideways across it, with his claws up. {M} and {P} waved to him as they went by.",
                "By then the sky was turning pink. Mr Buttons was tucked safely under {P}'s arm, out in the open. They walked back to the boat and put on their life jackets. {P} started the engine, and they motored home. The harbour lights came nearer and nearer, and {P} yawned.",
                "At home, {M} and {P} were tired, and Mr Buttons was safe. {P} cuddled Mr Buttons as {Phe} was falling asleep. \"{M},\" mumbled {P}. \"Where did the magic come from today?\" {M} put {Mhis} finger to {Mhis} lips. \"{Mwhisper}\" {Mhe} whispered. But {P} did not hear {Mhim}. {PHe} was fast asleep. Sweet dreams, {M} and {P}. Goodnight."
            ]
        },
        teddy1c: {   // V4.187: Lost Teddy through the new mill, 1 child(ren) and 0 grown-up(s) - a retelling of the beach telling. Its own excellent story, built only with this cast shape (teddyCast187).
            label: "Lost Teddy (1 child)",
            emoji: "🧸",
            title: "{A} and the Lost Teddy",
            special187: true,
            part: "Finding Mr Buttons?",
            paras187: [
                "Once upon a time there was a {kidWordA} called {A}. {AHe} lived in a small house in a picturesque town that was close to the sea. The beach was a short walk from {Ahis} street. {AHe} liked to explore. {AHe} had had lots of adventures.",
                "{A} slept in the back bedroom. {AHe} was a tidy {kidWordA} and looked after {Ahis} things. {AHe} did not like anyone moving {Ahis} toys and books. If something got lost, {Ahe} was very unhappy.",
                "One morning, {A} decided to take Mr Buttons to the beach. He was {A}'s soft old teddy. He had only one button eye. {A} had been a bit quiet in the last few days. At the gate, {Ahe} stopped. \"I wish I had a best friend,\" {Ahe} said. {AHe} thought about swimming club, cubs, holidays and the park. \"I meet people doing things I like,\" {Ahe} said. \"One day, I will find one.\" \"One day,\" {Ahe} said again.",
                "{A} walked down to the beach. {AHe} carried Mr Buttons under one arm. The sea was flat and shining. Gulls called over the harbour wall. At the edge of the water, {A} paddled in the shallows. A wave rushed in bigger than the rest. It splashed right over Mr Buttons and soaked him through.",
                "So {A} decided to leave him on a warm flat rock to dry out. {AHe} would come back for him after the tour. {A} set him facing the sea, so he could watch the boats.",
                "{A} showed {Ahimself} around the beach. First came the rock pools. Huge rocks held the pools, colourful with green seaweed, grey brown limpets and red anemones. {AHe} looked carefully to see if there were any tiny fish. In one pool sat Clem the crab. He walked sideways across the pool, with his claws up. Then came the high cliffs, where gulls nested halfway up. Last came a cave in the cliffs. It was cool and dark inside. {A} wondered if pirates had ever hidden treasure in the cave.",
                "After the tour, {A} went back to the warm flat rock. To {Ahis} horror, Mr Buttons was gone. In his place was a shiny pebble. It lay there like a little thank-you. A row of small, childlike footprints went away across the sand. \"Somebody has taken Mr Buttons,\" said {A}. \"Let's find out who.\" \"I have to find him before bedtime,\" {Ahe} said. \"Tonight will feel all wrong without him.\"",
                "{A} knew a song that would help with a search. {AHe} called it a tiptoe song, but it was fun to chant it very loudly.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" chanted {A} very loudly. \"Who's got Mr Buttons in their house?\"",
                "{A} started the search. {AHe} followed the footprints past a rock pool and round the high cliffs. The footprints went on and on. \"Whoever took him walked this way,\" said {A}.",
                "{AHe} followed the footprints along a sandy path until it came to a junction. Here the path split two ways, and pointing the way was a signpost. {A} clicked {Ahis} fingers in time with the chanting. One sign said Mr Buttons. The other sign said Sandy Cove. \"Mr Buttons!\" said {A}. \"That is my way.\" {AHe} looked back once at the Sandy Cove sign. Another day would do.",
                "Then, in the shade of a big rock, {A} found a castle that someone had made. It was made of rocks, pebbles and seaweed. It was too small for a child. But it was just right for a teddy to stand in and defend. Inside it was a bed somebody had made, all soft and snug. It was just the right size for Mr Buttons. \"Somebody made this for Mr Buttons,\" said {A}. \"And not very long ago.\"",
                "{AHe} carried on chanting the song, very loudly. \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",
                "{A} looked at the footprints. \"Those are a child's footprints,\" {Ahe} said. \"And that castle and bed were just the right size.\" {AHe} thought hard. \"A child made that bed for Mr Buttons,\" {Ahe} said. \"And a child took him.\"",
                "{A} went on, still chanting the song. The footprints led straight to an old rowing boat on the beach.",
                "{AHe} looked inside the old rowing boat at once. Fast asleep inside was a child. He was giving Mr Buttons a great big hug. His breathing went in and out, in and out. {A} did not wake him at once. {AHe} sat down and waited. Soon he opened his eyes and saw {Ahim} waiting there.",
                "\"I'm sorry,\" he said. \"I am Sam. I have no friends. I wanted a cuddle. I left my shiniest pebble to say thank you. I made the castle and the bed for Teddy too. He was going to stand in it and defend it.\" {A} looked at Mr Buttons. Then {Ahe} looked at Sam. \"You should not have taken him,\" {Ahe} said. \"But I forgive you.\" Sam gave Mr Buttons one last squeeze. Then he gave him back to {A}. Mr Buttons was squeezed quite flat. Then he puffed himself slowly back up. Sam waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {A}.",
                "To celebrate getting Mr Buttons back, {A} started to sing a happy dance song. {A} and Sam got up to dance. They danced round and round. Sam was in the middle of it all. They bumped into each other and laughed. {A} was laughing so much {Ahe} struggled to stop.",
                "After the dance, breathless, they sat down in the sand for a rest. Sam came close beside {A}. \"Will you be my friend?\" Sam asked. {A} smiled all the way to {Ahis} ears. \"Yes,\" {Ahe} said. \"And will you be mine?\" \"I will,\" said Sam. They had chosen each other.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" they chanted very loudly. \"We found Mr Buttons, and we found a friend!\"",
                "Sam lived nearby in the town. Just then, Sam's parents came to find him, bringing an ice cream for him. \"Sorry we were so long,\" said Sam's mum. \"There was a long queue at the ice-cream place. The queue was long because it is hard to get the ice cream you want there. It was hard to make ourselves understood.\" \"Would you mind having this one, Sam?\" she said. \"We think it is raspberry nipple.\" \"Raspberry ripple?\" said {A}. Sam took it and had a lick. \"Raspberry ripple,\" he said. \"Just right.\" Sam's parents said the children could all have ice creams, and they walked to the shop together.",
                "The ice-cream shop was just a short walk away. The shopkeeper cupped one ear and smiled. \"I am a bit deaf,\" he said. \"Shout nicely, and we shall get there.\"",
                "\"Vanilla and strawberry, please,\" said {A}. The shopkeeper leaned closer, one hand to his ear. \"Manilla?\" he said. \"That is a place, not an ice cream.\" \"VANILLA!\" shouted Sam. \"Vanilla it is,\" he said, grinning. \"And a straw hat?\" \"STRAWBERRY!\" shouted {A}, louder. \"You cannot eat a straw hat,\" he said. \"Sprinkles on top, please,\" said {A}. He cupped his ear again, looking puzzled. \"Wrinkles?\" he said. \"I have quite enough of those.\" \"SPRINKLES!\" shouted Sam, louder still. He finally understood and poured sprinkles all over the ice cream.",
                "\"Mango and chocolate, please,\" said Sam. The shopkeeper took a little dance step. \"Tango?\" he said. \"That is a dance, not an ice cream.\" \"MANGO!\" shouted {A}. \"Mango it is,\" he said, still grinning. \"And a clock?\" \"CHOCOLATE!\" shouted Sam, louder. \"It is not time for a clock,\" he said. \"A flake in it, please,\" said Sam. He looked out towards the sea. \"A lake?\" he said. \"We have only just come from the water.\" \"FLAKE!\" shouted {A}, louder still. He got a flake ready, like a little flag waiting to fly.",
                "Then they all ate their ice creams together in the sunshine. Sam's parents arranged for the children to meet the very next day. \"Goodbye, Sam,\" said {A}. \"Goodbye,\" said Sam. \"Thank you for forgiving me.\" He waved until {A} could not see him any more.",
                "On the way back, {A} came to the signpost again. One sign said Sandy Cove. The other sign said Home. {AHe} clicked {Ahis} fingers in time with {Ahis} walking. Then {Ahe} followed the Home sign. {AHe} passed the rock pool on the way. Clem walked sideways across it, with his claws up. {A} waved to him as {Ahe} went by.",
                "By then the sky was turning pink. Mr Buttons was tucked safely under {A}'s arm. {A} walked home through the town. The harbour lights came on behind {Ahim}, and {Ahe} yawned.",
                "{A} was tired, and Mr Buttons was safe. {AHe} climbed into bed. {A} cuddled Mr Buttons as {Ahe} was falling asleep. \"Where did the magic come from today?\" {Ahe} mumbled. Nobody answered. {AHe} was already fast asleep. Sweet dreams, {A}. Goodnight."
            ]
        },
        teddy1a: {   // V4.187: Lost Teddy through the new mill, 0 child(ren) and 1 grown-up(s) - a new story, teddy kept since childhood. Its own excellent story, built only with this cast shape (teddyCast187).
            label: "Lost Teddy (1 grown-up)",
            emoji: "🧸",
            title: "{M} and the Lost Teddy",
            special187: true,
            part: "Finding Mr Buttons?",
            paras187: [
                "Once upon a time there was a grown-up called {M}. {MHe} lived in a small house in a picturesque town that was close to the sea. {MHe} liked to explore. {MHe} had had lots of adventures.",
                "{M} always wore a {Mdress}. Some people thought that {Mhe} might be a {MkindLow}. {M} would not say, but magic seemed to follow {Mhim}.",
                "{M} had a teddy called Mr Buttons. He was {M}'s soft old teddy, and he had only one button eye. {M} had kept him since {Mhe} was a {kidWordM}. When thunder used to frighten {M}, {Mhe} would hold Mr Buttons' paw under the blanket. Mr Buttons never complained. He simply stayed close until morning.",
                "One morning, {M} decided to go to the beach. {MHe} decided to take Mr Buttons. {MHe} tucked him under {Mhis} coat. \"People might laugh at a grown-up with a teddy,\" {Mhe} said. {MHe} practised a brave face in the mirror.",
                "At the town harbour, tied to the harbour wall, floated {M}'s motor boat. {MHe} was going to use it to go to the beach. It was an unusual way to travel, but it was fun. {MHe} put on {Mhis} life jacket. Nobody would climb aboard without one. Then {Mhe} jumped into the boat and started the engine.",
                "It was quite noisy in the boat. The engine went phut, phut, phut, and the sea crashed against the side as the boat cut through the waves. Seagulls called overhead. Once, a dolphin leapt out of the water beside {Mhim}. It made a big splash as it went back in. The water splattered over the boat and soaked Mr Buttons. The beach grew nearer. After a little while, the boat bumped against the sand. {M} jumped into the water and pulled the boat up onto the sand. Then {Mhe} stepped onto the beach.",
                "Mr Buttons had been soaked by the dolphin's splash. So {M} decided to leave him in the boat to dry out. {MHe} set him facing the sea, so he could watch the boats. {MHe} would come back for him after the tour.",
                "{M} showed {Mhimself} around the beach. First came the rock pools. Huge rocks held the pools, colourful with green seaweed, grey brown limpets and red anemones. {MHe} looked carefully to see if there were any tiny fish. In one pool sat Clem the crab. He walked sideways across the pool, with his claws up. Then came the high cliffs, where gulls nested halfway up. Last came a cave in the cliffs. It was cool and dark inside. {M} wondered if pirates had ever hidden treasure in the cave.",
                "After the tour, {M} went back to the boat. To {Mhis} horror, Mr Buttons was gone. In his place was a shiny pebble. It lay there like a little thank-you. A row of small, childlike footprints went away from the boat. \"Somebody has taken Mr Buttons,\" said {M}. \"Let's find out who.\" \"I have to find him before bedtime,\" {Mhe} said. \"Tonight will feel all wrong without him.\"",
                "{M} knew a song that would help with a search. {MHe} called it a tiptoe song, but it was fun to chant it very loudly.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" chanted {M} very loudly. \"Who's got Mr Buttons in their house?\"",
                "{M} started the search. {MHe} followed the footprints past a rock pool and round the high cliffs. The footprints went on and on. \"Whoever took him walked this way,\" said {M}.",
                "{MHe} followed the footprints along a sandy path until it came to a junction. Here the path split two ways, and pointing the way was a signpost. {M} clicked {Mhis} fingers. One sign said Mr Buttons. The other sign said Sandy Cove. \"Mr Buttons!\" said {M}. \"That is my way.\" {MHe} looked back once at the Sandy Cove sign. Another day would do.",
                "Then, in the shade of a big rock, {M} found a castle that someone had made. It was made of rocks, pebbles and seaweed. It was too small for a child. But it was just right for a teddy to stand in and defend. Inside it was a bed somebody had made, all soft and snug. It was just the right size for Mr Buttons. \"Somebody made this for Mr Buttons,\" said {M}. \"And not very long ago.\"",
                "{MHe} carried on chanting the song, very loudly. \"Tiptoe, tiptoe, quiet as a mouse, who's got Mr Buttons in their house?\"",
                "{M} looked at the footprints. \"Those are a child's footprints,\" {Mhe} said. \"And that castle and bed were just the right size.\" {MHe} thought hard. \"A child made that bed for Mr Buttons,\" {Mhe} said. \"And a child took him.\"",
                "{M} went on, still chanting the song. The footprints led straight to an old rowing boat on the beach.",
                "{MHe} looked inside the old rowing boat at once. Fast asleep inside was a child. He was giving Mr Buttons a great big hug. His breathing went in and out, in and out. {M} did not wake him at once. {MHe} sat down and waited. Soon he opened his eyes and saw {Mhim} waiting there.",
                "\"I'm sorry,\" he said. \"I am Sam. I have no friends. I wanted a cuddle. I left my shiniest pebble to say thank you. I made the castle and the bed for Teddy too. He was going to stand in it and defend it.\" {M} looked at Mr Buttons. Then {Mhe} looked at Sam. \"You should not have taken him,\" {Mhe} said. \"But I forgive you.\" Sam gave Mr Buttons one last squeeze. Then he gave him back to {M}. Mr Buttons was squeezed quite flat. Then he puffed himself slowly back up. Sam waved at Mr Buttons. Mr Buttons waved back with one floppy arm. \"A cuddle lent is a friend made,\" said {M}.",
                "To celebrate getting Mr Buttons back, {M} started to sing a happy dance song. Sam got up to dance. {M} and Sam danced round and round. Sam was in the middle of it all. They bumped into each other and laughed. {M} held Mr Buttons high as {Mhe} danced. Nobody laughed unkindly.",
                "After the dance, breathless, they sat down in the sand for a rest. Sam came close beside {M}. \"Will you be my friend?\" Sam asked. {M} smiled all the way to {Mhis} ears. \"Yes,\" {Mhe} said. \"And will you be mine?\" \"I will,\" said Sam. They had chosen each other.",
                "\"Tiptoe, tiptoe, quiet as a mouse,\" they chanted very loudly. \"We found Mr Buttons, and we found a friend!\"",
                "Sam lived nearby in the town. Just then, Sam's parents came to find him, bringing an ice cream for him. \"Sorry we were so long,\" said Sam's mum. \"There was a long queue at the ice-cream place. The queue was long because it is hard to get the ice cream you want there. It was hard to make ourselves understood.\" \"Would you mind having this one, Sam?\" she said. \"We think it is raspberry nipple.\" \"Raspberry ripple?\" said {M}. Sam took it and had a lick. \"Raspberry ripple,\" he said. \"Just right.\" \"This is our rowing boat,\" said Sam's dad. \"I like it,\" said {M}. {MHe} pointed. \"And over there is my motor boat.\" {M} and Sam's parents started talking about boats.",
                "{M} said ice creams were called for. The ice-cream shop was just a short walk away. Sam went with {M} to the counter. The shopkeeper cupped one ear and smiled. \"I am a bit deaf,\" he said. \"Shout nicely, and we shall get there.\"",
                "\"Vanilla and strawberry, please,\" said {M}. The shopkeeper leaned closer, one hand to his ear. \"Manilla?\" he said. \"That is a place, not an ice cream.\" \"VANILLA!\" shouted Sam. \"Vanilla it is,\" he said, grinning. \"And a straw hat?\" \"STRAWBERRY!\" shouted {M}, louder. \"You cannot eat a straw hat,\" he said. \"Sprinkles on top, please,\" said {M}. He cupped his ear again, looking puzzled. \"Wrinkles?\" he said. \"I have quite enough of those.\" \"SPRINKLES!\" shouted Sam, louder still. He finally understood and poured sprinkles all over the ice cream.",
                "\"Mango and chocolate, please,\" said Sam. The shopkeeper took a little dance step. \"Tango?\" he said. \"That is a dance, not an ice cream.\" \"MANGO!\" shouted {M}. \"Mango it is,\" he said, still grinning. \"And a clock?\" \"CHOCOLATE!\" shouted Sam, louder. \"It is not time for a clock,\" he said. \"A flake in it, please,\" said Sam. He looked out towards the sea. \"A lake?\" he said. \"We have only just come from the water.\" \"FLAKE!\" shouted {M}, louder still. He got a flake ready, like a little flag waiting to fly.",
                "Then they all ate their ice creams together in the sunshine. {M} and Sam's parents arranged for Sam to visit Mr Buttons the very next day.",
                "\"Goodbye, Sam,\" said {M}. \"Goodbye,\" said Sam. \"Thank you for forgiving me.\" He waved until {M} could not see him any more.",
                "On the way back, {M} came to the signpost again. One sign said Sandy Cove. The other sign said Motor Boat. {MHe} followed the sign to take {Mhimself} to the motor boat. {MHe} passed the rock pool on the way. Clem walked sideways across it, with his claws up. {M} waved to him as {Mhe} went by.",
                "By then the sky was turning pink. Mr Buttons was tucked safely under {M}'s arm, out in the open. {MHe} walked back to the boat and put on {Mhis} life jacket. {MHe} started the engine and motored home. The harbour lights came nearer and nearer, and {Mhe} yawned.",
                "At home, {M} was tired, and Mr Buttons was safe. {MHe} climbed into bed. {M} cuddled Mr Buttons as {Mhe} was falling asleep. \"Where did the magic come from today?\" {Mhe} mumbled. {MHe} put {Mhis} finger to {Mhis} lips. \"{Mwhisper}\" {Mhe} whispered to Mr Buttons. Mr Buttons did not answer. {MHe} was already fast asleep. Sweet dreams, {M}. Goodnight."
            ]
        },
        crown: {
            label: "The Lost Crown",
            emoji: "👑",
            title: "{Name} and the Lost Crown",
            start: [
                "A royal messenger came running by, all out of breath. \"The King has lost his crown!\" he puffed. \"And tonight is the royal party! Without a crown, how will anyone know he's the King?\" \"We'll help you find it,\" said {Name}.",
                "There was a great commotion by {spot1}. The King was standing there in his dressing gown, looking very worried. \"My crown!\" he cried. \"I put it down for just one moment, and now it's gone!\" \"Don't worry,\" said {Name}. \"We'll help you find it.\""
            ],
            search: [
                "{Name} looked by {spot2}, but there was only a sleepy beetle. {Name} looked by {spot3}, but there was only an odd sock. \"Where can a crown be?\" said {Name}. \"Crowns are big and shiny. Someone must have seen it.\"",
                "Then {friend} noticed something: a trail of tiny golden sparkles, leading away towards {high}. \"Crowns leave sparkles,\" whispered {friend}. \"Let's follow them.\" And from somewhere up at {high} came the faintest little sound. Cheep, cheep, cheep, like somebody very small, asking for breakfast."
            ],
            helper: [
                "{helper} had seen the trail too. \"Shiny things have been going up all evening,\" {hshe} said. \"A button off my line. A spoon off my step. A shiny ring-pull. All were taken, all upwards. I never saw what took them.\" \"Shiny things going up, and cheeping at the top!\" said {Name}. \"Something that flies has been collecting shiny things, and a crown is the shiniest thing of all. A bird! A bird has carried it up to {high}, and the cheeping is her babies!\" \"My button, my spoon, and now the King's crown,\" said {helper}. \"Everything that shines, she takes it up there. Whatever can she be doing with it all?\""
            ],
            solve: [
                "There, at {high}, was the crown, upside down. Three baby birds were tucked up cosily inside it. It was like a little golden nest. \"Oh!\" whispered {Name}. \"We mustn't wake them.\" So everyone helped build a new nest, soft and snug. They built it out of all the softest things they could find. Gently, gently, they moved the baby birds into it. Then they carried the crown back to the King. \"Thank you!\" said the King. And he put it on, a little bit wonky, with one small feather still stuck to it. Far away, at {high}, the mother bird came home. She came home to a brand-new nest. She sang a little thank-you song. The song floated all the way down. \"It was a nest first,\" said {Name}. \"That's the best kind of crown.\"",
                "So up they climbed, all the way to {high}. There they found the crown. Three baby birds were fast asleep inside it. They carried it back very carefully, birds and all. The King peeped in, and smiled. \"Well,\" he whispered, \"they need it more than I do tonight.\" So he wore a crown of flowers to the royal party instead. He said it was the comfiest crown he had ever worn. And the mother bird came fluttering after them. She settled in the crown beside her babies, and sang a little thank-you song. \"It was a nest first,\" said {Name}. \"That's the best kind of crown.\""
            ],
            step: "a tiny golden feather, floating down from {high}",
            steps: [
                "a tiny golden feather, floating down from {high}",
                "some tiny bird footprints, leading away towards {high}"
            ],
            setback: [
                "Then {Name} saw something gold and shiny by {spot1}. \"The crown!\" {he} cried, and ran to look. But it was only a shiny bottle top, winking in the light. \"Oh,\" said {Name}. \"Not this time.\"",
                "Time was running out. The royal party would start soon, and the King couldn't go without his crown. {Name} took a deep breath. \"We won't give up,\" {he} said. \"Crowns don't just disappear.\"",
                "Just then, the party bells began to ring, far away. \"Oh no,\" said {Name}. \"The royal party is starting, and the King still has no crown!\""
            ],
            alone: {
                search: [
                    "{Name} looked by {spot2}, but there was only a sleepy beetle. {Name} looked by {spot3}, but there was only an odd sock. \"Where can a crown be?\" said {Name}. \"Crowns are big and shiny. Someone must have seen it.\"",
                    "Then {Name} noticed something: a trail of tiny golden sparkles, leading away towards {high}. \"Crowns leave sparkles,\" whispered {Name}. \"Let's follow them.\" And from somewhere up at {high} came the faintest little sound. Cheep, cheep, cheep, like somebody very small, asking for breakfast."
                ]
            },
            plot2: {
                title: "{Name} and the Crown in the Cake",
                start: [
                    "\"Oh dear, oh dear!\" The King came hurrying by, with his slippers on the wrong feet. \"My crown has gone!\" he cried. \"I was helping the Royal Cook make the cake. The cake was for tonight's royal party. When I looked up, it wasn't on my head any more!\" \"Don't worry,\" said {Name}. \"We'll help you find it.\"",
                    "The King was in a terrible fluster. \"My crown!\" he cried. \"I had it this morning, when I was stirring the royal cake mixture. And now it's gone, and the royal party is tonight!\" \"Don't worry,\" said {Name}. \"We'll help you find it.\""
                ],
                search: [
                    "{Name} looked by {spot2} and round {spot3}. No crown anywhere. But there was something else: a little trail of floury footprints. \"Those are the King's footprints,\" said {Name}. \"He was stirring the mixture, so his slippers will be floury too. Let's see where he's been today.\"",
                    "The floury footprints went this way and that, all the way to the royal kitchen. It was warm, and smelled of sugar and lemons. In the middle of the table sat a great big cake. The cake was cooling. \"Mmm,\" said {Name}. \"But still no crown.\""
                ],
                setback: [
                    "{Name} spotted something gold by {spot1}. \"The crown!\" But no, it was only the King's golden spoon, all sticky with cake mixture. \"Well,\" said {Name}, \"at least we know he came this way.\"",
                    "Tick, tock, went the royal clock. Soon the royal party would begin. \"We must keep looking,\" said {Name}. \"A King without a crown is like a cake without candles.\""
                ],
                helper: [
                    "{helper} was helping in the royal kitchen. \"Funny thing,\" {hshe} said. \"When this cake went into the oven, it made a great big CLONK. And it's ever so heavy. See for yourself.\""
                ],
                solve: [
                    "{helper} tried to lift the cake. It was as heavy as a sack of potatoes! \"I think,\" said {Name} slowly, \"the crown is inside the cake!\" So the Royal Cook cut it open, very carefully. There, right in the middle, was the King's crown. It was covered in crumbs. The King laughed so much that his tummy wobbled. He brushed off the crumbs, and put the crown on. Then he said, \"From now on, there will always be a surprise in the royal cake!\"",
                    "{Name} tapped the cake. Clink, clink! \"Cakes don't go clink,\" said {Name}. So the Royal Cook cut a slice. There was the crown, golden and crumby, baked right in the middle. \"It must have fallen into the mixture while I was stirring!\" said the King. Everyone laughed and laughed. The King put on his crown, a little bit sticky. At the royal party, everyone had a slice of the famous Crown Cake."
                ],
                step: "where the floury footprints went next",
                steps: ["where the floury footprints went next"],
                stay: true,
                places: ["palace", "castle", "fairyland", "pudding", "giantland"],
                refrain: [
                    "\"Flour and sugar, butter and eggs,\" said {Name}. \"Where did that crown go, on its little legs?\"",
                    "\"Flour and sugar, butter and eggs,\" said {Name}, puzzled. \"Where did that crown go, on its little legs?\"",
                    "\"Flour and sugar, butter and eggs,\" laughed {Name}, \"and a golden crown that didn't have legs!\""
                ],
                arriveLast: true,
                avoid: "crown wobbled|In the royal kitchen, the cook|fork in the path|which way",
                hard: "The footprints went everywhere, and the party was nearly starting.",
                part: "The crown in the cake?",
                solveTags: [
                    [],
                    ["party", "picnic"]
                ],
                strong: "\"I'll look up high,\" said {Name}. With {his} super strength, {he} lifted the King up, gently, gently. The King could peep on top of the tallest cupboard. \"Not here,\" said the King. \"But thank you for the lift!\"",
                helperKnown: null,
                helperKnownIf: null,
                solveByStep: null
            },
            strong: "\"I'll look underneath,\" said {Name}. With {his} super strength, {he} lifted {heavy}, as easily as a feather. Underneath were some tiny bird footprints. The footprints led away, towards {high}!",
            avoid: "crown wobbled|fork in the path|which way",
            refrain: [
                "\"Shiny, shiny, golden crown,\" said {Name}. \"Where are you? Are you upside down?\"",
                "\"Shiny, shiny, golden crown,\" sang {NameAll}. \"Where are you? Are you upside down?\"",
                "\"Shiny, shiny, golden crown,\" laughed {NameAll}. \"With a feather on top, and the right way round!\""
            ],
            hard: "The party was nearly starting, and still there was no crown.",
            part: "Finding the crown?",
            waitFor: "to find the crown",
            searchAltIf: "{high}",
            searchAlt: [
                null,
                null
            ],
            helperKnownIf: "bottle top",
            helperKnown: "{helper} came along, and looked up at {high}, and smiled. \"I know who lives up there,\" {hshe} said. \"A mother bird, with three little babies in her nest.\" \"Then the cheeping is her babies!\" said {Name}. \"And the bottle top: she's been collecting shiny things for her nest. A crown is the shiniest thing of all!\" \"Well, I never,\" said {helper}, laughing.",
            solveByStep: [
                ["a tiny golden feather, floating down from {high}", "So up they climbed, all the way to {high}. There they found the crown. Three baby birds were fast asleep inside it. They carried it back very carefully, birds and all. {Name} tucked the tiny golden feather gently in, beside the babies. The feather would keep them cosy on the way. The King peeped in, and smiled. \"Well,\" he whispered, \"they need it more than I do tonight.\" So he wore a crown of flowers to the royal party instead. He said it was the comfiest crown he had ever worn. And the mother bird came fluttering after them. She settled in the crown beside her babies, and sang a little thank-you song. \"It was a nest first,\" said {Name}. \"That's the best kind of crown.\""]
            ],
            searchAltNeeds: "footprints|feather|sparkle|trail"
        },
        egg: {
            label: "The Mystery Egg",
            emoji: "🥚",
            title: "{Name} and the Mystery Egg",
            start: [
                "By {spot1}, {Name} found an egg. It was big, as big as a football, speckled blue and gold, and warm. \"Whose egg is this?\" wondered {Name}. Just then, it gave a little wobble.",
                "Hidden by {spot1}, all on its own, was a big speckled egg. It was blue and gold, and as warm as toast. \"It needs looking after,\" said {Name}, and picked it up, very, very gently."
            ],
            search: [
                "{Name} wrapped the egg in a soft scarf, to keep it warm. {Name} carried it carefully, carefully. That is the way you carry something very precious. Every now and then, it gave a little tap from the inside: tap, tap, tap.",
                "{He} asked everyone {he} met: \"Is this your egg?\" But nobody had lost an egg. And once, from far away, there came a long, gentle call. But nobody could say what had made it. Then the egg wobbled and rocked, and a tiny crack appeared."
            ],
            helper: [
                "{helper} took one look and stopped. \"It was tapping a moment ago,\" {hshe} said, \"while you stood still, holding it. For me, bustling up, not a tap.\" \"It taps when I'm still,\" said {Name}. \"It doesn't want to be carried about and asked about. It wants us to take it back to where she left it, and stay there, warm and quiet. Then she can find it.\" \"Telling us the plan all along, in taps,\" said {helper}. Back they went, step by careful step. Then they settled down in the very place where the egg had lain.",
                "{helper} came hurrying over. \"Something great and big has been going round and round {place}, calling and calling, and looking down.\" \"She's looking here!\" said {Name}. \"Then we don't take the egg to her. We take it back to where she left it. We stay there, warm and quiet, and let her find us.\" \"And there she hasn't looked,\" said {helper}, \"because that was where it was empty.\" Back they went, step by careful step. Then they settled down in the very place where the egg had lain."
            ],
            solve: [
                "Far off, a call came, nearer than the last. So {tThey} stayed, warm and quiet and still. Tap, tap, tap. Then: crack... crack... CRACK! Out popped a tiny dragon, green and gold, with little wings and big, sleepy eyes. It gave a tiny, happy hiccup, and out came a puff of warm, sparkly smoke. \"Hello, little one,\" whispered {Name}. Then, from far away, came a gentle call, and a big, kind mother dragon came gliding down. \"My baby!\" she said. \"Thank you for keeping my egg safe.\" And the little dragon snuggled under her wing, happy and home. \"We stayed where we could be found,\" said {Name}.",
                "Far off, a call came, nearer than the last. So {tThey} stayed, warm and quiet and still. Tap, tap, tap. Then: crack... crack... CRACK! Out tumbled a tiny baby dinosaur, with a stubby tail and the softest little squeak. It squeaked at its own tail, and jumped. It blinked, and snuggled into the scarf. Just then, the ground went thump, thump, and a big, gentle mother dinosaur came looking for her baby. She nuzzled the little one, and gave everyone a big, grateful nuzzle too. \"Thank you for looking after my egg,\" she rumbled softly. \"We stayed where we could be found,\" said {Name}."
            ],
            step: "a great big footprint, right beside where the egg had been lying",
            steps: [
                "a great big footprint, right beside where the egg had been lying",
                "more of the great big footprints, leading away"
            ],
            setback: [
                "The egg was getting colder. \"Oh no,\" said {Name}. \"It needs to stay warm.\" So {he} hugged it close, and {tEggCosy}. But still nobody knew whose egg it was.",
                "Then the egg went very quiet and very still, and didn't tap at all. \"Oh dear,\" whispered {Name}. \"Are you all right in there?\" {He} held it close, and waited, and waited, and then, tap! There it was again."
            ],
            refrain: [
                "The egg gave a tiny tap from the inside. \"Tap, tap, tap, who's in there?\" whispered {Name}. \"Tap, tap, tap, we'll take good care!\"",
                "\"Tap, tap, tap, who's in there?\" whispered {Name}, holding the egg close. \"Tap, tap, tap, we'll take good care!\"",
                "\"Tap, tap, tap,\" whispered {Name}, \"and now we know who's in there!\""
            ],
            strong: "The egg was heavy. But {Name} carried it as easily as a feather. {Name} used {his} super strength. {Name} held it safe and steady, gently, gently, all the way.",
            hard: "The egg was getting colder, and still nobody knew whose it was.",
            part: "When the egg hatched?",
            fly: "{Name} flew up high, and from up there, {he} heard something: a long, gentle call, far, far away. \"I think someone is looking for this egg,\" {he} said, floating back down.",
            waitFor: "the egg to hatch"
        },
        christmas: {
            label: "Christmas Eve",
            emoji: "🎄",
            title: "{Name} and the Missing Bell",
            start: [
                "It was Christmas Eve, and something wonderful had happened. Father Christmas's sleigh had stopped {inPlace} for a little rest! But Father Christmas was looking worried. \"My sleigh has twelve silver bells,\" he said. \"And my reindeer can only fly when all twelve are jingling. Let's count them.\" So {Name} counted: one, two, three, all the way up to eleven. \"Eleven!\" said {Name}. \"One bell is missing!\"",
                "Late on Christmas Eve, there was a jingle and a whoosh, and Father Christmas's sleigh landed softly {inPlace}. \"Oh dear, oh dear,\" said Father Christmas. \"One of my twelve silver bells has fallen off, and without all twelve, my reindeer can't fly. And there are still so many presents to deliver!\""
            ],
            search: [
                "{Name} looked all around {place}, by {spot1} and behind {spot2}, listening hard for a jingle. But the little silver bell was nowhere to be seen."
            ],
            setback: [
                "They heard a clink, and hurried over. But it wasn't the bell at all. It was only a little stone, rolling and clinking along. \"Oh,\" sighed {Name}. \"Not this time.\"",
                "Then the reindeer began to stamp their hooves. \"We must hurry,\" said Father Christmas, looking at his big pocket watch. \"There are children all over the world waiting for their presents, and the night won't last for ever.\"",
                "Then Father Christmas sneezed: ATCHOO! He sneezed so loudly that all the reindeer jumped. For a moment, nobody could hear the jingle at all. \"Oh dear, sorry,\" said Father Christmas. \"Let's listen again, very, very carefully.\""
            ],
            helper: [
                "{helper} came to see what all the jingling was about. \"A missing bell?\" {hshe} said. \"Then listen. Every time you sing your little song, something answers, very faint, and when you stop, it stops.\" \"It answers my singing!\" said {Name}. \"It has been ringing back all along, only too quietly to follow. If we all sing, loud and merry, it won't be able to help joining in!\" \"Answering one small voice all night,\" said {helper}. \"Wait till it hears everybody.\"",
                "{helper} came hurrying over. \"I heard a little jingle a moment ago,\" {hshe} said, \"and every time somebody laughed, it jingled too. And when we all went quiet, to listen, it went quiet too.\" \"It jingles when we're happy and stops when we're still!\" said {Name}. \"It doesn't want to be found. It wants to join in! Let's sing, and it will ring right back!\" \"Quiet when we're quiet, merry when we're merry,\" said {helper}. \"It's not lost. It's shy.\""
            ],
            solve: [
                "So {tEvery} sang a happy Christmas song, as loud and as merry as could be. And from {snug} came an answer: jingle, jingle, jingle! There was the little silver bell, tucked right inside. {Name} carried it back. Father Christmas tied it onto the sleigh. Father Christmas counted: one, two, three, all the way to twelve. The twelfth bell rang one extra jingle, as if to say, \"Here!\" All twelve bells jingled at once, and the reindeer leapt into the sky. \"Merry Christmas!\" called Father Christmas, waving, as the sleigh flew high over {place}. \"And thank you!\" \"Sing first,\" said {Name}, \"and lost things sing back.\"",
                "So {tEvery} sang a happy Christmas song, and clapped along. Jingle, jingle, jingle! The sound came from {snug}, and there was the little silver bell, ringing all by itself. {Name} picked it up, very gently, and gave it back. Father Christmas tied it on, and all twelve bells jingled together. \"Ho ho ho!\" he laughed. \"Now we can fly!\" And before he went, he gave {Name} a hug. \"Thank you,\" he said. \"Christmas is all about helping each other, and you helped me most of all.\" \"Sing first,\" said {Name}, \"and lost things sing back.\""
            ],
            steps: ["a red ribbon from the sleigh, the very one that had held the bell"],
            solveByStep: [
                ["a red ribbon from the sleigh, the very one that had held the bell", "So {tEvery} sang a happy Christmas song, and clapped along. Jingle, jingle, jingle! The sound came from {snug}, and there was the little silver bell, ringing all by itself. {Name} tied it back onto the sleigh with the red ribbon. The bow was big and beautiful, just where it belonged. Father Christmas counted: one, two, three, all the way to twelve! All twelve bells jingled together, and the reindeer leapt into the sky. \"Merry Christmas!\" called Father Christmas, waving, as the sleigh flew high over {place}. \"And thank you!\" \"Sing first,\" said {Name}, \"and lost things sing back.\""]
            ],
            refrain: [
                "\"Jingle, jingle, where can you be?\" sang {NameAll}. \"Little silver bell, come back to me!\"",
                "\"Jingle, jingle, where can you be?\" sang {Name}, a little bit louder. \"Little silver bell, come back to me!\"",
                "\"Jingle, jingle, now we can see,\" sang {Name}, \"twelve silver bells, as happy as can be!\""
            ],
            strong: "Father Christmas's sack of presents was very, very heavy. {Name} lifted it back onto the sleigh. {Name} used {his} super strength. {Name} lifted it as easily as a feather. \"Ho ho ho! Thank you!\" laughed Father Christmas.",
            fly: "{Name} flew up beside the sleigh. {Name} counted the bells, one by one. One, two, three, all the way up to eleven. \"Yes, one is definitely missing,\" {he} said, and floated gently back down.",
            hard: "The jingle was so tiny, and Christmas Eve was ticking by.",
            part: "Finding the bell?",
            waitFor: "the sleigh to fly",
            step: "a tiny jingle, somewhere close by",
            papa: "{papa} wrapped a warm scarf round the littlest reindeer's neck, puffing a bit. And {papaHe} gave every reindeer a pat. \"We'll find that bell,\" said {papa}. {papa} was a hero, as always."
        },
        easter: {
            label: "Easter Egg Hunt",
            emoji: "🐣",
            title: "{Name} and the Golden Egg",
            start: [
                "It was the evening of Easter Day. And the Easter Bunny had arrived {inPlace} for the Easter egg hunt. \"I have hidden seven painted eggs,\" she said, \"and one golden egg, for the littlest bunny of all. But oh dear! The golden one, I hid it somewhere special, and now I can't remember where!\"",
                "On the evening of Easter Day, {Name} found the Easter Bunny sitting {inPlace}, looking very puzzled. \"I hid eight eggs for the Easter egg hunt,\" she said. \"Seven are painted ones. One is a golden one, for my littlest bunny.\" The littlest bunny has been finding painted eggs all day. But nobody can find the golden egg, not even me!\""
            ],
            search: [
                "{Name} looked everywhere {inPlace}: by {spot1}, behind {spot2}, and in every nook and corner. {He} found a blue painted egg that somebody had already found, but no golden egg.",
                "Then {Name} had an idea. \"Let's ask the littlest bunny to help,\" {he} said. The littlest bunny was very small, with a very twitchy nose. She hopped along beside them, sniffing at everything."
            ],
            setback: [
                "Then {Name} spotted something golden, shining by {spot3}. \"There it is!\" {he} cried. But it was only a shiny yellow sweet wrapper, all crinkly and empty.",
                "Then the littlest bunny sat down with a bump, and her ears drooped. \"Maybe the golden egg is lost for ever,\" she sniffed. So {Name} gave her a gentle hug. \"We won't stop looking,\" {he} said. \"Not until we find it.\"",
                "Then the Easter Bunny counted the painted eggs that everyone had found: one, two, three, four, five, six. \"Six?\" she gasped. \"There should be seven! One painted egg is missing too!\" Everybody looked, and there it was, just rolled out and under the basket. \"Phew,\" laughed the Easter Bunny. \"Just the golden one, then.\""
            ],
            helper: [
                "{helper} came along, and listened to the whole story. \"The Easter Bunny always hides the best egg in the place she likes best herself.\" {HShe} said it with a twinkle. \"So where does a bunny like to be most of all?\"",
                "{helper} came by with a smile. \"I saw the Easter Bunny early this morning,\" {hshe} said, \"hopping about with something that sparkled. She looked very pleased with herself, and very sleepy. Now, where would a sleepy bunny go?\""
            ],
            helperFound: "{helper} came along, and smiled. \"You are on the right track,\" {hshe} said. \"The Easter Bunny always hides the best egg in the place she likes best herself. So think: where does a bunny like to be most of all?\"",
            solve: [
                "\"Somewhere cosy!\" said {Name}. \"Where a bunny would curl up for a nap!\" And {he} ran to {snug}, and peeped inside. There it was: the golden egg, shining like a little sun. {Name} carried it back very carefully. {He} gave it to the littlest bunny, whose ears went straight up with joy. Then the littlest bunny did something kind. The golden egg was made of chocolate, so she broke it into pieces, and shared it with everyone. \"Happy Easter!\" said the Easter Bunny.",
                "\"I know!\" said {Name}. \"Somewhere snug, for a sleepy bunny!\" And there, tucked away in {snug}, was the golden egg. {Name} gave it to the littlest bunny, who hugged it tight. \"Let's all share it,\" she said, and everyone had a little piece, even the Easter Bunny. \"The best eggs,\" said the Easter Bunny, \"are the ones we share.\""
            ],
            steps: ["a trail of tiny bunny footprints", "a little gold ribbon from the golden egg"],
            solveByStep: [
                [
                    "a little gold ribbon from the golden egg",
                    "\"Somewhere cosy!\" said {Name}. \"Where a bunny would curl up for a nap!\" And there, tucked away in {snug}, was the golden egg, shining like a little sun. {Name} tied the little gold ribbon back round it. {Name} tied it in a big, beautiful bow. {Name} gave it to the littlest bunny. The bunny's ears went straight up with joy. Then the littlest bunny shared it with everyone, a little piece each. \"Happy Easter!\" said the Easter Bunny."
                ]
            ],
            refrain: [
                "\"Hop, hop, hop, where can it be?\" said {Name}. \"Golden egg, golden egg, hiding from me!\"",
                "\"Hop, hop, hop, where can it be?\" said {Name}, hopping a little faster. \"Golden egg, golden egg, hiding from me!\"",
                "\"Hop, hop, hop, and now we can see,\" said {Name}, \"a golden egg, for sharing, you and me!\""
            ],
            fly: "{Name} flew up high and looked down over {place} for a glint of gold. But from up there, every bush and corner looked the same, and nothing shone. \"It must be tucked away somewhere,\" {he} said, and floated gently back down.",
            hard: "The golden egg was hidden so well, and the littlest bunny was getting sad.",
            part: "Finding the golden egg?",
            waitFor: "the golden egg to be found",
            step: "a trail of tiny bunny footprints",
            papa: "{papa} carried the basket for the found eggs, puffing a bit. {PapaHe} held it out, very steady. {PapaHe} held it out every time another painted egg was found. \"Nearly there,\" said {papa}. {papa} was a hero, as always."
        }
    },
    openings: [
        "{Name} lived in {homeFirst}. {He} liked to explore and had had lots of adventures. When {he} was on an adventure, {he} would often make up songs to sing in the bath afterwards.",   // V4.132: Laurence's opening line (2026-12-13) - the songs are planted before any adventure needs one, and the bath afterwards is the payoff; "far, far away" over the lane house is killed,   // V4.47: split for the 18-word rule of thumb (Laurence's second reader pass)   // V4.83: the named cast phrase - each descriptor group carries its own "called" (Laurence's reader pass), so the single trailing "called {Name}" no longer serves two kinds of people at once
        "In a quiet corner of the world, the stars came out early. There {a_heroNamedWas} {a_heroNamed}. {He} lived in {homeFirst}. {He} loved to have stories at bedtime.",   // V4.182: Laurence's opening shape fitted to every opening - who in one sentence, where they lived in the next, no stacked phrase and nothing said twice   // V4.47: split, same pass   // V4.83: the named cast phrase, as above (this opening's "named" gives way to the group's own "called")
        "The evening sky was turning pink. There {a_heroNamedWas} {a_heroNamed}. {He} lived in {homeFirst}. {He} {a_heroNamedWas} getting ready for an adventure.",   // V4.122: the pink sky stands over tonight's house, named - every opening now says where they live   // V4.47: split, same pass   // V4.83: the named cast phrase, as above   // V4.83: the verb takes the named cast's own agreement token - the template pass that once rewrote "{Name} was" for a group cannot see a verb standing after the named phrase, so the phrase carries its agreement with it (coverage I13)
        "Once upon a time, {Name} lived in {homeFirst}. {He} liked to explore and had had lots of adventures.",   // V4.182: the name-first form stands beside the there-were form below; the home phrase itself is Laurence's small house now   // V4.83: the named cast phrase, as above
        "{Name} lived in {homeFirst}. {He} liked to explore and had had lots of adventures. {He} loved to have stories at bedtime.",   // V4.122: Laurence's shape (2026-12-12) - who they are, where they live, and that they love to explore and go out on adventures; the red door is one rare home variant now, not every night's house
        "Once upon a time there {a_heroNamedWas} {a_heroNamed}. {He} lived in {homeFirst}. {He} liked to explore and had had lots of adventures.",   // V4.182: Laurence (2026-12-16) - once upon a time there were two girls called Frankie and Flora; they lived in a small house in a picturesque town that was close to the sea   // V4.122: the same shape with the named cast phrase, for a mixed party
        "{Name} lived in {homeFirst}. Every day was full of adventures. {He} loved to have stories at bedtime."   // V4.122: Laurence's shape, closing on the old first opening's last line
    ],
    vanEndings: [   // V4.122: a van night lands in the van - the opening planted tonight's bed, so the close tells the move out to it and sleeps there; the generic pool's "back home in the house, climbed into bed" would contradict it
        "Back home, {Name} brushed {his} teeth. Then out {tThey} went to the big white van. {Name} climbed into {bed}. {papa} climbed into {papaHis} bed in the van too. {gnPals}Outside, the stars twinkled. Inside, it was warm and quiet. {Name} closed {his} eyes and drifted off to sleep. Goodnight, {NameAll}.",
        "Home at last. {Name} put on {his} softest pyjamas. {He} brushed {his} teeth. Then out {tThey} went to the big white van. {Name} climbed into {bed}. {papa} climbed into {papaHis} bed in the van too. {Name} smiled, closed {his} eyes, and fell fast asleep. Sweet dreams, {NameAll}."
    ],
    vanGoodnight: [
        "Back home. {Name} snuggled into {bed}. {papa} snuggled into {papaHis} bed in the van too. {Name} closed {his} eyes. Goodnight, {NameAll}. Sweet dreams.",
        "That night, {Name} fell asleep in the big white van, dreaming of everything that had happened. Night night, {NameAll}."
    ],
    rest: [
        "After a while, {Name} sat down for a little rest. {He} had brought a snack in {his} pocket: a crunchy apple and two oat biscuits. {He} munched them slowly, and listened. {sound}",
        "{Name} stopped to look up at the sky. The first star of the evening was peeping out, small and bright. \"Hello, little star,\" said {Name}, and the star seemed to twinkle back.",
        "{Name} found a smooth, comfy spot and lay back for a moment. {He} watched the clouds drift by, slowly, slowly. They changed shape as they went: a sheep, a boat, a big soft pillow.",
        "On the way, {Name} hummed {his} favourite song, a soft little tune that went la-la-loo, la-la-lee. Everyone {he} passed smiled, and some of them hummed along."
    ],
    celebrate: [
        "{helperName} fetched warm milk with honey, tiny jam tarts, and a cake. The cake had a single candle. To celebrate, everyone had a little party. {helperName} made a speech, and everyone clapped. {Name} felt warm and happy right down to {his} toes. {naughtyJoin}",
        "\"Hooray!\" cheered everyone. {helperName} had a special badge{each} ready. It was shaped like a star, and said Kindest Friend. {Name} pinned {itThem} on proudly, and gave {helperName} a great big hug. {naughtyJoin}",
        "Everyone was so pleased. {helperName} hummed a tune. They danced a slow, happy dance together, round and round. Then they all sat down in a circle, feeling cosy and tired. {naughtyJoin}"
    ],
    // V4.08: the helper's goodnight names nobody (Muse takeover): "Goodnight, {NameAll}" addressed the children only while a grown-up who came along stood beside them and joined the reply.
    goingHome: [
        "Now it was getting late. The sky was dark and full of stars. {NameAll} said goodbye to {helper}. Then {tThey} set off for {home}, yawning big, big yawns. {naughtyBye}",   // V4.101: cut into pieces, one idea to a sentence (Laurence's set-off ruling, the same fault class as the den's long set-off sentence) - lateness, sky, goodbye and setting off each stand alone
        "Now it was getting late. \"Goodnight,\" said {helper}. \"Goodnight,\" said {Name}. Then {tThey} went slowly home to {home}. The sky was full of sleepy stars. {naughtyBye}",   // V4.101: the goodnights and the going home are separate sentences now, not one long form
        "A soft, silvery light lit the way home. {Name} waved goodbye to {place}. \"We'll come back another day,\" {Name} promised. {naughtyBye}"
    ],
    sleepy: [
        "Shall we get sleepy too, just like {Name}? Let's take a big, slow breath in... and let it out, nice and slow. And another one... in... and out. Let your arms go soft and floppy, and your toes go warm and heavy.",
        "Let's count the stars with {Name}, slowly, slowly. One... two... three... four... five. Each star is a little bit sleepier than the one before.",
        "Listen to the quiet. Can you hear it? The whole world is settling down to sleep. The birds were in their nests. The fish were in {water}. The little mice were in their holes. All were curled up, cosy and warm."
    ],
    endings: [
        "{Name} got back home to {home}. {He} had a warm drink. {He} brushed {his} teeth. Then {he} snuggled down into {bed}. {friendBed} {Name} thought about all the lovely things that had happened that day. {His} eyes grew heavy... and heavier... and soon {Name} was fast asleep, dreaming happy dreams. Goodnight, {NameAll}.",
        "{Name} got home to {home}. Everything was warm and still. {He} put on {his} softest pyjamas. Then {he} climbed into {bed}. {friendBed} \"What a night,\" {Name} yawned. \"Tomorrow, we'll have another adventure.\" And with a smile, {Name} closed {his} eyes and drifted off to sleep.",
        "Home at last. {Name} snuggled down in {bed}. {He} pulled the covers up to {his} chin. {friendBed} Outside, the stars twinkled, and the night was quiet and still. {Name} took a deep breath in, and a long breath out, and fell fast asleep. Sweet dreams, {NameAll}.",
        "{Name} tiptoed into {home}. Then {he} climbed into {bed}. {friendBed} Everything was quiet. The moon peeped in through the window, and {Name} whispered, \"Night night, Moon. Night night, stars. Night night, everyone.\" And then {he} was fast asleep. Goodnight, {NameAll}.",
        "{Name} got home to {home}. The house was warm and quiet. Everything was just where it should be. {He} climbed into {bed}. {He} snuggled down. {gnPals}{friendBed} {Name} thought about the adventure, and all the friends in it, and smiled. {His} eyes grew heavy... and heavier... and soon {Name} was fast asleep. Goodnight, {NameAll}.",   // V4.44: P2 - a spoken goodnight for everyone who came home (the polish study): {gnPals} names the grown-up and the friend, or is nothing when neither is there
        "{Name} got back home to {home}. {He} climbed into {bed}. {He} pulled the covers up, cosy and warm. {gnPals}{friendBed} Outside the window, the moon shone in, soft and silvery. {Name} gave one last, happy sigh, and closed {his} eyes, and drifted off to sleep. Goodnight, {NameAll}."   // V4.44: P2, the second of the pair
    ],
    friends: {
        unicorn: {
            label: "Unicorn",
            emoji: "🦄",
            name: "Sparkle",
            pron: "she",
            kind: "a little unicorn",
            full: "{a_friend} called {friendName}",   // V4.47: the rainbow mane moved into 'about' below - the friend-intro sentence carrying it ran to 27 words with a trailing second "with" (Laurence's second reader pass)
            hello: "tossed {fhis} rainbow mane happily",
            skill: [
                "\"Climb on my back,\" said {friend}. {Name} held on to {fhis} soft mane. {friend} trotted along so smoothly that it felt like floating. Clip, clop, clip, clop."
            ],
            bed: "{friend} curled up at the foot of the bed, {fhis} silver horn glowing softly, like a night-light.",   // V4.86: the glow stays with the horn her introduction gave her - the mane never glowed (Laurence's second Treasure Hunt pass: the introduction is the fact, closes follow it)
            about: "{friend} had a mane of every colour of the rainbow. {FHe} had a silver horn that glowed softly in the dark. And wherever {fhe} trotted, tiny rainbows sprang up behind {fhim}."   // V4.47: the mane lives here now, in short sentences (see 'full' above)
        },
        puppy: {
            label: "Dog",
            emoji: "🐶",
            name: "Daisy",
            pron: "she",
            kind: "a waggy little dog",
            full: "{a_friend} called {friendName}",
            hello: "wagged {fhis} tail so hard that {fhis} whole body wiggled",
            skill: [
                "{friend} put {fhis} nose down and sniffed. Sniff, sniff, sniff. {FHe} sniffed here, and {fhe} sniffed there, and then {fhe} stopped, and wagged {fhis} tail very hard. There it was: {step}! {Name} hurried over to look.",
                "{friend} ran round and round everyone, wagging {fhis} tail, so happy and bouncy. And everyone started laughing, and felt even happier than before."
            ],
            bed: "{friend} curled up in {fhis} basket at the end of the bed, and gave one last sleepy wag.",
            about: "{friend} had golden fur, floppy ears, a cold, wet nose, and a tail that never, ever stopped wagging."
        },
        kitten: {
            label: "Kitten",
            emoji: "🐱",
            name: "Mittens",
            pron: "she",
            kind: "a soft little kitten",
            full: "{a_friend} called {friendName}, with four white paws",
            hello: "purred and rubbed {fhis} head against {Name}",
            skill: [
                "{friend} went pat, pat, pat with {fhis} little paw, and looked very pleased indeed. And there it was: {step}! \"Clever {friend},\" said {Name}, and {friend} purred and purred."
            ],
            bed: "{friend} curled up on the blanket in a warm little ball, purring a soft, sleepy purr.",
            about: "{friend} had soft grey fur, a little pink nose, and a purr like a tiny engine."
        },
        teddy: {
            label: "Teddy Bear",
            emoji: "🧸",
            name: "Barnaby",
            pron: "he",
            kind: "a big, soft teddy bear",
            full: "{a_friend} called {friendName}",
            hello: "gave {Name} a big, soft hug",
            skill: [
                "{friend} was very good at looking. {FHe} sat very still, and looked all around, up and down and everywhere. \"Look!\" {fhe} whispered. And there it was: {step}!"
            ],
            bed: "{friend} snuggled in close, the way teddies do, ready for a whole night of cuddles.",
            about: "{friend} had a patched-up ear and a red bow tie. {FHe} had been hugged so much that {fhis} fur had gone all soft and fluffy. And {fhe} gave the very best cuddles in the whole world."
        },
        owl: {
            label: "Little Owl",
            emoji: "🦉",
            name: "Hootie",
            pron: "she",
            kind: "a fluffy little owl",
            full: "{a_friend} called {friendName}",
            hello: "fluffed up {fhis} feathers and hooted",
            skill: [
                "{friend} was a very clever little owl. {FHe} turned {fhis} head slowly, this way and that, listening with {fhis} whole face. Then {fhe} stopped, quite still, and stared very hard in one direction. {Name} looked. And there it was: {step}!"
            ],
            bed: "{friend} settled on the windowsill, tucked {fhis} head under {fhis} wing, and gave one last, soft \"Twit-twoo.\"",
            about: "{friend} had big round eyes that could see in the dark, and soft feathers the colour of toffee."
        },
        fairy: {
            label: "Pixie",
            emoji: "🍄",
            name: "Rose",
            pron: "she",
            kind: "a tiny pixie",
            full: "{a_friend} called {friendName}, in a pointy red hat",
            hello: "tipped {fhis} pointy red hat",
            skill: [
                "{friend} gave a special pixie whistle. And a shower of tiny sparkles danced all around them, twinkling like stardust. Everyone laughed, and felt ready to try again.",
                "\"Follow me,\" said {friend}. Pixies know every tiny shortcut. {FHe} led them the quick, quiet way. {FHe} led them round the very trickiest bit. Soon, they were safely past it.",
                "{friend} waved {fhis} tiny hands, and a sprinkle of pixie dust floated down, twinkling like stardust. Everything it touched began to glow. The brightest glow of all showed them {step}."
            ],
            bed: "{friend} curled up in a tiny bed. The bed was made from half a walnut shell. On the bedpost hung {fhis} pointy red hat.",
            about: "{friend} was no taller than a teacup, with wings that buzzed like a bumblebee's."
        },
        pony: {
            label: "Pony",
            emoji: "🐴",
            name: "Clover",
            pron: "she",
            kind: "a little pony",
            full: "{a_friend} called {friendName}, with a long, silky mane",
            hello: "swished {fhis} tail",
            skill: [
                "\"Climb on my back,\" said {friend}. {Name} climbed on and held on tight. Away {friend} trotted, clip-clop, clip-clop. It was much faster than walking. Then {friend} slowed to a stop, and {Name} slid down from {fhis} back.",   // V4.44: P4 - the pony is named (the polish study): "away she trotted" left "she" floating between Clover and a girl hero
                "{friend} stopped, and looked all around, this way and that, very carefully. Then {fhe} turned {fhis} head, and pointed with {fhis} nose. {Name} looked. And there it was: {step}!"
            ],
            bed: "{friend} settled down in a cosy stable full of fresh straw, just outside the window.",
            about: "{friend} had a white star on {fhis} nose, and a long swishy tail. And {fhis} hooves went clip-clop, clip-clop, wherever {fhe} went."
        },
        hedgehog: {
            label: "Hedgehog",
            emoji: "🦔",
            name: "Spike",
            pron: "he",
            kind: "a little hedgehog",
            full: "{a_friend} called {friendName}, with soft brown prickles",
            hello: "twitched {fhis} little pointy nose",
            skill: [
                "{friend} bustled about, looking here, looking there, snuffle, snuffle, snuffle... and then {fhe} stopped, and pointed with {fhis} little pointy nose. {Name} looked. And there it was: {step}!"
            ],
            bed: "{friend} curled up into a cosy, prickly ball in a nest of leaves. The nest was at the foot of the bed.",
            about: "{friend} had tiny black eyes that twinkled like currants."
        }
    },
    friendIntros: [
        "{readyFrame}{Name} never went on an adventure alone. {His} best friend, {friendFull}, always came with {heroThem}. \"Ready?\" asked {Name}. {friend} {friendHello}, which meant \"Ready!\"",   // V4.86: the Ready exchange is preceded by the getting-ready frame (Laurence's second Treasure Hunt pass: "The family was getting ready for today's adventure.")
        "This evening, {Name} was off on an adventure. {His} very best friend, {friendFull}, was coming too. They did everything together. They played together, laughed together, and they always, always looked after each other.",   // V4.47: no back-to-back "Tonight" after the magic promise, and the one long sentence is now two short ones (Laurence's second reader pass)
        "{Name}'s best friend was {friendFull}. In the whole world, there was no friend like {fhim}. Of course {fhe} was coming too. "
    ],
    naughty: {
        magpie: {
            onlyIn: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "museum", "mountain", "castle", "palace", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "toyshop", "fairyland", "giantland", "witchland", "pudding"],   // V4.88: a baddy only where such a creature is native (Laurence's ruling) - Maggie's list is her V3.37 rule restated positively: everywhere but the sea, the Moon, space and another planet, where a magpie cannot fly. Before V4.88 this stood as notIn; the shape is now onlyIn for every baddy, one rule for all
            label: "Cheeky Magpie",
            emoji: "🐦",
            name: "Maggie",
            pron: "she",
            full: "a cheeky magpie called Maggie",
            meet: [
                "Suddenly, swoosh! Down swooped {naughtyFull}. Quick as a flash, {nhe} snatched the shiny hair clip. {NHe} snatched it right off {oneName}'s head. {NHe} flew up to the highest place {nhe} could find. \"Mine, mine, all mine!\" {nhe} chattered.",
                "From somewhere above came a chattering laugh. It was {naughtyFull}, who loved anything shiny. {NHe} had a secret stash of shiny things, hidden away. Now {nhe} had swooped down. {NHe} had taken {oneName}'s shiny hair clip. {NHe} took it right off {oneName}'s head!"
            ],
            won: [
                "\"Please may I have my hair clip back?\" asked {oneName}. \"But it's so shiny,\" said {naughty}. So {Name} found a smooth, sparkly stone and held it up. \"Would you like this instead? It's even sparklier.\" {naughty} was so pleased that {nhe} gave the hair clip back, and said sorry.",
                "{Name} didn't get cross. {He} looked up and said, \"You must really love shiny things.\" \"I do,\" said {naughty}, a bit surprised. \"But nobody ever wants to be my friend.\" \"I will,\" said {Name}. And {naughty} flew down, gave back the hair clip, and said sorry."
            ],
            join: "{naughty} the magpie joined them, {nhis} feathers polished extra shiny.",
            said: "chattered",
            helps: [
                "And now {naughty} turned out to be a big help. {NHe} flew up high, and with {nhis} sharp little eyes, {nhe} spotted it, and pointed. {Name} looked. And there, just where {naughty} pointed, was {step}."
            ]
        },
        troll: {
            onlyIn: ["river", "forest"],   // V4.88: Grizzle is a bridge troll, and his bespoke machinery lives at the river (his own bridge) and in the forest (the lullaby's bridge) - those are his native places
            label: "Grumpy Troll",
            emoji: "🌉",
            name: "Grizzle",
            pron: "he",
            full: "a grumpy old troll called Grizzle",
            meet: [
                "Soon they came to {bridge}. But sitting in the middle of it, with {nhis} arms folded, was {naughtyFull}. \"Nobody crosses my bridge!\" {nhe} grumbled. \"Nobody, nobody, nobody!\"",
                "At {bridge}, a big grumpy voice said, \"Halt! Who goes there?\" Out stomped {naughtyFull}, frowning a big frown. \"This is my bridge,\" {nhe} said. \"And you can't come across.\"",
            ],
            won: [
                "\"Why are you so grumpy?\" asked {Name} gently. {naughty}'s frown wobbled. \"Because everyone just hurries past,\" {nhe} said. \"Nobody ever stops to say hello.\" \"Hello, {naughty},\" said {Name}, with a big smile. And the grumpy troll smiled the biggest, happiest smile you've ever seen.",
            ],
            join: "{naughty} the troll joined them, wearing {nhis} very best hat.",
            said: "grumbled",
            helps: [
                "Then {naughty} turned out to be a big help after all. {NHe} stood up tall, and peered over everything, where nobody else could see, and pointed. {Name} looked. And there, just where {naughty} pointed, was {step}."   // V4.44: P5 - the helps openers varied (the polish study): all five opened "And now..." in every story; the phrase "turned out to be a big help" stays, as the V2.61/V2.70 mends key on it
            ]
        },
        fox: {
            onlyIn: ["forest", "farm", "park", "garden"],   // V4.88: a fox's native places - woods, fields and the green places at the edge of home
            label: "Sneaky Fox",
            emoji: "🦊",
            name: "Rusty",
            pron: "he",
            full: "a sneaky fox called Rusty",
            meet: [
                "Just then, {pal} cried, \"Oh! Where's my shiny button? I had it a moment ago!\" It had vanished! Then they heard a giggle from nearby. It was {naughtyFull}, holding the shiny button up. \"Catch me if you can!\" {nhe} laughed.",
                "Somebody had been playing tricks. {Name}'s shoes had been hidden away, and nobody could find them anywhere. Then out popped {naughtyFull}, laughing. \"That was me!\" {nhe} said. \"Wasn't it funny?\""
            ],
            won: [
                "\"Tricks are only funny if everyone is laughing,\" said {Name}. {naughty} looked down at {nhis} paws. \"I only wanted someone to play with,\" {nhe} mumbled. \"Then let's play properly,\" said {Name}. So {naughty} put everything right, said sorry, and they all played hide and seek.",
                "{Name} laughed too. \"You're very clever, {naughty},\" {he} said. \"Why don't you use your cleverness to help us instead?\" Nobody had ever asked {naughty} to help before. \"All right,\" {nhe} said, and {nhe} put everything right, with a sorry little bow."
            ],
            join: "{naughty} the fox joined them. And {nhe} didn't play a single trick for the rest of the evening.",
            said: "sniggered",
            helps: [
                "{naughty} turned out to be a big help too, with {nhis} clever nose. Sniff, sniff, sniff... and in a twinkling, {nhe} pointed {nhis} nose. {Name} looked. And there, just where {naughty} pointed, was {step}."   // V4.44: P5 - opener varied, as the troll's above
            ]
        },
        giant: {
            onlyIn: ["giantland", "mountain", "forest", "jungle"],   // V4.88: an ogre's native places - Giant Land first, and the big wild places
            label: "Noisy Ogre",
            emoji: "👹",
            name: "Bodger",
            pron: "he",
            full: "a big, noisy ogre called Bodger",
            meet: [
                "THUD! THUD! THUD! The ground began to shake. Along came {naughtyFull}. {NHe} was stomping and crashing. {NHe} was singing at the top of {nhis} voice. \"LA LA LA!\" All the little creatures covered their ears. Nobody could hear themselves think!",
                "\"WHERE ARE MY SLIPPERS?\" boomed a great big voice. It was {naughtyFull}. {NHe} was stomping about and looking under everything. {NHe} was making a terrible din. Then {naughty} looked down. \"Oh,\" {nhe} said, much more quietly. \"They're on my feet.\""
            ],
            won: [
                "{Name} waved up at the ogre. \"Excuse me, {naughty},\" {he} called. \"Could you be a little bit quieter? Nobody can hear themselves think.\" {naughty} looked down at all the little faces. \"Oh dear,\" {nhe} whispered. \"I didn't know. I'm sorry.\" And from then on, {nhe} walked on tiptoe, very, very softly.",
                "{Name} had an idea. \"{naughty}, can you whisper?\" {he} asked. {naughty} tried. \"Like this?\" {nhe} whispered, and it was the gentlest whisper in the world. Everyone cheered, very quietly. \"Whispering is lovely,\" said {naughty}. \"I'm sorry I was so noisy. I'll whisper all the time now.\""
            ],
            join: "{naughty} the ogre joined them, tiptoeing over so softly that nobody heard {nhim} coming.",
            said: "boomed",
            helps: [
                "{naughty} turned out to be a big help. {NHe} looked over the top of everything, ever so quietly, and pointed. {Name} looked. And there, just where {naughty} pointed, was {step}."   // V4.44: P5 - opener varied, as the troll's above
            ]
        },
        goblin: {
            onlyIn: ["museum"],   // V4.88: Gobbo's native place is the museum, where his bespoke telling makes him its cleaner
            label: "Bossy Goblin",
            emoji: "😤",
            name: "Gobbo",
            pron: "he",
            full: "a bossy little goblin called Gobbo",
            meet: [
                "Sitting right in the middle of everything was {naughtyFull}. All around {nhim} was a big pile of toys and sweets. \"These are all MINE,\" {nhe} said. \"And this spot is mine too. Go away!\"",
                "{naughtyFull} was standing up as tall as {nhe} could, pointing at {Name}. \"You! Carry this box for me! You! Fetch my hat! And nobody plays here unless I say so!\""   // V4.45: the goblin's demands name what he wants carried and fetched (Laurence's reader redesign; the nobody-flies-here line lives only in the museum flight beat - Gobbo is met in many stories where nobody flies)
            ],
            won: [
                "\"Wouldn't it be more fun to share?\" asked {Name}. \"Share?\" said {naughty}, puzzled. \"What's that?\" So {Name} showed {nhim}. {He} shared {his} snack, and gave {naughty} the first bite. And {naughty} found that sharing felt warm and lovely inside. \"I'm sorry I was bossy,\" {nhe} said. \"I like sharing!\"",
                "\"Being bossy is lonely, isn't it?\" said {Name} gently. \"Nobody likes being shouted at, {naughty}. It must be sad, shouting at everyone all day long. {We} would much rather be friends with you.\" {naughty}'s lip wobbled, and {nhe} nodded. \"Then try saying please,\" said {Name}. \"Please may I play too?\" said {naughty}, trying it out. \"Of course,\" said {Name}. \"{We} would love for you to join {meUs}.\" And do you know, {naughty} thought about it. {NHe} smiled, and {nhe} said sorry for being so bossy. {NHe} was surprised to find that saying sorry made {nhim} feel better. And {nhe} promised {nhim}self, quietly, that {nhe} would never be bossy again."   // V4.47: the hero earns the wobble with a few kind sentences before it, the welcome is Laurence's own words, and the sorry is his dictated rewrite - Gobbo thinks, smiles and says it himself; his quiet promise stays, as its own sentence (Laurence's second reader pass)   // V4.50: "lonely" said its word in the opening question and may not say it again two sentences later (Laurence's third reader pass) - the second is "sad"
            ],
            join: "{naughty} the goblin joined them, being kind and fair to everyone, all evening.",
            said: "snapped",
            helps: [
                "{naughty} turned out to be a big help. {NHe} knew all the hiding places, because hiding things away was what {nhe} did best. {NHe} pointed. {Name} looked. And there, just where {naughty} pointed, was {step}."   // V4.44: P5 - opener varied, as the troll's above
            ]
        },
        witch: {
            label: "Wicked Witch",
            emoji: "🧙‍♀️",
            spellType: "witch",
            spellName: "Willow",
            pron: "she",
            place: "witchland",
            onlyIn: ["witchland", "fairyland"]   // V4.88: the witch's native places - her own Witch Land, and Fairy Land where witches are at home in the stories
        }
    },
    sibling: {
        emoji: "💞",
        full: "{his} {sib}, {friendName}",
        hello: "took {Name} by the hand and smiled",
        intros: [
            "{readyFrame}{Name} never went on an adventure without {his} {sib}, {friendName}. \"Ready?\" asked {Name}. \"Ready!\" said {friend}, and off they went, hand in hand.",   // V4.86: the sibling's Ready exchange carries the getting-ready frame too - the rule is the exchange's, wherever it is drawn
            "Today, {Name} was going on an adventure with {his} {sib}, {friendName}. They did everything together. They played together, laughed together, and they always, always looked after each other.",
            "\"Wait for me!\" called a voice. It was {Name}'s {sib}, {friendName}, running to catch up. \"Let's go on an adventure together,\" said {Name}, and {friend} grinned a great big grin."
        ],
        skill: [
            "{friend} held {Name}'s hand tight. \"We can do this together,\" {fhe} said. And because they were together, everything felt a little bit easier.",
            "{friend} had a clever idea. \"Let's look over there,\" {fhe} said, pointing. And do you know, {fhe} was exactly right.",
            "\"I'll go first, and you hold on to my coat,\" said {friend}. So they went along together, one behind the other, giggling all the way."
        ],
        bed: "{friend} snuggled down in bed nearby. The two of them whispered goodnight to each other until their eyes closed."
    },
    powers: {
        invisible: {
            label: "Invisible",
            emoji: "🌫️",
            have: "{Name} had a secret special power. Whenever {he} wanted, {he} could become invisible, just by closing {his} eyes and counting: one, two, three.",
            use: [
                "{Name} had an idea. {He} closed {his} eyes and counted: one, two, three... and became invisible! Nobody could see {him} at all. So {he} could look and look, as closely as {he} liked, without disturbing a thing. Then {he} popped back into sight with a grin."
            ]
        },
        strong: {
            label: "Super Strong",
            emoji: "💪",
            have: "{Name} had a special power. {He} was super strong. {He} was strong enough to lift a tree trunk with one hand. {He} always used {his} strength gently, though.",
            use: [
            ]
        },
        singing: {
            label: "Lovely Singing",
            emoji: "🎶",
            have: "{Name} had a special gift: the loveliest singing voice in the world. When {he} sang, flowers opened, birds joined in, and everyone felt calm and happy.",
            use: [
                "{Name} began to sing, soft and sweet. The song floated through the air, and everyone who heard it smiled. Even the grumpiest creatures stopped to listen, and suddenly, everything felt much easier.",
                "\"I know what will help,\" said {Name}, and {he} sang a gentle, sparkly song. The whole place went quiet and listening too. And in that lovely quiet, there was {step}!"
            ]
        },
        reader: {
            label: "Great Reader",
            emoji: "📚",
            have: "{Name} could read wonderfully well. {He} could read anything at all: signposts, maps, and old books. Even the tiny writing on the bottom of things.",
            use: [
                "There was an old sign, covered in curly writing that nobody else could read. But {Name} could. \"It says: This way!\" {he} read out, and the arrow on the sign pointed straight to {step}.",
                "{Name} found an old book with a golden cover. {He} turned the pages carefully and read every word. \"It says that nobody should give up,\" {he} said, \"and that the best answers often come at bedtime.\" And everyone felt a little bit braver."
            ]
        },
        fast: {
            label: "Fast Runner",
            emoji: "🏃",
            have: "{Name} could run faster than anyone. Whoosh! {He} could zoom across a field before you could say \"Ready, steady, go!\"",
            use: [
            ]
        },
        kind: {
            label: "Super Kind",
            emoji: "💗",
            have: "{Name}'s special power was kindness. Not just ordinary kindness: super kindness, the sort that made everyone feel warm inside.",
            use: [
                "{Name} noticed that someone looked sad, and went to sit beside them. \"Can I help?\" {he} asked gently. That little bit of kindness made all the difference. Soon the sad face was smiling again, and everyone was helping each other.",
                "With {his} super kindness, {Name} gave {pal} a hug, and said thank you to {helper}. And kindness, as everyone knows, makes everything easier."
            ]
        },
        clever: {
            label: "Clever",
            emoji: "🧠",
            have: "{Name} was very clever. {He} could solve any puzzle. {He} could count all the way up to a hundred. {He} always had a good idea, when one was needed.",
            use: [
                "{Name} thought very hard. {He} looked this way, and that way, and then {his} face lit up. \"I've got it!\" {he} said. \"{tCleverLook}, and there was {step}!",
                "\"Let's think about this,\" said {Name}. {He} counted, and looked for clues, and put everything together like a jigsaw. \"A clue!\" {he} said. And there was {step}!"
            ]
        },
        fly: {
            label: "Can Fly",
            emoji: "☁️",
            have: "{Name} had a magical power: {he} could fly! Just a little hop, and {he} would float up into the air, as light as a balloon.",
            use: [
                "{Name} gave a little hop, and floated up into the air. From high above, {he} looked and listened, and found {step}. Then {he} drifted gently back down.",
                "\"Hold on!\" said {Name}, and up {he} flew, swooping and gliding. \"There's {step}!\" {he} called, and floated gently back down to tell everyone."
            ]
        },
        animals: {
            label: "Talks to Animals",
            emoji: "🐾",
            have: "{Name} had a wonderful power: {he} could talk to animals, and the animals could talk back. Birds, mice and even beetles told {him} all their news.",
            use: [
            ]
        },
        brave: {
            label: "Very Brave",
            emoji: "🦁",
            have: "{Name} was very brave. Not in a noisy way, but in a quiet, steady way that made everyone feel safe.",
            use: [
            ]
        },
        magic: {
            label: "Magical",
            emoji: "🪄",
            have: "{Name} was magical! With a wave of {his} hand and a little sparkle, {he} could make small, wonderful things happen.",
            use: [
                "{Name} waved {his} hand, and a shower of golden sparkles swirled through the air. Twinkle, twinkle! The sparkles didn't fix anything. But everyone smiled, and felt as if something good was on its way.",
                "\"A little bit of magic should help,\" said {Name}. {He} whispered a magic word. With a soft pop and a puff of glitter, the sparkles came. A tiny shower of sparkles rained gently down. Everyone felt warm and tingly and ready to try again."
            ]
        },
        shrink: {
            label: "Shrinks Tiny",
            emoji: "🐞",
            have: "{Name} had a magical power. {He} could shrink as small as a ladybird. {He} could grow back again. {He} only had to wiggle {his} nose.",
            use: [
                "{Name} wiggled {his} nose, and shrank as small as a ladybird. {He} squeezed through a tiny gap, and found {step}. Then {he} wiggled {his} nose again, and grew back to the right size.",
                "\"I can help!\" said {Name}. Wiggle, wiggle, and {he} was tiny! {He} peeped into all the tiny places nobody else could reach, and came back with a big grin. \"I've found {step}!\""
            ]
        },
        water: {
            label: "Breathes Underwater",
            emoji: "🐠",
            have: "{Name} had a magical power: {he} could breathe underwater, just like a fish, and swim deeper than anyone.",
            use: [
                "\"I'll look underwater,\" said {Name}, and in {he} went, swimming down and down, looking carefully everywhere. Up {he} came again, shaking the drops off. \"Nothing down there,\" {he} said. \"So it must be somewhere else.\""
            ],
            dry: [
                "{Name} looked around for some water, so {he} could use {his} underwater power. But there wasn't a single drop anywhere! So {he} used {his} clever brain instead, and that worked just as well."
            ]
        }
    },
    worries: {
        shy: {
            label: "A bit shy",
            emoji: "🙈",
            intro: "{Name} was a little bit shy. Meeting new friends felt fluttery and strange, and sometimes {he} hid away and didn't say a word.",
            wobble: [
                "All at once, the fluttery feeling came. {Name} wanted to hide away and not say a word. {He} stayed very quiet, and wished it would pass."   // V4.15: an internal wobble (Step 6 loop 3) - the V4.06 greeting beats stay extinct, but an empty wobble list left the shy intro dangling with no arc at all
            ],
            overcome: [
                "Before they set off for home, {Name} realised something. {He} had felt shy, but the fluttery feeling had melted away. And {he} had talked and laughed like anything. {Name} smiled a big, proud smile.",   // V4.15: no unshown brave act presupposed (Step 6 loop 3)
                "\"I was shy at first,\" said {Name}. \"But then I found my voice, and it wasn't so hard after all.\" {friend} gave {him} a hug. \"I'm proud of you,\" {fhe} said."
            ]
            // V4.06: the shy greeting beats are extinct (Muse takeover): the "say hello to {helper}" wobble and both brave hellos always landed after the helper had already arrived and spoken, so the greeting was out of order in every story that used them.
        },
        dark: {
            label: "Scared of the dark",
            emoji: "🌑",
            intro: "{Name} didn't like the dark very much. At bedtime, {he} always wanted the little night-light on, just in case.",
            wobble: [
                "As it grew darker, {Name} felt a shiver. \"I don't like the dark,\" {he} whispered. {friend} snuggled up close. \"Listen,\" {fhe} said. And in the dark, everything sounded soft, and quiet, and friendly.",
                "It began to get dark, and {Name} felt a bit scared. {His} heart went thump, thump! {He} took a deep breath, and kept looking, even though {his} knees felt wobbly."   // V4.44: P3 - the beat now notices without concluding (the polish study): the cosy-blanket lesson was stated here and again at the close, and the improver cut it here; the lesson is learned once, in the overcome
            ],
            overcome: [
                "Before they set off for home, {Name} realised something. \"The dark isn't scary at all,\" {he} said. \"It's just the day having a rest.\" \"That's right,\" said {friend}. \"And you were very brave.\" {Name} felt warm and proud inside.",
                "{Name} smiled at the dark, all around. \"Night night, dark,\" {he} said. \"I'm not scared of you now.\""
            ]
        },
        sharing: {
            label: "Finds sharing hard",
            emoji: "🍪",
            intro: "{Name} was very kind, but {he} found sharing hard. When something belonged to {him}, {he} liked to keep it all for {him}self.",
            wobble: [
                "When the snacks came out, {Name} held on tight to {his} biscuit. Then {he} saw that {friend} didn't have one. {Name} looked at the biscuit, and then at {friend}, and thought hard.",
                "There were not quite enough biscuits to go round, and {Name} didn't want to share {hisTheirs}. \"It's mine,\" {he} mumbled. Then {he} noticed how sad the others looked, and {his} tummy felt funny."
            ],
            overcome: [
                "Before they set off for home, {Name} broke {his} last biscuit in half. And {he} gave a piece to {friend}. \"Sharing makes it taste even better,\" {he} said, surprised. \"That was really kind,\" said {friend}. {Name} felt proud and happy, right down to {his} toes.",
                "Before they set off for home, {Name} broke {his} biscuit in two after all. {He} gave {friend} the bigger piece. \"I shared tonight,\" said {Name} proudly, \"and it felt lovely.\" And {Name} smiled. {He} could hardly wait to share something again."   // V4.59: the narrated decision tail restated the sharing the beat had just shown (campaign J2); re-expressed positively, as felt eagerness (Laurence's ruling, 2026-12-08)
            ]
        },
        cross: {
            label: "Gets cross quickly",
            emoji: "😣",
            intro: "Sometimes, {Name} got cross very quickly. When things went wrong, {he} would stamp {his} feet. {He} would go red in the face. {He} looked like a little kettle about to boil.",
            wobble: [
                "{pal} bumped {Name}'s elbow by accident, and {Name} felt the crossness bubbling up inside, like a kettle. {He} wanted to stamp {his} feet. But {pal} said, \"Let's take a big breath together.\" In... and out. And the crossness began to fizzle away.",
                "{pal} bumped {Name}'s elbow by accident, and {Name} felt the crossness bubbling up inside, like a kettle. {He} wanted to stamp {his} feet. But then {he} remembered all by {him}self: one big breath in... and out. And the crossness began to fizzle away."   // V4.15: a variant with no pal speech, for friends who do not talk (Step 6 loop 2)
            ],
            overcome: [
                "{Name} smiled. {His} shoulders felt loose, and {his} whole body felt calm and easy. \"I'll remember that next time,\" {he} said. \"Good idea,\" said {friend}, and gave {him} a hug.",
                "{Name} smiled. {His} shoulders felt loose, and {his} whole body felt calm and easy. \"I'll remember that next time,\" {he} said. {friend} gave {him} a big hug, and the last of the crossness fizzled away."   // V4.15: a variant with no friend speech, for friends who do not talk (Step 6 loop 2)
            ]
        },
        waiting: {
            label: "Finds waiting hard",
            emoji: "⏳",
            intro: "{Name} found waiting very hard. {He} always wanted everything right now, this very minute, not later.",
            wobble: [
                "\"Is it time yet? Is it time yet?\" asked {Name}, hopping from foot to foot, because {he} wanted {waitFor} straight away. \"Not yet,\" said {friend}. So {Name} counted {his} heartbeats while {he} waited: one, two, three, four... and it made the waiting go much faster.",
                "{Name} wanted to hurry, but this was a job for slow and careful. {He} took a deep breath, and waited, and watched, even though {his} toes were wriggling to be off."   // V4.44: P3 - the same double lesson as the dark beat: "not so bad after all" concluded here what the overcome concludes again at the close; now the beat only notices the waiting
            ],
            overcome: [
                "\"I waited patiently today,\" said {Name}, as they got ready to go home, \"and good things happened.\" \"You did,\" said {friend}. \"I'm proud of you.\" And {Name} smiled all the way home.",
                "\"I waited patiently today,\" said {Name}, \"and I noticed all sorts of lovely things.\" {friend} gave {him} a hug. \"Well done,\" {fhe} said.",
                "\"I waited patiently today,\" said {Name}, \"and good things happened.\" {friend} snuggled up close, very proud of {him}. And {Name} smiled all the way home."   // V4.15: a variant with no friend speech, for friends who do not talk (Step 6 loop 2)
            ]
        },
        giveup: {
            label: "Gives up too soon",
            emoji: "🧩",
            intro: "When something was tricky, {Name} sometimes wanted to give up straight away. \"I can't do it,\" {he} would say, before {he} had even really tried.",
            wobble: [
                "{Name} had tried and tried, but it would not come right. \"I can't do it,\" said {Name}, and {he} sat down with a bump. {friend} sat down too. \"Let's try one more time,\" {fhe} said. \"Together.\" So {Name} got up and tried again.",
                "It was tricky, and {Name} wanted to stop. But then {he} remembered: everyone finds things hard at first. \"I'll keep trying,\" {he} said, and {he} did."
            ],
            overcome: [
                "\"I nearly gave up,\" said {Name}, as they got ready to go home. \"But I kept going, and it really helped!\" \"You did,\" said {friend}. \"You never gave up.\" {Name} felt as proud as a lion.",
                "{Name} smiled a big smile. {He} had tried, and tried again, and now it was done. \"I did it,\" {he} whispered. \"I really did it!\""
            ]
        },
        worries: {
            label: "Worries a lot",
            emoji: "💭",
            intro: "{Name} was a bit of a worrier. {He} worried about all sorts of things. What if it rains? What if we get lost? What if something goes wrong?",
            wobble: [
                "\"What if it all goes wrong?\" worried {Name}. {friend} smiled. \"What if it all goes right?\" {fhe} said. {Name} thought about that: what if it all goes right? And the worry began to shrink, smaller and smaller.",
                "A worry came drifting, like a little grey cloud. \"What if it all goes wrong?\" {he} said, out loud. And somehow, once it was said, it didn't feel so big any more."
            ],
            overcome: [
                "\"I was worried,\" said {Name}, as they got ready to go home, \"but it all turned out fine.\" \"It usually does,\" said {friend}. {Name} felt light and happy, as if all {his} worries had floated away like balloons.",
                "{Name} realised that most worries are like shadows: they look big, but they can't really hurt you. {He} felt calm, and brave, and proud."
            ]
        },
        newfood: {
            label: "Won't try new food",
            emoji: "🥦",
            intro: "{Name} didn't like trying new food. If it was green, or lumpy, or smelled funny, {he} would fold {his} arms. And {he} would say, \"No, thank you!\"",
            wobble: [
                "{pal} offered {Name} something new to taste: a warm honey bun, soft and sweet. {Name} folded {his} arms. \"No, thank you,\" {he} said. {pal} took a nibble. \"Mmm, it's yummy,\" {palHe} said. So {Name} took the tiniest nibble... and it was delicious!",
                "{pal} held out a strange-looking fruit for {Name} to try. {He} wrinkled {his} nose. But then {he} thought, \"I'll just try one little bite.\" And do you know, it tasted like sunshine."
            ],
            overcome: [
                "\"I tried something new today,\" said {Name} proudly, \"and I liked it!\" \"That was brave,\" said {friend}. {Name} licked {his} lips. \"I wonder what I will taste tomorrow,\" {he} said.",
                "Before they set off for home, {Name} was still thinking about that yummy new food. \"Trying new things can be fun,\" {he} said. {friend} smiled. \"I'm proud of you.\""
            ]
        },
        stubborn: {
            label: "Stubborn",
            emoji: "🐐",
            intro: "{Name} could be a little bit stubborn. Once {he} had made up {his} mind, {he} would fold {his} arms and say, \"No! This way!\", even when there was a better idea.",
            wobble: [
                "Then everyone had a different idea about what to do next, but {Name} wanted to do it {his} own way. {He} dug {his} heels in, just like a stubborn little goat. But {his} way wasn't working, not even a tiny bit. {He} took a deep breath. \"Maybe,\" {he} said, \"maybe we could try somebody else's idea.\" And do you know, everyone felt much better."
            ],
            overcome: [
                "Before they set off for home, {Name} smiled. \"I was a bit stubborn today,\" {he} said, \"but listening to other ideas made everything better.\" \"It did,\" said {friend}, giving {him} a hug. {Name} felt very proud of {him}self.",
                "{Name} was still smiling. Trying somebody else's idea had made the whole day go better. And the way home felt easy and happy."
            ]
        },
        bedtime: {
            label: "Doesn't want to go to bed",
            emoji: "🛏️",
            intro: "{Name} never, ever wanted to go to bed. \"Just five more minutes!\" {he} would say, every single night.",
            wobble: [
                "As it got darker, {Name} gave a big yawn. \"I'm not tired,\" {he} said quickly. But {his} eyes were feeling just a tiny bit heavy.",
                "{friend} yawned and stretched. \"Bedtime soon,\" {fhe} said. \"Not for me!\" said {Name}, though {he} had to rub {his} eyes."
            ],
            overcome: [
                "That night, {Name} smiled a sleepy smile. \"Do you know,\" {he} said, \"bed is the best place of all, after a big adventure.\" And {he} gave a great big yawn.",
                "{Name} had learned a secret. The sooner you go to sleep, the sooner it's tomorrow. The sooner tomorrow comes, the sooner the next adventure begins."
            ]
        },
        losing: {
            label: "Hates losing",
            emoji: "🏁",
            intro: "{Name} loved games, but {he} didn't like losing. Not one little bit. When {he} lost, {he} sometimes stamped {his} feet.",
            wobble: [
                "{raceLine}",
                "They played a quick game of hide and seek. {friend} won, and {Name} wanted to stamp {his} feet. Instead, {he} laughed. \"You're too good at hiding!\" {he} said."
            ],
            overcome: [
                "Before they set off for home, {Name} thought about the game. Losing wasn't so bad after all, as long as everyone was having fun.",
                "\"Again tomorrow?\" asked {Name}. \"I want another go!\" And {he} grinned from ear to ear."
            ]
        },
        greedy: {
            label: "Always wants more",
            emoji: "🍭",
            intro: "{Name} always wanted more: one more sweet, one more toy, one more of everything. \"More, please!\" {he} would say, even when {he} already had plenty.",
            wobble: [
                "{Name} had a handful of lovely things to eat. But {he} wanted more, and more, until {his} tummy felt quite uncomfortable. \"Maybe I have enough,\" {he} said slowly."
            ],
            overcome: [
                "Before they set off for home, {Name} thought about the day. \"Do you know,\" {he} said, \"having enough feels just as nice as having more.\"",
                "Before they set off for home, {Name} patted {his} tummy and smiled. \"Enough,\" {he} said. \"Enough is a lovely feeling.\""   // V4.15: the greedy arc enacts "enough", not sharing - the old variant taught a lesson the story never showed (Step 6 loop 3)
            ]
        },
        screens: {
            label: "Too much screen time",
            emoji: "📺",
            intro: "{Name} loved the television and the tablet. And {he} always wanted just one more programme, or just one more game.",
            wobble: [
                "For a moment, {Name} wished {he} was at home, watching a programme. Then {he} looked around. \"This is better than any programme!\" {he} said.",
                "\"I bet there's nothing like this on the tablet,\" said {friend}. {Name} laughed. \"No,\" {he} said. \"This is much more exciting.\""
            ],
            overcome: [
                "That evening, {Name} didn't ask for the television at all. \"Can we play a game instead?\" {he} asked. \"A real one?\"",
                "{Name} practised the telling, all the way home. \"We had a real adventure,\" {he} said proudly. \"A real one!\""
            ]
        },
        forgetful: {
            label: "Forgetful",
            emoji: "🧦",
            intro: "{Name} was a little bit forgetful. {He} forgot {his} coat, {his} shoes, and sometimes even what {he} had gone upstairs for.",
            wobble: [
                "\"Oh no,\" said {Name}. \"I've forgotten what we were doing!\" {friend} smiled. \"Let's make up a little rhyme, so we remember.\" And they did.",
                "{Name} nearly forgot the important thing. But {he} remembered {his} trick: say it three times, out loud, just to be sure. And it worked. {He} didn't forget again."
            ],
            overcome: [
                "\"A little rhyme, or saying it three times,\" said {Name}. \"That's the trick for remembering. I'm going to use it for everything now.\"",
                "{Name} had learned a clever trick: when there's something important, make up a little rhyme, or say it three times. Then even the most forgetful person remembers."
            ]
        },
        untidy: {
            label: "Untidy",
            emoji: "🧸",
            intro: "{Name}'s bedroom was very, very untidy. There were toys on the floor, socks on the chair, and books under the bed.",
            wobble: [
                "\"Where did I put my favourite thing?\" said {Name}, searching high and low. \"If only I'd put it away properly!\"",
                "{friend} always put things back in exactly the right place, and found them again in a flash. \"That's clever,\" said {Name}. \"Maybe tidy is better.\"",
                "{Name} stopped, and looked at the muddle {he} had made. \"Hang on,\" {he} said. And {he} put everything back, one thing at a time, until it was all tidy again."
            ],
            overcome: [
                "That evening, {Name} put all the toys back on the shelf, and the socks in the drawer. \"Now I'll always know where everything is,\" {he} said.",
                "That evening, {Name} put a few toys back on the shelf before bed. \"When everything has a home, it's easy to find,\" {he} said. And the room looked cosy and just right, all ready for sleep."
            ]
        },
        jealous: {
            label: "Gets jealous",
            emoji: "💚",
            intro: "{Name} was lovely and kind. But sometimes, somebody else had something nice. Then a hot, prickly feeling came. {He} wished it was {hisTheirs} instead.",
            wobble: [
                "{jealFind}, and {Name} felt that hot, prickly feeling. \"I want one,\" {he} thought, and folded {his} arms. Then {he} took a big breath, and remembered. It's all right to wish. It's lovely to be happy for someone else.",
                "{jealPebble}, and {Name} wanted it so much. \"That's not fair,\" {he} whispered. The prickly feeling was back. But then {he} saw how happy {jealWho} looked, and before long, {he} was smiling too."
            ],
            overcome: [
                "Before they set off for home, {Name} said this: \"I felt jealous today. But then I was happy for my friends instead. And the prickly feeling went away.\" \"That's very grown-up,\" said {friend}.",
                "\"Do you know,\" said {Name} sleepily, \"being happy for other people feels much nicer than being jealous.\" And {he} smiled a big, sleepy smile."
            ]
        },
        fibs: {
            label: "Tells little fibs",
            emoji: "🤥",
            intro: "{Name} was kind and fun, but sometimes, when something went wrong, a little fib popped out before {he} could stop it.",
            wobble: [
                "Oops! {Name} bumped into {pal}, and {palPoss} pile of things went everywhere. \"It wasn't me,\" {he} said quickly. Then {his} cheeks went pink, because it was.",
                "There was only one treat left, and then, suddenly, there wasn't. \"Did you take the last one?\" asked {pal}. \"No,\" came the answer, quick as a flash. But straight away, a funny, wriggly feeling started up inside {Name}, because it wasn't true."
            ],
            overcome: [
                "Before they set off home, {Name} took a deep breath. \"I told a little fib earlier,\" {he} said to {pal}. \"I'm sorry. I'll tell the truth from now on.\" And {pal} smiled, and the wriggly feeling inside {Name} melted right away.",
                "\"I told a little fib today,\" said {Name} quietly, \"but then I told the truth, even though it was hard. And the wriggly feeling went away.\""
            ]
        },
        unkind: {
            label: "Says unkind things",
            emoji: "💬",
            intro: "{Name} was lovely and kind, but when {he} felt grumpy, unkind words sometimes came out, like little prickles.",   // V3.34: Muse: true for Wolfy and the other storybook heroes too
            wobble: [
                "{pal} was trying to help, and got something a little bit wrong. {pal} looked in the very same place three times, very carefully. \"That's silly!\" said {Name}, before {he} could stop {him}self. {palPoss} face fell, and {Name} wished {he} could catch the words and put them back.",
                "{pal} was carrying a bowl of water, full to the brim, very slowly and carefully. \"You're doing it all wrong!\" said {Name}, a bit crossly. Then {he} saw {palPoss} sad little face, and {his} own tummy felt sad too."
            ],
            overcome: [
                "Before they set off home, {Name} turned to {pal}. \"I'm sorry I said an unkind thing,\" {he} said. \"Kind words are much better.\" And {pal} gave {him} the biggest hug.",
                "{Name} turned to {pal}. \"I'm sorry I said that,\" {he} said. \"Kind words are like sunshine, and unkind words are like rain. I'm going to be sunshine.\" And {pal} grinned from ear to ear."
            ]
        },
        turns: {
            label: "Finds taking turns hard",
            emoji: "🔄",
            intro: "{Name} loved to be first. First on the swing, first down the slide, first at everything.",
            wobble: [
                "When it was time for the next go, {Name} pushed right in front of {pal}. \"Me first!\" {he} said. Then {he} saw {palPoss} face, and stopped.",
                "\"My turn! My turn!\" said {Name}, again and again. But it wasn't {his} turn. It was {palPoss} turn to have a go, and everyone knew it."
            ],
            overcome: [
                "Before they set off for home, {Name} stepped back. \"You go first, {pal},\" {he} said. It felt strange, and then it felt lovely. \"Taking turns is fair,\" {he} said, \"and fair feels good.\"",
                "\"Taking turns wasn't so hard after all,\" said {Name} sleepily. \"Everyone gets a go, and everyone is happy.\""
            ]
        },
        showoff: {
            label: "Likes showing off",
            emoji: "🌟",
            intro: "{Name} was clever and good at lots of things, and {he} liked everyone to know it. Sometimes {he} showed off just a little bit too much.",
            wobble: [
                "\"Watch me! Watch me!\" said {Name}, and did a great big jump, and a twirl, and another jump. But nobody was watching, because they were all busy helping.",
                "\"I can do it better than anybody,\" said {Name}, puffing out {his} chest. Then {he} heard how loud {he} sounded, all on {his} own. And it didn't feel very nice at all."
            ],
            overcome: [
                "Before they set off for home, {Name} thought about {pal}. \"You were really good today,\" {he} said, and {pal} beamed. And {Name} felt warm and happy all over.",
                "\"I didn't need to show off,\" said {Name} sleepily. \"It's nicer when we all do well together.\""
            ]
        },
        sorry: {
            label: "Finds it hard to say sorry",
            emoji: "🫶",
            intro: "{Name} was kind and fun, but saying sorry felt very hard. The word always got stuck, somewhere between {his} tummy and {his} mouth.",
            wobble: [
                "{Name} had been grumpy with {pal}, and {he} knew it. \"Sorry\" was right there, but it just wouldn't come out."
            ],
            overcome: [
                "Before they set off home, {Name} took a deep breath, turned to {pal}, and out it came at last: \"I'm sorry.\" And it wasn't hard at all. {pal} smiled, and {Name} felt as light as a feather.",
                "\"Sorry is a little word,\" said {Name} sleepily, \"but it makes a big difference.\""
            ]
        },
        missing: {
            label: "Missing someone",
            emoji: "💌",
            intro: "{Name} was missing somebody very special, who was far away just now. Sometimes the missing felt like a little ache, right in the middle of {his} chest.",
            wobble: [
                "For a moment, {Name} thought about {his} special somebody, far away, and felt a little ache. \"I miss them,\" {he} whispered. {friend} snuggled up close. \"They love you, all the way from there,\" {fhe} said.",
                "For a moment, {Name} went quiet. {He} was thinking about {his} special somebody, and wishing they were here too. Then {he} remembered: love stretches all the way, however far."
            ],
            overcome: [
                "\"I'll tell them all about tonight's adventure,\" said {Name} sleepily. \"They'll love it.\" And {he} smiled, feeling loved from far away."
            ]
        }
    },
    person: {
        home: "the cosy house with the red front door",
        homeA: "a cosy house, with a red front door",   // V4.77: the first mention takes "a" - the house has not been introduced yet, so "the" presupposes it (Laurence's second lullaby reader pass). Later references keep "the", earned
        bed: "{his} own comfy bed. It had a soft, squashy pillow",
        bedMany: "their comfy beds. Each bed had a soft, squashy pillow",   // V4.50: comfy beds, not snug beds (Laurence's third reader pass) - the person bed line only; {snug}, the find's cosy corner, is a different word for a different thing and stays
        traits: [   // V4.137: traits from life or the story only (Laurence, 2026-12-13) - a real fault with its cause, then BUT, and the truth that stands; invented angel virtues and pointless tail sentences are extinct (no quiet-for-a-sleeping-baby where no baby exists, no tiptoeing past)
            "{Name} could be stubborn sometimes. {He} liked things done {his} own way. But that only happened when {he} got overtired.",
            "Sometimes {Name} got cross very quickly. Little things could feel very big. But those occasions were very rare, and normally only when {he} got tired or hungry.",
            "{Name} could be very noisy sometimes, especially when {he} was excited. But the noise was nearly always laughing.",
            "{Name} did not like waiting. Waiting felt much too slow. But {he} could wait for something worth waiting for.",
            "Sometimes {Name} liked to be in charge. {He} told other people what to do. But {he} did not mind being told, either.",
            "Sometimes {Name} felt shy with new people. {He} stayed quiet until things felt safe. But with people {he} knew, {he} never stopped talking.",
            "{Name} sometimes missed what people said. {He} was watching a beetle, or a boat, or a cloud. But {he} always said, 'Say it again, please.'",   // V4.169: Laurence - pulling at eyes meaningless, whole section poor; trait must work in a scene
            "{Name} sometimes dawdled, looking at everything. Interesting things stopped {him} still. But {he} always noticed the best things first.",
            "{Name} could be very silly sometimes, especially at bath time. But {he} knew the difference between silly and unkind.",
            "{Name} asked questions about everything. Sometimes the questions never stopped. But {he} really wanted to know.",
            "{Name} sometimes walked into things, looking up at the sky. {He} wondered if the clouds looked down. Or was the looking-up the other way round?",   // V4.150: short sentences, no she-were trap (class 7/10)
            "{Name} sometimes carried too much at once. Things wobbled and slipped. But {he} wanted to help carry them.",
            "{Name} sometimes sang the wrong words, very loudly. But {he} remembered every song {he} heard.",
            "{Name} {wasW} {tidyChild} and looked after {his} things. {He} did not like anyone moving {his} toys and books. If something got lost, {he} {wasW} very unhappy.",
            "{Name} hated anyone else knocking {his} towers down. That made {him} cross. But knocking them down {him}self was the best bit."
        ]
    },
    pal: {
        emoji: "💞",
        full: "{his} good friend, {friendName}",
        hello: "gave a big smile",
        intros: [
            "{Name} never went on an adventure without {his} good friend, {friendName}. \"Ready?\" asked {Name}. \"Ready!\" said {friend}, and off they went, together.",
            "Today, {Name} was going on an adventure with {his} friend, {friendName}. They did everything together, and they always, always looked after each other.",
            "\"Wait for me!\" called a voice. It was {friendName}, {Name}'s good friend, running to catch up. \"Let's go on an adventure together,\" said {Name}, and {friend} grinned a great big grin."
        ],
        skill: [
            "{friend} held {Name}'s hand tight. \"We can do this together,\" {fhe} said. And because they were together, everything felt a little bit easier.",
            "{friend} had a clever idea. \"Let's look over there,\" {fhe} said, pointing. And do you know, {fhe} was exactly right.",
            "\"I'll go first, and you hold on to my coat,\" said {friend}. So they went along together, one behind the other, giggling all the way."
        ],
        bed: "{friend} was staying for a sleepover, and the friends whispered goodnight to each other until their eyes closed."
    },
    transport: {
        secret: {
            label: "Secret Way",
            emoji: "🗝️",
            natural: [],
            magic: "",
            always: true,
            gate: true,
            setoff: "",
            journey: "",
            home: ""
        },
        carpet: {
            label: "Flying Carpet",
            emoji: "🧞",
            natural: [
                "forest",
                "beach",
                "castle",
                "desert",
                "northpole",
                "mountain",
                "pudding",
                "moon",
                "space",
                "palace",
                "planet",
                "france",
                "australia",
                "kenya",
                "japan",
                "usa",
                "faraway"
            ],
            magic: "",
            setoff: "{Name} unrolled the magic carpet. The carpet had swirly patterns of red and gold. {Name} sat down in the middle, with {friend} close by. \"Up, please,\" said {Name}, and the carpet rose gently into the air.",
            journey: "The carpet swooped over hills and rivers, rooftops and treetops. It rippled softly in the wind. And it was so comfortable that it felt like flying in a bed.{magic} Then it floated gently down, and landed {inPlace}.",
            home: "Then {tThey} sat on the magic carpet again. It carried {tThem} home, slowly and smoothly. It carried {tThem} under a sky full of stars.",
            onway: [
                "Halfway there, the carpet gave a great big wobble, and began to sink, lower and lower. Then {Name} spotted the trouble: one corner had curled right up, like a sleepy cat's tail. {He} smoothed it flat, very gently, and up the carpet soared again, as proud as anything.",
                "Then a flock of geese came honking straight towards {tThem}! \"Left, please!\" called {Name}, and the carpet swerved just in time. The geese honked a cheery hello, and flew on by. \"Thank you, carpet,\" said {Name}, and the carpet rippled happily."
            ]
        },
        broom: {
            label: "Broomstick",
            emoji: "🧹",
            natural: ["witchland", "forest", "castle", "mountain", "fairyland", "giantland", "faraway"],
            magic: " Then {tThey} flew higher still, up and up among the twinkling stars.",
            setoff: "{Name} climbed onto a long broomstick, with {friend} holding on tight behind. \"Up, please!\" said {Name}, and whoosh! Up it went, over the rooftops and into the evening sky.",
            journey: "The broomstick swooped and swerved. Then it did one little loop-the-loop. That made {tEveryObj} giggle.{magic} Down it zoomed, and landed {inPlace} with a gentle bump.",
            home: "Then {tThey} climbed back onto the broomstick. It carried {tThem} home through the starry sky, swishing softly all the way.",
            onway: [
                "Then a stray twig tickled the broomstick. It gave a great big wriggle, and shot off the wrong way! \"Not that way!\" cried {Name}. {He} smoothed the bristles, until every one was tidy again. The broomstick turned round, a little embarrassed. It zoomed back on course.",
                "Halfway there, the broomstick began to go slower, and slower, and slower. \"I think it's tired,\" said {Name}. So {tEvery} sang it a jolly song. By the last verse, the broomstick was very cheerful. The broomstick put on a burst of speed. Whoosh!"
            ]
        },
        balloon: {
            label: "Hot-air Balloon",
            emoji: "🎈",
            natural: [
                "forest",
                "beach",
                "castle",
                "desert",
                "northpole",
                "mountain",
                "pudding",
                "jungle",
                "river",
                "zoo",
                "palace",
                "france",
                "kenya",
                "faraway"
            ],
            magic: " Then {tThey} went higher and higher, so high that the birds below looked like tiny dots.",
            setoff: "{Name} climbed into the basket of a big, round hot-air balloon, with {friend} close behind. It was striped red and yellow. Whoosh went the burner, and the balloon rose gently up into the sky.",
            journey: "{TThey} floated over fields and forests, rivers and towns. {TThey} floated so quietly. {TThey} could hear the birds singing below.{magic} Then the balloon drifted gently down. It landed {inPlace} with a soft bump.",
            home: "Then the balloon carried {tThem} home, drifting slowly through the starry sky.",
            onway: [
                "Then the wind changed, and the balloon began to drift the wrong way, towards a big grey cloud. \"Oh no,\" said {Name}. \"We need to go higher!\" So {he} pulled the cord. Whoosh went the burner. Up {tThey} rose, over the top of the cloud. Soon, {tThey} were back on {tTheir} way."
            ]
        },
        rocket: {
            label: "Rocket",
            emoji: "🚀",
            natural: ["moon", "space", "planet"],
            magic: "",
            setoff: "{Name} climbed into a shiny silver rocket, with {friend} close behind. Five, four, three, two, one... blast off! Whoosh! Up, up, up it went, leaving a trail of sparkles behind.",
            journey: "{TThey} zoomed past the clouds, past the birds, and out among the stars. Through the little round window, the Earth looked like a blue and green marble.{magic} Then the rocket came gently down {inPlace}, with a soft bump.",
            home: "Then {tThey} climbed back into the silver rocket. Three, two, one... whoosh! Back through the stars {tThey} zoomed. Then {tThey} landed softly in the garden.",
            onway: [
                "Then a red light began to flash. Beep, beep, beep! \"Oh dear,\" said {Name}. \"What does that mean?\" {He} pressed the big green button, then the little blue one, and at last the beeping stopped. It was only the light that means \"nearly bedtime\". Everyone laughed.",
                "Then a shower of tiny space pebbles came pinging past the window. Ping, ping, ping! \"Hold on tight!\" said {Name}. And the rocket wiggled this way and that, round every single one, until {tThey} {tWere} safely through."
            ]
        },
        car: {
            label: "Car",
            emoji: "🚗",
            natural: [
                "forest",
                "beach",
                "castle",
                "desert",
                "northpole",
                "mountain",
                "pudding",
                "farm",
                "river",
                "park",
                "zoo",
                "palace",
                "toyshop",
                "museum"
            ],
            magic: " When the road came to an end, a shimmering rainbow road appeared. {TThey} carried on along it, up and up, all the way.",   // V4.93: the announcement ("something magical happened") is dead in the journey magic too (Laurence's ruling) - the rainbow road appearing is the effect itself; where a grown-up rides along, his gesture is stood before it in the {magic} token (buildStory), once, at this first magical moment of the ride
            setoff: "{Name} climbed into the little red car, with {friend} in the seat alongside. Beep, beep! Off {tThey} drove, waving goodbye, with the windows down and the breeze in {tTheir} hair.",
            journey: "{TThey} drove along winding lanes, past fields of sleepy sheep and cottages with smoke curling from their chimneys.{magic} After a little while, the car slowed down, and {tThey} arrived {inPlace}.",
            home: "Then {tThey} climbed back into the little red car. {TThey} drove slowly home, through the quiet, starry night. The headlights made a path of gold.",
            onway: [
                "Then the little red car went bump, and then wobble, wobble, wobble. A flat tyre! \"Oh no,\" said {Name}. So {tEvery} climbed out and {tHelpedChange} the wheel. The nuts turned round and round. Soon, the new wheel was on. Off {tThey} drove again.",
                "Just round the bend, the road was full of sheep. They were all standing about and munching, with nowhere in particular to go. \"Excuse me,\" said {Name}. The sheep just said \"Baa.\" So {tEvery} sang a gentle song. One by one, the sheep wandered to the side. The car could get through."
            ]
        },
        bike: {
            label: "Bike",
            emoji: "🚲",
            natural: [
                "forest",
                "beach",
                "castle",
                "desert",
                "mountain",
                "pudding",
                "farm",
                "river",
                "park",
                "zoo",
                "palace",
                "toyshop",
                "museum"
            ],
            magic: " Then {theBikes} gave a little wobble. The wheels lifted off the ground. {TThey} pedalled up into the sky, past the moon-bright clouds.",
            setoff: "{Name} got on a bike with a shiny bell, with {friend} riding alongside. Ring, ring went the bell. And off {tThey} pedalled, wheels whirring.",   // V4.132: one hop only, ring ring before off they went (Laurence, 2026-12-13)
            journey: "{TThey} pedalled along the lanes, past hedges and fields. {magic} After a little while, {tThey} slowed down, and got off {tOffBikes} {inPlace}.",
            home: "Then {tThey} climbed back on {tOffBikes}. {TThey} pedalled slowly home, along the quiet lanes.",   // V4.91 (class D): the owls are gone - a bike journey is a day trip (its boarding lead says "That day"), and owls hooting on the ride home smeared the story's clock into night; the party pedals home at the day's end and is in bed for the night beats that follow
            onway: [
                "Then the chain came off with a clatter and a clank, and the bike wobbled to a stop. \"Oh no,\" said {Name}. {He} looked at the chain, and thought hard, then hooked it back on, one link at a time. {His} fingers were all oily, but the bike was ready, and off {tThey} pedalled again.",
                "Then {tThey} came to a very steep hill. {TThey} pedalled and puffed, but the bike went slower, and slower, until it stopped. So {Name} got off and pushed it, step by step, all the way to the top. Then {he} hopped back on, and whizzed down the other side. Wheee!"
            ]
        },
        train: {
            label: "Steam Train",
            emoji: "🚂",
            natural: [
                "forest",
                "beach",
                "castle",
                "desert",
                "northpole",
                "mountain",
                "pudding",
                "farm",
                "river",
                "zoo",
                "palace",
                "toyshop", "museum",
                "france"
            ],
            magic: " Then the track curled up into the sky. The little train chugged along it. It chugged up through the clouds, and in among the stars.",   // V4.93: the announcement is dead (Laurence's ruling) - the track curling into the sky is the effect, and a grown-up riding along does his gesture just before it (the {magic} token in buildStory)
            setoff: "{Name} walked to the station. {He} climbed aboard a shiny green steam train, with {friend} close behind. The whistle went toot, toot, and with a puff of white steam, off {tThey} chugged.",   // V4.47: the journey begins at home - they walked to the station first (Laurence's second reader pass; train only - the other vehicles honestly start at home already)
            journey: "Chuff, chuff, chuff went the train, past fields and villages and over bridges. The wheels went clickety-clack, clickety-clack, clickety-clack on the track. Clickety-clack, clickety-clack, clickety-clack on the track!{magic} After a little while, the train slowed down, slower and slower, and puffed to a stop. Then {tThey} climbed out of the train {trainStop}.",   // V4.47: the clickety-clack gains "on the track" and comes twice, a little refrain of its own; the arrival sentence is split in two   // V4.48: both soundings now come BEFORE {magic} - the place's near line is inserted at {magic}, so the museum was sighted between the two soundings and the second read as the journey restarting (the V4.47 Improve comparison's blind grader faulted the raw for exactly that); the refrain is intact, twice, ending "on the track", and the split arrival stands
            home: "Then {tThey} climbed back aboard the steam train. {TThey} chugged home through the night. Clickety-clack, clickety-clack went the wheels, as gentle as a lullaby.",
            onway: [
                "Then, with a long squeal, the train stopped. A cow was standing right in the middle of the line. It was chewing slowly. It looked at the train, as if it had never seen one before. \"Toot, toot!\" went the whistle. The cow didn't move. So {Name} climbed down and offered it a handful of hay. The cow followed {him} happily off the track.",
                "Then the train went into a long, dark tunnel, and the lights inside flickered out. It was very, very dark. \"Don't worry,\" said {Name}. \"Let's count.\" One, two, three... and by the time {tThey} got to ten, out came the train into the soft evening light."
            ]
        },
        horse: {
            label: "Horse",
            emoji: "🐴",
            natural: [
                "forest",
                "beach",
                "castle",
                "desert",
                "northpole",
                "mountain",
                "pudding",
                "farm",
                "river",
                "park",
                "palace"
            ],
            magic: " Then the horse gave a happy neigh. It galloped up a shimmering rainbow. It galloped higher and higher, all the way into the sky.",
            setoff: "{Name} climbed up onto a gentle brown horse called Chestnut, with {friend} riding along too. Clip, clop, clip, clop, off {tThey} went, nice and steady.",
            journey: "Chestnut trotted along country lanes and across green meadows, swishing her tail and nodding her head. Sometimes she walked, sometimes she trotted, and once, just for fun, she cantered.{magic} After a little while, she slowed down, slower and slower. Then she stopped. And {tThey} arrived {inPlace}.",
            home: "Then Chestnut carried {tThem} slowly home under the moon, clip, clop, clip, clop. It was as gentle as a rocking chair.",
            onway: [
                "Then Chestnut stopped, and wouldn't go any further. In front of her was a big, splashy puddle, and Chestnut did not like puddles at all. \"It's only water,\" said {Name}, stroking her nose. Then {he} showed her the way round the side. Chestnut stepped round it very carefully, with a happy snort.",
                "Then Chestnut spotted a tree full of juicy apples, and trotted straight over for a snack. \"Chestnut, this isn't the way!\" laughed {NameAll}. So {Name} let Chestnut have just one apple, crunch. Then Chestnut trotted back onto the path, very pleased with herself."
            ]
        },
        tractor: {
            label: "Tractor",
            emoji: "🚜",
            natural: ["forest", "beach", "castle", "desert", "northpole", "mountain", "pudding", "farm"],
            magic: " When the road came to an end, a shimmering rainbow road appeared. {TThey} carried on along it, up and up, all the way.",   // V4.93: the announcement is dead, as in the car's (Laurence's ruling) - the rainbow road is the effect, and a grown-up's gesture stands before it in the {magic} token where he rides along
            setoff: "{Name} climbed up into the cab of a big green tractor, with {friend} squeezed in alongside. Brrrm, brrrm went the engine, and off {tThey} rumbled down the farm track.",
            journey: "The tractor rumbled along muddy lanes, past cows and sheep and a field of tall sunflowers. The big wheels went bump, bump over the puddles, splash!{magic} After a little while, the tractor slowed down. It chugged to a stop. Then {tThey} climbed down {inPlace}.",
            home: "Then the big green tractor carried {tThem} home. It rumbled softly down the lanes. Its lamps glowed like two friendly eyes in the dark.",
            onway: [
                "Then, squelch! The big back wheel sank deep into the mud, and the tractor wouldn't move. Brrrm, brrrm went the engine, but {tThey} {tWere} stuck. So {Name} found some old planks. {Name} pushed the planks under the wheel. With one more brrrm, out the tractor came. Hooray!",
                "Then a mother hen stepped out in front of the tractor. All her chicks stepped out too: one, two, three, four, five, six. They walked very slowly across the lane. So {Name} stopped, and waited. And {he} counted every chick, until the very last one had reached the other side."
            ]
        },
        boat: {
            label: "Motor Boat",
            emoji: "⛵",
            natural: [
                "forest",
                "beach",
                "castle",
                "northpole",
                "pudding",
                "jungle",
                "river",
                "france",
                "australia",
                "japan",
                "usa"
            ],
            magic: " When the water came to an end, a magic wave lifted the motor boat up like a kite. {TThey} motored on through the air. {TThey} glided over the clouds.",
            setoff: "At the town harbour stood a motor boat. It was an unusual way to travel, but it was fun. Life jackets went on, one for everybody. Nobody would climb aboard without one. Then {tThey} jumped into the boat. And the engine started and made a phut phut phut noise.",
            journey: "It was quite noisy in the boat. The engine went phut, phut, phut. The sea crashed against the side as the boat cut through the waves. Seagulls called. Once, a dolphin leapt out of the water.{magic} After a little while, the boat slowed down. It bumped to a stop. Then {tThey} stepped out {inPlace}.",
            home: "By then the sky was turning pink. They walked back to the boat. They put on their life jackets and jumped into the boat. Then {tThey} motored home. The boat cut quickly through the water, spray flying up behind {tThem}. The harbour lights came nearer and nearer.",
            // V3.21: on a river (Muse): a river ride, the same wind moment, and a heron instead of the sea turtle
            river: {
                "places": [
                    "river",
                    "forest",
                    "castle",
                    "jungle",
                    "pudding"
                ],
                "journey": "Slip, slop went the water against the boat. And the green banks slid slowly by, all reeds and willows. Ducks paddled out of the way. Dragonflies skimmed the water. Once, a kingfisher flashed past, blue as a jewel.{magic} After a little while, the boat slowed down. It bumped to a stop. Then {tThey} stepped out {inPlace}.",
                "onway": [
                    "Then the little engine coughed and stopped. The boat bobbed about, but it didn't go anywhere. \"Hmm,\" said {Name}. So {tEverybody} patted the engine, very gently. Putt, putt, putt, it said again. Off {tThey} motored again.",
                    "Just ahead, in the middle of the river, stood a heron. It was still as a statue, watching the water for fish. {TThey} waited without a word, until it spread its great wings and rose away. And then {tThey} sailed on."
                ]
            },
            onway: [
                "Then the little engine coughed and stopped. The boat bobbed about, but it didn't go anywhere. \"Hmm,\" said {Name}. So {tEverybody} patted the engine, very gently. Putt, putt, putt, it said again. Off {tThey} motored again.",
                "Then the boat gave a bump. Something big and grey was right in the way. It was a big old turtle, fast asleep! \"Excuse me,\" whispered {Name}. The turtle opened one sleepy eye, and gave a great big yawn. Then it slowly swam aside to let {tThem} pass."
            ]
        },
        hovercraft: {
            label: "Hovercraft",
            emoji: "🛥️",
            natural: ["beach", "castle", "desert", "northpole", "pudding"],
            magic: " When there was nowhere left to skim, the hovercraft simply floated up into the air. It skimmed across the clouds instead.",
            setoff: "{Name} climbed into a bright orange hovercraft, with {friend} close behind. Its big skirt puffed up with air. With a roar and a whoosh, it floated just above the ground. It zoomed away.",
            journey: "The hovercraft skimmed over water and sand, mud and puddles, as smooth as anything. Whoosh! Spray splashed up on both sides, and {tThey} laughed.{magic} After a little while, it slowed down, and settled with a big sigh of air. Then {tThey} stepped out {inPlace}.",
            home: "Then the hovercraft carried {tThem} home, skimming softly through the night, with the stars twinkling all around {tThem}.",
            onway: [
                "Then, pffft! The big puffy skirt began to go flat, and the hovercraft sank down with a sigh. \"There's a little hole,\" said {Name}. {He} found a sticky patch and pressed it on, very firmly. Whoosh! Up puffed the skirt again, and away {tThey} zoomed.",
                "Then the hovercraft skimmed straight into a great cloud of bubbles, and nobody could see a thing. \"Slow down!\" laughed {NameAll}. And {tThey} drifted along very gently, until the bubbles popped, one by one, and the way was clear."
            ]
        },
        submarine: {
            label: "Submarine",
            emoji: "🐠",
            natural: ["beach", "northpole", "pudding", "sea"],
            magic: " Then, with a magical wiggle, the submarine swam on and on, through water that sparkled like stars.",
            setoff: "{Name} climbed down into a little yellow submarine, with {friend} close behind. The hatch closed with a clunk, and down, down, down {tThey} went, under the waves.",
            journey: "Through the round windows, {tThey} saw shoals of silver fish, and waving seaweed. A big, slow turtle winked at {tThem}. Bubbles went blub, blub, blub.{magic} After a little while, the submarine rose up, up, up. It popped out of a magic pool {inPlace}. Then {tThey} climbed out.",
            home: "Then the little yellow submarine carried {tThem} home. It glided softly through the deep, quiet water. All the fish there were fast asleep.",
            onway: [
                "Then a curious octopus wrapped all eight arms around the submarine, and gave it a big squeeze. The submarine stopped, and the lights flickered. \"I think it wants to say hello,\" said {Name}, and waved through the round window. The octopus waved back with all eight arms, and let {tThem} go.",
                "Then the submarine got tangled in a great big bunch of seaweed. And it couldn't move forwards or backwards. \"Hmm,\" said {Name}. So {tThey} turned the propeller round, very slowly, the other way. Bit by bit, the seaweed unwound. Then {tThey} {tWere} free."
            ]
        },
        plane: {
            label: "Plane",
            emoji: "✈️",
            natural: [
                "forest",
                "beach",
                "castle",
                "desert",
                "northpole",
                "mountain",
                "pudding",
                "jungle",
                "palace",
                "france",
                "australia",
                "kenya",
                "japan",
                "usa"
            ],
            magic: " Then {tThey} went higher and higher, so high that the birds below looked like tiny dots.",
            setoff: "{Name} climbed the steps into a little blue plane, with {friend} close behind. Seatbelts safely buckled, and with a whoosh, the plane zoomed down the runway and up into the sky.",
            journey: "Up above the clouds, the sky was pink and gold. Far below, the fields looked like a patchwork quilt, and the rivers shone like silver ribbons.{magic} Before long, the plane came gently down. Then {tThey} landed {inPlace}.",
            home: "Then {tThey} flew home in the little blue plane. They flew high above the sleeping world. The houses below twinkled like tiny stars.",
            onway: [
                "Then the plane flew into a big, bumpy cloud. Bump, bump, wobble! {tEverybodys} tummy went up and down. \"Hold on tight,\" said {Name}. \"It's only a cloud.\" And soon {tThey} popped out the other side, into the calm, golden sky.",
                "Then, out of the window, {tThey} saw a little bird. The bird was flying alongside. It was flapping as hard as it could. It looked very tired. \"Can we help?\" said {Name}. So the plane slowed right down. The little bird hopped onto the wing. The bird rode along with {tThem}, as far as the clouds. Then it gave a cheerful chirp, and flew off home to its nest."
            ]
        }
    },
    conflicts: {
        disagree: {
            label: "Disagreement",
            emoji: "🤔",
            start: [
                "{cA} wanted to hurry, but {cB} wanted to go slowly and carefully. \"Fast is best,\" said {cA}. \"No, slow and careful is best!\" said {cB}. And for a little while, they were stuck."
            ],
            mend: [
                "\"How about we take turns choosing?\" said {cB}. \"That's fair,\" said {cA}. So they shook hands, and from then on, they took turns, and everything went much better."
            ]
        },
        fallingout: {
            label: "Falling Out",
            emoji: "💔",
            start: [
                "{cA} and {cB} both wanted to be the leader. \"It's my turn to go first!\" \"No, it's mine!\" They said some cross words, and carried on in a grumpy silence, not looking at each other.",
                "{cA} built a little tower out of the things lying around, and {cB} accidentally knocked it over. \"You did that on purpose!\" said {cA}. \"I didn't!\" said {cB}. And they both turned away, feeling cross and sad.",
                "{cA} and {cB} both wanted the best place, right at the front where they could see everything. \"I was here first!\" said {cA}. \"But I want a turn!\" said {cB}. They said some cross words, and carried on in a grumpy silence, not looking at each other."   // V4.15: the "same job" variant presupposed a job no story had introduced (Step 6 loop 1)
            ],
            mend: [
                "After a while, {cA} whispered, \"I'm sorry I was cross.\" \"I'm sorry too,\" said {cB}. They had a big hug, and felt much better. Soon they were laughing together again, as if the cross words had never been.",
            ]
        },
        struggle: {
            label: "Something very hard",
            emoji: "🧗",
            start: [
                "Then came the hardest part of all. {hard} {Name} wanted to stop.",
                "This part was really, really hard. {hard}"
            ],
            mend: [
                "But {Name} took a deep breath. \"Little steps,\" {he} said. And bit by bit, it got easier. \"We can do this,\" everyone said, and they kept going, together.",
                "\"Let's keep going,\" said {keepGoer}. \"Little steps.\" So they kept going, slowly but surely, and bit by bit, the hardest part got easier. And when the hardest part was behind them, they all cheered."
            ]
        }
    },
    endingsList: {
        sleep: {
            label: "Falling asleep",
            emoji: "😴"
        },
        happily: {
            label: "Happily ever after",
            emoji: "🌈"
        },
        party: {
            label: "A party",
            emoji: "🎉",
            festive: true,
            scene: "{helperName} had brought a big party bag along. {HShe} opened it. Out came paper lanterns, tiny sandwiches, and a cake with pink icing. Then it was time for a party! {naughtyJoin} They laughed and played games until the moon was high.",
            more: "Then {helperName} fetched a cake, and the little party began. {HShe} hummed. {clapAlongShort} Soon everyone was yawning. {naughtyJoin}"   // V4.16: the continuation now begins the party itself, gently - the old text presupposed a party the story may never have shown (Step 7 loop 1)   // V4.44: P5 - the opener varied ("And then..." opened every continuation)
        },
        dance: {
            label: "A dance",
            emoji: "💃",
            festive: true,
            scene: "{helperName} sang a fast, clapping tune. {Name} stamped and spun round and round. {helperName} danced too, wobbly, and got the steps wrong, and everybody laughed. {naughtyJoin} They danced until they were breathless and their legs ached.",
            more: "And then {helperName} sang it again, faster. They stamped and spun, round and round, until everyone was breathless and laughing. {naughtyJoin}"   // V4.16: the continuation now begins the dancing itself - the old text presupposed dancing the story may never have shown (Step 7 loop 1)
        },
        gifts: {
            label: "Exchanging gifts",
            emoji: "🎁",
            festive: true,
            scene: "Before it was time to go, {oneName} looked round {inPlace}. {oneName} was looking for a present. {Name} found {giftGive} and gave it to {giftTo}. {giftTo} looked round too. {giftTo} found {giftGet}. In return, {giftTo} gave it to {Name}. {He} would always remember this night. {naughtyJoin}",   // V4.123: no presents materialising (Laurence, 2026-12-12) - each present is found in the place, in front of the listener, before it is given
            more: "And then {oneName} found {giftGive} {inPlace}. {Name} gave it to {giftTo}. {giftTo} found {giftGet} and gave it back. They were to remember the day by. {naughtyJoin}"
        },
        picnic: {
            label: "Picnic under the stars",
            emoji: "🧺",
            festive: true,
            scene: "{helperName} fetched a picnic basket. Inside were jam sandwiches, warm drinks and sweet strawberries. Then they all sat down for a picnic under the first stars. The evening grew soft and still. They sat close together. {helperName} told stories while they munched happily. {naughtyJoin}",
            more: "And {helperName} fetched a picnic basket. The picnic began under the twinkling stars. There were stories and laughter. It went on until the very last crumb was gone. {naughtyJoin}"
        },
        fireworks: {
            label: "Fireworks",
            emoji: "🎆",
            festive: true,
            scene: "{helperName} had some gentle fireworks ready. As the sky grew dusky, {hshe} lit the first one. Pop! Fizz! It sparkled red, gold and green. Everyone sat together with {helperName}. They said \"Ooooh\" and \"Aaaah\" at every one. {naughtyJoin}",
            more: "Last of all, {helperName} lit some gentle fireworks. They sparkled red, gold and green. Everyone said \"Ooooh\". {naughtyJoin}"   // V4.44: P5 - the opener varied, as the party continuation above
        },
        singsong: {
            label: "A sing-song",
            emoji: "🎶",
            festive: true,
            scene: "Then everyone gathered round for a sing-song. {helperName} hummed the tune. {clapAlongShort} And the songs grew softer and sleepier, until everyone was swaying gently. {naughtyJoin}",
            more: "And {helperName} hummed a sleepy tune. The singing went on, softer and softer, until everyone was yawning. {naughtyJoin}"
        },
        promise: {
            label: "A promise to meet again",
            emoji: "🤝",
            scene: "When it was time to say goodbye, {Name} gave {helper} a big hug. \"Will we see you again?\" asked {Name}. \"Of course,\" said {helper}. \"Promise?\" \"I promise.\" And that was a proper promise. {naughtyJoin}",
            more: ""
        }
    },
    goodnight: [
        "Back home. {Name} snuggled into {bed}. {He} closed {his} eyes. Goodnight, {NameAll}. Sweet dreams.",
        "That night, {Name} fell asleep with a smile, dreaming of everything that had happened. Night night, {NameAll}.",
        "Home at last. {He} {wasW} tucked up in {bed}. {Name} gave a big yawn. And soon {he} was fast asleep."
    ],
    happilyLine: "And they all lived happily ever after.",
    themes: {
        kindness: {
            label: "Kindness",
            emoji: "💗",
            acts: [
                "On the way, {pal} looked tired and a little bit sad. {Name} stopped, waited, and walked at {palHis} pace, so nobody was left behind. \"Thank you,\" said {pal}. \"That was kind.\"",
                "{helper} was struggling with something heavy. Very gently, {Name} helped {helper} lift it and set it down safely. \"There you go,\" {he} whispered. And {helper} smiled a thank-you smile, just for {him}."
            ],
            echo: "{Name} thought about the little kind things {he} had done today. And {he} thought how kindness makes everyone feel warm inside."
        },
        generosity: {
            label: "Generosity",
            emoji: "🎁",
            acts: [
                "When they stopped for a little rest, {Name} shared everything. {Name} shared the juiciest strawberries. {Name} shared the softest cushion. {Name} shared the very best spot to sit. \"Sharing makes it taste even better,\" said {friend}."
            ],
            echo: "Giving is a funny thing, {Name} thought. It makes you feel richer, not poorer."
        },
        loyalty: {
            label: "Loyalty",
            emoji: "🤝",
            acts: [],
            echo: "Good friends stick together, through thick and thin. And that is just what friends are for."
        },
        honesty: {
            label: "Honesty",
            emoji: "🌟",
            acts: [
                "Oh dear! {Name} accidentally knocked over a little pot of flowers, and it broke. Nobody had seen. But {Name} went straight to the owner, a kind old rabbit. \"I'm sorry,\" {he} said. \"It was me.\" \"Thank you for telling me,\" said the rabbit with a smile. \"Telling the truth is very brave.\" And together they planted the flowers in a brand new pot."
            ],
            echo: "Being honest is always the best thing, even when it's hard. {Name} knew that now."
        },
        bravery: {
            label: "Bravery",
            emoji: "🦁",
            acts: [],
            echo: "Being brave doesn't mean never feeling scared. It means feeling a little bit scared, and doing it anyway. {Name} had been very brave today."
        },
        patience: {
            label: "Patience",
            emoji: "🐌",
            acts: [
                "Just then, a long, long line of baby snails began to cross in front of them. They went very, very slowly. {friend} wanted to hurry, but {Name} said, \"Let's wait. They're doing their best.\" So they waited, and counted the snails, all the way up to twenty.",
                "The next part took a very long time, and it would have been easy to give up. But {Name} kept going, slowly and carefully, a little bit at a time. \"Good things are worth waiting for,\" {he} said."
            ],
            echo: "Waiting can be hard, but {Name} had learned that the best things are worth waiting for."
        },
        teamwork: {
            label: "Teamwork",
            emoji: "🙌",
            acts: [],
            echo: "Things that are hard on your own can be easy together. That was the best thing {Name} learned today."
        },
        forgiveness: {
            label: "Forgiveness",
            emoji: "🕊️",
            acts: [
                "{friend} accidentally bumped into {Name}, and down they all went, plop, in a heap. \"Oh no, I'm so sorry,\" said {friend}. For a moment, {Name} felt cross. Then {he} gave {friend} a hug. \"That's all right,\" {he} said. \"Accidents happen. I forgive you.\" And they all got up again, laughing.",
                "{pal} bumped into {Name} and knocked {him} over, plop, onto the ground. \"I'm sorry!\" said {pal}, looking very worried. {Name} got up, brushed {him}self down, and smiled. \"I forgive you,\" {he} said. \"Let's be friends.\" And {pal} smiled with happiness."
            ],
            echo: "Saying sorry, and saying \"I forgive you\", are two of the most magical things in the world."
        },
        thanks: {
            label: "Saying thank you",
            emoji: "🙏",
            late: true,
            acts: [
                "\"Thank you for coming with me,\" {Name} said to {friend}. \"I couldn't have done it without you.\" {friend} went pink with happiness. \"Thank you for asking me,\" {fhe} said."
            ],
            echo: "And {Name} gave one last, sleepy thank-you, for a lovely, lovely evening."
        },
        including: {
            label: "Including others",
            emoji: "🫶",
            acts: [
                "Some little creatures were playing a game, but one small rabbit was sitting on the edge, all alone. \"Come and play with us!\" {Name} called. The little rabbit's ears shot up with joy. And soon everyone was playing together, and nobody was left out.",
                "They found a lovely spot to sit. {Name} made room for everyone. {Name} even made room for a shy little mole. The mole had been watching from a distance. \"There's space for one more,\" {he} said, shuffling up. \"There's always space for one more.\""
            ],
            echo: "Everyone feels happier when nobody is left out. {Name} would always remember that."
        },
        yourself: {
            label: "Being yourself",
            emoji: "🌈",
            acts: [
                "{pal} did something clever, in {palHis} own way. {Name} smiled. \"I like how you do it,\" {he} said, \"and I like being me.\" And they carried on, each in their own way.",
                "{friend} wished {fhe} could be bigger, or faster, or cleverer. \"But we like you just the way you are,\" said {Name}. And {friend} felt as warm as toast."
            ],
            echo: "Everyone is different, and that's what makes the world so wonderful. {Name} was glad to be {him}self."
        }
    },
    charTypes: {
        giant: {
            label: "Giant",
            emoji: "🦶",
            noun: "giant",
            kind: "a big, gentle giant",
            a_hero: "a big, gentle giant",
            house: "a huge house",
            land: "giantland",
            bed: "an enormous bed with a patchwork quilt as big as a field",
            hello: "waved a hand as big as a tablecloth",
            traits: [
                "{X} was as tall as a house, with hands as big as tablecloths. But {xhe} was as gentle as a lamb. {X} always walked on tiptoe, so as not to squash anything small.",
                "{X} had the biggest heart in the whole wide world. The voice was so deep. It rumbled like a happy drum, whenever {xhe} laughed."
            ],
            skill: [
                "{X} stretched up tall and peered over the very tops of everything. Nobody else could see up there, and {xhe} spotted {step}. \"Over there!\" {xhe} whispered, as quietly as a giant possibly can."
            ],
            friendBed: "{X} waved goodnight with {xhis} enormous hand. Then {xhe} tiptoed home, so softly that not a single leaf woke up.",
            cross: "a cross, scowling giant",
            bad: "{NHe} stamped {nhis} enormous feet: THUD, THUD, THUD. The whole ground shook. {NHe} blew all the leaves off the trees. One huffy puff blew them all off.",
            look: "a huge, gentle giant"
        },
        fairy: {
            label: "Fairy",
            emoji: "🧚",
            noun: "fairy",
            kind: "a tiny fairy",
            a_hero: "a tiny fairy",
            house: "a toadstool house",
            land: "fairyland",
            bed: "a bed made from a soft rose petal",
            hello: "fluttered {xhis} shimmering wings",
            traits: [
                "{X} was no bigger than your thumb, with wings that shimmered like a soap bubble.",
                "Wherever {X} went, {xhe} left a little trail of golden sparkles. And the flowers all turned to say hello."
            ],
            skill: [
                "{X} waved {xhis} tiny wand, and a sprinkle of fairy dust floated down, twinkling like stardust. Everything it touched began to glow softly, lighting up the way.",
                "{X} fluttered {xhis} wings and sprinkled a little fairy dust, and everyone's feet lifted gently off the ground. They floated along together, as light as dandelion seeds."
            ],
            friendBed: "{X} fluttered into a tiny bed made from half a walnut shell. And {xhis} wings glowed gently as {xhe} fell asleep.",
            cross: "a cross little fairy with a scowl",
            bad: "{NHe} waved {nhis} wand, ZAP! and all the flowers closed up tight and turned grey. \"No more pretty things!\" {nhe} squeaked crossly.",
            look: "a tiny fairy with shimmering wings"
        },
        witch: {
            label: "Witch",
            emoji: "🧙‍♀️",
            noun: "witch",
            kind: "a kind witch",
            a_hero: "a little witch",
            house: "a cottage with a crooked chimney",
            land: "witchland",
            bed: "a cosy bed under a patchwork quilt, with a black cat curled up at the end",
            hello: "tipped {xhis} pointy hat",
            traits: [
                "{X} had a pointy hat, a broomstick that loved to do loop-the-loops, and a black cat called Midnight.",
                "{X}'s spells didn't always work, but they always made everyone laugh. Once, {xhe} tried to make a cake, and made a frog in a top hat instead."
            ],
            skill: [
                "{X} stirred a little pot, said a magic word, and POOF! Out came exactly what they needed, with a puff of purple smoke that smelled of toffee.",
                "\"Hop on!\" said {X}, and everyone climbed onto {xhis} broomstick. Whoosh! Up they flew, and landed gently, just where they needed to be."
            ],
            friendBed: "{X} flew home on {xhis} broomstick, with {xhis} black cat waving its tail goodnight.",
            cross: "a wicked witch with a crooked hat and a cackling laugh",
            bad: "\"Hee hee hee!\" {nhe} cackled, and waved {nhis} wand. ZAP! All the colours faded, and everything went grey. \"Nobody is allowed to be happy here!\" {nhe} screeched.",
            look: "a witch with a pointy hat and a broomstick"
        },
        wizard: {
            label: "Wizard",
            emoji: "🧙",
            noun: "wizard",
            kind: "a kind old wizard",
            a_hero: "a little wizard",
            house: "a tall, twisty tower",
            land: "castle",
            bed: "a bed covered in silver stars",
            hello: "twirled {xhis} wand, making little stars pop",
            traits: [
                "{X} had a long blue robe covered in silver stars. And {xhis} tall pointy hat wobbled whenever {xhe} laughed.",
                "{X} knew a spell for almost everything. But {xhis} favourite spell of all was the one that made people smile."
            ],
            skill: [
                "{X} tapped {xhis} staff on the ground. The way ahead lit up with tiny silver stars. The stars showed them the way to {snug}.",
                "{X} whispered a spell, and a soft, glowing bubble floated around them, keeping them safe and warm."
            ],
            friendBed: "{X} said a sleepy spell, and a little cloud carried {xhim} home to {xhis} tower, snoring gently.",
            cross: "a grumpy old wizard with a stormy face",
            bad: "{NHe} pointed {nhis} wand, and a grey rain cloud appeared right over everyone's heads: drip, drip, drip. \"Ha!\" {nhe} said. \"Now you're all as grumpy as me.\"",
            look: "a wizard in a long blue robe covered in silver stars"
        },
        elf: {
            label: "Elf",
            emoji: "🧝",
            noun: "elf",
            kind: "a cheerful little elf",
            a_hero: "a little elf",
            house: "a cosy house under the roots of an old tree",
            land: "forest",
            bed: "a tiny bed with a moss pillow",
            hello: "jingled the little bell on {xhis} hat",
            traits: [
                "{X} had pointy ears, and a green hat with a bell on top. And {xhis} fingers were the quickest, cleverest in the world.",
                "{X} could make anything at all, from toy boats to tiny shoes. And {xhe} always whistled while {xhe} worked."
            ],
            skill: [
                "{X} pulled a tiny hammer and some string from {xhis} pocket. Tap, tap, tap. {X} had made exactly what they needed.",
                "{X} knew every secret path, because elves always do. \"This way,\" {xhe} whispered, and led them along a hidden trail."
            ],
            friendBed: "{X} curled up in a tiny bed, with a moss pillow. The bell on {xhis} hat gave one last, sleepy jingle.",
            cross: "a cross little elf with a frown",
            bad: "{NHe} had tied everyone's shoelaces together, and hidden all their hats. \"Ha!\" {nhe} said. \"Serves you right.\"",
            look: "a little elf with pointy ears and a green hat with a bell"
        },
        mermaid: {
            label: "Mermaid",
            emoji: "🧜‍♀️",
            noun: "mermaid",
            kind: "a friendly mermaid",
            a_hero: "a little mermaid",
            house: "a shell house under the sea",
            land: "beach",
            bed: "a bed made from a giant scallop shell",
            hello: "flicked {xhis} shimmering tail",
            traits: [
                "{X} had a shimmering tail of blue and green. And {xhe} had long hair that floated like seaweed in the water.",
                "{X} could swim faster than a dolphin. And {xhe} could sing so sweetly that the fishes stopped to listen."
            ],
            skill: [
                "{X} sang a soft, magical song, and a family of dolphins came to help, clicking and whistling happily.",
                "{X} knew every secret of the sea and the shore. \"I know where to look,\" {xhe} said, and pointed the way with {xhis} shimmering tail."
            ],
            friendBed: "{X} waved goodnight with {xhis} tail, and went home to {xhis} shell house under the sea.",
            cross: "a cross mermaid with a stormy frown",
            bad: "{NHe} slapped {nhis} tail, SPLASH! and soaked everyone from head to toe. \"Go away!\" {nhe} said crossly.",
            look: "a mermaid with a shimmering blue and green tail"
        },
        princess: {
            label: "Princess",
            emoji: "👸",
            noun: "princess",
            kind: "a kind princess",
            a_hero: "a little princess",
            house: "a castle with tall towers",
            land: "castle",
            bed: "a four-poster bed with silky curtains",
            hello: "gave a little curtsey and a big smile",
            traits: [
                "{X} lived in a castle with tall towers. But {xhe} liked muddy puddles, just as much as crowns and gowns. And {xhe} liked climbing trees, just as much.",
                "{X} was the kindest princess in the land, and {xhe} always had time for everyone. {X} said hello to everyone, from the king to the smallest mouse."
            ],
            skill: [
                "{X} took a little silver whistle from {xhis} pocket and blew. Tweet! A royal white horse came trotting up. \"Climb on,\" said {X}, and they rode off together.",
                "{X} was very good at bringing everyone together. \"Let's all help,\" {xhe} said, and soon everyone was joining in."
            ],
            friendBed: "{X} gave a sleepy wave, and went home to {xhis} four-poster bed with the silky curtains.",
            cross: "a cross, haughty princess",
            bad: "{NHe} stamped {nhis} foot. \"I want it ALL for myself!\" {nhe} shouted, and {nhe} snatched up every single flower and stuffed them into {nhis} crown.",
            look: "a kind princess in a simple gown and a small crown"
        },
        prince: {
            label: "Prince",
            emoji: "🤴",
            noun: "prince",
            kind: "a kind prince",
            a_hero: "a little prince",
            house: "a castle with tall towers",
            land: "castle",
            bed: "a four-poster bed with velvet curtains",
            hello: "gave a little bow and a big smile",
            traits: [
                "{X} lived in a castle with tall towers. But {xhe} liked muddy puddles, much more than crowns and capes. And {xhe} liked climbing trees, much more.",
                "{X} was the kindest prince in the land, and {xhe} always had time for everyone. {X} said hello to everyone, from the queen to the smallest mouse."
            ],
            skill: [
                "{X} took a little silver whistle from {xhis} pocket and blew. Tweet! A royal white horse came trotting up. \"Climb on,\" said {X}, and they rode off together.",
                "{X} was very good at bringing everyone together. \"Let's all help,\" {xhe} said, and soon everyone was joining in."
            ],
            friendBed: "{X} gave a sleepy wave, and went home to {xhis} four-poster bed with the velvet curtains.",
            cross: "a cross, haughty prince",
            bad: "{NHe} stamped {nhis} foot. \"I want it ALL for myself!\" {nhe} shouted, and {nhe} snatched up every single flower and stuffed them into {nhis} crown.",
            look: "a kind prince with a cape and a small crown"
        },
        spider: {
            heroKind: "animal",   // V3.36: compatibility tag (Muse): no bedroom, clothes or toothbrush
            label: "Spider",
            emoji: "🕷️",
            noun: "spider",
            kind: "a big, hairy spider",
            a_hero: "a big, friendly spider",
            house: "a silky web in a quiet corner",
            land: "forest",
            bed: "a soft silk hammock",
            hello: "waved all eight legs at once",
            traits: [
                "{X} had eight hairy legs and rather a lot of eyes. Some people thought {xhe} looked a bit scary. But {xhe} had the kindest, friendliest heart in the whole wide world.",
                "{X} could spin the most beautiful webs. They sparkled with dewdrops in the morning, like necklaces of tiny stars."
            ],
            skill: [
                "{X} spun a long, silky thread, and everybody held on to it. They held on one behind the other, so that nobody could get lost.",
                "{X} spun a beautiful web. The web sparkled like a necklace of tiny stars. It trembled at the faintest sound. It shone so brightly. And everyone knew just which way to go. Everyone cheered, and {X} went so shy that all eight of {xhis} knees went wobbly."
            ],
            friendBed: "{X} spun a tiny hammock in the corner of the window, and climbed in. And {xhe} waved goodnight with all eight legs.",
            cross: "a cross, hairy spider",
            bad: "{NHe} had spun sticky webs all across the way, so that nobody could get past. \"Go away!\" {nhe} hissed.",
            look: "a big, hairy but friendly spider"
        },
        animal: {
            heroKind: "animal",   // V3.36: compatibility tag (Muse): no bedroom, clothes or toothbrush
            label: "Talking animal",
            emoji: "🦡",
            noun: "{species}",
            kind: "a friendly {species}",
            a_hero: "a little {species}",
            house: "a cosy burrow",
            land: "forest",
            look: "a friendly {species}",
            bed: "a cosy nest of soft leaves and moss",
            hello: "gave a friendly wave of {xhis} paw",
            traits: [
                "{X} was a friendly {species} with bright, twinkly eyes. And {xhe} knew every path and every puddle for miles around.",
                "{X} loved a good chat, a good snack, and a good adventure, and not always in that order."
            ],
            skill: [
                "{X} sniffed the air with {xhis} clever nose. \"This way,\" {xhe} said, and led them straight along the right path.",
                "{X} knew all the other animals. Soon a rabbit, two mice and a robin were all helping them look."
            ],
            friendBed: "{X} curled up in a cosy nest at the foot of the bed. And {xhe} tucked {xhis} nose under {xhis} tail.",
            cross: "a cross, grumbly {species}",
            bad: "{NHe} had dug holes all along the path, so that everyone kept tripping over. \"Go away!\" {nhe} growled."
        },
        unicorn: {
            heroKind: "animal",   // V3.36: compatibility tag (Muse): no bedroom, clothes or toothbrush
            label: "Unicorn",
            emoji: "🦄",
            noun: "unicorn",
            kind: "a gentle unicorn",
            a_hero: "a little unicorn",
            house: "a meadow full of flowers",
            land: "fairyland",
            look: "a white unicorn with a rainbow mane and a golden horn",
            bed: "a bed of soft clover under the stars",
            hello: "tossed {xhis} rainbow mane",
            traits: [
                "{X} had a mane of every colour of the rainbow. And {xhis} golden horn glowed softly in the dark.",
                "Wherever {X} trotted, little flowers popped up in {xhis} hoof prints."
            ],
            skill: [
                "{X}'s golden horn began to glow, brighter and brighter, until it lit up the whole way ahead.",
                "\"Climb on my back,\" said {X}. And away they galloped, so fast that the wind whistled in their ears."
            ],
            friendBed: "{X} curled up at the foot of the bed, {xhis} horn glowing softly, like a night-light.",
            cross: "a cross unicorn with a stormy mane",
            bad: "{NHe} stamped {nhis} hooves, and all the flowers turned grey. \"No more pretty things!\" {nhe} neighed crossly."
        },
        knight: {
            label: "Knight",
            emoji: "🛡️",
            noun: "knight",
            kind: "a brave knight",
            a_hero: "a little knight",
            house: "a stone tower",
            land: "castle",
            look: "a knight in shining armour",
            bed: "a bed with a patchwork quilt. A wooden sword hung on the bedpost",
            hello: "gave a clanky bow",
            traits: [
                "{X} had shining armour that went clank, clank, clank, and the bravest heart in the land.",
                "{X} was always polite, always kind, and always ready to help anyone in trouble."
            ],
            skill: [
                "{X} held up {xhis} shiny shield, and everyone sheltered safely behind it.",
                "\"Leave this to me,\" said {X}. And {xhe} marched bravely ahead, clank, clank, clank, to make sure the way was safe."
            ],
            friendBed: "{X} took off {xhis} clanky armour, piece by piece, and fell asleep in a chair, snoring gently.",
            cross: "a cross knight with a dented helmet",
            bad: "{NHe} stood in the middle of the path with {nhis} arms folded. \"Nobody shall pass!\" {nhe} bellowed."
        },
        pixie: {
            label: "Pixie",
            emoji: "🍄",
            noun: "pixie",
            kind: "a tiny pixie",
            a_hero: "a tiny pixie",
            house: "a tiny house inside a toadstool",
            land: "fairyland",
            look: "a tiny pixie in a pointy hat",
            bed: "a bed made from half a walnut shell",
            hello: "tipped {xhis} pointy hat",
            traits: [
                "{X} was no bigger than a thimble, with a pointy hat and the quickest feet in the world.",
                "{X} knew every secret path, and could hide anywhere, even inside a daisy."
            ],
            skill: [
                "{X} gave a special pixie whistle, and a trail of tiny glowing lights appeared, showing the way.",
                "\"Follow me,\" said {X}. Pixies know every secret path, and {xhe} led them along a hidden trail, quick as a whisper.",
                "{X} gave a special pixie whistle. A sprinkle of glowing lights floated down, showing them just where to find {step}."
            ],
            friendBed: "{X} curled up in half a walnut shell, with {xhis} pointy hat hung on the bedpost.",
            cross: "a cross little pixie with a scowl",
            bad: "{NHe} had hidden all the signposts, and turned the paths round, so that nobody could find their way. \"Hee hee!\" {nhe} giggled."
        },
        dragon: {
            heroKind: "animal",   // V3.36: compatibility tag (Muse): no bedroom, clothes or toothbrush
            label: "Dragon",
            emoji: "🐉",
            noun: "dragon",
            kind: "a friendly dragon",
            a_hero: "a little dragon",
            house: "a warm, snug cave",
            land: "mountain",
            look: "a small, friendly dragon with shiny scales",
            bed: "a warm nest in a snug cave",
            hello: "puffed a little smoke ring",
            traits: [
                "{X} had shiny scales, little wings, and a warm, rumbly laugh. When {xhe} sneezed, out came a puff of glittery smoke.",
                "{X} was the friendliest dragon in the whole wide world, and only ever breathed warm, cosy air."
            ],
            skill: [
                "{X} breathed a gentle, glowing flame, and lit up the way like a lantern.",
                "\"Hop on!\" said {X}, and flew them all over the treetops, and landed gently, just where they needed to be."
            ],
            friendBed: "{X} curled up by the window, and breathed a warm, cosy breath that kept everyone snug all night.",
            cross: "a cross dragon with smoke puffing out of its nose",
            bad: "{NHe} puffed out great clouds of smoke, until nobody could see a thing. \"Go away!\" {nhe} rumbled."
        }
    },
    startChars: [
        {
            id: "c_grumble",
            name: "Rumble",
            type: "giant",
            pron: "he",
            place: "giantland",
            house: "a huge house",
            quirk: "his big tummy rumbles when he is hungry",
            spell: false,
            chant: "",
            look: "a huge, gentle giant with a big round tummy, a curly ginger beard and patched blue dungarees"
        },
        {
            id: "c_grumble2",
            name: "Grumble",
            type: "giant",
            pron: "he",
            place: "giantland",
            house: "a huge house at the top of the hill",
            quirk: "his laugh is so big it shakes the leaves on the trees",
            spell: false,
            chant: "",
            look: "a huge, gentle giant with a bushy black beard and a green waistcoat"
        },
        {
            id: "c_spider",
            name: "Mr Spider",
            type: "spider",
            pron: "he",
            place: "fairyland",
            house: "a long tunnel that went all the way from Carn Marth in Cornwall to a mountainside",
            quirk: "",
            spell: false,
            chant: "",
            gate: true,
            look: "a big, hairy black spider with lots of shiny eyes and a big friendly smile; a little bit scary-looking, but very kind"
        }
    ],
    spell: {
        meet2: "Just then, {naughtyFull} appeared. \"Go away!\" {nhe} snapped. With a wave of {nhis} hand, a thick, prickly hedge sprang up. The hedge sprang up all around {nhim}. Nobody could get close. \"I don't like anybody, and nobody likes me!\"",
        won: [
            "{Name} didn't get cross back. Instead, {he} said, very gently, \"You don't seem very happy. Is something wrong?\" At those kind words, there was a flash of golden light. A dark, tangly spell fell away. It fell away like an old cobweb. And there stood {spellFull}, blinking and smiling. \"Thank you!\" {nhe} said. \"A horrid spell made me behave like that. Your kindness has broken it!\" And {nhe} undid every bit of the mischief {nhe} had made.",
            "{Name} and {friend} held hands. Together they said the kindest words they knew: \"We'd like to be your friend.\" POP! The spell burst like a bubble. And there stood {spellFull}, looking so much happier. \"Thank you,\" {nhe} whispered. \"I've been under that spell for such a long time.\" And {nhe} undid every bit of the mischief {nhe} had made."
        ],
        join: "{naughty} joined them, now that the spell was broken, smiling from ear to ear."
    },
    defaultChant: "Down in the dark where the glow-worms gleam, follow the tunnel and follow the dream. Push the big door, and what will you see? Fairyland, Fairyland, waiting for me!",
    papaTrip: "Everyone ran out through the door and down the mountainside, laughing. And, just like always, {papa} tripped over a stone, and fell down with a bump! \"Ow,\" said {papa}, rubbing {papaHis} knee. But in Fairyland, hurts and cuts heal very quickly. And in a twinkling, the sore knee was better again.",
    noPapaRun: "Everyone ran out through the door and down the mountainside, laughing.",
    papaIntro: ", and {papa}, the grown-up who lived with {Name} and was always there to look after {heroThem}. Some people thought that {papaHe} {papaMagicWas}. {PapaHe} would not say, but magic seemed to follow {papaHim}",   // V4.83: Laurence's lines replace the fat/hero introduction (his beach Treasure Hunt reader pass, 2026-12-09): "Some people thought that Papa used to be a Wizard. Papa would not say, but magic seemed to follow him." - the fat/hero line is retired from story text wherever this introduction is drawn (here, papaCame and papaThere); the gates' change text carried the joke until V4.84, when Laurence's ruling ("get rid of the bit fat joke everywhere") retired it there too - class 103 guards the shapes   // V4.89: the introduction is Laurence's fourth-pass text - he lived with the children and was always there to look after them; "bringing up the rear" goes with the old form (a grown-up who follows is not looking after anyone, his ruling in the same pass), and the "saved the day" line he proposed and removed in the pass is not here either: the child solves the story
    change: {
        people: "And as they ran down the mountainside, slowly, {changePeople} turned into fairies. {changeLookSentence}",
        papa: "Even {papa} turned into a fairy. {PapaHe} could fly, just a little bit. {PapaHe} only had to flap very hard.",
        animal: "And {changeAnimal} began to talk! Slowly at first. \"Hel... hello,\" {changeAnimalHe} said, very surprised. \"I can TALK!\" Because in Fairyland, all the animals can.",
        back: "As {tThey} went, the fairy wings faded away. Then {tEvery} turned back into {tSelf} again.",
        backAnimal: "{changeAnimal} said one last goodnight in words. Then {changeAnimalHe} went quiet again, until the next adventure."   // V4.86: quiet until the next adventure (Laurence's second Treasure Hunt pass)
    },
    papaHero: [
        "{papa} held {Name}'s hand through the trickiest part, puffing a bit. \"Steady now,\" {papaHe} said. \"I've got you.\" {papa} was a hero, as always."
    ],
    gates: {
        fairyland: {
            keeper: {
                name: "Mr Spider",
                kind: "a big, hairy spider",
                pron: "he",
                chant: "Down in the dark where the glow-worms gleam, follow the tunnel and follow the dream. Push the big door, and what will you see? Fairyland, Fairyland, waiting for me!"
            },
            start: "There is a secret way to Fairyland, and only a few people know it. It starts at Carn Marth in Cornwall, behind a mossy old rock. A long tunnel goes deep into the hill.",
            go: "{Name} slipped inside, with {friend} close behind{papaWith}.",
            passage: "The tunnel was dark and cosy, lit by hundreds of tiny glow-worms.",
            obstacle: "On and on they went, until they came to the end of the tunnel. There stood a big, heavy door. \"Everybody push!\" said {Name}. They pushed and pushed, and slowly, creak... creak... the great door swung open. And in came the most wonderful smell in the world: warm chocolate, fresh strawberries and summer flowers. It was the smell of Fairyland!",
            view: "Far below, at the bottom of the mountainside, they could see a village. It was Buttercup's village of little toadstool houses. Smoke curled from their tiny chimneys.",
            run: "Everyone ran out through the door and down the mountainside, laughing.",
            trip: "a stone",
            when: "as they ran down the mountainside",
            change: {
                many: "fairies",
                one: "a fairy",
                look: "with shimmering wings on their backs",
                papa: "{PapaHe} could fly, just a little bit. {PapaHe} only had to flap very hard.",
                can: "fairies can fly",
                go: "flew"
            },
            back: "{TThey} climbed back up the mountainside. Then {tThey} went back through the big, heavy door. Then {tThey} went along the glow-worm tunnel.",
            arrive: "Then {tThey} came out behind the mossy old rock at Carn Marth.",
        },
        forest: {
            keeper: {
                name: "Old Toad",
                kind: "a wise old toad with a tiny golden crown",
                pron: "he",
                chant: "Hop through the hollow and duck under the root, mind the old mushroom, and don't squash the fruit! Mossy and bossy and soft as a bed, welcome to the forest, where the stories are read!"
            },
            start: "There is a secret way to the deep, magic part of the forest. Only a few people know it. It starts at the bottom of the garden, inside a great big hollow log.",
            go: "{Name} crawled inside, with {friend} close behind{papaWith}.",
            passage: "The hollow log became a winding tunnel under the roots of the old trees. It smelled of moss and rain.",
            obstacle: "At the end of the tunnel was a little round door. It was in the trunk of an enormous oak tree. \"Everybody push!\" said {Name}. They pushed and pushed, and creak... the little door swung open, and in came the sweet smell of bluebells.",
            view: "There before them was the magic forest. The trees whispered to each other, and lanterns hung from every branch.",
            trip: "a knobbly tree root",
            change: {
                many: "woodland elves",
                one: "a woodland elf",
                look: "with pointy ears and pointy hats",
                papa: "In the darkness, {papaHis} eyes had a faint glow."   // V4.94: "climb trees like a squirrel" is dropped (Laurence's den reader note), in the forest change data itself so no forest story carries it; the elf thing the grown-up can do is the faint glow of his eyes in the darkness, just enough light to see by - the den's tunnel walk spends it in full (gateGlowPapa)
            },
            back: "{TThey} went back through the little round door. Then {tThey} went along the tunnel under the roots.",
            arrive: "Then {tThey} crawled out of the hollow log into the garden.",
        },
        moon: {
            keeper: {
                name: "Mrs Moth",
                kind: "a soft silver moth with wings like lace",
                pron: "she",
                chant: "Up the moonbeam, rung by rung, sing the song the stars have sung. Silver here and silver there, moon-dust dancing in the air!"
            },
            start: "There is a secret way to the Moon, and only a few people know it. On clear nights, a moonbeam comes down to the garden, as straight and silver as a ladder.",
            go: "{Name} began to climb, with {friend} close behind{papaWith}.",
            passage: "Up and up they went, rung by silver rung, past the clouds and in among the stars.",
            obstacle: "At the very top was a round silver hatch. \"Everybody push!\" said {Name}. They pushed and pushed, and with a soft, silvery click, the hatch swung open.",
            view: "There below them was the Moon, glowing silver, with its craters and its quiet, dusty hills.",
            trip: "a little moon rock",
            change: {
                many: "moon-folk",
                one: "one of the moon-folk",
                look: "with silvery skin that glowed softly in the dark, and feet that bounced like balloons",
                papa: "{PapaHe} could bounce higher than a house.",
                can: "moon-folk can bounce as high as balloons",
                go: "bounced"
            },
            back: "{TThey} climbed back down the silver moonbeam ladder.",
            arrive: "Then {tTheir} feet touched the garden grass again.",
        },
        beach: {
            keeper: {
                name: "Captain Crab",
                kind: "a little red crab in a big blue hat",
                pron: "he",
                chant: "Scuttle to the left and scuttle to the right, down the sea cave, out of sight. Down where the seahorses go, splish and splash and wave hello!"
            },
            start: "There is a secret way to the magic beach, and only a few people know it. It starts at the bottom of the cliff, where a dark sea cave goes under the rocks.",
            go: "{Name} tiptoed inside, with {friend} close behind{papaWith}.",
            passage: "The cave was cool and echoey, and the walls sparkled with shells. Drip, drip, went the water.",
            obstacle: "At the end of the cave was a giant clam shell, shut tight like a door. \"Everybody push!\" said {Name}. They pushed and pushed, and slowly, the great shell opened. In came the fresh, salty smell of the sea.",
            view: "There before them was a secret cove. It had golden sand, rock pools and waves twinkling in the evening light.",
            trip: "a slippery bit of seaweed",
            change: {
                many: "sea-sprites",
                one: "a sea-sprite",
                look: "with seaweed in their hair, who could swim like fish",
                papa: "{PapaHe} could swim like a dolphin."
            },
            back: "{TThey} went back through the clam-shell door. Then {tThey} went along the sea cave.",
            arrive: "Then {tThey} came out at the bottom of the cliff.",
        },
        castle: {
            keeper: {
                name: "Sergeant Snail",
                kind: "a very slow snail in a tiny tin helmet",
                pron: "he",
                chant: "Over the drawbridge and under the gate, knights and princesses, do not be late! Bow to the left and bow to the right, welcome, welcome, to the castle tonight!"
            },
            start: "There is a secret way to the magic castle, and only a few people know it. It starts at the bottom of the hill, where a little path winds down to the moat.",
            go: "{Name} set off along the path, with {friend} close behind{papaWith}.",
            passage: "They went over the creaky old drawbridge, across the moat. There the ducks were settling down for the night.",
            obstacle: "On the other side stood the great wooden castle gate. \"Everybody push!\" said {Name}. They pushed and pushed, and creak... creak... the enormous gate swung open.",
            view: "There before them was the castle courtyard. Flags were fluttering from the towers, and lanterns were glowing in every window.",
            trip: "a wobbly cobblestone",
            change: {
                many: "little knights and princesses",
                one: "a knight",
                oneShe: "a princess",
                look: "dressed in velvet and sparkles",
                papa: "{PapaHe} looked very brave indeed.",
                manyShe: "little princesses"
            },
            back: "{TThey} went back through the great wooden gate. Then {tThey} went over the drawbridge.",
            arrive: "Then {tThey} came back to the bottom of the hill.",
        },
        desert: {
            keeper: {
                name: "Old Tortoise",
                kind: "a very old tortoise, two hundred years old",
                pron: "he",
                chant: "Slowly, slowly, over the sand, follow the tortoise to the golden land. Under the dune and through the stone, the desert will welcome you home!"
            },
            start: "There is a secret way to the magic desert, and only a few people know it. It starts under the biggest sand dune, where a cool tunnel goes deep into the sand.",
            go: "{Name} stepped inside, with {friend} close behind{papaWith}.",
            passage: "The tunnel was cool and quiet, and the sandy walls were painted with pictures of camels and stars.",
            obstacle: "At the end was a heavy stone door, carved with a big smiling sun. \"Everybody push!\" said {Name}. They pushed and pushed, and with a great sandy rumble, the door rolled open.",
            view: "There below them was a green oasis. It had palm trees and a pool of cool, clear water, glowing in the sunset.",
            trip: "a half-buried pebble",
            change: {
                many: "sand-sprites",
                one: "a sand-sprite",
                look: "with golden sparkles in their hair, who never, ever felt too hot",
                papa: "{PapaHe} could slide down the dunes faster than anyone."
            },
            back: "{TThey} went back through the stone door. Then {tThey} went along the cool tunnel.",
            arrive: "Then {tThey} came out under the biggest sand dune.",
        },
        space: {
            keeper: {
                name: "Zib",
                kind: "a little green alien with three eyes and a big smile",
                pron: "he",
                chant: "Zoom past the Moon and zip past a star, through the space-gate, it isn't far! Wobble and bobble and float in the air, welcome to space, we're nearly there!"
            },
            keeper2: {   // V4.88: a second keeper who genuinely fits this place (Laurence's own example for the keeper pool: "Space → robot and alien") - Sprocket keeps Planet Wobble's gate too, and a robot belongs in space as surely as an alien does. His record is his own, the same words as at his other gate. Everywhere else in the lands, one keeper fits and he is automatic.
                name: "Sprocket",
                kind: "a little silver robot with a flashing light on his head",
                pron: "he",
                chant: "Beep, boop, through the stars, past the Moon and over Mars! Bounce up high and wiggle down low, welcome to Planet Wobble, off we go!"
            },
            start: "There is a secret way to space, and only a few people know it. It starts in the garden shed, behind the flowerpots, where a little round space-gate hums and glows.",
            go: "{Name} stepped through, with {friend} close behind{papaWith}.",
            passage: "Whoosh! They whizzed along a swirly, sparkly wormhole, all the colours of the rainbow, faster than a shooting star.",
            obstacle: "At the end was a big round hatch, like the door of a spaceship. \"Everybody push!\" said {Name}. They pushed and pushed, and with a hiss and a whoosh, the hatch swung open.",
            view: "There below them was a tiny planet. It had purple hills, bubbling green pools and two little moons in the sky.",
            trip: "a space pebble",
            change: {
                many: "Martians",
                one: "a Martian",
                look: "with green skin, wiggly antennae and three twinkly eyes each",
                papa: "{PapaHis} antennae wobbled whenever {papaHe} laughed."
            },
            back: "{TThey} went back through the round hatch. Then {tThey} whizzed home along the swirly wormhole.",
            arrive: "Then {tThey} tumbled out in the garden shed.",
        },
        northpole: {
            keeper: {
                name: "Wally the Walrus",
                kind: "a big, whiskery walrus",
                pron: "he",
                chant: "Slip and slide through the ice so blue, mind your nose and mind your shoe! Snowflakes falling, soft and white, welcome to the North Pole tonight!"
            },
            start: "There is a secret way to the North Pole, and only a few people know it. It starts at the back of the wardrobe, behind the winter coats, where a glittering ice cave begins.",
            go: "{Name} stepped inside, with {friend} close behind{papaWith}.",
            passage: "The ice cave was blue and glittery, and their breath made little clouds in the frosty air.",
            obstacle: "At the end was a heavy door made of ice. \"Everybody push!\" said {Name}. They pushed and pushed, and with a crackle and a creak, the icy door swung open.",
            view: "There before them was the North Pole. Soft snow lay everywhere. The northern lights danced green and pink in the sky.",
            trip: "a slippery patch of ice",
            change: {
                many: "snow-elves",
                one: "a snow-elf",
                look: "with pointy ears and warm, fluffy hats with bobbles on top",
                papa: "{PapaHe} never, ever felt the cold."
            },
            back: "{TThey} went back through the icy door. Then {tThey} went along the glittering cave.",
            arrive: "Then {tThey} came out through the back of the wardrobe.",
        },
        mountain: {
            keeper: {
                name: "Grandpa Goat",
                kind: "a wise old mountain goat with a long white beard",
                pron: "he",
                chant: "Over the bridge that wibbles and wobbles, hop on the rocks and skip on the cobbles! Up to the top where the eagles fly, welcome to the mountain, way up high!"
            },
            start: "There is a secret way up the magic mountain, and only a few people know it. It starts at the edge of a deep valley, where a rope bridge swings across.",
            go: "{Name} stepped onto the bridge, with {friend} close behind{papaWith}.",
            passage: "The bridge wibbled and wobbled, and far below, a little river sparkled. Step by careful step, they went across.",
            obstacle: "On the other side, a great big boulder blocked the path. \"Everybody push!\" said {Name}. They pushed and pushed, and slowly, the boulder rolled out of the way.",
            view: "There before them was the top of the mountain. Below, the whole world was spread out like a map.",
            trip: "a loose stone",
            change: {
                many: "mountain sprites",
                one: "a mountain sprite",
                look: "who could leap from rock to rock like mountain goats",
                papa: "{PapaHe} could jump almost as high as a mountain goat.",
                can: "mountain sprites can leap like mountain goats",
                go: "leapt"
            },
            back: "{TThey} went back past the big boulder. Then {tThey} went over the wibbly-wobbly bridge.",
            arrive: "Then {tThey} stepped off the bridge at the edge of the valley.",
        },
        pudding: {
            keeper: {
                name: "Mrs Marzipan",
                kind: "a little marzipan mouse with sugar whiskers",
                pron: "she",
                chant: "Under the custard and over the cream, through the biscuit tunnel, the sweetest dream! Lick your lips and rub your tum, welcome to Pudding Land, yum, yum, yum!"
            },
            start: "There is a secret way to Pudding Land, and only a few people know it. It starts at the back of the kitchen cupboard, behind the biscuit tin.",
            go: "{Name} squeezed through, with {friend} close behind{papaWith}.",
            passage: "They went along a tunnel made of biscuits. They went under a waterfall of warm custard. Not a single drop landed on them.",
            obstacle: "At the end was a big chocolate door. \"Everybody push!\" said {Name}. They pushed and pushed, and the door swung open, smelling of cocoa and toffee.",
            view: "There below them was Pudding Land, with its wobbly jelly hills and its warm custard river.",
            trip: "a jelly bean",
            change: {
                many: "gingerbread people",
                one: "a gingerbread man",
                oneShe: "a gingerbread lady",
                look: "with icing smiles and chocolate buttons down their fronts",
                papa: "{PapaHe} smelled deliciously of ginger."
            },
            back: "{TThey} went back through the chocolate door. Then {tThey} went under the custard waterfall. Then {tThey} went along the biscuit tunnel.",
            arrive: "Then {tThey} squeezed out at the back of the kitchen cupboard.",
        },
        giantland: {
            keeper: {
                name: "Cawly the Crow",
                kind: "a clever old crow",
                pron: "she",
                chant: "Up the beanstalk, leaf by leaf, over the clouds and over the heath! Tiptoe softly, don't make a sound, welcome to Giant Land, safe and sound!"
            },
            start: "There is a secret way to Giant Land, and only a few people know it. It starts at the end of the garden, where a giant beanstalk grows right up into the clouds.",
            go: "{Name} began to climb, with {friend} close behind{papaWith}.",
            passage: "Up and up they climbed, leaf by leaf, until they came out above the clouds.",
            obstacle: "There stood a giant's garden gate, as big as a house. \"Everybody push!\" said {Name}. They pushed and pushed, and creak... the enormous gate swung open.",
            view: "There before them was Giant Land, with its great rolling hills and its wide, flat plains.",
            trip: "a giant's lost button",
            change: {
                many: "pixies",   // V3.57: a change of form, not of size (only Fairy Land changes size)
                one: "a pixie",
                look: "with pointy ears and twinkly wings, who could hide behind a giant's teacup",
                papa: "{PapaHe} could hide behind a giant's teapot.",
                can: "pixies can ride on the wind",
                go: "floated"
            },
            back: "{TThey} went back through the giant gate. Then {tThey} climbed all the way down the beanstalk.",
            arrive: "Then {tThey} reached the bottom of the beanstalk in the garden.",
        },
        witchland: {
            keeper: {
                name: "Bartholomew the Bat",
                kind: "a little bat with velvet wings",
                pron: "he",
                chant: "Up through the rain and the thunder and gloom, follow the bat to the witch's broom! Pointy hats and cauldrons bubble, welcome to Witch Land, but don't make trouble!"
            },
            start: "There is a secret way to Witch Land, and only a few people know it. It starts behind the old church, where a twisty path climbs up into the dark mountains.",
            go: "{Name} set off up the path, with {friend} close behind{papaWith}.",
            passage: "Up they went, through the pouring rain and the rumbling thunder, close together so that nobody got lost.",
            obstacle: "At the top was a creaky iron gate. \"Everybody push!\" said {Name}. They pushed and pushed, and with a long, spooky creak, the gate swung open.",
            view: "There before them was Witch Land, with its crooked cottages glowing green and purple through the rain.",
            trip: "a slippery wet stone",
            change: {
                many: "little witches and wizards",
                manyShe: "little witches",
                one: "a wizard",
                oneShe: "a witch",
                look: "with pointy hats and their own little broomsticks",
                papa: "The pointy hat kept slipping down over {papaHis} eyes.",
                can: "witches have broomsticks",
                go: "flew"
            },
            back: "{TThey} went back through the creaky iron gate. Then {tThey} went down the twisty mountain path.",
            arrive: "Then {tThey} came back behind the old church.",
        },
        garden: {
            keeper: {
                name: "Mrs Bumble",
                kind: "a round, fluffy bumblebee",
                pron: "she",
                chant: "Buzz along and follow me, under the leaf and past the tree! Quiet as a beetle, light as a seed, welcome to the garden, that's all you need!"
            },
            start: "There is a secret way to the magic part of the garden. And only a few people know it. It starts under the biggest rhubarb leaf, where a little door is hidden in the wall.",
            go: "{Name} crept through, with {friend} close behind{papaWith}.",
            passage: "The little door led into a winding tunnel under the flower bed, smelling of earth and roses.",
            obstacle: "At the end was a round green door made from a leaf. \"Everybody push!\" said {Name}. They pushed and pushed, and the leaf door swung open with a soft rustle.",
            view: "There before them was the garden, glowing in the evening sun, full of humming bees and nodding flowers.",
            trip: "a crumbly clod of earth",
            change: {
                many: "garden gnomes",
                one: "a garden gnome",
                look: "with red pointy hats and rosy cheeks, who could hear the flowers whisper",
                papa: "{PapaHe} had the reddest, pointiest hat of all.",
                can: "garden gnomes can hear the flowers whisper",
                go: "went, hopping along the stepping stones"
            },
            back: "{TThey} went back through the leaf door. Then {tThey} went along the tunnel under the flower bed.",
            arrive: "Then {tThey} crept out under the biggest rhubarb leaf.",
        },
        farm: {
            keeper: {
                name: "Gertie the Goose",
                kind: "a bossy but kind white goose",
                pron: "she",
                chant: "Honk, honk, through the gate, mind the mud, and don't be late! Moo and baa and cluck and quack, welcome to the farm, and back!"
            },
            start: "There is a secret way to the magic farm, and only a few people know it. It starts behind the old hay barn, where a little path runs between two hedges.",
            go: "{Name} set off along it, with {friend} close behind{papaWith}.",
            passage: "The path wound between the hedges, past the sleepy cows. It went over a little stream, where the ducks quacked hello.",
            obstacle: "At the end was a big, heavy farm gate. \"Everybody push!\" said {Name}. They pushed and pushed, and creak... the gate swung open.",
            view: "There before them was the farm. It had a big red barn and golden fields, glowing in the evening light.",
            trip: "a sleepy cat curled up on the path",
            change: {
                many: "little scarecrows",
                one: "a scarecrow",
                look: "with straw hair, patchy coats and the friendliest smiles",
                papa: "The birds kept landing on {papaHis} hat."
            },
            back: "{TThey} went back through the big farm gate. Then {tThey} went along the path between the hedges.",
            arrive: "Then {tThey} came out behind the old hay barn.",
        },
        jungle: {
            keeper: {
                name: "Sid the Sloth",
                kind: "a very slow, very kind sloth",
                pron: "he",
                chant: "Slowly, slowly, through the trees, under the vines and the giant leaves! Swing to the left and swing to the right, welcome to the jungle, it's warm tonight!"
            },
            start: "There is a secret way to the jungle, and only a few people know it. It starts in the greenhouse, behind the tallest tomato plant, where the leaves grow thick and green.",
            go: "{Name} pushed through, with {friend} close behind{papaWith}.",
            passage: "The leaves grew bigger and bigger. The air grew warmer and warmer. Soon, the greenhouse was gone. They were walking along a twisty jungle path.",
            obstacle: "At the end, a great curtain of hanging vines blocked the way. \"Everybody push!\" said {Name}. They pushed and pushed, and the vines swished apart like curtains.",
            view: "There before them was the jungle, with a wide green river, giant trees, and colourful birds flying everywhere.",
            trip: "a twisty tree root",
            change: {
                many: "little monkeys",
                one: "a monkey",
                look: "with long, curly tails, who could swing from tree to tree",
                papa: "{PapaHe} could swing on a vine.",
                can: "monkeys can climb anything",
                go: "climbed"
            },
            back: "{TThey} went back through the curtain of vines. Then {tThey} went along the jungle path.",
            arrive: "Then {tThey} pushed back into the greenhouse.",
        },
        sea: {
            keeper: {
                name: "Octavia the Octopus",
                kind: "a kind octopus with eight curly arms",
                pron: "she",
                chant: "Down through the bubbles and under the foam, follow me down to my underwater home! Wave to the fishes and wave to the whale, welcome to the sea, on a seahorse's tail!"
            },
            start: "There is a secret way under the sea, and only a few people know it. It starts in a rock pool, at the end of the beach. There, a big, smooth stone hides a hole in the rocks.",
            go: "{Name} climbed in, with {friend} close behind{papaWith}.",
            passage: "Down they went, along a winding tunnel of rock. The tunnel was cool and damp. It glittered with shells. Soon, they could hear the sea all around them.",
            obstacle: "At the end was a round door made from a giant shell. \"Everybody push!\" said {Name}. They pushed and pushed. Slowly, the shell door opened. In came the cool, salty sea, as gently as a hug.",
            view: "There before them was the world under the sea, all blue and green and shimmering. Fish were darting between the coral.",
            trip: "a sleepy crab",
            run: "Everyone swam through, laughing, in a stream of bubbles.",
            change: {
                many: "merfolk",
                one: "a merman",
                oneShe: "a mermaid",
                look: "with shimmering tails, who could breathe underwater",
                papa: "The tail was a splendid shade of green.",
                can: "merfolk can swim right up high",
                go: "swam"
            },
            back: "{TThey} swam back through the shell door. Then {tThey} swam along the rocky tunnel.",
            arrive: "Then {tThey} climbed up out of the rock pool.",
        },
        river: {
            keeper: {
                name: "Kingsley the Kingfisher",
                kind: "a little kingfisher, as bright as a jewel",
                pron: "he",
                chant: "Down by the willows and over the weir, follow the river, the way is clear! Paddle and splash and drift along slow, welcome to the river, and off we go!"
            },
            start: "There is a secret way onto the magic river, and only a few people know it. It starts at the bottom of the garden. There, a little stream disappears under the hedge. An old rowing boat bobs by the bank.",
            go: "{Name} climbed into the boat, with {friend} close behind{papaWith}.",
            passage: "The little boat drifted along the stream, under arches of willow branches, past sleepy ducks and nodding bulrushes.",
            obstacle: "Then the way was blocked by a big wooden lock gate. \"Everybody push!\" said {Name}. They pushed and pushed, and creak... the lock gate swung open.",
            view: "There before them was the river, wide and sparkling, winding away between green fields and tall trees.",
            trip: "a coil of rope in the bottom of the boat",
            change: {
                many: "little otters",
                one: "an otter",
                look: "with sleek brown fur and whiskery noses, who could swim like the wind",
                papa: "{PapaHe} could float on {papaHis} back, like a happy cork.",
                can: "otters are wonderful climbers",
                go: "climbed"
            },
            back: "{TThey} made their way back through the lock gate. Then {tThey} went along the little stream under the hedge.",
            arrive: "Then the boat bumped gently against the bank in the garden.",   // V4.14: the boat is not taken through the gate, so they do not row back (Step 5 loop 1)
        },
        park: {
            keeper: {
                name: "Sammy the Squirrel",
                kind: "a cheeky grey squirrel with a big bushy tail",
                pron: "he",
                chant: "Over the railings and under the tree, swing on the swings, and follow me! Up and down and round about, welcome to the park, come on out!"
            },
            start: "There is a secret way to the magic park, and only a few people know it. It starts at the end of Willow Lane, where a little gate is hidden in the hedge.",
            go: "{Name} squeezed through, with {friend} close behind{papaWith}.",
            passage: "A path wound through the bushes. It wound past the sleeping ducks, and under the old oak tree. There, the lamps were just beginning to glow.",
            obstacle: "At the end were the big iron park gates, closed tight for the night. \"Everybody push!\" said {Name}. They pushed and pushed, and clang... the gates swung open.",
            view: "There before them was the park at night, glowing under the lamps. The swings were swinging gently all by themselves.",
            trip: "a big, round conker",
            change: {
                many: "little squirrels",
                one: "a squirrel",
                look: "with big bushy tails, who could scamper up trees and leap from branch to branch",
                papa: "{PapaHis} tail was the bushiest of all.",
                can: "squirrels can scamper up anything",
                go: "scampered"
            },
            back: "{TThey} went back through the big iron gates. Then {tThey} went all the way back up Willow Lane.",
            arrive: "Then {tThey} squeezed back through the little gate in the hedge.",
        },
        museum: {   // V3.23: Muse
            keeper: {
                name: "Marble the Museum Cat",
                kind: "a tabby cat who lived in the museum and knew every room in it",
                pron: "she",
                chant: "Past the dinosaur, under the whale, follow the cat with the twitching tail! Rockets above and clocks below, welcome to the museum, quiet as snow!"
            },
            start: "There is a secret way to the museum at night, and only a few people know it. It starts at the back of the museum. There, a little round door is hidden in the wall, under the steps. The door is no bigger than a cat flap.",
            go: "{Name} wriggled through, with {friend} close behind{papaWith}.",
            passage: "A warm, dusty passage ran behind the walls. It ran past the backs of great pictures, and under the floors. Now and then, two green eyes shone in the dark ahead.",
            obstacle: "At the end was a round brass door, green with age. \"Everybody push!\" said {Name}. They pushed and pushed, and click... the little brass door swung open.",
            view: "There before them was the museum at night, quiet and silver. The great whale floated overhead. The dinosaur stood tall in the moonlight.",
            trip: "a big stuffed bear by the door",
            change: {
                many: "little mice",
                one: "a mouse",
                look: "with soft grey fur and long whiskers, who could slip through the tiniest crack",
                papa: "{PapaHis} whiskers were the longest of all.",
                can: "mice can slip through any crack",
                go: "scurried"
            },
            back: "{TThey} scurried back through the little brass door. Then {tThey} went along the dusty passage.",
            arrive: "Then {tThey} wriggled out under the back steps.",
        },
        zoo: {
            keeper: {
                name: "Georgina the Giraffe",
                kind: "a very tall, very polite giraffe",
                pron: "she",
                chant: "Past the lions and under the trees, wave to the monkeys and say hello, please! Elephants trumpet and penguins slide, welcome to the zoo, come inside!"
            },
            start: "There is a secret way to the zoo at night, and only a few people know it. It starts at a little door in the wall, behind the penguin pool.",
            go: "{Name} tiptoed through, with {friend} close behind{papaWith}.",
            passage: "A path led past the sleeping flamingos. The flamingos all stood on one leg. The path led under a bridge. There, the monkeys were snoring softly.",
            obstacle: "At the end was the big wooden zoo gate. \"Everybody push!\" said {Name}. They pushed and pushed, and creak... the gate swung open.",
            view: "There before them was the zoo at night. The animals were all awake, and waiting. The moon shone down on the elephant house.",
            trip: "a sleepy tortoise",
            change: {
                many: "little lion cubs",
                one: "a lion cub",
                look: "with fluffy manes and big, soft paws, who could roar the tiniest roars",
                papa: "{PapaHis} roar was the loudest of all. It always ended in a giggle, though."
            },
            back: "{TThey} went back through the big wooden gate.",
            arrive: "Then {tThey} tiptoed out by the little door behind the penguin pool.",
        },
        palace: {
            keeper: {
                name: "Corporal Corgi",
                kind: "a little corgi in a tall, furry guard's hat",
                pron: "he",
                chant: "Left, right, left, right, stand up tall, march to the palace, one and all! Polish your buttons and bow to the Queen, welcome to the palace, the finest you've seen!"
            },
            start: "There is a secret way to the palace, and only a few people know it. It starts at a little door in the palace garden wall, hidden behind a big rose bush.",
            go: "{Name} slipped through, with {friend} close behind{papaWith}.",
            passage: "A path led through the royal rose garden, past fountains that sparkled in the moonlight. And peacocks were fast asleep.",
            obstacle: "At the end were the great golden palace doors. \"Everybody push!\" said {Name}. They pushed and pushed, and slowly, the golden doors swung open.",
            view: "There before them was the palace, with hundreds of windows glowing gold. The King and Queen were waving from the balcony.",
            trip: "the edge of the royal carpet",
            change: {
                many: "royal guards",
                one: "a royal guard",
                look: "in smart red coats and tall, furry black hats",
                papa: "The tall furry hat kept slipping down over {papaHis} eyes."
            },
            back: "{TThey} went back through the great golden doors. Then {tThey} went out through the rose garden.",
            arrive: "Then {tThey} slipped out through the little door in the palace garden wall.",
        },
        planet: {
            keeper: {
                name: "Sprocket",
                kind: "a little silver robot with a flashing light on his head",
                pron: "he",
                chant: "Beep, boop, through the stars, past the Moon and over Mars! Bounce up high and wiggle down low, welcome to Planet Wobble, off we go!"
            },
            start: "There is a secret way to Planet Wobble, and only a few people know it. It starts in the attic, where an old brass telescope points out of the little round window.",
            go: "{Name} peeped through it, with {friend} close behind{papaWith}, and whoosh! In they went.",
            passage: "They whizzed along a twisty tunnel of stars, past comets and moons. Round and round they went, like water going down a plughole.",
            obstacle: "At the end was a round silver door. \"Everybody push!\" said {Name}. They pushed and pushed, and with a soft whoosh, the silver door slid open.",
            view: "There before them was Planet Wobble, purple and bouncy. Two moons hung in the sky, one pink and one blue.",
            trip: "a glowing pebble",
            change: {
                many: "Wobblers",
                one: "a Wobbler",
                look: "with jelly-bouncy bodies and wiggly antennae, who could bounce as high as a house",
                papa: "{PapaHe} went boing, boing, right up to the pink moon.",
                can: "Wobblers can bounce as high as a house",
                go: "bounced"
            },
            back: "{TThey} went back through the round silver door. The tunnel of stars led {tThem} back towards the attic.",
            arrive: "Then {tThey} tumbled out into the attic.",
        },
        dino: {
            keeper: {
                name: "Percy the Pterodactyl",
                kind: "a friendly pterodactyl with great big leathery wings",
                pron: "he",
                chant: "Stomp, stomp, through the ferns, over the rocks and round the turns! Long ago and far away, welcome to the valley, come and play!"
            },
            start: "There is a secret way to Dinosaur Valley, and only a few people know it. It starts on the hill behind the house. There, a big flat stone has a giant dinosaur footprint pressed into it.",
            go: "{Name} stepped into the footprint, with {friend} close behind{papaWith}.",
            passage: "The ground rumbled softly, and a path appeared. The path ran through ferns. The ferns grew bigger and bigger, and older and older. Soon, they were back in the time of the dinosaurs.",
            obstacle: "Then an enormous fallen tree trunk blocked the way. \"Everybody push!\" said {Name}. They pushed and pushed, and slowly, the great tree trunk rolled out of the way.",
            view: "There before them was Dinosaur Valley, warm and green. Dinosaurs were everywhere: big ones, small ones, spiky ones and stripy ones.",
            trip: "a big dinosaur footprint",
            change: {
                many: "little dinosaurs",
                one: "a little dinosaur",
                look: "with scaly green skin, spiky backs and swishy tails, who could stomp and roar",
                papa: "{PapaHe} was the friendliest dinosaur of all, with a very waggly tail."
            },
            back: "{TThey} went back past the great tree trunk. Then {tThey} went along the path through the ferns.",
            arrive: "Then {tThey} stepped out of the footprint on the hill.",
        },
        toyshop: {
            keeper: {
                name: "Jack-in-the-Box",
                kind: "a springy jack-in-the-box with a big red nose",
                pron: "he",
                chant: "Pop goes the box and round goes the top, welcome, welcome, to the toyshop! Wind up the soldiers and spin the clown, the toys are awake while the moon is round!"
            },
            start: "There is a secret way to the toyshop at night, and only a few people know it. It starts at the very back of the toy cupboard at home, behind the box of building blocks.",
            go: "{Name} crawled in, with {friend} close behind{papaWith}.",
            passage: "The cupboard grew bigger and bigger. Soon it was a long corridor of shelves, full of sleeping toys, all softly snoring.",
            obstacle: "At the end was a little wooden door with a bell on top. \"Everybody push!\" said {Name}. They pushed and pushed, and ding-a-ling! The door swung open.",
            view: "There before them was the toyshop at night, glowing in the moonlight. And every toy was waking up and stretching.",
            trip: "a runaway marble",
            change: {
                many: "wind-up toys",
                one: "a wind-up toy",
                look: "with little silver keys in their backs, who whirred and clicked with every step",
                papa: "When {papaHe} spun, {papaHe} hummed a happy tune."
            },
            back: "{TThey} went back through the little wooden door. The corridor of shelves led {tThem} back towards the toy cupboard.",
            arrive: "Then {tThey} crawled out of the toy cupboard at home.",
        },
        france: {
            keeper: {
                name: "Albert the Albatross",
                kind: "a big white albatross with a well-worn travelling bag",
                pron: "he",
                chant: "Spin the globe and round it goes, where it stops, nobody knows! Over the mountains and over the sea, France, here we come, one, two, three!"
            },
            start: "There is a secret way to anywhere in the whole world, and only a few people know it. It starts in the study, where a big old globe sits on the desk. You spin it, and wherever your finger lands, that's where you go.",
            go: "{Name} spun the globe, round and round. When it stopped, {leadPoss} finger was on France. Everyone held on tight, {Name} at the front, with {friend} close behind{papaWith}.",
            passage: "Whoosh! The globe grew bigger and bigger. Soon, they were flying right into it. They flew over mountains and seas, clouds and cities. They flew all the way to France.",
            obstacle: "They landed in front of the big blue door of a little bakery. \"Everybody push!\" said {Name}. They pushed and pushed, and with a creak, they were through.",
            view: "There before them was Paris, with the Eiffel Tower twinkling in the evening light.",
            trip: "a long loaf of bread that someone had dropped",
            change: {
                many: "little chefs",
                one: "a little chef",
                look: "in tall white hats, who could bake anything at all",
                papa: "{PapaHis} chef's hat was the tallest of all.",
                can: "",
                go: ""
            },
            back: "{TThey} went back through the big blue door of a little bakery. Then whoosh! Back through the globe {tThey} flew.",
            arrive: "Then {tThey} landed back in the study.",
            onlyGate: true
        },
        australia: {
            keeper: {
                name: "Albert the Albatross",
                kind: "a big white albatross with a well-worn travelling bag",
                pron: "he",
                chant: "Spin the globe and round it goes, where it stops, nobody knows! Over the mountains and over the sea, Australia, here we come, one, two, three!"
            },
            start: "There is a secret way to anywhere in the whole world, and only a few people know it. It starts in the study, where a big old globe sits on the desk. You spin it, and wherever your finger lands, that's where you go.",
            go: "{Name} spun the globe, round and round. When it stopped, {leadPoss} finger was on Australia. Everyone held on tight, {Name} at the front, with {friend} close behind{papaWith}.",
            passage: "Whoosh! The globe grew bigger and bigger. Soon, they were flying right into it. They flew over mountains and seas, clouds and cities. They flew all the way to Australia.",
            obstacle: "They landed in front of a big wooden gate at the edge of the bush. \"Everybody push!\" said {Name}. They pushed and pushed, and with a creak, they were through.",
            view: "There before them was Australia. It had golden beaches, red earth and tall gum trees, all glowing in the low light.",
            trip: "a sleepy wombat",
            change: {
                many: "little kangaroos",
                one: "a little kangaroo",
                look: "who could bounce higher than a house",
                papa: "{PapaHe} could bounce the highest of all.",
                can: "kangaroos can bounce right up high",
                go: "bounced"
            },
            back: "{TThey} went back through a big wooden gate at the edge of the bush. Then whoosh! Back through the globe {tThey} flew.",
            arrive: "Then {tThey} landed back in the study.",
            onlyGate: true
        },
        kenya: {
            keeper: {
                name: "Albert the Albatross",
                kind: "a big white albatross with a well-worn travelling bag",
                pron: "he",
                chant: "Spin the globe and round it goes, where it stops, nobody knows! Over the mountains and over the sea, Kenya, here we come, one, two, three!"
            },
            start: "There is a secret way to anywhere in the whole world, and only a few people know it. It starts in the study, where a big old globe sits on the desk. You spin it, and wherever your finger lands, that's where you go.",
            go: "{Name} spun the globe, round and round. When it stopped, {leadPoss} finger was on Kenya. Everyone held on tight, {Name} at the front, with {friend} close behind{papaWith}.",
            passage: "Whoosh! The globe grew bigger and bigger. Soon, they were flying right into it. They flew over mountains and seas, clouds and cities. They flew all the way to Kenya.",
            obstacle: "They landed in front of the tall wooden gate of the safari park. \"Everybody push!\" said {Name}. They pushed and pushed, and with a creak, they were through.",
            view: "There before them was Kenya, golden and wide. Giraffes and zebras and elephants stretched as far as the eye could see.",
            trip: "a sleepy warthog",
            change: {
                many: "little zebras",
                one: "a little zebra",
                look: "with black and white stripes, who could run like the wind",
                papa: "{PapaHis} stripes were the stripiest of all.",
                can: "zebras can run like the wind",
                go: "galloped"
            },
            back: "{TThey} went back through the tall wooden gate of the safari park. Then whoosh! Back through the globe {tThey} flew.",
            arrive: "Then {tThey} landed back in the study.",
            onlyGate: true
        },
        japan: {
            keeper: {
                name: "Albert the Albatross",
                kind: "a big white albatross with a well-worn travelling bag",
                pron: "he",
                chant: "Spin the globe and round it goes, where it stops, nobody knows! Over the mountains and over the sea, Japan, here we come, one, two, three!"
            },
            start: "There is a secret way to anywhere in the whole world, and only a few people know it. It starts in the study, where a big old globe sits on the desk. You spin it, and wherever your finger lands, that's where you go.",
            go: "{Name} spun the globe, round and round. When it stopped, {leadPoss} finger was on Japan. Everyone held on tight, {Name} at the front, with {friend} close behind{papaWith}.",
            passage: "Whoosh! The globe grew bigger and bigger. Soon, they were flying right into it. They flew over mountains and seas, clouds and cities. They flew all the way to Japan.",
            obstacle: "They landed in front of the sliding wooden door of a little tea house. \"Everybody push!\" said {Name}. They pushed and pushed, and the door slid open, as smooth as silk.",
            view: "There before them was Japan, with cherry blossom everywhere, and snowy Mount Fuji far away.",
            trip: "a little stone lantern",
            change: {
                many: "little ninjas",
                one: "a little ninja",
                look: "who could tiptoe without making a single sound",
                papa: "{PapaHe} was the quietest ninja of all.",
                can: "ninjas can climb anything",
                go: "climbed"
            },
            back: "{TThey} went back through the sliding wooden door of a little tea house. Then whoosh! Back through the globe {tThey} flew.",
            arrive: "Then {tThey} landed back in the study.",
            onlyGate: true
        },
        usa: {
            keeper: {
                name: "Albert the Albatross",
                kind: "a big white albatross with a well-worn travelling bag",
                pron: "he",
                chant: "Spin the globe and round it goes, where it stops, nobody knows! Over the mountains and over the sea, America, here we come, one, two, three!"
            },
            start: "There is a secret way to anywhere in the whole world, and only a few people know it. It starts in the study, where a big old globe sits on the desk. You spin it, and wherever your finger lands, that's where you go.",
            go: "{Name} spun the globe, round and round. When it stopped, {leadPoss} finger was on America. Everyone held on tight, {Name} at the front, with {friend} close behind{papaWith}.",
            passage: "Whoosh! The globe grew bigger and bigger. Soon, they were flying right into it. They flew over mountains and seas, clouds and cities. They flew all the way to America.",
            obstacle: "They landed in front of the big glass doors at the bottom of a tall skyscraper. \"Everybody push!\" said {Name}. They pushed and pushed, and with a creak, they were through.",
            view: "There before them was America, with tall buildings and yellow taxis. And the Statue of Liberty held up her torch.",
            trip: "a little red fire hydrant",
            change: {
                many: "little cowboys and cowgirls",
                one: "a little cowboy",
                oneShe: "a little cowgirl",
                look: "with big hats and shiny boots",
                papa: "{PapaHis} cowboy hat was the biggest of all.",
                can: "cowboys and cowgirls can lasso anything",
                go: "galloped"
            },
            back: "{TThey} went back through the big glass doors at the bottom of a tall skyscraper. Then whoosh! Back through the globe {tThey} flew.",
            arrive: "Then {tThey} landed back in the study.",
            onlyGate: true
        },
        faraway: {
            keeper: {
                name: "Mister Maybe",
                kind: "a little wizard in a tall hat covered in stars",
                pron: "he",
                chant: "Close your eyes and count to three, a land that's new for you and me! Over the hills and far away, welcome to somewhere new today!"
            },
            start: "There is a secret way to a faraway land, and it is never the same land twice. It starts under the bed, where, if you look very carefully, there is a tiny golden door.",
            go: "{Name} crawled through, with {friend} close behind{papaWith}.",
            passage: "A long, twisty path led through the dark, with little lanterns along the way. Each one was a different colour.",
            obstacle: "At the end was a round door painted with stars. \"Everybody push!\" said {Name}. They pushed and pushed, and the round door swung open.",
            view: "There before them was {place}, a land nobody had ever seen before.",
            trip: "a sleepy little creature curled up on the path",
            change: {
                many: "cloud-folk",
                one: "one of the cloud-folk",
                look: "as soft and light as cotton wool, who could float on the breeze",
                papa: "{PapaHe} floated along like a fluffy cloud.",
                can: "cloud-folk can float on the breeze",
                go: "floated"
            },
            back: "{TThey} went back through the round door painted with stars. The path of lanterns led {tThem} back through the dark.",
            arrive: "Then {tThey} crawled out from under the bed.",
        }
    },
    gateText: {
        meet: "Waiting at the entrance, as always, was {keeper}. {Khe} was {keeperKind}. {keeper} looked after the Secret Way.",
        meetIn: "{keeper} knew the Secret Way better than anyone, because {khe} looked after it.",
        chant: "As {tThey} went, {keeper} chanted, just as {khe} always did. \"{chant}\"",
        greet: "Waiting to welcome them, as always, was {keeper}. {Khe} was {keeperKind}. {Khe} looked after {place}. {keeper} chanted a welcome, just as {khe} always did. \"{chant}\"",
        run: "{partyInside} hurried through, laughing.",
        trip: "And, just like always, {papa} tripped over {tripOver}, and fell down with a bump! \"Ow,\" said {papa}, rubbing {papaHis} knee. But {inPlace}, hurts and cuts heal very quickly, and in a twinkling, the sore knee was better again.",
        people: "And {changeWhen}, slowly, {changePeople} turned into {changeMany}. {changeLookSentence}",  // V4.152: class 9   // V4.93: the announcement is dead (Laurence's ruling, 2026-12-10: "something magical began to happen" announces the magic instead of showing it, and could stand anywhere) - the change itself is the beat, tied to the arrival or the way in by {changeWhen}; where a grown-up came along, his gesture stands immediately before this line (the changeLine assembly in buildStory), and the story never says the gesture caused it
        papa: "Even {papa} turned into {changeOne}. {changePapa}",
        papaOnly: "And {changeWhen}, slowly, {papa} turned into {changeOne}. {changeLookSentence} {changePapa}",   // V4.93: the same death in the grown-up-only form - his gesture stands before the line, and slowly he turns
        animal: "And {changeAnimal} began to talk! Slowly at first. \"Hel... hello,\" {changeAnimalHe} said, very surprised. \"I can TALK!\" {changeAnimal} said it again, just to hear it. \"I can talk!\"",   // V4.47: the last sentence ran to 22 words; split for the 18-word rule of thumb   // V4.83: the magic's time and source (Laurence's beach Treasure Hunt reader pass) - "The magic had done it. Tonight the magic was everywhere" claimed both a source and an hour the story had not fixed (the beach story was a day trip); the line now follows Laurence's direction, "wherever it had come from, the magic had happened" - hour-free and source-free, true under every opening
        home: "When it was time to go home, {tThey} set off.{teddyHome} {gateBack} {changeBack} {gateArrive} {keeperHomeBye}",   // V4.100: one shared gate-home form for every adventure, the den included - setting off, the return legs in short pieces (each gate's back, one idea to a sentence), the magic fading on the way, the party seen arriving on the home side (each gate's arrive), and only then the keeper's goodbye, said in person where he waits. The old form waved goodbye to the keeper mid-return, before the tunnel, though he waits at the entrance (the V4.99 comparison's finding; Laurence: proceed)
        back: "On the way, the magic gently faded. Then {tEvery} turned back into {tSelf} again.",
        backAnimal: "{changeAnimal} said one last goodnight in words. Then {changeAnimalHe} went quiet again, until the next adventure."   // V4.86: quiet until the next adventure (Laurence's second Treasure Hunt pass)
    },
    looks: {
        dragon: "a small, friendly green dragon with soft scales, a curly tail and little wings",
        bunny: "a fluffy little brown bunny with long ears",
        pirate: "a kind little girl pirate with a big pirate hat, a stripy shirt and a parrot on her shoulder",
        robot: "a small, shiny, round robot with blue eyes, springy arms and wheels",
        wolfy: "a big, shaggy, friendly grey dog who looks a bit like a wolf",
        buttercup: "a tiny fairy no bigger than a thumb, with shimmering wings and a dress made from a yellow buttercup",
        unicorn: "a little white unicorn with a rainbow mane and a silver horn",
        puppy: "a waggy little golden dog with floppy ears",
        kitten: "a soft grey kitten with four white paws",
        teddy: "a big, soft brown teddy bear with a patched-up ear and a red bow tie",
        owl: "a fluffy little owl with big round eyes",
        fairy: "a tiny pixie in a pointy red hat",
        pal: "a happy child",
        person: "a child",
        knight: "a small, brave knight in slightly-too-big shiny armour",
        hedgehog: "a little brown hedgehog with soft prickles and a pointy nose",
        pony: "a little brown pony with a long, silky mane and a white star on its nose"
    },
    dryPlaces: ["desert", "moon", "space", "toyshop", "museum"],
    problemGroups: [
        ["For older children", ["staircase", "compass", "bell", "postbox", "shrinkgiant", "shadow", "recipe", "echo", "upsidedown", "clockwork", "comet"]],
        [
            "Finding and helping",   // V4.88: Finding and Helping are one group now (Laurence: the distinction means nothing to a child - the lost-and-found adventures and Little Lost Alien all live here); Trying and learning stays its own group
            ["teddy", "duckling", "lullaby", "treasure", "crown", "storm", "birthday", "star", "poorly", "alien"]
        ],
        [
            "Special stories",   // V4.183/V4.186: Laurence's jungle and future lessons - the jungle and two-child lesson need two children, the one-child lesson needs one; each needs a second grown-up and a witch-kind grown-up, and stands greyed with that reason until the cast fits
            ["jungleriver", "firstlesson", "firstlessonone", "teddy2c2a", "teddy2c1a", "teddy1c2a", "teddy2c", "teddy1c1a", "teddy2a", "teddy1c", "teddy1a"]
        ],
        [
            "Magic",
            ["door", "bean", "wishes", "rainbow", "elves", "egg"]
        ],
        [
            "Trying and learning",
            ["trick", "tries", "race", "den", "oops"]
        ],
        [
            "Festivals",   // V3.30: was "Special days", which read like the Season or special day choice (Muse)
            ["christmas", "easter"]
        ]
    ],
    moods: {
        cheerful: {
            label: "Cheerful",
            emoji: "😄",
            intro: "{X} was always cheerful, and made everyone smile wherever {xhe} went.",
            react: [
                "{X} gave a cheerful little skip. \"Come on,\" {xhe} said. \"Let's go and look!\"",
                "{X} beamed. \"We'll sort this out, you'll see,\" {xhe} said."
            ]
        },
        gentle: {
            label: "Gentle",
            emoji: "🕊️",
            intro: "{X} was the gentlest friend you could ever meet, with the softest, kindest eyes.",
            react: [
                "{X} stayed close to {Name}. \"I'm right here,\" {xhe} said softly. \"We can do this.\"",
                "{X} gave {Name} a gentle nudge. \"We can do this,\" {xhe} whispered."
            ]
        },
        silly: {
            label: "Silly",
            emoji: "🤪",
            intro: "{X} was wonderfully silly, and could make anyone laugh, even on a rainy day.",
            react: [
                "{X} pulled the silliest face anyone had ever seen, and everyone burst out laughing. It made them all feel braver.",
                "{X} stood on one leg and said, \"This is my thinking position.\" Everyone giggled, and then they all stood on one leg too."
            ]
        },
        wise: {
            label: "Wise",
            emoji: "🦉",
            intro: "{X} was very wise, and always knew just what to do.",
            react: [
                "{X} thought for a moment. \"Let's not rush,\" {xhe} said. \"Let's think about this carefully.\"",
                "\"Every problem has an answer,\" said {X} wisely. \"We just have to find it.\""
            ]
        },
        shy: {
            label: "Shy",
            emoji: "🙈",
            intro: "{X} was a little bit shy, but very, very kind.",
            react: [
                "{X} held on tight to {Name}'s hand. \"I feel braver when you're here,\" {xhe} whispered.",
                "\"I'm so glad we're together,\" whispered {X}, and gave {Name} a little squeeze."
            ]
        },
        clumsy: {
            label: "Clumsy",
            emoji: "🤸",
            intro: "{X} was rather clumsy, and was always bumping into things, but nobody minded one bit.",
            react: [
                "{X} tripped over {xhis} own feet, bump! But {xhe} jumped straight up again, and laughed.",
                "Oops! {X} knocked over a pile of pebbles. \"Sorry!\" {xhe} said, and everyone helped {xhim} pile them up again."
            ]
        },
        bossy: {
            label: "Bossy but kind",
            emoji: "📣",
            intro: "{X} could be a little bit bossy, but {xhe} had a heart of gold.",
            react: [
                "\"Right, everyone, listen to me!\" said {X}. Then {xhe} remembered, and added, \"Please.\" Everybody smiled.",
                "\"Follow me, and do exactly as I say,\" said {X}. Then {xhe} smiled. \"Well, nearly exactly.\""
            ]
        },
        gloomy: {
            label: "Gloomy but kind",
            emoji: "🌧️",
            intro: "{X} was a little bit gloomy, and always expected the worst. But {xhe} was the kindest friend anyone could wish for.",
            react: [
                "\"Oh dear,\" sighed {X}. \"I expect it will all go wrong.\" But {xhe} came along anyway, because that's what friends do.",
                "\"It's probably hopeless,\" said {X} in a small, gloomy voice. \"But I'll help, of course.\""
            ]
        }
    },
    bests: {
        brave: {
            label: "Brave",
            emoji: "🦁",
            shine: [
                "{X} was brave. When the way looked scary, {xhe} went first, step by careful step. And {xhe} showed everyone it was safe."
            ]
        },
        kind: {
            label: "Kind",
            emoji: "💗",
            shine: [
                "{X} was kind. {XHe} shared {xhis} snack with a hungry little mouse. And the grateful mouse showed them a secret short cut."
            ]
        },
        patient: {
            label: "Patient",
            emoji: "🐢",
            shine: [
                "{X} was patient. While everyone else hurried, {xhe} took {xhis} time, and noticed the very thing they needed."
            ]
        },
        funny: {
            label: "Funny",
            emoji: "😂",
            shine: [
                "{X} was funny. When everyone was feeling glum, {xhe} did a wobbly little dance. Soon, they were all giggling. Soon, they were ready to try again."
            ]
        },
        clever: {
            label: "Clever",
            emoji: "💡",
            shine: [
                "{X} was clever. \"I've got it!\" {xhe} said, and explained a brilliant plan for finding {step}, so good that everyone cheered."
            ]
        },
        strong: {
            label: "Strong",
            emoji: "💪",
            shine: [
                "{X} was very strong. And when everyone's arms grew tired, {xhe} carried all the heavy things, all by {xhim}self."
            ]
        },
        listener: {
            label: "Good listener",
            emoji: "👂",
            shine: [
                "{X} was a wonderful listener. {XHe} heard a tiny voice that nobody else had noticed. A little mouse told them which way to go."
            ]
        },
        finder: {
            label: "Good at finding things",
            emoji: "🔎",
            shine: ["{X} was brilliant at finding things, and it was {X} who spotted {step}."]
        }
    },
    looksOpts: {
        tall: {
            label: "Tall",
            adj: "tall"
        },
        tiny: {
            label: "Tiny",
            adj: "tiny"
        },
        round: {
            label: "Round",
            adj: "round"
        },
        thin: {
            label: "Thin",
            adj: "thin"
        },
        scruffy: {
            label: "Scruffy",
            adj: "scruffy"
        },
        neat: {
            label: "Neat",
            adj: "neat and tidy"
        },
        beard: {
            label: "Beard",
            with: "a big bushy beard"
        },
        curly: {
            label: "Curly hair",
            with: "curly hair"
        },
        glasses: {
            label: "Glasses",
            with: "round glasses"
        },
        boots: {
            label: "Big boots",
            with: "big boots"
        },
        freckles: {
            label: "Freckles",
            with: "freckles"
        },
        red: {
            label: "Red",
            colour: "red"
        },
        blue: {
            label: "Blue",
            colour: "blue"
        },
        green: {
            label: "Green",
            colour: "green"
        },
        yellow: {
            label: "Yellow",
            colour: "yellow"
        },
        purple: {
            label: "Purple",
            colour: "purple"
        },
        pink: {
            label: "Pink",
            colour: "pink"
        }
    },
    traitDefaults: {
        type: {
            giant: {
                mood: "gentle",
                looks: ["tall", "round"],
                best: "strong"
            },
            fairy: {
                mood: "cheerful",
                looks: ["tiny"],
                best: "kind"
            },
            witch: {
                mood: "silly",
                looks: [],
                best: "clever"
            },
            wizard: {
                mood: "wise",
                looks: ["beard"],
                best: "clever"
            },
            elf: {
                mood: "cheerful",
                looks: ["tiny"],
                best: "finder"
            },
            mermaid: {
                mood: "gentle",
                looks: [],
                best: "kind"
            },
            princess: {
                mood: "cheerful",
                looks: [],
                best: "kind"
            },
            prince: {
                mood: "cheerful",
                looks: [],
                best: "brave"
            },
            spider: {
                mood: "gentle",
                looks: [],
                best: "kind"
            },
            animal: {
                mood: "cheerful",
                looks: [],
                best: "finder"
            },
            unicorn: {
                mood: "gentle",
                looks: [],
                best: "kind"
            },
            knight: {
                mood: "cheerful",
                looks: [],
                best: "brave"
            },
            pixie: {
                mood: "silly",
                looks: ["tiny"],
                best: "finder"
            },
            dragon: {
                mood: "cheerful",
                looks: [],
                best: "brave"
            }
        },
        hero: {
            dragon: {
                mood: "cheerful",
                best: "brave"
            },
            bunny: {
                mood: "cheerful",
                best: "finder"
            },
            hedgehog: {
                mood: "shy",
                best: "finder"
            },
            wolfy: {
                mood: "cheerful",
                best: "strong"
            },
            buttercup: {
                mood: "gentle",
                best: "kind"
            },
            knight: {
                mood: "cheerful",
                best: "brave"
            },
            pirate: {
                mood: "bossy",
                best: "brave"
            },
            robot: {
                mood: "clumsy",
                best: "clever"
            }
        },
        friend: {
            unicorn: {
                mood: "gentle",
                best: "kind"
            },
            puppy: {
                mood: "cheerful",
                best: "finder"
            },
            kitten: {
                mood: "gentle",
                best: "listener"
            },
            teddy: {
                mood: "gentle",
                best: "kind"
            },
            owl: {
                mood: "wise",
                best: "clever"
            },
            fairy: {
                mood: "silly",
                best: "finder"
            },
            pony: {
                mood: "cheerful",
                best: "strong"
            },
            hedgehog: {
                mood: "shy",
                best: "finder"
            }
        }
    },
    seasons: {
        christmas: {
            label: "Christmas",
            emoji: "🎄",
            endPref: "gifts",
            intro: [
                "It was Christmas Eve. The tree was twinkling, and the stockings were hung up, ready and waiting. Everyone was far too excited to sleep. So there was just time for a little adventure first.",
                "It was Christmas Eve. There was holly on the door, and paper chains across the ceiling. And the whole house smelled of mince pies."
            ],
            touch: [
                "Even {inPlace}, Christmas had come. Someone had hung tiny twinkling lights on {spot1}. A little silver star sat on top.",
                "{helperName} was wearing a woolly Christmas hat. It had a big bobble on top. {HShe} said \"Merry Christmas!\" to everyone {hshe} met."
            ],
            touchAt: {
                garden: "In the garden, someone had hung a string of fairy lights. The lights hung along the fence. They twinkled red and gold and green. They twinkled like a row of little stars.",   // V3.50/V3.57: at home, at its real size
                northpole: "At the North Pole, Christmas Eve is the busiest night of the year. Elves were hurrying everywhere with parcels, and the reindeer were stamping their hooves, ready to fly."
            },
            end: [
                "Back home, the Christmas tree was twinkling in the dark. {Name} put out a mince pie for Father Christmas. {Name} put out a carrot for the reindeer. Then it was straight off to bed. Father Christmas only comes when the whole house is fast asleep."
            ]
        },
        halloween: {
            label: "Halloween",
            emoji: "🎃",
            intro: [
                "It was Halloween, the night for dressing up. Pumpkin lanterns glowed in every window. They smiled friendly orange smiles. {Name} had a pointy hat and a swishy cape. {Name} was ready for some magic.",
                "It was Halloween. Not the scary kind: the fun kind. There were pumpkin lanterns, dressing up, and a bowl of sweets by the front door."
            ],
            touch: [
                "Even {inPlace}, it was Halloween. Little pumpkin lanterns glowed along the way. They smiled friendly orange smiles.",
                "A little bat in a tiny cape fluttered by. \"Happy Halloween!\" it squeaked, and did a loop-the-loop, just for fun."
            ],
            touchAt: {
                garden: "In the garden, a pumpkin lantern grinned on the back step, glowing a friendly orange.",   // V3.50/V3.57: at home, at its real size
                sea: "Even under the sea, it was Halloween. The lantern fish had lit their little lights. A friendly octopus was wearing a pumpkin hat."
            },
            end: [
                "Back home, the pumpkin lantern on the windowsill was still glowing. It seemed to give {Name} a sleepy little wink."
            ]
        },
        birthday: {
            label: "Birthday",
            emoji: "🎂",
            endPref: "party",
            intro: [
                "It was {Name}'s birthday! There had been cards, and presents, and a cake with candles. Now there was time for one more birthday treat. The treat was an adventure.",
                "Today was a very special day: it was {Name}'s birthday! And the best birthday treat of all was still to come."
            ],
            touchAt: { garden: "In the garden, a blackbird sat on the fence and sang a happy birthday tune, as if it knew." },   // V3.50/V3.57: at home, at its real size
            touch: [
                "When {helper} heard it was a birthday, {hshe} clapped with delight. \"Happy birthday!\" {hshe} said, and everyone sang the birthday song, right there {inPlace}.",
                "{pal} said \"Happy birthday!\", and {helper} sang a special birthday tune, all of {hhis} own."
            ],
            end: [
                "Back home, there was one last slice of birthday cake, and it was shared out, crumb by crumb. \"The best birthday ever,\" said {Name}."
            ]
        },
        snow: {
            label: "Snowy day",
            emoji: "⛄",
            intro: [
                "It had snowed all day long. That morning, {Name} had built a snowman in the garden. The snowman had a carrot nose. It wore a woolly scarf. Now the sky was getting dark. There was just time for one adventure before bed.",
                "Snow had fallen all day, soft and quiet. {Name}'s snowman stood in the garden. Its carrot nose pointed up at the sky. Its woolly scarf was dusted white. Now evening was coming. There was just time for one adventure."   // V4.123: the snow clock told whole (Laurence, 2026-12-12) - snow all day, evening now, so a morning start never lands at night untold; the snowman is built by the children and waved goodnight to at the end, never furniture
            ],
            touch: [
            ],
            touchAt: {
                garden: "In the garden, it was snowing. Soft, sparkly flakes settled on the shed roof. They settled on the apple tree. The lawn was turning white.",   // V3.50/V3.57: at home, at its real size
                northpole: "At the North Pole, the snow was falling even more thickly than usual. Soft, gentle snowflakes twirled and danced.",
            },
            end: [
                "Outside the window, snow was still falling, soft and quiet. The snowman stood in the garden, wearing its woolly scarf. {Name} waved goodnight to the snowman."
            ]
        },
        summer: {
            label: "Summer",
            emoji: "☀️",
            intro: [
                "It was a long, warm summer evening. The sun was still shining, and the bees were still buzzing. Nobody felt the least bit like going to bed.",
                "It was the middle of summer: the time of ice creams, paddling pools, and long, golden evenings."
            ],
            touch: [
                "Even {inPlace}, it felt like summer. The evening was warm and golden. Everything still smelled of sunshine.",
                "{helper} handed out ice lollies, strawberry and lemon, and everyone licked them quickly, before they could melt."
            ],
            touchAt: {
                garden: "In the garden, it felt like summer. The evening was warm and golden, and the roses smelled sweeter than ever.",   // V3.50/V3.57: at home, at its real size
                sea: "Even under the sea, it was summer. The water was warm and sparkly. The sunbeams came dancing down, through the waves.",
                northpole: "At the North Pole, it was summer. The sun never set at all. It shone all night long. The snow sparkled like sugar.",
                planet: "Even on Planet Wobble, it felt like summer. Both moons were shining, warm and bright. The pink pond fizzed like lemonade."
            },
            end: [
                "Back home, the sky was still a little bit light, because in summer the night comes late. A blackbird sang one last song from the garden wall, very softly."
            ]
        },
        bonfire: {
            label: "Bonfire Night",
            emoji: "🎆",
            endPref: "fireworks",
            intro: [
                "It was Bonfire Night. Everyone was wrapped up warm in hats and scarves and mittens.",   // (animal heroes: see kindSwap)
                "It was Bonfire Night, the night of sparklers, hot chocolate, and fireworks that go whoosh and fizz."
            ],
            touch: [
                "Even {inPlace}, someone had lit a little bonfire. Everyone gathered round it. They warmed their hands and toasted marshmallows there.",
                "{helper} handed everyone a sparkler, and they wrote their names in the air in loops of gold.",
                "Far off, the sparks from someone's Bonfire Night fire floated up into the dark. They rose like tiny golden fireflies, and everyone watched them go."   // V3.52: a touch that fits any size
            ],
            touchAt: {
                castle: "Through the tall windows, the fireworks burst over the rooftops. They burst in showers of gold and silver. Everyone pressed their noses to the glass.",   // V3.61: no bonfire indoors (Muse)
                palace: "Through the tall windows, the fireworks burst over the rooftops. They burst in showers of gold and silver. Everyone pressed their noses to the glass.",
                museum: "Through the tall windows, the fireworks burst over the rooftops. They burst in showers of gold and silver. Everyone pressed their noses to the glass.",
                toyshop: "Through the tall windows, the fireworks burst over the rooftops. They burst in showers of gold and silver. Everyone pressed their noses to the glass.",
                garden: "In the garden, the stars were out. Over the rooftops, the fireworks burst. They burst in great showers of gold and silver. They filled the whole sky.",   // V3.50/V3.57: at home, at its real size
                sea: "Even under the sea, it was Bonfire Night. The jellyfish glowed red and gold and green, like underwater fireworks.",
                moon: "Even on the moon, it was Bonfire Night. Shooting stars whizzed past like rockets, gold and silver and green.",
                space: "Even in space, it was Bonfire Night: shooting stars whizzed past like rockets, gold and silver and green.",
                toyshop: "Even in the toyshop, it was Bonfire Night. The toy rockets on the top shelf whizzed round and round. They fizzed with tiny golden sparks.",
                museum: "Even in the museum, it was Bonfire Night. Through the great glass roof, fireworks burst in golden showers. The dinosaur's bones glowed gold and red.",
                planet: "Even on Planet Wobble, it was Bonfire Night. Shooting stars whizzed past, like rockets. The two moons glowed pink and blue."
            },
            end: [
                "Back home, {Name} looked out of the window, just in time. {Name} saw the very last firework. It fizzed softly across the sky, gold and silver. Then everything was quiet."
            ]
        }
    },
    joins: {
        hooray: {
            label: "Hip, hip, hooray!",
            emoji: "🙌",
            line: "Hip, hip, hooray, we'll find a way!"
        },
        brave: {
            label: "Brave and kind",
            emoji: "💪",
            line: "Brave and kind, brave and kind, we never leave a friend behind!"
        },
        onetwo: {
            label: "One, two, three",
            emoji: "🔢",
            line: "One, two, three, as brave as brave can be!"
        },
        stamp: {
            label: "Stamp and clap",
            emoji: "👏",
            line: "Stamp your feet and clap your hands, we're the bravest in all the lands!"
        },
        tryagain: {
            label: "Try again",
            emoji: "⭐",
            line: "Try and try and try again, and we will get there in the end!"
        },
        own: {
            label: "Our own words",
            emoji: "✏️",
            line: ""
        }
    },
    joinText: {
        intro: [
            "Now, {Name} knew some special words, just for when things got tricky. And you can say them too! Here they are: \"{join}\"",
            "{Name} had some special words, the ones for being brave. Can you say them too? Here they are: \"{join}\""
        ],
        cue: [
            /* V4.13: the "Uh-oh" cue is extinct - it presupposes fresh trouble, and the second chant slot can land straight after the "That's my mummy!" success beat, sounding an alarm at the moment of success (Muse takeover, Step 4 loop 2) */
            "Everyone took a deep breath, and said the special words, loud and clear: \"{join}\"",
            "\"All together now!\" said {Speaker}. And they all said: \"{join}\"",
            "{friend} looked at {Name}, and {Name} looked back at {friend}. Then {Name} knew just what to say: \"{join}\""
        ],
        end: ["{Name} whispered the special words one last time, very, very softly: \"{join}\""]
    },
    objects: {
        boots: {
            label: "Seven-league boots",
            emoji: "👢",
            found: "And there, with the treasure, was something else very special: a pair of magic seven-league boots.",   // V4.88: in the Treasure Hunt the object is FOUND in the story (Laurence) - this line is spent at the find, and the object is never brought and never used
            have: "On this adventure, {Name} had something very special. It was a pair of magic seven-league boots. The boots were small and red, and a little bit scuffed. With one step in seven-league boots, you can go very, very far.",
            use: [   // V3.62: a magic object always helps toward the goal (Muse)
                "\"Boots, please!\" said {Name}. One step, two steps, whoosh! In a twinkling, {tThey} {tWere} right across {place}, by {spot3}, and there, right in front of {tThem}, was {step}!"
            ],
            race: "{Name} looked down at the seven-league boots. One step, and the race would be won, easily. \"No,\" said {Name}. \"That wouldn't be fair.\" So off came the boots, and everyone finished the race the ordinary way, laughing.",
            back: "Back home, the seven-league boots went back in the cupboard under the stairs, ready for the next adventure."
        },
        stone: {
            label: "Wishing stone",
            emoji: "🪨",
            found: "And there, with the treasure, was something else very special: a smooth, grey wishing stone.",   // V4.88: found with the treasure, as with the boots
            have: "In {his} pocket, {Name} had a wishing stone. It was smooth and grey, with a white stripe all the way round. Hold it tight and make a wish, and sometimes, just sometimes, the wish comes true.",
            use: [   // V3.62: a magic object always helps toward the goal (Muse)
                "{Name} held the wishing stone tight and closed {his} eyes. \"I wish for a little bit of help,\" whispered {Name}. The stone grew warm, and glowed, and a trail of tiny sparkles appeared, leading the way to {step}.",
                "The wishing stone gave a little wobble, and a glow. \"I think it wants to help,\" said {Name}. And it did: the closer they got to {step}, the brighter it glowed."
            ],
            back: "Back home, the wishing stone went under the pillow, still a tiny bit warm."
        },
        cloak: {
            label: "Invisible cloak",
            emoji: "🧥",
            found: "And there, with the treasure, was something else very special: a soft, silvery invisible cloak.",   // V4.88: found with the treasure
            have: "{Name} had brought something very special along. It was an invisible cloak. The cloak was soft and silvery, and as light as a cobweb. It was just big enough for everyone. Put it on, and nobody can see you at all.",
            use: [   // V3.62: a magic object always helps toward the goal (Muse)
                "\"Quick, under the cloak!\" whispered {Name}. Under it, {tThey} tiptoed right past {spot2}, completely invisible, and there, right in front of {tThem}, was {step}."
            ],
            back: "Back home, the invisible cloak was folded up and put away, which is quite hard when you can't see it."
        },
        map: {
            label: "Talking map",
            clash: ["treasure"],   // V3.37: the Treasure Hunt has its own map (Muse)
            emoji: "🗺️",
            have: "Tucked under {his} arm, {Name} had a talking map, rolled up and tied with a green ribbon. When you unrolled it, it cleared its throat and said, \"Ahem. Where shall we go?\"",
            use: [   // V3.62: a magic object always helps toward the goal (Muse)
                "The talking map gave a wriggle. \"Psst,\" it whispered. \"Look over there, behind you.\" And there was {step}."
            ],
            back: "Back home, the talking map was rolled up again. \"Goodnight,\" it said, with a papery yawn. \"Same time tomorrow?\""
        },
        beans: {
            label: "Magic beans",
            clash: ["rainbow"],   // V3.74: no beanstalk to the rainbow (Muse)
            emoji: "🫘",
            found: "And there, with the treasure, was something else very special: three magic beans.",   // V4.88: found with the treasure
            have: "In {his} pocket, {Name} had a little bag with three magic beans inside. \"Only use them when you really need them,\" the old lady had said. The old lady was at the market. She said it with a twinkle in her eye.",
            use: [   // V3.62: a magic object always helps toward the goal (Muse)
                "{Name} planted one of the magic beans {groundIn}. Up it shot, twisting and twirling. It became a beanstalk, so tall. From the top of it, {tThey} could see right across {place}. There, far off, was {step}."
            ],
            back: "Back home, the magic beans that were left went back in their little bag, saved for another day."
        }
    },
    tellings: {
        funny: {
            label: "Funny and silly",
            emoji: "🤪",
            early: [
                "Then, for no reason at all, {friend} did an enormous hiccup. HIC! And another one. HIC! Everyone giggled so much that they had to sit down.",
                "A very important-looking snail slid past, wearing a tiny top hat. \"Good evening,\" it said, and lifted the hat politely. Everyone laughed so much that they got the giggles for a whole minute."
            ],
            mid: [
                "Just then, somebody's tummy gave an enormous rumble: GRUMBLE-RUMBLE-RUMBLE! \"Was that thunder?\" asked {Name}, looking all around. Then {he} giggled. \"No! That was a tummy!\"",
                "{friend} tried to whistle a happy tune, but all that came out was a very silly raspberry: PFFFT! Everyone laughed until their sides ached."
            ],
            late: [
                "To celebrate, everyone did the silliest dance they could think of: wiggling, wobbling. And they flapped their arms like chickens. {friend} danced the silliest of all.",
                "{Name} told the silliest joke in the world: \"What do you call a sheep with no legs? A cloud!\" And everyone laughed so much that {friend} fell over with a bump."
            ]
        },
        cosy: {
            label: "Cosy and calm",
            emoji: "🧸",
            early: [
                "Everything {inPlace} felt soft and slow and peaceful. The air smelled of warm toast and honey, and somewhere, someone was humming a gentle tune.",
                "{friend} snuggled up close, warm and soft, and for a little while, everyone just listened to the quiet."
            ],
            mid: [
                "They stopped for a cup of warm cocoa. A marshmallow floated on top. They blew on it first, and sipped it slowly, slowly.",
                "Everything grew soft and still, and the whole place seemed to sway gently, like a lullaby."
            ],
            late: [
                "Then everyone wrapped up in soft, fluffy blankets, and sat close together. They watched the stars come out, one by one.",
                "{helper} brought out a big, soft blanket, and tucked it round them all. \"There,\" {hshe} said softly. \"Cosy as can be.\""
            ]
        },
        spooky: {
            label: "A bit spooky",
            emoji: "👻",
            early: [
                "It was getting dark, and the shadows grew long and wiggly. \"What's that?\" whispered {Name}. A big, dark shape was moving close by... but it was only {friend}'s shadow, doing a little dance. Phew!",
                "\"Whoooo!\" went a strange noise. Everyone huddled close together. \"Whoooo!\" But it was only a sleepy old creature, snoring away in a little hole nearby."
            ],
            mid: [
                "Creak... creak... Something was coming closer! Everybody held their breath. And out popped... a tiny mouse in a nightcap, carrying a candle. \"Sorry,\" it squeaked. \"Did I make you jump?\"",
                "Two big, glowing eyes were watching them from the dark. \"Who's there?\" whispered {Name}, very bravely. \"Only me,\" hooted a friendly owl, blinking. \"I just wanted to say hello.\""
            ],
            late: [
                "\"I wasn't scared, not even a tiny bit,\" said {Name}. \"Well, maybe a tiny, tiny bit.\" And everyone laughed. Being a little bit scared and brave at the same time is the best kind of adventure."
            ]
        },
        rhyme: {
            label: "In rhyme (with AI)",
            emoji: "🎵",
            ai: true
        }
    },
    asks: {
        start: [
            {
                q: "🤔 Who do you think could help?",
                opts: "cast"
            },
            {
                q: "🤔 How do you think {Name} {feel}?",
                opts: ["Excited?", "A little bit worried?", "Brave?", "Curious?"]
            }
        ],
        next: [
            {
                q: "🤔 What do you think will happen next?",
                opts: [
                    "{oneName} will have an idea?",
                    "{helperName} will know what to do?",
                    "Something kind will happen?"
                ]
            }
        ],
        end: [
            {
                q: "🤔 What was your favourite part of the story?",
                opts: "parts"
            }
        ]
    },
    faraway: {
        names: [
            "Ever-So-Far",
            "Whispering Willows",
            "Tumbledown Hills",
            "Moonberry",
            "Twinkle-Under-Hill",
            "Never-Was",
            "Fiddle-Dee-Dee",
            "Hush-a-Bye",
            "Pippin Dell",
            "Starry Hollow"
        ],
        scenes: [
            {
                f: "giant mushrooms as tall as houses, with little round windows and doors",
                spot: "a giant mushroom",
                high: "the top of the tallest mushroom",
                snug: "a cosy little mushroom house", snugShort: "the mushroom house",
                w: "{Name} knocked on the little door of a giant mushroom. A family of mice invited {him} in for tea."
            },
            {
                f: "islands that floated in the sky, tied to the ground with silver ribbons",
                spot: "a floating island",
                high: "the highest floating island",
                snug: "a cosy nest on a floating island", snugShort: "the nest",
                w: "{Name} climbed a silver ribbon, all the way up to a floating island. {He} looked down at the whole land below."
            },
            {
                f: "trees that whispered secrets to each other",
                spot: "a whispering tree",
                high: "the top of the tallest whispering tree",
                snug: "a hollow in an old whispering tree", snugShort: "the hollow",
                w: "{Name} put {his} ear to a whispering tree, and heard it whisper, \"Welcome, welcome.\""
            },
            {
                f: "waterfalls that flowed upwards, splashing into the clouds",
                spot: "the upside-down waterfall",
                high: "the top of the upside-down waterfall",
                snug: "a dry little cave behind the upside-down waterfall", snugShort: "the little cave",
                water: "the upside-down waterfall",
                w: "{Name} stood by the upside-down waterfall. And the water tickled {his} toes on its way up to the sky."
            },
            {
                f: "hills made of soft green moss, as bouncy as a trampoline",
                spot: "the bouncy mossy hills",
                high: "the top of the bounciest hill",
                snug: "a soft mossy dip between the hills", snugShort: "the mossy dip",
                w: "{Name} bounced from one mossy hill to the next, boing, boing, boing!"
            },
            {
                f: "flowers as big as umbrellas, that sang softly in the breeze",
                spot: "a singing flower",
                high: "the top of the tallest singing flower",
                snug: "a cosy bed of petals under the singing flowers", snugShort: "the bed of petals",
                w: "{Name} sang along with the singing flowers, and they sang back, louder and happier than ever."
            },
            {
                f: "a lake of purple water that sparkled like a thousand tiny stars",
                spot: "the sparkly purple lake",
                high: "the top of the hill above the purple lake",
                snug: "a little boathouse by the purple lake", snugShort: "the boathouse",
                water: "the sparkly purple lake",
                w: "{Name} trailed {his} fingers in the purple lake, and tiny stars swirled round them."
            }
        ],
        creatures: [
            "tiny dragons, no bigger than kittens, who purred instead of roaring",
            "round, fluffy Bumblewumps, like balls of wool with little legs",
            "fish that swam happily through the air",
            "snails with shells shaped like teapots",
            "birds with long, swishy tails of every colour"
        ],
        helpers: [
            {
                helper: "Professor Puddle, a wise old frog in a velvet waistcoat",
                helperShort: "Professor Puddle",
                hshe: "he"
            },
            {
                helper: "Granny Gumdrop, who knew every corner of the land",
                helperShort: "Granny Gumdrop",
                hshe: "she"
            },
            {
                helper: "Old Mossbeard, a kind little gnome with a long green beard",
                helperShort: "Old Mossbeard",
                hshe: "he"
            }
        ]
    },
    // V3.14: what they see as the place comes near, between the ride and the landing (Muse). air: flying (or magic); ground: road, rail or over water; water: under it.
    nearLines: {
        "france": {
                "air": "Below, a great city spread out along a winding river. Its rooftops were grey and gold. Its lights were coming on, one by one.",
                "ground": "Tall, thin trees went by in rows, and fields, and little villages. A church clock chimed somewhere far away."
        },
        "australia": {
                "air": "Below, the land lay red and gold and enormous, with dry rivers curving like ribbons through the dust.",
                "ground": "The land grew redder and wider. The trees stood far apart. A kangaroo watched from the shade, as {tThey} went by."
        },
        "kenya": {
                "air": "Below, the grassland rolled away golden to the hills. It was dotted with flat topped trees and the tiny shapes of animals.",
                "ground": "The grass seemed taller and more golden, and flat topped trees spread their shade. The air smelled of dust and sunshine."
        },
        "japan": {
                "air": "Below lay islands in a blue sea, green hills and little harbours. One great mountain wore a cap of snow.",
                "ground": "Little houses with curved roofs went by, and gardens with ponds, and temple bells rang softly somewhere ahead."
        },
        "usa": {
                "air": "Below, a whole country unrolled: fields and forests, rivers and roads. And cities twinkled as the lights came on.",
                "ground": "The land ahead grew bigger and busier, with wide rivers, long bridges, and cities glittering with lights."
        },
        "moon": {
                "air": "Below, the Moon grew bigger and paler, its craters soft grey circles. Far behind, the Earth shone small and blue."
        },
        "space": {
                "air": "{TThey} {tWere} nearly there. The stars no longer twinkled but shone steady and bright, all around, above and below."
        },
        "planet": {
                "air": "Below turned a whole new world, red and gold and strange. It had mountains and seas nobody had ever seen before."
        },
        "faraway": {
                "air": "Below, a land {tThey} had never seen before was unrolling, stranger and more wonderful the nearer it came.",
                "ground": "Round the next bend was a land nobody had ever described, and everything about it looked brand new."
        },
        "dino": {
                "air": "Below, everything was enormous. There were giant ferns, and giant footprints in the mud. Far away, a dinosaur's long neck rose among the trees.",
                "ground": "The plants grew huge. The footprints in the mud were bigger than dinner plates. Something enormous moved far off, among the trees."
        },
        "toyshop": {
                "air": "Below, among all the rooftops, one little shop shone brighter than the rest. Its window was full of colour and light.",
                "ground": "Then a shop window shone out ahead, full of colour and light. Somewhere, a tiny bell tinkled a welcome."
        },
        "fairyland": {
                "air": "Far below, a soft light shone up through the trees, and tiny bells rang sweetly. The air smelled of flowers.",
                "ground": "The way grew prettier and prettier, with brighter flowers and softer grass. And the air smelled sweet as honey."
        },
        "giantland": {
                "air": "Below, everything was huge: houses like castles, and flowers like trees. A teacup as big as a pond stood beside a door.",
                "ground": "Everything grew bigger and bigger. The fences towered. The puddles were ponds. The gate ahead was as tall as a house."
        },
        "witchland": {
                "air": "Below, the crooked chimneys of Witch Land poked up through the trees. Each had its own curl of coloured smoke.",
                "ground": "The trees grew crooked, and the way wound this way and that. Green and purple smoke curled up somewhere ahead."
        },
        "pudding": {
                "air": "Below lay Pudding Land, soft and round and golden. The air that rose from it smelled of custard and jam.",
                "ground": "The nearer {tThey} came, the sweeter the air smelled. Soon it was like travelling through the smell of a warm pudding."
        },
        "mountain": {
                "air": "Below, the mountain filled the whole world. Its top was white with snow, and its sides fell away into cloud.",
                "ground": "The way grew steeper, and the air colder and clearer. The mountain stood taller and taller the nearer {tThey} came."
        },
        "castle": {
                "air": "Below stood the castle, its towers tall and its flags flying. A river curved round its walls like a ribbon.",
                "ground": "Round one more bend, and there stood the castle ahead. Its great gate was open, and its tall windows were shining."
        },
        "palace": {
                "air": "Below shone the palace, all white walls and golden domes. Its gardens lay like a picture in green and flowers.",
                "ground": "Then the trees parted, and there was the palace, white and shining. Its long windows caught the light."
        },
        "desert": {
                "air": "Below, the desert rolled away in golden waves of sand. The dunes rolled dune after dune. They rolled all the way to the edge of the sky.",
                "ground": "The land grew emptier and drier, and the sand crept over everything. A great golden quiet lay over it all."
        },
        "jungle": {
                "air": "Below, the jungle spread out in every shade of green. Bright birds rose from the treetops as {tThey} came near.",
                "ground": "The trees closed in, tall and tangled, and the air smelled rich and damp. Something unseen called from deep inside."
        },
        "sea": {
                "air": "Below, the sea spread out blue and sparkling. And the waves rolled in long white lines towards the shore.",
                "ground": "The shore fell behind, and the water turned a deep, dark blue. The waves grew taller and quieter all around.",
                "water": "Then the water grew lighter and clearer. The first shapes of the world under the sea showed far below, waiting."
        },
        "northpole": {
                "air": "Below, everything was white: white snow, white ice, and a pale sky, shining softly all the way round.",
                "ground": "The world grew whiter and quieter and colder. The snow sparkled like sugar, and the air smelled clean as clean."
        },
        "garden": {
                "air": "Below, the garden lay spread out like a little green quilt. Every path and flower bed looked small and neat and near.",
                "ground": "Then the gate stood just ahead. And the garden's own flowers nodded in the breeze as {tThey} came near."
        },
        "park": {
                "air": "Below was the park. Its green grass was smooth as a tablecloth. The pond was shining. The bandstand stood small and round.",
                "ground": "The park gates stood open ahead. Through them came the smell of cut grass. Through them came the sound of the pond's ducks."
        },
        "forest": {
                "air": "Below, the forest spread out like a deep green sea. Its tallest trees rocked gently. A river shone through the middle.",
                "ground": "The trees seemed taller and taller, and closer together, as {tThey} went deeper into the forest. The forest smelled of earth and leaves and rain."   // V4.78: the light does not turn green (Laurence's third lullaby reader pass: "It does not do that") - the seeming gets its reason instead: the trees seemed taller as the party went deeper into the forest
        },
        "river": {
                "air": "Below, the river wound away like a ribbon of light. It curved round fields, and under bridges. It wound on and on, to the sea.",
                "ground": "The sound of running water came nearer and nearer, over stones and under branches. The air near the river felt cool and fresh.",
                "groundTrain": "The train was noisy. But soon {tThey} heard the river, tumbling over the rocks and stones. The sound came nearer and nearer. The air near the river felt cool and fresh. {TThey} knew {tTheir} journey would soon end."   // V4.57: the river approach by train, in Laurence's agreed words (his draft of 2026-12-07, tightened, with his own air sentence verbatim) - the hearing does the work: a noisy train, ears that catch the water anyway, and the conclusion drawn, the journey ending. The ground line above still serves every other vehicle that comes to the river by land or water (car, bike, pony, tractor, hovercraft and the boat), none of which is a noisy train; the engine prefers a "ground<Transport>" line where a place carries one (class 73)
        },
        "beach": {
                "air": "Below, the sand lay in a long pale curve. The sea sparkled all the way to the sky. Tiny waves broke white.",
                "ground": "The beach grew nearer. The sand was pale and smooth. The waves broke in a long white line. The whole shore smelled of salt.",
                "groundTrain": "The train ran along the coast, with the high cliffs on one side. On the other side lay the sand and the sea. The waves broke in a long white line. The whole shore smelled of salt."   // V4.83: the beach approach by train runs along the coastline first (Laurence's reader pass) - sand, waves and salt smell belong to the coastal stretch, before the stop and the climbing out on the beach; the engine prefers a "ground<Transport>" line where a place carries one, as the river's has stood since V4.57 (class 73's shape)
        },
        "farm": {
                "air": "Below lay the farm, its fields in squares of green and gold. The farmhouse roof showed red among the trees.",
                "ground": "First came the farmyard smells on the wind: hay and animals and warm earth. Then came the lane and the gate."
        },
        "zoo": {
                "air": "Below was the zoo. Its paths wound between green enclosures. Somewhere down there, a lion roared. It sounded very small, and far away.",
                "ground": "Then the zoo gates stood ahead, tall and wide. From inside came a wonderful muddle of roars, trumpets and chatter."
        },
        "museum": {
            "air": "Below stood the museum, grand and stone. It had wide steps, tall windows, and a glass roof shining in the light.",
            "ground": "Then the museum stood ahead, grand and grey. Its wide steps were empty and quiet. Its tall doors stood open."   // V4.49: the busy side was wrong - these are evening stories and an arranged tour: the museum is closed, Walter waits by the tall doors, and the seed and the search both put the party in "the quiet halls" (Laurence: "it says people were on the museum steps, so why should it be quiet?")
        }
    },
    placeGroups: [
        [
            "Close to home",
            ["garden", "park", "forest", "river", "beach", "farm", "zoo", "museum"]
        ],
        [
            "Further away",
            ["mountain", "castle", "palace", "desert", "jungle", "sea", "northpole"]
        ],
        [
            "Around the world",
            ["france", "australia", "kenya", "japan", "usa"]
        ],
        [
            "Up in space",
            ["moon", "space", "planet"]
        ],
        [
            "Magical lands",
            ["faraway", "dino", "toyshop", "fairyland", "giantland", "witchland", "pudding"]
        ]
    ],
    tripLead: ["On this particular day, {tThey} had planned a trip to {dest}. And now it was time to leave.", "That day, {tThey} had planned a trip to {dest}, and now it was time to leave."],   // V4.45: the journey no longer begins mid-air - the trip was planned, and now it is time to go (Laurence's reader redesign: the boarding paragraph arrived abruptly)
    naughtyHelps: [
        "{naughty} turned out to be a big help. \"This way, quick! Follow me!\" said {naughty}. {Name} looked. And there, just where {naughty} pointed, was {step}.",   // V4.44: P5 - the shared helps pool opened "And now..." too; varied with the rest
        "{naughty} wanted to make up for the trouble. \"I'm sorry I made things harder,\" {nhe} said. \"But please don't give up. I believe in you.\" And somehow, hearing that made the hard part feel a little bit smaller."
    ],
    // V3.35: the grown-up is introduced properly: who they are and why they're there (Muse, Laurence)
    papaCame: "{papa} was the grown-up who lived with {Name}. {PapaHe} came along on all {tTheir} adventures. {PapaHe} was always there to look after {heroThem}. Some people thought that {papaHe} {papaMagicWas}. {PapaHe} would not say. But magic seemed to follow {papaHim}.",   // V4.83: the Wizard introduction (Laurence's reader pass) replaces the fat/hero line   // V4.89: Laurence's fourth Treasure Hunt pass, his exact text - the grown-up is placed first (he lived with the children), then his coming along, then his work (looking after them), then the Wizard lines. The "saved the day" line was proposed and removed by Laurence in the same pass: the child solves the story, and the grown-up's work is the looking after   // V4.90: the magic hint is fitted to the person by {papaMagic} - a Wizard for a grown-up who is he, a Fairy for one who is she (Laurence's ruling: a fairy, not a white witch)
    papaThere: "{papa} was the grown-up who lived with {Name}. {PapaHe} came along on all {tTheir} adventures. {PapaHe} was always there to look after {heroThem}. Some people thought that {papaHe} {papaMagicWas}. {PapaHe} would not say. But magic seemed to follow {papaHim}.",   // V4.83: the Wizard introduction (Laurence's reader pass) replaces the fat/hero line   // V4.89: the visit keeps its own first line (he had come to spend the evening - the lives-with clause belongs to papaCame's house, not to a visit) and takes the pass's coming-along and looking-after lines in place of the old keep-an-eye-on-things pair
    quirks: {
        stubborn: {
            label: "Stubborn",
            emoji: "🐂",
            intro: "{Name} could be very stubborn. Once {he} had made up {his} mind, nothing in the world could change it.",
            trouble: [
                "\"Let's do it like this,\" said {pal}. \"No,\" said {Name}, folding {his} arms. \"Like THIS.\" And {he} wouldn't budge, not one tiny bit, until at last {pal} agreed, just to keep the peace."
            ],
            save: [
                "Everyone was ready to stop looking. \"Not yet,\" said {Name}, folding {his} arms. \"One more look.\" Everybody sighed, but {Name} wouldn't budge. So they all looked one more time, very carefully, and there it was: {step}! Everybody laughed. \"Sometimes it's good to be stubborn!\""
            ]
        },
        chatterbox: {
            label: "Chatterbox",
            emoji: "🗣️",
            intro: "{Name} was a chatterbox. {He} could talk to anyone about anything, from breakfast time until bedtime.",
            trouble: [
                "{Name} chatted and chatted. {Name} chatted about {his} favourite colour. {Name} chatted about what {he} had for tea. {Name} chatted about a funny dream, about a pig in a hat. {He} chatted so much that everything took twice as long! \"Oh, {Name}!\" everyone laughed."
            ],
            save: [
                "{Name} chatted to everyone {he} met, big and small. \"Have you seen anything?\" {he} asked each one, and told them all about the adventure too. Most of them shook their heads. But the very last one nodded. \"I saw something,\" it said. \"Look!\" And there was {step}! All that chatting had paid off."
            ],
            saveAny: [
                "{Name} chatted away to {pal}, about this and that and everything, telling {palHim} the whole adventure from the very beginning. And right in the middle of the telling, {he} stopped. \"Ooh!\" {he} said. \"We've each been trying on our own! What if we all do it at the same time?\" So they counted, one, two, three, and all tried together, all at once, and the tricky part gave way at last. All that chatting had paid off."
            ]
        },
        clumsy: {
            label: "Clumsy",
            emoji: "🙃",
            intro: "{Name} was a little bit clumsy. {He} tripped over things, bumped into things and dropped things, but {he} always laughed about it.",
            trouble: [
                "{Name} tried to carry everything at once, all piled up in {his} arms. Wibble, wobble... plip, plop, down it all came! \"Oh, {Name}!\" everyone laughed. \"I'm fine,\" said {Name}, picking everything up, one thing at a time."
            ],
            save: [
                "Then {Name} tripped over {his} own feet, and landed flat on {his} tummy with a bump. \"Oh, {Name}!\" everyone laughed. But down there, nose to the ground, {Name} saw something nobody else had noticed. It was {step}, right in front of {him}. \"Look!\" {he} said. Sometimes falling over is the best way to find things."
            ],
            saveAny: [
                "Then {Name} tripped over {his} own feet and landed with a bump. Everybody laughed so much that the whole adventure felt a little bit easier. \"Sometimes falling over is the best medicine,\" giggled {Name}."
            ]
        },
        loud: {
            label: "Loud",
            emoji: "📢",
            intro: "{Name} had the loudest voice in the whole family. Even {his} whispers were loud.",
            trouble: [
                "\"WOW!\" shouted {Name}, so loudly that everybody jumped. \"Not so loud,\" whispered everyone. \"Sorry,\" whispered {Name}, quite loudly. It was very hard to be quiet when everything was so exciting."
            ],
            save: [
                "Nobody knew what to do next. So {Name} took the biggest breath ever, and shouted \"HELLOOOO!\" so loudly that everyone covered their ears. And far, far away, somebody called back. Everyone listened hard, and smiled. Somebody out there had heard."
            ],
            saveAny: [
                "They needed more help, and {Name} knew just what to do. {He} took the biggest breath ever, and called, in {his} very loudest voice, \"HELLOOO!\" And everyone nearby came running, and joined in, and with all those extra hands, the tricky part felt much easier."
            ]
        },
        pockets: {
            label: "Messy pockets",
            emoji: "🎒",
            intro: "{Name}'s pockets were always full of things: conkers, pebbles, bits of string, and crumbs from last week.",
            trouble: [
                "{Name}'s pockets went rattle, rattle, crinkle with every step. \"What have you got in there?\" everybody wondered. \"Just useful things,\" said {Name}, and a conker fell out, then a crumb, then a very old sweet."
            ],
            save: [
                "Then {Name} had an idea. {He} dug deep into {his} pockets. {He} dug past the crumbs, the conkers and the very old sweet. {He} pulled out a long piece of string. {He} tied one end of the string round {his} own wrist, and {tPocketsHold}. And holding on tight, {tThey} looked and looked, until there was {step}! {tPocketsLaugh}"
            ],
            saveAny: [
                "Something {Name} was carrying kept slipping and sliding everywhere. {Name} dug deep into {his} pockets. {Name} dug past the crumbs, the conkers and the very old sweet. {Name} pulled out a long piece of string. {Name} tied it all up safely, into a bundle. {tPocketsLaugh}"
            ]
        },
        nosy: {
            label: "Nosy",
            emoji: "🔍",
            intro: "{Name} was very nosy. {He} always wanted to know what was inside things, behind things and under things.",
            trouble: [
                "{Name} just had to peek behind the nearest thing, to see what was there. \"Hello?\" said a very sleepy little voice. \"Oh! Sorry,\" whispered {Name}, and crept away. \"Oh, {Name}!\" everyone giggled."
            ],
            save: [
                "Then {Name} noticed a little hiding place that nobody else had even seen. \"I wonder what's inside,\" {he} said, because {he} always wondered. {He} peeked inside, and there was {step}, right in front of {him}. Everybody laughed. \"Sometimes it's good to be nosy!\""
            ],
            saveAny: [
                "{helper} had lost something small and precious, and was looking for it all alone. {Name} peered into every corner, and under everything, the way {he} always did, until {he} found it, and gave it back. \"Sometimes it's good to be nosy!\" {helper} laughed."
            ]
        },
        daydreamer: {
            label: "Daydreamer",
            emoji: "💭",
            intro: "{Name} was a daydreamer. {He} was always far away in {his} head, imagining dragons and castles and cakes as big as houses.",
            trouble: [
                "\"{Name}? {Name}!\" everyone called. But {Name} was busy daydreaming about a flying teapot. {Name} didn't hear a thing. Then somebody gently tapped {him} on the shoulder. \"Oh!\" said {Name}. \"Sorry. Were you talking to me?\""
            ],
            save: [
                "Everyone was stuck, and nobody knew what to do. {Name} went quiet, and gazed into the distance, the way {he} always did. \"Oh, {Name} is daydreaming again,\" everyone sighed. But then {Name}'s face lit up. \"In my daydream I went back to the beginning,\" {he} said, \"and I remembered! We went right past {step}, and nobody noticed!\" Sometimes the best ideas come from daydreams."
            ],
            saveAny: [
                "{Name} went quiet, and gazed into the distance, the way {he} always did. Then {his} face lit up. \"In my daydream, I could do all sorts of magical things,\" {he} said. \"Maybe tonight is a night for magic!\" And do you know, it was."
            ]
        },
        slowcoach: {
            label: "Slowcoach",
            emoji: "🐌",
            intro: "{Name} was a bit of a slowcoach. {He} liked to take {his} time, and look at everything along the way.",
            trouble: [
                "\"Come on, slowcoach!\" called {others}, because {Name} had stopped, again, to look at something tiny and shiny. \"Coming!\" said {Name}, and came hurrying over, and then stopped again to look at something even tinier."
            ],
            save: [
                "Everyone else rushed on, but {Name} took {his} time, as usual. And because {he} was going so slowly, {he} noticed something everyone else had rushed right past. \"Wait!\" {he} called. \"Look! There's {step}!\" Everybody came back, and laughed. \"Being slow has its uses!\""
            ],
            saveAny: [
                "Everyone else wanted to hurry. But {Name} went slowly and carefully. {Name} went one little step at a time, the way {he} always did. And because of that, nobody tripped, nobody bumped, and nothing got broken. \"Being slow has its uses!\" everyone laughed."
            ]
        },
        bossy: {
            label: "Bossy",
            emoji: "👑",
            intro: "{Name} could be a little bit bossy. {He} liked everyone to do things {his} way.",
            trouble: [
                "\"Right,\" said {Name}. \"{pal}, you go over there. Everybody else, stand here, and nobody move until I say.\" Everyone looked at each other. \"Please?\" added {Name}, a little bit late. And everyone laughed."
            ],
            troubleSmall: [   // V3.45: for a party of three or fewer, only the cast who are there (Muse)
                "\"Right,\" said {Name}. \"{others}, you stand there, and don't move until I say.\" Then {Name} heard how bossy that sounded. \"Please?\" {he} added, a little bit late, and {others} laughed."
            ],
            save: [
                "Everyone was looking all at once, in the same places, over and over. \"STOP!\" said {Name}. Everyone stopped. \"You look there,\" said {Name}. \"You look here. And I'll look in the middle.\" Because everyone had their very own place to look, it wasn't long before somebody found it: {step}! \"Thank you,\" everybody said. \"And now,\" said {Name}, smiling, \"what do all of you think?\" Because a good leader listens, too."
            ],
            saveSmall: [
                "They were all looking in the same places, over and over. \"Stop a moment,\" said {Name}. \"{others}, you look over there, and I'll look here.\" And because nobody was looking in the same place twice, it wasn't long before they found it: {step}! \"Good thinking,\" said {others}. \"And now,\" said {Name}, smiling, \"what do you think we should do next?\" Because a good leader listens, too."
            ],
            saveAny: [
                "Everything that needed carrying was in a great big muddle. \"Right,\" said {Name}. \"You carry this. You carry that. And you walk at the front.\" With everybody carrying exactly one thing, nothing got dropped at all. \"Thank you,\" everybody said. \"And now,\" said {Name}, smiling, \"what do all of you think?\" Because a good leader listens, too."
            ],
            saveAnySmall: [
                "Everything that needed carrying was in a great big muddle. \"Right,\" said {Name}. \"{others}, you carry this, and I'll carry that.\" And with each of them carrying just one thing, nothing got dropped at all. \"Good thinking,\" said {others}. \"And now,\" said {Name}, smiling, \"what do you think?\" Because a good leader listens, too."
            ]
        }
    },
    // V3.36: compatibility (Muse). What kind each storybook hero is, and what changes for that kind.
    // A story whose heroes are all of one kind gets that kind's swaps, so shared pieces never give a dog a bedroom.
    heroKind: { wolfy: "animal", bunny: "animal", hedgehog: "animal", dragon: "animal", robot: "machine", knight: "person", pirate: "person", buttercup: "fairy" },
    heroSwap: {   // V3.56: swaps for the hero's own body, used only in sentences about the hero alone (Muse: no paws for Rachel or the witch)
        animal: [
            [/\bgave it a gentle stroke\b/g, "gave it a gentle nuzzle"],   // V3.98 (Muse): no hands for a four-legged hero
            [/\bpicked it up very gently, and carried it, snug and safe,/g, "let it snuggle in close as they walked, snug and safe,"],
            [/\b(waved|waves) to\b/g, "said goodnight to"],
            [/\bwave of (his|her|their) hand\b/g, "wave of $1 paw"],
            [/\bcupped (it|him|her|them) gently in (his|her|their) hands\b/g, "cupped $1 gently in $2 paws"],
            [/\bwith one hand\b/g, "with one paw"],
            [/pulled the covers up to (his|her|their) chin/g, "curled up snug"],   // V3.99: fits every animal (Muse)
            [/Tucked under (his|her|their) arm, /g, "Tucked in $1 little satchel, "],
            [/\bfold (his|her|their) arms\b/g, "plant $1 paws firmly"],
            [/\bfolding (his|her|their) arms\b/g, "planting $1 paws firmly"],
            [/\bfolded (his|her|their) arms\b/g, "planted $1 paws firmly"],
            [/(\w+) put a finger to (his|her|their) lips\./g, "$1 held up a paw, for quiet."],
            [/went wobbling right out of (\w+)'s arms/g, "went wobbling right out from between $1's paws"],
            [/\bwaved (his|her|their) hand\b/g, "waved $1 paw"],
            [/\bdug (his|her|their) heels in\b/g, "dug $1 paws in"]
        ]
    },
    // V3.62: where each adventure can happen (Muse, 2026-12-06). Make offers only these; the app never puts an adventure anywhere else.
    adventurePlaces: {
        staircase: ["castle", "palace", "toyshop", "museum", "fairyland", "giantland", "witchland", "pudding"],
        compass: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding", "moon", "space", "planet"],   // V3.74: the jam compass outdoors only (Muse)
        bell: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],
        postbox: ["garden", "park"],   // V3.74: the postbox only at home or in the park (Muse: extinct elsewhere)
        shrinkgiant: ["fairyland"],
        shadow: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding", "moon", "space", "planet"],
        recipe: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],
        echo: ["forest", "castle", "palace", "museum", "mountain", "jungle", "giantland", "witchland", "fairyland", "dino"],   // V3.73: an echo needs walls or hills (Muse: extinct elsewhere)
        upsidedown: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding", "moon", "space", "planet", "sea"],
        clockwork: ["castle", "palace", "toyshop", "museum", "garden", "park", "forest", "river", "beach", "farm", "zoo", "fairyland", "giantland", "witchland", "pudding"],
        comet: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding", "moon", "space", "planet"],
        teddy: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],   // V3.92 (Muse)
        storm: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "sea", "fairyland", "witchland", "pudding"],   // V3.84 (Muse: place/scale)
        door: ["garden", "park", "forest", "river", "beach", "farm", "zoo"],   // V3.77: the magic door is walked to, so home is a walk too (Muse)
        bean: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],
        wishes: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],   // V3.92 (Muse)
        elves: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "fairyland", "giantland", "witchland", "pudding"],   // V3.92 (Muse)
        treasure: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "australia", "kenya", "faraway", "dino", "fairyland"],   // V3.92 (Muse)
        birthday: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],
        rainbow: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "sea", "fairyland", "giantland", "witchland", "pudding"],
        duckling: ["garden", "park", "river", "farm"],   // V4.02: only places with a pond or water for Mummy Duck (Muse)
        lullaby: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],   // V3.92 (Muse)
        trick: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "witchland", "pudding"],   // V3.92 (Muse)
        tries: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],
        oops: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],
        den: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "fairyland", "witchland", "pudding"],   // V3.92 (Muse)
        star: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding", "moon", "space", "planet"],   // V3.79: no skyscraper climbing (Muse)
        race: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],
        poorly: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "fairyland", "giantland", "witchland", "pudding", "sea"],
        alien: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding", "moon", "space", "planet"],   // V3.92 (Muse)
        crown: ["fairyland", "giantland", "witchland", "pudding", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino"],   // V3.74: birds nest outdoors (Muse)
        egg: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],   // V3.75: no nest indoors (Muse)
        christmas: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "castle", "palace", "toyshop", "museum", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],
        easter: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "desert", "jungle", "northpole", "france", "australia", "kenya", "japan", "usa", "faraway", "dino", "fairyland", "giantland", "witchland", "pudding"],
        teddy2c2a: ["beach"],   // V4.187: the beach telling, this cast shape only
        teddy2c1a: ["beach"],   // V4.187: the beach telling, this cast shape only
        teddy1c2a: ["beach"],   // V4.187: the beach telling, this cast shape only
        teddy2c: ["beach"],   // V4.187: the beach telling, this cast shape only
        teddy1c1a: ["beach"],   // V4.187: the beach telling, this cast shape only
        teddy2a: ["beach"],   // V4.187: the beach telling, this cast shape only
        teddy1c: ["beach"],   // V4.187: the beach telling, this cast shape only
        teddy1a: ["beach"],   // V4.187: the beach telling, this cast shape only
        jungleriver: ["jungle"],   // V4.183: the rope bridge, the gorge and the flood are the jungle's own
        firstlesson: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "castle", "palace", "desert", "jungle", "sea", "northpole", "france", "australia", "kenya", "japan", "usa", "moon", "space", "planet", "faraway", "dino", "toyshop", "museum", "fairyland", "giantland", "witchland", "pudding"],   // V4.183: an empty classroom, anywhere; the special cast is its gate
        firstlessonone: ["garden", "park", "forest", "river", "beach", "farm", "zoo", "mountain", "castle", "palace", "desert", "jungle", "sea", "northpole", "france", "australia", "kenya", "japan", "usa", "moon", "space", "planet", "faraway", "dino", "toyshop", "museum", "fairyland", "giantland", "witchland", "pudding"]   // V4.186: the same empty classroom, one chair facing the table; the one-child cast is its gate
    },
    // V4.112: Bertram stays where it is wet (Laurence's ruling, 2026-12-11: "Bertrum stays in streams, rivers and lakes etc. Anywhere wet."). These are the trick places whose own water stands in the telling - the bridge Bertram sits on crosses it, and the tour or the destination names it: lily pond, duck pond, river, sea and rock pools, duck pond and stream, penguin and flamingo ponds, mountain stream, river and waterfall, the Seine, creek and Golden Beach, river and watering hole, koi pond, Giggling Stream, steamy stream and Warm Springs, babbling brook, purple stream, custard river. The trick's other places are dry for him: the forest (trees; its stream is a stock bridge line, never in the telling), the desert (a dry riverbed), the North Pole (a frozen pond - ice is not wet, and he is a toad), the USA (a city; its river never enters the telling). A place merely near water is not wet. The wet rule binds Bertram only: where the family chose another baddy, that baddy's own native places govern, and the trick can happen in a dry place with them as blocker. No dry-land blocker is invented - that would be direction, and direction is Laurence's. Class 160 guards both sides.
    bertramPlaces: ["garden", "park", "river", "beach", "farm", "zoo", "mountain", "jungle", "france", "australia", "kenya", "japan", "faraway", "dino", "fairyland", "witchland", "pudding"],
    // V4.94: the signpost in every adventure (Laurence's ruling, 2026-12-10) - one light-touch moment in every story: a junction fitted to the place, a signpost with named arms fitted to that world, tonight's way taken and the other left standing as a promise. The arms are fitted per story within the rules (buildStory spends them): tonight's way, the road not taken, Home, and the grown-up's name, in the combination the moment needs - where someone is lost, the safe arms stand (Home, and the grown-up's name beside it where a grown-up came along: "It costs nothing and it opens opportunities"); where the story turns homeward late, the Home arm is the way taken. The signpost is never explained, and an arm's text is simply its name. The den's forest signpost is Laurence's own text, inside his tour (problems.den.at.forest), and stands outside this table.
    signposts: {
        garden: { junction: "garden path", tonight: "Apple Tree", promise: "Lily Pond" },
        park: { junction: "park path", tonight: "Bandstand", promise: "Duck Pond" },
        forest: { junction: "forest path", tonight: "Ancient Forest", promise: "Fairy Land" },
        river: { junction: "towpath", tonight: "Reeds", promise: "Waterfall" },
        beach: { junction: "sandy path", tonight: "Rock Pools", promise: "Lighthouse" },
        farm: { junction: "farm lane", tonight: "Big Red Barn", promise: "Duck Pond" },
        zoo: { junction: "zoo path", tonight: "Elephant House", promise: "Penguin Pool" },
        mountain: { junction: "mountain path", tonight: "Summit", promise: "Waterfall" },
        castle: { junction: "castle corridor", tonight: "Great Hall", promise: "Towers" },
        palace: { junction: "palace corridor", tonight: "Ballroom", promise: "Rose Garden" },
        desert: { junction: "desert track", tonight: "Oasis", promise: "Dunes" },
        jungle: { junction: "jungle path", tonight: "Waterfall", promise: "Tall Trees" },
        sea: { junction: "sandy path", tonight: "Coral Reef", promise: "Shipwreck" },
        northpole: { junction: "snowy path", tonight: "Igloo Village", promise: "Northern Lights" },
        france: { junction: "little lane", tonight: "Little Bakery", promise: "Eiffel Tower" },
        australia: { junction: "dusty track", tonight: "Golden Beach", promise: "Bush" },
        kenya: { junction: "grassland path", tonight: "Watering Hole", promise: "Acacia Tree" },
        japan: { junction: "garden path", tonight: "Little Red Bridge", promise: "Cherry Blossom Trees" },
        usa: { junction: "pavement", tonight: "Diner", promise: "Statue of Liberty" },
        moon: { junction: "dusty path", tonight: "Silver Crater", promise: "Moon-Rock Hill" },
        space: { junction: "path of space dust", tonight: "Comet Tail", promise: "Purple Space Rock" },
        planet: { junction: "wobbly path", tonight: "Jelly-Tree", promise: "Pink Pond" },
        faraway: { junction: "sparkly path", tonight: "Giggling Stream", promise: "Sparkly Hill" },
        dino: { junction: "valley path", tonight: "Warm Springs", promise: "Giant Ferns" },
        toyshop: { junction: "toyshop aisle", tonight: "Dolls' House", promise: "Toy Train Set" },
        museum: { junction: "museum corridor", tonight: "Dinosaur Hall", promise: "Rocket Gallery" },
        fairyland: { junction: "fairy path", tonight: "Toadstool Ring", promise: "Chocolate Stream" },
        giantland: { junction: "giant path", tonight: "Giant's Welly Boot", promise: "Pebble House" },
        witchland: { junction: "crooked path", tonight: "Pumpkin Patch", promise: "Crooked Chimney" },
        pudding: { junction: "pudding path", tonight: "Custard River", promise: "Jelly Hill" }
    },
    soloSwap: [   // V3.47: one hero alone, with nobody along (Muse)
        [/Everyone squeezed underneath, giggling very quietly,/g, "{Name} slipped underneath, trying very hard not to giggle,"],
        [/the storm grew louder and wilder, and everyone huddled close together\./g, "the storm grew louder and wilder, and {Name} huddled down, small and snug."],
        [/"([^"?]+)\? \1!" everyone called\. But \1 was busy daydreaming about a flying teapot, and didn't hear a thing, until somebody gently tapped (him|her|them) on the shoulder\. "Oh!" said \1\. "Sorry\. Were you talking to me\?"/g, "$1 was so busy daydreaming about a flying teapot. $1 walked right past the very place to look. $1 had to come all the way back again. \"Oops,\" said $1, with a giggle. \"Daydreaming again!\""],   // V3.49 (Muse)
        [/Everyone was stuck, and nobody knew what to do\. ([^.]+?) went quiet/g, "$1 was stuck, and didn't know what to do. $1 went quiet"],
        [/ "Oh, [^"]+ is daydreaming again," everyone sighed\./g, ""]
    ],
    kindSwap: {
        animal: [
            [/Everyone was wrapped up warm in hats and scarves and mittens, with sparklers ready for writing names in the air\./g, "The air was crisp and cold, and there were sparklers ready for writing names in the air."],   // V3.39 (Muse)
            [/gathered round it to warm their hands and toast marshmallows/g, "gathered round it to keep warm and toast marshmallows"],
            [/\b([A-Z][\w ]*?(?:(?:, | and )[A-Z][\w ]*?)*)'s bedroom was very, very untidy\. There were toys on the floor, socks on the chair, and books under the bed\./g, "$1 {was} very, very untidy. Favourite things were never where {he} expected to find them. And everything seemed to have wandered off and hidden."],
            [/put all the toys back on the shelf, and the socks in the drawer\./g, "put everything back where it belonged."],
            [/put a few toys back on the shelf before bed\./g, "put a few favourite things back where they belonged before bed."],
            [/And the room looked cosy and just right, all ready for sleep\./g, "And the home looked cosy and just right, all ready for sleep."],   // V4.59: follows the tidy closer's re-expression (the animal swap keeps its room-to-home shape on the new sentence)
            [/\b(He|She) forgot (his|her) coat, (his|her) shoes, and sometimes even what (he|she) had gone upstairs for\./g, "$1 forgot where $4 had put things. $1 forgot which way $4 was going. Sometimes, $1 even forgot what $4 had set out to do."],
            [/\b(He|She) put on (his|her) softest pyjamas and climbed into\b/g, "$1 curled up in"],
            [/had a warm drink\. (He|She|They) brushed (his|her|their) teeth\. Then (he|she|they) snuggled down/g, "had a warm drink. Then $3 snuggled down"],   // global template pass: the bed routine is split into short sentences; the body swap follows the split form
            [/\b(He|She|They) brushed (his|her|their) teeth\. /g, ""],   // global template pass: the split bed routine stands as its own sentence, sometimes with the goodnight pat between drink and teeth; an animal/machine hero does not brush teeth
            [/brushed (his|her|their) teeth and jumped into bed/g, "curled up in bed"],   // V4.114: the alien homecoming routine is a child's; an animal hero curls up instead
            [/\blooked out of the window\b/g, "looked up"],
            [/\bpeeped in through the window\b/g, "peeped down"],
            [/\bblew a goodnight kiss out of the window\b/g, "blew a goodnight kiss up to the sky"],
            [/\b(Wolfy|Bun|Pip|Prickles|Ember|He|She) had a handful of\b/g, "$1 had a pawful of"],   // V3.49 (Muse)
            [/gently tapped (him|her|them) on the shoulder/g, "gently nudged $1 with a nose"],
            [/poured (.+?) a mug to warm (their|his|her) hands on/g, "poured $1 a little bowl of something warm to lap up"],   // V3.51
            [/'s shoes had been hidden away/g, "'s favourite ball had been hidden away"],
            [/looked at (his|her|their) boots\. Oh dear! There was a hole in the toe, and the laces were all tangled\. "These are my favourite boots,"/g, "looked at $1 two favourite toys. Oh dear! One had a hole in it, and the other had lost its squeak. \"These are my favourite toys,\""],
            [/\b(His|Her|Their) boots had been mended! The hole was sewn up with tiny, tiny stitches, and the laces were tied in a neat bow\./g, "$1 toys had been mended! The hole was sewn up with tiny, tiny stitches, and the squeak was back."],
            [/\bin (his|her) hair\b/g, "in $1 fur"],   // V3.47 (V3.54: not "their", which takes in the grown-up)
            [/\bhair clip\b/g, "collar bell"],   // V3.54 (Muse, corner batch)
            [/\bunder (the|his|her|their) pillow\b/g, "under $1 blanket"],   // V3.56: no pillow in a kennel (Muse)
            [/right off (\w+)'s head/g, "right off $1's collar"],
            [/a pair of magic seven-league boots, small and red and a little bit scuffed/g, "four magic seven-league bootees, one for each paw, small and red and a little bit scuffed"],
            [/seven-league boots/g, "seven-league bootees"],   // V3.46: paws for animals
            [/(\w+)'s pockets were always full of things/g, "$1 always carried a little satchel, full of things"],   // V3.45: no pockets for an animal (Muse)
            [/'s pockets went rattle/g, "'s satchel went rattle"],
            [/into (his|her|their) pockets, past/g, "into $1 satchel, past"],
            [/round (his|her|their) own wrist/g, "round $1 own paw"],
            [/messy pockets have/g, "messy satchel has"],   // V3.58: grammar (Muse)
            [/messy pockets/g, "messy satchel"]
        ],
        machine: [
            [/\btook a (big|deep) breath(?! in, and a long breath out)\b/g, "gave a little whirr"],   // V4.00: everywhere, feelings beats too (Muse)
            [/pulled the covers up to (his|her|their) chin/g, "settled down snug"],
            [/\btook a deep breath in, and a long breath out\b/g, "gave a soft, sleepy whirr"],   // V3.98 (Muse): a machine does not breathe
            [/\btook a deep breath\b/g, "gave a little whirr"],
            [/\btook three big breaths, in and out, in and out, in and out\b/g, "counted to three, very slowly"],   // V3.97: a robot does not breathe (Muse)
            [/had a warm drink\. (He|She|They) brushed (his|her|their) teeth\. Then (he|she|they) snuggled down/g, "had a warm drink. Then $3 snuggled down"],   // global template pass: the bed routine is split into short sentences; the body swap follows the split form
            [/\b(He|She|They) brushed (his|her|their) teeth\. /g, ""],   // global template pass: the split bed routine stands as its own sentence, sometimes with the goodnight pat between drink and teeth; an animal/machine hero does not brush teeth
            [/brushed (his|her|their) teeth and jumped into bed/g, "settled down in bed"],   // V4.114: a machine hero does not brush teeth either
            [/Everyone was wrapped up warm in hats and scarves and mittens, with sparklers ready for writing names in the air\./g, "The air was crisp and cold, and there were sparklers ready for writing names in the air."],   // V3.43 (Muse)
            [/gathered round it to warm their hands and toast marshmallows/g, "gathered round it to keep warm and toast marshmallows"],
            [/Then (.+?) got a stitch, and had to stop and catch (his|her|their) breath\./g, "Then $1 got a wobbly wheel, and had to stop and tighten it."],
            [/But after a big deep breath, (he|she|they) (was|were) off again\./g, "But after a quick twist of a spanner, $1 $2 off again."],
            [/poured (.+?) a mug to warm (their|his|her) hands on/g, "poured $1 a tiny cup of warm oil, which is what robots like best"],
            [/\b(His|Her|Their) heart went thump, thump!/g, "$1 lights went blink, blink!"],   // V3.45 (Muse)
            [/counted (his|her|their) heartbeats/g, "counted $1 own ticks and whirrs"],
            [/\b(His|Her|Their) tummy fluttered\./g, "$1 lights flickered nervously."],   // V3.46
            [/\b(his|her|their) tummy felt funny/g, "$1 lights went dim and wobbly"],
            [/somewhere behind (his|her|their) teeth/g, "somewhere inside $1 little speaker"],
            [/\b(He|She) forgot (his|her) coat, (his|her) shoes, and sometimes even what (he|she) had gone upstairs for\./g, "$1 forgot where $4 had put things. $1 forgot which way $4 was going. Sometimes, $1 even forgot what $4 had set out to do."],   // V3.48 (Muse)
            [/\b(He|She) put on (his|her) softest pyjamas and climbed into\b/g, "$1 climbed into"],
            [/thought (his|her|their) heart might burst/g, "thought $1 lights might burst with happiness"],
            [/looked at (his|her|their) boots\. Oh dear! There was a hole in the toe, and the laces were all tangled\. "These are my favourite boots,"/g, "looked at $1 wheels. Oh dear! One of them squeaked, and its little tyre had a hole in it. \"These are my favourite wheels,\""],
            [/\. So (he|she|they) left them neatly by/g, ". So $1 took them off, very carefully, and left them neatly by"],
            [/\b(His|Her|Their) boots had been mended! The hole was sewn up with tiny, tiny stitches, and the laces were tied in a neat bow\./g, "$1 wheels had been mended! The hole was patched with tiny, tiny stitches, and the squeak was oiled right away."],
            [/'s shoes had been hidden away/g, "'s favourite spanner had been hidden away"],
            [/yellow on (his|her|their) toes/g, "yellow on $1 wheels"],   // V3.47 (Muse)
            [/\bin (his|her|their) hair\b/g, "on $1 shiny head"],
            [/makes your heart feel light as a feather/g, "makes everything inside you feel light as a feather"],
            [/(his|her|their) heart felt as light as a feather/g, "everything inside $1 felt as light as a feather"],
            [/'s pockets were always full of things/g, "'s little compartments were always full of things"],
            [/'s pockets went rattle/g, "'s compartments went rattle"],
            [/into (his|her|their) pockets, past/g, "into $1 compartments, past"],
            [/round (his|her|their) own wrist/g, "round $1 own arm"],
            [/messy pockets/g, "messy compartments"]
        ],
        fairy: [
            [/\bhid behind ([A-Z][a-z]+)\b/g, "hid under a big leaf beside $1"],   // V3.98 (Muse): thumb-sized
            [/Everyone was wrapped up warm in hats and scarves and mittens, with sparklers ready for writing names in the air\./g, "The air was crisp and cold, and there were sparklers ready for writing names in the air."],   // V3.43 (Muse)
            [/gathered round it to warm their hands and toast marshmallows/g, "gathered round it to keep warm and toast marshmallows"],
            [/'s shoes had been hidden away/g, "'s wand had been hidden away"],
            [/\bon (his|her|their) mitten\b/g, "on the tip of $1 wing"],   // V3.47 (Muse)
            [/\b(He|She) forgot (his|her) coat, (his|her) shoes, and sometimes even what (he|she) had gone upstairs for\./g, "$1 forgot where $4 had put things. $1 forgot which way $4 was going. Sometimes, $1 even forgot what $4 had set out to do."]   // V3.48 (Muse)
        ]
    },
    placeSwap: {
        garden: [   // V3.57: the garden is at its real size; its folk are named, not "the children" (Muse)
            [/from every corner of the garden the children and the animals came hurrying home/g, "from every corner of the garden the birds and the bees and the hedgehogs came hurrying home"],
            [/the children and the animals/g, "the birds and the bees and the hedgehogs"],
            [/went slowly home to [^.]+\./g, "went back indoors."],   // V4.101: the going-home form is cut into pieces now, so the garden swap takes the going-home sentence alone
            [/set off for [^,]+, yawning big, big yawns/g, "went back indoors, yawning big, big yawns"],   // V4.16: the garden party is already home (Step 7 loop 1)
            [/the grown-ups, who had not heard a single note, followed the children/g, "the slowest snails, who had not heard a single note, followed the others"],
            [/The littlest ones fetched little bits and pieces, the others fetched/g, "The sparrows fetched little bits and pieces, the squirrels fetched"],
            [/there was a worried crowd in the garden at the foot of the great staircase/g, "there was a worried little crowd of birds in the garden at the foot of the great staircase"]
        ],
        sea: [
            [/plumped up the pillows/g, "plumped up the soft sea sponges"],   // V3.61: under the sea (Muse)
            [/jam sandwiches/g, "seaweed sandwiches"],   // V3.63 (Muse)
            [/a jam sandwich\b/g, "a seaweed sandwich"],
            [/fetched a cosy blanket/g, "fetched a cosy blanket of seaweed"],
            [/the blanket flew right off the bed/g, "the seaweed blanket floated right off the bed"],
            [/Some sunshine flowers/g, "Some sea-flowers"],
            [/to pick the sunshine flowers/g, "to pick the sea-flowers"],
            [/a little rabbit called Nibbles/g, "a little seal pup called Nibbles"],   // V3.60: no rabbits under the sea (Muse)
            [/crying big rabbit tears/g, "crying big seal-pup tears"],
            [/one small rabbit was sitting on the edge/g, "one small seahorse was floating at the edge"],
            [/a little rabbit called Hop/g, "a little crab called Hop"],
            // V3.37: already under the sea, so nobody dives in or shakes off the drops (Muse)
            [/took a big breath, even though (he|she|they) didn't really need one, and dived into [^.]+\. Down at the bottom, among the waving weeds,/g, "swam down among the waving weeds, where the water was quiet and green. And there, among them,"],
            [/"I'll look underwater," said ([^,]+), and in (he|she|they) went, swimming down and down, looking carefully everywhere\. Up (he|she|they) came again, shaking the drops off\./g, "\"I'll look along the seabed,\" said $1. And off $2 swam, down and down, searching among the coral and the rocks. Back $3 came, trailing bubbles."],
            [/tiptoed after/g, "swam softly after"],
            [/tiptoed away/g, "swam softly away"],
            [/Tiptoe, tiptoe, quiet as a mouse/g, "Softly, softly, quiet as a mouse"],
            [/very surprised beetle/g, "very surprised crab"],
            [/a little mouse/g, "a little fish"],
            [/a hedgehog/g, "a starfish"],
            [/little beetle/g, "little shrimp"],
            [/and then they all stood on one leg too\./g, "and then they all balanced on the tips of their tails too."],
            [/stood on one leg and said/g, "balanced on the tip of {fhis} tail and said"],
            [/little mouse/g, "little fish"],
            [/There was a great big leaf\. "Too floppy,"/g, "There was a great big piece of seaweed. \"Too floppy,\""],
            [/a sleepy snail and a busy little ant/g, "a sleepy crab and a busy little fish"],
            [/came rolling to ([A-Z][a-z]+(?: and [A-Z][a-z]+)?)'s feet/g, "came bobbing past $1's tail"],
            [
                /Count ten steps, then look down\. One, two, three\.\.\. all the way to ten\./g,
                "Swim ten swishes, then look down. One, two, three... all the way to ten."
            ],
            [/\btiptoed\b/g, "swam softly"],
            [/\btiptoeing\b(?!!)/g, "swimming softly"],
            [/(?<!on )\btiptoe\b(?! prints)/g, "swim softly"],
            [/\bbush\b/g, "clump of seaweed"],
            [
                /the track curled up into the sky, and the little train chugged along it, up through the clouds and in among the stars/g,
                "the track dipped down under the waves. The little train chugged along the seabed, past waving seaweed and sleepy crabs"
            ],
            [
                /they carried on along it, up and up, all the way\./g,
                "they carried on along it, down and down, under the waves, all the way."
            ],
            [
                /Then (they|he|she) went higher and higher, so high that the birds below looked like tiny dots\./g,
                "Then, with a sparkle of magic and a great big splash, $1 went down. $1 went right down under the waves, inside a shiny silver bubble. $1 passed shoals of silver fish."
            ],
            [/a flock of birds flew up in fright/g, "a shoal of fish darted away in fright"],
            [/\bflew up high\b/g, "swam up high"],
            [/\bup (\{he\}|she|he|they) flew\b/g, "up $1 swam"],
            [/\b(she|he|they|[A-Z][a-z]+) flew\b(?! home| back)/g, "$1 swam"],
            [/floated gently back down/g, "swam gently back down"],
            [/\bswooping and gliding like a bird\b/g, "swishing and gliding like a fish"],
            [
                /'s shoes had been hidden, and there were little paw prints everywhere/g,
                "'s favourite shell had been hidden, and there were little paw prints in the sand"
            ],
            [/A mother bird/g, "A mother seahorse"],
            [/three baby birds/g, "three baby seahorses"],
            [/flying with the birds/g, "swimming with the dolphins"],
            [/Lullaby Bird/g, "Lullaby Mermaid"],
            [/sat on her branch/g, "sat on her rock"],
            [/fluffed her feathers/g, "flicked her tail"],
            [/A big, low branch was in the duckling's way/g, "A big, wavy curtain of seaweed was in the duckling's way"],
            [/a big, low branch/g, "a big, wavy curtain of seaweed"],
            [/waddle, waddle, waddle/g, "paddle, paddle, paddle"],
            [/\bwaddled\b/g, "paddled"],
            [/\bwaddle through\b/g, "paddle through"],
            [/There, on the pond, were Mummy Duck/g, "There, in a quiet, sheltered lagoon, were Mummy Duck"],
            [/\bon the pond\b/g, "in the quiet lagoon"],
            [/The ducks live on the pond/g, "The ducks live in the quiet lagoon"],
            [/bounce, bounce, bounce, right into/g, "drifting slowly, slowly down, right into"],
            [/floated gently up into the air/g, "floated gently up through the water"],
            [/everyone walked right past underneath/g, "everyone swam right past underneath"],
            [
                /rose up, up, up, and popped out of a magic pool under the sea, and they climbed out/g,
                "settled gently down on the soft sand under the sea, and they swam out"
            ],
            [/\bthe baby birds\b/g, "the baby seahorses"],
            [/one small feather still stuck to it/g, "one tiny curl of seaweed still stuck to it"],
            [/With a feather on top, and the right way round/g, "With seaweed on top, and the right way round"],
            [/a tiny golden feather, floating down from/g, "a tiny golden scale, drifting down from"],
            [/\btiny golden feather\b/g, "tiny golden scale"],
            [/\band ran to look\b/g, "and swam to look"],
            [/\ba sleepy beetle\b/g, "a sleepy little crab"],
            [/\bskipped all the way home\b/g, "swam all the way home"]
        ],
        northpole: [
            [/very surprised beetle/g, "very surprised lemming"],
            [/a little mouse/g, "an arctic hare"],
            [/a hedgehog/g, "a baby seal"],
            [/The mouse fetched/g, "The hare fetched"],
            [/the hedgehog fetched/g, "the seal fetched"],
            [/little beetle/g, "little lemming"],
            [/a little snail had got stuck in a sticky patch/g, "a baby seal had got stuck in a snowdrift"],
            [/lifted the snail out/g, "helped the seal out"],
            [/a little snail/g, "a baby seal"],
            [/The King/g, "The Snow King"],
            [/the King/g, "the Snow King"],
            [/sleepy beetle/g, "sleepy arctic fox"],
            [/little mouse/g, "little lemming"],
            [/There was a great big leaf\. "Too floppy,"/g, "There was a great big snowflake. \"Too melty,\""],
            [/a sleepy snail and a busy little ant/g, "a sleepy seal and a busy little lemming"],
            [/sat on her branch/g, "sat on her icicle"],
            [/\bbranch\b/g, "snowy ledge"],
            [/\bbeetle\b/g, "lemming"],
            [/bounce, bounce, bounce, right into/g, "sliding down the ice, whee, right into"],
            [/\ba sleepy beetle\b/g, "a sleepy little snow hare"]
        ],
        moon: [
            [/a jam sandwich on a windowsill/g, "a jam sandwich on a rocket's porthole"],   // V3.61 (Muse)
            [/a jam tart on a stall/g, "a jam tart on a space-station counter"],
            [/one jammy thumbprint on a gate/g, "one jammy thumbprint on a hatch"],
            [/"And mind the puddles\."/g, "\"And mind the craters.\""],   // V3.43 (Muse)
            [/very surprised beetle/g, "very surprised moon-mouse"],
            [/a little mouse/g, "a little moon-mouse"],
            [/a hedgehog/g, "a moon-rabbit"],
            [/The mouse fetched/g, "The moon-mouse fetched"],
            [/the hedgehog fetched/g, "the moon-rabbit fetched"],
            [/little beetle/g, "little moon-moth"],
            [/little mouse/g, "little moon-mouse"],
            [/a sleepy snail and a busy little ant/g, "a sleepy moon-mouse and a busy little moon-moth"],
            [/a little rabbit called Nibbles/g, "a little moon-rabbit called Nibbles"],
            [/\bbush\b/g, "moon-rock"],
            [/Lullaby Bird/g, "Lullaby Star"],
            [/sat on her branch/g, "sat on the edge of her crater"],
            [/fluffed her feathers/g, "twinkled softly"],
            [/a flock of birds flew up in fright/g, "a little shooting star zipped away in fright"],
            [/a fluffy white cloud, soft as a pillow/g, "a drifting cloud of silver moon-dust, soft as a pillow"],
            [/until the moon was high/g, "until the Earth was high in the sky"],
            [/upturned bucket/g, "upturned rock"],
            [
                /As the sky grew dusky, it lit up with fireworks: gentle ones that went pop and fizz, and sparkled red, gold and green\./g,
                "Then shooting stars came whizzing silently across the sky, red, gold and green, like the quietest fireworks ever."
            ],
            [
                /over to the window, as easily as a feather, so that/g,
                "up to the top of a little hill, as easily as a feather, so that"
            ],
            [/\bprickly moon-rock\b/g, "jagged moon-rock"],
            [/it was much too prickly\. "Ouch,"/g, "it was much too big and bumpy. \"Oh dear,\""],
            [/\ba sleepy beetle\b/g, "a sleepy little moon-bug"]
        ],
        space: [
            [/a jam sandwich on a windowsill/g, "a jam sandwich on a rocket's porthole"],   // V3.61 (Muse)
            [/a jam tart on a stall/g, "a jam tart on a space-station counter"],
            [/one jammy thumbprint on a gate/g, "one jammy thumbprint on a hatch"],
            [/"And mind the puddles\."/g, "\"And mind the comets.\""],   // V3.43 (Muse)
            [/very surprised beetle/g, "very surprised space-bug"],
            [/a little mouse/g, "a little space-mouse"],
            [/a hedgehog/g, "a fuzzy star-puppy"],
            [/The mouse fetched/g, "The space-mouse fetched"],
            [/the hedgehog fetched/g, "the star-puppy fetched"],
            [/little beetle/g, "little space-bug"],
            [/little mouse/g, "little space-mouse"],
            [/a sleepy snail and a busy little ant/g, "a sleepy space-bug and a busy little star-hopper"],
            [/a little rabbit called Nibbles/g, "a little moon-rabbit called Nibbles"],
            [/\bbush\b/g, "space-rock"],
            [/Lullaby Bird/g, "Lullaby Star"],
            [/sat on her branch/g, "sat on her little rock"],
            [/fluffed her feathers/g, "twinkled softly"],
            [/a flock of birds flew up in fright/g, "a little shooting star zipped away in fright"],
            [/a fluffy white cloud, soft as a pillow/g, "a drifting cloud of silver moon-dust, soft as a pillow"],
            [/until the moon was high/g, "until the Earth was high in the sky"],
            [/upturned bucket/g, "upturned rock"],
            [
                /As the sky grew dusky, it lit up with fireworks: gentle ones that went pop and fizz, and sparkled red, gold and green\./g,
                "Then shooting stars came whizzing silently across the sky, red, gold and green, like the quietest fireworks ever."
            ],
            [
                /over to the window, as easily as a feather, so that/g,
                "up to the top of a little hill, as easily as a feather, so that"
            ],
            [/\bprickly moon-rock\b/g, "jagged moon-rock"],
            [/it was much too prickly\. "Ouch,"/g, "it was much too big and bumpy. \"Oh dear,\""],
            [/\ba sleepy beetle\b/g, "a sleepy little moon-bug"]
        ],
        planet: [
            [/a jam sandwich on a windowsill/g, "a jam sandwich on a rocket's porthole"],   // V3.61 (Muse)
            [/a jam tart on a stall/g, "a jam tart on a space-station counter"],
            [/one jammy thumbprint on a gate/g, "one jammy thumbprint on a hatch"],
            [/"And mind the puddles\."/g, "\"And mind the wobbly bits.\""],   // V3.43 (Muse)
            [/very surprised beetle/g, "very surprised wobble-bug"],
            [/a little mouse/g, "a little jelly-bug"],
            [/a hedgehog/g, "a bouncy blob"],
            [/The mouse fetched/g, "The jelly-bug fetched"],
            [/the hedgehog fetched/g, "the blob fetched"],
            [/little beetle/g, "little wobble-worm"],
            [/little mouse/g, "little jelly-bug"],
            [/a sleepy snail and a busy little ant/g, "a sleepy wobble-bug and a busy little Wobbler"],
            [/\bbeetle\b/g, "wobble-bug"],
            [/\bsnail\b/g, "jelly-slug"],
            [/Lullaby Bird/g, "Lullaby Star"],
            [/sat on her branch/g, "sat on her little rock"],
            [/fluffed her feathers/g, "twinkled softly"],
            [/a flock of birds flew up in fright/g, "a little shooting star zipped away in fright"],
            [/upturned bucket/g, "upturned rock"],
            [
                /As the sky grew dusky, it lit up with fireworks: gentle ones that went pop and fizz, and sparkled red, gold and green\./g,
                "Then shooting stars came whizzing silently across the sky, red, gold and green, like the quietest fireworks ever."
            ],
            [
                /over to the window, as easily as a feather, so that/g,
                "up to the top of a little hill, as easily as a feather, so that"
            ],
            [/\bprickly moon-rock\b/g, "jagged moon-rock"],
            [/it was much too prickly\. "Ouch,"/g, "it was much too big and bumpy. \"Oh dear,\""],
            [/\ba sleepy beetle\b/g, "a sleepy little moon-bug"]
        ],
        toyshop: [
            [/\"They grow by ([^,]+), and they always make me smile\.\" So off they went to pick a big bunch/g, "\"There are some in a vase by $1, and they always make me smile.\" So off they went to fetch them"],   // V3.71: indoors, flowers are in a vase (Muse)
            [/"And mind the puddles\."/g, "\"And mind the marbles.\""],   // V3.43 (Muse)
            [/A little bird had fallen out of its nest, and was cheeping for its mummy\. Very gently, (.+?) lifted it up and popped it back into the nest\. "There you go," (he|she|they|[A-Z]\w*) whispered\. And the mummy bird sang a thank-you song, just for (him|her|them)\./g, "A little mouse called Whisk had got her tail tangled in a ribbon. She was sitting very still. She was trying not to cry. Very gently, $1 untied the knot, one loop at a time. \"There you go,\" $2 whispered. Whisk gave a tiny bow, and scampered away with her tail held high."],   // V3.38: kindness indoors (Muse)
            [/very surprised beetle/g, "very surprised wind-up mouse"],
            [/There was a shiny pebble\. "Too small,"/g, "There was a tiny jigsaw piece. \"Too small,\""],
            [/There was a great big leaf\. "Too floppy,"/g, "There was a great big kite. \"Too big,\""],
            [
                /"The ducks live on the pond, just round the bend,"/g,
                "\"Mummy Duck is on the bath-toy shelf, just round the corner,\""
            ],
            [/behind a bush/g, "behind the toy box"],
            [
                /The wind blew so hard that everyone had to hold hands just to keep going\./g,
                "The draught blew so hard across the floor that the little toys had to hold hands."
            ],
            [
                /When a great gust of wind came whooshing by/g,
                "When a great gust of draught came whooshing under the door"
            ],
            [/little mouse/g, "little wind-up mouse"],
            [/\bbush\b/g, "toy box"],
            [/\bpond\b/g, "paddling pool"],
            [
                /When a great gust of draught came whooshing under the door, (.+?) held on tight to everyone with (her|his|their) super strength, so that nobody blew away\./g,
                "A great gust of wind blew the shop door open. $1 pushed it shut again, with $2 super strength. The chilly draught was gone."
            ],
            [/a big, prickly toy box/g, "a big pile of spiky toy dinosaurs"],
            [
                /came tumbling out of the sky and landed with a bump by/g,
                "came tumbling in through the open window and landed with a bump by"
            ],
            [/you can jump back into the sky/g, "you can jump out of the high window, back into the sky"],
            [
                /A big, low branch was in the duckling's way/g,
                "A big, low curtain pole had fallen across the duckling's way"
            ],
            [/a big, low branch/g, "a big, low curtain pole"],
            [/a big, prickly bush/g, "a great big pile of cushions, all tumbled down"],
            // V3.24: the indoor pass (Muse)
            [/a very steep hill/g, "a very steep staircase"],
            [/a steep hill/g, "a steep staircase"],
            [/tucked under a pebble/g, "tucked under a teddy bear"],
            [/perched on top of a sleepy snail/g, "perched on top of a sleepy teddy bear"],
            [/sat on her branch/g, "sat on the dolls' house roof"],
            [/the sky was clear and full of twinkling stars/g, "through the shop window, the sky was clear and full of twinkling stars"],
            [/a sleepy snail and a busy little ant/g, "a sleepy teddy bear and a busy little wind-up mouse"]
        ],
        museum: [
            [/\"They grow by ([^,]+), and they always make me smile\.\" So off they went to pick a big bunch/g, "\"There are some in a vase by $1, and they always make me smile.\" So off they went to fetch them"],   // V3.71: indoors, flowers are in a vase (Muse)
            [/"And mind the puddles\."/g, "\"And mind the velvet ropes.\""],   // V3.43 (Muse)
            [/A little bird had fallen out of its nest, and was cheeping for its mummy\. Very gently, (.+?) lifted it up and popped it back into the nest\. "There you go," (he|she|they|[A-Z]\w*) whispered\. And the mummy bird sang a thank-you song, just for (him|her|them)\./g, "A little mouse called Whisk had got her tail tangled in a ribbon. She was sitting very still. She was trying not to cry. Very gently, $1 untied the knot, one loop at a time. \"There you go,\" $2 whispered. Whisk gave a tiny bow, and scampered away with her tail held high."],   // V3.38: kindness indoors (Muse)   // V3.23: Claude's draft after the toyshop's, checked by Muse
            [/very surprised beetle/g, "very surprised museum mouse"],
            [/There was a shiny pebble\. "Too small,"/g, "There was a tiny fossil shell. \"Too small,\""],
            [/There was a great big leaf\. "Too floppy,"/g, "There was a great big map of the stars. \"Too big,\""],
            [/"The ducks live on the pond, just round the bend,"/g, "\"Mummy Duck is by the fountain outside, just round the corner,\""],
            [/behind a bush/g, "behind a big glass case"],
            [/The wind blew so hard that everyone had to hold hands just to keep going\./g, "The draught blew so hard down the long hall that everyone had to hold hands."],
            [/When a great gust of wind came whooshing by/g, "When a great gust of draught came whooshing down the hall"],
            [/\bbush\b/g, "glass case"],
            [/\bpond\b/g, "fountain"],
            [/When a great gust of draught came whooshing down the hall, (.+?) held on tight to everyone with (her|his|their) super strength, so that nobody blew away\./g, "A great gust of wind blew the big front doors open. $1 pushed them shut again, with $2 super strength. The chilly draught was gone."],
            [/a big, prickly glass case/g, "a big, spiky model of a hedgehog"],
            [/came tumbling out of the sky and landed with a bump by/g, "came tumbling in through an open skylight and landed with a bump by"],
            [/you can jump back into the sky/g, "you can jump out of the high skylight, back into the sky"],
            [/A big, low branch was in the duckling's way/g, "A big, low rope barrier was in the duckling's way"],
            [/a big, low branch/g, "a big, low rope barrier"],
            [/a big, prickly bush/g, "a great big pile of cushions from the story corner, all tumbled down"],
            // V3.24: the indoor pass (Muse)
            [/a very steep hill/g, "a very steep staircase"],
            [/a steep hill/g, "a steep staircase"],
            [/tucked under a pebble/g, "tucked under a fossil shell"],
            [/perched on top of a sleepy snail/g, "perched on top of a sleepy museum mouse"],
            [/sat on her branch/g, "sat on the dinosaur's tail"],
            [/the sky was clear and full of twinkling stars/g, "through the glass roof, the sky was clear and full of twinkling stars"],
            [/a sleepy snail and a busy little ant/g, "a sleepy museum mouse and a busy little spider"]
        ],
        pudding: [
            [/very surprised beetle/g, "very surprised jelly-bean"]
        ],
        desert: [
            [/"And mind the puddles\."/g, "\"And mind the cactus.\""],   // V3.61 (Muse)
            [/a hedgehog/g, "a lizard"],
            [/the hedgehog fetched/g, "the lizard fetched"]
        ],
        dino: [
            [
                /It was a big, grumpy goose, who flapped and hissed\. "Not MY duckling!" it honked,/g,
                "It was a big, grumpy pterodactyl, who flapped and squawked. \"Not MY duckling!\" it squawked,"
            ],
            [/upturned bucket/g, "upturned rock"]
        ],
        castle: [
            [/\"They grow by ([^,]+), and they always make me smile\.\" So off they went to pick a big bunch/g, "\"There are some in a vase by $1, and they always make me smile.\" So off they went to fetch them"],   // V3.71: indoors, flowers are in a vase (Muse)
            [/"And mind the puddles\."/g, "\"And mind the stairs.\""],   // V3.43 (Muse)
            [/A little bird had fallen out of its nest, and was cheeping for its mummy\. Very gently, (.+?) lifted it up and popped it back into the nest\. "There you go," (he|she|they|[A-Z]\w*) whispered\. And the mummy bird sang a thank-you song, just for (him|her|them)\./g, "A little mouse called Whisk had got her tail tangled in a ribbon. She was sitting very still. She was trying not to cry. Very gently, $1 untied the knot, one loop at a time. \"There you go,\" $2 whispered. Whisk gave a tiny bow, and scampered away with her tail held high."],   // V3.38: kindness indoors (Muse)
            [
                /looked up at the sky\. "(?:We|I)'d better find somewhere cosy to wait,"/g,
                "looked out of the window. \"It's getting chilly in here. Let's find somewhere cosy to wait,\""
            ],
            [
                /When a great gust of wind came whooshing by, (.+?) held on tight to everyone with (her|his|their) super strength, so that nobody blew away\./g,
                "A great gust of wind blew the big front door open. $1 pushed it shut again, with $2 super strength. The chilly draught was gone."
            ],
            [
                /A big, low branch was in the duckling's way/g,
                "A big, low curtain pole had fallen across the duckling's way"
            ],
            [/a big, low branch/g, "a big, low curtain pole"],
            [/a big, prickly bush/g, "a great big pile of cushions, all tumbled down"],
            // V3.24: the indoor pass (Muse)
            [/a very steep hill/g, "a very steep staircase"],
            [/a steep hill/g, "a steep staircase"],
            [/tucked under a pebble/g, "tucked under a helmet"],
            [/perched on top of a sleepy snail/g, "perched on top of a suit of armour"],
            [/sat on her branch/g, "sat on the great chandelier"],
            [/the sky was clear and full of twinkling stars/g, "through the tall window, the sky was clear and full of twinkling stars"],
            [/a sleepy snail and a busy little ant/g, "a sleepy dormouse and a busy little spider"]
        ],
        palace: [
            [/\"They grow by ([^,]+), and they always make me smile\.\" So off they went to pick a big bunch/g, "\"There are some in a vase by $1, and they always make me smile.\" So off they went to fetch them"],   // V3.71: indoors, flowers are in a vase (Muse)
            [/"And mind the puddles\."/g, "\"And mind the polished floors.\""],   // V3.43 (Muse)
            [/A little bird had fallen out of its nest, and was cheeping for its mummy\. Very gently, (.+?) lifted it up and popped it back into the nest\. "There you go," (he|she|they|[A-Z]\w*) whispered\. And the mummy bird sang a thank-you song, just for (him|her|them)\./g, "A little mouse called Whisk had got her tail tangled in a ribbon. She was sitting very still. She was trying not to cry. Very gently, $1 untied the knot, one loop at a time. \"There you go,\" $2 whispered. Whisk gave a tiny bow, and scampered away with her tail held high."],   // V3.38: kindness indoors (Muse)
            [
                /looked up at the sky\. "(?:We|I)'d better find somewhere cosy to wait,"/g,
                "looked out of the window. \"It's getting chilly in here. Let's find somewhere cosy to wait,\""
            ],
            [
                /When a great gust of wind came whooshing by, (.+?) held on tight to everyone with (her|his|their) super strength, so that nobody blew away\./g,
                "A great gust of wind blew the big front door open. $1 pushed it shut again, with $2 super strength. The chilly draught was gone."
            ],
            [
                /A big, low branch was in the duckling's way/g,
                "A big, low curtain pole had fallen across the duckling's way"
            ],
            [/a big, low branch/g, "a big, low curtain pole"],
            [/a big, prickly bush/g, "a great big pile of cushions, all tumbled down"],
            // V3.24: the indoor pass (Muse)
            [/a very steep hill/g, "a very steep staircase"],
            [/a steep hill/g, "a steep staircase"],
            [/tucked under a pebble/g, "tucked under a helmet"],
            [/perched on top of a sleepy snail/g, "perched on top of a suit of armour"],
            [/sat on her branch/g, "sat on the great chandelier"],
            [/the sky was clear and full of twinkling stars/g, "through the tall window, the sky was clear and full of twinkling stars"],
            [/a sleepy snail and a busy little ant/g, "a sleepy dormouse and a busy little spider"]
        ]
    },
    partFirst: true,
    trickNaughty: [
        [/stuck out one big, lumpy foot/g, "jumped right in the way"],
        [/I'll hop out of the way/g, "I'll move out of the way"],
        [/He shut his eyes tight/g, "{NHe} shut {nhis} eyes tight"],
        [/by the time he got to a hundred/g, "by the time {nhe} got to a hundred"],
        [
            /He counted the stones, he counted the clouds, and he even counted his own toes/g,
            "{NHe} counted the stones, {nhe} counted the clouds, and {nhe} even counted {nhis} own toes"
        ],
        [/"Clever, very clever," he said/g, "\"Clever, very clever,\" {nhe} said"],
        [/"You can come past any time you like," he chuckled/g, "\"You can come past any time you like,\" {nhe} chuckled"],
        [/He counted the fence posts all the way home once/g, "{NHe} counted the fence posts all the way home once"],
        [/and missed his tea entirely/g, "and missed {nhis} tea entirely"],
        [/starts counting, he has to/g, "starts counting, {nhe} has to"],
        [/an enormous toad called Bertram, as big as an armchair and twice as lumpy/g, "{naughtyFull}"],
        [/biggest, best and cleverest toad(?= \{inPlace\})/g, "biggest, best and cleverest one"],   // Cluster D: the boast takes {inPlace} now (on the beach, by the river), so the swap matches the token, not the word in
        [/kept admiring himself in/g, "kept admiring {nhim}self in"],
        [/puffing out his chest/g, "puffing out {nhis} chest"],
        [/one big, lumpy foot/g, "one big foot"],
        [
            /and he puffed, and puffed, and PUFFED, until he was/g,
            "and {nhe} puffed, and puffed, and PUFFED, until {nhe} was"
        ],
        [/and he floated gently/g, "and {nhe} floated gently"],
        [
            /drifted down again, he saw how clever they had been, and he laughed so much that he forgot/g,
            "drifted down again, {nhe} saw how clever they had been, and {nhe} laughed so much that {nhe} forgot"
        ],
        [/Bertram opened his eyes/g, "Bertram opened {nhis} eyes"],
        [/a toad who loves to show off/g, "someone who loves to show off"],
        [/, he croaked/g, ", {nhe} {nsaid}"],
        [/croaked Bertram/g, "{nsaid} Bertram"],
        [/croaked/g, "{nsaid}"],
        [/Croak, croak/g, "Ho, ho"],
        [/Bertram/g, "{naughty}"],
        [/(?<!\{)\bHe\b(?!\})/g, "{NHe}"],
        [/(?<!\{)\bhe\b(?!\})/g, "{nhe}"],
        [/(?<!\{)\bhis\b(?!\})/g, "{nhis}"],
        [/(?<!\{)\bhimself\b/g, "{nhim}self"],
        [/(?<!\{)\bhim\b(?!\})/g, "{nhim}"]
    ],
    strengths: {
        kind: {
            label: "Kind",
            emoji: "💗",
            intro: "Kindness always came first for {Name}. {He} always noticed when somebody needed a little help.",
            moment: [
                "Just then, {Name} noticed a little creature sitting all alone, looking sad. Even though they were busy, {Name} stopped, and went over to it. \"Would you like to come with us?\" {he} asked. \"I'm waiting here,\" said the little creature, smiling, \"but I don't feel lonely any more.\" And its whole face lit up.",
                "Halfway through, {Name} told {pal} a very silly joke, and {pal} giggled. Being kind, {Name} knew, makes everything a little bit easier."
            ],
            end: "{Name} felt warm and glowy inside, like a little lantern, because kindness always feels like that."
        },
        honest: {
            label: "Honest",
            emoji: "💎",
            intro: "{Name} always told the truth, even when it was hard.",
            moment: [
                "\"Did you take the last treat?\" asked {pal}. {Name} could have said no. But {he} said, \"Yes, it was me. I'm sorry.\" And because {Name} always told the truth, {pal} trusted {him} completely."
            ],
            end: "{Name} smiled with {aClearHeart}, because telling the truth always feels good."
        },
        goodfriend: {
            label: "A good friend",
            emoji: "🤝",
            intro: "{Name} was always the very best of friends: always there, and always ready to listen.",
            moment: [
                "When {pal} tripped and bumped {palHis} knee, {Name} was there in a flash. {Name} stayed close until {pal} felt better. That's what good friends do.",
                "{pal} was watching from the side, all alone, feeling left out. {Name} noticed straight away. \"Come and join in,\" {he} said, and made room. And from that moment on, nobody was left out at all.",
                "{pal} had something to say. But {palHis} voice was small. The moment was busy and noisy. The words kept getting lost. {Name} noticed, and sat down beside {palHim}. \"I'm listening,\" {he} said. {pal} told {him} what was on {palHis} mind, all of it, bit by bit. And {pal} felt much better, for being heard."
            ],
            end: "Being a good friend, {Name} thought, is the best thing of all."
        },
        patient: {
            label: "Patient",
            emoji: "🐢",
            intro: "{Name} was wonderfully patient. {He} could wait, and wait, without a single grumble.",
            moment: [
                "{pal} was finding the long walk very hard, and getting slower and slower. But {Name} waited patiently, right beside {palHim}. \"There's no hurry,\" {he} said. \"We'll do it together.\"",
                "{pal} was trying to do something very fiddly, and getting crosser and crosser. {Name} sat down beside {palHim} and said, \"Let's do it slowly, one little bit at a time.\" And because {Name} was so patient, they got it in the end."
            ],
            end: "{Name} had learned that slow and steady is often the very best way."
        },
        generous: {
            label: "Generous",
            emoji: "🎁",
            intro: "{Name} loved giving things, just to see people smile.",
            moment: [
                "{pal} looked hungry. Without even stopping to think, {Name} shared {his} very last biscuit, and gave {pal} the bigger half. And {palPoss} smile was the biggest smile of the day.",
                "{pal} had nothing to play with. So {Name} gave {palHim} one of {his} own favourite things to play with: a smooth, shiny pebble. \"You have it first,\" said {Name}. And {palPoss} smile was the biggest smile of the day."
            ],
            end: "{Name} had found that when you give things away, they come back to you as smiles."
        },
        forgiving: {
            label: "Forgiving",
            emoji: "🕊️",
            intro: "When somebody said sorry, {Name} always gave them another chance.",
            moment: [
                "{pal} accidentally trod on {Name}'s toes. \"I'm so sorry!\" said {pal}. {Name} smiled. \"That's all right,\" {he} said. \"Everyone makes mistakes.\"",
                "{pal} had grabbed the last biscuit without asking, and then looked very sorry about it. {Name} didn't stay cross. \"You should have asked,\" said {Name}, \"but I forgive you.\" And forgiving felt wonderful."
            ],
            end: "{Name} had found that forgiving makes your heart feel light as a feather."
        },
        peacemaker: {
            label: "A peacemaker",
            emoji: "☮️",
            intro: "{Name} loved making peace. Whenever anyone argued, {Name} could always find a way to make things right.",
            moment: [
                "{pal} and a little creature began to squabble over something shiny. \"Mine!\" \"No, mine!\" {Name} stepped in, as calm as anything. \"How about you take turns holding it?\" {he} said. The squabbling stopped, and both of them smiled.",
                "{pal} and a little creature began to squabble over what to do next. Voices got crosser and crosser. {Name} stepped in, as calm as anything. \"Let's all take a big breath,\" {he} said, \"and then listen to each other.\" And it worked."
            ],
            end: "Wherever {Name} went, {he} left things a little bit calmer and kinder than before."
        },
        thankful: {
            label: "Thankful",
            emoji: "🙏",
            intro: "{Name} always remembered to say thank you, and meant it every time.",
            moment: [
                "Every time somebody helped, {Name} said a great big thank you. \"Nobody ever says thank you to me,\" said {thanker}, surprised. \"Well, I do,\" said {Name}. \"Thank you for being here.\"",
                "{Name} stopped to say thank you to everyone who had helped, even the littlest one. And every thank-you made somebody smile, and every smile made the evening a little bit brighter."
            ],
            end: "\"Thank you for a lovely adventure,\" whispered {Name}, to nobody in particular, and to everybody."
        },
        countonme: {
            label: "Someone you can count on",
            emoji: "🤞",
            intro: "You could always count on {Name}. If {Name} made a promise, it was kept.",
            moment: [
                "\"Will you look after my lucky button for me, just for a moment?\" asked {pal}. \"I promise,\" said {Name}. And {he} held it carefully the whole time, and gave it back safe and sound. Everyone knew they could count on {Name}.",
                "{Name} kept on helping. {He} helped even when it got tricky. \"I'll keep going,\" said {Name}. \"You can count on me.\""
            ],
            end: "Being someone others can count on, {Name} thought, is one of the best things in the world."
        }
    },
    feelings: {
        setback: [
            "\"It's taking ages,\" said {Name}, in a small voice. \"I feel disappointed.\" {R} snuggled up close. \"It's all right to feel disappointed,\" {Rhe} said. \"Feelings come, and then they go, like clouds.\"",
            "\"Hmmph!\" said {Name}. \"I feel frustrated. When things are tricky, I go all fizzy inside.\" {R} was upset and worried too. {Rhe} sighed. \"Let's take three big breaths,\" {Rhe} said. \"It might help us think.\" So they did, and the fizzy feeling began to settle.",   // V4.45: the friend shares the feeling, and the breaths have their purpose (Laurence's reader redesign)
            "\"What if we can't do it?\" whispered {Name}. \"I feel a bit worried.\" {R} smiled. \"Thank you for telling me,\" {Rhe} said. \"Saying how you feel makes it smaller, doesn't it?\""
        ],
        setbackAlone: [
            "\"It's taking ages,\" said {Name}, in a small voice. \"I feel disappointed.\" Then {he} took a big breath. \"It's all right to feel disappointed,\" {he} said. \"Feelings come, and then they go, like clouds.\"",
            "\"Hmmph!\" said {Name}. \"I feel frustrated.\" So {he} took three big breaths, in and out, in and out, in and out. And the fizzy feeling began to settle."   // V4.47: split for the 18-word rule of thumb
        ],
        end: [
            "\"How do you feel now?\" asked {R}. \"Proud,\" said {Name}, \"and happy, and a tiny bit tired.\" \"Me too,\" said {R}.",
            "\"Do you know what I'm feeling?\" said {Name}. \"Proud. And happy. And just a little bit sleepy.\" {R} laughed. \"That's the very best mixture of feelings,\" {Rhe} said."
        ],
        endAlone: ["{Name} felt proud, and happy, and just a tiny bit tired. What a lot of feelings for one adventure!"],
        setbackPet: [
            "\"It's taking ages,\" said {Name}, in a small voice. \"I feel disappointed.\" {R} snuggled up close, warm and soft, and that helped a lot. Feelings come, and then they go, like clouds."
        ]
    },
    friendHelp: {
        giant: "{friend} lifted everyone up, as high as {fhis} great big arms could reach. \"Wheee!\" everyone giggled, and from up there, the whole adventure looked brand new.",
        big: "{friend} pushed the heavy things aside with {fhis} shoulder. {FHe} stood steady, ready to carry anything back across {fhis} back.",   // V4.151: class 8 - a friend whose skill is kept out (the unicorn's ride in treasure/duckling/trick/den) still does real work, fitted to her body
        magic: "{friend} fluttered ahead, sprinkling pixie dust. The sparkles twinkled over everything, and nothing could hide in the dark.",
        owl: "{friend} flew up high and looked all round with {fhis} big round eyes. Then {fhe} hooted softly, twit-twoo, and fluttered back down.",
        puppy: "{friend} put {fhis} nose down and sniffed. Sniff, sniff, sniff. {FHe} wagged {fhis} tail hard whenever the smell was right.",
        kitten: "{friend} squeezed through the smallest gap to look. Pat, pat, pat went {fhis} little paws. Then {fhe} purred, very pleased.",
        teddy: "{friend} sat very still and looked all around, up and down and everywhere. {FHis} soft arms were ready for a hug, just in case.",
        small: "{friend} snuffled along low down, nose twitching. Snuffle, snuffle, snuffle. Nothing small could hide from {fhim}."
    },
    friendHelpDuck: {   // V4.151: class 8 - the duckling search is listening work, fitted to each body; nobody finds Mummy but the children following footprints
        big: "{friend} trotted slowly along the water, head low. {FHe} watched the ripples and listened for a peep.",
        magic: "{friend} fluttered ahead over the water, sparkles twinkling. {FHe} listened for a peep all the way.",
        owl: "{friend} flew low over the reeds, big eyes watching the ripples. {FHe} listened for a peep all the way.",
        puppy: "{friend} put {fhis} nose down to the footprints. Sniff, sniff, sniff. Then {fhe} listened, tail wagging slowly.",
        kitten: "{friend} padded softly, ears up, listening for a peep. Pat, pat, pat went {fhis} little paws.",
        teddy: "{friend} sat very still and listened with all {fhis} might. {FHis} soft arms were ready for a cuddle.",
        small: "{friend} snuffled along the mud, nose twitching at the footprints. Then {fhe} listened, very still.",
        giant: "{friend} listened with {fhis} great big ears, very quietly for a giant."
    },
    giantFor: {
        wishes: "{friend} lifted the little star up, as high as {fhis} great big arms could reach. But the sky was still much too far away.",
        star: "Up went the little star, as high as {fhis} great big arms could reach. {friend} had lifted it up. It glowed a little brighter, just from being so high.",
        poorly: "{friend} fetched the softest pillow in the whole place. Carrying it as easily as a teacup, {friend} tucked it gently behind the poorly friend's head.",
        tries: "{friend} knelt down and held out {fhis} great big hand, just in case anybody needed a lift.",
        den: "{friend} carried the very longest pieces for the den. {friend} carried two under each arm. And {friend} held the walls steady, while everybody fixed them.",   // Cluster D: pieces and walls, fitted to every den place and to the building order
        storm: "{friend} stood in front of everyone like a great big wall, so the wind couldn't reach them.",
        door: "The path went through a gap, far too small for a giant. So {friend} lay down flat and peeped through. The gap gave a magic stretch, just big enough.",
        bean: "{friend} stayed right at the bottom. With {fhis} great big hands, {friend} held the beanstalk steady. It would not sway. All the while, the others were up at the top.",
        elves: "{friend} kept so still and quiet, for a giant, that the floorboards didn't creak once.",
        treasure: "{friend} lifted {heavy} to look underneath for the next clue. It was as easy as turning the pages of a book.",
        rainbow: "{friend} lifted everyone up, as high as {fhis} great big arms could reach, just for a moment. \"Wheee!\" everyone giggled. From up there, the rainbow looked more beautiful than ever, but its end was still hiding.",
        duckling: "{friend} lifted the duckling up, very gently, just for a moment. The duckling could call out to its mummy. It could call from way up high. \"Peep, peep!\" called the duckling. Then {friend} set it safely back down again.",
        lullaby: "{friend} hummed the lowest, softest giant hum. The hum was so low that the ground gently trembled. And everyone listened harder for the missing note.",
        trick: "{friend} could have stepped right over. That would have been bossy. So {fhe} waited, to see what clever idea the others would have.",
        oops: "{friend} looked in all the highest places, where nobody else could reach. But the hat wasn't up there.",
        race: "{friend} took one giant step, and was nearly at the finish already! But {fhe} came back to run with everybody, because that was fairer.",
        alien: "{friend} held the little spaceship very steady, with one great big finger. The spaceship did not wobble. All the while, the others worked on mending it.",
        crown: "{friend} looked in all the highest places of all, where nobody else could reach. Those places were on top of everything tall.",
        egg: "{friend} cupped the egg in {fhis} great big hands, as warm as a nest, to keep it cosy."
    },
    traitCap: {
        tiny: 1,
        short: 1,
        medium: 2,
        long: 2
    },
    gifts: {
        garden: ["a daisy chain", "a shiny brown conker"],
        park: ["a daisy chain", "a shiny brown conker"],
        mountain: ["a bunch of mountain flowers", "a sparkly crystal from the mountainside"],
        france: ["a little drawing", "a tiny Eiffel Tower made of gold paper"],
        planet: ["a drawing of the Earth", "a little pebble that glowed softly in the dark"],
        space: ["a drawing of the Earth", "a little pebble that glowed softly in the dark"],
        moon: ["a drawing of the Earth", "a tiny jar of sparkly moon-dust"],
        pudding: ["a sugar flower that would never melt", "a tiny gingerbread heart"],   // V4.123: no daisy chain in Pudding Land (Laurence, 2026-12-12) - the gift grows where it is found
        zoo: ["a bunch of crunchy carrots", "a bright feather from the parrot house"],
        northpole: ["a woolly bobble hat", "a snowflake that would never melt"],
        witchland: ["a posy of moonflowers", "a little bottle of sparkles"],
        farm: ["a posy of wild flowers", "a tiny horseshoe, for luck"],
        sea: ["a string of tiny shells", "a pearl as pale as the moon"],
        giantland: ["a daisy chain", "a button as big as a dinner plate"],
        beach: ["a sandcastle flag", "a shell that whispered like the sea"],
        jungle: ["a garland of jungle flowers", "a bright parrot feather"],
        usa: ["a little drawing", "a little yellow taxi, no bigger than a thumb"],
        fairyland: ["a daisy chain", "an acorn cup full of fairy dust"],
        river: ["a posy of riverbank flowers", "a little paper boat"],
        desert: ["a cool drink of water", "a sparkly pink crystal from the sand"],
        japan: ["a little drawing", "a paper crane"],
        toyshop: ["a shiny new button", "a little wooden spinning top"],
        museum: ["a postcard of the great blue whale", "a little toy rocket from the museum shop"],   // V3.23: Claude's draft, checked by Muse
        forest: ["a necklace of acorns", "a feather as soft as a whisper"],
        palace: ["a little drawing", "a tiny golden crown"],
        castle: ["a little drawing", "a tiny shield"],
        kenya: ["a garland of bright flowers", "a string of colourful beads"],
        dino: ["a bunch of tasty ferns", "a tiny fossil shell"],
        australia: ["a garland of wattle flowers", "a gum leaf that sparkled like the harbour"],
        default: ["a posy of wild flowers", "a feather as soft as a whisper"]
    },
    keepOut: [
        {
            re: /dived into \{water\}/,
            problems: ["bean"]
        },
        {
            re: /old sign, covered in curly writing/,
            places: ["sea", "moon", "space", "planet", "desert", "dino"]
        },
        {
            re: /old book with a golden cover/,
            places: ["sea", "moon", "space", "desert"]
        },
        {
            re: /ran on ahead to have a look/,
            problems: ["den", "race", "birthday", "poorly", "tries", "trick", "elves"]
        },
        {
            re: /asked a little mouse for help/,
            problems: ["den", "race", "birthday", "poorly", "tries", "trick", "elves"],
            places: ["sea", "moon", "space", "planet"]
        },
        {
            re: /\{water\}|I'll look underwater/,
            problems: ["bean"],   // V3.43: up on the cloud there is nothing to dive into (Muse)
            places: ["moon", "space", "planet", "desert", "northpole"]
        },
        {
            re: /"Climb on my back,"/,
            problems: ["den", "race", "birthday", "poorly", "tries", "trick", "elves", "duckling", "treasure"]   // cluster B: treasure too - a ride between the singing and the glowing dots would break the causality (the beach flight keeps its own rideFlight)   // V4.18: duckling too - the ride trots off faster than walking and strands the tired duckling (and the helper) who were following on foot (Phase 3, random round 2)
        },
        {
            re: /Pixies know every tiny shortcut/,
            problems: ["trick"]
        },
        {
            re: /began to feel tired, \{papa\} scooped/,
            problems: ["race"]
        },
        {
            re: /One more try\." Everybody sighed/,
            problems: ["tries"]
        },
        {
            re: /"HELLOOO!" And everyone nearby came running/,
            problems: ["poorly", "elves"]
        },
        {
            re: /We've each been trying on our own/,
            problems: ["race"]
        },
        {
            re: /\bdig|\bdug\b|spade/i,
            places: ["castle", "palace", "toyshop", "museum"]
        },
        {
            re: /royal kitchen/,
            places: ["toyshop", "museum", "sea", "moon", "space", "planet"]
        },
        {
            re: /Treasure is always tucked away somewhere cosy|They looked behind everything, and underneath everything, and in every cosy corner/,
            places: [
                "garden",
                "park",
                "forest",
                "river",
                "beach",
                "farm",
                "zoo",
                "mountain",
                "desert",
                "jungle",
                "sea",
                "northpole",
                "france",
                "australia",
                "kenya",
                "japan",
                "usa",
                "moon",
                "space",
                "planet",
                "faraway",
                "dino",
                "fairyland",
                "giantland",
                "witchland",
                "pudding"
            ]
        },
        {
            re: /everyone could see the way|lit the way|light the way|showed everyone the way/i,
            problems: ["door"]
        },
        {
            re: /while everyone else finished what they were doing underneath/,
            problems: [
                "teddy",
                "door",
                "wishes",
                "elves",
                "treasure",
                "birthday",
                "rainbow",
                "duckling",
                "lullaby",
                "trick",
                "tries",
                "star",
                "race",
                "poorly",
                "crown",
                "egg",
                "christmas",
                "easter"
            ]
        },
        {
            re: /whispered to a little bird, "It's \{friend\}'s birthday/,
            places: ["sea", "moon", "space"]
        },
        {
            re: /We've each been trying on our own/,
            problems: ["tries"]
        },
        {
            re: /looking into every corner and under everything, missing nothing at all/,
            problems: ["door", "bean", "wishes", "birthday", "trick", "tries", "den", "race", "poorly"]
        }
    ],
    indoorPlaces: ["castle", "palace", "toyshop", "museum"],
    skyProblems: ["star", "wishes"]
};
KIT_LITTLE.problems.rainbow.at.planet = KIT_LITTLE.problems.rainbow.at.space;   // the same wording, shared
