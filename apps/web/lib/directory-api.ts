const apiBase = () =>
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export type CountrySummary = { code: string; name: string };
export type CitySummary = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
};

export type CityDetail = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  countryCode: string;
  countryName: string;
  center: { type: "Point"; coordinates: [number, number] };
  bounds: unknown | null;
};

export type GuideItem = {
  id: string;
  type: string;
  title: string;
  description: string | null;
  businessId: string | null;
  location: { type: "Point"; coordinates: [number, number] } | null;
  addressLabel: string | null;
};

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json() as Promise<T>;
}

export async function fetchCountries(init?: RequestInit): Promise<CountrySummary[]> {
  const res = await fetch(`${apiBase()}/v1/directory/countries`, {
    ...init,
    next: { revalidate: 300 },
  });
  const data = await parseJson<{ items: CountrySummary[] }>(res);
  return data.items;
}

export async function fetchCitiesByCountry(
  countryCode: string,
  init?: RequestInit,
): Promise<CitySummary[]> {
  const res = await fetch(
    `${apiBase()}/v1/directory/countries/${encodeURIComponent(countryCode)}/cities`,
    { ...init, next: { revalidate: 120 } },
  );
  const data = await parseJson<{ items: CitySummary[] }>(res);
  return data.items;
}

export async function fetchCityBySlug(
  countryCode: string,
  citySlug: string,
  init?: RequestInit,
): Promise<CityDetail> {
  const res = await fetch(
    `${apiBase()}/v1/directory/cities/by-slug/${encodeURIComponent(countryCode)}/${encodeURIComponent(citySlug)}`,
    { ...init, next: { revalidate: 120 } },
  );
  return parseJson<CityDetail>(res);
}

export async function fetchGuideItems(
  cityId: string,
  init?: RequestInit,
): Promise<{ items: GuideItem[]; nextCursor: string | null }> {
  const q = new URLSearchParams({ limit: "200" });
  const res = await fetch(
    `${apiBase()}/v1/directory/cities/${cityId}/guide-items?${q}`,
    { ...init, next: { revalidate: 60 } },
  );
  return parseJson(res);
}

export type GuideSearchResponse = {
  reply: string;
  items: Array<{ id: string; type: string; title: string }>;
  sessionId: string;
};

export async function postGuideSearch(
  cityId: string,
  body: { message: string; sessionId?: string; locale?: string },
): Promise<GuideSearchResponse> {
  const res = await fetch(
    `${apiBase()}/v1/directory/cities/${cityId}/guide-search`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
  );
  return parseJson(res);
}
