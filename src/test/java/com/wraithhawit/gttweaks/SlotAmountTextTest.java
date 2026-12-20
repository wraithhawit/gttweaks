package com.wraithhawit.gttweaks;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class SlotAmountTextTest {

    /** Vanilla font advances: 6 for digits and capitals, 5 for k, 2 for the point, 4 for I. */
    private static int width(String text) {
        return text.chars().map(c -> c == '.' ? 2 : c == 'k' ? 5 : 6).sum();
    }

    private static void check(String amount, String text, float scale) {
        final SlotAmountText.Fit fit = SlotAmountText.fit(amount, SlotAmountTextTest::width);
        assertEquals(text, fit.text());
        assertEquals(scale, fit.scale());
    }

    @Test
    void exactWhileItFits() {
        check("64", "64", 1.0F);
        check("128", "128", 1.0F);
        check("1024", "1024", 0.5F);
        check("40960", "40960", 0.5F);
    }

    @Test
    void shortenedBeyondFiveDigits() {
        check("103840", "103.8k", 0.5F);
        check("100000", "100k", 0.5F);
        check("999999", "999.9k", 0.5F);
        check("1005000", "1.005M", 0.5F);
        check("2147483647", "2.147G", 0.5F);
        check(Long.toString(Long.MAX_VALUE), "9.223E", 0.5F);
    }

    @Test
    void neverLeavesTheSlot() {
        for (long n = 1; n > 0 && n < Long.MAX_VALUE / 7; n = n * 7 + 3) {
            final SlotAmountText.Fit fit = SlotAmountText.fit(Long.toString(n), SlotAmountTextTest::width);
            assertTrue(fit.x() >= 0, () -> fit.toString());
            assertEquals(fit.scale() == 1.0F ? 17.0F : 15.5F, fit.x() + fit.ink() * fit.scale(), 1e-4F);
            assertEquals(fit.scale() == 1.0F ? 9.0F : 11.0F, fit.y());
        }
        final SlotAmountText.Fit wide = SlotAmountText.fit("103840", s -> width(s) * 2);
        assertTrue(wide.x() >= -1e-4F);
    }

    @Test
    void otherTextIsLeftAlone() {
        assertNull(SlotAmountText.fit("1.5B", SlotAmountTextTest::width));
        assertNull(SlotAmountText.fit("", SlotAmountTextTest::width));
        assertNull(SlotAmountText.fit("-5", SlotAmountTextTest::width));
    }
}
