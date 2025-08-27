import { describe, it, expect, vi, beforeEach } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";
import useWeather from "./useWeather";
import { mockWeatherData } from "@/mocks/weatherMock";

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("useWeather", () => {
  beforeEach(() => {
    mockFetch.mockReset();
  });

  it("fetches weather data successfully", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...mockWeatherData,
      }),
    });

    const { result } = renderHook(() => useWeather());
    await act(async () => {
      result.current.searchByCity("Santiago");
    });

    await waitFor(() => {
      expect(result.current.weatherData).toMatchObject(mockWeatherData);
      expect(result.current.loading).toBe(false);
    });
  });

  it("handles fetch errors", async () => {
    mockFetch.mockRejectedValueOnce(new Error("No matching location found."));

    const { result } = renderHook(() => useWeather());

    await act(async () => {
      result.current.searchByCity("InvalidCity");
    });

    await waitFor(() => {
      expect(result.current.error).toBe("No matching location found.");
      expect(result.current.loading).toBe(false);
    });
  });
});
