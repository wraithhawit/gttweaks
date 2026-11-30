// Ported from All the Mods 9 to GTCEu 8 + KubeJS 2101. Original by AllTheMods Staff /
// community contributor; the license note from the original is kept in place below.
//
// Minimal changes — most of the ATM9 GregTech KubeJS API survives, and "modernising" calls is
// what breaks it (itemInputs has 1 overload, inputItems has 13 and Rhino cannot choose). Only:
//   .notConsumable(x)  -> .notConsumableItem(x)          (bare name now takes TagPrefix+Material)
//   .chancedOutput(x, chance, tierBoost) -> (x, chance)  (GTCEu 8 dropped the tier-boost arg)
//   .EUt(TIER)         -> .EUt(GTValues.VA[GTValues.TIER])
//       No GregTech version binds bare voltage names as globals, ATM9's included, so these were
//       likely already broken there. Numeric .EUt(24) / .EUt(2) calls are left exactly as-is.
//
// The three "Ad Astra Plates" Bender recipes (desh, ostrum, calorite ingot -> plate) were removed on
// 2026-08-26 while Ad Astra was not in ATM10, and restored on 2026-09-14 once it was added to the pack.

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {

    const $SizedIngredient_nan = Java.loadClass('net.neoforged.neoforge.common.crafting.SizedIngredient')
    const nuggets = n => new $SizedIngredient_nan(Ingredient.of('gtceu:neutronium_nugget'), n)

    try {
        allthemods.recipes.gtceu.arc_furnace('nan/its_a_joke')
            .itemInputs(new $SizedIngredient_nan(
                Ingredient.withData('productivebees:configurable_honeycomb',
                    { 'productivebees:bee_type': 'productivebees:neutronium' }), 1))
            .inputFluids(Fluid.of('gtceu:oxygen_plasma', 100))
            .chancedOutput(nuggets(2), 200)
            .chancedOutput(nuggets(1), 50)
            .chancedOutput(nuggets(1), 50)
            .chancedOutput(nuggets(1), 50)
            .duration(25600)
            .EUt(GTValues.VA[GTValues.ULV])

        allthemods.recipes.gtceu.arc_furnace('nan/its_a_joke_2')
            .itemInputs(new $SizedIngredient_nan(
                Ingredient.withData('productivebees:configurable_comb',
                    { 'productivebees:bee_type': 'productivebees:neutronium' }), 1))
            .inputFluids(Fluid.of('gtceu:oxygen_plasma', 400))
            .itemOutputs(nuggets(20))
            .duration(25600)
            .EUt(GTValues.VA[GTValues.UHV])
    } catch (e) {
        console.error('[gtceu.js] neutronium arc furnace recipes failed: ' + e)
    }
    // ... el resto igual

    allthemods.remove({ id: 'gtceu:extruder/nan_certificate' })

    allthemods.recipes.gtceu.extruder('nan_certificate_modified')
        .itemInputs(['64x gtceu:neutronium_block', '64x gtceu:neutronium_block'])
        .itemOutputs('gtceu:nan_certificate')
        .duration(16400)
        .EUt(GTValues.VA[GTValues.UHV])

    allthemods.recipes.gtceu.chemical_bath('kubejs:inert_star')
        .itemInputs('minecraft:wither_skeleton_skull')
        .inputFluids(Fluid.of('gtceu:polyethylene', 1000))
        .itemOutputs('kubejs:inert_nether_star')
        .duration(10)
        .EUt(GTValues.VA[GTValues.IV])

    allthemods.recipes.gtceu.mixer('kubejs:inert_fluid')
        .itemInputs('kubejs:inert_nether_star')
        .inputFluids(Fluid.of('gtceu:aqua_regia', 2000))
        .outputFluids(Fluid.of('gtceu:inert_nether_essence', 2304))
        .duration(12)
        .EUt(GTValues.VA[GTValues.IV])

    allthemods.recipes.gtceu.autoclave('kubejs:autoclave/nether_star')
        .itemInputs('gtceu:polyethylene_dust')
        .inputFluids(Fluid.of('gtceu:inert_nether_essence', 144))
        .itemOutputs('minecraft:nether_star')
        .duration(6)
        .EUt(GTValues.VA[GTValues.EV])

    // added rotor holder tiers
    allthemods.shaped('gtceu:uhv_uhv_rotor_holder', ['ABA', 'BCB', 'ABA'], {
        A: 'gtceu:small_naquadah_alloy_gear',
        B: 'gtceu:neutronium_gear',
        C: 'gtceu:uhv_machine_hull'
    }).id('allthemods:uhv_rotor_holder')

    allthemods.shaped('gtceu:uev_uev_rotor_holder', ['ABA', 'BCB', 'ABA'], {
        A: 'gtceu:small_unobtronium_gear',
        B: 'gtceu:vibtronium_gear',
        C: 'gtceu:alltheneutronium_block'
    }).id('allthemods:uev_rotor_holder')

    allthemods.shaped('gtceu:uiv_uiv_rotor_holder', ['ABA', 'BCB', 'ABA'], {
        A: 'gtceu:small_vibtronium_gear',
        B: 'gtceu:alltheneutronium_gear',
        C: 'gtceu:unobtronium_block'
    }).id('allthemods:uiv_rotor_holder')

    // added rotor holder tier dusts
    allthemods.recipes.gtceu.mixer('alltheneutronium_dust')
        .itemInputs('allthemodium:allthemodium_dust', '2x gtceu:neutronium_dust')
        .itemOutputs('gtceu:alltheneutronium_dust')
        .duration(1200)
        .EUt(GTValues.VA[GTValues.ZPM])
    
    allthemods.recipes.gtceu.mixer('vibtronium_dust')
        .itemInputs('2x allthemodium:vibranium_dust', '3x gtceu:alltheneutronium_dust')
        .itemOutputs('gtceu:vibtronium_dust')
        .duration(600)
        .EUt(GTValues.VA[GTValues.UV])

    allthemods.recipes.gtceu.mixer('unobtronium_dust')
        .itemInputs('3x allthemodium:unobtainium_dust', '4x gtceu:vibtronium_dust')
        .itemOutputs('gtceu:unobtronium_dust')
        .duration(900)
        .EUt(GTValues.VA[GTValues.UV])

    // ALCR
    allthemods.recipes.gtceu.assembly_line('advanced_large_chemical_reactor')
        .itemInputs('gtceu:large_chemical_reactor', '3x #gtceu:circuits/iv', '15x gtceu:nitinol_plate', '4x gtceu:platinum_single_cable')
        .itemOutputs('gtceu:advanced_large_chemical_reactor')
        .inputFluids(
            Fluid.of('gtceu:copper', 4608),
            Fluid.of('gtceu:tin', 4608),
            Fluid.of('gtceu:soldering_alloy', 2304),
            Fluid.of('gtceu:lubricant', 8000)
        )
        .duration(500)
        .scannerResearch(Item.of('gtceu:large_chemical_reactor'))
        .EUt(GTValues.VA[GTValues.IV])

    // NeoCube
    allthemods.recipes.gtceu.assembly_line('neocube')
        .itemInputs('gtceu:assembly_line', '4x #gtceu:circuits/uv', '9x gtceu:naquadah_alloy_plate', '16x gtceu:enriched_naquadah_trinium_europium_duranide_single_wire', '2x gtceu:zpm_field_generator')
        .itemOutputs('gtceu:neocube')
        .inputFluids(
            Fluid.of('gtceu:lubricant', 4000),
            Fluid.of('gtceu:soldering_alloy', 2304)
        )
        .duration(500)
        .stationResearch(b => b.researchStack(Item.of('gtceu:assembly_line')).CWUt(96).EUt(GTValues.VA[GTValues.UV]))
        .EUt(GTValues.VA[GTValues.ZPM])

    // Ore Processing Plant
    allthemods.recipes.gtceu.assembly_line('ore_processing_plant')
        .itemInputs('2x gtceu:large_maceration_tower', 'gtceu:large_chemical_bath', 'gtceu:large_centrifuge', 'gtceu:large_sifting_funnel', '8x #gtceu:circuits/zpm', '4x gtceu:zpm_robot_arm', '8x gtceu:zpm_electric_piston', '16x gtceu:zpm_electric_motor', '4x gtceu:zpm_fluid_regulator')
        .itemOutputs('gtceu:ore_processing_plant')
        .inputFluids(
            Fluid.of('gtceu:lubricant', 4000),
            Fluid.of('gtceu:soldering_alloy', 2304)
        )
        .duration(500)
        .stationResearch(b => b.researchStack(Item.of('gtceu:large_maceration_tower')).CWUt(16).EUt(GTValues.VA[GTValues.LuV]))
        .EUt(GTValues.VA[GTValues.ZPM])

    // molten piglich heart
    allthemods.recipes.gtceu.extractor('molten_piglich_heart')
        .itemInputs('allthemodium:piglich_heart')
        .outputFluids(Fluid.of('gtceu:molten_piglich_heart', 144))
        .duration(12500)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.extractor('molten_piglich_heart_block')
        .itemInputs('allthemodium:piglich_heart_block')
        .outputFluids(Fluid.of('gtceu:molten_piglich_heart', 1296))
        .duration(101250)
        .EUt(GTValues.VA[GTValues.LV])
    
    // atmium vib unob alloys
    allthemods.recipes.gtceu.chemical_reactor('unobtainium_allthemodium_alloy_ingot')
        .itemInputs(['allthemodium:allthemodium_ingot', 'allthemodium:unobtainium_ingot'])
        .inputFluids(Fluid.of('gtceu:molten_piglich_heart', 144))
        .itemOutputs('allthemodium:unobtainium_allthemodium_alloy_ingot')
        .duration(7800000)
        .EUt(GTValues.VA[GTValues.LV])
    
    allthemods.recipes.gtceu.chemical_reactor('unobtainium_allthemodium_alloy_block')
        .itemInputs(['allthemodium:allthemodium_block', 'allthemodium:unobtainium_block'])
        .inputFluids(Fluid.of('gtceu:molten_piglich_heart', 1296))
        .itemOutputs('allthemodium:unobtainium_allthemodium_alloy_block')
        .duration(63180000)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.chemical_reactor('unobtainium_vibranium_alloy_ingot')
        .itemInputs(['allthemodium:vibranium_ingot', 'allthemodium:unobtainium_ingot'])
        .inputFluids(Fluid.of('gtceu:molten_piglich_heart', 144))
        .itemOutputs('allthemodium:unobtainium_vibranium_alloy_ingot')
        .duration(7800000)
        .EUt(GTValues.VA[GTValues.LV])
    
    allthemods.recipes.gtceu.chemical_reactor('unobtainium_vibranium_alloy_block')
        .itemInputs(['allthemodium:vibranium_block', 'allthemodium:unobtainium_block'])
        .inputFluids(Fluid.of('gtceu:molten_piglich_heart', 1296))
        .itemOutputs('allthemodium:unobtainium_vibranium_alloy_block')
        .duration(63180000)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.chemical_reactor('vibranium_allthemodium_alloy_ingot')
        .itemInputs(['allthemodium:allthemodium_ingot', 'allthemodium:vibranium_ingot'])
        .inputFluids(Fluid.of('gtceu:molten_piglich_heart', 144))
        .itemOutputs('allthemodium:vibranium_allthemodium_alloy_ingot')
        .duration(7800000)
        .EUt(GTValues.VA[GTValues.LV])
    
    allthemods.recipes.gtceu.chemical_reactor('vibranium_allthemodium_alloy_block')
        .itemInputs(['allthemodium:allthemodium_block', 'allthemodium:vibranium_block'])
        .inputFluids(Fluid.of('gtceu:molten_piglich_heart', 1296))
        .itemOutputs('allthemodium:vibranium_allthemodium_alloy_block')
        .duration(63180000)
        .EUt(GTValues.VA[GTValues.LV])

    // Ad Astra Plates
    try {
    allthemods.recipes.gtceu.bender('desh_plate')
        .itemInputs('ad_astra:desh_ingot')
        .circuit(1)
        .itemOutputs('ad_astra:desh_plate')
        .duration(100)
        .EUt(24)

    allthemods.recipes.gtceu.bender('ostrum_plate')
        .itemInputs('ad_astra:ostrum_ingot')
        .circuit(1)
        .itemOutputs('ad_astra:ostrum_plate')
        .duration(100)
        .EUt(24)

    allthemods.recipes.gtceu.bender('calorite_plate')
        .itemInputs('ad_astra:calorite_ingot')
        .circuit(1)
        .itemOutputs('ad_astra:calorite_plate')
        .duration(100)
        .EUt(24)
    } catch (e) {
        console.error('[gtceu.js] Ad Astra plate recipes failed (is Ad Astra loaded?): ' + e)
    }

    // Rock Breaker recipes for End Stone and Netherrack
    allthemods.recipes.gtceu.rock_breaker('netherrack')
        .notConsumableItem('minecraft:netherrack')
        .itemOutputs('minecraft:netherrack')
        .addDataString('fluidA', 'minecraft:lava')
        .addDataString('fluidB', 'minecraft:water')
        .duration(16)
        .EUt(GTValues.VA[GTValues.EV])

    allthemods.recipes.gtceu.rock_breaker('end_stone')
        .notConsumableItem('minecraft:end_stone')
        .itemOutputs('minecraft:end_stone')
        .addDataString('fluidA', 'minecraft:lava')
        .addDataString('fluidB', 'minecraft:water')
        .duration(16)
        .EUt(GTValues.VA[GTValues.IV])

    // fluix, sky steel dust, and shattered singularity maceration
    allthemods.recipes.gtceu.macerator('macerate_fluix')
        .itemInputs('ae2:fluix_crystal')
        .itemOutputs('ae2:fluix_dust')
        .duration(80)
        .EUt(GTValues.VA[GTValues.ULV])

    allthemods.recipes.gtceu.macerator('macerate_sky_stone')
        .itemInputs('ae2:sky_stone_block')
        .itemOutputs('ae2:sky_dust')
        .duration(80)
        .EUt(GTValues.VA[GTValues.ULV])

    allthemods.recipes.gtceu.macerator('macerate_shattered_singularity')
        .itemInputs('advanced_ae:shattered_singularity')
        .itemOutputs('advanced_ae:quantum_infused_dust')
        .duration(80)
        .EUt(GTValues.VA[GTValues.ULV])

    // AE2 charger recipe for GT certus
    allthemods.custom({
        type: "ae2:charger",
        ingredient: { item: "gtceu:certus_quartz_gem" },
        // 1.21 ItemStack codec: results key on "id", not "item". Ingredients still take "item".
        result: { id: "ae2:charged_certus_quartz_crystal" }
    })

    allthemods.recipes.gtceu.polarizer('ae2/charged_certus')
        .itemInputs('ae2:certus_quartz_crystal')
        .itemOutputs('ae2:charged_certus_quartz_crystal')
        .duration(100)
        .EUt(GTValues.VA[GTValues.LV])

    // AE2 printed circuits in forming press
    allthemods.recipes.gtceu.forming_press('ae2/printed_logic_circuit')
        .itemInputs('minecraft:gold_ingot')
        .notConsumableItem('ae2:logic_processor_press')
        .itemOutputs('ae2:printed_logic_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/universal/printed_logic_circuit')
        .itemInputs('minecraft:gold_ingot')
        .notConsumableItem('kubejs:universal_press')
        .itemOutputs('ae2:printed_logic_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/ultimate_universal/printed_logic_circuit')
        .itemInputs('minecraft:gold_ingot')
        .notConsumableItem('kubejs:ultimate_universal_press')
        .itemOutputs('ae2:printed_logic_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/printed_silicon_circuit')
        .itemInputs('ae2:silicon')
        .notConsumableItem('ae2:silicon_press')
        .itemOutputs('ae2:printed_silicon')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/universal/printed_silicon_circuit')
        .itemInputs('ae2:silicon')
        .notConsumableItem('kubejs:universal_press')
        .itemOutputs('ae2:printed_silicon')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/ultimate_universal/printed_silicon_circuit')
        .itemInputs('ae2:silicon')
        .notConsumableItem('kubejs:ultimate_universal_press')
        .itemOutputs('ae2:printed_silicon')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/printed_engineering_circuit')
        .itemInputs('minecraft:diamond')
        .notConsumableItem('ae2:engineering_processor_press')
        .itemOutputs('ae2:printed_engineering_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/universal/printed_engineering_circuit')
        .itemInputs('minecraft:diamond')
        .notConsumableItem('kubejs:universal_press')
        .itemOutputs('ae2:printed_engineering_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/ultimate_universal/printed_engineering_circuit')
        .itemInputs('minecraft:diamond')
        .notConsumableItem('kubejs:ultimate_universal_press')
        .itemOutputs('ae2:printed_engineering_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/printed_calculation_circuit')
        .itemInputs('ae2:certus_quartz_crystal')
        .notConsumableItem('ae2:calculation_processor_press')
        .itemOutputs('ae2:printed_calculation_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/universal/printed_calculation_circuit')
        .itemInputs('ae2:certus_quartz_crystal')
        .notConsumableItem('kubejs:universal_press')
        .itemOutputs('ae2:printed_calculation_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/ultimate_universal/printed_calculation_circuit')
        .itemInputs('ae2:certus_quartz_crystal')
        .notConsumableItem('kubejs:ultimate_universal_press')
        .itemOutputs('ae2:printed_calculation_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('megacells/printed_accumulation_circuit')
        .itemInputs('megacells:sky_steel_ingot')
        .notConsumableItem('megacells:accumulation_processor_press')
        .itemOutputs('megacells:printed_accumulation_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.HV])

    allthemods.recipes.gtceu.forming_press('megacells/universal/printed_accumulation_circuit')
        .itemInputs('megacells:sky_steel_ingot')
        .notConsumableItem('kubejs:universal_addon_press')
        .itemOutputs('megacells:printed_accumulation_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.HV])

    allthemods.recipes.gtceu.forming_press('megacells/ultimate_universal/printed_accumulation_circuit')
        .itemInputs('megacells:sky_steel_ingot')
        .notConsumableItem('kubejs:ultimate_universal_press')
        .itemOutputs('megacells:printed_accumulation_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.HV])

    allthemods.recipes.gtceu.forming_press('appflux/printed_energy_circuit')
        .itemInputs('appflux:charged_redstone')
        .notConsumableItem('appflux:energy_processor_press')
        .itemOutputs('appflux:printed_energy_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.MV])

    allthemods.recipes.gtceu.forming_press('appflux/universal/printed_energy_circuit')
        .itemInputs('appflux:charged_redstone')
        .notConsumableItem('kubejs:universal_addon_press')
        .itemOutputs('appflux:printed_energy_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.MV])

    allthemods.recipes.gtceu.forming_press('appflux/ultimate_universal/printed_energy_circuit')
        .itemInputs('appflux:charged_redstone')
        .notConsumableItem('kubejs:ultimate_universal_press')
        .itemOutputs('appflux:printed_energy_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.MV])

    allthemods.recipes.gtceu.forming_press('aae/printed_quantum_circuit')
        .itemInputs('advanced_ae:quantum_alloy')
        .notConsumableItem('advanced_ae:quantum_processor_press')
        .itemOutputs('advanced_ae:printed_quantum_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.HV])

    allthemods.recipes.gtceu.forming_press('aae/universal/printed_quantum_circuit')
        .itemInputs('advanced_ae:quantum_alloy')
        .notConsumableItem('kubejs:universal_addon_press')
        .itemOutputs('advanced_ae:printed_quantum_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.HV])

    allthemods.recipes.gtceu.forming_press('aae/ultimate_universal/printed_quantum_circuit')
        .itemInputs('advanced_ae:quantum_alloy')
        .notConsumableItem('kubejs:ultimate_universal_press')
        .itemOutputs('advanced_ae:printed_quantum_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.HV])

    // AE2 processors in forming press
    allthemods.recipes.gtceu.forming_press('ae2/logic_circuit')
        .itemInputs(['ae2:printed_logic_processor', 'minecraft:redstone', 'ae2:printed_silicon'])
        .itemOutputs('ae2:logic_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/engineering_circuit')
        .itemInputs(['ae2:printed_engineering_processor', 'minecraft:redstone', 'ae2:printed_silicon'])
        .itemOutputs('ae2:engineering_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('ae2/calculation_circuit')
        .itemInputs(['ae2:printed_calculation_processor', 'minecraft:redstone', 'ae2:printed_silicon'])
        .itemOutputs('ae2:calculation_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.LV])

    allthemods.recipes.gtceu.forming_press('megacells/accumulation_circuit')
        .itemInputs(['megacells:printed_accumulation_processor', 'ae2:fluix_dust', 'ae2:printed_silicon'])
        .itemOutputs('megacells:accumulation_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.HV])

    allthemods.recipes.gtceu.forming_press('appflux/energy_circuit')
        .itemInputs(['appflux:printed_energy_processor', 'minecraft:redstone', 'ae2:printed_silicon'])
        .itemOutputs('appflux:energy_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.MV])

    allthemods.recipes.gtceu.forming_press('aae/quantum_circuit')
        .itemInputs(['advanced_ae:printed_quantum_processor', 'minecraft:redstone', 'ae2:printed_silicon'])
        .itemOutputs('advanced_ae:quantum_processor')
        .duration(80)
        .EUt(GTValues.VA[GTValues.HV])

    // ATO and vanilla silk touched ore maceration recipes
    // Minecraft stone/deepslate/nether ores
    allthemods.recipes.gtceu.macerator('macerate_iron_ore')
        .itemInputs('minecraft:iron_ore')
        .itemOutputs('2x gtceu:crushed_iron_ore')
        .chancedOutput('alltheores:nickel_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_iron_ore')
        .itemInputs('minecraft:deepslate_iron_ore')
        .itemOutputs('2x gtceu:crushed_iron_ore')
        .chancedOutput('alltheores:nickel_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_coal_ore')
        .itemInputs('minecraft:coal_ore')
        .itemOutputs('4x gtceu:crushed_coal_ore')
        .chancedOutput('minecraft:coal', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_coal_ore')
        .itemInputs('minecraft:deepslate_coal_ore')
        .itemOutputs('4x gtceu:crushed_coal_ore')
        .chancedOutput('minecraft:coal', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_copper_ore')
        .itemInputs('minecraft:copper_ore')
        .itemOutputs('2x gtceu:crushed_copper_ore')
        .chancedOutput('gtceu:cobalt_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_copper_ore')
        .itemInputs('minecraft:deepslate_copper_ore')
        .itemOutputs('2x gtceu:crushed_copper_ore')
        .chancedOutput('gtceu:cobalt_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_gold_ore')
        .itemInputs('minecraft:gold_ore')
        .itemOutputs('2x gtceu:crushed_gold_ore')
        .chancedOutput('alltheores:copper_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_gold_ore')
        .itemInputs('minecraft:deepslate_gold_ore')
        .itemOutputs('2x gtceu:crushed_gold_ore')
        .chancedOutput('alltheores:copper_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_nether_gold_ore')
        .itemInputs('minecraft:nether_gold_ore')
        .itemOutputs('4x gtceu:crushed_gold_ore')
        .chancedOutput('alltheores:copper_dust', 1400)
        .chancedOutput('gtceu:netherrack_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_redstone_ore')
        .itemInputs('minecraft:redstone_ore')
        .itemOutputs('10x gtceu:crushed_redstone_ore')
        .chancedOutput('gtceu:cinnabar_gem', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_redstone_ore')
        .itemInputs('minecraft:deepslate_redstone_ore')
        .itemOutputs('10x gtceu:crushed_redstone_ore')
        .chancedOutput('gtceu:cinnabar_gem', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_emerald_ore')
        .itemInputs('minecraft:emerald_ore')
        .itemOutputs('4x gtceu:crushed_emerald_ore')
        .chancedOutput('gtceu:beryllium_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_emerald_ore')
        .itemInputs('minecraft:deepslate_emerald_ore')
        .itemOutputs('4x gtceu:crushed_emerald_ore')
        .chancedOutput('gtceu:beryllium_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_lapis_ore')
        .itemInputs('minecraft:lapis_ore')
        .itemOutputs('12x gtceu:crushed_lapis_ore')
        .chancedOutput('gtceu:lazurite_gem', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_lapis_ore')
        .itemInputs('minecraft:deepslate_lapis_ore')
        .itemOutputs('12x gtceu:crushed_lapis_ore')
        .chancedOutput('gtceu:lazurite_gem', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_diamond_ore')
        .itemInputs('minecraft:diamond_ore')
        .itemOutputs('2x gtceu:crushed_diamond_ore')
        .chancedOutput('gtceu:graphite_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_diamond_ore')
        .itemInputs('minecraft:deepslate_diamond_ore')
        .itemOutputs('2x gtceu:crushed_diamond_ore')
        .chancedOutput('gtceu:graphite_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_nether_quartz_ore')
        .itemInputs('minecraft:nether_quartz_ore')
        .itemOutputs('8x gtceu:crushed_nether_quartz_ore')
        .chancedOutput('gtceu:quartzite_gem', 1400)
        .chancedOutput('gtceu:netherrack_dust', 6700)
        .duration(400)
        .EUt(2)

    // ATO Other Ores - DROPPED IN THE PORT. AllTheOres 3.2.0 in ATM10 has no quartz or redstone
    // "other" ore (vanilla covers both), so ATM9's macerate_other_quartz_ore and
    // macerate_other_redstone_ore had no input item and aborted the whole recipes callback here,
    // taking every recipe below this line with them. The other 17 other_* ores all still exist.

    // ATO stone/deepslate/nether/end ores
    allthemods.recipes.gtceu.macerator('macerate_aluminum_ore')
        .itemInputs('alltheores:aluminum_ore')
        .itemOutputs('2x gtceu:crushed_aluminium_ore')
        .chancedOutput('gtceu:bauxite_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_aluminum_ore')
        .itemInputs('alltheores:deepslate_aluminum_ore')
        .itemOutputs('2x gtceu:crushed_aluminium_ore')
        .chancedOutput('gtceu:bauxite_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_nether_aluminum_ore')
        .itemInputs('alltheores:nether_aluminum_ore')
        .itemOutputs('4x gtceu:crushed_aluminium_ore')
        .chancedOutput('gtceu:bauxite_dust', 1400)
        .chancedOutput('gtceu:netherrack_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_lead_ore')
        .itemInputs('alltheores:lead_ore')
        .itemOutputs('2x gtceu:crushed_lead_ore')
        .chancedOutput('alltheores:silver_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_lead_ore')
        .itemInputs('alltheores:deepslate_lead_ore')
        .itemOutputs('2x gtceu:crushed_lead_ore')
        .chancedOutput('alltheores:silver_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_nether_lead_ore')
        .itemInputs('alltheores:nether_lead_ore')
        .itemOutputs('4x gtceu:crushed_lead_ore')
        .chancedOutput('alltheores:silver_dust', 1400)
        .chancedOutput('gtceu:netherrack_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_nickel_ore')
        .itemInputs('alltheores:nickel_ore')
        .itemOutputs('2x gtceu:crushed_nickel_ore')
        .chancedOutput('gtceu:cobalt_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_nickel_ore')
        .itemInputs('alltheores:deepslate_nickel_ore')
        .itemOutputs('2x gtceu:crushed_nickel_ore')
        .chancedOutput('gtceu:cobalt_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_nether_nickel_ore')
        .itemInputs('alltheores:nether_nickel_ore')
        .itemOutputs('4x gtceu:crushed_nickel_ore')
        .chancedOutput('gtceu:cobalt_dust', 1400)
        .chancedOutput('gtceu:netherrack_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_platinum_ore')
        .itemInputs('alltheores:platinum_ore')
        .itemOutputs('2x gtceu:crushed_platinum_ore')
        .chancedOutput('alltheores:nickel_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_platinum_ore')
        .itemInputs('alltheores:deepslate_platinum_ore')
        .itemOutputs('2x gtceu:crushed_platinum_ore')
        .chancedOutput('alltheores:nickel_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_nether_platinum_ore')
        .itemInputs('alltheores:nether_platinum_ore')
        .itemOutputs('4x gtceu:crushed_platinum_ore')
        .chancedOutput('alltheores:nickel_dust', 1400)
        .chancedOutput('gtceu:netherrack_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_silver_ore')
        .itemInputs('alltheores:silver_ore')
        .itemOutputs('2x gtceu:crushed_silver_ore')
        .chancedOutput('alltheores:lead_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_silver_ore')
        .itemInputs('alltheores:deepslate_silver_ore')
        .itemOutputs('2x gtceu:crushed_silver_ore')
        .chancedOutput('alltheores:lead_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_nether_silver_ore')
        .itemInputs('alltheores:nether_silver_ore')
        .itemOutputs('4x gtceu:crushed_silver_ore')
        .chancedOutput('alltheores:lead_dust', 1400)
        .chancedOutput('gtceu:netherrack_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_tin_ore')
        .itemInputs('alltheores:tin_ore')
        .itemOutputs('2x gtceu:crushed_tin_ore')
        .chancedOutput('alltheores:iron_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_tin_ore')
        .itemInputs('alltheores:deepslate_tin_ore')
        .itemOutputs('2x gtceu:crushed_tin_ore')
        .chancedOutput('alltheores:iron_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_nether_tin_ore')
        .itemInputs('alltheores:nether_tin_ore')
        .itemOutputs('4x gtceu:crushed_tin_ore')
        .chancedOutput('alltheores:iron_dust', 1400)
        .chancedOutput('gtceu:netherrack_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_ruby_ore')
        .itemInputs('alltheores:ruby_ore')
        .itemOutputs('2x gtceu:crushed_ruby_ore')
        .chancedOutput('gtceu:chromium_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_ruby_ore')
        .itemInputs('alltheores:deepslate_ruby_ore')
        .itemOutputs('2x gtceu:crushed_ruby_ore')
        .chancedOutput('gtceu:chromium_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_sapphire_ore')
        .itemInputs('alltheores:sapphire_ore')
        .itemOutputs('2x gtceu:crushed_sapphire_ore')
        .chancedOutput('alltheores:aluminum_dust', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_deepslate_sapphire_ore')
        .itemInputs('alltheores:deepslate_sapphire_ore')
        .itemOutputs('2x gtceu:crushed_sapphire_ore')
        .chancedOutput('alltheores:aluminum_dust', 1400)
        .chancedOutput('gtceu:deepslate_dust', 6700)
        .duration(400)
        .EUt(2)

    allthemods.recipes.gtceu.macerator('macerate_salt_ore')
        .itemInputs('railcraft:saltpeter_ore')
        .itemOutputs('4x gtceu:crushed_salt_ore')
        .chancedOutput('gtceu:rock_salt_gem', 1400)
        .chancedOutput('gtceu:stone_dust', 6700)
        .duration(400)
        .EUt(2)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
