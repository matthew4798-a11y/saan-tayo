# Saan Tayo?

A Matthew 4798 project.

For people who want to go out but don't have the headspace to choose. Five quick
questions and one optional one, then one restaurant and a second stop in the same area:
a bar after dinner, or a café after breakfast or lunch. The meal is guessed from the time
in Manila and can be changed at the top of the page.

- Open `index.html` in a browser to run it. There is nothing to install or build.
- Couples on a date also get a side quest: an art gallery in the same area.
- `places.js` holds every restaurant, café, bar and gallery. Edit it to add or correct a place, or its `link`.
- `learn.js` learns from taps on this device and re-orders places that match equally well.
- `app.js` holds the questions, the matching rules and the screens.
- `glass.js` draws the halo-halo glass, including the mixing before the plan is revealed.
- `pictures.js` draws the picture beside each name (tap it to take a bite) and its craving line, or shows a real photo if a place has one.
- `chat.js` holds the group chat's jokes, the titles and Halo's fortunes. Edit the lines freely.
- `fun.js` holds the sprinkles, tap sounds (always on), vibration and other small animations.
- `map-jokes.js` holds what each city on the map says. A city with `site` can be picked; one with `near` suggests a neighbour.
- `map.js` draws the Metro Manila map for the first question. `shapes.js` holds the city outlines, simplified from
  [philippines-json-maps](https://github.com/faeldon/philippines-json-maps) (MIT License).
- `style.css` holds the look.

Browsers keep old files for about 10 minutes. After any change, raise the `?v=` number on every line of
`index.html` that has one, so visitors never get a mix of old and new files.

Before sharing it publicly: check opening hours, confirm the burger branches
are still open, and correct the peso ranges and the "who", "vibe",
"noise", "mood" and "food" guesses, and confirm lunch hours.
