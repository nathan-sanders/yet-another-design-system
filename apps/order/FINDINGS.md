# Yet Order — findings

What building this app found out about the library. Each entry says what happened, where, and
what was done about it: **fixed** in the library, **kept** in the app as a local answer, or
**open** — a library or file change worth making, waiting for its own PR.

Library fixes land as their own small PRs to `src/`, never mixed into an app PR.

## Slice 1 — the order itself (2026-12-22)

From the Figma page **↪ Yet Order** (`40006451:113441`): Home (`40006472:1716`), Store
(`40006472:2009`) with its fees sheet and toast, Item (`40006473:2002`), Cart (`40006473:2364`) and
Cart / Empty (`40006607:3439`), Checkout (`40006474:2313`), and Order tracking in its four stages
(`40006474:2611`, `40006625:6278`, `40006625:6448`, `40006625:6618`). Every other destination was a
"designed, but it isn't built yet" page that linked its frame, until Slice 14 built the last of them.

### Open: library or file changes worth making

1. **No semantic token for colored offer text.** The frames set "See all", "20% off, up to $5" and
   "3 items" in `Fuchsia/700`, a primitive, so the file itself has no dark value for it. The app
   names it `--order-offer` (`order.css`): fuchsia 700 light, 400 dark. `Decorative/Fuchsia/*` are a
   fill, a graphic and the text on that fill, and none is meant to be read on the canvas.
2. **The file and the code disagree on two selected states.** Figma draws the active Tab's line and
   a selected in-container Radio's border in the primary color; the code draws the line in the
   content color and leaves the border alone. With the default neutral primary they are easy to
   miss; a colored `data-primary-theme` shows them. The app uses the components as they are. One of
   the two sides should move.
3. **`Carousel` cannot bleed.** Home and Cart draw rows that run off the edge of the screen and
   start on the page's margin. Carousel clips at its own box and takes no inner padding, so
   `components/Scroller.tsx` is a plain scrolling list.
4. **`OTPInput` is the only way to show a code.** Tracking shows the hand-off code to read, not to
   type, and the file draws it with OTP Input. `readOnly` works, but it is still a set of fields to
   the keyboard and a screen reader. A static form would suit any "show this at the door" code.

### Kept in the app

5. **Closed in slice 3: an order on its way had a card on Home.** It stood in for Account, where the
   file keeps the way to Orders.
6. **The status bar shows only in the drawn phone** (7). A real phone brings its own.
7. **On a wide screen the app runs inside a phone you can pick** (`shell/DeviceStage.tsx`), which the
   file does not draw. The phone's screen is an `<iframe>` of this same page (`?framed`): a drawer, a
   toast and `dvh` all go by the window, so a phone-sized box in the page would let them escape it.
8. **Item's options are Radio and Checkbox, not Questionnaire Items.** The file draws them with
   Questionnaire Item, which in code belongs to a one-question-at-a-time flow. The parts match; the
   selected border does not (2).
9. **The progress row is the app's own.** It is 36px icon circles with no labels, where a Stepper
   step always shows one. It is an `<ol>` with `aria-current="step"` and the labels as hidden text,
   as Stepper does it.
10. **`Divider` cannot sit in a `<dl>`.** The figures cards are description lists, and a `<dl>`
    allows only `<div>`, `<dt>` and `<dd>`, so the dashed rules are borders with Divider's color.
11. **An order takes under a minute.** Each stage lasts 12 seconds (`state/tracking.ts`), so a
    visitor sees all four. The clock times on screen are the real half hour, so "Delivered at" is
    ahead of the clock.
12. **The cart starts empty.** The frames show it with three items already in it.

## Slice 2 — Orders, Receipt and Rate order (2026-12-22)

Orders (`40006546:1881`) and Orders / Empty (`40006607:3570`), Orders / Receipt (`40006624:6000`)
and Rate order (`40006547:2105`).

### Open: library or file changes worth making

13. **The file and the code disagree on `ProgressBar`'s fill.** Orders draws it in
    `Data Viz/Categorical/Benchmark`; the code fills it with the primary color. The same split as 2.
