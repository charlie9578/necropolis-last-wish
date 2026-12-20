# Necropolis · Last Wish

## Blackmere, the Crematorium, Ashen Gardens and Hollow Hill

Everyone gets two funerals. The first is for the living. The second is for the dead.

Download **index.html** and open it in a desktop browser. The game runs offline and saves locally when storage is available. The v0.9 campaign starts from empty grounds with tutorials. Existing v0.8 autosaves, manual snapshots and portable JSON files are carried forward; earlier experimental saves are not migrated. If an autosave is damaged, the game starts a fresh estate and retains the damaged data locally where possible.

### Chapter I · Blackmere

Open the gates to meet Arthur McBride. The estate starts without buildings, with existing paths, two guides and £700 in the treasury. The first eight souls all request burial. The chapter tutorial guides you through Arthur’s actual funeral:

1. **Reception** records the arrival. Select the facility, then click the suggested gold tiles beside a connected path, or build elsewhere.
2. **Séance** reveals the requested rite and, with a full reading, the personal tribute.
3. **Mortuary** prepares the funeral and uses one coffin.
4. **Chapel** holds a ceremony if requested.
5. **Graveyard** provides one burial per tile. The first suggested graveyard has eight plots.
6. **Last wish**: place a matching tribute near Arthur’s reserved plot and watch him find peace.

The next lesson appears after the relevant service or player action. The remaining arrivals wait until Arthur reaches peace, so there is time to learn the procession without a queue building up. Then the tutorial introduces Legacy → Chapters, hiring guides, Renown, Statistics and the Ledger. You can pause or change speed throughout. If you choose **Skip chapter**, only the current chapter’s tutorial is skipped; **Skip all** hides tutorials for the rest of the estate. Neither option changes the chapter objectives or unlock order. You can also open the gates without tutorials.

Help all eight souls reach peace. A missing tribute leaves a ghost by the memorial. Select it on the map or in the Ledger, then place the requested roses, lamp or yew near the memorial. Any tile within three horizontal or vertical steps of the individual memorial counts. Guides who know the wish reserve an individual matching vacant plot where possible. Select an incoming soul to see its reserved memorial on the map. A £40 dedication can release a ghost with a missing outdoor tribute without taking more land. Open the ghost’s Ledger card to use it. A single tribute can release several ghosts. Teal shading shows coverage from existing matching tributes. Gold shows the proposed range, including any overlap. Select a woodland wish to see the four-step yew range. Faint coverage means just one tree; stronger coverage means the required two trees. The selected or reserved individual plot displays the actual matching tribute count and the proposed count when hovering over a new tile. Once a soul is at peace, it remains so even if the tribute is moved. Memorials stay and need no maintenance.

### Controls

- **Build** has three tabs. Rooms covers reception through the chapel. Rites offers graveyards, crematoria and urn walls. Grounds includes paths, tributes and demolition. Click for a staffed 2 × 2 room, click gold tiles for the suggested first footprint, or drag to choose a larger footprint. Paths cost £4 per new tile. Doors connect to paths leading to the gate. Inspect any room to move doors and furnishings or add a station. Editing or demolishing a booked room prompts for confirmation and returns interrupted souls to the queue to restart that stage. Previously completed services and coffins are kept. Occupied permanent memorials cannot be demolished. Every four tiles support another worker, up to four.
- **Ledger** groups souls into **In Procession**, **Haunting** and **At Peace**. Search by name, filter the register or sort by waiting time. Select a soul to see their story or locate their memorial. Choose Prioritise to fast-track that individual funeral or service redemption, overriding automatic queue policy. Cancel priority to return to the normal queue. This never interrupts active services or takes another soul’s reserved memorial. The full route appears after Communion.
- **Office → Staff** manages workers and guides. Guides cost £55 to hire and can be dismissed. Busy guides retire on returning to the gate; at least one guide must remain. Under **Policies**, Expedient takes five seconds and usually reveals only the rite. Balanced seeks a second reading for fragmented memories if the other room has space. Thorough waits for both readings when needed. The redemption policy can prioritise new funerals, returning spirits, or use a shared queue (Auto).
- **Office → Finances** tracks income, supplies, wages and operating surplus. Construction and grants are excluded. **Statistics** shows demand, queues, throughput, utilisation and outcomes. Charts cover up to twelve simulation minutes. Operating losses appear below the zero line, and Renown has its own history chart.
- **Legacy → Chapters** shows chapter progress, outstanding wishes, expansion options and earlier completed chapters.
- **Legacy → Bequests** offers optional commissions with one-time cash grants after all four core chapters are completed. At most three offers are shown at once; every simulation minute the oldest unaccepted offer is replaced by another eligible commission. Accept one at a time; progress starts on acceptance. Accepted Bequests never expire. Claim the reward when complete, or abandon an unfinished commission to start another. Once fewer than three unfinished offers remain, all remaining offers stay visible.
- **Legacy → Honours** displays the 24 medals of the Order of the Last Wish, including five secret honours. Select a medal to see your progress. Earned medals stay in this browser when you restart. City of the Dead requires 300 souls at peace in a single estate. Honours give no gameplay bonuses.
- Returning to a main tab restores its last selected subsection (for example Office → Statistics).
- **Save / Load** in the header opens three independent manual save slots, plus JSON file download and import. Loading requires confirmation and restores the estate paused.
- **Space** pauses, **V** changes wall visibility and **Escape** cancels construction. Drag to pan or use Shift-drag while building. Scroll to zoom. Open **?** for help or to restart.

