# 📋 Hướng dẫn Hệ thống Tài liệu và Báo cáo - Workaday ERP

## 🎯 Tổng quan

Hệ thống đã được bổ sung **3 tính năng chính**:

1. **📁 Quản lý Tài liệu Dự án** - Upload/Download tài liệu cho từng dự án
2. **🖼️ Thêm Hình ảnh vào Ghi chú** - Insert ảnh vào Notes tab của dự án
3. **📊 Hệ thống Báo cáo Nhân viên** - Nhân viên gửi báo cáo cho quản lý

---

## 📁 1. HỆ THỐNG TÀI LIỆU DỰ ÁN

### 🔍 Tổng quan
Tab **"Tài liệu"** trong trang chi tiết dự án cho phép quản lý upload và chia sẻ tài liệu với team.

### 👥 Phân quyền

#### **Admin/Manager (Quản lý dự án)**
- ✅ Upload tài liệu mới
- ✅ Xóa tài liệu
- ✅ Download tài liệu
- ✅ Xem thông tin chi tiết

#### **Nhân viên trong dự án**
- ✅ Xem danh sách tài liệu
- ✅ Download tài liệu
- ❌ Không thể upload hoặc xóa

### 🎬 Cách sử dụng

#### **Upload tài liệu (Manager/Admin)**
1. Vào trang chi tiết dự án (click vào dự án từ tab "Dự án")
2. Chọn tab **"Tài liệu"** 
3. Click nút **"Upload tài liệu"**
4. Điền thông tin:
   - **Tên file** (bắt buộc): VD: "Tài liệu kỹ thuật.pdf"
   - **Loại file** (bắt buộc): PDF, Word, Excel, PowerPoint, ZIP, hoặc Khác
   - **Kích thước** (bắt buộc): VD: "2.5 MB"
   - **Mô tả** (tùy chọn): Ghi chú ngắn gọn về tài liệu
5. Click **"Upload"**

#### **Download tài liệu (Tất cả thành viên)**
1. Vào tab "Tài liệu" của dự án
2. Hover chuột vào tài liệu muốn tải
3. Click icon **Download** (↓)
4. Popup sẽ hiện URL tải xuống (trong production, file sẽ tự động download)

#### **Xóa tài liệu (Manager/Admin)**
1. Hover chuột vào tài liệu cần xóa
2. Click icon **Trash** (🗑️)
3. Xác nhận xóa

### 💡 Lưu ý quan trọng

- **Mock Upload**: Trong demo này, file không thực sự upload lên server. Trong production, cần tích hợp với cloud storage (AWS S3, Google Cloud Storage, v.v.)
- **URL Giả lập**: URL được generate tự động dạng: `https://storage.workaday.vn/docs/[timestamp]-[filename]`
- **Hiển thị thông tin**: Mỗi tài liệu hiển thị:
  - Icon theo loại file (📄 PDF, 📝 Word, 📊 Excel...)
  - Tên file
  - Kích thước
  - Loại file
  - Người upload
  - Ngày upload
  - Mô tả (nếu có)

### 📦 Dữ liệu mẫu

Hệ thống đã có **4 tài liệu mẫu**:
- **Website Redesign** (Project 1): 2 tài liệu
- **Mobile App v2** (Project 2): 1 tài liệu  
- **DevOps Infrastructure** (Project 3): 1 tài liệu

---

## 🖼️ 2. THÊM HÌNH ẢNH VÀO GHI CHÚ

### 🔍 Tổng quan
Tab **"Ghi chú"** trong dự án hỗ trợ nhiều loại block, bao gồm **Image Block** để chèn hình ảnh.

### 🎬 Cách sử dụng

#### **Thêm block hình ảnh**
1. Vào tab **"Ghi chú"** của dự án
2. Scroll xuống cuối và click **"+ Thêm block"**
3. Trong menu popup, chọn **"Hình ảnh"** (icon 🖼️)
4. Click vào khung hình ảnh placeholder
5. Paste **URL của hình ảnh** vào ô input
6. Nhấn Enter hoặc click ra ngoài để lưu
7. Hình ảnh sẽ hiển thị ngay lập tức

#### **Chỉnh sửa/Xóa hình ảnh**
- **Sửa URL**: Click vào hình ảnh → Sửa URL → Enter
- **Xóa block**: Hover vào block → Click icon Trash bên phải

### 💡 Các loại Block khác

Tab Ghi chú hỗ trợ **11 loại block** kiểu Notion:

**Văn bản:**
- Heading 1, 2, 3
- Đoạn văn (Text)
- Trích dẫn (Quote)

**Đặc biệt:**
- Checklist ✅
- Bullet List 📝
- Callout 💡 (ghi chú nổi bật)
- Code Block 👨‍💻
- **Image 🖼️**
- Divider ➖

---

## 📊 3. HỆ THỐNG BÁO CÁO NHÂN VIÊN

### 🔍 Tổng quan
Page mới **"Báo cáo NV"** cho phép:
- **Nhân viên**: Gửi báo cáo công việc cho quản lý
- **Manager/Admin**: Xem, duyệt và phản hồi báo cáo

