export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed",
      matches: []
    });
  }

  const apiKey = process.env.API_FOOTBALL_KEY;

  if (!apiKey) {
    return res.status(503).json({
      error: "Football API key is not configured",
      matches: []
    });
  }

  try {
    const response = await fetch(
      "https://v3.football.api-sports.io/fixtures?live=all",
      {
        headers: {
          "x-apisports-key": apiKey
        }
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Football provider request failed",
        matches: []
      });
    }

    const result = await response.json();

    const matches = (result.response || []).map((item) => {
      const code = item.fixture.status.short;

      const finished = ["FT", "AET", "PEN"].includes(code);
      const live = [
        "1H", "HT", "2H", "ET", "BT",
        "P", "LIVE", "INT"
      ].includes(code);

      return {
        id: item.fixture.id,
        league: item.league.name,
        home: item.teams.home.name,
        away: item.teams.away.name,
        hs: item.goals.home ?? 0,
        as: item.goals.away ?? 0,
        status: finished ? "FINISHED" : live ? "LIVE" : "UPCOMING",
        minute: item.fixture.status.elapsed
          ? `${item.fixture.status.elapsed}'`
          : "",
        venue: item.fixture.venue.name || "Venue unavailable"
      };
    });

    return res.status(200).json({ matches });
  } catch (error) {
    return res.status(500).json({
      error: "Unable to retrieve football matches",
      matches: []
    });
  }
}
