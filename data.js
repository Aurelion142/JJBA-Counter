const collectionsConfig = {
  jojo: {
    name: "JoJo Manga",
    navLabel: "JoJo Manga",
    footer: "JoJo's Bizarre Adventure Hardcover Tracker",
    unit: "volumes",
    itemPrefix: "Vol.",
    fallbackIcon: "fa-book-open",
    svgPath: "M50 0 L63 35 L100 38 L72 63 L80 100 L50 79 L20 100 L28 63 L0 38 L37 35 Z",
    categories: [
      {
        id: 1,
        title: "Part 1: Phantom Blood (Hardcover)",
        color: "#ef4444",
        volumes: [
          { id: "p1-v1", title: "Vol. 1 - Jonathan Joestar", number: 1, cover: "./covers/p1-v1.jpeg" },
          { id: "p1-v2", title: "Vol. 2 - Bloodline", number: 2, cover: "./covers/p1-v2.jpeg" },
          { id: "p1-v3", title: "Vol. 3 - The Final Ripple", number: 3, cover: "./covers/p1-v3.jpeg" }
        ]
      },
      {
        id: 2,
        title: "Part 2: Battle Tendency (Hardcover)",
        color: "#10b981",
        volumes: [
          { id: "p2-v1", title: "Vol. 1 - Joseph Joestar", number: 1, cover: "./covers/p2-v1.jpeg" },
          { id: "p2-v2", title: "Vol. 2 - Caesar Zeppeli", number: 2, cover: "./covers/p2-v2.jpeg" },
          { id: "p2-v3", title: "Vol. 3 - Pillar Men", number: 3, cover: "./covers/p2-v3.jpeg" },
          { id: "p2-v4", title: "Vol. 4 - Ultimate Being", number: 4, cover: "./covers/p2-v4.jpeg" }
        ]
      },
      {
        id: 3,
        title: "Part 3: Stardust Crusaders (Hardcover)",
        color: "#6366f1",
        volumes: [
          { id: "p3-v1", title: "Vol. 1 - Jotaro Kujo", number: 1, cover: "./covers/p3-v1.jpeg" },
          { id: "p3-v2", title: "Vol. 2 - Noriaki Kakyoin", number: 2, cover: "./covers/p3-v2.jpeg" },
          { id: "p3-v3", title: "Vol. 3 - Jean Pierre Polnareff", number: 3, cover: "./covers/p3-v3.jpeg" },
          { id: "p3-v4", title: "Vol. 4 - Hol Horse", number: 4, cover: "./covers/p3-v4.jpeg" },
          { id: "p3-v5", title: "Vol. 5 - Enya the Hag", number: 5, cover: "./covers/p3-v5.jpeg" },
          { id: "p3-v6", title: "Vol. 6 - Judgment", number: 6, cover: "./covers/p3-v6.jpeg" },
          { id: "p3-v7", title: "Vol. 7 - Iggy", number: 7, cover: "./covers/p3-v7.jpeg" },
          { id: "p3-v8", title: "Vol. 8 - D'Arby the Gambler", number: 8, cover: "./covers/p3-v8.jpeg" },
          { id: "p3-v9", title: "Vol. 9 - Vanilla Ice", number: 9, cover: "./covers/p3-v9.jpeg" },
          { id: "p3-v10", title: "Vol. 10 - DIO's World", number: 10, cover: "./covers/p3-v10.jpeg" }
        ]
      },
      {
        id: 4,
        title: "Part 4: Diamond is Unbreakable (Hardcover)",
        color: "#ec4899",
        volumes: [
          { id: "p4-v1", title: "Vol. 1 - Josuke Higashikata", number: 1, cover: "./covers/p4-v1.jpeg" },
          { id: "p4-v2", title: "Vol. 2 - Okuyasu Nijimura", number: 2, cover: "./covers/p4-v2.jpeg" },
          { id: "p4-v3", title: "Vol. 3 - Koichi Hirose", number: 3, cover: "./covers/p4-v3.jpeg" },
          { id: "p4-v4", title: "Vol. 4 - Rohan Kishibe", number: 4, cover: "./covers/p4-v4.jpeg" },
          { id: "p4-v5", title: "Vol. 5 - Harvest", number: 5, cover: "./covers/p4-v5.jpeg" },
          { id: "p4-v6", title: "Vol. 6 - Yoshikage Kira", number: 6, cover: "./covers/p4-v6.jpeg" },
          { id: "p4-v7", title: "Vol. 7 - Highway Star", number: 7, cover: "./covers/p4-v7.jpeg" },
          { id: "p4-v8", title: "Vol. 8 - Stray Cat", number: 8, cover: "./covers/p4-v8.jpeg" },
          { id: "p4-v9", title: "Vol. 9 - Bites the Dust", number: 9, cover: "./covers/p4-v9.jpeg" }
        ]
      },
      {
        id: 5,
        title: "Part 5: Golden Wind (Hardcover)",
        color: "#eab308",
        volumes: [
          { id: "p5-v1", title: "Vol. 1 - Giorno Giovanna", number: 1, cover: "./covers/p5-v1.jpeg" },
          { id: "p5-v2", title: "Vol. 2 - Bruno Bucciarati", number: 2, cover: "./covers/p5-v2.jpeg" },
          { id: "p5-v3", title: "Vol. 3 - Guido Mista", number: 3, cover: "./covers/p5-v3.jpeg" },
          { id: "p5-v4", title: "Vol. 4 - Narancia Ghirga", number: 4, cover: "./covers/p5-v4.jpeg" },
          { id: "p5-v5", title: "Vol. 5 - King Crimson", number: 5, cover: "./covers/p5-v5.jpeg" },
          { id: "p5-v6", title: "Vol. 6 - Risotto Nero", number: 6, cover: "./covers/p5-v6.jpeg" },
          { id: "p5-v7", title: "Vol. 7 - Green Day", number: 7, cover: "./covers/p5-v7.jpeg" },
          { id: "p5-v8", title: "Vol. 8 - Chariot Requiem", number: 8, cover: "./covers/p5-v8.jpeg" },
          { id: "p5-v9", title: "Vol. 9 - Gold Experience Requiem", number: 9, cover: "./covers/p5-v9.jpeg" }
        ]
      },
      {
        id: 6,
        title: "Part 6: Stone Ocean (Hardcover)",
        color: "#06b6d4",
        volumes: [
          { id: "p6-v1", title: "Vol. 1 - Jolyne Cujoh", number: 1, cover: "./covers/p6-v1.jpeg" },
          { id: "p6-v2", title: "Vol. 2 - Ermes Costello", number: 2, cover: "./covers/p6-v2.jpeg" },
          { id: "p6-v3", title: "Vol. 3 - Foo Fighters", number: 3, cover: "./covers/p6-v3.jpeg" },
          { id: "p6-v4", title: "Vol. 4 - Weather Report", number: 4, cover: "./covers/p6-v4.jpeg" },
          { id: "p6-v5", title: "Vol. 5 - Punishment Ward", number: 5, cover: "./covers/p6-v5.jpeg" },
          { id: "p6-v6", title: "Vol. 6 - New Moon", number: 6, cover: "./covers/p6-v6.jpeg" },
          { id: "p6-v7", title: "Vol. 7 - Heavy Weather", number: 7, cover: "./covers/p6-v7.jpeg" },
          { id: "p6-v8", title: "Vol. 8 - C-Moon", number: 8, cover: "./covers/p6-v8.jpeg" },
          { id: "p6-v9", title: "Vol. 9 - Made in Heaven", number: 9, cover: "./covers/p6-v9.jpeg" }
        ]
      },
      {
        id: 7,
        title: "Part 7: Steel Ball Run (Hardcover)",
        color: "#f97316",
        volumes: [
          { id: "p7-v1", title: "Vol. 1 - Johnny Joestar", number: 1, cover: "./covers/p7-v1.jpeg" },
          { id: "p7-v2", title: "Vol. 2 - Gyro Zeppeli", number: 2, cover: "./covers/p7-v2.jpeg" },
          { id: "p7-v3", title: "Vol. 3 - Scary Monsters", number: 3, cover: "./covers/p7-v3.jpeg" },
          { id: "p7-v4", title: "Vol. 4 - True Man's World", number: 4, cover: "./covers/p7-v4.jpeg" },
          { id: "p7-v5", title: "Vol. 5 - Catch the Rainbow", number: 5, cover: "./covers/p7-v5.jpeg" },
          { id: "p7-v6", title: "Vol. 6 - Silent Way", number: 6, cover: "./covers/p7-v6.jpeg" },
          { id: "p7-v7", title: "Vol. 7 - Sugar Mountain", number: 7, cover: "./covers/p7-v7.jpeg" },
          { id: "p7-v8", title: "Vol. 8 - Civil War", number: 8, cover: "./covers/p7-v8.jpeg" },
          { id: "p7-v9", title: "Vol. 9 - D4C", number: 9, cover: "./covers/p7-v9.jpeg" },
          { id: "p7-v10", title: "Vol. 10 - Ticket to Ride", number: 10, cover: "./covers/p7-v10.jpeg" },
          { id: "p7-v11", title: "Vol. 11 - Ball Breaker", number: 11, cover: "./covers/p7-v11.jpeg" },
          { id: "p7-v12", title: "Vol. 12 - Break My Heart", number: 12, cover: "./covers/p7-v12.jpeg" }
        ]
      },
      {
        id: 9,
        title: "Spin-offs & Artbooks",
        color: "#a855f7",
        volumes: [
          { id: "sp-v1", title: "Thus Spoke Kishibe Rohan Vol. 1", number: 1, cover: "./covers/sp-v1.jpeg" },
          { id: "sp-v2", title: "Thus Spoke Kishibe Rohan Vol. 2", number: 2, cover: "./covers/sp-v2.jpeg" },
          { id: "sp-v3", title: "Crazy Diamond's Demonic Heartbreak Vol. 1", number: 3, cover: "./covers/sp-v3.jpeg" },
          { id: "sp-v4", title: "Crazy Diamond's Demonic Heartbreak Vol. 2", number: 4, cover: "./covers/sp-v4.jpeg" },
          { id: "sp-v5", title: "JOJOVELLER (Artbook)", number: 5, cover: "./covers/sp-v5.jpeg" },
          { id: "sp-v6", title: "JoJo A-Go!Go! (Artbook)", number: 6, cover: "./covers/sp-v6.jpeg" },
          { id: "sp-v7", title: "JoJo 6251 (Artbook)", number: 7, cover: "./covers/sp-v7.jpeg" }
        ]
      }
    ]
  },

  vinyl: {
    name: "CDs & Vinyls",
    navLabel: "CDs & Vinyls",
    footer: "Personal CD & Vinyl Record Archive",
    unit: "records",
    itemPrefix: "LP/CD",
    fallbackIcon: "fa-compact-disc",
    svgPath: "M50 8 A42 42 0 1 0 50 92 A42 42 0 1 0 50 8 Z M50 38 A12 12 0 1 1 50 62 A12 12 0 1 1 50 38 Z",
    categories: [
      {
        id: 1,
        title: "Travis Scott",
        color: "#b45309",
        volumes: [
          { id: "vn-ts0", title: "Owl Pharaoh (Mixtape)", number: 1, cover: "./covers/vinyl/owl-pharaoh.jpeg" },
          { id: "vn-ts1", title: "Days Before Rodeo (Mixtape)", number: 2, cover: "./covers/vinyl/dbr.jpeg" },
          { id: "vn-ts2", title: "Rodeo", number: 3, cover: "./covers/vinyl/rodeo.jpeg" },
          { id: "vn-ts3", title: "Birds in the Trap Sing McKnight", number: 4, cover: "./covers/vinyl/birds.jpeg" },
          { id: "vn-ts4", title: "Huncho Jack, Jack Huncho (with Quavo)", number: 5, cover: "./covers/vinyl/huncho-jack.jpeg" },
          { id: "vn-ts5", title: "ASTROWORLD", number: 6, cover: "./covers/vinyl/astroworld.jpeg" },
          { id: "vn-ts6", title: "JACKBOYS", number: 7, cover: "./covers/vinyl/jackboys.jpeg" },
          { id: "vn-ts7", title: "UTOPIA", number: 8, cover: "./covers/vinyl/utopia.jpeg" }
        ]
      },
      {
        id: 2,
        title: "Kanye West",
        color: "#dc2626",
        volumes: [
          { id: "vn-kw1", title: "The College Dropout", number: 1, cover: "./covers/vinyl/college-dropout.jpeg" },
          { id: "vn-kw2", title: "Late Registration", number: 2, cover: "./covers/vinyl/late-registration.jpeg" },
          { id: "vn-kw3", title: "Graduation", number: 3, cover: "./covers/vinyl/graduation.jpeg" },
          { id: "vn-kw4", title: "808s & Heartbreak", number: 4, cover: "./covers/vinyl/808s.jpeg" },
          { id: "vn-kw5", title: "My Beautiful Dark Twisted Fantasy", number: 5, cover: "./covers/vinyl/mbdtf.jpeg" },
          { id: "vn-kw6", title: "Watch the Throne (with Jay-Z)", number: 6, cover: "./covers/vinyl/wtt.jpeg" },
          { id: "vn-kw7", title: "Yeezus", number: 7, cover: "./covers/vinyl/yeezus.jpeg" },
          { id: "vn-kw8", title: "The Life of Pablo", number: 8, cover: "./covers/vinyl/tlop.jpeg" },
          { id: "vn-kw9", title: "ye", number: 9, cover: "./covers/vinyl/ye.jpeg" },
          { id: "vn-kw10", title: "KIDS SEE GHOSTS (with Kid Cudi)", number: 10, cover: "./covers/vinyl/ksg.jpeg" },
          { id: "vn-kw11", title: "JESUS IS KING", number: 11, cover: "./covers/vinyl/jik.jpeg" },
          { id: "vn-kw12", title: "Donda", number: 12, cover: "./covers/vinyl/donda.jpeg" },
          { id: "vn-kw13", title: "VULTURES 1 (with Ty Dolla $ign)", number: 13, cover: "./covers/vinyl/vultures1.jpeg" }
        ]
      },
      {
        id: 3,
        title: "Metal & Rock",
        color: "#ef4444",
        volumes: [
          { id: "vn-mr1", title: "Metallica - Master of Puppets", number: 1, cover: "./covers/vinyl/master-of-puppets.jpeg" },
          { id: "vn-mr2", title: "Metallica - Ride the Lightning", number: 2, cover: "./covers/vinyl/ride-the-lightning.jpeg" },
          { id: "vn-mr3", title: "Metallica - Metallica (The Black Album)", number: 3, cover: "./covers/vinyl/black-album.jpeg" },
          { id: "vn-mr4", title: "Metallica - ...And Justice for All", number: 4, cover: "./covers/vinyl/justice.jpeg" },
          { id: "vn-mr5", title: "Metallica - Kill 'Em All", number: 5, cover: "./covers/vinyl/kill-em-all.jpeg" },
          { id: "vn-mr6", title: "System of a Down - Toxicity", number: 6, cover: "./covers/vinyl/toxicity.jpeg" },
          { id: "vn-mr7", title: "System of a Down - System of a Down", number: 7, cover: "./covers/vinyl/soad.jpeg" },
          { id: "vn-mr8", title: "System of a Down - Mezmerize", number: 8, cover: "./covers/vinyl/mezmerize.jpeg" },
          { id: "vn-mr9", title: "System of a Down - Hypnotize", number: 9, cover: "./covers/vinyl/hypnotize.jpeg" },
          { id: "vn-mr10", title: "Slipknot - Slipknot", number: 10, cover: "./covers/vinyl/slipknot.jpeg" },
          { id: "vn-mr11", title: "Slipknot - Iowa", number: 11, cover: "./covers/vinyl/iowa.jpeg" },
          { id: "vn-mr12", title: "Nirvana - Nevermind", number: 12, cover: "./covers/vinyl/nevermind.jpeg" },
          { id: "vn-mr13", title: "Pink Floyd - The Dark Side of the Moon", number: 13, cover: "./covers/vinyl/dark-side.jpeg" },
          { id: "vn-mr14", title: "Black Sabbath - Paranoid", number: 14, cover: "./covers/vinyl/paranoid.jpeg" }
        ]
      },
      {
        id: 4,
        title: "Hip-Hop & R&B Essentials",
        color: "#8b5cf6",
        volumes: [
          { id: "vn-hh1", title: "Kendrick Lamar - good kid, m.A.A.d city", number: 1, cover: "./covers/vinyl/gkmc.jpeg" },
          { id: "vn-hh2", title: "Kendrick Lamar - To Pimp a Butterfly", number: 2, cover: "./covers/vinyl/tpab.jpeg" },
          { id: "vn-hh3", title: "Kendrick Lamar - DAMN.", number: 3, cover: "./covers/vinyl/damn.jpeg" },
          { id: "vn-hh4", title: "Tyler, The Creator - IGOR", number: 4, cover: "./covers/vinyl/igor.jpeg" },
          { id: "vn-hh5", title: "Tyler, The Creator - Flower Boy", number: 5, cover: "./covers/vinyl/flower-boy.jpeg" },
          { id: "vn-hh6", title: "Frank Ocean - Blonde", number: 6, cover: "./covers/vinyl/blonde.jpeg" },
          { id: "vn-hh7", title: "Playboi Carti - Whole Lotta Red", number: 7, cover: "./covers/vinyl/wlr.jpeg" },
          { id: "vn-hh8", title: "The Weeknd - After Hours", number: 8, cover: "./covers/vinyl/after-hours.jpeg" },
          { id: "vn-hh9", title: "MF DOOM - MM..FOOD", number: 9, cover: "./covers/vinyl/mm-food.jpeg" },
          { id: "vn-hh10", title: "Madvillain - Madvillainy", number: 10, cover: "./covers/vinyl/madvillainy.jpeg" }
        ]
      }
    ]
  },

  games: {
    name: "Game Library",
    navLabel: "Games",
    footer: "PlayStation & Physical Game Collection",
    unit: "games",
    itemPrefix: "Game",
    fallbackIcon: "fa-gamepad",
    svgPath: "M22 30 H78 A18 18 0 0 1 94 54 L88 76 A10 10 0 0 1 72 78 L62 66 H38 L28 78 A10 10 0 0 1 12 76 L6 54 A18 18 0 0 1 22 30 Z M30 43 V55 M24 49 H36 M68 45 A3 3 0 1 0 68 51 A3 3 0 1 0 68 45 Z M76 51 A3 3 0 1 0 76 57 A3 3 0 1 0 76 51 Z",
    categories: [
      {
        id: 1,
        title: "God of War & Kratos Appearances",
        color: "#dc2626",
        volumes: [
          { id: "gm-gow1", title: "God of War (PS2)", number: 1, cover: "./covers/games/gow-1-ps2.jpeg" },
          { id: "gm-gow2", title: "God of War II (PS2)", number: 2, cover: "./covers/games/gow-2-ps2.jpeg" },
          { id: "gm-gow3", title: "God of War: Chains of Olympus (PSP)", number: 3, cover: "./covers/games/gow-chains-psp.jpeg" },
          { id: "gm-gow4", title: "God of War: Ghost of Sparta (PSP)", number: 4, cover: "./covers/games/gow-ghost-psp.jpeg" },
          { id: "gm-gow5", title: "God of War Collection (PS3)", number: 5, cover: "./covers/games/gow-collection-ps3.jpeg" },
          { id: "gm-gow6", title: "God of War: Origins Collection (PS3)", number: 6, cover: "./covers/games/gow-origins-ps3.jpeg" },
          { id: "gm-gow7", title: "God of War III (PS3)", number: 7, cover: "./covers/games/gow-3-ps3.jpeg" },
          { id: "gm-gow8", title: "God of War: Ascension (PS3)", number: 8, cover: "./covers/games/gow-ascension-ps3.jpeg" },
          { id: "gm-gow9", title: "God of War III Remastered (PS4)", number: 9, cover: "./covers/games/gow-3-ps4.jpeg" },
          { id: "gm-gow10", title: "God of War (2018) (PS4)", number: 10, cover: "./covers/games/gow-2018-ps4.jpeg" },
          { id: "gm-gow11", title: "God of War Ragnarök (PS5)", number: 11, cover: "./covers/games/gow-ragnarok-ps5.jpeg" },
          { id: "gm-gow12", title: "Mortal Kombat (2011 / MK9 - Kratos Guest) (PS3)", number: 12, cover: "./covers/games/mk9-ps3.jpeg" },
          { id: "gm-gow13", title: "Mortal Kombat: Komplete Edition (PS3)", number: 13, cover: "./covers/games/mk9-komplete-ps3.jpeg" }
        ]
      },
      {
        id: 2,
        title: "FromSoftware / Soulsborne",
        color: "#ef4444",
        volumes: [
          { id: "gm-fs1", title: "Demon's Souls (PS3)", number: 1, cover: "./covers/games/demons-souls-ps3.jpeg" },
          { id: "gm-fs2", title: "Demon's Souls Remake (PS5)", number: 2, cover: "./covers/games/demons-souls-ps5.jpeg" },
          { id: "gm-fs3", title: "Dark Souls (PS3)", number: 3, cover: "./covers/games/ds1-ps3.jpeg" },
          { id: "gm-fs4", title: "Dark Souls Remastered (PS4)", number: 4, cover: "./covers/games/ds1-ps4.jpeg" },
          { id: "gm-fs5", title: "Dark Souls II (PS3)", number: 5, cover: "./covers/games/ds2-ps3.jpeg" },
          { id: "gm-fs6", title: "Dark Souls II: Scholar of the First Sin (PS4)", number: 6, cover: "./covers/games/ds2-ps4.jpeg" },
          { id: "gm-fs7", title: "Dark Souls III (PS4)", number: 7, cover: "./covers/games/ds3-ps4.jpeg" },
          { id: "gm-fs8", title: "Bloodborne (PS4)", number: 8, cover: "./covers/games/bloodborne-ps4.jpeg" },
          { id: "gm-fs9", title: "Sekiro: Shadows Die Twice (PS4)", number: 9, cover: "./covers/games/sekiro.jpeg" },
          { id: "gm-fs10", title: "Elden Ring (PS5)", number: 10, cover: "./covers/games/elden-ring-ps5.jpeg" },
          { id: "gm-fs11", title: "Elden Ring: Shadow of the Erdtree Edition (PS5)", number: 11, cover: "./covers/games/elden-ring-sote-ps5.jpeg" }
        ]
      },
      {
        id: 3,
        title: "Batman: Arkham Series",
        color: "#6366f1",
        volumes: [
          { id: "gm-bm1", title: "Batman: Arkham Asylum (PS3)", number: 1, cover: "./covers/games/arkham-asylum-ps3.jpeg" },
          { id: "gm-bm2", title: "Batman: Arkham City (PS3)", number: 2, cover: "./covers/games/arkham-city-ps3.jpeg" },
          { id: "gm-bm3", title: "Batman: Arkham Origins (PS3)", number: 3, cover: "./covers/games/arkham-origins-ps3.jpeg" },
          { id: "gm-bm4", title: "Batman: Arkham Knight (PS4)", number: 4, cover: "./covers/games/arkham-knight-ps4.jpeg" },
          { id: "gm-bm5", title: "Batman: Return to Arkham (PS4)", number: 5, cover: "./covers/games/return-to-arkham-ps4.jpeg" }
        ]
      },
      {
        id: 4,
        title: "LEGO Batman",
        color: "#eab308",
        volumes: [
          { id: "gm-lb1", title: "LEGO Batman: The Videogame (PS2)", number: 1, cover: "./covers/games/lego-batman-1-ps2.jpeg" },
          { id: "gm-lb2", title: "LEGO Batman: The Videogame (PS3)", number: 2, cover: "./covers/games/lego-batman-1-ps3.jpeg" },
          { id: "gm-lb3", title: "LEGO Batman 2: DC Super Heroes (PS2)", number: 3, cover: "./covers/games/lego-batman-2-ps2.jpeg" },
          { id: "gm-lb4", title: "LEGO Batman 3: Beyond Gotham (PS4)", number: 4, cover: "./covers/games/lego-batman-3-ps4.jpeg" }
        ]
      },
      {
        id: 5,
        title: "Jak and Daxter",
        color: "#10b981",
        volumes: [
          { id: "gm-jk1", title: "Jak and Daxter: The Precursor Legacy (PS2)", number: 1, cover: "./covers/games/jak-1.jpeg" },
          { id: "gm-jk2", title: "Jak II: Renegade (PS2)", number: 2, cover: "./covers/games/jak-2.jpeg" },
          { id: "gm-jk3", title: "Jak 3 (PS2)", number: 3, cover: "./covers/games/jak-3.jpeg" },
          { id: "gm-jk4", title: "Jak X: Combat Racing (PS2)", number: 4, cover: "./covers/games/jak-x.jpeg" }
        ]
      },
      {
        id: 6,
        title: "Sly Cooper",
        color: "#3b82f6",
        volumes: [
          { id: "gm-sl1", title: "Sly Raccoon (PS2)", number: 1, cover: "./covers/games/sly-1.jpeg" },
          { id: "gm-sl2", title: "Sly 2: Band of Thieves (PS2)", number: 2, cover: "./covers/games/sly-2.jpeg" },
          { id: "gm-sl3", title: "Sly 3: Honour Among Thieves (PS2)", number: 3, cover: "./covers/games/sly-3.jpeg" },
          { id: "gm-sl4", title: "Sly Cooper: Thieves in Time (PS3)", number: 4, cover: "./covers/games/sly-4-ps3.jpeg" }
        ]
      },
      {
        id: 7,
        title: "SpongeBob SquarePants",
        color: "#facc15",
        volumes: [
          { id: "gm-sb1", title: "SpongeBob SquarePants: Battle for Bikini Bottom (PS2)", number: 1, cover: "./covers/games/spongebob-bfbb-ps2.jpeg" },
          { id: "gm-sb2", title: "The SpongeBob SquarePants Movie (PS2)", number: 2, cover: "./covers/games/spongebob-movie-ps2.jpeg" },
          { id: "gm-sb3", title: "SpongeBob SquarePants: Lights, Camera, Pants! (PS2)", number: 3, cover: "./covers/games/spongebob-lcp-ps2.jpeg" },
          { id: "gm-sb4", title: "SpongeBob SquarePants: Creature from the Krusty Krab (PS2)", number: 4, cover: "./covers/games/spongebob-creature-ps2.jpeg" },
          { id: "gm-sb5", title: "SpongeBob SquarePants: Battle for Bikini Bottom - Rehydrated (PS4)", number: 5, cover: "./covers/games/spongebob-rehydrated-ps4.jpeg" },
          { id: "gm-sb6", title: "SpongeBob SquarePants: The Cosmic Shake (PS5)", number: 6, cover: "./covers/games/spongebob-cosmic-shake-ps5.jpeg" }
        ]
      },
      {
        id: 8,
        title: "JoJo's Bizarre Adventure",
        color: "#c084fc",
        volumes: [
          { id: "gm-jj1", title: "JoJo's Bizarre Adventure: All-Star Battle (PS3)", number: 1, cover: "./covers/games/jojo-asb-ps3.jpeg" },
          { id: "gm-jj2", title: "JoJo's Bizarre Adventure: Eyes of Heaven (PS4)", number: 2, cover: "./covers/games/jojo-eoh-ps4.jpeg" },
          { id: "gm-jj3", title: "JoJo's Bizarre Adventure: All-Star Battle R (PS5)", number: 3, cover: "./covers/games/jojo-asbr-ps5.jpeg" }
        ]
      },
      {
        id: 9,
        title: "Tekken",
        color: "#f97316",
        volumes: [
          { id: "gm-tk7", title: "Tekken 6 (PS3)", number: 1, cover: "./covers/games/tekken-6.jpeg" },
          { id: "gm-tk8", title: "Tekken Tag Tournament 2 (PS3)", number: 2, cover: "./covers/games/tekken-tag-2.jpeg" },
          { id: "gm-tk9", title: "Tekken 7 (PS4)", number: 3, cover: "./covers/games/tekken-7.jpeg" },
          { id: "gm-tk10", title: "Tekken 8 (PS5)", number: 4, cover: "./covers/games/tekken-8.jpeg" }
        ]
      }
    ]
  },

  books: {
    name: "Books & Lore",
    navLabel: "Books",
    footer: "Artbooks, Lore & Manga Archive",
    unit: "books",
    itemPrefix: "Book",
    fallbackIcon: "fa-book",
    svgPath: "M18 14 H50 V86 H18 A6 6 0 0 1 12 80 V20 A6 6 0 0 1 18 14 Z M82 14 H50 V86 H82 A6 6 0 0 0 88 80 V20 A6 6 0 0 0 82 14 Z",
    categories: [
      {
        id: 1,
        title: "Elden Ring Artbooks & Guides",
        color: "#eab308",
        volumes: [
          { id: "bk-er1", title: "Elden Ring: Official Art Book Volume I", number: 1, cover: "./covers/books/er-artbook-1.jpeg" },
          { id: "bk-er2", title: "Elden Ring: Official Art Book Volume II", number: 2, cover: "./covers/books/er-artbook-2.jpeg" },
          { id: "bk-er3", title: "Elden Ring: Official Art Book Volume III (Shadow of the Erdtree)", number: 3, cover: "./covers/books/er-artbook-3.jpeg" },
          { id: "bk-er4", title: "Elden Ring: Books of Knowledge, Volume I - The Lands Between", number: 4, cover: "./covers/books/er-knowledge-1.jpeg" },
          { id: "bk-er5", title: "Elden Ring: Books of Knowledge, Volume II - Shards of the Shattering", number: 5, cover: "./covers/books/er-knowledge-2.jpeg" },
          { id: "bk-er6", title: "Elden Ring: Books of Knowledge, Volume III - Shadow of the Erdtree", number: 6, cover: "./covers/books/er-knowledge-3.jpeg" }
        ]
      },
      {
        id: 2,
        title: "Elden Ring: The Road to the Erdtree (Manga)",
        color: "#10b981",
        volumes: [
          { id: "bk-erm1", title: "Elden Ring: The Road to the Erdtree, Vol. 1", number: 1, cover: "./covers/books/er-manga-1.jpeg" },
          { id: "bk-erm2", title: "Elden Ring: The Road to the Erdtree, Vol. 2", number: 2, cover: "./covers/books/er-manga-2.jpeg" },
          { id: "bk-erm3", title: "Elden Ring: The Road to the Erdtree, Vol. 3", number: 3, cover: "./covers/books/er-manga-3.jpeg" },
          { id: "bk-erm4", title: "Elden Ring: The Road to the Erdtree, Vol. 4", number: 4, cover: "./covers/books/er-manga-4.jpeg" },
          { id: "bk-erm5", title: "Elden Ring: The Road to the Erdtree, Vol. 5", number: 5, cover: "./covers/books/er-manga-5.jpeg" }
        ]
      }
    ]
  },

  funko: {
    name: "Funko Pops",
    navLabel: "Funko Pops",
    footer: "Funko Pop! Vinyl Collection",
    unit: "pops",
    itemPrefix: "Pop",
    fallbackIcon: "fa-box-open",
    svgPath: "M25 20 H75 L82 42 V85 H18 V42 Z M34 52 A6 6 0 1 0 34 64 A6 6 0 1 0 34 52 Z M66 52 A6 6 0 1 0 66 64 A6 6 0 1 0 66 52 Z",
    categories: [
      {
        id: 1,
        title: "Games & Anime",
        color: "#ec4899",
        volumes: [
          { id: "fnk-1", title: "Kratos (God of War)", number: 1, cover: "./covers/funko/kratos.jpeg" },
          { id: "fnk-2", title: "Atreus (God of War)", number: 2, cover: "./covers/funko/atreus.jpeg" },
          { id: "fnk-3", title: "Batman (Arkham Asylum)", number: 3, cover: "./covers/funko/batman-arkham.jpeg" },
          { id: "fnk-4", title: "SpongeBob SquarePants", number: 4, cover: "./covers/funko/spongebob.jpeg" }
        ]
      }
    ]
  },

  figures: {
    name: "Figures & Statues",
    navLabel: "Figures",
    footer: "Scale Figures, SAS & Statues Archive",
    unit: "figures",
    itemPrefix: "Fig",
    fallbackIcon: "fa-robot",
    svgPath: "M50 8 A12 12 0 1 1 50 32 A12 12 0 1 1 50 8 Z M32 36 H68 L74 64 H62 V92 H38 V64 H26 Z",
    categories: [
      {
        id: 1,
        title: "JoJo's Bizarre Adventure (Super Action Statue)",
        color: "#a855f7",
        volumes: [
          { id: "fig-jj1", title: "Jotaro Kujo (Super Action Statue)", number: 1, cover: "./covers/figures/jotaro-sas.jpeg" },
          { id: "fig-jj2", title: "Star Platinum (Super Action Statue)", number: 2, cover: "./covers/figures/star-platinum-sas.jpeg" },
          { id: "fig-jj3", title: "DIO (Super Action Statue)", number: 3, cover: "./covers/figures/dio-sas.jpeg" },
          { id: "fig-jj4", title: "The World (Super Action Statue)", number: 4, cover: "./covers/figures/the-world-sas.jpeg" },
          { id: "fig-jj5", title: "Giorno Giovanna (Super Action Statue)", number: 5, cover: "./covers/figures/giorno-sas.jpeg" }
        ]
      },
      {
        id: 2,
        title: "FromSoftware & Gaming Statues",
        color: "#ef4444",
        volumes: [
          { id: "fig-fs1", title: "Malenia, Blade of Miquella (Collector's Statue)", number: 1, cover: "./covers/figures/malenia.jpeg" },
          { id: "fig-fs2", title: "Messmer the Impaler (Shadow of the Erdtree Statue)", number: 2, cover: "./covers/figures/messmer.jpeg" },
          { id: "fig-fs3", title: "Raging Wolf (S.H.Figuarts)", number: 3, cover: "./covers/figures/raging-wolf.jpeg" }
        ]
      }
    ]
  }
};
