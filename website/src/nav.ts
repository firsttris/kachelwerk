import type { Nav } from "@speicherstadt/docs";

/**
 * The sidebar: file without .md, then its English and German name, also the title of a page without its own `title:`.
 * A new page in docs/ is added here. German names as in HA's card picker (src/main.ts).
 */
export const nav: Nav = [
  ["index", "Start", "Start"],
  ["overview", "Overview", "Übersicht"],
  ["installation", "Installation", "Installation"],
  ["appearance", "Look and feel", "Aussehen"],
  {
    label: ["Cards", "Karten"],
    items: [
      ["cards/shutter", "Shutter", "Rollladen"],
      ["cards/light", "Light", "Licht"],
      ["cards/thermostat", "Thermostat", "Thermostat"],
      ["cards/aircon", "Air conditioner", "Klimaanlage"],
      ["cards/floor", "Floor heating", "Fußbodenheizung"],
      ["cards/window", "Window", "Fenster"],
      ["cards/garage", "Garage door", "Garagentor"],
      ["cards/lock", "Lock", "Türschloss"],
      ["cards/climate-sensor", "Climate sensor", "Raumklima"],
      ["cards/meter", "Meter", "Zähler"],
      ["cards/sensor", "Sensor", "Messwert"],
      ["cards/detector", "Detector", "Melder"],
      ["cards/valve", "Valve", "Ventil"],
      ["cards/buttons", "Buttons", "Taster"],
      ["cards/robot", "Robot vacuum and lawn mower", "Saug- und Mähroboter"],
      ["cards/media", "Media player", "Mediaplayer"],
      ["cards/water-heater", "Water heater", "Warmwasser"],
      ["cards/alarm", "Alarm panel", "Alarmanlage"],
      ["cards/fan", "Fan", "Ventilator"],
      ["cards/humidifier", "Humidifier", "Luftbefeuchter"],
      ["cards/presence", "Presence", "Anwesenheit"],
      ["cards/forecast", "Forecast", "Wettervorhersage"],
    ],
  },
  ["development", "Development", "Entwicklung"],
];
