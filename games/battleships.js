"use strict";

/* ============================================================
   CONSTANTS
   ============================================================ */

const BOARD_SIZE = 10;

const COL_LABELS =
  "ABCDEFGHIJ".split("");

const ROW_LABELS =
  [1,2,3,4,5,6,7,8,9,10];

const SHIP_DEFS = [
  {
    id: "carrier",
    name: "Carrier",
    size: 5
  },

  {
    id: "battleship",
    name: "Battleship",
    size: 4
  },

  {
    id: "cruiser",
    name: "Cruiser",
    size: 3
  },

  {
    id: "submarine",
    name: "Submarine",
    size: 3
  },

  {
    id: "destroyer",
    name: "Destroyer",
    size: 2
  }
];

const PHASE = Object.freeze({
  SETUP_P1:
    "SETUP_P1",

  SETUP_P2:
    "SETUP_P2",

  BATTLE:
    "BATTLE",

  GAME_OVER:
    "GAME_OVER"
});

const DRAG_THRESHOLD_PX = 6;

let game = null;

/* ============================================================
   STATE
   ============================================================ */

function createBoard() {
  return Array.from(
    {
      length: BOARD_SIZE
    },
    () =>
      Array.from(
        {
          length: BOARD_SIZE
        },
        () => ({
          shipId: null,
          hit: false
        })
      )
  );
}

function createPlayer(
  index
) {
  return {
    index,

    name:
      `Player ${index + 1}`,

    board:
      createBoard(),

    ships:
      SHIP_DEFS.map(
        def => ({
          defId:
            def.id,

          cells:
            [],

          orientation:
            "H",

          placed:
            false,

          sunk:
            false
        })
      ),

    shotsFired:
      0,

    hits:
      0,

    misses:
      0
  };
}

function createGameState() {
  return {
    phase:
      PHASE.SETUP_P1,

    players: [
      createPlayer(0),
      createPlayer(1)
    ],

    setupPlayerIndex:
      0,

    battlePlayerIndex:
      0,

    winner:
      null,

    placement: {
      selectedShipDefId:
        null,

      orientation:
        "H",

      hoverCell:
        null,

      valid:
        false
    },

    selection:
      null,

    pointer:
      null,

    drag:
      null,

    statusNote:
      "",

    battleMessage:
      "Player 1 goes first.",

    battleEvent:
      "READY",

    turnLocked:
      false,

    turnTimer:
      null
  };
}

game =
  createGameState();

/* ============================================================
   HELPERS
   ============================================================ */

function getShipDef(
  id
) {
  return (
    SHIP_DEFS.find(
      ship =>
        ship.id === id
    ) || null
  );
}

function getShip(
  player,
  id
) {
  return (
    player.ships.find(
      ship =>
        ship.defId === id
    ) || null
  );
}

function getSetupPlayer() {
  return game.players[
    game.setupPlayerIndex
  ];
}

function getBattlePlayer() {
  return game.players[
    game.battlePlayerIndex
  ];
}

function getOpponentPlayer() {
  return game.players[
    1 -
      game.battlePlayerIndex
  ];
}

function inBounds(
  cell
) {
  return (
    cell.r >= 0 &&
    cell.r < BOARD_SIZE &&
    cell.c >= 0 &&
    cell.c < BOARD_SIZE
  );
}

function clamp(
  value,
  min,
  max
) {
  return Math.max(
    min,
    Math.min(max, value)
  );
}

function cellsFor(
  row,
  col,
  size,
  orientation
) {
  return Array.from(
    {
      length: size
    },
    (_, i) =>
      orientation === "H"
        ? {
            r: row,
            c: col + i
          }
        : {
            r: row + i,
            c: col
          }
  );
}

function validatePlacement(
  board,
  row,
  col,
  size,
  orientation,
  excludeId = null
) {
  const cells =
    cellsFor(
      row,
      col,
      size,
      orientation
    );

  let valid =
    true;

  for (
    const cell of cells
  ) {
    if (
      !inBounds(cell)
    ) {
      valid =
        false;

      continue;
    }

    const occupant =
      board[
        cell.r
      ][
        cell.c
      ].shipId;

    if (
      occupant &&
      occupant !==
        excludeId
    ) {
      valid =
        false;
    }
  }

  return {
    valid,
    cells
  };
}

function allShipsPlaced(
  player
) {
  return player.ships.every(
    ship =>
      ship.placed
  );
}

function shipCount(
  player
) {
  const sunk =
    player.ships.filter(
      ship =>
        ship.sunk
    ).length;

  return {
    total:
      player.ships.length,

    remaining:
      player.ships.length -
      sunk
  };
}

/* ============================================================
   BOARD STATE
   ============================================================ */

function removeShip(
  player,
  ship
) {
  for (
    const cell of ship.cells
  ) {
    if (
      inBounds(cell) &&
      player.board[
        cell.r
      ][
        cell.c
      ].shipId ===
        ship.defId
    ) {
      player.board[
        cell.r
      ][
        cell.c
      ].shipId =
        null;
    }
  }
}

function writeShip(
  player,
  ship
) {
  for (
    const cell of ship.cells
  ) {
    if (
      inBounds(cell)
    ) {
      player.board[
        cell.r
      ][
        cell.c
      ].shipId =
        ship.defId;
    }
  }
}

function clearFleet(
  player
) {
  player.board =
    createBoard();

  player.ships.forEach(
    ship => {
      ship.cells = [];
      ship.orientation = "H";
      ship.placed = false;
      ship.sunk = false;
    }
  );
}

/* ============================================================
   SETUP
   ============================================================ */

