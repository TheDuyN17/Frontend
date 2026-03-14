import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logoUET from "../assets/logo-uet.png";
import {
  Home,
  Settings,
  GitBranch,
  FileText,
  Search,
  Filter,
  Share2,
  Copy,
  Pencil,
  Trash2,
  Ban,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Grid3X3,
  ArrowLeftRight,
  LogOut,
  Layers,
  FolderOpen,
  ClipboardList,
  X,
} from "lucide-react";

const INITIAL_WORKFLOW_DATA = [
  { id: 1, name: "Quy trình sáng kiến-c...", group: "", type: "Quy trình số hóa", createdDate: "07/01/2026", status: "Áp dụng",        appliedDate: "09/01/2026", avatar: "TS", avatarColor: "#6d28d9", userName: "Tổng cô...", userEmail: "kyta_pts" },
  { id: 2, name: "Tạm ứng",                 group: "", type: "Quy trình số hóa", createdDate: "24/12/2025", status: "Ngừng áp dụng", appliedDate: "",           avatar: "TS", avatarColor: "#6d28d9", userName: "",           userEmail: "" },
  { id: 3, name: "Tạm ứng",                 group: "", type: "Quy trình số hóa", createdDate: "24/12/2025", status: "Ngừng áp dụng", appliedDate: "",           avatar: "TS", avatarColor: "#6d28d9", userName: "",           userEmail: "" },
  { id: 4, name: "test sub process",        group: "", type: "Quy trình số hóa", createdDate: "12/12/2025", status: "Ngừng áp dụng", appliedDate: "",           avatar: "TS", avatarColor: "#6d28d9", userName: "",           userEmail: "" },
  { id: 5, name: "Test luu nhap",           group: "", type: "Quy trình số hóa", createdDate: "16/11/2025", status: "Áp dụng",        appliedDate: "16/11/2025", avatar: "NV", avatarColor: "#2563eb", userName: "Nguyễn...", userEmail: "test_tka" },
  { id: 6, name: "Test giao dịch cần the...", group: "", type: "Quy trình số hóa", createdDate: "13/11/2025", status: "Áp dụng",     appliedDate: "13/11/2025", avatar: "NV", avatarColor: "#2563eb", userName: "",           userEmail: "" },
  { id: 7, name: "Test mail và hiển thị",   group: "", type: "Quy trình số hóa", createdDate: "03/11/2025", status: "Áp dụng",        appliedDate: "18/11/2025", avatar: "TS", avatarColor: "#6d28d9", userName: "",           userEmail: "" },
  { id: 8, name: "PTSC_Quy trình lập bả...", group: "", type: "Quy trình số hóa", createdDate: "30/10/2025", status: "Áp dụng",       appliedDate: "06/01/2026", avatar: "TS", avatarColor: "#6d28d9", userName: "",           userEmail: "" },
];

