let players = [];
// Ham in ra dạnh sach cau thu
const printTeamRoster = () => {
  console.log("--- DANH SÁCH ĐỘI BÓNG ---");
  for (let i = 0; i < players.length; i++) {
    let newPlayer = players[i];
    // Cach thanh tung mang rieng
    let playerI = newPlayer.split("-");
    let id = playerI[0];
    let name = playerI[1];
    let index = playerI[2];
    console.log(`${i + 1}. Mã: ${id} | Tên: ${name} | Vị trí: ${index}`);
  }
};
// Ham them cau thu vao danh sach
const pushPlayer = (id, name, position) => {
  let newPlayers = id + "-" + name + "-" + position;
  players.push(newPlayers);
  console.log(`=> Đã thêm thành công cầu thủ: ${name}`);
};
// Thuc hien chuc nang chinh
let numberPlayer;
do {
  numberPlayer = +prompt(
    "Nhập số lượng cầu thủ cần nhập vào đội bóng?  (số nguyên dương) ",
  );
  if (isNaN(numberPlayer) || numberPlayer <= 0) {
    alert("Lỗi: Vui lòng nhập một số nguyên dương (> 0) và không nhập chữ!");
  }
} while (numberPlayer <= 0 || isNaN(numberPlayer));
// Nhap cau thu vao mang
for (let i = 0; i < numberPlayer; i++) {
  let idInput;
  let isIdCheck;
  // Nhap Ma cau thu
  do {
    idInput = prompt(`Nhập mã cầu thủ thứ ${i + 1}: `);
    isIdCheck = false;
    for (let j = 0; j < players.length; j++) {
      let newNowPlayers = players[j].split("-")[0];
      if (newNowPlayers === idInput) {
        isIdCheck = true;
        break;
      }
    }
    if (!idInput || idInput.trim() === "") {
      alert("Mã không được để trống!");
    } else if (isIdCheck) {
      alert("Mã đã tồn tại! Vui lòng nhập mã khác.");
    }
  } while (!idInput || idInput.trim() === "" || isIdCheck);

  // Nhap ten cau thu
  let nameInput;
  do {
    nameInput = prompt(`Nhập tên cầu thủ thứ ${i + 1}: `);
    if (!nameInput || nameInput.trim() === "") {
      alert("Tên không được để trống!");
    }
  } while (!nameInput || nameInput.trim() === "");

  // Nhap vi tri cau thu
  let posNum;
  do {
    posNum = +prompt(
      `Nhập vị trí cho ${nameInput} (1:Thủ môn, 2:Hậu vệ, 3:Tiền vệ, 4:Tiền đạo):`,
    );
    if (posNum < 1 || posNum > 4 || isNaN(posNum)) {
      alert("Vị trí không hợp lệ! Chỉ được nhập từ 1 đến 4.");
    }
  } while (posNum < 1 || posNum > 4 || isNaN(posNum));
  let posText = "";
  if (posNum === 1) posText = "Thủ môn";
  else if (posNum === 2) posText = "Hậu vệ";
  else if (posNum === 3) posText = "Tiền vệ";
  else posText = "Tiền đạo";
  pushPlayer(idInput, nameInput, posText);
}
printTeamRoster();
