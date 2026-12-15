// 由 generate-figures.py 从课程页面生成。
const mainFigures = {
  'a-jepa': [
    ["figures/a-jepa/1.webp", "论文图 1 · 同一段录音怎样提供答案"],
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
  'clip': [
    ["figures/clip/1.webp", "原论文图 1 · 图文怎样配对与分类"],
    ["figures/clip/2.webp", "原论文图 4 · 类别名写成一句话有什么变化"],
  ],
  'cotracker': [
    ["figures/cotracker/1.webp", "原论文图 3 · 窗口之间怎样传递估计"],
    ["figures/cotracker/2.webp", "原论文图 2 · 联合跟踪能否保住背景点"],
  ],
  'depth-anything': [
    ["figures/depth-anything/1.webp", "原论文图 2 · 深度标签怎样传给更多照片"],
    ["figures/depth-anything/2.webp", "原论文图 1 · 一张图里的远近怎样画出来"],
  ],
  'dino-wm': [
    ["figures/dino-wm/1.webp", "原论文图 2 · 候选动作怎样同目标图比较"],
    ["figures/dino-wm/2.webp", "原论文图 4 · 用真实动作检查多步预测"],
  ],
  'dino': [
    ["figures/dino/1.webp", "原论文图 2 · 一张照片怎样教自己"],
    ["figures/dino/2.webp", "原论文图 1 · 看注意力落在照片哪里"],
  ],
  'dinov2': [
    ["figures/dinov2/1.webp", "原论文图 3 · 从大图库找合适的训练图"],
    ["figures/dinov2/2.webp", "原论文图 1 · 给局部特征上色"],
  ],
  'dinov3': [
    ["figures/dinov3/1.webp", "原论文图 5 · 分类和分割可以分开变化"],
    ["figures/dinov3/2.webp", "原论文图 10 · 加入图块关系约束以后"],
  ],
  'dreamerv3': [
    ["figures/dreamerv3/1.webp", "原论文图 3 · 用真实经历学模型，再用模拟练动作"],
    ["figures/dreamerv3/2.webp", "原论文图 4 · 模拟向前走很多步时的画面"],
  ],
  'got-jepa': [
    ["figures/got-jepa/1.webp", "论文图 2 · 从受干扰的帧到目标框"],
  ],
  'h-jepa': [
    ["figures/h-jepa/1.webp", "论文图 2 · 跳过一个状态时，动作去了哪里"],
  ],
  'i-jepa': [
    ["figures/i-jepa/1.webp", "原论文图 3 · 目标特征从哪一路来"],
    ["figures/i-jepa/2.webp", "原论文图 4 · 可见区域为何有缺口"],
  ],
  'ibot': [
    ["figures/ibot/1.webp", "原论文图 3 · 整图和图块各有一个训练目标"],
    ["figures/ibot/2.webp", "原论文图 4 · 模型会把哪些局部图案放在一起"],
  ],
  'jepa-ema': [
    ["figures/jepa-ema/1.webp", "论文图 4 · 一张照片怎样变成四道题"],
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
  'lejepa': [
    ["figures/lejepa/1.webp", "论文图 2 · 把一批向量投到不同方向"],
  ],
  'mae': [
    ["figures/mae/1.webp", "原论文图 1 · 哪一段先看到遮挡标记"],
    ["figures/mae/2.webp", "原论文图 2 · 看得见的块和补出来的图"],
  ],
  'mc-jepa': [
    ["figures/mc-jepa/1.webp", "论文图 2 · 运动和内容怎样共用特征"],
  ],
  'moco': [
    ["figures/moco/1.webp", "一份查询怎样和一队候选比较"],
  ],
  'muzero': [
    ["figures/muzero/1.webp", "原论文图 1 · 搜索、行动和训练各做什么"],
    ["figures/muzero/2.webp", "原论文图 2 · 不同游戏的学习过程"],
  ],
  'perceiver': [
    ["figures/perceiver/1.webp", "Perceiver 图 1 · 短数组怎样反复读取长输入"],
    ["figures/perceiver/2.webp", "Perceiver IO 图 2 · 写好查询再读出答案"],
  ],
  'point-jepa': [
    ["figures/point-jepa/1.webp", "论文图 2 · 点怎样成为可以预测的小块"],
  ],
  'raft': [
    ["figures/raft/1.webp", "原论文图 1 · 一张位移表怎样反复更新"],
    ["figures/raft/2.webp", "原论文图 2 · 第一帧的一处有一整张候选表"],
  ],
  'resnet': [
    ["figures/resnet/2.webp", "一个残差块怎样处理输入"],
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
