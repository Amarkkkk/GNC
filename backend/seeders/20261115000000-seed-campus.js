
'use strict';

const Buildings = require("../src/models/maps/building");
const Floor = require("../src/models/maps/floors");
const Map_Layers = require("../src/models/maps/map_layers");
const Map_Nodes = require("../src/models/maps/map_nodes");
const Place = require("../src/models/maps/places");
const Map_Edge = require("../src/models/maps/map_edges");

// Get the Sequelize instance from an initialized model
const sequelize = Buildings.sequelize;

module.exports = {
  async up() {
    const transaction = await sequelize.transaction();

    try {
      // --------------------------------------------------
      // 1. BUILDINGS
      // --------------------------------------------------

      const buildingData = [
        { name: 'Montessori', description: 'Montessori Building' },
        { name: 'Goseco Hall', description: 'Goseco Building' },
        {
          name: 'Puno Hall x Limlingan Hall',
          description: 'Combined building record for Puno Hall and Limlingan Hall',
        },
        { name: 'Tanjanco Hall', description: 'Tanjanco Building' },
        { name: 'Narcisso Hall', description: 'Narcisso Building' },
        { name: 'Banzal Hall', description: 'Banzal Building' },
        { name: 'Chapel', description: 'Campus chapel' },
      ];

      const buildings = {};

      for (const data of buildingData) {
        const [building] = await Buildings.findOrCreate({
          where: { name: data.name },
          defaults: data,
          transaction,
        });

        buildings[data.name] = building;
      }

      // --------------------------------------------------
      // 2. FLOORS AND INDOOR ROOMS
      // --------------------------------------------------

      const floorData = [
        {
          building: 'Montessori',
          number: 1,
          name: 'Floor 1',
          rooms: [
            'BETA 102',
            ...Array.from({ length: 9 }, (_, i) => `BH${101 + i}`),
          ],
        },
        {
          building: 'Montessori',
          number: 2,
          name: 'Floor 2',
          rooms: [
            'MONTE OFFICE',
            ...Array.from({ length: 9 }, (_, i) => `BH${201 + i}`),
          ],
        },
        {
          building: 'Montessori',
          number: 3,
          name: 'Floor 3',
          rooms: Array.from({ length: 9 }, (_, i) => `BH${301 + i}`),
        },

        {
          building: 'Goseco Hall',
          number: 1,
          name: 'Floor 1',
          rooms: Array.from({ length: 17 }, (_, i) => `GH${101 + i}`),
        },
        {
          building: 'Goseco Hall',
          number: 2,
          name: 'Floor 2',
          rooms: [
            'INTER OFFICE',
            'ALUMNI OFFICE',
            'GUIDANCE OFFICE',
            'TESTING CENTER',
            'FACULTY OFFICE',
            'HIGH SCHOOL LIBRARY',
            'HIGH SCHOOL FACULTY',
            ...Array.from({ length: 7 }, (_, i) => `GH${212 + i}`),
          ],
        },
        {
          building: 'Goseco Hall',
          number: 3,
          name: 'Floor 3',
          rooms: Array.from({ length: 18 }, (_, i) => `GH${301 + i}`),
        },
        {
          building: 'Goseco Hall',
          number: 4,
          name: 'Floor 4',
          rooms: [
            ...Array.from({ length: 6 }, (_, i) => `GH${401 + i}`),
            'GNC HOTEL',
            'GNC BANK',
            ...Array.from({ length: 12 }, (_, i) => `GH${407 + i}`),
          ],
        },

        {
          building: 'Puno Hall x Limlingan Hall',
          number: 1,
          name: 'Floor 1',
          rooms: [
            'ADMINISTRATION OFFICE',
            ...Array.from({ length: 6 }, (_, i) => `PH${101 + i}`),
            ...Array.from({ length: 12 }, (_, i) => `LH${101 + i}`),
          ],
        },
        {
          building: 'Puno Hall x Limlingan Hall',
          number: 2,
          name: 'Floor 2',
          rooms: [
            'CONFERENCE ROOM',
            'COLLEGE LIBRARY',
            'OFFICE OF THE HEAD CLUSTER',
            'COLLEGE OF EDUCATION',
            'COLLEGE OF BUSINESS ADMINISTRATION',
            'MIS',
            'COLLEGE',
            'PHARMACY AND MED TECH',
            'COLLEGE OF ENGINEERING',
            'COLLEGE OF NURSING',
            ...Array.from({ length: 6 }, (_, i) => `LH${207 + i}`),
            'OSA',
            'AUDITORIUM',
          ],
        },
        {
          building: 'Puno Hall x Limlingan Hall',
          number: 3,
          name: 'Floor 3',
          rooms: [
            'BULWAGAN ALUMNI',
            ...Array.from({ length: 5 }, (_, i) => `PH${301 + i}`),
            ...Array.from({ length: 12 }, (_, i) => `LH${301 + i}`),
          ],
        },
        {
          building: 'Puno Hall x Limlingan Hall',
          number: 4,
          name: 'Floor 4',
          rooms: [
            ...Array.from({ length: 5 }, (_, i) => `PH${401 + i}`),
            ...Array.from({ length: 12 }, (_, i) => `LH${401 + i}`),
          ],
        },
        {
          building: 'Puno Hall x Limlingan Hall',
          number: 5,
          name: 'Floor 5',
          rooms: Array.from({ length: 11 }, (_, i) => `LH${501 + i}`),
        },

        {
          building: 'Tanjanco Hall',
          number: 1,
          name: 'Floor 1',
          rooms: ['TH 1', 'TH 2', 'TH 3', 'TH 4'],
        },
        {
          building: 'Narcisso Hall',
          number: 1,
          name: 'Floor 1',
          rooms: ['NH 101', 'NH 102', 'NH 103', 'NH 104', 'NH 105'],
        },
      ];

      // Keep track of the created floors.
      const floors = {};

      for (const data of floorData) {
        const building = buildings[data.building];

        const [floor] = await Floor.findOrCreate({
          where: {
            building_id: building.id,
            number: data.number,
          },
          defaults: {
            building_id: building.id,
            number: data.number,
            name: data.name,
          },
          transaction,
        });

        floors[`${data.building}-${data.number}`] = floor;

        // Indoor rooms are registered now.
        // Their map_node_id will be assigned when indoor
        // map coordinates are available.
        for (const roomName of data.rooms) {
          const isOffice =
            roomName.toLowerCase().includes('office') ||
            roomName === 'MIS' ||
            roomName === 'OSA';

          await Place.findOrCreate({
            where: {
              place_name: roomName,
              floor_id: floor.id
            },
            defaults: {
              place_name: roomName,
              floor_id: floor.id,
              category: isOffice ? 'office' : 'room',
              description: `Located on ${data.name} of ${data.building}`,
              node_id: null,
              arrival_radius: 5,
            },
            transaction,
          });
        }
      }

      // --------------------------------------------------
      // 3. OUTDOOR MAP LAYER
      // --------------------------------------------------

      const [outdoorLayer] = await Map_Layers.findOrCreate({
        where: {
          layer_name: 'GNC Outdoor Campus Map',
        },
        defaults: {
          floor_id: null,
          layer_name: 'GNC Outdoor Campus Map',
          description: 'Main outdoor map of Guagua National Colleges, Inc.',
          map_image: '/maps/school.jpg',
        },
        transaction,
      });

      // --------------------------------------------------
      // 4. OUTDOOR MAP NODES
      // --------------------------------------------------

      const nodeRecords = {};

      const nodeData = [
        // Intersections
        { code: 'I1', x: 509, y: 774, node_type: 'intersection' },
        { code: 'I2', x: 510, y: 721, node_type: 'intersection' },
        { code: 'I3', x: 501, y: 519, node_type: 'intersection' },
        { code: 'I4', x: 504, y: 437, node_type: 'intersection' },
        { code: 'I5', x: 503, y: 326, node_type: 'intersection' },
        { code: 'I6', x: 501, y: 303, node_type: 'intersection' },
        { code: 'I7', x: 200, y: 305, node_type: 'intersection' },
        { code: 'I8', x: 502, y: 218, node_type: 'intersection' },
        { code: 'I9', x: 503, y: 116, node_type: 'intersection' },
        { code: 'I10', x: 501, y: 55, node_type: 'intersection' },
        { code: 'I11', x: 541, y: 54, node_type: 'intersection' },
        { code: 'I12', x: 742, y: 717, node_type: 'intersection' },
        { code: 'I13', x: 744, y: 372, node_type: 'intersection' },

        // Main and back entrances
        {
          code: 'MAIN_ENTRANCE',
          x: 616,
          y: 781,
          node_type: 'entrance',
        },
        {
          code: 'BACK_ENTRANCE',
          x: 25,
          y: 55,
          node_type: 'entrance',
        },

        // Building and facility entrances
        {
          code: 'PUNO_ENTRANCE',
          x: 488,
          y: 719,
          node_type: 'entrance',
        },
        {
          code: 'LIMLINGAN_ENTRANCE',
          x: 466,
          y: 518,
          node_type: 'entrance',
        },
        {
          code: 'NARCISSO_ENTRANCE',
          x: 200,
          y: 323,
          node_type: 'entrance',
        },
        {
          code: 'TANJANCO_ENTRANCE',
          x: 452,
          y: 217,
          node_type: 'entrance',
        },
        {
          code: 'BANZAL_ENTRANCE_2',
          x: 788,
          y: 371,
          node_type: 'entrance',
        },
        {
          code: 'BANZAL_ENTRANCE_1',
          x: 759,
          y: 709,
          node_type: 'entrance',
        },
        {
          code: 'CANTEEN_ENTRANCE',
          x: 471,
          y: 118,
          node_type: 'entrance',
        },
        {
          code: 'GOSECO_ENTRANCE_2',
          x: 541,
          y: 118,
          node_type: 'entrance',
        },
        {
          code: 'GOSECO_ENTRANCE_1',
          x: 548,
          y: 333,
          node_type: 'entrance',
        },
        {
          code: 'EATING_AREA_ENTRANCE',
          x: 541,
          y: 73,
          node_type: 'entrance',
        },
        {
          code: 'CASHIER_ENTRANCE',
          x: 559,
          y: 436,
          node_type: 'entrance',
        },
        {
          code: 'CHAPEL_ENTRANCE',
          x: 734,
          y: 767,
          node_type: 'entrance',
        },
      ];

      for (const data of nodeData) {
        const [node] = await Map_Nodes.findOrCreate({
          where: {
            map_layer_id: outdoorLayer.id,
            x: data.x,
            y: data.y,
            node_type: data.node_type,
          },
          defaults: {
            map_layer_id: outdoorLayer.id,
            x: data.x,
            y: data.y,
            node_type: data.node_type,
          },
          transaction,
        });

        nodeRecords[data.code] = node;
      }

      // --------------------------------------------------
      // 5. OUTDOOR PLACES WITH KNOWN GPS COORDINATES
      // --------------------------------------------------

      const outdoorPlaces = [
        {
          code: 'MAIN_ENTRANCE',
          place_name: 'Main Entrance',
          category: 'entrance',
          latitude: 14.965974,
          longitude: 120.634756,
          arrival_radius: 10,
        },
        {
          code: 'BACK_ENTRANCE',
          place_name: 'Back Entrance',
          category: 'entrance',
          latitude: 14.967736745959561,
          longitude: 120.63524074130413,
          arrival_radius: 10,
        },
        {
          code: 'PUNO_ENTRANCE',
          place_name: 'Puno Hall',
          category: 'building',
          latitude: 14.966216388304643,
          longitude: 120.63468986206237,
          arrival_radius: 10,
        },
        {
          code: 'LIMLINGAN_ENTRANCE',
          place_name: 'Limlingan Hall',
          category: 'building',
          latitude: 14.966656311217118,
          longitude: 120.63506497231452,
          arrival_radius: 10,
        },
        {
          code: 'NARCISSO_ENTRANCE',
          place_name: 'Narcisso Hall',
          category: 'building',
          latitude: 14.967341833424882,
          longitude: 120.63500988145604,
          arrival_radius: 10,
        },
        {
          code: 'TANJANCO_ENTRANCE',
          place_name: 'Tanjanco Hall',
          category: 'building',
          latitude: 14.96721784469152,
          longitude: 120.63545651698682,
          arrival_radius: 10,
        },
        {
          code: 'BANZAL_ENTRANCE_1',
          place_name: 'Banzal Hall - Entrance 1',
          category: 'building',
          latitude: 14.966000295166525,
          longitude: 120.63518446787027,
          arrival_radius: 10,
        },
        {
          code: 'BANZAL_ENTRANCE_2',
          place_name: 'Banzal Hall - Entrance 2',
          category: 'building',
          latitude: 14.966550814612336,
          longitude: 120.63573353283628,
          arrival_radius: 10,
        },
        {
          code: 'CANTEEN_ENTRANCE',
          place_name: 'Canteen',
          category: 'facility',
          latitude: 14.967372635685557,
          longitude: 120.63558929896104,
          arrival_radius: 10,
        },
        {
          code: 'GOSECO_ENTRANCE_2',
          place_name: 'Goseco Hall - Entrance 2',
          category: 'building',
          latitude: 14.967359679636127,
          longitude: 120.63566976523514,
          arrival_radius: 10,
        },
        {
          code: 'GOSECO_ENTRANCE_1',
          place_name: 'Goseco Hall - Entrance 1',
          category: 'building',
          latitude: 14.966998533802045,
          longitude: 120.63542211796147,
          arrival_radius: 10,
        },
        {
          code: 'EATING_AREA_ENTRANCE',
          place_name: 'Eating Area',
          category: 'facility',
          latitude: 14.967417334050083,
          longitude: 120.63572005665644,
          arrival_radius: 10,
        },
        {
          code: 'CASHIER_ENTRANCE',
          place_name: 'Cashier',
          category: 'office',
          latitude: 14.966715403113588,
          longitude: 120.63518883362323,
          arrival_radius: 10,
        },
        {
          code: 'CHAPEL_ENTRANCE',
          place_name: 'Chapel',
          category: 'facility',
          latitude: 14.96588272495328,
          longitude: 120.63491921335928,
          arrival_radius: 10,
        },
      ];

      for (const data of outdoorPlaces) {
        const node = nodeRecords[data.code];

        await Place.findOrCreate({
          where: {
            place_name: data.place_name,
            node_id: node.id,
          },
          defaults: {
            place_name: data.place_name,
            category: data.category,
            latitude: data.latitude,
            longitude: data.longitude,
            node_id: node.id,
            arrival_radius: data.arrival_radius,
          },
          transaction,
        });
      }

      await transaction.commit();

      console.log('GNC campus seed data inserted successfully.');
    } catch (error) {
      await transaction.rollback();
      console.error('Campus seeder failed:', error);
      throw error;
    }
  },

  async down() {
    const transaction = await sequelize.transaction();

    try {
      // Remove only records created for this campus seed.
      await Place.destroy({
        where: {
          place_name: [
            'Main Entrance',
            'Back Entrance',
            'Puno Hall',
            'Limlingan Hall',
            'Narcisso Hall',
            'Tanjanco Hall',
            'Banzal Hall - Entrance 1',
            'Banzal Hall - Entrance 2',
            'Canteen',
            'Goseco Hall - Entrance 1',
            'Goseco Hall - Entrance 2',
            'Eating Area',
            'Cashier',
            'Chapel',
          ],
        },
        transaction,
      });

      await Map_Layers.destroy({
        where: {
          layer_name: 'GNC Outdoor Campus Map',
        },
        transaction,
      });

      // Do not automatically delete buildings, floors, or indoor
      // rooms here. They may have been created before this seeder
      // or may be referenced by other records.

      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },
};