function selectUnplacedShip(
  id
) {
  const player =
    getSetupPlayer();

  const ship =
    getShip(
      player,
      id
    );

  if (
    !ship ||
    ship.placed
  ) {
    return;
  }

  game.selection =
    null;

  game.placement
    .selectedShipDefId =
    id;

  game.placement
    .hoverCell =
    null;

  game.placement
    .valid =
    false;

  game.statusNote =
    `Placing ${getShipDef(id).name}.`;

  render();
}

function updatePlacementPreview(
  row,
  col
) {
  const id =
    game.placement
      .selectedShipDefId;

  if (!id) {
    return;
  }

  const player =
    getSetupPlayer();

  const def =
    getShipDef(id);

  const result =
    validatePlacement(
      player.board,
      row,
      col,
      def.size,
      game.placement
        .orientation
    );

  game.placement
    .hoverCell = {
      r: row,
      c: col
    };

  game.placement
    .valid =
    result.valid;

  updatePlacementPreviewDOM();
}

function placeShip(
  row,
  col
) {
  const id =
    game.placement
      .selectedShipDefId;

  if (!id) {
    return;
  }

  const player =
    getSetupPlayer();

  const def =
    getShipDef(id);

  const result =
    validatePlacement(
      player.board,
      row,
      col,
      def.size,
      game.placement
        .orientation
    );

  if (!result.valid) {
    game.statusNote =
      "Invalid placement.";

    render();

    return;
  }

  const ship =
    getShip(
      player,
      id
    );

  ship.cells =
    result.cells.map(
      cell => ({
        ...cell
      })
    );

  ship.orientation =
    game.placement
      .orientation;

  ship.placed =
    true;

  ship.sunk =
    false;

  writeShip(
    player,
    ship
  );

  game.selection = {
    ownerIndex:
      player.index,

    defId:
      id
  };

  game.placement
    .selectedShipDefId =
    null;

  game.placement
    .hoverCell =
    null;

  game.placement
    .valid =
    false;

  game.statusNote =
    `${def.name} deployed.`;

  render();
}

/* ============================================================
   ROTATION
   ============================================================ */

function rotateShip(
  ownerIndex,
  id
) {
  const player =
    game.players[
      ownerIndex
    ];

  const ship =
    getShip(
      player,
      id
    );

  if (
    !ship ||
    !ship.placed ||
    !ship.cells.length
  ) {
    return;
  }

  const oldCells =
    ship.cells.map(
      cell => ({
        ...cell
      })
    );

  const oldOrientation =
    ship.orientation;

  const anchor =
    oldCells[0];

  const newOrientation =
    oldOrientation === "H"
      ? "V"
      : "H";

  const size =
    getShipDef(
      id
    ).size;

  removeShip(
    player,
    ship
  );

  let result =
    validatePlacement(
      player.board,
      anchor.r,
      anchor.c,
      size,
      newOrientation
    );

  if (!result.valid) {
    const maxRow =
      newOrientation === "V"
        ? BOARD_SIZE - size
        : BOARD_SIZE - 1;

    const maxCol =
      newOrientation === "H"
        ? BOARD_SIZE - size
        : BOARD_SIZE - 1;

    result =
      validatePlacement(
        player.board,
        clamp(
          anchor.r,
          0,
          Math.max(
            0,
            maxRow
          )
        ),
        clamp(
          anchor.c,
          0,
          Math.max(
            0,
            maxCol
          )
        ),
        size,
        newOrientation
      );
  }

  if (!result.valid) {
    ship.cells =
      oldCells;

    ship.orientation =
      oldOrientation;

    writeShip(
      player,
      ship
    );

    game.statusNote =
      "Not enough space to rotate that ship.";

    return;
  }

  ship.cells =
    result.cells;

  ship.orientation =
    newOrientation;

  writeShip(
    player,
    ship
  );

  game.statusNote =
    `${getShipDef(id).name} rotated.`;
}

function rotateSelected() {
  if (
    game.placement
      .selectedShipDefId
  ) {
    game.placement
      .orientation =
      game.placement
        .orientation ===
      "H"
        ? "V"
        : "H";

    if (
      game.placement
        .hoverCell
    ) {
      updatePlacementPreview(
        game.placement
          .hoverCell.r,

        game.placement
          .hoverCell.c
      );
    } else {
      render();
    }

    return;
  }

  if (
    game.selection
  ) {
    rotateShip(
      game.selection
        .ownerIndex,

      game.selection
        .defId
    );

    render();
  }
}

/* ============================================================
   RANDOMIZE
   ============================================================ */

function randomizeFleet(
  player
) {
  clearFleet(
    player
  );

  const order =
    [
      ...SHIP_DEFS
    ].sort(
      (a, b) =>
        b.size -
        a.size
    );

  for (
    const def of order
  ) {
    let placed =
      false;

    for (
      let attempt = 0;
      attempt < 600 &&
      !placed;
      attempt += 1
    ) {
      const orientation =
        Math.random() <
        0.5
          ? "H"
          : "V";

      const row =
        Math.floor(
          Math.random() *
            BOARD_SIZE
        );

      const col =
        Math.floor(
          Math.random() *
            BOARD_SIZE
        );

      const result =
        validatePlacement(
          player.board,
          row,
          col,
          def.size,
          orientation
        );

      if (!result.valid) {
        continue;
      }

      const ship =
        getShip(
          player,
          def.id
        );

      ship.cells =
        result.cells;

      ship.orientation =
        orientation;

      ship.placed =
        true;

      writeShip(
        player,
        ship
      );

      placed =
        true;
    }

    if (!placed) {
      throw new Error(
        `Could not place ${def.name}.`
      );
    }
  }
}

/* ============================================================
   DRAG
   ============================================================ */

