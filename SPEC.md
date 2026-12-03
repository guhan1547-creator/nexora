# Easy Bus

**One-line pitch:**
Helps a regular government bus passenger find suitable buses and their timings from their saved bus list.

## 1. The person and the problem

**Person:**
Me, a regular government bus passenger.

**Pain:**
I don't know bus names or timings, so I have to wait without knowing which bus to catch. (I currently write the bus names and their arrival times in a notebook maintained by me.)

## 2. When and where they use it

At a bus stop (such as Ukkadam bus stop in Coimbatore) on one phone when wanting to go to another destination (such as CIT Coimbatore).

## 3. Features (most important first)

1. Bus Search: Type and save your own bus names, stops, and timings like a notebook, and enter starting stop and destination to find suitable buses.
2. Bus Timings: Show expected arrival and departure times.
3. Route Details: Show important stops along the journey.

## 4. The story of use

1. The passenger is at Ukkadam bus stop and wants to go to CIT Coimbatore.
2. They open Easy Bus and enter Ukkadam and CIT to search their saved buses.
3. They get matching buses with arrival and departure times.
4. They view the important stops along the route to catch the right bus.

## 5. What the app remembers

- Saved buses (bus names, arrival and departure times, and important stops).
- The last starting stop and destination entered.
- Real examples from the passenger's notebook:
  - Buses: `90A`, `32B`, `2`
  - Bus `90A`: stops `Ukkadam, Town Hall, Peelamedu, Hopes College, CIT`, arrival `7:30 AM`, departure `7:35 AM`.

## 6. Checks

**Check 1: Bus Search shows bus, timings, and stops**
- Start: In an empty app, save bus `90A` with stops `Ukkadam, Town Hall, Peelamedu, Hopes College, CIT`, arrival `7:30 AM`, and departure `7:35 AM`.
- Do: Enter starting stop `Ukkadam` and destination `CIT`, then tap Search.
- See: `90A`, arrival `7:30 AM`, departure `7:35 AM`, and stops `Ukkadam, Town Hall, Peelamedu, Hopes College, CIT`.

**Check 2: Bus Search shows only matching buses**
- Start: In an empty app, save bus `90A` with stops `Ukkadam, Town Hall, Peelamedu, Hopes College, CIT`, arrival `7:30 AM`, departure `7:35 AM`, and save bus `32B` with stops `Gandhipuram, Singanallur`.
- Do: Enter starting stop `Ukkadam` and destination `CIT`, then tap Search.
- See: Only `90A` is shown (`32B` is not shown).

**Check 3: Search matches intermediate stops**
- Start: In an empty app, save bus `90A` with stops `Ukkadam, Town Hall, Peelamedu, Hopes College, CIT`, arrival `7:30 AM`, and departure `7:35 AM`.
- Do: Enter starting stop `Town Hall` and destination `CIT`, then tap Search.
- See: `90A`, arrival `7:30 AM`, departure `7:35 AM`, and stops `Ukkadam, Town Hall, Peelamedu, Hopes College, CIT`.

**Check 4: Empty search asks for both stops**
- Start: Open an empty app.
- Do: Leave starting stop and destination empty and tap Search.
- See: A message asking to enter both stops.

**Check 5: No matching bus shows a message**
- Start: In an empty app, save bus `90A` with stops `Ukkadam, Town Hall, Peelamedu, Hopes College, CIT`, arrival `7:30 AM`, and departure `7:35 AM`.
- Do: Enter starting stop `Ukkadam` and destination `Airport`, then tap Search.
- See: The message `"No buses found for this route"`.

## 7. Edge cases

- If the starting stop or destination is empty when tapping Search, show a message asking to enter both stops.
- If no saved bus goes between the two stops, show `"No buses found for this route"`.
- If 100 buses are saved, show only matching buses when searching, not all 100 at once.

## 8. Look and feel

Calm, clear, helpful.

## 9. Not doing

- No login.
- No live GPS or internet bus data.
- No sharing with other people.

## 10. Later

- Live GPS bus tracking and arrival alerts.