### Building staff

Select a building or use its entry under **Office → Staff**. **Dismiss** gives no refund; it ends the worker’s wages. Rehiring costs £35. By default, staff automatically retire when a permanent memorial reaches capacity. This can be disabled in Office → Policies. Demolition refunds construction and fittings but not staff hiring costs. Staff finish services already in progress. When the last worker leaves, the facility stops taking bookings and queued souls look for another staffed facility. A larger room may need another station before it can hire an extra worker. To manage an occupied memorial site, open its record and choose **Manage**.

### Sound and display

- Click **♫** to set music and effects separately. Move a slider to zero to mute it. The original 64-second score loops independently of simulation speed. Audio starts after opening the gates or resuming a saved game.
- Press **L** or click **Names on/off** to toggle building labels. Labels reflow based on zoom and prioritise selected facilities and actual bottlenecks; full memorials are shown quietly rather than as urgent warnings. The Ledger and room inspector stay available. Preferences are stored locally when browser storage is available.
- Lanterns mark entrances and cast light onto the path. The cutaway view also reveals doors on the rear walls.

### Processions

At 1× speed souls walk at 0.95 tiles per second; coffin processions move at 0.65, redemption escorts at 0.82 and unaccompanied return guides at 1.1. Restless spirits have a subtle silvery-blue hue, distinct from the teal of souls awaiting their original funeral. Walking near a procession reduces other travellers’ speed. Guides can prefer alternative connected paths that avoid procession traffic.

### Architecture

Press **V** or use the view button to cycle through four views. **Auto** opens occupied rooms and rooms you hover over or inspect. **Roofs** keeps full exteriors visible during services. **Cutaway** reveals interiors and **Plan** hides walls. Door and furnishing edits temporarily expose the interior.

### Supplies and memorials

The estate starts with two coffins. When stock runs out, the mortuary automatically imports one for £30, deducted from the funeral fee. Burial also includes a £12 headstone. From Chapter II, to make coffins locally, build **Rooms → Coffin works** for £165 beside a connected path. One joiner makes a coffin every 14 simulation seconds up to a shared stock of eight. See **Office → Staff** for production and imports.

The first suggested wall holds six urns. Once cremation is unlocked, choose **Rites → Urn wall** and click for two tiles or drag a straight line. Each tile costs £30 and holds three urns. Click the same tile repeatedly to browse its records. Occupied walls and graveyards are permanent.

### Furniture and room size

Select a room to install or sell fittings in the sidebar. One furnishing slot unlocks per three tiles, up to four. A 2 × 2 room has one slot, a 3 × 3 room has three. Stations and staff capacity are separate. Crystal balls help brief readings, books speed up Communion, and instrument and sorting cabinets shorten preparation and reception. A candelabra adds £5 to a successful funeral when used during the ceremony.

### Chapter II · The Crematorium

