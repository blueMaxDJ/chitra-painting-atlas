"""Generate the site's compact SVG geometry from geoBoundaries India ADM1 GeoJSON.

Usage: python3 tools/project-map.py geoBoundaries-IND-ADM1_simplified.geojson
Requires Shapely only when regenerating the checked-in geometry.
"""

import json
import math
import sys
from pathlib import Path

from shapely.geometry import shape

SOURCE = "https://www.geoboundaries.org/api/current/gbOpen/IND/ADM1/"
NAMES = {
    "AN": "Andaman and Nicobar Islands",
    "DL": "Delhi",
    "JK": "Jammu and Kashmir",
}


def project(lon, lat):
    """Approximate the outline with a local equirectangular projection."""
    return round(39 + (lon - 68) * 17 * math.cos(math.radians(24)), 1), round(31 + (37.2 - lat) * 17, 1)


def ring_path(ring):
    points = [project(x, y) for x, y in ring.coords[:-1]]
    return "M" + "L".join(f"{x:g} {y:g}" for x, y in points) + "Z"


source = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
states = []
for feature in source["features"]:
    props = feature["properties"]
    code = props["shapeISO"].removeprefix("IN-")
    geometry = shape(feature["geometry"]).simplify(0.027, preserve_topology=True)
    polygons = list(geometry.geoms) if geometry.geom_type == "MultiPolygon" else [geometry]
    polygons.sort(key=lambda polygon: polygon.area, reverse=True)
    largest = polygons[0]
    point = largest.representative_point()
    tiny = []
    if largest.area < 0.3:
        for polygon in polygons:
            if polygon.area < 0.0002 and tiny:
                break
            center = polygon.representative_point()
            candidate = project(center.x, center.y)
            if all(math.dist(candidate, existing) > 7 for existing in tiny):
                tiny.append(candidate)
    states.append({
        "id": code,
        "name": NAMES.get(code, props["shapeName"]),
        "point": project(point.x, point.y),
        "tiny": tiny,
        "path": "".join(ring_path(ring) for polygon in polygons if polygon.area > 0.004 or polygon == largest or tiny
                        for ring in [polygon.exterior, *polygon.interiors]),
    })

states.sort(key=lambda state: state["name"])
target = Path(__file__).resolve().parents[1] / "india-map-data.js"
with target.open("w", encoding="utf-8") as file:
    file.write(f"// Simplified and projected from {SOURCE} (geoBoundaries / DataMeet, CC BY 2.5 IN).\n")
    file.write("export const indiaStates = [\n")
    for state in states:
        file.write(f"  {json.dumps(state, ensure_ascii=False, separators=(',', ':'))},\n")
    file.write("];\n")
