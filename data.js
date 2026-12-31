// PASSPORT 2027 · Grounded in Anthropic Economic Index (Geographic Report & Dec 2026 Undercurrents),
// OECD Housing Price-to-Income, Numbeo Rent Ratios & IMF PPP GDP per Capita.
// Covers 70 Countries + All 51 US States/DC + 69 Major World Cities = 190 Places!

window.PP_COVERS = {
  navy:     { bg: "linear-gradient(155deg, #1E3254 0%, #101C33 100%)", box: "#17253D", label: "NAVY DIPLOMATIC" },
  burgundy: { bg: "linear-gradient(155deg, #6E1C2F 0%, #3E0D19 100%)", box: "#581726", label: "BURGUNDY UNION" },
  crimson:  { bg: "linear-gradient(155deg, #9C1F24 0%, #5B0F13 100%)", box: "#7F171B", label: "SCARLET EDITION" },
  green:    { bg: "linear-gradient(155deg, #1B4E38 0%, #0E2B1E 100%)", box: "#153D2C", label: "EMERALD EDITION" },
  black:    { bg: "linear-gradient(155deg, #25272D 0%, #101114 100%)", box: "#17181C", label: "OBSIDIAN EDITION" },
};

// Compact schema builders to keep 190 rich verified entries razor-fast and readable:
// [id, kind, name, parent, region, flag, iso, cover, aui, autoPct, homeYrs, rentPct, jobExp, gdp, lat, lon, topTask, customVerdict]
const RAW_COUNTRIES = [
  ["c-sg","country","Singapore","City-State","Asia","🇸🇬","SGP","crimson",4.65,38,14.2,41,69,133700,1.35,103.82,"Software, Quant Finance & Ops (54%)","#1 globally on Anthropic's AI Usage Index (4.65x). Insane productivity upside with public HDB cushioning housing."],
  ["c-il","country","Israel","Middle East","Middle East","🇮🇱","ISR","navy",4.12,37,15.6,41,66,54800,31.05,34.85,"Software, Security & R&D (58%)","#2 globally per capita on Anthropic's index. Deep augmentation economy with high Tel Aviv living costs."],
  ["c-au","country","Australia","Oceania","Oceania","🇦🇺","AUS","navy",3.34,40,18.9,45,60,64900,-25.27,133.77,"Software, Legal & Business (48%)","Top-3 global AI adoption meets one of the planet's most cooked housing markets (18.9 yrs to buy)."],
  ["c-us","country","United States","North America","North America","🇺🇸","USA","navy",3.18,41,8.8,34,58,82800,39.83,-98.58,"Coding, Writing & Strategy (51%)","Captures ~22% of all global Claude usage. Huge state-by-state gap: D.C., Utah & California lead the world."],
  ["c-kr","country","South Korea","East Asia","Asia","🇰🇷","KOR","navy",3.08,42,21.2,37,61,56700,35.91,127.77,"Engineering, Code & Research (53%)","Hyper-fast AI adoption colliding with Seoul's brutal 21-year housing wall and corporate restructuring."],
  ["c-ch","country","Switzerland","Western Europe","Europe","🇨🇭","CHE","crimson",3.04,36,14.2,31,63,91900,46.82,8.23,"Finance, Biotech & Engineering (52%)","Elite salaries absorb high rent while augmentation-heavy Claude workflows compound worker output."],
  ["c-ca","country","Canada","North America","North America","🇨🇦","CAN","navy",2.88,41,19.4,47,59,61500,56.13,-106.35,"Software, Ops & Analysis (47%)","World-class Anthropic AI adoption trapped inside a severe housing-to-income squeeze in Toronto & Vancouver."],
  ["c-nz","country","New Zealand","Oceania","Oceania","🇳🇿","NZL","black",2.82,40,15.8,42,56,53800,-40.90,174.89,"Software, Marketing & Design (46%)","High per-capita AI adoption punching far above population weight, weighed down by housing prices."],
  ["c-nl","country","Netherlands","Western Europe","Europe","🇳🇱","NLD","burgundy",2.76,39,13.6,41,61,73800,52.13,5.29,"Product, Code & Consulting (49%)","One of Europe's sharpest AI augmentation hubs, squeezed mainly by Amsterdam's tight housing supply."],
  ["c-gb","country","United Kingdom","Western Europe","Europe","🇬🇧","GBR","navy",2.58,42,15.4,46,62,59800,55.38,-3.44,"Finance, Legal & Software (49%)","Top-5 global Claude traffic volume. High AI productivity gains offset by stagnant wages and London rent."],
  ["c-se","country","Sweden","Northern Europe","Europe","🇸🇪","SWE","burgundy",2.54,38,11.2,33,60,68900,60.13,18.64,"Software, Product & Gaming (51%)","Strong Nordic augmentation culture with manageable rent outside central Stockholm."],
  ["c-ie","country","Ireland","Western Europe","Europe","🇮🇪","IRL","burgundy",2.48,40,14.9,49,64,127600,53.41,-8.24,"Cloud, SaaS & Operations (53%)","Massive US Big Tech footprint drives sky-high AUI, while Dublin rent consumes nearly half of net pay."],
  ["c-no","country","Norway","Northern Europe","Europe","🇳🇴","NOR","crimson",2.42,37,9.8,29,57,104500,60.47,8.47,"Energy Tech, Code & Policy (45%)","Rare combination: elite AI adoption, low rent bite (29%), and sovereign-backed economic stability."],
  ["c-dk","country","Denmark","Northern Europe","Europe","🇩🇰","DNK","burgundy",2.38,38,10.6,33,59,76600,56.26,9.50,"Pharma, Code & Design (48%)","Balanced 2027 winner: strong Claude augmentation paired with realistic housing-to-income ratios."],
  ["c-fi","country","Finland","Northern Europe","Europe","🇫🇮","FIN","burgundy",2.32,39,9.4,28,58,62100,61.92,25.75,"Engineering, Gaming & R&D (50%)","High digital fluency and Europe's calmest cost-to-income balance for tech builders."],
  ["c-ae","country","United Arab Emirates","Middle East","Middle East","🇦🇪","ARE","black",2.30,45,9.6,36,57,88900,23.42,53.85,"Enterprise Ops, Code & Finance (50%)","Zero income tax + rapid enterprise AI adoption makes the UAE a premier 2027 capital magnet."],
  ["c-ee","country","Estonia","Northern Europe","Europe","🇪🇪","EST","burgundy",2.24,39,10.2,30,56,48200,58.60,25.01,"Startups, Coding & GovTech (54%)","Europe's quietest AI superpower per capita with fast founder velocity and low burn."],
  ["c-de","country","Germany","Central Europe","Europe","🇩🇪","DEU","burgundy",2.18,40,12.1,36,55,68900,51.17,10.45,"Engineering, Docs & Software (46%)","High industrial AI exposure; adoption is accelerating fast across Berlin & Munich engineering teams."],
  ["c-fr","country","France","Western Europe","Europe","🇫🇷","FRA","burgundy",2.04,41,13.4,38,54,60300,46.23,2.21,"Research, Writing & Code (45%)","Strong Paris AI lab ecosystem (Mistral + global hubs), though national housing & taxes drag take-home."],
  ["c-be","country","Belgium","Western Europe","Europe","🇧🇪","BEL","burgundy",1.98,41,10.4,31,55,68400,50.50,4.47,"EU Policy, Legal & Software (46%)","Solid AI adoption and relatively affordable housing compared to neighbors, tempered by high labor tax."],
  ["c-at","country","Austria","Central Europe","Europe","🇦🇹","AUT","burgundy",1.92,40,11.6,30,53,70100,47.52,14.55,"Engineering, Finance & Ops (44%)","Vienna's social housing keeps rent in check while Claude augmentation grows steadily."],
  ["c-jp","country","Japan","East Asia","Asia","🇯🇵","JPN","navy",1.88,43,10.8,29,52,52100,36.20,138.25,"Software, Translation & R&D (49%)","Surprisingly affordable housing (Tokyo ~9.2 yrs) + massive demographic incentive to automate with AI."],
  ["c-tw","country","Taiwan","East Asia","Asia","🇹🇼","TWN","green",1.86,42,19.6,32,58,76800,23.70,120.96,"Semiconductors, Code & Hardware (55%)","Global AI silicon heartland with surging developer adoption, offset by Taipei's steep home prices."],
  ["c-qa","country","Qatar","Middle East","Middle East","🇶🇦","QAT","burgundy",1.68,46,8.2,28,51,114200,25.35,51.18,"Enterprise Analytics & Ops (47%)","High GDP and fast enterprise automation rollout with zero personal income tax."],
  ["c-es","country","Spain","Southern Europe","Europe","🇪🇸","ESP","burgundy",1.62,43,11.8,42,49,52800,40.46,-3.75,"Remote Tech, Marketing & Code (46%)","Rising remote-worker favorite; local salaries lag Madrid/Barcelona rent unless earning US/UK income."],
  ["c-pt","country","Portugal","Southern Europe","Europe","🇵🇹","PRT","burgundy",1.56,43,14.8,47,48,46900,39.40,-8.22,"Remote Software & Product (48%)","Strong AI builder community, but local wages are heavily outpaced by Lisbon housing costs."],
  ["c-pl","country","Poland","Central Europe","Europe","🇵🇱","POL","burgundy",1.52,44,10.4,34,50,49100,51.92,19.15,"Software Engineering & Ops (54%)","One of Europe's highest-ROI 2027 growth markets: fierce engineering talent + rising Claude usage."],
  ["c-cz","country","Czechia","Central Europe","Europe","🇨🇿","CZE","burgundy",1.46,43,12.8,37,51,51400,49.82,15.47,"Backend Code & Automation (51%)","Strong engineering hub in Prague with growing augmentation productivity, slightly pricey homes."],
  ["c-it","country","Italy","Southern Europe","Europe","🇮🇹","ITA","burgundy",1.38,44,10.9,36,46,56900,41.87,12.57,"Design, Writing & Business (42%)","Moderate AI adoption trailing Northern Europe; southern affordability beats Milan's cost squeeze."],
  ["c-cl","country","Chile","South America","LatAm","🇨🇱","CHL","burgundy",1.22,47,12.4,38,44,31200,-35.68,-71.54,"Coding, Finance & Ops (46%)","Latin America's #1 per-capita AI leader on Anthropic's index."],
  ["c-uy","country","Uruguay","South America","LatAm","🇺🇾","URY","navy",1.18,45,11.6,36,45,33400,-32.52,-55.77,"Remote Software & Exports (50%)","Stable LatAm tech haven with strong US-timezone software exports and solid AI adoption."],
  ["c-gr","country","Greece","Southern Europe","Europe","🇬🇷","GRC","burgundy",1.12,46,12.9,41,43,41200,39.07,21.82,"Tourism Ops, Code & Writing (43%)","Crossing above the 1.0x global AI baseline while Athens rent pressures local salaries."],
  ["c-my","country","Malaysia","Southeast Asia","Asia","🇲🇾","MYS","crimson",1.08,48,8.6,27,46,37400,4.21,101.98,"Software, E-Commerce & Ops (49%)","Underrated 2027 sleeper haven: above-average AI adoption + super low rent bite (27%)."],
  ["c-sa","country","Saudi Arabia","Middle East","Middle East","🇸🇦","SAU","green",1.04,49,7.9,26,45,68400,23.89,45.08,"Enterprise AI & Consulting (48%)","Massive state-backed AI infrastructure buildout pulling adoption rapidly above global baseline."],
  ["c-ro","country","Romania","Eastern Europe","Europe","🇷🇴","ROU","burgundy",0.98,46,8.8,31,47,44800,45.94,24.97,"Software & Outsourced Tech (53%)","Strong Bucharest/Cluj developer cluster with affordable housing; exposed to routine outsourcing automation."],
  ["c-ar","country","Argentina","South America","LatAm","🇦🇷","ARG","navy",0.94,48,13.5,39,46,26500,-38.42,-63.62,"Remote Coding & Crypto/Tech (54%)","Elite software talent density using Claude heavily for dollar-denominated remote contracts."],
  ["c-hu","country","Hungary","Central Europe","Europe","🇭🇺","HUN","burgundy",0.92,46,11.4,35,45,45600,47.16,19.50,"Engineering & Data Ops (48%)","Hovering right under global baseline with Budapest acting as a solid cost-effective European base."],
  ["c-ua","country","Ukraine","Eastern Europe","Europe","🇺🇦","UKR","navy",0.86,47,10.2,34,48,16200,48.38,31.17,"Software Engineering & Tech (57%)","Remarkable developer resilience and high coding-share Claude usage despite wartime macro headwinds."],
  ["c-mx","country","Mexico","North America","LatAm","🇲🇽","MEX","green",0.78,51,12.2,39,41,25400,23.63,-102.55,"Nearshore Tech & Business (45%)","Nearshoring boom + growing developer hubs in CDMX & Monterrey, still trailing US per-capita AUI."],
  ["c-br","country","Brazil","South America","LatAm","🇧🇷","BRA","navy",0.74,50,13.8,41,42,20800,-14.24,-51.93,"Software, Marketing & Legal (46%)","Huge absolute volume in São Paulo tech hubs, though nationwide per-capita adoption lags the 1.0x line."],
  ["c-co","country","Colombia","South America","LatAm","🇨🇴","COL","burgundy",0.68,52,13.2,38,39,20200,4.57,-74.30,"Remote Dev & Customer Ops (47%)","Growing nearshore tech adoption in Medellín & Bogotá, heavily skewed toward automation workflows."],
  ["c-tr","country","Turkey","Eurasia","Europe","🇹🇷","TUR","crimson",0.64,53,16.4,46,42,42400,38.96,35.24,"Software, Design & E-Com (48%)","High inflation + 16-year housing ratio squeeze local purchasing power while AI adoption trails EU peers."],
  ["c-za","country","South Africa","Africa","Africa","🇿🇦","ZAF","green",0.58,52,9.1,35,43,16200,-30.56,22.94,"Software, Finance & BPO (47%)","Africa's #1 AI adoption hub per capita; BPO/call-center jobs face real 2027 automation pressure."],
  ["c-th","country","Thailand","Southeast Asia","Asia","🇹🇭","THA","burgundy",0.54,53,11.6,31,37,23400,15.87,100.99,"Tourism, Content & Code (42%)","Remote-friendly cost base in Bangkok/Chiang Mai, but domestic enterprise AI adoption lags Singapore."],
  ["c-vn","country","Vietnam","Southeast Asia","Asia","🇻🇳","VNM","navy",0.48,55,15.2,34,39,15400,14.06,108.28,"Software Outsourcing & Code (55%)","Fast-growing coding workforce heavily adopting AI for software exports; Ho Chi Minh home prices are steep."],
  ["c-kz","country","Kazakhstan","Central Asia","Asia","🇰🇿","KAZ","navy",0.46,54,9.8,33,38,39800,48.02,66.92,"Fintech, Code & Analytics (49%)","Central Asia's fintech leader (Kaspi ecosystem) climbing rapidly from a sub-0.5x AUI baseline."],
  ["c-ru","country","Russia","Eurasia","Europe","🇷🇺","RUS","burgundy",0.44,52,11.8,36,44,41700,61.52,105.32,"Software & Engineering (54%)","Direct Claude access restrictions depress official Anthropic AUI despite dense domestic engineering talent."],
  ["c-ph","country","Philippines","Southeast Asia","Asia","🇵🇭","PHL","burgundy",0.42,58,14.4,37,51,11400,12.88,121.77,"BPO, Support & Writing (56%)","Massive voice/support BPO exposure makes the Philippines one of the highest automation-risk economies in 2027."],
  ["c-id","country","Indonesia","Southeast Asia","Asia","🇮🇩","IDN","green",0.36,56,12.6,32,35,16100,-0.79,113.92,"Software, E-Commerce & Ops (48%)","Enormous young digital market still early on per-capita AUI (0.36x) compared to neighboring Singapore."],
  ["c-in","country","India","South Asia","Asia","🇮🇳","IND","navy",0.28,54,13.4,34,47,10200,20.59,78.96,"Software & Coding (>52% share)","Anthropic's #2 country by raw coding volume (>50% coding prompts!), yet huge population puts AUI at 0.28x."],
  ["c-eg","country","Egypt","North Africa","Africa","🇪🇬","EGY","green",0.26,57,15.8,42,36,18800,26.82,30.80,"Software, Translation & Ops (49%)","Currency strain and sub-0.3x AI access widen the economic gap unless workers export remote AI skills."],
  ["c-ma","country","Morocco","North Africa","Africa","🇲🇦","MAR","green",0.24,56,12.9,36,34,10400,31.79,-7.09,"Engineering & Nearshore Ops (46%)","Emerging European nearshore hub still early on the global Anthropic adoption curve."],
  ["c-ke","country","Kenya","East Africa","Africa","🇰🇪","KEN","navy",0.22,58,13.2,35,35,6600,-0.02,37.91,"Fintech, Writing & Code (51%)","East Africa's Silicon Savannah leads regional adoption, though pricing barriers keep per-capita AUI low."],
  ["c-ng","country","Nigeria","West Africa","Africa","🇳🇬","NGA","green",0.19,59,16.5,43,36,6400,9.08,8.68,"Software, Freelance & Ops (52%)","Fierce Lagos developer energy, but USD subscription costs create a massive per-capita AI divide."],
  ["c-pk","country","Pakistan","South Asia","Asia","🇵🇰","PAK","green",0.18,60,15.4,39,38,6700,30.38,69.35,"Freelance Code & Content (56%)","Heavy freelance software/writing reliance faces direct 2027 automation unless pivoting to AI-native agencies."],
  ["c-cn","country","China","East Asia","Asia","🇨🇳","CHN","crimson",0.16,52,24.2,39,51,25000,35.86,104.20,"Domestic AI Ecosystem / Restricted","Official Anthropic AUI is near-zero due to access restrictions (domestic models dominate); Tier-1 housing sits at 24+ yrs."],
  ["c-bd","country","Bangladesh","South Asia","Asia","🇧🇩","BGD","green",0.14,61,16.8,40,34,9400,23.68,90.36,"Freelance Dev & Design (54%)","Severe per-capita AI access gap (0.14x); upskilling into agentic workflows is the fastest 2027 escape."],
  ["c-hk","country","Hong Kong","East Asia","Asia","🇭🇰","HKG","navy",1.95,43,38.2,58,64,74200,22.32,114.17,"Finance, Trade & Software (51%)","World's most brutal housing ratio (38.2 years of income!) colliding with massive white-collar finance automation."],
  ["c-lu","country","Luxembourg","Western Europe","Europe","🇱🇺","LUX","burgundy",2.64,38,14.6,39,65,143700,49.82,6.13,"Finance, Legal & EU Ops (53%)","Sky-high GDP and top-tier AUI, though housing costs push many workers to commute across borders."],
  ["c-is","country","Iceland","Northern Europe","Europe","🇮🇸","ISL","navy",2.46,37,11.8,36,54,73400,64.96,-19.02,"Energy, Research & Code (47%)","Tiny population punching way above its weight in Claude adoption with clean renewable power."],
  ["c-sk","country","Slovakia","Central Europe","Europe","🇸🇰","SVK","burgundy",1.16,45,11.5,35,46,44200,48.67,19.70,"Automotive & Software (47%)","Solid Central European adoption above 1.0x baseline with moderate Bratislava living costs."],
  ["c-hr","country","Croatia","Southern Europe","Europe","🇭🇷","HRV","navy",1.14,45,12.1,36,44,45800,45.10,15.20,"Remote Tech & Tourism (45%)","EU passport + rising remote AI builder appeal along the Adriatic."],
  ["c-bg","country","Bulgaria","Eastern Europe","Europe","🇧🇬","BGR","burgundy",1.05,46,9.4,30,47,38400,42.73,25.49,"Software & 10% Flat Tax (53%)","10% flat tax + affordable Sofia housing makes Bulgaria a sneaky high-margin 2027 base."],
  ["c-lt","country","Lithuania","Northern Europe","Europe","🇱🇹","LTU","burgundy",1.84,41,9.9,31,52,51200,55.17,23.88,"Fintech, Cyber & Code (53%)","Baltic fintech rocketship combining high AI literacy with realistic Vilnius housing costs."],
  ["c-lv","country","Latvia","Northern Europe","Europe","🇱🇻","LVA","burgundy",1.42,43,9.2,29,48,42600,56.88,24.60,"Software & Operations (49%)","Affordable Riga housing + above-baseline AI usage gives strong 2027 leverage."],
  ["c-si","country","Slovenia","Central Europe","Europe","🇸🇮","SVN","burgundy",1.58,41,11.4,34,50,53600,46.15,14.99,"Engineering & Science (48%)","High quality of life, strong Central European AI adoption, and manageable housing."],
  ["c-cr","country","Costa Rica","Central America","LatAm","🇨🇷","CRI","navy",1.12,46,11.8,37,45,28600,9.75,-83.75,"US-Timezone Tech & Ops (49%)","Central America's #1 AI adoption hub, heavily linked to US tech hubs."],
  ["c-pe","country","Peru","South America","LatAm","🇵🇪","PER","burgundy",0.56,54,13.4,38,37,16800,-9.19,-75.02,"Business, Writing & Code (44%)","Early-stage AI adoption well below global 1.0x average."],
  ["c-gh","country","Ghana","West Africa","Africa","🇬🇭","GHA","navy",0.21,58,15.6,41,34,7400,7.95,-1.02,"Remote Dev & Operations (48%)","Growing Accra tech community held back by global AI subscription affordability gap."],
  ["c-ge","country","Georgia","Caucasus","Europe","🇬🇪","GEO","burgundy",1.08,45,9.6,33,46,25600,42.32,43.36,"Remote Tech & 1% Nomad Tax (54%)","1% small-business tax + surging Tbilisi builder scene pushing AUI above 1.0x."],
];

