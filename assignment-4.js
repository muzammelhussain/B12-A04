//Problem-01 : Train TT's Fine Calculator

function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }

  const totalFare = fare + fare * (20 / 100) + 30;
  return totalFare;
}

const fare = "Gorib tai ticket katinai";
console.log(totalFine(fare));

//Problem-02 : Clean & Capitalize Characters

function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  const pureStr = str.replace(/\s+/g, "");
  const upperStr = pureStr.toUpperCase();
  return upperStr;
}

const str = true;

console.log(onlyCharacter(str));

//Problem-03 : FIFA Best Team Award

function bestTeam(player1, player2) {
  if (typeof player1 === "string" || typeof player2 === "string") {
    return "Invalid";
  }
  const teamA = player1.foul + player1.cardY + player1.cardR;
  const teamB = player2.foul + player2.cardY + player2.cardR;

  if (teamA > teamB) {
    return player2.name;
  } else if (teamB > teamA) {
    return player1.name;
  } else {
    return "Tie";
  }
}

const team1 = { name: "Germany", foul: 10, cardY: 1, cardR: 1 };
const team2 = { name: "France", foul: 10, cardY: 2, cardR: 1 };
console.log(bestTeam(team1, team2));

//Problem-04: Same Same But Different

function isSame(arr1, arr2) {
  if (Array.isArray(arr1) != true || Array.isArray(arr2) != true) {
    return "Invalid";
  }
  const same = [];
  if (arr1.length === arr2.length) {
    for (const a of arr1) {
      for (const b of arr2) {
        if (a === b) {
          same.push(b);
        } else {
          return false;
        }
      }
    }
  } else {
    return false;
  }
  return true;
}

/**
 * function isSame(arr1, arr2) {
  if (Array.isArray(arr1) != true || Array.isArray(arr2) != true) {
    return "Invalid";
  }
  const same = [];
  if (arr1.length === arr2.length) {
    for (const a of arr1) {
      for (const b of arr2) {
        if (a === b) {
          same.push(b);
        } else {
          return false;
        }
      }
    }
  } else {
    return false;
  }
  return true;
}

 */

function isSame(arr1, arr2) {
  if (Array.isArray(arr1) != true || Array.isArray(arr2) != true) {
    return "Invalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}
const arr1 = { data: [2, 5, 6] };
const arr2 = [2, 5, 6];

console.log(isSame(arr1, arr2));

//Problem-05: Exam Result Report Generator

function resultReport(marks) {
  if (Array.isArray(marks) != true) {
    return "Invalid";
  }

  let totalMarks = 0;
  const pass = [];
  const fail = [];

  for (const mark of marks) {
    totalMarks = totalMarks + mark;
    if (mark >= 40) {
      pass.push(mark);
    } else {
      fail.push(mark);
    }
  }

  let avgTotal = Math.round(totalMarks / marks.length);

  const examData = {
    finalScore: avgTotal,
    pass: pass.length,
    fail: fail.length,
  };

  return examData;
}

const marks = [];
console.log(resultReport(marks));
