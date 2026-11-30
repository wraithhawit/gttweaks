package com.wraithhawit.gttweaks.mixin;

import com.gregtechceu.gtceu.api.multiblock.MultiPredicate;
import com.gregtechceu.gtceu.api.multiblock.predicates.BasePredicate;
import com.gregtechceu.gtceu.api.multiblock.util.ExpandablePatternHelper;
import com.gregtechceu.gtceu.api.mui.MultiblockSchemaInfo;

import com.llamalad7.mixinextras.injector.wrapoperation.Operation;
import com.llamalad7.mixinextras.injector.wrapoperation.WrapOperation;
import com.llamalad7.mixinextras.sugar.Local;
import com.mojang.logging.LogUtils;

import org.slf4j.Logger;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;

/**
 * Second half of {@link ExpandablePreviewFillMixin}'s feature (see its Javadoc for the symptom).
 * GregTech no longer routes the max-count lookup through {@code AbstractStructureHelper.getMaxCount};
 * {@code ExpandablePatternHelper.tryMaxCount} now calls {@code BasePredicate.getMaxCount()} directly,
 * so the cap is applied by wrapping those calls. Same rule as before: -1 stays unlimited, a count the
 * player picked in the preview wins, otherwise fill only to previewCount (or minCount).
 */
@Mixin(value = ExpandablePatternHelper.class, remap = false)
public abstract class ExpandablePreviewCapMixin {

    private static final Logger LOGGER = LogUtils.getLogger();

    private static boolean gttweaks$loggedOnce = false;

    @WrapOperation(method = "tryMaxCount", at = @At(value = "INVOKE", target =
            "Lcom/gregtechceu/gtceu/api/multiblock/predicates/BasePredicate;getMaxCount()I"))
    private int gttweaks$capPreviewFill(BasePredicate basePredicate, Operation<Integer> original,
                                        @Local(argsOnly = true) MultiblockSchemaInfo info,
                                        @Local(argsOnly = true) MultiPredicate predicate) {
        final int max = original.call(basePredicate);

        if (max == -1) {
            return max;
        }
        if (info.getMinMaxPreferences().contains(predicate, basePredicate)) {
            return max;
        }

        final int preview = basePredicate.getPreviewCount();
        final int capped = preview >= 0 ? preview : Math.max(basePredicate.getMinCount(), 0);

        if (capped == max) {
            return max;
        }

        if (!gttweaks$loggedOnce) {
            gttweaks$loggedOnce = true;
            LOGGER.info("[gttweaks] capping expandable preview fill: max {} -> {} "
                            + "(previewCount {}, minCount {}) for {}",
                    max, capped, preview, basePredicate.getMinCount(), basePredicate);
        }
        return capped;
    }
}
