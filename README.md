# Chitra — The Indian Painting Atlas

Chitra is a growing visual catalog of Indian painting traditions. Explore the interactive map of India's states and union territories, browse artwork by region, or search by tradition or technique. Each entry includes an on-site summary, making notes, credited video links, and artwork credits.

**Live website:** [https://bluemaxdj.github.io/chitra-painting-atlas/](https://bluemaxdj.github.io/chitra-painting-atlas/)

## Run locally

From the project directory:

```sh
python3 -m http.server 5173 --bind 0.0.0.0
```

Open [localhost:5173](http://localhost:5173). There are no dependencies to install or build steps. The directory can also be published as a static site on any host. If you have Node installed, run `node --test` to check the catalog, search, and local artwork assets.

## Add a tradition

Add a record to `catalog.js`, its matching WebP artwork to `assets/art/`, and its map associations, process notes, and credited videos to `traditions.js`. Include the image’s original source, creator or photographer, license, descriptive alt text, and a reference for further reading. Use direct video links and distinguish demonstrations from interviews, modern studies, or historical context.

The map uses approximate geometries adapted from [geoBoundaries / DataMeet](https://www.geoboundaries.org/api/current/gbOpen/IND/ADM1/) ([CC BY 2.5 IN](https://creativecommons.org/licenses/by/2.5/in/)). To regenerate `india-map-data.js`, download the simplified ADM1 GeoJSON from that source and run `python3 tools/project-map.py path/to/geoBoundaries-IND-ADM1_simplified.geojson` with Shapely installed. Map associations are selected places connected with the traditions, not exclusive origins.
