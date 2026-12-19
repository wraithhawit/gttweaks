package com.wraithhawit.gttweaks.mixin;

import com.wraithhawit.gttweaks.SlotAmountScope;

import brachy.modularui.integration.emi.EmiRecipeViewerSlot;
import brachy.modularui.integration.recipeviewer.entry.EntryList;
import brachy.modularui.screen.viewport.ModularGuiContext;
import brachy.modularui.theme.WidgetThemeEntry;
import com.llamalad7.mixinextras.injector.wrapmethod.WrapMethod;
import com.llamalad7.mixinextras.injector.wrapoperation.Operation;
import com.llamalad7.mixinextras.injector.wrapoperation.WrapOperation;
import dev.emi.emi.api.widget.SlotWidget;
import net.minecraft.client.gui.screens.inventory.tooltip.ClientTooltipComponent;
import net.minecraft.network.chat.Component;
import net.minecraft.world.item.ItemStack;

import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.Shadow;
import org.spongepowered.asm.mixin.injection.At;

import java.util.ArrayList;
import java.util.List;

/**
 * GregTech's recipe slots in EMI: marks them for {@link EmiAmountFitMixin}, and puts the exact item
 * count in the tooltip. EMI's item tooltip has no count, so a shortened one could not be read back.
 */
@Mixin(value = EmiRecipeViewerSlot.class, remap = false)
public abstract class EmiRecipeSlotAmountMixin {

    @Shadow
    private EntryList<?> value;

    @WrapMethod(method = "draw")
    private void gttweaks$markSlot(ModularGuiContext context, WidgetThemeEntry<?> theme,
                                   Operation<Void> original) {
        final boolean outer = SlotAmountScope.active;
        SlotAmountScope.active = true;
        try {
            original.call(context, theme);
        } finally {
            SlotAmountScope.active = outer;
        }
    }

    @WrapOperation(method = "lambda$new$0", at = @At(value = "INVOKE",
            target = "Ldev/emi/emi/api/widget/SlotWidget;getTooltip(II)Ljava/util/List;"))
    private List<ClientTooltipComponent> gttweaks$exactAmount(SlotWidget slot, int mouseX, int mouseY,
                                                              Operation<List<ClientTooltipComponent>> original) {
        final List<ClientTooltipComponent> lines = original.call(slot, mouseX, mouseY);
        if (value == null || value.getType() != ItemStack.class || lines.isEmpty()) {
            return lines;
        }
        final long amount = slot.getStack().getAmount();
        if (amount < 1000) {
            return lines;
        }
        final List<ClientTooltipComponent> withAmount = new ArrayList<>(lines);
        withAmount.add(1, ClientTooltipComponent.create(Component
                .translatable("gttweaks.recipe_viewer.amount", String.format("%,d", amount))
                .getVisualOrderText()));
        return withAmount;
    }
}
