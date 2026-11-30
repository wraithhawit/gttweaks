package com.wraithhawit.gttweaks.mixin;

import brachy.modularui.screen.EmbedHandler;
import brachy.modularui.screen.ModularScreen;
import com.wraithhawit.gttweaks.EmbeddedScreens;

import net.minecraft.client.gui.GuiGraphics;

import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

/**
 * Ported to the pose-based {@code EmbedHandler.drawEmbed}. ModularUI now renders every open panel of
 * the embedded screen inside the host's pose, so the old per-panel {@code transform(BiConsumer)} fix
 * for dropdown menus has no call left to hook. What is kept is the part
 * {@code EmiMenuOutsideClickMixin} depends on: remembering which embedded screen is being drawn, so
 * clicks outside EMI's widget bounds still reach it and can close a menu.
 */
@Mixin(EmbedHandler.class)
public abstract class EmbedTransformAllPanelsMixin {

    @Inject(method = "drawEmbed(Lbrachy/modularui/screen/ModularScreen;Lnet/minecraft/client/gui/GuiGraphics;IIFLjava/lang/Runnable;Ljava/lang/Runnable;)V",
            at = @At("HEAD"))
    private static void gttweaks$rememberEmbedded(ModularScreen screen, GuiGraphics graphics, int mouseX,
                                                  int mouseY, float partialTick, Runnable pre, Runnable post,
                                                  CallbackInfo ci) {
        EmbeddedScreens.drawing(screen);
    }
}
