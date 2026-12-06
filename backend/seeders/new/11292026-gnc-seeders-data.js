"use strict";

// Consolidated GNC campus data seeder.
// Outdoor edges are preserved exactly. Indoor edges are inferred from node order and X/Y coordinates.
// Indoor edge distances are image-coordinate units (pixels), not calibrated metres.
// Floor-connection distance is a provisional 12m estimate and must be checked on site.

const DATA = {
    "buildings": [
        {
            "id": 1,
            "name": "Goseco Hall",
            "description": "Goseco Building"
        },
        {
            "id": 2,
            "name": "Puno Hall x Limlingan Hall",
            "description": "Combined building record for Puno Hall and Limlingan Hall"
        },
        {
            "id": 3,
            "name": "Tanjanco Hall",
            "description": "Tanjanco Building"
        },
        {
            "id": 4,
            "name": "Narciso Hall",
            "description": "Narciso Building"
        },
        {
            "id": 5,
            "name": "Banzali Hall",
            "description": "Banzali Building"
        },
        {
            "id": 6,
            "name": "Chapel",
            "description": "Campus chapel"
        }
    ],
    "floors": [
        {
            "id": 1,
            "building_id": 5,
            "name": "Floor 1",
            "number": 1
        },
        {
            "id": 2,
            "building_id": 5,
            "name": "Floor 2",
            "number": 2
        },
        {
            "id": 3,
            "building_id": 5,
            "name": "Floor 3",
            "number": 3
        },
        {
            "id": 4,
            "building_id": 1,
            "name": "Floor 1",
            "number": 1
        },
        {
            "id": 5,
            "building_id": 1,
            "name": "Floor 2",
            "number": 2
        },
        {
            "id": 6,
            "building_id": 1,
            "name": "Floor 3",
            "number": 3
        },
        {
            "id": 7,
            "building_id": 1,
            "name": "Floor 4",
            "number": 4
        },
        {
            "id": 8,
            "building_id": 2,
            "name": "Floor 1",
            "number": 1
        },
        {
            "id": 9,
            "building_id": 2,
            "name": "Floor 2",
            "number": 2
        },
        {
            "id": 10,
            "building_id": 2,
            "name": "Floor 3",
            "number": 3
        },
        {
            "id": 11,
            "building_id": 2,
            "name": "Floor 4",
            "number": 4
        },
        {
            "id": 12,
            "building_id": 2,
            "name": "Floor 5",
            "number": 5
        },
        {
            "id": 13,
            "building_id": 3,
            "name": "Floor 1",
            "number": 1
        },
        {
            "id": 14,
            "building_id": 4,
            "name": "Floor 1",
            "number": 1
        },
        {
            "id": 15,
            "building_id": 6,
            "name": "Ground Floor",
            "number": 1
        }
    ],
    "nodes": [
        {
            "id": 1,
            "map_layer_id": 1,
            "x": 509,
            "y": 774,
            "node_type": "intersection"
        },
        {
            "id": 2,
            "map_layer_id": 1,
            "x": 510,
            "y": 721,
            "node_type": "intersection"
        },
        {
            "id": 3,
            "map_layer_id": 1,
            "x": 501,
            "y": 519,
            "node_type": "intersection"
        },
        {
            "id": 4,
            "map_layer_id": 1,
            "x": 504,
            "y": 437,
            "node_type": "intersection"
        },
        {
            "id": 5,
            "map_layer_id": 1,
            "x": 503,
            "y": 326,
            "node_type": "intersection"
        },
        {
            "id": 6,
            "map_layer_id": 1,
            "x": 501,
            "y": 303,
            "node_type": "intersection"
        },
        {
            "id": 7,
            "map_layer_id": 1,
            "x": 200,
            "y": 305,
            "node_type": "intersection"
        },
        {
            "id": 8,
            "map_layer_id": 1,
            "x": 502,
            "y": 218,
            "node_type": "intersection"
        },
        {
            "id": 9,
            "map_layer_id": 1,
            "x": 503,
            "y": 116,
            "node_type": "intersection"
        },
        {
            "id": 10,
            "map_layer_id": 1,
            "x": 501,
            "y": 55,
            "node_type": "intersection"
        },
        {
            "id": 11,
            "map_layer_id": 1,
            "x": 541,
            "y": 54,
            "node_type": "intersection"
        },
        {
            "id": 12,
            "map_layer_id": 1,
            "x": 742,
            "y": 717,
            "node_type": "intersection"
        },
        {
            "id": 13,
            "map_layer_id": 1,
            "x": 744,
            "y": 372,
            "node_type": "intersection"
        },
        {
            "id": 14,
            "map_layer_id": 1,
            "x": 616,
            "y": 781,
            "node_type": "entrance"
        },
        {
            "id": 15,
            "map_layer_id": 1,
            "x": 25,
            "y": 55,
            "node_type": "entrance"
        },
        {
            "id": 16,
            "map_layer_id": 1,
            "x": 488,
            "y": 719,
            "node_type": "entrance"
        },
        {
            "id": 17,
            "map_layer_id": 1,
            "x": 466,
            "y": 518,
            "node_type": "entrance"
        },
        {
            "id": 18,
            "map_layer_id": 1,
            "x": 200,
            "y": 323,
            "node_type": "entrance"
        },
        {
            "id": 19,
            "map_layer_id": 1,
            "x": 452,
            "y": 217,
            "node_type": "entrance"
        },
        {
            "id": 20,
            "map_layer_id": 1,
            "x": 788,
            "y": 371,
            "node_type": "entrance"
        },
        {
            "id": 21,
            "map_layer_id": 1,
            "x": 759,
            "y": 709,
            "node_type": "entrance"
        },
        {
            "id": 22,
            "map_layer_id": 1,
            "x": 471,
            "y": 118,
            "node_type": "entrance"
        },
        {
            "id": 23,
            "map_layer_id": 1,
            "x": 541,
            "y": 118,
            "node_type": "entrance"
        },
        {
            "id": 24,
            "map_layer_id": 1,
            "x": 548,
            "y": 333,
            "node_type": "entrance"
        },
        {
            "id": 25,
            "map_layer_id": 1,
            "x": 541,
            "y": 73,
            "node_type": "entrance"
        },
        {
            "id": 26,
            "map_layer_id": 1,
            "x": 559,
            "y": 436,
            "node_type": "entrance"
        },
        {
            "id": 27,
            "map_layer_id": 1,
            "x": 734,
            "y": 767,
            "node_type": "entrance"
        },
        {
            "id": 28,
            "map_layer_id": 9,
            "x": 602.0,
            "y": 707.0,
            "node_type": "entrance"
        },
        {
            "id": 29,
            "map_layer_id": 9,
            "x": 575.0,
            "y": 708.0,
            "node_type": "ADMINISTRATION_BUILDING"
        },
        {
            "id": 30,
            "map_layer_id": 9,
            "x": 560.0,
            "y": 678.0,
            "node_type": "up stairs"
        },
        {
            "id": 31,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 630.0,
            "node_type": "intersection"
        },
        {
            "id": 32,
            "map_layer_id": 9,
            "x": 556.0,
            "y": 627.0,
            "node_type": "PH101"
        },
        {
            "id": 33,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 558.0,
            "node_type": "intersection"
        },
        {
            "id": 34,
            "map_layer_id": 9,
            "x": 557.0,
            "y": 593.0,
            "node_type": "PH102"
        },
        {
            "id": 35,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 549.0,
            "node_type": "intersection"
        },
        {
            "id": 36,
            "map_layer_id": 9,
            "x": 560.0,
            "y": 549.0,
            "node_type": "PH103"
        },
        {
            "id": 37,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 513.0,
            "node_type": "intersection"
        },
        {
            "id": 38,
            "map_layer_id": 9,
            "x": 559.0,
            "y": 511.0,
            "node_type": "PH104"
        },
        {
            "id": 39,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 476.0,
            "node_type": "intersection"
        },
        {
            "id": 40,
            "map_layer_id": 9,
            "x": 561.0,
            "y": 471.0,
            "node_type": "PH105"
        },
        {
            "id": 41,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 430.0,
            "node_type": "intersection"
        },
        {
            "id": 42,
            "map_layer_id": 9,
            "x": 553.0,
            "y": 430.0,
            "node_type": "PH106"
        },
        {
            "id": 43,
            "map_layer_id": 9,
            "x": 550.0,
            "y": 391.0,
            "node_type": "up stairs"
        },
        {
            "id": 44,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 367.0,
            "node_type": "intersection"
        },
        {
            "id": 45,
            "map_layer_id": 9,
            "x": 557.0,
            "y": 356.0,
            "node_type": "CR"
        },
        {
            "id": 46,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 321.0,
            "node_type": "intersection"
        },
        {
            "id": 47,
            "map_layer_id": 9,
            "x": 553.0,
            "y": 319.0,
            "node_type": "LH101"
        },
        {
            "id": 48,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 279.0,
            "node_type": "intersection"
        },
        {
            "id": 49,
            "map_layer_id": 9,
            "x": 558.0,
            "y": 278.0,
            "node_type": "LH102"
        },
        {
            "id": 50,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 245.0,
            "node_type": "intersection"
        },
        {
            "id": 51,
            "map_layer_id": 9,
            "x": 556.0,
            "y": 239.0,
            "node_type": "LH103"
        },
        {
            "id": 52,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 197.0,
            "node_type": "intersection"
        },
        {
            "id": 53,
            "map_layer_id": 9,
            "x": 558.0,
            "y": 199.0,
            "node_type": "LH104"
        },
        {
            "id": 54,
            "map_layer_id": 9,
            "x": 591.0,
            "y": 157.0,
            "node_type": "intersection"
        },
        {
            "id": 55,
            "map_layer_id": 9,
            "x": 558.0,
            "y": 159.0,
            "node_type": "LH105"
        },
        {
            "id": 56,
            "map_layer_id": 9,
            "x": 601.0,
            "y": 113.0,
            "node_type": "intersection"
        },
        {
            "id": 57,
            "map_layer_id": 9,
            "x": 557.0,
            "y": 114.0,
            "node_type": "LH106"
        },
        {
            "id": 58,
            "map_layer_id": 9,
            "x": 601.0,
            "y": 29.0,
            "node_type": "intersection"
        },
        {
            "id": 59,
            "map_layer_id": 9,
            "x": 482.0,
            "y": 15.0,
            "node_type": "intersection"
        },
        {
            "id": 60,
            "map_layer_id": 9,
            "x": 481.0,
            "y": 49.0,
            "node_type": "LH107"
        },
        {
            "id": 61,
            "map_layer_id": 9,
            "x": 408.0,
            "y": 15.0,
            "node_type": "intersection"
        },
        {
            "id": 62,
            "map_layer_id": 9,
            "x": 407.0,
            "y": 46.0,
            "node_type": "LH108"
        },
        {
            "id": 63,
            "map_layer_id": 9,
            "x": 339.0,
            "y": 15.0,
            "node_type": "intersection"
        },
        {
            "id": 64,
            "map_layer_id": 9,
            "x": 341.0,
            "y": 46.0,
            "node_type": "LH109"
        },
        {
            "id": 65,
            "map_layer_id": 9,
            "x": 261.0,
            "y": 15.0,
            "node_type": "intersection"
        },
        {
            "id": 66,
            "map_layer_id": 9,
            "x": 263.0,
            "y": 43.0,
            "node_type": "LH110"
        },
        {
            "id": 67,
            "map_layer_id": 9,
            "x": 194.0,
            "y": 15.0,
            "node_type": "intersection"
        },
        {
            "id": 68,
            "map_layer_id": 9,
            "x": 196.0,
            "y": 43.0,
            "node_type": "LH111"
        },
        {
            "id": 69,
            "map_layer_id": 9,
            "x": 108.0,
            "y": 15.0,
            "node_type": "intersection"
        },
        {
            "id": 70,
            "map_layer_id": 9,
            "x": 109.0,
            "y": 41.0,
            "node_type": "LH112"
        },
        {
            "id": 71,
            "map_layer_id": 9,
            "x": 32.0,
            "y": 15.0,
            "node_type": "intersection"
        },
        {
            "id": 72,
            "map_layer_id": 9,
            "x": 18.0,
            "y": 59.0,
            "node_type": "up stairs"
        },
        {
            "id": 73,
            "map_layer_id": 10,
            "x": 600.0,
            "y": 703.0,
            "node_type": "down stairs"
        },
        {
            "id": 74,
            "map_layer_id": 10,
            "x": 632.0,
            "y": 685.0,
            "node_type": "intersection"
        },
        {
            "id": 75,
            "map_layer_id": 10,
            "x": 580.0,
            "y": 683.0,
            "node_type": "up stairs"
        },
        {
            "id": 76,
            "map_layer_id": 10,
            "x": 640.0,
            "y": 570.0,
            "node_type": "intersection"
        },
        {
            "id": 77,
            "map_layer_id": 10,
            "x": 590.0,
            "y": 569.0,
            "node_type": "LIBRARY"
        },
        {
            "id": 78,
            "map_layer_id": 10,
            "x": 632.0,
            "y": 439.0,
            "node_type": "intersection"
        },
        {
            "id": 79,
            "map_layer_id": 10,
            "x": 575.0,
            "y": 440.0,
            "node_type": "down stairs"
        },
        {
            "id": 80,
            "map_layer_id": 10,
            "x": 632.0,
            "y": 417.0,
            "node_type": "intersection"
        },
        {
            "id": 81,
            "map_layer_id": 10,
            "x": 588.0,
            "y": 418.0,
            "node_type": "up stairs"
        },
        {
            "id": 82,
            "map_layer_id": 10,
            "x": 632.0,
            "y": 390.0,
            "node_type": "intersection"
        },
        {
            "id": 83,
            "map_layer_id": 10,
            "x": 599.0,
            "y": 390.0,
            "node_type": "OFFICE OF DEAN CLUSTER"
        },
        {
            "id": 84,
            "map_layer_id": 10,
            "x": 640.0,
            "y": 352.0,
            "node_type": "intersection"
        },
        {
            "id": 85,
            "map_layer_id": 10,
            "x": 601.0,
            "y": 348.0,
            "node_type": "COLLEGE OF EDUCATION"
        },
        {
            "id": 86,
            "map_layer_id": 10,
            "x": 640.0,
            "y": 305.0,
            "node_type": "intersection"
        },
        {
            "id": 87,
            "map_layer_id": 10,
            "x": 603.0,
            "y": 306.0,
            "node_type": "COLLEGE OF BUSINESS ADMINISTRATION"
        },
        {
            "id": 88,
            "map_layer_id": 10,
            "x": 640.0,
            "y": 257.0,
            "node_type": "intersection"
        },
        {
            "id": 89,
            "map_layer_id": 10,
            "x": 606.0,
            "y": 257.0,
            "node_type": "MIS"
        },
        {
            "id": 90,
            "map_layer_id": 10,
            "x": 640.0,
            "y": 215.0,
            "node_type": "intersection"
        },
        {
            "id": 91,
            "map_layer_id": 10,
            "x": 602.0,
            "y": 217.0,
            "node_type": "COLLEGE OF PHARMACY AND MEDTECH"
        },
        {
            "id": 92,
            "map_layer_id": 10,
            "x": 640.0,
            "y": 169.0,
            "node_type": "intersection"
        },
        {
            "id": 93,
            "map_layer_id": 10,
            "x": 608.0,
            "y": 171.0,
            "node_type": "COLLEGE OF ENGINEERING"
        },
        {
            "id": 94,
            "map_layer_id": 10,
            "x": 632.0,
            "y": 126.0,
            "node_type": "intersection"
        },
        {
            "id": 95,
            "map_layer_id": 10,
            "x": 602.0,
            "y": 125.0,
            "node_type": "COLLEGE OF NURSING"
        },
        {
            "id": 96,
            "map_layer_id": 10,
            "x": 632.0,
            "y": 17.5,
            "node_type": "intersection"
        },
        {
            "id": 97,
            "map_layer_id": 10,
            "x": 581.0,
            "y": 14.0,
            "node_type": "intersection"
        },
        {
            "id": 98,
            "map_layer_id": 10,
            "x": 574.0,
            "y": 53.0,
            "node_type": "LH207"
        },
        {
            "id": 99,
            "map_layer_id": 10,
            "x": 501.0,
            "y": 17.5,
            "node_type": "intersection"
        },
        {
            "id": 100,
            "map_layer_id": 10,
            "x": 500.0,
            "y": 53.0,
            "node_type": "LH208"
        },
        {
            "id": 101,
            "map_layer_id": 10,
            "x": 439.0,
            "y": 17.5,
            "node_type": "intersection"
        },
        {
            "id": 102,
            "map_layer_id": 10,
            "x": 432.0,
            "y": 57.0,
            "node_type": "LH209"
        },
        {
            "id": 103,
            "map_layer_id": 10,
            "x": 369.0,
            "y": 17.5,
            "node_type": "intersection"
        },
        {
            "id": 104,
            "map_layer_id": 10,
            "x": 370.0,
            "y": 53.0,
            "node_type": "LH210"
        },
        {
            "id": 105,
            "map_layer_id": 10,
            "x": 301.0,
            "y": 17.5,
            "node_type": "intersection"
        },
        {
            "id": 106,
            "map_layer_id": 10,
            "x": 301.0,
            "y": 53.0,
            "node_type": "LH211"
        },
        {
            "id": 107,
            "map_layer_id": 10,
            "x": 238.0,
            "y": 17.5,
            "node_type": "intersection"
        },
        {
            "id": 108,
            "map_layer_id": 10,
            "x": 238.0,
            "y": 56.0,
            "node_type": "LH212"
        },
        {
            "id": 109,
            "map_layer_id": 10,
            "x": 168.0,
            "y": 14.0,
            "node_type": "intersection"
        },
        {
            "id": 110,
            "map_layer_id": 10,
            "x": 172.0,
            "y": 57.0,
            "node_type": "OSA"
        },
        {
            "id": 111,
            "map_layer_id": 10,
            "x": 111.0,
            "y": 14.0,
            "node_type": "intersection"
        },
        {
            "id": 112,
            "map_layer_id": 10,
            "x": 80.0,
            "y": 15.0,
            "node_type": "AUDITORIUM"
        },
        {
            "id": 113,
            "map_layer_id": 10,
            "x": 632.0,
            "y": 685.0,
            "node_type": "intersection"
        },
        {
            "id": 114,
            "map_layer_id": 10,
            "x": 123.0,
            "y": 64.0,
            "node_type": "down stairs"
        },
        {
            "id": 115,
            "map_layer_id": 10,
            "x": 110.0,
            "y": 55.0,
            "node_type": "up stairs"
        },
        {
            "id": 116,
            "map_layer_id": 11,
            "x": 578.0,
            "y": 670.0,
            "node_type": "down stairs"
        },
        {
            "id": 117,
            "map_layer_id": 11,
            "x": 568.0,
            "y": 689.0,
            "node_type": "up stairs"
        },
        {
            "id": 118,
            "map_layer_id": 11,
            "x": 590.0,
            "y": 697.0,
            "node_type": "BULWAGAN_ALUMNI"
        },
        {
            "id": 119,
            "map_layer_id": 11,
            "x": 626.0,
            "y": 678.0,
            "node_type": "intersection"
        },
        {
            "id": 120,
            "map_layer_id": 11,
            "x": 651.0,
            "y": 655.0,
            "node_type": "intersection"
        },
        {
            "id": 121,
            "map_layer_id": 11,
            "x": 603.0,
            "y": 652.0,
            "node_type": "PH301"
        },
        {
            "id": 122,
            "map_layer_id": 11,
            "x": 651.0,
            "y": 602.0,
            "node_type": "intersection"
        },
        {
            "id": 123,
            "map_layer_id": 11,
            "x": 603.0,
            "y": 613.0,
            "node_type": "PH302"
        },
        {
            "id": 124,
            "map_layer_id": 11,
            "x": 640.5,
            "y": 565.0,
            "node_type": "intersection"
        },
        {
            "id": 125,
            "map_layer_id": 11,
            "x": 603.0,
            "y": 574.0,
            "node_type": "PH303"
        },
        {
            "id": 126,
            "map_layer_id": 11,
            "x": 651.0,
            "y": 522.0,
            "node_type": "intersection"
        },
        {
            "id": 127,
            "map_layer_id": 11,
            "x": 603.0,
            "y": 537.0,
            "node_type": "PH304"
        },
        {
            "id": 128,
            "map_layer_id": 11,
            "x": 651.0,
            "y": 471.0,
            "node_type": "intersection"
        },
        {
            "id": 129,
            "map_layer_id": 11,
            "x": 601.0,
            "y": 492.0,
            "node_type": "PH305"
        },
        {
            "id": 130,
            "map_layer_id": 11,
            "x": 614.0,
            "y": 444.0,
            "node_type": "intersection"
        },
        {
            "id": 131,
            "map_layer_id": 11,
            "x": 649.0,
            "y": 471.0,
            "node_type": "up stairs"
        },
        {
            "id": 132,
            "map_layer_id": 11,
            "x": 585.0,
            "y": 415.0,
            "node_type": "down stairs"
        },
        {
            "id": 133,
            "map_layer_id": 11,
            "x": 651.0,
            "y": 366.0,
            "node_type": "intersection"
        },
        {
            "id": 134,
            "map_layer_id": 11,
            "x": 602.0,
            "y": 372.0,
            "node_type": "Female CR"
        },
        {
            "id": 135,
            "map_layer_id": 11,
            "x": 655.0,
            "y": 319.0,
            "node_type": "intersection"
        },
        {
            "id": 136,
            "map_layer_id": 11,
            "x": 599.0,
            "y": 342.0,
            "node_type": "LH302"
        },
        {
            "id": 137,
            "map_layer_id": 11,
            "x": 640.5,
            "y": 279.0,
            "node_type": "intersection"
        },
        {
            "id": 138,
            "map_layer_id": 11,
            "x": 603.0,
            "y": 261.0,
            "node_type": "LH303"
        },
        {
            "id": 139,
            "map_layer_id": 11,
            "x": 640.5,
            "y": 236.0,
            "node_type": "intersection"
        },
        {
            "id": 140,
            "map_layer_id": 11,
            "x": 598.0,
            "y": 261.0,
            "node_type": "LH304"
        },
        {
            "id": 141,
            "map_layer_id": 11,
            "x": 651.0,
            "y": 201.0,
            "node_type": "intersection"
        },
        {
            "id": 142,
            "map_layer_id": 11,
            "x": 602.0,
            "y": 217.0,
            "node_type": "LH305"
        },
        {
            "id": 143,
            "map_layer_id": 11,
            "x": 640.5,
            "y": 148.0,
            "node_type": "intersection"
        },
        {
            "id": 144,
            "map_layer_id": 11,
            "x": 604.0,
            "y": 177.0,
            "node_type": "LH306"
        },
        {
            "id": 145,
            "map_layer_id": 11,
            "x": 640.5,
            "y": 85.0,
            "node_type": "intersection"
        },
        {
            "id": 146,
            "map_layer_id": 11,
            "x": 604.0,
            "y": 130.0,
            "node_type": "LH307"
        },
        {
            "id": 147,
            "map_layer_id": 11,
            "x": 640.5,
            "y": 17.0,
            "node_type": "intersection"
        },
        {
            "id": 148,
            "map_layer_id": 11,
            "x": 565.0,
            "y": 17.0,
            "node_type": "intersection"
        },
        {
            "id": 149,
            "map_layer_id": 11,
            "x": 497.0,
            "y": 9.5,
            "node_type": "intersection"
        },
        {
            "id": 150,
            "map_layer_id": 11,
            "x": 493.0,
            "y": 44.0,
            "node_type": "LH307"
        },
        {
            "id": 151,
            "map_layer_id": 11,
            "x": 438.0,
            "y": 17.0,
            "node_type": "intersection"
        },
        {
            "id": 152,
            "map_layer_id": 11,
            "x": 427.0,
            "y": 47.0,
            "node_type": "LH308"
        },
        {
            "id": 153,
            "map_layer_id": 11,
            "x": 365.0,
            "y": 17.0,
            "node_type": "intersection"
        },
        {
            "id": 154,
            "map_layer_id": 11,
            "x": 354.0,
            "y": 47.0,
            "node_type": "LH309"
        },
        {
            "id": 155,
            "map_layer_id": 11,
            "x": 300.0,
            "y": 17.0,
            "node_type": "intersection"
        },
        {
            "id": 156,
            "map_layer_id": 11,
            "x": 285.0,
            "y": 45.0,
            "node_type": "LH310"
        },
        {
            "id": 157,
            "map_layer_id": 11,
            "x": 216.0,
            "y": 9.5,
            "node_type": "intersection"
        },
        {
            "id": 158,
            "map_layer_id": 11,
            "x": 213.0,
            "y": 46.0,
            "node_type": "LH311"
        },
        {
            "id": 159,
            "map_layer_id": 11,
            "x": 140.0,
            "y": 9.5,
            "node_type": "intersection"
        },
        {
            "id": 160,
            "map_layer_id": 11,
            "x": 140.0,
            "y": 44.0,
            "node_type": "LH312"
        },
        {
            "id": 161,
            "map_layer_id": 11,
            "x": 24.0,
            "y": 9.5,
            "node_type": "intersection"
        },
        {
            "id": 162,
            "map_layer_id": 11,
            "x": 41.0,
            "y": 64.0,
            "node_type": "Male CR"
        },
        {
            "id": 163,
            "map_layer_id": 11,
            "x": 649.0,
            "y": 471.0,
            "node_type": "up stairs"
        },
        {
            "id": 164,
            "map_layer_id": 11,
            "x": 12.0,
            "y": 84.0,
            "node_type": "down stairs"
        },
        {
            "id": 165,
            "map_layer_id": 12,
            "x": 556.0,
            "y": 681.0,
            "node_type": "down stairs"
        },
        {
            "id": 166,
            "map_layer_id": 12,
            "x": 600.0,
            "y": 700.0,
            "node_type": "intersection"
        },
        {
            "id": 167,
            "map_layer_id": 12,
            "x": 633.0,
            "y": 661.0,
            "node_type": "intersection"
        },
        {
            "id": 168,
            "map_layer_id": 12,
            "x": 612.0,
            "y": 641.0,
            "node_type": "PH401"
        },
        {
            "id": 169,
            "map_layer_id": 12,
            "x": 652.5,
            "y": 608.0,
            "node_type": "intersection"
        },
        {
            "id": 170,
            "map_layer_id": 12,
            "x": 609.0,
            "y": 601.0,
            "node_type": "PH402"
        },
        {
            "id": 171,
            "map_layer_id": 12,
            "x": 652.5,
            "y": 561.0,
            "node_type": "intersection"
        },
        {
            "id": 172,
            "map_layer_id": 12,
            "x": 610.0,
            "y": 553.0,
            "node_type": "PH403"
        },
        {
            "id": 173,
            "map_layer_id": 12,
            "x": 652.5,
            "y": 501.0,
            "node_type": "intersection"
        },
        {
            "id": 174,
            "map_layer_id": 12,
            "x": 609.0,
            "y": 506.0,
            "node_type": "PH404"
        },
        {
            "id": 175,
            "map_layer_id": 12,
            "x": 652.5,
            "y": 458.0,
            "node_type": "intersection"
        },
        {
            "id": 176,
            "map_layer_id": 12,
            "x": 608.0,
            "y": 477.0,
            "node_type": "PH405"
        },
        {
            "id": 177,
            "map_layer_id": 12,
            "x": 652.5,
            "y": 426.0,
            "node_type": "intersection"
        },
        {
            "id": 178,
            "map_layer_id": 12,
            "x": 588.0,
            "y": 423.0,
            "node_type": "down stairs"
        },
        {
            "id": 179,
            "map_layer_id": 12,
            "x": 576.0,
            "y": 401.0,
            "node_type": "up stairs"
        },
        {
            "id": 180,
            "map_layer_id": 12,
            "x": 590.0,
            "y": 380.0,
            "node_type": "Male CR"
        },
        {
            "id": 181,
            "map_layer_id": 12,
            "x": 652.5,
            "y": 331.0,
            "node_type": "intersection"
        },
        {
            "id": 182,
            "map_layer_id": 12,
            "x": 609.0,
            "y": 330.0,
            "node_type": "LH101"
        },
        {
            "id": 183,
            "map_layer_id": 12,
            "x": 659.0,
            "y": 274.0,
            "node_type": "intersection"
        },
        {
            "id": 184,
            "map_layer_id": 12,
            "x": 610.0,
            "y": 294.0,
            "node_type": "LH102"
        },
        {
            "id": 185,
            "map_layer_id": 12,
            "x": 652.5,
            "y": 226.0,
            "node_type": "intersection"
        },
        {
            "id": 186,
            "map_layer_id": 12,
            "x": 609.0,
            "y": 250.0,
            "node_type": "LH103"
        },
        {
            "id": 187,
            "map_layer_id": 12,
            "x": 652.5,
            "y": 208.0,
            "node_type": "intersection"
        },
        {
            "id": 188,
            "map_layer_id": 12,
            "x": 611.0,
            "y": 214.0,
            "node_type": "LH104"
        },
        {
            "id": 189,
            "map_layer_id": 12,
            "x": 652.5,
            "y": 160.0,
            "node_type": "intersection"
        },
        {
            "id": 190,
            "map_layer_id": 12,
            "x": 609.0,
            "y": 171.0,
            "node_type": "LH105"
        },
        {
            "id": 191,
            "map_layer_id": 12,
            "x": 652.5,
            "y": 103.0,
            "node_type": "intersection"
        },
        {
            "id": 192,
            "map_layer_id": 12,
            "x": 602.0,
            "y": 103.0,
            "node_type": "LH106"
        },
        {
            "id": 193,
            "map_layer_id": 12,
            "x": 612.0,
            "y": 12.0,
            "node_type": "intersection"
        },
        {
            "id": 194,
            "map_layer_id": 12,
            "x": 490.0,
            "y": 12.0,
            "node_type": "intersection"
        },
        {
            "id": 195,
            "map_layer_id": 12,
            "x": 492.0,
            "y": 42.0,
            "node_type": "LH407"
        },
        {
            "id": 196,
            "map_layer_id": 12,
            "x": 445.0,
            "y": 12.0,
            "node_type": "intersection"
        },
        {
            "id": 197,
            "map_layer_id": 12,
            "x": 407.0,
            "y": 39.0,
            "node_type": "LH408"
        },
        {
            "id": 198,
            "map_layer_id": 12,
            "x": 354.0,
            "y": 12.0,
            "node_type": "intersection"
        },
        {
            "id": 199,
            "map_layer_id": 12,
            "x": 358.0,
            "y": 38.0,
            "node_type": "LH409"
        },
        {
            "id": 200,
            "map_layer_id": 12,
            "x": 260.0,
            "y": 12.0,
            "node_type": "intersection"
        },
        {
            "id": 201,
            "map_layer_id": 12,
            "x": 289.0,
            "y": 38.0,
            "node_type": "LH410"
        },
        {
            "id": 202,
            "map_layer_id": 12,
            "x": 192.0,
            "y": 12.0,
            "node_type": "intersection"
        },
        {
            "id": 203,
            "map_layer_id": 12,
            "x": 201.0,
            "y": 35.0,
            "node_type": "LH411"
        },
        {
            "id": 204,
            "map_layer_id": 12,
            "x": 77.0,
            "y": 10.0,
            "node_type": "LH412"
        },
        {
            "id": 205,
            "map_layer_id": 12,
            "x": 22.0,
            "y": 12.0,
            "node_type": "intersection"
        },
        {
            "id": 206,
            "map_layer_id": 12,
            "x": 30.0,
            "y": 53.0,
            "node_type": "down stairs"
        },
        {
            "id": 207,
            "map_layer_id": 13,
            "x": 424.0,
            "y": 300.0,
            "node_type": "down stairs"
        },
        {
            "id": 208,
            "map_layer_id": 13,
            "x": 484.5,
            "y": 291.0,
            "node_type": "intersection"
        },
        {
            "id": 209,
            "map_layer_id": 13,
            "x": 447.0,
            "y": 280.0,
            "node_type": "Male/Female CR"
        },
        {
            "id": 210,
            "map_layer_id": 13,
            "x": 453.0,
            "y": 245.0,
            "node_type": "LH501"
        },
        {
            "id": 211,
            "map_layer_id": 13,
            "x": 484.5,
            "y": 226.0,
            "node_type": "intersection"
        },
        {
            "id": 212,
            "map_layer_id": 13,
            "x": 450.0,
            "y": 220.0,
            "node_type": "LH502"
        },
        {
            "id": 213,
            "map_layer_id": 13,
            "x": 484.5,
            "y": 197.0,
            "node_type": "intersection"
        },
        {
            "id": 214,
            "map_layer_id": 13,
            "x": 451.0,
            "y": 191.0,
            "node_type": "LH503"
        },
        {
            "id": 215,
            "map_layer_id": 13,
            "x": 484.5,
            "y": 156.0,
            "node_type": "intersection"
        },
        {
            "id": 216,
            "map_layer_id": 13,
            "x": 448.0,
            "y": 163.0,
            "node_type": "LH504"
        },
        {
            "id": 217,
            "map_layer_id": 13,
            "x": 484.5,
            "y": 110.0,
            "node_type": "intersection"
        },
        {
            "id": 218,
            "map_layer_id": 13,
            "x": 450.0,
            "y": 130.0,
            "node_type": "LH505"
        },
        {
            "id": 219,
            "map_layer_id": 13,
            "x": 484.5,
            "y": 68.0,
            "node_type": "intersection"
        },
        {
            "id": 220,
            "map_layer_id": 13,
            "x": 450.0,
            "y": 92.0,
            "node_type": "LH506"
        },
        {
            "id": 221,
            "map_layer_id": 13,
            "x": 435.0,
            "y": 8.0,
            "node_type": "intersection"
        },
        {
            "id": 222,
            "map_layer_id": 13,
            "x": 364.0,
            "y": 8.0,
            "node_type": "intersection"
        },
        {
            "id": 223,
            "map_layer_id": 13,
            "x": 367.0,
            "y": 31.0,
            "node_type": "LH507"
        },
        {
            "id": 224,
            "map_layer_id": 13,
            "x": 303.0,
            "y": 8.0,
            "node_type": "intersection"
        },
        {
            "id": 225,
            "map_layer_id": 13,
            "x": 309.0,
            "y": 33.0,
            "node_type": "LH508"
        },
        {
            "id": 226,
            "map_layer_id": 13,
            "x": 254.0,
            "y": 8.0,
            "node_type": "intersection"
        },
        {
            "id": 227,
            "map_layer_id": 13,
            "x": 257.0,
            "y": 29.0,
            "node_type": "LH509"
        },
        {
            "id": 228,
            "map_layer_id": 13,
            "x": 198.0,
            "y": 8.0,
            "node_type": "intersection"
        },
        {
            "id": 229,
            "map_layer_id": 13,
            "x": 199.0,
            "y": 31.0,
            "node_type": "LH510"
        },
        {
            "id": 230,
            "map_layer_id": 13,
            "x": 141.0,
            "y": 8.0,
            "node_type": "intersection"
        },
        {
            "id": 231,
            "map_layer_id": 13,
            "x": 143.0,
            "y": 33.0,
            "node_type": "LH511"
        },
        {
            "id": 232,
            "map_layer_id": 13,
            "x": 83.0,
            "y": 8.0,
            "node_type": "intersection"
        },
        {
            "id": 233,
            "map_layer_id": 13,
            "x": 89.0,
            "y": 30.0,
            "node_type": "LH512"
        },
        {
            "id": 234,
            "map_layer_id": 6,
            "x": 83.0,
            "y": 33.0,
            "node_type": "up stairs"
        },
        {
            "id": 235,
            "map_layer_id": 6,
            "x": 79.0,
            "y": 9.0,
            "node_type": "intersection"
        },
        {
            "id": 236,
            "map_layer_id": 6,
            "x": 50.0,
            "y": 9.0,
            "node_type": "intersection"
        },
        {
            "id": 237,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 9.0,
            "node_type": "intersection"
        },
        {
            "id": 238,
            "map_layer_id": 6,
            "x": 15.0,
            "y": 40.0,
            "node_type": "intersection"
        },
        {
            "id": 239,
            "map_layer_id": 6,
            "x": 64.0,
            "y": 81.0,
            "node_type": "Male CR"
        },
        {
            "id": 240,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 114.0,
            "node_type": "intersection"
        },
        {
            "id": 241,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 145.0,
            "node_type": "intersection"
        },
        {
            "id": 242,
            "map_layer_id": 6,
            "x": 36.0,
            "y": 145.0,
            "node_type": "BH109"
        },
        {
            "id": 243,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 182.0,
            "node_type": "intersection"
        },
        {
            "id": 244,
            "map_layer_id": 6,
            "x": 36.0,
            "y": 184.0,
            "node_type": "BH108"
        },
        {
            "id": 245,
            "map_layer_id": 6,
            "x": 35.0,
            "y": 224.0,
            "node_type": "intersection"
        },
        {
            "id": 246,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 228.0,
            "node_type": "intersection"
        },
        {
            "id": 247,
            "map_layer_id": 6,
            "x": 35.0,
            "y": 256.0,
            "node_type": "BH106"
        },
        {
            "id": 248,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 259.0,
            "node_type": "intersection"
        },
        {
            "id": 249,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 296.0,
            "node_type": "intersection"
        },
        {
            "id": 250,
            "map_layer_id": 6,
            "x": 34.0,
            "y": 301.0,
            "node_type": "BH105"
        },
        {
            "id": 251,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 336.0,
            "node_type": "intersection"
        },
        {
            "id": 252,
            "map_layer_id": 6,
            "x": 35.0,
            "y": 341.0,
            "node_type": "BH104"
        },
        {
            "id": 253,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 378.0,
            "node_type": "intersection"
        },
        {
            "id": 254,
            "map_layer_id": 6,
            "x": 37.0,
            "y": 357.0,
            "node_type": "BH103"
        },
        {
            "id": 255,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 379.0,
            "node_type": "intersection"
        },
        {
            "id": 256,
            "map_layer_id": 6,
            "x": 36.0,
            "y": 396.0,
            "node_type": "BH102"
        },
        {
            "id": 257,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 421.0,
            "node_type": "intersection"
        },
        {
            "id": 258,
            "map_layer_id": 6,
            "x": 36.0,
            "y": 345.0,
            "node_type": "BH101"
        },
        {
            "id": 259,
            "map_layer_id": 6,
            "x": 8.5,
            "y": 460.0,
            "node_type": "intersection"
        },
        {
            "id": 260,
            "map_layer_id": 6,
            "x": 15.0,
            "y": 500.0,
            "node_type": "intersection"
        },
        {
            "id": 261,
            "map_layer_id": 6,
            "x": 54.0,
            "y": 479.0,
            "node_type": "Female CR"
        },
        {
            "id": 262,
            "map_layer_id": 6,
            "x": 47.0,
            "y": 509.0,
            "node_type": "down stairs"
        },
        {
            "id": 263,
            "map_layer_id": 6,
            "x": 15.0,
            "y": 526.0,
            "node_type": "intersection"
        },
        {
            "id": 264,
            "map_layer_id": 6,
            "x": 48.0,
            "y": 528.0,
            "node_type": "up stairs"
        },
        {
            "id": 265,
            "map_layer_id": 6,
            "x": 83.0,
            "y": 517.0,
            "node_type": "intersection"
        },
        {
            "id": 266,
            "map_layer_id": 7,
            "x": 60.0,
            "y": 30.0,
            "node_type": "up stairs"
        },
        {
            "id": 267,
            "map_layer_id": 7,
            "x": 19.0,
            "y": 25.0,
            "node_type": "intersection"
        },
        {
            "id": 268,
            "map_layer_id": 7,
            "x": 16.0,
            "y": 48.0,
            "node_type": "entrance"
        },
        {
            "id": 269,
            "map_layer_id": 7,
            "x": 55.0,
            "y": 66.0,
            "node_type": "Female CR"
        },
        {
            "id": 270,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 90.0,
            "node_type": "intersection"
        },
        {
            "id": 271,
            "map_layer_id": 7,
            "x": 37.0,
            "y": 99.0,
            "node_type": "Montessori Office"
        },
        {
            "id": 272,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 117.0,
            "node_type": "intersection"
        },
        {
            "id": 273,
            "map_layer_id": 7,
            "x": 38.0,
            "y": 141.0,
            "node_type": "BH209"
        },
        {
            "id": 274,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 167.0,
            "node_type": "intersection"
        },
        {
            "id": 275,
            "map_layer_id": 7,
            "x": 37.0,
            "y": 171.0,
            "node_type": "BH208"
        },
        {
            "id": 276,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 211.0,
            "node_type": "intersection"
        },
        {
            "id": 277,
            "map_layer_id": 7,
            "x": 35.0,
            "y": 213.0,
            "node_type": "BH207"
        },
        {
            "id": 278,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 254.0,
            "node_type": "intersection"
        },
        {
            "id": 279,
            "map_layer_id": 7,
            "x": 36.0,
            "y": 250.0,
            "node_type": "BH206"
        },
        {
            "id": 280,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 277.0,
            "node_type": "intersection"
        },
        {
            "id": 281,
            "map_layer_id": 7,
            "x": 38.0,
            "y": 269.0,
            "node_type": "BH205"
        },
        {
            "id": 282,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 306.0,
            "node_type": "intersection"
        },
        {
            "id": 283,
            "map_layer_id": 7,
            "x": 38.0,
            "y": 302.0,
            "node_type": "BH204"
        },
        {
            "id": 284,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 347.0,
            "node_type": "intersection"
        },
        {
            "id": 285,
            "map_layer_id": 7,
            "x": 38.0,
            "y": 351.0,
            "node_type": "BH203"
        },
        {
            "id": 286,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 389.0,
            "node_type": "intersection"
        },
        {
            "id": 287,
            "map_layer_id": 7,
            "x": 38.0,
            "y": 381.0,
            "node_type": "BH202"
        },
        {
            "id": 288,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 422.0,
            "node_type": "intersection"
        },
        {
            "id": 289,
            "map_layer_id": 7,
            "x": 37.0,
            "y": 413.0,
            "node_type": "BH201"
        },
        {
            "id": 290,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 455.0,
            "node_type": "intersection"
        },
        {
            "id": 291,
            "map_layer_id": 7,
            "x": 49.0,
            "y": 448.0,
            "node_type": "Male CR"
        },
        {
            "id": 292,
            "map_layer_id": 7,
            "x": 13.0,
            "y": 481.0,
            "node_type": "intersection"
        },
        {
            "id": 293,
            "map_layer_id": 7,
            "x": 44.0,
            "y": 478.0,
            "node_type": "up stairs"
        },
        {
            "id": 294,
            "map_layer_id": 7,
            "x": 81.0,
            "y": 481.0,
            "node_type": "intersection"
        },
        {
            "id": 295,
            "map_layer_id": 7,
            "x": 58.0,
            "y": 497.0,
            "node_type": "down stairs"
        },
        {
            "id": 296,
            "map_layer_id": 8,
            "x": 83.0,
            "y": 29.0,
            "node_type": "up stairs"
        },
        {
            "id": 297,
            "map_layer_id": 8,
            "x": 83.0,
            "y": 12.0,
            "node_type": "intersection"
        },
        {
            "id": 298,
            "map_layer_id": 8,
            "x": 64.0,
            "y": 15.0,
            "node_type": "down stairs"
        },
        {
            "id": 299,
            "map_layer_id": 8,
            "x": 62.0,
            "y": 46.0,
            "node_type": "entrance"
        },
        {
            "id": 300,
            "map_layer_id": 8,
            "x": 22.0,
            "y": 53.0,
            "node_type": "intersection"
        },
        {
            "id": 301,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 98.0,
            "node_type": "intersection"
        },
        {
            "id": 302,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 135.0,
            "node_type": "intersection"
        },
        {
            "id": 303,
            "map_layer_id": 8,
            "x": 38.0,
            "y": 135.0,
            "node_type": "BH309"
        },
        {
            "id": 304,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 174.0,
            "node_type": "intersection"
        },
        {
            "id": 305,
            "map_layer_id": 8,
            "x": 27.0,
            "y": 163.0,
            "node_type": "BH308"
        },
        {
            "id": 306,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 206.0,
            "node_type": "intersection"
        },
        {
            "id": 307,
            "map_layer_id": 8,
            "x": 37.0,
            "y": 201.0,
            "node_type": "BH307"
        },
        {
            "id": 308,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 235.0,
            "node_type": "intersection"
        },
        {
            "id": 309,
            "map_layer_id": 8,
            "x": 36.0,
            "y": 239.0,
            "node_type": "BH306"
        },
        {
            "id": 310,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 275.0,
            "node_type": "intersection"
        },
        {
            "id": 311,
            "map_layer_id": 8,
            "x": 38.0,
            "y": 270.0,
            "node_type": "BH305"
        },
        {
            "id": 312,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 307.0,
            "node_type": "intersection"
        },
        {
            "id": 313,
            "map_layer_id": 8,
            "x": 37.0,
            "y": 307.0,
            "node_type": "BH304"
        },
        {
            "id": 314,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 352.0,
            "node_type": "intersection"
        },
        {
            "id": 315,
            "map_layer_id": 8,
            "x": 36.0,
            "y": 351.0,
            "node_type": "BH303"
        },
        {
            "id": 316,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 392.0,
            "node_type": "intersection"
        },
        {
            "id": 317,
            "map_layer_id": 8,
            "x": 38.0,
            "y": 387.0,
            "node_type": "BH302"
        },
        {
            "id": 318,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 436.0,
            "node_type": "intersection"
        },
        {
            "id": 319,
            "map_layer_id": 8,
            "x": 52.0,
            "y": 437.0,
            "node_type": "BH301"
        },
        {
            "id": 320,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 459.0,
            "node_type": "intersection"
        },
        {
            "id": 321,
            "map_layer_id": 8,
            "x": 12.5,
            "y": 499.0,
            "node_type": "intersection"
        },
        {
            "id": 322,
            "map_layer_id": 8,
            "x": 36.0,
            "y": 481.0,
            "node_type": "down stairs"
        },
        {
            "id": 323,
            "map_layer_id": 8,
            "x": 80.0,
            "y": 479.0,
            "node_type": "intersection"
        },
        {
            "id": 324,
            "map_layer_id": 8,
            "x": 59.0,
            "y": 500.0,
            "node_type": "up stairs"
        },
        {
            "id": 325,
            "map_layer_id": 2,
            "x": 8.0,
            "y": 423.0,
            "node_type": "up stairs"
        },
        {
            "id": 326,
            "map_layer_id": 2,
            "x": 22.0,
            "y": 386.0,
            "node_type": "intersection"
        },
        {
            "id": 327,
            "map_layer_id": 2,
            "x": 22.0,
            "y": 358.0,
            "node_type": "intersection"
        },
        {
            "id": 328,
            "map_layer_id": 2,
            "x": 56.0,
            "y": 350.5,
            "node_type": "intersection"
        },
        {
            "id": 329,
            "map_layer_id": 2,
            "x": 58.0,
            "y": 375.0,
            "node_type": "GH101"
        },
        {
            "id": 330,
            "map_layer_id": 2,
            "x": 114.0,
            "y": 350.5,
            "node_type": "intersection"
        },
        {
            "id": 331,
            "map_layer_id": 2,
            "x": 117.0,
            "y": 374.0,
            "node_type": "GH102"
        },
        {
            "id": 332,
            "map_layer_id": 2,
            "x": 176.0,
            "y": 350.5,
            "node_type": "intersection"
        },
        {
            "id": 333,
            "map_layer_id": 2,
            "x": 180.0,
            "y": 372.0,
            "node_type": "GH103"
        },
        {
            "id": 334,
            "map_layer_id": 2,
            "x": 236.0,
            "y": 350.5,
            "node_type": "intersection"
        },
        {
            "id": 335,
            "map_layer_id": 2,
            "x": 238.0,
            "y": 373.0,
            "node_type": "GH104"
        },
        {
            "id": 336,
            "map_layer_id": 2,
            "x": 296.0,
            "y": 350.5,
            "node_type": "intersection"
        },
        {
            "id": 337,
            "map_layer_id": 2,
            "x": 297.0,
            "y": 373.0,
            "node_type": "GH105"
        },
        {
            "id": 338,
            "map_layer_id": 2,
            "x": 391.0,
            "y": 350.5,
            "node_type": "intersection"
        },
        {
            "id": 339,
            "map_layer_id": 2,
            "x": 399.5,
            "y": 399.0,
            "node_type": "intersection"
        },
        {
            "id": 340,
            "map_layer_id": 2,
            "x": 382.0,
            "y": 400.0,
            "node_type": "GH106"
        },
        {
            "id": 341,
            "map_layer_id": 2,
            "x": 439.0,
            "y": 355.0,
            "node_type": "up stairs"
        },
        {
            "id": 342,
            "map_layer_id": 2,
            "x": 458.0,
            "y": 375.0,
            "node_type": "intersection"
        },
        {
            "id": 343,
            "map_layer_id": 2,
            "x": 391.0,
            "y": 394.0,
            "node_type": "intersection"
        },
        {
            "id": 344,
            "map_layer_id": 2,
            "x": 414.0,
            "y": 293.0,
            "node_type": "GH107"
        },
        {
            "id": 345,
            "map_layer_id": 2,
            "x": 391.0,
            "y": 243.0,
            "node_type": "intersection"
        },
        {
            "id": 346,
            "map_layer_id": 2,
            "x": 417.0,
            "y": 243.0,
            "node_type": "GH108"
        },
        {
            "id": 347,
            "map_layer_id": 2,
            "x": 399.5,
            "y": 196.0,
            "node_type": "intersection"
        },
        {
            "id": 348,
            "map_layer_id": 2,
            "x": 416.0,
            "y": 196.0,
            "node_type": "GH109"
        },
        {
            "id": 349,
            "map_layer_id": 2,
            "x": 399.5,
            "y": 154.0,
            "node_type": "intersection"
        },
        {
            "id": 350,
            "map_layer_id": 2,
            "x": 416.0,
            "y": 149.0,
            "node_type": "GH110"
        },
        {
            "id": 351,
            "map_layer_id": 2,
            "x": 399.5,
            "y": 96.0,
            "node_type": "intersection"
        },
        {
            "id": 352,
            "map_layer_id": 2,
            "x": 80.0,
            "y": 438,
            "node_type": "up stairs"
        },
        {
            "id": 353,
            "map_layer_id": 2,
            "x": 400.0,
            "y": 62.0,
            "node_type": "GH111"
        },
        {
            "id": 354,
            "map_layer_id": 2,
            "x": 340.0,
            "y": 83.0,
            "node_type": "intersection"
        },
        {
            "id": 355,
            "map_layer_id": 2,
            "x": 341.0,
            "y": 62.0,
            "node_type": "GH112"
        },
        {
            "id": 356,
            "map_layer_id": 2,
            "x": 282.0,
            "y": 83.0,
            "node_type": "intersection"
        },
        {
            "id": 357,
            "map_layer_id": 2,
            "x": 282.0,
            "y": 61.0,
            "node_type": "GH113"
        },
        {
            "id": 358,
            "map_layer_id": 2,
            "x": 216.0,
            "y": 83.0,
            "node_type": "intersection"
        },
        {
            "id": 359,
            "map_layer_id": 2,
            "x": 219.0,
            "y": 61.0,
            "node_type": "GH114"
        },
        {
            "id": 360,
            "map_layer_id": 2,
            "x": 164.0,
            "y": 83.0,
            "node_type": "intersection"
        },
        {
            "id": 361,
            "map_layer_id": 2,
            "x": 165.0,
            "y": 61.0,
            "node_type": "GH115"
        },
        {
            "id": 362,
            "map_layer_id": 2,
            "x": 99.0,
            "y": 83.0,
            "node_type": "intersection"
        },
        {
            "id": 363,
            "map_layer_id": 2,
            "x": 103.0,
            "y": 62.0,
            "node_type": "GH116"
        },
        {
            "id": 364,
            "map_layer_id": 2,
            "x": 45.0,
            "y": 83.0,
            "node_type": "intersection"
        },
        {
            "id": 365,
            "map_layer_id": 2,
            "x": 47.0,
            "y": 63.0,
            "node_type": "GH117"
        },
        {
            "id": 366,
            "map_layer_id": 2,
            "x": 9.0,
            "y": 83.0,
            "node_type": "intersection"
        },
        {
            "id": 367,
            "map_layer_id": 2,
            "x": 11.0,
            "y": 27.0,
            "node_type": "up stairs"
        },
        {
            "id": 368,
            "map_layer_id": 3,
            "x": 12.0,
            "y": 18.0,
            "node_type": "up stairs"
        },
        {
            "id": 369,
            "map_layer_id": 3,
            "x": 24.0,
            "y": 36.0,
            "node_type": "down stairs"
        },
        {
            "id": 370,
            "map_layer_id": 3,
            "x": 14.0,
            "y": 90.0,
            "node_type": "intersection"
        },
        {
            "id": 371,
            "map_layer_id": 3,
            "x": 53.0,
            "y": 70.0,
            "node_type": "GH218"
        },
        {
            "id": 372,
            "map_layer_id": 3,
            "x": 79.0,
            "y": 90.0,
            "node_type": "intersection"
        },
        {
            "id": 373,
            "map_layer_id": 3,
            "x": 92.0,
            "y": 68.0,
            "node_type": "GH217"
        },
        {
            "id": 374,
            "map_layer_id": 3,
            "x": 139.0,
            "y": 90.0,
            "node_type": "intersection"
        },
        {
            "id": 375,
            "map_layer_id": 3,
            "x": 139.0,
            "y": 69.0,
            "node_type": "GH216"
        },
        {
            "id": 376,
            "map_layer_id": 3,
            "x": 117.0,
            "y": 90.0,
            "node_type": "intersection"
        },
        {
            "id": 377,
            "map_layer_id": 3,
            "x": 222.0,
            "y": 90.0,
            "node_type": "intersection"
        },
        {
            "id": 378,
            "map_layer_id": 3,
            "x": 213.0,
            "y": 70.0,
            "node_type": "GH215"
        },
        {
            "id": 379,
            "map_layer_id": 3,
            "x": 266.0,
            "y": 90.0,
            "node_type": "intersection"
        },
        {
            "id": 380,
            "map_layer_id": 3,
            "x": 253.0,
            "y": 69.0,
            "node_type": "GH214"
        },
        {
            "id": 381,
            "map_layer_id": 3,
            "x": 315.0,
            "y": 90.0,
            "node_type": "intersection"
        },
        {
            "id": 382,
            "map_layer_id": 3,
            "x": 326.0,
            "y": 70.0,
            "node_type": "GH213"
        },
        {
            "id": 383,
            "map_layer_id": 3,
            "x": 366.0,
            "y": 96.0,
            "node_type": "intersection"
        },
        {
            "id": 384,
            "map_layer_id": 3,
            "x": 359.0,
            "y": 67.0,
            "node_type": "GH212"
        },
        {
            "id": 385,
            "map_layer_id": 3,
            "x": 411.0,
            "y": 97.0,
            "node_type": "intersection"
        },
        {
            "id": 386,
            "map_layer_id": 3,
            "x": 417.0,
            "y": 70.0,
            "node_type": "GUIDANCE OFFICE"
        },
        {
            "id": 387,
            "map_layer_id": 3,
            "x": 444.0,
            "y": 90.0,
            "node_type": "intersection"
        },
        {
            "id": 388,
            "map_layer_id": 3,
            "x": 483.0,
            "y": 68.0,
            "node_type": "up stairs"
        },
        {
            "id": 389,
            "map_layer_id": 3,
            "x": 484.0,
            "y": 86.0,
            "node_type": "down stairs"
        },
        {
            "id": 390,
            "map_layer_id": 3,
            "x": 411.0,
            "y": 146.0,
            "node_type": "intersection"
        },
        {
            "id": 391,
            "map_layer_id": 3,
            "x": 457.0,
            "y": 432.0,
            "node_type": "Male CR"
        },
        {
            "id": 392,
            "map_layer_id": 3,
            "x": 438.0,
            "y": 134.0,
            "node_type": "FACULTY OFFICE"
        },
        {
            "id": 393,
            "map_layer_id": 3,
            "x": 411.0,
            "y": 245.0,
            "node_type": "intersection"
        },
        {
            "id": 394,
            "map_layer_id": 3,
            "x": 434.0,
            "y": 260.0,
            "node_type": "HS LIBRARY"
        },
        {
            "id": 395,
            "map_layer_id": 3,
            "x": 411.0,
            "y": 320.0,
            "node_type": "intersection"
        },
        {
            "id": 396,
            "map_layer_id": 3,
            "x": 436.0,
            "y": 317.0,
            "node_type": "HS LIBRARY 2ND ENTRANCE"
        },
        {
            "id": 397,
            "map_layer_id": 3,
            "x": 411.0,
            "y": 383.0,
            "node_type": "intersection"
        },
        {
            "id": 398,
            "map_layer_id": 3,
            "x": 471.0,
            "y": 376.0,
            "node_type": "up stairs"
        },
        {
            "id": 399,
            "map_layer_id": 3,
            "x": 486.0,
            "y": 401.0,
            "node_type": "down stairs"
        },
        {
            "id": 400,
            "map_layer_id": 3,
            "x": 378.0,
            "y": 369.0,
            "node_type": "intersection"
        },
        {
            "id": 401,
            "map_layer_id": 3,
            "x": 353.0,
            "y": 395.0,
            "node_type": "FACULTY OFFICE"
        },
        {
            "id": 402,
            "map_layer_id": 3,
            "x": 321.0,
            "y": 369.0,
            "node_type": "intersection"
        },
        {
            "id": 403,
            "map_layer_id": 3,
            "x": 291.0,
            "y": 396.0,
            "node_type": "SCOOL SUPPLIES"
        },
        {
            "id": 404,
            "map_layer_id": 3,
            "x": 268.0,
            "y": 369.0,
            "node_type": "intersection"
        },
        {
            "id": 405,
            "map_layer_id": 3,
            "x": 251.0,
            "y": 395.0,
            "node_type": "TESTING OFFICE"
        },
        {
            "id": 406,
            "map_layer_id": 3,
            "x": 209.0,
            "y": 369.0,
            "node_type": "intersection"
        },
        {
            "id": 407,
            "map_layer_id": 3,
            "x": 187.0,
            "y": 394.0,
            "node_type": "GUIDANCE OFFICE"
        },
        {
            "id": 408,
            "map_layer_id": 3,
            "x": 133.0,
            "y": 369.0,
            "node_type": "intersection"
        },
        {
            "id": 409,
            "map_layer_id": 3,
            "x": 148.0,
            "y": 392.0,
            "node_type": "ALUMNI OFFICE"
        },
        {
            "id": 410,
            "map_layer_id": 3,
            "x": 63.0,
            "y": 369.0,
            "node_type": "intersection"
        },
        {
            "id": 411,
            "map_layer_id": 3,
            "x": 90.0,
            "y": 395.0,
            "node_type": "INTER OFFICE"
        },
        {
            "id": 412,
            "map_layer_id": 3,
            "x": 26.0,
            "y": 369.0,
            "node_type": "intersection"
        },
        {
            "id": 413,
            "map_layer_id": 3,
            "x": 26.0,
            "y": 395.0,
            "node_type": "intersection"
        },
        {
            "id": 414,
            "map_layer_id": 3,
            "x": 26.0,
            "y": 421.0,
            "node_type": "intersection"
        },
        {
            "id": 415,
            "map_layer_id": 3,
            "x": 33.0,
            "y": 444.0,
            "node_type": "up stairs"
        },
        {
            "id": 416,
            "map_layer_id": 3,
            "x": 13.0,
            "y": 436.0,
            "node_type": "down stairs"
        },
        {
            "id": 417,
            "map_layer_id": 4,
            "x": 7.0,
            "y": 515.0,
            "node_type": "down stairs"
        },
        {
            "id": 418,
            "map_layer_id": 4,
            "x": 29.0,
            "y": 509.0,
            "node_type": "up stairs"
        },
        {
            "id": 419,
            "map_layer_id": 4,
            "x": 8.0,
            "y": 453.0,
            "node_type": "intersection"
        },
        {
            "id": 420,
            "map_layer_id": 4,
            "x": 55.0,
            "y": 453.0,
            "node_type": "intersection"
        },
        {
            "id": 421,
            "map_layer_id": 4,
            "x": 54.0,
            "y": 485.0,
            "node_type": "GH301"
        },
        {
            "id": 422,
            "map_layer_id": 4,
            "x": 143.0,
            "y": 453.0,
            "node_type": "intersection"
        },
        {
            "id": 423,
            "map_layer_id": 4,
            "x": 129.0,
            "y": 488.0,
            "node_type": "GH302"
        },
        {
            "id": 424,
            "map_layer_id": 4,
            "x": 219.0,
            "y": 453.0,
            "node_type": "intersection"
        },
        {
            "id": 425,
            "map_layer_id": 4,
            "x": 204.0,
            "y": 490.0,
            "node_type": "GH303"
        },
        {
            "id": 426,
            "map_layer_id": 4,
            "x": 290.0,
            "y": 453.0,
            "node_type": "intersection"
        },
        {
            "id": 427,
            "map_layer_id": 4,
            "x": 284.0,
            "y": 486.0,
            "node_type": "GH304"
        },
        {
            "id": 428,
            "map_layer_id": 4,
            "x": 356.0,
            "y": 453.0,
            "node_type": "intersection"
        },
        {
            "id": 429,
            "map_layer_id": 4,
            "x": 351.0,
            "y": 489.0,
            "node_type": "GH305"
        },
        {
            "id": 430,
            "map_layer_id": 4,
            "x": 445.0,
            "y": 453.0,
            "node_type": "intersection"
        },
        {
            "id": 431,
            "map_layer_id": 4,
            "x": 432.0,
            "y": 491.0,
            "node_type": "GH306"
        },
        {
            "id": 432,
            "map_layer_id": 4,
            "x": 517.0,
            "y": 481.0,
            "node_type": "intersection"
        },
        {
            "id": 433,
            "map_layer_id": 4,
            "x": 561.0,
            "y": 540.0,
            "node_type": "CR"
        },
        {
            "id": 434,
            "map_layer_id": 4,
            "x": 555.0,
            "y": 481.0,
            "node_type": "up stairs"
        },
        {
            "id": 435,
            "map_layer_id": 4,
            "x": 580.0,
            "y": 460.0,
            "node_type": "down stairs"
        },
        {
            "id": 436,
            "map_layer_id": 4,
            "x": 514.0,
            "y": 425.0,
            "node_type": "intersection"
        },
        {
            "id": 437,
            "map_layer_id": 4,
            "x": 507.0,
            "y": 352.0,
            "node_type": "intersection"
        },
        {
            "id": 438,
            "map_layer_id": 4,
            "x": 542.0,
            "y": 355.0,
            "node_type": "GH307"
        },
        {
            "id": 439,
            "map_layer_id": 4,
            "x": 507.0,
            "y": 289.0,
            "node_type": "intersection"
        },
        {
            "id": 440,
            "map_layer_id": 4,
            "x": 507.0,
            "y": 228.0,
            "node_type": "intersection"
        },
        {
            "id": 441,
            "map_layer_id": 4,
            "x": 543.0,
            "y": 229.0,
            "node_type": "GH309"
        },
        {
            "id": 442,
            "map_layer_id": 4,
            "x": 507.0,
            "y": 163.0,
            "node_type": "intersection"
        },
        {
            "id": 443,
            "map_layer_id": 4,
            "x": 543.0,
            "y": 168.0,
            "node_type": "GH310"
        },
        {
            "id": 444,
            "map_layer_id": 4,
            "x": 566.0,
            "y": 135.0,
            "node_type": "up stairs"
        },
        {
            "id": 445,
            "map_layer_id": 4,
            "x": 567.0,
            "y": 105.0,
            "node_type": "down stairs"
        },
        {
            "id": 446,
            "map_layer_id": 4,
            "x": 525.0,
            "y": 108.0,
            "node_type": "intersection"
        },
        {
            "id": 447,
            "map_layer_id": 4,
            "x": 571.0,
            "y": 77.0,
            "node_type": "GH311"
        },
        {
            "id": 448,
            "map_layer_id": 4,
            "x": 469.0,
            "y": 108.0,
            "node_type": "intersection"
        },
        {
            "id": 449,
            "map_layer_id": 4,
            "x": 497.0,
            "y": 77.0,
            "node_type": "GH312"
        },
        {
            "id": 450,
            "map_layer_id": 4,
            "x": 467.0,
            "y": 111.0,
            "node_type": "intersection"
        },
        {
            "id": 451,
            "map_layer_id": 4,
            "x": 467.0,
            "y": 74.0,
            "node_type": "GH313"
        },
        {
            "id": 452,
            "map_layer_id": 4,
            "x": 395.0,
            "y": 108.0,
            "node_type": "intersection"
        },
        {
            "id": 453,
            "map_layer_id": 4,
            "x": 393.0,
            "y": 74.0,
            "node_type": "GH314"
        },
        {
            "id": 454,
            "map_layer_id": 4,
            "x": 315.0,
            "y": 108.0,
            "node_type": "intersection"
        },
        {
            "id": 455,
            "map_layer_id": 4,
            "x": 319.0,
            "y": 76.0,
            "node_type": "GH315"
        },
        {
            "id": 456,
            "map_layer_id": 4,
            "x": 329.0,
            "y": 108.0,
            "node_type": "intersection"
        },
        {
            "id": 457,
            "map_layer_id": 4,
            "x": 241.0,
            "y": 75.0,
            "node_type": "GH316"
        },
        {
            "id": 458,
            "map_layer_id": 4,
            "x": 164.0,
            "y": 108.0,
            "node_type": "intersection"
        },
        {
            "id": 459,
            "map_layer_id": 4,
            "x": 163.0,
            "y": 76.0,
            "node_type": "GH317"
        },
        {
            "id": 460,
            "map_layer_id": 4,
            "x": 85.0,
            "y": 108.0,
            "node_type": "intersection"
        },
        {
            "id": 461,
            "map_layer_id": 4,
            "x": 86.0,
            "y": 75.0,
            "node_type": "GH318"
        },
        {
            "id": 462,
            "map_layer_id": 4,
            "x": 11.0,
            "y": 108.0,
            "node_type": "intersection"
        },
        {
            "id": 463,
            "map_layer_id": 4,
            "x": 17.0,
            "y": 22.0,
            "node_type": "up stairs"
        },
        {
            "id": 464,
            "map_layer_id": 4,
            "x": 3.0,
            "y": 23.0,
            "node_type": "down stairs"
        },
        {
            "id": 465,
            "map_layer_id": 5,
            "x": 23.0,
            "y": 408.0,
            "node_type": "down stairs"
        },
        {
            "id": 466,
            "map_layer_id": 5,
            "x": 9.0,
            "y": 396.0,
            "node_type": "up stairs"
        },
        {
            "id": 467,
            "map_layer_id": 5,
            "x": 7.0,
            "y": 365.0,
            "node_type": "intersection"
        },
        {
            "id": 468,
            "map_layer_id": 5,
            "x": 77.0,
            "y": 365.0,
            "node_type": "intersection"
        },
        {
            "id": 469,
            "map_layer_id": 5,
            "x": 78.0,
            "y": 386.0,
            "node_type": "GH401"
        },
        {
            "id": 470,
            "map_layer_id": 5,
            "x": 135.0,
            "y": 365.0,
            "node_type": "intersection"
        },
        {
            "id": 471,
            "map_layer_id": 5,
            "x": 134.0,
            "y": 388.0,
            "node_type": "GH402"
        },
        {
            "id": 472,
            "map_layer_id": 5,
            "x": 197.0,
            "y": 365.0,
            "node_type": "intersection"
        },
        {
            "id": 473,
            "map_layer_id": 5,
            "x": 201.0,
            "y": 384.0,
            "node_type": "GH403"
        },
        {
            "id": 474,
            "map_layer_id": 5,
            "x": 257.0,
            "y": 365.0,
            "node_type": "intersection"
        },
        {
            "id": 475,
            "map_layer_id": 5,
            "x": 258.0,
            "y": 388.0,
            "node_type": "GH404"
        },
        {
            "id": 476,
            "map_layer_id": 5,
            "x": 313.0,
            "y": 365.0,
            "node_type": "intersection"
        },
        {
            "id": 477,
            "map_layer_id": 5,
            "x": 315.0,
            "y": 386.0,
            "node_type": "GH405"
        },
        {
            "id": 478,
            "map_layer_id": 5,
            "x": 378.0,
            "y": 365.0,
            "node_type": "intersection"
        },
        {
            "id": 479,
            "map_layer_id": 5,
            "x": 380.0,
            "y": 384.0,
            "node_type": "GH406"
        },
        {
            "id": 480,
            "map_layer_id": 5,
            "x": 391.5,
            "y": 378.0,
            "node_type": "intersection"
        },
        {
            "id": 481,
            "map_layer_id": 5,
            "x": 393.0,
            "y": 415.0,
            "node_type": "Male CR"
        },
        {
            "id": 482,
            "map_layer_id": 5,
            "x": 446.0,
            "y": 380.0,
            "node_type": "down stairs"
        },
        {
            "id": 483,
            "map_layer_id": 5,
            "x": 443.0,
            "y": 398.0,
            "node_type": "up stairs"
        },
        {
            "id": 484,
            "map_layer_id": 5,
            "x": 391.5,
            "y": 348.0,
            "node_type": "intersection"
        },
        {
            "id": 485,
            "map_layer_id": 5,
            "x": 419.0,
            "y": 366.0,
            "node_type": "GNC HOTEL"
        },
        {
            "id": 486,
            "map_layer_id": 5,
            "x": 391.5,
            "y": 307.0,
            "node_type": "intersection"
        },
        {
            "id": 487,
            "map_layer_id": 5,
            "x": 420.0,
            "y": 307.0,
            "node_type": "GNC BANK"
        },
        {
            "id": 488,
            "map_layer_id": 5,
            "x": 391.5,
            "y": 282.0,
            "node_type": "intersection"
        },
        {
            "id": 489,
            "map_layer_id": 5,
            "x": 418.0,
            "y": 285.0,
            "node_type": "GH407"
        },
        {
            "id": 490,
            "map_layer_id": 5,
            "x": 391.5,
            "y": 231.0,
            "node_type": "intersection"
        },
        {
            "id": 491,
            "map_layer_id": 5,
            "x": 419.0,
            "y": 235.0,
            "node_type": "GH408"
        },
        {
            "id": 492,
            "map_layer_id": 5,
            "x": 391.5,
            "y": 182.0,
            "node_type": "intersection"
        },
        {
            "id": 493,
            "map_layer_id": 5,
            "x": 419.0,
            "y": 187.0,
            "node_type": "GH409"
        },
        {
            "id": 494,
            "map_layer_id": 5,
            "x": 391.5,
            "y": 134.0,
            "node_type": "intersection"
        },
        {
            "id": 495,
            "map_layer_id": 5,
            "x": 419.0,
            "y": 140.0,
            "node_type": "GH410"
        },
        {
            "id": 496,
            "map_layer_id": 5,
            "x": 414.0,
            "y": 86.0,
            "node_type": "intersection"
        },
        {
            "id": 497,
            "map_layer_id": 5,
            "x": 451.0,
            "y": 88.0,
            "node_type": "up stairs"
        },
        {
            "id": 498,
            "map_layer_id": 5,
            "x": 461.0,
            "y": 74.0,
            "node_type": "down stairs"
        },
        {
            "id": 499,
            "map_layer_id": 5,
            "x": 463.0,
            "y": 54.0,
            "node_type": "GH411"
        },
        {
            "id": 500,
            "map_layer_id": 5,
            "x": 423.0,
            "y": 62.0,
            "node_type": "GH412"
        },
        {
            "id": 501,
            "map_layer_id": 5,
            "x": 364.0,
            "y": 86.0,
            "node_type": "intersection"
        },
        {
            "id": 502,
            "map_layer_id": 5,
            "x": 363.0,
            "y": 66.0,
            "node_type": "GH413"
        },
        {
            "id": 503,
            "map_layer_id": 5,
            "x": 300.0,
            "y": 86.0,
            "node_type": "intersection"
        },
        {
            "id": 504,
            "map_layer_id": 5,
            "x": 305.0,
            "y": 63.0,
            "node_type": "GH414"
        },
        {
            "id": 505,
            "map_layer_id": 5,
            "x": 243.0,
            "y": 80.0,
            "node_type": "intersection"
        },
        {
            "id": 506,
            "map_layer_id": 5,
            "x": 245.0,
            "y": 60.0,
            "node_type": "GH415"
        },
        {
            "id": 507,
            "map_layer_id": 5,
            "x": 186.0,
            "y": 80.0,
            "node_type": "intersection"
        },
        {
            "id": 508,
            "map_layer_id": 5,
            "x": 189.0,
            "y": 57.0,
            "node_type": "GH416"
        },
        {
            "id": 509,
            "map_layer_id": 5,
            "x": 120.0,
            "y": 80.0,
            "node_type": "intersection"
        },
        {
            "id": 510,
            "map_layer_id": 5,
            "x": 129.0,
            "y": 56.0,
            "node_type": "GH417"
        },
        {
            "id": 511,
            "map_layer_id": 5,
            "x": 54.0,
            "y": 80.0,
            "node_type": "intersection"
        },
        {
            "id": 512,
            "map_layer_id": 5,
            "x": 69.0,
            "y": 58.0,
            "node_type": "GH418"
        },
        {
            "id": 513,
            "map_layer_id": 5,
            "x": 8.0,
            "y": 80.0,
            "node_type": "intersection"
        },
        {
            "id": 514,
            "map_layer_id": 5,
            "x": 391.5,
            "y": 348.0,
            "node_type": "intersection"
        },
        {
            "id": 515,
            "map_layer_id": 5,
            "x": 14.0,
            "y": 26.0,
            "node_type": "up stairs"
        },
        {
            "id": 516,
            "map_layer_id": 5,
            "x": 2.0,
            "y": 18.0,
            "node_type": "down stairs"
        },
        {
            "id": 517,
            "map_layer_id": 20,
            "x": 55.0,
            "y": 355.0,
            "node_type": "entrance"
        },
        {
            "id": 518,
            "map_layer_id": 20,
            "x": 159.0,
            "y": 374.0,
            "node_type": "COURT 1"
        },
        {
            "id": 519,
            "map_layer_id": 20,
            "x": 54.0,
            "y": 259.0,
            "node_type": "Male/Female CR"
        },
        {
            "id": 520,
            "map_layer_id": 20,
            "x": 157.0,
            "y": 254.0,
            "node_type": "VOLLEYBALL COURT"
        },
        {
            "id": 521,
            "map_layer_id": 20,
            "x": 66.0,
            "y": 209.0,
            "node_type": "intersection"
        },
        {
            "id": 522,
            "map_layer_id": 20,
            "x": 24.0,
            "y": 207.0,
            "node_type": "intersection"
        },
        {
            "id": 523,
            "map_layer_id": 20,
            "x": 14.0,
            "y": 82.0,
            "node_type": "intersection"
        },
        {
            "id": 524,
            "map_layer_id": 20,
            "x": 159.0,
            "y": 146.0,
            "node_type": "court 2"
        },
        {
            "id": 525,
            "map_layer_id": 20,
            "x": 90.0,
            "y": 73.0,
            "node_type": "entrance"
        },
        {
            "id": 526,
            "map_layer_id": 20,
            "x": 270.0,
            "y": 393.0,
            "node_type": "intersection"
        },
        {
            "id": 527,
            "map_layer_id": 20,
            "x": 262.0,
            "y": 334.0,
            "node_type": "intersection"
        },
        {
            "id": 528,
            "map_layer_id": 20,
            "x": 270.0,
            "y": 261.0,
            "node_type": "Male/femalecr2"
        },
        {
            "id": 529,
            "map_layer_id": 20,
            "x": 261.0,
            "y": 270.0,
            "node_type": "intersection"
        },
        {
            "id": 530,
            "map_layer_id": 20,
            "x": 291.0,
            "y": 200.0,
            "node_type": "intersection"
        },
        {
            "id": 531,
            "map_layer_id": 20,
            "x": 289.0,
            "y": 73.0,
            "node_type": "intersection"
        },
        {
            "id": 532,
            "map_layer_id": 20,
            "x": 227.0,
            "y": 71.0,
            "node_type": "stage"
        },
        {
            "id": 533,
            "map_layer_id": 16,
            "x": 24.0,
            "y": 160.0,
            "node_type": "intersection"
        },
        {
            "id": 534,
            "map_layer_id": 16,
            "x": 24.0,
            "y": 160.0,
            "node_type": "intersection"
        },
        {
            "id": 535,
            "map_layer_id": 16,
            "x": 107.0,
            "y": 34.0,
            "node_type": "intersection"
        },
        {
            "id": 536,
            "map_layer_id": 16,
            "x": 104.0,
            "y": 69.0,
            "node_type": "clinic"
        },
        {
            "id": 537,
            "map_layer_id": 16,
            "x": 299.0,
            "y": 34.0,
            "node_type": "intersection"
        },
        {
            "id": 538,
            "map_layer_id": 16,
            "x": 304.0,
            "y": 63.0,
            "node_type": "BETA ROOMS"
        },
        {
            "id": 539,
            "map_layer_id": 16,
            "x": 511.0,
            "y": 34.0,
            "node_type": "intersection"
        },
        {
            "id": 540,
            "map_layer_id": 16,
            "x": 512.0,
            "y": 70.0,
            "node_type": "CCNA"
        },
        {
            "id": 541,
            "map_layer_id": 19,
            "x": 315.0,
            "y": 291.0,
            "node_type": "entrance"
        },
        {
            "id": 542,
            "map_layer_id": 21,
            "x": 9.0,
            "y": 166,
            "node_type": "entrance"
        },
        {
            "id": 543,
            "map_layer_id": 14,
            "x": 616.0,
            "y": 27.0,
            "node_type": "entrance"
        },
        {
            "id": 544,
            "map_layer_id": 14,
            "x": 566.0,
            "y": 17.0,
            "node_type": "intersection"
        },
        {
            "id": 545,
            "map_layer_id": 14,
            "x": 570.0,
            "y": 70.0,
            "node_type": "NH101"
        },
        {
            "id": 546,
            "map_layer_id": 14,
            "x": 438.0,
            "y": 17.0,
            "node_type": "intersection"
        },
        {
            "id": 547,
            "map_layer_id": 14,
            "x": 447.0,
            "y": 77.0,
            "node_type": "NH102"
        },
        {
            "id": 548,
            "map_layer_id": 14,
            "x": 322.0,
            "y": 17.0,
            "node_type": "intersection"
        },
        {
            "id": 549,
            "map_layer_id": 14,
            "x": 326.0,
            "y": 72.0,
            "node_type": "NH103"
        },
        {
            "id": 550,
            "map_layer_id": 14,
            "x": 199.0,
            "y": 17.0,
            "node_type": "intersection"
        },
        {
            "id": 551,
            "map_layer_id": 14,
            "x": 198.0,
            "y": 76.0,
            "node_type": "NH104"
        },
        {
            "id": 552,
            "map_layer_id": 14,
            "x": 70.0,
            "y": 17.0,
            "node_type": "intersection"
        },
        {
            "id": 553,
            "map_layer_id": 14,
            "x": 69.0,
            "y": 71.0,
            "node_type": "NH105"
        },
        {
            "id": 554,
            "map_layer_id": 14,
            "x": 10.0,
            "y": 40.0,
            "node_type": "intersection"
        },
        {
            "id": 555,
            "map_layer_id": 18,
            "x": 818.0,
            "y": 146.0,
            "node_type": "Canteen"
        },
        {
            "id": 556,
            "map_layer_id": 18,
            "x": 14.0,
            "y": 221.0,
            "node_type": "Canteen"
        },
        {
            "id": 557,
            "map_layer_id": 15,
            "x": 525.0,
            "y": 176.0,
            "node_type": "entrance"
        },
        {
            "id": 558,
            "map_layer_id": 15,
            "x": 451.0,
            "y": 175.0,
            "node_type": "intersection"
        },
        {
            "id": 559,
            "map_layer_id": 15,
            "x": 253.0,
            "y": 180.0,
            "node_type": "TANJANCO GYM"
        },
        {
            "id": 560,
            "map_layer_id": 15,
            "x": 447.0,
            "y": 320.0,
            "node_type": "TH 1"
        },
        {
            "id": 561,
            "map_layer_id": 15,
            "x": 448.0,
            "y": 237.0,
            "node_type": "TH 2"
        },
        {
            "id": 562,
            "map_layer_id": 15,
            "x": 445.0,
            "y": 123.0,
            "node_type": "TH 3"
        },
        {
            "id": 563,
            "map_layer_id": 15,
            "x": 444.0,
            "y": 43.0,
            "node_type": "TH 4"
        },
        {
            "id": 564,
            "map_layer_id": 17,
            "x": 12.0,
            "y": 159.0,
            "node_type": "cahier 1 to 6"
        },
        {
            "id": 565,
            "map_layer_id": 17,
            "x": 11.0,
            "y": 18.0,
            "node_type": "intersection"
        },
        {
            "id": 566,
            "map_layer_id": 17,
            "x": 183.0,
            "y": 23.0,
            "node_type": "Window 7 to 9"
        },
        {
            "id": 567,
            "map_layer_id": 17,
            "x": 419.0,
            "y": 21.0,
            "node_type": "College Accountancy"
        }
    ],
    "places": [
        {
            "id": 1,
            "node_id": 14,
            "floor_id": null,
            "place_name": "Main Entrance",
            "category": "entrance",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.965974,
            "longitude": 120.634756
        },
        {
            "id": 2,
            "node_id": 15,
            "floor_id": null,
            "place_name": "Back Entrance",
            "category": "entrance",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.967736745959561,
            "longitude": 120.63524074130413
        },
        {
            "id": 3,
            "node_id": 16,
            "floor_id": null,
            "place_name": "Puno Hall",
            "category": "building",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.966216388304643,
            "longitude": 120.63468986206237
        },
        {
            "id": 4,
            "node_id": 17,
            "floor_id": null,
            "place_name": "Limlingan Hall",
            "category": "building",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.966656311217118,
            "longitude": 120.63506497231452
        },
        {
            "id": 5,
            "node_id": 18,
            "floor_id": null,
            "place_name": "Narciso Hall",
            "category": "building",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.967341833424882,
            "longitude": 120.63500988145604
        },
        {
            "id": 6,
            "node_id": 19,
            "floor_id": null,
            "place_name": "Tanjanco Hall",
            "category": "building",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.96721784469152,
            "longitude": 120.63545651698682
        },
        {
            "id": 7,
            "node_id": 21,
            "floor_id": null,
            "place_name": "Banzali Hall - Entrance 1",
            "category": "building",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.966000295166525,
            "longitude": 120.63518446787027
        },
        {
            "id": 8,
            "node_id": 20,
            "floor_id": null,
            "place_name": "Banzali Hall - Entrance 2",
            "category": "building",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.966550814612336,
            "longitude": 120.63573353283628
        },
        {
            "id": 9,
            "node_id": 22,
            "floor_id": null,
            "place_name": "Canteen",
            "category": "facility",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.967372635685557,
            "longitude": 120.63558929896104
        },
        {
            "id": 10,
            "node_id": 23,
            "floor_id": null,
            "place_name": "Goseco Hall - Entrance 2",
            "category": "building",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.967359679636127,
            "longitude": 120.63566976523514
        },
        {
            "id": 11,
            "node_id": 24,
            "floor_id": null,
            "place_name": "Goseco Hall - Entrance 1",
            "category": "building",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.966998533802045,
            "longitude": 120.63542211796147
        },
        {
            "id": 12,
            "node_id": 25,
            "floor_id": null,
            "place_name": "Eating Area",
            "category": "facility",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.967417334050083,
            "longitude": 120.63572005665644
        },
        {
            "id": 13,
            "node_id": 26,
            "floor_id": null,
            "place_name": "Cashier",
            "category": "office",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.966715403113588,
            "longitude": 120.63518883362323
        },
        {
            "id": 14,
            "node_id": 27,
            "floor_id": null,
            "place_name": "Chapel",
            "category": "facility",
            "description": null,
            "arrival_radius": 10,
            "latitude": 14.96588272495328,
            "longitude": 120.63491921335928
        },
        {
            "id": 15,
            "node_id": null,
            "floor_id": 1,
            "place_name": "BETA 102",
            "category": "facility",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 16,
            "node_id": 258,
            "floor_id": 1,
            "place_name": "BH101",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 17,
            "node_id": 256,
            "floor_id": 1,
            "place_name": "BH102",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 18,
            "node_id": 254,
            "floor_id": 1,
            "place_name": "BH103",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 19,
            "node_id": 252,
            "floor_id": 1,
            "place_name": "BH104",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 20,
            "node_id": 250,
            "floor_id": 1,
            "place_name": "BH105",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 21,
            "node_id": 247,
            "floor_id": 1,
            "place_name": "BH106",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 22,
            "node_id": null,
            "floor_id": 1,
            "place_name": "BH107",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 23,
            "node_id": 244,
            "floor_id": 1,
            "place_name": "BH108",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 24,
            "node_id": 242,
            "floor_id": 1,
            "place_name": "BH109",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 25,
            "node_id": 271,
            "floor_id": 2,
            "place_name": "MONTE OFFICE",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 26,
            "node_id": 289,
            "floor_id": 2,
            "place_name": "BH201",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 27,
            "node_id": 287,
            "floor_id": 2,
            "place_name": "BH202",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 28,
            "node_id": 285,
            "floor_id": 2,
            "place_name": "BH203",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 29,
            "node_id": 283,
            "floor_id": 2,
            "place_name": "BH204",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 30,
            "node_id": 281,
            "floor_id": 2,
            "place_name": "BH205",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 31,
            "node_id": 279,
            "floor_id": 2,
            "place_name": "BH206",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 32,
            "node_id": 277,
            "floor_id": 2,
            "place_name": "BH207",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 33,
            "node_id": 275,
            "floor_id": 2,
            "place_name": "BH208",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 34,
            "node_id": 273,
            "floor_id": 2,
            "place_name": "BH209",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 35,
            "node_id": 319,
            "floor_id": 3,
            "place_name": "BH301",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 36,
            "node_id": 317,
            "floor_id": 3,
            "place_name": "BH302",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 37,
            "node_id": 315,
            "floor_id": 3,
            "place_name": "BH303",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 38,
            "node_id": 313,
            "floor_id": 3,
            "place_name": "BH304",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 39,
            "node_id": 311,
            "floor_id": 3,
            "place_name": "BH305",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 40,
            "node_id": 309,
            "floor_id": 3,
            "place_name": "BH306",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 41,
            "node_id": 307,
            "floor_id": 3,
            "place_name": "BH307",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 42,
            "node_id": 305,
            "floor_id": 3,
            "place_name": "BH308",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 43,
            "node_id": 303,
            "floor_id": 3,
            "place_name": "BH309",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 44,
            "node_id": 329,
            "floor_id": 4,
            "place_name": "GH101",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 45,
            "node_id": 331,
            "floor_id": 4,
            "place_name": "GH102",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 46,
            "node_id": 333,
            "floor_id": 4,
            "place_name": "GH103",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 47,
            "node_id": 335,
            "floor_id": 4,
            "place_name": "GH104",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 48,
            "node_id": 337,
            "floor_id": 4,
            "place_name": "GH105",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 49,
            "node_id": 340,
            "floor_id": 4,
            "place_name": "GH106",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 50,
            "node_id": 344,
            "floor_id": 4,
            "place_name": "GH107",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 51,
            "node_id": 346,
            "floor_id": 4,
            "place_name": "GH108",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 52,
            "node_id": 348,
            "floor_id": 4,
            "place_name": "GH109",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 53,
            "node_id": 350,
            "floor_id": 4,
            "place_name": "GH110",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 54,
            "node_id": 353,
            "floor_id": 4,
            "place_name": "GH111",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 55,
            "node_id": 355,
            "floor_id": 4,
            "place_name": "GH112",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 56,
            "node_id": 357,
            "floor_id": 4,
            "place_name": "GH113",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 57,
            "node_id": 359,
            "floor_id": 4,
            "place_name": "GH114",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 58,
            "node_id": 361,
            "floor_id": 4,
            "place_name": "GH115",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 59,
            "node_id": 363,
            "floor_id": 4,
            "place_name": "GH116",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 60,
            "node_id": 365,
            "floor_id": 4,
            "place_name": "GH117",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 61,
            "node_id": 411,
            "floor_id": 5,
            "place_name": "INTER OFFICE",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 62,
            "node_id": 409,
            "floor_id": 5,
            "place_name": "ALUMNI OFFICE",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 63,
            "node_id": 386,
            "floor_id": 5,
            "place_name": "GUIDANCE OFFICE",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 64,
            "node_id": 405,
            "floor_id": 5,
            "place_name": "TESTING CENTER",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 65,
            "node_id": 392,
            "floor_id": 5,
            "place_name": "FACULTY OFFICE",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 66,
            "node_id": 394,
            "floor_id": 5,
            "place_name": "HIGH SCHOOL LIBRARY",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 67,
            "node_id": null,
            "floor_id": 5,
            "place_name": "HIGH SCHOOL FACULTY",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 68,
            "node_id": 384,
            "floor_id": 5,
            "place_name": "GH212",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 69,
            "node_id": 382,
            "floor_id": 5,
            "place_name": "GH213",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 70,
            "node_id": 380,
            "floor_id": 5,
            "place_name": "GH214",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 71,
            "node_id": 378,
            "floor_id": 5,
            "place_name": "GH215",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 72,
            "node_id": 375,
            "floor_id": 5,
            "place_name": "GH216",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 73,
            "node_id": 373,
            "floor_id": 5,
            "place_name": "GH217",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 74,
            "node_id": 371,
            "floor_id": 5,
            "place_name": "GH218",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 75,
            "node_id": 421,
            "floor_id": 6,
            "place_name": "GH301",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 76,
            "node_id": 423,
            "floor_id": 6,
            "place_name": "GH302",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 77,
            "node_id": 425,
            "floor_id": 6,
            "place_name": "GH303",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 78,
            "node_id": 427,
            "floor_id": 6,
            "place_name": "GH304",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 79,
            "node_id": 429,
            "floor_id": 6,
            "place_name": "GH305",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 80,
            "node_id": 431,
            "floor_id": 6,
            "place_name": "GH306",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 81,
            "node_id": 438,
            "floor_id": 6,
            "place_name": "GH307",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 82,
            "node_id": null,
            "floor_id": 6,
            "place_name": "GH308",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 83,
            "node_id": 441,
            "floor_id": 6,
            "place_name": "GH309",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 84,
            "node_id": 443,
            "floor_id": 6,
            "place_name": "GH310",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 85,
            "node_id": 447,
            "floor_id": 6,
            "place_name": "GH311",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 86,
            "node_id": 449,
            "floor_id": 6,
            "place_name": "GH312",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 87,
            "node_id": 451,
            "floor_id": 6,
            "place_name": "GH313",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 88,
            "node_id": 453,
            "floor_id": 6,
            "place_name": "GH314",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 89,
            "node_id": 455,
            "floor_id": 6,
            "place_name": "GH315",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 90,
            "node_id": 457,
            "floor_id": 6,
            "place_name": "GH316",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 91,
            "node_id": 459,
            "floor_id": 6,
            "place_name": "GH317",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 92,
            "node_id": 461,
            "floor_id": 6,
            "place_name": "GH318",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 93,
            "node_id": 469,
            "floor_id": 7,
            "place_name": "GH401",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 94,
            "node_id": 471,
            "floor_id": 7,
            "place_name": "GH402",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 95,
            "node_id": 473,
            "floor_id": 7,
            "place_name": "GH403",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 96,
            "node_id": 475,
            "floor_id": 7,
            "place_name": "GH404",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 97,
            "node_id": 477,
            "floor_id": 7,
            "place_name": "GH405",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 98,
            "node_id": 479,
            "floor_id": 7,
            "place_name": "GH406",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 99,
            "node_id": 485,
            "floor_id": 7,
            "place_name": "GNC HOTEL",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 100,
            "node_id": 487,
            "floor_id": 7,
            "place_name": "GNC BANK",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 101,
            "node_id": 489,
            "floor_id": 7,
            "place_name": "GH407",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 102,
            "node_id": 491,
            "floor_id": 7,
            "place_name": "GH408",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 103,
            "node_id": 493,
            "floor_id": 7,
            "place_name": "GH409",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 104,
            "node_id": 495,
            "floor_id": 7,
            "place_name": "GH410",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 105,
            "node_id": 499,
            "floor_id": 7,
            "place_name": "GH411",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 106,
            "node_id": 500,
            "floor_id": 7,
            "place_name": "GH412",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 107,
            "node_id": 502,
            "floor_id": 7,
            "place_name": "GH413",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 108,
            "node_id": 504,
            "floor_id": 7,
            "place_name": "GH414",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 109,
            "node_id": 506,
            "floor_id": 7,
            "place_name": "GH415",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 110,
            "node_id": 508,
            "floor_id": 7,
            "place_name": "GH416",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 111,
            "node_id": 510,
            "floor_id": 7,
            "place_name": "GH417",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 112,
            "node_id": 512,
            "floor_id": 7,
            "place_name": "GH418",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 113,
            "node_id": 29,
            "floor_id": 8,
            "place_name": "ADMINISTRATION OFFICE",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 114,
            "node_id": 32,
            "floor_id": 8,
            "place_name": "PH101",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 115,
            "node_id": 34,
            "floor_id": 8,
            "place_name": "PH102",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 116,
            "node_id": 36,
            "floor_id": 8,
            "place_name": "PH103",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 117,
            "node_id": 38,
            "floor_id": 8,
            "place_name": "PH104",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 118,
            "node_id": 40,
            "floor_id": 8,
            "place_name": "PH105",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 119,
            "node_id": 42,
            "floor_id": 8,
            "place_name": "PH106",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 120,
            "node_id": 47,
            "floor_id": 8,
            "place_name": "LH101",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 121,
            "node_id": 49,
            "floor_id": 8,
            "place_name": "LH102",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 122,
            "node_id": 51,
            "floor_id": 8,
            "place_name": "LH103",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 123,
            "node_id": 53,
            "floor_id": 8,
            "place_name": "LH104",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 124,
            "node_id": 55,
            "floor_id": 8,
            "place_name": "LH105",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 125,
            "node_id": 57,
            "floor_id": 8,
            "place_name": "LH106",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 126,
            "node_id": 60,
            "floor_id": 8,
            "place_name": "LH107",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 127,
            "node_id": 62,
            "floor_id": 8,
            "place_name": "LH108",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 128,
            "node_id": 64,
            "floor_id": 8,
            "place_name": "LH109",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 129,
            "node_id": 66,
            "floor_id": 8,
            "place_name": "LH110",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 130,
            "node_id": 68,
            "floor_id": 8,
            "place_name": "LH111",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 131,
            "node_id": 70,
            "floor_id": 8,
            "place_name": "LH112",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 132,
            "node_id": null,
            "floor_id": 9,
            "place_name": "CONFERENCE ROOM",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 133,
            "node_id": 77,
            "floor_id": 9,
            "place_name": "COLLEGE LIBRARY",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 134,
            "node_id": 83,
            "floor_id": 9,
            "place_name": "OFFICE OF THE HEAD CLUSTER",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 135,
            "node_id": 85,
            "floor_id": 9,
            "place_name": "COLLEGE OF EDUCATION",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 136,
            "node_id": 87,
            "floor_id": 9,
            "place_name": "COLLEGE OF BUSINESS ADMINISTRATION",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 137,
            "node_id": 89,
            "floor_id": 9,
            "place_name": "MIS",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 138,
            "node_id": null,
            "floor_id": 9,
            "place_name": "COLLEGE",
            "category": "facility",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 139,
            "node_id": null,
            "floor_id": 9,
            "place_name": "PHARMACY AND MED TECH",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 140,
            "node_id": 93,
            "floor_id": 9,
            "place_name": "COLLEGE OF ENGINEERING",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 141,
            "node_id": 95,
            "floor_id": 9,
            "place_name": "COLLEGE OF NURSING",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 142,
            "node_id": 98,
            "floor_id": 9,
            "place_name": "LH207",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 143,
            "node_id": 100,
            "floor_id": 9,
            "place_name": "LH208",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 144,
            "node_id": 102,
            "floor_id": 9,
            "place_name": "LH209",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 145,
            "node_id": 104,
            "floor_id": 9,
            "place_name": "LH210",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 146,
            "node_id": 106,
            "floor_id": 9,
            "place_name": "LH211",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 147,
            "node_id": 108,
            "floor_id": 9,
            "place_name": "LH212",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 148,
            "node_id": 110,
            "floor_id": 9,
            "place_name": "OSA",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 149,
            "node_id": 112,
            "floor_id": 9,
            "place_name": "AUDITORIUM",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 150,
            "node_id": 118,
            "floor_id": 10,
            "place_name": "BULWAGAN ALUMNI",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 151,
            "node_id": 121,
            "floor_id": 10,
            "place_name": "PH301",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 152,
            "node_id": 123,
            "floor_id": 10,
            "place_name": "PH302",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 153,
            "node_id": 125,
            "floor_id": 10,
            "place_name": "PH303",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 154,
            "node_id": 127,
            "floor_id": 10,
            "place_name": "PH304",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 155,
            "node_id": 129,
            "floor_id": 10,
            "place_name": "PH305",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 156,
            "node_id": null,
            "floor_id": 10,
            "place_name": "LH301",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 157,
            "node_id": 136,
            "floor_id": 10,
            "place_name": "LH302",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 158,
            "node_id": 138,
            "floor_id": 10,
            "place_name": "LH303",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 159,
            "node_id": 140,
            "floor_id": 10,
            "place_name": "LH304",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 160,
            "node_id": 142,
            "floor_id": 10,
            "place_name": "LH305",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 161,
            "node_id": 144,
            "floor_id": 10,
            "place_name": "LH306",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 162,
            "node_id": 146,
            "floor_id": 10,
            "place_name": "LH307",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 163,
            "node_id": 152,
            "floor_id": 10,
            "place_name": "LH308",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 164,
            "node_id": 154,
            "floor_id": 10,
            "place_name": "LH309",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 165,
            "node_id": 156,
            "floor_id": 10,
            "place_name": "LH310",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 166,
            "node_id": 158,
            "floor_id": 10,
            "place_name": "LH311",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 167,
            "node_id": 160,
            "floor_id": 10,
            "place_name": "LH312",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 168,
            "node_id": 168,
            "floor_id": 11,
            "place_name": "PH401",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 169,
            "node_id": 170,
            "floor_id": 11,
            "place_name": "PH402",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 170,
            "node_id": 172,
            "floor_id": 11,
            "place_name": "PH403",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 171,
            "node_id": 174,
            "floor_id": 11,
            "place_name": "PH404",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 172,
            "node_id": 176,
            "floor_id": 11,
            "place_name": "PH405",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 173,
            "node_id": null,
            "floor_id": 11,
            "place_name": "LH401",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 174,
            "node_id": null,
            "floor_id": 11,
            "place_name": "LH402",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 175,
            "node_id": null,
            "floor_id": 11,
            "place_name": "LH403",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 176,
            "node_id": null,
            "floor_id": 11,
            "place_name": "LH404",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 177,
            "node_id": null,
            "floor_id": 11,
            "place_name": "LH405",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 178,
            "node_id": null,
            "floor_id": 11,
            "place_name": "LH406",
            "category": "room",
            "description": "No map node configured yet; add a node before enabling navigation.",
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 179,
            "node_id": 195,
            "floor_id": 11,
            "place_name": "LH407",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 180,
            "node_id": 197,
            "floor_id": 11,
            "place_name": "LH408",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 181,
            "node_id": 199,
            "floor_id": 11,
            "place_name": "LH409",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 182,
            "node_id": 201,
            "floor_id": 11,
            "place_name": "LH410",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 183,
            "node_id": 203,
            "floor_id": 11,
            "place_name": "LH411",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 184,
            "node_id": 204,
            "floor_id": 11,
            "place_name": "LH412",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 185,
            "node_id": 210,
            "floor_id": 12,
            "place_name": "LH501",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 186,
            "node_id": 212,
            "floor_id": 12,
            "place_name": "LH502",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 187,
            "node_id": 214,
            "floor_id": 12,
            "place_name": "LH503",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 188,
            "node_id": 216,
            "floor_id": 12,
            "place_name": "LH504",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 189,
            "node_id": 218,
            "floor_id": 12,
            "place_name": "LH505",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 190,
            "node_id": 220,
            "floor_id": 12,
            "place_name": "LH506",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 191,
            "node_id": 223,
            "floor_id": 12,
            "place_name": "LH507",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 192,
            "node_id": 225,
            "floor_id": 12,
            "place_name": "LH508",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 193,
            "node_id": 227,
            "floor_id": 12,
            "place_name": "LH509",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 194,
            "node_id": 229,
            "floor_id": 12,
            "place_name": "LH510",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 195,
            "node_id": 231,
            "floor_id": 12,
            "place_name": "LH511",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 196,
            "node_id": 560,
            "floor_id": 13,
            "place_name": "TH 1",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 197,
            "node_id": 561,
            "floor_id": 13,
            "place_name": "TH 2",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 198,
            "node_id": 562,
            "floor_id": 13,
            "place_name": "TH 3",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 199,
            "node_id": 563,
            "floor_id": 13,
            "place_name": "TH 4",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 200,
            "node_id": 545,
            "floor_id": 14,
            "place_name": "NH 101",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 201,
            "node_id": 547,
            "floor_id": 14,
            "place_name": "NH 102",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 202,
            "node_id": 549,
            "floor_id": 14,
            "place_name": "NH 103",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 203,
            "node_id": 551,
            "floor_id": 14,
            "place_name": "NH 104",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 204,
            "node_id": 553,
            "floor_id": 14,
            "place_name": "NH 105",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 205,
            "node_id": 45,
            "floor_id": 8,
            "place_name": "CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 206,
            "node_id": 91,
            "floor_id": 9,
            "place_name": "COLLEGE OF PHARMACY AND MEDTECH",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 207,
            "node_id": 134,
            "floor_id": 10,
            "place_name": "Female CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 208,
            "node_id": 150,
            "floor_id": 10,
            "place_name": "LH307",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 209,
            "node_id": 162,
            "floor_id": 10,
            "place_name": "Male CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 210,
            "node_id": 180,
            "floor_id": 11,
            "place_name": "Male CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 211,
            "node_id": 182,
            "floor_id": 11,
            "place_name": "LH101",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 212,
            "node_id": 184,
            "floor_id": 11,
            "place_name": "LH102",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 213,
            "node_id": 186,
            "floor_id": 11,
            "place_name": "LH103",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 214,
            "node_id": 188,
            "floor_id": 11,
            "place_name": "LH104",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 215,
            "node_id": 190,
            "floor_id": 11,
            "place_name": "LH105",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 216,
            "node_id": 192,
            "floor_id": 11,
            "place_name": "LH106",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 217,
            "node_id": 209,
            "floor_id": 12,
            "place_name": "Male/Female CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 218,
            "node_id": 233,
            "floor_id": 12,
            "place_name": "LH512",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 219,
            "node_id": 239,
            "floor_id": 1,
            "place_name": "Male CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 220,
            "node_id": 261,
            "floor_id": 1,
            "place_name": "Female CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 221,
            "node_id": 269,
            "floor_id": 2,
            "place_name": "Female CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 222,
            "node_id": 291,
            "floor_id": 2,
            "place_name": "Male CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 223,
            "node_id": 391,
            "floor_id": 5,
            "place_name": "Male CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 224,
            "node_id": 396,
            "floor_id": 5,
            "place_name": "HS LIBRARY 2ND ENTRANCE",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 225,
            "node_id": 401,
            "floor_id": 5,
            "place_name": "FACULTY OFFICE",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 226,
            "node_id": 403,
            "floor_id": 5,
            "place_name": "SCOOL SUPPLIES",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 227,
            "node_id": 407,
            "floor_id": 5,
            "place_name": "GUIDANCE OFFICE",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 228,
            "node_id": 433,
            "floor_id": 6,
            "place_name": "CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 229,
            "node_id": 481,
            "floor_id": 7,
            "place_name": "Male CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 230,
            "node_id": 518,
            "floor_id": null,
            "place_name": "COURT 1",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 231,
            "node_id": 519,
            "floor_id": null,
            "place_name": "Male/Female CR",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 232,
            "node_id": 520,
            "floor_id": null,
            "place_name": "VOLLEYBALL COURT",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 233,
            "node_id": 524,
            "floor_id": null,
            "place_name": "court 2",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 234,
            "node_id": 528,
            "floor_id": null,
            "place_name": "Male/femalecr2",
            "category": "restroom",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 235,
            "node_id": 532,
            "floor_id": null,
            "place_name": "stage",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 236,
            "node_id": 536,
            "floor_id": null,
            "place_name": "clinic",
            "category": "office",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 237,
            "node_id": 538,
            "floor_id": null,
            "place_name": "BETA ROOMS",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 238,
            "node_id": 540,
            "floor_id": null,
            "place_name": "CCNA",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 239,
            "node_id": 555,
            "floor_id": null,
            "place_name": "Canteen",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 240,
            "node_id": 556,
            "floor_id": null,
            "place_name": "Canteen",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 241,
            "node_id": 559,
            "floor_id": 13,
            "place_name": "TANJANCO GYM",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 242,
            "node_id": 564,
            "floor_id": null,
            "place_name": "cahier 1 to 6",
            "category": "room",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 243,
            "node_id": 566,
            "floor_id": null,
            "place_name": "Window 7 to 9",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        },
        {
            "id": 244,
            "node_id": 567,
            "floor_id": null,
            "place_name": "College Accountancy",
            "category": "facility",
            "description": null,
            "arrival_radius": 5,
            "latitude": null,
            "longitude": null
        }
    ],
    "edges": [
        {
            "from_node_id": 14,
            "to_node_id": 1,
            "distance": 107.23,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 1,
            "to_node_id": 2,
            "distance": 53.01,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 2,
            "to_node_id": 16,
            "distance": 22.09,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 2,
            "to_node_id": 12,
            "distance": 232.03,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 12,
            "to_node_id": 27,
            "distance": 50.64,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 12,
            "to_node_id": 21,
            "distance": 18.79,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 2,
            "to_node_id": 3,
            "distance": 202.2,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 3,
            "to_node_id": 17,
            "distance": 35.01,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 3,
            "to_node_id": 4,
            "distance": 82.05,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 4,
            "to_node_id": 26,
            "distance": 55.01,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 4,
            "to_node_id": 5,
            "distance": 111.0,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 5,
            "to_node_id": 24,
            "distance": 45.54,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 5,
            "to_node_id": 6,
            "distance": 23.09,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 6,
            "to_node_id": 7,
            "distance": 301.01,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 7,
            "to_node_id": 18,
            "distance": 18.0,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 6,
            "to_node_id": 8,
            "distance": 85.01,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 8,
            "to_node_id": 19,
            "distance": 50.01,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 8,
            "to_node_id": 9,
            "distance": 102.0,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 9,
            "to_node_id": 23,
            "distance": 38.05,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 9,
            "to_node_id": 22,
            "distance": 32.06,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 9,
            "to_node_id": 10,
            "distance": 61.03,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 10,
            "to_node_id": 11,
            "distance": 40.01,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 11,
            "to_node_id": 25,
            "distance": 19.0,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 10,
            "to_node_id": 15,
            "distance": 476.0,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 12,
            "to_node_id": 13,
            "distance": 345.01,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 13,
            "to_node_id": 20,
            "distance": 44.01,
            "path_type": "outdoor_path",
            "is_bidirectional": true
        },
        {
            "from_node_id": 326,
            "to_node_id": 325,
            "distance": 39.56,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 327,
            "to_node_id": 326,
            "distance": 28.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 327,
            "to_node_id": 328,
            "distance": 34.82,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 328,
            "to_node_id": 330,
            "distance": 58.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 330,
            "to_node_id": 332,
            "distance": 62.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 332,
            "to_node_id": 334,
            "distance": 60.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 334,
            "to_node_id": 336,
            "distance": 60.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 336,
            "to_node_id": 338,
            "distance": 95.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 338,
            "to_node_id": 339,
            "distance": 49.24,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 341,
            "to_node_id": 339,
            "distance": 59.13,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 341,
            "to_node_id": 342,
            "distance": 27.59,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 343,
            "to_node_id": 342,
            "distance": 69.64,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 345,
            "to_node_id": 343,
            "distance": 151.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 347,
            "to_node_id": 345,
            "distance": 47.76,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 349,
            "to_node_id": 347,
            "distance": 42.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 351,
            "to_node_id": 349,
            "distance": 58.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 356,
            "to_node_id": 354,
            "distance": 58.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 358,
            "to_node_id": 356,
            "distance": 66.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 360,
            "to_node_id": 358,
            "distance": 52.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 362,
            "to_node_id": 360,
            "distance": 65.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 364,
            "to_node_id": 362,
            "distance": 54.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 366,
            "to_node_id": 364,
            "distance": 36.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 367,
            "to_node_id": 366,
            "distance": 56.04,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 328,
            "to_node_id": 329,
            "distance": 24.58,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 330,
            "to_node_id": 331,
            "distance": 23.69,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 332,
            "to_node_id": 333,
            "distance": 21.87,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 334,
            "to_node_id": 335,
            "distance": 22.59,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 336,
            "to_node_id": 337,
            "distance": 22.52,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 340,
            "to_node_id": 343,
            "distance": 10.82,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 345,
            "to_node_id": 344,
            "distance": 55.04,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 345,
            "to_node_id": 346,
            "distance": 26.0,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 347,
            "to_node_id": 348,
            "distance": 16.5,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 349,
            "to_node_id": 350,
            "distance": 17.24,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 353,
            "to_node_id": 351,
            "distance": 34.0,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 355,
            "to_node_id": 354,
            "distance": 21.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 357,
            "to_node_id": 356,
            "distance": 22.0,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 359,
            "to_node_id": 358,
            "distance": 22.2,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 361,
            "to_node_id": 360,
            "distance": 22.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 363,
            "to_node_id": 362,
            "distance": 21.38,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 365,
            "to_node_id": 364,
            "distance": 20.1,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 354,
            "to_node_id": 351,
            "distance": 60.9,
            "path_type": "indoor_corridor_inferred",
            "is_bidirectional": true
        },
        {
            "from_node_id": 325,
            "to_node_id": 352,
            "distance": 73.55,
            "path_type": "indoor_corridor_inferred",
            "is_bidirectional": true
        },
        {
            "from_node_id": 368,
            "to_node_id": 369,
            "distance": 21.63,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 369,
            "to_node_id": 370,
            "distance": 54.92,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 370,
            "to_node_id": 372,
            "distance": 65.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 372,
            "to_node_id": 374,
            "distance": 60.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 376,
            "to_node_id": 374,
            "distance": 22.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 376,
            "to_node_id": 377,
            "distance": 105.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 377,
            "to_node_id": 379,
            "distance": 44.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 379,
            "to_node_id": 381,
            "distance": 49.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 381,
            "to_node_id": 383,
            "distance": 51.35,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 383,
            "to_node_id": 385,
            "distance": 45.01,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 385,
            "to_node_id": 387,
            "distance": 33.73,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 387,
            "to_node_id": 388,
            "distance": 44.78,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 388,
            "to_node_id": 389,
            "distance": 18.03,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 390,
            "to_node_id": 389,
            "distance": 94.49,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 390,
            "to_node_id": 393,
            "distance": 99.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 393,
            "to_node_id": 395,
            "distance": 75.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 395,
            "to_node_id": 397,
            "distance": 63.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 397,
            "to_node_id": 398,
            "distance": 60.41,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 398,
            "to_node_id": 399,
            "distance": 29.15,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 400,
            "to_node_id": 399,
            "distance": 112.64,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 402,
            "to_node_id": 400,
            "distance": 57.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 404,
            "to_node_id": 402,
            "distance": 53.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 406,
            "to_node_id": 404,
            "distance": 59.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 408,
            "to_node_id": 406,
            "distance": 76.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 410,
            "to_node_id": 408,
            "distance": 70.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 412,
            "to_node_id": 410,
            "distance": 37.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 412,
            "to_node_id": 413,
            "distance": 26.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 413,
            "to_node_id": 414,
            "distance": 26.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 414,
            "to_node_id": 415,
            "distance": 24.04,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 416,
            "to_node_id": 415,
            "distance": 21.54,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 371,
            "to_node_id": 372,
            "distance": 32.8,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 373,
            "to_node_id": 372,
            "distance": 25.55,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 375,
            "to_node_id": 374,
            "distance": 21.0,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 378,
            "to_node_id": 377,
            "distance": 21.93,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 380,
            "to_node_id": 379,
            "distance": 24.7,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 382,
            "to_node_id": 381,
            "distance": 22.83,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 384,
            "to_node_id": 383,
            "distance": 29.83,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 386,
            "to_node_id": 385,
            "distance": 27.66,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 399,
            "to_node_id": 391,
            "distance": 42.45,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 390,
            "to_node_id": 392,
            "distance": 29.55,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 393,
            "to_node_id": 394,
            "distance": 27.46,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 395,
            "to_node_id": 396,
            "distance": 25.18,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 400,
            "to_node_id": 401,
            "distance": 36.07,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 404,
            "to_node_id": 403,
            "distance": 35.47,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 404,
            "to_node_id": 405,
            "distance": 31.06,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 406,
            "to_node_id": 407,
            "distance": 33.3,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 408,
            "to_node_id": 409,
            "distance": 27.46,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 410,
            "to_node_id": 411,
            "distance": 37.48,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 417,
            "to_node_id": 418,
            "distance": 22.8,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 419,
            "to_node_id": 418,
            "distance": 59.81,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 419,
            "to_node_id": 420,
            "distance": 47.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 420,
            "to_node_id": 422,
            "distance": 88.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 422,
            "to_node_id": 424,
            "distance": 76.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 424,
            "to_node_id": 426,
            "distance": 71.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 426,
            "to_node_id": 428,
            "distance": 66.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 428,
            "to_node_id": 430,
            "distance": 89.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 430,
            "to_node_id": 432,
            "distance": 77.25,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 432,
            "to_node_id": 434,
            "distance": 38.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 434,
            "to_node_id": 435,
            "distance": 32.65,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 436,
            "to_node_id": 435,
            "distance": 74.71,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 437,
            "to_node_id": 436,
            "distance": 73.33,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 439,
            "to_node_id": 437,
            "distance": 63.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 440,
            "to_node_id": 439,
            "distance": 61.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 442,
            "to_node_id": 440,
            "distance": 65.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 442,
            "to_node_id": 444,
            "distance": 65.31,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 445,
            "to_node_id": 444,
            "distance": 30.02,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 446,
            "to_node_id": 445,
            "distance": 42.11,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 448,
            "to_node_id": 446,
            "distance": 56.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 448,
            "to_node_id": 450,
            "distance": 3.61,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 452,
            "to_node_id": 450,
            "distance": 72.06,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 454,
            "to_node_id": 452,
            "distance": 80.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 454,
            "to_node_id": 456,
            "distance": 14.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 458,
            "to_node_id": 456,
            "distance": 165.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 460,
            "to_node_id": 458,
            "distance": 79.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 462,
            "to_node_id": 460,
            "distance": 74.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 463,
            "to_node_id": 462,
            "distance": 86.21,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 464,
            "to_node_id": 463,
            "distance": 14.04,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 420,
            "to_node_id": 421,
            "distance": 32.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 422,
            "to_node_id": 423,
            "distance": 37.7,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 424,
            "to_node_id": 425,
            "distance": 39.92,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 426,
            "to_node_id": 427,
            "distance": 33.54,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 428,
            "to_node_id": 429,
            "distance": 36.35,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 430,
            "to_node_id": 431,
            "distance": 40.16,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 434,
            "to_node_id": 433,
            "distance": 59.3,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 437,
            "to_node_id": 438,
            "distance": 35.13,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 440,
            "to_node_id": 441,
            "distance": 36.01,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 442,
            "to_node_id": 443,
            "distance": 36.35,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 447,
            "to_node_id": 445,
            "distance": 28.28,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 449,
            "to_node_id": 446,
            "distance": 41.77,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 451,
            "to_node_id": 448,
            "distance": 34.06,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 453,
            "to_node_id": 452,
            "distance": 34.06,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 455,
            "to_node_id": 454,
            "distance": 32.25,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 457,
            "to_node_id": 454,
            "distance": 81.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 459,
            "to_node_id": 458,
            "distance": 32.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 461,
            "to_node_id": 460,
            "distance": 33.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 466,
            "to_node_id": 465,
            "distance": 18.44,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 467,
            "to_node_id": 466,
            "distance": 31.06,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 467,
            "to_node_id": 468,
            "distance": 70.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 468,
            "to_node_id": 470,
            "distance": 58.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 470,
            "to_node_id": 472,
            "distance": 62.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 472,
            "to_node_id": 474,
            "distance": 60.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 474,
            "to_node_id": 476,
            "distance": 56.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 476,
            "to_node_id": 478,
            "distance": 65.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 478,
            "to_node_id": 480,
            "distance": 18.74,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 480,
            "to_node_id": 482,
            "distance": 54.54,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 482,
            "to_node_id": 483,
            "distance": 18.25,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 484,
            "to_node_id": 483,
            "distance": 71.78,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 486,
            "to_node_id": 484,
            "distance": 41.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 488,
            "to_node_id": 486,
            "distance": 25.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 490,
            "to_node_id": 488,
            "distance": 51.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 492,
            "to_node_id": 490,
            "distance": 49.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 494,
            "to_node_id": 492,
            "distance": 48.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 496,
            "to_node_id": 494,
            "distance": 53.01,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 496,
            "to_node_id": 497,
            "distance": 37.05,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 498,
            "to_node_id": 497,
            "distance": 17.2,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 501,
            "to_node_id": 498,
            "distance": 97.74,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 503,
            "to_node_id": 501,
            "distance": 64.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 505,
            "to_node_id": 503,
            "distance": 57.31,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 507,
            "to_node_id": 505,
            "distance": 57.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 509,
            "to_node_id": 507,
            "distance": 66.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 511,
            "to_node_id": 509,
            "distance": 66.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 513,
            "to_node_id": 511,
            "distance": 46.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 516,
            "to_node_id": 515,
            "distance": 14.42,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 468,
            "to_node_id": 469,
            "distance": 21.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 470,
            "to_node_id": 471,
            "distance": 23.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 472,
            "to_node_id": 473,
            "distance": 19.42,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 474,
            "to_node_id": 475,
            "distance": 23.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 476,
            "to_node_id": 477,
            "distance": 21.1,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 479,
            "to_node_id": 480,
            "distance": 12.97,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 480,
            "to_node_id": 481,
            "distance": 37.03,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 480,
            "to_node_id": 485,
            "distance": 30.0,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 486,
            "to_node_id": 487,
            "distance": 28.5,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 488,
            "to_node_id": 489,
            "distance": 26.67,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 490,
            "to_node_id": 491,
            "distance": 27.79,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 492,
            "to_node_id": 493,
            "distance": 27.95,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 494,
            "to_node_id": 495,
            "distance": 28.15,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 499,
            "to_node_id": 498,
            "distance": 20.1,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 500,
            "to_node_id": 496,
            "distance": 25.63,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 502,
            "to_node_id": 501,
            "distance": 20.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 504,
            "to_node_id": 503,
            "distance": 23.54,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 506,
            "to_node_id": 505,
            "distance": 20.1,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 508,
            "to_node_id": 507,
            "distance": 23.19,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 510,
            "to_node_id": 509,
            "distance": 25.63,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 512,
            "to_node_id": 511,
            "distance": 26.63,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 484,
            "to_node_id": 514,
            "distance": 0.01,
            "path_type": "indoor_corridor_inferred",
            "is_bidirectional": true
        },
        {
            "from_node_id": 515,
            "to_node_id": 513,
            "distance": 54.33,
            "path_type": "indoor_corridor_inferred",
            "is_bidirectional": true
        },
        {
            "from_node_id": 235,
            "to_node_id": 234,
            "distance": 24.33,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 236,
            "to_node_id": 235,
            "distance": 29.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 237,
            "to_node_id": 236,
            "distance": 41.5,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 237,
            "to_node_id": 238,
            "distance": 31.67,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 238,
            "to_node_id": 240,
            "distance": 74.28,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 240,
            "to_node_id": 241,
            "distance": 31.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 241,
            "to_node_id": 243,
            "distance": 37.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 243,
            "to_node_id": 245,
            "distance": 49.66,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 246,
            "to_node_id": 245,
            "distance": 26.8,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 246,
            "to_node_id": 248,
            "distance": 31.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 248,
            "to_node_id": 249,
            "distance": 37.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 249,
            "to_node_id": 251,
            "distance": 40.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 251,
            "to_node_id": 253,
            "distance": 42.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 253,
            "to_node_id": 255,
            "distance": 1.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 255,
            "to_node_id": 257,
            "distance": 42.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 257,
            "to_node_id": 259,
            "distance": 39.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 259,
            "to_node_id": 260,
            "distance": 40.52,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 260,
            "to_node_id": 262,
            "distance": 33.24,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 263,
            "to_node_id": 262,
            "distance": 36.24,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 263,
            "to_node_id": 264,
            "distance": 33.06,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 264,
            "to_node_id": 265,
            "distance": 36.69,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 234,
            "to_node_id": 239,
            "distance": 51.62,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 241,
            "to_node_id": 242,
            "distance": 27.5,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 243,
            "to_node_id": 244,
            "distance": 27.57,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 248,
            "to_node_id": 247,
            "distance": 26.67,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 249,
            "to_node_id": 250,
            "distance": 25.99,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 251,
            "to_node_id": 252,
            "distance": 26.97,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 251,
            "to_node_id": 254,
            "distance": 35.4,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 255,
            "to_node_id": 256,
            "distance": 32.33,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 251,
            "to_node_id": 258,
            "distance": 28.94,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 261,
            "to_node_id": 262,
            "distance": 30.81,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 267,
            "to_node_id": 266,
            "distance": 41.3,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 267,
            "to_node_id": 268,
            "distance": 23.19,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 268,
            "to_node_id": 270,
            "distance": 42.11,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 270,
            "to_node_id": 272,
            "distance": 27.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 272,
            "to_node_id": 274,
            "distance": 50.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 274,
            "to_node_id": 276,
            "distance": 44.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 276,
            "to_node_id": 278,
            "distance": 43.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 278,
            "to_node_id": 280,
            "distance": 23.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 280,
            "to_node_id": 282,
            "distance": 29.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 282,
            "to_node_id": 284,
            "distance": 41.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 284,
            "to_node_id": 286,
            "distance": 42.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 286,
            "to_node_id": 288,
            "distance": 33.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 288,
            "to_node_id": 290,
            "distance": 33.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 290,
            "to_node_id": 292,
            "distance": 26.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 292,
            "to_node_id": 293,
            "distance": 31.14,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 293,
            "to_node_id": 294,
            "distance": 37.12,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 295,
            "to_node_id": 294,
            "distance": 28.02,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 266,
            "to_node_id": 269,
            "distance": 36.35,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 270,
            "to_node_id": 271,
            "distance": 25.63,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 272,
            "to_node_id": 273,
            "distance": 34.66,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 274,
            "to_node_id": 275,
            "distance": 24.33,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 276,
            "to_node_id": 277,
            "distance": 22.09,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 278,
            "to_node_id": 279,
            "distance": 23.35,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 280,
            "to_node_id": 281,
            "distance": 26.25,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 282,
            "to_node_id": 283,
            "distance": 25.32,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 284,
            "to_node_id": 285,
            "distance": 25.32,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 286,
            "to_node_id": 287,
            "distance": 26.25,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 288,
            "to_node_id": 289,
            "distance": 25.63,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 291,
            "to_node_id": 293,
            "distance": 30.41,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 297,
            "to_node_id": 296,
            "distance": 17.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 298,
            "to_node_id": 297,
            "distance": 19.24,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 298,
            "to_node_id": 299,
            "distance": 31.06,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 300,
            "to_node_id": 299,
            "distance": 40.61,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 300,
            "to_node_id": 301,
            "distance": 45.99,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 301,
            "to_node_id": 302,
            "distance": 37.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 302,
            "to_node_id": 304,
            "distance": 39.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 304,
            "to_node_id": 306,
            "distance": 32.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 306,
            "to_node_id": 308,
            "distance": 29.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 308,
            "to_node_id": 310,
            "distance": 40.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 310,
            "to_node_id": 312,
            "distance": 32.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 312,
            "to_node_id": 314,
            "distance": 45.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 314,
            "to_node_id": 316,
            "distance": 40.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 316,
            "to_node_id": 318,
            "distance": 44.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 318,
            "to_node_id": 320,
            "distance": 23.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 320,
            "to_node_id": 321,
            "distance": 40.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 321,
            "to_node_id": 322,
            "distance": 29.6,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 322,
            "to_node_id": 323,
            "distance": 44.05,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 323,
            "to_node_id": 324,
            "distance": 29.7,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 302,
            "to_node_id": 303,
            "distance": 25.5,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 304,
            "to_node_id": 305,
            "distance": 18.2,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 306,
            "to_node_id": 307,
            "distance": 25.0,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 308,
            "to_node_id": 309,
            "distance": 23.84,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 310,
            "to_node_id": 311,
            "distance": 25.99,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 312,
            "to_node_id": 313,
            "distance": 24.5,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 314,
            "to_node_id": 315,
            "distance": 23.52,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 316,
            "to_node_id": 317,
            "distance": 25.99,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 318,
            "to_node_id": 319,
            "distance": 39.51,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 30,
            "to_node_id": 28,
            "distance": 51.04,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 31,
            "to_node_id": 30,
            "distance": 57.14,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 33,
            "to_node_id": 31,
            "distance": 72.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 35,
            "to_node_id": 33,
            "distance": 9.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 37,
            "to_node_id": 35,
            "distance": 36.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 39,
            "to_node_id": 37,
            "distance": 37.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 41,
            "to_node_id": 39,
            "distance": 46.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 43,
            "to_node_id": 41,
            "distance": 56.59,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 43,
            "to_node_id": 44,
            "distance": 47.51,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 46,
            "to_node_id": 44,
            "distance": 46.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 48,
            "to_node_id": 46,
            "distance": 42.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 50,
            "to_node_id": 48,
            "distance": 34.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 52,
            "to_node_id": 50,
            "distance": 48.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 54,
            "to_node_id": 52,
            "distance": 40.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 56,
            "to_node_id": 54,
            "distance": 45.12,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 58,
            "to_node_id": 56,
            "distance": 84.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 59,
            "to_node_id": 58,
            "distance": 119.82,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 61,
            "to_node_id": 59,
            "distance": 74.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 63,
            "to_node_id": 61,
            "distance": 69.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 65,
            "to_node_id": 63,
            "distance": 78.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 67,
            "to_node_id": 65,
            "distance": 67.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 69,
            "to_node_id": 67,
            "distance": 86.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 71,
            "to_node_id": 69,
            "distance": 76.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 71,
            "to_node_id": 72,
            "distance": 46.17,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 29,
            "to_node_id": 28,
            "distance": 27.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 32,
            "to_node_id": 31,
            "distance": 35.13,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 33,
            "to_node_id": 34,
            "distance": 48.8,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 36,
            "to_node_id": 35,
            "distance": 31.0,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 38,
            "to_node_id": 37,
            "distance": 32.06,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 40,
            "to_node_id": 39,
            "distance": 30.41,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 42,
            "to_node_id": 41,
            "distance": 38.0,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 45,
            "to_node_id": 43,
            "distance": 35.69,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 47,
            "to_node_id": 46,
            "distance": 38.05,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 49,
            "to_node_id": 48,
            "distance": 33.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 51,
            "to_node_id": 50,
            "distance": 35.51,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 53,
            "to_node_id": 52,
            "distance": 33.06,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 55,
            "to_node_id": 54,
            "distance": 33.06,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 57,
            "to_node_id": 56,
            "distance": 44.01,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 59,
            "to_node_id": 60,
            "distance": 34.01,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 61,
            "to_node_id": 62,
            "distance": 31.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 63,
            "to_node_id": 64,
            "distance": 31.06,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 65,
            "to_node_id": 66,
            "distance": 28.07,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 67,
            "to_node_id": 68,
            "distance": 28.07,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 69,
            "to_node_id": 70,
            "distance": 26.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 73,
            "to_node_id": 74,
            "distance": 36.72,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 75,
            "to_node_id": 74,
            "distance": 52.04,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 76,
            "to_node_id": 75,
            "distance": 127.94,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 78,
            "to_node_id": 76,
            "distance": 131.24,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 79,
            "to_node_id": 78,
            "distance": 57.01,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 79,
            "to_node_id": 80,
            "distance": 61.47,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 81,
            "to_node_id": 80,
            "distance": 44.01,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 81,
            "to_node_id": 82,
            "distance": 52.15,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 84,
            "to_node_id": 82,
            "distance": 293.47,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 84,
            "to_node_id": 86,
            "distance": 302.67,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 88,
            "to_node_id": 86,
            "distance": 48.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 90,
            "to_node_id": 88,
            "distance": 42.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 92,
            "to_node_id": 90,
            "distance": 46.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 94,
            "to_node_id": 92,
            "distance": 43.74,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 96,
            "to_node_id": 94,
            "distance": 108.5,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 97,
            "to_node_id": 96,
            "distance": 51.12,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 99,
            "to_node_id": 97,
            "distance": 80.08,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 101,
            "to_node_id": 99,
            "distance": 62.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 103,
            "to_node_id": 101,
            "distance": 70.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 105,
            "to_node_id": 103,
            "distance": 68.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 107,
            "to_node_id": 105,
            "distance": 63.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 109,
            "to_node_id": 107,
            "distance": 70.09,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 111,
            "to_node_id": 109,
            "distance": 57.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 115,
            "to_node_id": 114,
            "distance": 15.81,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 77,
            "to_node_id": 76,
            "distance": 50.01,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 83,
            "to_node_id": 81,
            "distance": 30.08,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 85,
            "to_node_id": 82,
            "distance": 52.2,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 87,
            "to_node_id": 86,
            "distance": 37.01,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 89,
            "to_node_id": 88,
            "distance": 34.0,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 91,
            "to_node_id": 90,
            "distance": 38.05,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 93,
            "to_node_id": 92,
            "distance": 32.06,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 95,
            "to_node_id": 94,
            "distance": 30.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 97,
            "to_node_id": 98,
            "distance": 39.62,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 99,
            "to_node_id": 100,
            "distance": 35.51,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 101,
            "to_node_id": 102,
            "distance": 40.12,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 103,
            "to_node_id": 104,
            "distance": 35.51,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 105,
            "to_node_id": 106,
            "distance": 35.5,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 107,
            "to_node_id": 108,
            "distance": 38.5,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 109,
            "to_node_id": 110,
            "distance": 43.19,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 112,
            "to_node_id": 111,
            "distance": 31.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 74,
            "to_node_id": 113,
            "distance": 0.01,
            "path_type": "indoor_corridor_inferred",
            "is_bidirectional": true
        },
        {
            "from_node_id": 111,
            "to_node_id": 115,
            "distance": 41.01,
            "path_type": "indoor_corridor_inferred",
            "is_bidirectional": true
        },
        {
            "from_node_id": 116,
            "to_node_id": 117,
            "distance": 21.47,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 117,
            "to_node_id": 119,
            "distance": 59.03,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 119,
            "to_node_id": 120,
            "distance": 33.97,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 122,
            "to_node_id": 120,
            "distance": 53.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 124,
            "to_node_id": 122,
            "distance": 38.46,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 126,
            "to_node_id": 124,
            "distance": 44.26,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 128,
            "to_node_id": 126,
            "distance": 51.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 130,
            "to_node_id": 128,
            "distance": 45.8,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 130,
            "to_node_id": 131,
            "distance": 44.2,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 132,
            "to_node_id": 131,
            "distance": 85.04,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 132,
            "to_node_id": 133,
            "distance": 82.2,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 135,
            "to_node_id": 133,
            "distance": 47.17,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 137,
            "to_node_id": 135,
            "distance": 42.55,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 139,
            "to_node_id": 137,
            "distance": 43.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 141,
            "to_node_id": 139,
            "distance": 36.54,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 143,
            "to_node_id": 141,
            "distance": 54.03,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 145,
            "to_node_id": 143,
            "distance": 63.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 147,
            "to_node_id": 145,
            "distance": 68.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 148,
            "to_node_id": 147,
            "distance": 75.5,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 149,
            "to_node_id": 148,
            "distance": 68.41,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 151,
            "to_node_id": 149,
            "distance": 59.47,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 153,
            "to_node_id": 151,
            "distance": 73.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 155,
            "to_node_id": 153,
            "distance": 65.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 157,
            "to_node_id": 155,
            "distance": 84.33,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 159,
            "to_node_id": 157,
            "distance": 76.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 161,
            "to_node_id": 159,
            "distance": 116.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 117,
            "to_node_id": 118,
            "distance": 23.41,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 116,
            "to_node_id": 121,
            "distance": 30.81,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 123,
            "to_node_id": 122,
            "distance": 49.24,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 125,
            "to_node_id": 124,
            "distance": 38.56,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 127,
            "to_node_id": 124,
            "distance": 46.8,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 130,
            "to_node_id": 129,
            "distance": 49.73,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 134,
            "to_node_id": 132,
            "distance": 46.24,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 136,
            "to_node_id": 133,
            "distance": 57.27,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 138,
            "to_node_id": 137,
            "distance": 41.6,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 140,
            "to_node_id": 137,
            "distance": 46.15,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 142,
            "to_node_id": 139,
            "distance": 42.93,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 144,
            "to_node_id": 143,
            "distance": 46.62,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 146,
            "to_node_id": 143,
            "distance": 40.7,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 149,
            "to_node_id": 150,
            "distance": 34.73,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 151,
            "to_node_id": 152,
            "distance": 31.95,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 153,
            "to_node_id": 154,
            "distance": 31.95,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 155,
            "to_node_id": 156,
            "distance": 31.76,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 157,
            "to_node_id": 158,
            "distance": 36.62,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 159,
            "to_node_id": 160,
            "distance": 34.5,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 164,
            "to_node_id": 162,
            "distance": 35.23,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 131,
            "to_node_id": 163,
            "distance": 0.01,
            "path_type": "indoor_corridor_inferred",
            "is_bidirectional": true
        },
        {
            "from_node_id": 161,
            "to_node_id": 164,
            "distance": 75.46,
            "path_type": "indoor_corridor_inferred",
            "is_bidirectional": true
        },
        {
            "from_node_id": 165,
            "to_node_id": 166,
            "distance": 47.93,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 167,
            "to_node_id": 166,
            "distance": 51.09,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 169,
            "to_node_id": 167,
            "distance": 56.47,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 171,
            "to_node_id": 169,
            "distance": 47.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 173,
            "to_node_id": 171,
            "distance": 60.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 175,
            "to_node_id": 173,
            "distance": 43.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 177,
            "to_node_id": 175,
            "distance": 32.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 178,
            "to_node_id": 177,
            "distance": 64.57,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 179,
            "to_node_id": 178,
            "distance": 25.06,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 179,
            "to_node_id": 181,
            "distance": 103.69,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 183,
            "to_node_id": 181,
            "distance": 57.37,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 185,
            "to_node_id": 183,
            "distance": 48.44,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 187,
            "to_node_id": 185,
            "distance": 18.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 189,
            "to_node_id": 187,
            "distance": 48.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 191,
            "to_node_id": 189,
            "distance": 57.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 193,
            "to_node_id": 191,
            "distance": 99.61,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 194,
            "to_node_id": 193,
            "distance": 122.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 196,
            "to_node_id": 194,
            "distance": 45.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 198,
            "to_node_id": 196,
            "distance": 91.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 200,
            "to_node_id": 198,
            "distance": 94.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 202,
            "to_node_id": 200,
            "distance": 68.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 205,
            "to_node_id": 202,
            "distance": 170.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 205,
            "to_node_id": 206,
            "distance": 41.77,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 168,
            "to_node_id": 167,
            "distance": 29.0,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 170,
            "to_node_id": 169,
            "distance": 44.06,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 172,
            "to_node_id": 171,
            "distance": 43.25,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 174,
            "to_node_id": 173,
            "distance": 43.79,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 176,
            "to_node_id": 175,
            "distance": 48.39,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 180,
            "to_node_id": 179,
            "distance": 25.24,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 182,
            "to_node_id": 181,
            "distance": 43.51,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 184,
            "to_node_id": 183,
            "distance": 52.92,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 186,
            "to_node_id": 185,
            "distance": 49.68,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 188,
            "to_node_id": 187,
            "distance": 41.93,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 190,
            "to_node_id": 189,
            "distance": 44.87,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 192,
            "to_node_id": 191,
            "distance": 50.5,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 194,
            "to_node_id": 195,
            "distance": 30.07,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 197,
            "to_node_id": 196,
            "distance": 46.62,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 198,
            "to_node_id": 199,
            "distance": 26.31,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 200,
            "to_node_id": 201,
            "distance": 38.95,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 202,
            "to_node_id": 203,
            "distance": 24.7,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 205,
            "to_node_id": 204,
            "distance": 55.04,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 207,
            "to_node_id": 208,
            "distance": 61.17,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 211,
            "to_node_id": 208,
            "distance": 65.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 213,
            "to_node_id": 211,
            "distance": 29.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 215,
            "to_node_id": 213,
            "distance": 41.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 217,
            "to_node_id": 215,
            "distance": 46.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 219,
            "to_node_id": 217,
            "distance": 42.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 221,
            "to_node_id": 219,
            "distance": 77.78,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 222,
            "to_node_id": 221,
            "distance": 71.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 224,
            "to_node_id": 222,
            "distance": 61.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 226,
            "to_node_id": 224,
            "distance": 49.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 228,
            "to_node_id": 226,
            "distance": 56.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 230,
            "to_node_id": 228,
            "distance": 57.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 232,
            "to_node_id": 230,
            "distance": 58.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 207,
            "to_node_id": 209,
            "distance": 30.48,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 210,
            "to_node_id": 211,
            "distance": 36.79,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 212,
            "to_node_id": 211,
            "distance": 35.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 214,
            "to_node_id": 213,
            "distance": 34.03,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 216,
            "to_node_id": 215,
            "distance": 37.17,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 218,
            "to_node_id": 217,
            "distance": 39.88,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 220,
            "to_node_id": 217,
            "distance": 38.91,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 222,
            "to_node_id": 223,
            "distance": 23.19,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 224,
            "to_node_id": 225,
            "distance": 25.71,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 226,
            "to_node_id": 227,
            "distance": 21.21,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 228,
            "to_node_id": 229,
            "distance": 23.02,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 230,
            "to_node_id": 231,
            "distance": 25.08,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 232,
            "to_node_id": 233,
            "distance": 22.8,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 544,
            "to_node_id": 543,
            "distance": 50.99,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 546,
            "to_node_id": 544,
            "distance": 128.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 548,
            "to_node_id": 546,
            "distance": 116.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 550,
            "to_node_id": 548,
            "distance": 123.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 552,
            "to_node_id": 550,
            "distance": 129.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 554,
            "to_node_id": 552,
            "distance": 64.26,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 544,
            "to_node_id": 545,
            "distance": 53.15,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 546,
            "to_node_id": 547,
            "distance": 60.67,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 548,
            "to_node_id": 549,
            "distance": 55.15,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 550,
            "to_node_id": 551,
            "distance": 59.01,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 552,
            "to_node_id": 553,
            "distance": 54.01,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 558,
            "to_node_id": 557,
            "distance": 74.01,
            "path_type": "indoor_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 562,
            "to_node_id": 558,
            "distance": 52.35,
            "path_type": "indoor_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 558,
            "to_node_id": 561,
            "distance": 62.07,
            "path_type": "indoor_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 563,
            "to_node_id": 562,
            "distance": 80.01,
            "path_type": "indoor_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 561,
            "to_node_id": 560,
            "distance": 83.01,
            "path_type": "indoor_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 559,
            "to_node_id": 558,
            "distance": 198.06,
            "path_type": "indoor_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 533,
            "to_node_id": 534,
            "distance": 0.01,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 535,
            "to_node_id": 534,
            "distance": 150.88,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 535,
            "to_node_id": 537,
            "distance": 192.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 537,
            "to_node_id": 539,
            "distance": 212.0,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 535,
            "to_node_id": 536,
            "distance": 35.13,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 537,
            "to_node_id": 538,
            "distance": 29.43,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 539,
            "to_node_id": 540,
            "distance": 36.01,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 565,
            "to_node_id": 564,
            "distance": 141.0,
            "path_type": "indoor_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 565,
            "to_node_id": 566,
            "distance": 172.07,
            "path_type": "indoor_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 566,
            "to_node_id": 567,
            "distance": 236.01,
            "path_type": "indoor_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 556,
            "to_node_id": 555,
            "distance": 807.49,
            "path_type": "indoor_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 521,
            "to_node_id": 517,
            "distance": 146.41,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 522,
            "to_node_id": 521,
            "distance": 42.05,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 523,
            "to_node_id": 522,
            "distance": 125.4,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 523,
            "to_node_id": 525,
            "distance": 76.53,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 527,
            "to_node_id": 526,
            "distance": 59.54,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 529,
            "to_node_id": 527,
            "distance": 64.01,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 530,
            "to_node_id": 529,
            "distance": 76.16,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 531,
            "to_node_id": 530,
            "distance": 127.02,
            "path_type": "indoor_corridor",
            "is_bidirectional": true
        },
        {
            "from_node_id": 517,
            "to_node_id": 518,
            "distance": 105.72,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 521,
            "to_node_id": 519,
            "distance": 51.42,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 521,
            "to_node_id": 520,
            "distance": 101.52,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 525,
            "to_node_id": 524,
            "distance": 100.45,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 528,
            "to_node_id": 529,
            "distance": 12.73,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 532,
            "to_node_id": 531,
            "distance": 62.03,
            "path_type": "room_access",
            "is_bidirectional": true
        },
        {
            "from_node_id": 525,
            "to_node_id": 531,
            "distance": 199.0,
            "path_type": "indoor_corridor_inferred",
            "is_bidirectional": true
        }
    ],
    "teachers": [
        {
            "id": 1,
            "full_name": "CJ Cariño",
            "is_active": true
        },
        {
            "id": 2,
            "full_name": "Michael Maglanque",
            "is_active": true
        },
        {
            "id": 3,
            "full_name": "Arvie Rivera",
            "is_active": true
        }
    ],
    "building_entrances": [
        {
            "id": 1,
            "building_id": 2,
            "place_id": 3,
            "floor_id": 8,
            "outdoor_node_id": 16,
            "indoor_node_id": 28,
            "entrance_name": "main entrance",
            "is_active": true
        },
        {
            "id": 2,
            "building_id": 2,
            "place_id": 4,
            "floor_id": 8,
            "outdoor_node_id": 17,
            "indoor_node_id": 28,
            "entrance_name": "side entrance",
            "is_active": true
        },
        {
            "id": 3,
            "building_id": 5,
            "place_id": 7,
            "floor_id": 2,
            "outdoor_node_id": 21,
            "indoor_node_id": 268,
            "entrance_name": "main entrance",
            "is_active": true
        },
        {
            "id": 4,
            "building_id": 5,
            "place_id": 8,
            "floor_id": 3,
            "outdoor_node_id": 20,
            "indoor_node_id": 299,
            "entrance_name": "side entrance",
            "is_active": true
        },
        {
            "id": 5,
            "building_id": 4,
            "place_id": 5,
            "floor_id": 14,
            "outdoor_node_id": 18,
            "indoor_node_id": 543,
            "entrance_name": "main entrance",
            "is_active": true
        },
        {
            "id": 6,
            "building_id": 3,
            "place_id": 6,
            "floor_id": 13,
            "outdoor_node_id": 19,
            "indoor_node_id": 557,
            "entrance_name": "main entrance",
            "is_active": true
        },
        {
            "id": 7,
            "building_id": 6,
            "place_id": 14,
            "floor_id": 15,
            "outdoor_node_id": 27,
            "indoor_node_id": 541,
            "entrance_name": "main entrance",
            "is_active": true
        }
    ],
    "floor_connections": [
        {
            "id": 1,
            "building_id": 5,
            "from_floor_id": 1,
            "from_node_id": 262,
            "to_floor_id": 2,
            "to_node_id": 293,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 2,
            "building_id": 5,
            "from_floor_id": 1,
            "from_node_id": 264,
            "to_floor_id": 2,
            "to_node_id": 295,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 3,
            "building_id": 5,
            "from_floor_id": 2,
            "from_node_id": 266,
            "to_floor_id": 3,
            "to_node_id": 298,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 4,
            "building_id": 5,
            "from_floor_id": 2,
            "from_node_id": 295,
            "to_floor_id": 3,
            "to_node_id": 324,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 5,
            "building_id": 5,
            "from_floor_id": 2,
            "from_node_id": 293,
            "to_floor_id": 3,
            "to_node_id": 322,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 6,
            "building_id": 1,
            "from_floor_id": 4,
            "from_node_id": 341,
            "to_floor_id": 5,
            "to_node_id": 398,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 7,
            "building_id": 1,
            "from_floor_id": 4,
            "from_node_id": 325,
            "to_floor_id": 5,
            "to_node_id": 416,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 8,
            "building_id": 1,
            "from_floor_id": 4,
            "from_node_id": 367,
            "to_floor_id": 5,
            "to_node_id": 368,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 9,
            "building_id": 1,
            "from_floor_id": 4,
            "from_node_id": 352,
            "to_floor_id": 5,
            "to_node_id": 415,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 10,
            "building_id": 1,
            "from_floor_id": 5,
            "from_node_id": 368,
            "to_floor_id": 6,
            "to_node_id": 463,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 11,
            "building_id": 1,
            "from_floor_id": 5,
            "from_node_id": 398,
            "to_floor_id": 6,
            "to_node_id": 435,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 12,
            "building_id": 1,
            "from_floor_id": 5,
            "from_node_id": 389,
            "to_floor_id": 6,
            "to_node_id": 445,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 13,
            "building_id": 1,
            "from_floor_id": 5,
            "from_node_id": 416,
            "to_floor_id": 6,
            "to_node_id": 417,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 14,
            "building_id": 1,
            "from_floor_id": 5,
            "from_node_id": 369,
            "to_floor_id": 6,
            "to_node_id": 464,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 15,
            "building_id": 1,
            "from_floor_id": 5,
            "from_node_id": 399,
            "to_floor_id": 6,
            "to_node_id": 434,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 16,
            "building_id": 1,
            "from_floor_id": 5,
            "from_node_id": 415,
            "to_floor_id": 6,
            "to_node_id": 418,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 17,
            "building_id": 1,
            "from_floor_id": 5,
            "from_node_id": 388,
            "to_floor_id": 6,
            "to_node_id": 444,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 18,
            "building_id": 1,
            "from_floor_id": 6,
            "from_node_id": 464,
            "to_floor_id": 7,
            "to_node_id": 516,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 19,
            "building_id": 1,
            "from_floor_id": 6,
            "from_node_id": 417,
            "to_floor_id": 7,
            "to_node_id": 466,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 20,
            "building_id": 1,
            "from_floor_id": 6,
            "from_node_id": 463,
            "to_floor_id": 7,
            "to_node_id": 515,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 21,
            "building_id": 1,
            "from_floor_id": 6,
            "from_node_id": 418,
            "to_floor_id": 7,
            "to_node_id": 465,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 22,
            "building_id": 1,
            "from_floor_id": 6,
            "from_node_id": 445,
            "to_floor_id": 7,
            "to_node_id": 497,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 23,
            "building_id": 1,
            "from_floor_id": 6,
            "from_node_id": 434,
            "to_floor_id": 7,
            "to_node_id": 482,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 24,
            "building_id": 1,
            "from_floor_id": 6,
            "from_node_id": 435,
            "to_floor_id": 7,
            "to_node_id": 483,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 25,
            "building_id": 1,
            "from_floor_id": 6,
            "from_node_id": 444,
            "to_floor_id": 7,
            "to_node_id": 498,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 26,
            "building_id": 2,
            "from_floor_id": 8,
            "from_node_id": 30,
            "to_floor_id": 9,
            "to_node_id": 75,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 27,
            "building_id": 2,
            "from_floor_id": 8,
            "from_node_id": 43,
            "to_floor_id": 9,
            "to_node_id": 81,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 28,
            "building_id": 2,
            "from_floor_id": 8,
            "from_node_id": 72,
            "to_floor_id": 9,
            "to_node_id": 115,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 29,
            "building_id": 2,
            "from_floor_id": 9,
            "from_node_id": 81,
            "to_floor_id": 10,
            "to_node_id": 132,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 30,
            "building_id": 2,
            "from_floor_id": 9,
            "from_node_id": 75,
            "to_floor_id": 10,
            "to_node_id": 117,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 31,
            "building_id": 2,
            "from_floor_id": 9,
            "from_node_id": 73,
            "to_floor_id": 10,
            "to_node_id": 116,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 32,
            "building_id": 2,
            "from_floor_id": 9,
            "from_node_id": 79,
            "to_floor_id": 10,
            "to_node_id": 131,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 33,
            "building_id": 2,
            "from_floor_id": 9,
            "from_node_id": 115,
            "to_floor_id": 10,
            "to_node_id": 164,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 34,
            "building_id": 2,
            "from_floor_id": 10,
            "from_node_id": 132,
            "to_floor_id": 11,
            "to_node_id": 179,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 35,
            "building_id": 2,
            "from_floor_id": 10,
            "from_node_id": 117,
            "to_floor_id": 11,
            "to_node_id": 165,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 36,
            "building_id": 2,
            "from_floor_id": 10,
            "from_node_id": 164,
            "to_floor_id": 11,
            "to_node_id": 206,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 37,
            "building_id": 2,
            "from_floor_id": 10,
            "from_node_id": 131,
            "to_floor_id": 11,
            "to_node_id": 178,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        },
        {
            "id": 38,
            "building_id": 2,
            "from_floor_id": 11,
            "from_node_id": 179,
            "to_floor_id": 12,
            "to_node_id": 207,
            "connection_type": "stairs",
            "distance": 12.0,
            "is_bidirectional": true,
            "is_active": true
        }
    ],
    "layers": [
        {
            "id": 1,
            "floor_id": null,
            "description": "Outdoor campus navigation map",
            "layer_name": "Outdoor Campus Map",
            "layer_type": "outdoor",
            "map_image": "/maps/school.jpg",
            "height": 795,
            "width": 828
        },
        {
            "id": 2,
            "floor_id": 4,
            "description": "Indoor map of Goseco Hall 1st Floor",
            "layer_name": "Goseco Hall - 1st Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Goseco%20Hall/GOSECO_HALL_1st_floor.png",
            "height": 439,
            "width": 469
        },
        {
            "id": 3,
            "floor_id": 5,
            "description": "Indoor map of Goseco Hall 2nd Floor",
            "layer_name": "Goseco Hall - 2nd Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Goseco%20Hall/GOSECO_HALL_2nd_floor.png",
            "height": 460,
            "width": 505
        },
        {
            "id": 4,
            "floor_id": 6,
            "description": "Indoor map of Goseco Hall 3rd Floor",
            "layer_name": "Goseco Hall - 3rd Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Goseco%20Hall/GOSECO_HALL_3rd_floor.png",
            "height": 563,
            "width": 612
        },
        {
            "id": 5,
            "floor_id": 7,
            "description": "Indoor map of Goseco Hall 4th Floor",
            "layer_name": "Goseco Hall - 4th Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Goseco%20Hall/GOSECO_HALL_4th_floor.png",
            "height": 439,
            "width": 470
        },
        {
            "id": 6,
            "floor_id": 1,
            "description": "Indoor map of Banzali Hall 1st Floor",
            "layer_name": "Banzali Hall - 1st Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Banzali%20Hall/Banzali_HALL_1st_floor.png",
            "height": 536,
            "width": 92
        },
        {
            "id": 7,
            "floor_id": 2,
            "description": "Indoor map of Banzali Hall 2nd Floor",
            "layer_name": "Banzali Hall - 2nd Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Banzali%20Hall/Banzali_HALL_2nd_floor.png",
            "height": 509,
            "width": 96
        },
        {
            "id": 8,
            "floor_id": 3,
            "description": "Indoor map of Banzali Hall 3rd Floor",
            "layer_name": "Banzali Hall - 3rd Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Banzali%20Hall/Banzali_HALL_3rd_floor.png",
            "height": 516,
            "width": 106
        },
        {
            "id": 9,
            "floor_id": 8,
            "description": "Indoor map of Puno Hall and Limlingan Hall 1st Floor",
            "layer_name": "Puno Hall & Limlingan Hall - 1st Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Puno%20X%20Limlingan/PUNO_X_LIMLINGAN_HALL_1st_floor.png",
            "height": 731,
            "width": 624
        },
        {
            "id": 10,
            "floor_id": 9,
            "description": "Indoor map of Puno Hall and Limlingan Hall 2nd Floor",
            "layer_name": "Puno Hall & Limlingan Hall - 2nd Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Puno%20X%20Limlingan/PUNO_X_LIMLINGAN_HALL_2nd_floor.png",
            "height": 728,
            "width": 653
        },
        {
            "id": 11,
            "floor_id": 10,
            "description": "Indoor map of Puno Hall and Limlingan Hall 3rd Floor",
            "layer_name": "Puno Hall & Limlingan Hall - 3rd Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Puno%20X%20Limlingan/PUNO_X_LIMLINGAN_HALL_3rd_floor.png",
            "height": 736,
            "width": 659
        },
        {
            "id": 12,
            "floor_id": 11,
            "description": "Indoor map of Puno Hall and Limlingan Hall 4th Floor",
            "layer_name": "Puno Hall & Limlingan Hall - 4th Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Puno%20X%20Limlingan/PUNO_X_LIMLINGAN_HALL_4th_floor.png",
            "height": 715,
            "width": 666
        },
        {
            "id": 13,
            "floor_id": 12,
            "description": "Indoor map of Puno Hall and Limlingan Hall 5th Floor",
            "layer_name": "Puno Hall & Limlingan Hall - 5th Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Puno%20X%20Limlingan/PUNO_X_LIMLINGAN_HALL_5th_floor.png",
            "height": 546,
            "width": 493
        },
        {
            "id": 14,
            "floor_id": 14,
            "description": "Indoor map of Narciso Hall",
            "layer_name": "Narciso Hall - 1st Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Narciso/NARCISO.png",
            "height": 151,
            "width": 622
        },
        {
            "id": 15,
            "floor_id": 13,
            "description": "Indoor map of Tanjanco Hall",
            "layer_name": "Tanjanco Hall - 1st Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Tanjanco_Hall/TANJANCO_HALL.png",
            "height": 346,
            "width": 538
        },
        {
            "id": 16,
            "floor_id": null,
            "description": "Indoor map of Cashier 1st Floor",
            "layer_name": "Cashier - 1st Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Cashier/CASHIER_1st_floor.png",
            "height": 302,
            "width": 603
        },
        {
            "id": 17,
            "floor_id": null,
            "description": "Indoor map of Cashier 2nd Floor",
            "layer_name": "Cashier - 2nd Floor",
            "layer_type": "indoor",
            "map_image": "/maps/Builing/Cashier/CASHIER_2nd_floor.png",
            "height": 289,
            "width": 487
        },
        {
            "id": 18,
            "floor_id": null,
            "description": "Indoor map of the canteen",
            "layer_name": "Canteen",
            "layer_type": "indoor",
            "map_image": "/maps/Others/Canteen/CANTEEN.png",
            "height": 239,
            "width": 832
        },
        {
            "id": 19,
            "floor_id": 15,
            "description": "Indoor map of the campus chapel",
            "layer_name": "Chapel",
            "layer_type": "indoor",
            "map_image": "/maps/Others/Chapel/CHAPEL.png",
            "height": 439,
            "width": 415
        },
        {
            "id": 20,
            "floor_id": null,
            "description": "Indoor map of the main court",
            "layer_name": "Main Court",
            "layer_type": "indoor",
            "map_image": "/maps/Others/Court/MAIN_COURT.png",
            "height": 441,
            "width": 315
        },
        {
            "id": 21,
            "floor_id": null,
            "description": "Indoor map of the eating area",
            "layer_name": "Eating Area",
            "layer_type": "indoor",
            "map_image": "/maps/Others/Eating_area/EATING_AREA.png",
            "height": 167,
            "width": 620
        }
    ]
};

