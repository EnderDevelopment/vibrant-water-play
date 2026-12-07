import { world, system } from "@minecraft/server";

const COLORS = ["red", "blue", "pink", "green"];
const COLOR_EVENT = {
  red: "colorblaster:set_red",
  blue: "colorblaster:set_blue",
  pink: "colorblaster:set_pink",
  green: "colorblaster:set_green"
};

world.afterEvents.itemUse.subscribe((event) => {
  const player = event.source;
  const item = event.itemStack;
  if (!player || !item) return;

  const typeId = item.typeId;
  const gunMatch = typeId.match(/^colorblaster:(red|blue|pink|green)_water_gun$/);
  const balloonMatch = typeId.match(/^colorblaster:(red|blue|pink|green)_water_balloon$/);

  system.run(() => {
    try {
      if (gunMatch) {
        const color = gunMatch[1];
        // Spray a short stream of splash particles in front of the player
        const dir = player.getViewDirection();
        const base = { x: player.location.x, y: player.location.y + 1.4, z: player.location.z };
        for (let i = 1; i <= 6; i++) {
          const t = i * 0.6;
          const loc = {
            x: base.x + dir.x * t + (Math.random() - 0.5) * 0.3,
            y: base.y + dir.y * t - 0.02 * i + (Math.random() - 0.5) * 0.3,
            z: base.z + dir.z * t + (Math.random() - 0.5) * 0.3
          };
          try {
            player.dimension.spawnParticle("minecraft:water_evaporation_actor_emitter", loc);
          } catch (e) { /* particle not available in this dimension */ }
        }
        // Knock back nearby wet targets a little
        for (const ent of player.dimension.getEntities({ location: base, maxDistance: 6 })) {
          if (ent.id === player.id) continue;
          const toTarget = {
            x: ent.location.x - player.location.x,
            y: 0.2,
            z: ent.location.z - player.location.z
          };
          const len = Math.hypot(toTarget.x, toTarget.z) || 1;
          ent.applyKnockback(toTarget.x / len, toTarget.z / len, 0.4, 0.2);
        }
      } else if (balloonMatch) {
        const color = balloonMatch[1];
        const loc = {
          x: player.location.x + player.getViewDirection().x,
          y: player.location.y + 1.3,
          z: player.location.z + player.getViewDirection().z
        };
        const balloon = player.dimension.spawnEntity(
          "colorblaster:water_balloon_projectile",
          loc
        );
        balloon.triggerEvent(COLOR_EVENT[color]);
        balloon.applyImpulse({
          x: player.getViewDirection().x * 1.5,
          y: player.getViewDirection().y * 1.5 + 0.15,
          z: player.getViewDirection().z * 1.5
        });
        // Consume one balloon from the stack
        if (item.amount > 1) {
          item.amount -= 1;
          player.getComponent("minecraft:inventory").container.setItem(player.selectedSlotIndex, item);
        } else {
          player.getComponent("minecraft:inventory").container.setItem(player.selectedSlotIndex, undefined);
        }
      }
    } catch (e) {
      // Fail silently for invalid contexts (spectator, etc.)
    }
  });
});