### 🎯 Truy cập
- **Navigation**: Sidebar → **"Báo cáo NV"** (icon 📤)
- **Badge thông báo**: Hiển thị số báo cáo chờ duyệt (chỉ cho Manager/Admin)

### 👤 Dành cho NHÂN VIÊN

#### **Tạo báo cáo mới**
1. Click nút **"+ Tạo báo cáo mới"**
2. Điền thông tin:
   - **Tiêu đề**: VD: "Báo cáo tiến độ tuần 10"
   - **Gửi đến**: Chọn Manager/Admin cần gửi báo cáo
   - **Dự án**: (Tùy chọn) Chọn dự án liên quan
   - **Nội dung**: Mô tả chi tiết công việc, tiến độ, vấn đề
3. Click **"Gửi báo cáo"**

#### **Xem báo cáo đã gửi**
- Filter theo trạng thái:
  - **Tất cả**: Toàn bộ báo cáo
  - **Chờ duyệt** 🕐: Chưa được xem
  - **Đã xem** 👁️: Manager đã xem nhưng chưa feedback
  - **Đã duyệt** ✅: Đã được approve
  - **Cần chỉnh sửa** ⚠️: Cần chỉnh sửa theo yêu cầu

#### **Đọc phản hồi**
- Click vào báo cáo để xem chi tiết
- Phần "Phản hồi từ quản lý" hiển thị feedback từ Manager

### 👔 Dành cho MANAGER/ADMIN

#### **Xem báo cáo từ nhân viên**
- Sidebar hiển thị **badge số báo cáo pending**
- Vào page "Báo cáo NV" để xem tất cả báo cáo
- Filter theo trạng thái để quản lý dễ dàng

#### **Duyệt báo cáo**
1. Click vào báo cáo cần duyệt
2. Đọc nội dung chi tiết
3. Nhập phản hồi trong ô "Phản hồi báo cáo"
4. Chọn hành động:
   - **"✅ Duyệt báo cáo"**: Approve và gửi feedback tích cực
   - **"⚠️ Yêu cầu chỉnh sửa"**: Yêu cầu nhân viên sửa lại (bắt buộc nhập lý do)

### 📈 Trạng thái Báo cáo

| Trạng thái | Mô tả | Icon |
|-----------|-------|------|
| **Chờ duyệt** | Báo cáo mới, chưa được xem | 🕐 |
| **Đã xem** | Manager đã xem, chưa feedback | 👁️ |
| **Đã duyệt** | Manager approve | ✅ |
| **Cần chỉnh sửa** | Yêu cầu sửa lại | ⚠️ |

### 📦 Dữ liệu mẫu

Hệ thống có **3 báo cáo mẫu**:
1. **Báo cáo tiến độ Website Redesign** (Pending)
2. **Báo cáo Authentication Module** (Approved)
3. **QA Report Mobile App** (Reviewed)

---

## 🔄 LUỒNG HOẠT ĐỘNG TỔNG THỂ

### Scenario 1: Manager chia sẻ tài liệu với team

```
1. Manager upload "API Documentation.pdf" vào Project "Mobile App v2"
2. Nhân viên u4, u5, u6 (thành viên dự án) vào tab "Tài liệu"
3. Họ thấy tài liệu mới, click Download để tải về
4. Bắt đầu làm việc theo tài liệu
```

### Scenario 2: Nhân viên báo cáo tiến độ

```
1. Nhân viên u4 hoàn thành task trong tuần
2. Vào "Báo cáo NV" → Tạo báo cáo mới
3. Chọn gửi cho Manager u2, chọn Project "Website Redesign"
4. Viết báo cáo chi tiết về công việc đã làm, vấn đề gặp phải
5. Gửi báo cáo

6. Manager u2 thấy badge "1" ở sidebar
7. Vào "Báo cáo NV" → Xem báo cáo của u4
8. Đọc và nhập feedback: "Tốt lắm! Tiếp tục như vậy"
9. Click "Duyệt báo cáo"

10. Nhân viên u4 refresh page, thấy báo cáo chuyển sang "Đã duyệt"
11. Đọc được feedback từ Manager u2
```

### Scenario 3: Designer thêm mockup vào Notes

```
1. Designer u6 có link mockup từ Figma
2. Vào Project "Website Redesign" → Tab "Ghi chú"
3. Click "+ Thêm block" → Chọn "Hình ảnh"
4. Paste link Figma mockup export
5. Team khác vào tab Ghi chú, thấy được mockup ngay lập tức
```

---

## 🔐 BẢO MẬT & PHÂN QUYỀN

### Quyền Upload Tài liệu
- ✅ **Admin**: Upload vào mọi dự án
- ✅ **Manager**: Upload vào dự án mình quản lý
- ❌ **Employee**: Không thể upload

### Quyền Download Tài liệu
- ✅ **Tất cả thành viên** trong dự án có thể download

### Quyền Xóa Tài liệu
- ✅ **Admin**: Xóa mọi tài liệu
- ✅ **Manager**: Xóa tài liệu trong dự án mình quản lý
- ❌ **Employee**: Không thể xóa