14. **There is no toggle button.** Good / Not good, the tags and every pair of thumbs are Buttons that
    swap Primary for Secondary with `aria-pressed`, as Home's filters are. Four uses in one app make
    a case for a `pressed` prop on Button, or a component.

### Kept in the app

15. **The three past orders are always there** (`data/history.ts`), dated back from today. Their bills
    are worked out from their items and land on the file's totals. So the empty state never comes up
    by itself: `#/orders?empty` shows it.
16. **A cart holds one store.** Adding from another asks first, with the file's "Start a new cart?"
    dialog (`40006602:2889`, `components/NewCartDialog.tsx`). Slice 2 first shipped a toast with an
    Undo, having missed that frame.
17. **Rate order starts blank.** The frame shows it filled in. Only the store's thumb is required, "Not
    good" has tags of its own, and a tip added here shows on the receipt.
18. **The chevron on a past order goes to the store**, as Cart's does. The receipt has its own button.

## Slice 3 — Account (2026-12-22)

Account (`40006547:1862`) and its Yet Pass member (`40006617:6603`), which `#/account?member` shows.

### Open: library or file changes worth making

19. **`useDocumentTheme` in `apps/shared` has no "system".** It saves the theme it starts with, so an
    app that uses it never follows the system again. Account's Appearance has all three, so the app
    has its own (`shell/appearance.ts`). The other apps would want it as soon as they offer a third.

### Kept in the app

20. **Saved stores is Home with a Saved filter on** (`#/home?saved=1`). The file links to it from
    Account and draws no screen for it. The chip shows only while it is on.
21. **Settings, editing the profile, payment methods and terms say they aren't built.** None is drawn.

## Slice 4 — Help (2026-12-22)

Help center (`40006624:6175`), Report an issue (`40006624:6420`), Choose a refund (`40006624:6634`)
and Refund confirmed (`40006624:6783`).

### Open: library or file changes worth making

22. **A selected Radio in a container keeps its plain border in code.** The file draws the chosen one's
    border in the primary color (Report an issue, Choose a refund); the code marks only the dial.
23. **"Which items?" is drawn with `Questionnaire Item Checkbox`**, which in code lives inside a
    Questionnaire. The app uses `Checkbox` with `inContainer`, so its label is semibold and a picked
    row has no dark border.
24. **A set of choices has no error message of its own.** `components/Problem.tsx` copies the look of
    Field's, for Rate order and Report an issue.

### Kept in the app

25. **Yet Order credit is real.** The file says it is "ready to use on your next order", so checkout
    takes it off the total by itself, in a row the Checkout frame does not draw.
26. **A refund to the card can't pass what the card paid.** On an order credit mostly paid for, only
    credit is offered.
27. **A late order gets its delivery and service fees back**, and asks for no items. The file draws only
    the missing-item refund.
28. **An order can be refunded once, and only after it is delivered.** Until then, Help offers to track
    it. The receipt shows the refund and links to it.
29. **The photo goes nowhere.** It is checked for type and size, then forgotten, so it has to be added
    again after going back from Refund.
30. **Three of the four answers are written here**; the file writes only the first.

## Slice 5 — Yak (2026-12-22)

Yak (`40006545:1449`), the only frame there is: one question already answered. `#/yak?ask=…` opens
the chat with a question asked, so `#/yak?ask=High-protein, under $15, fast.` is the frame.

### Open: library or file changes worth making

31. **A sent bubble can't be seen on the canvas.** Its fill is `Surface/Background Subtle`, which is the
    canvas color, and the file draws this chat straight on the canvas. The text reads as loose. Kept as
    drawn; Chat's record says a log belongs on the primary surface.
32. **The file and the apps' rule disagree on two things.** The frame has the thought row closed and the
    person's photo beside their message; `apps/CLAUDE.md` wants the row open and no photo. The app
    follows the rule.
33. **Bowl & Barrel is 30 minutes away on Search and Category results, and 24 here.** The app uses 24,
    since "all under 25 min" needs it.

### Kept in the app

