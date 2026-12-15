// 由 generate-figures.py 从课程页面生成。
const mainFigures = {
  'a-jepa': [
    ["figures/a-jepa/1.webp", "论文图 1 · 同一段录音怎样提供答案", "A-JEPA", "https://arxiv.org/pdf/2311.15830#page=1", "figures"],
  ],
  'ad-e2e-jepa': [
    ["figures/ad-e2e-jepa/1.webp", "论文图 2 · 训练、轨迹比较与模仿学习", "AD-E2E-JEPA", "https://arxiv.org/pdf/2609.34085#page=4", "figures"],
  ],
  'adajepa': [
    ["figures/adajepa/1.webp", "论文图 1 · 哪里多了一次学习", "AdaJEPA", "https://arxiv.org/pdf/2606.32026#page=2", "figures"],
  ],
  'ae': [
    ["figures/ae/1.webp", "从分层训练到一张脸的重建", "AE 自编码器", "https://www.cs.cmu.edu/~rsalakhu/papers/science.pdf#page=2", "figures"],
  ],
  'beit': [
    ["figures/beit/1.webp", "原论文图 1 · 从完整图准备编号答案", "BEiT", "https://arxiv.org/pdf/2106.08254v2#page=2", "figures"],
  ],
  'byol': [
    ["figures/byol/2.webp", "从同一张原图得到一份预测和一份答案", "BYOL", "https://arxiv.org/pdf/2006.07733v3#page=4", "figures"],
  ],
  'causal-jepa': [
    ["figures/causal-jepa/1.webp", "论文图 2 · 沿一行看一个物体", "Causal-JEPA", "https://arxiv.org/pdf/2602.11389#page=4", "figures"],
  ],
  'clip': [
    ["figures/clip/1.webp", "原论文图 1 · 图文怎样配对与分类", "CLIP", "https://arxiv.org/pdf/2103.00020v1#page=2", "figures"],
  ],
  'cotracker': [
    ["figures/cotracker/1.webp", "原论文图 3 · 窗口之间怎样传递估计", "CoTracker", "https://arxiv.org/pdf/2307.07635v3#page=5", "figures"],
  ],
  'crys-jepa': [
    ["figures/crys-jepa/1.webp", "论文图 2 · 从通用预测到晶体视图", "Crys-JEPA", "https://arxiv.org/pdf/2605.14759#page=5", "figures"],
  ],
  'depth-anything-v2': [
    ["figures/depth-anything-v2/1.webp", "论文图 7 · 三列数据如何接起来", "Depth Anything V2", "https://arxiv.org/pdf/2406.09414#page=6", "figures"],
  ],
  'depth-anything': [
    ["figures/depth-anything/1.webp", "原论文图 2 · 深度标签怎样传给更多照片", "Depth Anything", "https://arxiv.org/pdf/2401.10891v2#page=4", "figures"],
  ],
  'detr': [
    ["figures/detr/1.webp", "论文图 2 · 为什么右边有空输出", "DETR", "https://arxiv.org/pdf/2005.12872#page=7", "figures"],
  ],
  'dino-detector': [
    ["figures/dino-detector/1.webp", "论文图 2 · 两种查询从哪里来", "DINO 检测器", "https://arxiv.org/pdf/2203.03605#page=6", "figures"],
  ],
  'dino-foresight': [
    ["figures/dino-foresight/1.webp", "论文图 1 · 下方的未来帧何时可以看", "DINO-Foresight", "https://arxiv.org/pdf/2412.11673#page=2", "figures"],
  ],
  'dino-tracker': [
    ["figures/dino-tracker/1.webp", "论文图 2 · 热图怎样变成一个坐标", "DINO-Tracker", "https://arxiv.org/pdf/2403.14548#page=6", "figures"],
  ],
  'dino-wm': [
    ["figures/dino-wm/1.webp", "原论文图 2 · 候选动作怎样同目标图比较", "DINO-WM", "https://arxiv.org/pdf/2411.04983v2#page=4", "figures"],
  ],
  'dino-world': [
    ["figures/dino-world/1.webp", "论文图 1 · 查询向量从哪里得到运动信息", "DINO-world", "https://arxiv.org/pdf/2507.19468#page=4", "figures"],
  ],
  'dino-x': [
    ["figures/dino-x/1.webp", "论文图 3 · 不同入口怎样共用对象表示", "DINO-X", "https://arxiv.org/pdf/2411.14347#page=4", "figures"],
    ["figures/read/dino-x-figs33.png", "论文图 4 · 框里的物体怎样变成一句描述", "DINO-X", "https://arxiv.org/pdf/2411.14347#page=6", "figures"],
  ],
  'dino': [
    ["figures/dino/1.webp", "原论文图 2 · 一张照片怎样教自己", "DINO", "https://arxiv.org/pdf/2104.14294v2#page=2", "figures"],
  ],
  'dinov2': [
    ["figures/dinov2/oxford-35.png", "牛津大学讲义第 35 张 · DINOv2 怎样预测被遮住的图块", "DINOv2", "https://www.robots.ox.ac.uk/~vedaldi/assets/teach/2026/aims-big-data-lecture-3-handout.pdf#page=9", "figures"],
    ["figures/dinov2-registers/1.webp", "论文图 6 · 黄色向量为什么没有对应照片", "DINOv2 with Registers", "https://arxiv.org/pdf/2309.16588#page=5", "dinov2-registers"],
    ["figures/dinotxt/1.webp", "论文图 2 · 从陶碗图文配对到湖边照片分割", "dino.txt", "https://arxiv.org/pdf/2412.16334#page=4", "dinotxt"],
  ],
  'dinov3': [
    ["figures/dinov3/oxford-36.png", "牛津大学讲义第 36 张 · DINOv3 怎样保留图块之间的关系", "DINOv3", "https://www.robots.ox.ac.uk/~vedaldi/assets/teach/2026/aims-big-data-lecture-3-handout.pdf#page=9", "figures"],
  ],
  'dreamerv3': [
    ["figures/dreamerv3/1.webp", "原论文图 3 · 用真实经历学模型，再用模拟练动作", "DreamerV3", "https://arxiv.org/pdf/2301.04104v2#page=3", "figures"],
  ],
  'fino': [
    ["figures/fino/1.webp", "论文图 2 · 为什么左图有加号和减号", "FINO", "https://arxiv.org/pdf/2606.05107#page=4", "figures"],
  ],
  'got-jepa': [
    ["figures/got-jepa/1.webp", "论文图 2 · 从受干扰的帧到目标框", "GOT-JEPA", "https://arxiv.org/pdf/2602.14771#page=3", "figures"],
  ],
  'grounding-dino': [
    ["figures/grounding-dino/1.webp", "论文图 3 · 文字在哪几处参与检测", "Grounding DINO", "https://arxiv.org/pdf/2303.05499#page=5", "figures"],
  ],
  'h-jepa': [
    ["figures/h-jepa/1.webp", "论文图 2 · 跳过一个状态时，动作去了哪里", "H-JEPA", "https://arxiv.org/pdf/2610.06805#page=3", "figures"],
  ],
  'hp-jepa': [
    ["figures/hp-jepa/1.webp", "论文图 2 · 不同尺度在哪里汇合", "HP-JEPA", "https://arxiv.org/pdf/2608.00491#page=5", "figures"],
  ],
  'hwm': [
    ["figures/hwm/1.webp", "论文图 2 · 哪条箭头把任务交给下层", "HWM", "https://arxiv.org/pdf/2604.03208#page=3", "figures"],
  ],
  'i-jepa': [
    ["figures/i-jepa/1.webp", "原论文图 3 · 目标特征从哪一路来", "I-JEPA", "https://arxiv.org/pdf/2301.08243v3#page=3", "figures"],
  ],
  'ibot': [
    ["figures/ibot/1.webp", "原论文图 3 · 整图和图块各有一个训练目标", "iBOT", "https://arxiv.org/pdf/2111.07832v3#page=4", "figures"],
  ],
  'jepa-wm': [
    ["figures/jepa-wm/1.webp", "原论文图 1 · 怎么训练预测器，怎么拿它来找动作", "JEPA-WM", "https://arxiv.org/pdf/2512.24497v4#page=3", "figures"],
  ],
  'la-jepa': [
    ["figures/la-jepa/1.webp", "论文图 2 · 世界模型和动作模型怎样共同训练", "La-JEPA", "https://arxiv.org/pdf/2611.08156#page=4", "figures"],
  ],
  'levjepa': [
    ["figures/levjepa/1.webp", "论文图 1 · 灰色格子在哪里消失", "LeVJEPA", "https://arxiv.org/pdf/2608.27395#page=1", "figures"],
  ],
  'lewm': [
    ["figures/lewm/1.webp", "论文图 1 · 从两帧画面追踪两项损失", "LeWorldModel（LeWM）", "https://arxiv.org/pdf/2603.19312#page=1", "figures"],
    ["figures/lewm/4.webp", "论文图 4 · 怎样找到让物块到位的动作", "LeWorldModel（LeWM）", "https://arxiv.org/pdf/2603.19312#page=4", "figures"],
  ],
  'llm-jepa': [
    ["figures/llm-jepa/1.webp", "论文图 2 · 自然语言和代码怎样配对", "LLM-JEPA", "https://arxiv.org/pdf/2509.14252#page=2", "figures"],
  ],
  'lpwm': [
    ["figures/lpwm/1.webp", "论文图 1 · 从左图的黄色方块读起", "LpWM", "https://arxiv.org/pdf/2608.22764#page=2", "figures"],
  ],
  'mae': [
    ["figures/mae/1.webp", "原论文图 1 · 哪一段先看到遮挡标记", "MAE", "https://arxiv.org/pdf/2111.06377v3#page=1", "figures"],
  ],
  'mask-dino': [
    ["figures/mask-dino/1.webp", "论文图 1 · 红色分支增加了什么", "Mask DINO", "https://arxiv.org/pdf/2206.02777#page=5", "figures"],
  ],
  'mc-jepa': [
    ["figures/mc-jepa/1.webp", "论文图 2 · 运动和内容怎样共用特征", "MC-JEPA", "https://arxiv.org/pdf/2307.12698#page=3", "figures"],
  ],
  'moco': [
    ["figures/moco/1.webp", "一份查询怎样和一队候选比较", "MoCo", "https://arxiv.org/pdf/1911.05722v3#page=1", "figures"],
  ],
  'music-jepa': [
    ["figures/music-jepa/1.webp", "论文图 1 · 从频谱和琴键两头读图", "Music-JEPA", "https://arxiv.org/pdf/2607.22000#page=1", "figures"],
  ],
  'muzero': [
    ["figures/muzero/1.webp", "原论文图 1 · 搜索、行动和训练各做什么", "MuZero", "https://arxiv.org/pdf/1911.08265v2#page=3", "figures"],
  ],
  'perceiver': [
    ["figures/perceiver/1.webp", "Perceiver 图 1 · 短数组怎样反复读取长输入", "Perceiver", "https://arxiv.org/pdf/2103.03206v2#page=2", "figures"],
    ["figures/perceiver/2.webp", "Perceiver IO 图 2 · 写好查询再读出答案", "Perceiver IO", "https://arxiv.org/pdf/2107.14795v3#page=4", "figures"],
  ],
  'point-jepa': [
    ["figures/point-jepa/1.webp", "论文图 2 · 点怎样成为可以预测的小块", "Point-JEPA", "https://arxiv.org/pdf/2404.16432#page=3", "figures"],
  ],
  'rae': [
    ["figures/rae/1.webp", "论文图 2 · 同一位置的网络有什么变化", "RAE", "https://arxiv.org/pdf/2510.11690#page=3", "figures"],
  ],
  'raft': [
    ["figures/raft/1.webp", "原论文图 1 · 一张位移表怎样反复更新", "RAFT", "https://arxiv.org/pdf/2003.12039v3#page=2", "figures"],
    ["figures/raft/2.webp", "原论文图 2 · 第一帧的一处有一整张候选表", "RAFT", "https://arxiv.org/pdf/2003.12039v3#page=6", "figures"],
  ],
  'resnet': [
    ["figures/resnet/2.webp", "一个残差块怎样处理输入", "ResNet", "https://arxiv.org/pdf/1512.03385v1#page=2", "figures"],
    ["figures/resnet/3.webp", "三种读图网络从图片到分类分数", "ResNet", "https://arxiv.org/pdf/1512.03385v1#page=4", "figures"],
  ],
  's-jepa': [
    ["figures/s-jepa/1.webp", "论文图 1 · 沿颜色找到两种答案来源", "S-JEPA", "https://arxiv.org/pdf/2606.19398#page=2", "figures"],
  ],
  'sam': [
    ["figures/sam/1.webp", "原论文图 4 · 图片和提示怎样合成一个掩码", "SAM", "https://arxiv.org/pdf/2304.02643v1#page=5", "figures"],
  ],
  'sam2': [
    ["figures/sam2/1.webp", "原论文图 3 · 当前帧怎样读旧记忆", "SAM 2", "https://arxiv.org/pdf/2408.00714v2#page=5", "figures"],
  ],
  'siglip': [
    ["figures/siglip/1.webp", "原论文图 1 · 分块计算许多图文对", "SigLIP", "https://arxiv.org/pdf/2303.15343#page=3", "figures"],
  ],
  'simclr': [
    ["figures/simclr/2.webp", "同一张图的两个版本怎样走到配对得分", "SimCLR", "https://arxiv.org/pdf/2002.05709v3#page=2", "figures"],
  ],
  'simmim': [
    ["figures/simmim/1.webp", "原论文图 1 · 一层怎样从特征给出像素", "SimMIM", "https://arxiv.org/pdf/2111.09886#page=1", "figures"],
  ],
  'slot-attention': [
    ["figures/slot-attention/1.webp", "原论文图 1 · 槽位怎样收集图上的信息", "Slot Attention", "https://arxiv.org/pdf/2006.15055v2#page=2", "figures"],
  ],
  'stable-diffusion': [
    ["figures/stable-diffusion/1.webp", "潜空间扩散论文图 3 · 图像与文字在哪里相遇", "Stable Diffusion", "https://arxiv.org/pdf/2112.10752v2#page=4", "figures"],
  ],
  'tapir': [
    ["figures/tapir/1.webp", "原论文图 2 · 先找每帧的位置，再沿时间修正", "TAPIR", "https://arxiv.org/pdf/2306.08637v2#page=3", "figures"],
    ["figures/tapir/2.webp", "原论文图 4 · 点被挡住后还能重新找到吗", "TAPIR", "https://arxiv.org/pdf/2306.08637v2#page=8", "figures"],
  ],
  'ts-jepa': [
    ["figures/ts-jepa/1.webp", "论文图 2 · 预测器为什么还有一个下方入口", "TS-JEPA", "https://arxiv.org/pdf/2406.04853#page=4", "figures"],
  ],
  'v-jepa-2-1': [
    ["figures/v-jepa-2-1/1.webp", "论文图 4 · 为什么右侧有两条监督线", "V-JEPA 2.1", "https://arxiv.org/pdf/2603.14482#page=5", "figures"],
  ],
  'v-jepa-2': [
    ["figures/v-jepa-2/1.webp", "原论文图 2 · 预训练和机器人后训练怎样衔接", "V-JEPA 2", "https://arxiv.org/pdf/2506.09985v1#page=4", "figures"],
    ["figures/v-jepa-2-ac/1.webp", "原论文图 6 · 从真实帧起步和接着自己的预测", "V-JEPA 2-AC", "https://arxiv.org/pdf/2506.09985v1#page=10", "v-jepa-2-ac"],
    ["figures/v-jepa-2-ac/2.webp", "原论文图 7 · 挑出能接近目标的动作", "V-JEPA 2-AC", "https://arxiv.org/pdf/2506.09985v1#page=11", "v-jepa-2-ac"],
  ],
  'v-jepa': [
    ["figures/v-jepa/1.webp", "原论文图 3 · 遮住视频以后和谁比较", "V-JEPA", "https://arxiv.org/pdf/2404.08471v1#page=4", "figures"],
  ],
  'vae': [
    ["figures/vae/1.webp", "看到原图再推测编码，和从编码开始生成", "VAE 变分自编码器", "https://arxiv.org/pdf/1312.6114v11#page=2", "figures"],
  ],
  'videomae': [
    ["figures/videomae/1.webp", "原论文图 1 · 从视频切块到补画面", "VideoMAE", "https://arxiv.org/pdf/2203.12602v3#page=2", "figures"],
  ],
  'vit': [
    ["figures/vit/1.webp", "原论文图 1 · 从图块到分类结果", "ViT", "https://arxiv.org/pdf/2010.11929v2#page=3", "figures"],
  ],
  'vl-jepa': [
    ["figures/vl-jepa/1.webp", "论文图 2 · 从一个预测向量到三种用途", "VL-JEPA", "https://arxiv.org/pdf/2512.10942#page=3", "figures"],
  ],
  'vq-vae': [
    ["figures/vq-vae/1.webp", "一张狗的照片怎样经过编号表画回来", "VQ-VAE", "https://arxiv.org/pdf/1711.00937v2#page=4", "figures"],
  ],
};
