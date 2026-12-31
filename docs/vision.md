# Product vision

Know what you own and where it is. Point your phone at the things in your home and give each a place, so you can find them again.

## Who it is for

Anyone who keeps things at home: everyday household items, appliances, furniture, tools, clothes, hobbies and things put away for months. They are not inventory managers. They want to know whether they already have something, what is in a room or box, and where to look when they need it.

## The problem

- **We forget what we own.** Things disappear into cupboards and storage boxes.
- **Finding something takes work.** We remember owning it, but not where we put it or whether it is still there.
- **Keeping a list is work too.** Nobody wants to type the names and details of hundreds of things into a spreadsheet.

## What changes

The app gives you a visual memory of your home. It should be useful from the first few objects, not only after a whole house has been catalogued.

1. Open the app and take a picture of an item, or try the experimental live scan.
2. AI identifies what it can see, suggests a name and recognisable icon, and offers useful details when there is evidence.
3. Confirm or correct it, then put it in a room or a more precise place, like Kitchen → Second drawer. Dragging should feel as natural as putting the real thing away; tapping works too.
4. Browse the home to understand what is there, or search in ordinary words to find something and its last confirmed place.
5. When things move or leave the home, make updating them quick.

Single-item photo capture is the dependable starting point. Multi-item recognition and continuous camera scanning are experiments: the person points at items, without repeatedly pressing a shutter, while the app shows discoveries. Test whether they actually make cataloguing easier before selecting the primary capture experience.

## How it should feel

Like play, never like a spreadsheet or a form. Friendly, simple and polished. The illustrated home and objects should make putting things away enjoyable, without making finding them slower.

## What it will never be

- Never an inventory system that makes people fill in fields just to add an object.
- Never a catalogue that needs a complete home before it is useful.
- Never a guess presented as a fact: the model cannot reliably infer exact weight, measurements, brand, condition or current location merely from a photograph.
- Never claim an object is still there if its location has not been verified. Show what the person last recorded.
- Never retain continuous home video by default or share someone's possessions without their knowledge.
- Never an app where rewards, decoration or administration get in the way of finding things.

## Why this approach, why now

Vision models can describe objects from photos. Live camera experiences can sample selected frames and show suggestions without storing a video. The technical ingredients exist, but accuracy, speed and the economics of this specific workflow still need to be tested. The name Nook is a working title; market demand and naming clearance are unproven.

## Hard parts

1. Making the hundredth item as easy to add as the first.
2. Distinguishing similar items, counting separate instances and avoiding repeat detection.
3. Maintaining trustworthy last-known locations when possessions move.
4. Recognising poorly lit, hidden or partly visible objects without making things up.
5. Making a private home catalogue safe and keeping recognition costs manageable.
6. Scaling to many rooms, containers and objects without making navigation cluttered.

## Still to prove

- Can a first-time user add and find an item without coaching?
- Do people return to catalogue more things after the first session?
- Is single-photo capture or live scanning the better everyday experience? Compare real latency, recognition correctness, duplicate rate, correction time and cost per accepted item.
- Is an icon enough, or does a saved small photo help people recognise their own specific item? Photo retention remains an open decision.
- How often will people update an item's location?

First prototype: single user. If it proves useful, support a shared household with individual access and a common catalogue. No monetisation, account sharing, public release or extra product direction has been approved.