34. **The answers are worked out, not generated** (`yak/replies.ts`): protein, price, time, diet and dish
    words over 14 dishes, plus where an order is, reporting one and ordering it again. Anything else
    gets a line on what Yak can do. "14 stores" is the file's number; the data has six.
35. **When nothing fits, protein, time, dish and price give way in that order, and Yak says so.** A diet
    never does. For allergies and anything else it has no data on, it says to ask the store.
36. **The start screen, the second question, the "Next, I can" chips and the cart button are written
    here.** The file draws only the first question of its two.
37. **The chat lasts until a reload.** Adding a photo and voice input say they aren't built.

## Slice 6 — Search (2026-12-22)

Search (`40006545:1198`) and Search / No results (`40006607:3670`). `#/search?q=bowl` is the first
frame and `#/search?q=birria ramen` the second.

### Open: library or file changes worth making

38. **A search field's clear button is the browser's own**, a blue "x" in Chrome and none in Firefox.
    Input and Input Group with `type="search"` could draw it with the library's icon and color.
39. **Bowl & Barrel says 24 min here**, where this frame has 30. See 33.

### Kept in the app

40. **Results come as you type**, over every dish and store in the data (`data/search.ts`), from two
    letters on. When nothing has all the words, it shows what has some and says so.
41. **"See all" shows only when there are more than three dishes**, and opens the rest in place. The
    frame has it above exactly three.
42. **A press on Home's or Orders' field opens Search; focus alone does not**, so Tab can pass it.
    Store's search button leads here too, since the file has no search inside a store.
43. **Recent starts with the file's three.** One of them, "tacos", finds nothing, which is a way to the
    empty screen. A search is kept once somebody acts on it, five at most.
44. **Ask Yak carries the words along**, and Yak answers with the best liked dishes when it has
    nothing either.

## Slice 7 — Category results and Filter and sort (2026-12-22)

Category results (`40006548:2404`) and its sheet (`40006603:2838`).
`#/category/healthy?rating=4.5` is the first frame, and `&open=filters` the second.

### Open: file changes worth making

45. **The frames say 18 results; the app has three.** It counts the stores that exist.
46. **No pizza or burger store is drawn anywhere in the file.** Those two categories say so and offer
    Yak, instead of showing invented stores.
47. **"Over 4.5" includes a 4.5**, since the frame shows Bowl & Barrel under it. The sheet's "4.5+"
    says it better.

### Kept in the app

48. **One set of filters, on Home and in a category**, kept in the address. Home's now cover every
    store, so its Deals finds Fresh Fork Salads too.
49. **The sheet changes nothing until "Show"**, whose count follows along. Closing it any other way
    leaves the list as it was. A sort or a $0 fee has no chip, so the first button turns green.
50. **Price opens a sheet of its own**, which the file does not draw: any, mostly under $10, or
    mostly $10 to $15. Which one a store is in was decided here.
51. **"See all" on Fastest near you** opens All stores, quickest first. The map button says it is not
    built.

## Slice 8 — Addresses (2026-12-22)

Addresses (`40006548:2229`), Out of range (`40006608:4025`) and Home's Address sheet
(`40006603:3155`), at `#/addresses`, `#/addresses?find=900 Marigold Way, Fox Hollow` and
`#/home?open=address`.

### Open: library or file changes worth making

52. **Enter does not submit a form that holds only an Autocomplete.** It keeps a second, hidden input
    in the form, and a browser submits a form with two text fields only if it has a submit button.
    The app adds a hidden one. Autocomplete's record should say so, or the hidden input should go.
53. **The form for a new address is not drawn**, nor is what Edit does. The form here asks for the
    address, unit, label and drop-off, and Edit turns the list into rows that open it.
54. **These frames draw a chosen Radio card with a green border too.** See 22.

### Kept in the app

55. **There is no map behind the search.** It suggests five made-up places and takes any numbered
    street in Chicago. Anywhere else is out of range. "Use current location" fills in 912 W Fulton
    St and never asks the browser where you are.
56. **Home and Work choose that address, and Add label opens the chosen one's form.** The frames do
    not say what the row does.
