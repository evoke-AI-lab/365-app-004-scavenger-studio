// Each step lists the preferred control and alternatives for this view.
const tracks = {
  island: {
    id: 'island',
    steps: [
      [['visit', '.mIsland[open] .mStop.isHere']],
      [['chapter', '.mIsland[open] .mChapter']],
      [['stars', '.mIsland[open] .mCount']],
    ],
    keep: false,
  },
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
          "placedItem",
          ".mTray [data-piece][aria-pressed=true]"
        ],
        [
          "assembled",
          ".mWin"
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
          "testBuild",
          ".mWin"
        ],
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
// The opening map is an interactive game screen. Only its toolbar-aware,
// nonmodal variant is safe to guide. A modal above it must still pause us.
const openingMap = 'dialog.mIsland.mWithDesk[open]'
export function blocksTutorial(dialog) {
  return !dialog.matches(openingMap) || dialog.matches(':modal')
}
export function chooseTrack(page = document) {
  if (page.querySelector(openingMap)) return tracks.island
  if (page.querySelector('#mMain .mLoad')) return null
  if (page.querySelector(".mMapHead")) return tracks.invention
  if (page.querySelector(".mCallout")) return tracks.objects
  if (page.querySelector(".mPitch")) return tracks.home
  return tracks.build
}