function startDrag(
  ownerIndex,
  id,
  grabIndex
) {
  const player =
    game.players[
      ownerIndex
    ];

  const ship =
    getShip(
      player,
      id
    );

  if (
    !ship ||
    !ship.placed
  ) {
    return;
  }

  game.drag = {
    ownerIndex,

    defId:
      id,

    size:
      getShipDef(
        id
      ).size,

    orientation:
      ship.orientation,

    originalCells:
      ship.cells.map(
        cell => ({
          ...cell
        })
      ),

    grabIndex,

    hoverAnchor:
      null,

    previewCells:
      null,

    valid:
      false
  };

  removeShip(
    player,
    ship
  );

  game.selection =
    null;

  game.placement
    .selectedShipDefId =
    null;
}

function updateDrag(
  clientX,
  clientY
) {
  if (!game.drag) {
    return;
  }

  const board =
    document.querySelector(
      `.board[data-role="setup-board"][data-owner-index="${game.drag.ownerIndex}"]`
    );

  if (!board) {
    return;
  }

  const rect =
    board.getBoundingClientRect();

  const rawCol =
    Math.floor(
      (
        clientX -
        rect.left
      ) /
      rect.width *
      BOARD_SIZE
    );

  const rawRow =
    Math.floor(
      (
        clientY -
        rect.top
      ) /
      rect.height *
      BOARD_SIZE
    );

  let row =
    clamp(
      rawRow,
      0,
      BOARD_SIZE - 1
    );

  let col =
    clamp(
      rawCol,
      0,
      BOARD_SIZE - 1
    );

  if (
    game.drag
      .orientation ===
    "H"
  ) {
    col -=
      game.drag
        .grabIndex;
  } else {
    row -=
      game.drag
        .grabIndex;
  }

  const player =
    game.players[
      game.drag.ownerIndex
    ];

  const result =
    validatePlacement(
      player.board,
      row,
      col,
      game.drag.size,
      game.drag.orientation
    );

  game.drag.hoverAnchor = {
    r: row,
    c: col
  };

  game.drag.previewCells =
    result.cells;

  game.drag.valid =
    result.valid;

  render();
}

function finishDrag() {
  if (!game.drag) {
    return;
  }

  const drag =
    game.drag;

  const player =
    game.players[
      drag.ownerIndex
    ];

  const ship =
    getShip(
      player,
      drag.defId
    );

  ship.cells =
    drag.valid &&
    drag.previewCells
      ? drag.previewCells
      : drag.originalCells;

  ship.placed =
    true;

  writeShip(
    player,
    ship
  );

  game.drag =
    null;

  game.statusNote =
    drag.valid
      ? `${getShipDef(drag.defId).name} moved.`
      : "Invalid position. Ship returned.";

  render();
}

function cancelDrag() {
  if (!game.drag) {
    return;
  }

  const drag =
    game.drag;

  const player =
    game.players[
      drag.ownerIndex
    ];

  const ship =
    getShip(
      player,
      drag.defId
    );

  ship.cells =
    drag.originalCells;

  ship.placed =
    true;

  writeShip(
    player,
    ship
  );

  game.drag =
    null;

  render();
}

/* ============================================================
   BATTLE
   ============================================================ */

function shipFullyHit(
  player,
  ship
) {
  return ship.cells.every(
    cell =>
      player.board[
        cell.r
      ][
        cell.c
      ].hit
  );
}

function fireAt(
  row,
  col
) {
  if (
    game.phase !==
    PHASE.BATTLE
  ) {
    return;
  }

  if (
    game.turnLocked
  ) {
    return;
  }

  const attacker =
    getBattlePlayer();

  const target =
    getOpponentPlayer();

  const cell =
    target.board[
      row
    ]?.[
      col
    ];

  if (
    !cell ||
    cell.hit
  ) {
    return;
  }

  attacker.shotsFired +=
    1;

  cell.hit =
    true;

  /*
   * MISS
   */

  if (
    !cell.shipId
  ) {
    attacker.misses +=
      1;

    game.battleMessage =
      `${attacker.name} missed.`;

    game.battleEvent =
      "MISS";

    game.turnLocked =
      true;

    render();

    clearTimeout(
      game.turnTimer
    );

    game.turnTimer =
      setTimeout(
        () => {
          game.battlePlayerIndex =
            1 -
            game.battlePlayerIndex;

          game.turnLocked =
            false;

          game.battleEvent =
            "TURN";

          game.battleMessage =
            `${getBattlePlayer().name}'s turn.`;

          render();
        },

        450
      );

    return;
  }

  /*
   * HIT
   */

  attacker.hits +=
    1;

  const ship =
    getShip(
      target,
      cell.shipId
    );

  if (!ship) {
    return;
  }

  const sunk =
    shipFullyHit(
      target,
      ship
    );

  if (
    sunk
  ) {
    ship.sunk =
      true;

    game.battleEvent =
      "SUNK";

    game.battleMessage =
      `${getShipDef(ship.defId).name} sunk.`;

    if (
      target.ships.every(
        currentShip =>
          currentShip.sunk
      )
    ) {
      game.winner =
        attacker.index;

      game.phase =
        PHASE.GAME_OVER;

      game.battleEvent =
        "VICTORY";

      game.battleMessage =
        `${attacker.name} wins the battle.`;

      render();

      return;
    }

  } else {
    game.battleEvent =
      "HIT";

    game.battleMessage =
      "Direct hit.";
  }

  /*
   * Hit means same player continues shooting.
   */
  render();
}

/* ============================================================
   FLOW
   ============================================================ */

