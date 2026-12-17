// ============================================================
//  EDIT THIS FILE EACH MONTH. THAT'S IT.
//  1. Drop your image into the /images folder
//  2. Add / edit the month below: topic, line, image filename
//  3. Commit. The site auto-switches on the 1st of that month.
// ============================================================

window.SANCTUM = {
  brand: "ANCIENT TRUTHS SANCTUM",
  vaultName: "THE VAULT",
  bookingPrice: "£65",
  whatsapp: "27619757042", // bookings number, no + no spaces
    accessCode: "FAWN2027", // <-- CHANGE THIS EACH MONTH, email it to paying members

  months: [
    {
      key: "2027-01",              // year-month. Goes live 1 Jan 2027
      label: "January",
      topic: "THE FAWN & THE FALSE YES",
      line: "People-pleasing, self-abandonment, and the hidden cost of keeping the peace.",
      image: "images/january.jpg", // <-- save your image with THIS name
      wallpaper: "images/wallpaper-january.jpg",
      workbook: "files/workbook-january.pdf",
      cards: [
        "images/cards/january-1.jpg",
        "images/cards/january-2.jpg",
        "images/cards/january-3.jpg",
        "images/cards/january-4.jpg",
        "images/cards/january-5.jpg",
        "images/cards/january-6.jpg",
        "images/cards/january-7.jpg"
      ],
      prompts: [
        "What happened?",
        "What did I do on autopilot?",
        "What do I want to try next time?"
      ]
    },
    {
      key: "2027-02",
      label: "February",
      topic: "EDIT ME: February topic",
      line: "EDIT ME: one line about February.",
      image: "images/february.jpg",
      prompts: [
        "What happened?",
        "What did I do on autopilot?",
        "What do I want to try next time?"
      ]
    }
    // Copy a block above for March, April... change key, label,
    // topic, line, image. Keep the comma between blocks.
  ]
};
