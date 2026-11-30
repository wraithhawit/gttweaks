// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const $RotorHolderPartMachine = Java.loadClass('com.gregtechceu.gtceu.common.machine.multiblock.part.RotorHolderPartMachine')

StartupEvents.registry('item', allthemods => {
    // G*
    allthemods.create('star_housing').displayName('Robust Star Housing')
    allthemods.create('absolute_reaction_plating').displayName('Absolute Reaction Plating')
    allthemods.create('star_compression_module').displayName('Star Compression Module')
    allthemods.create('superthermal_transference_coil').displayName('Superthermal Transference Coil')
    allthemods.create('cable_of_hyperconductivity').displayName('Cable of Hyperconductivity')
    allthemods.create('greg_star_shard').displayName('Greg Star Shard').glow(true)

    // Micro Universe Orb
    allthemods.create('micro_universe_catalyst')
        .displayName('Micro Universe Catalyst')
        .tooltip({ translate: 'item.kubejs.micro_universe_catalyst.tooltip', italic: true, color: 'red' })
    allthemods.create('micro_universe_drill_ship')
        .displayName('Micro Universe Drill Ship')
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    const FALSE = Java.loadClass('java.lang.Boolean').FALSE

    allthemods.create('uhv_rotor_holder', 'custom')
        .tiers([GTValues.UHV])
        .definition((tier, builder) => { builder
            .rotationState(RotationState.ALL)
            .abilities(PartAbility.ROTOR_HOLDER)
            .modelProperty(GTModelProperties.IS_FORMED, FALSE)
            .modelProperty(GTModelProperties.HAS_ROTOR, FALSE)
            .modelProperty(GTModelProperties.IS_ROTOR_SPINNING, FALSE)
            .modelProperty(GTModelProperties.IS_EMISSIVE_ROTOR, FALSE)
            .model(GTMachineModels.createRotorHolderModel())
        }).machine((holder) => { return new $RotorHolderPartMachine(holder, GTValues.UHV) })

    allthemods.create('uev_rotor_holder', 'custom')
        .tiers([GTValues.UEV])
        .definition((tier, builder) => { builder
            .rotationState(RotationState.ALL)
            .abilities(PartAbility.ROTOR_HOLDER)
            .modelProperty(GTModelProperties.IS_FORMED, FALSE)
            .modelProperty(GTModelProperties.HAS_ROTOR, FALSE)
            .modelProperty(GTModelProperties.IS_ROTOR_SPINNING, FALSE)
            .modelProperty(GTModelProperties.IS_EMISSIVE_ROTOR, FALSE)
            .model(GTMachineModels.createRotorHolderModel())
        }).machine((holder) => { return new $RotorHolderPartMachine(holder, GTValues.UEV) })

    allthemods.create('uiv_rotor_holder', 'custom')
        .tiers([GTValues.UIV])
        .definition((tier, builder) => { builder
            .rotationState(RotationState.ALL)
            .abilities(PartAbility.ROTOR_HOLDER)
            .modelProperty(GTModelProperties.IS_FORMED, FALSE)
            .modelProperty(GTModelProperties.HAS_ROTOR, FALSE)
            .modelProperty(GTModelProperties.IS_ROTOR_SPINNING, FALSE)
            .modelProperty(GTModelProperties.IS_EMISSIVE_ROTOR, FALSE)
            .model(GTMachineModels.createRotorHolderModel())
        }).machine((holder) => { return new $RotorHolderPartMachine(holder, GTValues.UIV) })
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