function confirmFleet() {
  const player =
    getSetupPlayer();

  if (
    !allShipsPlaced(player)
  ) {
    game.statusNote =
      "Place all five ships first.";

    render();

    return;
  }

  game.selection =
    null;

  game.placement
    .selectedShipDefId =
    null;

  game.placement
    .hoverCell =
    null;

  game.placement
    .valid =
    false;

  if (
    game.setupPlayerIndex ===
    0
  ) {
    /*
     * Player 2 sees only their deployment board.
     */

    game.setupPlayerIndex =
      1;

    game.phase =
      PHASE.SETUP_P2;

    game.statusNote =
      "Player 2: deploy your fleet.";

  } else {
    /*
     * Battle begins.
     * No handoff.
     * No second board.
     */

    game.battlePlayerIndex =
      0;

    game.phase =
      PHASE.BATTLE;

    game.battleEvent =
      "READY";

    game.battleMessage =
      "Player 1 goes first.";

    game.statusNote =
      "Target Player 2's board.";

  }

  render();
}

function restartGame() {
  clearTimeout(
    game.turnTimer
  );

  game =
    createGameState();

  render();
}

/* ============================================================
   RENDER — SHIPS
   ============================================================ */

function renderShipOverlay(
  ship,
  ownerIndex,
  options = {}
) {
  if (
    !ship ||
    !ship.placed ||
    !ship.cells.length
  ) {
    return "";
  }

  const def =
    getShipDef(
      ship.defId
    );

  const anchor =
    ship.cells[0];

  const width =
    ship.orientation === "H"
      ? def.size * 10
      : 10;

  const height =
    ship.orientation === "V"
      ? def.size * 10
      : 10;

  const classes = [
    "ship-overlay",
    `ship-${ship.defId}`,
    `orient-${ship.orientation.toLowerCase()}`
  ];

  if (
    options.interactive
  ) {
    classes.push(
      "interactive"
    );
  }

  if (
    options.selected
  ) {
    classes.push(
      "is-selected"
    );
  }

  if (
    options.sunk
  ) {
    classes.push(
      "is-sunk"
    );
  }

  if (
    options.reveal
  ) {
    classes.push(
      "reveal-sunk"
    );
  }

  const attrs =
    options.interactive
      ? `
          data-owner-index="${ownerIndex}"
          data-ship-def="${ship.defId}"
        `
      : "";

  return `
    <div
      class="${classes.join(" ")}"
      ${attrs}
      style="
        left:${anchor.c * 10}%;
        top:${anchor.r * 10}%;
        width:${width}%;
        height:${height}%;
      "
    >
      <div
        class="ship-shape"
      ></div>
    </div>
  `;
}

function renderPlacementPreview(
  anchor,
  size,
  orientation,
  valid,
  defId
) {
  const width =
    orientation === "H"
      ? size * 10
      : 10;

  const height =
    orientation === "V"
      ? size * 10
      : 10;

  return `
    <div
      class="
        ship-overlay
        preview
        ship-${defId}
        orient-${orientation.toLowerCase()}
        ${
          valid
            ? "preview-valid"
            : "preview-invalid"
        }
      "
      style="
        left:${anchor.c * 10}%;
        top:${anchor.r * 10}%;
        width:${width}%;
        height:${height}%;
      "
    >
      <div
        class="ship-shape"
      ></div>
    </div>
  `;
}

/* ============================================================
   RENDER — CELLS
   ============================================================ */

function renderCells(
  player,
  targetMode
) {
  let html =
    "";

  for (
    let r = 0;
    r < BOARD_SIZE;
    r += 1
  ) {
    for (
      let c = 0;
      c < BOARD_SIZE;
      c += 1
    ) {
      const cell =
        player.board[
          r
        ][
          c
        ];

      const classes =
        ["cell"];

      let content =
        "";

      if (
        cell.hit
      ) {
        if (
          cell.shipId
        ) {
          classes.push(
            "mark-hit"
          );
        } else {
          classes.push(
            "mark-miss"
          );
        }

        content =
          '<span class="mark"></span>';
      }

      if (
        targetMode &&
        !cell.hit
      ) {
        classes.push(
          "clickable"
        );
      }

      html += `
        <div
          class="${classes.join(" ")}"
          data-r="${r}"
          data-c="${c}"
        >
          ${content}
        </div>
      `;
    }
  }

  return html;
}

function renderBoardFrame(
  ownerIndex,
  role,
  contents
) {
  return `
    <div class="board-frame">

      <div class="board-labels-top">

        <span></span>

        ${COL_LABELS
          .map(
            letter =>
              `<span>${letter}</span>`
          )
          .join("")}

      </div>

      <div class="board-body">

        <div class="board-labels-left">

          ${ROW_LABELS
            .map(
              row =>
                `<span>${row}</span>`
            )
            .join("")}

        </div>

        <div
          class="board"
          data-role="${role}"
          data-owner-index="${ownerIndex}"
        >
          ${contents}
        </div>

      </div>
    </div>
  `;
}

/* ============================================================
   RENDER — SETUP
   ============================================================ */

function renderSetupBoard(
  ownerIndex
) {
  const player =
    game.players[
      ownerIndex
    ];

  let contents =
    renderCells(
      player,
      false
    );

  for (
    const ship of
    player.ships
  ) {
    if (
      !ship.placed
    ) {
      continue;
    }

    const dragging =
      game.drag &&
      game.drag.ownerIndex ===
        ownerIndex &&
      game.drag.defId ===
        ship.defId;

    if (
      dragging
    ) {
      continue;
    }

    const selected =
      game.selection &&
      game.selection
        .ownerIndex ===
        ownerIndex &&
      game.selection
        .defId ===
        ship.defId;

    contents +=
      renderShipOverlay(
        ship,
        ownerIndex,
        {
          interactive:
            true,

          selected
        }
      );
  }

  if (
    game.placement
      .selectedShipDefId &&
    game.placement
      .hoverCell
  ) {
    const def =
      getShipDef(
        game.placement
          .selectedShipDefId
      );

    contents +=
      renderPlacementPreview(
        game.placement
          .hoverCell,

        def.size,

        game.placement
          .orientation,

        game.placement
          .valid,

        def.id
      );
  }

  if (
    game.drag &&
    game.drag.ownerIndex ===
      ownerIndex &&
    game.drag.hoverAnchor
  ) {
    contents +=
      renderPlacementPreview(
        game.drag.hoverAnchor,

        game.drag.size,

        game.drag.orientation,

        game.drag.valid,

        game.drag.defId
      );
  }

  return renderBoardFrame(
    ownerIndex,
    "setup-board",
    contents
  );
}

