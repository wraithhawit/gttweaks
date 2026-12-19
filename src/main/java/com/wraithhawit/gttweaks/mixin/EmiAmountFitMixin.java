package com.wraithhawit.gttweaks.mixin;

import com.wraithhawit.gttweaks.SlotAmountScope;
import com.wraithhawit.gttweaks.SlotAmountText;

import com.mojang.blaze3d.vertex.PoseStack;
import dev.emi.emi.EmiRenderHelper;
import dev.emi.emi.runtime.EmiDrawContext;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.network.chat.Component;

import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

/**
 * Keeps large item counts inside their slot on GregTech's EMI recipe pages.
 *
 * <p>EMI writes a count at full size starting at {@code x + 17 - min(14, width)}, so everything past
 * two digits runs to the right, over the next slot. A comb processor recipe with 40960 and 103840 of
 * two outputs side by side was unreadable (reported by lavasurf, 2026-12-19). Only ModularUI's slots
 * are changed: EMI's recipe tree also calls this method and lays its nodes out for the full width.
 */
@Mixin(value = EmiRenderHelper.class, remap = false)
public abstract class EmiAmountFitMixin {

    @Inject(method = "renderAmount", at = @At("HEAD"), cancellable = true)
    private static void gttweaks$fitToSlot(EmiDrawContext context, int x, int y, Component amount,
                                           CallbackInfo ci) {
        if (!SlotAmountScope.active) {
            return;
        }
        final Font font = Minecraft.getInstance().font;
        final String text = amount.getString();
        if (font.width(text) <= 14) {
            return; // EMI already right-aligns these
        }
        final SlotAmountText.Fit fit = SlotAmountText.fit(text, font::width);
        if (fit == null) {
            return;
        }
        context.push();
        final PoseStack pose = context.matrices();
        pose.translate(x + fit.x(), y + fit.y(), 200);
        pose.scale(fit.scale(), fit.scale(), 1);
        context.drawTextWithShadow(Component.literal(fit.text()), 0, 0, -1);
        context.pop();
        ci.cancel();
    }
}
