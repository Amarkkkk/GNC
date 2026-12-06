
/*
  GNC MAP PROTOTYPE DATA

  x and y = pixel coordinates of the placeholder image.
  type = entrance, corridor, office, classroom, stairs, etc.

  IMPORTANT:
  All coordinates must be within the 1000 x 700 image.
*/

export const mapNodes = [
    // start
    {
        id: "N1",
        name: "Main Entrance",
        x: 100,
        y: 350,
        type: "entrance"
    },

    // navigation intersection
        {
        id: "N2",
        name: "Main Coridor",
        x: 350,
        y: 350,
        type: "corridor"
    },

    // navigation intersection
        {
        id: "N3",
        name: "Central intersection",
        x: 550,
        y: 350,
        type: "intersection"
    },

    // navigation intersection
        {
        id: "N4",
        name: "Building A Entrance",
        x: 230,
        y: 280,
        type: "entrance"
    },

    // navigation intersection
        {
        id: "N5",
        name: "Building B Entrance",
        x: 750,
        y: 400,
        type: "entrance"
    },

    // navigation intersection
        {
        id: "N6",
        name: "Administration Office",
        x: 300,
        y: 150,
        type: "corridor"
    },

    // navigation intersection
        {
        id: "N7",
        name: "Computer labarotory",
        x: 750,
        y: 480,
        type: "classroom"
    }
];

/*
  EDGES = CONNECTIONS BETWEEN NODES

  distance represents the estimated walking distance
  or another consistent routing cost.

  Only connected nodes should have an edge.
*/

export const mapEdges = [
        {from: "N1", to: "N2", distance:250 },
        {from: "N2", to: "N3", distance:150 },
        {from: "N2", to: "N4", distance:100 },
        {from: "N4", to: "N6", distance:150 },
        {from: "N3", to: "N5", distance:280 },
        {from: "N5", to: "N7", distance:80 },
        {from: "N3", to: "N6", distance:300 }
]