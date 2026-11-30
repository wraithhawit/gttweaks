// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const $Registries_mfr = Java.loadClass('net.minecraft.core.registries.Registries')
const $FusionReactorMachine = Java.loadClass("com.gregtechceu.gtceu.common.machine.multiblock.electric.FusionReactorMachine")

GTCEuStartupEvents.registry($Registries_mfr.RECIPE_TYPE, allthemods => {
    allthemods.create('gtceu:mega_fusion_reactor', 'gtceu:machine')
        .category('gregstar')
        .setEUIO(IO.IN)
        .setMaxIOSize(2, 2, 4, 2)
        .setProgressBar(GTGuiTextures.PROGRESS_FUSION)
        .setSound(GTSoundEntries.ARC);
})

StartupEvents.postInit(() => {
    const builtIn = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    const registryKeys = Java.loadClass('net.minecraft.core.registries.Registries')
    const resourceKey = Java.loadClass('net.minecraft.resources.ResourceKey')
    const location = Java.loadClass('net.minecraft.resources.ResourceLocation')
    let megaFusion = null

    GTRecipeTypes.FUSION_RECIPES.get().getRecipeBuilder().onSave((builder, provider) => {
        if (megaFusion === null) {
            const key = resourceKey.create(registryKeys.RECIPE_TYPE, location.parse('gtceu:mega_fusion_reactor'))
            megaFusion = builtIn.RECIPE_TYPE.getHolderOrThrow(key).value()
        }
        megaFusion.copyFrom(builder)
            .duration(Math.max((builder.duration / 2), 1))
            .EUt(builder.EUt().voltage(), builder.EUt().amperage() * 1.5)
            .save(provider);
    });
})

GTCEuStartupEvents.registry(GTRegistries.Keys.MACHINE, allthemods => {
    allthemods.create('gtceu:mega_fusion_reactor', 'multiblock')
        .instanceFactory((info) => new $FusionReactorMachine(info, GTValues.UIV))
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('gtceu:mega_fusion_reactor')
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT])
        .appearanceBlock(GCYMBlocks.CASING_ATOMIC)
        .pattern(definition => FactoryBlockPattern.start(RelativeDirection.FRONT, RelativeDirection.UP, RelativeDirection.LEFT)
            .slice("                                 ", "                                 ", "C  N C                     C N  C", "C  N C                     C N  C", "C  N C                     C N  C", "C  N C                     C N  C", "                                 ", "                                 ")
            .slice("                                 ", "C  N C        AAAAA        C N  C", "ATT#H#H C    CAAAAAC    C H#H#TTA", "ATT#H#H CS  SCAGGGACS  SC H#H#TTA", "ATT#H#H CS  SCAGGGACS  SC H#H#TTA", "ATT#H#H C    CAAAAAC    C H#H#TTA", "C  N C        AAAAA        C N  C", "                                 ")
            .slice("C  N C                     C N  C", "ATT#HC  C    CAAAAAC    C  CH#TTA", "A#####H C    C#####C    C H#####A", "A#####HH#CAACC#####CCAAC#HH#####A", "A#####HH#CAACC#####CCAAC#HH#####A", "A#####H C    C#####C    C H#####A", "ATT#HC  C    CAAAAAC    C  CH#TTA", "C  N C                     C N  C")
            .slice("C  N C                     C N  C", "ATT#H#H CS  SCAAAAACS  SC H#H#TTA", "A######H#CAAC#######CAAC#H######A", "G###############################G", "G###############################G", "A######H#CAAC#######CAAC#H######A", "ATT#H#H CS  SCAAAAACS  SC H#H#TTA", "C  N C                     C N  C")
            .slice("C  N C                     C N  C", "ATT#H#H CS  SCAAAAACS  SC H#H#TTA", "A######H#CAAC#######CAAC#H######A", "G###############################G", "G###############################G", "A######H#CAAC#######CAAC#H######A", "ATT#H#H CS  SCAAAAACS  SC H#H#TTA", "C  N C                     C N  C")
            .slice("C  N C                     C N  C", "ATT#HC  C    CAAAAAC    C  CH#TTA", "A#####H C    C#####C    C H#####A", "A#####HH#CAACC#####CCAAC#HH#####A", "A#####HH#CAACC#####CCAAC#HH#####A", "A#####H C    C#####C    C H#####A", "ATT#HC  C    CAAAAAC    C  CH#TTA", "C  N C                     C N  C")
            .slice("                                 ", "C  N C        AAAAA        C N  C", "ATT#H#H C    CAAMAAC    C H#H#TTA", "ATT#H#H CS  SCAGGGACS  SC H#H#TTA", "ATT#H#H CS  SCAGGGACS  SC H#H#TTA", "ATT#H#H C    CAAAAAC    C H#H#TTA", "C  N C        AAAAA        C N  C", "                                 ")
            .slice("                                 ", "                                 ", "C  N C                     C N  C", "C  N C                     C N  C", "C  N C                     C N  C", "C  N C                     C N  C", "                                 ", "                                 ")
            .where('M', Predicates.controller(Predicates.blocks(definition.getBlock())))
            .where('H', Predicates.blocks("gtceu:fusion_coil"))
            .where('T', Predicates.blocks(GTBlocks.COIL_TRITANIUM.get()))
            .where('N', Predicates.blocks("gtceu:heatproof_machine_casing"))
            .where('C', Predicates.blocks("gtceu:fusion_casing_mk3"))
            .where('G', Predicates.blocks("gtceu:fusion_glass"))
            .where('S', Predicates.blocks("mekanism:supercharged_coil"))
            .where('A', Predicates.blocks('gtceu:atomic_casing').setMinGlobalLimited(35)
                .or(Predicates['autoAbilities(com.gregtechceu.gtceu.api.recipe.GTRecipeType[])'](Array.from(definition.getRecipeTypes())))
                .or(Predicates['abilities(com.gregtechceu.gtceu.api.machine.multiblock.PartAbility)'](PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where(' ', Predicates.any())
            .where('#', Predicates.air())
            .build())
        .workableCasingModel("gtceu:block/casings/gcym/atomic_casing",
            "gtceu:block/multiblock/fusion_reactor")
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