### Quyền Gửi Báo cáo
- ✅ **Employee**: Gửi báo cáo cho Manager/Admin
- ✅ **Manager**: Gửi báo cáo cho Admin hoặc Manager khác
- ✅ **Admin**: Gửi báo cáo cho Admin/Manager khác

### Quyền Duyệt Báo cáo
- ✅ **Manager/Admin**: Duyệt báo cáo gửi cho mình
- ❌ **Employee**: Chỉ xem báo cáo của mình

---

## 💻 KỸ THUẬT (Developer Reference)

### Data Structure

#### Document Type
```typescript
interface Document {
  id: string;
  projectId: number;
  name: string;
  type: "pdf" | "doc" | "xls" | "ppt" | "zip" | "other";
  size: string;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
  description?: string;
}
```

#### Report Type
```typescript
interface Report {
  id: string;
  title: string;
  content: string;
  authorId: string;
  recipientId: string;
  projectId?: number;
  status: "pending" | "reviewed" | "approved" | "needs_revision";
  createdAt: string;
  reviewedAt?: string;
  feedback?: string;
}
```

### Context Methods

#### Documents
- `createDocument(doc)` - Tạo tài liệu mới
- `deleteDocument(docId)` - Xóa tài liệu
- `getDocumentsByProject(projectId)` - Lấy tài liệu theo dự án

#### Reports
- `createReport(report)` - Tạo báo cáo mới
- `updateReport(reportId, updates)` - Cập nhật báo cáo
- `deleteReport(reportId)` - Xóa báo cáo
- `getReportsByAuthor(userId)` - Lấy báo cáo theo tác giả
- `getReportsByRecipient(userId)` - Lấy báo cáo theo người nhận
- `getPendingReportsCount(userId)` - Đếm báo cáo pending

### Pages & Components

- `/src/app/pages/ProjectDetailPage.tsx` - Thêm Documents tab
- `/src/app/pages/EmployeeReportsPage.tsx` - Page báo cáo mới
- `/src/app/context/AppContext.tsx` - State management
- `/src/app/components/MainLayout.tsx` - Navigation với badge
- `/src/app/routes.tsx` - Routing

---

## 🎨 UX/UI Highlights

### 🎯 Documents Tab
- File icons theo loại (📄 📝 📊 🗜️)
- Gradient colors theo file type
- Hover effects smooth
- Upload modal đẹp với gradient header
- Empty state rõ ràng

### 📊 Reports Page
- Status badges màu sắc phân biệt
- Filter tabs dễ sử dụng
- Modal detail với gradient header
- Feedback section nổi bật
- Real-time badge count trong sidebar

### 🖼️ Notes Tab
- Notion-style block editor
- Drag & drop blocks (via Reorder)
- Inline editing mọi block
- Rich block types (11 types)
- Beautiful typography

---

## ✅ CHECKLIST HOÀN THÀNH

- [x] Thêm Document & Report types vào AppContext
- [x] CRUD operations cho Documents
- [x] CRUD operations cho Reports
- [x] Tab "Tài liệu" trong ProjectDetailPage
- [x] Upload modal với validation
- [x] Download functionality
- [x] Delete documents với confirm
- [x] Phân quyền upload/delete theo role
- [x] Image block trong Notes (đã có sẵn)
- [x] EmployeeReportsPage mới
- [x] Create report form
- [x] Report detail view
- [x] Manager approve/reject flow
- [x] Filter reports by status
- [x] Badge count trong sidebar
- [x] Navigation link cho Reports page
- [x] Sample data: 4 documents, 3 reports
- [x] Responsive design toàn bộ
- [x] Motion animations smooth
- [x] Vietnamese language 100%

---

## 🚀 NEXT STEPS (Nếu deploy Production)

### Backend Integration
1. **File Upload Service**
   - AWS S3 / Google Cloud Storage
   - Presigned URLs cho download
   - File validation (size, type)
   - Virus scanning

2. **Database**
   - PostgreSQL / MongoDB
   - Store documents & reports metadata
   - Indexing cho performance

3. **API Endpoints**
   ```
   POST   /api/projects/:id/documents
   GET    /api/projects/:id/documents
   DELETE /api/documents/:id
   GET    /api/documents/:id/download
   
   POST   /api/reports
   GET    /api/reports
   PUT    /api/reports/:id
   GET    /api/reports/:id
   ```

4. **Real-time Notifications**
   - WebSocket cho badge updates
   - Email notifications cho báo cáo mới
   - Push notifications

5. **Security**
   - JWT authentication
   - Role-based access control (RBAC)
   - File encryption
   - Audit logs

---

## 📞 HỖ TRỢ

Nếu có câu hỏi hoặc cần hỗ trợ, vui lòng liên hệ team phát triển!

**Email**: dev@workaday.vn  
**Slack**: #workaday-support

---

*Tài liệu được tạo ngày 8/3/2026*  
*Version: 1.0.0*  
*© 2026 Workaday ERP Platform*
