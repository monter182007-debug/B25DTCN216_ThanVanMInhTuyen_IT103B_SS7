let players = [
  "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo",
  "P001-Đặng Văn G-Thủ môn",
];
// Ham in danh sach cau thu
const printTeamRoster = () => {
  console.log(`Danh sách các cầu thủ `);
  for (let i = 0; i < players.length; i++) {
    let playerI = players[i].split("-");
    console.log(
      `${i + 1}. Mã: ${playerI[0]} | Tên: ${playerI[1]} | Vị trí: ${playerI[2]}`,
    );
  }
};
printTeamRoster();
// Ham dem so luong cau thu
const countPlayerByPostion = (players) => {
  let countGoalkeeper = 0;
  let countForward = 0; // Tiền đạo
  let countDefender = 0; // Hậu vệ
  let countMidfielder = 0; // Tiền vệ
  for (let i = 0; i < players.length; i++) {
    let position = players[i].split("-")[2];
    if (position === "Thủ môn") {
      countGoalkeeper++;
    } else if (position === "Tiền đạo") {
      countForward++;
    } else if (position === "Hậu vệ") {
      countDefender++;
    } else if (position === "Tiền vệ") {
      countMidfielder++;
    }
  }
  let result = `Thủ Môn: ${countGoalkeeper}, Hậu Vệ: ${countDefender}, Tiền Vệ: ${countMidfielder}, Tiền Đạo: ${countForward}`;
  return result;
};
let results = countPlayerByPostion(players);
console.log(results);
// Ham tim thu mon

const hasGoalkeeper = (players) => {
  for (let i = 0; i < players.length; i++) {
    let position = players[i].split("-")[2];
    if (position === "Thủ môn") {
      return true;
    }
  }
  return false;
};
let checkGoalKeeper = hasGoalkeeper(players);
if (checkGoalKeeper) {
  console.log(`True`);
} else {
  console.log(false);
}
