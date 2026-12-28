// Each step lists the preferred control and alternatives for this view.
const tracks = {
  "invention": {
    "id": "invention",
    "steps": [
      [
        [
          "mission",
          ".mMapHead"
        ]
      ],
      [
        [
          "supply",
          ".mBins [data-w=mPick]"
        ],
        [
          "parts",
          ".mShop [data-w=mKit],.mShop [data-w=mQuick]"
        ]
      ],
      [
        [
          "branch",
          "[data-w=mSupply]"
        ],
        [
          "explain",
          ".mCaption"
        ]
      ],
      [
        [
          "explain",
          ".mCaption"
        ]
      ],
      [
        [
          "show",
          "[data-w=mExport]"
        ]
      ],
      [
        [
          "save",
          "$files"
        ]
      ]
    ],
    "keep": false
  },
  "objects": {
    "id": "objects",
    "steps": [
      [
        [
          "prompt",
          ".mBubble"
        ]
      ],
      [
        [
          "choose",
          "[data-w=mKit]"
        ]
      ],
      [
        [
          "describe",
          "[data-w=mItem]"
        ],
        [
          "choose",
          "[data-w=mKit]"
        ]
      ],
      [
        [
          "use",
          "[data-w=mMissions]"
        ]
      ],
      [
        [
          "save",
          "$files"
        ]
      ]
    ],
    "keep": false
  },
  "home": {
    "id": "home",
    "steps": [
      [
        [
          "gather",
          "[data-w=mGather]"
        ]
      ],
      [
        [
          "invent",
          "[data-w=mMissions]"
        ]
      ],
      [
        [
          "game",
          "[data-w=mPlay]"
        ]
      ],
      [
        [
          "save",
          "$files"
        ]
      ]
    ],
    "keep": false
  },
  "build": {
    "id": "build",
    "steps": [
      [
        [
          "read",
          ".mPrompt"
        ],
        [
          "look",
          ".mGameTitle"
        ]
      ],
      [
        [
          "choice",
          ".mExpedition:not([data-step=build]) .mPiece"
        ],
        [
          "piece",
          ".mTray [data-piece]:not(:disabled)"
        ],
        [
          "look",
          ".mGameTitle"
        ]
      ],
      [
        [
          "grab",
          "[data-build=L11].working"
        ],
        [
          "test",
          ".mExpedition:not([data-step=build]) .mBuild"
        ],
        [
          "replay",
          ".mBuild.working"
        ],
        [
          "place",
          ".mBuild, [data-build]"
        ]
      ],
      [
        [
          "won",
          ".mWin"
        ],
        [
          "compare",
          "[data-w=mCompare]"
        ],
        [
          "again",
          ".mPrompt"
        ]
      ],
      [
        [
          "map",
          "[data-w=mMap]"
        ]
      ],
      [
        [
          "save",
          "$files"
        ]
      ]
    ],
    "keep": false
  }
}
export function chooseTrack() {
  if (document.querySelector('#mMain .mLoad')) return null
  if (document.querySelector(".mMapHead")) return tracks.invention
  if (document.querySelector(".mCallout")) return tracks.objects
  if (document.querySelector(".mPitch")) return tracks.home
  return tracks.build
}
