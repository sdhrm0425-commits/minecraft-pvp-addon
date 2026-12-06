import { world, system } from "@minecraft/server";

world.afterEvents.worldInitialize.subscribe(() => {
    console.warn("PvP Custom Armor Addon Loaded!");
});

system.runInterval(() => {
    for (const player of world.getPlayers()) {
        // 装備能力をここに追加していく
    }
}, 20);