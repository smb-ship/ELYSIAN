/* ELYSIAN — central content file. Edit this to change text and media.
   File names are relative to public/media/. Add a file to the folder, then add/edit an entry here.
   Image entry:  { file:"gallery/my-photo.jpg", alt:"Describe it", caption:"Shown in lightbox", tone:"above|within|beyond" }
   Video entry:  { video:"videos/my-film.mp4", webm:"videos/my-film.webm", poster:"posters/my-film.jpg", caption:"...", tone:"beyond" }
   Optional on images: srcset:"gallery/a-800.jpg 800w, gallery/a-1600.jpg 1600w"
   If a file is missing, a designed placeholder shows its expected path. */
window.ELYSIAN = {
  hero: {
    mp4: "videos/hero.mp4", webm: "videos/hero.webm", poster: "posters/hero.jpg",
    headline: "Where the dream meets the shore",
    sub: "A private world between sleep and waking. Fictional, and entirely imagined."
  },
  worlds: [
    { id:"above", name:"The Above", line:"Sculptural residences held over cliffs and cloud.",
      text:"Concrete, glass and weathered steel float above the edge of the world. Mornings arrive below you, and the sea is a rumour under the floor.",
      image:{ file:"destinations/the-above.jpg", alt:"Residence suspended above a cliff in cloud", caption:"The Above — cliff terrace at first light", tone:"above" } },
    { id:"within", name:"The Within", line:"Hidden gardens, black water and rooms made of reflection.",
      text:"Paths fold inward. Glass pavilions sit on still pools, and every garden is built to be found by accident.",
      image:{ file:"destinations/the-within.jpg", alt:"Glass pavilion on a reflective pool in a walled garden", caption:"The Within — the Mirror Court", tone:"within" } },
    { id:"beyond", name:"The Beyond", line:"Remote coastlines under a surreal and endless night sky.",
      text:"Past the last light, a coast without a name. Guides, boats and silence take you where no map has been needed.",
      image:{ file:"destinations/the-beyond.jpg", alt:"Remote coastline under a vivid night sky", caption:"The Beyond — the Unnamed Shore", tone:"beyond" } }
  ],
  hotspots: [
    { name:"The Landing", x:22, y:70, world:"The Within", text:"Arrival by sea-glider into a silent harbour of dark stone. Your luggage is already in your room." },
    { name:"Mirror Court", x:40, y:46, world:"The Within", text:"A walled garden of black pools. At dusk the glass pavilions double themselves." },
    { name:"Cloud Stair", x:62, y:24, world:"The Above", text:"Four hundred steps cut into the cliff, ending at the Aerie residences." },
    { name:"The Long Terrace", x:78, y:44, world:"The Above", text:"A 90-metre terrace above the clouds, where dinner is served at altitude." },
    { name:"Unnamed Shore", x:86, y:78, world:"The Beyond", text:"A pale beach reached only at low tide. Stargazing begins an hour after sunset." }
  ],
  residences: [
    { id:"aerie-nine", name:"Aerie Nine", world:"The Above", tone:"above", guests:"2–4", size:"310 m²", feature:"Cantilevered terrace over the cliff",
      summary:"A concrete ribbon cantilevered 40 metres over the drop, with a floor of glass and a bed that faces the weather.",
      description:"Aerie Nine is the highest residence at ELYSIAN. Three rooms are arranged along a single curved wall, each opening to the terrace. A heated plunge pool is cut flush with the edge, so the horizon and the water seem to be one surface.",
      images:[ { file:"residences/aerie-nine-1.jpg", alt:"Aerie Nine exterior at dawn", caption:"Aerie Nine at dawn", tone:"above" },
               { file:"residences/aerie-nine-2.jpg", alt:"Bedroom with floor-to-ceiling glass", caption:"The bedroom wall", tone:"above" },
               { video:"videos/aerie-nine-tour.mp4", poster:"posters/aerie-nine-tour.jpg", caption:"Film: walking the terrace", tone:"above" } ] },
    { id:"still-court", name:"The Still Court", world:"The Within", tone:"within", guests:"2–6", size:"420 m²", feature:"Private reflecting pool and walled garden",
      summary:"Four glass pavilions around one black pool. Nothing moves unless you decide it should.",
      description:"The Still Court is built around a single rule: silence. Pavilions connect through a covered colonnade, and the garden is planted with moss, fern and night-blooming white flowers. A resident gardener will tell you what is flowering that evening.",
      images:[ { file:"residences/still-court-1.jpg", alt:"Glass pavilions around a black pool", caption:"The pool at dusk", tone:"within" },
               { file:"residences/still-court-2.jpg", alt:"Moss garden path", caption:"The moss path", tone:"within" } ] },
    { id:"lowtide-house", name:"Lowtide House", world:"The Beyond", tone:"beyond", guests:"2–4", size:"260 m²", feature:"Direct access to the Unnamed Shore",
      summary:"A low house of sea-glass and pale timber, half buried in the dunes above an empty beach.",
      description:"Lowtide House appears from the shore only as a line. Inside, the ceilings open to the sky through a long skylight, so you sleep beneath the stars with the temperature of your choosing.",
      images:[ { file:"residences/lowtide-1.jpg", alt:"Lowtide House in the dunes at dusk", caption:"Lowtide House at dusk", tone:"beyond" },
               { file:"residences/lowtide-2.jpg", alt:"Skylit bedroom", caption:"The skylit room", tone:"beyond" } ] },
    { id:"glass-orchard", name:"The Glass Orchard", world:"The Within", tone:"within", guests:"4–8", size:"520 m²", feature:"Conservatory of fruit trees under glass",
      summary:"A conservatory for eight, grown around thirty citrus and fig trees under a glass vault.",
      description:"The Glass Orchard is for those who arrive together. Meals are gathered from the trees and served beneath them. Each bedroom opens onto its own planted court.",
      images:[ { file:"residences/glass-orchard-1.jpg", alt:"Glass vault over fruit trees", caption:"Under the vault", tone:"within" } ] }
  ],
  experiences: [
    { name:"Dinner Above the Clouds", world:"The Above", text:"A single table on the Long Terrace, eight courses timed to the light.", media:{ video:"videos/dinner-above.mp4", poster:"posters/dinner-above.jpg", caption:"Film: dinner above the clouds", tone:"above" } },
    { name:"Night Swim in the Mirror Court", world:"The Within", text:"After midnight the black pools are lit from below, and only you are in them.", media:{ file:"experiences/night-swim.jpg", alt:"Illuminated pool at night", caption:"The Mirror Court after midnight", tone:"within" } },
    { name:"Low Tide Crossing", world:"The Beyond", text:"Walk the sand causeway to the Unnamed Shore with a guide and a lantern.", media:{ file:"experiences/low-tide.jpg", alt:"Sand causeway at dusk", caption:"The crossing", tone:"beyond" } },
    { name:"Star Reading", world:"The Beyond", text:"A resident astronomer maps constellations that exist only here.", media:{ video:"videos/star-reading.mp4", poster:"posters/star-reading.jpg", caption:"Film: star reading", tone:"beyond" } }
  ],
  gallery: [
    { file:"gallery/g01.jpg", alt:"Cliff edge in cloud", caption:"Cliff edge", tone:"above", world:"above" },
    { file:"gallery/g02.jpg", alt:"Black pool and glass", caption:"Black pool", tone:"within", world:"within" },
    { file:"gallery/g03.jpg", alt:"Night coast", caption:"Night coast", tone:"beyond", world:"beyond" },
    { file:"gallery/g04.jpg", alt:"Terrace at dawn", caption:"Terrace at dawn", tone:"above", world:"above" },
    { video:"videos/gallery-film.mp4", poster:"posters/gallery-film.jpg", caption:"Film: mist over the island", tone:"beyond", world:"beyond" },
    { file:"gallery/g06.jpg", alt:"Moss garden", caption:"Moss garden", tone:"within", world:"within" },
    { file:"gallery/g07.jpg", alt:"Stairway in cliff", caption:"The Cloud Stair", tone:"above", world:"above" },
    { file:"gallery/g08.jpg", alt:"Empty beach, stars", caption:"The Unnamed Shore", tone:"beyond", world:"beyond" },
    { file:"gallery/g09.jpg", alt:"Orchard under glass", caption:"Orchard", tone:"within", world:"within" }
  ],
  philosophy: [
    ["Build less, mean more.", "Every residence has one idea and no clutter. If a thing does not deepen the stay, it is removed."],
    ["Let the place speak first.", "Architecture follows the cliff, the water and the dark. We never flatten a landscape to fit a plan."],
    ["Privacy is the luxury.", "No lobbies, no crowds, no schedule. You see staff only when you ask for them."],
    ["Time is the material.", "Meals, tides and light set the rhythm. Clocks are optional."]
  ],
  notice: "ELYSIAN is a fictional destination concept created for design and portfolio purposes. It does not exist and no bookings can be made."
};
