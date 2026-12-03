/**
 * ============================================================================
 * FILE DỮ LIỆU PORTFOLIO — TRỊNH KHÁNH LINH (BRAND EXECUTIVE)
 * ============================================================================
 * MẸO HIGHLIGHT CON SỐ KẾT QUẢ:
 * - Bọc bất kỳ con số hoặc từ khóa nào trong **...** để tự động highlight nổi bật!
 *   Ví dụ: "Đạt **19,3N view organic** trong **2 tháng**."
 * - Muốn thêm video/TVC sau này vào mục "05. Sản xuất nội dung", chỉ cần kéo xuống
 *   mục `subTabs` của vai trò số 05 và thêm file từ thư mục `assets/`.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // 1. PROFILE CÁ NHÂN (HERO)
  profile: {
    brandMark: "Khánh Linh.",
    fullName: "Trịnh Khánh Linh",
    targetRole: "Brand Executive",
    eyebrow: "PORTFOLIO • BRAND & CONTENT MARKETING",
    heroHeadline: [
      "Xây dựng thương hiệu bằng tư duy chiến lược",
      "& trải nghiệm khách hàng."
    ],
    heroSubheadline:
      "Theo đuổi sứ mệnh kết nối và tạo ra giá trị với cốt lõi “lấy khách hàng làm trung tâm”, chú trọng trải nghiệm khách hàng tại mọi điểm chạm từ Content đến Brand Marketing.",
    philosophy: "“Work hard to get good, then work harder to get better.”",
    hashtag: "#Human_centric",
    availability: "Sẵn sàng cho vị trí Brand Executive",
    location: "Đại Mỗ, Hà Nội",
    email: "khanhlinh.tr42@gmail.com",
    phone: "0968830511",
    avatarImage: "assets/avt-3.png",
    cvLink: "assets/CV-Trinh-Khanh-Linh.pdf"
  },

  // 2. CÁC DỰ ÁN ĐÃ THỰC HIỆN (Gần nhất -> Lâu nhất)
  // Hiển thị bên ngoài: 1 ảnh thumbnail to + Tên dự án. Click vào mở toàn bộ chi tiết.
  projects: [
    {
      id: "ofelia-yummy-balm-blush",
      order: "01",
      cardBadge: "OFÉLIA • 09/2026 – 11/2026",
      period: "09/2026 – 11/2026",
      company: "OFÉLIA",
      client: "OFÉLIA — Yummy Balm Blush & Pop-up Store",
      title: "Ra mắt SP Yummy Balm Blush & Pop-up Store — OFÉLIA",
      coverImage: "assets/event-ofelia-popup.jpg",
      shortSummary:
        "Tham gia phát triển hình ảnh ra mắt **Yummy Balm Blush**, phối hợp tổ chức **Pop-up Store** quy tụ **KOCs & hơn 300 người đăng ký**, đồng bộ hình ảnh sàn TMĐT và quay dựng video Social Media.",
      categoryLabel: "Brand Marketing",
      role: "Brand Marketing",
      pastelTheme: "rose",
      tags: ["Product Launch", "Pop-up Store 300+ đăng ký", "TMĐT Visual", "KOCs"],
      externalLinks: [
        { label: "Xem bài viết sự kiện Pop-up trên Instagram ↗", url: "https://www.instagram.com/p/DeRFK7cETmU/?img_index=8" }
      ],
      overview: {
        context:
          "OFÉLIA triển khai chiến dịch ra mắt dòng má hồng kem mới **Yummy Balm Blush** kết hợp mô hình **Pop-up Store (Tiệm bánh SugarL!m)** mở bán giới hạn 03 ngày tại Hà Nội nhằm tạo điểm chạm trải nghiệm thực tế bùng nổ cho giới trẻ.",
        objective:
          "Xây dựng hình ảnh nhận diện ngọt ngào, nhất quán cho sản phẩm mới trên cả sàn TMĐT lẫn không gian sự kiện offline, thu hút KOCs và khách hàng đến trải nghiệm trực tiếp.",
        myRole: [
          "Tham gia **phát triển hình ảnh cho sản phẩm mới** Yummy Balm Blush & nghiên cứu sản phẩm mới.",
          "Phối hợp tổ chức **sự kiện ra mắt sản phẩm mới và Pop-up Event** có sự tham gia của các **KOCs** và **hơn 300 người đăng ký**.",
          "Thiết kế hình ảnh trên **sàn TMĐT** bao gồm banner chiến dịch, ảnh SKU sản phẩm, background livestream,...",
          "Trực tiếp **quay dựng video Social Media** lan tỏa không khí sự kiện và trải nghiệm sản phẩm."
        ]
      },
      process: [
        {
          step: "01",
          title: "Phát triển hình ảnh sản phẩm mới & đồng bộ gian hàng TMĐT",
          description:
            "Xây dựng hệ thống hình ảnh ra mắt **Yummy Balm Blush** đồng nhất trên các sàn TMĐT (banner, ảnh SKU sản phẩm, background livestream) bám sát tinh thần trẻ trung, ngọt ngào của chiến dịch."
        },
        {
          step: "02",
          title: "Phối hợp tổ chức Pop-up Store & Kết nối KOCs",
          description:
            "Tham gia điều phối sự kiện **Pop-up Store (Tiệm bánh SugarL!m — 09–11/10/2026)** tại Hà Nội, thu hút đông đảo **KOCs** đến check-in trải nghiệm và ghi nhận **hơn 300 người đăng ký**."
        },
        {
          step: "03",
          title: "Quay dựng Video Social Media lan tỏa chiến dịch",
          description:
            "Sản xuất chuỗi video ngắn ghi lại trải nghiệm thực tế tại Pop-up Store và cận cảnh chất phấn **Yummy Balm Blush** để tối ưu độ phủ trên các kênh mạng xã hội."
        }
      ],
      results: [
        { value: "300+", label: "Người đăng ký tham dự sự kiện Pop-up Store ra mắt sản phẩm" },
        { value: "KOCs", label: "Thu hút dàn KOCs làm đẹp đến trải nghiệm & chia sẻ thực tế" },
        { value: "360°", label: "Đồng bộ nhận diện từ sàn TMĐT, Livestream đến không gian Pop-up" }
      ],
      gallery: [
        {
          image: "assets/event-ofelia-popup.jpg",
          tag: "Pop-up Store & KOCs",
          caption: "Sự kiện Pop-up ra mắt sản phẩm mới SugarPlum / OFÉLIA thu hút KOCs & hơn 300 người đăng ký"
        },
        {
          image: "assets/ofelia-bg-livestream.png",
          tag: "Background Livestream",
          caption: "Thiết kế Background Livestream ra mắt má hồng kem mới Yummy Balm Blush — OFÉLIA Official Store"
        },
        {
          image: "assets/ofelia-anh-2.png",
          tag: "Ảnh SKU trên gian hàng TMĐT",
          caption: "Bộ ảnh SKU bảng 7 màu Yummy Balm Blush (Jelly Blue pH Blush & 01–06) trên gian hàng TMĐT"
        },
        {
          image: "assets/ofelia-anh-1.png",
          tag: "Ảnh SKU sản phẩm",
          caption: "Ảnh SKU sản phẩm Yummy Balm Blush — “Chạm má mềm êm, ửng xinh ngọt ngào”"
        },
        {
          image: "assets/ofelia-anh-10.png",
          tag: "Banner sàn TMĐT",
          caption: "Banner chiến dịch ra mắt Yummy Balm Blush thuần chay (Ưu đãi Mua 1 Tặng 1 & Túi Tote)"
        },
        {
          image: "assets/ofelia-deal.png",
          tag: "Banner Deal sàn TMĐT",
          caption: "Banner Deal tổng hợp dòng sản phẩm OFÉLIA / SugarPlum trên sàn TMĐT"
        },
        {
          image: "assets/ofelia-dlo.png",
          tag: "Banner độc quyền TMĐT",
          caption: "Banner ưu đãi độc quyền Ngọc Kem x OFÉLIA — Son bóng dưỡng SugarPlum Delish Lip Oil"
        }
      ]
    },

    {
      id: "kolia-ai-healthtech",
      order: "02",
      cardBadge: "Kolia - Trợ lý AI chăm sóc sức khỏe",
      period: "01/2026 – 07/2026",
      company: "OSP Group",
      client: "Kolia – Trợ lý AI Chăm sóc sức khỏe",
      title: "Kolia — Trợ lý AI chăm sóc sức khỏe",
      coverImage: "assets/kolia-launch-stage-1.webp",
      shortSummary:
        "Đảm nhiệm **Brand Marketing** xuyên suốt từ cấu trúc nội dung Website/Fanpage/In-App, sự kiện Private Launch (**200+ VIP**), booking PR **20+ đầu báo lớn**, kết nối Bác sĩ/HLV (**19,3N view organic**) đến chuẩn hóa Sales Kit giúp ký **30+ nhà thuốc/tháng**.",
      categoryLabel: "Brand Marketing",
      role: "Brand Marketing Executive",
      pastelTheme: "sage",
      tags: ["Brand Launch", "PR 20+ Đầu báo", "B2B Sales Kit", "Sự kiện bệnh viện & địa phương"],
      thumbImages: [
        { src: "assets/kolia-launch-stage-1.webp", label: "Sự kiện Ra mắt Trợ lý AI Kolia" },
        { src: "assets/kolia-launch-stage-2.webp", label: "Lễ Ra mắt Kolia — 15.5.2026" }
      ],

      overview: {
        context:
          "Kolia là ứng dụng Trợ lý AI chăm sóc sức khỏe & quản lý huyết áp thuộc hệ sinh thái OSP Group. Ở giai đoạn ra mắt, thương hiệu cần đồng thời xây dựng uy tín chuyên môn y khoa với đối tác nhà thuốc/bác sĩ (B2B) và tạo niềm tin gần gũi cho người dùng cuối (B2C).",
        objective:
          "Hoàn thiện hệ thống điểm chạm số (Website, Fanpage, YouTube), tạo tiếng vang truyền thông qua sự kiện Private Launch & báo chí chính thống, đồng thời trang bị bộ công cụ bán hàng giúp mở rộng mạng lưới nhà thuốc và người dùng thực tế.",
        myRole: [
          "Lên cấu trúc nội dung **Website kolia.vn** & quản lý **Fanpage, YouTube** — giúp YouTube đạt **19,3N view organic trong 2 tháng**.",
          "Phối hợp tổ chức **Sự kiện Private Ra mắt Trợ lý AI Kolia** có sự tham dự của các **VIP đầu ngành (200+ khách mời)**, lên kịch bản vách trải nghiệm, thuyết trình & quay chụp.",
          "Booking và lên nội dung **PR trên 20+ đầu báo lớn** (VnExpress, Dân Trí, Nhân Dân, Lao Động...).",
          "Kết nối trực tiếp với **Bác sĩ, Huấn luyện viên** sản xuất chuỗi nội dung chuyên môn y khoa & vận động.",
          "Chuẩn hóa bộ tài liệu vận hành sự kiện, slide pitching, Sales Kit, POSM giúp phòng kinh doanh ký HĐ thành công với **hơn 30 nhà thuốc trong 1 tháng** & phối hợp tổ chức sự kiện tại các địa phương thu hút **300+ active users**."
        ]
      },

      // TIMELINE 5 CHẶNG CHI TIẾT CHO KOLIA
      timelineStages: [
        {
          step: "01",
          title: "Lên cấu trúc nội dung Website, Fanpage & Blog sức khỏe In-App",
          description:
            "Xây dựng cấu trúc thông điệp trên Website **kolia.vn** với slogan **“Trợ lý AI - Đồng hành cùng bạn trên hành trình chăm sóc và nâng cao sức khỏe”**, quản lý nội dung **Fanpage Facebook Kolia** và phát triển hệ thống **Blog / Video sức khỏe ngay trong ứng dụng (In-App)**.",
          links: [
            { label: "Xem Website kolia.vn ↗", url: "https://kolia.vn" },
            { label: "Xem Fanpage Kolia ↗", url: "https://www.facebook.com/kolia.trolyaichamsocsuckhoe" }
          ],
          images: [
            { src: "assets/kolia-15.png", caption: "Cấu trúc nội dung & giao diện Website kolia.vn" },
            { src: "assets/kolia-facebook-content.jpg", caption: "Hệ thống nội dung truyền thông trên Fanpage Facebook Kolia" },
            { src: "assets/kolia-inapp-content.jpg", caption: "Nội dung Blog & Video sức khỏe In-App trên ứng dụng Kolia" }
          ]
        },
        {
          step: "02",
          title: "Sự kiện Ra mắt Trợ Lý AI Kolia – Chăm sóc sức khỏe Huyết áp",
          description:
            "Lên kịch bản nội dung **vách trải nghiệm tương tác**, bài thuyết trình sản phẩm, kịch bản quay chụp và phối hợp điều phối sự kiện Private Launch quy tụ **hơn 200 khách mời & VIP đầu ngành**.",
          youtubeEmbed: {
            embedUrl: "https://www.youtube.com/embed/Kw0wmpbV_jY",
            watchUrl: "https://www.youtube.com/watch?v=Kw0wmpbV_jY",
            caption: "Video Recap Sự kiện Ra mắt Trợ Lý AI Kolia – Chăm sóc sức khỏe Huyết áp"
          },
          images: [
            { src: "assets/kolia-21.png", caption: "Khu vực vách trải nghiệm thu hút đông đảo khách mời trải nghiệm thực tế" },
            { src: "assets/kolia-20.png", caption: "Dấu mốc sự kiện ra mắt cùng các chuyên gia & đối tác y tế đầu ngành" },
            { src: "assets/kolia-22.png", caption: "Khách mời tương tác trực tiếp với ứng dụng Kolia tại sự kiện" }
          ]
        },
        {
          step: "03",
          title: "Booking PR trên 20+ đầu báo lớn",
          description:
            "Biên tập nội dung truyền thông báo chí và triển khai booking phủ sóng đồng loạt trên **20+ đầu báo uy tín** (VTV Online, VnExpress, Dân Trí, Thanh Niên, Sức khỏe & Đời sống, Nhân Dân, Lao Động, Tiền Phong, CafeBiz...), củng cố mạnh mẽ độ tin cậy thương hiệu.",
          images: [
            { src: "assets/kolia-press-logos.jpg", caption: "Báo chí nói gì về Kolia — Phủ sóng hơn 20 đầu báo lớn uy tín" }
          ]
        },
        {
          step: "04",
          title: "Kết nối Bác sĩ, Huấn luyện viên tạo nội dung chuyên môn",
          description:
            "Trực tiếp làm việc cùng đội ngũ **ThS.BS và HLV** để xây dựng chuỗi video giải đáp bệnh lý huyết áp & bài tập tại nhà — giúp kênh YouTube đạt **19,3N view organic chỉ trong 2 tháng**.",
          images: [
            { src: "assets/kolia-17.png", caption: "Chuỗi video chuyên môn kết nối Bác sĩ & HLV đạt 19,3N view organic" }
          ]
        },
        {
          step: "05",
          title: "Phối hợp tổ chức sự kiện tại các bệnh viện và địa phương",
          description:
            "Chuẩn hóa bộ tài liệu vận hành sự kiện, Sales Kit, POSM (giúp kinh doanh ký **30+ nhà thuốc trong 1 tháng**) và phối hợp tổ chức chuỗi sự kiện tại **các bệnh viện & địa phương** thu hút **hơn 300 active users & 20+ bác sĩ**.",
          images: [
            { src: "assets/kolia-18.png", caption: "Lễ khởi động Phụ nữ tiên phong chuyển đổi số tại địa phương" },
            { src: "assets/kolia-16.png", caption: "Hoạt động đồng hành chăm sóc sức khỏe huyết áp cùng cộng đồng" },
            { src: "assets/kolia-19.png", caption: "Hội thảo chuyên môn tại bệnh viện kết nối đội ngũ y bác sĩ" }
          ]
        }
      ],

      results: [
        { value: "30+", label: "Nhà thuốc ký hợp đồng thành công chỉ trong 1 tháng" },
        { value: "19,3N", label: "Lượt xem organic trên YouTube trong 2 tháng" },
        { value: "20+", label: "Đầu báo lớn đưa tin sự kiện ra mắt thương hiệu" },
        { value: "200+", label: "Khách mời VIP đầu ngành tham dự Private Launch" },
        { value: "300+", label: "Active users & 20+ bác sĩ kết nối qua sự kiện địa phương" }
      ],
      gallery: []
    },

    {
      id: "elprairie-hoa-hau-bim-he",
      order: "03",
      cardBadge: "Elprairie • 03/2023 – 05/2025",
      period: "03/2023 – 05/2025",
      company: "VAT Group",
      client: "Elprairie Việt Nam (Tã bỉm Hàn Quốc)",
      title: "Elprairie — Big Idea “Hoa Hậu Bỉm Hè”",
      coverImage: "assets/brand-edit-25.png",
      shortSummary:
        "Định vị Elprairie Air-Thin thành **“Hoa Hậu Bỉm Hè”**, tự thiết kế **100% ấn phẩm truyền thông**, đạt **121,2K lượt xem (+108,3%)** & **+125,2% lượt click** trong 28 ngày, đồng thời triển khai sự kiện **Vietbaby Fair**.",
      categoryLabel: "Brand & Content Marketing",
      role: "Marketing Executive",
      pastelTheme: "sky",
      tags: ["Big Idea", "100% Tự thiết kế", "+108,3% Views", "Vietbaby Fair"],
      thumbImages: [
        { src: "assets/brand-edit-25.png", label: "Bộ Key Visual 100% tự thiết kế" },
        { src: "assets/brand-edit-26.png", label: "Tăng trưởng 121,2K views (+108,3%)" }
      ],

      overview: {
        context:
          "Giữa thị trường tã bỉm mùa hè cạnh tranh cao, Elprairie cần một danh xưng dễ nhớ để bật lên ưu điểm kỹ thuật của Air-Thin (**siêu mỏng 1mm–1.56mm**, **100.000 lỗ thoáng khí**, **hạ nhiệt -4°C**, **thấm hút 7s/100ml**).",
        objective:
          "Đưa Elprairie Air-Thin vào Top-of-Mind bỉm hè của mẹ bỉm Việt, tăng trưởng tương tác & chuyển đổi click về gian hàng ShopeeMall/LazMall, và tạo trải nghiệm trực tiếp tại triển lãm Vietbaby Fair.",
        myRole: [
          "Phát triển Big Idea **#HoaHậuBỉmHè** & phân tách định vị rõ nét cho 3 dòng sản phẩm (**Air-Thin, Air-Wing, Air-Feel**).",
          "Tự thiết kế **100% Key Visual** và toàn bộ ấn phẩm truyền thông cho chiến dịch ra mắt.",
          "Lên kế hoạch ra mắt phiên bản mới, viết kịch bản video/TVC, booking KOC và kéo chuyển đổi về sàn TMĐT giúp lượt xem đạt **121,2K (+108,3%)** & click tăng **+125,2%**.",
          "Tham gia tổ chức sự kiện **Triển lãm Vietbaby Fair**, hội thảo lớp Tiền sản tại Vinmec: viết kịch bản phỏng vấn đại diện Elprairie Hàn Quốc (**3,3K views**), video recap (**1,5K views**) và tổ chức minigame offline."
        ]
      },
      process: [
        {
          step: "01",
          featured: true,
          badge: "BIG IDEA NỔI BẬT",
          title: "Sáng tạo Big Idea “Hoa Hậu Bỉm Hè” & Hệ thống USP 3 dòng sản phẩm",
          description:
            "Đặt định vị mang tính biểu tượng **“Hoa Hậu Bỉm Hè”** biến thông số kỹ thuật khô khan (**siêu mỏng 1mm–1.56mm, 100.000 lỗ thoáng khí, hạ nhiệt tức thì -4°C, thấm hút 7s/100ml**) thành lợi ích dễ nhớ, đưa **Air-Thin** vào Top-of-Mind bỉm hè của mẹ bỉm Việt — song song phân tách rõ định vị cho **Air-Wing** (Chống tràn đêm x3) và **Air-Feel** (Êm mềm như mây cho da nhạy cảm)."
        },
        {
          step: "02",
          title: "Tự thiết kế 100% ấn phẩm & Kích hoạt chiến dịch Digital",
          description:
            "Trực tiếp thiết kế trọn bộ Key Visual, ảnh so sánh cải tiến và triển khai bài viết ra mắt kết hợp link ShopeeMall/LazMall — đẩy lượt xem lên **121,2K (+108,3%)** và tương tác tăng **+144,9%** trong 28 ngày."
        },
        {
          step: "03",
          title: "Tổ chức hoạt động Offline tại Vietbaby Fair & Video Phỏng vấn",
          description:
            "Tổ chức minigame vòng quay & check-in nhận quà tại gian hàng, thực hiện chuỗi video phỏng vấn đại diện nhãn hàng Elprairie Hàn Quốc (**3,3K lượt phát**), review mẹ bỉm và recap sự kiện."
        }
      ],
      results: [
        { value: "121,2K", label: "Lượt xem nội dung trong 28 ngày (+108,3%)" },
        { value: "45,6K", label: "Người tiếp cận tự nhiên & chiến dịch (+29,6%)" },
        { value: "+125,2%", label: "Tăng trưởng lượt click vào liên kết gian hàng (1,3K clicks)" },
        { value: "+144,9%", label: "Tăng trưởng lượt tương tác trực tiếp với nội dung" },
        { value: "3,3K", label: "Lượt xem video phỏng vấn đại diện Elprairie Hàn Quốc" }
      ],
      gallery: [
        {
          image: "assets/brand-edit-25.png",
          tag: "Tự thiết kế 100%",
          caption: "Bộ Key Visual & ấn phẩm 3 dòng sản phẩm Air-Thin, Air-Wing, Air-Feel"
        },
        {
          image: "assets/brand-edit-26.png",
          tag: "Kết quả Digital 28 ngày",
          caption: "Bài viết ra mắt Air-Thin phiên bản mới & chỉ số tăng trưởng 121,2K views"
        },
        {
          image: "assets/event-vietbaby.png",
          tag: "Sự kiện Vietbaby Fair 2024",
          caption: "Minigame check-in, phỏng vấn đại diện Elprairie Hàn Quốc & video recap"
        },
        {
          image: "assets/elprairie-tvc.png",
          tag: "Nội dung Video & TVC",
          caption: "Chuỗi nội dung video giải quyết nỗi lo tràn bỉm đêm cho mẹ bỉm"
        }
      ]
    },

    {
      id: "nabizam-bim-noi-dia-han",
      order: "04",
      cardBadge: "Nabizam • 2023 – 2025",
      period: "03/2023 – 05/2025",
      company: "VAT Group",
      client: "Nabizam Việt Nam (Bỉm nội địa Hàn Quốc)",
      title: "Định vị thương hiệu Bỉm nội địa Hàn Nabizam",
      coverImage: "assets/brand-edit-14.png",
      shortSummary:
        "Triển khai đồng bộ chuỗi **TVC ra mắt sản phẩm mới**, nâng cấp **hình ảnh ấn phẩm & gian hàng TMĐT** giúp giữ vững **Top doanh số Shopee nhiều tháng năm 2023**, tăng mật độ **Reels** và đẩy **SEO Website lên Top 1–2 Google**.",
      categoryLabel: "Brand Positioning & Growth",
      role: "Marketing Executive",
      pastelTheme: "peach",
      tags: ["Top Shopee 2023", "SEO Top 1–2 Google", "TVC & Reels", "TMĐT Visual"],
      overview: {
        context:
          "Thị trường bỉm Hàn Quốc tại Việt Nam có nhiều dòng sản phẩm dễ gây nhầm lẫn giữa “bỉm nội địa Hàn” và “bỉm nghiên cứu/gia công”. Nabizam cần khẳng định rõ định vị **Bỉm nội địa Hàn chuẩn chất lượng quốc tế** đồng thời duy trì lợi thế chuyển đổi mạnh trên sàn TMĐT Shopee.",
        objective:
          "Chuẩn hóa toàn diện hình ảnh thương hiệu từ TVC, ấn phẩm social, mật độ video Reels đến giao diện gian hàng TMĐT; chiếm lĩnh thứ hạng tìm kiếm tự nhiên (SEO) trên Google và giữ vững Top doanh số trên Shopee.",
        myRole: [
          "Thực hiện **chuỗi TVC ra mắt sản phẩm mới** (Nabizam Signature, Nabizam UltraThin 4 mùa, bỉm đêm chống tràn).",
          "Cải thiện đồng bộ **hình ảnh các ấn phẩm truyền thông** và **hình ảnh trên gian hàng TMĐT** — góp phần **giữ vững Top doanh số trên Shopee trong nhiều tháng năm 2023**.",
          "Tăng mật độ sản xuất **Reels / TikTok** thực tế cho kênh `@nabizamofficial` (**4.371 followers**).",
          "Đẩy mạnh **Content SEO Website**, đưa bài viết chuyên môn lên **Top 1 & Top 2 Google Search** từ khóa **“bỉm nội địa Hàn”** và **Top 2** từ khóa **“bỉm Hàn”** (xuất hiện trên Google AI Overview)."
        ]
      },
      process: [
        {
          step: "01",
          title: "Thực hiện chuỗi TVC ra mắt sản phẩm mới",
          description:
            "Lên kịch bản và triển khai chuỗi TVC đánh trúng nỗi lo mẹ bỉm (**Nabizam Signature mới**, **Hiệp sĩ chống tràn mỗi đêm**, **Bụng to đùi ếch chẳng lo**) giúp nổi bật ưu điểm co giãn, thoáng khí và thấm hút vượt trội."
        },
        {
          step: "02",
          title: "Cải thiện hình ảnh ấn phẩm & giao diện gian hàng TMĐT (Shopee)",
          description:
            "Nâng cấp toàn diện Key Visual (**Tã bỉm 4 mùa**, **Chứng nhận quốc tế Dermatest / KTR / SGS**) và tối ưu bộ hình ảnh trên gian hàng TMĐT, giúp tăng tỷ lệ chuyển đổi và **giữ vững Top doanh số trên Shopee trong nhiều tháng năm 2023**."
        },
        {
          step: "03",
          title: "Tăng mật độ Reels & Đẩy mạnh Content SEO Website",
          description:
            "Đẩy mạnh tần suất video Reels/TikTok review trực quan kết hợp viết bài SEO giải đáp chuyên sâu (“Phân biệt khái niệm Bỉm nội địa Hàn...”, “Top 05 loại Bỉm Hàn Quốc tốt nhất”) — đạt **Top 1 & Top 2 Google Search** từ khóa **“bỉm nội địa Hàn”** và **Top 2** từ khóa **“bỉm Hàn”** (kiểm chứng 25/07/2025)."
        }
      ],
      results: [
        { value: "Top Shopee", label: "Giữ vững Top doanh số trên Shopee trong nhiều tháng năm 2023" },
        { value: "Top 1 & 2", label: "Google Search từ khóa “bỉm nội địa Hàn” (25/07/2025)" },
        { value: "Top 2", label: "Google Search từ khóa “bỉm Hàn” + trích dẫn Google AI Overview" },
        { value: "4.371", label: "Người theo dõi tự nhiên kênh TikTok @nabizamofficial" }
      ],
      featuredVideo: {
        src: "assets/tvc-nabizam-signature.mp4",
        caption: "TVC ra mắt Nabizam Signature mới — Bí kíp cho bé ngủ ngon"
      },
      gallery: [
        {
          image: "assets/seo-google.png",
          tag: "SEO Website Top 1 & Top 2 Google",
          caption: "Bài viết giữ Top 1 & Top 2 từ khóa “bỉm nội địa Hàn” và Top 2 từ khóa “bỉm Hàn” (Search 25/07/2025)"
        },
        {
          image: "assets/brand-edit-14.png",
          tag: "Nâng cấp Key Visual & Gian hàng TMĐT",
          caption: "Ấn phẩm ra mắt Tã bỉm 4 mùa Nabizam UltraThin tối ưu chuyển đổi trên Shopee"
        },
        {
          image: "assets/brand-edit-10.png",
          tag: "Định vị Bỉm nội địa Hàn chuẩn Quốc tế",
          caption: "Truyền thông bộ 4 chứng nhận an toàn quốc tế (Dermatest, KTR, Ellead, SGS)"
        },
        {
          image: "assets/brand-edit-8.png",
          tag: "Ấn phẩm Social & TMĐT",
          caption: "Bộ hình ảnh Nabizam UltraThin nâng cấp đồng bộ nhận diện thương hiệu"
        }
      ]
    },

    {
      id: "momo-imc-dat-lich-kham",
      order: "05",
      cardBadge: "Case Study • IMC Plan",
      isCaseStudyPdfOnly: true,
      period: "Case Study",
      company: "Hoạch định Chiến lược",
      client: "MoMo – Tính năng “Đặt Lịch Khám”",
      title: "Case Study: Tạo IMC Plan cho tính năng Đặt lịch khám trên MOMO",
      coverImage: "assets/momo-imc.png",
      shortSummary:
        "Bài toán hoạch định kế hoạch Truyền thông Tích hợp (**IMC Plan**) cho tính năng **Đặt lịch khám** trên ứng dụng MoMo — từ phân tích bối cảnh, Consumer Insight (**Truth – Tension – Motivation**), Big Idea đến kế hoạch triển khai đa giai đoạn.",
      categoryLabel: "Brand Strategy & IMC Plan",
      role: "Brand Strategist / IMC Planner",
      pastelTheme: "lavender",
      tags: ["IMC Plan", "Consumer Insight", "Big Idea", "PDF Đầy đủ"],
      thumbImages: [
        { src: "assets/momo-imc.png", label: "IMC Plan — Đặt lịch khám trên MoMo" }
      ],
      pdfDocument: {
        src: "assets/momo-imc-plan.pdf",
        title: "MKT in Action — IMC Plan tính năng Đặt lịch khám trên MoMo (PDF)"
      },
      overview: {
        context:
          "Người trẻ Việt Nam (25–45 tuổi) quen dùng MoMo thanh toán hàng ngày nhưng chưa quen sử dụng tính năng “Đặt lịch khám” cho cha mẹ vì vẫn giữ thói quen xếp hàng truyền thống hoặc e ngại thao tác đặt lịch trực tuyến.",
        objective:
          "Chuyển hóa tính năng tiện ích thành hành động thể hiện lòng hiếu thảo thời hiện đại (“Thương cha mẹ, đừng để họ chờ — Thương là đặt trước qua MoMo”), thúc đẩy nhận biết, dùng thử và lan tỏa thói quen đặt lịch khám qua MoMo.",
        myRole: []
      },
      process: [],
      results: [],
      gallery: []
    }
  ],

  // 4. CÁC VAI TRÒ ĐÃ ĐẢM NHIỆM (6 vai trò — mục 05 có 3 tab con rõ ràng)
  rolesPerformed: [
    {
      number: "01",
      title: "Lên Content Plan",
      tone: "rose",
      metricBadge: "5 Dòng sản phẩm • Đa kênh Social",
      summary:
        "Nghiên cứu đối tượng mục tiêu, hành trình khách hàng và insight theo từng persona để lập Content Plan hàng tháng cho **5 dòng sản phẩm**, liên tục đo lường và tối ưu hiệu suất theo số liệu.",
      highlights: [
        "Cân đối tuyến nội dung giáo dục, chứng nhận an toàn quốc tế, tính năng sản phẩm & bắt trend theo mùa.",
        "Điều phối tiến độ đồng bộ giữa bài viết, thiết kế hình ảnh và sản xuất Reels/Video."
      ],
      media: [
        { type: "image", src: "assets/content-plan.png", caption: "Bảng Content Plan chi tiết hàng tháng cho các dòng sản phẩm" },
        { type: "image", src: "assets/brand-edit-26.png", caption: "Triển khai đúng kế hoạch đạt 121,2K views (+108,3%) trong 28 ngày" }
      ]
    },
    {
      number: "02",
      title: "Xây kênh YouTube / TikTok",
      tone: "sage",
      metricBadge: "",
      summary:
        "Định hướng tuyến nội dung video ngắn, viết kịch bản quay/chụp, kết nối Bác sĩ/HLV và trực tiếp edit video giúp tăng trưởng organic trên **YouTube & TikTok**.",
      highlights: [
        "Kênh YouTube Kolia đạt **19,3N view organic trong 2 tháng** nhờ chuỗi nội dung cùng Bác sĩ & HLV.",
        "Phát triển TikTok **@HiuVivu (65K followers)** tại Res Media & **@nabizamofficial (4.371 followers)** tại VAT Group."
      ],
      media: [
        { type: "image", src: "assets/xay-kenh-overview.jpg", caption: "Viết kịch bản, edit video & xây kênh TikTok @nabizamofficial (4.371 followers) và YouTube Haway Baby" },
        { type: "image", src: "assets/kolia-17.png", caption: "Kênh YouTube Kolia đạt 19,3N lượt xem tự nhiên trong 2 tháng" }
      ]
    },
    {
      number: "03",
      title: "SEO Website",
      tone: "sky",
      metricBadge: "Top 1 & Top 2 Google Search",
      summary:
        "Nghiên cứu từ khóa tìm kiếm, xây dựng cấu trúc nội dung Website/Landing Page và triển khai bài viết chuyên sâu giúp thương hiệu lên **Top 1 & Top 2 Google** tự nhiên.",
      highlights: [
        "Bài viết đạt **Top 1 & Top 2 Google** từ khóa “bỉm nội địa Hàn” và **Top 2** “bỉm Hàn” (xuất hiện trên Google AI Overview).",
        "Lên cấu trúc nội dung Website **kolia.vn** và phối hợp thiết kế Landing Page cho nhiều đối tượng khách hàng."
      ],
      media: [
        { type: "image", src: "assets/seo-google.png", caption: "Kết quả Top 1 & Top 2 Google Search từ khóa “bỉm nội địa Hàn” & “bỉm Hàn”" },
        { type: "image", src: "assets/kolia-15.png", caption: "Cấu trúc nội dung & ý tưởng giao diện Website kolia.vn" }
      ]
    },
    {
      number: "04",
      title: "Điều phối sự kiện",
      tone: "peach",
      metricBadge: "Pop-up 300+ đăng ký • Private Launch 200+ VIP",
      summary:
        "Chuẩn hóa bộ tài liệu vận hành sự kiện, lên kịch bản vách trải nghiệm, kịch bản phỏng vấn/quay chụp, tổ chức minigame offline và chuẩn bị PR báo chí sau sự kiện.",
      highlights: [
        "Phối hợp tổ chức sự kiện ra mắt sản phẩm & Pop-up event **SugarPlum / OFÉLIA (KOCs & 300+ người đăng ký)**, Private Launch **Kolia AI (200+ VIP, 20+ đầu báo)**.",
        "Triển khai gian hàng **Triển lãm Vietbaby Fair**, Hội thảo lớp Tiền sản tại Vinmec và các sự kiện cộng đồng (**300+ users**)."
      ],
      media: [
        {
          type: "image",
          src: "assets/event-ofelia-popup.jpg",
          caption: "Sự kiện Pop-up ra mắt sản phẩm mới SugarPlum / OFÉLIA (KOCs & 300+ người đăng ký)",
          linkUrl: "https://www.instagram.com/p/DeRFK7cETmU/?img_index=8",
          linkLabel: "Xem bài viết trên Instagram ↗"
        },
        { type: "image", src: "assets/event-vietbaby.png", caption: "Tổ chức minigame, phỏng vấn đại diện Hàn Quốc & recap Vietbaby Fair" },
        { type: "image", src: "assets/kolia-22.png", caption: "Điều phối khu vực vách trải nghiệm tương tác tại sự kiện Kolia AI" }
      ]
    },
    {
      number: "05",
      title: "Sản xuất nội dung",
      tone: "lavender",
      metricBadge: "Ảnh tự thiết kế • Video tự edit • TVC",
      summary:
        "Chủ động triển khai trọn gói nội dung đa định dạng — từ **tự thiết kế ấn phẩm truyền thông**, **quay dựng & edit video Social Media**, đến **viết kịch bản & thực hiện TVC sản phẩm**.",
      highlights: [
        "Sử dụng thành thạo **Photoshop, Canva, CapCut** kết hợp AI (**Claude, Gemini**) tối ưu tốc độ và chất lượng sản xuất.",
        "Trực tiếp đảm nhiệm từ khâu viết bài, thiết kế ảnh sàn TMĐT (banner, SKU, background livestream) đến hậu kỳ video."
      ],
      // 3 MỤC CON (TABS) THEO ĐÚNG YÊU CẦU
      subTabs: [
        {
          id: "self-designed",
          label: "01. Ảnh tôi tự thiết kế",
          note: "Trọn bộ ấn phẩm Key Visual, Background Livestream, Ảnh SKU & Banner sàn TMĐT tự thiết kế cho OFÉLIA, Elprairie & Nabizam.",
          items: [
            { type: "image", src: "assets/ofelia-bg-livestream.png", caption: "OFÉLIA — Background Livestream ra mắt Yummy Balm Blush" },
            { type: "image", src: "assets/ofelia-anh-2.png", caption: "OFÉLIA — Ảnh SKU bảng màu Yummy Balm Blush trên gian hàng TMĐT" },
            { type: "image", src: "assets/ofelia-anh-1.png", caption: "OFÉLIA — Ảnh SKU sản phẩm Yummy Balm Blush (Cute Attack 05)" },
            { type: "image", src: "assets/ofelia-anh-10.png", caption: "OFÉLIA — Banner sàn TMĐT ra mắt má kem balm thuần chay" },
            { type: "image", src: "assets/ofelia-deal.png", caption: "OFÉLIA — Banner Deal bộ sản phẩm trên sàn TMĐT" },
            { type: "image", src: "assets/ofelia-dlo.png", caption: "OFÉLIA — Banner độc quyền Ngọc Kem x OFÉLIA (Delish Lip Oil)" },
            { type: "image", src: "assets/brand-edit-25.png", caption: "Elprairie — Bộ Key Visual 3 dòng Air-Thin, Air-Wing, Air-Feel" },
            { type: "image", src: "assets/brand-edit-14.png", caption: "Nabizam — Ấn phẩm ra mắt Tã bỉm 4 mùa" },
            { type: "image", src: "assets/brand-edit-8.png", caption: "Nabizam — Key Visual Ultra Thin “Có gì mà HOT vậy?”" },
            { type: "image", src: "assets/brand-edit-9.png", caption: "Nabizam — Hành trình chăm con từ 1 chiếc bỉm tốt" },
            { type: "image", src: "assets/brand-edit-10.png", caption: "Nabizam — Infographic chứng nhận an toàn quốc tế" },
            { type: "image", src: "assets/brand-edit-26.png", caption: "Elprairie — Chuỗi ảnh ra mắt Air-Thin phiên bản mới" }
          ]
        },
        {
          id: "self-edited-videos",
          label: "02. Video tôi tự edit",
          aiSkillBanner: {
            badge: "AI AUTOMATION SKILL",
            title: "Edit Video tự động hóa bằng Claude AI & CapCut",
            description:
              "Ứng dụng **Claude AI kết hợp CapCut** để tự động hóa quy trình dựng video: bóc tách kịch bản, cắt nhịp nói vấp/khoảng lặng, sắp xếp B-roll, đồng bộ phụ đề chuẩn Safe Zone, hiệu ứng chữ & SFX — giúp rút ngắn mạnh thời gian sản xuất mà vẫn giữ nhịp dựng mượt, cuốn mắt chuẩn TikTok/Reels."
          },
          note: "Các video thực tế đã biên tập & dựng hoàn chỉnh từ thư mục VIDEO EDIT.",
          items: [
            { type: "video", src: "assets/video-edit-1-goi-dung-thu-nabizam.mp4", caption: "Reels: Gói dùng thử từ Nabizam siêu tiết kiệm" },
            { type: "video", src: "assets/video-edit-4-nabizam-summer.mp4", caption: "Reels: Thử ngay Nabizam Summer thôi mom ơi!" },
            { type: "video", src: "assets/video-edit-5-tiktok.mp4", caption: "Video TikTok #1 — Dựng nhịp nhanh chuẩn TikTok Review (Claude & CapCut)" },
            { type: "video", src: "assets/video-edit-6-tiktok.mp4", caption: "Video TikTok #2 — Tối ưu hook, phụ đề & SFX (Claude & CapCut)" },
            { type: "video", src: "assets/video-edit-7-tiktok.mp4", caption: "Video TikTok #3 — Quy trình edit tự động hóa (Claude & CapCut)" }
          ]
        },
        {
          id: "tvcs",
          label: "03. TVC đã từng thực hiện",
          note: "Tổng hợp các TVC sản phẩm đã viết kịch bản và triển khai — nhấn vào từng link bên dưới để xem video gốc trên Facebook.",
          overviewImage: {
            src: "assets/elprairie-tvc.png",
            caption: "Tổng hợp các chiến dịch TVC cho Elprairie, Nabizam & Rico Baby Việt Nam (Nhấn ảnh để phóng to)"
          },
          items: [
            {
              type: "image",
              src: "assets/tvc-1-elprairie.png",
              caption: "Elprairie Air-Wing — Đánh bay nỗi lo tràn bỉm, vón cục mỗi đêm cùng Elprairie",
              linkUrl: "https://www.facebook.com/ElprairieVietnam/videos/314315011335084",
              linkLabel: "Xem TVC trên Facebook ↗"
            },
            {
              type: "image",
              src: "assets/tvc-2-nabizam-chong-tran.png",
              caption: "Nabizam — Hiệp sĩ “Chống tràn” mỗi đêm (Bỉm đêm thế hệ mới co giãn & thấm hút hơn 35%)",
              linkUrl: "https://www.facebook.com/nabizamvietnam.korea/videos/1362084184445403",
              linkLabel: "Xem TVC trên Facebook ↗"
            },
            {
              type: "image",
              src: "assets/tvc-3-nabizam-jihwa.png",
              caption: "Nabizam — Bật mí bí kíp khô thoáng của Jihwa (“Bụng to đùi ếch chẳng lo”)",
              linkUrl: "https://www.facebook.com/nabizamvietnam.korea/videos/1368576150416996",
              linkLabel: "Xem TVC trên Facebook ↗"
            },
            {
              type: "image",
              src: "assets/tvc-4-rico-baby.png",
              caption: "Rico Baby Việt Nam — Khăn ướt nước siêu tinh khiết 11 bước (“Chạm, Rút và Lau”)",
              linkUrl: "https://www.facebook.com/ricobabyvn/videos/401059196167260",
              linkLabel: "Xem TVC trên Facebook ↗"
            }
          ]
        }
      ]
    },
    {
      number: "06",
      title: "Branding",
      subtitle: "Thống nhất hình ảnh thương hiệu trên mọi nền tảng và xuyên suốt hành trình khách hàng",
      tone: "sand",
      metricBadge: "Brand Guideline • TMĐT • POSM • Event",
      summary:
        "Đảm bảo sự nhất quán về định vị, thông điệp và ngôn ngữ hình ảnh trên mọi điểm chạm: từ **Website, Fanpage, Sàn TMĐT (banner, SKU, background livestream)** đến **Sales Kit, POSM, Billboard, Standee & Không gian sự kiện**.",
      highlights: [
        "Tham gia phát triển hình ảnh sản phẩm mới & bộ hình ảnh sàn TMĐT tại **OFÉLIA**.",
        "Xây dựng bộ nhận diện đồng bộ từ Online đến POSM & vách trải nghiệm cho **Kolia AI** và các nhãn hàng Mẹ & Bé tại **VAT Group**."
      ],
      media: [
        { type: "image", src: "assets/brand-edit-25.png", caption: "Đồng bộ nhận diện 3 dòng sản phẩm Elprairie từ Social đến gian hàng Vietbaby" },
        { type: "image", src: "assets/kolia-21.png", caption: "Thống nhất hình ảnh thương hiệu Kolia AI từ Website đến vách trải nghiệm sự kiện" }
      ]
    }
  ],

  // 5. KINH NGHIỆM LÀM VIỆC — CHÍNH XÁC 100% THEO CV (Gần nhất -> Lâu nhất)
  experience: [
    {
      period: "9/2026 – 11/2026",
      company: "OFÉLIA",
      role: "Brand Marketing",
      bullets: [
        "Tham gia phát triển hình ảnh cho sản phẩm mới.",
        "Phối hợp tổ chức sự kiện ra mắt sản phẩm mới và pop-up event có sự tham gia của các **KOCs** và **hơn 300 người đăng ký**.",
        "Thiết kế hình ảnh trên sàn TMĐT bao gồm banner, ảnh SKU sản phẩm, background livestream,...",
        "Quay dựng video Social Media.",
        "Tham gia xây dựng và nghiên cứu sản phẩm mới."
      ]
    },
    {
      period: "1/2026 – 7/2026",
      company: "OSP Group",
      role: "Brand Marketing",
      bullets: [
        "Quản lý kênh Social gồm Fanpage và Youtube. Kênh Youtube đạt **19,3N view organic trong 2 tháng**.",
        "Phối hợp tổ chức sự kiện private ra mắt Kolia: AI Quản lý huyết áp có sự tham dự của các **VIP đầu ngành**, lên nội dung cho **20 đầu báo**.",
        "Chuẩn hóa và xây dựng bộ tài liệu vận hành sự kiện cùng kịch bản, slide pitching giới thiệu về sản phẩm, sales kit, POSM,... giúp phòng kinh doanh ký HĐ thành công với **hơn 30 nhà thuốc trong 1 tháng**.",
        "Phối hợp tổ chức sự kiện thu hút **hơn 300 user**.",
        "Phối hợp thiết kế Landing Page cho nhiều đối tượng khách hàng."
      ]
    },
    {
      period: "3/2023 – 5/2025",
      company: "VAT Group",
      role: "Marketing Executive",
      bullets: [
        "Lên content plan cho **5 dòng sản phẩm** của công ty. Quản lý các fanpage và website.",
        "Lên kế hoạch ra mắt các sản phẩm mới, viết kịch bản TVC, booking KOC, tổ chức minigame,...",
        "Tham gia tổ chức sự kiện truyền thông của công ty: **Triển lãm VietBaby**, **Hội thảo lớp Tiền Sản tại Vinmec**, Khai trương Đại lý,...",
        "Hỗ trợ thiết kế các ấn phẩm truyền thông: Billboard, Standee,..."
      ]
    },
    {
      period: "10/2022 – 03/2023",
      company: "SOUL CONCEPT",
      role: "Content Marketing",
      bullets: [
        "Quản lý và phát triển các kênh truyền thông của công ty bao gồm website, fanpage, instagram.",
        "Lên kế hoạch quảng cáo hàng tháng: ngân sách Facebook Ads, booking review trên **Group Nghiện Nhà**, concept truyền thông theo dòng sự kiện nổi bật hàng tháng."
      ]
    },
    {
      period: "6/2022 – 10/2022",
      company: "SHOPEE",
      role: "Seller Relation",
      bullets: [
        "Hỗ trợ các nhà bán hàng (tenants) tối ưu hóa hình ảnh, vận hành shop và triển khai các chiến dịch thúc đẩy doanh thu.",
        "⇒ **Đạt KPI 2 tháng liên tiếp**.",
        "⇒ Thường xuyên nhận được phản hồi tích cực từ khách hàng, hỗ trợ nhiệt tình và hiệu quả."
      ]
    },
    {
      period: "1/2021 – 10/2021",
      company: "RES MEDIA",
      role: "Content Writer",
      bullets: [
        "Quản lý Fanpage Địa chỉ ăn ngon Hà Nội gần **800.000 người theo dõi** và Group Ăn Sập Hà Nội gần **600.000 thành viên**.",
        "Thực hiện các chiến dịch truyền thông cho các nhà hàng, địa điểm ăn uống, vui chơi trên địa bàn Hà Nội: Viết bài Review, Booking bài viết reviewer, tham gia thực hiện các sản phẩm media.",
        "Xây dựng kịch bản quay/chụp và phát triển kênh Tiktok **@HiuVivu (65K followers)**."
      ]
    },
    {
      period: "10/2019 – 12/2020",
      company: "RES MEDIA",
      role: "Sales",
      bullets: [
        "Tìm kiếm và kết nối với khách hàng.",
        "Phân tích thị trường mục tiêu, tìm kiếm insight và định hướng các chiến dịch truyền thông phù hợp với từng mô hình kinh doanh của khách hàng.",
        "Duy trì kết nối và chăm sóc khách hàng.",
        "⇒ **Từng đạt KPI 3 tháng liên tiếp** với nhiều chiến dịch truyền thông hiệu quả."
      ]
    }
  ],

  // 6. HỌC VẤN & KỸ NĂNG CÔNG CỤ (CHÍNH XÁC THEO CV)
  education: [
    {
      period: "2022 – 2024",
      degree: "Thạc sĩ ngành Quản trị Kinh doanh",
      school: "Đại học Kinh tế – ĐHQGHN (VNU-UEB)"
    },
    {
      period: "2018 – 2022",
      degree: "Cử nhân chuyên ngành Quản trị Kinh doanh",
      school: "Đại học Kinh tế – ĐHQGHN (VNU-UEB)"
    }
  ],

  toolsAndCerts: [
    "Trình độ Tiếng Anh đạt **B2**",
    "Sử dụng thành thạo **Photoshop, Canva, CapCut, Claude, Gemini** để phục vụ công việc",
    "Kết nối, đóng góp và phối hợp hiệu quả với đội nhóm để đạt mục tiêu chung"
  ]
};
