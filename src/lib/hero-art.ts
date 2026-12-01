/**
 * Арт Hero: токены GND и GANI (изометрия, тонкие линии, прозрачный фон).
 *
 * Источник: assets-src/gndgani.png (740x641, RGBA, скачать: bash scripts/fetch-bg.sh,
 * nexus-invest.fund/assets/imgs/page/homepage1/gndgani.png). Приведён к 560x485
 * (нативный размер отображения) и сконвертирован в WebP q85 с альфой: 57.7 KB
 * вместо 505 KB PNG.
 *
 * Встроен data-URI: репозиторий по политике проекта не хранит бинарную графику
 * (см. .gitignore), а GitHub Contents API принимает только текстовые файлы.
 * Base64 разбит на 4 модуля-части (hero-art-1..4.ts) — размер отдельных файлов
 * для Contents API.
 */
import { HERO_ART_B64_1 } from "./hero-art-1";
import { HERO_ART_B64_2 } from "./hero-art-2";
import { HERO_ART_B64_3 } from "./hero-art-3";
import { HERO_ART_B64_4 } from "./hero-art-4";

export const HERO_ART_SRC =
  "data:image/webp;base64," +
  HERO_ART_B64_1 +
  HERO_ART_B64_2 +
  HERO_ART_B64_3 +
  HERO_ART_B64_4;

export const HERO_ART_WIDTH = 560;
export const HERO_ART_HEIGHT = 485;