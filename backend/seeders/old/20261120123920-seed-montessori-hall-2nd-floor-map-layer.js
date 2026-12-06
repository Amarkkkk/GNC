
"use strict";

const { QueryTypes } = require("sequelize");

module.exports = {
    async up(queryInterface) {
        const sequelize = queryInterface.sequelize;

        const transaction = await sequelize.transaction();

        // --------------------------------------------------
        // 1. GOSECO HALL - FIRST FLOOR NODES
        // --------------------------------------------------

        const gosecoFirstFloorNodes = [
            { x: 8, y: 423, node_type: "up stairs" },
            { x: 22, y: 386, node_type: "intersection" },
            { x: 22, y: 358, node_type: "intersection" },
            { x: 56, y: 352, node_type: "intersection" },
            { x: 58, y: 375, node_type: "GH101" },
            { x: 114, y: 348, node_type: "intersection" },
            { x: 117, y: 374, node_type: "102" },
            { x: 176, y: 349, node_type: "intersection" },
            { x: 180, y: 372, node_type: "GH103" },
            { x: 236, y: 351, node_type: "intersection" },
            { x: 238, y: 373, node_type: "GH104" },
            { x: 296, y: 350, node_type: "intersection" },
            { x: 297, y: 373, node_type: "GH105" },
            { x: 388, y: 354, node_type: "intersection" },
            { x: 400, y: 399, node_type: "intersection" },
            { x: 382, y: 400, node_type: "GH106" },
            { x: 439, y: 355, node_type: "up stairs" },
            { x: 458, y: 375, node_type: "intersection" },
            { x: 391, y: 394, node_type: "intersection" },
            { x: 414, y: 293, node_type: "GH107" },
            { x: 395, y: 243, node_type: "intersection" },
            { x: 417, y: 243, node_type: "GH108" },
            { x: 399, y: 196, node_type: "intersection" },
            { x: 416, y: 196, node_type: "109" },
            { x: 400, y: 154, node_type: "intersection" },
            { x: 416, y: 149, node_type: "GH 110" },
            { x: 398, y: 96, node_type: "intersection" },
            { x: 80, y: 445, node_type: "up stairs" },
            { x: 400, y: 62, node_type: "GH111" },
            { x: 340, y: 83, node_type: "intersection" },
            { x: 341, y: 62, node_type: "GH112" },
            { x: 282, y: 84, node_type: "intersection" },
            { x: 282, y: 61, node_type: "GH113" },
            { x: 216, y: 83, node_type: "intersection" },
            { x: 219, y: 61, node_type: "GH114" },
            { x: 164, y: 83, node_type: "intersection" },
            { x: 165, y: 61, node_type: "GH115" },
            { x: 99, y: 85, node_type: "intersection" },
            { x: 103, y: 62, node_type: "GH116" },
            { x: 45, y: 82, node_type: "intersection" },
            { x: 47, y: 63, node_type: "GH117" },
            { x: 9, y: 80, node_type: "intersection" },
            { x: 11, y: 27, node_type: "up stairs" }
        ];

        // --------------------------------------------------
        // 2. GOSECO HALL - SECOND FLOOR NODES
        // --------------------------------------------------

        const gosecoSecondFloorNodes = [
            { x: 12, y: 18, node_type: "up stairs" },
            { x: 24, y: 36, node_type: "down stairs" },
            { x: 14, y: 89, node_type: "intersection" },
            { x: 53, y: 70, node_type: "GH218" },
            { x: 79, y: 89, node_type: "intersection" },
            { x: 92, y: 68, node_type: "GH217" },
            { x: 139, y: 92, node_type: "intersection" },
            { x: 139, y: 69, node_type: "GH216" },
            { x: 117, y: 90, node_type: "intersection" },
            { x: 222, y: 93, node_type: "intersection" },
            { x: 213, y: 70, node_type: "GH215" },
            { x: 266, y: 90, node_type: "intersection" },
            { x: 253, y: 69, node_type: "GH214" },
            { x: 315, y: 95, node_type: "intersection" },
            { x: 326, y: 70, node_type: "GH213" },
            { x: 366, y: 96, node_type: "intersection" },
            { x: 359, y: 67, node_type: "GH212" },
            { x: 414, y: 97, node_type: "intersection" },
            { x: 417, y: 70, node_type: "GUIDANCE OFFICE" },
            { x: 444, y: 87, node_type: "intersection" },
            { x: 483, y: 68, node_type: "up stairs" },
            { x: 484, y: 86, node_type: "down stairs" },
            { x: 411, y: 146, node_type: "intersection" },
            { x: 457, y: 432, node_type: "MALE CR" },
            { x: 438, y: 134, node_type: "FACULTY OFFICE" },
            { x: 411, y: 245, node_type: "intersection" },
            { x: 434, y: 260, node_type: "HS LIBRARY" },
            { x: 414, y: 320, node_type: "intersection" },
            { x: 436, y: 317, node_type: "HS LIBRARY 2ND ENTRANCE" },
            { x: 411, y: 383, node_type: "intersection" },
            { x: 471, y: 376, node_type: "up stairs" },
            { x: 486, y: 401, node_type: "down stairs" },
            { x: 378, y: 371, node_type: "intersection" },
            { x: 353, y: 395, node_type: "FACULTY OFFICE" },
            { x: 321, y: 369, node_type: "intersection" },
            { x: 291, y: 396, node_type: "SCOOL SUPPLIES" },
            { x: 268, y: 371, node_type: "intersection" },
            { x: 251, y: 395, node_type: "TESTING OFFICE" },
            { x: 209, y: 369, node_type: "intersection" },
            { x: 187, y: 394, node_type: "GUIDANCE OFFICE" },
            { x: 133, y: 369, node_type: "intersection" },
            { x: 148, y: 392, node_type: "ALUMNI OFFICE" },
            { x: 63, y: 367, node_type: "intersection" },
            { x: 90, y: 395, node_type: "INTER OFFICE" },
            { x: 25, y: 368, node_type: "intersection" },
            { x: 26, y: 395, node_type: "intersection" },
            { x: 33, y: 421, node_type: "intersection" },
            { x: 33, y: 444, node_type: "up stairs" },
            { x: 13, y: 436, node_type: "down stairs" }
        ];

        // --------------------------------------------------
        // 3. MONTESSORI - SECOND FLOOR NODES
        // --------------------------------------------------

        const montessoriSecondFloorNodes = [
            { x: 60, y: 30, node_type: "up stairs" },
            { x: 19, y: 25, node_type: "intersection" },
            { x: 16, y: 48, node_type: "entrance" },
            { x: 55, y: 66, node_type: "female cr" },
            { x: 16, y: 90, node_type: "intersection" },
            { x: 37, y: 99, node_type: "montessori office" },
            { x: 10, y: 117, node_type: "intersection" },
            { x: 38, y: 141, node_type: "BH209" },
            { x: 12, y: 167, node_type: "intersection" },
            { x: 37, y: 171, node_type: "BH208" },
            { x: 12, y: 211, node_type: "intersection" },
            { x: 35, y: 213, node_type: "BH207" },
            { x: 13, y: 254, node_type: "intersection" },
            { x: 36, y: 250, node_type: "BH206" },
            { x: 14, y: 277, node_type: "intersection" },
            { x: 38, y: 269, node_type: "BH205" },
            { x: 14, y: 306, node_type: "intersection" },
            { x: 38, y: 302, node_type: "BH204" },
            { x: 12, y: 347, node_type: "intersection" },
            { x: 38, y: 351, node_type: "BH203" },
            { x: 10, y: 389, node_type: "intersection" },
            { x: 38, y: 381, node_type: "BH202" },
            { x: 14, y: 422, node_type: "intersection" },
            { x: 37, y: 413, node_type: "BH201" },
            { x: 13, y: 455, node_type: "intersection" },
            { x: 49, y: 448, node_type: "male cr" },
            { x: 16, y: 481, node_type: "intersection" },
            { x: 44, y: 478, node_type: "up stairs" },
            { x: 81, y: 481, node_type: "intersection" },
            { x: 58, y: 497, node_type: "down stairs" }
        ];

        // --------------------------------------------------
        // 4. MONTESSORI - THIRD FLOOR NODES
        // --------------------------------------------------

        const montessoriThirdFloorNodes = [
            { x: 83, y: 29, node_type: "up stairs" },
            { x: 83, y: 12, node_type: "intersection" },
            { x: 64, y: 15, node_type: "down stairs" },
            { x: 62, y: 46, node_type: "entrance" },
            { x: 22, y: 53, node_type: "intersection" },
            { x: 19, y: 98, node_type: "intersection" },
            { x: 14, y: 135, node_type: "intersection" },
            { x: 38, y: 135, node_type: "BH309" },
            { x: 12, y: 174, node_type: "intersection" },
            { x: 27, y: 163, node_type: "BH308" },
            { x: 16, y: 206, node_type: "intersection" },
            { x: 37, y: 201, node_type: "BH307" },
            { x: 15, y: 235, node_type: "intersection" },
            { x: 36, y: 239, node_type: "BH306" },
            { x: 12, y: 275, node_type: "intersection" },
            { x: 38, y: 270, node_type: "BH305" },
            { x: 12, y: 307, node_type: "intersection" },
            { x: 37, y: 307, node_type: "BH304" },
            { x: 12, y: 352, node_type: "intersection" },
            { x: 36, y: 351, node_type: "BH303" },
            { x: 14, y: 392, node_type: "intersection" },
            { x: 38, y: 387, node_type: "BH302" },
            { x: 12, y: 436, node_type: "intersection" },
            { x: 52, y: 437, node_type: "BH301" },
            { x: 12, y: 459, node_type: "intersection" },
            { x: 13, y: 499, node_type: "intersection" },
            { x: 36, y: 481, node_type: "down stairs" },
            { x: 80, y: 479, node_type: "intersection" },
            { x: 59, y: 500, node_type: "up stairs" }
        ];

        // --------------------------------------------------
        // 5. MAP LAYER CONFIGURATIONS
        // --------------------------------------------------

        const layerConfigs = [
            {
                buildingName: "Goseco Hall",
                floorNumber: 1,
                layerName: "Goseco Hall - 1st Floor",
                description: "Indoor map of Goseco Hall 1st Floor",
                mapImage:
                    "/maps/Builing/Goseco%20Hall/GOSECO_HALL_1st_floor.png",
                nodes: gosecoFirstFloorNodes
            },
            {
                buildingName: "Goseco Hall",
                floorNumber: 2,
                layerName: "Goseco Hall - 2nd Floor",
                description: "Indoor map of Goseco Hall 2nd Floor",
                mapImage:
                    "/maps/Builing/Goseco%20Hall/GOSECO_HALL_2nd_floor.png",
                nodes: gosecoSecondFloorNodes
            },
            {
                buildingName: "Montessori",
                floorNumber: 2,
                layerName: "Montessori - 2nd Floor",
                description: "Indoor map of Montessori 2nd Floor",
                mapImage:
                    "/maps/Builing/Montessori%20Hall/MONTESSORI_HALL_2nd_floor.png",
                nodes: montessoriSecondFloorNodes
            },
            {
                buildingName: "Montessori",
                floorNumber: 3,
                layerName: "Montessori - 3rd Floor",
                description: "Indoor map of Montessori 3rd Floor",
                mapImage:
                    "/maps/Builing/Montessori%20Hall/MONTESSORI_HALL_3rd_floor.png",
                nodes: montessoriThirdFloorNodes
            }
        ];

        // --------------------------------------------------
        // 6. NORMALIZE NODE TYPES
        // --------------------------------------------------

        const normalizeNodeType = (nodeType) => {
            const value = String(nodeType).trim();

            const lowerValue = value.toLowerCase();

            if (lowerValue === "up stairs" || lowerValue === "upstairs") {
                return "up stairs";
            }

            if (
                lowerValue === "down stairs" ||
                lowerValue === "downstairs"
            ) {
                return "down stairs";
            }

            if (lowerValue === "intersection") {
                return "intersection";
            }

            return value;
        };

        try {
            let totalInserted = 0;
            let totalUpdated = 0;

            // --------------------------------------------------
            // 7. PROCESS EACH BUILDING AND FLOOR
            // --------------------------------------------------

            for (const config of layerConfigs) {
                console.log(
                    `\nProcessing ${config.buildingName} - Floor ${config.floorNumber}`
                );

                // Find building
                const [building] = await sequelize.query(
                    `
                    SELECT id
                    FROM buildings
                    WHERE LOWER(TRIM(name)) = LOWER(TRIM(:buildingName))
                    LIMIT 1
                    `,
                    {
                        replacements: {
                            buildingName: config.buildingName
                        },
                        type: QueryTypes.SELECT,
                        transaction
                    }
                );

                if (!building) {
                    throw new Error(
                        `Building not found: ${config.buildingName}`
                    );
                }

                // Find floor
                const [floor] = await sequelize.query(
                    `
                    SELECT id
                    FROM floors
                    WHERE building_id = :buildingId
                    AND number = :floorNumber
                    LIMIT 1
                    `,
                    {
                        replacements: {
                            buildingId: building.id,
                            floorNumber: config.floorNumber
                        },
                        type: QueryTypes.SELECT,
                        transaction
                    }
                );

                if (!floor) {
                    throw new Error(
                        `Floor ${config.floorNumber} not found for ${config.buildingName}`
                    );
                }

                // Find existing map layer
                let [mapLayer] = await sequelize.query(
                    `
                    SELECT id
                    FROM map_layes
                    WHERE floor_id = :floorId
                    AND layer_name = :layerName
                    LIMIT 1
                    `,
                    {
                        replacements: {
                            floorId: floor.id,
                            layerName: config.layerName
                        },
                        type: QueryTypes.SELECT,
                        transaction
                    }
                );

                const now = new Date();

                // Create or update map layer
                if (mapLayer) {
                    await sequelize.query(
                        `
                        UPDATE map_layes
                        SET
                            description = :description,
                            map_image = :mapImage,
                            layer_type = 'indoor',
                            updated_at = :updatedAt
                        WHERE id = :layerId
                        `,
                        {
                            replacements: {
                                description: config.description,
                                mapImage: config.mapImage,
                                updatedAt: now,
                                layerId: mapLayer.id
                            },
                            transaction
                        }
                    );

                    console.log(`Updated map layer: ${config.layerName}`);
                } else {
                    await sequelize.query(
                        `
                        INSERT INTO map_layes
                        (
                            floor_id,
                            description,
                            layer_name,
                            map_image,
                            layer_type,
                            created_at,
                            updated_at
                        )
                        VALUES
                        (
                            :floorId,
                            :description,
                            :layerName,
                            :mapImage,
                            'indoor',
                            :createdAt,
                            :updatedAt
                        )
                        `,
                        {
                            replacements: {
                                floorId: floor.id,
                                description: config.description,
                                layerName: config.layerName,
                                mapImage: config.mapImage,
                                createdAt: now,
                                updatedAt: now
                            },
                            transaction
                        }
                    );

                    [mapLayer] = await sequelize.query(
                        `
                        SELECT id
                        FROM map_layes
                        WHERE floor_id = :floorId
                        AND layer_name = :layerName
                        ORDER BY id DESC
                        LIMIT 1
                        `,
                        {
                            replacements: {
                                floorId: floor.id,
                                layerName: config.layerName
                            },
                            type: QueryTypes.SELECT,
                            transaction
                        }
                    );

                    if (!mapLayer) {
                        throw new Error(
                            `Could not retrieve created map layer: ${config.layerName}`
                        );
                    }

                    console.log(`Created map layer: ${config.layerName}`);
                }

                // --------------------------------------------------
                // 8. GET EXISTING NODES FOR THIS MAP LAYER
                // --------------------------------------------------

                const existingNodes = await sequelize.query(
                    `
                    SELECT id, x, y, node_type
                    FROM map_nodes
                    WHERE map_layer_id = :mapLayerId
                    `,
                    {
                        replacements: {
                            mapLayerId: mapLayer.id
                        },
                        type: QueryTypes.SELECT,
                        transaction
                    }
                );

                // Identify existing nodes using their coordinates
                const existingNodeMap = new Map();

                for (const node of existingNodes) {
                    existingNodeMap.set(
                        `${Number(node.x)}-${Number(node.y)}`,
                        node
                    );
                }

                const nodesToInsert = [];

                // --------------------------------------------------
                // 9. INSERT OR UPDATE NODES
                // --------------------------------------------------

                for (const node of config.nodes) {
                    const nodeType = normalizeNodeType(node.node_type);

                    const key = `${node.x}-${node.y}`;

                    const existingNode = existingNodeMap.get(key);

                    if (existingNode) {
                        await sequelize.query(
                            `
                            UPDATE map_nodes
                            SET
                                node_type = :nodeType,
                                updated_at = :updatedAt
                            WHERE id = :nodeId
                            `,
                            {
                                replacements: {
                                    nodeType,
                                    updatedAt: now,
                                    nodeId: existingNode.id
                                },
                                transaction
                            }
                        );

                        totalUpdated++;
                    } else {
                        nodesToInsert.push({
                            map_layer_id: mapLayer.id,
                            x: node.x,
                            y: node.y,
                            node_type: nodeType,
                            created_at: now,
                            updated_at: now
                        });
                    }
                }

                // Bulk insert new nodes
                if (nodesToInsert.length > 0) {
                    await queryInterface.bulkInsert(
                        "map_nodes",
                        nodesToInsert,
                        { transaction }
                    );

                    totalInserted += nodesToInsert.length;
                }

                console.log(`Map layer ID: ${mapLayer.id}`);
                console.log(`Nodes provided: ${config.nodes.length}`);
                console.log(`New nodes: ${nodesToInsert.length}`);
                console.log(
                    `Existing nodes checked: ${existingNodes.length}`
                );
            }

            await transaction.commit();

            console.log("\n====================================");
            console.log("MAP SEEDING COMPLETED SUCCESSFULLY");
            console.log("====================================");
            console.log(`Total inserted nodes: ${totalInserted}`);
            console.log(`Total updated nodes: ${totalUpdated}`);
            console.log("Processed map layers: 4");
        } catch (error) {
            await transaction.rollback();

            console.error("\nMAP SEEDING FAILED");
            console.error(error);

            throw error;
        }
    },

    async down(queryInterface) {
        const sequelize = queryInterface.sequelize;

        const transaction = await sequelize.transaction();

        try {
            const layerNames = [
                "GOSECOHALL_1ST_FLOOR",
                "GOSECOHALL_2ND_FLOOR",
                "Montessori - 2nd Floor",
                "Montessori - 3rd Floor"
            ];

            const layers = await sequelize.query(
                `
                SELECT id
                FROM map_layes
                WHERE layer_name IN (:layerNames)
                `,
                {
                    replacements: { layerNames },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );

            const layerIds = layers.map((layer) => layer.id);

            if (layerIds.length > 0) {
                // Delete related edges first if any exist.
                // This seeder does not create edges.
                await sequelize.query(
                    `
                    DELETE FROM map_nodes
                    WHERE map_layer_id IN (:layerIds)
                    `,
                    {
                        replacements: { layerIds },
                        transaction
                    }
                );

                await sequelize.query(
                    `
                    DELETE FROM map_layes
                    WHERE id IN (:layerIds)
                    `,
                    {
                        replacements: { layerIds },
                        transaction
                    }
                );
            }

            await transaction.commit();

            console.log("Goseco Hall and Montessori map nodes removed.");
        } catch (error) {
            await transaction.rollback();
            console.error(error);
            throw error;
        }
    }
};
