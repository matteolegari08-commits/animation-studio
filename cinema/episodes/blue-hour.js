import {streetScene} from 'cinema/street-scene';
export default streetScene({
  "duration": 16,
  "motion": {
    "blend": 0.22,
    "feet": true,
    "sync": true
  },
  "assets": [
    {
      "type": "stickman",
      "id": "r",
      "style": {
        "cap": "#ed452b",
        "scarf": "#b52220",
        "top": "hoodie",
        "topColor": "#c63529",
        "bottom": "pants",
        "bottomColor": "#24314a",
        "customShoes": true,
        "shoeColor": "#442531"
      },
      "rotation": 1.5707963267948966,
      "position": [
        -3,
        0,
        0
      ],
      "actions": [
        {
          "at": 0,
          "clip": "ual-walk-loop",
          "blend": 0.22
        },
        {
          "at": 2.1,
          "clip": "ual-idle-talking-loop",
          "blend": 0.27
        },
        {
          "at": 3.92,
          "clip": "gesture",
          "blend": 0.22
        },
        {
          "at": 5.16,
          "clip": "ual-jog-fwd-loop",
          "blend": 0.16
        },
        {
          "at": 9.78,
          "clip": "ual-idle-loop",
          "blend": 0.32
        },
        {
          "at": 10.5,
          "clip": "ual-punch-jab",
          "blend": 0.08
        },
        {
          "at": 11.19,
          "clip": "ual-punch-cross",
          "blend": 0.08
        },
        {
          "at": 12.35,
          "clip": "ual-hit-chest",
          "blend": 0.055
        },
        {
          "at": 12.68,
          "clip": "ual-idle-loop",
          "blend": 0.22
        },
        {
          "at": 13.45,
          "clip": "ual-hit-chest",
          "blend": 0.2
        },
        {
          "at": 14.55,
          "clip": "ual-idle-loop",
          "blend": 0.52
        }
      ],
      "move": [
        [
          0,
          [
            -2.48,
            0,
            0
          ]
        ],
        [
          2.25,
          [
            -0.69,
            0,
            0
          ]
        ],
        [
          5.16,
          [
            -0.69,
            0,
            0
          ]
        ],
        [
          10,
          [
            10.36,
            0,
            0
          ]
        ]
      ],
      "guard": [
        [
          10,
          10.5
        ],
        [
          11.9,
          12.06
        ],
        [
          12.97,
          13.68
        ]
      ],
      "turns": [
        [
          1.95,
          1.31,
          0.45
        ],
        [
          5,
          1.57,
          0.28
        ]
      ]
    },
    {
      "type": "stickman",
      "id": "b",
      "style": {
        "hat": false,
        "hair": "part",
        "skin": "#bd794f",
        "top": "jacket",
        "topColor": "#167b93",
        "bottom": "pants",
        "bottomColor": "#18263d",
        "showScarf": false,
        "customShoes": true,
        "shoeColor": "#20334d"
      },
      "rotation": -1.5707963267948966,
      "position": [
        0.61,
        0,
        0
      ],
      "actions": [
        {
          "at": 0,
          "clip": "ual-idle-loop",
          "blend": 0.22
        },
        {
          "at": 3.24,
          "clip": "ual-interact",
          "blend": 0.22
        },
        {
          "at": 4.78,
          "clip": "ual-jog-fwd-loop",
          "blend": 0.16
        },
        {
          "at": 9.38,
          "clip": "ual-idle-loop",
          "blend": 0.28
        },
        {
          "at": 10.8,
          "clip": "ual-hit-chest",
          "blend": 0.055
        },
        {
          "at": 11.14,
          "clip": "ual-idle-loop",
          "blend": 0.22
        },
        {
          "at": 12.05,
          "clip": "ual-punch-jab",
          "blend": 0.075
        },
        {
          "at": 12.8,
          "clip": "ual-idle-loop",
          "blend": 0.22
        },
        {
          "at": 13.45,
          "clip": "ual-idle-talking-loop",
          "blend": 0.22
        },
        {
          "at": 15.15,
          "clip": "ual-idle-loop",
          "blend": 0.22
        }
      ],
      "turns": [
        [
          0,
          -1.34,
          0.1
        ],
        [
          4.34,
          1.57,
          0.55
        ],
        [
          9.42,
          -1.5707963267948966,
          0.55
        ]
      ],
      "move": [
        [
          4.78,
          [
            0.69,
            0,
            0
          ]
        ],
        [
          9.58,
          [
            11.64,
            0,
            0
          ]
        ]
      ],
      "guard": [
        [
          10,
          10.68
        ],
        [
          11.3,
          12
        ],
        [
          13,
          13.55
        ]
      ]
    },
    {
      "id": "facade0",
      "type": "quaternius-downtown-building-small-1-v1",
      "position": [
        -5,
        -0.03,
        -2.5
      ],
      "scale": 0.5
    },
    {
      "id": "facade1",
      "type": "quaternius-downtown-building-small-1-v1",
      "position": [
        1.3,
        -0.03,
        -2.5
      ],
      "scale": 0.5
    },
    {
      "id": "facade2",
      "type": "quaternius-downtown-building-small-1-v1",
      "position": [
        7.6,
        -0.03,
        -2.5
      ],
      "scale": 0.5
    },
    {
      "id": "facade3",
      "type": "quaternius-downtown-building-small-1-v1",
      "position": [
        13.9,
        -0.03,
        -2.5
      ],
      "scale": 0.5
    },
    {
      "id": "facade4",
      "type": "quaternius-downtown-building-small-1-v1",
      "position": [
        20.2,
        -0.03,
        -2.5
      ],
      "scale": 0.5
    },
    {
      "id": "street0",
      "type": "quaternius-downtown-street-2lane-v1",
      "position": [
        -6,
        -0.08,
        2.1
      ],
      "scale": 0.5
    },
    {
      "id": "street1",
      "type": "quaternius-downtown-street-2lane-v1",
      "position": [
        -3,
        -0.08,
        2.1
      ],
      "scale": 0.5
    },
    {
      "id": "street2",
      "type": "quaternius-downtown-street-2lane-v1",
      "position": [
        0,
        -0.08,
        2.1
      ],
      "scale": 0.5
    },
    {
      "id": "street3",
      "type": "quaternius-downtown-street-2lane-v1",
      "position": [
        3,
        -0.08,
        2.1
      ],
      "scale": 0.5
    },
    {
      "id": "street4",
      "type": "quaternius-downtown-street-2lane-v1",
      "position": [
        6,
        -0.08,
        2.1
      ],
      "scale": 0.5
    },
    {
      "id": "street5",
      "type": "quaternius-downtown-street-2lane-v1",
      "position": [
        9,
        -0.08,
        2.1
      ],
      "scale": 0.5
    },
    {
      "id": "street6",
      "type": "quaternius-downtown-street-2lane-v1",
      "position": [
        12,
        -0.08,
        2.1
      ],
      "scale": 0.5
    },
    {
      "id": "street7",
      "type": "quaternius-downtown-street-2lane-v1",
      "position": [
        15,
        -0.08,
        2.1
      ],
      "scale": 0.5
    },
    {
      "id": "street8",
      "type": "quaternius-downtown-street-2lane-v1",
      "position": [
        18,
        -0.08,
        2.1
      ],
      "scale": 0.5
    },
    {
      "id": "street9",
      "type": "quaternius-downtown-street-2lane-v1",
      "position": [
        21,
        -0.08,
        2.1
      ],
      "scale": 0.5
    }
  ],
  "shots": [
    {
      "at": 0,
      "eye": [
        [
          -2.8,
          2.1,
          9.3
        ],
        [
          -1.4,
          1.55,
          6.6
        ]
      ],
      "aim": [
        [
          -0.92,
          1.25,
          0
        ],
        [
          0,
          1.26,
          0
        ]
      ],
      "fov": 44,
      "blur": 0
    },
    {
      "at": 2.25,
      "eye": [
        [
          1.25,
          1.7,
          5.55
        ]
      ],
      "aim": [
        [
          -0.08,
          1.52,
          0
        ]
      ],
      "fov": 44,
      "blur": 0
    },
    {
      "at": 3.46,
      "eye": [
        [
          -1.35,
          1.58,
          5.7
        ]
      ],
      "aim": [
        [
          0.08,
          1.48,
          0
        ]
      ],
      "fov": 44,
      "blur": 0
    },
    {
      "at": 4.66,
      "eye": [
        [
          0,
          1.1,
          7.2
        ]
      ],
      "aim": [
        [
          0.13,
          1.32,
          0
        ]
      ],
      "fov": 44,
      "blur": 0
    },
    {
      "at": 5.16,
      "eye": [
        [
          0.65,
          1.15,
          10.8
        ],
        [
          11,
          1.15,
          10.8
        ]
      ],
      "aim": [
        [
          0.65,
          1.28,
          0
        ],
        [
          11,
          1.28,
          0
        ]
      ],
      "fov": 44,
      "blur": 0,
      "ease": 1
    },
    {
      "at": 10,
      "eye": [
        [
          11,
          1.6,
          6.6
        ]
      ],
      "aim": [
        [
          11,
          1.32,
          0
        ]
      ],
      "fov": 44,
      "blur": 0
    },
    {
      "at": 11.04,
      "eye": [
        [
          9.55,
          1.12,
          6.2
        ]
      ],
      "aim": [
        [
          11,
          1.38,
          0
        ]
      ],
      "fov": 44,
      "blur": 0
    },
    {
      "at": 12,
      "eye": [
        [
          11.64,
          1.36,
          6.35
        ]
      ],
      "aim": [
        [
          11,
          1.4,
          0
        ]
      ],
      "fov": 44,
      "blur": 0
    },
    {
      "at": 13.15,
      "eye": [
        [
          11,
          1.6,
          6
        ],
        [
          12,
          2.55,
          8.3
        ]
      ],
      "aim": [
        [
          11,
          1.32,
          0
        ]
      ],
      "fov": 44,
      "blur": 0
    }
  ],
  "contacts": [
    {
      "actor": "r",
      "target": "b",
      "at": 10.8,
      "hand": 1
    },
    {
      "actor": "r",
      "target": "b",
      "at": 11.55,
      "hand": 0,
      "dodge": true
    },
    {
      "actor": "b",
      "target": "r",
      "at": 12.35,
      "hand": 1
    }
  ]
},true);
