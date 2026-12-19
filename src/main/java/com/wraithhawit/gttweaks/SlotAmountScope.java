package com.wraithhawit.gttweaks;

/** True while a ModularUI recipe slot is drawing its EMI stack. Render thread only. */
public final class SlotAmountScope {

    public static boolean active;

    private SlotAmountScope() {}
}
