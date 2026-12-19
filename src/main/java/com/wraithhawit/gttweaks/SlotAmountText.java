package com.wraithhawit.gttweaks;

import java.util.Locale;
import java.util.function.ToIntFunction;

/**
 * Decides how an item count is written in an 18 px recipe viewer slot, for
 * {@code EmiAmountFitMixin}. Kept free of Minecraft classes so it can be tested.
 *
 * <p>The numbers follow GregTech's own fluid amounts in the same slots
 * ({@code ContentOverlay.drawFluidAmount}): half size, shortened when still too wide.
 */
public final class SlotAmountText {

    /** Room for the glyphs: the 16 px item plus the 1 px vanilla counts hang over its right edge. */
    static final int MAX_INK = 17;
    static final float SMALL = 0.5F;
    private static final String[] SUFFIXES = {"", "k", "M", "G", "T", "P", "E"};

    /** @param ink width of the glyphs at full size, without the font's trailing 1 px gap */
    public record Fit(String text, float scale, int ink) {
        /** Offset of the text from the item's left edge, so that it ends where vanilla counts end. */
        public float x() {
            return MAX_INK - ink * scale;
        }

        /** Offset from the item's top edge; 9 at full size, as EMI draws it. */
        public float y() {
            return 17 - 8 * scale;
        }
    }

    private SlotAmountText() {}

    /** Null when the text is not a plain count, which the caller should draw as before. */
    public static Fit fit(String text, ToIntFunction<String> fontWidth) {
        final long amount;
        try {
            amount = Long.parseLong(text);
        } catch (NumberFormatException e) {
            return null;
        }
        if (amount < 0) {
            return null;
        }
        final int ink = fontWidth.applyAsInt(text) - 1;
        if (ink <= MAX_INK) {
            return new Fit(text, 1.0F, ink);
        }
        if (ink * SMALL <= MAX_INK) {
            return new Fit(text, SMALL, ink);
        }
        final String shortened = shorten(amount);
        final int shortInk = fontWidth.applyAsInt(shortened) - 1;
        // Only a resource pack with a wide font gets past half size here.
        return new Fit(shortened, Math.min(SMALL, (float) MAX_INK / shortInk), shortInk);
    }

    /** Four significant digits, rounded down so a slot never claims more than the recipe has. */
    static String shorten(long amount) {
        int group = 0;
        long unit = 1;
        while (group < SUFFIXES.length - 1 && amount / unit >= 1000) {
            unit *= 1000;
            group++;
        }
        final long whole = amount / unit;
        if (group == 0) {
            return Long.toString(whole);
        }
        final int decimals = 4 - Long.toString(whole).length();
        String fraction = String.format(Locale.ROOT, "%03d", (amount % unit) / (unit / 1000)).substring(0, decimals);
        while (fraction.endsWith("0")) {
            fraction = fraction.substring(0, fraction.length() - 1);
        }
        return whole + (fraction.isEmpty() ? "" : "." + fraction) + SUFFIXES[group];
    }
}
