
// priority: 90

GTCEuStartupEvents.registry('gtceu:world_gen_layer', event => {
    const $WorldGeneratorUtils = Java.loadClass('com.gregtechceu.gtceu.api.data.worldgen.WorldGeneratorUtils')
    const $ResourceKey = Java.loadClass('net.minecraft.resources.ResourceKey')
    const $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
    const $Registries = Java.loadClass('net.minecraft.core.registries.Registries')
    const $ArrayList = Java.loadClass('java.util.ArrayList')

    const dimensionKey = id =>
        $ResourceKey.create($Registries.DIMENSION, $ResourceLocation.parse(id))

    const layers = [
        { target: '#minecraft:stone_ore_replaceables',     id: 'kubejs:mining_stone',      home: 'minecraft:overworld' },
        { target: '#minecraft:deepslate_ore_replaceables', id: 'kubejs:mining_deepslate',  home: 'minecraft:overworld' },
        { target: '#minecraft:nether_carver_replaceables', id: 'kubejs:mining_netherrack', home: 'minecraft:the_nether' },
        { target: $WorldGeneratorUtils.END_ORE_REPLACEABLES, id: 'kubejs:mining_endstone', home: 'minecraft:the_end' }
    ]

    layers.forEach(spec => {
        const dimensions = new $ArrayList()
        dimensions.add(dimensionKey(spec.home))
        dimensions.add(dimensionKey('allthemodium:mining'))

        const layer = event.create($ResourceLocation.parse(spec.id))

        layer.targets(spec.target)
        layer.dimensions(dimensions)
    })

    console.info(`[mining-dim] registered ${layers.length} world gen layers`)
})
