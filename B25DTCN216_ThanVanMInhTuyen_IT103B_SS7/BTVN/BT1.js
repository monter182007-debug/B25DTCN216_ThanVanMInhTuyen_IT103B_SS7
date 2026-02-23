// Khai bao bien
let playerIds = [];
let playerPositions = [];
let quantityPlayer;
// Cac ham chinh
// Case 1
const printTeamRoster = () => {
  console.log("--- DANH SÁCH ĐỘI BÓNG ---");
  for (let i = 0; i < playerIds.length; i++) {
    console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
  }
};
// Case 2
const findPlayersByPosition = (positionToFind) => {
  let resultIndex = [];
  for (let i = 0; i < playerPositions.length; i++) {
    if (playerPositions[i] === positionToFind) {
      resultIndex.push(i);
    }
  }
  return resultIndex;
};
do {
  quantityPlayer = +prompt(
    "Nhập số lượng cầu thủ cho đội bóng(só nguyên dương): ",
  );
  if (quantityPlayer < 0 || isNaN(quantityPlayer)) {
    alert("Vui long nhap so nguyen duowng");
  }
} while (quantityPlayer < 0 || isNaN(quantityPlayer));

// Nhap thong tin
for (let i = 0; i < quantityPlayer; i++) {
  let idPlayer;
  let isCheck;
  // Nhap ma cau thu
  do {
    idPlayer = prompt(`Nhập vào mã cầu thủ thứ ${i + 1}`);
    isCheck = false;
    for (let j = 0; j < playerIds.length; j++) {
      if (playerIds[j] === idPlayer) {
        isCheck = true;
      }
    }
    if (!idPlayer || idPlayer.trim() === "") {
      alert("Mã cầu thủ không được để trống!");
    } else if (isCheck) {
      alert(`Mã "${idPlayer}" đã tồn tại! Vui lòng nhập mã khác.`);
    }
  } while (!idPlayer || idPlayer.trim() === "" || isCheck);
  playerIds.push(idPlayer);

  // Nhap vi tri chon so
  let posNum;
  do {
    posNum = +prompt(` Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): `);
    if (posNum < 1 || posNum > 4 || isNaN(posNum)) {
      alert("Vị trí không hợp lệ! Chỉ được nhập từ 1 đến 4.");
    }
  } while (posNum < 1 || posNum > 4 || isNaN(posNum));
  let posText = "";
  if (posNum === 1) posText = "Thủ môn";
  else if (posNum === 2) posText = "Hậu vệ";
  else if (posNum === 3) posText = "Tiền vệ";
  else posText = "Tiền đạo";
  playerPositions.push(posText);
}
printTeamRoster();
let searchNum;
do {
  searchNum = +prompt(
    "Bạn muốn tìm vị trí nào? (1:Thủ môn, 2:Hậu vệ, 3:Tiền vệ, 4:Tiền đạo)",
  );
  if (searchNum < 1 || searchNum > 4 || isNaN(searchNum)) {
    alert("Vui lòng chỉ nhập số từ 1 đến 4!");
  }
} while (searchNum < 1 || searchNum > 4 || isNaN(searchNum));

let textToFind = "";
if (searchNum === 1) textToFind = "Thủ môn";
else if (searchNum === 2) textToFind = "Hậu vệ";
else if (searchNum === 3) textToFind = "Tiền vệ";
else textToFind = "Tiền đạo";

let foundList = findPlayersByPosition(textToFind);

// In kết quả
console.log(`Số cầu thủ ở vị trí ${textToFind} : ${foundList.length}`);

if (foundList.length === 0) {
  console.log("Không có cầu thủ nào!");
} else {
  console.log(
    `Các chỉ số cầu thủ ở vị trí ${textToFind}: ${foundList.join(", ")}`,
  );
}
