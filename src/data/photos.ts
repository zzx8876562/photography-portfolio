import { Gallery, Photo, Testimonial, ServiceItem, TimelineItem } from "./types";

// ==================== 分类画廊 ====================
export const galleries: Gallery[] = [
  {
    slug: "landscape",
    name: "风光摄影",
    nameEn: "Landscape",
    description: "山川湖海，日月星辰，大自然最壮丽的画卷",
    cover: "https://images.unsplash.com/photo-1506905925346-a53be1bcdec2?w=600&q=80",
    count: 6,
    featured: true,
  },
  {
    slug: "portrait",
    name: "人像写真",
    nameEn: "Portrait",
    description: "捕捉人物最真实的情感与灵魂",
    cover: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80",
    count: 5,
    featured: true,
  },
  {
    slug: "street",
    name: "街拍纪实",
    nameEn: "Street",
    description: "城市脉搏，人间烟火，街角的瞬间故事",
    cover: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&q=80",
    count: 4,
  },
  {
    slug: "architecture",
    name: "建筑空间",
    nameEn: "Architecture",
    description: "线条与光影的交响，空间与结构的诗篇",
    cover: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&q=80",
    count: 5,
  },
  {
    slug: "nature",
    name: "自然生态",
    nameEn: "Nature",
    description: "万物有灵，生命的细腻与力量",
    cover: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80",
    count: 4,
  },
  {
    slug: "blackwhite",
    name: "黑白光影",
    nameEn: "Black & White",
    description: "褪去色彩，回归光影与构图的纯粹表达",
    cover: "https://images.unsplash.com/photo-1447752871042-1f92ce8ebcd1?w=600&q=80",
    count: 4,
  },
];

