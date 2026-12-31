/**
 * ============================================================================
 * DỮ LIỆU HỆ SINH THÁI FXEE — FUTURE X ENGINEERING ECOSYSTEM
 * ============================================================================
 * Cấu trúc gồm:
 * - SITE_CONFIG: Thông tin chung, quy trình liên thông hệ sinh thái, FAQ, Liên hệ
 * - SOFTWARE_LIST: 5 sheet sản phẩm chính thức:
 *     1. FXEECAD     (Đã phát hành — v1.2.9)
 *     2. FXEEPDF     (Đã phát hành — v1.1.9)
 *     3. FXEEREBAR   (Đã phát hành — v1.0.3)
 *     4. FXEEPROJECT (Đã phát hành — v1.0.9)
 *     5. FXEE3D      (Coming Soon)
 *
 * Mỗi phần mềm có `featureShowcases`: danh sách tính năng nổi bật đi kèm ảnh
 * chụp thực tế (hoặc khung kỹ thuật chờ cập nhật cho sản phẩm đang phát triển).
 * ============================================================================
 */

window.SITE_CONFIG = {
  brandName: "FXEE",
  brandTagline: "Future X Engineering Ecosystem",
  brandMarkHtml: 'F<span class="brand-x">X</span>',
  brandLogoUrl: "",

  heroBadge: "100% Miễn phí • An toàn pháp lý tuyệt đối • Thay thế AutoCAD & PDF trả phí",
  heroTitle: "Miễn phí 100%, an toàn pháp lý —\nThay thế AutoCAD không cần học lại.",
  heroSubtitle:
    "Hệ sinh thái FXEE giúp doanh nghiệp và kỹ sư chấm dứt nỗi lo chi phí bản quyền đắt đỏ cũng như rủi ro pháp lý, thanh tra hay mã độc khi dùng phần mềm crack. FXEECAD đọc ghi DWG thay thế AutoCAD 100% với giao diện và lệnh tắt quen thuộc mở lên dùng ngay — đồng bộ cùng FXEEPDF, FXEEREBAR, FXEE3D và FXEEPROJECT.",

  // 4 điểm nhấn nổi bật ngay đầu trang
  heroHighlights: [
    {
      badge: "0đ TRỌN ĐỜI",
      title: "Miễn phí 100% — Không phí thuê bao",
      desc: "Tiết kiệm hàng chục đến hàng trăm triệu đồng/năm so với các bộ phần mềm CAD & PDF trả phí.",
    },
    {
      badge: "HỢP PHÁP 100%",
      title: "Xóa bỏ hoàn toàn rủi ro Crack",
      desc: "Không lo quét IP, thư cảnh báo bản quyền, thanh tra pháp lý, phạt hành chính hay mã độc đánh cắp dữ liệu.",
    },
    {
      badge: "CHUẨN DWG 100%",
      title: "Đọc & ghi DWG thay thế AutoCAD",
      desc: "Mở, chỉnh sửa và lưu trực tiếp DWG đa đời (2004–2018) — trao đổi bản vẽ liền mạch với đối tác dùng AutoCAD.",
    },
    {
      badge: "0 PHÚT HỌC LẠI",
      title: "Lệnh & giao diện giống hệt AutoCAD",
      desc: "Giữ trọn lệnh tắt (L, PL, M, CO, TR, O, F, H...), Command Line, bắt điểm, Layer, Hatch, AutoLISP & Add-in.",
    },
  ],

  // Bảng so sánh trực diện: Phần mềm trả phí / Crack vs Hệ sinh thái FXEE
  comparisonRows: [
    {
      criteria: "Chi phí bản quyền",
      others: "Thuê bao rất đắt (hàng chục triệu đồng/máy/năm), khóa tính năng nâng cao hoặc gắn Watermark ép buộc.",
      fxee: "Miễn phí 100% (0đ), đầy đủ tính năng thực chiến, sạch sẽ không Watermark ép buộc.",
    },
    {
      criteria: "Rủi ro pháp lý & Bảo mật",
      others: "Dùng bản crack đối diện nguy cơ quét IP, thư cảnh báo, thanh tra bản quyền, phạt nặng & nhiễm mã độc/ransomware.",
      fxee: "100% hợp pháp, sạch mã độc, xử lý offline trên máy — doanh nghiệp & kỹ sư yên tâm cài đặt đồng loạt.",
    },
    {
      criteria: "Đọc & ghi DWG thay thế AutoCAD",
      others: "Nhiều phần mềm giá rẻ chỉ xem hoặc mở lỗi font/Hatch/Dim, phải chuyển đổi đuôi rườm rà khi gửi đối tác.",
      fxee: "FXEECAD đọc & ghi trực tiếp DWG 2004–2018 thay thế AutoCAD 100%, giữ chuẩn Layer, Block, DimStyle & Hatch.",
    },
    {
      criteria: "Thời gian làm quen & Lệnh tắt",
      others: "Phần mềm CAD khác thay đổi hoàn toàn giao diện và bộ lệnh khiến kỹ sư mất nhiều tuần học lại.",
      fxee: "Tính năng, Ribbon, Command Line và toàn bộ lệnh tắt giống hệt AutoCAD — cài xong mở lên vẽ ngay.",
    },
    {
      criteria: "Add-in, Lisp & Công cụ kỹ sư",
      others: "AutoCAD LT cắt bỏ Lisp/Add-in; muốn có bóc khối lượng, vẽ thép hay PDF phải mua thêm nhiều phần mềm rời.",
      fxee: "Chạy AutoLISP, tương thích .NET/COM (Kata Pro), tích hợp miễn phí FXEEREBAR, QTO & FXEEPDF 48 khổ giấy.",
    },
    {
      criteria: "Tốc độ cài đặt & Hiệu năng máy",
      others: "Bộ cài AutoCAD nặng 3–6 GB, cài 20–30 phút, chạy nhiều tiến trình nền gây nóng và giật máy văn phòng.",
      fxee: "Viết thuần Rust + GPU 60 FPS, bộ cài gọn ~90 MB, khởi động tức thì và chạy êm trên mọi laptop văn phòng.",
    },
  ],

  // Quy trình liên thông 5 bước trong Hệ sinh thái FXEE
  workflowSteps: [
    {
      step: "01",
      appId: "fxeecad",
      name: "FXEECAD",
      role: "Bản vẽ CAD 2D & DWG/DXF",
      summary: "Triển khai bản vẽ kỹ thuật thuần Rust 60 FPS, mở & lưu DWG đa đời, chạy AutoLISP và add-in.",
      color: "#1481f0",
    },
    {
      step: "02",
      appId: "fxeerebar",
      name: "FXEEREBAR",
      role: "Cốt thép BTCT, BBS & Cắt 11.7m",
      summary: "Vẽ thép dầm/cột/sàn/móng theo TCVN, tự xuất bảng thống kê Excel/QR và sơ đồ tổ hợp cắt 11.7m.",
      color: "#d9480f",
    },
    {
      step: "03",
      appId: "fxee3d",
      name: "FXEE3D",
      role: "Mô hình 3D BIM & Render thời gian thực",
      summary: "Chuyển bản vẽ 2D sang mô hình 3D thông minh và diễn họa PBR thời gian thực trên DirectX 12 / Vulkan.",
      color: "#6d42c7",
    },
    {
      step: "04",
      appId: "fxeeproject",
      name: "FXEEPROJECT",
      role: "Tiến độ .MPP, Gantt, PERT & EVM",
      summary: "Đọc/sửa/lưu trực tiếp .mpp thay thế Microsoft Project, hỗ trợ P6 .xer, sơ đồ PERT, Tài nguyên & S-Curve.",
      color: "#007668",
    },
    {
      step: "05",
      appId: "fxeepdf",
      name: "FXEEPDF",
      role: "In ảo Vector, Đo CAD, DXF & Ký số",
      summary: "In ảo Vector 48 khổ giấy, đo tỷ lệ thật, xuất ngược PDF → DXF, chuyển Word/Excel & ký số USB Token.",
      color: "#dc2626",
    },
  ],

  // 3 giá trị cốt lõi
  ecosystemPillars: [
    {
      icon: "shield",
      title: "Miễn phí 100% & An toàn pháp lý tuyệt đối",
      description:
        "Không chi phí thuê bao đắt đỏ, không còn nỗi lo bị quét IP, thư cảnh báo bản quyền hay mã độc khi dùng phần mềm crack — doanh nghiệp yên tâm triển khai đồng loạt.",
    },
    {
      icon: "bolt",
      title: "Thay thế AutoCAD 100% — Không mất thời gian làm quen",
      description:
        "Đọc & ghi trực tiếp file DWG đa đời, giữ trọn bộ lệnh tắt, Command Line, Layers, Hatch, AutoLISP và add-in giống hệt AutoCAD nhưng nhẹ và nhanh gấp nhiều lần nhờ Rust + GPU 60 FPS.",
    },
    {
      icon: "layers",
      title: "Liên thông xuyên suốt & 100% Offline",
      description:
        "FXEECAD in ảo Vector thẳng sang FXEEPDF; FXEEPDF xuất ngược DXF về FXEECAD; FXEEREBAR gắn thẳng trên Ribbon — toàn bộ xử lý cục bộ bảo mật tuyệt đối hồ sơ dự án.",
    },
  ],

  contact: {
    heading: "Cần hỗ trợ cài đặt, dùng thử hoặc góp ý cho Hệ sinh thái FXEE?",
    description:
      "Mọi phản hồi về lỗi, đề xuất tính năng mới hoặc nhu cầu triển khai đồng bộ cho đội nhóm kỹ sư đều được tác giả tiếp nhận trực tiếp.",
    email: "cthan52@gmail.com",
    github: "",
    facebook: "",
    zalo: "",
    youtube: "",
  },

  faqs: [
    {
      question: "Windows Defender SmartScreen hiện cảnh báo khi mở file cài đặt thì làm thế nào?",
      answer:
        "Các phần mềm phát triển độc lập chưa mua chứng chỉ EV Code Signing thường gặp cảnh báo bảo vệ ở lần chạy đầu. Bạn chọn 'More info' (Thông tin thêm) → 'Run anyway' (Vẫn chạy) khi tải từ đúng link chính chủ trên trang này.",
    },
    {
      question: "FXEEREBAR cài riêng hay chạy bên trong FXEECAD?",
      answer:
        "FXEEREBAR v1.0.3 là mô-đun cốt thép độc lập hoạt động trực tiếp trên thẻ Ribbon FXEEREBAR của FXEECAD (từ bản v1.2.7 trở lên). Bạn có thể cài và cập nhật nóng FXEEREBAR mà không cần khởi động lại FXEECAD.",
    },
    {
      question: "FXEEPROJECT có mở và lưu ngược file Microsoft Project (.mpp) được không?",
      answer:
        "Có! FXEEPROJECT v1.0.9 đọc, chỉnh sửa và lưu trực tiếp file Microsoft Project nhị phân (.mpp 2016–365) giữ nguyên cấu trúc WBS, lịch 6–7 ngày + ngày lễ, màu sắc từng dòng, Logo Header/Footer, thanh Bar 5 vị trí — đồng thời hỗ trợ mở Primavera P6 (.xer), Excel (.xlsx) và MSPDI (.xml) hoàn toàn miễn phí.",
    },
    {
      question: "FXEE3D khi nào có link tải chính thức?",
      answer:
        "FXEE3D hiện đang ở trạng thái Coming Soon — sẽ ra mắt trong thời gian tới. Link tải chính thức và bộ ảnh chụp thực tế sẽ được cập nhật trực tiếp trên Sheet FXEE3D ngay khi phát hành.",
    },
    {
      question: "FXEEPDF có thay thế được Adobe Acrobat và pdfFactory Pro không?",
      answer:
        "Có. FXEEPDF tích hợp sẵn máy in ảo Vector FXEEPDF Printer 48 khổ giấy (gom nhiều lệnh in như pdfFactory Pro), đồng thời hỗ trợ sửa chữ xoay 90°/180°, đo bản vẽ chuẩn tỷ lệ, xuất PDF → CAD (.dxf), chuyển Word/Excel/OCR offline và ký số USB Token Việt Nam.",
    },
  ],

  footerText: "FXEE — Future X Engineering Ecosystem. Toàn bộ link tải đều là bản phát hành chính chủ.",
  copyrightYear: "2026",
};