const StatusBadge = ({ status }) => {
  const isActive = status === "Áp dụng";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        isActive
          ? "bg-blue-50 text-blue-600 border-blue-200"
          : "bg-orange-50 text-orange-500 border-orange-200"
      }`}
    >
      {status}
    </span>
  );
};

const ActionIcons = ({ status, onShare, onToggleStatus, onCopy, onEdit, onDelete }) => {
  const isActive = status === "Áp dụng";
  return (
    <div className="flex items-center justify-center gap-2">
      <button title="Phân quyền"    onClick={onShare}        className="text-gray-400 hover:text-gray-600 transition-colors"><Share2      size={15} /></button>
      <button title={isActive ? "Ngừng áp dụng" : "Áp dụng"} onClick={onToggleStatus}
        className={isActive ? "text-orange-400 hover:text-orange-600 transition-colors" : "text-green-500 hover:text-green-700 transition-colors"}>
        {isActive ? <Ban size={15} /> : <CheckCircle size={15} />}
      </button>
      <button title="Sao chép"      onClick={onCopy}         className="text-gray-400 hover:text-gray-600 transition-colors"><Copy        size={15} /></button>
      <button title="Sửa"           onClick={onEdit}         className="text-gray-400 hover:text-gray-600 transition-colors"><Pencil      size={15} /></button>
      <button title="Xóa"           onClick={onDelete}       className="text-gray-400 hover:text-red-500  transition-colors"><Trash2      size={15} /></button>
    </div>
  );
};

export default function EFlowWorkflow() {
  const navigate = useNavigate();
  const [menuExpanded, setMenuExpanded] = useState({ manage: true, category: false });
  const [avatarOpen, setAvatarOpen]     = useState(false);
  const [showAppMenu, setShowAppMenu]   = useState(false);
  const [searchQuery, setSearchQuery]   = useState("");
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll]       = useState(false);
  const [currentPage, setCurrentPage]   = useState(1);
  const [gotoPage, setGotoPage]         = useState("");
  const [activeMenu, setActiveMenu]     = useState("all");
  const [flowData,    setFlowData]    = useState(INITIAL_WORKFLOW_DATA);
  const [shareModal,  setShareModal]  = useState({ open: false, name: "" });
  const [editModal,   setEditModal]   = useState({ open: false, id: null, name: "" });
  const [statusModal, setStatusModal] = useState({ open: false, id: null, name: "", currentStatus: "" });
  const [copyModal,   setCopyModal]   = useState({ open: false, id: null, name: "" });
  const [deleteModal, setDeleteModal] = useState({ open: false, id: null, name: "" });
  const [orgSearch, setOrgSearch]       = useState("");
  const [userSearch, setUserSearch]     = useState("");
  const [sharedSearch, setSharedSearch] = useState("");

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

  const totalItems = 31;
  const totalPages = 4;
  const pages = [1, 2, 3, 4];

  const toggleSelectAll = () => {
    if (selectAll) setSelectedRows([]);
    else setSelectedRows(flowData.map((r) => r.id));
    setSelectAll(!selectAll);
  };

  const toggleRow = (id) =>
    setSelectedRows((prev) => prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]);

  return (
    <div className="min-h-screen bg-[#f2f5f8] flex flex-col" style={{ fontFamily: "'Inter','Segoe UI','Roboto',sans-serif" }}>

      {/* ========== HEADER ========== */}
      <header
        className="h-14 flex items-center px-4 shadow-sm z-30 shrink-0"
        style={{ background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)" }}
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
                    onClick={() => setShowAppMenu(false)}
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

                  {/* eRequest */}
                  <button
                    onClick={() => { setShowAppMenu(false); navigate("/erequest"); }}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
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
            <GitBranch size={22} className="text-white" />
            <span className="text-white font-bold text-lg tracking-wide">eFlow</span>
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
                  <img src={logoUET} alt="UET Flow" className="w-[60px] h-[60px] rounded-full object-cover shadow shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-gray-500 mb-1">A member of UET</p>
                    <span className="inline-block text-[10px] font-medium px-2 py-0.5 rounded border" style={{ color: "#ea632e", borderColor: "#ea632e" }}>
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
        {/* ========== SIDEBAR ========== */}
        <aside className="flex shrink-0" style={{ width: 339 }}>
          {/* Left icon strip */}
          <div className="w-14 bg-white border-r border-gray-100 flex flex-col items-center pt-3 gap-1 shrink-0">
            <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded-lg transition-colors">
              <Home size={19} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-blue-500 bg-blue-50 rounded-lg">
              <Settings size={19} />
            </button>
          </div>

          {/* Right nav */}
          <div className="flex-1 bg-white border-r border-gray-200 overflow-y-auto">
            <nav className="p-3 space-y-1">

              {/* Quản lý quy trình */}
              <div>
                <button
                  onClick={() => setMenuExpanded((p) => ({ ...p, manage: !p.manage }))}
                  className="flex items-center justify-between w-full px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Layers size={15} />
                    <span>Quản lý quy trình</span>
                  </div>
                  {menuExpanded.manage ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {menuExpanded.manage && (
                  <div className="ml-5 mt-0.5 space-y-0.5">
                    {[
                      { key: "all",  label: "Tất cả quy trình" },
                      { key: "mine", label: "Quản lý quy trình của tôi" },
                    ].map(({ key, label }) => (
                      <button
                        key={key}
                        onClick={() => setActiveMenu(key)}
                        className={`w-full text-left text-sm rounded-lg transition-colors relative ${
                          activeMenu === key
                            ? "text-blue-600 font-medium bg-blue-50"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {activeMenu === key && (
                          <span className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full bg-blue-500" />
                        )}
                        <span className={`block py-2 ${activeMenu === key ? "pl-4 pr-3" : "px-3"}`}>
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
              {activeMenu === "mine" ? "Quản lý quy trình của tôi" : "Tất cả quy trình"}
            </h1>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white rounded bg-blue-500 hover:bg-blue-600 transition-colors">
                <Plus size={15} />
                Thêm mới
              </button>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="flex items-center gap-3 mb-4">
            <div className="relative" style={{ width: 320 }}>
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Nhập tên quy trình, người tạo"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 bg-white"
              />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors border border-gray-200 bg-white">
              <span>Bộ lọc</span>
              <Filter size={13} />
            </button>
          </div>

          {/* Table */}
          <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-blue-50">
                    <th className="w-10 px-3 py-3 text-center">
                      <input type="checkbox" checked={selectAll} onChange={toggleSelectAll} className="w-4 h-4 accent-blue-500 cursor-pointer" />
                    </th>
                    <th className="w-12 px-3 py-3 text-left text-xs font-semibold text-blue-600">STT</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Tên quy trình</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600 whitespace-nowrap">Nhóm quy trình</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600 whitespace-nowrap">Loại quy trình</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600 whitespace-nowrap">Ngày tạo</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600 whitespace-nowrap">Trạng thái áp dụng</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600 whitespace-nowrap">Ngày áp dụng</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Người tạo</th>
                    <th className="px-3 py-3 text-center text-xs font-semibold text-gray-600 whitespace-nowrap sticky right-0 bg-blue-50">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {flowData.map((item) => (
                    <tr
                      key={item.id}
                      className={`border-b border-gray-50 hover:bg-blue-50/20 transition-colors ${
                        selectedRows.includes(item.id) ? "bg-blue-50/30" : ""
                      }`}
                    >
                      <td className="px-3 py-3 text-center">
                        <input type="checkbox" checked={selectedRows.includes(item.id)} onChange={() => toggleRow(item.id)} className="w-4 h-4 accent-blue-500 cursor-pointer" />
                      </td>
                      <td className="px-3 py-3 text-gray-500 text-center">{item.id}</td>
                      <td className="px-3 py-3 max-w-xs">
                        <button className="text-blue-600 hover:underline font-medium text-left">{item.name}</button>
                      </td>
                      <td className="px-3 py-3 text-gray-400">{item.group}</td>
                      <td className="px-3 py-3 text-gray-600 whitespace-nowrap">{item.type}</td>
                      <td className="px-3 py-3 text-gray-500 whitespace-nowrap">{item.createdDate}</td>
                      <td className="px-3 py-3">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-3 py-3 text-gray-500 whitespace-nowrap">{item.appliedDate}</td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                            style={{ backgroundColor: item.avatarColor }}
                          >
                            {item.avatar}
                          </div>
                          {item.userName && (
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-gray-700 truncate">{item.userName}</p>
                              <p className="text-xs text-gray-400 truncate">{item.userEmail}</p>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-3 sticky right-0 bg-white">
                        <ActionIcons
                          status={item.status}
                          onShare={()        => setShareModal ({ open: true, name: item.name })}
                          onToggleStatus={()  => setStatusModal({ open: true, id: item.id, name: item.name, currentStatus: item.status })}
                          onCopy={()         => setCopyModal  ({ open: true, id: item.id, name: item.name })}
                          onEdit={()         => setEditModal  ({ open: true, id: item.id, name: item.name })}
                          onDelete={()       => setDeleteModal({ open: true, id: item.id, name: item.name })}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
              {/* Left: per page + count */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <select className="border border-gray-300 rounded px-2 py-1 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400">
                  <option>8</option>
                  <option>16</option>
                  <option>32</option>
                </select>
                <span>trong {totalItems} bản ghi</span>
              </div>

              {/* Right: page nav + goto */}
              <div className="flex items-center gap-1">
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
                    className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-colors ${
                      currentPage === p
                        ? "text-blue-500 font-semibold cursor-default"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                >
                  <ChevronRight size={16} />
                </button>
                <div className="flex items-center gap-1.5 ml-2">
                  <span className="text-sm text-gray-500">Đến trang</span>
                  <input
                    type="number"
                    min={1}
                    max={totalPages}
                    value={gotoPage}
                    onChange={(e) => setGotoPage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        const p = Math.min(totalPages, Math.max(1, Number(gotoPage)));
                        setCurrentPage(p);
                        setGotoPage("");
                      }
                    }}
                    className="w-12 border border-gray-300 rounded px-2 py-1 text-sm text-center focus:outline-none focus:ring-1 focus:ring-blue-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ========== SHARE MODAL ========== */}
      {shareModal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setShareModal({ open: false, name: "" })}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            style={{ width: "90%", maxWidth: 1200, height: "80vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
              <h2 className="text-lg font-bold text-gray-800">Chia sẻ quy trình</h2>
              <button
                onClick={() => setShareModal({ open: false, name: "" })}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal body */}
            <div className="flex flex-1 overflow-hidden">

              {/* LEFT 60% */}
              <div className="flex flex-col gap-4 p-6 border-r border-gray-100 overflow-y-auto" style={{ width: "60%" }}>

                {/* Dropdown tổ chức / phòng ban */}
                <div>
                  <label className="block text-sm font-bold text-blue-600 mb-1.5">Tổ chức/ Phòng ban</label>
                  <select
                    className="w-full px-3 py-2 text-sm border-2 border-blue-400 rounded-lg focus:outline-none focus:border-blue-500 text-gray-700"
                    defaultValue=""
                  >
                    <option value="" disabled>Chọn tổ chức/ phòng ban</option>
                  </select>
                </div>

                {/* 2 cột danh sách */}
                <div className="flex gap-4 flex-1 min-h-0">

                  {/* Cột 1: Danh sách người dùng */}
                  <div className="flex flex-col flex-1 border border-gray-200 rounded-lg overflow-hidden">
                    <div className="px-3 pt-3 pb-2 shrink-0">
                      <p className="text-sm font-bold text-gray-700 mb-2">Danh sách người dùng và nhóm người dùng</p>
                      <div className="relative">
                        <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Tìm kiếm"
                          value={userSearch}
                          onChange={(e) => setUserSearch(e.target.value)}
                          className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
                        />
                      </div>
                    </div>
                    <div className="border-t border-gray-100" />
                    {/* Empty list area */}
                    <div className="flex-1 overflow-y-auto" />
                    {/* Footer */}
                    <div className="px-3 py-2 border-t border-gray-100 flex justify-end shrink-0">
                      <button className="text-xs font-medium text-blue-500 border border-blue-400 px-3 py-1 rounded hover:bg-blue-50 transition-colors">
                        Chọn tất cả
                      </button>
                    </div>
                  </div>

                  {/* Cột 2: nút thêm / xóa */}
                  <div className="flex flex-col justify-end gap-2 shrink-0 pb-2">
                    <button className="text-xs font-medium text-blue-500 border border-blue-400 px-3 py-1.5 rounded hover:bg-blue-50 transition-colors whitespace-nowrap">
                      Xóa tất cả
                    </button>
                    <button className="text-xs font-medium text-blue-500 border border-blue-400 px-3 py-1.5 rounded hover:bg-blue-50 transition-colors">
                      Thêm
                    </button>
                  </div>
                </div>

                {/* Checkbox phân quyền */}
                <div className="flex items-center gap-2 shrink-0">
                  <input type="checkbox" id="external-perm" className="w-4 h-4 accent-blue-500 cursor-pointer" />
                  <label htmlFor="external-perm" className="text-sm text-gray-700 cursor-pointer">
                    Phân quyền ngoài hệ thống
                  </label>
                </div>
              </div>

              {/* RIGHT 40% */}
              <div className="flex flex-col p-6 overflow-y-auto" style={{ width: "40%" }}>
                <p className="text-sm font-bold text-blue-600 mb-3">Người dùng đã chia sẻ</p>

                {/* Search */}
                <div className="relative mb-4">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm"
                    value={sharedSearch}
                    onChange={(e) => setSharedSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
                  />
                </div>

                {/* Empty state */}
                <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-3 opacity-30">
                    <rect x="10" y="20" width="60" height="45" rx="4" stroke="#94a3b8" strokeWidth="3" fill="none"/>
                    <path d="M10 32h60" stroke="#94a3b8" strokeWidth="2"/>
                    <rect x="20" y="40" width="20" height="3" rx="1.5" fill="#94a3b8"/>
                    <rect x="20" y="48" width="30" height="3" rx="1.5" fill="#94a3b8"/>
                    <rect x="20" y="56" width="15" height="3" rx="1.5" fill="#94a3b8"/>
                  </svg>
                  <p className="text-sm">Không có dữ liệu</p>
                </div>

                {/* Xóa tất cả */}
                <div className="flex justify-end pt-3 border-t border-gray-100 shrink-0">
                  <button className="text-xs font-medium text-blue-500 border border-blue-400 px-3 py-1.5 rounded hover:bg-blue-50 transition-colors">
                    Xóa tất cả
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========== TOGGLE STATUS MODAL ========== */}
      {statusModal.open && (() => {
        const stopping = statusModal.currentStatus === "Áp dụng";
        const close = () => setStatusModal({ open: false, id: null, name: "", currentStatus: "" });
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} onClick={close}>
            <div className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ width: 450 }} onClick={e => e.stopPropagation()}>
              <div className="flex justify-end px-5 pt-4 pb-0">
                <button onClick={close} className="text-gray-400 hover:text-gray-600 transition-colors"><X size={20} /></button>
              </div>
              <div className="flex flex-col items-center px-8 pb-6 pt-2">
                <div className="flex items-center justify-center rounded-full mb-5 shrink-0"
                  style={{ width: 60, height: 60, background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)" }}>
                  {stopping ? (
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
                      <path d="M12 8v4m0 4h.01" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
                      <polyline points="8 12 11 15 16 9" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  {stopping ? "Ngừng áp dụng quy trình?" : "Áp dụng quy trình?"}
                </h2>
                <p className="text-sm text-gray-500 text-center leading-relaxed">
                  {stopping ? "Bạn có chắc chắn muốn ngừng áp dụng quy trình" : "Bạn có chắc chắn muốn áp dụng quy trình"}{" "}
                  <span className="font-bold text-gray-700">"{statusModal.name}"</span>
                </p>
              </div>
              <div className="flex border-t border-gray-100">
                <button onClick={close}
                  className="flex-1 py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors rounded-bl-2xl"
                  style={{ background: "#f1f5f9" }}>
                  Hủy
                </button>
                <button
                  onClick={() => {
                    const newStatus = stopping ? "Ngừng áp dụng" : "Áp dụng";
                    setFlowData(prev => prev.map(r => r.id === statusModal.id ? { ...r, status: newStatus, appliedDate: !stopping ? new Date().toLocaleDateString("vi-VN") : "" } : r));
                    close();
                  }}
                  className="flex-1 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors rounded-br-2xl">
                  Xác nhận
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ========== COPY MODAL ========== */}
      {copyModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setCopyModal({ open: false, id: null, name: "" })}>
          <div className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ width: 450 }}
            onClick={e => e.stopPropagation()}>
            <div className="flex justify-end px-5 pt-4 pb-0">
              <button onClick={() => setCopyModal({ open: false, id: null, name: "" })} className="text-gray-400 hover:text-gray-600 transition-colors"><X size={20} /></button>
            </div>
            <div className="flex flex-col items-center px-8 pb-6 pt-2">
              <div className="flex items-center justify-center rounded-full mb-5 shrink-0"
                style={{ width: 60, height: 60, background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)" }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="17" r="0.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 text-center">Nhân bản quy trình?</h2>
              <p className="text-sm text-gray-500 text-center leading-relaxed">
                Bạn có chắc chắn muốn nhân bản quy trình{" "}
                <span className="font-bold text-gray-700">"{copyModal.name}"</span>
              </p>
            </div>
            <div className="flex border-t border-gray-100">
              <button onClick={() => setCopyModal({ open: false, id: null, name: "" })}
                className="flex-1 py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors rounded-bl-2xl"
                style={{ background: "#f1f5f9" }}>
                Hủy
              </button>
              <button
                onClick={() => {
                  const src = flowData.find(r => r.id === copyModal.id);
                  if (src) setFlowData(prev => [...prev, { ...src, id: Date.now(), name: `${src.name} - Bản sao`, status: "Ngừng áp dụng", appliedDate: "" }]);
                  setCopyModal({ open: false, id: null, name: "" });
                }}
                className="flex-1 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors rounded-br-2xl">
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== DELETE MODAL ========== */}
      {deleteModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setDeleteModal({ open: false, id: null, name: "" })}>
          <div className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ width: 450 }}
            onClick={e => e.stopPropagation()}>
            <div className="flex justify-end px-5 pt-4 pb-0">
              <button onClick={() => setDeleteModal({ open: false, id: null, name: "" })} className="text-gray-400 hover:text-gray-600 transition-colors"><X size={20} /></button>
            </div>
            <div className="flex flex-col items-center px-8 pb-6 pt-2">
              <div className="flex items-center justify-center rounded-full mb-5 shrink-0"
                style={{ width: 60, height: 60, background: "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)" }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
                  <path d="M12 8v4m0 4h.01" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 text-center">Xóa quy trình?</h2>
              <p className="text-sm text-gray-500 text-center leading-relaxed">
                Bạn có chắc chắn muốn xóa quy trình{" "}
                <span className="font-bold text-gray-700">"{deleteModal.name}"</span>
                ? Hành động này không thể hoàn tác.
              </p>
            </div>
            <div className="flex border-t border-gray-100">
              <button onClick={() => setDeleteModal({ open: false, id: null, name: "" })}
                className="flex-1 py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors rounded-bl-2xl"
                style={{ background: "#f1f5f9" }}>
                Hủy
              </button>
              <button
                onClick={() => {
                  setFlowData(prev => prev.filter(r => r.id !== deleteModal.id));
                  setSelectedRows(prev => prev.filter(id => id !== deleteModal.id));
                  setDeleteModal({ open: false, id: null, name: "" });
                }}
                className="flex-1 py-3.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors rounded-br-2xl">
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== EDIT CONFIRM MODAL ========== */}
      {editModal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setEditModal({ open: false, id: null, name: "" })}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            style={{ width: 450 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <div className="flex justify-end px-5 pt-4 pb-0">
              <button
                onClick={() => setEditModal({ open: false, id: null, name: "" })}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="flex flex-col items-center px-8 pb-6 pt-2">
              {/* Question icon */}
              <div
                className="flex items-center justify-center rounded-full mb-5 shrink-0"
                style={{ width: 60, height: 60, background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)" }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="17" r="0.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              {/* Title */}
              <h2 className="text-xl font-bold text-gray-900 mb-3 text-center">Sửa quy trình?</h2>

              {/* Description */}
              <p className="text-sm text-gray-500 text-center leading-relaxed">
                Bạn có chắc chắn muốn Sửa quy trình{" "}
                <span className="font-bold text-gray-700">"{editModal.name}"</span>
              </p>
            </div>

            {/* Buttons */}
            <div className="flex border-t border-gray-100">
              <button
                onClick={() => setEditModal({ open: false, id: null, name: "" })}
                className="flex-1 py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors rounded-bl-2xl"
                style={{ background: "#f1f5f9" }}
              >
                Quay lại
              </button>
              <button
                onClick={() => {
                  setEditModal({ open: false, id: null, name: "" });
                  navigate(`/eflow/edit/${editModal.id}`);
                }}
                className="flex-1 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors rounded-br-2xl"
              >
                Xác nhận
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
            <button className="flex items-center gap-1.5 text-white text-sm hover:text-red-300 transition-colors">
              <Trash2 size={15} />
              Xóa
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