57. **Home's sheet has no button to confirm with, so a choice counts at once** and the sheet stays
    open, or the first arrow key would close it.
58. **An order keeps the address it was sent to.** Changing yours later leaves its receipt alone.
59. **Account lists every saved address**, where its frame has two of the three.
60. **Stores, distances and times do not change with the address.**

## Slice 9 — Pickup (2026-12-22)

Pickup (`40006548:2587`), at `#/pickup`. `?store=` puts another store on the map.

### Open: file changes worth making

61. **Nothing after the cart is drawn for pickup.** The switch on Store and Cart is, so it works and
    is remembered: no delivery fee, and "Ready in" for the delivery time. Checkout then says pickup
    has not been designed and offers delivery. It needs a checkout without an address, a courier or
    a tip, and a tracking screen that ends at the counter.
62. **Cuisine's choices are not drawn.** They open in a sheet that works as Price does (50).
63. **Open now has nothing to hide.** Every store in the data is open, so turning it off changes
    nothing. The file's Store / Closed is not built.

### Kept in the app

64. **Six stores, for the frame's six pins.** It lists three of them; the others' walking and waiting
    times, and which pin is whose, were decided here. Green Basket Market is not one, so its Pickup
    segment is off.
65. **The pins are buttons.** The store on the map leads the list, as the frame's does. The arrow
    button goes back to the nearest one, and does not ask the browser where you are.
66. **Out of range links to Pickup** with a "See pickup" button its frame does not have, since its
    words offer it.
67. **At 360px "min walk" can wrap** on to a second line in a row. The frame is 402 wide.

## Slice 10 — Notifications (2026-12-22)

Notifications (`40006548:2090`), at `#/notifications`. `?show=` is `orders` or `offers`.

### Open: file changes worth making

68. **The offer is not on its store.** The file's row says 20% off at Wrap & Roll, and no frame of
    that store shows an offer, so pressing it opens a store without one. Give the store the offer,
    or point the row at Protein Plates, which has it.
69. **The $4.25 refund matches no order.** Nothing in the file's past orders costs that, so its row
    is the one that opens nothing.

### Kept in the app

70. **Your own orders write their rows.** The file's two unread ones appear when an order is placed
    and picked up, then a third when it is delivered. A refund adds one too. "Almost there" adds
    none, as none is drawn. The clock times are the real half hour, not the demo's quicker one.
71. **Green means unread**, along with the bold title and the dot, since the file's two green icons
    are its two unread rows. Opening a row reads it.
72. **"Mark all read" turns off with nothing unread**, and focus moves to the first row. Home's bell
    has the cart's dot while something is unread; the frame draws the bell without one.
73. **"Back in stock" is under Offers**, so that every row is in one of the two.
74. **Account's two switches do not filter this list.** They are for push and text.

## Slice 11 — Grocery store (2026-12-22)

Grocery store (`40006546:1652`), at `#/store/green-basket`. `?aisle=`, `?q=` and `?all=` are its view.

### Open: file changes worth making

75. **Only Produce is stocked.** The file draws four things in it and nothing in the other four
    aisles. The past grocery order fills in some: oat milk in Dairy and eggs, sourdough in Bakery,
    mango in Frozen. Pantry is empty and says so. Each aisle needs a few products.
76. **Oat Milk and Sourdough have no photo**, so they show the store's vegetables.
77. **Substitutions stop at the switch.** It is remembered, and nothing is ever out of stock. The
    file's Order tracking / Substitution sheet (`40006610:4193`) is what it leads to, not built.

### Kept in the app

78. **"See all" opens in place** and becomes "See fewer", one section at a time. The file draws no
    screen for it to go to.
79. **"Buy it again" is what you bought here**: the file's four first, then the rest, and anything
    ordered since.
80. **The search field searches this store**, by product or aisle, in place of the aisles. The
    round button still searches every store.
81. **Groceries have no page.** The Item screen is a dish's, with a base and a portion, so only the
    pill on the photo takes a press.
82. **Cart hides "Include utensils and napkins"** for a grocery order.

## Slice 12 — Yet Pass (2026-12-22)

