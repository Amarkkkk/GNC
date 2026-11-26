
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            // Connect outdoor campus nodes to indoor building entrances.
            await queryInterface.createTable("building_entrances", {
                id: {
                    type: Sequelize.INTEGER,
                    primaryKey: true,
                    autoIncrement: true,
                    allowNull: false
                },
                building_id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    references: {
                        model: "buildings",
                        key: "id"
                    },
                    onUpdate: "CASCADE",
                    onDelete: "CASCADE"
                },
                place_id: {
                    type: Sequelize.INTEGER,
                    allowNull: true,
                    references: {
                        model: "places",
                        key: "id"
                    },
                    onUpdate: "CASCADE",
                    onDelete: "SET NULL"
                },
                floor_id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    references: {
                        model: "floors",
                        key: "id"
                    },
                    onUpdate: "CASCADE",
                    onDelete: "CASCADE"
                },
                entrance_name: {
                    type: Sequelize.STRING(100),
                    allowNull: false
                },
                outdoor_node_id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    references: {
                        model: "map_nodes",
                        key: "id"
                    },
                    onUpdate: "CASCADE",
                    onDelete: "RESTRICT"
                },
                indoor_node_id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    references: {
                        model: "map_nodes",
                        key: "id"
                    },
                    onUpdate: "CASCADE",
                    onDelete: "RESTRICT"
                },
                is_active: {
                    type: Sequelize.BOOLEAN,
                    allowNull: false,
                    defaultValue: true
                },
                created_at: {
                    type: Sequelize.DATE,
                    allowNull: false
                },
                updated_at: {
                    type: Sequelize.DATE,
                    allowNull: false
                }
            }, { transaction });

            // Connect nodes belonging to different floors.
            await queryInterface.createTable("floor_connections", {
                id: {
                    type: Sequelize.INTEGER,
                    primaryKey: true,
                    autoIncrement: true,
                    allowNull: false
                },
                building_id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    references: {
                        model: "buildings",
                        key: "id"
                    },
                    onUpdate: "CASCADE",
                    onDelete: "CASCADE"
                },
                from_floor_id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    references: {
                        model: "floors",
                        key: "id"
                    },
                    onUpdate: "CASCADE",
                    onDelete: "CASCADE"
                },
                from_node_id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    references: {
                        model: "map_nodes",
                        key: "id"
                    },
                    onUpdate: "CASCADE",
                    onDelete: "RESTRICT"
                },
                to_floor_id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    references: {
                        model: "floors",
                        key: "id"
                    },
                    onUpdate: "CASCADE",
                    onDelete: "CASCADE"
                },
                to_node_id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    references: {
                        model: "map_nodes",
                        key: "id"
                    },
                    onUpdate: "CASCADE",
                    onDelete: "RESTRICT"
                },
                connection_type: {
                    type: Sequelize.ENUM("stairs", "elevator", "ramp"),
                    allowNull: false,
                    defaultValue: "stairs"
                },
                distance: {
                    type: Sequelize.DECIMAL(10, 2),
                    allowNull: false
                },
                is_bidirectional: {
                    type: Sequelize.BOOLEAN,
                    allowNull: false,
                    defaultValue: true
                },
                is_active: {
                    type: Sequelize.BOOLEAN,
                    allowNull: false,
                    defaultValue: true
                },
                created_at: {
                    type: Sequelize.DATE,
                    allowNull: false
                },
                updated_at: {
                    type: Sequelize.DATE,
                    allowNull: false
                }
            }, { transaction });

            await transaction.commit();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    },

    async down(queryInterface) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            await queryInterface.dropTable("floor_connections", { transaction });
            await queryInterface.dropTable("building_entrances", { transaction });

            await transaction.commit();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }
};
