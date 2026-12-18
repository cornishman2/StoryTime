#!/usr/bin/env python3
"""Mill loader (V4.231, split kit V4.240): checked story file -> kit entries, no hand copying.

A checked story file has one header per cast shape ("key — key"), a title
line, then numbered paragraphs with real names (Frankie, Flora, Gina, Papa).
This loader tokenises names, pronouns (by owner), the twins opening, the
Gina/Papa introductions and the bedtime whisper, applies any set-specific
replacements from a JSON config (Gina-gated counting wants/payoffs and the
like, plus the guide names whose pronouns must stay literal), and writes the
paragraph arrays into the tools/src/kit/kit-N.js chunk holding each key,
under its parasNNN array.

Usage:
  mill_loader.py --originals FILE [FILE...] --config CONFIG.json \
      --kit tools/src/kit --paras-key paras230 [--dry-run]

Config JSON: {"replacements": [[old, new], ...],
              "guide_female": "Mrs Crumble|Mummy Duck",
              "guide_male": "Mr Topsy|Ranger Ross",
              "key_prefixes": ["ducklingfaraway", ...]}
The word-for-word guard (state_check / gen script) then proves the engine
regenerates the checked text exactly; pronoun tokenising by owner is the
fragile part, so that guard is not optional.
"""
import argparse, json, pathlib, re, sys

GINA = ('Gina wore a black dress. She was pretty and slim, with curly brown hair. '
        'Gina was very clever, especially at counting. Some people suspected that '
        'Gina might be a witch. Nobody had ever proved it.')
PAPA = ('Papa wore his long dark coat. Some people suspected that Papa might be '
        'a wizard. Nobody had ever proved it.')
TWINS = ('Frankie and Flora were identical twins, and both girls were eight. '
         'Frankie wore a red jumper, and Flora wore a blue jumper.')
PRON = {'A': ('Ahe', 'Ahim', 'Ahis', 'AHe', 'AHis'),
        'B': ('Bhe', 'Bhim', 'Bhis', 'BHe', 'BHis'),
        'M': ('Mhe', 'Mhim', 'Mhis', 'MHe', 'MHis'),
        'P': ('Phe', 'Phim', 'Phis', 'PHe', 'PHis')}
SHAPES = ['2c2a', '2c1a', '1c2a', '2c', '1c1a', '2a', '1c', '1a']


def parse_originals(text):
    stories = {}
    for part in re.split(r'\n(?=\w+ — )', text):
        lines = part.splitlines()
        if not lines or ' — ' not in lines[0]:
            continue
        key = lines[0].split(' — ')[0].strip()
        paras = re.findall(r'^\d+\. (.*)$', part, re.M)
        if paras:
            stories[key] = paras
    return stories


