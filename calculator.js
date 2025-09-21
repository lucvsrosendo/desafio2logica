function calculateRanked(wins, losses) {
    let victoryBalance = wins - losses;
    let rank = "";

    if (wins < 10) {
        rank = "Iron";
    } else if ( wins >= 11 && wins <= 20) {
          rank = "Bronze";
  } else if (wins >= 21 && wins <= 50) {
    rank = "Silver";
  } else if (wins >= 51 && wins <= 80) {
    rank = "Gold";
  } else if (wins >= 81 && wins <= 90) {
    rank = "Diamond";
  } else if (wins >= 91 && wins <= 100) {
    rank = "Legendary";
  } else if (wins >= 101) {
    rank = "Immortal";
  }


  return { victoryBalance, rank };
}


let players = [
  { wins: 5, losses: 2 },
  { wins: 18, losses: 10 },
  { wins: 45, losses: 30 },
  { wins: 75, losses: 40 },
  { wins: 85, losses: 50 },
  { wins: 95, losses: 60 },
  { wins: 120, losses: 80 }
];

