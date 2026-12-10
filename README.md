# NPC Thought Starter Generator

[Try the Generator](https://ezfibuilds.github.io/NPC-Thought-Starter-Generator/)
 
A D&D NPC Generator created by tiktok user @ezfii. 

This generator is made under the assumption that it knows nothing about your game or world, and that you already know what you need an NPC for. It aims to inspire a character rather than create a complete one. This way, you can interpret the results however you want to more easily integrate the NPC into your story and add your own creative flair. 

## How to Use

This generator works best if you know what role you need this NPC to play. For example, it might be a character's mother, a local tavern keeper, or a minion of the big bad evil guy. 

You can toggle generators on and off using the options at the bottom of the page. The default set should work for most NPCs. You can also change settings for the generators you have selected to make the results work better for your game's world and your preferences. (Presets are coming in a future release.)

Click on the Generate button to generate an NPC. If there are individual results you don't like, you can click on the d20 icon next to it to reroll that one aspect without affecting the rest of the character.

When you're happy with the NPC generated, you can click on Export Text to see results in a format that's easy to copy and paste into the notetaking app of your choice. 

## What's New in This Fork

Built on top of ezfii's original (MIT license). Everything the original does still works the same way by default.

* **Shareable NPCs.** Every roll is seeded. The address bar always holds a link that rebuilds the exact NPC, including rerolls, locks, and settings changes. **Share Link** copies it (or opens the share sheet on phones). Exports include the link too.
* **History.** Recent NPCs are saved in your browser. Star one to keep it permanently.
* **Saved settings and presets.** Your generator choices are remembered between visits. Built-in presets: Quick sketch, Shopkeeper, Quest giver, Villain, Combat encounter, and Recurring ally. You can also save your own.
* **World options:**
  * **Rules:** D&D 5e 2014 (original) or 2024 (2024 PHB species, backgrounds, and subclasses, plus the 2025 Artificer with Cartographer).
  * **Genre:** Fantasy or Sci-fi. Sci-fi swaps in species, roles, jobs, weapons, gear, pocket contents, and homeworlds.
  * **Name style:** the original historical name roots, or invented names built from syllables (flowing, harsh, sibilant, plain).
  * **Connected traits (off by default):** ability scores favor the class's main stats, and wealth changes how much is in their pockets.
* **Inner Conflict generator.** One sentence that ties the NPC's Core Value, Temptation, Goal, and Secret together into a plot hook.
* **Markdown and JSON export**, alongside the formatted and plain text exports.
* **Mobile.** Bigger reroll/lock tap targets, a sticky action bar, bottom-sheet dialogs, no sideways scrolling.
* **Fixes:**
  * One click no longer generates the NPC twice.
  * Locking a class no longer breaks the class-based weapon.
  * Locked results are no longer left out of exports.
  * Leaked global variables are gone.

## Generators Included

### Inspiration

| Name | Description |
|:----:|:----|
| Animal | Gives an animal with an image to inspire the NPC's appearance, personality, or role in the story. *Content warning for pictures of bugs and spiders.* |
| Element | Gives an element-like concept, such as fire, air, or darkness, plus a more specific word related to that concept. Can be used to inspire powers, personality, color scheme, et cetera. |
| Color | Gives a randomly generated color with a hex code. Can be used to determine a character's color scheme, or interpreted figuratively. |
| Tarot | Gives a tarot card, either upright or inverted, and its meaning. *Content warning for artistic nudity.* |

### Names

| Name | Description |
|:----:|:----|
| First Name | Gives a random first name, plus a masculinized and femininized version of that name. Names are sourced from the Story Game Names Project. |
| Hometown | Gives a town name, which could be used for the NPC's hometown or another significant location in their backstory. |

### Demographics

| Name | Description |
|:----:|:----|
| Race | Gives a D&D race such as human, dwarf, or elf. Settings can be used to adjust the probabilities of certain races appearing. |
| Gender | Gives a gender identity. Settings can adjust the probabilities of LGBT+ identities appearing. |
| Sexuality | Gives a sexual orientation. Settings can adjust the probabilities of LGBT+ identities appearing. |
| Disability | Has a 10% chance of giving a physical disability. |
| Culture | Describes the NPC's culture relative to the area they are in. For example, they might be part of the most common cultural group in the region, or they could be from a culture that comes from far away. This should be relative to your game's world and the location they are found in. Settings can be used to make foreign cultures more or less common, based on how multicultural the location is. |
| Religion | Describes the NPC's religious beliefs. Settings adjust how this is generated: relative to their culture, by the type of religion, by divine domain, etc. Some settings will generate specific gods from established D&D pantheons. |
| Wealth | Describes their wealth relative to what is expected for someone in their position. (For example, a poorer than expected noble is likely richer than a poorer than expected farmer.) |

### Description

| Name | Description |
|:----:|:----|
| Age | Describes their age relative to what is expected for someone in their position. (For example, a younger than expected grandfather is likely older than a younger than expected soldier.) |
| Distinctive Feature | Gives a feature to focus on when describing the character. How that feature should be described can be informed by results from the Inspiration section. |
| Height | Describes their height relative to what is average for someone of their age, gender, and race. |
| Build | Describes their body shape, whether they are thin, fat, or muscular. Settings can be used to specify how plentiful food is in the area: thin builds are more common when food is scarce, while fat and muscular builds are more common when food is plentiful. |
| Fashion Style | Gives two adjectives to describe their fashion and grooming. |
| Voice | Gives two adjectives to describe the quality of their voice. |

### Psychology

| Name | Description |
|:----:|:----|
| Core Value | A fundamental value that is important to the character. Can be used when deciding their motivations and how they respond to attempts at persuasion. |
| Temptation | Something that the character just can't resist, whether it's a self-destructive vice or a harmless quirk. Can be used by players when manipulating the NPC. |
| Goals | Gives something the NPC is trying to accomplish. Can be used for plot hooks. |
| Secret | Gives a secret that the NPC is keeping. Can be used for plot hooks. |
| Personality | Describes the NPC's personality. Settings let you choose what system is used: trait words, Big 5, MBTI, Enneagram, or Astrology. |
| Mental Condition | Has a 10% chance of giving a mental illness or neurodivergency. |

### Game Stats

| Name | Description |
|:----:|:----|
| Background | Gives a D&D background, such as Acolyte, Criminal, or Entertainer. |
| Class | Gives a class and subclass. Settings can be used to determine what types of classes are more common.|
| Power Level | Describes how powerful they are relative to what you would expect for someone in their position. Can be used when planning how difficult an encounter with them should be. |
| Tool Proficiency | Gives a tool proficiency for them to have. |
| Weapon | Gives a preferred weapon. If a class is generated, it will account for class proficiencies. |
| Ability Scores | Generates ability scores. Settings give multiple ways to generate the scores. |


### When You Meeting Them

| Name | Description |
|:----:|:----|
| Current Mood | The mood the character is in when the party first runs into them, as a jumping off point for roleplaying them. |
| Pocket Contents | What is in their pockets or bags for players to pickpocket or loot. Settings can adjust whether players might find plot relevant items on them. |


## Future Features

In the future, I will continue to add features and improve this generator. Currently planned features include:

* ~~Presets for generator settings for different types of characters~~ (done)
* ~~Improved name bank for first name generator~~ (partly: invented-name styles added)
* An API (JSON export and shareable links cover part of this)
* ~~The ability to save your settings for your next visit~~ (done, no server needed: uses localStorage)

I am a novice programmer, so some of these will take a long time. 

If you have additional suggestions, feel free to send them to me using this [this google form](https://docs.google.com/forms/d/e/1FAIpQLSdwDbr0vjJDS6aMUmk4Jcw_-_C-swcSSmqRlNtFScJoNjAflQ/viewform). 

Some features may not be feasible until I can host this on a dedicated website with a server instead of github. If you want to help me work towards this goal, you can [support me on Ko-Fi](https://ko-fi.com/ezfii).