def teddy_tokenise(p):
    """V4.232: Lost Teddy in seven places - openings, introductions, staying,
    whispers and Gina-gated counting fitted to the cast by tokens in
    buildMill189. The checked original (Frankie, Flora, Gina, Papa) is the
    standard and regenerates word for word; a changed cast keeps the roles."""

    # exact variants first, so endings/attribution regenerate word for word
    p = p.replace('Papa wore his long dark coat and a flat brown hat. Some people suspected that Papa might be a wizard. Papa would not say yes, and Papa would not say no.', '{TeddyPintroForestYesNo232}')
    p = p.replace('Gina wore a black dress. She was pretty and slim, with curly brown hair. Gina was very clever, especially at counting. Some people suspected that Gina might be a witch. Gina would not say either.', '{TeddyMintroForestEither232}')
    p = p.replace('Gina wore a black dress. She was pretty and slim, with curly brown hair. Gina was very clever, especially at counting. Some people suspected that Gina might be a witch. Gina only smiled, and never said yes or no.', '{TeddyMintroForestAlone232}')
    p = p.replace("On Saturday morning, Papa's friend Gina came for the day and joined them for breakfast.", '{TeddyFriendJoined232}')
    p = p.replace('On Saturday morning, his friend Gina came early, in time for breakfast.', '{TeddyFriendEarlyBreakfast232}')
    p = p.replace('On Saturday morning, his friend Gina came early, for the day.', '{TeddyFriendEarlyDay232}')
    p = p.replace('On Saturday morning his friend Gina came for the day.', '{TeddyFriendNoComma232}')
    p = p.replace('That Saturday morning, his friend Gina came for the day.', '{TeddyFriendThat232}')
    p = re.sub(r'Papa had a dark coat and a flat brown hat\. Some people thought Papa might be a wizard\. Papa would not say\.', '{TeddyPintroHad232}', p)
    p = re.sub(r'Papa wore a dark coat with deep pockets and a flat brown hat\. Some people whispered that Papa might be a wizard\. Papa would not say\.', '{TeddyPintroDeepWhispered232}', p)
    p = re.sub(r'Papa wore a dark coat and a flat brown hat\. Some people whispered that Papa might be a wizard\. Papa would not say\.', '{TeddyPintroWhispered232}', p)
    p = re.sub(r'Gina wore a black dress with a pocket\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs, buttons, and the rings on her fingers\. Some people whispered that Gina might be a witch\. Gina would not say either\.', '{TeddyMintroPocketCountWhispered232}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. Some people whispered that Gina might be a witch\. Gina would not say either\.', '{TeddyMintroWhispered232}', p)
    p = re.sub(r'Gina wore a black dress with a pocket\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. Some people thought Gina might be a witch\. Gina would not say\.', '{TeddyMintroPocketNoEither232}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. Some people thought Gina might be a witch\. Gina would not say\.', '{TeddyMintroNoEither232}', p)
    p = p.replace('her dress pocket', '{TeddyHerDressPocket232}')
    p = p.replace("Gina's dress pocket", '{TeddyGinaDressPocket232}')
    p = re.sub(r'Gina let go of Frankie\'s hand and counted the footprints as she walked\. "Forty-two," said Gina\.', '{TeddyCount42LetGoA232}', p)
    p = re.sub(r'Gina let go of Papa\'s hand and counted the footprints as she walked\. "Forty-two," said Gina\.', '{TeddyCount42LetGoP232}', p)
    p = re.sub(r'Gina counted the footprints as she walked\. "Forty-two," said Gina\.', '{TeddyCount42SaidGina232}', p)
    p = re.sub(r'Gina counted them as she walked\. "Forty-two," Gina said\.', '{TeddyCount42ThemGinaSaid232}', p)
    p = p.replace("That weekend she was staying at Gina's house. Gina was looking after her.", '{TeddyStayM1aLook232}')

    p = p.replace('Gina wore a black dress. Gina was pretty and slim, with curly brown hair. Gina was very clever, especially when counting. Some people thought Gina might be a witch. Gina only smiled, and never said yes or no.', '{TeddyMintroNamesAlone232}')
    p = re.sub(r'Gina wore a black dress with a pocket\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs, buttons, and the rings on her fingers\. Some people thought Gina might be a witch\. Gina would not say either\.', '{TeddyMintroPocketCountEither232}', p)
    p = p.replace('"I want to count the stepping stones, and I want to see a squirrel," said Gina.', '"{TeddyWantStonesSquirrel232}" said Gina.')
    p = p.replace('"I want to count the stepping stones," said Gina.', '"{TeddyWantStones232}" said Gina.')
    p = p.replace('"I want to count the stepping stones over the stream," said Gina.', '"{TeddyWantStonesStream232}" said Gina.')
    p = re.sub(r'Gina counted the footprints as she walked\. Gina said, "Forty-two\. Small feet, in a hurry\."', '{TeddyCount42Palace232}', p)
    p = re.sub(r'Gina counted the steps as they climbed\.', '{TeddyCountSteps232}', p)
    p = re.sub(r'Gina counted the steps as she climbed\.', '{TeddyCountStepsShe232}', p)
    p = re.sub(r'Gina let go of the hand she was holding, to count them as she walked\. "Forty-two," she said\.', '{TeddyCount42LetGoHand232}', p)
    p = re.sub(r'Gina let go of the hand she was holding\. Gina counted the footprints as she walked\. She counted forty-two footprints\. Gina said, "Small feet, in a hurry\."', '{TeddyCount42Pudding232}', p)
    # twins opening (pocket / apart variants keep their own token)
    p = re.sub(r'Once upon a time there were two girls called Frankie and Flora\. They were eight years old, and they looked exactly alike\. Frankie wore a red jumper with a pocket\. Flora wore a blue jumper, so people could tell them apart\.',
               '{TeddyTwinsPocket232}', p)
    p = re.sub(r'Once upon a time there were two girls called Frankie and Flora\. They were eight years old, and they looked exactly alike\. Frankie wore a red jumper, and Flora wore a blue jumper\. People could tell Frankie and Flora apart by their jumpers\.',
               '{TeddyTwinsApart232}', p)
    p = re.sub(r'Once upon a time there were two girls called Frankie and Flora\. They were eight years old, and they looked exactly alike\. Frankie wore a red jumper, and Flora wore a blue jumper, so people could tell them apart\.',
               '{TeddyTwins232}', p)
    p = re.sub(r'Once upon a time there were two girls called Frankie and Flora\. They were eight years old, and they looked exactly alike\. Frankie wore a red jumper, and Flora wore a blue jumper\.',
               '{TeddyTwinsPlain232}', p)
    p = p.replace('Frankie and Flora were identical twins, and both girls were eight. Frankie wore a red jumper, and Flora wore a blue jumper.',
                  '{TeddyTwinsForest232}')
    p = p.replace('The twins were staying at Papa\'s house for the weekend. Papa was looking after them.', '{TeddyStayP2Forest232}')
    p = p.replace('Once upon a time there was a girl called Frankie. She was eight years old.',
                  'Once upon a time there was a {kidWordA} called Frankie. She was eight years old.')
    p = p.replace('Once upon a time there was a grown-up called Papa. He lived', 'Once upon a time there was a grown-up called Papa. {PHe} lived')
    p = p.replace('Once upon a time there was a grown-up called Gina. She lived', 'Once upon a time there was a grown-up called Gina. {MHe} lived')
    # staying / looking after (place clause after the house is kept)
    p = p.replace('That weekend they were staying at Papa\'s house', '{TeddyStayP2a232}')
    p = p.replace('That weekend they were staying at Gina\'s house', '{TeddyStayM2a232}')
    p = p.replace('That weekend, Frankie and Flora were staying at Papa\'s house', '{TeddyStayP2b232}')
    p = p.replace('That weekend, Frankie and Flora were staying at Gina\'s house', '{TeddyStayM2b232}')
    p = p.replace('That weekend she was staying at Papa\'s house', '{TeddyStayP1a232}')
    p = p.replace('Papa was looking after them.', '{TeddyLookP2_232}')
    p = p.replace('Gina was looking after them.', '{TeddyLookM2_232}')
    p = p.replace('Papa was looking after Frankie and Flora.', '{TeddyLookP2names232}')
    p = p.replace('Gina was looking after Frankie and Flora.', '{TeddyLookM2names232}')
    p = p.replace('Papa was looking after her.', '{TeddyLookP1_232}')
    p = p.replace('That week, Gina was staying at the house. Gina was looking after Frankie.', '{TeddyStayM1_232}')
    p = p.replace('That weekend, his friend Gina had come to stay.', '{TeddyFriendStay232}')
    p = p.replace('That weekend, his friend Gina came for the day.', '{TeddyFriendDay232}')
    p = re.sub(r'On Saturday morning, his friend Gina came (?:early, )?(?:for the day, )?in time for breakfast\.', '{TeddyFriendBreakfast232}', p)
    p = p.replace('On Saturday morning, his friend Gina came for the day.', '{TeddyFriendDay232}')
    p = p.replace('That Saturday morning, his friend Gina came for the day.', '{TeddyFriendDay232}')
    p = p.replace('On Saturday morning his friend Gina came for the day.', '{TeddyFriendDay232}')
    p = p.replace('On Saturday morning, Papa\'s friend Gina came for the day and joined them for breakfast.', '{TeddyFriendBreakfast232}')
    # Papa introduction variants
    p = re.sub(r'Papa (?:had|wore) a dark coat with deep pockets and a flat brown hat\. Some people (?:thought|whispered that) Papa might be a wizard\. Papa would not say\.',
               '{TeddyPintroDeep232}', p)
    p = re.sub(r'Papa (?:had|wore) a dark coat and a flat brown hat\. Some people (?:thought|whispered that) Papa might be a wizard\. Papa would not say\.',
               '{TeddyPintro232}', p)
    p = p.replace('Papa wore his long dark coat and a flat brown hat. Some people suspected that Papa might be a wizard. Nobody had ever proved it.',
                  '{TeddyPintroForest232}')
    # Gina introduction variants (pocket / counted stairs / forest form)
    p = re.sub(r'Gina wore a black dress with a pocket\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs, buttons, and the rings on her fingers\. Some people (?:thought|whispered that) Gina might be a witch\. Gina (?:would not say either|only smiled, and counted something else)\.',
               '{TeddyMintroPocketCount232}', p)
    p = re.sub(r'Gina wore a black dress with a pocket\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. Some people (?:thought|whispered that) Gina might be a witch\. Gina would not say(?: either)?\.',
               '{TeddyMintroPocket232}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs, buttons, and the rings on her fingers\. Some people (?:thought|whispered that) Gina might be a witch\. Gina (?:would not say either|only smiled, and counted something else)\.',
               '{TeddyMintroCount232}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. Some people (?:thought|whispered that) Gina might be a witch\. Gina would not say(?: either)?\.',
               '{TeddyMintro232}', p)
    p = p.replace('She wore a black dress. She was pretty and slim, with curly brown hair. She was very clever, especially when counting. Some people thought Gina might be a witch. She only smiled, and never said yes or no.',
                  '{TeddyMintroAlone232}')
    p = p.replace('Gina wore a black dress, and her curly brown hair bounced when she walked. Gina was pretty and slim, and very clever at counting. She counted stairs, buttons, and the rings on her fingers. Some people suspected that Gina might be a witch. Gina only smiled, and counted something else.',
                  '{TeddyMintroForest232}')
    p = p.replace('Gina wore a black dress. Gina was pretty and slim, with curly brown hair. Gina was very clever, especially when counting. Some people thought Gina might be a witch. Gina would not say either.',
                  '{TeddyMintroNames232}')
    # Gina counting stock elsewhere
    p = p.replace('Gina counted stairs, buttons, and the rings on her fingers. Gina counted the cups in the sink every night. Then Gina counted the cups again, just to be certain.',
                  '{TeddyCountCups232}')
    p = p.replace('Gina wanted to count the palace windows.', '{TeddyWantWindows232}')
    p = p.replace('Beside the fountain, Gina counted every window in the long palace front. Gina said, "Two hundred and twelve." Gina had counted the palace windows at last.',
                  '{TeddyPayWindows232}')
    p = p.replace('Gina wanted to count the squares on the Waffle Bridge.', '{TeddyWantSquares232}')
    p = p.replace('"Counting squares can wait. Mr Buttons first."', '"{TeddySquaresWait232}"')
    p = p.replace('"I want to count the stepping stones," said Gina.', '"{TeddyWantStones232}" said Gina.')
    p = re.sub(r'Gina counted every stone aloud as she crossed\. "One, two, three, four, five, six, seven, eight, nine," said Gina\. "Nine stepping stones, counted properly\."',
               '{TeddyPayStones232}', p)
    # footprint counting: Gina counts, anybody else looks carefully
    p = re.sub(r'Gina (?:let go of (?:Frankie|Papa)\'s hand and )?counted the footprints as (?:she|they) walked\. "Forty-two(?: so far)?," (?:she said|said Gina|Gina said)\.',
               '{TeddyCount42_232}', p)
    p = re.sub(r'Gina counted them as she walked\. "Forty-two," (?:she said|said Gina|Gina said)\.', '{TeddyCount42them232}', p)
    p = re.sub(r'Gina counted the footprints as far as Rainbow Bridge\. "Forty-two so far," said Gina\.', '{TeddyCount42Bridge232}', p)
    p = re.sub(r'Gina counted the steps as (?:she|they) climbed\. "Forty-two," (?:she said|said Gina|Gina said)\.', '{TeddyCount42Steps232}', p)
    p = p.replace('She counted forty-two footprints.', '{TeddyCount42She232}')
    p = re.sub(r'Gina said, "Forty-two\. Small feet, in a hurry\."', '{TeddyCount42Small232}', p)
    p = p.replace('Gina counted the bends in the lane on the map.', '{TeddyCountBends232}')
    p = p.replace('her dress pocket', '{TeddyDressPocket232}')
    p = p.replace("Gina's dress pocket", '{TeddyDressPocket232}')
    # bedtime whisper fitted to the speaker's kind
    p = p.replace('"Perhaps it came from a witch,"', '"{Mwhisper}"')
    p = p.replace('"Perhaps it came from a wizard,"', '"{Pwhisper}"')
    p = p.replace('"Perhaps it came from a witch."', '"{MwhisperFull232}"')
    p = p.replace('"Perhaps it came from a wizard."', '"{PwhisperFull232}"')
    p = p.replace('"Or perhaps from a wizard,"', '"{PwhisperOr232}"')

    # remaining opening / introduction variants, same classes
    p = re.sub(r'Once upon a time there were two girls called Frankie and Flora\. They were eight years old, and they looked exactly alike\.',
               '{TeddyTwinsNoJumper232}', p)
    p = p.replace('Frankie and Flora were eight years old, and they looked exactly alike. Flora wore a blue jumper, and Frankie wore a red jumper.',
                  '{TeddyTwinsForest2_232}')
    p = p.replace('Frankie was eight, and she wore a red jumper.', '{TeddyOneForest232}')
    p = p.replace('Frankie was eight years old, and she wore a red jumper.', '{TeddyOneForestYears232}')
    p = re.sub(r'Once upon a time there was a girl called Frankie\. She was eight years old, and she wore a red jumper with a pocket\.',
               '{TeddyOnePocket232}', p)
    p = p.replace('The twins were staying at Gina\'s house for the weekend. Gina was looking after them.', '{TeddyStayM2Forest232}')
    p = p.replace('Frankie was staying at Papa\'s house for the weekend. Papa was looking after her.', '{TeddyStayP1Forest232}')
    p = p.replace('Frankie was staying at Gina\'s house for the weekend. Gina was looking after her.', '{TeddyStayM1Forest232}')
    p = re.sub(r'That weekend (?:she|Frankie) was staying at Gina\'s house\.', '{TeddyStayM1a232}', p)
    p = p.replace('Gina was looking after her.', '{TeddyLookM1_232}')
    p = re.sub(r'That week, Frankie\'s grown-ups were away\. Gina was staying at the house\. Gina was looking after Frankie\.',
               '{TeddyStayM1Away232}', p)
    p = p.replace('Gina had come to stay for the weekend too.', '{TeddyFriendWeekend232}')
    p = re.sub(r'Papa wore his long dark coat and a flat brown hat\. Some people suspected that Papa might be a wizard\. (?:Nobody had ever proved it|Papa would not say yes, and Papa would not say no)\.',
               '{TeddyPintroForest232}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. Gina was very clever, especially at counting\. Some people suspected that Gina might be a witch\. (?:Nobody had ever proved that either|Gina would not say either|Gina only smiled, and never said yes or no)\.',
               '{TeddyMintroForestPlain232}', p)

    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. Some people thought Gina might be a witch\. Gina only smiled, and never said yes or no\.',
               '{TeddyMintroAloneNames232}', p)
    p = p.replace('The twins were staying at Gina\'s house for the weekend.', '{TeddyStayM2ForestOnly232}')
    p = re.sub(r'That week she was staying at Gina\'s house\. Gina was looking after Frankie\.', '{TeddyStayM1Week232}', p)
    p = p.replace("Gina's black dress", "{M}'s {Mdress}")
    p = p.replace("Gina's dress", "{M}'s {TeddyDressPlain232}")
    p = p.replace('both girls', '{bothKids}')
    p = p.replace('since she was a little girl', 'since she was a little {kidWordM}')
    p = p.replace('since Gina was a little girl', 'since Gina was a little {kidWordM}')
    return p