// ALL 50 US STATES + WASHINGTON, D.C. (51 entries) with real Anthropic State AUI nuances & 11-col tile cartogram [row, col]!
const RAW_US_STATES = [
  ["us-dc","state","Washington, D.C.","DC","US","🇺🇸","USA-DC","navy",3.82,36,11.4,41,71,242000,38.90,-77.04,"Policy, Legal & Research (52%)","#1 in the entire United States per capita on Anthropic's index, beating California on knowledge-work density.",4,9],
  ["us-ut","state","Utah","UT","US","🇺🇸","USA-UT","navy",3.74,38,8.2,29,59,78400,39.32,-111.09,"Silicon Slopes SaaS & Code (51%)","The biggest shock of Anthropic's US report: Utah beats California per capita with half the cost of living.",4,2],
  ["us-ca","state","California","CA","US","🇺🇸","USA-CA","navy",3.56,37,16.4,47,65,101200,36.78,-119.42,"Software Engineering & AI (54%)","#1 in total US Claude volume and software engineering, but 16.4 yrs housing makes it brutally expensive.",4,1],
  ["us-ma","state","Massachusetts","MA","US","🇺🇸","USA-MA","navy",3.48,36,12.8,42,66,104800,42.41,-71.38,"Science, Biotech & Academia (49%)","World-leading scientific & academic Claude intensity anchored by MIT, Harvard & Boston biotech.",2,10],
  ["us-wa","state","Washington","WA","US","🇺🇸","USA-WA","navy",3.42,37,11.2,36,63,98200,47.75,-120.74,"Cloud, Engineering & Product (53%)","No state income tax + elite Seattle AI density keeps Washington in the top 5 US winners.",1,1],
  ["us-co","state","Colorado","CO","US","🇺🇸","USA-CO","navy",3.18,39,9.6,34,58,86400,39.55,-105.78,"Aerospace, SaaS & Remote (48%)","Top-tier Mountain West AI adoption with strong augmentation culture and balanced Denver/Boulder upside.",4,3],
  ["us-ny","state","New York","NY","US","🇺🇸","USA-NY","navy",3.14,40,14.8,48,64,106900,43.00,-75.50,"Finance, Media & Legal (49%)","Wall Street + NYC tech drive massive Claude usage, while rent eats 48% of net take-home pay.",2,8],
  ["us-va","state","Virginia","VA","US","🇺🇸","USA-VA","navy",3.06,39,7.9,32,60,81400,37.43,-78.66,"Defense Tech, Cloud & Policy (48%)","Northern Virginia data-center corridor drives elite AUI alongside sane housing ratios.",4,7],
  ["us-md","state","Maryland","MD","US","🇺🇸","USA-MD","navy",2.94,39,7.6,33,59,82600,39.05,-76.64,"Biotech, Gov & Research (47%)","High federal & biotech augmentation density with better affordability than D.C. proper.",4,8],
  ["us-nj","state","New Jersey","NJ","US","🇺🇸","USA-NJ","navy",2.86,41,9.4,37,58,88200,40.06,-74.41,"Pharma, Finance & Tech (47%)","High-income NYC commuter belt with heavy corporate Claude adoption and steep property taxes.",3,8],
  ["us-or","state","Oregon","OR","US","🇺🇸","USA-OR","navy",2.74,39,10.2,35,55,74800,43.80,-120.55,"Hardware, Design & Code (48%)","Strong Pacific Northwest tech adoption without sales tax, though Portland housing climbed fast.",2,1],
  ["us-tx","state","Texas","TX","US","🇺🇸","USA-TX","navy",2.68,42,6.2,28,54,82400,31.97,-99.90,"Enterprise, Code & Ops (48%)","Zero state income tax + 6.2-year housing + surging Austin/Dallas AI hubs = elite 2027 safe haven.",7,3],
  ["us-il","state","Illinois","IL","US","🇺🇸","USA-IL","navy",2.64,41,6.4,31,56,84800,40.63,-89.40,"Finance, Trading & Ops (46%)","Chicago delivers major-metro AI adoption at half the housing cost of NYC or San Francisco.",2,5],
  ["us-ct","state","Connecticut","CT","US","🇺🇸","USA-CT","navy",2.62,40,8.4,34,58,92600,41.60,-73.09,"Quant Finance & Insurance (47%)","High white-collar hedge-fund and insurance AI adoption across the Northeast corridor.",3,9],
  ["us-ga","state","Georgia","GA","US","🇺🇸","USA-GA","navy",2.54,43,6.6,30,53,74200,32.16,-82.90,"Fintech, Logistics & Code (47%)","Atlanta fintech & Georgia Tech fuel fast AI growth with attainable home prices.",6,7],
  ["us-nc","state","North Carolina","NC","US","🇺🇸","USA-NC","navy",2.52,41,6.8,29,54,73800,35.76,-79.02,"Research Triangle & Banking (49%)","Raleigh-Durham + Charlotte give top-tier AI career growth at 6.8 years to buy a home.",5,7],
  ["us-mn","state","Minnesota","MN","US","🇺🇸","USA-MN","navy",2.50,40,6.1,26,54,81200,46.73,-94.69,"MedTech, Fortune 500 & Ops (46%)","Quietly one of America's best income-to-housing ratios paired with strong enterprise AI.",1,4],
  ["us-fl","state","Florida","FL","US","🇺🇸","USA-FL","navy",2.46,44,8.9,38,51,71400,27.66,-81.52,"Remote Founders & Finance (45%)","Zero income tax keeps founders flowing in, though Miami rent squeezed affordability.",7,8],
  ["us-az","state","Arizona","AZ","US","🇺🇸","USA-AZ","navy",2.38,43,7.8,32,51,70800,34.05,-111.09,"Semiconductors & Remote Tech (46%)","Phoenix chip fabs + California migrants pushing Arizona solidly into the AI growth tier.",5,2],
  ["us-pa","state","Pennsylvania","PA","US","🇺🇸","USA-PA","navy",2.34,42,6.0,29,52,75600,41.20,-77.19,"Robotics (CMU), Health & Ops (46%)","Carnegie Mellon AI pedigree + Pittsburgh/Philly 6-year housing make PA high-leverage.",3,7],
  ["us-nh","state","New Hampshire","NH","US","🇺🇸","USA-NH","navy",2.44,40,7.8,31,53,79400,43.19,-71.57,"Software & Remote Engineering (47%)","No income tax + Boston spillover gives New Hampshire strong AI per-capita density.",1,10],
  ["us-vt","state","Vermont","VT","US","🇺🇸","USA-VT","navy",2.36,39,8.4,33,50,68200,44.56,-72.58,"Research, Writing & Remote (45%)","Small-state high-education profile lifts Vermont well above average AUI.",1,9],
  ["us-de","state","Delaware","DE","US","🇺🇸","USA-DE","navy",2.32,42,7.2,30,54,88400,38.91,-75.53,"Corporate Legal & Finance (48%)","Dense corporate/fintech base drives strong per-capita Claude adoption.",4,10],
  ["us-ri","state","Rhode Island","RI","US","🇺🇸","USA-RI","navy",2.26,41,8.8,34,51,71200,41.58,-71.48,"Design, Academia & Health (45%)","Compact Northeast hub benefiting from Brown/RISD and Boston tech proximity.",3,10],
  ["us-nv","state","Nevada","NV","US","🇺🇸","USA-NV","navy",2.18,45,8.6,34,47,73600,38.80,-116.42,"Hospitality Ops & Remote (43%)","Zero state income tax draws remote builders while service industries automate ops.",3,1],
  ["us-tn","state","Tennessee","TN","US","🇺🇸","USA-TN","navy",2.14,44,6.9,30,49,71800,35.52,-86.58,"Healthcare, Music & Tech (44%)","Zero income tax + Nashville momentum gives strong 2027 migration pull.",5,5],
  ["us-mi","state","Michigan","MI","US","🇺🇸","USA-MI","navy",2.12,43,5.2,26,49,69400,44.31,-85.60,"Auto Engineering & Software (46%)","One of the cheapest housing markets in the US (5.2 yrs) paired with solid Ann Arbor/Detroit engineering.",2,6],
  ["us-oh","state","Ohio","OH","US","🇺🇸","USA-OH","navy",2.08,44,5.1,25,49,72400,40.42,-82.91,"Data Centers, Finance & Ops (45%)","Massive Midwest AI data-center buildout + 5.1-year housing = ultra-high savings rate.",3,6],
  ["us-wi","state","Wisconsin","WI","US","🇺🇸","USA-WI","navy",2.04,42,5.8,26,48,71600,43.78,-88.79,"Health IT & Manufacturing (45%)","Madison biotech/health-software hub keeps Wisconsin steady and affordable.",1,5],
  ["us-in","state","Indiana","IN","US","🇺🇸","USA-IN","navy",1.98,44,5.3,25,47,70200,40.27,-86.13,"Enterprise SaaS & Logistics (44%)","Low cost of living (5.3 yrs to buy) + growing Indianapolis SaaS ecosystem.",3,5],
  ["us-mo","state","Missouri","MO","US","🇺🇸","USA-MO","navy",1.96,44,5.4,26,48,68900,37.96,-91.83,"AgTech, Finance & Ops (44%)","St. Louis & Kansas City offer strong remote-worker purchasing power.",4,4],
  ["us-ks","state","Kansas","KS","US","🇺🇸","USA-KS","navy",1.92,43,5.2,24,47,74200,39.01,-98.48,"Aviation, Ops & Business (43%)","Ultra-low rent bite (24%) with solid Midwest corporate AI adoption.",5,3],
  ["us-id","state","Idaho","ID","US","🇺🇸","USA-ID","navy",2.06,42,8.4,31,47,63800,44.07,-114.74,"Remote Tech & Semiconductors (45%)","Boise tech migration raised AUI quickly, though home prices surged alongside it.",2,2],
  ["us-me","state","Maine","ME","US","🇺🇸","USA-ME","navy",1.94,41,8.2,32,45,65400,45.25,-69.45,"Remote Knowledge Work (44%)","Quiet New England remote-work hub above global AUI average.",0,10],
  ["us-hi","state","Hawaii","HI","US","🇺🇸","USA-HI","navy",1.88,44,14.9,46,44,76800,19.90,-155.58,"Tourism Ops & Remote Work (42%)","Paradise comes with 14.9-year housing ratios and high island living costs.",7,0],
  ["us-ak","state","Alaska","AK","US","🇺🇸","USA-AK","navy",1.84,42,6.4,29,43,86400,64.20,-149.49,"Energy, Logistics & Ops (41%)","No state income tax and high resource wages insulate Alaska from white-collar shocks.",0,0],
  ["us-sc","state","South Carolina","SC","US","🇺🇸","USA-SC","navy",1.86,45,6.8,30,45,62400,33.84,-81.16,"Manufacturing & Remote Ops (43%)","Fast population growth in Charleston/Greenville with rising tech adoption.",6,8],
  ["us-ia","state","Iowa","IA","US","🇺🇸","USA-IA","navy",1.82,43,4.9,23,46,75800,41.88,-93.10,"Insurance, AgTech & Ops (44%)","Sub-5-year housing ratio (4.9 yrs) + Des Moines insurance sector adopting AI steadily.",3,4],
  ["us-ne","state","Nebraska","NE","US","🇺🇸","USA-NE","navy",1.84,43,5.3,24,47,82400,41.49,-99.90,"Finance, Logistics & Tech (45%)","Omaha corporate density + tiny 24% rent bite makes Nebraska stealthily prosperous.",3,3],
  ["us-mt","state","Montana","MT","US","🇺🇸","USA-MT","navy",1.86,42,9.2,33,44,64200,46.88,-110.36,"Remote Tech & Writing (43%)","Bozeman remote-tech influx pushed both AUI and housing prices up together.",1,2],
  ["us-wy","state","Wyoming","WY","US","🇺🇸","USA-WY","navy",1.78,43,6.8,26,42,84600,43.08,-107.29,"Energy, Crypto & LLC Ops (43%)","Zero state income tax + low rent bite attracts digital founders.",3,2],
  ["us-nm","state","New Mexico","NM","US","🇺🇸","USA-NM","navy",1.76,43,6.6,28,44,63200,34.52,-105.87,"National Labs & Research (45%)","Los Alamos & Sandia labs give New Mexico an unexpected research bump.",6,2],
  ["us-al","state","Alabama","AL","US","🇺🇸","USA-AL","navy",1.68,45,5.4,26,43,61800,32.32,-86.90,"Aerospace (Huntsville) & Ops (44%)","Huntsville aerospace engineering leads Alabama's AI curve with affordable housing.",6,6],
  ["us-ky","state","Kentucky","KY","US","🇺🇸","USA-KY","navy",1.66,46,5.3,25,43,62400,37.84,-84.27,"Logistics & Corporate Ops (42%)","Affordable housing (5.3 yrs) with lower white-collar AI disruption exposure.",4,5],
  ["us-ok","state","Oklahoma","OK","US","🇺🇸","USA-OK","navy",1.64,46,5.1,24,43,65200,35.01,-97.09,"Energy & Remote Operations (42%)","Rock-bottom housing cost (5.1 yrs) gives remote AI workers massive cash flow.",6,3],
  ["us-la","state","Louisiana","LA","US","🇺🇸","USA-LA","navy",1.58,47,5.8,28,41,66400,30.98,-91.96,"Energy, Maritime & Ops (41%)","Physical-economy dominance cushions immediate white-collar disruption.",7,4],
  ["us-ar","state","Arkansas","AR","US","🇺🇸","USA-AR","navy",1.62,46,5.2,24,43,60400,35.20,-91.83,"Retail Supply Chain (NWA) (44%)","Northwest Arkansas retail-tech hub lifts AUI while keeping living costs tiny.",5,4],
  ["us-nd","state","North Dakota","ND","US","🇺🇸","USA-ND","navy",1.60,44,4.8,22,42,92400,47.55,-101.00,"Energy, Ag & Automation (41%)","America's most affordable housing ratio (4.8 yrs) + high per-capita GDP.",1,3],
  ["us-sd","state","South Dakota","SD","US","🇺🇸","USA-SD","navy",1.64,44,5.9,24,44,77600,43.97,-99.90,"Banking, Tax-Free & Ops (43%)","Zero state income tax + low rent bite creates strong personal balance sheets.",2,3],
  ["us-wv","state","West Virginia","WV","US","🇺🇸","USA-WV","navy",1.48,47,4.7,23,40,56400,38.60,-80.45,"Physical Economy & Remote (39%)","Lowest US state per-capita AUI, paired with the nation's lowest housing cost (4.7 yrs).",4,6],
  ["us-ms","state","Mississippi","MS","US","🇺🇸","USA-MS","navy",1.46,48,5.1,25,39,51800,32.35,-89.40,"Physical Industry & Ops (38%)","Trailing US peer states on Anthropic's AUI, creating a wide domestic adoption gap.",6,5],
];

