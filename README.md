# Necropolis · Last Wish

## Blackmere, Ashen Gardens and Hollow Hill

Everyone gets two funerals. The first is for the living. The second is for the dead.

Download **index.html** and open it in a desktop browser. The game runs offline and saves locally when storage is available. This prototype uses a fresh v0.6 save slot; earlier experimental saves are not migrated. If a current save is damaged, the game starts a fresh estate and retains the damaged data locally where possible.

### First shift

Open the gates and click any gold tile to build a staffed séance chamber. Reception, the mortuary, chapel, graveyard and starter urn wall are already open. Follow Arthur McBride through the estate.

1. **Reception** records the arrival.
2. **Séance** reveals the requested rite and, with a full reading, the personal tribute.
3. **Mortuary** prepares the funeral and uses one coffin for either rite.
4. **Chapel** holds a ceremony if requested.
5. **Final rite** leads to a marked grave or cremation. After cremation the guide takes the urn to a connected wall. If all niches are reserved or occupied, the urn waits until you build more space. Place tributes beside the wall for these funerals.

Help all eight souls reach peace. A missing tribute leaves a ghost by the memorial. Select it on the map or in the Ledger, then place the requested roses, lamp or yew near the memorial. Any tile within three horizontal or vertical steps of the individual memorial counts. Guides who know the wish reserve an individual matching vacant plot where possible. Select an incoming soul to see its reserved memorial on the map. A £40 dedication can release a ghost with a missing outdoor tribute without taking more land. Open the ghost’s Ledger card to use it. A single tribute can release several ghosts. Teal shading shows coverage from existing matching tributes. Gold shows the proposed range, including any overlap. Select a woodland wish to see the four-step yew range. Once a soul is at peace, it remains so even if the tribute is moved. Memorials stay and need no maintenance.

### Controls

- **Build** has three tabs. Rooms covers reception through the chapel. Rites offers graveyards, crematoria and urn walls. Grounds includes paths, tributes and demolition. Click for a staffed 2 × 2 room, or drag for a larger footprint. Paths cost £4 per new tile. Doors connect to paths leading to the gate. Inspect idle rooms to move doors and furnishings or add a station. Every four tiles support another worker, up to four.
- **Ledger** groups souls into **In Procession**, **Haunting** and **At Peace**. Search by name, filter the register or sort by waiting time. Select a soul to see their story or locate their memorial. The full route appears after Communion.
- **Office → Staff** manages workers and guides. Guides cost £55 to hire and can be dismissed. Busy guides retire on returning to the gate; at least one guide must remain. Under **Policies**, Expedient takes five seconds and usually reveals only the rite. Balanced seeks a second reading for fragmented memories if the other room has space. Thorough waits for both readings when needed.
- **Office → Finances** tracks income, supplies, wages and operating surplus. Construction and grants are excluded. **Statistics** shows demand, queues, throughput, utilisation and outcomes. Charts cover up to twelve simulation minutes.
- **Legacy → Chapters** shows chapter progress, outstanding wishes and expansion options.
- **Legacy → Bequests** offers optional commissions with one-time cash grants, with more available in later chapters. Accept one at a time; progress starts on acceptance. Claim the reward when complete, or abandon an unfinished commission to start another.
- **Legacy → Honours** displays the 24 medals of the Order of the Last Wish, including five secret honours. Select a medal to see your progress. Earned medals stay in this browser when you restart. City of the Dead requires 300 souls at peace in a single estate. Honours give no gameplay bonuses.
- **Space** pauses, **V** changes wall visibility and **Escape** cancels construction. Drag to pan or use Shift-drag while building. Scroll to zoom. Open **?** for help or to restart.

### Building staff

