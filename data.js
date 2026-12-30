// Gacha tracker data. Schema documented in CLAUDE.md.
// Keep everything after the '=' STRICT JSON (quoted keys, no trailing commas)
// so external tooling can parse this file without a JS engine.
window.GACHA_DATA =
{
  "lastUpdated": "2026-12-30",
  "games": [
    {
      "name": "Genshin Impact",
      "short": "GI",
      "characters": {"gi:mitya":"Mitya","gi:valeriy":"Valeriy","gi:tsaritsa":"Tsaritsa (Anastasya)","gi:danica":"Danica","gi:nicole":"Nicole","gi:varka":"Varka","gi:flins":"Flins","gi:ineffa":"Ineffa","gi:vesna":"Vesna","gi:vodyanitsa":"Vodyanitsa","gi:skirk":"Skirk","gi:escoffier":"Escoffier","gi:furina":"Furina","gi:zibai":"Zibai","gi:linnea":"Linnea","gi:varesa":"Varesa","gi:chasca":"Chasca","gi:xilonen":"Xilonen","gi:mualani":"Mualani","gi:kinich":"Kinich","gi:pingmo":"Pingmo","gi:qingping":"Qingping"},
      "version": "7.3 — Phase 1",
      "accent": "#4fc3f7",
      "icon": "icons/gi.jpg",
      "artwork": {
        "url": "https://pbs.twimg.com/profile_banners/1072404907230060544/1797387758/1500x500",
        "sourceUrl": "https://x.com/GenshinImpact",
        "checkedAt": "2026-12-30",
        "fallback": "assets/splash/genshin-impact.jpg",
        "position": "right center",
        "mobilePosition": "68% center"
      },
      "banners": [
        { "title": "v7.3 Phase 1 — Anastasya (Tsaritsa) + Danica", "characterIds": ["gi:tsaritsa","gi:danica"], "start": "2026-12-16", "end": "2027-01-05" }
      ],
      "upcoming": [
        { "title": "v7.3 Phase 2 reruns — Nicole + Varka", "characterIds": ["gi:nicole","gi:varka"], "date": "2027-01-05" },
        { "title": "Officially revealed playable character — Pingmo", "characterIds": ["gi:pingmo"], "date": null },
        { "title": "Officially revealed playable character — Qingping", "characterIds": ["gi:qingping"], "date": null }
      ],
      "notes": "Version 7.3 Phase 1 is live from Dec 16 through Jan 5 with Anastasya (Tsaritsa) + Danica. The Nicole + Varka rerun phase begins at the verified contiguous Jan 5 boundary; its end remains unconfirmed. Pingmo and Qingping have official playable-character reveals, but no exact banner version or date is assigned here until confirmed.",
      "links": [
        { "label": "Game8 banners", "url": "https://game8.co/games/Genshin-Impact/archives/305012" },
        { "label": "Official news", "url": "https://genshin.hoyoverse.com/en/news" }
      ]
    },
    {
      "name": "Honkai: Star Rail",
      "short": "HSR",
      "characters": {"hsr:nihilux":"Aeon ★ Aha","hsr:robin-summeretto":"Robin Summeretto","hsr:hyacine":"Hyacine","hsr:rin-tohsaka":"Rin Tohsaka","hsr:gilgamesh":"Gilgamesh","hsr:aventurine-waveflair":"Aventurine Waveflair","hsr:ashveil":"Ashveil","hsr:pearl":"Pearl","hsr:evanescia":"Evanescia","hsr:mortenax-blade":"Mortenax Blade","hsr:ellen-joe":"Ellen Joe","hsr:astra-yao":"Astra Yao","hsr:silver-wolf-lv999":"Silver Wolf LV.999","hsr:sparxie":"Sparxie","hsr:yao-guang":"Yao Guang","hsr:acheron":"Acheron","hsr:dan-heng-imbibitor-lunae":"Dan Heng • Imbibitor Lunae","hsr:jing-yuan":"Jing Yuan"},
      "version": "4.8 — Phase 1",
      "accent": "#b39ddb",
      "icon": "icons/hsr.jpg",
      "artwork": {
        "url": "https://pbs.twimg.com/profile_banners/1412998764701249542/1797994432/1500x500",
        "sourceUrl": "https://x.com/honkaistarrail",
        "checkedAt": "2026-12-30",
        "fallback": "assets/splash/honkai-star-rail.jpg",
        "position": "right center",
        "mobilePosition": "52% center"
      },
      "banners": [
        { "title": "Fate/stay Night collab Part 2 — Rin Tohsaka + Gilgamesh (no fixed end)", "characterIds": ["hsr:rin-tohsaka","hsr:gilgamesh"], "collab": true, "start": "2026-07-24", "end": null },
        { "title": "v4.8 whole version — Ellen Joe (ZZZ collaboration)", "characterIds": ["hsr:ellen-joe"], "collab": true, "start": "2026-12-23", "end": "2027-02-01" },
        { "title": "v4.8 whole version — Astra Yao (ZZZ collaboration; free login reward and Event Warp)", "characterIds": ["hsr:astra-yao"], "collab": true, "start": "2026-12-23", "end": "2027-02-01" },
        { "title": "v4.8 Phase 1 rerun — Robin Summeretto", "characterIds": ["hsr:robin-summeretto"], "start": "2026-12-23", "end": "2027-01-13" }
      ],
      "upcoming": [
        { "title": "v4.8 Phase 2 rerun — Aventurine Waveflair", "characterIds": ["hsr:aventurine-waveflair"], "date": "2027-01-13", "endDate": "2027-02-01" }
      ],
      "notes": "Version 4.8 Phase 1 is live from Dec 23. The ZZZ collaboration Event Warps for Ellen Joe and Astra Yao run through Feb 1, while Robin Summeretto's rerun runs through Jan 13. Aventurine Waveflair's Phase 2 rerun begins at the verified contiguous Jan 13 boundary and runs through the Feb 1 version end. Fate/stay Night collab Part 2 remains open-ended.",
      "links": [
        { "label": "Game8 banners", "url": "https://game8.co/games/Honkai-Star-Rail/archives/408381" },
        { "label": "Official news", "url": "https://hsr.hoyoverse.com/en-us/news" }
      ]
    },
    {
      "name": "Zenless Zone Zero",
      "short": "ZZZ",
      "characters": {"zzz:severian":"Severian Lowell","zzz:pheony":"Phoenix Reffaella","zzz:claret-flint":"Claret Flint","zzz:nangong-yu":"Nangong Yu","zzz:roxy-ifrita-pryce":"Roxy Ifrita Pryce","zzz:promeia":"Promeia","zzz:velina":"Velina","zzz:norma":"Norma","zzz:robin":"Robin","zzz:kafka":"Kafka","zzz:sunbringer":"Sunbringer"},
      "version": "3.4 — Phase 1",
      "accent": "#f57c00",
      "icon": "icons/zzz.jpg",
      "artwork": {
        "url": "https://pbs.twimg.com/profile_banners/1508387670208270343/1796176583/1500x500",
        "sourceUrl": "https://x.com/ZZZ_EN",
        "checkedAt": "2026-12-30",
        "fallback": "assets/splash/zenless-zone-zero.jpg",
        "position": "right center",
        "mobilePosition": "72% center"
      },
      "banners": [
        { "title": "v3.4 — Sunbringer (new Void Hunter; Signal Search)", "characterIds": ["zzz:sunbringer"], "start": "2026-12-02", "end": "2027-01-12" },
        { "title": "v3.4 — Robin (Honkai: Star Rail collaboration; free login reward and Signal Search)", "characterIds": ["zzz:robin"], "collab": true, "start": "2026-12-02", "end": "2027-01-12" }
      ],
      "upcoming": [
        { "title": "v3.4 Phase 2 — Kafka (Honkai: Star Rail collaboration; limited Signal Search)", "characterIds": ["zzz:kafka"], "collab": true, "date": "2027-01-01", "endDate": "2027-01-21" }
      ],
      "notes": "Version 3.4 Phase 1 is live from Dec 2 with Sunbringer and Robin; their Signal Searches run through Jan 12, and Robin is also granted as a login reward. Phoenix retains her existing character ID (previously leaked as Pheony). Kafka's collaboration Signal Search runs Jan 1–21 in the overlapping Phase 2 schedule.",
      "links": [
        { "label": "Game8 banners", "url": "https://game8.co/games/Zenless-Zone-Zero/archives/435687" },
        { "label": "Official news", "url": "https://zenless.hoyoverse.com/m/en-us/news" }
      ]
    },
    {
      "name": "Arknights: Endfield",
      "short": "AKE",
      "characters": {"ake:si":"Si","ake:ye-minghui":"Ye Minghui","ake:argent-flow":"Argent Flow","ake:typhoeus":"Typhoeus","ake:yvonne":"Yvonne","ake:tangtang":"Tangtang","ake:kay":"Kay","ake:gilberta":"Gilberta","ake:rossi":"Rossi","ake:warfarin":"Warfarin","ake:namtch":"Namtch","ake:zhuang-fangyi":"Zhuang Fangyi"},
      "version": "Meeting You in the World o'Shrooms",
      "accent": "#ffd54f",
      "icon": "icons/ake.jpg",
      "artwork": {
        "url": "https://pbs.twimg.com/profile_banners/1501126821727059969/1798544364/1500x500",
        "sourceUrl": "https://x.com/AKEndfield",
        "checkedAt": "2026-12-30",
        "fallback": "assets/splash/arknights-endfield.jpg",
        "position": "right center",
        "mobilePosition": "38% center"
      },
      "banners": [
        { "title": "Meeting You in the World o'Shrooms — Precious Scarlet RE-Factor #1 — Rossi rerun", "characterIds": ["ake:rossi"], "start": "2026-12-16", "end": "2027-01-07" }
      ],
      "upcoming": [
        { "title": "The Pallid's End — Warfarin", "characterIds": ["ake:warfarin"], "date": "2027-01-07", "endDate": "2027-01-28" },
        { "title": "The Pallid's End — Zhuang Fangyi rerun", "characterIds": ["ake:zhuang-fangyi"], "date": "2027-01-22", "endDate": "2027-02-12" },
        { "title": "The Pallid's End — Namtch", "characterIds": ["ake:namtch"], "date": "2027-01-28" }
      ],
      "notes": "Meeting You in the World o'Shrooms remains live with Rossi's rerun through Jan 7. The official The Pallid's End announcement confirms the Jan 7 version launch and Warfarin and Namtch as new operators; the preview banner schedule places Warfarin Jan 7–28, Zhuang Fangyi's rerun Jan 22–Feb 12, and Namtch from Jan 28. Kay's Chartered Headhunting ended Dec 23. Mimino is a free event reward rather than a Headhunting banner.",
      "links": [
        { "label": "Game8 banners", "url": "https://game8.co/games/Arknights-Endfield/archives/524215" },
        { "label": "Official site", "url": "https://endfield.gryphline.com/" }
      ]
    },
    {
      "name": "Girls' Frontline 2: Exilium",
      "short": "GFL2",
      "characters": {"gfl2:ots-14":"OTs-14","gfl2:basti":"Basti","gfl2:voymastina":"Voymastina","gfl2:soppo":"Soppo","gfl2:loreley":"Loreley","gfl2:alva":"Alva","gfl2:mityl":"Mityl","gfl2:cheyanne":"Cheyanne","gfl2:liushih":"Liushih","gfl2:faelynn":"Faelynn","gfl2:welrod":"Welrod","gfl2:sextans":"Sextans","gfl2:phaetusa":"Phaetusa","gfl2:koleda":"Koleda","gfl2:nikketa":"Nikketa","gfl2:asteria":"Asteria","gfl2:sharkry":"Sharkry","gfl2:nagant":"Nagant","gfl2:cecilia":"Cecilia","gfl2:centaureissi":"Centaureissi"},
      "version": "ILIAD",
      "accent": "#90a4ae",
      "icon": "icons/gfl2.jpg",
      "artwork": {
        "url": "https://pbs.twimg.com/profile_banners/1801169021758517248/1796907618/1500x500",
        "sourceUrl": "https://x.com/GFL2EXILIUM_EN",
        "checkedAt": "2026-12-30",
        "fallback": "assets/splash/girls-frontline-2.jpg",
        "position": "right center",
        "mobilePosition": "62% center"
      },
      "banners": [
        { "title": "Asteria + Sharkry + Nagant", "characterIds": ["gfl2:asteria","gfl2:sharkry","gfl2:nagant"], "start": "2026-12-10", "end": "2026-12-30" }
      ],
      "upcoming": [
        { "title": "Cecilia + Mityl + Centaureissi", "characterIds": ["gfl2:cecilia","gfl2:mityl","gfl2:centaureissi"], "date": "2026-12-31", "endDate": "2027-01-20" }
      ],
      "notes": "Asteria + Sharkry + Nagant remain live on Global through Dec 30. The fresh GFL2.help Global digest and official Global announcements now confirm Cecilia + Mityl + Centaureissi for Dec 31–Jan 20. The digest still disagrees with the newer official Global announcement on the current companion lineup; Sharkry + Nagant remain the last-known-good verified companions. No CN ordering or identities were used.",
      "links": [
        { "label": "GFL2.help banners", "url": "https://gfl2.help/en/banners" }
      ]
    },
    {
      "name": "Fate/Grand Order (NA)",
      "short": "FGO",
      "characters": {"fgo:kazuradrop":"Kazuradrop","fgo:tutankhamun":"Tutankhamun","fgo:louhi":"Louhi","fgo:phantasmoon":"Phantasmoon","fgo:biscione":"Biscione","fgo:kurohime":"Kurohime"},
      "version": "NA / Global",
      "accent": "#c0a062",
      "icon": "icons/fgo.jpg",
      "banners": [
        { "title": "Smash! Mystery House Crafters — Tutankhamun", "characterIds": ["fgo:tutankhamun"], "start": "2026-11-13", "end": "2026-12-03" }
      ],
      "upcoming": [
        { "title": "Louhi", "characterIds": ["fgo:louhi"], "date": "2026-12-11", "approx": true },
        { "title": "Phantasmoon", "characterIds": ["fgo:phantasmoon"], "date": "2026-12-25", "approx": true },
        { "title": "Biscione & Kurohime", "characterIds": ["fgo:biscione", "fgo:kurohime"], "date": "2027-01-15", "approx": true }
      ],
      "notes": "NA server; new-Servant debuts only. Tutankhamun's first NA Pickup runs Nov 13–Dec 3 (PST). The next three predicted debut banners feature Louhi, Phantasmoon, and Biscione with Kurohime; dates are approximate JP-schedule anchors. Richard I already debuted on NA in February 2026. Checked Nov 19, 2026.",
      "links": [
        { "label": "GamePress NA campaigns", "url": "https://grandorder.gamepress.gg/p/campaign-list" },
        { "label": "Official NA site", "url": "https://fate-go.us/" }
      ]
    }
  ]
}
;