def treasure_tokenise(p):
    """V4.234: Treasure Hunt batch 1 - openings, introductions and Gina-gated
    incidental counting fitted to the cast by tokens in buildMill189."""
    # twins openings, every variant in the batch
    p = re.sub(r'Once upon a time there were two girls called Frankie and Flora\. They were eight years old, and they looked exactly alike\. Frankie wore a red jumper, and Flora wore a blue jumper, so people could tell them apart\. Both jumpers had pockets\.',
               '{TreasureTwinsPockets234}', p)
    p = re.sub(r'Once upon a time there were two girls called Frankie and Flora\. They were eight years old, and they looked exactly alike\. Flora wore a blue jumper, and Frankie wore a red jumper, so people could tell them apart\.',
               '{TreasureTwinsReverse234}', p)
    p = re.sub(r'Once upon a time there were two girls called Frankie and Flora\. They were eight years old, and they looked exactly alike\. They lived with their grown-ups in ([^.]+)\. Frankie wore a red jumper, and Flora wore a blue jumper, so people could tell them apart\.',
               r'{TreasureTwinsHomeStart234} \1. {TreasureTwinsJumper234}', p)
    p = re.sub(r'Once upon a time there were two girls called Frankie and Flora\. They were eight years old, and they looked exactly alike\. Frankie wore a red jumper, and Flora wore a blue jumper, so people could tell them apart\. They lived with their grown-ups in ([^.]+)\.',
               r'{TreasureTwins234} They lived with their grown-ups in \1.', p)
    p = re.sub(r'Once upon a time there were two girls called Frankie and Flora\. They were eight years old, and they looked exactly alike\. Frankie wore a red jumper, and Flora wore a blue jumper, so people could tell them apart\.',
               '{TreasureTwins234}', p)
    p = p.replace('Once upon a time there was a girl called Frankie.', 'Once upon a time there was a {kidWordA} called Frankie.')
    p = p.replace('Frankie wore a red jumper with pockets.', '{A} wore a red jumper with pockets.')
    p = p.replace('she wore a red jumper with pockets.', '{Ahe} wore a red jumper with pockets.')
    p = p.replace('She wore a red jumper with pockets.', '{AHe} wore a red jumper with pockets.')
    p = p.replace('she wore a red jumper.', '{Ahe} wore a red jumper.')
    p = p.replace('She wore a red jumper.', '{AHe} wore a red jumper.')
    # Gina introductions not already covered by teddy_tokenise
    p = re.sub(r'Gina wore a black dress with pockets\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs and buttons\. Some people thought Gina might be a witch\. Gina only smiled, and would not say\.',
               '{TreasureMintroPockets234}', p)
    p = re.sub(r'Gina wore a black dress with pockets\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs and buttons\. Some people thought Gina might be a witch\. Gina would not say either\.',
               '{TreasureMintroPocketsEither234}', p)
    p = re.sub(r'She wore a black dress with pockets\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs and buttons\. Some people thought Gina might be a witch\. She only smiled, and never said yes or no\.',
               '{TreasureMintroPocketsAlone234}', p)
    p = re.sub(r'She wore a black dress and was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. Some people thought Gina might be a witch\. She only smiled, and never said yes or no\.',
               '{TreasureMintroAndAlone234}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. Gina was very clever, especially when counting\. Some people thought Gina might be a witch\. She only smiled, and never said yes or no\.',
               '{TreasureMintroNamesAlone234}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs, buttons, and the rings on her fingers\. Some people thought Gina might be a witch\. Gina only smiled\.',
               '{TreasureMintroSmiled234}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs, buttons, and the rings on her fingers\. Some people thought Gina might be a witch\. Gina only smiled, and would not say yes or no\.',
               '{TreasureMintroSmiledNo234}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. Some people whispered that Gina might be a witch\.',
               '{TreasureMintroWhisperedShort234}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. Gina was very clever, especially when counting\. Some people whispered that Gina might be a witch\. Gina would not say either\.',
               '{TreasureMintroNamesWhispered234}', p)
    # V4.235 batches 2-4 Gina introduction variants
    for pat,tok in [
      (r'Gina wore a black dress with a pocket\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs and buttons\. Some people thought Gina might be a witch\. Gina would not say either\.','{TreasureMintroPocketEither235}'),
      (r'Gina wore a black dress with a pocket\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs and buttons\. Some people whispered that Gina might be a witch\. Gina would not say either\.','{TreasureMintroPocketWhispered235}'),
      (r'Gina wore a black dress with pockets\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs and buttons\. Some people whispered that Gina might be a witch\. Gina would not say either\.','{TreasureMintroPocketsWhispered235}'),
      (r'Gina wore a black dress with a pocket\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs and buttons\. Some people thought Gina might be a witch\. Gina only smiled, and counted something else\.','{TreasureMintroPocketCounted235}'),
      (r'Gina wore a black dress with pockets\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs and buttons\. Some people thought Gina might be a witch\. Gina only smiled, and counted something else\.','{TreasureMintroPocketsCounted235}'),
      (r'She wore a black dress with a pocket\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs and buttons\. Some people thought Gina might be a witch\. She only smiled, and never said yes or no\.','{TreasureMintroPocketAlone235}')]:
        p = re.sub(pat, tok, p)
    # Papa introductions not already covered
    p = re.sub(r'Papa had a dark coat with deep pockets and a flat brown hat\. Some people thought Papa might be a wizard\. Papa would not say\.',
               '{TreasurePintroDeep234}', p)
    p = re.sub(r'Papa had a dark coat and a flat brown hat\. Some people thought Papa might be a wizard\. Papa would not say\.',
               '{TreasurePintro234}', p)

    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs, buttons, and the rings on her fingers\. Some people thought Gina might be a witch\. Gina only smiled, and counted something else\.',
               '{TreasureMintroCountedElse234}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs, buttons, and the rings on her fingers\. Some people thought Gina might be a witch\. Gina would not say either\.',
               '{TreasureMintroCountEither234}', p)
    p = re.sub(r'Gina wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. Some people thought Gina might be a witch\. Gina would not say either\.',
               '{TreasureMintroEither234}', p)
    p = re.sub(r'She wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. She counted stairs, buttons, and the rings on her fingers\. Some people thought Gina might be a witch\. She only smiled, and never said yes or no\.',
               '{TreasureMintroCountAlone234}', p)
    p = re.sub(r'She wore a black dress\. She was pretty and slim, with curly brown hair\. She was very clever, especially when counting\. Some people thought Gina might be a witch\. She only smiled, and never said yes or no\.',
               '{TreasureMintroAlone234}', p)
    p = re.sub(r'Papa had a dark coat and a flat brown hat\. Some people whispered that Papa might be a wizard\. Papa would not say\.',
               '{TreasurePintroWhisperedSay234}', p)
    p = re.sub(r'Papa had a dark coat and a flat brown hat\. Some people whispered that Papa might be a wizard\.',
               '{TreasurePintroWhispered234}', p)
    p = p.replace("his friend Gina came early through Papa's gate to spend the day.", '{TreasureFriendEarly234}')
    p = p.replace('his friend Gina came to help for the day.', '{TreasureFriendCameHelp234}')
    p = p.replace('his friend Gina came for the day.', '{TreasureFriendCame234}')
    # friend / staying variants: Mum and Dad are not friends who came for the day
    p = p.replace('his friend Gina had come for the day to help.', '{TreasureFriendHelp234}')
    p = p.replace('his friend Gina had come to stay in the spare bedroom.', '{TreasureFriendSpare234}')
    p = p.replace('his friend Gina had come to stay.', '{TreasureFriendStay234}')
    p = p.replace('a family friend, Gina, was staying at the house.', '{TreasureFamilyFriendStay234}')
    p = p.replace("their family friend Gina's house", "{TreasureFamilyFriendHouse234}")
    p = p.replace('Gina was staying at the house, looking after Frankie.', '{TreasureStayLooking234}')
    p = p.replace('Gina was staying at her house. Gina was looking after Frankie.', '{TreasureStayHerHouse234}')
    # Gina-gated incidental counting: silently, just to be sure
    p = p.replace('Gina counted silently, just to be sure, with the map in one hand.', '{TreasureCountSilentMap234}')
    p = p.replace('Gina counted silently, just to be sure.', '{TreasureCountSilent234}')
    p = p.replace('Gina counted them silently, just to be sure.', '{TreasureCountSilentThem234}')
    p = p.replace("Gina counted Frankie's steps silently, just to be sure.", '{TreasureCountSilentSteps234}')
    p = p.replace('Gina only smiled, and counted something else.', '{TreasureSmiledCounted234}')
    p = p.replace('show them round herself', '{TreasureQueenHerself234}')
    p = p.replace('long black dress', '{TreasureWitchDress235}')   # V4.235: Witch Drizzle's own dress, never the grown-up's
    p = p.replace('black dress', '{Mdress}')
    p = p.replace('her dress pocket', '{TreasureDressPocket234}')
    p = p.replace("Gina's dress pocket", '{TreasureDressPocket234}')
    p = p.replace('pockets of her dress', '{TreasureDressPockets234}')
    return p


