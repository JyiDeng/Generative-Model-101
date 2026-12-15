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
  'beit': [
    ["figures/beit/1.webp", "原论文图 1 · 从完整图准备编号答案"],
    ["figures/beit/2.webp", "原论文图 2 · 从不同位置看注意力"],
  ],
  'byol': [
    ["figures/byol/2.webp", "从同一张原图得到一份预测和一份答案"],
  ],
  'causal-jepa': [
    ["figures/causal-jepa/1.webp", "论文图 2 · 沿一行看一个物体"],
  ],
  'cell-dino': [
    ["figures/cell-dino/1.webp", "官方示意图 · 哪些列在不同数据里缺失"],
  ],
  'chmv2': [
    ["figures/chmv2/1.webp", "论文图 1 · 沿同一行比较林地边界"],
  ],
  'clip': [
    ["figures/clip/1.webp", "原论文图 1 · 图文怎样配对与分类"],
    ["figures/clip/2.webp", "原论文图 4 · 类别名写成一句话有什么变化"],
  ],
  'cotracker': [
    ["figures/cotracker/1.webp", "原论文图 3 · 窗口之间怎样传递估计"],
    ["figures/cotracker/2.webp", "原论文图 2 · 联合跟踪能否保住背景点"],
  ],
  'crys-jepa': [
    ["figures/crys-jepa/1.webp", "论文图 2 · 从通用预测到晶体视图"],
  ],
  'depth-anything-v2': [
    ["figures/depth-anything-v2/1.webp", "论文图 7 · 三列数据如何接起来"],
  ],
  'depth-anything': [
    ["figures/depth-anything/1.webp", "原论文图 2 · 深度标签怎样传给更多照片"],
    ["figures/depth-anything/2.webp", "原论文图 1 · 一张图里的远近怎样画出来"],
  ],
  'detr': [
    ["figures/detr/1.webp", "论文图 2 · 为什么右边有空输出"],
  ],
  'dino-backbones': [
    ["figures/dino-backbones/1.webp", "论文图 1 · 同一张照片为何有多张热图"],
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
    ["figures/dino-wm/2.webp", "原论文图 4 · 用真实动作检查多步预测"],
  ],
  'dino-world': [
    ["figures/dino-world/1.webp", "论文图 1 · 查询向量从哪里得到运动信息"],
  ],
  'dino-x': [
    ["figures/dino-x/1.webp", "论文图 3 · 不同入口怎样共用对象表示"],
  ],
  'dino': [
    ["figures/dino/1.webp", "原论文图 2 · 一张照片怎样教自己"],
    ["figures/dino/2.webp", "原论文图 1 · 看注意力落在照片哪里"],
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
    ["figures/dinov2/1.webp", "原论文图 3 · 从大图库找合适的训练图"],
    ["figures/dinov2/2.webp", "原论文图 1 · 给局部特征上色"],
  ],
  'dinov3-dense': [
    ["figures/dinov3-dense/1.webp", "论文图 3 · 先找红色十字再看高分区"],
  ],
  'dinov3-distill': [
    ["figures/dinov3-distill/1.webp", "论文图 12 · 从上到下读一轮训练"],
  ],
  'dinov3-sat': [
    ["figures/dinov3-sat/1.webp", "论文图 18 · 五张图中哪些需要额外训练"],
  ],
  'dinov3-sizes': [
    ["figures/dinov3-sizes/1.webp", "论文图 16 · 先选同一分辨率的列"],
  ],
  'dinov3': [
    ["figures/dinov3/1.webp", "原论文图 5 · 分类和分割可以分开变化"],
    ["figures/dinov3/2.webp", "原论文图 10 · 加入图块关系约束以后"],
  ],
  'dreamerv3': [
    ["figures/dreamerv3/1.webp", "原论文图 3 · 用真实经历学模型，再用模拟练动作"],
    ["figures/dreamerv3/2.webp", "原论文图 4 · 模拟向前走很多步时的画面"],
  ],
  'eb-jepa': [
    ["figures/eb-jepa/1.webp", "论文图 1 · 从图片实验读到规划实验"],
  ],
  'fino': [
    ["figures/fino/1.webp", "论文图 2 · 为什么左图有加号和减号"],
  ],
  'got-jepa': [
    ["figures/got-jepa/1.webp", "论文图 2 · 从受干扰的帧到目标框"],
  ],
  'grounded-sam': [
    ["figures/grounded-sam/1.webp", "论文图 2 · 先读每组图下方的提示词"],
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
  'hp-jepa': [
    ["figures/hp-jepa/1.webp", "论文图 2 · 不同尺度在哪里汇合"],
  ],
  'hwm': [
    ["figures/hwm/1.webp", "论文图 2 · 哪条箭头把任务交给下层"],
  ],
  'i-jepa': [
    ["figures/i-jepa/1.webp", "原论文图 3 · 目标特征从哪一路来"],
    ["figures/i-jepa/2.webp", "原论文图 4 · 可见区域为何有缺口"],
  ],
  'ibot': [
    ["figures/ibot/1.webp", "原论文图 3 · 整图和图块各有一个训练目标"],
    ["figures/ibot/2.webp", "原论文图 4 · 模型会把哪些局部图案放在一起"],
  ],
  'jepa-counterfactual': [
    ["figures/jepa-counterfactual/1.webp", "论文图 1 · 菱形为什么只有一个"],
  ],
  'jepa-ema': [
    ["figures/jepa-ema/1.webp", "论文图 4 · 一张照片怎样变成四道题"],
  ],
  'jepa-inverse': [
    ["figures/jepa-inverse/1.webp", "论文图 1 · 上方的长线跨过了什么"],
  ],
  'jepa-maps': [
    ["figures/jepa-maps/1.webp", "论文图 2 · 哪一组数需要慢慢变化"],
  ],
  'jepa-path': [
    ["figures/jepa-path/1.webp", "论文图 1 · 预测和决策怎样配合"],
  ],
  'jepa-physics': [
    ["figures/jepa-physics/1.webp", "论文图 1 · 沿时间找出两段视频分开的时刻"],
  ],
  'jepa-theory': [
    ["figures/jepa-theory/1.webp", "论文图 2 · 从隐藏状态到表示"],
  ],
  'jepa-wm': [
    ["figures/jepa-wm/1.webp", "原论文图 1 · 怎么训练预测器，怎么拿它来找动作"],
    ["figures/jepa-wm/2.webp", "原论文图 2 · 同一画面，换动作能否预测到不同结果"],
  ],
  'jepa': [
    ["figures/jepa/1.webp", "论文图 2 · 三种架构在何处比较答案"],
  ],
  'la-jepa': [
    ["figures/la-jepa/1.webp", "论文图 2 · 世界模型和动作模型怎样共同训练"],
  ],
  'latent-planning': [
    ["figures/latent-planning/1.webp", "论文图 3 · 训练和规划分别比较什么"],
  ],
  'lehami': [
    ["figures/lehami/1.webp", "论文图 1 · 看蓝色轨迹绕了几圈"],
  ],
  'lejepa': [
    ["figures/lejepa/1.webp", "论文图 2 · 把一批向量投到不同方向"],
  ],
  'levjepa': [
    ["figures/levjepa/1.webp", "论文图 1 · 灰色格子在哪里消失"],
  ],
  'lewm': [
    ["figures/lewm/1.webp", "论文图 1 · 从两帧画面追踪两项损失"],
    ["figures/lewm/4.webp", "论文图 4 · 怎样找到让物块到位的动作"],
    ["figures/lewm/6.webp", "论文图 6 · 换一个任务，模型排名会变吗"],
  ],
  'llm-jepa': [
    ["figures/llm-jepa/1.webp", "论文图 2 · 自然语言和代码怎样配对"],
  ],
  'lpwm': [
    ["figures/lpwm/1.webp", "论文图 1 · 从左图的黄色方块读起"],
  ],
  'mae': [
    ["figures/mae/1.webp", "原论文图 1 · 哪一段先看到遮挡标记"],
    ["figures/mae/2.webp", "原论文图 2 · 看得见的块和补出来的图"],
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
  'music-jepa': [
    ["figures/music-jepa/1.webp", "论文图 1 · 从频谱和琴键两头读图"],
  ],
  'muzero': [
    ["figures/muzero/1.webp", "原论文图 1 · 搜索、行动和训练各做什么"],
    ["figures/muzero/2.webp", "原论文图 2 · 不同游戏的学习过程"],
  ],
  'perceiver': [
    ["figures/perceiver/1.webp", "Perceiver 图 1 · 短数组怎样反复读取长输入"],
    ["figures/perceiver/2.webp", "Perceiver IO 图 2 · 写好查询再读出答案"],
  ],
  'platonic-jepa': [
    ["figures/platonic-jepa/1.webp", "论文图 3 · 八条描述之间的连线"],
  ],
  'point-jepa': [
    ["figures/point-jepa/1.webp", "论文图 2 · 点怎样成为可以预测的小块"],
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
  'repa': [
    ["figures/repa/1.webp", "论文图 3 · 三幅图怎样连起来读"],
  ],
  'resnet': [
    ["figures/resnet/2.webp", "一个残差块怎样处理输入"],
  ],
  's-jepa': [
    ["figures/s-jepa/1.webp", "论文图 1 · 沿颜色找到两种答案来源"],
  ],
  'sam': [
    ["figures/sam/1.webp", "原论文图 4 · 图片和提示怎样合成一个掩码"],
    ["figures/sam/2.webp", "原论文图 3 · 一个点可能指向多个范围"],
  ],
  'sam2': [
    ["figures/sam2/1.webp", "原论文图 3 · 当前帧怎样读旧记忆"],
    ["figures/sam2/2.webp", "原论文图 2 · 看漏了舌头时怎样纠正"],
  ],
  'siglip': [
    ["figures/siglip/1.webp", "原论文图 1 · 分块计算许多图文对"],
    ["figures/siglip/2.webp", "原论文图 2 · 批次大小改变时的分类读出"],
  ],
  'simclr': [
    ["figures/simclr/2.webp", "同一张图的两个版本怎样走到配对得分"],
  ],
  'simmim': [
    ["figures/simmim/1.webp", "原论文图 1 · 一层怎样从特征给出像素"],
    ["figures/simmim/2.webp", "原论文图 4 · 遮住物体多少会怎样"],
  ],
  'slot-attention': [
    ["figures/slot-attention/1.webp", "原论文图 1 · 槽位怎样收集图上的信息"],
    ["figures/slot-attention/2.webp", "原论文图 3 · 查看各个槽位画成什么"],
  ],
  'slow-jepa': [
    ["figures/slow-jepa/1.webp", "论文图 2 · 图中哪些内容随时间移动"],
  ],
  'stable-diffusion': [
    ["figures/stable-diffusion/1.webp", "潜空间扩散论文图 3 · 图像与文字在哪里相遇"],
    ["figures/stable-diffusion/2.webp", "潜空间扩散论文图 5 · 同样的文字能得到不同图"],
  ],
  'tapir': [
    ["figures/tapir/1.webp", "原论文图 2 · 先找每帧的位置，再沿时间修正"],
    ["figures/tapir/2.webp", "原论文图 4 · 点被挡住后还能重新找到吗"],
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
    ["figures/v-jepa-2/2.webp", "原论文图 5 · 模型和片段长度增大时怎样比较"],
  ],
  'v-jepa': [
    ["figures/v-jepa/1.webp", "原论文图 3 · 遮住视频以后和谁比较"],
    ["figures/v-jepa/2.webp", "原论文图 6 · 额外解码器怎样把预测画给人看"],
  ],
  'vae': [
    ["figures/vae/1.webp", "看到原图再推测编码，和从编码开始生成"],
  ],
  'value-jepa': [
    ["figures/value-jepa/1.webp", "论文图 1 · 红线在哪穿过了墙"],
  ],
  'vgg': [
    ["figures/vgg/table-1.webp", "VGG 论文表 1，A 到 E 各版本的网络结构"],
  ],
  'videomae': [
    ["figures/videomae/1.webp", "原论文图 1 · 从视频切块到补画面"],
    ["figures/videomae/2.webp", "原论文图 2 · 同一个空间位置能不能照抄"],
  ],
  'vit': [
    ["figures/vit/1.webp", "原论文图 1 · 从图块到分类结果"],
    ["figures/vit/2.webp", "原论文图 3 和图 4 · 训练图变多以后怎样"],
  ],
  'vl-jepa': [
    ["figures/vl-jepa/1.webp", "论文图 2 · 从一个预测向量到三种用途"],
  ],
  'vq-vae': [
    ["figures/vq-vae/1.webp", "一张狗的照片怎样经过编号表画回来"],
  ],
};