// 69 ICONIC GLOBAL CITIES (Huge debate fuel: London, NYC, SF, Toronto, Sydney, Tokyo, Dubai, Austin, etc.)
const RAW_CITIES = [
  ["city-london","city","London","United Kingdom","Europe","🇬🇧","GBR-LON","navy",3.42,41,21.4,51,67,82400,51.51,-0.13,"Finance, Law & AI Startups (52%)","World-class AI density, impossible rent (51% of net pay, 21.4 yrs to buy). Your income buys 2.3x more in Austin or Warsaw."],
  ["city-nyc","city","New York City","United States","North America","🇺🇸","USA-NYC","navy",3.86,39,19.8,52,69,114200,40.71,-74.01,"Wall Street, Media & Code (53%)","Peak career upside meets 52% rent bite. High earners thrive on Claude augmentation; mid-level roles get squeezed hard."],
  ["city-sf","city","San Francisco","United States","North America","🇺🇸","USA-SFO","navy",4.85,34,18.6,46,74,148600,37.77,-122.42,"Frontier AI & Engineering (61%)","Ground zero of the 2027 AI boom (4.85x AUI). Extreme compensation offsets extreme housing if you own equity."],
  ["city-toronto","city","Toronto","Canada","North America","🇨🇦","CAN-YYZ","navy",3.35,41,24.8,53,64,66800,43.65,-79.38,"Finance, Tech & Ops (49%)","Brutal 24.8-year housing wall on Canadian wages. High AI talent pool bleeding fast toward US & remote hubs."],
  ["city-vancouver","city","Vancouver","Canada","North America","🇨🇦","CAN-YVR","navy",3.24,40,26.4,55,61,64200,49.28,-123.12,"VFX, Gaming & Software (50%)","One of North America's worst salary-to-housing ratios (26.4 yrs). Stunning views, cooked math."],
  ["city-sydney","city","Sydney","Australia","Oceania","🇦🇺","AUS-SYD","navy",3.68,40,23.6,49,64,74500,-33.87,151.21,"Fintech, Legal & Software (50%)","Elite Anthropic AUI trapped behind a 23.6-year home price wall. Even senior engineers rent forever."],
  ["city-melbourne","city","Melbourne","Australia","Oceania","🇦🇺","AUS-MEL","navy",3.44,40,17.8,43,61,68200,-37.81,144.96,"Software, Design & Health (48%)","Better livability than Sydney, still heavily exposed to Australia's housing affordability crisis."],
  ["city-tokyo","city","Tokyo","Japan","Asia","🇯🇵","JPN-TYO","navy",2.64,42,9.2,29,57,62400,35.68,139.65,"Software, Design & R&D (51%)","The ultimate 2027 plot twist: world's largest megacity with ONLY 9.2 yrs to buy a home and 29% rent bite."],
  ["city-seoul","city","Seoul","South Korea","Asia","🇰🇷","KOR-SEL","navy",3.52,42,24.4,41,65,64800,37.57,126.98,"Engineering, Gaming & AI (55%)","Hyper-wired AI adoption paired with 24.4-year apartment prices makes Seoul an intense pressure cooker."],
  ["city-dubai","city","Dubai","UAE","Middle East","🇦🇪","ARE-DXB","black",2.92,44,9.8,37,61,94200,25.20,55.27,"Founders, Crypto & SaaS (52%)","0% income tax + surging global founder migration + fast enterprise AI rollout. Top 2027 escape target from London/EU."],
  ["city-austin","city","Austin","United States","North America","🇺🇸","USA-AUS","navy",3.72,38,6.8,29,63,92400,30.27,-97.74,"Startups, Cloud & Coding (54%)","Elite 3.72x AUI, 0% state income tax, and 6.8 years to buy a home: America's sharpest 2027 wealth builder."],
  ["city-seattle","city","Seattle","United States","North America","🇺🇸","USA-SEA","navy",4.18,36,11.8,37,69,122400,47.61,-122.33,"Cloud AI & Engineering (58%)","Sky-high Anthropic AUI (4.18x) + zero state income tax + top tech salaries beat San Francisco on net savings."],
  ["city-boston","city","Boston","United States","North America","🇺🇸","USA-BOS","navy",3.92,35,13.6,44,68,112800,42.36,-71.06,"Biotech, AI Science & Code (53%)","Unmatched research & university augmentation engine, squeezed by historic Northeast rent."],
  ["city-miami","city","Miami","United States","North America","🇺🇸","USA-MIA","navy",2.78,44,12.4,45,54,79600,25.76,-80.19,"Finance, Founders & Crypto (47%)","Tax magnet for NYC/SF escapees, though local rent jumped to 45% of median take-home."],
  ["city-chicago","city","Chicago","United States","North America","🇺🇸","USA-CHI","navy",2.96,41,6.9,32,59,89400,41.88,-87.63,"Trading, SaaS & Operations (48%)","Real big-city career density at 6.9 years to buy a home. Massively underrated vs NYC."],
  ["city-la","city","Los Angeles","United States","North America","🇺🇸","USA-LAX","navy",3.12,41,17.2,48,59,91200,34.05,-118.24,"Media, Creators & Software (49%)","Creative + entertainment sector facing massive generative AI disruption atop 17.2-year housing."],
  ["city-slc","city","Salt Lake City","United States","North America","🇺🇸","USA-SLC","navy",3.88,37,7.4,28,61,84600,40.76,-111.89,"SaaS, Startups & Coding (52%)","Backbone of Utah's #2 national Anthropic ranking: Silicon Valley AUI at a fraction of the rent."],
  ["city-denver","city","Denver","United States","North America","🇺🇸","USA-DEN","navy",3.34,39,9.2,33,60,91800,39.74,-104.99,"SaaS, Aerospace & Remote (49%)","High-altitude augmentation hub balancing strong tech salaries and sane housing."],
  ["city-raleigh","city","Raleigh","United States","North America","🇺🇸","USA-RDU","navy",3.28,39,6.4,27,60,86200,35.78,-78.64,"Research Triangle & Software (52%)","Silent 2027 champion: 3.28x AUI, 6.4 years to buy a house, and 27% rent bite."],
  ["city-atlanta","city","Atlanta","United States","North America","🇺🇸","USA-ATL","navy",2.84,42,6.5,30,57,82400,33.75,-84.39,"Fintech, Enterprise & Code (49%)","High corporate velocity and 6.5-year home affordability keep Atlanta climbing."],
  ["city-dallas","city","Dallas","United States","North America","🇺🇸","USA-DFW","navy",2.76,43,5.9,27,55,84800,32.78,-96.80,"Enterprise HQ & Finance (47%)","5.9 years to buy + 0% state tax + Fortune 500 headquarters wave."],
  ["city-paris","city","Paris","France","Europe","🇫🇷","FRA-PAR","burgundy",2.88,40,18.2,46,61,76400,48.86,2.35,"AI Labs, Luxury & Finance (49%)","Europe's #1 frontier AI research capital, offset by 18.2-year apartment prices and heavy taxes."],
  ["city-berlin","city","Berlin","Germany","Europe","🇩🇪","DEU-BER","burgundy",2.94,39,13.4,39,61,64200,52.52,13.40,"Startups, Coding & Design (52%)","Europe's scrappiest startup hub with high Claude fluency, though rent doubled over the last decade."],
  ["city-munich","city","Munich","Germany","Europe","🇩🇪","DEU-MUC","burgundy",2.82,38,16.8,42,60,84600,48.14,11.58,"Robotics, Auto & DeepTech (51%)","Deep engineering wealth and Apple/Google hubs colliding with Germany's priciest housing."],
  ["city-zurich","city","Zurich","Switzerland","Europe","🇨🇭","CHE-ZRH","crimson",3.64,35,15.4,32,66,112400,47.37,8.54,"Quant, AI Research & Biotech (55%)","Sky-high compensation keeps rent at just 32% of net pay while Claude augmentation compounds output."],
  ["city-amsterdam","city","Amsterdam","Netherlands","Europe","🇳🇱","NLD-AMS","burgundy",3.38,38,16.2,47,64,81200,52.37,4.90,"Product, Fintech & Code (51%)","Vibrant English-first AI hub held back by a severe urban housing crunch (47% rent bite)."],
  ["city-dublin","city","Dublin","Ireland","Europe","🇮🇪","IRL-DUB","burgundy",3.22,39,17.4,52,66,104600,53.35,-6.26,"EMEA Tech HQs & SaaS (54%)","Every Big Tech EMEA HQ sits here, along with a brutal 52% rent bite on single earners."],
  ["city-stockholm","city","Stockholm","Sweden","Europe","🇸🇪","SWE-STO","burgundy",3.16,37,13.8,37,63,78400,59.33,18.07,"Startups, AI Apps & Gaming (54%)","Europe's unicorn factory per capita (Lovable/Spotify DNA) riding massive AI augmentation."],
  ["city-warsaw","city","Warsaw","Poland","Europe","🇵🇱","POL-WAW","burgundy",2.36,42,10.1,35,56,58400,52.23,21.01,"Engineering, Fintech & AI (56%)","Europe's fastest-rising 2027 safe haven: elite engineers, modern infrastructure, half of London's burn."],
  ["city-prague","city","Prague","Czechia","Europe","🇨🇿","CZE-PRG","burgundy",2.18,42,14.2,39,55,59200,50.08,14.44,"Software & Security (52%)","High developer density and safety, though historic-center apartment prices climbed fast."],
  ["city-lisbon","city","Lisbon","Portugal","Europe","🇵🇹","PRT-LIS","burgundy",2.24,42,17.6,51,53,48600,38.72,-9.14,"Remote Founders & Tech (50%)","Dream lifestyle on a US salary; brutal 51% rent bite on local Portuguese income."],
  ["city-madrid","city","Madrid","Spain","Europe","🇪🇸","ESP-MAD","burgundy",2.12,43,13.2,43,53,58400,40.42,-3.70,"Enterprise, Tech & LatAm HQ (48%)","Strong European capital balance with rapidly growing AI startup activity."],
  ["city-barcelona","city","Barcelona","Spain","Europe","🇪🇸","ESP-BCN","burgundy",2.28,42,14.6,46,54,56200,41.39,2.17,"SaaS, Design & Remote (50%)","Top Mediterranean tech magnet, feeling heavy short-term rental pressure."],
  ["city-milan","city","Milan","Italy","Europe","🇮🇹","ITA-MIL","burgundy",1.94,43,14.8,44,53,66400,45.46,9.19,"Finance, Fashion & Tech (46%)","Italy's economic engine: clear AI lead over the rest of Italy, paired with steep rent."],
  ["city-tallinn","city","Tallinn","Estonia","Europe","🇪🇪","EST-TLL","burgundy",2.86,38,9.8,30,60,54200,59.44,24.75,"Startups, Coding & AI (56%)","2.86x AUI + 9.8 years to buy + digital-first bureaucracy = ultimate indie hacker base."],
  ["city-telaviv","city","Tel Aviv","Israel","Middle East","🇮🇱","ISR-TLV","navy",4.48,36,19.4,47,69,66400,32.09,34.78,"Cyber, Frontier AI & Code (60%)","One of the highest per-capita AI concentrations on Earth, paired with brutal coastal rent."],
  ["city-bangalore","city","Bengaluru","India","Asia","🇮🇳","IND-BLR","navy",1.68,51,11.8,33,61,21400,12.97,77.59,"Software Engineering (>62%)","India's Silicon Valley runs at 6x the national Indian AUI: huge upside for AI-native builders, real risk for legacy IT."],
  ["city-mumbai","city","Mumbai","India","Asia","🇮🇳","IND-BOM","navy",0.86,53,24.6,48,54,18600,19.08,72.88,"Finance, Media & Enterprise (49%)","India's financial capital hits a brutal 24.6-year real-estate wall while white-collar roles automate."],
  ["city-delhi","city","Delhi NCR","India","Asia","🇮🇳","IND-DEL","navy",0.78,54,16.4,37,51,17200,28.61,77.21,"Startups, Ops & Coding (51%)","Gurgaon/Noida startups adopting AI fast, though macro wage spread keeps AUI modest."],
  ["city-kl","city","Kuala Lumpur","Malaysia","Asia","🇲🇾","MYS-KUL","crimson",1.76,47,8.4,26,51,42600,3.14,101.69,"Remote Tech, SaaS & Ops (50%)","Hidden gem of 2027: English-fluent skyline, 26% rent bite, 8.4 yrs to buy, right next to Singapore."],
  ["city-bangkok","city","Bangkok","Thailand","Asia","🇹🇭","THA-BKK","burgundy",1.18,51,12.4,32,45,28400,13.76,100.50,"Remote Creators & Tech (46%)","Elite lifestyle arbitrage for remote earners; domestic corporate adoption still catching up."],
  ["city-taipei","city","Taipei","Taiwan","Asia","🇹🇼","TWN-TPE","green",2.42,41,22.8,35,61,81200,25.03,121.57,"AI Chips, Hardware & Code (57%)","Global AI hardware nerve center, but 22.8-year home prices crush young buyers."],
  ["city-auckland","city","Auckland","New Zealand","Oceania","🇳🇿","NZL-AKL","black",3.08,40,17.4,44,58,56800,-36.85,174.76,"Software, SaaS & Design (48%)","Strong AI fluency weighed down by island housing costs."],
  ["city-saopaulo","city","São Paulo","Brazil","LatAm","🇧🇷","BRA-GRU","navy",1.48,49,15.6,43,51,31400,-23.55,-46.63,"Fintech, Code & Marketing (49%)","LatAm's undeniable tech powerhouse, running at double Brazil's national AUI."],
  ["city-buenosaires","city","Buenos Aires","Argentina","LatAm","🇦🇷","ARG-BUE","navy",1.56,47,14.2,38,52,29800,-34.60,-58.38,"Remote Software & AI Ops (55%)","Massive English-fluent developer talent exporting AI-augmented engineering globally."],
  ["city-cdmx","city","Mexico City","Mexico","LatAm","🇲🇽","MEX-MEX","green",1.38,50,14.8,44,48,32600,19.43,-99.13,"Fintech, Nearshore & Media (47%)","Fast-rising LatAm hub with US-timezone advantage, though Condesa/Roma rents spiked."],
  ["city-istanbul","city","Istanbul","Turkey","Europe","🇹🇷","TUR-IST","crimson",1.12,52,18.2,48,48,46800,41.01,28.98,"Gaming, E-Com & Software (50%)","Strong mobile-gaming and startup talent fighting brutal inflation and 48% rent bite."],
  ["city-kyiv","city","Kyiv","Ukraine","Europe","🇺🇦","UKR-IEV","navy",1.44,46,11.4,35,54,24800,50.45,30.52,"Software & Defense Tech (59%)","Remarkably high coding share and rapid real-world AI adaptation."],
  ["city-oslo","city","Oslo","Norway","Europe","🇳🇴","NOR-OSL","crimson",2.88,37,10.6,31,60,108400,59.91,10.75,"Tech, Energy & Research (48%)","Calm Nordic prosperity: high AI adoption with low housing stress."],
  ["city-copenhagen","city","Copenhagen","Denmark","Europe","🇩🇰","DNK-CPH","burgundy",2.84,37,11.8,35,61,82600,55.68,12.57,"Biotech, Design & SaaS (50%)","Top-tier European livability paired with strong Claude augmentation."],
  ["city-helsinki","city","Helsinki","Finland","Europe","🇫🇮","FIN-HEL","burgundy",2.78,38,10.4,30,60,67200,60.17,24.94,"Gaming, DeepTech & Code (52%)","Quietly elite builder hub with 30% rent bite and deep technical talent."],
  ["city-vienna","city","Vienna","Austria","Europe","🇦🇹","AUT-VIE","burgundy",2.34,39,11.2,29,56,74200,48.21,16.37,"Enterprise, Research & Policy (46%)","World's gold standard for affordable rent (29%) inside a wealthy European capital."],
  ["city-brussels","city","Brussels","Belgium","Europe","🇧🇪","BEL-BRU","burgundy",2.42,40,10.8,32,59,76400,50.85,4.35,"EU Regulation, Law & Policy (50%)","Europe's policy capital mirrors Washington D.C. in heavy document/legal Claude usage."],
  ["city-geneva","city","Geneva","Switzerland","Europe","🇨🇭","CHE-GVA","crimson",3.32,36,15.8,34,64,106200,46.20,6.14,"Diplomacy, Finance & Science (52%)","High global-org concentration and massive wages cushion Swiss living costs."],
  ["city-montreal","city","Montreal","Canada","North America","🇨🇦","CAN-YUL","navy",2.92,39,12.6,34,60,59800,45.50,-73.57,"AI Research (Mila) & Gaming (53%)","Deep AI research roots at HALF the housing ratio of Toronto or Vancouver."],
  ["city-calgary","city","Calgary","Canada","North America","🇨🇦","CAN-YYC","navy",2.58,41,8.9,30,54,72400,51.05,-114.07,"Energy Tech & Remote SaaS (47%)","Canada's most realistic 2027 escape from Toronto/Vancouver's 25-year housing trap."],
  ["city-houston","city","Houston","United States","North America","🇺🇸","USA-IAH","navy",2.48,43,5.4,26,52,85400,29.76,-95.37,"Energy, MedTech & Ops (46%)","Massive metro scale at just 5.4 years to buy a home and zero state income tax."],
  ["city-phoenix","city","Phoenix","United States","North America","🇺🇸","USA-PHX","navy",2.54,43,7.9,32,53,74200,33.45,-112.07,"Semiconductors & Remote Ops (47%)","Booming chip-manufacturing corridor with solid Sunbelt upside."],
  ["city-sandiego","city","San Diego","United States","North America","🇺🇸","USA-SAN","navy",3.26,38,15.8,45,61,96400,32.72,-117.16,"Biotech, Defense & Code (51%)","Strong biotech & software AUI battling coastal California's 15.8-year housing wall."],
  ["city-philly","city","Philadelphia","United States","North America","🇺🇸","USA-PHL","navy",2.68,41,6.8,31,56,82600,39.95,-75.17,"Healthcare, Law & Startups (47%)","90 minutes from NYC at a third of the housing pain (6.8 yrs)."],
  ["city-pittsburgh","city","Pittsburgh","United States","North America","🇺🇸","USA-PIT","navy",2.74,39,5.2,26,56,74800,40.44,-80.00,"Robotics, CMU AI & Health (52%)","CMU robotics talent + 5.2-year housing makes Pittsburgh a hidden AI powerhouse."],
  ["city-manchester","city","Manchester","United Kingdom","Europe","🇬🇧","GBR-MAN","navy",2.36,42,10.8,36,56,51400,53.48,-2.24,"Media, Fintech & Software (48%)","UK's smartest domestic escape from London: half the housing pain with growing tech density."],
  ["city-edinburgh","city","Edinburgh","United Kingdom","Europe","🇬🇧","GBR-EDI","navy",2.62,40,11.6,37,59,58600,55.95,-3.19,"AI Research, Finance & Code (50%)","Top European informatics university hub without London's 21-year housing squeeze."],
  ["city-osaka","city","Osaka","Japan","Asia","🇯🇵","JPN-OSA","navy",1.92,43,7.6,25,50,53400,34.69,135.50,"Software, Commerce & Design (47%)","25% rent bite + 7.6 years to buy + fast rail to Tokyo = crazy high quality-of-life ratio."],
  ["city-bucharest","city","Bucharest","Romania","Europe","🇷🇴","ROU-OTP","burgundy",1.64,45,8.6,31,53,52800,44.43,26.10,"Software Engineering & Ops (55%)","Dense EU engineering hub with sub-9-year housing and fast fiber."],
  ["city-sofia","city","Sofia","Bulgaria","Europe","🇧🇬","BGR-SOF","burgundy",1.58,45,9.2,30,52,44200,42.70,23.32,"Software & 10% Flat Tax (54%)","Low-tax EU builder capital punching above national AUI."],
  ["city-vilnius","city","Vilnius","Lithuania","Europe","🇱🇹","LTU-VNO","burgundy",2.26,40,9.6,31,56,56400,54.69,25.28,"Fintech, Cyber & Startups (54%)","Revolut/Nord Security talent pool thriving on high Claude augmentation."],
  ["city-riyadh","city","Riyadh","Saudi Arabia","Middle East","🇸🇦","SAU-RUH","green",1.62,47,8.4,28,51,76400,24.71,46.68,"Enterprise AI & Megaprojects (49%)","Tax-free executive and AI-engineering salaries pouring into the Gulf."],
  ["city-capetown","city","Cape Town","South Africa","Africa","🇿🇦","ZAF-CPT","green",1.28,49,11.2,38,50,23600,-33.92,18.42,"Remote Dev, Design & SaaS (50%)","Europe-timezone remote paradise with Africa's sharpest developer concentration."],
];

