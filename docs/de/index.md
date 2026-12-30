---
title: Home-Assistant-Karten, die sich wie eine App anfühlen
description: >-
  Kachelwerk sind 22 Lovelace-Karten für Home Assistant: Rollläden, die du wie ein Fenster ziehst, Lampen
  mit Lichtkegel, ein Thermostat-Drehrad, ein Ferraris-Zähler, dessen Scheibe sich mit deinem Strom
  dreht. Hell und dunkel mit deinem Theme, Deutsch und Englisch, eine Datei, installiert über HACS.
hide:
  - navigation
  - toc
---

<!-- German translation of ../index.md: a change goes into both. -->

<div class="showcase-hero" markdown>

<p class="showcase-kicker">Lovelace-Karten für Home Assistant</p>

# Home-Assistant-Karten, die sich wie eine App anfühlen. { #home-assistant-cards-that-feel-like-an-app }

<p class="showcase-claim">Rollläden, die du wie ein Fenster ziehst, Lampen mit Lichtkegel in der Kachel,
ein Thermostat-Drehrad, ein Ferraris-Zähler, dessen Scheibe sich mit deinem Strom dreht. 22 Karten für das,
was du zu Hause jeden Tag bedienst, mit jeder Integration.</p>

[Mit HACS installieren](../installation.md){ .md-button .md-button--primary } [Quellcode auf GitHub](https://github.com/firsttris/kachelwerk){ .md-button }

<p class="showcase-hinweis" markdown>Hell und dunkel mit deinem Theme, Deutsch und Englisch, eine Datei. [Alle Karten im Überblick](overview.md)</p>

</div>

<div class="showcase-shot showcase-shot--hero" markdown>
![Kachelwerk-Karten in zwei Abschnitten: Lampen, ein Thermostat-Drehrad, ein Mediaplayer, ein Rollladen, ein Ventilator, ein Farblicht, die Wettervorhersage, eine Alarmanlage, wer zu Hause ist und ein Saugroboter](../screenshots/hero.png#only-light){ width="1044" height="831" }
![Kachelwerk-Karten in zwei Abschnitten: Lampen, ein Thermostat-Drehrad, ein Mediaplayer, ein Rollladen, ein Ventilator, ein Farblicht, die Wettervorhersage, eine Alarmanlage, wer zu Hause ist und ein Saugroboter](../screenshots/hero-dark.png#only-dark){ width="1044" height="831" }
</div>

<div class="showcase-feature showcase-feature--karten" markdown>
<div markdown>
<span class="showcase-kicker">Rollladen</span>

## Ein Fenster zum Ziehen { #a-window-you-drag }

Tippe irgendwo ins Fenster, um die Höhe einzustellen, oder ziehe mit der Maus; der Rollladen folgt dem
Zeiger. Nach einem Befehl fährt er zum Ziel, statt auf die alte Position zurückzuspringen, die viele Aktoren während der
Fahrt melden. Raffstores bekommen ihre Lamellen.

[Rollladen](../cards/shutter.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk-Rollladenkarten: Rollläden als Fenster, bei 60 % und geschlossen, ein Raffstore mit Lamellen, ein nicht erreichbarer Rollladen ausgegraut; daneben jeweils Hoch, Stopp und Runter](../screenshots/shutter.png#only-light){ width="572" height="507" loading="lazy" }
![Kachelwerk-Rollladenkarten: Rollläden als Fenster, bei 60 % und geschlossen, ein Raffstore mit Lamellen, ein nicht erreichbarer Rollladen ausgegraut; daneben jeweils Hoch, Stopp und Runter](../screenshots/shutter-dark.png#only-dark){ width="572" height="507" loading="lazy" }
</div>
</div>

<div class="showcase-feature showcase-feature--karten showcase-feature--flip" markdown>
<div markdown>
<span class="showcase-kicker">Thermostat</span>

## Ein Drehrad, orange beim Heizen { #a-dial-orange-while-it-heats }

Soll- und Ist-Temperatur in einem Drehrad zum Ziehen. Ausschalten, Automatik oder manuell, Komfort, Eco und
Boost direkt darin; ein Fensterkontakt zeigt „Fenster offen“. Klimaanlagen pusten ihre Luft in der Farbe der
Betriebsart, die Fußbodenheizung füllt ihre Schleife mit warmem Wasser.

[Thermostat](../cards/thermostat.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk-Thermostatkarten: vier Drehräder mit Soll- und Ist-Temperatur, orange beim Heizen, mit Boost, blau beim Halten der Komforttemperatur, grau wenn aus](../screenshots/thermostat.png#only-light){ width="572" height="734" loading="lazy" }
![Kachelwerk-Thermostatkarten: vier Drehräder mit Soll- und Ist-Temperatur, orange beim Heizen, mit Boost, blau beim Halten der Komforttemperatur, grau wenn aus](../screenshots/thermostat-dark.png#only-dark){ width="572" height="734" loading="lazy" }
</div>
</div>

<div class="showcase-feature showcase-feature--karten" markdown>
<div markdown>
<span class="showcase-kicker">Zähler</span>

## Die Scheibe dreht sich mit deinem Strom { #the-disc-turns-with-your-power }

Strom als Ferraris-Zähler, dessen Scheibe schneller dreht, je mehr fließt, und rückwärts, während du
einspeist; Gas als Balgengaszähler, dessen letzte Rolle läuft, während Gas fließt. Die Einheit der Entität
entscheidet, welchen du bekommst.

[Zähler](../cards/meter.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk-Zählerkarten: ein Stromzähler, der 1.840 W einspeist, mit Zählerstand, Einspeisung und Scheibe, und ein Gaszähler mit seinen Rollen](../screenshots/meter.png#only-light){ width="572" height="328" loading="lazy" }
![Kachelwerk-Zählerkarten: ein Stromzähler, der 1.840 W einspeist, mit Zählerstand, Einspeisung und Scheibe, und ein Gaszähler mit seinen Rollen](../screenshots/meter-dark.png#only-dark){ width="572" height="328" loading="lazy" }
</div>
</div>

<div class="showcase-feature showcase-feature--karten showcase-feature--flip" markdown>
<div markdown>
<span class="showcase-kicker">Sichere Bedienung</span>

## Nichts öffnet aus Versehen { #nothing-opens-by-accident }

Sperren ist ein Tipp, Entsperren heißt gedrückt halten, zum Öffnen der Falle schiebst du ganz durch. Das
Garagentor öffnet nur, wenn du gedrückt hältst, auch der Rauchtest startet nur so. Wer das Wandtablet
abwischt, öffnet nie die Haustür.

[Türschloss](../cards/lock.md) · [Garagentor](../cards/garage.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk-Schlosskarten: die Haustür gesperrt, mit Entsperren durch Halten und Öffnen durch Schieben, und eine entsperrte Kellertür mit Sperren-Taste](../screenshots/lock.png#only-light){ width="572" height="280" loading="lazy" }
![Kachelwerk-Schlosskarten: die Haustür gesperrt, mit Entsperren durch Halten und Öffnen durch Schieben, und eine entsperrte Kellertür mit Sperren-Taste](../screenshots/lock-dark.png#only-dark){ width="572" height="280" loading="lazy" }
</div>
</div>

<div class="showcase-feature showcase-feature--karten" markdown>
<div markdown>
<span class="showcase-kicker">Mediaplayer</span>

## Das Cover hinter der ganzen Kachel { #the-cover-behind-the-whole-tile }

Was läuft, mit dem unscharfen Cover dahinter: Sonos, Spotify, ein Fernseher, ein Chromecast oder ein
AV-Receiver. Abspielen und Pause, Titel, Lautstärke, Quelle und Klangmodus, jeweils nur, wo der Player es
kann.

[Mediaplayer](../cards/media.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk-Mediaplayerkarten: ein Lautsprecher spielt Spotify mit unscharfem Cover dahinter, ein pausierter Fernseher an HDMI 1, ein AV-Receiver mit Quelle und Klangmodus, ein ausgeschaltetes Küchenradio](../screenshots/media.png#only-light){ width="572" height="555" loading="lazy" }
![Kachelwerk-Mediaplayerkarten: ein Lautsprecher spielt Spotify mit unscharfem Cover dahinter, ein pausierter Fernseher an HDMI 1, ein AV-Receiver mit Quelle und Klangmodus, ein ausgeschaltetes Küchenradio](../screenshots/media-dark.png#only-dark){ width="572" height="555" loading="lazy" }
</div>
</div>

<div class="showcase-feature showcase-feature--karten showcase-feature--flip" markdown>
<div markdown>
<span class="showcase-kicker">Saug- und Mähroboter</span>

## Er zieht seine Bahnen { #it-drives-its-lanes }

Während er saugt oder mäht, zieht der Roboter seine Bahnen und hinterlässt einen sauberen Streifen; auf dem
Heimweg fährt er zurück zur Station. Start, Pause, Basis, Punktreinigung, Roboter finden und Saugkraft, dazu
der Akku als kleiner Balken.

[Saug- und Mähroboter](../cards/robot.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk-Roboterkarten: ein saugender Roboter mit Saugkraft, ein angedockter Wischroboter, ein mähender Mähroboter und einer mit Störung](../screenshots/robot.png#only-light){ width="572" height="408" loading="lazy" }
![Kachelwerk-Roboterkarten: ein saugender Roboter mit Saugkraft, ein angedockter Wischroboter, ein mähender Mähroboter und einer mit Störung](../screenshots/robot-dark.png#only-dark){ width="572" height="408" loading="lazy" }
</div>
</div>

<div class="showcase-center" markdown>

<span class="showcase-kicker">22 Karten</span>

## Für alles, was du zu Hause täglich bedienst { #for-the-everyday-controls-of-a-home }

</div>

<div class="showcase-cards showcase-cards--sechs" markdown>
<div markdown>
**Licht**

Eine Pendelleuchte wirft ihren Kegel in der Lichtfarbe; Dimmer, Farblicht oder Steckdose.
[Licht](../cards/light.md)
</div>
<div markdown>
**Fenster und Melder**

Gekippt oder offen als Bild; Rauch, Bewegung, Präsenz, Wasser, Regen und Sirenen.
[Fenster](../cards/window.md) · [Melder](../cards/detector.md)
</div>
<div markdown>
**Raumklima und Messwerte**

Temperatur mit Luftfeuchte-Ring und Taupunkt; ein Wert groß, CO₂ und Feinstaub bewertet.
[Raumklima](../cards/climate-sensor.md) · [Messwert](../cards/sensor.md)
</div>
<div markdown>
**Wasser und Luft**

Ventile und Bewässerung, ein Warmwasserspeicher, dessen Tank sich erwärmt, ein Ventilator, dessen Flügel
sich drehen, ein Luftbefeuchter.
[Ventil](../cards/valve.md) · [Ventilator](../cards/fan.md)
</div>
<div markdown>
**Taster und Alarm**

Ein Tastenfeld für kurz und lang drücken; eine Alarmanlage mit Scharf-Modi und Code-Tastenfeld.
[Taster](../cards/buttons.md) · [Alarmanlage](../cards/alarm.md)
</div>
<div markdown>
**Anwesenheit und Wetter**

Wer zu Hause ist, in welcher Zone und seit wann; das Wetter als bewegtes Bild.
[Anwesenheit](../cards/presence.md) · [Wettervorhersage](../cards/forecast.md)
</div>
</div>

<div class="showcase-center" markdown>

## Und warum Kachelwerk? { #and-why-kachelwerk }

<p class="showcase-claim">Die Kachelkarten von Home Assistant zeigen eine Prozentzahl; Kachelwerk zeichnet, was du bedienst.</p>

</div>

<div class="showcase-cards showcase-cards--sechs" markdown>
<div markdown>
**Jede Integration**

Homematic, Zigbee, Matter, Shelly, KNX: was auch immer Home Assistant die Entität liefert.
</div>
<div markdown>
**Dein Theme**

Farben, Ecken und Schatten aus deinem Theme, hell und dunkel mit Home Assistant. [Aussehen](../appearance.md)
</div>
<div markdown>
**Abschnittsansichten**

Jede Karte weiß, wie breit sie sein möchte, und ordnet sich auf schmalen Karten neu an.
</div>
<div markdown>
**Visueller Editor**

Fast jede Option lässt sich ohne YAML einstellen; Tippen öffnet die Detailansicht.
</div>
<div markdown>
**Eine Datei, keine Cloud**

`kachelwerk.js` mit ihrer Schrift; nichts wird von anderswo geladen.
</div>
<div markdown>
**Open Source**

AGPL-3.0, aus den Kacheln von [ccu-addon-mui](https://github.com/firsttris/ccu-addon-mui). [Entwicklung](../development.md)
</div>
</div>

<div class="showcase-hero" markdown>

## Dein Dashboard. <span class="showcase-akzent">Wie eine App.</span> { #your-dashboard-like-an-app }

<p class="showcase-claim">Füge dieses Repository in HACS als benutzerdefiniertes Repository vom Typ Dashboard hinzu,
lade Kachelwerk herunter und lade die Seite neu. Dann füge eine Karte hinzu:</p>

```yaml
type: custom:kachelwerk-light
entity: light.dining_table
```

[Installieren](../installation.md){ .md-button .md-button--primary } [Quellcode auf GitHub](https://github.com/firsttris/kachelwerk){ .md-button }

</div>
