export function validateUserData({ name, username, email, password, confirmPassword }) {
    let lowerCase = /[a-z]/, upperCase = /[A-Z]/, number = /[0-9]/, special = /[!@#$%^&*(),.?":{}|<>]/;

    if (name.length < 5) return "Tên phải dài ít nhất 5 ký tự.";
    if (username.length < 6) return "Tên đăng nhập phải dài ít nhất 6 ký tự.";
    if (password.length < 8) return "Mật khẩu phải dài ít nhất 8 ký tự.";
    if (!lowerCase.test(password)) return "Mật khẩu phải chứa ít nhất 1 chữ thường.";
    if (!upperCase.test(password)) return "Mật khẩu phải chứa ít nhất 1 chữ hoa.";
    if (!number.test(password)) return "Mật khẩu phải chứa ít nhất 1 số.";
    if (!special.test(password)) return "Mật khẩu phải chứa ít nhất 1 ký tự đặc biệt.";
    if (password !== confirmPassword) return "Mật khẩu không khớp.";
    if (!email.includes("@") || !email.includes(".")) return "Email không hợp lệ.";
    return null; // hợp lệ
}

export function saveUser({ name, username, email, password }) {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Kiểm tra username đã tồn tại chưa
    const exists = users.some(user => user.username === username);
    if (exists) {
        return false; // Username bị trùng
    }

    // Thêm user mới
    users.push({ name, username, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    return true; // Lưu thành công
}

export function findUser(username, password) {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    return users.find(user => user.username === username && user.password === password);
}

export function setCurrentUser(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
}

export function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

export function redirectToLogin() {
    window.location.href = "dang-nhap.html";
}
