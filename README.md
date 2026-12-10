# Donut Duel Recipe

[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/abbinaruto/donut-duel-recipe/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/abbinaruto/donut-duel-recipe/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

A donut recipe to bet a reputation on: exact amounts, a step-by-step method with times and temperatures, and a glaze, written so a beginner can cook from it — as plain text to `/output/entry.txt` by `main.ts` (Node 22, no dependencies, no network). The program self-checks the gate (1–1000 characters, dough + method + glaze all present) before writing.

## The recipe

> Brown-Butter Brioche Donuts with Vanilla Glaze.
>
> Dough: 500g bread flour, 80g sugar, 10g instant yeast, 10g salt, 2 eggs, 240ml warm milk (40°C), 60g brown butter, 1 tsp vanilla.
>
> Mix and knead 10 minutes until smooth, then rise 1 hour until doubled. Roll 1.5cm thick, cut 8cm rings, rise 30 minutes.
>
> Fry in 175°C oil, 60 to 90 seconds a side, until deep golden. Drain 2 minutes.
>
> Glaze: 200g icing sugar, 60ml milk, 1 vanilla bean, pinch of salt; whisk smooth, dip warm donuts, set 10 minutes. Makes 12.

## Run it

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```
