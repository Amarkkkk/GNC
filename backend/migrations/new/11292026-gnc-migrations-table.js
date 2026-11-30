"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const timestamp = {
            created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal("CURRENT_TIMESTAMP") },
            updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal("CURRENT_TIMESTAMP") }
        };

        await queryInterface.createTable("buildings", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            name: { type: Sequelize.STRING, allowNull: false },
            description: { type: Sequelize.TEXT, allowNull: true },
            ...timestamp
        });

        await queryInterface.createTable("teachers", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            full_name: { type: Sequelize.STRING(150), allowNull: false },
            is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
            ...timestamp
        });

        await queryInterface.createTable("floors", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            building_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "buildings", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            name: { type: Sequelize.STRING(150), allowNull: false },
            number: { type: Sequelize.INTEGER, allowNull: false },
            ...timestamp
        });

        await queryInterface.createTable("map_layers", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            floor_id: {
                type: Sequelize.INTEGER, allowNull: true,
                references: { model: "floors", key: "id" },
                onUpdate: "CASCADE", onDelete: "SET NULL"
            },
            description: { type: Sequelize.TEXT, allowNull: true },
            layer_name: { type: Sequelize.STRING(150), allowNull: false },
            layer_type: { type: Sequelize.ENUM("outdoor", "indoor"), allowNull: false, defaultValue: "indoor" },
            map_image: { type: Sequelize.TEXT, allowNull: false },
            height: { type: Sequelize.INTEGER, allowNull: false },
            width: { type: Sequelize.INTEGER, allowNull: false },
            ...timestamp
        });

        await queryInterface.createTable("map_nodes", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            map_layer_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "map_layers", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            x: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
            y: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
            node_type: { type: Sequelize.STRING(50), allowNull: false },
            ...timestamp
        });

        await queryInterface.createTable("places", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            node_id: {
                type: Sequelize.INTEGER, allowNull: true,
                references: { model: "map_nodes", key: "id" },
                onUpdate: "CASCADE", onDelete: "SET NULL"
            },
            floor_id: {
                type: Sequelize.INTEGER, allowNull: true,
                references: { model: "floors", key: "id" },
                onUpdate: "CASCADE", onDelete: "SET NULL"
            },
            place_name: { type: Sequelize.STRING(150), allowNull: false },
            category: { type: Sequelize.STRING(100), allowNull: false },
            description: { type: Sequelize.TEXT, allowNull: true },
            arrival_radius: { type: Sequelize.DECIMAL(8, 2), allowNull: false, defaultValue: 5 },
            latitude: { type: Sequelize.DECIMAL(10, 7), allowNull: true },
            longitude: { type: Sequelize.DECIMAL(10, 7), allowNull: true },
            ...timestamp
        });

        await queryInterface.createTable("map_edges", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            from_node_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "map_nodes", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            to_node_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "map_nodes", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            distance: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
            path_type: { type: Sequelize.STRING(50), allowNull: false },
            is_bidirectional: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
            ...timestamp
        });

        await queryInterface.createTable("building_entrances", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            building_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "buildings", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            place_id: {
                type: Sequelize.INTEGER, allowNull: true,
                references: { model: "places", key: "id" },
                onUpdate: "CASCADE", onDelete: "SET NULL"
            },
            floor_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "floors", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            outdoor_node_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "map_nodes", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            indoor_node_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "map_nodes", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            entrance_name: { type: Sequelize.ENUM("main entrance", "side entrance"), allowNull: false },
            is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
            ...timestamp
        });

        await queryInterface.createTable("floor_connections", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            building_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "buildings", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            from_floor_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "floors", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            from_node_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "map_nodes", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            to_floor_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "floors", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            to_node_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "map_nodes", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            connection_type: { type: Sequelize.ENUM("stairs", "ramp"), allowNull: false, defaultValue: "stairs" },
            distance: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
            is_bidirectional: { type: Sequelize.BOOLEAN, allowNull: false },
            is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
            ...timestamp
        });

        await queryInterface.createTable("user_sessions", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            session_token_hash: { type: Sequelize.STRING(64), allowNull: false, unique: true },
            display_name: { type: Sequelize.STRING(100), allowNull: true },
            user_type: {
                type: Sequelize.ENUM("anonymous", "student", "teacher", "visitor", "parent", "personnel"),
                allowNull: false, defaultValue: "anonymous"
            },
            status: { type: Sequelize.ENUM("active", "inactive", "ended"), allowNull: false, defaultValue: "active" },
            destination_id: {
                type: Sequelize.INTEGER, allowNull: true,
                references: { model: "places", key: "id" },
                onUpdate: "CASCADE", onDelete: "SET NULL"
            },
            // Injected by the Teacher/User_Session association in src/models/index.js.
            teacher_id: {
                type: Sequelize.INTEGER, allowNull: true,
                references: { model: "teachers", key: "id" },
                onUpdate: "CASCADE", onDelete: "SET NULL"
            },
            current_latitude: { type: Sequelize.DECIMAL(10, 7), allowNull: true },
            current_longitude: { type: Sequelize.DECIMAL(10, 7), allowNull: true },
            location_accuracy: { type: Sequelize.DECIMAL(8, 2), allowNull: true },
            location_updated_at: { type: Sequelize.DATE, allowNull: true },
            started_at: { type: Sequelize.DATE, allowNull: false },
            last_seen_at: { type: Sequelize.DATE, allowNull: false },
            ended_at: { type: Sequelize.DATE, allowNull: true },
            destination_reached_at: { type: Sequelize.DATE, allowNull: true },
            // User_Session model has timestamps:true without underscored:true.
            created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal("CURRENT_TIMESTAMP") },
            updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal("CURRENT_TIMESTAMP") }
        });

        await queryInterface.createTable("navigation_logs", {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
            session_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "user_sessions", key: "id" },
                onUpdate: "CASCADE", onDelete: "CASCADE"
            },
            destination_id: {
                type: Sequelize.INTEGER, allowNull: false,
                references: { model: "places", key: "id" },
                onUpdate: "CASCADE", onDelete: "RESTRICT"
            },
            status: { type: Sequelize.ENUM("ongoing", "completed", "abandoned"), allowNull: false, defaultValue: "ongoing" },
            started_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal("CURRENT_TIMESTAMP") },
            completed_at: { type: Sequelize.DATE, allowNull: true },
            ended_at: { type: Sequelize.DATE, allowNull: true },
            created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal("CURRENT_TIMESTAMP") },
            updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal("CURRENT_TIMESTAMP") }
        });

        await queryInterface.addIndex("floors", ["building_id"]);
        await queryInterface.addIndex("map_layers", ["floor_id"]);
        await queryInterface.addIndex("map_nodes", ["map_layer_id"]);
        await queryInterface.addIndex("places", ["node_id"]);
        await queryInterface.addIndex("places", ["floor_id"]);
        await queryInterface.addIndex("map_edges", ["from_node_id"]);
        await queryInterface.addIndex("map_edges", ["to_node_id"]);
        await queryInterface.addIndex("building_entrances", ["building_id"]);
        await queryInterface.addIndex("floor_connections", ["building_id"]);
        await queryInterface.addIndex("user_sessions", ["status"]);
        await queryInterface.addIndex("navigation_logs", ["session_id"]);
        await queryInterface.addIndex("navigation_logs", ["destination_id"]);
        await queryInterface.addIndex("navigation_logs", ["status"]);
    },

    async down(queryInterface) {
        await queryInterface.dropTable("navigation_logs");
        await queryInterface.dropTable("user_sessions");
        await queryInterface.dropTable("floor_connections");
        await queryInterface.dropTable("building_entrances");
        await queryInterface.dropTable("map_edges");
        await queryInterface.dropTable("places");
        await queryInterface.dropTable("map_nodes");
        await queryInterface.dropTable("map_layers");
        await queryInterface.dropTable("floors");
        await queryInterface.dropTable("teachers");
        await queryInterface.dropTable("buildings");

        await queryInterface.sequelize.query(`
            DROP TYPE IF EXISTS "enum_navigation_logs_status";
            DROP TYPE IF EXISTS "enum_user_sessions_status";
            DROP TYPE IF EXISTS "enum_user_sessions_user_type";
            DROP TYPE IF EXISTS "enum_floor_connections_connection_type";
            DROP TYPE IF EXISTS "enum_building_entrances_entrance_name";
            DROP TYPE IF EXISTS "enum_map_layers_layer_type";
        `);
    }
};
