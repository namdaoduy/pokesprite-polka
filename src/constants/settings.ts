import { SettingsPreset } from "contexts/settings";

export const SettingPresets: SettingsPreset[] = [
  {
    id: '1',
    name: '90x40 gen1 dense padding (default)',
    settings: {
      canvasWidth: 900,
      canvasHeight: 400,
      drawWidth: 49,
      drawHeight: 29,
      drawNumCol: 18,
      horizontalPadding: 8,
      verticalPadding: 9,
      minPokemons: 228,
    },
  },
  {
    id: '2',
    name: '90x40 gen1 dense',
    settings: {
      canvasWidth: 900,
      canvasHeight: 400,
      drawWidth: 45,
      drawHeight: 30,
      drawNumCol: 20,
      minPokemons: 254,
    },
  },
  {
    id: '3',
    name: '90x40 gen1 fit',
    settings: {
      canvasWidth: 900,
      canvasHeight: 400,
      drawWidth: 45,
      drawHeight: 36,
      drawNumCol: 20,
      minPokemons: 215,
    },
  },
  {
    id: '4',
    name: '90x40 gen1-common dense padding',
    settings: {
      canvasWidth: 900,
      canvasHeight: 400,
      drawWidth: 49,
      drawHeight: 29,
      drawNumCol: 18,
      horizontalPadding: 8,
      verticalPadding: 9,
      minPokemons: 228,
      pokemonIgnoreList: ["141","140","139","138","137","128","127","126","123","122","120","121","119","118","117","116","115","114","113","112","111","109","110","108","107","106","104","105","103","102","100","101","098","099","097","096","090","091","089","088","087","086","085","084","083","082","081","080","079","074","075","076","073","072","071","070","069","067","068","066","062","061","060","057","056","055","054","053","050","051","048","049","047","046","045","044","043","042","041","036","035","027","028","024","023","022","021","020","019","010","011","012","013","014","015","124","040"],
    }
  },
  {
    id: '5',
    name: '24x14 kanto dense (Pixel Playmat)',
    settings: {
      canvasWidth: 624,
      canvasHeight: 364,
      drawWidth: 48,
      drawHeight: 29,
      drawNumCol: 14,
      horizontalPadding: -24,
      verticalPadding: 0,
      minPokemons: 176,
      shufflePokemons: true,
      shufflePokemonsSeed: 2085,
      pokemonIgnoreList: ["010","011","012","013","014","015","016","017","018","019","020","021","022","023","024","026","027","028","029","030","031","032","033","034","035","036","039","040","041","042","043","044","045","046","047","048","049","050","051","052","053","055","056","057","058","059","060","061","062","063","064","065","066","067","068","069","070","071","072","073","074","075","076","077","078","080","081","082","083","084","085","086","087","088","089","090","091","092","093","095","096","097","098","099","100","101","102","103","104","105","106","107","108","109","110","111","112","113","114","115","116","117","118","119","120","121","122","123","124","125","126","127","128","137","138","139","140","141","142","147","148"],
    }
  },
]
