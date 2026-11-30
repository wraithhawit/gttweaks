package com.wraithhawit.gttweaks.mixin;

import com.gregtechceu.gtceu.api.recipe.gui.GTRecipeTypeUILayout;

import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.Mutable;
import org.spongepowered.asm.mixin.gen.Accessor;

@Mixin(GTRecipeTypeUILayout.class)
public interface RecipeTypeLayoutAccessor {

    @Mutable
    @Accessor("customUIBuilder")
    void gttweaks$setCustomUIBuilder(
            GTRecipeTypeUILayout.CustomRecipeUIBuilder builder
    );
}
