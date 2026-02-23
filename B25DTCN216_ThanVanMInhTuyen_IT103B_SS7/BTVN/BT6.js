let players = [
  "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo",
  "P001-Đặng Văn G-Thủ môn",
];

//Ham tra ve ten ngan nhat
const getShortestPlayerName = () => {
  let shortestName = players[0].split("-")[1];
  for (let i = 0; i < players.length; i++) {
    let longestName = players[i].split("-")[1];
    if (longestName.length < shortestName.length) {
      shortestName = longestName;
    }
  }
  return shortestName;
};
let shortName = getShortestPlayerName();
console.log(`Cầu thủ có tên ngắn nhất:  ${shortName}`);

//Ham tra ve so luong cau thu co ten vi tri
const countPlayersWithPositionLengthGreaterThan = (length) => {
  let count = 0;
  for (let i = 0; i < players.length; i++) {
    let position = players[i].split("-")[2];
    let longPosittion = position.length;
    if (longPosittion > length) {
      count++;
    }
  }
  return count;
};

let result = countPlayersWithPositionLengthGreaterThan(6);
console.log(`Số lượng cầu thủ có tên vị trí dài hơn 6 ký tự là: ${result}`);
