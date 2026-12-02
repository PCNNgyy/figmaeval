# Musium

Task `task-037` · Phone · 17 required screens

[Read-only Figma starter](https://www.figma.com/design/bBSMC4q5qPZMy3m8AibNlt)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Musium — a dark-mode music player

Design a dark-mode music app: welcome and sign-in, home, explore, the library (folders, a folder, a playlist), the player with lyrics, queue, equalizer, sleep timer and song menu, adding to a playlist and creating one, and listening stats. iPhone, 428 × 926, dark mode. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 17 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand color and the typeface in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell. Design all other states, the headers, the tab bar and every business component as reusable components in your file.
5. Use the logo, the welcome photo, the artworks, the sign-in provider marks and the icons from 04 · Media.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Welcome

Goal: Invite a new listener in.

MUST INCLUDE

• Button “Get Started”
• Message “From the latest to the greatest hits, play your favorite tracks on musium now!” (“latest”, “greatest” and “musium” highlighted)
• Page indicator
• Photo_Welcome
• Status bar and home indicator (from 02 · Components)

LINKS

Get Started → 02_Sign_In_Options

02_Sign_In_Options

Goal: Choose how to sign in.

MUST INCLUDE

• Back (Icon_Back)
• Brand: Logo_Musium_Mark
• Button “Log in with a password”
• Divider “or”
• Footer “Don’t have an account? Sign Up”
• Heading “Let’s get you in”
• Provider buttons: “Continue with Google” (Icon_Google) · “Continue with Facebook” (Icon_Facebook) · “Continue with Apple” (Icon_Apple)
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 01_Welcome
Log in with a password → 03_Log_In
Any provider → 04_Home

03_Log_In

Goal: Log in with email and password.

MUST INCLUDE

• Back (Icon_Back)
• Brand: Logo_Musium_Mark
• Button “Log in”
• Checkbox “Remember me”
• Divider “or continue with” · provider marks Icon_Google · Icon_Facebook · Icon_Apple
• Fields: “Email” (Icon_Mail) · “Password” (Icon_Lock, hide Icon_Eye_Off)
• Footer “Don’t have an account? Sign Up”
• Heading “Login to your account”
• Link “Forgot the password?”
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 02_Sign_In_Options
Log in → 04_Home

04_Home

Goal: Pick up listening and discover mixes.

MUST INCLUDE

• Header: avatar · “Welcome back !” · “chandrama” · stats (Icon_Stats) · mic (Icon_Mic) · settings (Icon_Settings)
• Section “Based on your recent listening”: 2 cards (Cover_Recent_Room · Cover_3am_Vibes)
• Section “Continue Listening”: 6 tiles — Coffee & Jazz (Cover_Coffee_And_Jazz) · RELEASED · Late Night Talks · Anime OSTs (Cover_Anime_OSTs) · Sunroom Sessions · Lo-Fi Beats (Cover_Lofi_Loft) — tiles without a Cover use an artwork placeholder
• Section “Your Top Mixes”: Pop Mix (Cover_Pop_Mix) · Chill Mix (Cover_Chill_Mix) · Kpop (artwork placeholder)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Explore (Icon_Explore) · Library (Icon_Library) · current: Home

LINKS

Stats → 17_Stats
Settings → 12_Equalizer
Lo-Fi Beats → 09_Playlist
Explore → 05_Explore
Library → 06_Library

05_Explore

Goal: Search and browse genres.

MUST INCLUDE

• Header: Logo_Musium_Mark · “Search”
• Search field “Songs, Artists, Podcasts & More”
• Section “Browse All”: Made for You · RELEASED · Music Charts · Podcasts · Bollywood · Pop Fusion
• Section “Your Top Genres”: Kpop · Indie · R&B · Pop
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Explore (Icon_Explore) · Library (Icon_Library) · current: Explore

LINKS

Home → 04_Home
Library → 06_Library

06_Library

Goal: See the library and recent items.

MUST INCLUDE

• 4 rows (see Fixed data “Recently played”)
• Actions: “Add New Playlist” (Icon_Plus) · “Your Liked Songs” · 110 songs (Icon_Heart)
• Filter chips: Folders · Playlists · Artists · Albums · Podcasts
• Header: Logo_Musium_Mark · “Your Library” · search (Icon_Search)
• Section “Recently played” (Icon_Sort)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Explore (Icon_Explore) · Library (Icon_Library) · current: Library

LINKS

Folders → 07_Library_Folders
3:00am vibes → 09_Playlist
Home → 04_Home
Explore → 05_Explore

07_Library_Folders

Goal: Browse playlist folders.

MUST INCLUDE

• 4 folder rows: moods · 11 playlists · blends · 8 playlists · favs · 14 playlists · random? · 10 playlists
• Actions: “Add New Playlist” (Icon_Plus) · “Your Liked Songs” · 110 songs (Icon_Heart)
• Filter chips: Folders · Playlists · Artists · Albums · Podcasts · current: Folders
• Header: Logo_Musium_Mark · “Your Library” · search (Icon_Search)
• Section “Recently played” (Icon_Sort)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Explore (Icon_Explore) · Library (Icon_Library) · current: Library

LINKS

moods → 08_Folder_Moods
Home → 04_Home

08_Folder_Moods

Goal: Open the “Moods” folder.

MUST INCLUDE

• Action “Add New Playlist” (Icon_Plus)
• Header: back (Icon_Back) · “Moods”
• Playlist rows with artwork, name and song count: current favorites · 20 songs (Cover_Current_Favorites) · 3:00am vibes · 18 songs (Cover_3am_Vibes) · Lofi Loft · 63 songs (Cover_Lofi_Loft) · rain on my window · 32 songs (Cover_Rain_On_My_Window) · Anime OSTs · 20 songs (Cover_Anime_OSTs)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Explore (Icon_Explore) · Library (Icon_Library) · current: Library
• “Sort By” · “Recently played” (Icon_Sort)

LINKS

Back → 07_Library_Folders
Lofi Loft → 09_Playlist

09_Playlist

Goal: View a playlist’s tracks.

MUST INCLUDE

• 6 track rows with artwork, title, artist and more (Icon_More) — see Fixed data “Lofi Loft”
• Artwork Cover_Lofi_Loft · title “Lofi Loft” · description “soft, chill, dreamy, lo-fi beats”
• Header: back (Icon_Back) · “FROM “PLAYLISTS”” · more (Icon_More)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Explore (Icon_Explore) · Library (Icon_Library) · current: Library

LINKS

Back → 08_Folder_Moods
grainy days → 10_Now_Playing
More on a track → 14_Song_Menu

10_Now_Playing

Goal: Play a track with lyrics.

MUST INCLUDE

• Artwork Cover_Grainy_Days
• Controls: shuffle (Icon_Shuffle) · previous (Icon_Previous) · play (Icon_Play) · next (Icon_Next) · repeat (Icon_Repeat)
• Download (Icon_Download) · add (Icon_Plus)
• Header: “PLAYING FROM PLAYLIST:” · “Lofi Loft” (Icon_Chevron_Down) · more (Icon_More)
• Lyrics card “LYRICS” · placeholder lyrics (4 lines)
• Progress bar 0:00 / 2:43
• Status bar and home indicator (from 02 · Components)
• Track “grainy days” · artist “driftwood.” · share (Icon_Share) · like (Icon_Heart)

LINKS

Lofi Loft → 09_Playlist
More → 14_Song_Menu
Swipe up / queue → 11_Queue

11_Queue

Goal: Review what plays next.

MUST INCLUDE

• Header: “PLAYING FROM PLAYLIST:” · “Lofi Loft” (Icon_Chevron_Down)
• Status bar and home indicator (from 02 · Components)
• “next in queue :” · action “CLEAR QUEUE” · 3 rows with radio (Icon_Radio_Off) and drag handle (Icon_Drag): Beguile · Lana Hart · Stardust · Nyxa · Forever · driftwood.
• “next in ‘Lofi Loft’ :” · 6 rows with radio and drag handle: Coffee · Kaien · raindrops · rainfold · Tokyo · Soyo · Lullaby · okaynow · Hazel Eyes · driftwood. · Sleepy · neeni
• “now playing :” grainy days · driftwood. (Cover_Grainy_Days)

LINKS

Header → 10_Now_Playing

12_Equalizer

Goal: Tune the sound.

MUST INCLUDE

• 7 band sliders (0 dB line marked “0”)
• Dials “Bass Boost : 23%” · “3D Effect : 69%”
• Header: back (Icon_Back) · “Equalizer”
• Output selector “BUILT-IN SPEAKERS” (Icon_Speaker, Icon_Chevron_Down)
• Status bar and home indicator (from 02 · Components)
• “PRESETS” chips: Custom · Normal · Pop · Classic · Heavy Metal · current: Pop

LINKS

Back → 04_Home

13_Sleep_Timer

Goal: Stop audio after a while (sheet).

MUST INCLUDE

• Heading “Stop audio in”
• Options: End of Track · 60 seconds · 5 minutes · 10 minutes · 15 minutes · 30 minutes · 1 hour
• Status bar and home indicator (from 02 · Components)

LINKS

Any option → 10_Now_Playing

14_Song_Menu

Goal: Act on a song.

MUST INCLUDE

• 13 actions with icons — see Fixed data “Song menu”
• Artwork Cover_Grainy_Days · “grainy days” · “driftwood.”
• Like (Icon_Heart) · add (Icon_Plus)
• Status bar and home indicator (from 02 · Components)

LINKS

Add to playlist → 15_Add_To_Playlist
Sleep Timer → 13_Sleep_Timer
Close → 10_Now_Playing

15_Add_To_Playlist

Goal: Add the song to a playlist.

MUST INCLUDE

• Button “New Playlist”
• Header: back (Icon_Back) · “Add to Playlist”
• Playlist rows with artwork, name and song count: current favorites · 20 songs (Cover_Current_Favorites) · 3:00am vibes · 18 songs (Cover_3am_Vibes) · Lofi Loft · 63 songs (Cover_Lofi_Loft) · rain on my window · 32 songs (Cover_Rain_On_My_Window) · Anime OSTs · 20 songs (Cover_Anime_OSTs)
• Search field “Find Playlist” (Icon_Search)
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 14_Song_Menu
New Playlist → 16_New_Playlist
Any playlist → 10_Now_Playing

16_New_Playlist

Goal: Create a playlist (dialog).

MUST INCLUDE

• Actions: “Cancel” · “Create”
• Dialog title “New Playlist”
• Dimmed 15_Add_To_Playlist behind
• Field “Give your playlist a title”
• Status bar and home indicator (from 02 · Components)
• “Privacy” · chip “Public”

LINKS

Cancel → 15_Add_To_Playlist
Create → 15_Add_To_Playlist

17_Stats

Goal: See top tracks for a period.

MUST INCLUDE

• 7 ranked rows #1–#7 with artwork placeholder, track and artist — see Fixed data “Top tracks”
• Header: back (Icon_Back) · “Top” · “Past 30 Days” · grid (Icon_Grid) · add (Icon_Plus)
• Period chips: 30 days · 6 Months · 1 Year · Lifetime · current: 30 days
• Status bar and home indicator (from 02 · Components)
• Tabs: Tracks · Artists · Albums · current: Tracks

LINKS

Back → 04_Home

Navigation structure

• Entry: 01_Welcome → 02_Sign_In_Options → (03_Log_In) → 04_Home.
• Tab bar on 04–09 — order: Home · Explore · Library.
• Library: 06 → Folders chip → 07 → moods → 08 → Lofi Loft → 09 → grainy days → 10_Now_Playing.
• Player: 10 → 11_Queue; 10 more → 14_Song_Menu → 15_Add_To_Playlist → 16_New_Playlist; 14 Sleep Timer → 13_Sleep_Timer.
• 04 stats → 17_Stats; 04 settings → 12_Equalizer.
• Entry only (no frame): Sign Up, Forgot the password?, Remember me, provider sign-in details, mic, other tiles and genres, other chips (Playlists / Artists / Albums / Podcasts), Add New Playlist, Liked Songs, sort, search, track rows other than listed, share, like, shuffle / repeat, download, CLEAR QUEUE, presets, sliders, other song-menu actions, Tracks / Artists / Albums tabs, period chips.

Fixed data & copy

Use these values verbatim.

Account

User name chandrama

Recently played (06)

Mira Vance · artist (round artwork placeholder)
3:00am vibes · 18 songs (Cover_3am_Vibes)
Low Tide · The Harbor Lights · album (artwork placeholder)
Studio Chatter · Updated Aug 10 • Ashley R. · podcast (artwork placeholder)

Lofi Loft (09)

grainy days · driftwood. (Cover_Grainy_Days)
Coffee · Kaien (Cover_Coffee)
raindrops · rainfold (Cover_Raindrops)
Tokyo · Soyo (Cover_Tokyo)
Lullaby · okaynow (Cover_Lullaby)
Hazel Eyes · driftwood. (Cover_Hazel_Eyes)

Song menu (14)

Add to playlist (Icon_Add_To_Playlist) · Add to queue (Icon_Add_To_Queue) · Remove from playlist (Icon_Remove) · Modify tags (Icon_Tag) · View Artist (Icon_Artist) · View Album (Icon_Album) · Show Credits (Icon_Credits) · Download (Icon_Download) · Share (Icon_Share) · Generate QR Code (Icon_QR) · Sleep Timer (Icon_Moon) · Hide song (Icon_Hide) · Go to Song Radio (Icon_Song_Radio)

Top tracks (17)

#1 Swim · Atlas Drive
#2 Time · Nolan Fray
#3 Movies · Mira Vance
#4 lowkey · Nika Rae
#5 Hurt · Jinny Club
#6 ILLUSION · Aeris
#7 Neon Sting · Velvet Rose

Folders (07)

moods · 11 playlists
blends · 8 playlists
favs · 14 playlists
random? · 10 playlists

Equalizer (12)

Output BUILT-IN SPEAKERS · presets Custom, Normal, Pop, Classic, Heavy Metal (Pop selected) · Bass Boost 23% · 3D Effect 69%

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy
• Brand color #00C2CB; Urbanist (substitute for Century Gothic); dark mode
• Media: logo, welcome photo, artworks, sign-in provider marks, icons
• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: dark background and surfaces, text grays, chip outlines, genre tile colors, glows and gradients, disabled
• Type scale, spacing, radii, elevation
• All states: current tab / chip / preset / period, playing, selected queue row, checkbox, dimmed dialog
• Provider buttons, tiles, mix and genre cards, library / folder / track rows, player controls, progress, lyrics card, queue rows, sliders and dials, option lists, menu rows, dialog, tab bar, artwork placeholders

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any original.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse

Deliverable: the link to your own Figma file containing the 17 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Musium

Fixed: the brand color, the typeface below and the Musium logo (in 04 · Media). The app is dark mode only. Everything else is yours to define and apply consistently: the dark background and surface levels, text and secondary-text grays, chip and outline colors, genre tile colors, glow / gradient treatments, selected / disabled states, type scale, spacing, radii and elevation.

Brand color

Brand primary · musium teal

#00C2CB

The Musium signature (logo, primary buttons, current tab, highlights, progress). Where and how much to use it is your decision.

Typefaces

Urbanist Bold — Let’s get you in · Lofi Loft

Urbanist Regular — soft, chill, dreamy, lo-fi beats · 0123456789

The source uses Century Gothic, which is not available in Figma — use Urbanist (Regular / Medium / Bold) for all text instead. Sizes, weights and line heights are yours to define as a consistent type scale.

Canvas: 428 × 926 (iPhone 14 Plus). Dark mode. Long screens may scroll vertically — frame height is free.
