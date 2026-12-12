const BASE_URL = "https://api.restcountries.com/countries/v5";
const FIELDS =
  "names.common,names.official,codes.alpha_3,capitals,flag.url_svg,flag.description,region,subregion,population,languages,currencies,timezones";
const PAGE_SIZE = 100;

export default async () => {
  const apiKey = Netlify.env.get("RESTCOUNTRIES_API_KEY");
  if (!apiKey) {
    return Response.json({ error: "API key not set" }, { status: 500 });
  }

  const results = [];
  let offset = 0;
  let more = true;

  while (more) {
    const url = `${BASE_URL}?response_fields=${FIELDS}&limit=${PAGE_SIZE}&offset=${offset}`;
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (!response.ok) {
      return Response.json(
        { error: "Upstream request failed" },
        { status: 502 },
      );
    }
    const json = await response.json();
    results.push(...json.data.objects);
    more = json.data.meta.more;
    offset += PAGE_SIZE;
  }

  return Response.json(results);
};

export const config = { path: "/api/countries" };