/* ============================================================
   RENDER — OWN BOARD
   ============================================================ */

function renderOwnBoard(
  player,
  ownerIndex
) {
  let contents =
    renderCells(
      player,
      false
    );

  for (
    const ship of
    player.ships
  ) {
    if (
      ship.placed
    ) {
      contents +=
        renderShipOverlay(
          ship,
          ownerIndex,
          {
            sunk:
              ship.sunk,

            reveal:
              ship.sunk
          }
        );
    }
  }

  return renderBoardFrame(
    ownerIndex,
    "own-board",
    contents
  );
}

/* ============================================================
   RENDER — TARGET BOARD
   ============================================================ */

function renderTargetBoard(
  player,
  ownerIndex
) {
  let contents =
    renderCells(
      player,
      true
    );

  /*
   * ONLY completely sunk ships are revealed.
   */

  for (
    const ship of
    player.ships
  ) {
    if (
      ship.placed &&
      ship.sunk
    ) {
      contents +=
        renderShipOverlay(
          ship,
          ownerIndex,
          {
            sunk:
              true,

            reveal:
              true
          }
        );
    }
  }

  return renderBoardFrame(
    ownerIndex,
    "attack-board",
    contents
  );
}

/* ============================================================
   RENDER — FLEET MENU
   ============================================================ */

function renderFleetPanel(
  player
) {
  return `
    <div class="fleet-list">

      ${player.ships
        .map(
          ship => {
            const def =
              getShipDef(
                ship.defId
              );

            const selected =
              Boolean(
                (
                  game.placement
                    .selectedShipDefId ===
                    ship.defId
                ) ||
                (
                  game.selection &&
                  game.selection
                    .ownerIndex ===
                    player.index &&
                  game.selection
                    .defId ===
                    ship.defId
                )
              );

            const orientation =
              ship.placed
                ? ship.orientation
                : (
                    selected
                      ? game.placement
                          .orientation
                      : "H"
                  );

            return `
              <div
                class="
                  fleet-item
                  ${
                    ship.placed
                      ? "is-placed"
                      : ""
                  }
                  ${
                    selected
                      ? "is-selected"
                      : ""
                  }
                "
                data-role="fleet-item"
                data-ship="${ship.defId}"
                tabindex="0"
              >

                <div
                  class="
                    fleet-icon
                    orient-${orientation.toLowerCase()}
                  "
                >

                  <div
                    class="
                      ship-shape-wrap
                      ship-${ship.defId}
                      orient-${orientation.toLowerCase()}
                    "
                  >

                    <div
                      class="ship-shape"
                    ></div>

                  </div>

                </div>

                <div
                  class="fleet-info"
                >

                  <span
                    class="fleet-name"
                  >
                    ${def.name}
                  </span>

                  <span
                    class="fleet-size"
                  >
                    ${def.size} cells
                  </span>

                </div>

                <span
                  class="fleet-status"
                >
                  ${
                    ship.placed
                      ? "Deployed"
                      : "Not placed"
                  }
                </span>

              </div>
            `;
          }
        )
        .join("")}

    </div>
  `;
}

/* ============================================================
   RENDER — CONTROLS
   ============================================================ */

function renderControls() {
  const player =
    getSetupPlayer();

  const allPlaced =
    allShipsPlaced(
      player
    );

  return `
    <div class="card">

      <p class="card-title">
        Fleet Controls
      </p>

      <div class="controls">

        <button
          class="btn"
          data-action="rotate"
        >
          Rotate
        </button>

        <button
          class="btn"
          data-action="randomize"
        >
          Randomize
        </button>

        <button
          class="btn"
          data-action="clear"
        >
          Clear Fleet
        </button>

        <button
          class="btn btn-primary"
          data-action="confirm"
          ${
            allPlaced
              ? ""
              : "disabled"
          }
        >
          ${
            game.setupPlayerIndex ===
            0
              ? "Continue"
              : "Start Battle"
          }
        </button>

      </div>
    </div>
  `;
}

/* ============================================================
   RENDER — SETUP SCREEN
   ============================================================ */

