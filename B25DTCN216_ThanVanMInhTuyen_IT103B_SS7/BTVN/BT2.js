let playerIds = ["P001", "P002", "P003", "P004", "P005"];
let playerNames = ["Nguyễn Văn An", "Trần Thị B", "Phạm Văn D", "Hoàng Thị E"];
let playerJerseyNumbers = [10, 7, 8, 9, 11];
// Ham in ra danh sach
const printTeamRoster = () => {
  console.log(`Danh sách các cầu thủ: `);
  for (let i = 0; i < playerIds.length; i++) {
    console.log(
      `${i + 1} - Tên: ${playerNames[i]} - Mã: ${playerIds[i]} - Số áo: ${playerJerseyNumbers[i]}`,
    );
  }
};
// Ham cap nhat cau thu
const updatePlayerNameAndJersey = (playerId, newName, newJerseyNumber) => {
  let index = playerIds.indexOf(playerId);
  if (index === -1) {
    return false;
  } else {
    playerNames[index] = newName;
    playerJerseyNumbers[index] = newJerseyNumber;
    return true;
  }
};
// In ra danh sach
printTeamRoster();
// Xu ly buoc cap nhat cau thu
let newIdPos = prompt("Nhập mã cầu thủ muốn cập nhật (VD: P001): ");
let nameUpdate = prompt("Nhập tên mới:");
let jerseyUpdate = +prompt("Nhập số áo mới (1-99):");
let isSucess = updatePlayerNameAndJersey(newIdPos, nameUpdate, jerseyUpdate);
if (isSucess === true) {
  alert(`Cập nhật thành công!`);
  console.log("--- DANH SÁCH SAU KHI CẬP NHẬT ---");
  printTeamRoster();
} else {
  alert("Không tìm thấy cầu thủ với mã này! ");
}
