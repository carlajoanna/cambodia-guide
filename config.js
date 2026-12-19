// The only settings file. Change these once when the site goes live.
window.CONFIG = {
  // Where the list of places comes from. Later: the "Publish to web > CSV" link of the Google Sheet.
  // Colour scheme: lotus, ibis, peafowl, dolphin, sarus, leopard or gibbon.
  palette: "lotus",
  // Shows the "Colour schemes" button so you can compare. Set to false before going live.
  showPalettePicker: false,
  places: "places.csv",
  // Order of the categories in filters and legends (others go at the end).
  categoryOrder: ["Temples & heritage","History & museums","Nature","Beaches & islands","Activities & shows","Boat trips","Food & cafés","Bars & nightlife","Spas","Shopping","Stays"],
  // Where the "Good to know" tips come from. Later: the CSV link of the tips tab.
  tips: "tips.csv",
  // Google Form for "Suggest a place". Leave action empty until the form exists.
  form: {
    // "Suggest a Place" Google Form (answers arrive in the form's Responses tab / linked sheet)
    action: "https://docs.google.com/forms/d/e/1FAIpQLSeJvT-8naZ7i79SpCDbHKirdSPCk3hagpBJyVanw2LcBq9Bow/formResponse",
    fields: { name: "entry.596392496", category: "entry.1575864993", link: "entry.1510083093", tip: "entry.1179454290", who: "entry.1555650383" },
    // Categories shown in the form. Each one is sent to the Google Form as the option on the right
    // (the form's dropdown still has the older names). If you rename the form's options to the
    // names on the left, the right-hand side can simply be the same name.
    categories: {
      "Temples & heritage": "Temples & Culture",
      "History & museums": "History",
      "Nature": "Nature & outdoors",
      "Beaches & islands": "Beaches & islands",
      "Activities & shows": "Museums & activities",
      "Boat trips": "Tours & Transport",
      "Food & cafés": "Food & cafés",
      "Bars & nightlife": "Bars",
      "Spas": "Spa & massage",
      "Shopping": "Markets & shopping",
      "Stays": "Stays"
    }
  }
};
