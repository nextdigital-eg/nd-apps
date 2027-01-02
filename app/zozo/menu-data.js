/* مطبخ الشيف زوزو — بيانات المنيو (نسخة محلية) */
const RESTAURANT = {
  "slug": "zozo",
  "name": "مطبخ الشيف زوزو",
  "tagline": "أكل بيتي مصري — توصيل واستلام",
  "about": "مطبخ الشيف زوزو في طوسون — صواني ومحاشي وطيور، بيتطبخ بالطلب. توصيل واستلام من المحل. الأوردرات الكبيرة والمناسبات قبلها بأسبوع.",
  "logo": "",
  "cover": "https://images.pexels.com/photos/32351725/pexels-photo-32351725.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "logoMark": "",
  "serviceMode": "delivery",
  "address": "طوسون — الإسكندرية",
  "hours": "",
  "api": "https://nd-shops.pages.dev/api/zozo",
  "whatsapp": "201226976536",
  "phone": "01226976536",
  "currency": "ج.م",
  "theme": {
    "accent": "#d9b46a"
  },
  "deliveryFee": 0,
  "minOrder": 0,
  "prepTime": 0,
  "zones": [],
  "payment": {
    "cashOnDelivery": true,
    "onlineUrl": ""
  },
  "payments": [
    {
      "id": "cash",
      "name": "كاش عند الاستلام",
      "kind": "cash",
      "enabled": true,
      "detail": ""
    },
    {
      "id": "wa",
      "name": "التوصيل بيتحدد على واتساب",
      "kind": "cash",
      "enabled": true,
      "detail": "رسوم التوصيل بتتحدد على الواتساب حسب المنطقة"
    }
  ],
  "categories": [
    {
      "id": "sa",
      "name": "صواني",
      "short": "صواني"
    },
    {
      "id": "sl",
      "name": "سلطات",
      "short": "سلطات"
    },
    {
      "id": "lh",
      "name": "لحوم",
      "short": "لحوم"
    },
    {
      "id": "at",
      "name": "الأطباق",
      "short": "أطباق"
    },
    {
      "id": "kh",
      "name": "الخضار",
      "short": "خضار"
    },
    {
      "id": "mh",
      "name": "محاشي",
      "short": "محاشي"
    },
    {
      "id": "ty",
      "name": "طيور",
      "short": "طيور"
    },
    {
      "id": "tk",
      "name": "طيور بالكيلو",
      "short": "بالكيلو"
    }
  ],
  "items": [
    {
      "id": "sa1",
      "cat": "sa",
      "name": "مسقعة لحمة مفرومة",
      "price": 160,
      "desc": "",
      "img": "https://images.pexels.com/photos/10839494/pexels-photo-10839494.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "صغير",
              "price": 0
            },
            {
              "name": "وسط",
              "price": 80
            },
            {
              "name": "كبير",
              "price": 190
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sa2",
      "cat": "sa",
      "name": "مسقعة سادة",
      "price": 100,
      "desc": "",
      "img": "",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "صغير",
              "price": 0
            },
            {
              "name": "وسط",
              "price": 75
            },
            {
              "name": "كبير",
              "price": 130
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sa3",
      "cat": "sa",
      "name": "بيوريه",
      "price": 110,
      "desc": "",
      "img": "https://images.pexels.com/photos/14537677/pexels-photo-14537677.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "صغير",
              "price": 0
            },
            {
              "name": "وسط",
              "price": 75
            },
            {
              "name": "كبير",
              "price": 220
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sa4",
      "cat": "sa",
      "name": "بطاطس بالفراخ",
      "price": 225,
      "desc": "",
      "img": "https://images.pexels.com/photos/14146060/pexels-photo-14146060.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص فرخة",
              "price": 0
            },
            {
              "name": "فرخة",
              "price": 200
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sa5",
      "cat": "sa",
      "name": "رز معمر بالقشطة",
      "price": 110,
      "desc": "",
      "img": "https://images.pexels.com/photos/11066836/pexels-photo-11066836.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "صغير",
              "price": 0
            },
            {
              "name": "وسط",
              "price": 60
            },
            {
              "name": "كبير",
              "price": 220
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sa6",
      "cat": "sa",
      "name": "تنجرسكو",
      "price": 170,
      "desc": "",
      "img": "",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "صغير",
              "price": 0
            },
            {
              "name": "وسط",
              "price": 135
            },
            {
              "name": "كبير",
              "price": 235
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sa7",
      "cat": "sa",
      "name": "مكرونة بشاميل",
      "price": 170,
      "desc": "",
      "img": "https://images.pexels.com/photos/1122915/pexels-photo-1122915.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "صغير",
              "price": 0
            },
            {
              "name": "وسط",
              "price": 135
            },
            {
              "name": "كبير",
              "price": 235
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sa8",
      "cat": "sa",
      "name": "لزانيا",
      "price": 170,
      "desc": "",
      "img": "https://images.pexels.com/photos/13823542/pexels-photo-13823542.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "صغير",
              "price": 0
            },
            {
              "name": "وسط",
              "price": 135
            },
            {
              "name": "كبير",
              "price": 235
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sa9",
      "cat": "sa",
      "name": "جلاش",
      "price": 120,
      "desc": "",
      "img": "https://images.pexels.com/photos/12664806/pexels-photo-12664806.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "صغير",
              "price": 0
            },
            {
              "name": "وسط",
              "price": 85
            },
            {
              "name": "كبير",
              "price": 185
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sa10",
      "cat": "sa",
      "name": "رقاق",
      "price": 120,
      "desc": "",
      "img": "https://images.pexels.com/photos/10935261/pexels-photo-10935261.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "صغير",
              "price": 0
            },
            {
              "name": "وسط",
              "price": 85
            },
            {
              "name": "كبير",
              "price": 185
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sl1",
      "cat": "sl",
      "name": "بطاطس مهروسة",
      "price": 20,
      "desc": "",
      "img": "",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sl2",
      "cat": "sl",
      "name": "طحينة",
      "price": 30,
      "desc": "",
      "img": "https://images.pexels.com/photos/10311641/pexels-photo-10311641.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sl3",
      "cat": "sl",
      "name": "فتوش",
      "price": 60,
      "desc": "",
      "img": "https://images.pexels.com/photos/14774993/pexels-photo-14774993.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sl4",
      "cat": "sl",
      "name": "باذنجان",
      "price": 20,
      "desc": "",
      "img": "https://images.pexels.com/photos/11161415/pexels-photo-11161415.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sl5",
      "cat": "sl",
      "name": "بطاطس خل وثوم",
      "price": 20,
      "desc": "",
      "img": "",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "sl6",
      "cat": "sl",
      "name": "طماطم متبلة",
      "price": 20,
      "desc": "",
      "img": "https://images.pexels.com/photos/1639555/pexels-photo-1639555.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh1",
      "cat": "lh",
      "name": "كفتة رز على التسوية",
      "price": 190,
      "desc": "",
      "img": "https://images.pexels.com/photos/1618952/pexels-photo-1618952.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 160
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh2",
      "cat": "lh",
      "name": "لحمة محمرة",
      "price": 285,
      "desc": "",
      "img": "https://images.pexels.com/photos/1618914/pexels-photo-1618914.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 270
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh3",
      "cat": "lh",
      "name": "كفتة مشوية",
      "price": 255,
      "desc": "",
      "img": "https://images.pexels.com/photos/14457206/pexels-photo-14457206.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 250
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh4",
      "cat": "lh",
      "name": "ورقة كبدة",
      "price": 300,
      "desc": "",
      "img": "",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 305
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh5",
      "cat": "lh",
      "name": "كباب حلة",
      "price": 305,
      "desc": "",
      "img": "https://images.pexels.com/photos/14856484/pexels-photo-14856484.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 300
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh6",
      "cat": "lh",
      "name": "كفتة داوود باشا",
      "price": 255,
      "desc": "",
      "img": "https://images.pexels.com/photos/12214723/pexels-photo-12214723.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 250
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh7",
      "cat": "lh",
      "name": "ورقة سدق",
      "price": 280,
      "desc": "",
      "img": "",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 220
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh8",
      "cat": "lh",
      "name": "ستيك مشوي",
      "price": 400,
      "desc": "",
      "img": "https://images.pexels.com/photos/28292008/pexels-photo-28292008.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 270
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh9",
      "cat": "lh",
      "name": "كبدة مشوية",
      "price": 280,
      "desc": "",
      "img": "https://images.pexels.com/photos/11363276/pexels-photo-11363276.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 220
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh11",
      "cat": "lh",
      "name": "جواوشي مصري",
      "price": 75,
      "desc": "",
      "img": "https://images.pexels.com/photos/34912738/pexels-photo-34912738.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "lh12",
      "cat": "lh",
      "name": "جواوشي اسكندراني",
      "price": 125,
      "desc": "",
      "img": "",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "at1",
      "cat": "at",
      "name": "خضار سوتيه صغير",
      "price": 75,
      "desc": "",
      "img": "https://images.pexels.com/photos/2291596/pexels-photo-2291596.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "at2",
      "cat": "at",
      "name": "خضار سوتيه وسط",
      "price": 160,
      "desc": "",
      "img": "",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "at3",
      "cat": "at",
      "name": "طبق سمبوسك",
      "price": 65,
      "desc": "",
      "img": "https://images.pexels.com/photos/12557546/pexels-photo-12557546.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "at4",
      "cat": "at",
      "name": "كيلو سمبوسك",
      "price": 330,
      "desc": "",
      "img": "https://images.pexels.com/photos/12557546/pexels-photo-12557546.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "at5",
      "cat": "at",
      "name": "رز شعيرية",
      "price": 60,
      "desc": "",
      "img": "",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "at6",
      "cat": "at",
      "name": "رز أورينتال",
      "price": 70,
      "desc": "",
      "img": "https://images.pexels.com/photos/4252145/pexels-photo-4252145.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "at7",
      "cat": "at",
      "name": "طبق محاشي ميكس",
      "price": 85,
      "desc": "",
      "img": "https://images.pexels.com/photos/5626936/pexels-photo-5626936.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "kh1",
      "cat": "kh",
      "name": "سبانخ",
      "price": 130,
      "desc": "",
      "img": "https://images.pexels.com/photos/7340942/pexels-photo-7340942.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "kh2",
      "cat": "kh",
      "name": "بسلة",
      "price": 140,
      "desc": "",
      "img": "https://images.pexels.com/photos/12765333/pexels-photo-12765333.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "kh3",
      "cat": "kh",
      "name": "قلقاس",
      "price": 130,
      "desc": "",
      "img": "",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "kh4",
      "cat": "kh",
      "name": "بطاطس",
      "price": 90,
      "desc": "",
      "img": "https://images.pexels.com/photos/12120312/pexels-photo-12120312.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "kh5",
      "cat": "kh",
      "name": "خضار فرد أي نوع",
      "price": 60,
      "desc": "",
      "img": "",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "mh1",
      "cat": "mh",
      "name": "كرنب",
      "price": 90,
      "desc": "",
      "img": "https://images.pexels.com/photos/11895545/pexels-photo-11895545.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 85
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "mh2",
      "cat": "mh",
      "name": "ورق عنب",
      "price": 100,
      "desc": "",
      "img": "https://images.pexels.com/photos/10167647/pexels-photo-10167647.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 85
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "mh3",
      "cat": "mh",
      "name": "مشكل كوسة وفلفل وباذنجان",
      "price": 90,
      "desc": "",
      "img": "",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 85
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "mh4",
      "cat": "mh",
      "name": "ممبار",
      "price": 150,
      "desc": "",
      "img": "",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 140
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "mh5",
      "cat": "mh",
      "name": "كوسة أو بطاطس محشية لحمة مفرومة",
      "price": 350,
      "desc": "",
      "img": "",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "ty1",
      "cat": "ty",
      "name": "فراخ مشوية",
      "price": 190,
      "desc": "",
      "img": "https://images.pexels.com/photos/11414299/pexels-photo-11414299.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص فرخة",
              "price": 0
            },
            {
              "name": "فرخة كاملة",
              "price": 165
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "ty2",
      "cat": "ty",
      "name": "فراخ محشية",
      "price": 190,
      "desc": "",
      "img": "",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص فرخة",
              "price": 0
            },
            {
              "name": "فرخة كاملة",
              "price": 215
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "ty3",
      "cat": "ty",
      "name": "فراخ محمرة",
      "price": 190,
      "desc": "",
      "img": "https://images.pexels.com/photos/10821324/pexels-photo-10821324.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص فرخة",
              "price": 0
            },
            {
              "name": "فرخة كاملة",
              "price": 165
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "ty4",
      "cat": "ty",
      "name": "فرخة بصل مكرمّل",
      "price": 225,
      "desc": "",
      "img": "",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص فرخة",
              "price": 0
            },
            {
              "name": "فرخة كاملة",
              "price": 180
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "ty5",
      "cat": "ty",
      "name": "فراخ تندوري",
      "price": 225,
      "desc": "",
      "img": "https://images.pexels.com/photos/11118938/pexels-photo-11118938.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص فرخة",
              "price": 0
            },
            {
              "name": "فرخة كاملة",
              "price": 180
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "ty6",
      "cat": "ty",
      "name": "فراخ سماق",
      "price": 225,
      "desc": "",
      "img": "",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص فرخة",
              "price": 0
            },
            {
              "name": "فرخة كاملة",
              "price": 180
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "ty7",
      "cat": "ty",
      "name": "جوز حمام",
      "price": 480,
      "desc": "",
      "img": "",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "ty8",
      "cat": "ty",
      "name": "بطة كاملة مع رز أورينتال أو ورق عنب",
      "price": 900,
      "desc": "",
      "img": "",
      "options": [],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "tk1",
      "cat": "tk",
      "name": "ستربس",
      "price": 220,
      "desc": "",
      "img": "https://images.pexels.com/photos/12339072/pexels-photo-12339072.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 200
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "tk2",
      "cat": "tk",
      "name": "كفتة فراج",
      "price": 225,
      "desc": "",
      "img": "https://images.pexels.com/photos/14457175/pexels-photo-14457175.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 195
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "tk3",
      "cat": "tk",
      "name": "شيش طاووق وتندوري",
      "price": 225,
      "desc": "",
      "img": "https://images.pexels.com/photos/14457194/pexels-photo-14457194.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 195
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    },
    {
      "id": "tk4",
      "cat": "tk",
      "name": "شاورما",
      "price": 225,
      "desc": "",
      "img": "https://images.pexels.com/photos/11286814/pexels-photo-11286814.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "options": [
        {
          "name": "المقاس",
          "type": "single",
          "choices": [
            {
              "name": "نص كيلو",
              "price": 0
            },
            {
              "name": "كيلو",
              "price": 195
            }
          ]
        }
      ],
      "soldOut": false,
      "badge": "",
      "qty": null
    }
  ],
  "tablesClosed": [],
  "service": {
    "delivery": true,
    "pickup": true,
    "dinein": false
  },
  "areas": [],
  "paused": false
};
