/* NỘI DUNG MẪU: chép thành data/content.js rồi sửa. File này được đưa lên git để khung chạy được. */
window.CONTENT = {
 "demo": "Đây là nội dung mẫu. Tạo file data/content.js (chép từ data/content.example.js) để thay bằng nội dung của bạn.",
 "meta": {
  "title": "Portfolio mẫu",
  "description": "Khung portfolio: lưới ô kính mờ, nền sóng hạt, mục dự án, phòng thí nghiệm, hành trình, liên hệ."
 },
 "profile": {
  "name": "Tên Của Bạn",
  "logo": "Tên bạn",
  "photo": "",
  "cv": "",
  "status": "Trạng thái của bạn",
  "title": "Vị trí",
  "titleAccent": "mong muốn",
  "lead": "Một câu giới thiệu ngắn về việc bạn làm.",
  "facts": [
   [
    "Ứng tuyển",
    "Vị trí bạn nhắm tới"
   ],
   [
    "Học vấn",
    "Trường, ngành"
   ]
  ]
 },
 "experience": [
  {
   "now": 1,
   "role": "Vai trò hiện tại",
   "where": "Nơi làm việc",
   "time": "MM/YYYY – nay"
  },
  {
   "role": "Vai trò trước",
   "where": "Nơi làm việc",
   "time": "MM/YYYY"
  }
 ],
 "radar": {
  "axes": [
   [
    "Mảng A",
    3
   ],
   [
    "Mảng B",
    2
   ],
   [
    "Mảng C",
    1
   ],
   [
    "Mảng D",
    2
   ],
   [
    "Mảng E",
    1
   ]
  ],
  "max": 3,
  "caption": "Số dự án theo từng mảng (mẫu)"
 },
 "pipeline": {
  "file": "pipeline.py",
  "steps": [
   [
    "Bước 1",
    "đầu vào"
   ],
   [
    "Bước 2",
    "xử lý"
   ],
   [
    "Bước 3",
    "mô hình"
   ],
   [
    "Bước 4",
    "kết quả"
   ]
  ],
  "trace": "Ghi số đo của bạn ở đây"
 },
 "metrics": [
  [
   "00×",
   "số đo nổi bật 1"
  ],
  [
   "0,0→0,0",
   "số đo nổi bật 2"
  ],
  [
   "−00%",
   "số đo nổi bật 3"
  ]
 ],
 "ticker": [
  [
   "00",
   "số đo mẫu"
  ],
  [
   "0/0",
   "số đo mẫu"
  ],
  [
   "00%",
   "số đo mẫu"
  ]
 ],
 "groups": {
  "a": "Nhóm A",
  "b": "Nhóm B"
 },
 "projectsIntro": "Danh sách dự án mẫu.",
 "diagrams": {
  "demo": {
   "label": "Sơ đồ mẫu ba bước",
   "w": 700,
   "h": 160,
   "nodes": [
    [
     20,
     50,
     180,
     60,
     "Đầu vào",
     "mô tả"
    ],
    [
     260,
     50,
     180,
     60,
     "Xử lý",
     "mô tả",
     "hot"
    ],
    [
     500,
     50,
     180,
     60,
     "Kết quả",
     "mô tả",
     "hot"
    ]
   ],
   "edges": [
    [
     200,
     80,
     258,
     80
    ],
    [
     440,
     80,
     498,
     80
    ]
   ]
  }
 },
 "projects": [
  {
   "group": "a",
   "thumb": {
    "text": "P1"
   },
   "title": "Dự án mẫu 1",
   "repo": "https://github.com/",
   "short": "Dự án mẫu 1",
   "role": "Vai trò · thời gian",
   "problem": "Mô tả bài toán.",
   "steps": [
    [
     "Bước 1:",
     "mô tả."
    ],
    [
     "Bước 2:",
     "mô tả."
    ]
   ],
   "tech": [
    "Công nghệ A",
    "Công nghệ B"
   ],
   "caption": "Chú thích hình",
   "blocks": [
    {
     "diagram": "demo"
    },
    {
     "bars": {
      "title": "Biểu đồ mẫu",
      "rows": [
       [
        "Chỉ số A",
        0.5,
        "h"
       ],
       [
        "Chỉ số B",
        0.3
       ]
      ],
      "max": 1,
      "dec": 2
     }
    }
   ],
   "kpis": [
    [
     "00",
     "số đo mẫu"
    ],
    [
     "00",
     "số đo mẫu"
    ]
   ]
  },
  {
   "group": "a",
   "thumb": {
    "text": "P2"
   },
   "title": "Dự án mẫu 2",
   "short": "Dự án mẫu 2",
   "role": "Vai trò · thời gian",
   "problem": "Mô tả bài toán.",
   "steps": [
    [
     "Bước 1:",
     "mô tả."
    ],
    [
     "Bước 2:",
     "mô tả."
    ]
   ],
   "tech": [
    "Công nghệ A",
    "Công nghệ B"
   ],
   "caption": "Chú thích hình",
   "blocks": [
    {
     "diagram": "demo"
    },
    {
     "bars": {
      "title": "Biểu đồ mẫu",
      "rows": [
       [
        "Chỉ số A",
        0.5,
        "h"
       ],
       [
        "Chỉ số B",
        0.3
       ]
      ],
      "max": 1,
      "dec": 2
     }
    }
   ],
   "kpis": [
    [
     "00",
     "số đo mẫu"
    ],
    [
     "00",
     "số đo mẫu"
    ]
   ]
  },
  {
   "group": "b",
   "thumb": {
    "text": "P3"
   },
   "title": "Dự án mẫu 3",
   "short": "Dự án mẫu 3",
   "role": "Vai trò · thời gian",
   "problem": "Mô tả bài toán.",
   "steps": [
    [
     "Bước 1:",
     "mô tả."
    ],
    [
     "Bước 2:",
     "mô tả."
    ]
   ],
   "tech": [
    "Công nghệ A",
    "Công nghệ B"
   ],
   "caption": "Chú thích hình",
   "blocks": [
    {
     "diagram": "demo"
    },
    {
     "bars": {
      "title": "Biểu đồ mẫu",
      "rows": [
       [
        "Chỉ số A",
        0.5,
        "h"
       ],
       [
        "Chỉ số B",
        0.3
       ]
      ],
      "max": 1,
      "dec": 2
     }
    }
   ],
   "kpis": [
    [
     "00",
     "số đo mẫu"
    ],
    [
     "00",
     "số đo mẫu"
    ]
   ]
  }
 ],
 "labIntro": "Hệ thống mẫu chạy từng bước.",
 "lab": [
  {
   "name": "Hệ thống mẫu",
   "p": 0,
   "file": "demo.py",
   "steps": [
    [
     "Bước 1",
     "đầu vào",
     "Mô tả bước 1."
    ],
    [
     "Bước 2",
     "xử lý",
     "Mô tả bước 2."
    ],
    [
     "Bước 3",
     "kết quả",
     "Mô tả bước 3."
    ]
   ]
  }
 ],
 "journey": [
  [
   "Vai trò",
   "Mô tả ngắn.",
   "MM/YYYY"
  ]
 ],
 "skills": [
  [
   "Nhóm kỹ năng 1",
   [
    "Kỹ năng A",
    "Kỹ năng B"
   ]
  ],
  [
   "Nhóm kỹ năng 2",
   [
    "Kỹ năng C",
    "Kỹ năng D"
   ]
  ]
 ],
 "eduStats": [
  [
   "00",
   "số mẫu"
  ],
  [
   "0.0",
   "số mẫu"
  ]
 ],
 "education": "Trường, ngành, thời gian.",
 "certificates": [
  [
   "Chứng chỉ",
   "Tên chứng chỉ",
   "Năm"
  ],
  [
   "Giải thưởng",
   "Tên giải",
   "Năm"
  ]
 ],
 "contact": {
  "title": "Let's Work Together",
  "text": "Một câu mời liên hệ.",
  "email": "ban@example.com",
  "phone": "",
  "socials": [
   {
    "icon": "linkedin",
    "label": "LinkedIn",
    "handle": "Tên của bạn",
    "url": "https://www.linkedin.com/"
   }
  ]
 },
 "footerNote": "Khung portfolio, nội dung mẫu."
};
