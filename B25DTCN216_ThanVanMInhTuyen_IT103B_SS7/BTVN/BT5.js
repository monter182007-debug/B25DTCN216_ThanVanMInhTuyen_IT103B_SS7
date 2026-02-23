let players = [
  "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo",
  "P001-Đặng Văn G-Thủ môn",
];
// Ham 1 chua ten cac cau thu
const getAllPositions = () => {
  let uniquePosition = [];
  for (let i = 0; i < players.length; i++) {
    let position = players[i].split("-")[2];
    if (!uniquePosition.includes(position)) {
      uniquePosition.push(position);
    }
  }
  return uniquePosition;
};
// Ham 2 Chua ten dai nhat
const findPlayersWithLongestName = () => {
  let longName = players[0].split("-")[1];
  for (let i = 0; i < players.length; i++) {
    let currentName = players[i].split("-")[1];
    if (currentName.length > longName.length) {
      longName = currentName;
    }
  }
  return longName;
};
// Ham 3 dem chu cai
const countPlayersStartingWithLetter = (letter) => {
  let count = 0;
  let targetLetter = letter.toLowerCase();
  for (let i = 0; i < players.length; i++) {
    let name = players[i].split("-")[1];
    let firstLetterName = name[0].toLowerCase();
    if (firstLetterName === targetLetter) {
      count++;
    }
  }
  return count;
};
//In ra
console.log("Câu a - Các vị trí không trùng lặp:");
console.log(getAllPositions());

console.log("\nCâu b - Tên cầu thủ dài nhất:");
console.log(findPlayersWithLongestName());

console.log("\nCâu c - Số cầu thủ có tên bắt đầu bằng chữ 'T' hoặc 't':");
console.log(countPlayersStartingWithLetter("T"));
