// Interactive Visual Family Trees for Major Spitalnick Ancestral Towns
// Deceased ancestors are named; living generations are anonymized as "Living | [Country]".
// Each branch uses its own color scheme; status: 'emigrated' (solid tinted box), 'stayed' (light hatched box), or 'living' (dashed neutral pill).
window.TOWN_TREES = {
  petrikov: {
    label: "Petrikov",
    subtitle: "Belarus · 4 documented 20th-century branches",
    width: 3120,
    height: 564,
    dividers: [1630, 2220, 2746],
    defaultNote: "<strong>Elya Reuven (1864–1941) &amp; Sara Esther (1870–1941):</strong> Tailor in Petrikov, listed as member #105 of the Petrikov Great Synagogue in 1924. Both were murdered during the 1941 German occupation.",
    nodes: [
      // Branch 1 (Teal): Elya Reuven & Sara Esther
      { id: 'elya', x: 820, y: 42, w: 330, h: 56, title: 'Elya Reuven & Sara Esther Spitalnick', sub: '1864–1941 · Petrikov Great Synagogue #105', tone: 'teal', status: 'stayed', note: 'Elya Reuven (Elya Abramovich) Spitalnick (1864–1941), tailor in Petrikov, and wife Sara Esther (1870–1941). Both stayed in Petrikov and were murdered during the 1941 German occupation.' },
      { id: 'shmuylo', x: 380, y: 158, w: 196, h: 54, title: 'Shmuylo & Chaya Shpitalnik', sub: 'b. ~1880 · Petrikov (8 children)', tone: 'teal', status: 'stayed', note: 'Confirmed older brother of Baila, Chinya, Oscar, Chariva, and Pinye. Shmuylo Elyev Shpitalnik (age 44 in 1924) and wife Chaya had eight children: Abram, Leib, Moishe, Herschel, Evsey, Tola (killed in WWII), Chinye, and Soshnya.' },
      { id: 'baila', x: 840, y: 158, w: 168, h: 54, title: 'Baila & Gedale Goodman', sub: '~1890–1982 · NY 1920', tone: 'teal', status: 'emigrated', note: 'Baila (Tante Beila) Spitalnick Goodman sailed from Danzig on the S.S. New Rochelle alongside brother Usher (Sept. 18, 1920) with daughter Golde to join husband Gedale Goodman (d. 1973) in the Bronx.' },
      { id: 'chinya', x: 994, y: 158, w: 120, h: 54, title: 'Chinya Falkovich', sub: '1896–1986 · Kursk', tone: 'teal', status: 'stayed', note: 'Chinya Spitalnick Falkovich (1896–1986), married Nohim Falkovich; evacuated from Belarus to Kursk in 1942; descendants emigrated to Israel.' },
      { id: 'oscar', x: 1170, y: 158, w: 176, h: 54, title: 'Oscar (Usher) & Eva', sub: '1897–1990 · NY 1920', tone: 'teal', status: 'emigrated', note: 'Sailed from Danzig on the S.S. New Rochelle with sister Baila, arriving in New York on Sept. 18, 1920. Married Eva Furman (1902–1991) in Brooklyn in 1923.' },
      { id: 'chariva', x: 1344, y: 158, w: 132, h: 54, title: 'Chariva Uretskaya', sub: 'b. ~1900 · Belarus', tone: 'teal', status: 'stayed', note: 'Chariva Spitalnick Uretskaya (b. ~1900), married Iche (Isak) Uretsky; remained in Belarus/USSR.' },
      { id: 'pinye', x: 1510, y: 158, w: 146, h: 54, title: 'Pinye & Ginda', sub: '1904–1989 · Moscow', tone: 'teal', status: 'stayed', note: 'Pinye (Pinchus) Ilyevich Spitalnick married Ginda Sadovsky, survived WWII, and lived in Malakhovka outside Moscow.' },

      // Shmuylo & Chaya's 8 children (Row 3)
      { id: 'abram', x: 58, y: 274, w: 94, h: 52, title: 'Abram', sub: 'b. 1907 · USSR', tone: 'teal', status: 'stayed', note: 'Abram Samuilovich Shpitalnik (b. ~1907, Petrikov), Soviet WWII colonel; descendants emigrated to the United States.' },
      { id: 'liev', x: 162, y: 274, w: 94, h: 52, title: 'Leib (Liev)', sub: 'b. 1908 · USSR', tone: 'teal', status: 'stayed', note: 'Leib (Lev/Liev) Samuilovich Shpitalnik (b. 1908, Petrikov); son emigrated to New York.' },
      { id: 'moishe_sh', x: 252, y: 274, w: 72, h: 52, title: 'Moishe', sub: 'USSR', tone: 'teal', status: 'stayed', note: 'Moishe Shpitalnik, son of Shmuylo & Chaya.' },
      { id: 'herschel_sh', x: 332, y: 274, w: 76, h: 52, title: 'Herschel', sub: 'USSR', tone: 'teal', status: 'stayed', note: 'Herschel Shpitalnik, son of Shmuylo & Chaya.' },
      { id: 'evsey_sh', x: 432, y: 274, w: 108, h: 52, title: 'Evsey & Bunya', sub: 'd. 1998 · Haifa', tone: 'teal', status: 'emigrated', note: 'Evsey (Yevsey) Samuilovich Shpitalnik and wife Bunya; immigrated to Israel in 1993 and died Nov. 15, 1998 in Haifa. Sons: Yefim (1946–2015) and a surviving son in Israel.' },
      { id: 'tola_sh', x: 544, y: 274, w: 96, h: 52, title: 'Tola', sub: 'Killed WWII', tone: 'teal', status: 'stayed', note: 'Tola (Anatoliy) Shpitalnik, son of Shmuylo & Chaya; killed in WWII. His son later emigrated to Israel, leaving descendants there.' },
      { id: 'chinye_sh', x: 632, y: 274, w: 66, h: 52, title: 'Chinye', sub: 'USSR', tone: 'teal', status: 'stayed', note: 'Chinye Shpitalnik, daughter of Shmuylo & Chaya.' },
      { id: 'sonia', x: 718, y: 274, w: 92, h: 52, title: 'Soshnya (Sonia)', sub: 'USSR', tone: 'teal', status: 'stayed', note: 'Soshnya (Sonia) Shpitalnik, daughter of Shmuylo & Chaya; two daughters emigrated to Ashkelon, Israel.' },

      // Children of Baila, Chinya, Oscar, Pinye (Row 3)
      { id: 'golde', x: 840, y: 274, w: 114, h: 52, title: 'Golde Goodman', sub: 'b. ~1910 · NY', tone: 'teal', status: 'emigrated', note: 'Golde Goodman (age 10 on the Sept. 18, 1920 S.S. New Rochelle manifest with mother Baila and Uncle Usher). Sister Bertha Goodman born 1921 in NY.' },
      { id: 'p_liv_chi', x: 994, y: 274, w: 106, h: 34, title: 'Living | Israel', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in Israel from Chinya Spitalnick Falkovich.' },
      { id: 'irving', x: 1110, y: 274, w: 112, h: 52, title: 'Irving Spitalnick', sub: '1931–2019 · NY', tone: 'teal', status: 'emigrated', note: 'Irving Spitalnick (1931–2019), son of Oscar (Usher) Spitalnick and Eva Furman.' },
      { id: 'ruth', x: 1226, y: 274, w: 104, h: 52, title: 'Ruth Cherry', sub: 'd. 2012 · NY', tone: 'teal', status: 'emigrated', note: 'Ruth Spitalnick Cherry (d. 2012), daughter of Oscar (Usher) Spitalnick and Eva Furman.' },
      { id: 'florence', x: 1344, y: 274, w: 112, h: 52, title: 'Florence Silfen', sub: 'New York', tone: 'teal', status: 'emigrated', note: 'Florence Spitalnick Silfen, daughter of Oscar (Usher) Spitalnick and Eva Furman.' },
      { id: 'felix_pin', x: 1460, y: 274, w: 92, h: 52, title: 'Felix', sub: 'd. ~2016 · USSR', tone: 'teal', status: 'stayed', note: 'Felix Spitalnick (d. ~2016), son of Pinye & Ginda Sadovsky.' },
      { id: 'p_liv_pin1', x: 1564, y: 274, w: 104, h: 34, title: 'Living | Russia', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation in Russia descending from Pinye and Ginda Spitalnick.' },

      // Row 4 & 5 — Branch 1
      { id: 'p_liv_abr1', x: 58, y: 374, w: 94, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation in the United States descending from Abram Shpitalnik.' },
      { id: 'p_liv_abr2', x: 58, y: 448, w: 94, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation in the United States descending from Abram Shpitalnik.' },
      { id: 'p_liv_liev', x: 162, y: 374, w: 94, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation in the United States descending from Leib (Liev) Shpitalnik.' },
      { id: 'yefim_sh', x: 374, y: 374, w: 112, h: 52, title: 'Yefim Shpitalnik', sub: '1946–2015 · Israel', tone: 'teal', status: 'emigrated', note: 'Yefim Shpitalnik (Aug. 31, 1946, Uzbekistan – Jan. 7, 2015, Tel Regev/Haifa), son of Evsey and Bunya; immigrated to Israel in 1993.' },
      { id: 'p_liv_evs', x: 488, y: 374, w: 102, h: 34, title: 'Living | Israel', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living son in Israel descending from Evsey & Bunya Shpitalnik.' },
      { id: 'p_liv_tol', x: 600, y: 374, w: 102, h: 34, title: 'Living | Israel', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in Israel from Tola Shpitalnik.' },
      { id: 'p_liv_son', x: 718, y: 374, w: 102, h: 34, title: 'Living | Israel', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living daughters in Israel from Soshnya (Sonia) Shpitalnik.' },
      { id: 'p_liv_irv1', x: 1110, y: 374, w: 96, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation (children) in the United States descending from Irving Spitalnick.' },
      { id: 'p_liv_irv2', x: 1110, y: 448, w: 96, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation (grandchildren) in the United States descending from Irving Spitalnick.' },
      { id: 'p_liv_irv3', x: 1110, y: 522, w: 96, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation (great-grandchildren) in the United States descending from Irving Spitalnick.' },
      { id: 'p_liv_ruth', x: 1226, y: 374, w: 96, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation (children) in the United States descending from Ruth Spitalnick Cherry.' },
      { id: 'p_liv_ruth2', x: 1226, y: 448, w: 96, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation (grandchildren) in the United States descending from Ruth Spitalnick Cherry.' },
      { id: 'p_liv_ruth3', x: 1226, y: 522, w: 96, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation (great-grandchildren) in the United States descending from Ruth Spitalnick Cherry.' },
      { id: 'p_liv_flor', x: 1344, y: 374, w: 96, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation (children) in the United States descending from Florence Spitalnick Silfen.' },
      { id: 'p_liv_flor2', x: 1344, y: 448, w: 96, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation (grandchildren) in the United States descending from Florence Spitalnick Silfen.' },
      { id: 'p_liv_flor3', x: 1344, y: 522, w: 96, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living generation (great-grandchildren) in the United States descending from Florence Spitalnick Silfen.' },
      { id: 'p_liv_pin2', x: 1564, y: 374, w: 104, h: 34, title: 'Living | Russia', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in Russia descending from Pinye and Ginda Spitalnick.' },

      // Branch 2 (Indigo): Aaron & Anna Spitalnik
      { id: 'aaron', x: 1935, y: 42, w: 224, h: 56, title: 'Aaron & Anna Spitalnik', sub: '1870–1948 · Detroit / NY', tone: 'indigo', status: 'emigrated', note: 'Born May 1870 and married Anna Lieberman in May 1889 in Petrikov; arrived Dec. 1911 on the S.S. Kursk; buried in the Petrikower YMBA plot at United Hebrew Cemetery, Staten Island.' },
      { id: 'mamie', x: 1870, y: 158, w: 136, h: 54, title: 'Mamie Zaretzky', sub: '1892–1976 · NY', tone: 'indigo', status: 'emigrated', note: 'Mamie (Meede) Spitalnik Zaretzky (1892–1976), married Hyman Zaretzky in NYC; all five children are confirmed deceased.' },
      { id: 'helen', x: 2135, y: 158, w: 124, h: 54, title: 'Helen Chalup', sub: '1908–2006 · NY', tone: 'indigo', status: 'emigrated', note: 'Helen (Elka) Spitalnick Chalup (1908–2006), married Harry Chalup in Brooklyn in 1928; 1950 Bronx census names children Leslie (d. 2019), Adrienne, and Rochelle.' },
      { id: 'marcia_e', x: 1698, y: 274, w: 92, h: 52, title: 'Marcia Eber', sub: 'New York', tone: 'indigo', status: 'emigrated', note: 'Marcia (Zaretzky) Eber (m. Mac Eber), confirmed deceased daughter of Mamie Spitalnik Zaretzky.' },
      { id: 'anne_l', x: 1798, y: 274, w: 94, h: 52, title: 'Anne Lishnoff', sub: 'New York', tone: 'indigo', status: 'emigrated', note: 'Anne (Zaretzky) Lishnoff (m. Malcolm Lishnoff), confirmed deceased daughter of Mamie Spitalnik Zaretzky.' },
      { id: 'elaine_f', x: 1898, y: 274, w: 92, h: 52, title: 'Elaine Fine', sub: 'New York', tone: 'indigo', status: 'emigrated', note: 'Elaine (Zaretzky) Fine (m. Harold Fine), confirmed deceased daughter of Mamie Spitalnik Zaretzky.' },
      { id: 'miriam_b', x: 2004, y: 274, w: 108, h: 52, title: 'Miriam Berkowitz', sub: '1927–2022 · NY', tone: 'indigo', status: 'emigrated', note: 'Miriam "Mitzie" (Zaretzky) Berkowitz (Aug. 19, 1927 – May 17, 2022, Rockland County, NY).' },
      { id: 'harvey_z', x: 2120, y: 274, w: 112, h: 52, title: 'Harvey Zaretzky', sub: '1931–2011 · NY', tone: 'indigo', status: 'emigrated', note: 'Harvey Eli Zaretzky (Oct. 7, 1931 – May 9, 2011, Wesley Hills / Monsey, NY).' },
      { id: 'p_liv_mir', x: 2004, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in the United States from Miriam Berkowitz.' },
      { id: 'p_liv_harv', x: 2120, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in the United States from Harvey Zaretzky.' },

      // Branch 3 (Amber): Abe & Beila Shpitalnick
      { id: 'abe', x: 2480, y: 42, w: 230, h: 56, title: 'Abe & Beila Shpitalnick', sub: '1872–1949 · Philadelphia', tone: 'amber', status: 'emigrated', note: 'Abe Shpitalnick (b. 1872, nearby Narovlya; arr. 1908) and wife Beila (b. ~1875 in Petrikov; arr. 1923, leaving son Boris in Narovlya). Settled in Philadelphia.' },
      { id: 'mary', x: 2295, y: 158, w: 106, h: 54, title: 'Mary Kernitsky', sub: '1895–1961 · PA', tone: 'amber', status: 'emigrated', note: 'Mary Spitalnick Kernitsky (1895–1961), married Morris Kernitsky in Philadelphia in 1922.' },
      { id: 'dora', x: 2401, y: 158, w: 94, h: 54, title: 'Dora Samuels', sub: 'Philadelphia', tone: 'amber', status: 'emigrated', note: 'Dora Spitalnick Samuels, named in Abe\'s 1922 petition and brother Sol\'s 1956 obituary.' },
      { id: 'sol', x: 2499, y: 158, w: 94, h: 54, title: 'Sol Spitalny', sub: '1908–1956 · PA', tone: 'amber', status: 'emigrated', note: 'Sol Spitalny (1908–1956), married Minnie Ledis (1913–2005) in Philadelphia in 1936.' },
      { id: 'meyer', x: 2597, y: 158, w: 94, h: 54, title: 'Meyer', sub: '1909–1962 · PA', tone: 'amber', status: 'emigrated', note: 'Meyer Spitalnick (1909–1962), married Sylvia Levin in Philadelphia in 1939.' },
      { id: 'boris_abe', x: 2687, y: 158, w: 76, h: 54, title: 'Boris', sub: 'Narovlya', tone: 'amber', status: 'stayed', note: 'Son Boris Shpitalnik remained in Narovlya, Belarus when mother Beila emigrated to Philadelphia in 1923.' },
      { id: 'rubin_k', x: 2295, y: 274, w: 118, h: 52, title: 'Rubin Kernitsky', sub: '1923–1995 · PA', tone: 'amber', status: 'emigrated', note: 'Confirmed deceased son of Mary Spitalnick Kernitsky and Morris Kernitsky (1923–1995, Philadelphia, PA).' },
      { id: 'george_sp', x: 2499, y: 274, w: 136, h: 52, title: 'Dr. George Spitalny', sub: 'Immunologist · PA/NJ', tone: 'amber', status: 'emigrated', note: 'Dr. George L. Spitalny, Ph.D., confirmed deceased son of Sol Spitalny and Minnie Ledis.' },
      { id: 'p_liv_geo', x: 2499, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'amber', status: 'living', note: 'Anonymized living descendants in the United States from Dr. George L. Spitalny.' },

      // Branch 4 (Rose): Shmuel & Chasya Shpitalnik (Belka)
      { id: 'belka', x: 2938, y: 158, w: 256, h: 54, title: 'Shmuel & Chasya Shpitalnik', sub: '1896/1900–1941 · Belka', tone: 'rose', status: 'stayed', note: 'Shmuel (b. 1896) and Chasya (b. 1900) Shpitalnik of Belka, immediately outside Petrikov. Murdered in 1941–1942 (Belarus Book of Memory).' },
      { id: 'volf', x: 2800, y: 274, w: 74, h: 52, title: 'Volf', sub: '1920s–41', tone: 'rose', status: 'stayed', note: 'Volf Shpitalnik (b. 1920s), murdered in Belka in 1941–1942.' },
      { id: 'evsey_b', x: 2882, y: 274, w: 76, h: 52, title: 'Evsey', sub: '1920s–41', tone: 'rose', status: 'stayed', note: 'Evsey Shpitalnik (b. 1920s), murdered in Belka in 1941–1942.' },
      { id: 'golda_b', x: 2966, y: 274, w: 76, h: 52, title: 'Golda', sub: '1920s–41', tone: 'rose', status: 'stayed', note: 'Golda Shpitalnik (b. 1920s), murdered in Belka in 1941–1942.' },
      { id: 'vladimir_b', x: 3056, y: 274, w: 88, h: 52, title: 'Vladimir', sub: '1920s–41', tone: 'rose', status: 'stayed', note: 'Vladimir Shpitalnik (b. 1920s), murdered in Belka in 1941–1942.' }
    ],
    edges: [
      ['elya','shmuylo'],['elya','baila'],['elya','chinya'],['elya','oscar'],['elya','chariva'],['elya','pinye'],
      ['shmuylo','abram'],['shmuylo','liev'],['shmuylo','moishe_sh'],['shmuylo','herschel_sh'],['shmuylo','evsey_sh'],['shmuylo','tola_sh'],['shmuylo','chinye_sh'],['shmuylo','sonia'],
      ['baila','golde'],['chinya','p_liv_chi'],
      ['oscar','irving'],['oscar','ruth'],['oscar','florence'],
      ['abram','p_liv_abr1'],['p_liv_abr1','p_liv_abr2'],
      ['liev','p_liv_liev'],
      ['evsey_sh','yefim_sh'],['evsey_sh','p_liv_evs'],
      ['tola_sh','p_liv_tol'],['sonia','p_liv_son'],
      ['irving','p_liv_irv1'],['p_liv_irv1','p_liv_irv2'],['p_liv_irv2','p_liv_irv3'],
      ['ruth','p_liv_ruth'],['p_liv_ruth','p_liv_ruth2'],['p_liv_ruth2','p_liv_ruth3'],
      ['florence','p_liv_flor'],['p_liv_flor','p_liv_flor2'],['p_liv_flor2','p_liv_flor3'],
      ['pinye','felix_pin'],['pinye','p_liv_pin1'],['p_liv_pin1','p_liv_pin2'],
      ['aaron','mamie'],['aaron','helen'],
      ['mamie','marcia_e'],['mamie','anne_l'],['mamie','elaine_f'],['mamie','miriam_b'],['mamie','harvey_z'],
      ['miriam_b','p_liv_mir'],['harvey_z','p_liv_harv'],
      ['abe','mary'],['abe','dora'],['abe','sol'],['abe','meyer'],['abe','boris_abe'],
      ['mary','rubin_k'],['sol','george_sp'],['george_sp','p_liv_geo'],
      ['belka','volf'],['belka','evsey_b'],['belka','golda_b'],['belka','vladimir_b']
    ]
  },

  terlytsia: {
    label: "Terlytsia & Stepan",
    subtitle: "Ukraine · Largest American Spitalnick cluster (5 core households)",
    width: 2200,
    height: 420,
    dividers: [690, 1085, 1340, 1790],
    defaultNote: "<strong>Terlytsia &amp; Stepan, Ukraine:</strong> Between 1898 and 1910, several brothers and cousins left this central Ukrainian area near Uman and established branches across Hartford, Newark, Brooklyn, Miami, and California.",
    nodes: [
      // Branch 1 (Teal): Abraham & Rebecca Rosenfeld (Hartford / Newark)
      { id: 't_abr', x: 350, y: 42, w: 260, h: 56, title: 'Abraham & Rebecca Spitalnick', sub: '1875–1938 · Hartford / Newark', tone: 'teal', status: 'emigrated', note: 'Son of Israel; naturalized in Rhode Island in 1898; married Rebecca Rosenfeld.' },
      { id: 't_nat', x: 170, y: 158, w: 120, h: 54, title: 'Nathan', sub: '1898–1972 · CT', tone: 'teal', status: 'emigrated', note: 'Nathan Spitalnick (1898–1972) & Mae Hahn Spitalnick, Hartford, CT.' },
      { id: 't_wil', x: 295, y: 158, w: 106, h: 54, title: 'William', sub: '1900–2000 · NJ', tone: 'teal', status: 'emigrated', note: 'William Spitalnick (1900–2000), Toms River, NJ.' },
      { id: 't_ber', x: 410, y: 158, w: 104, h: 54, title: 'Bertha Baum', sub: '1902–2005 · NJ', tone: 'teal', status: 'emigrated', note: 'Bertha Spitalnick Baum (1902–2005), Somers Point, NJ.' },
      { id: 't_edw', x: 525, y: 158, w: 106, h: 54, title: 'Edward', sub: '1904–1975 · NJ', tone: 'teal', status: 'emigrated', note: 'Edward Spitalnick (1904–1975, Union, NJ; Star-Ledger Nov. 6, 1975); married Jennie Kravetsky Weisbart (1911–1985); daughters Beverly, Judith Zeider, and Eileen Paraa.' },
      { id: 't_ida', x: 632, y: 158, w: 88, h: 54, title: 'Ida Lazer', sub: 'NJ / CT', tone: 'teal', status: 'emigrated', note: 'Ida Spitalnick Lazer (m. Alex Lazer).' },
      { id: 't_alv', x: 64, y: 274, w: 104, h: 52, title: 'Alvin E.', sub: '1922–2005 · FL', tone: 'teal', status: 'emigrated', note: 'Alvin E. Spitalnick (1922–2005, Delray Beach, FL; m. Winifred Ruth Ziff, Hartford Courant Apr. 25, 1948), son of Nathan & Mae.' },
      { id: 't_ade', x: 176, y: 274, w: 104, h: 52, title: 'Adele Slitt', sub: '1928–2010 · FL', tone: 'teal', status: 'emigrated', note: 'Adele Rita Spitalnick Slitt (1928–2010, Delray Beach, FL; m. Aaron Paul Slitt Mar. 9, 1952, Hartford Courant), daughter of Nathan & Mae.' },
      { id: 't_ele', x: 296, y: 274, w: 120, h: 52, title: 'Eleanor Rosenblatt', sub: '1930–2012 · CT', tone: 'teal', status: 'emigrated', note: 'Eleanor H. Spitalnick Rosenblatt (1930–2012, Bristol, CT; m. Marvin Rosenblatt 1953–54, Hartford Courant), daughter of Nathan & Mae.' },
      { id: 't_bev', x: 525, y: 274, w: 126, h: 52, title: 'Beverly Conley', sub: '1927–2001 · CA', tone: 'teal', status: 'emigrated', note: 'Beverly Nadine Spitalnick Conley (1927–2001, San Mateo, CA), daughter of Edward.' },
      { id: 't_liv_alv', x: 64, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in the United States from Alvin E. Spitalnick. Names and personal details are withheld for privacy.' },
      { id: 't_liv_ade', x: 176, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in the United States from Adele Spitalnick Slitt. Names and personal details are withheld for privacy.' },

      // Branch 2 (Indigo): Harry Herschel & Rose (Newark / Maplewood)
      { id: 't_har', x: 888, y: 42, w: 245, h: 56, title: 'Harry Herschel & Rose', sub: '1883–1967 · Newark / Maplewood', tone: 'indigo', status: 'emigrated', note: 'Brother of Abraham Spitalnick; naturalized in Newark in 1924.' },
      { id: 't_ray', x: 780, y: 158, w: 122, h: 54, title: 'Dr. Raymond', sub: '1912–1966 · NJ', tone: 'indigo', status: 'emigrated', note: 'Dr. Raymond Spitalnick (1912–1966, Maplewood, NJ; married Evelyn Feins Dec. 27, 1942 in Newark, Daily Home News & Star-Ledger Aug. 22, 1966; Evelyn later married Joseph Hyman).' },
      { id: 't_jos', x: 902, y: 158, w: 96, h: 54, title: 'Joseph', sub: 'New Jersey', tone: 'indigo', status: 'emigrated', note: 'Joseph Spitalnick, son of Harry Herschel & Rose.' },
      { id: 't_don', x: 1006, y: 158, w: 96, h: 54, title: 'Donald', sub: 'New Jersey', tone: 'indigo', status: 'emigrated', note: 'Donald Spitalnick, son of Harry Herschel & Rose.' },
      { id: 't_liv_ray', x: 780, y: 274, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in the United States from Raymond Spitalnick. Names and personal details are withheld for privacy.' },

      // Branch 3 (Amber): David & Minnie (Newark)
      { id: 't_dav', x: 1212, y: 42, w: 215, h: 56, title: 'David & Minnie Spitalnick', sub: '1877–1914 · Newark, NJ', tone: 'amber', status: 'emigrated', note: 'Arrived Sept. 1901 on the S.S. Statendam from Terlytsia to join brother Abraham; buried Grove St. Hebrew Cemetery, Newark.' },
      { id: 't_djk', x: 1140, y: 158, w: 74, h: 54, title: 'Jacob', sub: 'b. ~1905', tone: 'amber', status: 'emigrated', note: 'Jacob (Jack) Spitalnick (b. ~1905, NJ).' },
      { id: 't_dbe', x: 1218, y: 158, w: 70, h: 54, title: 'Bertha', sub: 'b. ~1908', tone: 'amber', status: 'emigrated', note: 'Bertha Spitalnick (b. ~1908, NJ).' },
      { id: 't_dro', x: 1292, y: 158, w: 66, h: 54, title: 'Rose', sub: 'b. ~1912', tone: 'amber', status: 'emigrated', note: 'Rose Spitalnick (b. ~1912, NJ).' },

      // Branch 4 (Rose): Max & Gussie Schneir (Brooklyn / Miami / LA)
      { id: 't_max', x: 1565, y: 42, w: 245, h: 56, title: 'Max & Gussie Schneir', sub: 'b. 1875 · Brooklyn / Miami / LA', tone: 'rose', status: 'emigrated', note: 'Settled in Brooklyn; son Charles\'s 1918 WWI draft lists Stiphin (Stepan, Volhynia).' },
      { id: 't_cha', x: 1418, y: 158, w: 100, h: 54, title: 'Charles', sub: 'b. 1898 · NY/LA', tone: 'rose', status: 'emigrated', note: 'Charles Spitalnick (b. 1898; m. Edith Rosenblatt/Ross, 1918 Manhattan).' },
      { id: 't_hry', x: 1528, y: 158, w: 102, h: 54, title: 'Harry', sub: '1906–1979 · NY', tone: 'rose', status: 'emigrated', note: 'Harry Spitalnick (1906–1979, Brooklyn; m. Rebecca "Reba" Liebman).' },
      { id: 't_sam', x: 1630, y: 158, w: 86, h: 54, title: 'Samuel', sub: 'Brooklyn', tone: 'rose', status: 'emigrated', note: 'Samuel Spitalnick, son of Max & Gussie.' },
      { id: 't_hym', x: 1726, y: 158, w: 94, h: 54, title: 'Hyman J.', sub: '1916–1992 · FL', tone: 'rose', status: 'emigrated', note: 'Hyman J. Spitalnick (1916–1992, Miami, FL; wives Roslyn and Estelle; children Nan Keenan and Michael), son of Max & Gussie.' },
      { id: 't_mel', x: 1418, y: 274, w: 112, h: 52, title: 'Melvin R.', sub: '1923–2001 · CA', tone: 'rose', status: 'emigrated', note: 'Melvin R. Spitalnick (1923–2001, North Hollywood, CA), son of Charles & Edith.' },
      { id: 't_cla', x: 1538, y: 274, w: 114, h: 52, title: 'Claire Korman', sub: '1929–2004 · FL', tone: 'rose', status: 'emigrated', note: 'Claire Spitalnick Korman (1929–2004, Hollywood, FL), daughter of Harry & Reba.' },

      // Branch 5 (Teal): William & Bluma Rackitty (Kyiv / NY › Orange County, CA)
      { id: 't_wlb', x: 1995, y: 42, w: 250, h: 56, title: 'William & Bluma Rackitty', sub: 'c.1864–1938 · Kyiv / NY › CA', tone: 'teal', status: 'emigrated', note: 'William (Velvel) & Bluma (Betsey) Rackitty Spitalnick of Manhattan/Brooklyn (Riverside Cemetery deed 143); associated with Kyiv records (probable older son Joseph m. Tillie Radus).' },
      { id: 't_wsm', x: 1995, y: 158, w: 158, h: 54, title: 'Sam Spitalnick', sub: '1898–1985 · Orange Co., CA', tone: 'teal', status: 'emigrated', note: 'Arrived Nov. 1902 on the S.S. Kroonland; married Elsie Kern in 1919.' },
      { id: 't_erw', x: 1995, y: 274, w: 162, h: 52, title: 'Erwin ("Ed") Spitalnick', sub: '1920–2006 · Fullerton, CA', tone: 'teal', status: 'emigrated', note: 'Son of Sam Spitalnick & Elsie Kern; settled in Los Angeles and Fullerton, CA.' },
      { id: 't_liv_erw', x: 1995, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in the United States from Erwin ("Ed") Spitalnick. Names and personal details are withheld for privacy.' }
    ],
    edges: [
      ['t_abr','t_nat'],['t_abr','t_wil'],['t_abr','t_ber'],['t_abr','t_edw'],['t_abr','t_ida'],
      ['t_nat','t_alv'],['t_nat','t_ade'],['t_nat','t_ele'],['t_edw','t_bev'],
      ['t_alv','t_liv_alv'],['t_ade','t_liv_ade'],
      ['t_har','t_ray'],['t_har','t_jos'],['t_har','t_don'],['t_ray','t_liv_ray'],
      ['t_dav','t_djk'],['t_dav','t_dbe'],['t_dav','t_dro'],
      ['t_max','t_cha'],['t_max','t_hry'],['t_max','t_sam'],['t_max','t_hym'],
      ['t_cha','t_mel'],['t_hry','t_cla'],
      ['t_wlb','t_wsm'],['t_wsm','t_erw'],['t_erw','t_liv_erw']
    ]
  },

  minsk: {
    label: "Minsk & Davydovka",
    subtitle: "Belarus · Hornell/Rochester NY, Scranton PA & London branches",
    width: 1760,
    height: 420,
    dividers: [520, 1220],
    defaultNote: "<strong>Minsk &amp; Davydovka, Belarus:</strong> Three emigrant branches trace to Minsk — Hornell/Rochester NY (Spitulnik), Scranton PA (Spitalnick / Spencer), and St Marylebone, London. The Hornell and Scranton branches later united in marriage.",
    nodes: [
      // Branch 1 (Teal): Frank & Rose Cominsky Spitulnik (Hornell / Rochester, NY)
      { id: 'm_frk', x: 260, y: 42, w: 260, h: 56, title: 'Frank & Rose Cominsky Spitulnik', sub: '1886–1956 · Hornell / Rochester, NY', tone: 'teal', status: 'emigrated', note: 'Emigrated from Minsk, Belarus and settled in Hornell and Rochester in western New York. Children included Isadore (m. Dorothy Gimple 1937), Ben, Harry, Sol, Myer, and Pauline (m. Howard Kaplan 1961).' },
      { id: 'm_har', x: 100, y: 158, w: 120, h: 54, title: 'Harry H.', sub: '1919–1971 · NY', tone: 'teal', status: 'emigrated', note: 'Harry H. Spitulnik (1919–1971; m. Rissel Horn, June/July 1946, Scranton Times-Tribune), son of Frank & Rose.' },
      { id: 'm_sol', x: 240, y: 158, w: 136, h: 54, title: 'Sol J. & Florence', sub: 'm. Florence Legumsky', tone: 'teal', status: 'emigrated', note: 'Sol J. Spitulnik & Florence Legumsky; children Jerry E. Spitulnik (d. 2016) and Susan Spitulnik Platt (d. 2020).' },
      { id: 'm_ben', x: 400, y: 158, w: 150, h: 54, title: 'Ben & Dorothy', sub: 'm. 1938/39 (Scranton)', tone: 'teal', status: 'emigrated', note: 'Ben Spitulnik of Hornell married Dorothy Spitalnick of Scranton, PA (Dec. 1938 / Mar. 1939, Scranton Tribune) — uniting the two Minsk-origin American branches. Children: Jack (1942–2017), Arlene Jablon, and Richard.' },
      { id: 'm_jer', x: 150, y: 274, w: 112, h: 52, title: 'Jerry E.', sub: 'd. 2016 · MD', tone: 'teal', status: 'emigrated', note: 'Jerry E. Spitulnik (d. Oct. 10, 2016, Baltimore Sun; m. Lois Attman Aug. 1965, Harrisburg), son of Sol J. & Florence.' },
      { id: 'm_sus', x: 276, y: 274, w: 116, h: 52, title: 'Susan Platt', sub: 'd. 2020 · NY', tone: 'teal', status: 'emigrated', note: 'Susan P. Spitulnik Platt (d. 2020; m. Allen Abraham Platt 1961–62, Rochester Times-Union), daughter of Sol J. & Florence.' },
      { id: 'm_jck', x: 416, y: 274, w: 128, h: 52, title: 'Jack Spitulnik', sub: '1942–2017 · NY/FL', tone: 'teal', status: 'emigrated', note: 'Jack Spitulnik (d. May 7, 2017, Sarasota, age 75; m. Gail M. Rousso July 1968, Rochester Democrat and Chronicle), son of Ben & Dorothy.' },
      { id: 'm_liv_jck', x: 416, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in the United States from Jack Spitulnik. Names and personal details are withheld for privacy.' },

      // Branch 2 (Indigo): Joseph R. & Sara Chertok (Scranton / LA / Miami)
      { id: 'm_jos', x: 870, y: 42, w: 270, h: 56, title: 'Joseph R. & Sara Chertok', sub: '1886–1972 · Scranton › LA / Miami', tone: 'indigo', status: 'emigrated', note: 'Joseph R. Spitalnick (Getzel Spetalnek) arrived 1907 from Davydovka / Minsk on the S.S. Friesland. Two sons (Morry and Lionel) changed their surname to Spencer.' },
      { id: 'm_mry', x: 595, y: 158, w: 114, h: 54, title: 'Morry Spencer', sub: '1910–1992 · CA', tone: 'indigo', status: 'emigrated', note: 'Morry (Morris) Spitalnick → Spencer (1910–1992, Orange County, CA; m. Sara Lillian Rosenblum Nov. 24, 1932, Scranton Republican).' },
      { id: 'm_mil', x: 708, y: 158, w: 98, h: 54, title: 'Mildred Allen', sub: '1912–1989 · PA', tone: 'indigo', status: 'emigrated', note: 'Mildred Spitalnick Rosenberg Allen (1912–1989, Scranton, PA).' },
      { id: 'm_ade', x: 816, y: 158, w: 102, h: 54, title: 'Adele Book', sub: 'later Baldinger', tone: 'indigo', status: 'emigrated', note: 'Adele Spitalnick married George Book June 5, 1939 and Harold Baldinger Feb. 24, 1964 (Scranton Tribune); mother of Samuel H. Book (1940–2016).' },
      { id: 'm_lio', x: 932, y: 158, w: 116, h: 54, title: 'Lionel Spencer', sub: '1923–2020 · FL', tone: 'indigo', status: 'emigrated', note: 'Lionel L. Spitalnick → Lionel P. Spencer (1923–2020, Delray Beach, FL; m. Marion Huttler Mar. 1951, Scranton Times-Tribune).' },
      { id: 'm_dav', x: 1044, y: 158, w: 96, h: 54, title: 'David', sub: '1926–2016 · FL', tone: 'indigo', status: 'emigrated', note: 'David Spitalnick (1926–2016, Scranton → Davie, FL).' },
      { id: 'm_dor', x: 1152, y: 158, w: 108, h: 54, title: 'Dorothy Spitulnik', sub: 'm. Ben (Hornell)', tone: 'indigo', status: 'emigrated', note: 'Dorothy ("Little Dorothy") Spitalnick of Scranton married Ben Spitulnik of Hornell, NY.' },
      { id: 'm_sbk', x: 816, y: 274, w: 116, h: 52, title: 'Samuel H. Book', sub: '1940–2016 · MD', tone: 'indigo', status: 'emigrated', note: 'Samuel H. Book (1940–2016, Cabin John, MD), son of Adele Spitalnick & George Book.' },
      { id: 'm_don', x: 944, y: 274, w: 122, h: 52, title: 'Donald Spencer', sub: '~1955–2022 · FL', tone: 'indigo', status: 'emigrated', note: 'Donald "Don" Spencer (~1955–2022, St. Augustine, FL; m. Vickie Riccardo), son of Lionel P. Spencer.' },
      { id: 'm_liv_lio', x: 1068, y: 274, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living generation in the United States descending from Lionel P. Spencer. Names and personal details are withheld for privacy.' },
      { id: 'm_liv_don', x: 944, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in the United States from Donald Spencer. Names and personal details are withheld for privacy.' },

      // Branch 3 (Amber): Aaron Harris & Sarah (St Marylebone, London)
      { id: 'm_lon', x: 1490, y: 42, w: 250, h: 56, title: 'Aaron Harris & Sarah', sub: 'b. ~1881 · St Marylebone, London', tone: 'amber', status: 'emigrated', note: '1911 and 1921 England censuses (22 Foley St., St Marylebone) record eldest son Morris as born in Minsk, Belarus.' },
      { id: 'm_mor', x: 1310, y: 158, w: 122, h: 54, title: 'Morris & Betsy', sub: 'b. 1900 Minsk · UK', tone: 'amber', status: 'emigrated', note: 'Morris Spitalnick (b. Aug. 28, 1900, Minsk; m. Betsy Steinberg, Stepney 1927).' },
      { id: 'm_sam', x: 1436, y: 158, w: 108, h: 54, title: 'Samuel', sub: 'b. 1906 · London', tone: 'amber', status: 'emigrated', note: 'Samuel (Sam) Spitalnick (b. July 22, 1906, London).' },
      { id: 'm_sop', x: 1552, y: 158, w: 106, h: 54, title: 'Sophia', sub: 'b. 1911 · London', tone: 'amber', status: 'emigrated', note: 'Sophia (Sophie) Spitalnick (b. July 19, 1911, London).' },
      { id: 'm_ann', x: 1662, y: 158, w: 96, h: 54, title: 'Annie', sub: 'b. ~1916 · UK', tone: 'amber', status: 'emigrated', note: 'Annie Spitalnick (b. ~1916, London).' }
    ],
    edges: [
      ['m_frk','m_har'],['m_frk','m_sol'],['m_frk','m_ben'],
      ['m_sol','m_jer'],['m_sol','m_sus'],['m_ben','m_jck'],['m_jck','m_liv_jck'],
      ['m_jos','m_mry'],['m_jos','m_mil'],['m_jos','m_ade'],['m_jos','m_lio'],['m_jos','m_dav'],['m_jos','m_dor'],
      ['m_ade','m_sbk'],['m_lio','m_don'],['m_lio','m_liv_lio'],['m_don','m_liv_don'],
      ['m_lon','m_mor'],['m_lon','m_sam'],['m_lon','m_sop'],['m_lon','m_ann']
    ]
  },

  kovno: {
    label: "Kovno (Kaunas)",
    subtitle: "Lithuania · Bronx & Manhattan immigrant branch",
    width: 720,
    height: 440,
    dividers: [],
    defaultNote: "<strong>Kovno (Kaunas), Lithuania:</strong> Major Lithuanian Jewish hub; Joseph Spitalnick (b. 1877) emigrated to New York in 1904 and raised his family in the Bronx and Manhattan.",
    nodes: [
      { id: 'k_jos', x: 360, y: 42, w: 250, h: 56, title: 'Joseph & Rose Katz Spitalnick', sub: '1877–1962 · Bronx & Manhattan', tone: 'indigo', status: 'emigrated', note: 'Joseph Spitalnick (b. March 15, 1877, Kovno) arrived Sept. 1904 on the S.S. New York; married Rose Katz.' },
      { id: 'k_har', x: 88, y: 158, w: 112, h: 54, title: 'Harry', sub: '1909–1993 · NY', tone: 'indigo', status: 'emigrated', note: 'Harry Spitalnik (1909–1993, Bronx/Yonkers, NY), son of Joseph & Rose Katz.' },
      { id: 'k_lou', x: 206, y: 158, w: 112, h: 54, title: 'Louis', sub: '1912–1991 · NY', tone: 'indigo', status: 'emigrated', note: 'Louis Spitalnik (1912–1991, Bronx, NY), son of Joseph & Rose Katz.' },
      { id: 'k_isi', x: 326, y: 158, w: 116, h: 54, title: 'Irving (Isidore)', sub: '1915–2006 · FL', tone: 'indigo', status: 'emigrated', note: 'Isidore / Irving Spitalnik (1915–2006, Manhattan → Coral Springs, FL), son of Joseph & Rose Katz.' },
      { id: 'k_jac', x: 472, y: 158, w: 152, h: 54, title: 'Jack & Betty Berlowitz', sub: 'b. 1904 · Bronx, NY', tone: 'indigo', status: 'emigrated', note: 'Jack (Jacob) Spitalnik (b. March 15, 1904, Russia; member tree cites Utena, Lithuania) married Betty Berlowitz (b. Orikhiv, Ukraine; d. Jan. 11, 1963) on July 22, 1934 in Brooklyn (#13005), naming parents Joseph Spitalnik & Rose Katz. Daughters: Phyllis (1935–2020), Natalie Oberdorfer (1924–2017), and Barbara.' },
      { id: 'k_fra', x: 616, y: 158, w: 112, h: 54, title: 'Frances Cohen', sub: 'New York', tone: 'indigo', status: 'emigrated', note: 'Frances Spitalnik Cohen, daughter of Joseph & Rose Katz.' },
      { id: 'k_liv_har', x: 88, y: 274, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in the United States from Harry Spitalnik. Names and personal details are withheld for privacy.' },
      { id: 'k_liv_isi', x: 326, y: 274, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in the United States from Irving (Isidore) Spitalnik. Names and personal details are withheld for privacy.' },
      { id: 'k_phy', x: 472, y: 274, w: 146, h: 52, title: 'Phyllis Spitalnick', sub: '1935–2020 · NY', tone: 'indigo', status: 'emigrated', note: 'Phyllis Spitalnick (Oct. 23, 1935 – Jan. 19, 2020, New York), daughter of Jack & Betty Berlowitz; sisters Natalie Oberdorfer (1924–2017) and Barbara.' },
      { id: 'k_liv_jac', x: 472, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in the United States from Jack & Betty Spitalnik. Names and personal details are withheld for privacy.' }
    ],
    edges: [
      ['k_jos','k_har'],['k_jos','k_lou'],['k_jos','k_isi'],['k_jos','k_jac'],['k_jos','k_fra'],
      ['k_har','k_liv_har'],['k_isi','k_liv_isi'],['k_jac','k_phy'],['k_phy','k_liv_jac']
    ]
  },

  grodno: {
    label: "Grodno & Janów",
    subtitle: "Poland / Belarus · Manhattan & Roslyn, NY branch",
    width: 780,
    height: 490,
    dividers: [],
    defaultNote: "<strong>Grodno &amp; Janów (Białystok region):</strong> Chaim Wolf Spitalnik and Lime Korik's son Jacob emigrated to New York around 1905 and ran an Upper East Side kosher delicatessen, while a sister emigrated to London.",
    nodes: [
      { id: 'g_wlf', x: 390, y: 42, w: 270, h: 56, title: 'Chaim Wolf Spitalnik & Lime Korik', sub: 'b. ~1855 · Janów / Białystok area', tone: 'indigo', status: 'stayed', note: 'Parents of Jacob Spitalnik in the Janów / Grodno / Białystok borderland.' },
      { id: 'g_jac', x: 270, y: 158, w: 260, h: 54, title: 'Jacob ("Jack") & Rose Sivek', sub: '1889–1975 · UES Deli, New York', tone: 'indigo', status: 'emigrated', note: 'Immigrated ~1905; owned an Upper East Side kosher delicatessen. After Rose Sivek (1890–1934) died young, he remarried Frances.' },
      { id: 'g_sis', x: 590, y: 158, w: 200, h: 54, title: 'London Sister / Branch', sub: 'Emigrated to London, UK', tone: 'indigo', status: 'emigrated', note: 'Family oral history notes a sister of Jacob who emigrated to London; documentary confirmation pending.' },
      { id: 'g_reu', x: 115, y: 274, w: 145, h: 52, title: 'Reuben Spencer', sub: '1914 · m. Sarah', tone: 'indigo', status: 'emigrated', note: 'Reuben ("Ruby") Spitalnik took the surname Spencer around WWII; married Sarah.' },
      { id: 'g_irv', x: 275, y: 274, w: 145, h: 52, title: 'Irving Spitalnik', sub: '1916–1983 · Roslyn, NY', tone: 'indigo', status: 'emigrated', note: 'Irving Spitalnik (1916–1983, Roslyn, NY; m. Pearl Schargel) — lived next door to Great Neck\'s Irving Spitalnick from Petrikov.' },
      { id: 'g_leo', x: 435, y: 274, w: 145, h: 52, title: 'Leonard Spitalnik', sub: '1924–1990 · NY', tone: 'indigo', status: 'emigrated', note: 'Leonard Spitalnik (1924–1990, New Rochelle, NY; m. Marion Gilbert).' },
      { id: 'g_liv_irv1', x: 275, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living generation in the United States descending from Irving Spitalnik. Names and personal details are withheld for privacy.' },
      { id: 'g_liv_irv2', x: 275, y: 448, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living generation in the United States descending from Irving Spitalnik. Names and personal details are withheld for privacy.' },
      { id: 'g_liv_leo', x: 435, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in the United States from Leonard Spitalnik. Names and personal details are withheld for privacy.' },
      { id: 'g_liv_uk', x: 590, y: 274, w: 96, h: 34, title: 'Living | UK', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in the United Kingdom. Names and personal details are withheld for privacy.' }
    ],
    edges: [
      ['g_wlf','g_jac'],['g_wlf','g_sis'],
      ['g_jac','g_reu'],['g_jac','g_irv'],['g_jac','g_leo'],
      ['g_irv','g_liv_irv1'],['g_liv_irv1','g_liv_irv2'],
      ['g_leo','g_liv_leo'],['g_sis','g_liv_uk']
    ]
  },

  bessarabia: {
    label: "Ataki & Soroca",
    subtitle: "Moldova (Bessarabia) & Mogilev-Podolskiy · New York, Minneapolis & Melbourne branches",
    width: 2930,
    height: 620,
    dividers: [1310, 1850],
    defaultNote: "<strong>Ataki, Mogilev-Podolskiy &amp; Soroca (Bessarabia / Dniester River):</strong> Three branches from the Dniester borderland — including Louis Spitalnic &amp; Dora Kutzer's large New York family (confirmed via Harry's 1944 Bronx death certificate #7273), the Soroca-to-Melbourne branch, and the London–Winnipeg–Minneapolis line.",
    nodes: [
      // Branch 1 (Amber): Louis & Dora Kutzer -> Harry (Gersh) & Riva Fox (Ataki / Mogilev-Podolskiy -> NY)
      { id: 'b_lou0', x: 640, y: 42, w: 260, h: 56, title: 'Louis Spitalnic & Dora Kutzer', sub: 'b. ~1850 · Bessarabia / Podolia', tone: 'amber', status: 'stayed', note: 'Confirmed parents of Harry Spitalnic on his 1944 Bronx death certificate (#7273, D-B-1944-0007273).' },
      { id: 'b_har', x: 640, y: 158, w: 270, h: 56, title: 'Harry (Gersh) & Riva Fox', sub: '1876–1944 · Ataki › Bronx (8 children)', tone: 'amber', status: 'emigrated', note: 'Harry Spitalnic (Dec. 10, 1876 – July 18, 1944, barber, 1996 Davidson Ave, Bronx; buried Mt. Hebron) and Riva Fox (1878–1936). Had eight children.' },

      // Harry & Riva's 8 children (Row 3)
      { id: 'b_sam', x: 310, y: 274, w: 260, h: 54, title: 'Sam & Freida Kraskow Spitalnic', sub: '1900–1962 · S.S. La Savoie 1921', tone: 'amber', status: 'emigrated', note: 'Sam (Shlomo) Spitalnic (1900–1962, arrived 1921 on S.S. La Savoie via Bucharest) and Freida Kraskow (1906–1972, b. Mogilev-Podolskiy). Six children.' },
      { id: 'b_leb', x: 515, y: 274, w: 96, h: 52, title: 'Labele', sub: '~1896–1917', tone: 'amber', status: 'stayed', note: 'Labele (Leb) Spitalnic (c. 1896–1917), eldest son of Harry & Riva.' },
      { id: 'b_dor', x: 625, y: 274, w: 104, h: 52, title: 'Dora Brand', sub: '~1901–1965', tone: 'amber', status: 'emigrated', note: 'Dora Spitalnic Brand (c. 1901–1965), daughter of Harry & Riva.' },
      { id: 'b_zav', x: 740, y: 274, w: 106, h: 52, title: 'Sara Zavlick', sub: '~1907–1969', tone: 'amber', status: 'emigrated', note: 'Sara/Sarah Spitalnic Zavlick (c. 1907–1969), daughter of Harry & Riva.' },
      { id: 'b_lem', x: 862, y: 274, w: 118, h: 52, title: 'Rose Lemberger', sub: '1908–1991', tone: 'amber', status: 'emigrated', note: 'Rose Spitalnic Lemberger (1908–1991), daughter of Harry & Riva.' },
      { id: 'b_min', x: 980, y: 274, w: 98, h: 52, title: 'Minnie', sub: '1910–1969 · NY', tone: 'amber', status: 'emigrated', note: 'Minnie Spitalnic (1910–1969, Flushing, Queens, NY), daughter of Harry & Riva.' },
      { id: 'b_eth', x: 1098, y: 274, w: 118, h: 52, title: 'Ethel Magalnick', sub: '1911–1974 · FL', tone: 'amber', status: 'emigrated', note: 'Ethel Spitalnic Magalnick (1911–1974, Miami-Dade, FL), daughter of Harry & Riva.' },
      { id: 'b_man', x: 1226, y: 274, w: 118, h: 52, title: 'Manya (Miriam)', sub: '1915–2006 · NY', tone: 'amber', status: 'emigrated', note: 'Miriam "Manya" Spitalnic (Aug. 29, 1915, Mogilev-Podolskiy – Mar. 25, 2006, Flushing, NY); informant on father Harry\'s 1944 death certificate.' },

      // Sam & Freida's 6 children (Row 4)
      { id: 'b_lou', x: 100, y: 390, w: 162, h: 52, title: 'Louis & Rae', sub: '1927–1988 · NY', tone: 'amber', status: 'emigrated', note: 'Louis (Lou) Spitalnic (1927–1988, Bronx/Yonkers, NY) and Ida Rae Lieberman.' },
      { id: 'b_fra', x: 266, y: 390, w: 146, h: 52, title: 'Frances Calef', sub: '1928–2019 · NY', tone: 'amber', status: 'emigrated', note: 'Frances "Fran" Spitalnic Calef / Frank (1928–2019, NY; m. Isidore Calef, then Bernard Frank).' },
      { id: 'b_mar', x: 404, y: 390, w: 108, h: 52, title: 'Martin Julius', sub: '1932–1934', tone: 'amber', status: 'emigrated', note: 'Martin Julius Spitalnic (1932–1934, Bronx/Manhattan, buried Mt. Hebron Cemetery).' },
      { id: 'b_cha', x: 528, y: 390, w: 118, h: 52, title: 'Charles', sub: '1944–1995 · NY', tone: 'amber', status: 'emigrated', note: 'Charles "Charlie" Spitalnic (1944–1995, m. Lorraine Goldberg).' },
      { id: 'b_liv_sibs', x: 650, y: 390, w: 104, h: 34, title: 'Living | USA', sub: '', tone: 'amber', status: 'living', note: 'Anonymized living children of Sam & Freida Spitalnic in the United States.' },

      // Row 5 & 6 under Sam & Freida's children
      { id: 'b_bar', x: 100, y: 492, w: 150, h: 52, title: 'Barry Allen', sub: '1951–2006 · NY', tone: 'amber', status: 'emigrated', note: 'Barry Allen Spitalnic (May 20, 1951, Bronx – Jan. 4, 2006, Yonkers, NY; Journal News Jan. 6, 2006; wife Marian, sister Diane Di Paola), son of Louis & Ida Rae Lieberman.' },
      { id: 'b_liv_usa', x: 100, y: 572, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'amber', status: 'living', note: 'Anonymized living descendants in the United States from Barry Allen Spitalnic.' },
      { id: 'b_liv_fra', x: 266, y: 492, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'amber', status: 'living', note: 'Anonymized living descendants in the United States from Frances Spitalnic Calef / Frank.' },
      { id: 'b_liv_cha', x: 528, y: 492, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'amber', status: 'living', note: 'Anonymized living descendants in the United States from Charles Spitalnic.' },
      { id: 'b_liv_sibs2', x: 650, y: 492, w: 104, h: 34, title: 'Living | USA', sub: '', tone: 'amber', status: 'living', note: 'Anonymized living grandchildren and descendants in the United States from Sam & Freida Spitalnic.' },

      // Branch 2 (Teal): Isaac (Jack) & Leah (Ataki/Soroca -> London -> Winnipeg -> Minneapolis)
      { id: 'b_isa', x: 1580, y: 42, w: 265, h: 56, title: 'Isaac ("Jack") & Leah Spitalnick', sub: '1882–1968 · London › Winnipeg › MN', tone: 'teal', status: 'emigrated', note: 'Son of Moshe; lived in Mile End, London (1911), sailed to Montreal on S.S. Virginian (1912) for Winnipeg, then settled in Minneapolis and California.' },
      { id: 'b_mil', x: 1430, y: 158, w: 140, h: 54, title: 'Mildred Kapel', sub: '1911–2010 · London › CA', tone: 'teal', status: 'emigrated', note: 'Mildred Spitalnick Kapel (1911–2010), born London; married Ben Kapelovitz (Minneapolis Star Tribune July 15, 1934); lived Fargo/Minneapolis and California.' },
      { id: 'b_ros', x: 1585, y: 158, w: 140, h: 54, title: 'Rose Stillman', sub: '1913–1979 · Winnipeg › MN', tone: 'teal', status: 'emigrated', note: 'Rose Spitalnick Stillman (1913–1979), born Winnipeg, Manitoba; married David Stillman (Minneapolis Star Tribune Dec. 1935 / July 1936).' },
      { id: 'b_sar', x: 1730, y: 158, w: 118, h: 54, title: 'Sarah', sub: '1915–1915 · MN', tone: 'teal', status: 'emigrated', note: 'Sarah Spitalnick (1915–1915, Minneapolis, MN), infant daughter of Isaac & Leah.' },

      // Branch 3 (Rose): Alick & Hana Spitalnic (Soroca -> Melbourne, Australia)
      { id: 'b_parents', x: 2430, y: 42, w: 310, h: 56, title: 'Moshe Spitalnik & Baila Chaya Spivak', sub: 'Baila · born in Soroca · arrived in 1938', tone: 'rose', status: 'record', note: 'Alick, Sara Rivka and Eva each have an inscription naming Moshe as their father. Baila gave Soroca as her birthplace and named Alick as her son. Eva’s marriage entry names both parents. Moshe’s birthplace is unknown. <a href="https://recordsearch.naa.gov.au/SearchNRetrieve/Interface/ViewImage.aspx?B=6842207&amp;S=1">Baila’s declaration</a> · <a href="https://collections.ajhs.com.au/Detail/objects/428031">Eva’s marriage entry</a>.' },
      { id: 'b_sara', x: 2110, y: 158, w: 300, h: 56, title: 'Sara Rivka Spitalnic & Max Rothberg', sub: 'Sara · d. 1950 · Melbourne', tone: 'rose', status: 'record', note: 'The family tree names Moshe and Baila as Sara’s parents. Her Hebrew gravestone confirms her father’s name, Moshe. The stone names her children Sophie, Sylvia, Jack and Maurice. <a href="https://www.mck.org.au/search/22564">Sara’s inscription</a> · <a href="https://www.mck.org.au/search/22134">Jack’s inscription names both parents</a>.' },
      { id: 'b_eva', x: 2750, y: 158, w: 300, h: 56, title: 'Eva (Chava) Spitalnic & David Lissek', sub: 'Eva · 1901–1987 · Melbourne', tone: 'rose', status: 'emigrated', note: 'The Carlton Synagogue marriage transcription names Morris Spitalnick and Baila Spivak as Eva’s parents and gives Poland as her birthplace. Her birth town is unknown. <a href="https://collections.ajhs.com.au/Detail/objects/428031">Eva’s marriage entry</a>.' },
      { id: 'b_alk', x: 2430, y: 158, w: 300, h: 56, title: 'Alick Spitalnic & Hana Grossman', sub: 'Alick · 1937 Oronsay | Hana · 1938 Remo', tone: 'rose', status: 'emigrated', note: 'Alick sailed from Naples to Melbourne aboard the Oronsay in 1937. In September 1938 his mother Beila, his wife Hana and their four children followed aboard the Remo. Hana was naturalized in Victoria in 1944. <a href="https://recordsearch.naa.gov.au/SearchNRetrieve/Interface/ViewImage.aspx?B=12077000&amp;S=16">Oronsay manifest, line 414</a>.' },
      { id: 'b_sop', x: 1980, y: 274, w: 216, h: 54, title: 'Sophie Spitalnic & Leon Lipp', sub: 'Sophie · 1926–2023', tone: 'rose', status: 'emigrated', note: 'Sophie Spitalnic Lipp (Aug. 20, 1926 – Nov. 22, 2023); married Leonardus Lipp at Temple Beth Israel, Melbourne in Dec. 1945.' },
      { id: 'b_jef', x: 1980, y: 390, w: 132, h: 52, title: 'Dr. Jeffrey Lipp', sub: '1951–1997 · Melb.', tone: 'rose', status: 'emigrated', note: 'Dr. Jeffrey Lipp (Nov. 6, 1951 – Aug. 9, 1997, Melbourne), son of Sophie Spitalnic & Leon Lipp.' },
      { id: 'b_mor', x: 2210, y: 274, w: 238, h: 54, title: 'Morry Spitalnic & Simone Rochman', sub: 'Morry · 1928–2017', tone: 'rose', status: 'emigrated', note: 'Maurice "Morry" Spitalnic (Aug. 16, 1928, Soroca – Apr. 8, 2017, Melbourne); married Simone Rochman in 1951.' },
      { id: 'b_sol', x: 2450, y: 274, w: 216, h: 54, title: 'Sol Spitalnic & Ellen Beer', sub: 'Sol · 1932–2016', tone: 'rose', status: 'emigrated', note: 'Solomon "Sol" Spitalnic (Jan. 13, 1932 – July 19, 2016, Melbourne; married Ellen Beer in 1956; remembered in the Australian Jewish News July 28, 2016 boxing tribute).' },
      { id: 'b_uk_child', x: 2655, y: 274, w: 146, h: 34, title: 'Sibling | England', sub: '', tone: 'rose', status: 'living', note: 'One of Alick and Hana’s five children later moved to England.' },
      { id: 'b_aus_child', x: 2830, y: 274, w: 168, h: 34, title: 'Sibling | Australian-born', sub: '', tone: 'rose', status: 'living', note: 'One of Alick and Hana’s five children was born in Australia after the family’s arrival.' },
      { id: 'b_liv_mor', x: 2210, y: 390, w: 128, h: 34, title: 'Living | Australia', sub: '', tone: 'rose', status: 'living', note: 'Anonymized living descendants in Australia from Maurice & Simone Spitalnic.' },
      { id: 'b_liv_sol', x: 2450, y: 390, w: 128, h: 34, title: 'Living | Australia', sub: '', tone: 'rose', status: 'living', note: 'Anonymized living descendants in Australia from Solomon & Ellen Spitalnic.' }
    ],
    edges: [
      ['b_lou0','b_har'],
      ['b_har','b_sam'],['b_har','b_leb'],['b_har','b_dor'],['b_har','b_zav'],['b_har','b_lem'],['b_har','b_min'],['b_har','b_eth'],['b_har','b_man'],
      ['b_sam','b_lou'],['b_sam','b_fra'],['b_sam','b_mar'],['b_sam','b_cha'],['b_sam','b_liv_sibs'],
      ['b_lou','b_bar'],['b_bar','b_liv_usa'],['b_fra','b_liv_fra'],['b_cha','b_liv_cha'],['b_liv_sibs','b_liv_sibs2'],
      ['b_isa','b_mil'],['b_isa','b_ros'],['b_isa','b_sar'],
      ['b_parents','b_sara'],['b_parents','b_alk'],['b_parents','b_eva'],
      ['b_alk','b_sop'],['b_alk','b_mor'],['b_alk','b_sol'],['b_alk','b_uk_child'],['b_alk','b_aus_child'],
      ['b_sop','b_jef'],['b_mor','b_liv_mor'],['b_sol','b_liv_sol']
    ]
  },

  vilna: {
    label: "Vilna (Vilnius)",
    subtitle: "Lithuania · Two New York families and a nineteenth-century Vilnius household",
    width: 1890,
    height: 490,
    dividers: [680, 1180],
    sections: [{ label: 'Yonkers', x: 340 }, { label: 'Brooklyn & Kingston', x: 930 }, { label: 'Merkinė → Vilnius', x: 1360 }],
    evidenceNote: 'The Merkinė conscript and the Vilnius veteran may be the same man. Their connection to the two New York households is unknown.',
    defaultNote: "<strong>Vilna (Vilnius), Lithuania:</strong> Two documented early-1900s immigrant households settled in Yonkers and Brooklyn/Kingston, New York, while more than 220 archival records document Vilna families back to 1774.",
    nodes: [
      { id: 'v_gir', x: 1360, y: 42, w: 250, h: 52, title: 'Mordkhel son of Girsh', sub: 'Merkinė · died 1831', tone: 'amber', status: 'stayed', note: 'The 1834 Merkinė revision identifies Mordkhel, his father Girsh and his son Movsha. LVIA 515/15/591, p. 469, registration 258.' },
      { id: 'v_con', x: 1360, y: 158, w: 250, h: 52, title: 'Movsha son of Mordkhel', sub: 'Merkinė · conscripted 1838', tone: 'amber', status: 'record', note: 'Age 10 in 1834. The 1850 revision records his 1838 conscription. LVIA 515/15/916, p. 628, registration 273.' },
      { id: 'v_vet', x: 1730, y: 158, w: 270, h: 52, title: 'Movsha & Khaya', sub: 'Vilnius · registered 1873', tone: 'amber', status: 'record', note: 'The admission calls Movsha son of Mordkhel a retired private. His age, patronymic and service fit the Merkinė conscript. The admission gives no previous town. <a href="https://www.familysearch.org/ark:/61903/3:1:3QHK-1769-XXY6">Original admission</a>.' },
      { id: 'v_twins', x: 1730, y: 274, w: 245, h: 52, title: 'Motka & Meer', sub: 'Twin sons · age 12 in 1873', tone: 'amber', status: 'record', note: 'Both boys appear with their parents in the <a href="https://www.familysearch.org/ark:/61903/3:1:3QHN-G769-N937">original household schedule</a>.' },
      // Branch 1 (Teal): Louis & Molly (Yonkers, NY)
      { id: 'v_lou', x: 340, y: 42, w: 230, h: 56, title: 'Louis & Molly Spitalnik', sub: 'b. ~1890 · Vilna › Yonkers, NY', tone: 'teal', status: 'emigrated', note: 'Louis Spitalnik (b. ~1890, Vilna) and wife Molly; settled in Yonkers, New York.' },
      { id: 'v_phi', x: 110, y: 158, w: 124, h: 54, title: 'Philip', sub: '1908–1989 · NY/FL', tone: 'teal', status: 'emigrated', note: 'Philip Spitalnik (1908–1989, NY → FL; m. Sara Uttan June 12, 1932, Yonkers Herald Statesman; children Cherie Becker, Jeffrey, and Peter Michael), son of Louis & Molly.' },
      { id: 'v_jac', x: 265, y: 158, w: 124, h: 54, title: 'Jack', sub: '1912–1987 · NY', tone: 'teal', status: 'emigrated', note: 'Jack Spitalnik (1912–1987, Yonkers, NY; m. Alice Friedman Jan. 1936, Herald Statesman; children Jeffrey Harold, Dale Ruth, and Jane Ellen), son of Louis & Molly.' },
      { id: 'v_ida', x: 420, y: 158, w: 132, h: 54, title: 'Ida Goldstein', sub: '1914–2008 · NY/FL', tone: 'teal', status: 'emigrated', note: 'Ida Spitalnik Goldstein (1914–2008, NY → FL; m. Murray Goldstein Feb. 2, 1941, Herald Statesman, also naming brother Louis Irving), daughter of Louis & Molly.' },
      { id: 'v_pau', x: 580, y: 158, w: 140, h: 54, title: 'Paul Chase / Spencer', sub: 'Name change · NY', tone: 'teal', status: 'emigrated', note: 'Paul Spitalnik married Loraine Cole in 1954 as Paul Chase (Yonkers Herald Statesman Aug. 30, 1954, naming father Louis and brother Philip); later listed as Paul Spencer in sister Ida Goldstein\'s 2008 obituary.' },
      { id: 'v_che', x: 110, y: 274, w: 132, h: 52, title: 'Cherie Becker', sub: '1936–1999 · NY/FL', tone: 'teal', status: 'emigrated', note: 'Cherie Rhoda Spitalnik Becker (1936–1999, NY → FL; m. Arnold Becker 1958, Herald Statesman), daughter of Philip & Sara Uttan Spitalnik.' },
      { id: 'v_jef', x: 265, y: 274, w: 132, h: 52, title: 'Jeffrey Spitalnik', sub: '1939–2009 · NY', tone: 'teal', status: 'emigrated', note: 'Jeffrey Harold Spitalnik (1939–2009, White Plains, NY; m. Gale Esther Werman Apr. 22, 1962, Herald Statesman), son of Jack & Alice Friedman Spitalnik.' },
      { id: 'v_liv_jef', x: 265, y: 374, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in the United States from Jeffrey Spitalnik.' },
      { id: 'v_liv_ida', x: 420, y: 274, w: 100, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in the United States from Ida Spitalnik Goldstein.' },

      // Branch 2 (Indigo): Hyman & Sarah Kitt (Brooklyn & Kingston, NY)
      { id: 'v_hym', x: 930, y: 42, w: 260, h: 56, title: 'Hyman & Sarah Kitt Spetalnick', sub: '1893–1974 · Brooklyn & Kingston', tone: 'indigo', status: 'emigrated', note: 'Hyman Spetalnick (1893–1974, born Vilna) and Sarah Kitt; settled in Brooklyn and Kingston, NY.' },
      { id: 'v_max', x: 770, y: 158, w: 124, h: 54, title: 'Max ("Mack")', sub: '1914–1996 · NY', tone: 'indigo', status: 'emigrated', note: 'Max / Mack Spetalnik (1914–1996, NY), son of Hyman & Sarah.' },
      { id: 'v_wil', x: 920, y: 158, w: 132, h: 54, title: 'William', sub: '1918–2005 · NY/AZ', tone: 'indigo', status: 'emigrated', note: 'William Spetalnick (1918–2005, NY → AZ), son of Hyman & Sarah.' },
      { id: 'v_her', x: 1075, y: 158, w: 132, h: 54, title: 'Herbert', sub: '1924–1993 · NY/FL', tone: 'indigo', status: 'emigrated', note: 'Herbert Spetalnik (1924–1993, NY → FL), son of Hyman & Sarah.' }
    ],
    edges: [
      ['v_gir','v_con'],['v_con','v_vet','identity'],['v_vet','v_twins'],
      ['v_lou','v_phi'],['v_lou','v_jac'],['v_lou','v_ida'],['v_lou','v_pau'],
      ['v_phi','v_che'],['v_jac','v_jef'],['v_jef','v_liv_jef'],['v_ida','v_liv_ida'],
      ['v_hym','v_max'],['v_hym','v_wil'],['v_hym','v_her']
    ]
  },

  sirvintos: {
    label: "Širvintos & Bagaslaviškis",
    subtitle: "Lithuania · Two families with descendants in New York, Johannesburg and Buenos Aires",
    width: 2780,
    height: 858,
    dividers: [1235, 2380],
    sections: [{ label: 'Shapsha & Khana', x: 620 }, { label: 'Pinkhos and his sons', x: 1740 }, { label: 'Rubin & Khaia', x: 2580 }],
    evidenceNote: 'Shapsha’s and Pinkhos’s families shared Bagaslaviškis. Their common ancestor is unknown. Rubin and Khaia appear separately because their household has yet to be linked to either family.',
    defaultNote: "Elia of Buenos Aires and the brothers Ayzik and Szloma of Paberžė were first cousins through Pinkhos. If Solomon of New York was their cousin Zelman, he belonged to this same generation.",
    nodes: [
      // Branch 1 (Teal -> NY / Amber -> South Africa): Vulf d. 1788 lineage
      { id: 's_vul', x: 620, y: 36, w: 220, h: 52, title: 'Vulf Shpitalnik', sub: 'd. 1788 · Bagaslaviškis', tone: 'teal', status: 'stayed', note: 'Earliest documented patriarch in Bagaslaviškis / Širvintos, Lithuania (d. 1788).' },
      { id: 's_mov', x: 620, y: 122, w: 240, h: 52, title: 'Movsha & Bella (Bina)', sub: '1748–1834 · Bagaslaviškis', tone: 'teal', status: 'stayed', note: 'Movsha Vulfowicz Shpitalnik (1748–1834) and wife Bella/Bina (b. 1755); documented across 36 Lithuanian archival tax-list records.' },
      { id: 's_bor', x: 620, y: 208, w: 220, h: 52, title: 'Borukh & Gena', sub: '1838 & 1851 · Bagaslaviškis', tone: 'teal', status: 'stayed', note: 'Gena appears in the 1838 register. The 1851 original names Borukh Vulf son of Movsha and his son Vulf Mayrym. The identity of this Borukh as Shlioma’s father remains open.' },
      { id: 's_shl', x: 620, y: 294, w: 220, h: 52, title: 'Shlioma & Nerka', sub: 'b. 1824 / 1834 · Bagaslaviškis', tone: 'teal', status: 'stayed', note: 'Shlioma Shpitalnik (b. 1824) and wife Nerka (b. 1834), Bagaslaviškis.' },
      { id: 's_sha', x: 620, y: 380, w: 260, h: 54, title: 'Shapsha & Khana Krum', sub: 'b. 1864 / 1867 · Bagaslaviškis', tone: 'teal', status: 'stayed', note: 'Shapsha (Shabtai Elchanon HaCohen) & Khana Krum (daughter of Iosel Krum & Etel); Khana’s maiden surname Krum is explicitly confirmed on son Movsha Itsek’s May 3, 1927 Vadokliai marriage record (LVIA/1817/1/167). Harry’s 1917 Brooklyn marriage gave Hanna Cohen, reflecting the family’s Kohanic status.' },

      { id: 's_eljasz', x: 1065, y: 472, w: 250, h: 54, title: 'Elie / Eljasz Szpitalnik', sub: 'Bagaslaviškis → Vilnius · tailor', tone: 'teal', status: 'record', note: 'The 1922 Vilnius register identifies a Bagaslaviškis-born tailor whose parents were Szepszel and Chana. The family list records Elie as Shapsha’s son. <a href="https://eais.archyvai.lt/repo-ext/view/446027066">Vilnius household register, sheet 43</a>.' },
      { id: 's_yzel', x: 1700, y: 472, w: 245, h: 52, title: 'Zelman son of Isroel', sub: 'Age 17 · Bagaslaviškis register', tone: 'indigo', status: 'record', note: 'The register distinguishes this Zelman from his uncle of the same name, father of Elia. LVIA 498/4/100, p. 45, household 119.' },
      { id: 's_rubin', x: 2580, y: 294, w: 300, h: 56, title: 'Rubin son of Borukh & Khaia', sub: 'Širvintos transfer · 1878', tone: 'rose', status: 'record', note: 'The <a href="https://www.familysearch.org/ark:/61903/3:1:3QHK-572R-B39L-V">original transfer schedule</a> names both spouses and three sons. Gdali’s death entry gives his father as Shlioma Ruvinas. Identifying him with Shlioma, husband of Nerka, remains unresolved.' },
      { id: 's_gdali', x: 2580, y: 380, w: 300, h: 56, title: 'Gdali, Khaim & Mordkhel', sub: 'Sons · ages 17, 15 and 5 in 1878', tone: 'rose', status: 'record', note: 'Gdali’s <a href="https://eais.archyvai.lt/repo-ext/view/284105478">1933 Širvintos death entry</a> identifies his parents as Shlioma Ruvinas and Khaya.' },

      // Split into two continents (Row 6)
      { id: 's_har', x: 175, y: 472, w: 260, h: 54, title: 'Harry & Dora Crystal', sub: '1892–1967 · New York', tone: 'teal', status: 'emigrated', note: 'Harry (Girsha Zundel) Spitalnick (1892–1967) and Dora Crystal (1897–1978); arrived in New York in February 1913 aboard the Neckar as Hirsch. He gave Wilkomir as his birthplace and last residence.' },
      { id: 's_ios', x: 470, y: 472, w: 245, h: 54, title: 'Samuel (Shlioma Iosel)', sub: '1890–1951 · Brooklyn, NY', tone: 'teal', status: 'emigrated', note: 'Samuel Spitalnick (Shlioma Iosel Shpitalnik, Apr. 11, 1890 – May 4, 1951, Queens, NY); arrived June 19, 1911 from Rotterdam as Schloime Spitalnik, lived at 25 Jefferson St., Brooklyn (witness on brother Harry’s 1926 naturalization petition), and his gravestone reads Shloma b. Shabtai Elchanon.' },
      { id: 's_its', x: 755, y: 472, w: 245, h: 54, title: 'Movsha Itsek & Rasel Shliom', sub: 'b. 1893 Vilnius · m. 1927 Vadokliai', tone: 'teal', status: 'stayed', note: 'Born Feb. 9, 1893 in Vilnius; married Rasel Shliom on May 3, 1927 in Vadokliai, Panevėžys (LVIA/1817/1/167), explicitly naming parents Shabsel and Khana Krum.' },
      { id: 's_eli', x: 1065, y: 564, w: 260, h: 54, title: 'Elias ("Eliyahu / Eltzik") & Minnie', sub: 'd. 1982 · Johannesburg, SA', tone: 'amber', status: 'emigrated', note: 'Elias / Eliyahu ("Eltzik") Spitalnik (d. July 9, 1982, Johannesburg; gravestone reads Eliyah son of Shabtai the Kohen) and Minnie / Menucha Milstein (m. Aug. 1937; d. Aug. 2, 1997). Confirmed by South African descendant testimony (Dec. 2026): came from Vilkomir/Ukmergė to South Africa in the 1930s with two brothers (including Samuel) who went to the United States; matches the 1922 Vilnius register (Eljasz, tailor born in Bagaslaviškis, son of Szepszel and Chana).' },

      // Row 7 & 8
      { id: 's_mor', x: 175, y: 564, w: 260, h: 54, title: 'Morris S. & Ruth Strumwasser', sub: '1917–2011 · New York', tone: 'teal', status: 'emigrated', note: 'Morris S. Spitalnick (1917–2011) and Ruth Strumwasser (1924–2003), New York.' },
      { id: 's_liv_ny', x: 175, y: 648, w: 120, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in the United States from Morris S. & Ruth Spitalnick.' },
      { id: 's_liv_sa', x: 1065, y: 648, w: 160, h: 34, title: 'Living | South Africa', sub: '', tone: 'amber', status: 'living', note: 'Anonymized living descendants in South Africa from Elias & Minnie Spitalnik.' },

      {"id": "s_pin", "x": 1740, "y": 294, "w": 245, "h": 52, "title": "Pinkhos son of Movsha", "sub": "Bagaslaviškis · 1874 & 1907", "tone": "indigo", "status": "stayed", "note": "The 1874 list places Pinkhos and four sons at Krizluvek. The 1907 register identifies his extended family. His father’s identity beyond the name Movsha remains open."},
      {"id": "s_zel", "x": 1400, "y": 380, "w": 245, "h": 52, "title": "Zelman & Tsernia Fisher", "sub": "Bagaslaviškis / Vilnius", "tone": "indigo", "status": "stayed", "note": "1874 p.291 #122; marriage 1890 #226; family register p.45 #119."},
      {"id": "s_isr", "x": 1700, "y": 380, "w": 245, "h": 52, "title": "Isroel & Leia", "sub": "Bagaslaviškis · register 119", "tone": "indigo", "status": "stayed", "note": "Srol son of Pinkhas in 1874. Their son Zelman, 17 in the later register, is a probable match to Solomon of New York."},
      {"id": "s_tev", "x": 2130, "y": 380, "w": 245, "h": 52, "title": "Tevel & Dvora Kronik", "sub": "Married 1909 · act 1", "tone": "indigo", "status": "stayed", "note": "The marriage identifies Tevel as son of Pinkhus and Dvora as daughter of David."},
      {"id": "s_arg", "x": 1400, "y": 472, "w": 245, "h": 52, "title": "Elia & Nechama", "sub": "Vilnius → Buenos Aires · 1926", "tone": "indigo", "status": "emigrated", "note": "Elia was born 20 August 1892 to Zelman and Tsernia. See also the Buenos Aires tree."},
      {"id": "s_jech", "x": 1400, "y": 564, "w": 245, "h": 52, "title": "Jechonon Szpitalnik", "sub": "Argentina · arrived age 4", "tone": "indigo", "status": "emigrated", "note": "Named with his parents in the 1926 Argentine arrivals."},
      {"id": "s_ayz", "x": 1980, "y": 472, "w": 245, "h": 52, "title": "Ayzik Spitalnik", "sub": "Born 30 Dec 1909 · Paberžė", "tone": "indigo", "status": "stayed", "note": "Birth act 6 names father Tevel son of Pinkhus and mother Dveira daughter of David."},
      {"id": "s_szl", "x": 2240, "y": 472, "w": 245, "h": 52, "title": "Szloma Szpitalnik", "sub": "Paberžė → Vilnius", "tone": "indigo", "status": "stayed", "note": "Two residence entries name Tewel and Dwejra. Both give 12 November for his birth but disagree between 1913 and 1914."},
      { id: 's_sol', x: 1700, y: 564, w: 250, h: 52, title: 'Solomon & Anna Freed', sub: 'b. 1889 · NY 1907', tone: 'indigo', status: 'emigrated', note: 'The 1907 manifest names Salmen’s father Israel. Solomon’s 1914 marriage names Israel and Leab Gerber and gives Wilno as birthplace. The match to Isroel and Leia’s son Zelman remains probable.' },
      { id: 's_pea', x: 1700, y: 648, w: 250, h: 52, title: 'Pearl Spitalnik Albert', sub: '1917–1999 · Brooklyn › Pittsford', tone: 'indigo', status: 'emigrated', note: 'Pearl Spitalnik Albert (1917–1999, Brooklyn → Pittsford, NY), daughter of Solomon & Anna.' },
      { id: 's_joe', x: 1700, y: 735, w: 260, h: 52, title: 'Joellen Albert-Smithe Goldman', sub: 'c.1950–2019 · Penfield, NY', tone: 'indigo', status: 'emigrated', note: 'Joellen Albert-Smithe Goldman (c.1950–2019, Penfield, NY), granddaughter of Solomon & Anna.' },
      { id: 's_liv_ro', x: 1700, y: 823, w: 120, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in the United States from Solomon & Anna Spitalnik.' }
    ],
    edges: [
      ['s_vul','s_mov'],['s_mov','s_bor','probable'],['s_bor','s_shl','probable'],['s_shl','s_sha'],
      ['s_sha','s_har'],['s_sha','s_ios'],['s_sha','s_its'],['s_sha','s_eljasz'],['s_eljasz','s_eli'],['s_rubin','s_gdali'],
      ['s_har','s_mor'],['s_mor','s_liv_ny'],['s_eli','s_liv_sa'],
      ['s_pin','s_isr'],['s_pin','s_tev'],['s_pin','s_zel'],['s_tev','s_ayz'],['s_tev','s_szl'],['s_zel','s_arg'],['s_arg','s_jech'],['s_isr','s_yzel'],['s_yzel','s_sol','identity'],['s_sol','s_pea'],['s_pea','s_joe'],['s_joe','s_liv_ro']
    ]
  },

  buenosaires: {
    label: "Buenos Aires",
    subtitle: "Argentina · Ismael’s family and the 1926 Vilnius arrivals",
    width: 800,
    dividers: [400],
    height: 228,
    defaultNote: "Ismael Spitalnik, the tango bandoneonist, had a son who identified him in a published interview. The second household arrived together from Europe in 1926. Ismael’s parentage remains unresolved.",
    nodes: [
      { id: 'ba_ism', x: 210, y: 58, w: 260, h: 54, title: 'Ismael Spitalnik', sub: '1919–1999 · Buenos Aires', tone: 'teal', status: 'local', note: 'Composer and bandoneonist. The Buenos Aires municipal cultural history places his birth in Buenos Aires on 27 August 1919. He died in Ramos Mejía on 12 October 1999.' },
      { id: 'ba_liv', x: 210, y: 153, w: 155, h: 34, title: 'Living | Argentina', sub: '', tone: 'teal', status: 'living', note: 'Published accounts identify a son and a daughter of Ismael. The proposed connection to the Bagaslaviškis family is unresolved.' },
      { id: 'ba_elja', x: 603, y: 58, w: 303, h: 54, title: 'Elja & Nechama Szpitalnik', sub: 'Vilnius → Buenos Aires · 1926', tone: 'indigo', status: 'emigrated', note: 'Elja was the son of Zelman and Tsernia and grandson of Pinkhos in the Širvintos &amp; Bagaslaviškis diagram. Vilnius passport indexes LCVA 53/7/6856 and 6850 name the couple and their son. All three appear in the Argentine passenger index for the Almanzora, 18 August 1926.' },
      { id: 'ba_jech', x: 603, y: 153, w: 245, h: 52, title: 'Jechonon Szpitalnik', sub: 'Age 4 on arrival · 1926', tone: 'indigo', status: 'emigrated', note: 'Called Yochanan in the passport index and Jechonon in the arrival index. Neither document identifies Ismael as his brother.' }
    ],
    edges: [['ba_ism','ba_liv'],['ba_elja','ba_jech']]
  },

  london: {
    label: "London (Stepney)",
    subtitle: "United Kingdom · Largest historical British Spitalnick / Spital clan (origin TBD)",
    width: 1060,
    height: 490,
    dividers: [],
    defaultNote: "<strong>Stepney / Cable Street, London:</strong> Largest historical British Spitalnick family (29 Mary Ann St. &amp; 17 Philip St.). Two sons (Simon and Judah/John) legally shortened the surname to <strong>Spital</strong>.",
    nodes: [
      { id: 'l_mor', x: 530, y: 42, w: 230, h: 56, title: 'Morris Spitalnick', sub: 'b. ~1853 · Eastern Europe › London', tone: 'amber', status: 'emigrated', note: 'Patriarch of the Stepney / Cable St. London Spitalnick clan; exact Eastern European town still being researched.' },
      { id: 'l_jac', x: 530, y: 158, w: 260, h: 54, title: 'Jacob & Annie Spitalnick', sub: 'c.1872–1919 · St George in the East', tone: 'amber', status: 'emigrated', note: 'Jacob (c.1872–1919) and Annie Spitalnick (b. ~1875), 1911–1921 Stepney census households.' },
      { id: 'l_isr', x: 110, y: 274, w: 136, h: 52, title: 'Israel ("Ernest")', sub: 'c.1896–1947 · UK', tone: 'amber', status: 'emigrated', note: 'Israel (Ernest) Spitalnick (c.1896–1947, Hendon; m. Annie Resnick).' },
      { id: 'l_mrk', x: 268, y: 274, w: 134, h: 52, title: 'Mark ("Max")', sub: '1899–1960 · UK', tone: 'amber', status: 'emigrated', note: 'Mark (Max) Spitalnick (1899–1960, Edmonton; m. Blumah Gersch).' },
      { id: 'l_sar', x: 416, y: 274, w: 120, h: 52, title: 'Sarah Pins', sub: 'b. ~1904 · UK', tone: 'amber', status: 'emigrated', note: 'Sarah Spitalnick (b. ~1904, m. Isaac Pins/Pearce).' },
      { id: 'l_sol', x: 554, y: 274, w: 120, h: 52, title: 'Solomon', sub: 'b. 1905 · UK', tone: 'amber', status: 'emigrated', note: 'Solomon Spitalnick (b. 1905, m. Leah Leibovitch).' },
      { id: 'l_sim', x: 702, y: 274, w: 134, h: 52, title: 'Simon Spital', sub: '1908–1981 · Spital', tone: 'amber', status: 'emigrated', note: 'Simon Spital, born Spitalnick (1908–1981); legally shortened surname to Spital in the 1944 London Gazette.' },
      { id: 'l_mil', x: 830, y: 274, w: 94, h: 52, title: 'Milly', sub: 'b. 1911', tone: 'amber', status: 'emigrated', note: 'Milly Spitalnick (b. 1911, London).' },
      { id: 'l_jud', x: 960, y: 274, w: 136, h: 52, title: 'Judah ("John") Spital', sub: '1914–1985 · UK', tone: 'amber', status: 'emigrated', note: 'Judah (John) Spital (1914–1985, London; m. Ray Clements).' },
      { id: 'l_shn', x: 110, y: 374, w: 146, h: 52, title: 'Mildred Shindler', sub: '1922–2015 · London', tone: 'amber', status: 'emigrated', note: 'Mildred Spitalnick Shindler (1922–2015, London; buried Rainham Cemetery), daughter of Israel & Annie.' },
      { id: 'l_liv_uk', x: 268, y: 374, w: 100, h: 34, title: 'Living | UK', sub: '', tone: 'amber', status: 'living', note: 'Anonymized living descendants in the United Kingdom from Mark & Blumah Spitalnick.' }
    ],
    edges: [
      ['l_mor','l_jac'],
      ['l_jac','l_isr'],['l_jac','l_mrk'],['l_jac','l_sar'],['l_jac','l_sol'],['l_jac','l_sim'],['l_jac','l_mil'],['l_jac','l_jud'],
      ['l_isr','l_shn'],['l_mrk','l_liv_uk']
    ]
  },

  illintsi: {
    label: "Illintsi & Raihorod",
    subtitle: "Ukraine · Brooklyn, Tampa/St. Petersburg & Minneapolis (Spitolnick / Spitalnick)",
    width: 980,
    height: 510,
    dividers: [],
    defaultNote: "<strong>Illintsi (Linitz) &amp; Raihorod, Ukraine:</strong> Two neighboring Vinnytsia Oblast shtetls (~25 km apart) that anchored the Brooklyn-to-Tampa Bay <em>Spitolnick</em> branch (Morris &amp; Eva Bloom, Irving &amp; Sadie Gostnick) and the probable brother Joseph (Zaevy) &amp; Anna Miller line in St. Petersburg and Minneapolis.",
    nodes: [
      { id: 'i_jac', x: 490, y: 42, w: 310, h: 56, title: 'Jacob (Jankel) & Rosie Shapiro Spitalnik', sub: 'b. ~1884 · Raihorod / Illintsi › Brooklyn', tone: 'teal', status: 'emigrated', note: 'Named as Jankel Spitalnik (243 Bristol St., Brooklyn) and Reise Spitalnik (Bucharest, Romania) on son Moiche\'s Sept. 6, 1923 S.S. Saxonia manifest, and as Jacob & Rosie Shapiro on Morris\'s 1928 and Irving\'s 1937 Brooklyn marriage records.' },
      { id: 'i_mor', x: 210, y: 158, w: 250, h: 54, title: 'Morris (Moiche) & Eva Bloom', sub: '1904–1984 · Brooklyn › Tampa, FL', tone: 'teal', status: 'emigrated', note: 'Morris (Moiche) Spitolnick (Feb. 15, 1904, Linitz/Raihorod – Nov. 17, 1984, Tampa, FL; arrived Sept. 6, 1923 on S.S. Saxonia; naturalized 1954 Pet. #519462) married Eva Bloom (1907–1997, Brooklyn Jan. 15, 1928).' },
      { id: 'i_irv', x: 500, y: 158, w: 230, h: 54, title: 'Irving & Sadie Sue Gostnick', sub: 'b. 1911 · Brooklyn, NY (m. 1937)', tone: 'teal', status: 'emigrated', note: 'Irving Spitolnick (b. ~1911) married Sadie Sue Gostnick on Oct. 24, 1937 in Brooklyn, naming parents Jacob & Rose Shapiro.' },
      { id: 'i_jos', x: 790, y: 158, w: 250, h: 54, title: 'Joseph (Zaevy) & Anna Miller', sub: '1907–1998 · Brooklyn › St. Petersburg, FL', tone: 'indigo', status: 'emigrated', note: 'Joseph (Zaevy) Spitalnick (1907/08–Sept. 4, 1998, St. Petersburg, FL; Raihorod naturalization petition; father recorded as Yankel/Jacob b. 1884) and Anna Miller (1912–Feb. 23, 2005); probable brother of Morris & Irving.' },
      { id: 'i_har', x: 150, y: 274, w: 215, h: 52, title: 'Harold S. & Constance Cohen', sub: '1929–2019 · Brooklyn › FL', tone: 'teal', status: 'emigrated', note: 'Harold S. Spitolnick (July 6, 1929 – Jan. 23, 2019, St. Petersburg, FL, USMC) married Constance "Connie" Cohen (1930–Aug. 2, 2017, Port St. Lucie, FL) in Brooklyn in 1951.' },
      { id: 'i_liv_mor', x: 330, y: 274, w: 104, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in the United States from Morris & Eva Bloom Spitolnick. Names and personal details are withheld for privacy.' },
      { id: 'i_liv_jos', x: 790, y: 274, w: 120, h: 34, title: 'Living | USA', sub: '', tone: 'indigo', status: 'living', note: 'Anonymized living descendants in Minnesota and Florida from Joseph (Zaevy) & Anna Miller Spitalnick. Names and personal details are withheld for privacy.' },
      { id: 'i_jam', x: 110, y: 374, w: 185, h: 52, title: 'Jamie Seth Spitolnick', sub: '1958–2006 · Brooklyn › FL', tone: 'teal', status: 'emigrated', note: 'Jamie Seth Spitolnick (Dec. 13, 1958, Brooklyn – Dec. 20, 2006, Port St. Lucie, FL), son of Harold & Constance Cohen Spitolnick.' },
      { id: 'i_liv_har', x: 270, y: 374, w: 104, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living children and grandchildren in the United States from Harold & Constance Spitolnick. Names and personal details are withheld for privacy.' },
      { id: 'i_liv_jam', x: 110, y: 468, w: 104, h: 34, title: 'Living | USA', sub: '', tone: 'teal', status: 'living', note: 'Anonymized living descendants in the United States from Jamie Seth Spitolnick. Names and personal details are withheld for privacy.' }
    ],
    edges: [
      ['i_jac','i_mor'],['i_jac','i_irv'],['i_jac','i_jos'],
      ['i_mor','i_har'],['i_mor','i_liv_mor'],
      ['i_har','i_jam'],['i_har','i_liv_har'],
      ['i_jam','i_liv_jam'],
      ['i_jos','i_liv_jos']
    ]
  }
};