function renderSetupScreen() {
  const player =
    getSetupPlayer();

  const placed =
    player.ships.filter(
      ship =>
        ship.placed
    ).length;

  let line =
    "Select a ship from the fleet and place it.";

  let hint =
    "Placed ships can be dragged or rotated.";

  if (
    game.placement
      .selectedShipDefId
  ) {
    const def =
      getShipDef(
        game.placement
          .selectedShipDefId
      );

    line =
      `Placing ${def.name}.`;

    hint =
      "Move over the grid and click to place.";
  }

  if (
    game.selection
  ) {
    const selectedPlayer =
      game.players[
        game.selection
          .ownerIndex
      ];

    const selectedShip =
      getShip(
        selectedPlayer,
        game.selection
          .defId
      );

    if (
      selectedShip
    ) {
      line =
        `${getShipDef(selectedShip.defId).name} selected.`;

      hint =
        "Click again to rotate, or drag to move.";
    }
  }

  return `
    <div class="setup-layout">

      <section class="board-panel">

        <div class="board-panel-title">

          <span>
            ${player.name}
            · Fleet Deployment
          </span>

          <span class="fleet-count">
            ${placed}/5
          </span>

        </div>

        ${renderSetupBoard(
          player.index
        )}

      </section>

      <aside>

        <div class="card">

          <p class="card-title">
            Commander
          </p>

          <div class="player-name">
            ${player.name}
          </div>

          <div class="player-sub">
            Deploy all five ships.
          </div>

        </div>

        <div class="card">

          <p class="card-title">
            Your Fleet
          </p>

          ${renderFleetPanel(
            player
          )}

        </div>

        ${renderControls()}

        <div class="card">

          <p class="card-title">
            Status
          </p>

          <p class="status-line">

            ${line}

            <span class="hint">
              ${hint}
            </span>

          </p>

          ${
            game.statusNote
              ? `
                <p class="status-line is-note">
                  ${game.statusNote}
                </p>
              `
              : ""
          }

        </div>

      </aside>

    </div>
  `;
}

/* ============================================================
   RENDER — BATTLE SCREEN
   ============================================================ */

