
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {

        // Add the official GNC teacher names here.
        const teacherNames = [
             "CJ Cariño",
             "Michael Maglanque",
             "Arvie Rivera"
        ];

        const now = new Date();

        const teachers = teacherNames.map((name) => ({
            full_name: name.trim(),
            is_active: true,
            created_at: now,
            updated_at: now
        }));

        // Insert the teacher records into the database.
        if (teachers.length > 0) {
            await queryInterface.bulkInsert("teachers", teachers);
        }
    },

    async down(queryInterface, Sequelize) {
        // Remove the records inserted by this seeder.
        const teacherNames = [
            "CJ Cariño",
             "Michael Maglanque",
             "Arvie Rivera"
        ];

        if (teacherNames.length > 0) {
            await queryInterface.bulkDelete("teachers", {
                full_name: teacherNames
            });
        }
    }
};
