# DX Atlas Mobile User's Guide

<img class="page-icon" src="dxatlas_mobile_icon.png" alt="DX Atlas Mobile Icon"/>

## Overview

DX Atlas Mobile is a world atlas for Radio Amateurs on Android: a shaded-relief map of the world
with the Amateur Radio layers, and ionospheric and propagation maps computed on the phone. It is
made for a quick look on the go - where a station is, which zone or entity it is in, the bearing
and distance to it, and whether a band is open there.

![The map](map.png)

### Get the App

DX Atlas Mobile is available on Google Play, for Android 8.0 and later.

<a href="https://play.google.com/store/apps/details?id=com.ve3nea.dxatlas_mobile"><img src="google_play_badge.png" alt="Get it on Google Play" width="200"/></a>

### Features

- three map projections: rectangular, azimuthal and globe, with shaded relief, ocean depth, lakes,
  rivers, glaciers and urban areas;
- countries, provinces and states, cities, seas, mountains and time zones;
- DXCC entities and their call areas and provinces, WAE entities, CQ zones, ITU zones in the ARRL
  and the RSGB versions, IOTA groups, ARRL sections, VUCC and FFMA grid squares and WAP Antarctic
  bases;
- the gray line and the sun;
- Great Circle paths from your home location;
- details of any point on the map: its location, elevation, grid square, bearing and distance
  from home, sunrise and sunset, and the entities, zones and other items there;
- the lists of every layer, with search by name or prefix;
- ionospheric maps computed with the IRI-2026 model, the auroral oval from the NOAA Space Weather
  Prediction Center, and HF propagation maps computed with the DVOACAP engine for your station.

### Free and Premium

The app is free, with a banner ad below the map. One purchase, **Get Premium** in the menu,
removes the banner and adds:

