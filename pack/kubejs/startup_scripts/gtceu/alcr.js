const Registries = Java.loadClass('net.minecraft.core.registries.Registries')
const abilityOf = ability =>
    Predicates['abilities(com.gregtechceu.gtceu.api.machine.multiblock.PartAbility)'](ability)

GTCEuStartupEvents.registry(Registries.RECIPE_TYPE, event => {
    event.create('gtceu:mega_chemical_reactor', 'gtceu:machine')
        .category('gregstar')
        .setEUIO(IO.IN)
        .setMaxIOSize(3, 3, 5, 4)
        .setProgressBar(GTGuiTextures.PROGRESS_ARROW_MULTIPLE)
        .setSound(GTSoundEntries.CHEMICAL)
})

GTCEuStartupEvents.registry(GTRegistries.Keys.MACHINE, event => {
    event.create('advanced_large_chemical_reactor', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .appearanceBlock(GTBlocks.CASING_PTFE_INERT)
        .recipeTypes('gtceu:mega_chemical_reactor')
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT_SUBTICK])
        .pattern(definition => MultiblockPatternBuilder.start(
                RelativeDirection.FRONT, RelativeDirection.UP, RelativeDirection.RIGHT)
            .slice('c   c', 'ccccc', 'c   c', 'ccccc', 'c   c')
            .slice('ccccc', 'cpppc', 'cwwwc', 'cpppc', 'ccccc')
            .slice('c   c', 'cwwwc', 'cpppc', 'cwwwc', 'c   c')
            .slice('ccccc', 'cpppc', 'cwwwc', 'cpppc', 'ccccc')
            .slice('c   c', 'kcccc', 'c   c', 'ccccc', 'c   c')
            .where('k', Predicates.controller(Predicates.blocks(definition.getBlock())))
            .where('w', Predicates.heatingCoils()
                .and(Predicates.blocks(GTBlocks.CASING_POLYTETRAFLUOROETHYLENE_PIPE.get())))
            .where('p', Predicates.blocks(GTBlocks.CASING_POLYTETRAFLUOROETHYLENE_PIPE.get())
                .and(Predicates.heatingCoils()))
            .where('c', Predicates.blocks(GTBlocks.CASING_PTFE_INERT.get())
                .and(Predicates.autoAbilities(definition.getRecipeTypes()))
                .and(abilityOf(PartAbility.MAINTENANCE).setExactLimit(1))
                .and(abilityOf(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1)))
            .build())
        .workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_inert_ptfe',
            'gtceu:block/multiblock/large_chemical_reactor'
        )
})