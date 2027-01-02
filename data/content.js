/* NỘI DUNG RIÊNG: không đưa lên git (.gitignore). Sửa chữ, số đo, ảnh ở đây. */
window.CONTENT = {
 "meta": {
  "title": "Nguyễn Hoàng Cường, AI Engineer ADAS",
  "description": "Portfolio của Nguyễn Hoàng Cường: AI engineer intern mảng R&D ADAS (Visual SLAM, sensor fusion), AI trainee của Vingroup AI Talent Program. 11 dự án, kèm trang chạy thử."
 },
 "profile": {
  "name": "Nguyễn Hoàng Cường",
  "logo": "Hoàng Cường",
  "photo": "img/portrait.jpg",
  "cv": "",
  "status": "Sẵn sàng full-time từ 12/2026",
  "title": "AI Engineer",
  "titleAccent": "ADAS",
  "lead": [
   "AI engineer intern tại VinFast.",
   "AI trainee của Vingroup AI Talent Program."
  ],
  "facts": [
   [
    "Học vấn",
    "NEU, tốt nghiệp sớm từ cuối năm 3 (08/2026), GPA 3.5/4.0"
   ],
   [
    "Ngoại ngữ",
    "TOEIC 805"
   ]
  ]
 },
 "experience": [
  {
   "now": 1,
   "role": "AI Engineer intern",
   "where": "R&D ADAS · dự án theo NDA",
   "time": "10–12/2026"
  },
  {
   "now": 1,
   "role": "AI Trainee",
   "where": "Vingroup AI Talent Program",
   "time": "09/2026 – nay"
  },
  {
   "role": "Thực tập Full-stack",
   "where": "DATCOM Lab · TopJob AI: giao diện và back-end Node.js",
   "time": "06–09/2025"
  },
  {
   "role": "Cử nhân CNTT & Kinh tế số",
   "where": "NEU, tốt nghiệp sớm từ cuối năm 3",
   "time": "08/2026"
  }
 ],
 "radar": {
  "axes": [
   [
    "Thị giác máy tính",
    4
   ],
   [
    "LLM, agent",
    6
   ],
   [
    "Sản phẩm",
    3
   ],
   [
    "Dữ liệu, NLP",
    3
   ],
   [
    "Benchmark",
    2
   ],
   [
    "Sensor fusion",
    1
   ]
  ],
  "max": 6,
  "caption": "Số dự án theo từng mảng"
 },
 "pipeline": {
  "file": "slam_pipeline.py",
  "steps": [
   [
    "4 camera",
    "fisheye"
   ],
   [
    "Nắn ảnh",
    "undistort"
   ],
   [
    "VO",
    "từng camera"
   ],
   [
    "Kalman",
    "CAN + gyro"
   ],
   [
    "Pose graph",
    "SE(2)"
   ]
  ],
  "trace": "ATE camera trước 0,10 m · 14,2 ms/khung trên CPU · sai số rig 9,7 cm"
 },
 "metrics": [
  [
   "4,5×",
   "giảm sai số điểm cuối rig 4 camera"
  ],
  [
   "0,09→0,43",
   "F1 VLM tìm hư hỏng mặt đường"
  ],
  [
   "−70%",
   "độ trễ OCR check-in khách sạn"
  ]
 ],
 "ticker": [
  [
   "Dice 0,80",
   "phân đoạn lá lách 3D, 8 ca"
  ],
  [
   "74,8 → 90,0",
   "điểm multi-agent MCP"
  ],
  [
   "0,81 → 0,85",
   "context recall RAG luật (nhóm)"
  ],
  [
   "15/17",
   "đoạn nhận đúng người nói (SVM)"
  ],
  [
   "11/20",
   "ca RAG đạt, lỗi được phân loại"
  ],
  [
   "172",
   "lượt benchmark SLAM tự động"
  ],
  [
   "0,9 s",
   "OCR trung vị trên CPU"
  ],
  [
   "83% → 100%",
   "JSON hợp lệ sau fine-tune"
  ]
 ],
 "groups": {
  "cv": "Thị giác & cảm biến",
  "llm": "LLM ứng dụng",
  "other": "Khác"
 },
 "projectsIntro": "Bấm vào dự án bạn quan tâm để xem chi tiết.",
 "diagrams": {
  "slam": {
   "mobile": {
    "w": 340,
    "h": 470,
    "nodes": [
     [
      6,
      10,
      76,
      40,
      "Trước"
     ],
     [
      90,
      10,
      76,
      40,
      "Sau"
     ],
     [
      174,
      10,
      76,
      40,
      "Trái"
     ],
     [
      258,
      10,
      76,
      40,
      "Phải"
     ],
     [
      20,
      100,
      190,
      44,
      "Nắn ảnh fisheye"
     ],
     [
      20,
      190,
      190,
      44,
      "VO từng camera"
     ],
     [
      226,
      100,
      108,
      44,
      "CAN + gyro",
      "",
      "warm"
     ],
     [
      226,
      184,
      108,
      56,
      "Kalman",
      "cổng χ²",
      "warm"
     ],
     [
      75,
      290,
      190,
      60,
      "Đồ thị pose SE(2)",
      "đóng vòng có lọc",
      "hot"
     ],
     [
      110,
      405,
      120,
      46,
      "Pose xe",
      "",
      "hot"
     ]
    ],
    "edges": [
     [
      44,
      50,
      90,
      98,
      1
     ],
     [
      128,
      50,
      106,
      98,
      1
     ],
     [
      212,
      50,
      124,
      98,
      1
     ],
     [
      296,
      50,
      140,
      98,
      1
     ],
     [
      115,
      144,
      115,
      188,
      1
     ],
     [
      280,
      144,
      280,
      182,
      1
     ],
     [
      226,
      212,
      212,
      212
     ],
     [
      115,
      234,
      145,
      288,
      1
     ],
     [
      280,
      240,
      205,
      288,
      1
     ],
     [
      170,
      350,
      170,
      403,
      1
     ]
    ]
   },
   "label": "Sơ đồ: 4 camera qua nắn ảnh fisheye và VO, CAN và gyro qua Kalman, ghép vào đồ thị pose SE(2) để ra pose xe",
   "nodes": [
    [
     10,
     10,
     120,
     36,
     "Camera trước"
    ],
    [
     10,
     56,
     120,
     36,
     "Camera sau"
    ],
    [
     10,
     102,
     120,
     36,
     "Camera trái"
    ],
    [
     10,
     148,
     120,
     36,
     "Camera phải"
    ],
    [
     10,
     200,
     120,
     40,
     "CAN + gyro",
     "",
     "warm"
    ],
    [
     180,
     48,
     140,
     44,
     "Nắn ảnh fisheye"
    ],
    [
     180,
     120,
     140,
     44,
     "VO từng camera"
    ],
    [
     180,
     190,
     140,
     52,
     "Kalman, cổng χ²",
     "ghép vào tracker",
     "warm"
    ],
    [
     380,
     96,
     160,
     66,
     "Đồ thị pose SE(2)",
     "đóng vòng có lọc",
     "hot"
    ],
    [
     590,
     104,
     100,
     50,
     "Pose xe",
     "",
     "hot"
    ]
   ],
   "edges": [
    [
     130,
     28,
     178,
     70
    ],
    [
     130,
     74,
     178,
     70
    ],
    [
     130,
     120,
     178,
     70
    ],
    [
     130,
     166,
     178,
     70
    ],
    [
     250,
     92,
     250,
     118
    ],
    [
     130,
     220,
     178,
     216
    ],
    [
     250,
     190,
     250,
     166
    ],
    [
     320,
     142,
     378,
     130
    ],
    [
     320,
     216,
     378,
     150
    ],
    [
     540,
     129,
     588,
     129
    ]
   ]
  },
  "speaker": {
   "mobile": {
    "w": 340,
    "h": 420,
    "nodes": [
     [
      95,
      10,
      150,
      48,
      "~1 giây",
      "âm thanh"
     ],
     [
      85,
      105,
      170,
      56,
      "MFCC",
      "+ Δ + Δ²"
     ],
     [
      85,
      208,
      170,
      56,
      "240 chiều",
      "vector đặc trưng",
      "hot"
     ],
     [
      16,
      330,
      145,
      56,
      "SVM",
      "88,2%",
      "hot"
     ],
     [
      179,
      330,
      145,
      56,
      "KNN",
      "82,4%"
     ]
    ],
    "edges": [
     [
      170,
      58,
      170,
      103,
      1
     ],
     [
      170,
      161,
      170,
      206,
      1
     ],
     [
      150,
      264,
      90,
      328,
      1
     ],
     [
      190,
      264,
      250,
      328,
      1
     ]
    ]
   },
   "label": "Sơ đồ: khoảng 1 giây âm thanh, trích MFCC cộng delta thành vector 240 chiều, đưa vào SVM 88,2% và KNN 82,4%",
   "nodes": [
    [
     200,
     95,
     130,
     60,
     "MFCC",
     "+ Δ + Δ²"
    ],
    [
     370,
     95,
     110,
     60,
     "240 chiều",
     "vector đặc trưng",
     "hot"
    ],
    [
     530,
     45,
     150,
     50,
     "SVM",
     "88,2%",
     "hot"
    ],
    [
     530,
     155,
     150,
     50,
     "KNN",
     "82,4%"
    ]
   ],
   "edges": [
    [
     160,
     125,
     198,
     125
    ],
    [
     330,
     125,
     368,
     125
    ],
    [
     480,
     115,
     528,
     70
    ],
    [
     480,
     135,
     528,
     180
    ]
   ],
   "wave": {
    "bars": [
     10,
     22,
     40,
     58,
     30,
     16,
     48,
     74,
     60,
     34,
     20,
     44,
     66,
     86,
     70,
     40,
     26,
     52,
     78,
     56
    ],
    "label": "~1 giây âm thanh"
   }
  },
  "rag": {
   "mobile": {
    "w": 340,
    "h": 600,
    "nodes": [
     [
      75,
      10,
      190,
      52,
      "Luật + tin",
      "9 văn bản"
     ],
     [
      75,
      96,
      190,
      52,
      "Chunk theo loại",
      "điều luật / tin",
      "hot"
     ],
     [
      75,
      182,
      190,
      52,
      "Embedding",
      "384 chiều",
      "hot"
     ],
     [
      75,
      268,
      190,
      52,
      "ChromaDB",
      "570 đoạn",
      "hot"
     ],
     [
      14,
      354,
      148,
      52,
      "BM25",
      "theo từ khoá"
     ],
     [
      178,
      354,
      148,
      52,
      "Tìm dense",
      "cosine, top-k",
      "hot"
     ],
     [
      75,
      440,
      190,
      52,
      "RRF + ngưỡng",
      "0,547"
     ],
     [
      75,
      526,
      190,
      52,
      "LLM trả lời",
      "kèm trích dẫn"
     ]
    ],
    "edges": [
     [
      170,
      62,
      170,
      94,
      1
     ],
     [
      170,
      148,
      170,
      180,
      1
     ],
     [
      170,
      234,
      170,
      266,
      1
     ],
     [
      200,
      320,
      252,
      352,
      1
     ],
     [
      78,
      140,
      50,
      352,
      1
     ],
     [
      88,
      406,
      140,
      438,
      1
     ],
     [
      252,
      406,
      200,
      438,
      1
     ],
     [
      170,
      492,
      170,
      524,
      1
     ]
    ]
   },
   "label": "Sơ đồ pipeline RAG luật: văn bản, chunk theo loại, embedding, ChromaDB, tìm dense; BM25 chạy song song, gộp RRF và ngưỡng, LLM trả lời",
   "h": 256,
   "nodes": [
    [
     10,
     30,
     150,
     54,
     "Luật + tin",
     "9 văn bản"
    ],
    [
     190,
     30,
     150,
     54,
     "Chunk theo loại",
     "điều luật / tin",
     "hot"
    ],
    [
     370,
     30,
     150,
     54,
     "Embedding",
     "384 chiều",
     "hot"
    ],
    [
     550,
     30,
     140,
     54,
     "ChromaDB",
     "570 đoạn",
     "hot"
    ],
    [
     200,
     120,
     150,
     48,
     "Tìm dense",
     "cosine, top-k",
     "hot"
    ],
    [
     10,
     194,
     150,
     48,
     "BM25",
     "theo từ khoá"
    ],
    [
     390,
     150,
     140,
     54,
     "RRF + ngưỡng",
     "0,547"
    ],
    [
     560,
     150,
     130,
     54,
     "LLM trả lời",
     "kèm trích dẫn"
    ]
   ],
   "edges": [
    [
     160,
     57,
     188,
     57
    ],
    [
     340,
     57,
     368,
     57
    ],
    [
     520,
     57,
     548,
     57
    ],
    [
     620,
     84,
     290,
     118,
     1
    ],
    [
     200,
     84,
     85,
     192,
     1
    ],
    [
     350,
     144,
     388,
     170
    ],
    [
     160,
     218,
     388,
     186
    ],
    [
     530,
     177,
     558,
     177
    ]
   ]
  },
  "agent": {
   "mobile": {
    "w": 340,
    "h": 470,
    "nodes": [
     [
      95,
      10,
      150,
      44,
      "Ca khiếu nại"
     ],
     [
      85,
      92,
      170,
      54,
      "Coordinator",
      "điều phối",
      "hot"
     ],
     [
      6,
      200,
      104,
      40,
      "Entity"
     ],
     [
      118,
      200,
      104,
      40,
      "Order"
     ],
     [
      230,
      200,
      104,
      40,
      "Shipment"
     ],
     [
      62,
      256,
      104,
      40,
      "Payment"
     ],
     [
      174,
      256,
      104,
      40,
      "Policy"
     ],
     [
      85,
      338,
      170,
      54,
      "Verifier",
      "kiểm tra",
      "warm"
     ],
     [
      120,
      424,
      100,
      38,
      "JSON",
      "",
      "hot"
     ]
    ],
    "edges": [
     [
      170,
      54,
      170,
      90,
      1
     ],
     [
      130,
      146,
      58,
      198,
      1
     ],
     [
      170,
      146,
      170,
      198,
      1
     ],
     [
      210,
      146,
      282,
      198,
      1
     ],
     [
      114,
      296,
      140,
      336,
      1
     ],
     [
      226,
      296,
      200,
      336,
      1
     ],
     [
      58,
      240,
      92,
      345,
      1
     ],
     [
      282,
      240,
      248,
      345,
      1
     ],
     [
      170,
      392,
      170,
      422,
      1
     ]
    ]
   },
   "label": "Sơ đồ multi-agent: ca khiếu nại vào Coordinator, chia cho 5 chuyên gia Entity, Order, Shipment, Payment, Policy, qua Verifier ra JSON",
   "h": 250,
   "nodes": [
    [
     10,
     100,
     110,
     50,
     "Ca khiếu nại"
    ],
    [
     150,
     95,
     130,
     60,
     "Coordinator",
     "điều phối",
     "hot"
    ],
    [
     320,
     14,
     130,
     36,
     "Entity"
    ],
    [
     320,
     60,
     130,
     36,
     "Order"
    ],
    [
     320,
     106,
     130,
     36,
     "Shipment"
    ],
    [
     320,
     152,
     130,
     36,
     "Payment"
    ],
    [
     320,
     198,
     130,
     36,
     "Policy"
    ],
    [
     490,
     95,
     110,
     60,
     "Verifier",
     "kiểm tra",
     "warm"
    ],
    [
     630,
     105,
     60,
     40,
     "JSON",
     "",
     "hot"
    ]
   ],
   "edges": [
    [
     120,
     125,
     148,
     125
    ],
    [
     280,
     125,
     318,
     32
    ],
    [
     280,
     125,
     318,
     78
    ],
    [
     280,
     125,
     318,
     124
    ],
    [
     280,
     125,
     318,
     170
    ],
    [
     280,
     125,
     318,
     216
    ],
    [
     450,
     32,
     488,
     125
    ],
    [
     450,
     78,
     488,
     125
    ],
    [
     450,
     124,
     488,
     125
    ],
    [
     450,
     170,
     488,
     125
    ],
    [
     450,
     216,
     488,
     125
    ],
    [
     600,
     125,
     628,
     125
    ]
   ]
  },
  "react": {
   "mobile": {
    "w": 340,
    "h": 380,
    "nodes": [
     [
      6,
      10,
      150,
      46,
      "Câu hỏi"
     ],
     [
      184,
      10,
      150,
      50,
      "Trả lời",
      "hoặc dự phòng",
      "hot"
     ],
     [
      85,
      112,
      170,
      58,
      "LLM",
      "Thought",
      "hot"
     ],
     [
      14,
      222,
      140,
      54,
      "Chốt chặn",
      "số bước, lặp lại"
     ],
     [
      14,
      318,
      140,
      54,
      "MCP server",
      "2 công cụ",
      "hot"
     ],
     [
      186,
      270,
      140,
      54,
      "Observation"
     ]
    ],
    "edges": [
     [
      81,
      56,
      140,
      110,
      1
     ],
     [
      205,
      112,
      258,
      62,
      1
     ],
     [
      120,
      170,
      84,
      220,
      1
     ],
     [
      84,
      276,
      84,
      316,
      1
     ],
     [
      154,
      345,
      184,
      300
     ],
     [
      256,
      270,
      215,
      172,
      1
     ]
    ]
   },
   "label": "Sơ đồ vòng ReAct: câu hỏi vào LLM, qua chốt chặn tới MCP server, observation quay lại LLM, cuối cùng trả lời",
   "h": 250,
   "nodes": [
    [
     10,
     100,
     100,
     50,
     "Câu hỏi"
    ],
    [
     150,
     90,
     130,
     70,
     "LLM",
     "Thought",
     "hot"
    ],
    [
     320,
     24,
     150,
     54,
     "Chốt chặn",
     "số bước, lặp lại"
    ],
    [
     520,
     24,
     160,
     54,
     "MCP server",
     "2 công cụ",
     "hot"
    ],
    [
     520,
     140,
     160,
     50,
     "Observation"
    ],
    [
     320,
     186,
     150,
     54,
     "Trả lời",
     "hoặc dự phòng",
     "hot"
    ]
   ],
   "edges": [
    [
     110,
     125,
     148,
     125
    ],
    [
     280,
     110,
     318,
     51
    ],
    [
     470,
     51,
     518,
     51
    ],
    [
     600,
     78,
     600,
     138
    ],
    [
     520,
     165,
     282,
     140
    ],
    [
     280,
     145,
     318,
     213
    ]
   ]
  }
 },
 "projects": [
  {
   "group": "cv",
   "thumb": {
    "text": "SLAM"
   },
   "title": "Visual SLAM & sensor fusion",
   "demo": "demo/01_VSLAM_fisheye_du_lieu_cong_khai.html",
   "short": "Visual SLAM & sensor fusion",
   "role": "AI Engineer intern, R&D ADAS · 10–12/2026",
   "problem": "Xe cần biết chính xác vị trí khi đỗ tự động, chỉ bằng camera fisheye và cảm biến sẵn có, chạy thời gian thực trên CPU.",
   "steps": [
    [
     "Đo trước khi sửa.",
     "172 lượt chạy tự động bằng Docker cho 5 hệ SLAM, chấm ATE/RPE, so với LiDAR."
    ],
    [
     "Truy nguyên nhân gốc.",
     "12 nguyên nhân có đo đạc; thiết kế lại nắn ảnh fisheye và khởi tạo."
    ],
    [
     "Ghép cảm biến xe.",
     "CAN và gyro vào tracker bằng Kalman, cổng χ²."
    ],
    [
     "Ghép 4 camera.",
     "Đồ thị pose SE(2) và đóng vòng có lọc."
    ]
   ],
   "tech": [
    "Python",
    "C++",
    "Docker",
    "ORB-SLAM3",
    "DSO",
    "LSD",
    "SVO",
    "MultiCol"
   ],
   "caption": "Sơ đồ cách tiếp cận · dữ liệu dự án bảo mật theo NDA",
   "blocks": [
    {
     "diagram": "slam"
    }
   ],
   "kpis": [
    [
     "9,7 cm",
     "sai số điểm cuối rig 4 camera, từ 43,5 cm"
    ],
    [
     "0,10 m",
     "ATE camera trước, từ 3,4 m"
    ],
    [
     "0,30 → 0,17 m",
     "độ trôi 1 camera trên 31 m, khi ghép CAN + gyro"
    ],
    [
     "14,2 ms",
     "mỗi khung trên CPU, ATE 0,098 m"
    ]
   ]
  },
  {
   "group": "cv",
   "thumb": {
    "img": "img/vlm-hero.jpg"
   },
   "title": "Fine-tune VLM tìm hư hỏng mặt đường",
   "demo": "demo/02_VLM_QLoRA_hu_hong_mat_duong.html",
   "repo": "https://github.com/5cuong/qwen3vl-qlora-road-damage",
   "short": "Fine-tune VLM tìm hư hỏng mặt đường",
   "role": "Dự án thực hành cá nhân · 10/2026 – nay",
   "problem": "Tìm ổ gà, vết nứt, nắp cống trong ảnh camera hành trình, trả hộp bao dạng JSON.",
   "steps": [
    [
     "Chia theo phiên ghi",
     "(1.422 / 276 / 311 ảnh) để cảnh test không rò vào tập train."
    ],
    [
     "Mở khoá từng khối:",
     "LoRA trên LLM → projector FP32 → LoRA trên ViT."
    ],
    [
     "Sửa lỗi 4-bit:",
     "trọng số train ở FP32, chỉ tính loss trên câu trả lời."
    ]
   ],
   "tech": [
    "Qwen3-VL-4B",
    "QLoRA 4-bit",
    "PEFT",
    "A100 40 GB"
   ],
   "caption": "Xanh: ground truth, đỏ: dự đoán của cấu hình được chọn (E3)",
   "blocks": [
    {
     "images": [
      [
       "img/vlm-hero.jpg",
       "Ảnh mặt đường có hộp bao ground truth và dự đoán",
       ""
      ],
      [
       "img/vlm-ex.jpg",
       "Đúng nắp cống, đoán thừa một ổ gà",
       "Đúng nắp cống, đoán thừa một ổ gà"
      ]
     ],
     "cols": "1fr 1fr"
    },
    {
     "bars": {
      "title": "F1 trên 311 ảnh test",
      "rows": [
       [
        "E0 zero-shot",
        0.089
       ],
       [
        "E1 LoRA LLM",
        0.263
       ],
       [
        "E2 + projector",
        0.348
       ],
       [
        "E3 + LoRA ViT",
        0.425,
        "h"
       ],
       [
        "E4 rank 4",
        0.408
       ],
       [
        "E4 rank 64",
        0.428
       ]
      ],
      "max": 0.45,
      "dec": 3
     }
    }
   ],
   "kpis": [
    [
     "0,09 → 0,43",
     "F1 test (4,8×)"
    ],
    [
     "83% → 100%",
     "câu trả lời là JSON hợp lệ"
    ],
    [
     "10,1 GB",
     "VRAM đỉnh, 148M tham số train"
    ]
   ]
  },
  {
   "group": "cv",
   "thumb": {
    "img": "img/travel-journey.jpg"
   },
   "title": "Smart-TravelLife: check-in khách sạn bằng AI",
   "demo": "demo/03_Kiosk_check_in_eKYC.html",
   "short": "Smart-TravelLife",
   "role": "Team Lead/PO, nhóm 4 người · 09–10/2026",
   "problem": "Khách tự check-in tại kiosk: đọc CCCD/hộ chiếu, so khớp khuôn mặt, kiểm tra người thật, cấp phòng. Ca không chắc chắn chuyển lễ tân.",
   "steps": [
    [
     "OCR hai tầng",
     "PaddleOCR + VietOCR, đọc MRZ; độ trễ trung vị 3,0 → 0,9 s trên CPU (thẻ tổng hợp rõ nét)."
    ],
    [
     "Khuôn mặt:",
     "YuNet + ArcFace ONNX (~7,5 ms/embedding), hai ngưỡng tạo vùng chuyển lễ tân."
    ],
    [
     "Chống ảnh giả:",
     "chưa chứng minh được người thật thì máy chủ chặn tự hoàn tất, chuyển lễ tân. Ảnh lưu sẵn tự qua 2 → 0 trên 8 ca; riêng mô hình vẫn lọt 4/7 ảnh giả."
    ],
    [
     "Quyết định cuối",
     "do luật PASS/REVIEW/FAIL, không do LLM."
    ]
   ],
   "tech": [
    "PaddleOCR",
    "VietOCR",
    "ArcFace",
    "ONNX",
    "LangGraph"
   ],
   "caption": "MVP với khách giả lập, số giấy tờ đã che · 5/5 kịch bản end-to-end đạt với AI giả lập",
   "blocks": [
    {
     "images": [
      [
       "img/travel-journey.jpg",
       "Kiosk hướng dẫn khách 5 bước nhận phòng",
       "Kiosk hướng dẫn 5 bước nhận phòng"
      ],
      [
       "img/travel-evidence.jpg",
       "Lễ tân xem bằng chứng ca sai người",
       "Ca sai người (M03, điểm giả lập): 0,31 dưới ngưỡng 0,82"
      ]
     ],
     "cols": "1.4fr 1fr"
    }
   ],
   "kpis": [
    [
     "−70%",
     "độ trễ OCR trên CPU, 3,0 → 0,9 s (1 thẻ tổng hợp, đo 3 lần)"
    ],
    [
     "< 3 s",
     "AI xử lý một lượt check-in trên CPU, ước tính 1,6–2,4 s sau tối ưu OCR"
    ],
    [
     "2 → 0",
     "ảnh lưu sẵn tự hoàn tất, 8 ca API tổng hợp"
    ]
   ]
  },
  {
   "group": "cv",
   "thumb": {
    "img": "img/medical-pred.jpg",
    "pos": "left"
   },
   "title": "Phân đoạn ảnh y khoa 3D cho mô phỏng VR",
   "demo": "demo/04_Phan_doan_la_lach_CT_3D.html",
   "short": "Phân đoạn ảnh y khoa 3D cho mô phỏng VR",
   "role": "Full-stack Developer & Data Analyst · 04–05/2026",
   "problem": "Tách lá lách khỏi ảnh CT 3D, chuyển thành mesh để xem bằng VR. Dữ liệu MSD Task09: 41 ảnh CT.",
   "steps": [
    [
     "Tiền xử lý:",
     "cùng khoảng cách voxel, cửa sổ HU mô mềm."
    ],
    [
     "Mất cân bằng:",
     "patch cân bằng lá lách / nền, Dice + cross-entropy."
    ],
    [
     "Mô hình:",
     "3D U-Net, dự đoán cả khối bằng sliding window."
    ]
   ],
   "tech": [
    "PyTorch",
    "MONAI",
    "3D Slicer"
   ],
   "caption": "Ca kiểm định tốt nhất: CT, ground truth, dự đoán (Dice 0,92)",
   "blocks": [
    {
     "images": [
      [
       "img/medical-pred.jpg",
       "CT, ground truth và dự đoán, Dice 0,92",
       ""
      ]
     ]
    },
    {
     "images": [
      [
       "img/medical-curve.png",
       "Train loss và Dice kiểm định qua 100 epoch",
       "Train loss và Dice kiểm định, 100 epoch"
      ],
      [
       "img/medical-mesh.jpg",
       "Mesh 3D của lá lách trong 3D Slicer",
       "Mesh 3D trong 3D Slicer"
      ]
     ],
     "cols": "2.4fr 1fr"
    }
   ],
   "kpis": [
    [
     "Dice 0,80",
     "trung bình 8 ca kiểm định (± 0,13), cũng là tập chọn checkpoint"
    ],
    [
     "0,92",
     "ca tốt nhất; 6/8 ca trên 0,84"
    ]
   ]
  },
  {
   "group": "cv",
   "thumb": {
    "text": "MFCC",
    "art": "speaker"
   },
   "title": "Nhận diện người nói",
   "demo": "demo/05_Nhan_dien_nguoi_noi_MFCC.html",
   "short": "Nhận diện người nói",
   "role": "Dự án cá nhân · 02–03/2026",
   "problem": "Nhận ra ai đang nói từ đoạn âm khoảng 1 giây. Đoạn âm ngắn mang ít thông tin, nên chất lượng đặc trưng quyết định kết quả.",
   "steps": [
    [
     "MFCC",
     "mô tả âm sắc giọng nói."
    ],
    [
     "Δ và Δ²",
     "giữ thông tin thay đổi theo thời gian, ghép thành vector 240 chiều."
    ],
    [
     "SVM và KNN",
     "chạy song song; hai mô hình khác kết luận thì báo không chắc."
    ]
   ],
   "tech": [
    "Python",
    "librosa",
    "scikit-learn"
   ],
   "caption": "Sơ đồ pipeline",
   "blocks": [
    {
     "diagram": "speaker"
    }
   ],
   "kpis": [
    [
     "88,2%",
     "SVM, 15/17 đoạn test"
    ],
    [
     "82,4%",
     "KNN, 14/17 đoạn; test cắt từ cùng bản ghi với train, 5 người"
    ]
   ]
  },
  {
   "group": "llm",
   "thumb": {
    "img": "img/rag-ab.png"
   },
   "title": "Chatbot RAG luật tiêu dùng tiếng Việt",
   "demo": "demo/06_RAG_luat_bao_ve_nguoi_tieu_dung.html",
   "short": "Chatbot RAG luật tiêu dùng tiếng Việt",
   "role": "Thành viên nhóm 4 người; phần mình làm: chunking, embedding, chỉ mục, tìm kiếm dense · 09/2026",
   "problem": "Cắt ngang một điều luật là mất nghĩa; tin tức thì ngắn. Một cỡ chunk không hợp cả hai.",
   "steps": [
    [
     "Chunk theo loại văn bản:",
     "luật tách theo điều, khoản (1.200 / 150); tin tách theo tiêu đề, đoạn (700 / 80)."
    ],
    [
     "Embedding local:",
     "MiniLM-L12 đa ngôn ngữ, 384 chiều; cosine trong ChromaDB."
    ],
    [
     "Tìm kết hợp:",
     "Dense + BM25 gộp bằng RRF; ngưỡng 0,547 để từ chối câu ngoài phạm vi."
    ]
   ],
   "tech": [
    "ChromaDB",
    "BM25",
    "RRF",
    "MiniLM-L12"
   ],
   "caption": "Pipeline của nhóm. Ô đất nung: phần mình làm",
   "blocks": [
    {
     "diagram": "rag"
    },
    {
     "bars": {
      "title": "A/B của nhóm, 16 câu, chỉ số so trùng từ",
      "rows": [
       [
        "Recall · dense",
        0.81
       ],
       [
        "Recall · hybrid",
        0.854,
        "h"
       ],
       [
        "Precision · dense",
        0.512
       ],
       [
        "Precision · hybrid",
        0.487,
        "h"
       ],
       [
        "Relevance · dense",
        0.732
       ],
       [
        "Relevance · hybrid",
        0.753,
        "h"
       ]
      ],
      "max": 1,
      "dec": 3
     }
    }
   ],
   "kpis": [
    [
     "0,81 → 0,85",
     "context recall, dense → hybrid (16 câu, đánh giá của nhóm)"
    ],
    [
     "24/24",
     "câu tách đúng trong / ngoài phạm vi, trên chính tập chọn ngưỡng"
    ],
    [
     "0,166 s",
     "truy hồi mỗi câu với hybrid, chưa tính LLM"
    ]
   ]
  },
  {
   "group": "llm",
   "thumb": {
    "img": "img/agent-scores.png"
   },
   "title": "Multi-agent xử lý khiếu nại qua công cụ MCP",
   "demo": "demo/07_Multi_agent_khieu_nai_MCP.html",
   "short": "Multi-agent xử lý khiếu nại qua công cụ MCP",
   "role": "Bản cá nhân dự cuộc thi có chấm điểm; mình làm: workflow điều tra, bước revision · 09/2026",
   "problem": "Lời khách chỉ là giả thuyết; chỉ bằng chứng do công cụ MCP trả về mới xác nhận được. Tin lời khách là hoàn tiền nhầm người.",
   "steps": [
    [
     "Xác định đúng đơn hàng trước;",
     "không khớp thì đánh dấu cần điều tra."
    ],
    [
     "Không bịa bằng chứng:",
     "chỉ dùng tham chiếu công cụ trả về."
    ],
    [
     "Dữ liệu mâu thuẫn",
     "thì hạ độ tin cậy."
    ],
    [
     "Hoàn tiền",
     "ở luồng chính không vượt số đã thu trừ số đã hoàn."
    ],
    [
     "Bước revision",
     "điền mức xử lý mặc định theo chính sách cuộc thi cho ca còn bỏ ngỏ; bản thực tế cần tính lại từ thanh toán."
    ]
   ],
   "tech": [
    "Python",
    "MCP",
    "JSON Schema"
   ],
   "caption": "Chuyên gia là code xác định, không phải lời gọi LLM tự do",
   "blocks": [
    {
     "diagram": "agent"
    },
    {
     "bars": {
      "title": "Điểm lần nộp tốt nhất (thang 100)",
      "rows": [
       [
        "Schema",
        93.8,
        "h"
       ],
       [
        "MCP provenance",
        93.8,
        "h"
       ],
       [
        "Multi-agent",
        93.8,
        "h"
       ],
       [
        "Calibration",
        93.6,
        "h"
       ],
       [
        "Semantic",
        90.9,
        "h"
       ],
       [
        "Consistency",
        90.7,
        "h"
       ],
       [
        "Evidence",
        84.4,
        "h"
       ],
       [
        "Tool efficiency",
        76,
        "w"
       ]
      ],
      "max": 100,
      "dec": 1
     }
    }
   ],
   "kpis": [
    [
     "74,8 → 90,0",
     "tổng điểm qua các lần nộp"
    ],
    [
     "76,0",
     "điểm yếu nhất: hiệu quả gọi công cụ"
    ]
   ]
  },
  {
   "group": "llm",
   "thumb": {
    "img": "img/rag-cases.png"
   },
   "title": "Đánh giá và phân tích lỗi hệ thống RAG",
   "repo": "https://github.com/5cuong/rag-evaluation",
   "demo": "demo/08_Danh_gia_RAG_va_phan_tich_loi.html",
   "short": "Đánh giá và phân tích lỗi hệ thống RAG",
   "role": "Dự án thực hành cá nhân · 09–10/2026",
   "problem": "Câu trả lời RAG sai ở hai chỗ: lấy sai văn bản, hoặc bịa ngoài văn bản. Một con số \"độ chính xác\" che mất chỗ hỏng, nên mỗi ca được chấm cả hai phía.",
   "steps": [
    [
     "Bộ 20 câu chuẩn:",
     "5 dễ, 7 trung bình, 5 khó, 3 tấn công (prompt injection, bẫy chính sách)."
    ],
    [
     "5 chỉ số offline",
     "và LLM-as-judge có phương án dự phòng."
    ],
    [
     "Phân tích \"5 Whys\"",
     "trên ca tệ nhất: ở ca A03, gợi ý \"sửa truy xuất\" bị bác vì đoạn cần thiết đã được lấy về."
    ]
   ],
   "tech": [
    "BM25",
    "Qwen2.5-Coder 7B",
    "Ollama",
    "LLM-as-judge"
   ],
   "caption": "Hệ thống được đánh giá: BM25 + Qwen2.5-Coder 7B qua Ollama",
   "blocks": [
    {
     "bars": {
      "title": "Trung bình 5 chỉ số trên 20 ca",
      "rows": [
       [
        "Context precision",
        0.894,
        "h"
       ],
       [
        "Context recall",
        0.864,
        "h"
       ],
       [
        "Faithfulness",
        0.753,
        "h"
       ],
       [
        "Answer relevance",
        0.659,
        "w"
       ],
       [
        "Completeness",
        0.561,
        "w"
       ]
      ],
      "max": 1,
      "dec": 3
     }
    },
    {
     "images": [
      [
       "img/rag-cases.png",
       "Điểm tổng từng ca",
       "Điểm tổng từng ca"
      ]
     ],
     "maxw": "520px"
    }
   ],
   "kpis": [
    [
     "11/20",
     "ca đạt (55%)"
    ],
    [
     "3 / 3 / 2 / 1",
     "bịa, lạc đề, không liên quan, thiếu (nhãn tự động theo trùng từ)"
    ]
   ]
  },
  {
   "group": "llm",
   "thumb": {
    "text": "ReAct",
    "art": "react"
   },
   "title": "Agent ReAct tư vấn tài chính cá nhân",
   "demo": "demo/09_Agent_ReAct_tai_chinh.html",
   "short": "Agent ReAct tư vấn tài chính cá nhân",
   "role": "Dự án thực hành cá nhân · 09/2026",
   "problem": "\"Khách KH001 cần tiết kiệm bao nhiêu mỗi tháng để mua nhà sau 5 năm?\" cần dữ liệu thật, phép tính và kế hoạch được lưu.",
   "steps": [
    [
     "Câu hỏi chung",
     "trả lời thẳng, không gọi công cụ."
    ],
    [
     "Chỉ tra dữ liệu khi cần;",
     "nối 2 công cụ khi bước sau cần kết quả bước trước."
    ],
    [
     "Không tìm thấy thì nói thẳng,",
     "không bịa."
    ],
    [
     "Chốt chặn:",
     "giới hạn số bước, không gọi lặp, báo lỗi định dạng, trả lời dự phòng."
    ]
   ],
   "tech": [
    "Python",
    "MCP",
    "Gemini 2.5 Flash"
   ],
   "caption": "Sơ đồ vòng ReAct · công cụ: financial_profile_query, create_financial_plan",
   "blocks": [
    {
     "diagram": "react"
    }
   ],
   "kpis": [
    [
     "5/5",
     "kịch bản đạt với LLM giả lập (mock), chưa chạy trên LLM thật"
    ],
    [
     "3",
     "provider đổi được: Gemini, OpenAI, mock"
    ]
   ]
  },
  {
   "group": "other",
   "thumb": {
    "img": "img/finance-1.png"
   },
   "title": "Quản lý tài chính cá nhân & SME có tư vấn AI",
   "demo": "demo/10_Quan_ly_tai_chinh_AI.html",
   "short": "Quản lý tài chính cá nhân & SME có tư vấn AI",
   "role": "Dự án cá nhân, End-to-end System Owner · 05–08/2026",
   "problem": "Cá nhân và doanh nghiệp nhỏ thường theo dõi dòng tiền bằng bảng tính thủ công và khó biết nên dùng tiền nhàn rỗi thế nào.",
   "steps": [
    [
     "Chuẩn hoá giao dịch,",
     "tính chỉ số tài chính và dòng tiền hằng tháng."
    ],
    [
     "Dự báo dòng tiền",
     "bằng Prophet."
    ],
    [
     "Trợ lý LLM",
     "kết hợp API giá cổ phiếu gợi ý dùng tiền nhàn rỗi."
    ],
    [
     "Tự xuất",
     "báo cáo Word và dashboard."
    ]
   ],
   "tech": [
    "Next.js",
    "FastAPI",
    "PostgreSQL",
    "Docker",
    "Prophet"
   ],
   "caption": "Tổng quan tài sản, thu chi (trên); chỉ số tài chính cá nhân (dưới)",
   "blocks": [
    {
     "images": [
      [
       "img/finance-1.png",
       "Màn hình tổng quan tài sản và thu chi",
       ""
      ],
      [
       "img/finance-2.png",
       "Màn hình chỉ số tài chính cá nhân",
       ""
      ]
     ],
     "cols": "1fr 1fr"
    }
   ],
   "kpis": [
    [
     "End-to-end",
     "tự làm từ dữ liệu, mô hình, API đến giao diện"
    ]
   ]
  },
  {
   "group": "other",
   "thumb": {
    "img": "img/news-tsne.png"
   },
   "title": "Phân tích chủ đề tin tức tiếng Việt",
   "demo": "demo/11_Chu_de_tin_tuc_LDA.html",
   "short": "Phân tích chủ đề tin tức tiếng Việt",
   "role": "Dự án cá nhân · 02–03/2026",
   "problem": "Tìm các chủ đề chính trong tin tức tiếng Việt khi không có nhãn.",
   "steps": [
    [
     "Lần 1:",
     "RSS hai báo, LDA 5 chủ đề, chủ đề bị lẫn."
    ],
    [
     "Lần 2:",
     "350 bài một chuyên mục, stopword tự xây, giữ từ ghép, TF-IDF rồi đếm cho LDA."
    ]
   ],
   "tech": [
    "BeautifulSoup",
    "underthesea",
    "LDA",
    "t-SNE"
   ],
   "caption": "Bảy chủ đề: Đảng & Quốc hội, cháy nổ, thời tiết, đô thị, hạ tầng, lao động & Tết, giao thông",
   "blocks": [
    {
     "images": [
      [
       "img/news-tsne.png",
       "t-SNE các bài báo",
       "t-SNE các bài báo theo chủ đề"
      ],
      [
       "img/news-keywords.png",
       "Từ khoá nặng nhất của từng chủ đề",
       "Từ khoá nặng nhất từng chủ đề"
      ]
     ],
     "cols": "1fr 1fr"
    }
   ],
   "kpis": [
    [
     "7",
     "chủ đề, số chủ đề chọn bằng tay"
    ],
    [
     "21%",
     "74/350 bài thuộc chủ đề lớn nhất, khớp lịch chính trị lúc đó"
    ]
   ]
  }
 ],
 "labIntro": "",
 "lab": [
  {
   "name": "Visual SLAM",
   "p": 0,
   "file": "slam_pipeline.py",
   "steps": [
    [
     "4 camera fisheye",
     "ảnh thô, méo mạnh ở mép",
     "Bốn camera fisheye quanh xe cho ảnh méo mạnh ở mép; dùng thẳng thì tracker mất điểm."
    ],
    [
     "Nắn ảnh",
     "undistort, khởi tạo lại",
     "Thiết kế lại bước nắn ảnh fisheye và khởi tạo, sau khi truy 12 nguyên nhân gốc có đo đạc."
    ],
    [
     "VO từng camera",
     "ước lượng chuyển động",
     "Mỗi camera ước lượng chuyển động riêng; camera trước đạt ATE 0,10 m, từ 3,4 m."
    ],
    [
     "Kalman + χ²",
     "CAN và gyro của xe",
     "CAN và gyro đưa vào tracker bằng Kalman, cổng χ² loại đo đạc lệch; độ trôi 1 camera giảm 45%."
    ],
    [
     "Pose graph SE(2)",
     "ghép 4 camera, đóng vòng",
     "Đồ thị pose SE(2) ghép bốn camera và đóng vòng có lọc: sai số điểm cuối 43,5 → 9,7 cm."
    ]
   ]
  },
  {
   "name": "RAG luật",
   "p": 5,
   "file": "rag_law.py",
   "steps": [
    [
     "9 văn bản",
     "luật + tin tức",
     "Chín văn bản luật tiêu dùng và tin tức, hai loại có cấu trúc rất khác nhau."
    ],
    [
     "Chunk theo loại",
     "điều khoản / đoạn tin",
     "Luật tách theo điều, khoản (1.200 ký tự, chồng 150); tin tách theo tiêu đề, đoạn (700 / 80)."
    ],
    [
     "Embedding",
     "MiniLM-L12, 384 chiều",
     "Embedding chạy local, lưu 570 đoạn vào ChromaDB."
    ],
    [
     "Dense + BM25",
     "gộp bằng RRF",
     "Tìm kết hợp: recall 0,810 → 0,854 so với chỉ dense, đổi lại chậm hơn (0,065 → 0,166 s/câu)."
    ],
    [
     "Ngưỡng 0,547",
     "từ chối ngoài phạm vi",
     "Câu trong phạm vi có điểm 0,60–0,82, ngoài phạm vi 0,19–0,49; ngưỡng 0,547 nằm giữa hai dải, chọn trên chính 24 câu này."
    ]
   ]
  },
  {
   "name": "Multi-agent MCP",
   "p": 6,
   "file": "complaint_agents.py",
   "steps": [
    [
     "Ca khiếu nại",
     "lời khách là giả thuyết",
     "Lời khách chỉ là giả thuyết, chưa phải sự thật."
    ],
    [
     "Coordinator",
     "điều phối theo workflow",
     "Coordinator chạy workflow điều tra xác định, không để LLM tự do gọi công cụ."
    ],
    [
     "5 chuyên gia",
     "Entity, Order, Shipment, Payment, Policy",
     "Mỗi chuyên gia gọi công cụ MCP và chỉ dùng tham chiếu công cụ trả về làm bằng chứng."
    ],
    [
     "Verifier",
     "revision theo chính sách",
     "Bước revision xử lý ca còn bỏ ngỏ theo mức mặc định của cuộc thi; dữ liệu mâu thuẫn thì hạ độ tin cậy."
    ],
    [
     "JSON",
     "đúng schema",
     "Kết quả JSON đúng schema; tổng điểm tăng 74,8 → 90,0 qua các lần nộp."
    ]
   ]
  }
 ],
 "journey": [
  [
   "AI Engineer intern",
   "R&D ADAS (dự án theo NDA). Visual SLAM đa camera, sensor fusion CAN và gyro.",
   "10–12/2026"
  ],
  [
   "AI Trainee",
   "Vingroup AI Talent Program (Nhân tài AI Thực chiến). Team Lead/PO Smart-TravelLife.",
   "09/2026 – nay"
  ],
  [
   "Cử nhân CNTT & Kinh tế số",
   "NEU, tốt nghiệp sớm từ cuối năm 3.",
   "08/2026"
  ],
  [
   "Thực tập Full-stack",
   "DATCOM Lab. TopJob AI (cv.neu.edu.vn): giao diện và back-end Node.js cho trang tạo CV và gợi ý việc làm.",
   "06–09/2025"
  ]
 ],
 "skills": [
  [
   "Thị giác, SLAM",
   [
    "C++",
    "OpenCV",
    "ORB-SLAM3",
    "DSO",
    "LSD-SLAM",
    "SVO",
    "MultiCol",
    "Visual odometry",
    "Pose graph SE(2)"
   ]
  ],
  [
   "Cảm biến, đánh giá",
   [
    "Sensor fusion",
    "Kalman filter",
    "CAN, gyro",
    "LiDAR ground truth",
    "ATE / RPE",
    "Benchmark tự động"
   ]
  ],
  [
   "Học sâu, VLM",
   [
    "Python",
    "PyTorch",
    "Qwen3-VL",
    "QLoRA",
    "PEFT",
    "MONAI",
    "3D U-Net",
    "3D Slicer",
    "ONNX Runtime"
   ]
  ],
  [
   "OCR, khuôn mặt",
   [
    "PaddleOCR",
    "VietOCR",
    "YuNet",
    "ArcFace",
    "Liveness"
   ]
  ],
  [
   "LLM, agent",
   [
    "LangGraph",
    "MCP",
    "ReAct",
    "RAG",
    "ChromaDB",
    "BM25, RRF",
    "Ollama",
    "Gemini",
    "LLM-as-judge"
   ]
  ],
  [
   "Dữ liệu, NLP",
   [
    "scikit-learn",
    "librosa",
    "Prophet",
    "LDA",
    "TF-IDF",
    "t-SNE",
    "underthesea",
    "BeautifulSoup"
   ]
  ],
  [
   "Sản phẩm, triển khai",
   [
    "FastAPI",
    "Next.js",
    "PostgreSQL",
    "Docker",
    "JSON Schema"
   ]
  ]
 ],
 "eduStats": [
  [
   "3 năm",
   "học xong cử nhân"
  ],
  [
   "3.5/4.0",
   "GPA tại NEU"
  ],
  [
   "805",
   "TOEIC"
  ]
 ],
 "education": "Cử nhân CNTT & Kinh tế số, NEU, 09/2023 – 08/2026, tốt nghiệp sớm từ cuối năm 3, GPA 3.5/4.0.",
 "certificates": [
  [
   "Giải thưởng",
   "Top 3 Mini Hackathon",
   "AI Thực chiến"
  ],
  [
   "Vai trò",
   "AI Ambassador VinUni",
   "2026–2027"
  ],
  [
   "Giải thưởng",
   "Top 100 Tài năng Kinh tế số",
   ""
  ],
  [
   "Danh hiệu",
   "Sinh viên 5 tốt",
   "2025–2026"
  ],
  [
   "Chứng chỉ",
   "TOEIC 805",
   "Tiếng Anh"
  ],
  [
   "Chứng nhận",
   "Nhân tài AI Thực chiến",
   "Vingroup"
  ],
  [
   "Chứng chỉ",
   "COSPro",
   "Lập trình"
  ],
  [
   "Chứng chỉ",
   "Samsung Big Data",
   "Samsung"
  ]
 ],
 "contact": {
  "title": "Let's Work Together",
  "text": "Tôi đang tìm vị trí full-time về AI cho xe và sản phẩm AI, bắt đầu từ 12/2026.",
  "email": "hoangcuong170825@gmail.com",
  "phone": "0981 099 559",
  "socials": [
   {
    "icon": "linkedin",
    "label": "LinkedIn",
    "handle": "Nguyễn Hoàng Cường",
    "url": "https://www.linkedin.com/in/c%C6%B0%E1%BB%9Dng-nguy%E1%BB%85n-ho%C3%A0ng-0266962a3/"
   },
   {
    "icon": "github",
    "label": "GitHub",
    "handle": "5cuong",
    "url": "https://github.com/5cuong"
   },
   {
    "icon": "facebook",
    "label": "Facebook",
    "handle": "hoangcuong1725neu",
    "url": "https://www.facebook.com/hoangcuong1725neu"
   },
   {
    "icon": "tiktok",
    "label": "TikTok",
    "handle": "@hoangcuong.vf",
    "url": "https://www.tiktok.com/@hoangcuong.vf"
   }
  ]
 },
 "footerNote": ""
};
