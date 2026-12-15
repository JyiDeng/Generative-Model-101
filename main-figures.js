// 由 generate-figures.py 从课程页面生成。
const mainFigures = {
  'a-jepa': [
    ["figures/a-jepa/1.webp", "论文图 1 · 同一段录音怎样提供答案"],
  ],
  'ad-e2e-jepa': [
    ["figures/ad-e2e-jepa/1.webp", "论文图 2 · 训练、轨迹比较与模仿学习"],
  ],
  'adajepa': [
    ["figures/adajepa/1.webp", "论文图 1 · 哪里多了一次学习"],
  ],
  'ae': [
    ["figures/ae/1.webp", "从分层训练到一张脸的重建"],
  ],
  'audio-video-generation': [
    ["figures/read/audio-video-generation.svg", "教学示意图 · 视频生成"],
  ],
  'bayesian-models': [
    ["figures/read/bayesian-models.svg", "教学示意图 · 贝叶斯更新"],
  ],
  'beit': [
    ["figures/beit/1.webp", "原论文图 1 · 从完整图准备编号答案"],
  ],
  'boltzmann-machines': [
    ["figures/read/boltzmann-machines.svg", "教学示意图 · 受限玻尔兹曼机"],
  ],
  'byol': [
    ["figures/byol/2.webp", "从同一张原图得到一份预测和一份答案"],
  ],
  'causal-jepa': [
    ["figures/causal-jepa/1.webp", "论文图 2 · 沿一行看一个物体"],
  ],
  'cell-dino': [
    ["figures/read/cell-dino.svg", "教学示意图 · Cell-DINO 与 Channel-Adaptive DINO"],
  ],
  'chmv2': [
    ["figures/read/chmv2.svg", "教学示意图 · CHMv2 树冠高度估计"],
  ],
  'clip': [
    ["figures/clip/1.webp", "原论文图 1 · 图文怎样配对与分类"],
  ],
  'cotracker': [
    ["figures/cotracker/1.webp", "原论文图 3 · 窗口之间怎样传递估计"],
  ],
  'crys-jepa': [
    ["figures/crys-jepa/1.webp", "论文图 2 · 从通用预测到晶体视图"],
  ],
  'depth-anything-v2': [
    ["figures/depth-anything-v2/1.webp", "论文图 7 · 三列数据如何接起来"],
  ],
  'depth-anything': [
    ["figures/depth-anything/1.webp", "原论文图 2 · 深度标签怎样传给更多照片"],
  ],
  'detr': [
    ["figures/detr/1.webp", "论文图 2 · 为什么右边有空输出"],
  ],
  'diffusion-foundations': [
    ["figures/read/diffusion-foundations.svg", "教学示意图 · 扩散模型"],
  ],
  'dino-backbones': [
    ["figures/read/dino-backbones.svg", "教学示意图 · DINO 主干与图块尺寸"],
  ],
  'dino-detector': [
    ["figures/dino-detector/1.webp", "论文图 2 · 两种查询从哪里来"],
  ],
  'dino-foresight': [
    ["figures/dino-foresight/1.webp", "论文图 1 · 下方的未来帧何时可以看"],
  ],
  'dino-tracker': [
    ["figures/dino-tracker/1.webp", "论文图 2 · 热图怎样变成一个坐标"],
  ],
  'dino-wm': [
    ["figures/dino-wm/1.webp", "原论文图 2 · 候选动作怎样同目标图比较"],
  ],
  'dino-world': [
    ["figures/dino-world/1.webp", "论文图 1 · 查询向量从哪里得到运动信息"],
  ],
  'dino-x': [
    ["figures/dino-x/1.webp", "论文图 3 · 不同入口怎样共用对象表示"],
    ["figures/read/dino-x-figs33.png", "论文图 4 · 框里的物体怎样变成一句描述"],
  ],
  'dino': [
    ["figures/dino/1.webp", "原论文图 2 · 一张照片怎样教自己"],
  ],
  'dinotxt': [
    ["figures/dinotxt/1.webp", "论文图 2 · 中间的两条路线如何相遇"],
  ],
  'dinov2-data': [
    ["figures/dinov2-data/1.webp", "论文图 3 · 红叉和检索分别改变什么"],
  ],
  'dinov2-registers': [
    ["figures/dinov2-registers/1.webp", "论文图 6 · 黄色向量为什么没有对应照片"],
  ],
  'dinov2': [
    ["figures/read/dinov2.svg", "教学示意图 · DINOv2"],
  ],
  'dinov3-dense': [
    ["figures/read/dinov3-dense.svg", "教学示意图 · DINOv3 密集特征与点匹配"],
  ],
  'dinov3-distill': [
    ["figures/dinov3-distill/1.webp", "论文图 12 · 从上到下读一轮训练"],
  ],
  'dinov3-sat': [
    ["figures/read/dinov3-sat.svg", "教学示意图 · DINOv3 SAT 卫星影像模型"],
  ],
  'dinov3-sizes': [
    ["figures/read/dinov3-sizes.svg", "教学示意图 · DINOv3 的 ViT 与 ConvNeXt"],
  ],
  'dinov3': [
    ["figures/read/dinov3.svg", "教学示意图 · DINOv3"],
  ],
  'dreamerv3': [
    ["figures/dreamerv3/1.webp", "原论文图 3 · 用真实经历学模型，再用模拟练动作"],
  ],
  'eb-jepa': [
    ["figures/read/eb-jepa.svg", "教学示意图 · EB-JEPA 实验课"],
  ],
  'energy-based-models': [
    ["figures/read/energy-based-models.svg", "教学示意图 · 能量模型采样"],
  ],
  'fino': [
    ["figures/fino/1.webp", "论文图 2 · 为什么左图有加号和减号"],
  ],
  'gan-vision-and-audio': [
    ["figures/read/gan-vision-and-audio.svg", "教学示意图 · 配对图像翻译"],
  ],
  'gaussian-mixture': [
    ["figures/read/gaussian-mixture.svg", "教学示意图 · 高斯混合与 EM"],
  ],
  'generation-for-control-and-science': [
    ["figures/read/generation-for-control-and-science.svg", "教学示意图 · 动作序列扩散"],
  ],
  'generative-adversarial-networks': [
    ["figures/read/generative-adversarial-networks.svg", "教学示意图 · GAN"],
  ],
  'generative-classifiers': [
    ["figures/read/generative-classifiers.svg", "教学示意图 · 朴素贝叶斯"],
  ],
  'got-jepa': [
    ["figures/got-jepa/1.webp", "论文图 2 · 从受干扰的帧到目标框"],
  ],
  'grounded-sam': [
    ["figures/read/grounded-sam.svg", "教学示意图 · Grounded SAM"],
  ],
  'grounding-dino-15': [
    ["figures/grounding-dino-15/1.webp", "论文图 1 · 从图像输入跟到查询选择"],
  ],
  'grounding-dino': [
    ["figures/grounding-dino/1.webp", "论文图 3 · 文字在哪几处参与检测"],
  ],
  'h-jepa': [
    ["figures/h-jepa/1.webp", "论文图 2 · 跳过一个状态时，动作去了哪里"],
  ],
  'hidden-markov': [
    ["figures/read/hidden-markov.svg", "教学示意图 · 隐马尔可夫模型"],
  ],
  'hp-jepa': [
    ["figures/hp-jepa/1.webp", "论文图 2 · 不同尺度在哪里汇合"],
  ],
  'hwm': [
    ["figures/hwm/1.webp", "论文图 2 · 哪条箭头把任务交给下层"],
  ],
  'i-jepa': [
    ["figures/i-jepa/1.webp", "原论文图 3 · 目标特征从哪一路来"],
  ],
  'ibot': [
    ["figures/ibot/1.webp", "原论文图 3 · 整图和图块各有一个训练目标"],
  ],
  'image-reconstruction-and-editing': [
    ["figures/read/image-reconstruction-and-editing.svg", "教学示意图 · 局部重绘"],
  ],
  'jepa-counterfactual': [
    ["figures/read/jepa-counterfactual.svg", "教学示意图 · 反事实世界模型"],
  ],
  'jepa-ema': [
    ["figures/read/jepa-ema.svg", "教学示意图 · JEPA 训练与 EMA"],
  ],
  'jepa-inverse': [
    ["figures/jepa-inverse/1.webp", "论文图 1 · 上方的长线跨过了什么"],
  ],
  'jepa-maps': [
    ["figures/jepa-maps/1.webp", "论文图 2 · 哪一组数需要慢慢变化"],
  ],
  'jepa-path': [
    ["figures/read/jepa-path.svg", "教学示意图 · LeCun 的自主智能架构"],
  ],
  'jepa-physics': [
    ["figures/read/jepa-physics.svg", "教学示意图 · V-JEPA 与直觉物理"],
  ],
  'jepa-theory': [
    ["figures/read/jepa-theory.svg", "教学示意图 · LeJEPA 何时能恢复真实状态"],
  ],
  'jepa-wm': [
    ["figures/jepa-wm/1.webp", "原论文图 1 · 怎么训练预测器，怎么拿它来找动作"],
  ],
  'jepa': [
    ["figures/jepa/1.webp", "论文图 2 · 三种架构在何处比较答案"],
  ],
  'la-jepa': [
    ["figures/la-jepa/1.webp", "论文图 2 · 世界模型和动作模型怎样共同训练"],
  ],
  'language-model-families': [
    ["figures/read/language-model-families.svg", "教学示意图 · 代码续写"],
  ],
  'latent-planning': [
    ["figures/latent-planning/1.webp", "论文图 3 · 训练和规划分别比较什么"],
  ],
  'lehami': [
    ["figures/read/lehami.svg", "教学示意图 · LeHami 与长期预测"],
  ],
  'lejepa': [
    ["figures/read/lejepa.svg", "教学示意图 · LeJEPA 与 SIGReg"],
  ],
  'levjepa': [
    ["figures/levjepa/1.webp", "论文图 1 · 灰色格子在哪里消失"],
  ],
  'lewm': [
    ["figures/lewm/1.webp", "论文图 1 · 从两帧画面追踪两项损失"],
    ["figures/lewm/4.webp", "论文图 4 · 怎样找到让物块到位的动作"],
  ],
  'llm-jepa': [
    ["figures/llm-jepa/1.webp", "论文图 2 · 自然语言和代码怎样配对"],
  ],
  'lpwm': [
    ["figures/lpwm/1.webp", "论文图 1 · 从左图的黄色方块读起"],
  ],
  'mae': [
    ["figures/mae/1.webp", "原论文图 1 · 哪一段先看到遮挡标记"],
  ],
  'mask-dino': [
    ["figures/mask-dino/1.webp", "论文图 1 · 红色分支增加了什么"],
  ],
  'mc-jepa': [
    ["figures/mc-jepa/1.webp", "论文图 2 · 运动和内容怎样共用特征"],
  ],
  'moco': [
    ["figures/moco/1.webp", "一份查询怎样和一队候选比较"],
  ],
  'multimodal-image-and-3d': [
    ["figures/read/multimodal-image-and-3d.svg", "教学示意图 · NeRF"],
  ],
  'music-jepa': [
    ["figures/music-jepa/1.webp", "论文图 1 · 从频谱和琴键两头读图"],
  ],
  'muzero': [
    ["figures/muzero/1.webp", "原论文图 1 · 搜索、行动和训练各做什么"],
  ],
  'neural-autoregression': [
    ["figures/read/neural-autoregression.svg", "教学示意图 · NADE"],
  ],
  'normalizing-flows': [
    ["figures/read/normalizing-flows.svg", "教学示意图 · 可逆生成模型"],
  ],
  'perceiver': [
    ["figures/perceiver/1.webp", "Perceiver 图 1 · 短数组怎样反复读取长输入"],
    ["figures/perceiver/2.webp", "Perceiver IO 图 2 · 写好查询再读出答案"],
  ],
  'pixel-and-graph-autoregression': [
    ["figures/read/pixel-and-graph-autoregression.svg", "教学示意图 · PixelCNN"],
  ],
  'platonic-jepa': [
    ["figures/read/platonic-jepa.svg", "教学示意图 · Platonic JEPA 与跨模态对齐"],
  ],
  'point-jepa': [
    ["figures/point-jepa/1.webp", "论文图 2 · 点怎样成为可以预测的小块"],
  ],
  'probability-distributions': [
    ["figures/read/probability-distributions.svg", "教学示意图 · 二项分布"],
  ],
  'rae': [
    ["figures/rae/1.webp", "论文图 2 · 同一位置的网络有什么变化"],
  ],
  'raft': [
    ["figures/raft/1.webp", "原论文图 1 · 一张位移表怎样反复更新"],
    ["figures/raft/2.webp", "原论文图 2 · 第一帧的一处有一整张候选表"],
  ],
  'raydino': [
    ["figures/raydino/1.webp", "论文图 1 · 先辨认共享部分和独立部分"],
  ],
  'recurrent-networks': [
    ["figures/read/recurrent-networks.svg", "教学示意图 · 循环网络"],
  ],
  'repa': [
    ["figures/repa/1.webp", "论文图 3 · 三幅图怎样连起来读"],
  ],
  'resnet': [
    ["figures/resnet/2.webp", "一个残差块怎样处理输入"],
    ["figures/resnet/3.webp", "三种读图网络从图片到分类分数"],
  ],
  's-jepa': [
    ["figures/s-jepa/1.webp", "论文图 1 · 沿颜色找到两种答案来源"],
  ],
  'sam': [
    ["figures/sam/1.webp", "原论文图 4 · 图片和提示怎样合成一个掩码"],
  ],
  'sam2': [
    ["figures/sam2/1.webp", "原论文图 3 · 当前帧怎样读旧记忆"],
  ],
  'siglip': [
    ["figures/siglip/1.webp", "原论文图 1 · 分块计算许多图文对"],
  ],
  'simclr': [
    ["figures/simclr/2.webp", "同一张图的两个版本怎样走到配对得分"],
  ],
  'simmim': [
    ["figures/simmim/1.webp", "原论文图 1 · 一层怎样从特征给出像素"],
  ],
  'slot-attention': [
    ["figures/slot-attention/1.webp", "原论文图 1 · 槽位怎样收集图上的信息"],
  ],
  'slow-jepa': [
    ["figures/read/slow-jepa.svg", "教学示意图 · JEPA 与慢特征"],
  ],
  'stable-diffusion': [
    ["figures/stable-diffusion/1.webp", "潜空间扩散论文图 3 · 图像与文字在哪里相遇"],
  ],
  'tapir': [
    ["figures/tapir/1.webp", "原论文图 2 · 先找每帧的位置，再沿时间修正"],
    ["figures/tapir/2.webp", "原论文图 4 · 点被挡住后还能重新找到吗"],
  ],
  'text-to-image-models': [
    ["figures/read/text-to-image-models.svg", "教学示意图 · 文字条件扩散"],
  ],
  'topic-models': [
    ["figures/read/topic-models.svg", "教学示意图 · LDA"],
  ],
  'transformer-language': [
    ["figures/read/transformer-language.svg", "教学示意图 · GPT"],
  ],
  'ts-jepa': [
    ["figures/ts-jepa/1.webp", "论文图 2 · 预测器为什么还有一个下方入口"],
  ],
  'v-jepa-2-1': [
    ["figures/v-jepa-2-1/1.webp", "论文图 4 · 为什么右侧有两条监督线"],
  ],
  'v-jepa-2-ac': [
    ["figures/v-jepa-2-ac/1.webp", "原论文图 6 · 从真实帧起步和接着自己的预测"],
    ["figures/v-jepa-2-ac/2.webp", "原论文图 7 · 挑出能接近目标的动作"],
  ],
  'v-jepa-2': [
    ["figures/v-jepa-2/1.webp", "原论文图 2 · 预训练和机器人后训练怎样衔接"],
  ],
  'v-jepa': [
    ["figures/v-jepa/1.webp", "原论文图 3 · 遮住视频以后和谁比较"],
  ],
  'vae-variants': [
    ["figures/read/vae-variants.svg", "教学示意图 · 条件 VAE"],
  ],
  'vae': [
    ["figures/vae/1.webp", "看到原图再推测编码，和从编码开始生成"],
  ],
  'value-jepa': [
    ["figures/read/value-jepa.svg", "教学示意图 · 价值引导的 JEPA 规划"],
  ],
  'vgg': [
    ["figures/read/vgg.svg", "教学示意图 · VGG 分类"],
  ],
  'videomae': [
    ["figures/videomae/1.webp", "原论文图 1 · 从视频切块到补画面"],
  ],
  'vit': [
    ["figures/vit/1.webp", "原论文图 1 · 从图块到分类结果"],
  ],
  'vl-jepa': [
    ["figures/vl-jepa/1.webp", "论文图 2 · 从一个预测向量到三种用途"],
  ],
  'vq-vae': [
    ["figures/vq-vae/1.webp", "一张狗的照片怎样经过编号表画回来"],
  ],
};
