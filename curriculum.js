'use strict';

const curriculum = [
  {
    label: "视觉基础",
    title: "图像怎样变成特征",
    description: "先看卷积怎样提取边缘和纹理，再看残差连接怎样让深层网络更容易训练。后面读生成器和去噪网络时，可以用同样的方法追踪图像尺寸。",
    lessons: [
      {"name": "VGG", "year": "2014", "focus": "卷积怎样从小块读出图案？缩小每张图层时，为什么还能增加图层数？", "page": "vgg", "sources": [["原论文", "https://arxiv.org/abs/1409.1556"]]},
      {"name": "ResNet", "year": "2015", "focus": "多加一些层，为什么反而可能更难学会给图片分类？", "page": "resnet", "sources": [["原论文", "https://arxiv.org/abs/1512.03385"]]},
    ],
  },
  {
    label: "潜变量",
    title: "怎样从随机数生成一张图",
    description: "先用概率分布描述随机数，再比较三种自编码器。试着解释为什么能还原一张图的模型，未必能从随机数画出新图。",
    lessons: [
      {"name": "常见概率分布", "focus": "先看观测值可以取什么，再选分布。概率质量和概率密度该怎么读？", "page": "probability-distributions", "sources": [], "topics": [["伯努利分布与二项分布", "bernoulli"], ["类别分布与多项分布", "categorical"], ["均匀分布、单高斯与多元高斯", "gaussian"], ["泊松分布、Student t 分布与拉普拉斯分布", "count-and-tails"], ["Gamma、Beta 与 Dirichlet 分布", "priors"], ["经验分布", "empirical"]]},
      {"name": "AE 自编码器", "year": "2006 年代表论文", "focus": "一张图片能用更少的数字表示吗？只给这几个数字，能还原出什么？", "page": "ae", "sources": [["原论文", "https://doi.org/10.1126/science.1127647"]]},
      {"name": "VAE 变分自编码器", "year": "2013", "focus": "为什么编码器会给出一套抽样规则？手里没有原图时，怎样生成一张新图？", "page": "vae", "sources": [["原论文", "https://arxiv.org/abs/1312.6114"]]},
      {"name": "VQ-VAE", "year": "2017", "focus": "为什么可以用一张编号表表示图片？怎样从一张编号表还原图片？", "page": "vq-vae", "sources": [["原论文", "https://arxiv.org/abs/1711.00937"]]},
      {"name": "条件、半监督与降噪 VAE", "focus": "给模型一个类别或一张损坏的图，它应该重建什么？", "page": "vae-variants", "sources": [], "topics": [["条件变分自编码器 CVAE", "cvae"], ["M2 半监督 VAE", "m2"], ["条件多模态自编码器 CMMA", "cmma"], ["降噪变分自编码器 DVAE", "dvae"], ["VAE-GAN", "vae-gan"], ["VQ-VAE-2", "vq-vae-2"], ["主成分分析 PCA 与核 PCA", "pca"]]},
    ],
  },
  {
    label: "自回归",
    title: "怎样一步步生成序列",
    description: "把一句话或一张图排成序列。每预测一个新元素，都要弄清模型能看到哪些位置，训练时怎样避免提前看到答案。",
    lessons: [
      {"name": "线性自回归、NADE 与 RNADE", "focus": "用前面观测到的值，给下一个分量算一整套概率。", "page": "neural-autoregression", "sources": [], "topics": [["线性自回归模型", "linear-ar"], ["神经自回归分布估计 NADE", "nade"], ["实值神经自回归密度估计 RNADE", "rnade"], ["NADE-k 与顺序无关的深度 NADE", "nade-k"], ["全可见信念网络 Fully Visible Belief Nets", "fvsbn"], ["掩码自动编码器 MADE", "made"]]},
      {"name": "RNN、LSTM 与 GRU", "focus": "一串输入逐步读入时，网络怎样在当前状态里保留以前的信息？", "page": "recurrent-networks", "sources": [], "topics": [["循环神经网络 RNN", "rnn"], ["长短期记忆网络 LSTM", "lstm"], ["门控循环单元 GRU", "gru"], ["训练和生成时各读什么", "teacher-forcing"]]},
      {"name": "PixelRNN、PixelCNN 与 GraphRNN", "focus": "生成像素或图的边时，如何防止模型提前看见答案？", "page": "pixel-and-graph-autoregression", "sources": [], "topics": [["PixelRNN", "pixelrnn"], ["PixelCNN", "pixelcnn"], ["Gated PixelCNN", "gated-pixelcnn"], ["PixelCNN++", "pixelcnn-plus-plus"], ["GraphRNN", "graphrnn"]]},
      {"name": "Transformer、GPT 与 BERT", "focus": "同样用注意力，翻译、续写和填空各允许读哪些位置？", "page": "transformer-language", "sources": [], "topics": [["Transformer 编码器与解码器", "transformer"], ["GPT、GPT-2 与 GPT-3", "gpt"], ["BERT", "bert"], ["编码器与解码器式条件生成", "seq2seq"], ["Codex 与早期 GitHub Copilot", "codex"]]},
      {"name": "语言、代码与科学文本模型", "focus": "从架构、训练输入和使用目标看几个语言模型家族。", "page": "language-model-families", "sources": [], "topics": [["T5", "t5"], ["GPT-Neo", "gpt-neo"], ["GPT-J", "gpt-j"], ["GPT-NeoX", "gpt-neox"], ["Megatron-Turing NLG", "megatron-turing"], ["Gopher", "gopher"], ["Chinchilla", "chinchilla"], ["PaLM", "palm"], ["LaMDA", "lamda"], ["OPT", "opt"], ["BLOOM", "bloom"], ["ChatGPT", "chatgpt"], ["LLaMA", "llama"], ["Toolformer", "toolformer"], ["PEER", "peer"], ["AlphaCode", "alphacode"], ["Galactica", "galactica"], ["Minerva", "minerva"]]},
    ],
  },
  {
    label: "生成方法",
    title: "怎样让生成结果接近真实数据",
    description: "GAN 让判别器比较真图和生成图。归一化流通过可逆变换计算概率密度。读到扩散模型时，试着画出从噪声到图像的每一步。",
    lessons: [
      {"name": "GAN、cGAN、f-GAN、DCGAN、WGAN 与 EBGAN", "focus": "不知道一张图的概率时，怎样用真假判断来训练生成器？", "page": "generative-adversarial-networks", "sources": [], "topics": [["生成对抗网络 GAN", "gan"], ["条件生成对抗网络 cGAN", "cgan"], ["f-GAN", "f-gan"], ["深度卷积生成对抗网络 DCGAN", "dcgan"], ["Wasserstein GAN", "wgan"], ["能量型 GAN EBGAN", "ebgan"], ["怎样比较生成结果", "metrics"], ["Unrolled GAN", "unrolled-gan"], ["MAD-GAN", "mad-gan"], ["最小二乘 GAN LSGAN", "ls-gan"]]},
      {"name": "GAN 的图像转换、图像合成与音乐应用", "focus": "用同一类对抗训练时，输入的配对关系、生成尺度和控制方式可以怎么变？", "page": "gan-vision-and-audio", "sources": [], "topics": [["pix2pix", "pix2pix"], ["CycleGAN", "cyclegan"], ["MuseGAN", "musegan"], ["ProGAN", "progan"], ["SAGAN", "sagan"], ["BigGAN", "biggan"], ["StyleGAN", "stylegan"], ["StyleGAN2", "stylegan2"], ["StyleGAN3", "stylegan3"], ["StyleGAN-XL", "stylegan-xl"], ["VQGAN", "vqgan"], ["ViT-VQGAN", "vit-vqgan"]]},
      {"name": "归一化流与 NICE、Real NVP、Glow、MAF、IAF", "focus": "把简单分布变成复杂分布时，怎样从变换算出每个样本的密度？", "page": "normalizing-flows", "sources": [], "topics": [["归一化流", "flow"], ["NICE", "nice"], ["Real NVP", "real-nvp"], ["Glow", "glow"], ["掩码自回归流 MAF", "maf"], ["逆自回归流 IAF", "iaf"], ["FFJORD", "ffjord"], ["用乘二理解密度变化", "flow-example"]]},
      {"name": "扩散模型、DDPM、DDIM 与分数 SDE", "focus": "怎样从加噪数据学会反向更新？噪声估计和分数是什么关系？", "page": "diffusion-foundations", "sources": [], "topics": [["非平衡热力学启发的扩散模型", "early-diffusion"], ["去噪扩散概率模型 DDPM", "ddpm"], ["DDIM", "ddim"], ["噪声条件分数网络 NCSN", "ncsn"], ["基于分数的随机微分方程 Score-based SDE", "score-sde"], ["噪声预测与分数怎样相连", "noise-score"], ["生成随机网络 GSN", "gsn"], ["SMLD、VE SDE、VP SDE 与 sub-VP SDE", "sde-variants"]]},
    ],
  },
  {
    label: "条件生成",
    title: "怎样让文字控制画面",
    description: "从图块和文本的表示开始，跟着 Stable Diffusion 看一句提示词怎样影响去噪过程，再看修改局部画面时怎样保留原图。",
    lessons: [
      {"name": "ViT", "year": "2020", "focus": "图像怎样变成一串图块向量？分类读出与局部特征有什么区别？", "page": "vit", "sources": [["原论文", "https://arxiv.org/abs/2010.11929"]]},
      {"name": "CLIP", "year": "2021", "focus": "图像和文本怎样共享相似度？怎样用文本提示做零样本分类？", "page": "clip", "sources": [["原论文", "https://arxiv.org/abs/2103.00020"]]},
      {"name": "Stable Diffusion", "year": "2022", "focus": "先读 2021 年潜空间扩散论文，再看 2022 年模型怎样从文本生成图像。", "page": "stable-diffusion", "sources": [["原论文", "https://arxiv.org/abs/2112.10752"]]},
      {"name": "DALL·E、Imagen、Muse、SD3 与其他文生图模型", "focus": "从同一条文字出发，模型可以逐个补图像编号，也可以逐步更新带噪表示。", "page": "text-to-image-models", "sources": [], "topics": [["DALL·E", "dall-e"], ["DALL·E 2", "dall-e-2"], ["DALL·E 3", "dall-e-3"], ["GLIDE", "glide"], ["Imagen", "imagen"], ["Parti", "parti"], ["Muse", "muse"], ["Stable Diffusion 3", "stable-diffusion-3"], ["FLUX.1", "flux"], ["ERNIE-ViLG 与 ERNIE-ViLG 2.0", "ernie-vilg"], ["MorphFace", "morphface"]]},
      {"name": "图像编辑、修复与重建", "focus": "输入已经限定了部分画面，模型怎样补出缺失的信息？", "page": "image-reconstruction-and-editing", "sources": [], "topics": [["DeOldify", "deoldify"], ["PULSE", "pulse"], ["局部卷积图像修复", "partial-convolutions"], ["SDEdit", "sdedit"], ["Imagic", "imagic"], ["ControlNet", "controlnet"], ["Visual ChatGPT", "visual-chatgpt"], ["稀疏角度 CT 重建示例", "ct"]]},
      {"name": "图文模型与文字生成三维模型", "focus": "读图写文字与从文字制作三维物体，各自需要什么表示？", "page": "multimodal-image-and-3d", "sources": [], "topics": [["Flamingo", "flamingo"], ["VisualGPT", "visualgpt"], ["GPT-4", "gpt-4"], ["DreamFusion", "dreamfusion"], ["Magic3D", "magic3d"]]},
      {"name": "音频、视频与人体动作生成", "focus": "比较波形、语音文字、视频帧和动作轨迹各自怎样输出。", "page": "audio-video-generation", "sources": [], "topics": [["WaveNet", "wavenet"], ["Music Transformer", "music-transformer"], ["MuseNet", "musenet"], ["Jukebox", "jukebox"], ["AudioLM", "audiolm"], ["MusicLM", "musiclm"], ["Whisper", "whisper"], ["Soundify", "soundify"], ["Phenaki", "phenaki"], ["Pika", "pika"], ["Dreamix", "dreamix"], ["Human Motion Diffusion Model", "mdm"], ["Speech From Brain 脑活动解码", "speech-from-brain"], ["AnyTalker 与会话人像", "anytalker"], ["联合音视频演示", "audio-video-example"]]},
    ],
  },
  {
    label: "概率模型",
    title: "观测背后有哪些隐藏因素",
    description: "从样本推断类别或状态，再看模型怎样按这些隐藏因素生成观测。最后用能量模型研究难以直接抽样的分布。",
    lessons: [
      {"name": "贝叶斯概念学习与离散概率模型", "focus": "看过几次正例或少量计数之后，怎样更新判断并预测下一次？", "page": "bayesian-models", "sources": [], "topics": [["贝叶斯概念学习", "concept-learning"], ["Beta-Binomial 模型", "beta-binomial"], ["Dirichlet-Multinomial 模型", "dirichlet-multinomial"], ["用骰子理解后验预测", "posterior"]]},
      {"name": "朴素贝叶斯与高斯判别分析", "focus": "给定一条新观测，比较哪个类别更可能产生它。", "page": "generative-classifiers", "sources": [], "topics": [["朴素贝叶斯", "naive-bayes"], ["类别型朴素贝叶斯", "categorical-naive-bayes"], ["多项式朴素贝叶斯", "multinomial-naive-bayes"], ["高斯朴素贝叶斯", "gaussian-naive-bayes"], ["贝叶斯朴素贝叶斯", "bayesian-naive-bayes"], ["高斯判别分析、QDA 与线性判别分析", "gda"], ["支持向量机 SVM", "svm"], ["逻辑回归、Softmax 回归与卷积分类器", "logistic"]]},
      {"name": "高斯混合模型与 EM", "focus": "一组数据可能来自几种看不见的来源，怎样同时估计各来源和样本归属？", "page": "gaussian-mixture", "sources": [], "topics": [["单高斯模型", "single-gaussian"], ["高斯混合模型 GMM", "gmm"], ["期望最大化算法 EM", "em"], ["K-means 与高斯混合模型", "k-means"], ["拟合时看什么", "fit"], ["演算一次 EM 更新", "mixture-example"]]},
      {"name": "pLSA 与 LDA 主题模型", "focus": "只数文章中的词，怎样找出文档和主题的关系？", "page": "topic-models", "sources": [], "topics": [["文档用什么表示", "document-model"], ["概率潜在语义分析 pLSA", "plsa"], ["潜在狄利克雷分配 LDA", "latent-dirichlet"], ["变分推断", "variational-inference"], ["用文章举例", "topic-example"]]},
      {"name": "隐马尔可夫模型 HMM", "focus": "只看到一串骰子点数，怎样推断什么时候换了骰子？", "page": "hidden-markov", "sources": [], "topics": [["隐马尔可夫模型", "hmm"], ["前向与后向计算", "forward-backward"], ["Baum-Welch 训练", "baum-welch"], ["Viterbi 解码", "viterbi"], ["算一次观测后的状态概率", "hmm-example"]]},
      {"name": "能量模型与 MCMC", "focus": "知道哪些样本能量低，怎样从模型画出的概率分布里抽样？", "page": "energy-based-models", "sources": [], "topics": [["马尔可夫链蒙特卡罗 MCMC", "mcmc"], ["Metropolis-Hastings 与 Gibbs 采样", "mh"], ["能量模型 EBM", "ebm"], ["极大似然与正负样本", "likelihood"], ["朗之万采样", "langevin"]]},
      {"name": "玻尔兹曼机、RBM、DBN 与 DBM", "focus": "连接方式怎样决定隐藏单元能否成批抽样？", "page": "boltzmann-machines", "sources": [], "topics": [["玻尔兹曼机", "bm"], ["受限玻尔兹曼机 RBM", "rbm"], ["对比散度 CD", "contrastive-divergence"], ["深度信念网络 DBN", "dbn"], ["深度玻尔兹曼机 DBM", "dbm"]]},
    ],
  },
  {
    label: "视觉表征",
    title: "怎样判断两张图表达了相似的内容",
    description: "比较不同训练目标学到的图像特征。用这些特征比较生成图和参考图时，哪些细节可能被忽略？",
    lessons: [
      {"name": "MoCo", "year": "2019", "focus": "它怎样让同一张图的两种版本在一组候选里配对？", "page": "moco", "sources": [["原论文", "https://arxiv.org/abs/1911.05722"]]},
      {"name": "SimCLR", "year": "2020", "focus": "它怎样只靠当前这批图片，就能做同一种配对练习？", "page": "simclr", "sources": [["原论文", "https://arxiv.org/abs/2002.05709"]]},
      {"name": "BYOL", "year": "2020", "focus": "只看同一张图的两个版本，模型可以怎样学会读图？", "page": "byol", "sources": [["原论文", "https://arxiv.org/abs/2006.07733"]]},
      {"name": "Perceiver / Perceiver IO", "year": "2021", "focus": "少量内部向量怎样读取长输入？输出查询怎样决定读出什么？", "page": "perceiver", "sources": [["原论文", "https://arxiv.org/abs/2103.03206"], ["Perceiver IO 论文", "https://arxiv.org/abs/2107.14795"]]},
      {"name": "SigLIP", "year": "2023", "focus": "图文配对为什么可以独立打分？它和 CLIP 的批内归一化有什么区别？", "page": "siglip", "sources": [["原论文", "https://arxiv.org/abs/2303.15343"]]},
      {"name": "DINO", "year": "2021", "focus": "学生怎样从不同大小的裁剪预测教师的整图分布？", "page": "dino", "sources": [["原论文", "https://arxiv.org/abs/2104.14294"]]},
      {"name": "DINOv2", "year": "2023", "focus": "整图自蒸馏、图块自蒸馏和数据筛选分别起什么作用？", "page": "dinov2", "sources": [["原论文", "https://arxiv.org/abs/2304.07193"]]},
      {"name": "DINOv3", "year": "2025", "focus": "长时间训练时，怎样约束不同图块之间的相似关系？", "page": "dinov3", "sources": [["原论文", "https://arxiv.org/abs/2508.10104"]]},
    ],
  },
  {
    label: "掩码预测",
    title: "遮住一部分图像后，模型预测什么",
    description: "比较重建像素和预测特征的差别，再看同样的问题怎样延伸到视频。",
    lessons: [
      {"name": "BEiT", "year": "2021", "focus": "遮挡图块以后，怎样用预训练的视觉编码器给出离散目标？", "page": "beit", "sources": [["原论文", "https://arxiv.org/abs/2106.08254"]]},
      {"name": "MAE", "year": "2021", "focus": "为什么编码器只读到可见图块？怎样计算被遮挡像素的重建误差？", "page": "mae", "sources": [["原论文", "https://arxiv.org/abs/2111.06377"]]},
      {"name": "iBOT", "year": "2021", "focus": "被遮挡图块的目标分布怎样由同一训练过程中的教师生成？", "page": "ibot", "sources": [["原论文", "https://arxiv.org/abs/2111.07832"]]},
      {"name": "SimMIM", "year": "2021", "focus": "只用简单预测头重建被遮挡像素，能学到怎样的视觉特征？", "page": "simmim", "sources": [["原论文", "https://arxiv.org/abs/2111.09886"]]},
      {"name": "VideoMAE", "year": "2022", "focus": "为什么视频掩码沿时间延伸？重建时预测的仍是什么？", "page": "videomae", "sources": [["原论文", "https://arxiv.org/abs/2203.12602"]]},
    ],
  },
  {
    label: "空间与运动",
    title: "怎样检查生成视频中的物体是否连贯",
    description: "用分割结果确定物体范围，跟踪同一点在不同帧的位置。结合深度和运动信息，检查遮挡前后的变化是否合理。",
    lessons: [
      {"name": "Slot Attention", "year": "2020", "focus": "多个槽位怎样竞争并汇集局部特征？槽位对应对象的证据是什么？", "page": "slot-attention", "sources": [["原论文", "https://arxiv.org/abs/2006.15055"]]},
      {"name": "SAM", "year": "2023", "focus": "用点或框指定目标以后，模型怎样输出像素级掩码？", "page": "sam", "sources": [["原论文", "https://arxiv.org/abs/2304.02643"]]},
      {"name": "SAM 2", "year": "2024", "focus": "历史帧和掩码怎样帮助在视频里持续分割同一个对象？", "page": "sam2", "sources": [["原论文", "https://arxiv.org/abs/2408.00714"]]},
      {"name": "Depth Anything", "year": "2024", "focus": "怎样用伪标签训练单目深度？相对深度能告诉你什么？", "page": "depth-anything", "sources": [["原论文", "https://arxiv.org/abs/2401.10891"]]},
      {"name": "RAFT", "year": "2020", "focus": "给定两帧图像，怎样反复修正每个像素的位移？", "page": "raft", "sources": [["原论文", "https://arxiv.org/abs/2003.12039"]]},
      {"name": "TAPIR", "year": "2023", "focus": "给定一个查询点，怎样先逐帧匹配，再用时间信息修正轨迹？", "page": "tapir", "sources": [["原论文", "https://arxiv.org/abs/2306.08637"]]},
      {"name": "CoTracker", "year": "2023", "focus": "联合跟踪多个点怎样帮助处理遮挡？", "page": "cotracker", "sources": [["原论文", "https://arxiv.org/abs/2307.07635"]]},
    ],
  },
  {
    label: "世界模型",
    title: "怎样预测动作会带来什么变化",
    description: "比较不同模型预测的未来状态，再看规划器怎样用这些预测选择动作。最后讨论怎样检验生成的轨迹。",
    lessons: [
      {"name": "MuZero", "year": "2019", "focus": "搜索需要从内部状态预测哪些量？学习这些量怎样帮助选动作？", "page": "muzero", "sources": [["原论文", "https://arxiv.org/abs/1911.08265"]]},
      {"name": "DreamerV3", "year": "2023", "focus": "世界模型怎样在内部状态中模拟轨迹，再用模拟轨迹训练策略？", "page": "dreamerv3", "sources": [["原论文", "https://arxiv.org/abs/2301.04104"]]},
      {"name": "DINO-WM", "year": "2024", "focus": "固定 DINOv2 后，预测器怎样用候选动作预测下一帧的图块特征？", "page": "dino-wm", "sources": [["原论文", "https://arxiv.org/abs/2411.04983"]]},
      {"name": "轨迹生成、通用智能体与科学应用", "focus": "生成一段机器人动作或一个科学候选以后，怎样判断是否有用？", "page": "generation-for-control-and-science", "sources": [], "topics": [["World Models", "world-models"], ["InfoGAIL", "infogail"], ["Diffuser", "diffuser"], ["Gato", "gato"], ["PaLM-E", "palm-e"], ["AlphaTensor", "alphatensor"], ["分子生成示例", "molecules"], ["ProteinGAN", "proteingan"]]},
    ],
  },
  {
    label: "JEPA",
    title: "从特征预测到动作规划",
    description: "前 36 课取材于 Yann LeCun 署名的研究和讲义。最后 5 课介绍其他团队的方法。想从推块任务开始，可以直接读第 69 课 LeWorldModel。",
    lessons: [
      {"name": "JEPA 入门", "year": "2023", "focus": "遮住狗的身体，模型要猜颜色，还是猜特征？", "page": "jepa", "sources": [["参考论文", "https://arxiv.org/abs/2301.08243"]], "unit": "从架构到特征学习", "lecun": true},
      {"name": "LeCun 的自主智能架构", "year": "2023", "focus": "机器人想把杯子送到桌子另一端，怎样在行动前比较两条路线？", "page": "jepa-path", "sources": [["原论文", "https://arxiv.org/abs/2306.02572"]], "lecun": true, "topics": [["2022 年自主智能原文", "reading-1"], ["层次化 JEPA 结构图", "reading-2"]]},
      {"name": "I-JEPA", "year": "2023", "focus": "模型怎样根据可见图块，预测同一张图里的缺失区域特征？", "page": "i-jepa", "sources": [["原论文", "https://arxiv.org/abs/2301.08243"]], "lecun": true, "topics": [["IWM 与图像变换", "reading-1"]]},
      {"name": "JEPA 训练与 EMA", "year": "2023", "focus": "学生和教师都在变化，谁负责给出训练答案？", "page": "jepa-ema", "sources": [["参考论文", "https://arxiv.org/abs/2301.08243"]], "lecun": true},
      {"name": "JEPA 与慢特征", "year": "2022", "focus": "为什么模型会记住不动的背景，却忽略正在移动的光点？", "page": "slow-jepa", "sources": [["原论文", "https://arxiv.org/abs/2211.10831"]], "lecun": true},
      {"name": "LeJEPA 与 SIGReg", "year": "2025", "focus": "怎样让同一张图的裁剪彼此接近，同时保留不同图之间的差异？", "page": "lejepa", "sources": [["原论文", "https://arxiv.org/abs/2511.08544"]], "lecun": true},
      {"name": "LeJEPA 何时能恢复真实状态", "year": "2026", "focus": "模型训练得很好，能否从它输出的数字还原物体位置？", "page": "jepa-theory", "sources": [["原论文", "https://arxiv.org/abs/2605.26379"]], "lecun": true, "topics": [["Gaussian Embeddings 与样本密度", "reading-1"]]},
      {"name": "MC-JEPA", "year": "2023", "focus": "怎样让一个编码器既能分辨物体，又能估计它移动了多远？", "page": "mc-jepa", "sources": [["原论文", "https://arxiv.org/abs/2307.12698"]], "unit": "视频与物理常识", "lecun": true},
      {"name": "V-JEPA", "year": "2024", "focus": "遮挡视频区域后，模型怎样预测时空特征？哪些实验检验了表征质量？", "page": "v-jepa", "sources": [["原论文", "https://arxiv.org/abs/2404.08471"]], "lecun": true, "topics": [["VJ-VCR", "reading-1"]]},
      {"name": "V-JEPA 2", "year": "2025", "focus": "大规模视频预训练预测什么？怎样单独测量视频表征的质量？", "page": "v-jepa-2", "sources": [["原论文", "https://arxiv.org/abs/2506.09985"]], "lecun": true},
      {"name": "V-JEPA 2-AC", "year": "2025", "focus": "后训练怎样加入机器人动作？预测器和规划器分别输出什么？", "page": "v-jepa-2-ac", "sources": [["原论文", "https://arxiv.org/abs/2506.09985"]], "lecun": true},
      {"name": "V-JEPA 2.1", "year": "2026", "focus": "怎样让视频特征既描述整段动作，又保留每个位置的细节？", "page": "v-jepa-2-1", "sources": [["原论文", "https://arxiv.org/abs/2603.14482"]], "lecun": true},
      {"name": "LeVJEPA", "year": "2026", "focus": "只保留少量视频块，如何学习整段动作的共同信息？", "page": "levjepa", "sources": [["原论文", "https://arxiv.org/abs/2608.27395"]], "lecun": true},
      {"name": "V-JEPA 与直觉物理", "year": "2025", "focus": "物体经过挡板后突然消失，模型会给这段视频多大的预测差距？", "page": "jepa-physics", "sources": [["原论文", "https://arxiv.org/abs/2502.11831"]], "lecun": true, "topics": [["时空物理系统的参数估计", "reading-1"]]},
      {"name": "LeWorldModel（LeWM）", "year": "2026", "focus": "机器人推一个 T 形块，怎样从画面和动作学到后果，再选下一步？", "page": "lewm", "sources": [["原论文", "https://arxiv.org/abs/2603.19312"]], "unit": "从动作学习世界模型", "lecun": true, "topics": [["LeWorldModel 与 LeWM 训练目标", "training"], ["PushT 规划与 DINO-WM 对照", "uses"]]},
      {"name": "JEPA-WM", "year": "2025", "focus": "比较这项研究的具体实现与 DINO-WM，找出哪些设计会改变规划结果。", "page": "jepa-wm", "sources": [["原论文", "https://arxiv.org/abs/2512.24497"]], "lecun": true, "topics": [["DINO-WM", "reading-1"]]},
      {"name": "LpWM 与稀疏表示", "year": "2026", "focus": "推杆开始接触方块时，哪些特征从零变成了非零？", "page": "lpwm", "sources": [["原论文", "https://arxiv.org/abs/2608.22764"]], "lecun": true, "topics": [["LpWorldModel", "method"], ["Rectified LpJEPA 与 RDMReg", "reading-1"]]},
      {"name": "Causal-JEPA 与对象遮挡", "year": "2026", "focus": "把一颗球的运动记录遮住，能否从另一颗球的变化推断它经历了什么？", "page": "causal-jepa", "sources": [["原论文", "https://arxiv.org/abs/2602.11389"]], "lecun": true, "topics": [["C-JEPA", "method"]]},
      {"name": "AdaJEPA", "year": "2026", "focus": "换一张摩擦更大的桌子，机器人怎么利用刚才那次推动改进预测？", "page": "adajepa", "sources": [["原论文", "https://arxiv.org/abs/2606.32026"]], "lecun": true, "topics": [["EgoExoWM", "reading-1"]]},
      {"name": "反事实世界模型", "year": "2026", "focus": "同一阵水流里，如果小船当时改了航向，会漂到哪里？", "page": "jepa-counterfactual", "sources": [["原论文", "https://arxiv.org/abs/2611.24778"]], "lecun": true},
      {"name": "价值引导的 JEPA 规划", "year": "2026", "focus": "隔墙只有两步远，为什么要走十步才能到达？", "page": "value-jepa", "sources": [["原论文", "https://arxiv.org/abs/2601.00844"]], "unit": "长期预测与规划", "lecun": true, "topics": [["无奖励离线导航", "reading-1"]]},
      {"name": "时间轨迹拉直", "year": "2026", "focus": "小车匀速直行时，为什么学到的状态轨迹会来回拐弯？", "page": "latent-planning", "sources": [["原论文", "https://arxiv.org/abs/2603.12231"]], "lecun": true, "topics": [["GRASP 与并行规划", "reading-1"]]},
      {"name": "Slow SVReg 与状态地图", "year": "2026", "focus": "机器人在接近目标，箱子却没有动。特征距离能发现这个差别吗？", "page": "jepa-maps", "sources": [["原论文", "https://arxiv.org/abs/2611.35007"]], "lecun": true},
      {"name": "JEPA 与逆动力学", "year": "2026", "focus": "预测下一帧很准，为什么控制器仍可能稳不住一根倒立的杆？", "page": "jepa-inverse", "sources": [["原论文", "https://arxiv.org/abs/2610.07540"]], "lecun": true, "topics": [["DOLA", "reading-1"], ["从真实视频学习潜在动作", "reading-2"]]},
      {"name": "LeHami 与长期预测", "year": "2026", "focus": "为什么预测里的摆可能越来越慢，即使模拟器没有摩擦？", "page": "lehami", "sources": [["原论文", "https://arxiv.org/abs/2610.15267"]], "lecun": true},
      {"name": "HWM 与分层动作规划", "year": "2026", "focus": "机械臂先靠近把手再拉开抽屉，怎样把长动作分成两层？", "page": "hwm", "sources": [["原论文", "https://arxiv.org/abs/2604.03208"]], "lecun": true, "topics": [["ID-WM 与可达性", "reading-1"]]},
      {"name": "H-JEPA 与分层规划", "year": "2026", "focus": "机器人要把箱子推过门口，怎样同时考虑远处目标和眼前动作？", "page": "h-jepa", "sources": [["原论文", "https://arxiv.org/abs/2610.06805"]], "lecun": true},
      {"name": "AD-E2E-JEPA", "year": "2026", "focus": "如何在离线视频中检查驾驶模型能否区分不同候选轨迹？", "page": "ad-e2e-jepa", "sources": [["原论文", "https://arxiv.org/abs/2609.34085"]], "lecun": true, "topics": [["SkyJEPA", "reading-1"]]},
      {"name": "EB-JEPA 实验课", "year": "2026", "focus": "怎样设计一个小实验，判断加入动作是否帮助预测？", "page": "eb-jepa", "sources": [["原论文", "https://arxiv.org/abs/2602.03604"]], "lecun": true, "topics": [["stable-worldmodel", "reading-1"], ["stable-worldmodel 早期版本", "reading-2"]]},
      {"name": "LLM-JEPA", "year": "2025", "focus": "模型读完查询需求，怎样在写出 SQL 之前学习整段代码的含义？", "page": "llm-jepa", "sources": [["原论文", "https://arxiv.org/abs/2509.14252"]], "unit": "跨模态与其他数据", "lecun": true, "topics": [["Semantic Tube Prediction", "reading-1"]]},
      {"name": "VL-JEPA", "year": "2025", "focus": "同一段开门视频有多种说法，模型怎样预测回答的含义？", "page": "vl-jepa", "sources": [["原论文", "https://arxiv.org/abs/2512.10942"]], "lecun": true},
      {"name": "Platonic JEPA 与跨模态对齐", "year": "2026", "focus": "图像模型和文本模型分开训练，什么时候还能找到对应关系？", "page": "platonic-jepa", "sources": [["原论文", "https://arxiv.org/abs/2610.39302"]], "lecun": true, "topics": [["Platonic Reasoning", "reading-1"]]},
      {"name": "S-JEPA 与语音软标签", "year": "2026", "focus": "发音从一个音过渡到另一个音时，怎样保留两种可能？", "page": "s-jepa", "sources": [["原论文", "https://arxiv.org/abs/2606.19398"]], "lecun": true, "topics": [["GMM-Anchored JEPA", "reading-1"], ["JEPA 语音编码与 DAAM", "reading-2"]]},
      {"name": "Music-JEPA", "year": "2026", "focus": "知道钢琴刚才的声音和接下来按的键，能预测下一段声音吗？", "page": "music-jepa", "sources": [["原论文", "https://arxiv.org/abs/2607.22000"]], "lecun": true},
      {"name": "HP-JEPA 与多尺度图结构", "year": "2026", "focus": "一张关系图既有小组又有大社区，模型怎样同时学习两种联系？", "page": "hp-jepa", "sources": [["原论文", "https://arxiv.org/abs/2608.00491"]], "lecun": true},
      {"name": "Crys-JEPA 与晶体筛选", "year": "2026", "focus": "两种晶体结构长得像，形成能就一定接近吗？", "page": "crys-jepa", "sources": [["原论文", "https://arxiv.org/abs/2605.14759"]], "lecun": true},
      {"name": "La-JEPA 与机器人策略", "year": "2026", "focus": "训练时预测未来，执行时怎样直接给出一段动作？", "page": "la-jepa", "sources": [["原论文", "https://arxiv.org/abs/2611.08156"]], "unit": "其他团队的研究", "lecun": false},
      {"name": "A-JEPA", "year": "2023", "focus": "遮住一段鸟鸣的频谱后，怎样预测缺失的声音特征？", "page": "a-jepa", "sources": [["原论文", "https://arxiv.org/abs/2311.15830"]], "lecun": false},
      {"name": "Point-JEPA", "year": "2024", "focus": "三维点没有固定排列，怎样划出机翼上的一块区域让模型预测？", "page": "point-jepa", "sources": [["原论文", "https://arxiv.org/abs/2404.16432"]], "lecun": false},
      {"name": "GOT-JEPA", "year": "2026", "focus": "一辆车被树遮住时，跟踪器该怎样更新？", "page": "got-jepa", "sources": [["原论文", "https://arxiv.org/abs/2602.14771"]], "lecun": false},
      {"name": "TS-JEPA", "year": "2024", "focus": "远程设备传来一帧旧画面，怎样估计它现在的状态？", "page": "ts-jepa", "sources": [["原论文", "https://arxiv.org/abs/2406.04853"]], "lecun": false},
    ],
  },
  {
    label: "DINO",
    title: "从视觉特征到世界模型",
    description: "前 24 课介绍自监督 DINO 和使用它的研究。最后 7 课从 DETR 讲起，介绍同名的检测系列。专题沿用站内 6 节已有课程的进度。",
    lessons: [
      {"name": "DINO 主干与图块尺寸", "year": "2021", "focus": "把同一张照片切成 8 像素和 16 像素的小块，小物体会占几个位置？", "page": "dino-backbones", "sources": [["原论文", "https://arxiv.org/abs/2104.14294"], ["官方模型列表", "https://github.com/facebookresearch/dino"]]},
      {"name": "DINOv2 的数据筛选与训练目标", "year": "2023", "focus": "一百万张相似照片和一百万张不同照片，训练得到的表示会有什么区别？", "page": "dinov2-data", "sources": [["原论文", "https://arxiv.org/abs/2304.07193"]]},
      {"name": "DINOv2 with Registers", "year": "2023", "focus": "天空里没有物体，为什么某个图块的特征长度却特别大？", "page": "dinov2-registers", "sources": [["原论文", "https://arxiv.org/abs/2309.16588"], ["官方模型列表", "https://github.com/facebookresearch/dinov2"]]},
      {"name": "dino.txt 与图文对齐", "year": "2024", "focus": "输入一张海滩照和帆船两个字，怎样同时判断图里有没有船、船在哪里？", "page": "dinotxt", "sources": [["原论文", "https://arxiv.org/abs/2412.16334"], ["官方模型列表", "https://github.com/facebookresearch/dinov2"]]},
      {"name": "DINOv3 多模型蒸馏", "year": "2025", "focus": "训练出一个很大的教师后，怎样让几种小模型一起学习？", "page": "dinov3-distill", "sources": [["原论文", "https://arxiv.org/abs/2508.10104"]]},
      {"name": "DINOv3 的 ViT 与 ConvNeXt", "year": "2025", "focus": "在笔记本上做图像检索，怎样从官方模型中选一个？", "page": "dinov3-sizes", "sources": [["原论文", "https://arxiv.org/abs/2508.10104"], ["官方模型列表", "https://github.com/facebookresearch/dinov3"]]},
      {"name": "DINOv3 密集特征与点匹配", "year": "2025", "focus": "点一下水果摊上的一个橙子，模型会找到同一个橙子，还是所有相似的橙子？", "page": "dinov3-dense", "sources": [["原论文", "https://arxiv.org/abs/2508.10104"]]},
      {"name": "DINO-Tracker", "year": "2024", "focus": "点选车轮上的一个位置，车经过树后，怎样在后续画面找回这个点？", "page": "dino-tracker", "sources": [["原论文", "https://arxiv.org/abs/2403.14548"]]},
      {"name": "DINO-Foresight", "year": "2024", "focus": "还没看到下一帧，怎样预测路上的车会占据哪些区域？", "page": "dino-foresight", "sources": [["原论文", "https://arxiv.org/abs/2412.11673"]]},
      {"name": "DINO-world 与通用视频预测", "year": "2025", "focus": "两段视频帧率不同，预测下一帧之前怎样告诉模型实际过去了多久？", "page": "dino-world", "sources": [["原论文", "https://arxiv.org/abs/2507.19468"]]},
      {"name": "REPA 与 DINOv2 特征对齐", "year": "2024", "focus": "生成模型看到带噪图片时，怎样借助清晰原图的视觉特征学习物体结构？", "page": "repa", "sources": [["原论文", "https://arxiv.org/abs/2410.06940"]]},
      {"name": "RAE 与 DINOv2 表征自编码器", "year": "2025", "focus": "DINOv2 的特征能否直接成为生成模型要生成的对象？", "page": "rae", "sources": [["原论文", "https://arxiv.org/abs/2510.11690"]]},
      {"name": "Depth Anything V2", "year": "2024", "focus": "合成图片的深度标签很精确，为什么还要给真实照片生成标签？", "page": "depth-anything-v2", "sources": [["原论文", "https://arxiv.org/abs/2406.09414"]]},
      {"name": "DINOv3 SAT 卫星影像模型", "year": "2025", "focus": "从上空拍摄的道路和树冠，需要怎样的视觉特征？", "page": "dinov3-sat", "sources": [["原论文", "https://arxiv.org/abs/2508.10104"], ["官方模型列表", "https://github.com/facebookresearch/dinov3"]]},
      {"name": "CHMv2 树冠高度估计", "year": "2026", "focus": "从正上方拍下的树冠，怎样估计它离地面有多高？", "page": "chmv2", "sources": [["原论文", "https://arxiv.org/abs/2603.06382"]]},
      {"name": "FINO 与元数据引导", "year": "2026", "focus": "照片附带的拍摄记录，哪些信息值得模型保留？", "page": "fino", "sources": [["原论文", "https://arxiv.org/abs/2606.05107"]]},
      {"name": "Cell-DINO 与 Channel-Adaptive DINO", "year": "2025", "focus": "同样大小的科学图像，为什么不能总按红绿蓝三个通道读取？", "page": "cell-dino", "sources": [["Cell-DINO 官方资料", "https://github.com/facebookresearch/dinov2/blob/main/docs/README_CELL_DINO.md"], ["通道自适应官方资料", "https://github.com/facebookresearch/dinov2/blob/main/docs/README_CHANNEL_ADAPTIVE_DINO.md"]]},
      {"name": "RayDINO 与 XRay-DINO", "year": "2024", "focus": "同一个视觉编码器能为多少种图像分析任务提供特征？", "page": "raydino", "sources": [["原论文", "https://arxiv.org/abs/2405.01469"], ["官方模型列表", "https://github.com/facebookresearch/dinov2"]]},
      {"name": "DETR 与集合预测", "year": "2020", "focus": "同一张图里有两只猫，模型怎样学会给每只猫一个框？", "page": "detr", "sources": [["原论文", "https://arxiv.org/abs/2005.12872"]]},
      {"name": "DINO 检测器与去噪训练", "year": "2022", "focus": "给一个稍微偏离杯子的框，网络怎样练习把它移回正确位置？", "page": "dino-detector", "sources": [["原论文", "https://arxiv.org/abs/2203.03605"]]},
      {"name": "Mask DINO", "year": "2022", "focus": "框住自行车后，怎样把车轮内部的背景排除出去？", "page": "mask-dino", "sources": [["原论文", "https://arxiv.org/abs/2206.02777"]]},
      {"name": "Grounding DINO", "year": "2023", "focus": "输入红色杯子，怎样从三只杯子里找到指定的一只？", "page": "grounding-dino", "sources": [["原论文", "https://arxiv.org/abs/2303.05499"]]},
      {"name": "Grounding DINO 1.5 Pro 与 Edge", "year": "2024", "focus": "同一张图片要按文字找物品，怎样减少图文交互的计算量？", "page": "grounding-dino-15", "sources": [["原论文", "https://arxiv.org/abs/2405.10300"]]},
      {"name": "Grounded SAM", "year": "2024", "focus": "只输入一句话，怎么把指定物体的轮廓抠出来？", "page": "grounded-sam", "sources": [["原论文", "https://arxiv.org/abs/2401.14159"]]},
      {"name": "DINO-X 与多种对象提示", "year": "2024", "focus": "一个零件叫不出名字，能不能圈一个样品，让模型寻找同类零件？", "page": "dino-x", "sources": [["原论文", "https://arxiv.org/abs/2411.14347"]]},
    ],
  },
];