def den_tokenise(p):
    """V4.237: Making a Den in seventeen places - Gina counting want, count
    and payoff Gina-gated (any other grown-up wants to check every one, checks
    them one by one, and has checked every one), friend lines fitted so Mum
    or Dad is never a friend who came, and the promised guide showing her
    fitted to the one person in the shape. Openings and introductions reuse
    the Teddy/Treasure tokens."""
    # counting want: Gina counts, anybody else checks
    p = re.sub(r'wanted to count every one of the ', 'wanted {DenCountWant237} ', p)
    p = re.sub(r'She also wanted \{DenCountWant237\} ', '{DenAlsoWant237} ', p)
    p = re.sub(r'And she wanted \{DenCountWant237\} ', '{DenAndWant237} ', p)
    # count act with its thirty-six, or checking one by one
    p = re.sub(r'Gina counted the ([^.]+)\. "Thirty-six," she said\.',
               r'Gina {DenCountAct237} \1{DenCountQuote237}', p)
    p = p.replace('Gina counted every new one too.', 'Gina {DenCountNew237}.')
    p = re.sub(r'Gina had counted every one of the ', 'Gina had {DenCountPay237} ', p)
    # friend lines: Mum and Dad are not friends who came
    p = p.replace('On Saturday morning, his friend Gina came for the day.', '{DenFriendDay237}')
    p = p.replace('That weekend, his friend Gina had come to stay.', '{DenFriendStay237}')
    # guide promised to show her: the one child, or the lone grown-up
    p = p.replace('had promised to show her how', 'had promised to show {DenShowHer237} how')
    p = p.replace('showed her everything they would need', 'showed {DenShowHer237} everything they would need')
    p = p.replace('snuggled in after her', 'snuggled in after {DenAfterHer237}')
    p = p.replace('Before she left, she told her grown-ups exactly where she was going.',
                  'Before {Ahe} left, {Ahe} told {Ahis} grown-ups exactly where {Ahe} was going.')
    # female guide pronouns the pronoun pass would give to the cast
    p = p.replace('looked at her.', 'looked at {DenGuideHer237}.')
    p = p.replace('She pressed his horn.', '{DenGuideShe237} pressed his horn.')
    for phrase in ('lift off!" she said', 'Welcome to my palace," she said',
                   'Needs a little more sugar," she said'):
        p = p.replace(phrase, phrase.replace('she said', '{DenGuideSheSaid237}'))
    return p



