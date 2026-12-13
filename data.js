const collectionsConfig = {
  jojo: {
    name: "JJBA Counter",
    footer: "JoJo's Bizarre Adventure Hardcover Tracker",
    unit: "volumes",
    itemPrefix: "Vol.",
    fallbackIcon: "fa-book-open",
    svgPath: "M50 0 L63 35 L100 38 L72 63 L80 100 L50 79 L20 100 L28 63 L0 38 L37 35 Z",
    categories: [
      {
        id: 1,
        title: "Part 1: Phantom Blood (Hardcover)",
        color: "#10b981",
        volumes: [
          { id: "p1-v1", title: "Vol. 1 - Jonathan Joestar", number: 1, cover: "./covers/p1-v1.jpeg" },
          { id: "p1-v2", title: "Vol. 2 - Bloodline", number: 2, cover: "./covers/p1-v2.jpeg" },
          { id: "p1-v3", title: "Vol. 3 - The Final Ripple", number: 3, cover: "./covers/p1-v3.jpeg" }
        ]
      },
      {
        id: 2,
        title: "Part 2: Battle Tendency (Hardcover)",
        color: "#ef4444",
        volumes: [
          { id: "p2-v1", title: "Vol. 1 - Joseph Joestar", number: 1, cover: "./covers/p2-v1.jpeg" },
          { id: "p2-v2", title: "Vol. 2 - The Pillar Men", number: 2, cover: "./covers/p2-v2.jpeg" },
          { id: "p2-v3", title: "Vol. 3 - The Red Stone of Aja", number: 3, cover: "./covers/p2-v3.jpeg" },
          { id: "p2-v4", title: "Vol. 4 - The Ultimate Being", number: 4, cover: "./covers/p2-v4.jpeg" }
        ]
      },
      {
        id: 3,
        title: "Part 3: Stardust Crusaders (Hardcover)",
        color: "#3b82f6",
        volumes: [
          { id: "p3-v1", title: "Vol. 1 - Jotaro Kujo", number: 1, cover: "./covers/p3-v1.jpeg" },
          { id: "p3-v2", title: "Vol. 2 - The Tower of Gray", number: 2, cover: "./covers/p3-v2.jpeg" },
          { id: "p3-v3", title: "Vol. 3 - Silver Chariot", number: 3, cover: "./covers/p3-v3.jpeg" },
          { id: "p3-v4", title: "Vol. 4 - The Empress", number: 4, cover: "./covers/p3-v4.jpeg" },
          { id: "p3-v5", title: "Vol. 5 - The Lovers", number: 5, cover: "./covers/p3-v5.jpeg" },
          { id: "p3-v6", title: "Vol. 6 - Death Thirteen", number: 6, cover: "./covers/p3-v6.jpeg" },
          { id: "p3-v7", title: "Vol. 7 - Iggy the Fool", number: 7, cover: "./covers/p3-v7.jpeg" },
          { id: "p3-v8", title: "Vol. 8 - Geb", number: 8, cover: "./covers/p3-v8.jpeg" },
          { id: "p3-v9", title: "Vol. 9 - D'Arby the Gamer", number: 9, cover: "./covers/p3-v9.jpeg" },
          { id: "p3-v10", title: "Vol. 10 - DIO's World", number: 10, cover: "./covers/p3-v10.jpeg" }
        ]
      },
      {
        id: 4,
        title: "Part 4: Diamond Is Unbreakable (Hardcover)",
        color: "#a855f7",
        volumes: [
          { id: "p4-v1", title: "Vol. 1 - Josuke Higashikata", number: 1, cover: "./covers/p4-v1.jpeg" },
          { id: "p4-v2", title: "Vol. 2 - Bad Company", number: 2, cover: "./covers/p4-v2.jpeg" },
          { id: "p4-v3", title: "Vol. 3 - Rohan Kishibe", number: 3, cover: "./covers/p4-v3.jpeg" },
          { id: "p4-v4", title: "Vol. 4 - Red Hot Chili Pepper", number: 4, cover: "./covers/p4-v4.jpeg" },
          { id: "p4-v5", title: "Vol. 5 - Yoshikage Kira", number: 5, cover: "./covers/p4-v5.jpeg" },
          { id: "p4-v6", title: "Vol. 6 - Atom Heart Father", number: 6, cover: "./covers/p4-v6.jpeg" },
          { id: "p4-v7", title: "Vol. 7 - Cheap Trick", number: 7, cover: "./covers/p4-v7.jpeg" },
          { id: "p4-v8", title: "Vol. 8 - Another One Bites the Dust", number: 8, cover: "./covers/p4-v8.jpeg" },
          { id: "p4-v9", title: "Vol. 9 - Crazy Diamond", number: 9, cover: "./covers/p4-v9.jpeg" }
        ]
      },
      {
        id: 5,
        title: "Part 5: Golden Wind (Hardcover)",
        color: "#eab308",
        volumes: [
          { id: "p5-v1", title: "Vol. 1 - Giorno Giovanna", number: 1, cover: "./covers/p5-v1.jpeg" },
          { id: "p5-v2", title: "Vol. 2 - Bucciarati's Coming", number: 2, cover: "./covers/p5-v2.jpeg" },
          { id: "p5-v3", title: "Vol. 3 - Sex Pistols", number: 3, cover: "./covers/p5-v3.jpeg" },
          { id: "p5-v4", title: "Vol. 4 - The Boss's Orders", number: 4, cover: "./covers/p5-v4.jpeg" },
          { id: "p5-v5", title: "Vol. 5 - King Crimson", number: 5, cover: "./covers/p5-v5.jpeg" },
          { id: "p5-v6", title: "Vol. 6 - Metallic", number: 6, cover: "./covers/p5-v6.jpeg" },
          { id: "p5-v7", title: "Vol. 7 - Green Day", number: 7, cover: "./covers/p5-v7.jpeg" },
          { id: "p5-v8", title: "Vol. 8 - Requiem", number: 8, cover: "./covers/p5-v8.jpeg" },
          { id: "p5-v9", title: "Vol. 9 - Sleeping Slaves", number: 9, cover: "./covers/p5-v9.jpeg" }
        ]
      },
      {
        id: 6,
        title: "Part 6: Stone Ocean (Hardcover)",
        color: "#ec4899",
        volumes: [
          { id: "p6-v1", title: "Vol. 1 - Jolyne Cujoh", number: 1, cover: "./covers/p6-v1.jpeg" },
          { id: "p6-v2", title: "Vol. 2 - Prisoner FE40536", number: 2, cover: "./covers/p6-v2.jpeg" },
          { id: "p6-v3", title: "Vol. 3 - Foo Fighters", number: 3, cover: "./covers/p6-v3.jpeg" },
          { id: "p6-v4", title: "Vol. 4 - Savage Garden", number: 4, cover: "./covers/p6-v4.jpeg" },
          { id: "p6-v5", title: "Vol. 5 - Ultra Security Ward", number: 5, cover: "./covers/p6-v5.jpeg" },
          { id: "p6-v6", title: "Vol. 6 - Dragon's Dream", number: 6, cover: "./covers/p6-v6.jpeg" },
          { id: "p6-v7", title: "Vol. 7 - Yo-Yo Ma", number: 7, cover: "./covers/p6-v7.jpeg" },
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
          { id: "p7-v3", title: "Vol. 3 - The First Stage", number: 3, cover: "./covers/p7-v3.jpeg" },
          { id: "p7-v4", title: "Vol. 4 - Scary Monsters", number: 4, cover: "./covers/p7-v4.jpeg" },
          { id: "p7-v5", title: "Vol. 5 - Tusk", number: 5, cover: "./covers/p7-v5.jpeg" },
          { id: "p7-v6", title: "Vol. 6 - Silent Way", number: 6, cover: "./covers/p7-v6.jpeg" },
          { id: "p7-v7", title: "Vol. 7 - Catch the Rainbow", number: 7, cover: "./covers/p7-v7.jpeg" },
          { id: "p7-v8", title: "Vol. 8 - Both Sides Now", number: 8, cover: "./covers/p7-v8.jpeg" },
          { id: "p7-v9", title: "Vol. 9 - Civil War", number: 9, cover: "./covers/p7-v9.jpeg" },
          { id: "p7-v10", title: "Vol. 10 - D4C", number: 10, cover: "./covers/p7-v10.jpeg" },
          { id: "p7-v11", title: "Vol. 11 - Ball Breaker", number: 11, cover: "./covers/p7-v11.jpeg" },
          { id: "p7-v12", title: "Vol. 12 - High Voltage", number: 12, cover: "./covers/p7-v12.jpeg" }
        ]
      },
      {
        id: 8,
        title: "Kishibe Rohan wa Ugokanai (Hardcover)",
        color: "#8b5cf6",
        volumes: [
          { id: "k-v1", title: "Vol. 1", number: 1, cover: "./covers/k-v1.jpeg" },
          { id: "k-v2", title: "Vol. 2", number: 2, cover: "./covers/k-v2.jpeg" },
          { id: "k-v3", title: "Vol. 3", number: 3, cover: "./covers/k-v3.jpeg" }
        ]
      },
      {
        id: 9,
        title: "Extras",
        color: "#f43f5e",
        volumes: [
          { id: "e-v1", title: "Manga In Practice Vol. 1", number: 1, cover: "./covers/e-v1.jpeg" },
          { id: "e-v2", title: "Manga in Practice Vol. 2", number: 2, cover: "./covers/e-v2.jpeg" },
          { id: "e-v3", title: "JoJo 6251", number: 3, cover: "./covers/e-v3.jpeg" },
          { id: "e-v4", title: "JoJo A-G0!G0!", number: 4, cover: "./covers/e-v4.jpeg" },
          { id: "e-v5", title: "Over Heaven", number: 5, cover: "./covers/e-v5.jpeg" },
          { id: "e-v6", title: "Purple Haze Feedback", number: 6, cover: "./covers/e-v6.jpeg" },
          { id: "e-v7", title: "Shining Diamond's Demonic Heartbreak Vol. 1", number: 7, cover: "./covers/e-v7.jpeg" },
          { id: "e-v8", title: "Shining Diamond's Demonic Heartbreak Vol. 2", number: 8, cover: "./covers/e-v8.jpeg" },
          { id: "e-v9", title: "Demonic Heartbreak Vol. 3", number: 9, cover: "./covers/e-v9.jpeg" }
        ]
      }
    ]
  },

  vinyl: {
    name: "Vinyl Vault",
    footer: "Personal Vinyl Records & Soundtrack Archive",
    unit: "records",
    itemPrefix: "LP",
    fallbackIcon: "fa-record-vinyl",
    svgPath: "M50 5 A45 45 0 1 0 50 95 A45 45 0 1 0 50 5 Z M50 36 A14 14 0 1 1 50 64 A14 14 0 1 1 50 36 Z M50 46 A4 4 0 1 0 50 54 A4 4 0 1 0 50 46 Z",
    categories: [
      {
        id: 1,
        title: "Travis Scott",
        color: "#d97706",
        volumes: [
          { id: "vnl-ts1", title: "Rodeo (2xLP)", number: 1, cover: "./covers/vinyl/rodeo.jpeg" },
          { id: "vnl-ts2", title: "Birds in the Trap Sing McKnight", number: 2, cover: "./covers/vinyl/birds.jpeg" },
          { id: "vnl-ts3", title: "ASTROWORLD (2xLP)", number: 3, cover: "./covers/vinyl/astroworld.jpeg" },
          { id: "vnl-ts4", title: "UTOPIA (2xLP)", number: 4, cover: "./covers/vinyl/utopia.jpeg" },
          { id: "vnl-ts5", title: "UTOPIA (Cover 5)", number: 5, cover: "./covers/vinyl/utopia-cover-5.jpeg" },
          { id: "vnl-ts6", title: "JACKBOYS", number: 6, cover: "./covers/vinyl/jackboys.jpeg" },
          { id: "vnl-ts7", title: "JACKBOYS 2", number: 7, cover: "./covers/vinyl/jackboys-2.jpeg" },
          { id: "vnl-ts8", title: "Grand Theft Auto VI (Vinyl)", number: 8, cover: "./covers/vinyl/gta-vi.jpeg" }
        ]
      },
      {
        id: 2,
        title: "Kanye West",
        color: "#f59e0b",
        volumes: [
          { id: "vnl-kw1", title: "The College Dropout (2xLP)", number: 1, cover: "./covers/vinyl/dropout.jpeg" },
          { id: "vnl-kw2", title: "Late Registration (2xLP)", number: 2, cover: "./covers/vinyl/late-registration.jpeg" },
          { id: "vnl-kw3", title: "My Beautiful Dark Twisted Fantasy (3xLP)", number: 3, cover: "./covers/vinyl/mbdtf.jpeg" },
          { id: "vnl-kw4", title: "ye", number: 4, cover: "./covers/vinyl/ye.jpeg" },
          { id: "vnl-kw5", title: "KIDS SEE GHOSTS", number: 5, cover: "./covers/vinyl/kids-see-ghosts.jpeg" },
          { id: "vnl-kw6", title: "Donda (4xLP)", number: 6, cover: "./covers/vinyl/donda.jpeg" }
        ]
      },
      {
        id: 3,
        title: "Metro Boomin & 21 Savage",
        color: "#ef4444",
        volumes: [
          { id: "vnl-mb1", title: "Metro Boomin - NOT ALL HEROES WEAR CAPES", number: 1, cover: "./covers/vinyl/nahwc.jpeg" },
          { id: "vnl-mb2", title: "Metro Boomin - HEROES & VILLAINS", number: 2, cover: "./covers/vinyl/heroes-villains.jpeg" },
          { id: "vnl-21s1", title: "21 Savage & Metro Boomin - Savage Mode II", number: 3, cover: "./covers/vinyl/savage-mode-2.jpeg" },
          { id: "vnl-21s2", title: "21 Savage - i am > i was", number: 4, cover: "./covers/vinyl/iam-iwas.jpeg" },
          { id: "vnl-21s3", title: "21 Savage - american dream", number: 5, cover: "./covers/vinyl/american-dream.jpeg" }
        ]
      },
      {
        id: 4,
        title: "Don Toliver",
        color: "#3b82f6",
        volumes: [
          { id: "vnl-dt3", title: "Love Sick", number: 1, cover: "./covers/vinyl/love-sick.jpeg" },
          { id: "vnl-dt4", title: "HARDSTONE PSYCHO", number: 2, cover: "./covers/vinyl/hardstone-psycho.jpeg" }
        ]
      },
      {
        id: 5,
        title: "FromSoftware Soundtracks (Dark Souls & Elden Ring)",
        color: "#dc2626",
        volumes: [
          { id: "vnl-fs1", title: "Dark Souls - Original Game Soundtrack (Motoi Sakuraba)", number: 1, cover: "./covers/vinyl/ds1.jpeg" },
          { id: "vnl-fs2", title: "Dark Souls II - Original Game Soundtrack", number: 2, cover: "./covers/vinyl/ds2.jpeg" },
          { id: "vnl-fs3", title: "Dark Souls III - Original Game Soundtrack (2xLP)", number: 3, cover: "./covers/vinyl/ds3.jpeg" },
          { id: "vnl-fs4", title: "Elden Ring - The Vinyl Collection (Box Set)", number: 4, cover: "./covers/vinyl/elden-ring.jpeg" },
          { id: "vnl-fs5", title: "Elden Ring: Shadow of the Erdtree OST", number: 5, cover: "./covers/vinyl/sote.jpeg" },
          { id: "vnl-fs6", title: "Elden Ring: Nightreign - Original Soundtrack", number: 6, cover: "./covers/vinyl/nightreign-ost.jpeg" },
          { id: "vnl-fs7", title: "Elden Ring: Nightreign - The Vinyl Collection", number: 7, cover: "./covers/vinyl/nightreign-collection.jpeg" }
        ]
      },
      {
        id: 6,
        title: "JoJo OSTs & Classic Rock References",
        color: "#a855f7",
        volumes: [
          { id: "vnl-jj1", title: "JoJo's Bizarre Adventure - Golden Wind OST", number: 1, cover: "./covers/vinyl/v1.jpeg" },
          { id: "vnl-jj2", title: "King Crimson - In the Court of the Crimson King", number: 2, cover: "./covers/vinyl/v7.jpeg" },
          { id: "vnl-jj3", title: "Pink Floyd - Wish You Were Here (Shine On)", number: 3, cover: "./covers/vinyl/v8.jpeg" },
          { id: "vnl-jj4", title: "Queen - Sheer Heart Attack", number: 4, cover: "./covers/vinyl/v9.jpeg" },
          { id: "vnl-jj5", title: "Dio - Holy Diver", number: 5, cover: "./covers/vinyl/v10.jpeg" }
        ]
      }
    ]
  },

  games: {
    name: "Game Library",
    footer: "PlayStation Games Archive",
    unit: "games",
    itemPrefix: "No.",
    fallbackIcon: "fa-gamepad",
    svgPath: "M22 30 H78 A18 18 0 0 1 95 52 L90 74 A10 10 0 0 1 73 78 L62 64 H38 L27 78 A10 10 0 0 1 10 74 L5 52 A18 18 0 0 1 22 30 Z M28 42 V56 M21 49 H35 M72 44 A4 4 0 1 0 72 52 A4 4 0 1 0 72 44 Z M64 51 A4 4 0 1 0 64 59 A4 4 0 1 0 64 51 Z",
    categories: [
      {
        id: 1,
        title: "FromSoftware",
        color: "#ef4444",
        volumes: [
          { id: "gm-fs1", title: "Demon's Souls (PS3)", number: 1, cover: "./covers/games/demons-souls-ps3.jpeg" },
          { id: "gm-fs2", title: "Demon's Souls Remake (PS5)", number: 2, cover: "./covers/games/demons-souls-ps5.jpeg" },
          { id: "gm-fs3", title: "Dark Souls (PS3)", number: 3, cover: "./covers/games/ds1-ps3.jpeg" },
          { id: "gm-fs4", title: "Dark Souls Remastered (PS4)", number: 4, cover: "./covers/games/ds1-ps4.jpeg" },
          { id: "gm-fs5", title: "Dark Souls II (PS3)", number: 5, cover: "./covers/games/ds2-ps3.jpeg" },
          { id: "gm-fs6", title: "Dark Souls II: Scholar of the First Sin (PS4)", number: 6, cover: "./covers/games/ds2-ps4.jpeg" },
          { id: "gm-fs7", title: "Dark Souls III: The Fire Fades Edition (PS4)", number: 7, cover: "./covers/games/ds3-ps4.jpeg" },
          { id: "gm-fs8", title: "Bloodborne: Game of the Year Edition (PS4)", number: 8, cover: "./covers/games/bloodborne-ps4.jpeg" },
          { id: "gm-fs9", title: "Sekiro: Shadows Die Twice (PS4)", number: 9, cover: "./covers/games/sekiro-ps4.jpeg" },
          { id: "gm-fs10", title: "Elden Ring (PS5)", number: 10, cover: "./covers/games/elden-ring-ps5.jpeg" },
          { id: "gm-fs11", title: "Elden Ring: Shadow of the Erdtree Edition (PS5)", number: 11, cover: "./covers/games/elden-ring-sote-ps5.jpeg" }
        ]
      },
      {
        id: 2,
        title: "Batman Arkham",
        color: "#38bdf8",
        volumes: [
          { id: "gm-bm1", title: "Batman: Arkham Asylum (PS3)", number: 1, cover: "./covers/games/arkham-asylum-ps3.jpeg" },
          { id: "gm-bm2", title: "Batman: Arkham City (PS3)", number: 2, cover: "./covers/games/arkham-city-ps3.jpeg" },
          { id: "gm-bm3", title: "Batman: Arkham Origins (PS3)", number: 3, cover: "./covers/games/arkham-origins-ps3.jpeg" },
          { id: "gm-bm4", title: "Batman: Arkham Knight (PS4)", number: 4, cover: "./covers/games/arkham-knight-ps4.jpeg" },
          { id: "gm-bm5", title: "Batman: Return to Arkham (PS4)", number: 5, cover: "./covers/games/return-to-arkham-ps4.jpeg" }
        ]
      },
      {
        id: 3,
        title: "LEGO Batman",
        color: "#eab308",
        volumes: [
          { id: "gm-lb1", title: "LEGO Batman: The Videogame (PS2)", number: 1, cover: "./covers/games/lego-batman-1-ps2.jpeg" },
          { id: "gm-lb2", title: "LEGO Batman: The Videogame (PS3)", number: 2, cover: "./covers/games/lego-batman-1-ps3.jpeg" },
          { id: "gm-lb3", title: "LEGO Batman 2: DC Super Heroes (PS3)", number: 3, cover: "./covers/games/lego-batman-2-ps3.jpeg" },
          { id: "gm-lb4", title: "LEGO Batman 3: Beyond Gotham (PS4)", number: 4, cover: "./covers/games/lego-batman-3-ps4.jpeg" }
        ]
      },
      {
        id: 4,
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
        id: 5,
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
        id: 6,
        title: "JoJo's Bizarre Adventure",
        color: "#c084fc",
        volumes: [
          { id: "gm-jj1", title: "JoJo's Bizarre Adventure: All-Star Battle (PS3)", number: 1, cover: "./covers/games/jojo-asb-ps3.jpeg" },
          { id: "gm-jj2", title: "JoJo's Bizarre Adventure: Eyes of Heaven (PS4)", number: 2, cover: "./covers/games/jojo-eoh-ps4.jpeg" },
          { id: "gm-jj3", title: "JoJo's Bizarre Adventure: All-Star Battle R (PS5)", number: 3, cover: "./covers/games/jojo-asbr-ps5.jpeg" }
        ]
      },
      {
        id: 7,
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
  }
};