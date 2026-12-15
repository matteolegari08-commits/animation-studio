import {compileEpisode} from 'cinema/episode-api';
export default compileEpisode({
  "duration": 6,
  "assets": [
    {
      "id": "hero",
      "type": "stickman",
      "position": [
        -0.5,
        0,
        0
      ],
      "style": {
        "skin": "#ffffff"
      },
      "actions": [
        {
          "at": 0,
          "clip": "idle"
        },
        {
          "at": 2,
          "clip": "gesture"
        }
      ]
    },
    {
      "id": "bird",
      "type": "duck",
      "position": [
        0.65,
        0.3,
        0
      ],
      "scale": 2
    },
    {
      "id": "snack",
      "type": "donut",
      "position": [
        0.65,
        0.12,
        0.1
      ]
    }
  ],
  "shots": [
    {
      "at": 0,
      "eye": [
        [
          0,
          1.3,
          4
        ]
      ],
      "aim": [
        [
          0,
          1,
          0
        ]
      ],
      "fov": 42
    },
    {
      "at": 3,
      "eye": [
        [
          0.6,
          0.9,
          2.4
        ]
      ],
      "aim": [
        [
          0.45,
          0.5,
          0
        ]
      ],
      "fov": 42
    }
  ],
  "dialogue": [
    {
      "actor": "hero",
      "start": 1,
      "end": 3,
      "text": "Ehi, quella è mia!"
    }
  ]
});