def trick_tokenise(p):
    """V4.238: Clever Trick in thirteen places - Gina counted picking
    Gina-gated (any other grown-up watches them go in carefully, no count
    spoken), friend lines fitted so Mum or Dad is never a friend who came,
    Papa had/whispered introduction, the one person shown/led/met fitted,
    Captain Comet flying them/her in her rocket, and guide dialogue
    pronouns literal. Openings and introductions reuse Teddy/Treasure."""
    # Gina counted picking: Gina counts, anybody else watches
    for num, tok in (('Fifty-three','53'),('Twenty-three','23'),('Twelve','12'),
                     ('Nine','9'),('Seven','7')):
        p = p.replace(f'Gina counted them as they went in. "{num}," she said.',
                      'Gina {TrickCounted238} them as they went in{TrickCountQuote%s_238}' % tok)
    # friend lines: Mum and Dad are not friends who came
    p = p.replace('On Saturday morning, his friend Gina came for the day.', '{DenFriendDay237}')
    p = p.replace('That weekend, his friend Gina had come to stay.', '{DenFriendStay237}')
    # Papa had a dark coat ... whispered (Teddy tokens say wore/thought)
    p = p.replace('Papa had a dark coat and a flat brown hat. Some people whispered that Papa might be a wizard. Papa would not say.',
                  '{TrickPintroHadWhispered238}')
    # the one person in the shape, shown / led / met by the guide
    p = re.sub(r'\b(show|led|meet) her\b', r'\1 {TrickHer238}', p)
    p = p.replace('Captain Comet would fly them there in her rocket.',
                  'Captain Comet would fly {TrickFlyObj238} there in {TrickCometHer238} rocket.')
    p = p.replace('Captain Comet would fly her there in her rocket.',
                  'Captain Comet would fly {TrickFlyObj238} there in {TrickCometHer238} rocket.')
    p = p.replace('As she walked towards the bridge, she sang the walking song again.',
                  'As {TrickAsShe238} walked towards the bridge, {TrickAsShe238} sang the walking song again.')
    p = p.replace('She licked her finger and touched the chocolate door.',
                  '{TrickGuideShe238} licked {TrickGuideHer238} finger and touched the chocolate door.')
    p = p.replace('Sooty purred from her shoulder.', 'Sooty purred from {TrickGuideHer238} shoulder.')
    p = p.replace('Before she left, she told her grown-ups exactly where she was going.',
                  'Before {Ahe} left, {Ahe} told {Ahis} grown-ups exactly where {Ahe} was going.')
    # guide dialogue pronouns the pronoun pass would give to the cast
    for phrase in ('Welcome to my forest," he said', 'Welcome to my palace," she said',
                   'Welcome to Fairy Land," she said', 'Good morning!" she said',
                   'Needs a little more sugar," she said', 'Sorry I am late," she said',
                   'Goodbye!" he said', 'But we have only just come," he said',
                   'Onwards and upwards!" he said', 'But you went down," he said',
                   'Hello!" he said', 'They wiggle when I am pleased," he said',
                   'Who? Who? I was only resting my eyes," he said',
                   'Who? Who?" he said'):
        p = p.replace(phrase, phrase.replace('he said', '{TrickGuideHeSaid238}')
                                        .replace('she said', '{TrickGuideSheSaid238}'))
    p = re.sub(r'("At teatime, Bertram bows to [^"]+",) (she|he) said',
               lambda m: m.group(1) + (' {TrickGuideSheSaid238}' if m.group(2) == 'she'
                                       else ' {TrickGuideHeSaid238}'), p)
    return p



