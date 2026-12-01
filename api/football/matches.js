
export default async function handler(req, res) {
  try {
    const API =
      "https://www.thesportsdb.com/api/v1/json/123/eventsday.php";

    // Get yesterday, today and tomorrow's football fixtures.
    const dates = [-1, 0, 1].map((offset) => {
      const date = new Date();
      date.setUTCDate(date.getUTCDate() + offset);
      return date.toISOString().slice(0, 10);
    });

    const responses = await Promise.all(
      dates.map(async (day) => {
        const response = await fetch(
          `${API}?d=${day}&s=Soccer`
        );

        if (!response.ok) {
          throw new Error("TheSportsDB request failed");
        }

        return response.json();
      })
    );

    const events = responses.flatMap(
      (data) => data.events || []
    );

    const uniqueEvents = Array.from(
      new Map(events.map((event) => [event.idEvent, event])).values()
    );

    const matches = uniqueEvents.map((event) => {
      const finished =
        String(event.strStatus || "")
          .toLowerCase()
          .includes("finished");

      return {
        id: event.idEvent,
        league: event.strLeague || "Football",
        home: event.strHomeTeam || "Home",
        away: event.strAwayTeam || "Away",
        hs: event.intHomeScore == null
          ? null
          : Number(event.intHomeScore),
        as: event.intAwayScore == null
          ? null
          : Number(event.intAwayScore),
        status: finished ? "FINISHED" : "UPCOMING",
        minute: "",
        venue: event.strVenue || "",
        date: event.dateEvent || "",
        time: event.strTime || ""
      };
    });

    matches.sort((a, b) =>
      `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
    );

    res.setHeader(
      "Cache-Control",
      "s-maxage=300, stale-while-revalidate=600"
    );

    return res.status(200).json({
      source: "TheSportsDB Free API",
      matches
    });
  } catch (error) {
    console.error("Football API error:", error);

    return res.status(500).json({
      error: "Unable to load football fixtures",
      matches: []
    });
  }
}