Plans (`40006617:5265`), Savings (`40006617:5678`), the cancel dialog (`40006617:6503`) and the
member's Account (`40006617:6603`). The membership is real: joining takes the fees off the next
order, and Savings adds up the orders placed since. `#/account?member` makes you the file's member,
with its $86.40.

### Open: library or file changes worth making

83. **A chart cannot say its values are money.** `ChartTooltip` takes a `formatValue`, and
    `VerticalBar` and `Donut` do not pass one through, so the tooltip and the hidden table read
    "18.2". Their labels say dollars meanwhile.
84. **The file's numbers are not this app's.** Plans says "$11.20 on your last 5 orders"; there are
    three past orders, so the card works its own out. "Since June" is five months back from today.
85. **"Lower service fees" has no rate.** Half (2.95%) is this app's, on the orders over $12 that get
    $0 delivery. The bill has no line for what the membership took off; the file draws none.
86. **Nothing draws the days between.** A free trial, a canceled membership still running, and a
    member with no orders yet are this app's: "Free until", "Ends … won’t renew", and "Nothing saved
    yet". Changing the plan or how it is paid for has no design, and the row says so.
87. **Member-only deals have no design** past the benefit's line, so a new member's stay at 0.

### Kept in the app

88. **The gear opens a menu with "Cancel membership".** The file draws the gear and the dialog and
    not what is between them. Once canceled, it offers "Keep Yet Pass".
89. **The four numbers are a `Metric` in a `Card`.** `MetricCard` has the canvas's color and
    disappears on it, as its own rules say; the file draws it there. The label wraps on a narrow
    phone instead of being cut.
90. **The key under the charts is the app's** (`components/PassParts.tsx`). `Donut` puts its legend
    above, and `ChartLegend` alone draws line markers; the file has color swatches, below.
91. **The bars have an axis**, which the file leaves off.
92. **Store cards still show the store's own delivery fee** to a member, since a small order pays it.
    The fees sheet says what the membership changes.

## Slice 13 — Group order (2026-12-23)

Start (`40006614:4422`) and Invite (`40006614:4675`) sheets, Store in a group order (`40006614:4937`),
its cart (`40006614:5162`) and Split the bill (`40006614:5348`).

### Open: file changes worth making

93. **The file's bill charges delivery on $44.75.** Its own cart says delivery is free from $35, so
    its $59.67 should be $58.69. The way it splits is right and is what the app does: your own items,
    an equal share of the rest, and the odd cents to the host.
94. **Nothing leads to Split the bill.** The file draws it over Checkout with no way in. Checkout has
    a row for it, and Place order opens it until payments have been asked for. A total that changes
    after that is asked for again.
95. **Nothing ends a group order, or shows one ending.** Invite has "End group order", which keeps
    your own items. Past its closing time it says "closed", and an hour later it is gone.
96. **A placed group order has no design.** The bill on tracking and the receipt has one row more, with
    what each person paid.

### Kept in the app

97. **Priya and Devon come by themselves.** Nobody is on the other end of the link: Priya is done after
    12 seconds and Devon after 45, as a demo order is delivered in under a minute.
98. **One sheet, from Start to Invite.** Two drawers, one opening as the other closed, left the first
    in the page when the second was closed quickly.
99. **Copy answers on the button.** A toast would cover "Share link" under it. Sharing copies too,
    since there is nothing to share to.
100.  **Only Protein Plates has group orders**, being the store with a full menu. An item from another
      store asks before it ends the group.
101.  **Your credit comes off your own part** of the bill, never the others'.

## Slice 14 — Onboarding (2026-12-23)

Welcome (`40006626:6533`), Phone number (`40006626:6642`), Verify code (`40006626:6755`), Location
(`40006626:6866`), Preferences (`40006626:6997`) and Notifications (`40006626:7189`). Sign out leads
to Welcome, and with it nothing in the app is "designed, but not built": `NotBuilt` is `NotFound`.

### Fixed in the library

102. **An invalid `OTPInput` standing alone is not red once it is filled.** _Fixed in #526._
     `data-filled:border-*` came after `aria-invalid:border-*` in the stylesheet and won, so a wrong
     code was only ever gray. The filled border now steps aside on an invalid slot, and Verify code
     passes `invalid` with no class of its own.