function renderBattleScreen() {
  const active =
    getBattlePlayer();

  const target =
    getOpponentPlayer();

  const own =
    shipCount(
      active
    );

  const enemy =
    shipCount(
      target
    );

  let messageClass =
    "";

  let icon =
    "◎";

  if (
    game.battleEvent ===
    "HIT"
  ) {
    messageClass =
      "is-hit";

    icon =
      "●";
  }

  if (
    game.battleEvent ===
    "SUNK"
  ) {
    messageClass =
      "is-sunk";

    icon =
      "◆";
  }

  if (
    game.battleEvent ===
    "MISS"
  ) {
    messageClass =
      "is-miss";

    icon =
      "○";
  }

  if (
    game.battleEvent ===
    "TURN"
  ) {
    icon =
      "◎";
  }

  return `
    <div class="battle-layout">

      <div class="battle-hud">

        <div class="hud-turn">

          <span class="hud-kicker">
            CURRENT TURN
          </span>

          <div class="hud-player">
            ${active.name}
          </div>

          <span class="hud-sub">
            Target ${target.name}'s fleet
          </span>

        </div>

        <div class="hud-stat">

          <span>
            YOUR FLEET
          </span>

          <strong>
            ${own.remaining}/5
          </strong>

          <span>
            afloat
          </span>

        </div>

        <div class="hud-stat">

          <span>
            TARGET FLEET
          </span>

          <strong>
            ${enemy.remaining}/5
          </strong>

          <span>
            afloat
          </span>

        </div>

        <div class="hud-stat">

          <span>
            SHOTS
          </span>

          <strong>
            ${active.shotsFired}
          </strong>

          <span>
            fired
          </span>

        </div>

      </div>

      <div
        class="
          battle-message
          ${messageClass}
        "
      >

        <span
          class="battle-message-icon"
        >
          ${icon}
        </span>

        <span>
          ${
            game.battleMessage ||
            `Target ${target.name}'s board.`
          }
        </span>

      </div>

      <section
        class="
          board-panel
          battle-board-panel
        "
      >

        <div class="battle-board-title">

          <div>

            <div
              class="battle-board-role"
            >
              TARGET BOARD
            </div>

            <div
              class="battle-board-target"
            >
              ${target.name}
            </div>

            <div
              class="battle-board-subtitle"
            >
              ${active.name}, choose a square.
            </div>

          </div>

          <span class="fleet-count">
            ${enemy.remaining}/5
          </span>

        </div>

        ${renderTargetBoard(
          target,
          target.index
        )}

      </section>

      <div class="battle-footer">

        <div class="footer-chip">
          Only the target board is visible
        </div>

        <div class="footer-chip">
          Fully destroyed ships reveal
        </div>

        <div class="footer-chip">
          Misses switch turns automatically
        </div>

      </div>

    </div>
  `;
}

/* ============================================================
   GAME OVER
   ============================================================ */

function renderGameOverScreen() {
  const winner =
    game.players[
      game.winner
    ];

  const loser =
    game.players[
      1 -
        game.winner
    ];

  /*
   * Now that the game is over, showing both final fleets
   * is intentional.
   */

  return `
    <div
      class="gameover-layout"
    >

      <div
        class="winner-banner"
      >

        <h1>
          ${winner.name} Wins
        </h1>

        <p>
          The enemy fleet has been completely destroyed.
        </p>

        <button
          class="
            btn
            btn-primary
          "
          data-action="restart"
        >
          Play Again
        </button>

      </div>

      <section
        class="board-panel"
      >

        <div
          class="board-panel-title"
        >
          <span>
            ${winner.name}
            · Final Fleet
          </span>
        </div>

        ${renderOwnBoard(
          winner,
          winner.index
        )}

      </section>

      <section
        class="board-panel"
      >

        <div
          class="board-panel-title"
        >
          <span>
            ${loser.name}
            · Final Fleet
          </span>
        </div>

        ${renderOwnBoard(
          loser,
          loser.index
        )}

      </section>

    </div>
  `;
}

/* ============================================================
   HEADER
   ============================================================ */

function renderHeader() {
  let status =
    "";

  if (
    game.phase ===
      PHASE.SETUP_P1 ||
    game.phase ===
      PHASE.SETUP_P2
  ) {
    const player =
      getSetupPlayer();

    const placed =
      player.ships.filter(
        ship =>
          ship.placed
      ).length;

    status =
      `<strong>${player.name}</strong>&nbsp;· Fleet Deployment (${placed}/5)`;

  } else if (
    game.phase ===
    PHASE.BATTLE
  ) {
    const player =
      getBattlePlayer();

    status =
      `<strong>${player.name}</strong>&nbsp;· Live Battle`;

  } else {
    status =
      "Battle Complete";
  }

  return `
    <div
      class="header-inner"
    >

      <div
        class="brand-mark"
      >
        BATTLE<span class="accent">SHIPS</span>
      </div>

      <div
        class="header-status"
      >
        ${status}
      </div>

    </div>
  `;
}

function render() {
  const top =
    document.getElementById(
      "top-bar"
    );

  const main =
    document.getElementById(
      "game-main"
    );

  if (
    !top ||
    !main
  ) {
    return;
  }

  top.innerHTML =
    renderHeader();

  main.innerHTML =
    renderMain();
}

function renderMain() {
  switch (
    game.phase
  ) {
    case PHASE.SETUP_P1:
    case PHASE.SETUP_P2:
      return renderSetupScreen();

    case PHASE.BATTLE:
      return renderBattleScreen();

    case PHASE.GAME_OVER:
      return renderGameOverScreen();

    default:
      return "";
  }
}

/* ============================================================
   PLACEMENT PREVIEW DOM
   ============================================================ */

function updatePlacementPreviewDOM() {
  const board =
    document.querySelector(
      `.board[data-role="setup-board"][data-owner-index="${game.setupPlayerIndex}"]`
    );

  if (!board) {
    return;
  }

  let preview =
    board.querySelector(
      ".preview-placement"
    );

  if (
    !game.placement
      .selectedShipDefId ||
    !game.placement
      .hoverCell
  ) {
    if (
      preview
    ) {
      preview.remove();
    }

    return;
  }

  const def =
    getShipDef(
      game.placement
        .selectedShipDefId
    );

  if (!preview) {
    preview =
      document.createElement(
        "div"
      );

    preview.innerHTML =
      '<div class="ship-shape"></div>';

    board.appendChild(
      preview
    );
  }

  preview.className =
    [
      "ship-overlay",
      "preview",
      "preview-placement",
      `ship-${def.id}`,
      `orient-${game.placement.orientation.toLowerCase()}`,
      game.placement.valid
        ? "preview-valid"
        : "preview-invalid"
    ].join(" ");

  preview.style.left =
    `${game.placement.hoverCell.c * 10}%`;

  preview.style.top =
    `${game.placement.hoverCell.r * 10}%`;

  preview.style.width =
    `${
      (
        game.placement.orientation ===
        "H"
          ? def.size
          : 1
      ) * 10
    }%`;

  preview.style.height =
    `${
      (
        game.placement.orientation ===
        "V"
          ? def.size
          : 1
      ) * 10
    }%`;
}

/* ============================================================
   ACTIONS
   ============================================================ */

function handleAction(
  action
) {
  switch (
    action
  ) {
    case "rotate":
      rotateSelected();
      break;

    case "randomize":
      try {
        randomizeFleet(
          getSetupPlayer()
        );

        game.selection =
          null;

        game.placement
          .selectedShipDefId =
          null;

        game.placement
          .hoverCell =
          null;

        game.statusNote =
          "Fleet randomized.";

        render();

      } catch (error) {
        game.statusNote =
          error.message;

        render();
      }
      break;

    case "clear":
      clearFleet(
        getSetupPlayer()
      );

      game.selection =
        null;

      game.placement
        .selectedShipDefId =
        null;

      game.statusNote =
        "Fleet cleared.";

      render();
      break;

    case "confirm":
      confirmFleet();
      break;

    case "restart":
      restartGame();
      break;

    default:
      break;
  }
}

/* ============================================================
   EVENTS
   ============================================================ */

function initEvents() {
  const main =
    document.getElementById(
      "game-main"
    );

  if (!main) {
    return;
  }

  /*
   * CLICK
   */

  main.addEventListener(
    "click",
    event => {
      const action =
        event.target.closest(
          "[data-action]"
        );

      if (action) {
        handleAction(
          action.dataset.action
        );

        return;
      }

      const fleetItem =
        event.target.closest(
          '[data-role="fleet-item"]'
        );

      if (
        fleetItem &&
        (
          game.phase ===
            PHASE.SETUP_P1 ||
          game.phase ===
            PHASE.SETUP_P2
        )
      ) {
        const id =
          fleetItem.dataset
            .ship;

        const player =
          getSetupPlayer();

        const ship =
          getShip(
            player,
            id
          );

        if (
          ship &&
          ship.placed
        ) {
          if (
            game.selection &&
            game.selection
              .ownerIndex ===
              player.index &&
            game.selection
              .defId ===
              id
          ) {
            rotateShip(
              player.index,
              id
            );

            render();
          } else {
            game.selection = {
              ownerIndex:
                player.index,

              defId:
                id
            };

            game.placement
              .selectedShipDefId =
              null;

            game.statusNote =
              `${getShipDef(id).name} selected.`;

            render();
          }
        } else {
          selectUnplacedShip(
            id
          );
        }

        return;
      }

      /*
       * Battle cell fallback.
       */

      const cell =
        event.target.closest(
          ".cell"
        );

      if (
        cell &&
        game.phase ===
          PHASE.BATTLE
      ) {
        const board =
          cell.closest(
            '[data-role="attack-board"]'
          );

        if (
          board
        ) {
          fireAt(
            Number(
              cell.dataset.r
            ),
            Number(
              cell.dataset.c
            )
          );
        }
      }
    }
  );

  /*
   * SETUP HOVER
   */

  main.addEventListener(
    "pointermove",
    event => {
      if (
        game.phase !==
          PHASE.SETUP_P1 &&
        game.phase !==
          PHASE.SETUP_P2
      ) {
        return;
      }

      if (
        game.pointer?.active
      ) {
        return;
      }

      if (
        !game.placement
          .selectedShipDefId
      ) {
        return;
      }

      const cell =
        event.target.closest(
          ".cell"
        );

      if (!cell) {
        return;
      }

      const board =
        cell.closest(
          '.board[data-role="setup-board"]'
        );

      if (!board) {
        return;
      }

      if (
        Number(
          board.dataset
            .ownerIndex
        ) !==
        game.setupPlayerIndex
      ) {
        return;
      }

      updatePlacementPreview(
        Number(
          cell.dataset.r
        ),
        Number(
          cell.dataset.c
        )
      );
    }
  );

  /*
   * POINTER DOWN
   *
   * Placement takes priority.
   */

  main.addEventListener(
    "pointerdown",
    event => {
      if (
        game.phase !==
          PHASE.SETUP_P1 &&
        game.phase !==
          PHASE.SETUP_P2
      ) {
        return;
      }

      /*
       * New ship placement.
       */

      if (
        game.placement
          .selectedShipDefId
      ) {
        const cell =
          event.target.closest(
            ".cell"
          );

        const board =
          cell?.closest(
            '.board[data-role="setup-board"]'
          );

        if (
          cell &&
          board &&
          Number(
            board.dataset
              .ownerIndex
          ) ===
            game.setupPlayerIndex
        ) {
          placeShip(
            Number(
              cell.dataset.r
            ),
            Number(
              cell.dataset.c
            )
          );

          event.preventDefault();
          event.stopPropagation();

          return;
        }
      }

      /*
       * Existing ship click/drag.
       */

      const overlay =
        event.target.closest(
          '.ship-overlay.interactive[data-owner-index]'
        );

      if (!overlay) {
        return;
      }

      const ownerIndex =
        Number(
          overlay.dataset
            .ownerIndex
        );

      if (
        ownerIndex !==
        game.setupPlayerIndex
      ) {
        return;
      }

      const defId =
        overlay.dataset
          .shipDef;

      const player =
        game.players[
          ownerIndex
        ];

      const ship =
        getShip(
          player,
          defId
        );

      const board =
        overlay.closest(
          '.board[data-role="setup-board"]'
        );

      if (
        !ship ||
        !board
      ) {
        return;
      }

      const rect =
        board.getBoundingClientRect();

      const col =
        clamp(
          Math.floor(
            (
              (
                event.clientX -
                rect.left
              ) /
              rect.width
            ) *
              BOARD_SIZE
          ),
          0,
          BOARD_SIZE - 1
        );

      const row =
        clamp(
          Math.floor(
            (
              (
                event.clientY -
                rect.top
              ) /
              rect.height
            ) *
              BOARD_SIZE
          ),
          0,
          BOARD_SIZE - 1
        );

      let grabIndex =
        0;

      ship.cells.forEach(
        (
          shipCell,
          index
        ) => {
          if (
            shipCell.r ===
              row &&
            shipCell.c ===
              col
          ) {
            grabIndex =
              index;
          }
        }
      );

      game.pointer = {
        active:
          true,

        moved:
          false,

        pointerId:
          event.pointerId,

        ownerIndex,

        defId,

        grabIndex,

        startX:
          event.clientX,

        startY:
          event.clientY
      };

      try {
        overlay.setPointerCapture(
          event.pointerId
        );
      } catch (_) {}

      event.preventDefault();
    }
  );

  /*
   * DRAG.
   */

  document.addEventListener(
    "pointermove",
    event => {
      const pointer =
        game.pointer;

      if (
        !pointer?.active ||
        pointer.pointerId !==
          event.pointerId
      ) {
        return;
      }

      const dx =
        event.clientX -
        pointer.startX;

      const dy =
        event.clientY -
        pointer.startY;

      if (
        !pointer.moved &&
        Math.hypot(
          dx,
          dy
        ) >=
          DRAG_THRESHOLD_PX
      ) {
        pointer.moved =
          true;

        startDrag(
          pointer.ownerIndex,
          pointer.defId,
          pointer.grabIndex
        );
      }

      if (
        pointer.moved
      ) {
        updateDrag(
          event.clientX,
          event.clientY
        );
      }
    }
  );

  /*
   * POINTER UP.
   */

  document.addEventListener(
    "pointerup",
    event => {
      const pointer =
        game.pointer;

      if (
        !pointer?.active ||
        pointer.pointerId !==
          event.pointerId
      ) {
        return;
      }

      if (
        pointer.moved
      ) {
        finishDrag();
      } else {
        /*
         * A plain click selects the ship.
         * A second click rotates it.
         */
        if (
          game.selection &&
          game.selection
            .ownerIndex ===
            pointer.ownerIndex &&
          game.selection
            .defId ===
            pointer.defId
        ) {
          rotateShip(
            pointer.ownerIndex,
            pointer.defId
          );
        } else {
          game.selection = {
            ownerIndex:
              pointer.ownerIndex,

            defId:
              pointer.defId
          };

          game.statusNote =
            `${getShipDef(pointer.defId).name} selected.`;
        }
      }

      game.pointer =
        null;

      render();
    }
  );

  /*
   * POINTER CANCEL.
   */

  document.addEventListener(
    "pointercancel",
    event => {
      const pointer =
        game.pointer;

      if (
        !pointer?.active ||
        pointer.pointerId !==
          event.pointerId
      ) {
        return;
      }

      if (
        pointer.moved
      ) {
        cancelDrag();
      }

      game.pointer =
        null;

      render();
    }
  );
}

/* ============================================================
   INIT
   ============================================================ */

function init() {
  initEvents();
  render();
}

document.addEventListener(
  "DOMContentLoaded",
  init,
  {
    once: true
  }
);