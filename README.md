# VibrantWaterPlay - Colorful Water Guns and Water Balloons for Minecraft Bedrock

VibrantWaterPlay is a Minecraft Bedrock add-on that brings Holi-style colour play into your worlds with colourful water toys. It adds water guns and water balloons in four colours - red, blue, pink and green - letting players spray water streams, splash particles and knock back nearby mobs and players, or throw balloons that burst on impact. The add-on is implemented as a behaviour pack with custom items, a projectile entity and a JavaScript script, plus a resource pack with item icon definitions. All items are available from the Creative inventory (Equipment tab) or through the /give command.

## Install

1. Download the add-on as a `.mcaddon` file (or the two pack folders, `ColorBlaster_BP` and `ColorBlaster_RP`).
2. Open the `.mcaddon` file on any device running Minecraft Bedrock Edition - both packs import automatically. If you have the folders instead, copy them into your `development_behavior_packs` and `development_resource_packs` folders.
3. Create or edit a world and activate both the Color Blaster behaviour pack and resource pack under Add-Ons. Cheats are not required.
4. Optionally add the item icon textures (see below).

## Use

1. Enter the world and open the Creative inventory, Items / Equipment tab, to find the four water guns and four water balloons. Alternatively use `/give @s colorblaster:red_water_gun` (also blue, pink, green, and `colorblaster:<color>_water_balloon`).
2. **Water guns:** use the item (right click on desktop, long press on touch) to spray a short water stream in front of you. It spawns splash particles and applies a small knockback to nearby mobs and players. The gun has a short 0.5 second cooldown between sprays and does not break in one use.
3. **Water balloons:** use the item to throw a balloon projectile in your view direction. It arcs through the air and bursts on impact with a water splash effect. Each throw consumes one balloon from the stack (stack size 16).
4. To tune the feel of the toys, edit spray range and knockback values in `ColorBlaster_BP/scripts/main.js`, or projectile power, gravity and uncertainty in `ColorBlaster_BP/entities/water_balloon_projectile.json`.

## Textures

The item icons need PNG textures placed by hand at `ColorBlaster_RP/textures/items/`: `red_water_gun.png`, `blue_water_gun.png`, `pink_water_gun.png`, `green_water_gun.png`, `red_water_balloon.png`, `blue_water_balloon.png`, `pink_water_balloon.png`, `green_water_balloon.png`. Without these PNGs the items still work but show missing-texture icons.

## Notes

The exact in-game feel (knockback strength, spray range, projectile arc) was not verified in a live game; adjust the values to taste.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/9eb73e6a-460a-46cd-acee-7bec1a6a81c6?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=9eb73e6a-460a-46cd-acee-7bec1a6a81c6