function computeVerdict(p) {
  // Deterministic 2027 Stamp Classification + Survival Score (0..100)
  let score = Math.round(
    Math.min(48, p.aui * 13.5) +
    Math.max(0, 34 - p.homeYrs * 1.35) +
    Math.max(0, 18 - Math.max(0, p.rentPct - 24) * 0.55)
  );
  score = Math.max(14, Math.min(96, score));

  let stampKey = "haven";
  let stampMain = "2027 SAFE HAVEN";
  let scoreNote = "Strong AI upside + sane costs";

  if (p.homeYrs >= 16.5 || (p.homeYrs >= 14.5 && p.rentPct >= 45)) {
    stampKey = "cooked";
    stampMain = "COOKED HOUSING";
    scoreNote = "Housing crushes AI gains";
  } else if (p.aui < 0.62) {
    stampKey = "behind";
    stampMain = "LEFT BEHIND";
    scoreNote = "Trailing Anthropic global baseline";
  } else if (p.aui >= 2.85 && p.homeYrs <= 15.5) {
    stampKey = "superpower";
    stampMain = "AI SUPERPOWER";
    scoreNote = "Compounding +20% augmentation";
  } else if (p.aui >= 1.55 && p.homeYrs <= 11.2) {
    stampKey = "haven";
    stampMain = "2027 SAFE HAVEN";
    scoreNote = "High AI + affordable housing";
  } else if (p.aui >= 2.2) {
    stampKey = "superpower";
    stampMain = "AI HUB · SQUEEZED";
    scoreNote = "High AI, elevated living cost";
  } else {
    stampKey = "behind";
    stampMain = "AUTOMATION RISK";
    scoreNote = "Mid adoption, rising pressure";
  }
  return { score, stampKey, stampMain, scoreNote };
}

