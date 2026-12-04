GameLink static website

SETUP
1. Open script.js and set WHATSAPP to your number (country code first, digits only, e.g. 919876543210).
2. Create TWO sheets (two tabs in one Google Sheet is fine). Row 1 must have these exact headings:

   Sheet 1 "Players" (all normal players, shown on Browse):
   id, name, role, rank, tier, price_duo, price_squad, rating, reviews, matches, gender, server, langs, status, tags, voice
   (optional extra columns: win, years, verified, from, modes, skills, quote, bio)

   Sheet 2 "Girls" (Casual Girl Gamer players only):
   id, name, server, langs, status, price_match, price_hour, rating, reviews, matches, tags, bio, voice

   PLAYER ID: the id column is the unique GameLink player ID shown on cards, profiles and in booking messages.
   Use a pattern like GL1001, GL1002 (normal players) and CG1001, CG1002 (Casual Girl Gamer). Every id must be unique, no spaces.
   It is NOT the game UID. Never put the game UID in a published sheet.
   LANGUAGES: write language names separated by commas (e.g. Hindi, English, Odia). The Language filter matches these names.

   Rules: status = Online, Offline or Busy. role = Zone Pusher, IGL, Rusher or Support.
   server = India, Nepal, Bangladesh or Other. tags are separated by |.
   Everyone in the Girls sheet is treated as Casual Girl Gamer automatically.
3. For EACH sheet/tab: File > Share > Publish to web > choose that tab > format CSV > Publish.
   Paste the Players link into SHEET_CSV_URL and the Girls link into GIRLS_CSV_URL in script.js.
4. Test by opening your hosted site. (Sheets load only when hosted, e.g. on Netlify, not from a local file.)
5. Upload: drag the whole folder to app.netlify.com/drop (re-upload after any change to site files or voice clips).

If a link is set but cannot be loaded, the site shows a "could not load" message instead of sample players.
Leave a link empty to see the built-in sample players.

VOICE CLIPS
- Save each clip as mp3 (10-15 seconds, under 300 KB) in the voices folder, e.g. CG1001.mp3.
- Write the file name in the voice column of that player's row. Re-upload the folder to Netlify.
- The Hear voice button appears on the card and on the profile. Only use clips the player agreed to make public.

PRIVACY
- Never put UIDs, phone numbers, addresses or ID documents in a published sheet. Anyone with the link can read it.
- Applications arrive on your WhatsApp from join.html. The UID is only in that message.
- Casual Girl Gamer is for female gamers only. Before you add anyone, check privately (for example with a short voice note) and confirm she is 18 or older.

JOIN FORM: instead of a free-text About box, each player picks exactly 3 style options. They arrive in the WhatsApp message;
copy them into the tags column of her sheet row, separated by | (e.g. Friendly|Talkative|Funny).

HOME PAGE COUNTS: the Popular Services cards count players per role from your Players sheet (role must be exactly Zone Pusher, IGL, Rusher or Support).
JOIN FORM UID: numbers only, up to 11 digits. FAQ: edit the answers in index.html (search for id="faq").

DESIGN: neon theme, see DESIGN.md for colors, fonts and rules.
PHOTOS: optional "photo" column in either sheet; put image files in the photos folder (see photos/README.txt).
