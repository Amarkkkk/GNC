
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("map_nodes", {
            id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true
            },
            map_layer_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "map_layes",
                    key: "id"
                },
                onUpdate: "CASCADE",
                onDelete: "CASCADE"
            },
            x: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false
            },
            y: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false
            },
            node_type: {
                type: Sequelize.STRING,
                allowNull: false
            },
            created_at: {
                type: Sequelize.DATE,
                allowNull: false
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false
            }
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable("map_nodes");
    }
};