def tokenise241(p):
    """V4.241: Little Lost Alien Moon/Space and Lost Lullaby sixteen places.
    Friend lines fitted so Mum or Dad is never a friend who came; Papa/Gina
    introductions in the thought/would-not-say form; the one person shown,
    led or flown fitted; guide dialogue pronouns literal (Pling she/her,
    Captain Comet she). Openings and introductions reuse Teddy/Treasure."""
    p = p.replace('On Saturday morning, his friend Gina came for the day.', '{DenFriendDay237}')
    p = p.replace('That weekend, his friend Gina had come to stay.', '{DenFriendStay237}')
    p = p.replace('Papa had a dark coat and a flat brown hat. Some people thought Papa might be a wizard. Papa would not say.',
                  '{TeddyPintroHad232}')
    p = re.sub(r'\b(show|led|meet|fly) her\b', r'\1 {TrickHer238}', p)
    p = p.replace('Before she left, she told her grown-ups exactly where she was going.',
                  'Before {Ahe} left, {Ahe} told {Ahis} grown-ups exactly where {Ahe} was going.')
    p = p.replace('Before they left, they told their grown-ups exactly where they were going.',
                  'Before they left, they told their grown-ups exactly where they were going.')
    for phrase in ('Welcome to my forest," he said', 'Welcome to my palace," she said',
                   'Welcome to Fairy Land," she said', 'Good evening," he said',
                   'Good evening," she said', 'Good evening!" he said',
                   'Good evening!" she said', 'Needs a little more sugar," she said',
                   'Sorry I am late," she said', 'Onwards and upwards!" he said',
                   'But you went down," he said', 'Hello!" she said',
                   'They wiggle when I am pleased," she said',
                   'Who? Who? I was only resting my eyes," he said',
                   'Three, two, one... yes," she said',
                   'For wishes," she said', 'That is Bertie," she said'):
        p = p.replace(phrase, phrase.replace('he said', '{TrickGuideHeSaid238}')
                                        .replace('she said', '{TrickGuideSheSaid238}'))
    return p



