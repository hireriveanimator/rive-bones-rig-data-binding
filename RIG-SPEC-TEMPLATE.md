# Rive rig spec (copy this into your project)

Fill this in before rigging starts, and share it with the developer. The names
and ranges below are the contract between the .riv file and the code.

## Data contract

```text
View Model: Character   (bound to the main artboard)
lookX   Number  -100 (left)  ... 0 (center) ... 100 (right)
lookY   Number  -100 (up)    ... 0 (center) ... 100 (down)
State machine: State Machine 1
```

| Property | Type | Range | What it drives |
|---|---|---|---|
| lookX | Number | -100 to 100 | LookTarget X, via a Range Map converter |
| lookY | Number | -100 to 100 | LookTarget Y, via a Range Map converter |
| _add yours_ | | | |

## Rig checklist

### Plan
- [ ] Parts split into rigid (parented to bones) and deforming (bound to bones)
- [ ] Bone chains sketched: spine, head, arms, legs, tail, hair

### Bones
- [ ] Chains drawn with the Bone tool (B), branches started from joints
- [ ] Root bone placed where the whole chain should move from
- [ ] Rigid layers parented to their bones in the Hierarchy

### Binding and weights
- [ ] Rectangles and ellipses converted to paths (Enter) before binding
- [ ] Paths bound with Bind Bones (+, Cmd/Ctrl+Shift to pick bones, Done)
- [ ] Auto-Weights run, Influences set (1 to 4), Blend checked
- [ ] Weights fixed by hand around every joint (Edit Weights, Smooth)
- [ ] Raster images use a mesh bound to bones

### Constraints and controls
- [ ] IK Constraint on the last bone of each limb, target group with Style: Target
- [ ] Bone Count and Invert Direction checked for every IK
- [ ] IK order checked (the lower constraint wins at 100% Strength)
- [ ] Joystick (J) with X and Y timelines assigned
- [ ] Joystick Handle source set to LookTarget

### Data Binding
- [ ] View Model and properties named exactly as in the contract above
- [ ] LookTarget X and Y bound (right-click > Data Bind) to lookX and lookY
- [ ] Range Map converters map -100..100 to the joystick area, clamped
- [ ] Optional Interpolator converter for smooth following
- [ ] Tested at -100, 0 and 100 on both axes

### Handoff
- [ ] Artboard, state machine and View Model names sent to the developer
- [ ] Rest pose (0, 0) looks right for people who prefer reduced motion
