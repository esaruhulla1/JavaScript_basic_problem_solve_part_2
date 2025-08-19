function bestTeam(player1, player2) {
    if (
        typeof player1 !== "object" || typeof player2 !== "object" ||
        player1 === null || player2 === null ||
        Array.isArray(player1) || Array.isArray(player2)
    ) {
        return "Invalid";
    }

    let totalPlayer1 = player1.foul + player1.cardY + player1.cardR;
    let totalPlayer2 = player2.foul + player2.cardY + player2.cardR;

    if (totalPlayer1 < totalPlayer2) {
        return player1.name;
    } else if (totalPlayer2 < totalPlayer1) {
        return player2.name;
    } else {
        return "Tie"
    }
}

let x = bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, "France");
console.log(x);
