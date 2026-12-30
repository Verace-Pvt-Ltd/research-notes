# When should a robot forget a correction?

A gripper misses a slot by two millimetres to the left. On its next attempt, it moves two millimetres to the right. The part slides in.

It is tempting to call that learning. But the successful placement leaves a question unanswered. Did the fixture move, did the camera shift, or did the part slip in the gripper? Each explanation predicts a different outcome on the next attempt.

## A test in three rounds

Our [Verace Cortex demonstration](https://verace.in/#cortex) shows a simulated production cell. Here is an experiment we would use to probe the limits of a controller like this one.

1. **Move the fixture.** Keep the camera fixed and shift the slot by a known distance. Record the placement error on each attempt. A useful controller should reduce a persistent offset.
2. **Restore the fixture.** Put the slot back. Measure the first miss and count how many attempts it takes to recover. This exposes the cost of carrying yesterday’s correction into today’s setup.
3. **Introduce occasional slips.** Keep the slot fixed and vary how the part sits in the gripper on a few trials. Check whether a single bad placement makes the next one worse.

Run the same sequence with a controller that never adjusts and one that always applies the last measured correction. Keep the starting positions and random slips identical across runs.

## The result we would look for

Plot signed error against attempt number, with a vertical marker each time the fixture moves. Averages alone can hide an oscillation. A controller that alternates between missing left and missing right can have a mean signed error of zero while failing every placement. Report absolute error and successful placements alongside that plot.

This is a proposed test. We have no benchmark results to report here. It illustrates a question behind [Neuron 2.0](https://verace.in/) and our longer-term work on [Verace Brain](https://verace.in/#brain). How much influence should past activity have on the next response?

[Join the discussion](https://github.com/Verace-Pvt-Ltd/research-notes/discussions/1) · [All articles](README.md)

[© 2026 Verace Pvt Ltd. All rights reserved.](https://verace.in/license/)