After the first eight souls find peace, begin the Crematorium chapter via Legacy or the completion message. Receive a £350 grant and build a **Crematorium** and **Urn wall** in Blackmere. The first new arrival is a cremation request; subsequent arrivals include both burials and cremations. After the cremation, the guide takes the urn to a connected wall. If niches are reserved or full, build more space. Place tributes near the final resting place, not the Crematorium.

Bring eight souls who chose cremation during this chapter to peace. The tutorial introduces urn capacity, funeral income, supplies, guide utilisation and the optional Coffin works. Wages and running costs are still covered by the parish. You can continue tending Blackmere or open Ashen Gardens on completion. Starting another chapter keeps the estate running without an additional pause.

### Chapter III · Ashen Gardens

Receive a £350 grant and build a **Funeral Pyre** and **Memorial Garden** beside the newly opened avenue. Help eight souls who choose the pyre find peace. Allow space to extend the garden and graveyard as plots fill up. Ashes from either fire rite can go to an urn wall or a memorial garden. Look for benches, angels and requests for woodland shade, which needs two yews within four steps of the individual plot. This chapter introduces ongoing operating costs and more detailed demand management.

Renown is reviewed every 30 simulation seconds and can rise or fall by up to six points. It reflects the last twelve funerals: first-time peace, eventual peace and queue time, plus unresolved hauntings and live queue pressure. Long current waits lower Renown even before a soul completes the funeral. See Office → Statistics for the Renown history, last change, and current average and longest waits.

After Blackmere, demand is reviewed every 30 simulation seconds. Higher Renown, more souls at peace on the first attempt and shorter waits attract visitors. The review uses the eight most recent funerals and current queues. The interval changes by at most two seconds per review, between 6 and 24 seconds. Arrivals wait at 16 active cases.

From the moment Ashen Gardens opens, each simulation minute costs £5 per staff member including guides and £3 per non-memorial facility. The parish covers costs that would take the treasury below £50. You can still spend that reserve on construction. Permanent memorials have no maintenance bill.

### Chapter IV · Hollow Hill

Receive a £800 grant and build the Confessional, Embalming room, Shrine, Catacombs and Mausoleum. The tutorial introduces service furnishings, Communion policies and guided redemption. Bring peace to eight souls choosing the catacombs or mausoleum. Fragmented memories can require a séance and confession. Some wishes call for embalming or a shrine. Watch for requests for organ music, flowers or candles. If the ceremony was missed, equip a connected, staffed room of the requested type. The restless spirit joins the redemption queue when a connected, equipped room is available. A guide escorts the spirit from its memorial to the chapel or shrine for a full service, then back to its memorial, before returning to the gate. Redemptions compete for existing guide and station capacity; change their priority in Office → Policies.

The entire estate stays open after the fourth chapter, and all six Bequests unlock for free play.

### Saving and loading

The current estate is autosaved when browser storage is available. The **Save / Load** menu pauses the estate and offers three independent browser snapshots; saving to an occupied slot asks before overwriting it. Loading a snapshot requires confirmation because it replaces the current estate and autosave, but does not alter other manual slots.

**Download save** creates a versioned Necropolis JSON file. Use **Import save file** to validate and load it in another browser or hosted copy of this game. In-progress funerals, redemptions, guide routes, reserved memorials, staff, finances, Renown history, Bequest offers, priorities, tutorial progress and skip choices, chapter unlocks and remembered subsections are saved. Loading starts paused; the map is recentred. Restarting replaces the autosave, not the manual slots.

Browser slots belong to the browser profile and origin where you played. A hosted copy cannot see slots from a locally opened file, so use the portable file to transfer an estate. Honours and display/audio settings remain browser-local. Version 0.8 estates retain their existing buildings, arrivals and unlocks. Mixed burial/cremation stories remain valid in these estates; if Ashen Gardens or Hollow Hill was already unlocked, the inserted Crematorium chapter is carried forward as complete. Existing estates have the new tutorials disabled, and restarting creates the new empty-estate campaign. Earlier experimental formats are not migrated.

### Development checks

Run `node --test tests/tutorial.test.cjs` to exercise the embedded game logic, tutorial actions, chapter gates, and save migration without a browser. A browser is still needed to verify canvas interactions and layout.
