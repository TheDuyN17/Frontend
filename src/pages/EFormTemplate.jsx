import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAccount, findForms, duplicateForm, publishForm } from "../services/eformApi";
import logoUET from "../assets/logo-uet.png";
import {
  Home,
  Settings,
  FileText,
  Search,
  Filter,
  Eye,
  Pencil,
  Copy,
  CheckCircle,
  Clock,
  Users,
  Cog,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Download,
  Grid3X3,
  GitBranch,
  ClipboardList,
  ArrowLeftRight,
  LogOut,
  X,
} from "lucide-react";

const myFormsData = [
  { id: 1, name: "PTSC_Biên bản nghiệm thu thực hiện cải tiến - Cập nhật",      dateRange: ["06/01/2026", "31/12/2049"], tags: [], status: "Đang phát triển", createdDate: "07/01/2026" },
  { id: 2, name: "PTSC_Biên bản nghiệm thu thực hiện cải tiến - Xác nhận",      dateRange: ["01/01/2026", "31/12/2049"], tags: [], status: "Đang phát triển", createdDate: "07/01/2026" },
  { id: 3, name: "PTSC_Biên bản nghiệm thu thực hiện cải tiến - Đánh giá_Chấm điểm", dateRange: ["06/01/2026", "31/12/2049"], tags: [], status: "Đang phát triển", createdDate: "07/01/2026" },
  { id: 4, name: "PTSC_Biên bản nghiệm thu thực hiện cải tiến",                 dateRange: ["01/01/2026", "31/12/2049"], tags: [], status: "Đang phát triển", createdDate: "06/01/2026" },
  { id: 5, name: "PTSC_Thẻ cải tiến - Duyệt",                                  dateRange: ["06/01/2026", "31/12/2049"], tags: [], status: "Đang phát triển", createdDate: "06/01/2026" },
  { id: 6, name: "PTSC_Thẻ cải tiến - Đánh giá",                               dateRange: ["01/01/2026", "31/12/2049"], tags: [], status: "Bản nháp",        createdDate: "06/01/2026" },
  { id: 7, name: "PTSC_Thẻ cải tiến - Đánh giá",                               dateRange: ["01/01/2026", "31/12/2049"], tags: [], status: "Đang phát triển", createdDate: "06/01/2026" },
  { id: 8, name: "PTSC_Thẻ cải tiến - Cập nhật",                               dateRange: ["06/01/2026", "31/12/2049"], tags: [], status: "Đang phát triển", createdDate: "06/01/2026" },
];

const mapStatus = (s) => {
  if (s === "editing") return "Đang phát triển";
  if (s === 1) return "Bản nháp";
  if (s === 2) return "Hoạt động";
  if (s === 3) return "Ngừng phát hành";
  return s || "Bản nháp";
};

const formatDate = (d) => {
  if (!d) return "";
  const dt = new Date(d);
  if (isNaN(dt.getTime())) return String(d);
  return `${String(dt.getDate()).padStart(2, "0")}/${String(dt.getMonth() + 1).padStart(2, "0")}/${dt.getFullYear()}`;
};

const mapApiItem = (item) => ({
  id: item.formId,
  name: item.formName,
  dateRange: [formatDate(item.beginTime), formatDate(item.endTime)],
  tags: item.tag || [],
  status: mapStatus(item.statusForm),
  createdDate: formatDate(item.createdDate),
});

const statusConfig = {
  "Đang phát triển": { bg: "bg-orange-50", text: "text-orange-500", border: "border-orange-200" },
  "Bản nháp":        { bg: "bg-purple-50", text: "text-purple-500", border: "border-purple-200" },
  "Hoạt động":       { bg: "bg-green-50",  text: "text-green-600",  border: "border-green-200" },
};

const StatusBadge = ({ status }) => {
  const cfg = statusConfig[status] || { bg: "bg-gray-50", text: "text-gray-500", border: "border-gray-200" };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      {status}
    </span>
  );
};