/**
 * 5 SHEET PHẦN MỀM TRONG HỆ SINH THÁI FXEE
 */
window.SOFTWARE_LIST = [
  /* =========================================================================
     SHEET 1: FXEECAD
     ========================================================================= */
  {
    id: "fxeecad",
    name: "FXEECAD",
    shortLabel: "FXEECAD",
    category: "Thiết kế CAD 2D",
    status: "released", // "released" | "alpha" | "roadmap"
    statusLabel: "Đã phát hành",
    version: "v1.2.9",
    releaseDate: "2026-12-30",
    fileSize: "90.2 MB",
    license: "Miễn phí 100% • Hợp pháp",
    platforms: ["Windows 64-bit"],
    accentColor: "#1481f0",
    iconText: "CAD",
    iconUrl: "assets/fxeecad-icon.png",
    coverImage: "assets/fxeecad-real-2.png",
    coverCaption:
      "Ảnh chụp thực tế FXEECAD v1.2.9 — Giao diện & lệnh giống hệt AutoCAD, đọc ghi DWG 100%, miễn phí và an toàn pháp lý",
    tagline:
      "Miễn phí 100% & An toàn pháp lý — Đọc ghi DWG thay thế AutoCAD 100%, giao diện và lệnh tắt giống hệt AutoCAD không mất thời gian làm quen.",
    description:
      "FXEECAD giúp doanh nghiệp và kỹ sư thay thế AutoCAD 100% cho công việc thiết kế 2D & DWG mà không tốn hàng chục triệu đồng phí thuê bao mỗi năm và loại bỏ hoàn toàn rủi ro pháp lý, thanh tra bản quyền hay mã độc từ phần mềm crack. Viết thuần bằng ngôn ngữ Rust kết hợp tăng tốc GPU 60 FPS, FXEECAD giữ trọn giao diện, Command Line, lệnh tắt (L, PL, C, M, CO, TR, EX, O, F, H...), Object Snaps, Layers, Hatch, Dynamic Blocks, AutoLISP và cầu tương thích .NET/COM (chạy cả Kata Pro) — mở lên là vẽ được ngay không mất thời gian làm quen.",
    systemRequirements:
      "Windows 10 / 11 (64-bit) • RAM tối thiểu 4 GB (khuyên dùng 8 GB cho bản vẽ dự án lớn)",
    quickSpecs: [
      { label: "Bản quyền & Pháp lý", value: "Miễn phí 100% • Không lo Crack" },
      { label: "Tương thích AutoCAD", value: "Đọc & ghi DWG 100% (2004–2018)" },
      { label: "Thao tác & Lệnh tắt", value: "Giống hệt AutoCAD — 0 phút học lại" },
      { label: "Hiệu năng & Mở rộng", value: "Rust 60 FPS • Lisp, Kata Pro, FXEEREBAR" },
    ],
    highlights: [
      "Miễn phí 100% & an toàn pháp lý tuyệt đối — thay thế hoàn toàn phần mềm tốn phí hoặc bản crack rủi ro",
      "Đọc & ghi trực tiếp file DWG (2004–2018) thay thế AutoCAD 100%, trao đổi bản vẽ liền mạch với đối tác",
      "Tính năng, giao diện, lệnh tắt (L, PL, TR, O, M, CO...), AutoLISP & Kata Pro giống hệt AutoCAD — không cần học lại",
    ],
    showComparison: true,
    featureShowcases: [
      {
        badge: "Giống hệt AutoCAD — 0 phút làm quen",
        title: "Đọc ghi DWG thay thế AutoCAD 100%, giữ trọn lệnh tắt & giao diện quen thuộc",
        description:
          "Bạn không cần mất thời gian học lại bất kỳ thao tác mới nào: gõ đúng lệnh tắt quen thuộc như trên AutoCAD (L, PL, C, A, M, CO, RO, MI, TR, EX, O, F, H, DLI, DAL...), nhập tọa độ @dx,dy, @d<a, bắt điểm Object Snaps, quản lý Layer, DimStyle, Properties và lưu trực tiếp DWG 2004–2018. Kèm sẵn loạt công cụ kỹ sư như Đo tổng chiều dài, Tổng diện tích, Đếm Block, Bóc khối lượng (QTO), PDF → CAD và LISP Store.",
        bullets: [
          "Đọc & ghi trực tiếp DWG/DXF (2004–2018) chuẩn xác, mở và gửi file qua lại với đối tác dùng AutoCAD hoàn toàn bình thường",
          "Miễn phí 100% và hợp pháp tuyệt đối — tiết kiệm hàng chục triệu đồng/năm/máy và không bao giờ lo rủi ro bản crack",
          "Viết thuần Rust + GPU 60 FPS: bộ cài chỉ ~90 MB (nhẹ hơn AutoCAD hàng chục lần), khởi động tức thì và zoom bản vẽ dày Hatch siêu mượt",
        ],
        image: "assets/fxeecad-real-2.png",
        imageCaption:
          "Ảnh chụp thực tế FXEECAD — Giao diện Ribbon Home giống hệt AutoCAD (Draw, Modify, Annotation, Layers, Properties) tích hợp sẵn QTO, PDF→CAD và LISP Store",
      },
      {
        badge: "Hệ sinh thái mở rộng & Add-in",
        title: "Tương thích AutoLISP, Add-in .NET / COM (Kata Pro) & Mô-đun FXEEREBAR",
        description:
          "Khác với nhiều phần mềm CAD nhẹ chỉ xem/vẽ cơ bản, FXEECAD tích hợp trình thông dịch AutoLISP cùng cầu tương thích .NET 8 / .NET 4.8 và COM — cho phép nạp và chạy ổn định các bộ add-in triển khai bản vẽ kết cấu quen thuộc (bao gồm Kata Pro), đồng thời tải và cập nhật nóng mô-đun cốt thép FXEEREBAR ngay trên thanh Ribbon.",
        bullets: [
          "Hỗ trợ đầy đủ 7 panel Ribbon Katapro (129 nút lệnh), các lệnh VE_DAM, VE_COT, VE_VACH, VE_THANG, TKT",
          "Giao thức nhị phân tốc độ cao FXB2 giúp thao tác vẽ tự động qua add-in nhanh hơn 2×–13×",
          "Tích hợp thẻ Ribbon FXEEREBAR độc lập, tự kiểm tra và cập nhật nóng không cần tắt FXEECAD",
        ],
        image: "assets/fxeerebar-cad-dam.jpg",
        imageCaption:
          "Ảnh chụp thực tế FXEECAD v1.2.9 — Hỗ trợ bridge đa mô-đun (FXEEREBAR & FXEEQS) ngay trên thanh Ribbon, xuất bản vẽ Dầm & 3 Mặt Cắt siêu nét",
      },
    ],
    extraCapabilities: [
      {
        title: "Đọc & Lưu DWG/DXF đa đời + OLE Excel/Word",
        desc: "Mở bản vẽ DWG đời mới, đọc bảng nhúng OLE Excel/Word (OLE2FRAME chuẩn AutoCAD) và Save As trực tiếp về 2004 / 2007 / 2010 / 2013 / 2018.",
      },
      {
        title: "Paper Space Layouts & In ấn Plot Window",
        desc: "Quản lý nhiều Layout khung in, tô màu trực quan vùng chọn Plot Window, Viewport theo tỷ lệ và in xuất PDF/SVG/PNG sắc nét.",
      },
      {
        title: "Tự động hóa CLI & AI Agent (MCP)",
        desc: "Mọi lệnh CAD đều có thể chạy qua công cụ dòng lệnh fxeecad-cli, file script hoặc kết nối AI Agent qua giao thức MCP.",
      },
    ],
    downloads: [
      {
        label: "Bộ cài FXEECAD v1.2.9 (Windows 64-bit — Mới nhất)",
        platform: "Windows 10/11",
        format: "FXEECAD_Setup_1.2.9_x64.exe",
        size: "90.2 MB",
        url: "https://drive.google.com/file/d/1g0xHQcsklEBxpsTsHf3exCxhSvdXc4JE/view?usp=sharing",
        primary: true,
      },
    ],
    changelog: [
      "v1.2.9 (30/12/2026) — Sửa lỗi mũi tên LEADER phóng to & thu nhỏ chữ ACAD_TABLE/EATTEXT, thao tác SCALE bằng chuột mượt mà, tô màu vùng chọn Plot Window, đọc đối tượng OLE Excel/Word + xuất ảnh proxy OLE2FRAME chuẩn AutoCAD, hỗ trợ bridge đa mô-đun FXEEREBAR & FXEEQS.",
      "v1.2.8 (23/12/2026) — Hỗ trợ mô-đun cốt thép FXEEREBAR độc lập (tải, cài đặt và cập nhật nóng trên Ribbon FXEEREBAR không cần khởi động lại).",
      "v1.2.7 (23/12/2026) — Hoàn thiện ổn định trọn bộ lệnh Kata Pro (VE_DAM, VE_COT, VE_VACH, VE_THANG, TKT) và chuẩn hóa khung bảng thống kê thép.",
      "v1.2.6 (23/12/2026) — Hỗ trợ đầy đủ 7 panel Ribbon Katapro (129/129 nút), PaletteSet và đồng bộ in ấn bản vẽ.",
    ],
  },

  /* =========================================================================
     SHEET 2: FXEEPDF
     ========================================================================= */
  {
    id: "fxeepdf",
    name: "FXEEPDF",
    shortLabel: "FXEEPDF",
    category: "Xử lý PDF & Bản vẽ",
    status: "released",
    statusLabel: "Đã phát hành",
    version: "v1.1.9",
    releaseDate: "2026-12-30",
    fileSize: "143.6 MB",
    license: "Miễn phí",
    platforms: ["Windows 64-bit"],
    accentColor: "#dc2626",
    iconText: "PDF",
    iconUrl: "assets/fxeepdf-icon.png",
    coverImage: "assets/fxeepdf-real-1.png",
    coverCaption:
      "Ảnh chụp thực tế FXEEPDF v1.1.9 — Giao diện tối hiện đại hiển thị bản vẽ CAD vector, thanh Ribbon đầy đủ công cụ xử lý PDF",
    tagline:
      "Đọc, Sửa chữ xoay, Đo tỷ lệ bản vẽ CAD, Xuất PDF → DXF, Ký số USB Token & Máy in ảo Vector 48 khổ giấy.",
    description:
      "FXEEPDF là bộ công cụ PDF All-in-One tối ưu sâu cho kỹ sư xây dựng và văn phòng — thay thế đồng thời Adobe Acrobat, Foxit PDF Editor, pdfFactory Pro và các trang chuyển đổi online. Mọi tính năng từ máy in ảo Vector 48 khổ giấy CAD, chỉnh sửa chữ/vector, đo chiều dài & diện tích chuẩn tỷ lệ, xuất PDF → CAD (.dxf), chuyển Word/Excel/OCR tiếng Việt đến ký số USB Token đều chạy 100% offline, mượt 60 FPS và không gắn Watermark ép buộc.",
    systemRequirements:
      "Windows 10 / 11 (64-bit) • Đóng gói sẵn Ghostscript 10 & driver máy in ảo Vector FXEEPDF Printer",
    quickSpecs: [
      { label: "Máy in ảo", value: "FXEEPDF Vector PS (48 khổ giấy A0–A6)" },
      { label: "Chuyển đổi Offline", value: "PDF → CAD (.dxf), Word, Excel, Ảnh, OCR" },
      { label: "Ký số & Bảo mật", value: "USB Token VN (MISA/Viettel/VNPT/BKAV), .p12" },
      { label: "Dung lượng bộ cài", value: "143.6 MB (Windows x64)" },
    ],
    highlights: [
      "Máy in ảo Vector 48 khổ giấy CAD (A0–A6, Custom) tự gom nhiều lệnh in liên tiếp",
      "Sửa chữ xoay 90°/180°, chọn nét Vector, đo chuẩn hóa tỷ lệ thật & xuất PDF → DXF",
      "Chuyển Word/Excel/OCR tiếng Việt 100% offline & Ký số USB Token Việt Nam",
    ],
    featureShowcases: [
      {
        badge: "Giao diện mượt 60 FPS & Máy in ảo Vector",
        title: "Mở bản vẽ khổ lớn siêu mượt kèm Máy in ảo Vector 48 khổ giấy CAD",
        description:
          "Tích hợp sẵn driver FXEEPDF Vector PS và Ghostscript cho phép in từ AutoCAD, FXEECAD, Revit, Word, Excel ra PDF vector 100% sắc nét (phóng to 1000% không vỡ nét), hỗ trợ đủ 48 khổ giấy A0–A6, ISO Full Bleed, ANSI, ARCH đến khổ tùy chỉnh 5080×5080 mm và tự động gom nhiều lệnh in liên tiếp thành 1 file duy nhất.",
        bullets: [
          "Dựng trang thông minh theo vùng nhìn, nhẹ RAM gấp 3–5 lần khi mở hồ sơ hàng trăm trang",
          "Hỗ trợ chế độ Sáng/Tối, song ngữ Việt–Anh, phím tắt Lệnh nhanh (Ctrl+K) và quản lý Vector & Layer",
          "Chuột phải trực tiếp ngoài Windows Explorer để gộp nhanh nhiều file PDF cùng lúc",
        ],
        image: "assets/fxeepdf-real-1.png",
        imageCaption:
          "Ảnh chụp thực tế FXEEPDF v1.1.9 — Tab Trang chủ với nút Máy in ảo, Chọn Vector, Sửa chữ PDF, PDF→Word/Excel và OCR PDF",
      },
      {
        badge: "Chỉnh sửa PDF chuyên sâu",
        title: "Sửa chữ xoay 90°/180°, chỉnh nét Vector & Watermark xóa được",
        description:
          "Thẻ Chỉnh sửa cung cấp đầy đủ công cụ biên tập hồ sơ bản vẽ: sửa trực tiếp nội dung chữ giữ nguyên font kể cả chữ xoay đứng trên bản vẽ CAD, chọn/di chuyển/đổi màu nét Vector, che vùng thông tin nhạy cảm, cắt lề (Crop trang), đánh số trang, thêm đầu/chân trang và đóng dấu Watermark Chữ hoặc Logo PNG.",
        bullets: [
          "Bọc Watermark theo chuẩn Marked Content giúp gỡ sạch Watermark bất cứ lúc nào kể cả sau khi lưu",
          "Quét chuột chọn nhiều đối tượng cùng lúc, hỗ trợ xóa nhanh bằng phím Delete và hoàn tác Ctrl+Z",
          "Chèn nhiều file PDF hoặc hình ảnh với bảng xem trước, kéo thả sắp xếp thứ tự và chọn chèn Trước/Sau",
        ],
        image: "assets/fxeepdf-edit.png",
        imageCaption:
          "Ảnh chụp thực tế FXEEPDF — Tab Chỉnh sửa (Chọn Vector, Sửa chữ PDF, Che vùng, Chèn ảnh, Crop trang, Đánh số trang, Watermark)",
      },
      {
        badge: "Đo đạc bản vẽ & Chú thích trực quan",
        title: "Chuẩn hóa tỷ lệ đo chiều dài, diện tích & Chú thích kéo giãn 8 điểm nắm",
        description:
          "Tối ưu riêng cho công tác kiểm tra, thẩm tra và bóc tách nhanh ngay trên file PDF: chuẩn hóa tỷ lệ đo bằng cách chọn 2 điểm kích thước đã biết trên bản vẽ (giữ Shift bắt góc 0°/45°/90°) để đo chính xác chiều dài (mm/m) và diện tích đa giác (m²).",
        bullets: [
          "Đầy đủ công cụ Ghi chú, Bôi vàng, Vẽ tự do, Đường thẳng, Hình chữ nhật, Tròn, Elip, Mũi tên và Đóng dấu",
          "8 điểm nắm trực quan giúp kéo đổi kích thước, hình dạng hoặc dịch chuyển từng đỉnh đa giác đo diện tích",
          "Tự động cập nhật con số chiều dài/diện tích theo thời gian thực ngay khi kéo chỉnh đầu mũi tên đo",
        ],
        image: "assets/fxeepdf-annotate.png",
        imageCaption:
          "Ảnh chụp thực tế FXEEPDF — Tab Chú thích với đầy đủ công cụ vẽ hình học, Đóng dấu, Đo chiều dài và Đo diện tích",
      },
      {
        badge: "Chuyển đổi 100% Offline",
        title: "Xuất PDF → Word, Excel, Ảnh, CAD (.dxf) & OCR Tiếng Việt bảo mật tuyệt đối",
        description:
          "Toàn bộ quá trình chuyển đổi diễn ra ngay trên máy tính cá nhân — không tải hợp đồng hay bản vẽ mật lên máy chủ trung gian. Đặc biệt tích hợp tính năng xuất PDF sang AutoCAD DXF (giữ nét Vector, Layer, màu ACI & chữ TEXT) để đưa ngược về FXEECAD chỉnh sửa.",
        bullets: [
          "PDF → Word (.docx) giữ nguyên bố cục, lề, căn chỉnh và bảng biểu; PDF → Excel (.xlsx) trích bảng chính xác",
          "OCR Tiếng Việt offline biến file scan ảnh thành PDF có thể tìm kiếm (Ctrl+F) và sao chép chữ",
          "Nén dung lượng PDF theo 3 mức chất lượng và chuyển đổi 2 chiều Ảnh ↔ PDF sắc nét",
        ],
        image: "assets/fxeepdf-convert.png",
        imageCaption:
          "Ảnh chụp thực tế FXEEPDF — Tab Chuyển đổi (PDF→Word, PDF→Excel, PDF→JPG/PNG, Ảnh→PDF, Nén PDF, OCR PDF)",
      },
      {
        badge: "Ký số & Bảo mật văn bản",
        title: "Ký số USB Token Việt Nam, Chèn chữ ký xóa nền & Đặt mật khẩu",
        description:
          "Đáp ứng trọn vẹn nhu cầu ký duyệt hồ sơ pháp lý, nghiệm thu và hợp đồng doanh nghiệp với khả năng ký số chuẩn Adobe/Foxit bằng USB Token phổ biến tại Việt Nam (MISA, Viettel, VNPT, BKAV) hoặc chứng thư mềm .p12/.pfx.",
        bullets: [
          "Chèn ảnh chữ ký/con dấu scan tự động tách sạch nền trắng để không che lấp chữ hoặc nét vẽ phía sau",
          "Kéo thả, xoay và phóng to/thu nhỏ vị trí con dấu trực quan ngay trên trang văn bản",
          "Hỗ trợ mã hóa đặt mật khẩu mở file và giới hạn quyền in/chỉnh sửa",
        ],
        image: "assets/fxeepdf-sign.png",
        imageCaption:
          "Ảnh chụp thực tế FXEEPDF — Tab Chữ ký số (Ký số .p12/USB Token, Chèn chữ ký, Vẽ tự do, Đặt mật khẩu)",
      },
    ],
    extraCapabilities: [
      {
        title: "In chuẩn khổ giấy A3/A4 & In 2 mặt",
        desc: "Xử lý in Windows chuẩn xác theo đúng khổ giấy Win32 (A3, A4, A5, Letter), hỗ trợ xoay từng trang, in trắng đen và in 2 mặt.",
      },
      {
        title: "So sánh 2 bản vẽ PDF",
        desc: "Chồng lớp so sánh trực quan 2 phiên bản bản vẽ (Đỏ/Xanh) giúp phát hiện nhanh từng thay đổi nhỏ giữa các lần chỉnh sửa.",
      },
      {
        title: "Cập nhật tự động 1-Click",
        desc: "Kiểm tra phiên bản mới tự động và nâng cấp nhanh chóng ngay trong phần mềm.",
      },
    ],
    galleryExtras: [
      {
        src: "assets/fxeepdf-overview.png",
        caption: "Bảng tổng hợp tính năng và so sánh nhanh FXEEPDF với các phần mềm PDF phổ biến",
      },
    ],
    downloads: [
      {
        label: "Bộ cài FXEEPDF v1.1.9 (Windows 64-bit — Kèm Máy in ảo Vector)",
        platform: "Windows 10/11",
        format: "FXEEPDF Setup 1.1.9.exe",
        size: "143.6 MB",
        url: "https://drive.google.com/file/d/1HcyBbRAaNGAc3KolerpgZmTLaoIEzqVe/view?usp=sharing",
        primary: true,
      },
    ],
    changelog: [
      "v1.1.9 (30/12/2026) — Hoàn thiện công cụ Chuẩn hóa tỷ lệ đo đạc hỗ trợ cả Kéo-thả và Click 2 điểm (giữ Shift bắt góc 0°/45°/90°).",
      "v1.1.8 (30/12/2026) — Bổ sung Xuất PDF → CAD (.dxf) 100% offline, chuẩn hóa tỷ lệ đo thật, sửa lỗi in khổ giấy A3 và tăng tốc máy in ảo đa luồng.",
      "v1.1.7 (30/12/2026) — Thêm 8 điểm nắm kéo chỉnh trực tiếp kích thước/hình dạng ghi chú, đường đo và đa giác đo diện tích.",
      "v1.1.6 (29/12/2026) — Watermark Logo/Hình ảnh có thể gỡ sạch và công cụ quét chuột Chọn nhiều đối tượng.",
      "v1.1.4 (26/12/2026) — Ra mắt máy in ảo Vector FXEEPDF Printer chuẩn CAD với 48 khổ giấy và Ghostscript tích hợp.",
    ],
  },

  /* =========================================================================
     SHEET 3: FXEEREBAR
     ========================================================================= */
  {
    id: "fxeerebar",
    name: "FXEEREBAR",
    shortLabel: "FXEEREBAR",
    category: "Triển khai Cốt thép BTCT",
    status: "released",
    statusLabel: "Đã phát hành",
    version: "v1.0.3",
    releaseDate: "2026-12-23",
    fileSize: "19.5 MB",
    license: "Miễn phí",
    platforms: ["Mô-đun cho FXEECAD (Windows x64)"],
    accentColor: "#d9480f",
    iconText: "RB",
    iconUrl: "assets/fxeerebar-icon.png",
    coverImage: "assets/fxeerebar-ui-daicoc.jpg",
    coverCaption:
      "Ảnh chụp thực tế cửa sổ vẽ thép FXEEREBAR — Nhập trực tiếp thông số trên mặt bằng & mặt cắt Đài Cọc F1–F9, tự tính khối lượng BBS & kiểm tra cấu tạo",
    tagline:
      "Mô-đun triển khai bản vẽ cốt thép BTCT trực quan: nhập thông số trực tiếp trên hình vẽ, 62 hình dạng thép, BBS Excel/QR & tối ưu cắt thép 11.7m.",
    description:
      "FXEEREBAR là mô-đun chuyên ngành kết cấu bê tông cốt thép viết bằng Rust, kết nối trực tiếp vào thanh Ribbon của FXEECAD (v1.2.7+). Điểm nổi bật nhất của FXEEREBAR là hệ thống cửa sổ vẽ thép tương tác trực quan: kỹ sư nhập trực tiếp kích thước, đường kính, khoảng rải ngay trên sơ đồ mặt bằng/mặt cắt, phần mềm tự tính khối lượng BBS tức thời, kiểm tra cấu tạo theo TCVN và xuất bản vẽ hoàn chỉnh cùng bảng thống kê Excel/QR & sơ đồ cắt 11.7m chỉ với 1 cú bấm.",
    systemRequirements:
      "FXEECAD phiên bản ≥ 1.2.7 (khuyên dùng v1.2.9 mới nhất, Windows 64-bit) • Hỗ trợ cài đặt & cập nhật nóng ngay trên Ribbon FXEEREBAR",
    quickSpecs: [
      { label: "Thư viện hình dạng", value: "62 hình dạng thanh thép chuẩn TCVN" },
      { label: "Cửa sổ vẽ trực quan", value: "Nhập trực tiếp trên hình + Tính KL BBS tức thì" },
      { label: "Cấu kiện tự động", value: "Móng, Đài cọc F1–F9, Dầm, Cột, Sàn, Cầu thang" },
      { label: "Thống kê & Cắt thép", value: "Bảng BBS, Xuất Excel/QR, Tổ hợp 11.7m" },
    ],
    highlights: [
      "Cửa sổ vẽ thép tương tác hiện đại: nhập trực tiếp trên hình vẽ, tự tính KL BBS & cảnh báo neo móc TCVN",
      "Triển khai tự động Móng đơn, Đài cọc F1–F9, Dầm đa nhịp & 3 mặt cắt, Cột, Vách, Sàn, Cầu thang & 62 hình thép",
      "Liên kết động Thanh thép ↔ Nhãn ↔ Bảng BBS Excel/QR & Sơ đồ tối ưu cắt thép phôi 11.7m",
    ],
    featureShowcases: [
      {
        badge: "Cửa sổ Vẽ Móng Đơn & Đà Kiềng (VMD)",
        title: "Nhập thông số trực tiếp trên Mặt Cắt & Mặt Bằng — Tự cảnh báo neo móc TCVN",
        description:
          "Thay vì dò từng ô bảng chữ khô khan, cửa sổ Triển Khai Cốt Thép Móng của FXEEREBAR cho phép bấm và sửa trực tiếp kích thước h1, h2, cổ móng, đà kiềng trái/phải, Bx/By, độ lệch tâm ex/ey và lưới thép X/Y ngay trên sơ đồ trực quan. Thanh trạng thái dưới cùng tự tính ngay khối lượng BBS (kg) và cảnh báo tự động khi chiều dài móc neo vượt chiều cao móng.",
        bullets: [
          "Chuyển nhanh 4 loại móng trong 1 cửa sổ: Móng Đơn & Đà kiềng (VMD), Đài Móng Cọc F1–F9 (VMC), Móng Băng Chữ T (VMB) và Cọc Khoan Nhồi (VCKN)",
          "Hỗ trợ móng 1 cột / 2 cột, thép 2 lớp, chọn nhanh móc 0 / 30d / 35d / 40d và bộ mẫu Nhà phố",
          "Tự động tính khối lượng BBS thời gian thực và kiểm tra gập móc ngang khớp chuẩn thống kê",
        ],
        image: "assets/fxeerebar-ui-mongdon.jpg",
        imageCaption:
          "Ảnh chụp thực tế cửa sổ FXEEREBAR — Triển Khai Cốt Thép Móng Đơn & Đà Kiềng (VMD) kèm tính khối lượng & cảnh báo neo móc tức thì",
      },
      {
        badge: "Cửa sổ Đài Móng Cọc F1–F9 (VMC)",
        title: "Chọn nhanh 10 sơ đồ Đài Cọc F1–F9, tô sáng từng lớp thép khi chỉnh sửa",
        description:
          "Hỗ trợ trọn bộ sơ đồ bố trí từ 1 đến 9 cọc (F1, F2, F3A, F3B, F4…F9) kèm cả chế độ Thường và Shop 11.7m. Khi bấm vào bất kỳ thanh thép nào (Lưới dưới X/Y, Lưới trên X/Y, Thép vòng, Chân chó hay Thép chờ cột), thanh tương ứng lập tức phát sáng trên cả mặt bằng lẫn mặt cắt MC 1-1 để kiểm soát tuyệt đối tránh nhầm lẫn.",
        bullets: [
          "Tích hợp nút Quét MB (QMC) tự đọc trực tiếp mặt bằng đài cọc có sẵn trên bản vẽ",
          "Hiển thị tức thì khối lượng thép từng đài (KL BBS) và trạng thái Kiểm tra sơ bộ đạt chuẩn",
          "Bấm VẼ ĐÀI CỌC để xuất ngay mặt bằng + mặt cắt đầy đủ ghi chú ký hiệu và kích thước chuẩn kỹ thuật",
        ],
        image: "assets/fxeerebar-ui-daicoc.jpg",
        imageCaption:
          "Ảnh chụp thực tế cửa sổ FXEEREBAR — Đài Móng Cọc F1–F9 (VMC) tô sáng trực quan lớp thép đang chỉnh sửa",
      },
      {
        badge: "Kết quả bản vẽ Đài Cọc trên FXEECAD",
        title: "Xuất bản vẽ Mặt bằng & Mặt cắt Đài Cọc MC 1-1 chuẩn bản in chỉ trong 1 giây",
        description:
          "Ngay sau khi bấm VẼ ĐÀI CỌC và chọn điểm đặt trên FXEECAD, toàn bộ bản vẽ Đài cọc MC1 (Mặt cắt 1-1 + Mặt bằng bố trí cọc, thép lớp trên/dưới, thép vòng, chân chó, cao độ, đường kích thước và nhãn ký hiệu số hiệu thanh) được dựng tự động gọn gàng, sạch đẹp và gắn sẵn liên kết dữ liệu thống kê.",
        bullets: [
          "Đầy đủ ký hiệu thép chuẩn (15Ø16a150, 15Ø14a150, 2Ø12, 8Ø18...), cao độ đỉnh/đáy đài và ký hiệu mặt cắt 1-1",
          "Toàn bộ thanh thép và nhãn đều gắn liên kết XData — dùng lệnh SUACK bấm vào bất kỳ nét nào để mở lại hộp thoại sửa",
          "Sẵn sàng quét đưa vào Bảng thống kê cốt thép (BBS) và Tổng hợp khối lượng chỉ bằng 1 thao tác",
        ],
        image: "assets/fxeerebar-cad-daicoc.jpg",
        imageCaption:
          "Ảnh chụp thực tế kết quả vẽ tự động Đài Cọc MC1 (F4 - 4 cọc D400) trên FXEECAD v1.2.9",
      },
      {
        badge: "Triển khai Dầm BTCT & 3 Mặt Cắt tự động",
        title: "Vẽ Dầm nhiều nhịp liên tục & Mặt cắt 1-1, 2-2, 3-3 chuẩn mực từng thanh tăng cường",
        description:
          "Tự động dựng mặt đứng dầm đa nhịp (D1) đầy đủ trục định vị, nhịp thông thủy, phân bố đai dày vùng gối / thưa giữa nhịp, thép chủ trên/dưới, thép tăng cường gối – bụng, thép giá và 3 khung mặt cắt ngang chi tiết 1-1, 2-2, 3-3 với đường kích thước và ký hiệu rõ ràng, không chồng chữ.",
        bullets: [
          "Hỗ trợ cả Dầm Thường (VD), Dầm Shop nối so le 11.7m (VDS), Vẽ Dầm Hàng Loạt từ Excel (VDHL) và Quét mặt bằng dầm (QDN)",
          "Đóng khung khoa học, đúng tỷ lệ mặt đứng (1/50) và mặt cắt (1/25), sẵn sàng đưa vào khung tên in ấn",
          "Đồng bộ 100% với Bảng thống kê thép BBS và thuật toán tổ hợp cắt thép 11.7m",
        ],
        image: "assets/fxeerebar-cad-dam.jpg",
        imageCaption:
          "Ảnh chụp thực tế bản vẽ Dầm D1 (L=11100) kèm 3 Mặt Cắt 1-1, 2-2, 3-3 do FXEEREBAR triển khai tự động trên FXEECAD v1.2.9",
      },
      {
        badge: "Cửa sổ Vẽ Thanh Thép 62 Hình Dạng (FXVETHEP)",
        title: "Thư viện 62 hình dạng thép TCVN — Nhập L1, L2, L3 ngay trên thanh & Pick Pline nhận diện",
        description:
          "Cửa sổ FXVETHEP phân loại khoa học 62 hình dạng thanh thép theo 6 nhóm (Thẳng & Móc, Chữ L/U/Z/Vai bò, Thép Đai Kín/C/Tròn, Dầm/Cột/Vách, Móng/Sàn/Chân vịt, Thang/Cong/Đặc biệt) kèm ô tìm kiếm nhanh theo mã hoặc tên. Nhập trực tiếp L1, L2, L3 ngay trên hình để xem lập tức chiều dài cắt, trọng lượng và công thức cộng đoạn.",
        bullets: [
          "Tính trực tiếp L cắt (mm), trọng lượng (kg) theo mác thép (CB400-V, CB300-V, CB240-T...) và đường kính",
          "Tích hợp nút Pick Pline → Nhận diện thép giúp biến nét Polyline CAD có sẵn thành đối tượng thép thống kê được",
          "Tự động ghi kèm nhãn ký hiệu thép (KHT) có liên kết chặt chẽ với thanh thép vừa vẽ",
        ],
        image: "assets/fxeerebar-ui-62hinh.jpg",
        imageCaption:
          "Ảnh chụp thực tế cửa sổ FXEEREBAR — Vẽ Thanh Thép 62 Hình Dạng (FXVETHEP) với nhập kích thước trực tiếp trên hình",
      },
      {
        badge: "Cửa sổ Thép Sàn, Cầu Thang & Lanh Tô (VTH)",
        title: "Thiết kế trực quan Cầu thang 1–3 vế, Thép Sàn & Lanh tô ngay trong một hộp thoại",
        description:
          "Chuyển nhanh giữa 3 phân hệ Thép Sàn (VS/VEMC), Cầu Thang (VTH) và Lanh Tô Cửa (VLT). Riêng Cầu thang hỗ trợ đủ 5 loại (1 vế, 2 vế song song, 3 vế vuông góc, 2 vế thẳng, 2 vế vuông góc, dạng Thẳng hoặc ZigZag), nhập trực tiếp bề rộng vế, chiếu nghỉ, cao độ ngay trên mặt bằng kèm tùy chọn Vẽ thang / Vẽ thang shop, Xoay, Đối xứng và Undo/Redo.",
        bullets: [
          "Xem trước trực quan Mặt bằng chung và các mặt cắt MC 1-1, MC 2-2, MC 3-3 ngay trong cửa sổ",
          "Tự động tính khối lượng thép cầu thang (KL BBS) và kiểm tra sơ bộ đạt chuẩn trước khi xuất CAD",
          "Hỗ trợ thêm thép chờ nối, nối thang cũ, tùy chỉnh tỷ lệ mặt bằng/mặt cắt (1/25, 1/50...) linh hoạt",
        ],
        image: "assets/fxeerebar-ui-cauthang.jpg",
        imageCaption:
          "Ảnh chụp thực tế cửa sổ FXEEREBAR — Triển Khai Thép Sàn, Cầu Thang & Lanh Tô (VTH) với sơ đồ mặt bằng tương tác",
      },
      {
        badge: "Bảng Thống Kê (BBS) & Tối ưu Cắt Thép 11.7m",
        title: "Xuất Bảng BBS có hình vẽ thanh thép, Excel/QR & Sơ đồ cắt phôi 11.7m giảm hao hụt",
        description:
          "Tự động tổng hợp toàn bộ thanh thép trên bản vẽ thành Bảng Thống Kê Cốt Thép (BBS) có hình vẽ thanh thu nhỏ, bảng Tổng Hợp theo đường kính, xuất file Excel (.xlsx) có sẵn công thức và mã QR gia công. Đi kèm thuật toán tổ hợp cắt thép cây 11.7m (1D Cutting Stock) hiển thị sơ đồ màu trực quan giúp tối ưu tận dụng đề-xê.",
        bullets: [
          "Loại bỏ hoàn toàn sai sót tính tay: sửa cấu kiện hoặc kích thước là đồng bộ lại toàn bộ bảng thống kê",
          "Sơ đồ tổ hợp cắt 11.7m phân màu rõ từng đoạn thanh chính, đoạn tận dụng và phần đề-xê thừa",
          "Xuất báo cáo BBS + bảng đặt hàng phôi thép 11.7m sang Excel chỉ với 1 cú bấm",
        ],
        image: "assets/fxeerebar-bbs.png",
        imageCaption:
          "Ảnh chụp thực tế Bảng Thống Kê Cốt Thép (BBS) & Bảng Tổng Hợp theo đường kính được xuất tự động trên CAD",
      },
    ],
    galleryExtras: [
      {
        src: "assets/fxeerebar-cut11m7.png",
        caption: "Ảnh chụp thực tế Sơ đồ tối ưu tổ hợp cắt thép cây 11.7m (11700mm) phân màu trực quan do FXEEREBAR sinh tự động",
      },
    ],
    extraCapabilities: [
      {
        title: "Cập nhật nóng ngay trên Ribbon",
        desc: "Cài đặt, kiểm tra bản mới và nâng cấp FXEEREBAR trực tiếp từ thẻ Ribbon của FXEECAD mà không cần khởi động lại.",
      },
      {
        title: "Sửa Cấu Kiện (SUACK) 1 chạm",
        desc: "Chỉ cần chọn bất kỳ đối tượng nào của dầm/cột/móng đã vẽ để mở lại đúng hộp thoại cấu kiện cùng toàn bộ thông số cũ.",
      },
      {
        title: "Kiểm tra trùng số hiệu & So sánh phát sinh",
        desc: "Tự tìm kiểm tra trùng số hiệu thanh thép (TIM) và so sánh chênh lệch khối lượng giữa 2 bảng thống kê (SSTK).",
      },
    ],
    downloads: [
      {
        label: "Mô-đun cốt thép FXEEREBAR v1.0.3 (Gói cài cho FXEECAD)",
        platform: "Windows x64 • Yêu cầu FXEECAD ≥ 1.2.7",
        format: "FXEEREBAR_Module_1.0.3_win-x64.zip",
        size: "19.5 MB",
        url: "https://drive.google.com/file/d/15MghobIMU_z7fY2vaT54GRNyx4HaBjOe/view?usp=sharing",
        sha256: "3a4888a31ecb40cfc9bc647134bb70ae3b303689a0eca4307b858d6384aac1b9",
        primary: true,
      },
      {
        label: "Tải nền tảng FXEECAD v1.2.9 (nếu máy chưa cài)",
        platform: "Windows 10/11",
        format: "FXEECAD_Setup_1.2.9_x64.exe",
        size: "90.2 MB",
        url: "https://drive.google.com/file/d/1g0xHQcsklEBxpsTsHf3exCxhSvdXc4JE/view?usp=sharing",
      },
    ],
    changelog: [
      "v1.0.3 (23/12/2026) — Hoàn thiện QA hiển thị đủ nhãn thép chủ Dầm/Cột, chấm thép mặt cắt Cột, làm tròn chuẩn CEILING(L/a)+1, sửa SUACK đọc lại cấu kiện và đồng nhất làm tròn BBS + sơ đồ cắt 11.7m.",
      "v1.0.2 — Cải thiện giao diện hộp thoại Dầm/Cột/Móng và tối ưu xuất file Excel thống kê thép.",
      "v1.0.0 — Ra mắt mô-đun cốt thép FXEEREBAR độc lập với 62 hình dạng thép TCVN, BBS tự động và tổ hợp cắt 11.7m.",
    ],
  },

  /* =========================================================================
     SHEET 4: FXEE3D
     ========================================================================= */
  {
    id: "fxee3d",
    name: "FXEE3D",
    shortLabel: "FXEE3D",
    category: "Mô hình 3D & Render thời gian thực",
    status: "coming-soon",
    statusLabel: "Coming Soon",
    version: "Coming Soon",
    releaseDate: "",
    fileSize: "Sắp ra mắt",
    license: "Coming Soon",
    platforms: ["Windows 64-bit (DirectX 12 / Vulkan)"],
    accentColor: "#6d42c7",
    iconText: "3D",
    iconUrl: "assets/fxee3d-icon.png",
    coverImage: "",
    blueprintPreview: {
      tag: "COMING SOON • FXEE3D",
      title: "Dựng mô hình BIM 3D tự động & Render PBR thời gian thực",
      subtitle:
        "Sẽ ra mắt trong thời gian tới — kết hợp nhận diện bản vẽ 2D thông minh (Smart AutoModel) và nhân đồ họa thời gian thực DirectX 12 / Vulkan.",
      metrics: [
        { k: "Trạng thái", v: "Coming Soon" },
        { k: "Nhân đồ họa", v: "DirectX 12 / Vulkan" },
        { k: "Đầu vào", v: "DXF / FXEECAD / Revit" },
      ],
    },
    tagline:
      "Nền tảng dựng mô hình 3D BIM thông minh từ bản vẽ 2D và Render kiến trúc thời gian thực (DirectX 12 / Vulkan).",
    description:
      "FXEE3D hợp nhất hai hướng công nghệ cốt lõi đang được phát triển trong hệ sinh thái FXEE: (1) Trí tuệ đọc bản vẽ 2D (Smart AutoModel) tự động nhận diện lưới trục, cao độ tầng, cột, dầm, vách, sàn, móng từ file DXF/PDF để dựng mô hình 3D kết cấu chính xác; và (2) Nhân Render 3D thời gian thực viết bằng C++17 trên nền Wicked Engine (DirectX 12 / Vulkan) hỗ trợ đồng bộ trực tiếp (Live-Sync) như Enscape cho Revit 2025 và hệ sinh thái FXEE.",
    systemRequirements:
      "Windows 10 / 11 (64-bit) • GPU hỗ trợ DirectX 12 hoặc Vulkan (tự bật Ray Tracing trên RTX / RX 6600+)",
    quickSpecs: [
      { label: "Trạng thái", value: "Coming Soon — Sẽ ra mắt sau" },
      { label: "Động cơ Render", value: "C++17 • DirectX 12 / Vulkan" },
      { label: "Chế độ đồ họa", value: "Standard PBR & Hardware Ray Tracing" },
      { label: "Kết nối", value: "Live-Sync Revit & Hệ sinh thái FXEE" },
    ],
    highlights: [
      "Nhân Render C++17 DirectX 12 / Vulkan chạy mượt cả GPU phổ thông lẫn Ray Tracing RTX",
      "Đồng bộ trực tiếp (Live-Sync) mô hình & góc camera từ Revit 2025 và hệ sinh thái FXEE",
      "Công nghệ Smart AutoModel nhận diện bản vẽ DXF (lưới trục, cột, dầm, sàn, móng) sang 3D",
    ],
    featureShowcases: [
      {
        badge: "Nhân Render thời gian thực C++17",
        title: "Diễn họa kiến trúc PBR 60 FPS — Tự thích ứng từ GPU phổ thông đến RTX",
        description:
          "Được xây dựng hoàn toàn từ mã nguồn mở giấy phép thoáng (MIT / Apache 2.0), nhân FxeeRender.Engine tự động chọn cấu hình đồ họa tối ưu theo card màn hình: Standard PBR (SSAO, SSR, Cascaded Shadows, Volumetric Clouds) cho laptop đồ họa phổ thông và tự kích hoạt Hardware Ray Tracing (RTAO, RT Reflections, DDGI) trên GPU RTX / RX.",
        bullets: [
          "Điều khiển bay tự do W/A/S/D, xoay góc nhìn mượt mà và kéo đổi giờ mặt trời theo thời gian thực",
          "Giao thức nhị phân tốc độ cao qua Windows Named Pipe + Shared Memory truyền tải mesh lớn tức thì",
          "Xuất ảnh phối cảnh độ phân giải cao chỉ bằng 1 phím bấm mà không phụ thuộc bản quyền đắt đỏ",
        ],
        blueprintCard: {
          label: "KIẾN TRÚC RENDER THỜI GIAN THỰC",
          diagramType: "render",
          caption: "Ảnh chụp phối cảnh thực tế sẽ được cập nhật khi mở bản thử nghiệm Beta công khai.",
        },
      },
      {
        badge: "Smart AutoModel • 2D sang 3D",
        title: "Tự động phân tích bản vẽ DXF kết cấu để dựng mô hình 3D chuẩn cao độ",
        description:
          "Đọc và kiểm chứng hình học từ mặt bằng kết cấu (lưới trục, cao độ tầng SSL, cột, dầm lật, vách, sàn giật cấp, móng đơn và bê tông lót), tự phát hiện xung đột hình học và xuất báo cáo thẩm định trước khi dựng mô hình 3D chuẩn xác từng milimét.",
        bullets: [
          "Tự nhận diện phạm vi tầng, tên cấu kiện, tiết diện và cao độ đỉnh/đáy (SSL / Bottom)",
          "Kiểm tra chéo mặt bằng với mặt cắt và kiểm soát va chạm khối trước khi tạo đối tượng 3D",
          "Kết nối trực tiếp qua SDK C# (.NET 8) với Revit 2025 và không gian FXEE",
        ],
        blueprintCard: {
          label: "LUỒNG DỮ LIỆU SMART AUTOMODEL 2D → 3D",
          diagramType: "bim",
          caption: "Đang hoàn thiện kiểm thử thực tế với bộ hồ sơ dự án mẫu trên Revit 2025.",
        },
      },
    ],
    extraCapabilities: [
      {
        title: "Hoàn toàn mở & chủ động công nghệ",
        desc: "Xây dựng trên thư viện giấy phép MIT / Apache 2.0, không bị khóa hệ sinh thái hay chi phí thuê bao hàng năm.",
      },
      {
        title: "Plugin Live-Sync cho Revit 2025",
        desc: "Tích hợp trực tiếp thẻ Ribbon trong Autodesk Revit 2025, tự cập nhật vật liệu, hình khối và camera khi người dùng sửa mô hình.",
      },
      {
        title: "Sẵn sàng liên thông FXEECAD",
        desc: "Định hướng mở trực tiếp các mặt bằng DWG/DXF từ FXEECAD để dựng phối cảnh 3D và kiểm tra trực quan.",
      },
    ],
    downloads: [],
    upcomingNote:
      "FXEE3D đang được hoàn thiện và sẽ ra mắt sau (Coming Soon). Link tải chính thức cùng bộ ảnh chụp thực tế sẽ được cập nhật trực tiếp tại Sheet này ngay khi phát hành.",
    changelog: [
      "Coming Soon — Đang hoàn thiện nhân đồ họa thời gian thực DirectX 12 / Vulkan và công nghệ dựng mô hình 3D thông minh từ bản vẽ 2D.",
    ],
  },

  /* =========================================================================
     SHEET 5: FXEEPROJECT
     ========================================================================= */
  {
    id: "fxeeproject",
    name: "FXEEPROJECT",
    shortLabel: "FXEEPROJECT",
    category: "Quản lý Tiến độ & Dự án (.MPP)",
    status: "released",
    statusLabel: "Đã phát hành",
    version: "v1.0.9",
    releaseDate: "2026-12-31",
    fileSize: "119.5 MB",
    license: "Miễn phí 100% • Hợp pháp",
    platforms: ["Windows 64-bit"],
    accentColor: "#007668",
    iconText: "PRJ",
    iconUrl: "assets/fxeeproject-icon.png",
    coverImage: "assets/fxeeproject-gantt.png",
    coverCaption:
      "Ảnh chụp thực tế FXEEPROJECT v1.0.9 — Biểu đồ Gantt 60 FPS, đường găng đỏ, thanh Ribbon chuẩn MS Project & khung Chi tiết công việc",
    tagline:
      "Thay thế Microsoft Project 100% — Đọc/sửa/lưu trực tiếp .MPP giữ nguyên định dạng gốc, hỗ trợ Primavera P6 (.xer), Sơ đồ PERT, Tài nguyên & EVM/S-Curve.",
    description:
      "FXEEPROJECT là phần mềm lập và kiểm soát tiến độ thi công chuyên nghiệp, miễn phí 100% và an toàn pháp lý — thay thế trọn vẹn Microsoft Project mà không tốn chi phí thuê bao đắt đỏ. Phần mềm đọc/sửa/lưu trực tiếp định dạng nhị phân .mpp (MS Project 2016–365) bảo toàn 100% WBS, lịch 6–7 ngày/tuần + ngày lễ, màu sắc từng dòng, Logo Header/Footer và thanh Bar 5 vị trí; tích hợp Canvas Gantt 60 FPS, lõi CPM/Multi-Baseline, Sơ đồ mạng PERT, Biểu đồ Tài nguyên & San bằng tải, EVM/S-Curve, kiểm định DCMA 14 điểm và xuất bản vẽ Vector PDF A4–A0 kèm khung ký tên 4 bên.",
    systemRequirements:
      "Windows 10 / 11 (64-bit) • Xử lý 100% Offline, hỗ trợ Worker Thread nạp tiến độ 30.000+ công tác mượt mà",
    quickSpecs: [
      { label: "Định dạng hỗ trợ", value: ".MPP (MS Project), .XER (P6), .XLSX, .XML" },
      { label: "Lập lịch & Phân tích", value: "CPM Đường găng, PERT, EVM, DCMA 14-Pt" },
      { label: "Tài nguyên & In ấn", value: "Resource Graph Unit/ngày • PDF A4–A0" },
      { label: "Dung lượng bộ cài", value: "119.5 MB (Miễn phí • Tự động cập nhật)" },
    ],
    highlights: [
      "Đọc, sửa & lưu trực tiếp file .MPP (MS Project) giữ nguyên định dạng gốc, Logo, màu dòng & lịch làm việc",
      "Canvas Gantt 60 FPS, Zoom Timeline 6 mức, Khóa thanh ngăn, Format Painter, Sơ đồ PERT & San bằng tải",
      "Báo cáo EVM (SPI/CPI/EAC), biểu đồ chữ S (S-Curve), kiểm định DCMA 14 điểm & xuất PDF A4–A0 có khối ký tên",
    ],
    featureShowcases: [
      {
        badge: "Biểu đồ Gantt 60 FPS & Tương thích .MPP 100%",
        title: "Mở, chỉnh sửa & lưu ngược file Microsoft Project (.mpp) mượt mà không cần học lại",
        description:
          "Giao diện Ribbon quen thuộc theo chuẩn Microsoft Project giúp kỹ sư kế hoạch thao tác ngay lập tức: quản lý cây WBS nhiều cấp, 8 loại ràng buộc tiến độ, tô đỏ đường găng tự động, chụp nhiều Baseline, chọn nhiều dòng (Ctrl/Shift), Format Painter, nút Khóa/Mở khóa thanh ngăn chống co cột và thanh Zoom Timeline 6 mức (Ngày → Năm) siêu mượt.",
        bullets: [
          "Đọc & lưu ngược In-Place file .mpp (MS Project 2016–365) bảo toàn Logo Header/Footer, Font, màu tô dòng, lịch 6–7 ngày & 5 vị trí chữ trên thanh Bar",
          "Hỗ trợ mở trực tiếp Primavera P6 (.xer), Microsoft Project XML (.xml) và Copy/Paste 2 chiều với Excel (.xlsx)",
          "Khung Chi tiết công việc bên phải cho phép gán nhanh Tiền nhiệm và Tài nguyên theo cú pháp MS Project (Máy đào[2], Tổ thép[50%])",
        ],
        image: "assets/fxeeproject-gantt.png",
        imageCaption:
          "Ảnh chụp thực tế FXEEPROJECT v1.0.9 — Biểu đồ Gantt 60 FPS, đường găng đỏ, thanh Zoom 6 mức & bảng Chi tiết công việc",
      },
      {
        badge: "Sơ đồ mạng PERT (Network Diagram)",
        title: "Trực quan hóa quan hệ logic, đường găng đỏ & thời gian dự trữ (Total Float)",
        description:
          "Chuyển sang Sơ đồ mạng PERT chỉ với 1 cú bấm trên thẻ Lập lịch để kiểm tra toàn bộ mạch logic thi công (FS, SS, FF, SF kèm độ trễ Lag/Lead). Đường găng được tô viền đỏ nối nét đứt nổi bật, hiển thị rõ ngày bắt đầu/kết thúc, Total Float (TF), % hoàn thành và có Minimap điều hướng nhanh toàn dự án.",
        bullets: [
          "Phát hiện tức thì các công tác treo logic hoặc chuỗi đường găng quyết định tiến độ bàn giao",
          "Tích hợp bộ lọc nhanh trên Ribbon: Chỉ đường găng, Chỉ Milestone, Chưa hoàn thành, Thu gọn WBS",
          "Kéo-pan, phóng to/thu nhỏ mượt mà và tự động căn bố cục sơ đồ mạng khoa học",
        ],
        image: "assets/fxeeproject-pert.png",
        imageCaption:
          "Ảnh chụp thực tế FXEEPROJECT v1.0.9 — Sơ đồ mạng PERT hiển thị đường găng đỏ, quan hệ logic FS/SS và Minimap góc phải",
      },
      {
        badge: "Quản lý Tài nguyên & San bằng tải (Resource Leveling)",
        title: "Bảng Tài Nguyên & Biểu đồ huy động theo Unit/ngày, Giờ/ngày & % Tải",
        description:
          "Khai báo đầy đủ đội nhóm nhân công, máy thi công với định mức tối đa (Max Units) và đơn giá/ngày để tự tính tổng giờ, chi phí dự kiến và đỉnh huy động. Biểu đồ Resource Graph phía dưới hiển thị trực quan biểu đồ huy động từng ngày kèm đường đỏ định mức tối đa và nút San bằng tải (Level) tự động xử lý vượt tải.",
        bullets: [
          "Chuyển đổi tức thì 3 chế độ biểu đồ Tài nguyên: Unit / ngày, Giờ / ngày và % Tải",
          "Cảnh báo ngay trạng thái vượt định mức (Overallocated) và hỗ trợ San bằng tải theo độ ưu tiên",
          "Đồng bộ 2 chiều giữa ô Tài nguyên trên bảng Gantt với Bảng Tài Nguyên (Resource Sheet)",
        ],
        image: "assets/fxeeproject-resource.png",
        imageCaption:
          "Ảnh chụp thực tế FXEEPROJECT v1.0.9 — Bảng Tài Nguyên (Resource Sheet) & Biểu đồ huy động theo Unit/ngày",
      },
      {
        badge: "Báo cáo EVM, Biểu đồ S-Curve & Kiểm định DCMA 14-Point",
        title: "Đo lường sức khỏe tiến độ & chi phí chuẩn quốc tế + Xuất Vector PDF A4–A0",
        description:
          "Thẻ Báo cáo & EVM tự động tổng hợp trọn bộ chỉ số quản trị dự án chuyên sâu: Tổng ngân sách (BAC), Giá trị kế hoạch (PV), Giá trị thu được (EV), Chỉ số tiến độ (SPI), Chỉ số chi phí (CPI), Dự báo hoàn thành (EAC) cùng biểu đồ chữ S (S-Curve) trực quan và bảng kiểm định chất lượng tiến độ chuẩn DCMA 14-Point.",
        bullets: [
          "Kiểm tra tự động 14 tiêu chí chất lượng tiến độ DCMA (công tác thiếu liên kết, Lag/Lead, ràng buộc cứng, Float lớn...)",
          "Xuất bản vẽ tiến độ Vector PDF khổ A4–A0 sạch 100%, tùy chỉnh Header/Footer có Logo, in theo khoảng ngày & chèn khối Ký tên 4 bên ở trang cuối",
          "Xuất báo cáo Excel 3 Sheet đầy đủ và xuất ngược định dạng chuẩn MSPDI XML chỉ với 1 cú bấm",
        ],
        image: "assets/fxeeproject-evm.png",
        imageCaption:
          "Ảnh chụp thực tế FXEEPROJECT v1.0.9 — Dashboard Báo cáo EVM, Biểu đồ chữ S (S-Curve) & Kiểm định chất lượng DCMA 14-Point",
      },
    ],
    extraCapabilities: [
      {
        title: "In & Xuất PDF A4–A0 chuẩn hồ sơ thi công",
        desc: "Hỗ trợ chọn khoảng thời gian in (Date Range), lùi lề mm 4 cạnh, Header/Footer có Logo, khối Ký tên 4 bên ở trang cuối và Xem trước Zoom 20–300%.",
      },
      {
        title: "Kết nối BOQ & Cầu 4D BIM/CAD",
        desc: "Tích hợp tab FXEE BIM / BOQ tự tính thời lượng từ khối lượng và cầu WebSocket cục bộ sẵn sàng liên thông với FXEECAD & FXEE3D.",
      },
      {
        title: "Tự động cập nhật 1-Click & Song ngữ",
        desc: "Hỗ trợ giao diện Sáng/Tối, song ngữ Việt–Anh, phím tắt Ctrl+K Command Palette và tự kiểm tra cập nhật đồng bộ hệ sinh thái FXEE.",
      },
    ],
    downloads: [
      {
        label: "Bộ cài FXEEPROJECT v1.0.9 (Windows 64-bit — Mới nhất)",
        platform: "Windows 10/11",
        format: "FXEEProject Setup 1.0.9.exe",
        size: "119.5 MB",
        url: "https://drive.google.com/file/d/1prJ3slQGe_Zplkg-4bhbUC7jrYmeBAnZ/view?usp=sharing",
        primary: true,
      },
    ],
    changelog: [
      "v1.0.9 (31/12/2026) — Cố định hoàn toàn thanh ngăn bảng dữ liệu & Timeline (lưu vị trí thanh ngăn, độ rộng cột & cuộn) và bổ sung nút Khóa / Mở khóa thanh ngăn.",
      "v1.0.8 (31/12/2026) — Giải mã đầy đủ Tracking Gantt trên file .mpp thực tế, chọn nhiều dòng + menu chuột phải, Format Painter, tab Định dạng giống MS Project & biểu đồ Tài nguyên theo Unit/ngày.",
      "v1.0.7 (31/12/2026) — Bảo toàn 100% định dạng gốc từ MS Project .mpp (RTF Header/Footer tiếng Việt, Logo nhúng, Font, màu dòng, thanh Bar 5 vị trí) & Zoom Timeline mượt 6 mức.",
      "v1.0.4 (30/12/2026) — Bổ sung khối Chữ ký & đóng dấu 1–5 bên ở đáy trang cuối khi in/xuất Vector PDF A4–A0 cùng tính năng tự động cập nhật 1-Click.",
    ],
  },
];
