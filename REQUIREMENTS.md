# Coffee Personality Quiz - Requirements

## Personality → Coffee Pairings (6 Results)

1. **Bold Adventurer** → Double Espresso - "You live for intensity"
2. **Cozy Classic** → Medium Roast Drip - "Comfort in every cup"
3. **Sweet Enthusiast** → Caramel Latte - "Life's too short for bitter"
4. **Night Owl** → Red Eye (coffee + espresso shot) - "Sleep is optional"
5. **Health Nut** → Oat Milk Americano - "Wellness in every sip"
6. **Practical Pragmatist** → Large Drip, Whatever's Fresh - "Just make it work"

## Result Display

- **Single recommendation** (Option A)
- Show only the top personality match and its coffee
- Example: "You're a Bold Adventurer! Your coffee: Double Espresso."

## Visual Style

- **Style 1: Playful & Colorful**
- Animated gradient background (bright colors: coral, yellow, teal, blue)
- Rounded shapes, bold typography (Nunito font)
- White card with large border-radius
- Fun, energetic hover effects
- Dot-style progress indicator

## Images

- Each result page shows a photo of the recommended coffee
- Images stored in `public/` folder:
  - `bold-adventurer.jpg` - Close-up espresso shot
  - `cozy-classic.jpg` - Coffee beans and white mug
  - `sweet-enthusiast.jpg` - Creamy latte close-up
  - `night-owl.jpg` - Dark black coffee
  - `health-nut.jpg` - Coffee and oat milk
  - `practical-pragmatist.jpg` - Hand holding a to-go cup

## Icons

- Emoji icons next to each answer option for a polished, visual feel

## Quiz Questions (7 questions, Lifestyle & Preferences style)

### Q1: Your ideal weekend morning looks like...
- 🌄 Sunrise hike followed by a big breakfast → Bold Adventurer
- 🛋️ Sleeping in with a cozy blanket and your favorite show → Cozy Classic
- 🧁 Brunch at the cutest cafe you can find → Sweet Enthusiast
- 🌙 You're just going to bed, actually → Night Owl
- 🧘 Farmers market and a yoga class → Health Nut
- ✅ Whatever needs to get done - errands first! → Practical Pragmatist

### Q2: You're planning a vacation. What's your style?
- 🏔️ Backpacking through somewhere you've never been → Bold Adventurer
- 🏡 Cabin in the mountains with books and a fireplace → Cozy Classic
- 🏖️ All-inclusive resort with fancy cocktails → Sweet Enthusiast
- 🌃 City trip - nightlife, late dinners, street food → Night Owl
- 🥾 Wellness retreat with hiking and meditation → Health Nut
- 📋 Itinerary planned down to the hour → Practical Pragmatist

### Q3: What's your go-to comfort food?
- 🌶️ Something spicy - the hotter the better → Bold Adventurer
- 🍝 Mac and cheese or homemade soup → Cozy Classic
- 🍰 Dessert first, always → Sweet Enthusiast
- 🍕 Late-night pizza or ramen at 2am → Night Owl
- 🥗 A really good grain bowl → Health Nut
- 🥪 Whatever's fast and filling → Practical Pragmatist

### Q4: It's Friday night. You're most likely...
- 🎸 Trying that new restaurant or bar everyone's talking about → Bold Adventurer
- 🎬 Movie night on the couch - pajamas by 8pm → Cozy Classic
- 🍷 Wine and dessert with your closest friends → Sweet Enthusiast
- 💻 Deep into a project or binge - who's counting hours? → Night Owl
- 🏃 Getting a workout in before a chill evening → Health Nut
- 📝 Prepping for a productive weekend → Practical Pragmatist

### Q5: Pick a superpower:
- ⚡ Super strength - go big or go home → Bold Adventurer
- ⏰ Time travel - relive your favorite memories → Cozy Classic
- ✨ Making anyone smile instantly → Sweet Enthusiast
- 👻 Invisibility - perfect for night missions → Night Owl
- 🌱 Healing powers - for yourself and others → Health Nut
- 🧠 Super intelligence - solve any problem → Practical Pragmatist

### Q6: How's your desk/workspace right now?
- 🗺️ Covered in sticky notes, ideas, and half-finished projects → Bold Adventurer
- 🕯️ Cozy setup with a candle and a plant → Cozy Classic
- 🎨 Decorated and aesthetic - it has to look good → Sweet Enthusiast
- 🌑 Lamp on, curtains drawn - could be any time of day → Night Owl
- 🪴 Standing desk with a water bottle and natural light → Health Nut
- 📁 Clean, organized, everything in its place → Practical Pragmatist

### Q7: Pick a way to spend a rainy day:
- 📖 Plan your next adventure or learn something new → Bold Adventurer
- ☕ Tea, blankets, and a good book → Cozy Classic
- 🍪 Bake something delicious → Sweet Enthusiast
- 🎮 Game or create until the sun comes up (or doesn't) → Night Owl
- 🧘‍♀️ Stretch, journal, and make a nourishing meal → Health Nut
- 🧹 Perfect day to organize and get things done → Practical Pragmatist

## Logic

- Each answer maps to one personality type
- After 7 questions, tally which personality was selected most
- Display the single top result with its coffee recommendation and image
- If there's a tie, pick the first one that reached that count
