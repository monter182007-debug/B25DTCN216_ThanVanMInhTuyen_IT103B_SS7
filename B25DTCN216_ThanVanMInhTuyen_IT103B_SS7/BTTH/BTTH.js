let listNames = [];
let number_of_goals = [];
let choice;

// 1. Hàm menu
const displayMenu = () => {
  choice = +prompt(`
    --- QUẢN LÝ ĐỘI BÓNG ---
    1. Nhập cầu thủ mới
    2. Xem danh sách đội hình
    3. Xem thành tích toàn đội
    4. Tìm Vua phá lưới
    0. Thoát
    
    Nhập lựa chọn của bạn:`);
};

// 2. Hàm thêm cầu thủ
const addPlayer = () => {
  let name = prompt("Nhập tên cầu thủ: ");
  if (!name || name.trim() === "") {
    alert("Tên không được để trống!");
    return;
  }

  let goals = +prompt("Nhập số bàn thắng: ");
  if (isNaN(goals) || goals < 0) {
    alert("Số bàn thắng không hợp lệ!");
    return;
  }

  listNames.push(name);
  number_of_goals.push(goals);
  alert("Đã thêm cầu thủ thành công!");
};

// 3. Hàm hiển thị
const showSquad = () => {
  if (listNames.length === 0) {
    alert("Chưa có cầu thủ nào trong danh sách!!");
  } else {
    console.log("--- DANH SÁCH TOÀN BỘ ĐỘI HÌNH ---");
    for (let i = 0; i < listNames.length; i++) {
      console.log(`${i + 1}. ${listNames[i]} - ${number_of_goals[i]} bàn`);
    }
    alert("Đã in danh sách! Hãy mở Console (F12) để xem.");
  }
};

// 4. Hàm tính tổng
const getTotalGoals = function () {
  let sumTotal = 0;
  for (let i = 0; i < number_of_goals.length; i++) {
    sumTotal += number_of_goals[i];
  }
  return sumTotal;
};

// 5. Hàm tìm Max
const findMostGoals = () => {
  if (number_of_goals.length === 0) {
    return -1;
  }
  let maxGoals = Math.max(...number_of_goals);
  return maxGoals;
};

// --- CHƯƠNG TRÌNH CHÍNH ---
do {
  displayMenu();
  switch (choice) {
    case 0:
      alert("Chào tạm biệt và hẹn gặp lại!!!");
      break;
    case 1:
      addPlayer();
      break;
    case 2:
      showSquad();
      break;
    case 3:
      let total = getTotalGoals();
      alert(`Tổng số bàn thắng của cả đội: ${total} bàn`);
      break;
    case 4:
      let max = findMostGoals();
      if (max === -1) {
        alert("Danh sách trống, chưa có vua phá lưới!");
      } else {
        alert(`Thành tích tốt nhất đội là: ${max} bàn`);
      }
      break;
    default:
      alert("Vui lòng chọn từ 0 đến 4!!");
      break;
  }
} while (choice !== 0);