// ==================== 照片数据 ====================
export const photos: Photo[] = [
  // === 风光 ===
  { id: 1, src: "https://images.unsplash.com/photo-1506905925346-a53be1bcdec2?w=1200&q=80", title: "山间日出", category: "landscape", description: "清晨的第一缕阳光穿透云层，洒在连绵的山脊上", location: "中国·云南", date: "2024-03-15", camera: "Sony A7R V", lens: "FE 24-70mm f/2.8 GM", settings: "f/8 · 1/125s · ISO 200", tags: ["日出", "山脉", "云海"], likes: 342, aspectRatio: 1.5 },
  { id: 2, src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80", title: "星空轨迹", category: "landscape", description: "长曝光捕捉银河的璀璨弧线", location: "中国·青海", date: "2024-06-20", camera: "Sony A7R V", lens: "FE 14mm f/1.8 GM", settings: "f/1.8 · 25s · ISO 3200", tags: ["星空", "银河", "长曝光"], likes: 589, aspectRatio: 1.33 },
  { id: 3, src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80", title: "湖光倒影", category: "landscape", description: "平静的湖面如镜，倒映着远山和天际", location: "中国·西藏", date: "2024-05-10", camera: "Sony A7R V", lens: "FE 16-35mm f/2.8 GM", settings: "f/11 · 1/60s · ISO 100", tags: ["湖泊", "倒影", "宁静"], likes: 278, aspectRatio: 1.5 },
  { id: 4, src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80", title: "雪山之巅", category: "landscape", description: "海拔5000米的壮阔雪峰", location: "中国·四川", date: "2024-01-08", camera: "Nikon Z9", lens: "NIKKOR Z 70-200mm f/2.8", settings: "f/8 · 1/500s · ISO 400", tags: ["雪山", "高原", "壮阔"], likes: 456, aspectRatio: 1.33 },
  { id: 5, src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80", title: "海岸日落", category: "landscape", description: "金色的余晖洒满整个海面", location: "中国·海南", date: "2024-08-22", camera: "Sony A7R V", lens: "FE 24-70mm f/2.8 GM", settings: "f/8 · 1/250s · ISO 100", tags: ["日落", "海洋", "金色"], likes: 412, aspectRatio: 1.5 },
  { id: 6, src: "https://images.unsplash.com/photo-1462275646964-a0e3c11f18a6?w=1200&q=80", title: "云海翻涌", category: "landscape", description: "站在山巅俯瞰翻涌的云海", location: "中国·黄山", date: "2024-04-18", camera: "Sony A7R V", lens: "FE 70-200mm f/2.8 GM", settings: "f/11 · 1/125s · ISO 200", tags: ["云海", "黄山", "壮观"], likes: 367, aspectRatio: 1.33 },

  // === 人像 ===
  { id: 7, src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1200&q=80", title: "逆光少女", category: "portrait", description: "逆光中勾勒出柔和的轮廓光", location: "上海", date: "2024-02-14", camera: "Canon R5", lens: "RF 85mm f/1.2 L", settings: "f/1.8 · 1/500s · ISO 200", tags: ["逆光", "少女", "人像"], likes: 523, aspectRatio: 0.75 },
  { id: 8, src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80", title: "光影交错", category: "portrait", description: "百叶窗投射的光影在脸上画出几何图案", location: "北京", date: "2024-07-05", camera: "Canon R5", lens: "RF 50mm f/1.2 L", settings: "f/2 · 1/320s · ISO 400", tags: ["光影", "百叶窗", "艺术人像"], likes: 398, aspectRatio: 0.8 },
  { id: 9, src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=80", title: "街头肖像", category: "portrait", description: "街角偶遇，记录最自然的表情", location: "成都", date: "2024-09-12", camera: "Sony A7R V", lens: "FE 85mm f/1.4 GM", settings: "f/1.4 · 1/1000s · ISO 100", tags: ["街拍", "自然", "表情"], likes: 287, aspectRatio: 0.75 },
  { id: 10, src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&q=80", title: "春日暖阳", category: "portrait", description: "樱花树下的温柔时光", location: "杭州", date: "2024-03-28", camera: "Canon R5", lens: "RF 135mm f/1.8 L", settings: "f/2 · 1/800s · ISO 200", tags: ["樱花", "春天", "温柔"], likes: 612, aspectRatio: 0.75 },
  { id: 11, src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200&q=80", title: "沉思时刻", category: "portrait", description: "安静的一刻，情绪在眼神中流淌", location: "苏州", date: "2024-05-20", camera: "Sony A7R V", lens: "FE 135mm f/1.8 GM", settings: "f/1.8 · 1/640s · ISO 160", tags: ["情绪", "眼神", "沉思"], likes: 334, aspectRatio: 0.8 },

  // === 街拍 ===
  { id: 12, src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200&q=80", title: "城市脉搏", category: "street", description: "斑马线上匆忙的脚步与城市的节奏", location: "东京", date: "2024-04-01", camera: "Fuji X100VI", lens: "23mm f/2", settings: "f/5.6 · 1/250s · ISO 400", tags: ["东京", "斑马线", "城市"], likes: 445, aspectRatio: 1.5 },
  { id: 13, src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80", title: "雨夜霓虹", category: "street", description: "雨后街道的霓虹灯光在湿漉漉的路面上闪烁", location: "香港", date: "2024-06-15", camera: "Sony A7R V", lens: "FE 35mm f/1.4 GM", settings: "f/1.4 · 1/100s · ISO 1600", tags: ["雨夜", "霓虹", "香港"], likes: 578, aspectRatio: 1.5 },
  { id: 14, src: "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?w=1200&q=80", title: "午后咖啡", category: "street", description: "街边咖啡馆的慵懒午后", location: "上海", date: "2024-08-30", camera: "Fuji X100VI", lens: "23mm f/2", settings: "f/2.8 · 1/500s · ISO 200", tags: ["咖啡", "街边", "慵懒"], likes: 234, aspectRatio: 1.33 },
  { id: 15, src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80", title: "都市丛林", category: "street", description: "高楼大厦间穿行的孤独身影", location: "纽约", date: "2024-10-05", camera: "Sony A7R V", lens: "FE 24-70mm f/2.8 GM", settings: "f/8 · 1/320s · ISO 200", tags: ["纽约", "摩天楼", "都市"], likes: 389, aspectRatio: 1.5 },

  // === 建筑 ===
  { id: 16, src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80", title: "几何之美", category: "architecture", description: "现代建筑的线条与几何构成", location: "迪拜", date: "2024-02-20", camera: "Sony A7R V", lens: "FE 16-35mm f/2.8 GM", settings: "f/8 · 1/250s · ISO 100", tags: ["现代建筑", "几何", "迪拜"], likes: 467, aspectRatio: 1.33 },
  { id: 17, src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200&q=80", title: "古典穹顶", category: "architecture", description: "教堂穹顶的对称与壮美", location: "罗马", date: "2024-05-25", camera: "Sony A7R V", lens: "FE 14mm f/1.8 GM", settings: "f/8 · 1/60s · ISO 400", tags: ["教堂", "穹顶", "古典"], likes: 345, aspectRatio: 1 },
  { id: 18, src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80", title: "钢铁森林", category: "architecture", description: "仰望摩天大楼间狭窄的天空", location: "新加坡", date: "2024-07-18", camera: "Sony A7R V", lens: "FE 12-24mm f/2.8 GM", settings: "f/8 · 1/500s · ISO 100", tags: ["摩天楼", "仰视", "新加坡"], likes: 298, aspectRatio: 0.75 },
  { id: 19, src: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=1200&q=80", title: "光影迷宫", category: "architecture", description: "阳光透过建筑结构投射出的光影图案", location: "巴塞罗那", date: "2024-09-08", camera: "Canon R5", lens: "RF 15-35mm f/2.8 L", settings: "f/11 · 1/125s · ISO 200", tags: ["光影", "结构", "巴塞罗那"], likes: 423, aspectRatio: 1.33 },
  { id: 20, src: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=1200&q=80", title: "桥上风景", category: "architecture", description: "从桥上俯瞰城市的全景", location: "旧金山", date: "2024-11-02", camera: "Sony A7R V", lens: "FE 16-35mm f/2.8 GM", settings: "f/11 · 1/200s · ISO 100", tags: ["桥梁", "全景", "旧金山"], likes: 356, aspectRatio: 1.5 },

  // === 自然 ===
  { id: 21, src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=80", title: "晨雾森林", category: "nature", description: "晨雾在森林间流淌如梦如幻", location: "日本·京都", date: "2024-04-12", camera: "Sony A7R V", lens: "FE 70-200mm f/2.8 GM", settings: "f/4 · 1/60s · ISO 800", tags: ["森林", "晨雾", "京都"], likes: 489, aspectRatio: 1.5 },
  { id: 22, src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80", title: "密林深处", category: "nature", description: "阳光穿透树冠洒下斑驳的光影", location: "中国·西双版纳", date: "2024-06-28", camera: "Sony A7R V", lens: "FE 24-70mm f/2.8 GM", settings: "f/4 · 1/80s · ISO 400", tags: ["密林", "光影", "热带"], likes: 267, aspectRatio: 1.33 },
  { id: 23, src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&q=80", title: "野花草甸", category: "nature", description: "山坡上盛开的野花铺满整个视野", location: "中国·新疆", date: "2024-07-15", camera: "Canon R5", lens: "RF 100mm f/2.8 L Macro", settings: "f/5.6 · 1/500s · ISO 200", tags: ["野花", "草甸", "新疆"], likes: 312, aspectRatio: 1.5 },
  { id: 24, src: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=1200&q=80", title: "秋叶飘零", category: "nature", description: "秋天的色彩层层叠叠铺满大地", location: "日本·京都", date: "2024-11-15", camera: "Sony A7R V", lens: "FE 100-400mm f/4.5-5.6 GM", settings: "f/5.6 · 1/320s · ISO 400", tags: ["秋天", "红叶", "京都"], likes: 445, aspectRatio: 1.33 },

  // === 黑白 ===
  { id: 25, src: "https://images.unsplash.com/photo-1447752871042-1f92ce8ebcd1?w=1200&q=80", title: "枯木逢春", category: "blackwhite", description: "一棵孤树在荒野中的倔强姿态", location: "冰岛", date: "2024-03-20", camera: "Sony A7R V", lens: "FE 70-200mm f/2.8 GM", settings: "f/8 · 1/500s · ISO 200", tags: ["枯木", "黑白", "冰岛"], likes: 378, aspectRatio: 1.5 },
  { id: 26, src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&q=80", title: "影中人", category: "blackwhite", description: "墙壁上的投影与真人形成虚实对比", location: "巴黎", date: "2024-05-30", camera: "Leica M11", lens: "Summilux 35mm f/1.4", settings: "f/2.8 · 1/250s · ISO 400", tags: ["影子", "对比", "巴黎"], likes: 523, aspectRatio: 0.75 },
  { id: 27, src: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=1200&q=80", title: "海浪奔涌", category: "blackwhite", description: "海浪拍打岩石的瞬间，水花四溅", location: "挪威", date: "2024-08-10", camera: "Sony A7R V", lens: "FE 16-35mm f/2.8 GM", settings: "f/11 · 1/1000s · ISO 200", tags: ["海浪", "黑白", "挪威"], likes: 412, aspectRatio: 1.5 },
  { id: 28, src: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=1200&q=80", title: "城市几何", category: "blackwhite", description: "高楼之间的线条构成极简几何画面", location: "芝加哥", date: "2024-10-20", camera: "Leica M11", lens: "Summicron 28mm f/2", settings: "f/8 · 1/500s · ISO 200", tags: ["建筑", "几何", "极简"], likes: 334, aspectRatio: 1.33 },
];

// ==================== 客户评价 ====================
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "张女士",
    role: "婚礼客户",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    content: "非常专业的摄影团队，每一张照片都充满了故事感。他们不仅是摄影师，更是光影的诗人。婚礼当天完全沉浸在拍摄中，成品超出了我们的预期。",
  },
  {
    id: 2,
    name: "李先生",
    role: "商业客户",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    content: "为我们的品牌拍摄了全套产品照，从构图到用光都非常考究。最让我印象深刻的是他们对细节的把控，每一张图都经得起推敲。",
  },
  {
    id: 3,
    name: "王小姐",
    role: "写真客户",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
    content: "第一次拍写真非常紧张，但摄影师用他的专业和耐心让我完全放松了下来。最终的效果让我看到了另一个自己，非常感谢这次美好的体验。",
  },
];

// ==================== 服务项目 ====================
export const services: ServiceItem[] = [
  {
    id: 1,
    icon: "💍",
    title: "婚礼纪实",
    description: "用镜头记录爱情最美好的时刻，从准备到仪式，不遗漏任何一个感动瞬间",
  },
  {
    id: 2,
    icon: "👤",
    title: "人像写真",
    description: "个人形象照、艺术写真、情侣照，用光影展现你最好的一面",
  },
  {
    id: 3,
    icon: "🏢",
    title: "商业摄影",
    description: "产品拍摄、企业宣传、空间展示，为品牌注入视觉灵魂",
  },
  {
    id: 4,
    icon: "🌍",
    title: "旅拍跟拍",
    description: "国内/海外旅拍服务，用照片和视频记录你的旅行故事",
  },
  {
    id: 5,
    icon: "🎓",
    title: "活动记录",
    description: "企业年会、发布会、展览展会，提供专业的现场拍摄服务",
  },
  {
    id: 6,
    icon: "🖼️",
    title: "艺术创作",
    description: "合作艺术项目、策展摄影、限量版画制作，探索影像的无限可能",
  },
];

// ==================== 时间线 ====================
export const timeline: TimelineItem[] = [
  { year: "2015", title: "踏上摄影之路", description: "拿起第一台相机，开始记录身边的世界" },
  { year: "2017", title: "首次个展", description: "在上海M50创意园举办首个个人摄影展「光的语言」" },
  { year: "2019", title: "国际认可", description: "作品入选索尼世界摄影大赛并获得风光组提名" },
  { year: "2021", title: "创立工作室", description: "成立「光影集」摄影工作室，开始专业商业拍摄" },
  { year: "2023", title: "走向世界", description: "作品在巴黎、东京、纽约三城巡展，出版首部摄影集" },
  { year: "2024", title: "持续前行", description: "探索AI与摄影的融合，用新技术拓展影像边界" },
];
