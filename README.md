# Rive Bones and Rigging: a character rig you can drive from code

A small example and a checklist for Rive rigging: bones, weights, IK and a joystick in the Rive Editor, driven from JavaScript with Data Binding. The code sets two Number properties, `lookX` and `lookY` (-100 to 100), and the rig decides what those numbers mean, so the character looks toward the pointer.

This repo goes with my article: [Rive Bones and Rigging Tutorial: Build a Character Rig You Can Drive from Code](https://hireriveanimator.com/rive-bones-rigging-tutorial/)

## Files

- [`src/look-at.js`](src/look-at.js): loads the .riv with `@rive-app/webgl2`, binds the default View Model instance with `autoBind`, and maps the pointer to `lookX` / `lookY`. Respects reduced motion.
- [`index.html`](index.html): a page with a sized canvas for the character
- [`RIG-SPEC-TEMPLATE.md`](RIG-SPEC-TEMPLATE.md): the data contract and a tick-box rig checklist to fill in before rigging
- [`public/`](public/): put your `character.riv` here (not included)

## Build the rig in the Rive Editor

1. Draw bone chains with the Bone tool (B), parent rigid parts, bind and weight the parts that bend.
2. Add IK constraints to limbs and a joystick (J) with "look" timelines on X and Y.
3. Create a group `LookTarget` and set it as the joystick's Handle source.
4. Create a View Model `Character` with Number properties `lookX` and `lookY`, bound to the main artboard.
5. Right-click LookTarget's X and Y fields, choose Data Bind, and bind them to `lookX` / `lookY` through a Range Map converter (-100..100 to the joystick area, clamped).
6. Name the state machine `State Machine 1` and export to `public/character.riv`.

## Quick start

```bash
npm install
npm run dev
```

Uses `@rive-app/webgl2` 2.59.0 and Vite 5.

## Gotchas

- Convert rectangles and ellipses to paths (Enter) before binding them to bones.
- Auto-Weights is a starting point. Fix the vertices around each joint by hand.
- With two IK constraints at 100% Strength, the lower one in the Inspector wins.
- Only the root bone has X and Y. Move a chain from its root joint.
- Data Binding values reach the rig on the next state machine advance, so a paused file won't react.
- No code needed for "follow the pointer over the artboard only": a Pointer Move listener with the Align Target action moves an object to the pointer.

## Need a Rive animator?

I'm Maxim, a Rive animator and motion designer with 10+ years of experience and 100+ projects. I build character rigs and interactive mascots, animated logos and icons, and UI animations, with a clean developer handoff: clear View Models, agreed value ranges and files ready for your runtime.

**See my work and get in touch at [hireriveanimator.com](https://hireriveanimator.com/).**

## License

MIT