Select a building or use its entry under **Office → Staff**. **Dismiss** gives no refund; it ends the worker’s wages. Rehiring costs £35. By default, staff automatically retire when a permanent memorial reaches capacity. This can be disabled in Office → Policies. Demolition refunds construction and fittings but not staff hiring costs. Staff finish services already in progress. When the last worker leaves, the facility stops taking bookings and queued souls look for another staffed facility. A larger room may need another station before it can hire an extra worker. To manage an occupied memorial site, open its record and choose **Manage**.

### Sound and display

- Click **♫** to set music and effects separately. Move a slider to zero to mute it. The original 64-second score loops independently of simulation speed. Audio starts after opening the gates or resuming a saved game.
- Press **L** or click **Names on/off** to toggle building labels. Labels reflow based on zoom and prioritise selected facilities and actual bottlenecks; full memorials are shown quietly rather than as urgent warnings. The Ledger and room inspector stay available. Preferences are stored locally when browser storage is available.
- Lanterns mark entrances and cast light onto the path. The cutaway view also reveals doors on the rear walls.

### Architecture

Press **V** or use the view button to cycle through four views. **Auto** opens occupied rooms and rooms you hover over or inspect. **Roofs** keeps full exteriors visible during services. **Cutaway** reveals interiors and **Plan** hides walls. Door and furnishing edits temporarily expose the interior.

### Supplies and memorials

The estate starts with two coffins. When stock runs out, the mortuary automatically imports one for £30, deducted from the funeral fee. Burial also includes a £12 headstone. To make coffins locally, build **Rooms → Coffin works** for £165 beside a connected path. One joiner makes a coffin every 14 simulation seconds up to a shared stock of eight. See **Office → Staff** for production and imports.

The starter wall holds six urns. Choose **Rites → Urn wall** and click for two tiles or drag a straight line. Each tile costs £30 and holds three urns. Click the same tile repeatedly to browse its records. Occupied walls and graveyards are permanent.

### Furniture and room size

Select a room to install or sell fittings in the sidebar. One furnishing slot unlocks per three tiles, up to four. A 2 × 2 room has one slot, a 3 × 3 room has three. Stations and staff capacity are separate. Crystal balls help brief readings, books speed up Communion, and instrument and sorting cabinets shorten preparation and reception. A candelabra adds £5 to a successful funeral when used during the ceremony.

### Chapter II · Ashen Gardens

Blackmere welcomes the first eight souls at 14-second intervals while the séance chamber is connected and there is room. Continue playing after each objective or expand when ready. Help eight souls who choose the pyre find peace in Ashen Gardens. Allow room to extend the garden and graveyard as plots fill up. Ashes from either fire rite can go to an urn wall or a memorial garden. Look for benches, angels and requests for woodland shade, which needs two yews within four steps of the individual plot.

Renown is reviewed every 30 simulation seconds and can rise or fall by up to six points. It reflects the last twelve funerals: first-time peace, eventual peace, queue time, unresolved hauntings and current queues. It is no longer a permanent gain for every soul. See Office → Statistics for the current Renown and performance target.

After Blackmere, demand is reviewed every 30 simulation seconds. Higher Renown, more souls at peace on the first attempt and shorter waits attract visitors. The review uses the eight most recent funerals and current queues. The interval changes by at most two seconds per review, between 6 and 24 seconds. Arrivals wait at 16 active cases.

From the moment Ashen Gardens opens, each simulation minute costs £5 per staff member including guides and £3 per non-memorial facility. The parish covers costs that would take the treasury below £50. You can still spend that reserve on construction. Permanent memorials have no maintenance bill.

### Chapter III · Hollow Hill

Bring peace to eight souls choosing the catacombs or mausoleum. Fragmented memories can require a séance and confession. Some wishes call for embalming or a shrine. Watch for requests for organ music, flowers or candles. If the ceremony was missed, equip a connected, staffed room of the requested type. The ghost returns automatically for an eight-second remembrance service. Each room handles one returning ghost at a time.

All three districts stay open after the last objective.

Browser saves belong to the browser profile and origin where you played. A hosted copy cannot see the save from a locally opened file.
