import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logoUET from "../assets/logo-uet.png";
import {
  Grid3X3,
  Search,
  Home,
  User,
  Users,
  Settings,
  RefreshCw,
  ArrowLeftRight,
  LogOut,
  FileText,
  GitBranch,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Calendar,
  ArrowRight,
  LayoutGrid,
  List,
  Plus,
  Download,
  Filter,
  Table2,
  MessageSquare,
  Paperclip,
} from "lucide-react";

const CARDS = [
  { id: 1,  name: "Tạm ứng",                          desc: "Quy trình phê duyệt tạm ứng kinh phí",           color: "#f97316" },
  { id: 2,  name: "Quy trình sáng kiến cải tiến",      desc: "Đề xuất và phê duyệt sáng kiến cải tiến",        color: "#16a34a" },
  { id: 3,  name: "Biên bản nghiệm thu",               desc: "Nghiệm thu kết quả thực hiện công việc",          color: "#d97706" },
  { id: 4,  name: "Phiếu đánh giá nhà cung cấp",       desc: "Đánh giá năng lực và chất lượng nhà cung cấp",   color: "#f97316" },
  { id: 5,  name: "Báo cáo kết quả kiểm định",         desc: "Kiểm định thiết bị và báo cáo kết quả",          color: "#16a34a" },
  { id: 6,  name: "Phiếu yêu cầu mua hàng",           desc: "Yêu cầu mua sắm vật tư, thiết bị",               color: "#d97706" },
  { id: 7,  name: "Biên bản bàn giao tài sản",         desc: "Bàn giao và tiếp nhận tài sản cố định",          color: "#0891b2" },
  { id: 8,  name: "Đơn xin nghỉ phép",                desc: "Đề nghị nghỉ phép và phê duyệt",                  color: "#16a34a" },
  { id: 9,  name: "Thẻ cải tiến",                     desc: "Ghi nhận và theo dõi thẻ cải tiến quy trình",     color: "#d97706" },
  { id: 10, name: "Quy trình phê duyệt ngân sách",     desc: "Lập và phê duyệt kế hoạch ngân sách",            color: "#f97316" },
  { id: 11, name: "Quy trình lập báo cáo PTSC",        desc: "Báo cáo định kỳ theo tiêu chuẩn PTSC",           color: "#16a34a" },
];

function KanbanCard({ name, received, creator, step, stepColor, color, fileCount = 0, commentCount = 0, attachCount = 0, transactionId = 1 }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/erequest/transaction/${transactionId}`)}
      className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      style={{ borderLeft: `3px solid ${color}` }}
    >
      {/* Name */}
      <p className="text-sm font-bold text-gray-800 leading-snug mb-2">{name}</p>

      {/* Date received */}
      <div className="flex items-center gap-1 text-xs text-gray-400 mb-1">
        <Calendar size={11} className="shrink-0" />
        <span>Ngày tiếp nhận: {received}</span>
      </div>

      {/* Creator */}
      <div className="flex items-center gap-1 text-xs text-gray-400 mb-2.5 truncate">
        <User size={11} className="shrink-0" />
        <span className="truncate">{creator}</span>
      </div>

      {/* Step badge */}
      <span
        className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-3"
        style={{ backgroundColor: `${stepColor}18`, color: stepColor }}
      >
        {step}
      </span>

      {/* Icon counters + workflow icon */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-xs font-medium" style={{ color: "#d97706" }}>
            <FileText size={12} style={{ color: "#d97706" }} />
            {fileCount}
          </span>
          <span className="flex items-center gap-1 text-xs font-medium" style={{ color: "#7c3aed" }}>
            <MessageSquare size={12} style={{ color: "#7c3aed" }} />
            {commentCount}
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-gray-400">
            <Paperclip size={12} />
            {attachCount}
          </span>
        </div>
        <div className="flex items-center justify-center">
          <GitBranch size={13} className="text-gray-300" />
        </div>
      </div>
    </div>
  );
}

function KanbanColumn({ label, count, color, cards }) {
  return (
    <div
      className="flex flex-col bg-white rounded-xl shadow-sm shrink-0 overflow-hidden"
      style={{
        width: 280,
        borderLeft: `3px solid ${color}`,
        border: `1px solid #e5e7eb`,
        borderLeft: `3px solid ${color}`,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 shrink-0 bg-white">
        <span className="text-sm font-bold text-gray-700">{label}</span>
        <span
          className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
          style={{ backgroundColor: color }}
        >
          {count}
        </span>
      </div>
      {/* Cards — fixed max height with scroll */}
      <div className="overflow-y-auto p-3 space-y-2 bg-gray-50" style={{ maxHeight: "70vh" }}>
        {cards.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-gray-300">
            <Table2 size={28} className="mb-2 opacity-40" />
            <p className="text-xs">Không có dữ liệu</p>
          </div>
        ) : (
          cards.map((card, i) => <KanbanCard key={i} {...card} color={color} />)
        )}
      </div>
    </div>
  );
}