def tokenise242(p):
    """V4.242: Lost Silver Bell fifteen places and The Rain twelve places.
    Reuses the V4.241 classes; Gina counting the seven hairs name-gated
    (any other grown-up checks them); guide and Santa dialogue pronouns
    literal; Sooty he/him literal (guide_male), Witch Drizzle she/her."""
    p = tokenise241(p)
    p = p.replace('Gina counted them. "Seven hairs," she said.', '{RainCountHairs242}')
    for phrase in ('The nest is in this tree," she said', 'The nest is in this tree," he said',
                   'Sooty sleeps wherever it is warm and dark," she said',
                   'I have been so lonely without Sooty," she said',
                   'A worry shared is a worry halved," she said',
                   'A worry shared is a worry halved," he said',
                   'hide shiny things near their nests," she said',
                   'hide shiny things near their nests," he said',
                   'Thank you," he said', 'you may hear this bell crossing the sky," he said',
                   'The magpie may keep that scrap," he said',
                   'The jackdaw may keep that scrap," he said',
                   'The raven may keep that scrap," he said',
                   'The bowerbird may keep that scrap," he said',
                   'Good morning, Splendid Grapefruit," he said'):
        p = p.replace(phrase, phrase.replace('he said', '{TrickGuideHeSaid238}')
                                        .replace('she said', '{TrickGuideSheSaid238}'))
    return p