### Open: library or file changes worth making

103. **"You can change it in Account" had nowhere to go.** Account draws no dietary preferences. It has
     a row for them, in the look of its others, and a sheet with the same five.
104. **The hero is a small photo.** The file's own fill is 316 × 476, stretched to 402 wide.
105. **Nothing draws a wrong number, a wrong code, or Resend code once the wait is over.** The words are
     this app's.
106. **Preferences uses `Checkbox` in its container**, white with a quiet border. The file borrows
     Questionnaire's row, which only exists inside a Questionnaire.

### Kept in the app

107. **The text arrives as a message in the app**, with "Fill in", and says no real one is sent. Any
     other code is wrong. "I already have an account" takes the same two steps and goes Home.
108. **Signing out clears nothing.** It is a demo, and every address still opens. The app also still
     starts on Home, not here.
109. **Neither permission is asked for.** Use my location is the demo's W Fulton St, as on Addresses, and
     the notifications answer is Account's Order updates switch.
110. **Nothing is ticked to begin with.** The file's Vegetarian and Gluten-free are its example.
111. **Yak keeps to the preferences.** It can check vegetarian, vegan's half of it and dairy-free; for
     gluten-free and halal it says to ask the store.
112. **A saved address typed again is used**, where Addresses would call it a mistake.

## Slice 15 — The states left (2026-12-23)

Home / Loading (`40006610:4467`), Store / Closed (`40006608:3542`), Item / Sold out (`40006608:3706`),
Checkout / Schedule ahead sheet (`40006603:3392`), Checkout / Payment declined (`40006608:4178`), and
Order tracking's Running late (`40006608:4387`), Substitution sheet (`40006610:4193`) and Lock screen
Live Activity (`40006625:6808`). With these, every frame of the page is built.

| State            | Link                                              | And in the app                         |
| ---------------- | ------------------------------------------------- | -------------------------------------- |
| Loading          | `#/home?loading`                                  | For a moment as it starts              |
| Closed           | `#/store/protein-plates?closed`                   |                                        |
| Sold out         | `#/item/grilled-chicken-plate?soldout`            |                                        |
| Schedule ahead   | `#/checkout?sheet=schedule`, with a cart          | Checkout › Schedule ahead              |
| Payment declined | `#/checkout?declined=visa`, with a cart           | Pay with the Visa                      |
| Running late     | `#/orders/running-late`                           |                                        |
| Substitution     | `#/orders/substitution?sheet=substitution`        | Order Rainbow Chard and something else |
| Lock screen      | `#/orders/on-the-way/lock-screen`, or any order's |                                        |

### Open: library or file changes worth making

113. **The Substitution sheet lies over another store's order.** The page behind it is Green Basket's,
     and its bill is Protein Plates'. The app shows a basket with the chard in it.
114. **Nothing draws an order that is only scheduled**, or the way back to a time already picked. It is
     "Order scheduled" with one stop done and no courier, and "Change time" in place of the minutes.
115. **Nothing draws a substitution left unanswered.** A Banner on the order says Marcus is waiting, with
     Review, and Notifications has it too.

### Kept in the app

116. **The Visa is always declined**, so there is a way to see it. Nothing is picked afterwards, as drawn,
     and Place order asks for a way to pay.
117. **Closed and sold out last until a reload.** They come only from their links, since a store that
     closed by the clock would shut the demo half of every day. Closed reaches Cart and Checkout,
     where only a scheduled time is left; sold out takes the plus off the menu.
118. **Times are half hours from 10:30 AM to 10 PM**, for both stores. The first is at least 30 minutes
     off, which is how the file gets from 7:13 to 8:00.
119. **A scheduled order waits for real.** It starts 20 minutes before its time and then goes through its
     stages at the demo's pace.
120. **A question stops the order** until it is answered. Only the price of the item moves, as the
     sheet says; tax, tip and fees stay.
121. **The skeleton is for show**: the stores are in the page already. It shows for 0.8 seconds, once.