const ActionIcons = ({ onView, onEdit, onCopy, onPublish, onRenew, onPerm, onConfig }) => (
  <div className="flex items-center justify-center gap-2">
    {[
      { Icon: Eye,         title: "Xem",        onClick: onView    },
      { Icon: Pencil,      title: "Sửa",        onClick: onEdit    },
      { Icon: Copy,        title: "Sao chép",   onClick: onCopy    },
      { Icon: CheckCircle, title: "Phát hành",  onClick: onPublish },
      { Icon: Clock,       title: "Gia hạn",    onClick: onRenew   },
      { Icon: Users,       title: "Phân quyền", onClick: onPerm    },
      { Icon: Cog,         title: "Cấu hình",   onClick: onConfig  },
    ].map(({ Icon, title, onClick }, i) => (
      <button
        key={i}
        title={title}
        onClick={onClick ?? undefined}
        className="text-gray-400 hover:text-gray-600 transition-colors"
      >
        <Icon size={15} />
      </button>
    ))}
  </div>
);

export default function EFormTemplate() {
  const navigate = useNavigate();
  const [menuExpanded, setMenuExpanded] = useState({ process: true });
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [showAppMenu, setShowAppMenu] = useState(false);
  const avatarRef = useRef(null);
  const appMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target)) {
        setAvatarOpen(false);
      }
      if (appMenuRef.current && !appMenuRef.current.contains(e.target)) {
        setShowAppMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    getAccount().then(setUserInfo).catch(() => {});
  }, []);

  useEffect(() => {
    if (activeSection === "shared-forms") return;
    setLoading(true);
    findForms({}, currentPage - 1, 8)
      .then(data => {
        setFormData((data.content || []).map(mapApiItem));
        setTotalItems(data.totalElements ?? 0);
        setTotalPages(data.totalPages ?? 1);
      })
      .catch(() => setFormData(myFormsData))
      .finally(() => setLoading(false));
  }, [currentPage, activeSection, refreshKey]);
  const [activeSection, setActiveSection] = useState("my-forms");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [loading,    setLoading]    = useState(false);
  const [userInfo,   setUserInfo]   = useState(null);
  const [totalItems, setTotalItems] = useState(207);
  const [totalPages, setTotalPages] = useState(26);
  const [refreshKey, setRefreshKey] = useState(0);

  const [formData,     setFormData]     = useState(myFormsData);
  const [viewModal,    setViewModal]    = useState({ open: false, item: null });
  const [copyModal,    setCopyModal]    = useState({ open: false, item: null });
  const [publishModal, setPublishModal] = useState({ open: false, item: null });
  const [renewModal,   setRenewModal]   = useState({ open: false, item: null, startDate: "", endDate: "" });
  const [permModal,    setPermModal]    = useState({ open: false, item: null });
  const [configModal,  setConfigModal]  = useState({ open: false, item: null });

  const isShared  = activeSection === "shared-forms";
  const tableData = isShared ? [] : formData;
  const itemsPerPage = tableData.length;

  const handleSectionChange = (section) => {
    setActiveSection(section);
    setCurrentPage(1);
    setSelectedRows([]);
    setSelectAll(false);
    setSearchQuery("");
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]);
    } else {
      setSelectedRows(tableData.map((t) => t.id));
    }
    setSelectAll(!selectAll);
  };

  const toggleRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const pages = isShared ? [] : Array.from(
    { length: Math.min(4, totalPages) },
    (_, i) => i + 1
  );

  return (
    <div
      className="min-h-screen bg-[#f2f5f8] flex flex-col"
      style={{ fontFamily: "'Inter', 'Segoe UI', 'Roboto', sans-serif" }}
    >
      {/* ========== TOP NAVBAR ========== */}
      <header
        className="h-14 flex items-center px-4 shadow-sm z-30 shrink-0"
        style={{ background: "radial-gradient(675.45% 140.67% at 98.93% 0%, #f3a23c 0%, #f2513c 100%)" }}
      >
        {/* Left: app switcher + logo */}
        <div className="flex items-center gap-4 w-[339px] shrink-0">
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
                <div className="flex flex-col justify-center px-3 py-4 bg-gray-50" style={{ width: "40%", borderLeft: "3px solid #f97316" }}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-orange-500">UET Flow</span>
                    <span className="text-gray-300 text-xs ml-1">—</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 leading-snug">Toàn trình vòng đời hợp đồng</p>
                </div>

                {/* Right column */}
                <div className="flex flex-col py-2" style={{ width: "60%" }}>
                  {/* eForm */}
                  <button
                    onClick={() => setShowAppMenu(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "linear-gradient(135deg, #f97316, #ef4444)" }}
                    >
                      <FileText size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">eForm</p>
                      <p className="text-xs text-gray-400">Tạo và cấu hình biểu mẫu</p>
                    </div>
                  </button>

                  {/* eFlow */}
                  <button
                    onClick={() => { setShowAppMenu(false); navigate("/eflow"); }}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "linear-gradient(135deg, #3b82f6, #2563eb)" }}
                    >
                      <GitBranch size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">eFlow</p>
                      <p className="text-xs text-gray-400">Tự động hóa quy trình</p>
                    </div>
                  </button>

                  {/* eRequest */}
                  <button
                    onClick={() => { setShowAppMenu(false); navigate("/erequest"); }}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
                    >
                      <ClipboardList size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">eRequest</p>
                      <p className="text-xs text-gray-400">Quản lý yêu cầu dịch vụ</p>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <FileText size={22} className="text-white" />
            <span className="text-white font-bold text-lg tracking-wide">eForm</span>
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
            {userInfo
              ? (`${(userInfo.firstName || "").charAt(0)}${(userInfo.lastName || "").charAt(0)}`).toUpperCase() || "U"
              : "TD"}
          </button>

          {avatarOpen && (
            <div className="absolute right-0 top-10 w-72 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">
              {/* Top gradient section */}
              <div
                className="px-4 py-4"
                style={{ background: "linear-gradient(135deg, #ede9fe 0%, #dbeafe 100%)" }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <img src={logoUET} alt="UET Flow" className="w-[60px] h-[60px] rounded-full object-cover shadow shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-gray-500 mb-1">A member of UET</p>
                    <span
                      className="inline-block text-[10px] font-medium px-2 py-0.5 rounded border"
                      style={{ color: "#ea632e", borderColor: "#ea632e" }}
                    >
                      Hồ sơ tổ chức
                    </span>
                  </div>
                </div>
                <p className="text-sm font-bold text-gray-800 leading-snug truncate">
                  {userInfo
                    ? (`${userInfo.firstName || ""} ${userInfo.lastName || ""}`).trim() || userInfo.orgName || "UET Flow"
                    : "UET Flow"}
                </p>
                <p className="text-xs text-gray-500 mt-0.5 truncate">{userInfo?.email || "theduynguyen27@gmail.com"}</p>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100" />

              {/* Menu items */}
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
        {/* ========== SIDEBAR ========== */}
        <aside className="flex shrink-0" style={{ width: 339 }}>
          {/* Left icon strip */}
          <div className="w-14 bg-white border-r border-gray-100 flex flex-col items-center pt-3 gap-1 shrink-0">
            <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded-lg transition-colors">
              <Home size={19} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-orange-500 bg-orange-50 rounded-lg">
              <Settings size={19} />
            </button>
          </div>

          {/* Right nav */}
          <div className="flex-1 bg-white border-r border-gray-200 overflow-y-auto">
            <nav className="p-3 space-y-1">

              {/* Biểu mẫu quy trình */}
              <div>
                <button
                  onClick={() => setMenuExpanded((p) => ({ ...p, process: !p.process }))}
                  className="flex items-center justify-between w-full px-3 py-2 text-sm font-semibold text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <FileText size={15} />
                    <span>Biểu mẫu quy trình</span>
                  </div>
                  {menuExpanded.process ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {menuExpanded.process && (
                  <div className="ml-5 mt-0.5 space-y-0.5">
                    {[
                      { key: "my-forms",     label: "Biểu mẫu của tôi" },
                      { key: "shared-forms", label: "Biểu mẫu được chia sẻ" },
                    ].map(({ key, label }) => (
                      <button
                        key={key}
                        onClick={() => handleSectionChange(key)}
                        className={`w-full text-left text-sm rounded-lg transition-colors relative ${
                          activeSection === key
                            ? "text-orange-500 font-medium"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {activeSection === key && (
                          <span className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full bg-orange-500" />
                        )}
                        <span className={`block py-2 ${activeSection === key ? "pl-4 pr-3" : "px-3"}`}>
                          {label}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </nav>
          </div>
        </aside>

        {/* ========== MAIN CONTENT ========== */}
        <main className="flex-1 overflow-auto p-6">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-5">
            <h1 className="text-xl font-bold" style={{ color: "#00204d" }}>
              {isShared ? "Biểu mẫu được chia sẻ" : "Quản lý biểu mẫu"}
            </h1>
            <div className="flex items-center gap-2">
              {!isShared && (
                <button
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white rounded"
                  style={{ background: "radial-gradient(675.45% 140.67% at 98.93% 0%, #f3a23c 0%, #f2513c 100%)" }}
                >
                  <Plus size={15} />
                  Thêm mới
                </button>
              )}
              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 text-gray-600 text-sm font-medium rounded hover:bg-gray-50 transition-colors">
                <Download size={15} />
                Xuất dữ liệu
              </button>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex items-center gap-3 mb-4">
            <div className="relative" style={{ width: 320 }}>
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={isShared ? "Nhập tên biểu mẫu, tags, người tạo" : "Nhập tên biểu mẫu, tags"}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-400 focus:border-orange-400 bg-white"
              />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors border border-gray-200 bg-white">
              <span>Bộ lọc</span>
              <Filter size={13} />
            </button>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200" style={{ backgroundColor: "#fdf1ec" }}>
                    <th className="w-10 px-3 py-3 text-center">
                      <input
                        type="checkbox"
                        checked={selectAll}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 accent-orange-500 cursor-pointer"
                      />
                    </th>
                    <th className="w-12 px-3 py-3 text-left text-xs font-semibold text-gray-600">STT</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Tên biểu mẫu</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600 whitespace-nowrap">Ngày hiệu lực</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Tags</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Trạng thái</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600 whitespace-nowrap">Ngày tạo</th>
                    {isShared && (
                      <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600 whitespace-nowrap">Người tạo</th>
                    )}
                    <th
                      className="px-3 py-3 text-center text-xs font-semibold text-gray-600 whitespace-nowrap sticky right-0"
                      style={{ backgroundColor: "#fdf1ec" }}
                    >
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading && (
                    <tr>
                      <td colSpan={isShared ? 8 : 7} className="py-8 text-center text-gray-400 text-sm">
                        Đang tải...
                      </td>
                    </tr>
                  )}
                  {!loading && tableData.length === 0 && (
                    <tr>
                      <td colSpan={isShared ? 8 : 7} className="py-12 text-center">
                        <div className="flex flex-col items-center gap-3">
                          {/* Illustration: person with magnifying glass searching document */}
                          <svg width="160" height="140" viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Document stack background */}
                            <rect x="20" y="30" width="72" height="88" rx="6" fill="#ede9fe" />
                            <rect x="26" y="24" width="72" height="88" rx="6" fill="#ddd6fe" />
                            <rect x="32" y="18" width="72" height="88" rx="6" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1.5"/>
                            {/* Document lines */}
                            <rect x="44" y="36" width="36" height="4" rx="2" fill="#c4b5fd"/>
                            <rect x="44" y="46" width="48" height="3" rx="1.5" fill="#ddd6fe"/>
                            <rect x="44" y="54" width="40" height="3" rx="1.5" fill="#ddd6fe"/>
                            <rect x="44" y="62" width="44" height="3" rx="1.5" fill="#ddd6fe"/>
                            {/* Person body */}
                            <ellipse cx="108" cy="115" rx="18" ry="8" fill="#fed7aa" opacity="0.5"/>
                            <rect x="96" y="85" width="24" height="32" rx="8" fill="#fb923c"/>
                            {/* Person head */}
                            <circle cx="108" cy="72" r="14" fill="#fdba74"/>
                            {/* Person hair */}
                            <path d="M94 68 Q98 58 108 56 Q118 58 122 68" fill="#92400e"/>
                            {/* Person eyes */}
                            <circle cx="104" cy="70" r="2" fill="#7c3aed"/>
                            <circle cx="112" cy="70" r="2" fill="#7c3aed"/>
                            {/* Magnifying glass handle */}
                            <line x1="88" y1="105" x2="76" y2="118" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round"/>
                            {/* Magnifying glass circle */}
                            <circle cx="96" cy="97" r="14" stroke="#7c3aed" strokeWidth="3" fill="white" fillOpacity="0.9"/>
                            <circle cx="96" cy="97" r="14" stroke="#a78bfa" strokeWidth="1.5" fill="none"/>
                            {/* Search lines inside magnifier */}
                            <rect x="89" y="94" width="14" height="2.5" rx="1.25" fill="#bfdbfe"/>
                            <rect x="89" y="99" width="10" height="2.5" rx="1.25" fill="#bfdbfe"/>
                            {/* Sparkles / stars */}
                            <circle cx="38" cy="20" r="3" fill="#fbbf24" opacity="0.7"/>
                            <circle cx="135" cy="40" r="2" fill="#a78bfa" opacity="0.7"/>
                            <circle cx="145" cy="70" r="3" fill="#93c5fd" opacity="0.7"/>
                            <circle cx="25" cy="95" r="2" fill="#fb923c" opacity="0.6"/>
                          </svg>
                          <p className="text-base font-bold text-gray-600">Không có kết quả tìm kiếm phù hợp</p>
                          <p className="text-sm text-gray-400">Hãy thử tìm kiếm từ khóa khác</p>
                        </div>
                      </td>
                    </tr>
                  )}
                  {tableData.map((item) => (
                    <tr
                      key={item.id}
                      className={`border-b border-gray-50 hover:bg-orange-50/20 transition-colors ${
                        selectedRows.includes(item.id) ? "bg-orange-50/40" : ""
                      }`}
                    >
                      <td className="px-3 py-3 text-center">
                        <input
                          type="checkbox"
                          checked={selectedRows.includes(item.id)}
                          onChange={() => toggleRow(item.id)}
                          className="w-4 h-4 accent-orange-500 cursor-pointer"
                        />
                      </td>
                      <td className="px-3 py-3 text-gray-500 text-center">{item.id}</td>
                      <td className="px-3 py-3 text-gray-800 font-medium max-w-xs">
                        <span>{item.name}</span>
                      </td>
                      <td className="px-3 py-3 text-gray-500 whitespace-nowrap">
                        {item.dateRange[0]} – {item.dateRange[1]}
                      </td>
                      <td className="px-3 py-3 text-gray-400">
                        <div className="flex gap-1">{item.tags}</div>
                      </td>
                      <td className="px-3 py-3">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-3 py-3 text-gray-500 whitespace-nowrap">{item.createdDate}</td>
                      {isShared && (
                        <td className="px-3 py-3 text-gray-500 whitespace-nowrap">{item.createdBy}</td>
                      )}
                      <td className="px-3 py-3 sticky right-0 bg-white">
                        <ActionIcons
                          onView={()    => setViewModal({ open: true, item })}
                          onEdit={()    => navigate(`/eform/form-builder/${item.id}`)}
                          onCopy={()    => setCopyModal({ open: true, item })}
                          onPublish={()  => setPublishModal({ open: true, item })}
                          onRenew={()   => setRenewModal({ open: true, item, startDate: item.dateRange[0], endDate: item.dateRange[1] })}
                          onPerm={()    => setPermModal({ open: true, item })}
                          onConfig={()  => setConfigModal({ open: true, item })}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-end px-4 py-3 border-t border-gray-100">
              <div className="flex items-center gap-1">
                <span className="text-sm text-gray-500 mr-2">
                  Hiển thị 1 - {itemsPerPage} trên tổng {totalItems}
                </span>
                <button
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft size={16} />
                </button>
                {pages.map((p) => (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p)}
                    disabled={currentPage === p}
                    className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-colors ${
                      currentPage === p
                        ? "text-orange-500 font-semibold cursor-default"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(pages[pages.length - 1] + 1)}
                  className="w-8 h-8 flex items-center justify-center rounded text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  ...
                </button>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-colors ${
                    currentPage === totalPages
                      ? "text-orange-500 font-semibold cursor-default"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {totalPages}
                </button>
                <button
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ========== MODAL: XEM TRƯỚC ========== */}
      {viewModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setViewModal({ open: false, item: null })}>
          <div className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            style={{ width: "90%", maxWidth: 900, maxHeight: "85vh" }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
              <h2 className="text-lg font-bold text-gray-800">{viewModal.item?.name}</h2>
              <button onClick={() => setViewModal({ open: false, item: null })} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 flex items-center justify-center text-gray-400 p-12" style={{ minHeight: 320 }}>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-4">
                  <Eye size={28} className="text-orange-400" />
                </div>
                <p className="text-sm text-gray-500">Xem trước biểu mẫu: <span className="font-semibold text-gray-700">{viewModal.item?.name}</span></p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========== MODAL: SAO CHÉP (NHÂN BẢN) ========== */}
      {copyModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setCopyModal({ open: false, item: null })}>
          <div className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ width: 450 }}
            onClick={e => e.stopPropagation()}>
            <div className="flex justify-end px-5 pt-4 pb-0">
              <button onClick={() => setCopyModal({ open: false, item: null })} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col items-center px-8 pb-6 pt-2">
              <div className="flex items-center justify-center rounded-full mb-5 shrink-0"
                style={{ width: 60, height: 60, background: "linear-gradient(135deg, #f97316 0%, #fb923c 100%)" }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="17" r="0.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 text-center">Nhân bản biểu mẫu?</h2>
              <p className="text-sm text-gray-500 text-center leading-relaxed">
                Bạn có chắc chắn muốn nhân bản biểu mẫu{" "}
                <span className="font-bold text-gray-700">"{copyModal.item?.name}"</span>
              </p>
            </div>
            <div className="flex border-t border-gray-100">
              <button onClick={() => setCopyModal({ open: false, item: null })}
                className="flex-1 py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors rounded-bl-2xl"
                style={{ background: "#f1f5f9" }}>
                Hủy
              </button>
              <button
                onClick={async () => {
                  const src = copyModal.item;
                  setCopyModal({ open: false, item: null });
                  try {
                    await duplicateForm(src?.id);
                    setRefreshKey(k => k + 1);
                  } catch {
                    setFormData(prev => [...prev, {
                      ...src,
                      id: Date.now(),
                      name: `${src.name} - Bản sao`,
                      status: "Bản nháp",
                      createdDate: new Date().toLocaleDateString("vi-VN"),
                    }]);
                  }
                }}
                className="flex-1 py-3.5 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 transition-colors rounded-br-2xl">
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== MODAL: PHÁT HÀNH ========== */}
      {publishModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setPublishModal({ open: false, item: null })}>
          <div className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ width: 450 }}
            onClick={e => e.stopPropagation()}>
            <div className="flex justify-end px-5 pt-4 pb-0">
              <button onClick={() => setPublishModal({ open: false, item: null })} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col items-center px-8 pb-6 pt-2">
              <div className="flex items-center justify-center rounded-full mb-5 shrink-0"
                style={{ width: 60, height: 60, background: "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)" }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
                  <polyline points="8 12 11 15 16 9" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 text-center">Phát hành biểu mẫu?</h2>
              <p className="text-sm text-gray-500 text-center leading-relaxed">
                Bạn có chắc chắn muốn phát hành biểu mẫu{" "}
                <span className="font-bold text-gray-700">"{publishModal.item?.name}"</span>
              </p>
            </div>
            <div className="flex border-t border-gray-100">
              <button onClick={() => setPublishModal({ open: false, item: null })}
                className="flex-1 py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors rounded-bl-2xl"
                style={{ background: "#f1f5f9" }}>
                Hủy
              </button>
              <button
                onClick={async () => {
                  const item = publishModal.item;
                  setPublishModal({ open: false, item: null });
                  try {
                    await publishForm(item?.id);
                    setRefreshKey(k => k + 1);
                  } catch {
                    setFormData(prev => prev.map(r => r.id === item?.id ? { ...r, status: "Hoạt động" } : r));
                  }
                }}
                className="flex-1 py-3.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors rounded-br-2xl">
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== MODAL: GIA HẠN ========== */}
      {renewModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setRenewModal({ open: false, item: null, startDate: "", endDate: "" })}>
          <div className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ width: 450 }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
              <h2 className="text-lg font-bold text-gray-800">Gia hạn hiệu lực</h2>
              <button onClick={() => setRenewModal({ open: false, item: null, startDate: "", endDate: "" })} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-4 px-6 py-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Ngày bắt đầu</label>
                <input type="date" value={renewModal.startDate}
                  onChange={e => setRenewModal(p => ({ ...p, startDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-orange-400 focus:border-orange-400" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Ngày kết thúc</label>
                <input type="date" value={renewModal.endDate}
                  onChange={e => setRenewModal(p => ({ ...p, endDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-orange-400 focus:border-orange-400" />
              </div>
            </div>
            <div className="flex border-t border-gray-100">
              <button onClick={() => setRenewModal({ open: false, item: null, startDate: "", endDate: "" })}
                className="flex-1 py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors rounded-bl-2xl"
                style={{ background: "#f1f5f9" }}>
                Hủy
              </button>
              <button
                onClick={() => {
                  const id = renewModal.item?.id;
                  setFormData(prev => prev.map(r => r.id === id ? { ...r, dateRange: [renewModal.startDate, renewModal.endDate] } : r));
                  setRenewModal({ open: false, item: null, startDate: "", endDate: "" });
                }}
                className="flex-1 py-3.5 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 transition-colors rounded-br-2xl">
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== MODAL: PHÂN QUYỀN ========== */}
      {permModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setPermModal({ open: false, item: null })}>
          <div className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ width: 480 }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
              <h2 className="text-lg font-bold text-gray-800">Phân quyền biểu mẫu</h2>
              <button onClick={() => setPermModal({ open: false, item: null })} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-4 px-6 py-5">
              <div className="flex gap-2">
                <select className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-orange-400 focus:border-orange-400">
                  <option value="">Chọn người dùng</option>
                </select>
                <button className="px-4 py-2 bg-orange-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-600 transition-colors">
                  Thêm
                </button>
              </div>
              <div className="border border-gray-200 rounded-lg" style={{ minHeight: 160 }}>
                <div className="flex items-center justify-center h-40 text-gray-400">
                  <div className="text-center">
                    <Users size={32} className="mx-auto mb-2 opacity-30" />
                    <p className="text-sm">Chưa có người dùng</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end px-6 pb-5">
              <button onClick={() => setPermModal({ open: false, item: null })}
                className="px-6 py-2.5 text-sm font-semibold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== MODAL: CẤU HÌNH ========== */}
      {configModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setConfigModal({ open: false, item: null })}>
          <div className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ width: 480 }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
              <h2 className="text-lg font-bold text-gray-800">Cấu hình biểu mẫu</h2>
              <button onClick={() => setConfigModal({ open: false, item: null })} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-0 px-6 py-5">
              {[
                { label: "Mã biểu mẫu",    value: `BM-${String(configModal.item?.id).padStart(4, "0")}` },
                { label: "Tên biểu mẫu",   value: configModal.item?.name },
                { label: "Ngày tạo",        value: configModal.item?.createdDate },
                { label: "Trạng thái",      value: configModal.item?.status },
                { label: "Ngày hiệu lực",   value: configModal.item ? `${configModal.item.dateRange[0]} – ${configModal.item.dateRange[1]}` : "" },
              ].map(({ label, value }, i) => (
                <div key={i} className={`flex items-start py-3 ${i < 4 ? "border-b border-gray-100" : ""}`}>
                  <span className="w-36 text-sm font-semibold text-gray-500 shrink-0">{label}</span>
                  <span className="text-sm text-gray-800 font-medium">{value}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-end px-6 pb-5">
              <button onClick={() => setConfigModal({ open: false, item: null })}
                className="px-6 py-2.5 text-sm font-semibold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating action bar */}
      {selectedRows.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <div className="flex items-center gap-4 px-5 py-3 bg-slate-700 rounded-xl shadow-2xl">
            <span className="text-white text-sm font-medium whitespace-nowrap">
              Đã chọn ({selectedRows.length}):
            </span>
            <button className="flex items-center gap-1.5 text-white text-sm hover:text-orange-300 transition-colors">
              <Download size={15} />
              Xuất dữ liệu
            </button>
            <button
              onClick={() => { setSelectedRows([]); setSelectAll(false); }}
              className="text-white hover:text-gray-300 transition-colors ml-1"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