def tokenise(stories, config):
    S = {k: list(v) for k, v in stories.items()}
    for old, new in config.get('replacements', []):
        n = 0
        for k in S:
            for i, p in enumerate(S[k]):
                if old in p:
                    S[k][i] = p.replace(old, new); n += 1
        print('replacement', new, n)
    for k in S:
        for i, p in enumerate(S[k]):
            if p.startswith(TWINS):
                rest = p[len(TWINS):]
                rest = rest.replace(" They were staying at Papa's house for the weekend. Papa was looking after them.", ' {Duck225StayP2}')
                rest = rest.replace(" They were staying at Gina's house for the weekend. Gina was looking after them.", ' {Duck225StayM2}')
                p = '{A} and {B} were {Duck225Twins}. {A} wore a red jumper, and {B} wore a blue jumper.' + rest
            p = p.replace('Gina had been invited for the weekend. ' + GINA, '{Duck225InviteM} {Duck225Mintro}')
            p = p.replace('Gina had been invited for the day. ' + GINA, '{Duck230InviteDay} {Duck225Mintro}')
            p = p.replace(GINA, '{Duck225Mintro}'); p = p.replace(PAPA, '{Duck225Pintro}')
            p = p.replace("She was staying at Papa's house for the weekend. Papa was looking after her.", '{Duck225StayP1}')
            p = p.replace("That weekend, Gina was staying at Frankie's house. Gina was looking after Frankie.", '{Duck225StayM1}')
            p = p.replace('pocket of her black dress', '{Duck225DressPocket}')
            p = p.replace('"Perhaps it came from a witch," she whispered.', '"{Mwhisper}" {Mhe} whispered.')
            p = p.replace('"Perhaps it came from a wizard," he whispered.', '"{Pwhisper}" {Phe} whispered.')
            for who in ('their', 'her'):
                p = p.replace(f'closed {who} eyes as she finished.', 'closed %s eyes as {Mhe} finished.' % who)
                p = p.replace(f'closed {who} eyes as he finished.', 'closed %s eyes as {Phe} finished.' % who)
            if re.match(r'den(river|farm|castle|palace|faraway|pudding|mountain|fairyland|giantland|witchland|zoo|jungle|dino|toyshop|moon|wobble|northpole)(2c2a|2c1a|1c2a|2c|1c1a|2a|1c|1a)$', k):
                p = den_tokenise(p)
            if re.match(r'trick(forest|farm|castle|palace|faraway|pudding|mountain|fairyland|giantland|witchland|jungle|dino|wobble)(2c2a|2c1a|1c2a|2c|1c1a|2a|1c|1a)$', k):
                p = trick_tokenise(p)
            if re.match(r'(alien(moon|space)|lullaby(forest|farm|castle|palace|faraway|pudding|mountain|fairyland|giantland|witchland|zoo|jungle|dino|toyshop|wobble|northpole))(2c2a|2c1a|1c2a|2c|1c1a|2a|1c|1a)$', k):
                p = tokenise241(p)
            if re.match(r'(bell(river|farm|castle|palace|faraway|pudding|mountain|fairyland|giantland|witchland|zoo|jungle|dino|toyshop|northpole)|rain(river|forest|farm|castle|palace|faraway|pudding|mountain|giantland|zoo|jungle|dino))(2c2a|2c1a|1c2a|2c|1c1a|2a|1c|1a)$', k):
                p = tokenise242(p)
            p = treasure_tokenise(p)
            p = teddy_tokenise(p)
            p = p.replace('though she would not tell anybody.', 'though {Mhe} would not tell anybody.')
            p = p.replace('though he said it was for the photographs.', 'though {Phe} said it was for the photographs.')
            p = p.replace('though he said it was only to test his voice.', 'though {Phe} said it was only to test {Phis} voice.')
            S[k][i] = p
    for k in S:
        for i, p in enumerate(S[k]):
            for name, t in [('Frankie', 'A'), ('Flora', 'B'), ('Gina', 'M'), ('Papa', 'P')]:
                p = re.sub(r'\b' + name + r"'s\b", '{' + t + "}'s", p)
                p = re.sub(r'\b%s\b' % name, '{%s}' % t, p)
            p = p.replace('the girls', '{theKids}').replace('The girls', '{theKidsCap}')
            S[k][i] = p
    guide_f = re.compile(r'\b(' + config['guide_female'] + r')\b') if config.get('guide_female') else None
    guide_m = re.compile(r'\b(' + config['guide_male'] + r')\b') if config.get('guide_male') else None
    prefixes = config.get('key_prefixes', [])
    for k in S:
        shape = k
        for pre in prefixes:
            if shape.startswith(pre):
                shape = shape[len(pre):]
        has_p = shape in ('2c2a', '1c2a', '2a')
        last_female = None; prev_gf = False; prev_gm = False
        for i, p in enumerate(S[k]):
            sents = re.split(r'(?<=[.!?])\s+', p); out = []
            for sent in sents:
                cast = [(m.start(), m.group(1)) for m in re.finditer(r'\{([ABMP])\}', sent)]
                unq = re.sub(r'"[^"]*"', '', sent)
                gf = bool(guide_f and guide_f.search(unq))
                gm = bool(guide_m and guide_m.search(unq))

                def female(m, sent=sent, cast=cast, last_female=last_female, prev_gf=prev_gf):
                    word = m.group(0); pos = m.start()
                    before = [t for st, t in cast if st < pos and t in 'ABM']
                    if guide_f:
                        g = list(guide_f.finditer(sent[:pos]))
                        if g and not [t for st, t in cast if g[-1].start() < st < pos]:
                            return word
                    if prev_gf and not before:
                        return word
                    owner = before[-1] if before else last_female
                    if owner is None:
                        return word
                    he, him, his, He, His = PRON[owner]
                    if word in ('her', 'Her'):
                        nxt = sent[m.end():].lstrip()
                        if word == 'Her':
                            return '{%s}' % His
                        return '{%s}' % (his if re.match(r'[a-z]', nxt) and not re.match(
                            r'(from|to|at|into|over|behind|beside|off|up|down|again|too|on|in|onto|round|through|across|along|past|towards|and|then|very|exactly|carefully)\b', nxt) else him)
                    return {'she': '{%s}' % he, 'She': '{%s}' % He,
                            'hers': '{%shers}' % owner, 'herself': '{%shimself}' % owner}[word]

                def male(m, sent=sent, cast=cast, prev_gm=prev_gm, has_p=has_p):
                    word = m.group(0); pos = m.start()
                    if guide_m:
                        g = list(guide_m.finditer(sent[:pos]))
                        if g and not [t for st, t in cast if g[-1].start() < st < pos and t == 'P']:
                            return word
                    if prev_gm and not [t for st, t in cast if st < pos and t == 'P']:
                        return word
                    if not has_p:
                        return word
                    he, him, his, He, His = PRON['P']
                    return {'he': '{%s}' % he, 'him': '{%s}' % him, 'his': '{%s}' % his,
                            'He': '{%s}' % He, 'His': '{%s}' % His}[word]

                sent = re.sub(r'\b(she|her|hers|herself|She|Her)\b', female, sent)
                sent = re.sub(r'\b(he|him|his|He|His)\b', male, sent)
                females = [t for _, t in cast if t in 'ABM']
                if females:
                    last_female = females[-1]
                prev_gf = gf and not females
                prev_gm = gm and not any(t == 'P' for _, t in cast)
                out.append(sent)
            S[k][i] = ' '.join(out)
    for k in S:
        left = [p for p in S[k] if re.search(r'\b(Frankie|Flora|Gina|Papa)\b', p)]
        print(k, len(S[k]), 'names left', len(left), left[:1])
        if left:
            raise SystemExit('untokenised names in ' + k)
    return S


def kit_files(kit_path):
    """V4.240: the kit is split into tools/src/kit/kit-1.js ... kit-N.js.
    --kit may name that directory, one chunk, or the old kit.js stub beside
    the directory; either way every chunk is searched for each key."""
    p = pathlib.Path(kit_path)
    if p.is_dir():
        files = sorted(p.glob('kit-*.js'),
                       key=lambda f: int(re.search(r'kit-(\d+)\.js$', f.name).group(1)))
    elif (p.parent / 'kit').is_dir():
        files = sorted((p.parent / 'kit').glob('kit-*.js'),
                       key=lambda f: int(re.search(r'kit-(\d+)\.js$', f.name).group(1)))
    else:
        files = [p]
    if not files:
        raise SystemExit('no kit chunks found at ' + str(kit_path))
    return files


def write_kit(kit_path, stories, paras_key, dry_run=False):
    files = kit_files(kit_path)
    texts = {f: f.read_text() for f in files}
    for key, paras in stories.items():
        for f in files:
            kit = texts[f]
            marker = '        %s: {' % key
            if marker not in kit:
                continue
            i = kit.index(marker)
            j = kit.index('            %s: [\n' % paras_key, i)
            e = kit.index('            ],\n', j)
            block = '            %s: [\n' % paras_key + ''.join(
                '                %s,\n' % json.dumps(p, ensure_ascii=False) for p in paras)
            texts[f] = kit[:j] + block + kit[e:]
            print('kit', f.name, key, len(paras), 'paragraphs')
            break
        else:
            raise SystemExit('key not found in any kit chunk: ' + key)
    if not dry_run:
        for f in files:
            if texts[f] != f.read_text():
                f.write_text(texts[f])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--originals', nargs='+', required=True)
    ap.add_argument('--config', required=True)
    ap.add_argument('--kit', required=True)
    ap.add_argument('--paras-key', required=True)
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()
    stories = {}
    for f in a.originals:
        stories.update(parse_originals(pathlib.Path(f).read_text()))
    config = json.loads(pathlib.Path(a.config).read_text())
    tokenised = tokenise(stories, config)
    write_kit(a.kit, tokenised, a.paras_key, a.dry_run)


if __name__ == '__main__':
    main()