const withTimestamps = (rows, now) => rows.map((row) => ({
    ...row,
    created_at: now,
    updated_at: now
}));

module.exports = {
    async up(queryInterface) {
        const now = new Date();

        await queryInterface.bulkInsert("buildings", withTimestamps(DATA.buildings, now));
        await queryInterface.bulkInsert("teachers", withTimestamps(DATA.teachers, now));
        await queryInterface.bulkInsert("floors", withTimestamps(DATA.floors, now));
        await queryInterface.bulkInsert("map_layers", withTimestamps(DATA.layers, now));
        await queryInterface.bulkInsert("map_nodes", withTimestamps(DATA.nodes, now));
        await queryInterface.bulkInsert("places", withTimestamps(DATA.places, now));
        await queryInterface.bulkInsert("map_edges", withTimestamps(DATA.edges, now));
        await queryInterface.bulkInsert("building_entrances", withTimestamps(DATA.building_entrances, now));
        await queryInterface.bulkInsert("floor_connections", withTimestamps(DATA.floor_connections, now));

        // User sessions and navigation logs intentionally start empty.
        // Reset PostgreSQL sequences after inserting explicit IDs.
        const tables = [
            "buildings", "teachers", "floors", "map_layers", "map_nodes",
            "places", "map_edges", "building_entrances", "floor_connections"
        ];

        for (const table of tables) {
            await queryInterface.sequelize.query(`
                SELECT setval(
                    pg_get_serial_sequence('"public"."${table}"', 'id'),
                    COALESCE((SELECT MAX(id) FROM "${table}"), 1),
                    EXISTS (SELECT 1 FROM "${table}")
                );
            `);
        }
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete("floor_connections", null, {});
        await queryInterface.bulkDelete("building_entrances", null, {});
        await queryInterface.bulkDelete("map_edges", null, {});
        await queryInterface.bulkDelete("places", null, {});
        await queryInterface.bulkDelete("map_nodes", null, {});
        await queryInterface.bulkDelete("map_layers", null, {});
        await queryInterface.bulkDelete("floors", null, {});
        await queryInterface.bulkDelete("teachers", null, {});
        await queryInterface.bulkDelete("buildings", null, {});
    }
};