export default function ERequest() {
  const navigate = useNavigate();
  const [avatarOpen,   setAvatarOpen]   = useState(false);
  const [showAppMenu,  setShowAppMenu]  = useState(false);
  const [searchQuery,  setSearchQuery]  = useState("");
  const [viewMode,     setViewMode]     = useState("grid");
  const [activeIcon,   setActiveIcon]   = useState("home");
  const [formCollapsed, setFormCollapsed] = useState(false);
  const [searchForm, setSearchForm] = useState({
    creator: "", name: "", ticketId: "", processId: "", fromDate: "", toDate: "",
  });

  const avatarRef  = useRef(null);
  const appMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (avatarRef.current  && !avatarRef.current.contains(e.target))  setAvatarOpen(false);
      if (appMenuRef.current && !appMenuRef.current.contains(e.target)) setShowAppMenu(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = CARDS.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sidebarIcons = [
    { key: "home",     Icon: Home,      title: "Trang chủ" },
    { key: "user",     Icon: User,      title: "Cá nhân" },
    { key: "users",    Icon: Users,     title: "Nhóm" },
    { key: "settings", Icon: Settings,  title: "Cài đặt" },
    { key: "sync",     Icon: RefreshCw, title: "Đồng bộ" },
  ];

  return (
    <div
      className="min-h-screen bg-[#f2f5f8] flex flex-col"
      style={{ fontFamily: "'Inter','Segoe UI','Roboto',sans-serif" }}
    >
      {/* ========== HEADER ========== */}
      <header
        className="h-14 flex items-center px-4 shadow-sm z-30 shrink-0"
        style={{ background: "linear-gradient(135deg, #6d28d9 0%, #7c3aed 60%, #4f46e5 100%)" }}
      >
        {/* Left: app switcher + logo */}
        <div className="flex items-center gap-4 shrink-0" style={{ width: 220 }}>
          <div className="relative shrink-0" ref={appMenuRef}>
            <button
              onClick={() => setShowAppMenu((o) => !o)}
              className="text-white hover:bg-white/20 p-1.5 rounded transition-colors"
            >
              <Grid3X3 size={20} />
            </button>

            {showAppMenu && (
              <div
                className="absolute left-0 top-10 bg-white rounded-xl border border-gray-100 z-50 overflow-hidden flex"
                style={{ width: 350, boxShadow: "0 8px 32px rgba(0,0,0,0.18)" }}
              >
                {/* Left column */}
                <div className="flex flex-col justify-center px-3 py-4 bg-gray-50" style={{ width: "40%", borderLeft: "3px solid #7c3aed" }}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-purple-600">UET Flow</span>
                    <span className="text-gray-300 text-xs ml-1">—</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 leading-snug">Toàn trình vòng đời hợp đồng</p>
                </div>
                {/* Right column */}
                <div className="flex flex-col py-2" style={{ width: "60%" }}>
                  <button
                    onClick={() => { setShowAppMenu(false); navigate("/eform"); }}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "linear-gradient(135deg, #f97316, #ef4444)" }}>
                      <FileText size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">eForm</p>
                      <p className="text-xs text-gray-400">Tạo và cấu hình biểu mẫu</p>
                    </div>
                  </button>
                  <button
                    onClick={() => { setShowAppMenu(false); navigate("/eflow"); }}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "linear-gradient(135deg, #3b82f6, #2563eb)" }}>
                      <GitBranch size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">eFlow</p>
                      <p className="text-xs text-gray-400">Tự động hóa quy trình</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setShowAppMenu(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
                      <Users size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">eRequest</p>
                      <p className="text-xs text-gray-400">Gửi yêu cầu và phê duyệt</p>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Users size={20} className="text-white" />
            <span className="text-white font-bold text-lg tracking-wide">eRequest</span>
          </div>
        </div>

        {/* Center: global search */}
        <div className="flex-1 flex justify-center px-6">
          <div className="relative w-full max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm chức năng"
              className="w-full pl-9 pr-4 py-1.5 rounded-md bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
        </div>

        {/* Right: avatar */}
        <div className="flex items-center relative" ref={avatarRef}>
          <button
            onClick={() => setAvatarOpen((o) => !o)}
            className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center text-xs font-bold ring-2 ring-white hover:opacity-90 transition-opacity"
          >
            TD
          </button>
          {avatarOpen && (
            <div className="absolute right-0 top-10 w-72 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">
              <div className="px-4 py-4" style={{ background: "linear-gradient(135deg, #ede9fe 0%, #dbeafe 100%)" }}>
                <div className="flex items-center gap-3 mb-2">
                  <img src={logoUET} alt="UET" className="w-[60px] h-[60px] rounded-full object-cover shadow shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-gray-500 mb-1">A member of UET</p>
                    <span className="inline-block text-[10px] font-medium px-2 py-0.5 rounded border" style={{ color: "#7c3aed", borderColor: "#7c3aed" }}>
                      Hồ sơ tổ chức
                    </span>
                  </div>
                </div>
                <p className="text-sm font-bold text-gray-800 leading-snug truncate">UET Flow</p>
                <p className="text-xs text-gray-500 mt-0.5 truncate">theduynguyen27@gmail.com</p>
              </div>
              <div className="border-t border-gray-100" />
              <div className="py-1">
                <button className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  <span>Chuyển đổi tài khoản</span>
                  <ArrowLeftRight size={15} className="text-gray-400" />
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <span>Đăng xuất</span>
                  <LogOut size={15} className="text-gray-400" />
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* ========== SIDEBAR (icon only) ========== */}
        <aside className="w-14 bg-white border-r border-gray-100 flex flex-col items-center pt-3 gap-1 shrink-0">
          {sidebarIcons.map(({ key, Icon, title }) => (
            <button
              key={key}
              title={title}
              onClick={() => setActiveIcon(key)}
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                activeIcon === key
                  ? key === "sync" ? "bg-purple-600 text-white" : "bg-blue-500 text-white"
                  : "text-gray-400 hover:bg-gray-100"
              }`}
            >
              <Icon size={19} />
            </button>
          ))}
        </aside>

        {/* ========== MAIN CONTENT ========== */}
        {activeIcon === "sync" ? (
          <div className="flex flex-1 overflow-hidden">
            {/* Sub-sidebar */}
            <div className="bg-white border-r border-gray-200 overflow-y-auto shrink-0" style={{ width: 250 }}>
              <div className="px-4 pt-5 pb-3">
                <p className="text-sm font-bold text-gray-800 leading-snug">Quản lý giao dịch nâng cao</p>
              </div>
              <nav className="px-2 pb-4">
                <button className="w-full text-left text-sm px-3 py-2 rounded-lg font-medium text-purple-700 bg-purple-50 transition-colors">
                  Chạy lại giao dịch
                </button>
              </nav>
            </div>

            {/* Right content */}
            <div className="flex-1 overflow-auto p-6">
              <h1 className="text-xl font-bold text-gray-800 mb-5">Chạy lại giao dịch</h1>

              {/* Search form */}
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                {/* Form header */}
                <button
                  onClick={() => setFormCollapsed((c) => !c)}
                  className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm font-bold text-gray-800">Tìm kiếm giao dịch</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">Chưa tìm kiếm</span>
                    {formCollapsed ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronUp size={16} className="text-gray-400" />}
                  </div>
                </button>

                {!formCollapsed && (
                  <div className="px-5 pb-5 pt-1 border-t border-gray-100 space-y-3">
                    {/* Người tạo giao dịch */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Người tạo giao dịch</label>
                      <input
                        type="text"
                        placeholder="Nhập email người tạo giao dịch"
                        value={searchForm.creator}
                        onChange={(e) => setSearchForm((f) => ({ ...f, creator: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400 focus:border-purple-400"
                      />
                    </div>

                    {/* Tên giao dịch */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Tên giao dịch</label>
                      <input
                        type="text"
                        placeholder="Nhập tên giao dịch"
                        value={searchForm.name}
                        onChange={(e) => setSearchForm((f) => ({ ...f, name: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400 focus:border-purple-400"
                      />
                    </div>

                    {/* ID ticket */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">ID ticket</label>
                      <input
                        type="text"
                        placeholder="Nhập ID ticket"
                        value={searchForm.ticketId}
                        onChange={(e) => setSearchForm((f) => ({ ...f, ticketId: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400 focus:border-purple-400"
                      />
                    </div>

                    {/* ID quy trình */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">ID quy trình</label>
                      <input
                        type="text"
                        placeholder="Nhập ID quy trình"
                        value={searchForm.processId}
                        onChange={(e) => setSearchForm((f) => ({ ...f, processId: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400 focus:border-purple-400"
                      />
                    </div>

                    {/* Từ ngày */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Từ ngày</label>
                      <div className="relative">
                        <input
                          type="date"
                          placeholder="DD/MM/YYYY"
                          value={searchForm.fromDate}
                          onChange={(e) => setSearchForm((f) => ({ ...f, fromDate: e.target.value }))}
                          className="w-full px-3 py-2 pr-9 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400 focus:border-purple-400"
                        />
                        <Calendar size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    {/* Đến ngày */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Đến ngày</label>
                      <div className="relative">
                        <input
                          type="date"
                          placeholder="DD/MM/YYYY"
                          value={searchForm.toDate}
                          onChange={(e) => setSearchForm((f) => ({ ...f, toDate: e.target.value }))}
                          className="w-full px-3 py-2 pr-9 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400 focus:border-purple-400"
                        />
                        <Calendar size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    {/* Submit */}
                    <div className="flex justify-end pt-1">
                      <button
                        className="flex items-center gap-1.5 px-5 py-2 text-sm font-medium text-white rounded-lg transition-colors hover:opacity-90"
                        style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
                      >
                        Tìm kiếm
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : activeIcon === "user" ? (
          <div className="flex flex-1 overflow-hidden">
            {/* Sub-sidebar */}
            <div className="bg-white border-r border-gray-200 overflow-y-auto shrink-0" style={{ width: 250 }}>
              <div className="px-4 pt-5 pb-3">
                <p className="text-sm font-bold text-gray-800 leading-snug">Quản lý giao dịch cần xử lý</p>
              </div>
              <nav className="px-2 pb-4">
                <button className="w-full text-left text-sm px-3 py-2 rounded-lg font-medium text-purple-700 bg-purple-50 transition-colors">
                  Giao dịch cần xử lý
                </button>
              </nav>
            </div>

            {/* Right content */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Page header */}
              <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
                <h1 className="text-xl font-bold text-gray-800">Danh sách giao dịch cần xử lý</h1>
                <div className="flex items-center gap-2">
                  <button
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white rounded-lg transition-colors hover:opacity-90"
                    style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
                  >
                    <Plus size={15} />
                    Thêm mới
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                    <Download size={15} />
                    Xuất dữ liệu
                  </button>
                </div>
              </div>

              {/* Search + filter bar */}
              <div className="bg-white border-b border-gray-100 px-6 py-3 flex items-center gap-3 shrink-0">
                <div className="relative" style={{ width: 300 }}>
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm giao dịch"
                    className="w-full pl-8 pr-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-purple-400 focus:border-purple-400"
                  />
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
                  <Filter size={13} />
                  Bộ lọc
                </button>
                <div className="flex items-center gap-1.5 ml-auto text-sm text-gray-500">
                  <span>Dạng xem:</span>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-purple-400 text-purple-600 bg-purple-50 text-sm font-medium">
                    <Table2 size={14} />
                    Bảng
                    <ChevronDown size={13} />
                  </button>
                </div>
              </div>

              {/* Kanban board */}
              <div className="flex-1 overflow-x-auto overflow-y-hidden bg-[#f2f5f8]">
                <div className="flex gap-4 p-5 h-full" style={{ minWidth: "max-content" }}>

                  {/* COT 1: Giao dịch trễ hạn */}
                  <KanbanColumn
                    label="Giao dịch trễ hạn"
                    count={66}
                    color="#ef4444"
                    cards={[
                      { name: "Tạm ứng công tác tháng 1/2026", received: "01/01/2026 08:30", creator: "nguyenvana@ptsc.com.vn", step: "Chờ duyệt cấp 1", stepColor: "#ef4444", fileCount: 2, commentCount: 1, attachCount: 3 },
                      { name: "Phiếu yêu cầu mua hàng Q4/2025", received: "15/12/2025 14:22", creator: "tranthib@ptsc.com.vn", step: "Đang xét duyệt", stepColor: "#f97316", fileCount: 1, commentCount: 0, attachCount: 1 },
                      { name: "Biên bản nghiệm thu dự án X", received: "20/12/2025 09:05", creator: "levanchinptsc.com.vn", step: "Chờ ký số", stepColor: "#ef4444", fileCount: 3, commentCount: 2, attachCount: 0 },
                      { name: "Đơn xin nghỉ phép dài ngày", received: "22/12/2025 16:45", creator: "phamthid@ptsc.com.vn", step: "Chờ duyệt cấp 2", stepColor: "#ef4444", fileCount: 1, commentCount: 0, attachCount: 0 },
                      { name: "Báo cáo chi phí vận hành T12", received: "28/12/2025 11:00", creator: "hoangvane@ptsc.com.vn", step: "Cần bổ sung hồ sơ", stepColor: "#f97316", fileCount: 0, commentCount: 3, attachCount: 2 },
                      { name: "Quy trình kiểm soát chất lượng", received: "30/12/2025 08:15", creator: "vuthif@ptsc.com.vn", step: "Chờ duyệt cấp 1", stepColor: "#ef4444", fileCount: 2, commentCount: 1, attachCount: 1 },
                    ]}
                  />

                  {/* COT 2: Giao dịch đang thực hiện */}
                  <KanbanColumn
                    label="Giao dịch đang thực hiện"
                    count={35}
                    color="#f97316"
                    cards={[
                      { name: "Quy trình sáng kiến cải tiến 2026", received: "03/01/2026 08:00", creator: "phamthid@ptsc.com.vn", step: "Bước 2 / 5", stepColor: "#f97316", fileCount: 1, commentCount: 2, attachCount: 1 },
                      { name: "Thẻ cải tiến - Đánh giá hiệu quả", received: "05/01/2026 10:30", creator: "hoangvane@ptsc.com.vn", step: "Đang xử lý", stepColor: "#f97316", fileCount: 0, commentCount: 1, attachCount: 0 },
                      { name: "Đơn xin nghỉ phép tháng 1", received: "06/01/2026 09:15", creator: "vuthif@ptsc.com.vn", step: "Chờ HR xác nhận", stepColor: "#3b82f6", fileCount: 1, commentCount: 0, attachCount: 0 },
                      { name: "Phiếu đề xuất trang thiết bị mới", received: "07/01/2026 13:45", creator: "nguyenvana@ptsc.com.vn", step: "Bước 1 / 3", stepColor: "#f97316", fileCount: 2, commentCount: 0, attachCount: 4 },
                      { name: "Báo cáo định kỳ tháng 12/2025", received: "08/01/2026 08:50", creator: "tranthib@ptsc.com.vn", step: "Đang xử lý", stepColor: "#f97316", fileCount: 3, commentCount: 1, attachCount: 2 },
                      { name: "Biên bản họp hội đồng kỹ thuật", received: "09/01/2026 15:00", creator: "levanchin@ptsc.com.vn", step: "Bước 3 / 4", stepColor: "#f97316", fileCount: 1, commentCount: 4, attachCount: 1 },
                      { name: "Kế hoạch mua sắm vật tư Q1", received: "10/01/2026 09:20", creator: "dinhthij@ptsc.com.vn", step: "Bước 2 / 4", stepColor: "#f97316", fileCount: 0, commentCount: 2, attachCount: 3 },
                    ]}
                  />

                  {/* COT 3: Giao dịch hoàn thành */}
                  <KanbanColumn
                    label="Giao dịch hoàn thành"
                    count={585}
                    color="#16a34a"
                    cards={[
                      { name: "Báo cáo kiểm định thiết bị T12", received: "28/12/2025 10:00", creator: "tranvang@ptsc.com.vn", step: "Hoàn thành", stepColor: "#16a34a", fileCount: 2, commentCount: 0, attachCount: 1 },
                      { name: "Phiếu đánh giá nhà cung cấp A", received: "25/12/2025 14:30", creator: "nguyenthi@ptsc.com.vn", step: "Hoàn thành", stepColor: "#16a34a", fileCount: 1, commentCount: 1, attachCount: 0 },
                      { name: "Biên bản bàn giao tài sản cố định", received: "20/12/2025 09:00", creator: "lequoci@ptsc.com.vn", step: "Đã ký số", stepColor: "#16a34a", fileCount: 3, commentCount: 2, attachCount: 2 },
                      { name: "Quy trình phê duyệt ngân sách 2026", received: "15/12/2025 11:20", creator: "buitrongt@ptsc.com.vn", step: "Hoàn thành", stepColor: "#16a34a", fileCount: 2, commentCount: 0, attachCount: 1 },
                      { name: "Đơn xin nghỉ phép - Trần Văn B", received: "10/12/2025 08:45", creator: "tranthib@ptsc.com.vn", step: "Đã duyệt", stepColor: "#16a34a", fileCount: 1, commentCount: 0, attachCount: 0 },
                      { name: "Báo cáo PTSC tháng 11/2025", received: "05/12/2025 16:00", creator: "ngomink@ptsc.com.vn", step: "Hoàn thành", stepColor: "#16a34a", fileCount: 4, commentCount: 1, attachCount: 3 },
                    ]}
                  />

                  {/* COT 4: Giao dịch đã ủy quyền */}
                  <KanbanColumn
                    label="Giao dịch đã ủy quyền"
                    count={4}
                    color="#d97706"
                    cards={[
                      { name: "Phê duyệt hợp đồng dịch vụ vệ sinh", received: "02/01/2026 09:00", creator: "caothil@ptsc.com.vn", step: "Đã ủy quyền", stepColor: "#d97706", fileCount: 1, commentCount: 0, attachCount: 1 },
                      { name: "Ký kết biên bản thẩm định kỹ thuật", received: "04/01/2026 14:00", creator: "phamthid@ptsc.com.vn", step: "Đã ủy quyền", stepColor: "#d97706", fileCount: 2, commentCount: 1, attachCount: 0 },
                      { name: "Phê duyệt kế hoạch đào tạo Q1", received: "06/01/2026 10:30", creator: "hoangvane@ptsc.com.vn", step: "Đã ủy quyền", stepColor: "#d97706", fileCount: 1, commentCount: 0, attachCount: 2 },
                      { name: "Xét duyệt đề xuất chi phí đột xuất", received: "08/01/2026 11:15", creator: "vuthif@ptsc.com.vn", step: "Đã ủy quyền", stepColor: "#d97706", fileCount: 0, commentCount: 2, attachCount: 1 },
                    ]}
                  />

                  {/* COT 5: Giao dịch hủy */}
                  <KanbanColumn
                    label="Giao dịch hủy"
                    count={5}
                    color="#7c3aed"
                    cards={[
                      { name: "Tạm ứng công tác T11/2025", received: "10/11/2025 09:30", creator: "dinhthij@ptsc.com.vn", step: "Đã hủy", stepColor: "#7c3aed", fileCount: 1, commentCount: 0, attachCount: 0 },
                      { name: "Phiếu mua hàng khẩn cấp tháng 11", received: "05/11/2025 15:20", creator: "buitrongt@ptsc.com.vn", step: "Đã hủy", stepColor: "#7c3aed", fileCount: 0, commentCount: 1, attachCount: 0 },
                      { name: "Đề nghị tăng ca tháng 10/2025", received: "28/10/2025 10:00", creator: "nguyenvana@ptsc.com.vn", step: "Đã hủy", stepColor: "#7c3aed", fileCount: 1, commentCount: 2, attachCount: 0 },
                      { name: "Báo cáo chi phí phát sinh Q3", received: "15/10/2025 14:45", creator: "tranthib@ptsc.com.vn", step: "Đã hủy", stepColor: "#7c3aed", fileCount: 2, commentCount: 0, attachCount: 1 },
                      { name: "Kế hoạch sửa chữa thiết bị tháng 9", received: "01/10/2025 08:00", creator: "levanchin@ptsc.com.vn", step: "Đã hủy", stepColor: "#7c3aed", fileCount: 0, commentCount: 0, attachCount: 2 },
                    ]}
                  />

                  {/* COT 6: Giao dịch từ chối */}
                  <KanbanColumn
                    label="Giao dịch từ chối"
                    count={13}
                    color="#ec4899"
                    cards={[
                      { name: "Yêu cầu mua thiết bị văn phòng", received: "18/12/2025 09:00", creator: "ngomink@ptsc.com.vn", step: "Bị từ chối", stepColor: "#ec4899", fileCount: 1, commentCount: 3, attachCount: 0 },
                      { name: "Đề xuất cải tiến quy trình cấp kho", received: "12/12/2025 13:30", creator: "caothil@ptsc.com.vn", step: "Bị từ chối", stepColor: "#ec4899", fileCount: 2, commentCount: 1, attachCount: 1 },
                      { name: "Phiếu tạm ứng sự kiện Q4/2025", received: "08/12/2025 11:00", creator: "phamthid@ptsc.com.vn", step: "Bị từ chối", stepColor: "#ec4899", fileCount: 0, commentCount: 2, attachCount: 0 },
                      { name: "Đơn xin điều chuyển công tác", received: "05/12/2025 09:45", creator: "hoangvane@ptsc.com.vn", step: "Bị từ chối", stepColor: "#ec4899", fileCount: 1, commentCount: 0, attachCount: 1 },
                      { name: "Yêu cầu nghỉ không lương tháng 12", received: "01/12/2025 08:30", creator: "vuthif@ptsc.com.vn", step: "Bị từ chối", stepColor: "#ec4899", fileCount: 1, commentCount: 1, attachCount: 0 },
                      { name: "Đề nghị ứng trước lương tháng 1", received: "28/11/2025 16:00", creator: "dinhthij@ptsc.com.vn", step: "Bị từ chối", stepColor: "#ec4899", fileCount: 0, commentCount: 0, attachCount: 0 },
                    ]}
                  />

                </div>
              </div>
            </div>
          </div>
        ) : (
        <main className="flex-1 overflow-auto p-8">
          {/* Welcome text */}
          <div className="text-center mb-6">
            <p className="text-xl font-bold text-gray-800">
              Xin chào! Bạn vui lòng chọn dịch vụ cần thực hiện bên dưới
            </p>
          </div>

          {/* Search + view toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="relative" style={{ width: 480 }}>
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm dịch vụ hoặc quy trình"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 bg-white shadow-sm"
              />
            </div>

            {/* View mode toggle */}
            <div className="flex items-center gap-1 ml-auto">
              <span className="text-sm text-gray-500 mr-1">Dạng xem:</span>
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                  viewMode === "grid"
                    ? "border-purple-400 text-purple-600 bg-purple-50"
                    : "border-gray-200 text-gray-500 hover:border-gray-300"
                }`}
              >
                <LayoutGrid size={14} />
                Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                  viewMode === "list"
                    ? "border-purple-400 text-purple-600 bg-purple-50"
                    : "border-gray-200 text-gray-500 hover:border-gray-300"
                }`}
              >
                <List size={14} />
                List
              </button>
            </div>
          </div>

          {/* Cards grid */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-4 gap-5">
              {filtered.map((card) => (
                <button
                  key={card.id}
                  className="relative flex flex-col justify-between p-5 rounded-2xl text-left hover:scale-[1.02] transition-transform shadow-md hover:shadow-xl"
                  style={{ background: `linear-gradient(135deg, ${card.color}ee, ${card.color}bb)`, minHeight: 140 }}
                >
                  {/* Circle icon top right */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                    <Grid3X3 size={16} className="text-white" />
                  </div>

                  <div className="pr-10">
                    <p className="text-white font-bold text-base leading-snug mb-2">{card.name}</p>
                    <p className="text-white/80 text-xs leading-relaxed">{card.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {filtered.map((card) => (
                <button
                  key={card.id}
                  className="flex items-center gap-4 px-5 py-3.5 bg-white rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50/30 transition-colors text-left shadow-sm"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: card.color }}
                  >
                    <Grid3X3 size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">{card.name}</p>
                    <p className="text-xs text-gray-500">{card.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <Search size={48} className="mb-3 opacity-20" />
              <p className="text-base font-bold text-gray-500">Không tìm thấy dịch vụ phù hợp</p>
              <p className="text-sm mt-1">Hãy thử từ khóa khác</p>
            </div>
          )}
        </main>
        )}
      </div>
    </div>
  );
}
