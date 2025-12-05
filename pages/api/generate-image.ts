import { ImageProps } from "@/interfaces";
import { useState } from "react";

export default function useFetchData<T, R>() {
  const [isLoading, setIsLoading] = useState(false);
  const [responseData, setResponseData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<ImageProps[]>([]);

  const fetchData = async (endpoint: string, body: R) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Fetch failed");
      const result: T = await res.json();
      setResponseData(result);
      setGeneratedImages((prev) => [
        ...prev,
        { imageUrl: (result as any).message, prompt: (body as any).prompt },
      ]);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, responseData, error, fetchData, generatedImages };
}