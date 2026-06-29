import { describe, it, expect } from "vitest";
import { getMachineStats, isTemperatureHigh } from "./index";
import { Machine } from "@/types";

describe("Utils", () => {
  describe("getMachineStats", () => {
    it("should calculate correct stats based on machine array", () => {
      const machines = [
        { id: "1", status: "online", attentionRequired: false },
        { id: "2", status: "offline", attentionRequired: true },
        { id: "3", status: "online", attentionRequired: true },
      ] as Machine[];

      const stats = getMachineStats(machines);
      expect(stats.total).toBe(3);
      expect(stats.online).toBe(2);
      expect(stats.offline).toBe(1);
      expect(stats.attention).toBe(2);
    });
  });

  describe("isTemperatureHigh", () => {
    it("should return true for temperature > 8", () => {
      expect(isTemperatureHigh(9)).toBe(true);
      expect(isTemperatureHigh(8.1)).toBe(true);
    });

    it("should return false for temperature <= 8", () => {
      expect(isTemperatureHigh(8)).toBe(false);
      expect(isTemperatureHigh(7)).toBe(false);
      expect(isTemperatureHigh(-5)).toBe(false);
    });
  });
});
