let board = ["", "", "", "", "", "", "", "", ""], player = "X", active = true, mode = "PvP";

function makeMove(i) {
    if (board[i] || !active) return;
    board[i] = player;
    document.getElementsByClassName("cell")[i].innerText = player;
    document.getElementsByClassName("cell")[i].classList.add(player.toLowerCase());

    if (checkWin()) {
        document.getElementById("status").innerText = player + " yutdi!";
        active = false;
    } else if (!board.includes("")) {
        document.getElementById("status").innerText = "Durang!";
        active = false;
    } else {
        player = player === "X" ? "O" : "X";
        document.getElementById("status").innerText = player + " ning navbati";
        if (mode === "PvE" && player === "O") setTimeout(ai, 500);
    }
}

function checkWin() {
    const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    return wins.some(p => board[p[0]] && board[p[0]]==board[p[1]] && board[p[0]]==board[p[2]]);
}

function ai() {
    let empty = board.map((v, i) => v=="" ? i : null).filter(v => v!==null);
    if (empty.length) makeMove(empty[Math.floor(Math.random() * empty.length)]);
}

function resetGame() {
    board.fill(""); player = "X"; active = true;
    document.getElementById("status").innerText = "X ning navbati";
    Array.from(document.getElementsByClassName("cell")).forEach(c => {
        c.innerText = "";
        c.classList.remove("x", "o");
    });
}

function toggleMode() {
    mode = mode === "PvP" ? "PvE" : "PvP";
    document.getElementById("mode-btn").innerText = mode==="PvP" ? "Hamroh bilan" : "Tizim bilan";
    resetGame();
}
