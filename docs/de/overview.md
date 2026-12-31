---
description: "Alle 22 Kachelwerk-Karten auf einen Blick: welche Entitäten sie zeigen und was sie gemeinsam haben – dein Theme, deine Sprache, sichere Bedienung."
---

# Übersicht { #overview }

22 Lovelace-Karten für Home Assistant, für jede Integration: Jede zeigt eine Entität und ruft die Dienste von
Home Assistant auf. Es sind die Kacheln von [ccu-addon-mui](https://github.com/firsttris/ccu-addon-mui), einer
Weboberfläche für die Homematic CCU.

> [!NOTE]
> Die verlinkten Seiten sind auf Englisch.

![Kachelwerk-Karten in zwei Abschnitten: Lampen, ein Thermostat, ein Mediaplayer, ein Rollladen, ein Ventilator, ein Farblicht, die Wettervorhersage, eine Alarmanlage, Anwesenheit und ein Saugroboter](../screenshots/hero.png#only-light)
![Kachelwerk-Karten in zwei Abschnitten: Lampen, ein Thermostat, ein Mediaplayer, ein Rollladen, ein Ventilator, ein Farblicht, die Wettervorhersage, eine Alarmanlage, Anwesenheit und ein Saugroboter](../screenshots/hero-dark.png#only-dark)

## Die Karten { #the-cards }

| Karte | Was du siehst |
| --- | --- |
| [Rollladen](../cards/shutter.md)<br>`cover` | Ein Fenster zum Ziehen; fährt sichtbar zum Ziel, Lamellen bei Raffstores |
| [Licht](../cards/light.md)<br>`light`, `switch`, `input_boolean` | Pendelleuchte mit Lichtkegel; Dimmer, Farblicht oder Steckdose |
| [Thermostat](../cards/thermostat.md)<br>`climate` | Drehrad; Boost, Auto/Manuell, Komfort und Eco, Fenster offen |
| [Klimaanlage](../cards/aircon.md)<br>`climate` | Luft in der Farbe der Betriebsart; Ziel oder Bereich, Lüfter und Lamellen |
| [Fußbodenheizung](../cards/floor.md)<br>`number`, `sensor`, `input_number`, `switch`, `binary_sensor` | Heizschleife, die sich mit warmem Wasser füllt; Pumpe |
| [Fenster](../cards/window.md)<br>`binary_sensor`, `sensor` | Fenster, das kippt oder aufschwingt; Fenstergriffe |
| [Garagentor](../cards/garage.md)<br>`cover` | Sektionaltor; zum Öffnen gedrückt halten |
| [Türschloss](../cards/lock.md)<br>`lock` | Tür mit Riegel; halten zum Entsperren, schieben zum Öffnen |
| [Raumklima](../cards/climate-sensor.md)<br>`sensor`, `weather` | Temperatur, Luftfeuchte-Ring, Taupunkt, Wetter |
| [Zähler](../cards/meter.md)<br>`sensor` | Ferraris-Zähler für Strom, Gaszähler |
| [Messwert](../cards/sensor.md)<br>`sensor`, `number`, `input_number` | Ein Wert groß; CO₂, Feinstaub und Bodenfeuchte bewertet |
| [Melder](../cards/detector.md)<br>`binary_sensor`, `siren` | Rauch, Bewegung, Präsenz, Wasser, Regen, Stromausfall, Sirenen |
| [Ventil](../cards/valve.md)<br>`valve`, `switch`, `input_boolean`, `cover` | Ventile, Bewässerung, Fensterantriebe |
| [Taster](../cards/buttons.md)<br>`button`, `input_button`, `script`, `scene`, `automation`, `event` | Tastenfeld: kurz und lang drücken, Druck am Gerät leuchtet auf |
| [Saug- und Mähroboter](../cards/robot.md)<br>`vacuum`, `lawn_mower` | Zieht seine Bahnen und fährt zur Basis; Start, Pause, Saugkraft, Akku |
| [Mediaplayer](../cards/media.md)<br>`media_player` | Cover unscharf dahinter; Wiedergabe, Titel, Lautstärke, Quelle und Klangmodus |
| [Warmwasser](../cards/water-heater.md)<br>`water_heater` | Tank, dessen Wasser die Temperatur zeigt; Zieltemperatur, Betriebsart, Abwesend |
| [Alarmanlage](../cards/alarm.md)<br>`alarm_control_panel` | Schild in der Farbe des Zustands; Scharf-Modi, Code, Alarm auslösen |
| [Ventilator](../cards/fan.md)<br>`fan` | Flügel drehen mit der Geschwindigkeit; Stufen, Presets, Schwenken, Richtung |
| [Luftbefeuchter](../cards/humidifier.md)<br>`humidifier` | Nebel steigt oder Tropfen sammeln sich; Zielfeuchte und Modus |
| [Anwesenheit](../cards/presence.md)<br>`person`, `device_tracker` | Wer zu Hause ist: Bilder, Zone und seit wann |
| [Wettervorhersage](../cards/forecast.md)<br>`weather` | Das Wetter als bewegtes Bild; die nächsten Tage oder Stunden |

## Was sie gemeinsam haben { #what-they-have-in-common }

- **Dein Theme und deine Sprache:** hell und dunkel, Farben und Ecken aus deinem Theme
  ([Aussehen](../appearance.md)); Deutsch oder Englisch nach deinem Home-Assistant-Profil.
- **Abschnittsansichten:** Jede Karte bringt ihre Breite mit und ordnet sich auf schmalen Karten neu an.
- **Visueller Editor:** Optionen ohne YAML; nur Namen und langes Drücken weiterer
  [Tasten](../cards/buttons.md) und [Personen](../cards/presence.md) brauchen es.
- **Sichere Bedienung:** Halten öffnet die Garage, Schieben die Haustür, der Rauchtest braucht Halten.
- **Detailansicht:** Tippe auf einen Namen oder halte ein Licht gedrückt (nicht bei der Tasterkarte).
- **Eine Datei:** `kachelwerk.js` mit ihrer Schrift; nichts wird von anderswo geladen.

Weiter: [Installation](../installation.md).