- a fixed time in the [Time sheet](#time): the gray line and the ionospheric and propagation
  maps for any month of the current year and any hour of the day;
- editing of the map colours in [Settings](#colors).

See [Premium and Ads](#premium-and-ads). What the app does with your data is in the
[Privacy Policy](privacy.md).

### More Functions

Those who need even more functions - award tracking, pins, custom layers, propagation charts and
more - should look at [DX Atlas Pro](https://ve3nea.github.io/DxAtlasPro/), the desktop version
of the atlas for Windows and Linux.

### Requirements

- Android 8.0 or later;
- a 64-bit ARM processor and OpenGL ES 3.0, which nearly every phone and tablet made since 2017
  has;
- an internet connection for the ads and the real-time space-weather data; the map, the lists and
  the ionospheric and propagation maps work offline.

*The real-time data - the auroral oval, the Ap index and the sunspot numbers - are available only
as long as the NOAA Space Weather Prediction Center, the GFZ Helmholtz Centre for Geosciences and
irimodel.org provide them on the web.*

## The Map

The map fills the screen. Over it are the menu button in the top left corner, a column of round
buttons on the right edge, and, while an ionospheric or propagation map is shown, its legend in
the bottom left corner. In the free version, the banner ad sits below the map.

### The Menu

The menu button (☰) opens the menu:

![The menu](drawer.png)

- **Projection** - Rectangular, Azimuthal or Globe;
- **Map Layers** - the layers, lines and labels on the map; see [Map Layers](#map-layers);
- **Ionosphere** - the ionospheric and propagation maps; see [Ionosphere and Propagation](#ionosphere-and-propagation);
- **Lists** - the lists of the map's items; see [Lists and Search](#lists-and-search);
- **Settings** - see [Settings](#settings);
- **Get Premium** - the purchase; see [Premium and Ads](#premium-and-ads);
- **User's Guide** - this guide, in the browser;
- **Privacy Options** - shown only where the law requires it, for example in the European Union;
  see [Ads and Your Privacy](#ads-and-your-privacy).

### The Buttons

- **Search** (🔍) opens the [Lists](#lists-and-search) screen on the DXCC entities with the
  keyboard up, ready to type a callsign prefix or a name.
- **Home** (⌂) zooms the map out fully and centres it on your
  [home location](#home-location); the rectangular map is centred on 0°, 0° instead.
- **Great Circle** (⤢) turns Great Circle mode on and off. See [Great Circle](#great-circle) below.
- **Time** (🕒) opens the [Time sheet](#time). It is shown only while the gray line, an
  ionospheric map or the propagation map is on the map.

### Gestures

| Gesture | Rectangular | Azimuthal | Globe |
|---|---|---|---|
| Drag | pans the map | moves the map on the screen | rotates the globe |
| Pinch | zooms about the pinch point | zooms about the centre | zooms about the centre |
| Double tap | zooms in one step | zooms in one step | zooms in one step |
| Tap | shows the details | shows the details | shows the details |
| Long tap | opens the menu of the point | opens the menu of the point | opens the menu of the point |

A drag on the azimuthal map moves the whole map on the screen and leaves its centre where it is,
so every bearing and distance on it stays true. To centre the azimuthal map on another place, use
**Set as Center** in the long-tap menu.

### Details

A tap on the map opens the details of the point in a sheet from the bottom of the screen:

![The details of a point](details_sheet.png)

- the point's location, elevation, bearing and distance from your home location on
  the short path and the long path (LP), grid square, and the sunrise and sunset there in UTC;
- the values there of the ionospheric or propagation map shown;
- below a line, every item of the map's layers at the point - the country, the DXCC entity with
  its prefix, zones, continent and ADIF number, the time zone with its local time, and so on.

Drag the sheet down, or press Back, to close it.

### The Long-Tap Menu

A long tap on the map opens the menu of that point:

![The long-tap menu](long_tap_menu.png)

- **Show Details** - the details, as a tap shows them;
- **Find in List** - opens the [Lists](#lists-and-search) screen with the item at the point selected;
- **Set as Center** and **Set Antipode as Center** - on the azimuthal map only, centre the map on
  the point or on the point opposite it on the globe;
- **Set Home Location Here** - makes the point your home location, after a question.

### Great Circle

With the **Great Circle** button on, the map draws the great circle path from your home location,
the shortest route over the globe. A tap on the map moves the end of the path to the place tapped. Turn the button off to hide the path.

### The Gray Line

The gray line, the band of twilight between day and night, is drawn as a lighter shadow over the
twilight zone and a darker one over the night side, with the sun glyph at the point where the sun
is overhead. Turn it on and off in [Map Layers](#map-layers), under **Lines**, and set its parts
and the twilight kind in [Settings](#gray-line). What the gray line means for DX'ing is
explained in [Reading the Maps for DX'ing](https://ve3nea.github.io/DxAtlasPro/users_guide/reading_the_maps.html#gray-line).

## Map Layers

**Map Layers** in the menu opens a sheet of switches over the lower half of the screen. The map
above it stays visible, so you can see what each switch changes. The switches are in four tabs:

![The Map Layers sheet](map_layers_sheet.png)

| Tab | Switches |
|---|---|
| Layers | Land Relief, Ocean Relief, Home, Lakes, Rivers, Ice Shelves, Urban Areas |
| Lines | Political Boundaries, Graticule, Azimuth/Distance, Time Zones, Gray Line, Date Line |
| Labels | Countries, Islands, Cities, Seas, Lakes and Rivers, Mountains, Physical Features |
| Amateur Radio | DXCC Entities, Call Areas, Provinces, WAE Entities, CQ Zones, ITU Zones (RSGB), ITU Zones (ARRL), IOTA Groups, ARRL Sections, FFMA Grid Squares, VUCC Grid Squares, WAP Antarctic Bases |

**Home** marks your home location with an antenna glyph. **Azimuth/Distance** draws the rings of
distance and the lines of bearing from the centre of the azimuthal map. The switches are kept
when the app is closed.

A tap on the map shows the items of every layer at that point: see
[Details](#details). The items of each layer are listed in [Lists and Search](#lists-and-search).

## Lists and Search

**Lists** in the menu, or the **Search** button on the map, opens the Lists screen: the items of
one map layer, with a search box.

![The Lists screen](lists.png)

- The **layer** box at the top chooses the list: DXCC entities, CQ zones, IOTA groups, countries,
  cities and the other layers of the map.
- The **Search** box filters the list as you type. In the DXCC entities, it finds an entity by
  its name or by a callsign or prefix: type `VP2E` or `VP2EAB` to find Anguilla. The ✕ button
  clears the box.
- The DXCC entities are a tree: the ▸ arrow before an entity opens its call areas and provinces.
- A tap on a row closes the screen and shows that item on the map.
- The **(i)** button at the end of a row opens the item's details without leaving the list.
- The count of items in the list is at the bottom.

Press Back to return to the map. **Find in List** in the map's
[long-tap menu](#the-long-tap-menu) opens this screen the other way round, with the item
at the point selected.

The Search box matches names letter by letter, ignoring case; with **Phonetic** set in
[Settings](#search) it matches them by their sound, so *Gray* finds *Grey*.

## Ionosphere and Propagation

**Ionosphere** in the menu, or a tap on the map's legend, opens the Ionosphere sheet. The maps
are computed on the phone, for the current time or for the time set in the [Time sheet](#time),
from the real-time sunspot number and Ap index.

![The Ionosphere sheet](ionosphere_sheet.png)

### HF Propagation

The propagation map shows how strong your signal would be at every point of the globe on one band,
computed with the DVOACAP engine from your [home location](#home-location) and your
station as set in [Settings](#propagation).

- **None** turns the propagation map off.
- **80 m** to **10 m** show the map on that band. It is drawn in bands of S-meter readings from S1
  up to S9+12 dB, and left clear below S1.
- **Long Path** computes the signal along the long path, the longer arc of the great circle,
  instead of the short path.

The map is computed for each quarter hour, and computed again when your settings change. How to
read it is explained in [Reading the Maps for DX'ing](https://ve3nea.github.io/DxAtlasPro/users_guide/reading_the_maps.html#hf-propagation).

![The 12 m propagation map and the auroral oval on the globe](propagation_map.png)

### Ionospheric Map

One ionospheric map at a time, in place of the propagation map:

- **F2 Layer Critical Frequency** (foF2) and **MUF for 3000 km** - see
  [foF2 and MUF(3000)](https://ve3nea.github.io/DxAtlasPro/users_guide/reading_the_maps.html#fof2-and-muf3000);
- **F2 Layer Peak Height** (hmF2) - see [hmF2](https://ve3nea.github.io/DxAtlasPro/users_guide/reading_the_maps.html#hmf2);
- **E Layer Critical Frequency** (foE) - see [foE](https://ve3nea.github.io/DxAtlasPro/users_guide/reading_the_maps.html#foe);
- **D Layer Peak Electron Density** (NmD) - see [NmD](https://ve3nea.github.io/DxAtlasPro/users_guide/reading_the_maps.html#nmd).

**Magnetic Dip** and **Aurora** are drawn alone or over any map:

- **Magnetic Dip** - the dip equator and the lines of 20° and 40° magnetic dip on either side of
  it; see [Magnetic Dip](https://ve3nea.github.io/DxAtlasPro/users_guide/reading_the_maps.html#magnetic-dip);
- **Aurora** - the auroral oval, the probability of visible aurora, from the NOAA Space Weather
  Prediction Center; see [The Aurora Oval](https://ve3nea.github.io/DxAtlasPro/users_guide/reading_the_maps.html#the-aurora-oval).

### The Legend

While a map is shown, its legend is in the bottom left corner of the map. Its first line names the
map and the time it is computed for: *HF Propagation, 20 m, 22:45Z*. The values of the maps at a
point are in that point's [details](#details).

### Sources

The bottom of the sheet shows where the maps' inputs come from:

- **Sunspot Number** - the smoothed sunspot number, from the index file that comes with the app,
  updated from irimodel.org once a month;
- **Ap** - the geomagnetic index, downloaded from the GFZ Helmholtz Centre for Geosciences every
  few hours;
- **Auroral Oval** - the time the oval was downloaded from NOAA and the time it was observed.

Without an internet connection the maps are computed from the index file that comes with the app.
The data is downloaded only while a map that needs it is shown, never in the background.

## Time

The map always shows the present moment: the gray line, the ionospheric maps and the propagation
map follow the phone's clock. In the premium version, the Time sheet shows them at another time,
to see, for example, when a band opens to a place later today or how it changes with the season.

The **Time** button (🕒) is shown on the map while the gray line, an ionospheric map or the
propagation map is on. A tap on it opens the Time sheet:

![The Time sheet](time_sheet.png)

- **Now** / **Fixed** - the button names the state. **Now** means the maps follow the clock; a tap
  on it fixes the time at the current whole hour, and the button reads **Fixed**. A tap on
  **Fixed** returns to the clock.
- **◀ Jan ▶** - the month, of the current year, stepped by the arrows while the time is fixed;
- **◀ 22:00Z ▶** - the hour, in UTC, stepped by the arrows while the time is fixed.

The maps change as soon as the time does, so you can step through the hours and watch the gray
line and the propagation map move. The time set lasts while the sheet is open: closed, the maps
return to the present. The legend's first line ends with the time the maps are shown for.

In the free version the sheet shows the current time, and a tap on **Now** offers the premium
version.

## Settings

**Settings** in the menu opens the list of the settings' categories, each with a summary of its
current values. A tap on a category opens its settings; a tap on a setting changes it. Press Back
or the ← arrow to return. The settings are kept on the phone.

### Home Location

Your station's location, from which the bearings, the distances, the Great Circle paths and the
propagation map are taken.

- **Latitude** and **Longitude** - in degrees, positive north and east;
- **Grid Square** - your 4- or 6-character Maidenhead grid square; the latitude and longitude move
  to its centre;
- **Use Current Location** - sets the home location to where the phone is, once. The first time,
  Android asks for the permission to read the phone's approximate location.

At the first start, the app asks whether to use the phone's current location as your home
location; the answer **Later** leaves it at 0°, 0° until you set it here. You can also set it with
**Set Home Location Here** in the map's [long-tap menu](#the-long-tap-menu). The app
reads the phone's location only when you ask it to, and never follows the phone.

### Propagation

Your station, for the [propagation map](#hf-propagation):

- **Transmitter Power, W**;
- **Transmit Antenna Gain, dBi** and **Receive Antenna Gain, dBi** - the antennas' gain over
  isotropic, taken as the same in every direction;
- **Minimum Takeoff Angle, °** - the lowest elevation angle the antennas radiate at;
- **Man-made Noise** - the noise at the receiving end: Industrial, Residential, Rural or Remote;
- **Use STORM Model** - adjusts the ionosphere for a geomagnetic storm, from the Ap index.

### Units

- **Distance** - km / m, Miles / Feet or Nautical Miles / Feet.

### Gray Line

- **Sun** - the sun glyph at the point where the sun is overhead;
- **Terminator** - the line between day and night;
- **Twilight Shadow** - a lighter band between the terminator and the night shadow;
- **Night Shadow** - the darker shadow over the night side;
- **Twilight** - where the twilight shadow ends and the night shadow begins: the sun 6° (Civil),
  12° (Nautical) or 18° (Astronomical) under the horizon.

### Search

- **Name Search** - how the [Search box](#lists-and-search) matches names: **Exact**, by their
  letters, ignoring case, or **Phonetic**, by their sound, so *Gray* finds *Grey*.

### Display

- **Render Scale** - the map's drawing resolution as a part of the screen's. A lower scale pans
  faster and draws larger labels; a higher one draws a sharper map on a fast phone. It takes effect
  at the next start of the app.

### Colors

The colours of the map, in six groups: Land and Water, Boundaries, Lines, Labels, Amateur Radio
Layers and Amateur Radio Labels. A tap on a colour opens the colour picker. **Reset All Colors**
returns every colour to its default.

Editing the colours is part of the [premium version](#the-premium-version); in the free version a
tap on **Colors** offers it.

## Reading the Maps

What the ionospheric maps, the gray line and the propagation map tell a DXer is explained in
[Reading the Maps for DX'ing](https://ve3nea.github.io/DxAtlasPro/users_guide/reading_the_maps.html),
a page of the User's Guide of DX Atlas Pro, the desktop version of the atlas.

## Premium and Ads

### The Premium Version

DX Atlas Mobile is free, with a banner ad below the map. **Get Premium** in the menu buys the
premium version through Google Play, once, with no subscription. The premium version:

- shows no ads;
- sets a fixed time in the [Time sheet](#time);
- edits the map colours in [Settings](#colors).

The purchase belongs to your Google account: installed again, or on another phone signed in to the
same account, the app finds it at the start. Refunds are handled by Google Play under its refund
policy.

### Ads and Your Privacy

The banner ads are served by Google AdMob. In the European Economic Area, the United Kingdom and
Switzerland, the app asks at the first start, in a form provided by Google, whether you agree to
the use of your data for personalised ads:

- **Consent** - the ads may be chosen from your interests;
- **Do not consent** or **Manage options** - the ads are not personalised, or are limited ads,
  which use no advertising identifier and no cookies.

Whatever you answer, the app works the same. To change your answer later, tap **Privacy Options**
in the menu; it is shown wherever the form is required. Elsewhere, you can turn off personalised
ads for all apps in Android's **Settings > Google > Ads** (or **Settings > Security and privacy >
Privacy > Ads**, depending on the phone).

What data the app and the ads use is described in the [Privacy Policy](privacy.md).
