// The only settings file. Change these once when the site goes live.
window.CONFIG = {
  // Where the list of places comes from. Later: the "Publish to web > CSV" link of the Google Sheet.
  // Colour scheme: lotus, ibis, peafowl, dolphin, sarus, leopard or gibbon.
  palette: "lotus",
  // Shows the "Colour schemes" button so you can compare. Set to false before going live.
  showPalettePicker: false,
  places: "places.csv",
  // Where the "Good to know" tips come from. Later: the CSV link of the tips tab.
  tips: "tips.csv",
  // Google Form for "Suggest a place". Leave action empty until the form exists.
  form: {
    // "Suggest a Place" Google Form (answers arrive in the form's Responses tab / linked sheet)
    action: "https://docs.google.com/forms/d/e/1FAIpQLSeJvT-8naZ7i79SpCDbHKirdSPCk3hagpBJyVanw2LcBq9Bow/formResponse",
    fields: { name: "entry.596392496", category: "entry.1575864993", link: "entry.1510083093", tip: "entry.1179454290", who: "entry.1555650383" },
    // must match the form's dropdown options exactly
    categories: ["Temples & Culture","Spa & massage","Markets & shopping","Museums & activities","Food & cafés","Nature & outdoors","Tours & Transport","History","Bars","Beaches & islands","Stays"]
  }
};
