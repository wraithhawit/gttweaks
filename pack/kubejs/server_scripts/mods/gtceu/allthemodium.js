
ServerEvents.recipes(allthemods => {
    for (const type of ['unobtainium', 'vibranium', 'allthemodium']) {
        allthemods.recipes.gtceu.lathe('gtceu:lathe_' + type + '_to_rod')
            .itemInputs('allthemodium:' + type + '_ingot')
            .itemOutputs('2x allthemodium:' + type + '_rod')
            .duration(400)
            .EUt(16);

        allthemods.recipes.gtceu.extruder('gtceu:extrude_' + type + '_to_plate')
            .itemInputs('allthemodium:' + type + '_ingot')
            .notConsumableItem('gtceu:plate_extruder_mold')
            .itemOutputs('allthemodium:' + type + '_plate')
            .duration(192)
            .EUt(240);

        allthemods.recipes.gtceu.bender('gtceu:bend_' + type + '_to_plate')
            .circuit(1)
            .itemInputs('allthemodium:' + type + '_ingot')
            .itemOutputs('allthemodium:' + type + '_plate')
            .duration(192)
            .EUt(24);
    }
});