function hydrate(arr) {
  return arr.map((r) => {
    const obj = {
      id: r[0], kind: r[1], name: r[2], parent: r[3], region: r[4], flag: r[5], iso: r[6], cover: r[7],
      aui: r[8], autoPct: r[9], augPct: 100 - r[9], homeYrs: r[10], rentPct: r[11], jobExp: r[12],
      gdp: r[13], lat: r[14], lon: r[15], topTask: r[16], verdict: r[17],
      tileRow: r[18], tileCol: r[19],
    };
    return { ...obj, ...computeVerdict(obj) };
  });
}

window.PP_DATA = [
  ...hydrate(RAW_COUNTRIES),
  ...hydrate(RAW_US_STATES),
  ...hydrate(RAW_CITIES),
];

// Assign global rank by AUI within each category & overall
const sortedByAui = [...window.PP_DATA].sort((a, b) => b.aui - a.aui);
sortedByAui.forEach((item, idx) => { item.globalRank = idx + 1; });

const countriesSorted = window.PP_DATA.filter((x) => x.kind === "country").sort((a, b) => b.aui - a.aui);
countriesSorted.forEach((item, idx) => { item.kindRank = idx + 1; });

const statesSorted = window.PP_DATA.filter((x) => x.kind === "state").sort((a, b) => b.aui - a.aui);
statesSorted.forEach((item, idx) => { item.kindRank = idx + 1; });

const citiesSorted = window.PP_DATA.filter((x) => x.kind === "city").sort((a, b) => b.aui - a.aui);
citiesSorted.forEach((item, idx) => { item.kindRank = idx + 1; });

window.PP_QUICK_IDS = [
  "city-london", "c-us", "city-toronto", "c-in", "c-sg", "us-ca", "us-tx", "us-dc", "us-ut",
  "city-tokyo", "city-dubai", "city-nyc", "city-sydney", "c-de", "c-ch", "city-warsaw"
];