const lessons = curriculum.flatMap(section => section.lessons);
lessons.forEach((lesson, i) => { lesson.day = i + 1; });
const available = lessons.filter(lesson => lesson.page);

// 专题沿用其他章节中的课程，保持原课号和本地进度不变。
const dinoUnits = [
  ['从自蒸馏到 DINOv2', 'dino dino-backbones ibot dinov2 dinov2-data dinov2-registers dinotxt'],
  ['DINOv3 与模型选择', 'dinov3 dinov3-distill dinov3-sizes dinov3-dense'],
  ['点跟踪与预测', 'dino-tracker dino-foresight dino-wm dino-world'],
  ['图像生成与深度', 'repa rae depth-anything depth-anything-v2'],
  ['专用模型与领域适配', 'dinov3-sat chmv2 fino cell-dino raydino'],
  ['同名的检测系列', 'detr dino-detector mask-dino grounding-dino grounding-dino-15 grounded-sam dino-x'],
];
const dinoTrack = dinoUnits.flatMap(([unit, pages]) =>
  pages.split(' ').map((page, i) => {
    const lesson = lessons.find(item => item.page === page);
    lesson.dino = true;
    return { ...lesson, unit: i === 0 ? unit : undefined };
  })
);

function dinoHref(lesson) {
  return lesson.page + '.html?track=dino';
}

function searchable(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[\s·\p{Pd}]+/gu, '');
}

function matchesLesson({ name, lecun, dino }, query) {
  if (query === 'dino') return dino === true;
  if (query === 'jepa') return lecun !== undefined;
  if (query === 'lecun' || query === 'yannlecun') return lecun === true;
  return searchable(name).includes(query) ||
    (dino && searchable(name).replace(/[.]/g, '').includes(query.replace(/[.]/g, '')) && query !== '.');
}
