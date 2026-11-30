// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const $Registries_miner = Java.loadClass('net.minecraft.core.registries.Registries')
const $SimpleTieredMachine_miner = Java.loadClass('com.gregtechceu.gtceu.api.machine.SimpleTieredMachine')
const $RecipeLogic_miner = Java.loadClass('com.gregtechceu.gtceu.api.machine.trait.recipe.RecipeLogic')


GTCEuStartupEvents.registry(Registries.RECIPE_TYPE, allthemods => {

    allthemods.create('gtceu:void_miner', 'gtceu:machine')
        .setEUIO(IO.IN)
        .setItemSlotOverlay(IO.IN, 0, GTGuiTextures.SOLIDIFIER_OVERLAY)
        .setMaxIOSize(2, 4, 2, 0)
        .setProgressBar(GTGuiTextures.PROGRESS_ARROW)
        .setSound(GTSoundEntries.SCIENCE)

    allthemods.create('gtceu:world_data_scanner', 'gtceu:machine')
        .setEUIO(IO.IN)
        .setItemSlotOverlay(IO.IN, 0, GTGuiTextures.SOLIDIFIER_OVERLAY)
        .setMaxIOSize(2, 1, 2, 0)
        .setProgressBar(GTGuiTextures.PROGRESS_ARROW)
        .setSound(GTSoundEntries.SCIENCE)
})

GTCEuStartupEvents.registry(GTRegistries.Keys.MACHINE, allthemods => {

    allthemods.create('gtceu:world_data_scanner')
        .tiers([GTValues.LV, GTValues.MV, GTValues.HV, GTValues.EV, GTValues.IV,
                GTValues.LuV, GTValues.ZPM, GTValues.UV, GTValues.UHV])
        .machine((info, tier, tankScaling) =>
            new $SimpleTieredMachine_miner(info, tier, new $RecipeLogic_miner(), tankScaling))
        .definition((tier, builder) => builder
            .rotationState(RotationState.NON_Y_AXIS)
            .recipeTypes('gtceu:world_data_scanner')
            .workableTieredHullModel('gtceu:block/machines/scanner'))
            
    allthemods.create("void_miner", "multiblock")
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType("gtceu:void_miner")
        .recipeModifiers([GTRecipeModifiers.OC_NON_PERFECT])
        .appearanceBlock(GTBlocks.CASING_TITANIUM_STABLE)
        .pattern((definition) =>
            FactoryBlockPattern.start(RelativeDirection.FRONT, RelativeDirection.UP, RelativeDirection.LEFT)
                .slice("XXX", "#F#", "#F#", "#F#", "###", "###", "###")
                .slice("XXX", "FCF", "FCF", "FCF", "#F#", "#F#", "#F#")
                .slice("XSX", "#F#", "#F#", "#F#", "###", "###", "###")
                .where("S", Predicates.controller(Predicates.blocks(definition.getBlock())))
                .where("X", Predicates.blocks("gtceu:stable_machine_casing")
                    .or(Predicates['autoAbilities(com.gregtechceu.gtceu.api.recipe.GTRecipeType[])'](Array.from(definition.getRecipeTypes())))
                    .or(Predicates['abilities(com.gregtechceu.gtceu.api.machine.multiblock.PartAbility)'](PartAbility.MAINTENANCE).setExactLimit(1)))
                .where("C", Predicates.blocks("gtceu:stable_machine_casing"))
                .where("F", Predicates.blocks("gtceu:titanium_frame"))
                .where("#", Predicates.any())
                .build()
        )
        .workableCasingModel("gtceu:block/casings/solid/machine_casing_stable_titanium", "gtceu:block/multiblock/large_miner")
    
})

StartupEvents.registry("item", allthemods => {
    allthemods.create("overworld_data")
        .texture("gtceu:item/data_stick")
    allthemods.create("nether_data")
        .texture("gtceu:item/data_stick")
    allthemods.create("end_data")
        .texture("gtceu:item/data_stick")
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
