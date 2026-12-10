const CASES = [
  {
    id: "case-tft",
    code: "CASE 01 // NGHIÊN CỨU HỆ THỐNG GAME",
    title: "ĐTCL Mùa 17 vs Mùa 18 — Tại sao Mùa 17 thành 'bãi rác meta' và Mùa 18 đã sửa gì?",
    role: "Phân tích Core Loop, Cân bằng & Đối chiếu số liệu",
    chips: ["Giữ chân 34,6% → 45,8%", "VN #1 Toàn cầu (36,0%)", "M17: 1.132 ĐNG · M18: 1.264 ĐNG", "5 Biểu đồ thống kê"],
    sprite: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="4" y="2" width="8" height="2" fill="#FACC15"/>
        <rect x="2" y="3" width="2" height="3" fill="#FACC15"/>
        <rect x="12" y="3" width="2" height="3" fill="#FACC15"/>
        <rect x="5" y="4" width="6" height="5" fill="#EAB308"/>
        <rect x="7" y="9" width="2" height="3" fill="#CA8A04"/>
        <rect x="5" y="12" width="6" height="2" fill="#FACC15"/>
      </svg>
    `,
    conclusion:
      "Số liệu TwitchTracker và MetaBot.GG/MetaTFT cho thấy Mùa 17 (Thần Không Gian) giảm mạnh không phải do cảm tính cộng đồng: tổng giờ xem toàn cầu giảm 56,1% so với Mùa 16 (64,69M → 28,43M giờ), đáy tháng 07/2026 chỉ còn 5.296 người xem / 99 kênh, còn meta bị lệch tới 2,85 hạng (Lulu chiếm 5,03% tỉ lệ chọn; Rhaast góp mặt ở 22,27% tổng số bàn). Nguyên nhân chính do Riot đổi lịch để dồn sang Unreal Engine ở Mùa 18, cắt bớt phạm vi Thần Giới, bỏ Vòng Đi Chợ, khóa trần lễ vật ≤8 vàng gắn mảnh đồ và thiếu dàn Tank đa dụng. Sang Mùa 18 (Đại Ngàn Kỳ Bí), dù bản 18.1 dính nhiều lỗi Unreal Engine, tỉ lệ giữ chân cuối mùa vẫn hồi lại từ 34,6% lên 45,8% nhờ trả lại Vòng Đi Chợ, xây mạng tộc 3-hệ dày cho tướng 4-tiền và dùng Tinh Linh (Wisps) tiêu vàng linh hoạt từng vòng.",
    mece: [
      {
        heading: "1. Số liệu toàn cầu & Thị phần #1 của Việt Nam (36,0%)",
        items: [
          "TwitchTracker (12/2025–12/2026): Mùa 17 tụt 3 tháng liên tiếp từ 15.301 xuống đáy 5.296 người xem (giữ chân Đỉnh→Đáy chỉ 34,6%). Mùa 18 tăng lại 15.841 vào 09/2026 sau các bản vá và giữ đáy 11/2026 cao hơn M17 tới +37,1% (tỉ lệ giữ chân 45,8%).",
          "MetaBot.GG (15 máy chủ Riot, 5,37M tài khoản cuối M18): Việt Nam đứng #1 thế giới với 491.953 người chơi tuần đầu (36,0% toàn cầu — lớn hơn cả Hàn Quốc 20,4% + Bắc Mỹ 7,2%). Trên 13,26 triệu trận, vàng dư cuối trận giảm từ 18,5g (Sắt) xuống 8,6g (Kim Cương) trong khi tướng 4–5 tiền tăng +66,3%."
        ]
      },
      {
        heading: "2. 4 lỗi thiết kế biến Mùa 17 thành 'bãi rác meta'",
        items: [
          "Bỏ Vòng Đi Chợ làm mất cơ chế gỡ cho người yếu máu (thưởng ngầm của Pengu không cho cảm giác tự chọn mảnh đồ) và giảm hẳn tương tác giữa 8 người chơi; cắt Vòng Kỳ Ngộ ngày 1 làm các ván đấu giống nhau.",
          "Khóa trần lễ vật Thần ≤8 vàng nhưng ép gắn mảnh đồ vừa nhạt vừa rối (bản 17.1 vẫn phải hotfix 17.1B xóa Lõi nhân bản/kinh tế); thiếu Tank đa dụng buộc bản 17.3 phải hạ bậc Morgana 5→4 tiền; bài mạnh/yếu toàn server chênh tới 2,85 hạng (2,57 vs 5,42)."
        ]
      },
      {
        heading: "3. Cách Mùa 18 sửa lõi gameplay & Đối chiếu 1.081 trận Thách Đấu",
        items: [
          "Trả lại Vòng Đi Chợ + Vòng Kỳ Ngộ từ ngày 1; bù cho khung 65 tướng bằng nhiều tướng 3-tộc, mốc (3) dễ kẹp, tộc dư tướng (Quái Rừng 11/10) và Tinh Linh (Wisps — 7 nhóm, tự ẩn sau pha chuẩn bị để lộ tướng phía sau). Trên 212.870 bàn Lục Bảo+ Bản 18.7 (MetaTFT), cả Standard, Fast 9 lẫn Reroll Lv6/7 cùng đạt Top 4 52,9%–66,7% trong biên độ hẹp 3,73–4,35.",
          "Đối chiếu trên tài khoản Titovip#1806 (M17: Thách Đấu 1.132 ĐNG / 570 trận → M18: Thách Đấu 1.264 ĐNG / 511 trận, đỉnh #39 VN Top 0,002%): Tiên Phong cải thiện từ Avg 4,23 → 3,90 (-0,33), Đấu Sĩ 4,19 → 3,85 (-0,34), số tướng đạt Top 1 ≥18% tăng gấp 2,2 lần (5→11)."
        ]
      }
    ],
    validationLabel: "Điểm còn hạn chế của Mùa 18:",
    validation:
      "Dù sửa tốt gameplay cốt lõi, Mùa 18 vẫn để lộ 4 vấn đề lớn — (1) Dữ liệu test PBE thiên lệch máy cấu hình cao gây lỗi nặng bản 18.1 trên mobile tầm thấp (phải lập web Follow the Fix sửa tới 18.7); (2) Giá Wisp 2 bản đầu quá đắt, lỗi ép tailoring (Salvager/Abandon Ship) và tốn 5–10 giây đọc mỗi vòng; (3) 4-tiền quá ổn định làm 5-tiền như Taric/Ashe chỉ kẹp phụ, Hoa Linh/Ahri trùng vai (Avg 4,66–4,70 trong mẫu thực chiến); (4) Kho Lõi & Kỳ Ngộ bị cũ vì dồn người cho Unreal Engine.",
    articleLink: {
      href: "tft-teardown.html",
      label: "ĐỌC BÀI NGHIÊN CỨU ĐẦY ĐỦ →"
    },
    evidence: {
      title: "Biểu đồ & Số liệu Mùa 17 vs Mùa 18",
      image: {
        src: "assets/tft_research/chart_01_global_viewership_retention.png",
        caption: "TwitchTracker 13 tháng (12/2025–12/2026): Mùa 17 giảm sâu & Mùa 18 phục hồi (Bấm phóng to)",
        contain: true
      },
      tableHeaders: ["Chỉ số toàn cầu", "Mùa 17 (Thần Không Gian)", "Mùa 18 (Đại Ngàn Kỳ Bí)"],
      tableRows: [
        ["Giữ chân Twitch (Đỉnh→Đáy)", "34,6% (15,3K → 5,3K)", "45,8% (15,8K → 7,3K)"],
        ["Độ tập trung Meta (#1 PR)", "5,03% (Lulu · gấp 3,2× #2)", "2,70% (Mama Beak · đều lối chơi)"],
        ["Đối chiếu Thách Đấu VN", "1.132 ĐNG (570 trận)", "1.264 ĐNG (511 trận · #39 VN)"]
      ],
      pdfLink: {
        href: "tft-teardown.html",
        label: "MỞ BÀI PHÂN TÍCH CHI TIẾT →"
      }
    },
    stack: "Game Analysis • TwitchTracker • MetaBot.GG (13,26M trận) • MetaTFT • Riot Dev Blog • Python",
    gallery: [
      { src: "assets/tft_research/chart_01_global_viewership_retention.png", caption: "Biểu đồ 1: Lượng xem Twitch 13 tháng & Tỉ lệ giữ chân toàn cầu (Nguồn: TwitchTracker)", contain: true },
      { src: "assets/tft_research/chart_02_global_market_and_benchmarks.png", caption: "Biểu đồ 2: Thị phần 15 máy chủ (VN #1: 36,0%) & Chuẩn kinh tế 13,26 triệu trận (Nguồn: MetaBot.GG)", contain: true },
      { src: "assets/tft_research/chart_03_global_meta_health_s17_vs_s18.png", caption: "Biểu đồ 3: Độ lệch Meta Mùa 17 (2,85 hạng) vs Độ cân bằng Bản 18.7 (212.870 bàn Lục Bảo+)", contain: true },
      { src: "assets/tft_research/chart_04_challenger_crosscheck.png", caption: "Biểu đồ 4: Đối chiếu 1.081 trận Thách Đấu VN (Titovip#1806) & Lịch sử 10 mùa (Nguồn: MetaTFT)", contain: true },
      { src: "assets/tft_research/chart_05_stage_tempo_and_traits.png", caption: "Biểu đồ 5: Nhịp tụt máu Top 4 vs Bot 4 theo Stage & Phân bổ kẹp 5-tiền/Tộc (Nguồn: MetaBot.GG)", contain: true },
      { src: "assets/tft_research/global_twitchtracker_2026.webp", caption: "Bảng thống kê từng tháng của ĐTCL (Nguồn: TwitchTracker)", contain: false },
      { src: "assets/tft_research/global_metatft_18_7_comps.webp", caption: "Bảng đội hình Bản 18.7 trên 212.870 bàn Lục Bảo+ (Nguồn: MetaTFT)", contain: false },
      { src: "assets/tft_research/global_metabot_set17_comps.webp", caption: "Bảng meta chốt Mùa 17 — loạt bài đầu bảng Extremely Contested (Nguồn: MetaBot.GG)", contain: false },
      { src: "assets/tft_research/global_metabot_regions.webp", caption: "Thống kê 15 máy chủ Riot — VN #1 với 491.953 người chơi (Nguồn: MetaBot.GG)", contain: false },
      { src: "assets/tft_research/tft_rank_history.jpg", caption: "Lịch sử 2 mùa Thách Đấu liên tiếp: Mùa 17 (1.132 ĐNG) & Mùa 18 (1.264 ĐNG)", contain: true },
      { src: "assets/tft_challenger.jpg", caption: "Hồ sơ đỉnh Mùa 18: Top #39 Thách Đấu VN (1.254 ĐNG · Top 0,002% · TB 3,99)", contain: true }
    ]
  },
  {
    id: "case-irich3d",
    code: "CASE 02 // HỌC TỪ CENTURY: GOLEM -> CHẠY THỬ 200 VÁN BOT",
    title: "IRICH 3D (Miền Tây Sông Nước) — Giới hạn sức chở để người chơi không ôm hàng",
    role: "Thiết kế luật, Cân bằng & Dựng bản 3D",
    chips: ["40 Ô Miền Tây", "5 Nông sản", "Giới hạn 12 tải", "48 Thẻ · Mốc 15 điểm"],
    sprite: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="3" y="3" width="10" height="10" fill="#38BDF8"/>
        <rect x="4" y="4" width="8" height="8" fill="#0284C7"/>
        <rect x="5" y="5" width="2" height="2" fill="#FFFFFF"/>
        <rect x="9" y="5" width="2" height="2" fill="#FFFFFF"/>
        <rect x="7" y="7" width="2" height="2" fill="#FACC15"/>
        <rect x="5" y="9" width="2" height="2" fill="#FFFFFF"/>
        <rect x="9" y="9" width="2" height="2" fill="#FFFFFF"/>
      </svg>
    `,
    conclusion:
      "Lúc bấm giờ chơi thử Century: Golem (4 người, 58 phút, 19 vòng), mình thấy game giữ nhịp nhanh nhờ trần chứa 10 viên đá buộc ai cũng phải tiêu hàng liên tục. Mình đưa nguyên tắc này thành giới hạn sức chở 12 tải trên bàn 40 ô Miền Tây.",
    mece: [
      {
        heading: "1. Vòng lặp & Bàn cờ 40 ô",
        items: [
          "40 ô gồm: 1 Khởi hành, 26 ô Nông sản thường, 4 ô Đặc biệt (10, 20, 30, 40), 2 ô Kiểm tra tải (8, 28), 5 ô Sự kiện và 2 ô Chợ (15, 35).",
          "Đổ 2 xúc xắc đi thu gom nông sản → Bán lấy tiền hoặc đóng xe/ghe → Đổi 48 thẻ Tài sản lấy điểm thắng (ai chạm 15 điểm trước thắng ngay)."
        ]
      },
      {
        heading: "2. Kinh tế & Giới hạn kho",
        items: [
          "5 nông sản chia tải trọng: Lúa, Ngô, Khoai (nặng 1, kho 24 thẻ); Bắp cải, Dưa hấu (nặng 2, kho 18 thẻ). Kho chung có giới hạn nên không bị lạm phát.",
          "Sức chở gốc 12 tải: Đi qua hoặc dừng ở trạm Kiểm tra tải (8, 28) mà vượt mức sẽ phải bỏ bớt hàng — ép người chơi phải xoay vòng bán/đổi liên tục."
        ]
      },
      {
        heading: "3. Nâng cấp phương tiện & Ô Đặc biệt",
        items: [
          "3 cấp phương tiện vừa tăng sức chở vừa cho điểm: Xuồng Ba Lá (+3 tải, +1 điểm), Xe Ba Gác Mui Bạt (+4 tải, +1 điểm, chỉnh ±1 bước xúc xắc) và Ghe Ba Tầng.",
          "Ô Đặc biệt khi có người mua sẽ đổi từ 'phát hàng miễn phí' sang 'thu lại nông sản của người khác đi ngang'."
        ]
      }
    ],
    validation:
      "Khi viết script cho 4 bot tự đánh 200 ván trên code luật thật (simulate.ts), 200/200 ván đều chạy hết không bị kẹt kho (trung bình 16.5 vòng, tiêu thụ 19.3 thẻ/ván). Nhưng số liệu lộ ra lỗi cân bằng: dù đã chia tiền khởi điểm lệch nhau (5đ / 6đ / 7đ / 7đ + 1 Lúa), ghế đi đầu (P1) vẫn thắng tới 36.5% (P2: 19%, P3: 26.5%, P4: 18%) vì được chạm ô phát hàng và mua thẻ sớm hơn 1 nhịp. Hướng sửa tiếp theo là bù lượt đổi hoặc nguyên liệu cho ghế sau thay vì chỉ bù tiền.",
    evidence: {
      title: "Kết quả chạy thử bot (Tìm lỗi ghế đi đầu thắng 36.5%)",
      image: {
        src: "assets/irich3d/so_do_chuyen_giao_irich3d.png",
        caption: "Sơ đồ chuyển giao cơ chế từ Century: Golem sang IRICH 3D (Bấm phóng to)",
        contain: true
      },
      seatBars: [
        { label: "Ghế 1 (5đ)", pct: 36.5, color: "gold" },
        { label: "Ghế 2 (6đ)", pct: 19.0, color: "cyan" },
        { label: "Ghế 3 (7đ)", pct: 26.5, color: "green" },
        { label: "Ghế 4 (7đ+1)", pct: 18.0, color: "red" }
      ]
    },
    stack: "TypeScript (shared / server / client) • React Three Fiber • Socket.IO • Blender 3D",
    gallery: [
      { src: "assets/screenshots/irich3d_board.webp", caption: "Bàn cờ 3D & HUD 4 người chơi (1 người + 3 Bot)", contain: false },
      { src: "assets/screenshots/irich3d_diorama_clean.webp", caption: "Toàn cảnh bàn cờ 3D Miền Tây Sông Nước", contain: false },
      { src: "assets/screenshots/irich3d_firstperson.webp", caption: "Góc nhìn cận bàn khi di chuyển quân cờ", contain: false },
      { src: "assets/screenshots/irich3d_dice_roll.webp", caption: "Tung xúc xắc 3D & thu hoạch (#06 Luống khoai)", contain: false },
      { src: "assets/screenshots/irich3d_cards_panel.webp", caption: "Bảng phương tiện & giao dịch giữa lượt", contain: false },
      { src: "assets/screenshots/irich3d_rules_modal.webp", caption: "Bảng Luật chơi tóm tắt tích hợp trong game", contain: false },
      { src: "assets/irich3d/so_do_century_golem_core_loop.png", caption: "Sơ đồ Teardown Century: Golem Edition", contain: true },
      { src: "assets/irich3d/bieu_do_bien_dong_chi_so_playtest.png", caption: "Biểu đồ Hand Size 19 vòng Playtest thực tế", contain: true }
    ]
  },
  {
    id: "case-irichv2",
    code: "CASE 03 // CẮT BỚT CHIÊU RƯỜM RÀ & MỞ KHÓA THEO BÀI",
    title: "IRICH (Ver 2) — Bỏ 6 Tướng & bộ 117 lá quá tải để làm lại nền kinh tế gọn hơn",
    role: "Thiết kế luật & Cân bằng hệ thống",
    chips: ["40 Ô 4 Vùng VN", "Bỏ 6 Tướng -> Gọn luật", "Mở khóa +, -, ×", "Chặn bài 5s"],
    sprite: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="4" y="2" width="8" height="12" fill="#FACC15"/>
        <rect x="3" y="4" width="10" height="8" fill="#EAB308"/>
        <rect x="6" y="4" width="4" height="8" fill="#FEF08A"/>
        <rect x="7" y="5" width="2" height="6" fill="#B45309"/>
        <rect x="2" y="13" width="3" height="2" fill="#22C55E"/>
        <rect x="6" y="11" width="3" height="4" fill="#38BDF8"/>
        <rect x="10" y="9" width="4" height="6" fill="#EF4444"/>
      </svg>
    `,
    conclusion:
      "Bản đầu tiên có 117 lá bài, 6 Tướng thần thoại (Sơn Tinh xây nhà miễn phí, Thánh Gióng cộng tiền GO...) và combo gom 80% tiền cả bàn, khiến trận đấu quá phụ thuộc vào bốc bài hên xui và làm người mới bị rối. Sang Ver 2, mình cắt sạch phần rườm rà đó, làm chuẩn bản đồ 40 ô Việt Nam và chỉ cho phép phá luật khi giữ đúng lá bài điều kiện.",
    mece: [
      {
        heading: "1. Sửa lại nền kinh tế bàn cờ cho ổn định",
        items: [
          "Gỡ bỏ hoàn toàn 6 Tướng (HEROES = []), chia 40 ô Việt Nam thành 4 vùng tăng dần giá đất: Lúa ($60–$120) → Núi ($140–$200) → Biển ($220–$280) → Đô Thị ($300–$400), khớp đúng 22 ô / 8 nhóm màu để bot và người chơi tính tỷ lệ thuê/giá chuẩn.",
          "Đặt thuế tăng theo vùng ($100 → $150 → $200) để không bóp tiền người chơi ở vòng đầu; thêm luật miễn 100% tiền thuê nếu chủ đất đang ngồi tù."
        ]
      },
      {
        heading: "2. Cho phép bẻ luật nhưng phải giữ bài điều kiện",
        items: [
          "Cho chọn lắc 1 hoặc 2 viên xúc xắc và hỗ trợ đảo chiều bàn cờ (vẫn lãnh lương khi qua GO).",
          "Các phép tính bước đi (+, -, ×) mặc định khóa ở '+' — chỉ mở khi cầm lá Bậc Thầy Thao Túng, bị đối thủ cướp mất là khóa lại ngay."
        ]
      },
      {
        heading: "3. Cửa sổ chặn bài 5 giây & Chi $1.000 cướp bài",
        items: [
          "Khi có người vừa bốc bài xong, hệ thống đếm ngược 5 giây duyệt qua những người khác: ai có lá 'Ai Cho Mà Lấy' có quyền bấm hủy lượt bốc đó.",
          "Được phép dùng lá Cướp bài hoặc bỏ $1.000 tiền mặt để giật lá Vĩnh Viễn/Combo của người dẫn đầu — vừa tạo pha lật kèo, vừa rút bớt tiền thừa cuối trận."
        ]
      }
    ],
    validation:
      "Giữ lại bộ khung quen thuộc với người Việt (đi hết 1 vòng GO + giẫm đúng ô mới xây nhà, hết giờ thanh lý 50% tài sản) giúp người mới vào chơi ngay được, trong khi các lá chặn 5 giây và cướp bài $1.000 tạo đất cho người chơi tính toán phá nhau. Mình cũng viết thêm script Python (test_real_bounty_sim.py) test thử phương án Truy Nã ngưỡng 1.8x tài sản để kiểm tra độ chênh lệch tiền (Gini).",
    evidence: {
      title: "Tiến hóa từ Bản nháp 117 lá -> Bản chuẩn Ver 2",
      image: {
        src: "assets/screenshots/irich2d_board.webp",
        caption: "Giao diện IRICH Ver 2 (40 ô 4 vùng VN, Toán tử xúc xắc & Khung Chặn 5s)",
        contain: false
      },
      tableHeaders: ["Thành phần", "Bản đầu (Quá tải)", "Bản Ver 2 (Sau khi cắt gọn)"],
      tableRows: [
        ["Tướng kỹ năng", "6 Tướng (lệch nhịp đầu game)", "Cắt bỏ (HEROES = []) cho cân bằng"],
        ["Bộ bài & Combo", "117 lá + Combo gom 80% tiền", "32 lá chuẩn + Thẻ Chiến Thuật chọn 2/3"],
        ["Quyền bẻ luật", "Mặc định có sẵn từ đầu", "Khóa sẵn -> Mở bằng bài, mất bài khóa lại"]
      ]
    },
    stack: "HTML5 / JavaScript • CSS Grid 11×11 • Python Scripts (Xử lý dữ liệu thẻ & Gini)",
    gallery: [
      { src: "assets/screenshots/irich2d_board.webp", caption: "Bản đồ 40 ô 4 vùng VN & Khung chặn/cướp 5 giây", contain: false },
      { src: "assets/screenshots/irich2d_card_draft.webp", caption: "Chọn 2 trong 3 Thẻ Chiến Thuật giữa trận", contain: false },
      { src: "assets/screenshots/irich2d_sandbox.webp", caption: "Chi tiết ô đất Cần Thơ (giá thuê 5 cấp & thế chấp)", contain: false },
      { src: "assets/screenshots/irich2d_property_buy.webp", caption: "Đổ đôi xúc xắc Bánh Mì [4,4] & Mua ô đất", contain: false },
      { src: "assets/screenshots/irich2d_card_event.webp", caption: "Thẻ Cơ Hội trỏ đúng index 4 Trạm Giao Thông VN", contain: false },
      { src: "assets/screenshots/irich2d_midgame.webp", caption: "Nhật ký 3 tab (Thao tác / Thuế / Bộ bài chết)", contain: false },
      { src: "assets/screenshots/irich2d_leaderboard.webp", caption: "Bảng xếp hạng thanh lý 50% tài sản cuối trận", contain: false },
      { src: "assets/screenshots/irich2d_setup.webp", caption: "Màn hình cấu hình vốn khởi điểm & giới hạn vòng GO", contain: false }
    ]
  },
  {
    id: "case-doidi",
    code: "CASE 04 // CẮT GỌN MVP & GẮN LOG CHƠI THỬ",
    title: "\"Đổi Đi\" — Bỏ tính năng phụ để test lỗ hổng của 85 lá bài càng sớm càng tốt",
    role: "Thiết kế luật 85 lá & Đặc tả sản phẩm",
    chips: ["85 Lá bài", "11 Hiệu ứng", "20 Kịch bản test", "Xuất Log CSV/JSON"],
    sprite: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="2" y="3" width="7" height="10" fill="#EF4444"/>
        <rect x="3" y="4" width="5" height="8" fill="#FCA5A5"/>
        <rect x="7" y="2" width="7" height="10" fill="#FACC15"/>
        <rect x="8" y="3" width="5" height="8" fill="#FEF9C3"/>
        <rect x="9" y="5" width="3" height="2" fill="#0F172A"/>
        <rect x="9" y="8" width="3" height="1" fill="#0F172A"/>
      </svg>
    `,
    conclusion:
      "Với game bài có 11 hiệu ứng tráo, khóa, cướp bài cho 3–5 người, làm đồ họa đẹp sớm rất phí công nếu bộ bài còn lỗ hổng luật. Mình chốt cứng phạm vi MVP: chỉ làm bàn chơi qua mã phòng + chặn nhìn bài úp + xuất log trận đấu để bạn bè test thẳng bộ 85 lá.",
    mece: [
      {
        heading: "1. Vòng lặp chính (Đổi đúng lúc · Chốt đúng bài)",
        items: [
          "Chia bài đầu ván: Mỗi người chọn 3 lá đẩy ra Hàng Đổi trước khi mở Chợ Chung.",
          "Trong lượt: Rút hoặc đổi với Chợ Chung → Đánh lá chức năng (11 kiểu tráo/khóa bài) → Đẩy bài vào Hàng Chốt để ăn điểm hoặc kích hoạt thắng sớm."
        ]
      },
      {
        heading: "2. Chọn thứ làm trước & thứ cắt bỏ",
        items: [
          "Làm ngay (P0): Tạo/vào phòng 3–5 người bằng mã, đủ 85 lá (55 thu thập + 30 chức năng), ẩn bài úp phía server và xuất log hành động.",
          "Cắt hẳn khỏi bản thử: Tài khoản đăng nhập, bảng xếp hạng, matchmaking, bot AI, cửa hàng, chat voice và 3D."
        ]
      },
      {
        heading: "3. Xuất log & Viết test bắt lỗi luật",
        items: [
          "Gắn sẵn nút xuất toàn bộ diễn biến ván ra file CSV/JSON để sau mỗi buổi chơi thử xem lại xem lá chức năng nào ít người dùng hoặc quá mạnh.",
          "Viết sẵn 7 bộ test tính điểm và 20 kịch bản kiểm tra lỗi (T01–T20) trước khi đưa người thật vào chơi."
        ]
      }
    ],
    validation:
      "Nhờ tách rõ phần nào là luật đã chốt [C] và phần nào là quy ước tạm để chạy thử [P], nhóm 3–5 người mở trình duyệt điện thoại vào chơi chung được ngay, soi ra các trường hợp đụng hiệu ứng bài nhanh hơn nhiều so với chỉ chơi bài giấy.",
    evidence: {
      title: "Phạm vi MVP (GDD Phần 1.2) & Rulebook chính thức",
      image: {
        src: "assets/screenshots/doidi_gameplay.webp",
        caption: "Bàn đấu 3 người thực tế: Chợ Chung, Hàng Đổi, Hàng Chốt & Turn Log",
        contain: false
      },
      tableHeaders: ["Phạm vi P0 (Làm cho MVP)", "Để sau MVP (Cắt bỏ)"],
      tableRows: [
        ["Tạo/vào phòng 3–5 người bằng mã", "Tài khoản, Xếp hạng, Matchmaking"],
        ["Đủ 85 lá, 11 chức năng, chấm điểm", "Bot AI tự đánh, Giải đấu"],
        ["Chống nhìn trộm bài, Reconnect, Log", "Thanh toán, Cửa hàng, Chat voice, 3D"]
      ],
      pdfLink: {
        href: "assets/doidi/Doi_Di_Rulebook_v02.pdf",
        label: "Đọc Rulebook Đổi Đi v0.2 (PDF)"
      }
    },
    stack: "GDD & Rulebook v0.2 • TypeScript Monorepo • Socket.IO • Telemetry CSV/JSON",
    gallery: [
      { src: "assets/screenshots/doidi_gameplay.webp", caption: "Bàn đấu 3 người thực tế: Chợ Chung, Hàng Đổi & Hàng Chốt", contain: false },
      { src: "assets/screenshots/doidi_card_select.webp", caption: "Chọn lá bài F3 hiển thị nút Đặt hàng đổi / Chốt bài", contain: false },
      { src: "assets/screenshots/doidi_turn_progress.webp", caption: "Diễn biến lượt #2 cập nhật Hàng Chốt & Turn Log", contain: false },
      { src: "assets/screenshots/doidi_steal_modal.webp", caption: "Kích hoạt lá chức năng Trộm (STEAL) chọn mục tiêu", contain: false },
      { src: "assets/screenshots/doidi_table.png", caption: "Giai đoạn Setup Deal — Chọn 3 lá vào Hàng Đổi", contain: false },
      { src: "assets/screenshots/doidi_room.png", caption: "Phòng chờ trận đấu (Room Code & Người chơi)", contain: false },
      { src: "assets/screenshots/doidi_lobby.png", caption: "Sảnh Tạo/Vào phòng Multiplayer", contain: false }
    ]
  },
  {
    id: "case-titofoundry",
    code: "CASE 05 // GAME HÓA KIẾN THỨC CHUỖI CUNG ỨNG",
    title: "TitoFoundry 3D — Đưa quy trình quản trị nhà máy thành game 6 chương",
    role: "Thiết kế hệ thống kiến thức, Cân bằng & 3D",
    chips: ["6 Chương CHP-00..05", "5 Phòng ban · 6 Trạm", "Heatmap TOC 100%", "Chốt sao bằng Bot"],
    sprite: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="2" y="2" width="12" height="12" fill="#22C55E"/>
        <rect x="3" y="3" width="10" height="10" fill="#0F172A"/>
        <rect x="4" y="4" width="3" height="3" fill="#38BDF8"/>
        <rect x="9" y="4" width="3" height="3" fill="#EF4444"/>
        <rect x="4" y="9" width="3" height="3" fill="#EF4444"/>
        <rect x="9" y="9" width="3" height="3" fill="#FACC15"/>
      </svg>
    `,
    conclusion:
      "Sinh viên ngành Chuỗi cung ứng thường học rời rạc từng công thức trên Excel nên khó thấy lỗi ở khâu này làm kẹt khâu kia thế nào. Mình làm TitoFoundry để ghép 5 phòng ban và 6 trạm máy sô-cô-la (ST-01 → ST-06) thành game theo tuần, chia mở khóa dần qua 6 chương để người mới chơi không bị choáng.",
    mece: [
      {
        heading: "1. Chia nhỏ kiến thức mở dần qua 6 Chương",
        items: [
          "CHP-00 & CHP-01: Khóa sự cố và nâng cấp máy, cấp sẵn nguyên liệu để người chơi làm quen 6 trạm, thấy tỷ lệ hao hụt thật (105kg hạt thô → 77.5kg nhân, hao 26.2%) và tự nhận ra điểm nghẽn ở trạm ST-04.",
          "CHP-02 → CHP-05: Rút tồn kho đầu kỳ còn 1.5 tuần để ép người chơi tự tính Điểm đặt hàng lại (ROP, tàu biển 3 tuần); sau đó mở thêm mất 6h rửa dị ứng khi đổi mã hàng, quản lý kho hạn dùng FEFO và bài toán đầu tư nâng cấp máy."
        ]
      },
      {
        heading: "2. Chuyển công thức thành hình ảnh 3D & Đánh đổi tiền",
        items: [
          "Chế độ Nhiệt Tải 3D (Heatmap) tô đỏ máy quá tải 100% để người chơi nhìn mắt thường là thấy ngay chỗ kẹt thay vì dò bảng số.",
          "Đánh đổi thật trên P&L: Chọn giữa xe nhỏ đi nhanh ($65 + $0.54/kg) hay Container lạnh ($340 + $0.14/kg); tiền thưởng đơn hàng chia 3 điều kiện (Đúng hạn · Đủ CSKH · Vượt chuẩn chất lượng +3 điểm = 100% thưởng, thiếu 1 cái rớt còn 50%)."
        ]
      },
      {
        heading: "3. Viết Bot chạy chuẩn để đặt mốc 1–3 sao",
        items: [
          "Thay vì tự nghĩ bừa mốc điểm qua màn ($140K–$250K Equity, OTIF >=80–90%), mình viết hàm bot giải theo công thức ngành (simulate.ts) chạy thử hết các chương rồi lấy kết quả đó làm chuẩn chấm 1–3 sao."
        ]
      }
    ],
    validation:
      "Người chơi thấy ngay hậu quả nếu nhập dư hàng (tốn phí tồn kho tuần), đổi mã liên tục (mất 6 tiếng rửa dị ứng) hay mua máy (trừ tiền mặt nhưng chuyển thành tài sản máy trên Định giá ròng). Việc tăng dần biến số qua 6 chương giúp tiếp thu tự nhiên mà không bị ngợp ở màn đầu.",
    evidence: {
      title: "Heatmap điểm nghẽn ST-04 (100% tải) & Lộ trình kiến thức",
      image: {
        src: "assets/screenshots/titofoundry_heatmap.webp",
        caption: "Chế độ Nhiệt Tải 3D: ST-04 (Conching) đỏ rực 100% tải — Bấm phóng to",
        contain: false
      },
      tableHeaders: ["Chương", "Biến số mở thêm", "Kiến thức ngành được lồng vào game"],
      tableRows: [
        ["CHP-01", "Sản xuất + Đơn SLA", "Định luật Little, Điểm nghẽn TOC (ST-04), Hao hụt 26.2%"],
        ["CHP-02", "Sự cố + Nâng cấp máy", "Điểm đặt hàng lại (ROP), Lead time 3 tuần, ISO 2451"],
        ["CHP-03–05", "Đào tạo + Thời tiết 33°C", "Rửa dị ứng SMED 6h, Kho FEFO, OEE & Hoàn vốn CAPEX"]
      ]
    },
    stack: "TypeScript • React 3D • Express • Blender",
    gallery: [
      { src: "assets/screenshots/titofoundry_3d.webp", caption: "Toàn cảnh nhà máy 6 trạm (ST-01 đến ST-06)", contain: false },
      { src: "assets/screenshots/titofoundry_clean.webp", caption: "Không gian xưởng 3D theo dõi dây chuyền sản xuất", contain: false },
      { src: "assets/screenshots/titofoundry_closeup.webp", caption: "Cận cảnh 4 trạm sản xuất chính (ST-02 đến ST-05)", contain: false },
      { src: "assets/screenshots/titofoundry_orbit.webp", caption: "Bố trí mặt bằng khu xử lý hạt thô (ST-01)", contain: false },
      { src: "assets/screenshots/titofoundry_heatmap.webp", caption: "Chế độ Nhiệt Tải (Heatmap) soi điểm nghẽn ST-04", contain: false },
      { src: "assets/screenshots/titofoundry_station.webp", caption: "Tab Sản Xuất theo dõi tải 6 trạm & điểm nghẽn", contain: false },
      { src: "assets/screenshots/titofoundry_orders.webp", caption: "Tab Vận Chuyển: Chọn 3 gói xe & tính thưởng SLA", contain: false },
      { src: "assets/screenshots/titofoundry_cskh_rd.webp", caption: "Tab CSKH & R&D: Đấu thầu đơn VIP & nâng cấp chất lượng", contain: false },
      { src: "assets/screenshots/titofoundry_analytics.webp", caption: "Tab P&L & Log: Báo cáo kết quả kinh doanh tuần", contain: false },
      { src: "assets/screenshots/titofoundry_lobby.webp", caption: "Sảnh chọn 6 Chương chiến dịch TitoFoundry", contain: false }
    ]
  }
];

/* Web Audio 8-bit chiptune SFX */
let sfxEnabled = false;
let audioCtx = null;

function ensureAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

function playChipTone(freq = 520, duration = 0.05, type = "square", delay = 0) {
  if (!sfxEnabled) return;
  try {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.04, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration);
  } catch (_) {}
}

function playChipPreset(name) {
  if (!sfxEnabled) return;
  const presets = {
    click: [[580, 0.04, "square", 0]],
    tab: [[520, 0.04, "square", 0], [740, 0.05, "square", 0.04]],
    open: [[440, 0.05, "square", 0], [660, 0.05, "square", 0.045], [880, 0.07, "square", 0.09]],
    close: [[480, 0.04, "square", 0], [320, 0.05, "square", 0.04]],
    coin: [[988, 0.05, "square", 0], [1319, 0.11, "square", 0.055]],
    quest: [[523, 0.06, "square", 0], [659, 0.06, "square", 0.06], [784, 0.06, "square", 0.12], [1047, 0.12, "square", 0.18]],
  };
  (presets[name] || presets.click).forEach(([f, d, t, w]) => playChipTone(f, d, t, w));
}

/* Render Vertical MECE Case Studies */
const casesContainer = document.getElementById("cases-container");

function renderEvidenceSidebar(ev) {
  const imgHtml = ev.image
    ? `
      <button type="button" class="evidence-img-btn ${ev.image.contain ? "is-contain" : ""} lightbox-trigger" data-src="${ev.image.src}" data-cap="${ev.image.caption}">
        <img src="${ev.image.src}" alt="${ev.image.caption}" loading="lazy" />
        <div class="evidence-cap">${ev.image.caption}</div>
      </button>
    `
    : "";

  const tableHtml = ev.tableRows
    ? `
      <table class="data-table">
        <thead><tr>${ev.tableHeaders.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
        <tbody>
          ${ev.tableRows.map((row) => `<tr>${row.map((cell, i) => `<td${i === row.length - 1 ? ' class="text-gold"' : ""}>${cell}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    `
    : "";

  const seatBarsHtml = ev.seatBars
    ? `
      <div class="sim-widget" data-case-sim="case-irich3d">
        <div class="sim-tabs">
          <button type="button" class="sim-tab-btn is-active" data-sim-tab="bot">KẾT QUẢ BOT 200 VÁN</button>
          <button type="button" class="sim-tab-btn" data-sim-tab="fix">PHƯƠNG ÁN SỬA</button>
        </div>
        <div class="sim-panel" data-sim-panel="bot">
          <div class="seat-bars" aria-label="Tỷ lệ thắng theo ghế">
            ${ev.seatBars
              .map(
                (s) => `
              <div class="seat-row">
                <span class="font-mono">${s.label}</span>
                <div class="meter-track"><div class="meter-fill meter-fill--${s.color}" data-pct="${s.pct}" style="width: 0%;"></div></div>
                <span class="font-mono text-${s.color}">${s.pct}%</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
        <div class="sim-panel" data-sim-panel="fix" hidden>
          <div class="sim-readout">
            <strong>Mục tiêu cân bằng (~25% / ghế):</strong>
            <ul>
              <li>Ghế đi đầu thắng 36,5% do chạm ô phát hàng &amp; mua thẻ sớm 1 nhịp — bù tiền (6đ/7đ) chưa đủ gỡ nhịp đầu.</li>
              <li>Hướng sửa v1.1: bù thêm <strong>1 nguyên liệu khởi điểm</strong> hoặc <strong>1 lượt đổi miễn phí</strong> cho ghế 2–4 để triệt tiêu lợi thế lượt 1.</li>
            </ul>
          </div>
        </div>
      </div>
    `
    : "";

  const tftCompareHtml =
    ev.tableRows && ev.tableHeaders && ev.tableHeaders[0] === "Chỉ số toàn cầu"
      ? `
      <div class="sim-widget" data-case-sim="case-tft">
        <div class="sim-tabs">
          <button type="button" class="sim-tab-btn is-active" data-sim-tab="s17">XEM MÙA 17</button>
          <button type="button" class="sim-tab-btn" data-sim-tab="s18">XEM MÙA 18</button>
        </div>
        <div class="sim-panel" data-sim-panel="s17">
          <div class="sim-stat-grid">
            <div class="sim-stat-cell"><div class="sim-stat-num text-red">34,6%</div><div class="sim-stat-lbl">Giữ chân Twitch</div></div>
            <div class="sim-stat-cell"><div class="sim-stat-num text-red">2,85 hạng</div><div class="sim-stat-lbl">Lệch đội hình</div></div>
            <div class="sim-stat-cell"><div class="sim-stat-num">1.132 ĐNG</div><div class="sim-stat-lbl">Titovip · 570 trận</div></div>
          </div>
        </div>
        <div class="sim-panel" data-sim-panel="s18" hidden>
          <div class="sim-stat-grid">
            <div class="sim-stat-cell"><div class="sim-stat-num text-green">45,8%</div><div class="sim-stat-lbl">Giữ chân (+11,2%)</div></div>
            <div class="sim-stat-cell"><div class="sim-stat-num text-green">0,62 hạng</div><div class="sim-stat-lbl">Lệch bản 18.7</div></div>
            <div class="sim-stat-cell"><div class="sim-stat-num text-gold">1.264 ĐNG</div><div class="sim-stat-lbl">#39 VN · 511 trận</div></div>
          </div>
        </div>
      </div>
    `
      : "";

  const pdfHtml = ev.pdfLink
    ? `<a href="${ev.pdfLink.href}" target="_blank" rel="noopener" class="pixel-btn pixel-btn--sm pixel-btn--ghost">${ev.pdfLink.label}</a>`
    : "";

  return `
    <aside class="case-evidence" aria-label="${ev.title}">
      <h4 class="evidence-title">${ev.title}</h4>
      ${imgHtml}
      ${tftCompareHtml}
      ${seatBarsHtml}
      ${tableHtml}
      ${pdfHtml}
    </aside>
  `;
}

function renderCases() {
  casesContainer.innerHTML = CASES.map(
    (c) => `
    <article id="${c.id}" class="case-card pixel-box">
      <header class="case-header">
        <div class="case-header-left">
          <div class="case-sprite-box">${c.sprite}</div>
          <div>
            <div class="case-code">${c.code}</div>
            <h3 class="case-title">${c.title}</h3>
            <div class="case-sub">${c.role}</div>
          </div>
        </div>
        <div class="case-chips">
          ${c.chips.map((ch) => `<span class="metric-chip">${ch}</span>`).join("")}
        </div>
      </header>

      <div class="insight-box">
        <div class="insight-label">TÓM TẮT QUYẾT ĐỊNH THIẾT KẾ</div>
        <p class="insight-text">${c.conclusion}</p>
      </div>

      <div class="case-body">
        <div class="mece-list">
          ${c.mece
            .map(
              (m) => `
            <div class="mece-item">
              <h3>${m.heading}</h3>
              <ul>${m.items.map((it) => `<li>${it}</li>`).join("")}</ul>
            </div>
          `
            )
            .join("")}
        </div>
        ${renderEvidenceSidebar(c.evidence)}
      </div>

      <div class="validation-box">
        <strong>${c.validationLabel || "Chỗ làm được &amp; Chỗ cần sửa tiếp:"}</strong> ${c.validation}
      </div>

      <footer class="case-footer">
        <span class="case-stack">Tech Stack: ${c.stack}</span>
        <div class="case-actions">
          ${c.articleLink ? `<a href="${c.articleLink.href}" class="pixel-btn pixel-btn--sm pixel-btn--ghost">${c.articleLink.label}</a>` : ""}
          <button type="button" class="pixel-btn pixel-btn--sm pixel-btn--gold toggle-gallery-btn" data-gallery="gallery-${c.id}" aria-expanded="false">
            XEM BỘ ẢNH &amp; SƠ ĐỒ THỰC TẾ (${c.gallery.length})
          </button>
        </div>
      </footer>

      <div id="gallery-${c.id}" class="gallery-drawer" hidden>
        <div class="gallery-grid">
          ${c.gallery
            .map(
              (g) => `
            <button type="button" class="gallery-item ${g.contain ? "is-contain" : ""} lightbox-trigger" data-src="${g.src}" data-cap="${g.caption}">
              <img src="${g.src}" alt="${g.caption}" loading="lazy" />
              <div class="gallery-cap">${g.caption}</div>
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    </article>
  `
  ).join("");

  document.querySelectorAll(".toggle-gallery-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      playChipPreset("open");
      const drawer = document.getElementById(btn.dataset.gallery);
      if (!drawer) return;
      const isOpening = drawer.hidden;
      drawer.hidden = !isOpening;
      btn.setAttribute("aria-expanded", String(isOpening));
      btn.classList.toggle("is-active", isOpening);
      btn.textContent = isOpening
        ? `THU GỌN BỘ ẢNH`
        : `XEM BỘ ẢNH & SƠ ĐỒ THỰC TẾ (${drawer.querySelectorAll(".gallery-item").length})`;
      if (isOpening) {
        const card = btn.closest(".case-card");
        if (card) markCaseVisited(card.id);
      }
    });
  });

  document.querySelectorAll(".sim-widget").forEach((widget) => {
    const tabs = widget.querySelectorAll(".sim-tab-btn");
    const panels = widget.querySelectorAll("[data-sim-panel]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        playChipPreset("tab");
        const target = tab.dataset.simTab;
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        panels.forEach((p) => {
          const match = p.dataset.simPanel === target;
          p.hidden = !match;
          if (match) animateMeterBars(p);
        });
      });
    });
  });

  document.querySelectorAll(".lightbox-trigger").forEach((el) => {
    el.addEventListener("click", () => {
      playChipPreset("open");
      openLightboxFromTrigger(el);
    });
  });
}

function animateMeterBars(scopeEl) {
  scopeEl.querySelectorAll(".meter-fill[data-pct]").forEach((bar) => {
    bar.style.width = "0%";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.width = `${bar.dataset.pct}%`;
      });
    });
  });
}

/* Sticky Jump Bar + 5-Pip Quest Progress */
const visitedCases = new Set();
let questCompletedPlayed = false;

function markCaseVisited(caseId) {
  if (!caseId || visitedCases.has(caseId)) return;
  visitedCases.add(caseId);
  const count = visitedCases.size;
  const pips = document.querySelectorAll("#hud-quest .quest-pip");
  const counter = document.getElementById("quest-count");
  const hudQuest = document.getElementById("hud-quest");
  pips.forEach((pip, idx) => pip.classList.toggle("is-done", idx < count));
  if (counter) counter.textContent = count >= 5 ? "5/5 CLEARED" : `${count}/5`;
  if (hudQuest) hudQuest.classList.toggle("is-complete", count >= 5);
  if (count >= 5 && !questCompletedPlayed) {
    questCompletedPlayed = true;
    playChipPreset("quest");
  }
}

function initScrollSpy() {
  const pills = document.querySelectorAll(".jump-pill");
  const sections = Array.from(pills)
    .map((p) => document.getElementById(p.dataset.target))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) {
    document.querySelectorAll(".case-card").forEach(animateMeterBars);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          pills.forEach((p) => p.classList.toggle("is-active", p.dataset.target === id));
          markCaseVisited(id);
          animateMeterBars(entry.target);
        }
      });
    },
    { rootMargin: "-25% 0px -45% 0px", threshold: 0.01 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* Lightbox Viewer with Prev/Next Gallery Navigation */
const lightboxBackdrop = document.getElementById("lightbox-modal");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxCounter = document.getElementById("lightbox-counter");
let lastLightboxFocus = null;
let lightboxItems = [];
let lightboxIdx = 0;

function showLightboxSlide(idx) {
  if (!lightboxItems.length) return;
  lightboxIdx = (idx + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[lightboxIdx];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  if (lightboxCounter) {
    lightboxCounter.textContent = `${lightboxIdx + 1} / ${lightboxItems.length}`;
  }
  const hasMultiple = lightboxItems.length > 1;
  if (lightboxPrev) lightboxPrev.disabled = !hasMultiple;
  if (lightboxNext) lightboxNext.disabled = !hasMultiple;
}

function openLightboxFromTrigger(triggerEl) {
  lastLightboxFocus = triggerEl || document.activeElement;
  const card = triggerEl.closest(".case-card");
  if (card) {
    const rawItems = Array.from(card.querySelectorAll(".lightbox-trigger")).map((el) => ({
      src: el.dataset.src,
      caption: el.dataset.cap,
    }));
    // Deduplicate consecutive or sidebar vs gallery identical src while preserving clicked match
    const seen = new Set();
    lightboxItems = rawItems.filter((it) => {
      if (seen.has(it.src)) return false;
      seen.add(it.src);
      return true;
    });
    const clickedSrc = triggerEl.dataset.src;
    const foundIdx = lightboxItems.findIndex((it) => it.src === clickedSrc);
    lightboxIdx = foundIdx >= 0 ? foundIdx : 0;
  } else {
    lightboxItems = [{ src: triggerEl.dataset.src, caption: triggerEl.dataset.cap }];
    lightboxIdx = 0;
  }
  showLightboxSlide(lightboxIdx);
  lightboxBackdrop.hidden = false;
  lightboxClose.focus();
}

function closeLightbox() {
  lightboxBackdrop.hidden = true;
  lightboxImg.src = "";
  playChipPreset("close");
  if (lastLightboxFocus && typeof lastLightboxFocus.focus === "function") {
    lastLightboxFocus.focus();
  }
}

lightboxClose.addEventListener("click", closeLightbox);
if (lightboxPrev) {
  lightboxPrev.addEventListener("click", () => {
    playChipPreset("tab");
    showLightboxSlide(lightboxIdx - 1);
  });
}
if (lightboxNext) {
  lightboxNext.addEventListener("click", () => {
    playChipPreset("tab");
    showLightboxSlide(lightboxIdx + 1);
  });
}
lightboxBackdrop.addEventListener("click", (e) => {
  if (e.target === lightboxBackdrop) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (lightboxBackdrop.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") {
    playChipPreset("tab");
    showLightboxSlide(lightboxIdx - 1);
  }
  if (e.key === "ArrowRight") {
    playChipPreset("tab");
    showLightboxSlide(lightboxIdx + 1);
  }
});

/* Interactive Hero Avatar RPG Bubble */
function initAvatarInteraction() {
  const avatarBtn = document.getElementById("hero-avatar");
  const speechBox = document.getElementById("avatar-speech");
  if (!avatarBtn || !speechBox) return;

  const lines = [
    "Top #39 Thách Đấu ĐTCL VN (1.264 ĐNG)",
    "4 game tự viết luật & dựng bản chơi thử!",
    "Test 200 ván bot IRICH 3D tìm lỗi cân bằng",
    "Sẵn sàng Full-time Onsite tại VNG Campus!",
  ];
  let idx = -1;
  let hideTimer = null;

  avatarBtn.addEventListener("click", () => {
    idx = (idx + 1) % lines.length;
    speechBox.textContent = lines[idx];
    speechBox.hidden = false;
    playChipPreset("coin");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      speechBox.hidden = true;
    }, 3600);
  });
}

/* HUD Toggles */
const toggleSfxBtn = document.getElementById("toggle-sfx");
toggleSfxBtn.addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  toggleSfxBtn.textContent = `SFX: ${sfxEnabled ? "ON" : "OFF"}`;
  toggleSfxBtn.setAttribute("aria-pressed", String(sfxEnabled));
  toggleSfxBtn.classList.toggle("is-active", sfxEnabled);
  if (sfxEnabled) playChipPreset("coin");
});

const toggleCrtBtn = document.getElementById("toggle-crt");
toggleCrtBtn.addEventListener("click", () => {
  const isOn = document.body.classList.toggle("scanlines-on");
  toggleCrtBtn.textContent = `CRT: ${isOn ? "ON" : "OFF"}`;
  toggleCrtBtn.setAttribute("aria-pressed", String(isOn));
  toggleCrtBtn.classList.toggle("is-active", isOn);
  playChipPreset("click");
});

/* Initial render */
renderCases();
initScrollSpy();
initAvatarInteraction();
if (typeof window.initPixelFX === "function") {
  window.initPixelFX(() => playChipPreset("tab"));
}
