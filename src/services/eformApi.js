const BASE_URL = "http://localhost:8080/api";

// 1. Lấy thông tin account
export const getAccount = () => fetch(`${BASE_URL}/account`).then(r => r.json());

// 2. Lấy menu views
export const getMenuViews = () => fetch(`${BASE_URL}/owner/menu-views`).then(r => r.json());

// 3. Lấy menu swaps
export const getMenuSwaps = () => fetch(`${BASE_URL}/menu-swaps`).then(r => r.json());

// 4. Tìm kiếm biểu mẫu (danh sách)
export const findForms = (body, page = 0, size = 8) =>
  fetch(`${BASE_URL}/owner/find-form?page=${page}&size=${size}&sort=createdDate,desc`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  }).then(r => r.json());

// 5. Lấy chi tiết biểu mẫu
export const getForm = (formId) => fetch(`${BASE_URL}/owner/form?formId=${formId}`).then(r => r.json());

// 6. Tạo mới biểu mẫu
export const createForm = (body) =>
  fetch(`${BASE_URL}/owner/form`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  }).then(r => r.json());

// 7. Cập nhật biểu mẫu
export const updateForm = (body) =>
  fetch(`${BASE_URL}/owner/form`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  }).then(r => r.json());

// 8. Nhân bản biểu mẫu
export const duplicateForm = (formId) =>
  fetch(`${BASE_URL}/owner/duplicate-form?formId=${formId}`, {
    method: "POST"
  }).then(r => r.json());

// 9. Kiểm tra quyền chỉnh sửa
export const checkEdit = (formId) => fetch(`${BASE_URL}/common/check-edit?formId=${formId}`).then(r => r.json());

// 10. Phát hành biểu mẫu
export const publishForm = (formId) => fetch(`${BASE_URL}/owner/form/change-status?formId=${formId}`).then(r => r.json());

// 11. Ngừng phát hành biểu mẫu
export const unpublishForm = (formId) =>
  fetch(`${BASE_URL}/owner/form/change-status?formId=${formId}`, {
    method: "DELETE"
  }).then(r => r.json());
