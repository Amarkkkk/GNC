const {
    Building_Entrance,
    Buildings,
    Floor,
    Map_Layers,
    Map_Nodes,
    Place
} = require("../models");

const nearestNodeTo = (nodes, x, y) => nodes.reduce((nearest, node) => {
    const distance = Math.hypot(
        Number(node.x) - x,
        Number(node.y) - y
    );

    return !nearest || distance < nearest.distance
        ? { node, distance }
        : nearest;
}, null)?.node;

const seedGosecoEntrances = async () => {
    const building = await Buildings.findOne({
        where: { name: "Goseco Hall" }
    });

    if (!building) {
        console.warn("Skipping Goseco entrance setup: building was not found.");
        return;
    }

    const floor = await Floor.findOne({
        where: { building_id: building.id, number: 1 }
    });

    const places = await Promise.all([
        Place.findOne({ where: { place_name: "Goseco Hall - Entrance 1" } }),
        Place.findOne({ where: { place_name: "Goseco Hall - Entrance 2" } })
    ]);

    if (!floor || places.some(place => !place?.node_id)) {
        console.warn(
            "Skipping Goseco entrance setup: first-floor or GPS entrance data is missing."
        );
        return;
    }

    const floorLayer = await Map_Layers.findOne({
        where: { floor_id: floor.id }
    });

    if (!floorLayer) {
        console.warn(
            "Skipping Goseco entrance setup: first-floor map layer was not found."
        );
        return;
    }

    const stairs = await Map_Nodes.findAll({
        where: {
            map_layer_id: floorLayer.id,
            node_type: "up stairs"
        }
    });

    if (stairs.length === 0) {
        console.warn(
            "Skipping Goseco entrance setup: no first-floor stair nodes were found."
        );
        return;
    }

    const entranceMappings = [
        {
            place: places[0],
            entranceName: "main entrance",
            // These GPS points are on the west side; map them to the nearest west-side stairs.
            x: 0,
            y: Number(floorLayer.height)
        },
        {
            place: places[1],
            entranceName: "side entrance",
            x: 0,
            y: 0
        }
    ];

    for (const mapping of entranceMappings) {
        const indoorNode = nearestNodeTo(
            stairs,
            mapping.x,
            mapping.y
        );

        const [, created] = await Building_Entrance.findOrCreate({
            where: {
                building_id: building.id,
                place_id: mapping.place.id
            },
            defaults: {
                building_id: building.id,
                place_id: mapping.place.id,
                floor_id: floor.id,
                outdoor_node_id: mapping.place.node_id,
                indoor_node_id: indoorNode.id,
                entrance_name: mapping.entranceName,
                is_active: true
            }
        });

        if (created) {
            console.log(
                `Added approximate Goseco ${mapping.entranceName} mapping to stair node ${indoorNode.id}.`
            );
        }
    }
};

module.exports = seedGosecoEntrances;
