'use strict';

const curriculum = [
  {
    label: "视觉基础",
    title: "图像怎样变成特征",
    description: "先看卷积怎样提取边缘和纹理，再看残差连接怎样让深层网络更容易训练。后面读生成器和去噪网络时，可以用同样的方法追踪图像尺寸。",
    lessons: [
      {"name": "VGG", "year": "2014", "focus": "一小块像素只能看出边缘，怎样从中认出整只狗？VGG 怎样用多层小卷积逐步扩大每个特征能看到的范围？", "page": "vgg", "sources": [["原论文", "https://arxiv.org/abs/1409.1556"]]},
      {"name": "ResNet", "year": "2015", "focus": "给图像分类网络多加几层，为什么连训练图片都可能更难认对？保留原来的输入，只让新层学习要改动的部分，会怎样？", "page": "resnet", "sources": [["原论文", "https://arxiv.org/abs/1512.03385"]]},
    ],
  },
  {
    label: "潜变量",
    title: "怎样从随机数生成一张图",
    description: "先用概率分布描述随机数，再比较三种自编码器。试着解释为什么能还原一张图的模型，未必能从随机数画出新图。",
    lessons: [
      {"name": "常见概率分布", "focus": "抛硬币得到正反面，测身高得到连续的数值。怎样为两类观测选择合适的分布，算出某个结果或范围出现的概率？", "page": "probability-distributions", "sources": [], "topics": [["伯努利分布与二项分布", "bernoulli"], ["类别分布与多项分布", "categorical"], ["均匀分布、单高斯与多元高斯", "gaussian"], ["泊松分布、Student t 分布与拉普拉斯分布", "count-and-tails"], ["Gamma、Beta 与 Dirichlet 分布", "priors"], ["经验分布", "empirical"]]},
      {"name": "AE 自编码器", "year": "2006 年代表论文", "focus": "把一张手写数字图压缩成几个数，再让解码器把图画回来。怎样训练这两个网络，才能尽量保留原来的笔画？", "page": "ae", "sources": [["原论文", "https://doi.org/10.1126/science.1127647"]]},
      {"name": "VAE 变分自编码器", "year": "2013", "focus": "自编码器能还原见过的图。怎样让编码器为每张图给出一个分布，让我们从中采样，也能从随机数生成新图？", "page": "vae", "sources": [["原论文", "https://arxiv.org/abs/1312.6114"]]},
      {"name": "VQ-VAE", "year": "2017", "focus": "如果每个图块只能从一张有限的特征表里挑一个编号，模型怎样学好这张表，让解码器凭编号还原图像？", "page": "vq-vae", "sources": [["原论文", "https://arxiv.org/abs/1711.00937"]]},
      {"name": "条件、半监督与降噪 VAE", "focus": "给定一个数字类别，怎样生成符合要求的新笔迹？如果给的是一张缺了几笔的图，模型又该怎样利用已知部分来补全它？", "page": "vae-variants", "sources": [], "topics": [["条件变分自编码器 CVAE", "cvae"], ["M2 半监督 VAE", "m2"], ["条件多模态自编码器 CMMA", "cmma"], ["降噪变分自编码器 DVAE", "dvae"], ["VAE-GAN", "vae-gan"], ["VQ-VAE-2", "vq-vae-2"], ["主成分分析 PCA 与核 PCA", "pca"]]},
    ],
  },
  {
    label: "自回归",
    title: "怎样一步步生成序列",
    description: "把一句话或一张图排成序列。每预测一个新元素，都要弄清模型能看到哪些位置，训练时怎样避免提前看到答案。",
    lessons: [
      {"name": "线性自回归、NADE 与 RNADE", "focus": "一组数据只看到了前几个值。神经网络怎样估计下一个值的概率分布，再逐个采样生成完整的数据？", "page": "neural-autoregression", "sources": [], "topics": [["线性自回归模型", "linear-ar"], ["神经自回归分布估计 NADE", "nade"], ["实值神经自回归密度估计 RNADE", "rnade"], ["NADE-k 与顺序无关的深度 NADE", "nade-k"], ["全可见信念网络 Fully Visible Belief Nets", "fvsbn"], ["掩码自动编码器 MADE", "made"]]},
      {"name": "RNN、LSTM 与 GRU", "focus": "逐字读一句话时，前面的词会改变后面词语的含义。循环网络怎样在每一步更新内部状态，保留接下来要用的信息？", "page": "recurrent-networks", "sources": [], "topics": [["循环神经网络 RNN", "rnn"], ["长短期记忆网络 LSTM", "lstm"], ["门控循环单元 GRU", "gru"], ["训练和生成时各读什么", "teacher-forcing"]]},
      {"name": "PixelRNN、PixelCNN 与 GraphRNN", "focus": "逐个生成像素或逐条添加图中的边时，怎样让模型在训练中只能使用已经生成的部分？", "page": "pixel-and-graph-autoregression", "sources": [], "topics": [["PixelRNN", "pixelrnn"], ["PixelCNN", "pixelcnn"], ["Gated PixelCNN", "gated-pixelcnn"], ["PixelCNN++", "pixelcnn-plus-plus"], ["GraphRNN", "graphrnn"]]},
      {"name": "Transformer、GPT 与 BERT", "focus": "翻译可以先读完整个原句，续写只能看到前文。Transformer 怎样控制每个词能看到哪些内容，也让模型学会填空？", "page": "transformer-language", "sources": [], "topics": [["Transformer 编码器与解码器", "transformer"], ["GPT、GPT-2 与 GPT-3", "gpt"], ["BERT", "bert"], ["编码器与解码器式条件生成", "seq2seq"], ["Codex 与早期 GitHub Copilot", "codex"]]},
      {"name": "语言、代码与科学文本模型", "focus": "同一句话可以用来练习填空，也可以用来练习续写。训练时允许模型看到哪些词，会怎样影响它擅长的任务？", "page": "language-model-families", "sources": [], "topics": [["T5", "t5"], ["GPT-Neo", "gpt-neo"], ["GPT-J", "gpt-j"], ["GPT-NeoX", "gpt-neox"], ["Megatron-Turing NLG", "megatron-turing"], ["Gopher", "gopher"], ["Chinchilla", "chinchilla"], ["PaLM", "palm"], ["LaMDA", "lamda"], ["OPT", "opt"], ["BLOOM", "bloom"], ["ChatGPT", "chatgpt"], ["LLaMA", "llama"], ["Toolformer", "toolformer"], ["PEER", "peer"], ["AlphaCode", "alphacode"], ["Galactica", "galactica"], ["Minerva", "minerva"]]},
    ],
  },
  {
    label: "生成方法",
    title: "怎样让生成结果接近真实数据",
    description: "GAN 让判别器比较真图和生成图。归一化流通过可逆变换计算概率密度。读到扩散模型时，试着画出从噪声到图像的每一步。",
    lessons: [
      {"name": "GAN、cGAN、f-GAN、DCGAN、WGAN 与 EBGAN", "focus": "让一个网络从随机数画图，另一个网络学习分辨真图和生成图。画图的网络怎样利用对方的判断改进下一张图？", "page": "generative-adversarial-networks", "sources": [], "topics": [["生成对抗网络 GAN", "gan"], ["条件生成对抗网络 cGAN", "cgan"], ["f-GAN", "f-gan"], ["深度卷积生成对抗网络 DCGAN", "dcgan"], ["Wasserstein GAN", "wgan"], ["能量型 GAN EBGAN", "ebgan"], ["怎样比较生成结果", "metrics"], ["Unrolled GAN", "unrolled-gan"], ["MAD-GAN", "mad-gan"], ["最小二乘 GAN LSGAN", "ls-gan"]]},
      {"name": "GAN 的图像转换、图像合成与音乐应用", "focus": "把草图变成照片和把声音频谱还原成波形，都可以让判别器评价生成结果。怎样让生成的内容同时符合给定的输入？", "page": "gan-vision-and-audio", "sources": [], "topics": [["pix2pix", "pix2pix"], ["CycleGAN", "cyclegan"], ["MuseGAN", "musegan"], ["ProGAN", "progan"], ["SAGAN", "sagan"], ["BigGAN", "biggan"], ["StyleGAN", "stylegan"], ["StyleGAN2", "stylegan2"], ["StyleGAN3", "stylegan3"], ["StyleGAN-XL", "stylegan-xl"], ["VQGAN", "vqgan"], ["ViT-VQGAN", "vit-vqgan"]]},
      {"name": "归一化流与 NICE、Real NVP、Glow、MAF、IAF", "focus": "把容易采样的随机数经过一系列可逆变换，可以生成复杂的样本。怎样把变换倒过来，算出一个样本的概率密度？", "page": "normalizing-flows", "sources": [], "topics": [["归一化流", "flow"], ["NICE", "nice"], ["Real NVP", "real-nvp"], ["Glow", "glow"], ["掩码自回归流 MAF", "maf"], ["逆自回归流 IAF", "iaf"], ["FFJORD", "ffjord"], ["用乘二理解密度变化", "flow-example"]]},
      {"name": "扩散模型、DDPM、DDIM 与分数 SDE", "focus": "一张照片逐步加噪后，最后几乎只剩随机噪声。模型怎样学会每一步该去掉什么，进而从噪声生成一张新图？", "page": "diffusion-foundations", "sources": [], "topics": [["非平衡热力学启发的扩散模型", "early-diffusion"], ["去噪扩散概率模型 DDPM", "ddpm"], ["DDIM", "ddim"], ["噪声条件分数网络 NCSN", "ncsn"], ["基于分数的随机微分方程 Score-based SDE", "score-sde"], ["噪声预测与分数怎样相连", "noise-score"], ["生成随机网络 GSN", "gsn"], ["SMLD、VE SDE、VP SDE 与 sub-VP SDE", "sde-variants"]]},
    ],
  },
  {
    label: "条件生成",
    title: "怎样让文字控制画面",
    description: "从图块和文本的表示开始，跟着 Stable Diffusion 看一句提示词怎样影响去噪过程，再看修改局部画面时怎样保留原图。",
    lessons: [
      {"name": "ViT", "year": "2020", "focus": "把照片切成一组小图块后，相距很远的狗耳朵和尾巴怎样交换信息，帮助模型判断整张照片里是什么动物？", "page": "vit", "sources": [["原论文", "https://arxiv.org/abs/2010.11929"]]},
      {"name": "CLIP", "year": "2021", "focus": "给一张照片和几句描述，模型怎样判断哪一句最贴切？如果把描述换成类别名称，它还能给照片分类吗？", "page": "clip", "sources": [["原论文", "https://arxiv.org/abs/2103.00020"]]},
      {"name": "Stable Diffusion", "year": "2022", "focus": "输入“窗台上有一只橘猫”，模型怎样在压缩后的图像空间里逐步去除噪声，再把结果解码成符合描述的照片？", "page": "stable-diffusion", "sources": [["原论文", "https://arxiv.org/abs/2112.10752"]]},
      {"name": "DALL·E、Imagen、Muse、SD3 与其他文生图模型", "focus": "同一句文字怎样变成一幅图？逐个预测图块编号和逐步去除图像噪声，这两种方法分别怎样利用文字提示？", "page": "text-to-image-models", "sources": [], "topics": [["DALL·E", "dall-e"], ["DALL·E 2", "dall-e-2"], ["DALL·E 3", "dall-e-3"], ["GLIDE", "glide"], ["Imagen", "imagen"], ["Parti", "parti"], ["Muse", "muse"], ["Stable Diffusion 3", "stable-diffusion-3"], ["FLUX.1", "flux"], ["ERNIE-ViLG 与 ERNIE-ViLG 2.0", "ernie-vilg"], ["MorphFace", "morphface"]]},
      {"name": "图像编辑、修复与重建", "focus": "修补旧照片时，一部分像素仍然清楚。怎样让模型补全缺失区域，同时保留原来完好的细节？", "page": "image-reconstruction-and-editing", "sources": [], "topics": [["DeOldify", "deoldify"], ["PULSE", "pulse"], ["局部卷积图像修复", "partial-convolutions"], ["SDEdit", "sdedit"], ["Imagic", "imagic"], ["ControlNet", "controlnet"], ["Visual ChatGPT", "visual-chatgpt"], ["稀疏角度 CT 重建示例", "ct"]]},
      {"name": "图文模型与文字生成三维模型", "focus": "看图写描述时，模型要把画面和词语对应起来。反过来，根据一句描述生成三维物体时，怎样让不同视角下的形状保持一致？", "page": "multimodal-image-and-3d", "sources": [], "topics": [["Flamingo", "flamingo"], ["VisualGPT", "visualgpt"], ["GPT-4", "gpt-4"], ["DreamFusion", "dreamfusion"], ["Magic3D", "magic3d"]]},
      {"name": "音频、视频与人体动作生成", "focus": "给一段文字生成语音，给几帧画面续出视频。模型每次要预测什么，才能让前后的声音或动作连起来？", "page": "audio-video-generation", "sources": [], "topics": [["WaveNet", "wavenet"], ["Music Transformer", "music-transformer"], ["MuseNet", "musenet"], ["Jukebox", "jukebox"], ["AudioLM", "audiolm"], ["MusicLM", "musiclm"], ["Whisper", "whisper"], ["Soundify", "soundify"], ["Phenaki", "phenaki"], ["Pika", "pika"], ["Dreamix", "dreamix"], ["Human Motion Diffusion Model", "mdm"], ["Speech From Brain 脑活动解码", "speech-from-brain"], ["AnyTalker 与会话人像", "anytalker"], ["联合音视频演示", "audio-video-example"]]},
    ],
  },
  {
    label: "概率模型",
    title: "观测背后有哪些隐藏因素",
    description: "从样本推断类别或状态，再看模型怎样按这些隐藏因素生成观测。最后用能量模型研究难以直接抽样的分布。",
    lessons: [
      {"name": "贝叶斯概念学习与离散概率模型", "focus": "一枚硬币抛了五次，有四次正面朝上。怎样结合原来的判断和这五次结果，估计下一次出现正面的概率？", "page": "bayesian-models", "sources": [], "topics": [["贝叶斯概念学习", "concept-learning"], ["Beta-Binomial 模型", "beta-binomial"], ["Dirichlet-Multinomial 模型", "dirichlet-multinomial"], ["用骰子理解后验预测", "posterior"]]},
      {"name": "朴素贝叶斯与高斯判别分析", "focus": "收到一封新邮件，怎样利用垃圾邮件和正常邮件各自的用词规律，判断哪一类更可能写出这封邮件？", "page": "generative-classifiers", "sources": [], "topics": [["朴素贝叶斯", "naive-bayes"], ["类别型朴素贝叶斯", "categorical-naive-bayes"], ["多项式朴素贝叶斯", "multinomial-naive-bayes"], ["高斯朴素贝叶斯", "gaussian-naive-bayes"], ["贝叶斯朴素贝叶斯", "bayesian-naive-bayes"], ["高斯判别分析、QDA 与线性判别分析", "gda"], ["支持向量机 SVM", "svm"], ["逻辑回归、Softmax 回归与卷积分类器", "logistic"]]},
      {"name": "高斯混合模型与 EM", "focus": "一批测量值混合了几个来源，记录里没有注明每个值来自哪里。怎样估计各组的分布和每个样本属于各组的概率？", "page": "gaussian-mixture", "sources": [], "topics": [["单高斯模型", "single-gaussian"], ["高斯混合模型 GMM", "gmm"], ["期望最大化算法 EM", "em"], ["K-means 与高斯混合模型", "k-means"], ["拟合时看什么", "fit"], ["演算一次 EM 更新", "mixture-example"]]},
      {"name": "pLSA 与 LDA 主题模型", "focus": "一篇文章既谈比赛又谈商业。只看词语在不同文章里共同出现的频率，怎样找出主题并估计各个主题所占的比例？", "page": "topic-models", "sources": [], "topics": [["文档用什么表示", "document-model"], ["概率潜在语义分析 pLSA", "plsa"], ["潜在狄利克雷分配 LDA", "latent-dirichlet"], ["变分推断", "variational-inference"], ["用文章举例", "topic-example"]]},
      {"name": "隐马尔可夫模型 HMM", "focus": "有人在掷骰子的过程中偷偷换了骰子。只看连续记录的点数，怎样推断每次用的是哪颗骰子？", "page": "hidden-markov", "sources": [], "topics": [["隐马尔可夫模型", "hmm"], ["前向与后向计算", "forward-backward"], ["Baum-Welch 训练", "baum-welch"], ["Viterbi 解码", "viterbi"], ["算一次观测后的状态概率", "hmm-example"]]},
      {"name": "能量模型与 MCMC", "focus": "如果模型给常见的图案打低能量分，给罕见的图案打高分，怎样根据这些分数从随机噪声中逐渐采出新的图案？", "page": "energy-based-models", "sources": [], "topics": [["马尔可夫链蒙特卡罗 MCMC", "mcmc"], ["Metropolis-Hastings 与 Gibbs 采样", "mh"], ["能量模型 EBM", "ebm"], ["极大似然与正负样本", "likelihood"], ["朗之万采样", "langevin"]]},
      {"name": "玻尔兹曼机、RBM、DBN 与 DBM", "focus": "只看到图像里的像素，怎样推测背后有哪些特征？玻尔兹曼机怎样在像素和隐藏单元之间反复抽样，生成新的图案？", "page": "boltzmann-machines", "sources": [], "topics": [["玻尔兹曼机", "bm"], ["受限玻尔兹曼机 RBM", "rbm"], ["对比散度 CD", "contrastive-divergence"], ["深度信念网络 DBN", "dbn"], ["深度玻尔兹曼机 DBM", "dbm"]]},
    ],
  },
  {
    label: "视觉表征",
    title: "怎样判断两张图表达了相似的内容",
    description: "比较不同训练目标学到的图像特征。用这些特征比较生成图和参考图时，哪些细节可能被忽略？",
    lessons: [
      {"name": "MoCo", "year": "2019", "focus": "想让模型认出同一张照片的两种裁剪，又要拿很多其他照片作比较。怎样把之前算过的特征存起来，供后面的训练使用？", "page": "moco", "sources": [["原论文", "https://arxiv.org/abs/1911.05722"]]},
      {"name": "SimCLR", "year": "2020", "focus": "同一张照片裁剪、调色后看起来差别很大。模型怎样从一批照片中认出来自同一张原图的两个版本？", "page": "simclr", "sources": [["原论文", "https://arxiv.org/abs/2002.05709"]]},
      {"name": "BYOL", "year": "2020", "focus": "同一张照片裁出两个版本。只让一个网络预测另一个网络提取的特征，不用其他照片作反例，模型能学会区分图像内容吗？", "page": "byol", "sources": [["原论文", "https://arxiv.org/abs/2006.07733"]]},
      {"name": "Perceiver / Perceiver IO", "year": "2021", "focus": "一段视频里有数百万个像素。怎样让少量特征向量从这些像素中读取信息，减少反复比较所有像素的计算量？", "page": "perceiver", "sources": [["原论文", "https://arxiv.org/abs/2103.03206"], ["Perceiver IO 论文", "https://arxiv.org/abs/2107.14795"]]},
      {"name": "SigLIP", "year": "2023", "focus": "一张狗的照片配上“狗在草地上”这句话。能否让模型单独判断每一对图文是否匹配，逐渐学会按文字找图？", "page": "siglip", "sources": [["原论文", "https://arxiv.org/abs/2303.15343"]]},
      {"name": "DINO", "year": "2021", "focus": "同一张照片，教师看到了整只狗，学生只看到了狗头。没有类别标签，学生能从局部画面预测教师对大图的判断吗？", "page": "dino", "sources": [["原论文", "https://arxiv.org/abs/2104.14294"]], "topics": [["DINO 主干与图块尺寸", "dino-backbones"]]},
      {"name": "DINOv2", "year": "2023", "focus": "看一张自行车照片，怎样让模型既能概括整张图，又能根据周围内容预测被遮住的车轮图块的特征？", "page": "dinov2", "sources": [["原论文", "https://arxiv.org/abs/2304.07193"]], "topics": [["DINOv2 的数据筛选与训练目标", "dinov2-data"], ["DINOv2 with Registers", "dinov2-registers"], ["dino.txt 与图文对齐", "dinotxt"]]},
      {"name": "DINOv3", "year": "2025", "focus": "模型越来越会给整张图分类，车轮和车架的局部特征却可能越来越难区分。怎样让模型在继续训练时保留图块之间的相似关系？", "page": "dinov3", "sources": [["原论文", "https://arxiv.org/abs/2508.10104"]], "topics": [["DINOv3 多模型蒸馏", "dinov3-distill"], ["DINOv3 的 ViT 与 ConvNeXt", "dinov3-sizes"], ["DINOv3 密集特征与点匹配", "dinov3-dense"], ["DINOv3 SAT 卫星影像模型", "dinov3-sat"]]},
    ],
  },
  {
    label: "掩码预测",
    title: "遮住一部分图像后，模型预测什么",
    description: "比较重建像素和预测特征的差别，再看同样的问题怎样延伸到视频。",
    lessons: [
      {"name": "BEiT", "year": "2021", "focus": "先给每个图块分配一个代表其内容的编号。遮住其中几块，模型能根据周围的图案猜出它们的编号吗？", "page": "beit", "sources": [["原论文", "https://arxiv.org/abs/2106.08254"]]},
      {"name": "MAE", "year": "2021", "focus": "遮住照片四分之三的图块，只让编码器读取剩下的部分。解码器能根据这些特征和图块位置还原缺失的像素吗？", "page": "mae", "sources": [["原论文", "https://arxiv.org/abs/2111.06377"]]},
      {"name": "iBOT", "year": "2021", "focus": "遮住照片里的狗耳朵。学生怎样利用周围图块，预测教师看完整张图时在耳朵位置给出的分布？", "page": "ibot", "sources": [["原论文", "https://arxiv.org/abs/2111.07832"]]},
      {"name": "SimMIM", "year": "2021", "focus": "遮住照片里的几块区域，模型能否直接根据可见内容预测缺失的像素值，从这个任务中学会提取图像特征？", "page": "simmim", "sources": [["原论文", "https://arxiv.org/abs/2111.09886"]]},
      {"name": "VideoMAE", "year": "2022", "focus": "相邻视频帧很相似，遮住一帧里的图块，模型可能直接从下一帧照搬。连续遮住相同位置后，它还能还原缺失的画面吗？", "page": "videomae", "sources": [["原论文", "https://arxiv.org/abs/2203.12602"]]},
    ],
  },
  {
    label: "空间与运动",
    title: "怎样检查生成视频中的物体是否连贯",
    description: "用分割结果确定物体范围，跟踪同一点在不同帧的位置。结合深度和运动信息，检查遮挡前后的变化是否合理。",
    lessons: [
      {"name": "Slot Attention", "year": "2020", "focus": "桌上散放着几块积木。没有人标出每块积木的轮廓，模型怎样把属于同一物体的图像特征归到一起？", "page": "slot-attention", "sources": [["原论文", "https://arxiv.org/abs/2006.15055"]]},
      {"name": "SAM", "year": "2023", "focus": "在照片里的背包上点一下，模型怎样结合这个点和整张图的特征，找出属于背包的所有像素？", "page": "sam", "sources": [["原论文", "https://arxiv.org/abs/2304.02643"]]},
      {"name": "SAM 2", "year": "2024", "focus": "只在视频第一帧点一下自行车，后面每一帧都要画出它的轮廓。模型怎样利用之前的画面跟上它的移动？", "page": "sam2", "sources": [["原论文", "https://arxiv.org/abs/2408.00714"]]},
      {"name": "Depth Anything", "year": "2024", "focus": "只看一张街景照片，怎样判断路人和汽车谁离相机更近？模型能从大量没有深度标注的照片中学到什么？", "page": "depth-anything", "sources": [["原论文", "https://arxiv.org/abs/2401.10891"]]},
      {"name": "RAFT", "year": "2020", "focus": "给出相邻两帧画面，第一帧里的每个像素在第二帧移到了哪里？模型怎样反复修正初步估计的位移？", "page": "raft", "sources": [["原论文", "https://arxiv.org/abs/2003.12039"]]},
      {"name": "TAPIR", "year": "2023", "focus": "在车门上指定一个点，汽车转弯后这个点可能暂时看不见。模型怎样逐帧估计它的位置，并判断它是否被遮挡？", "page": "tapir", "sources": [["原论文", "https://arxiv.org/abs/2306.08637"]]},
      {"name": "CoTracker", "year": "2023", "focus": "布料起皱时，一个点可能暂时看不见。把布上的多个点放在一起追踪，能否借助邻近点的运动找回它？", "page": "cotracker", "sources": [["原论文", "https://arxiv.org/abs/2307.07635"]]},
    ],
  },
  {
    label: "世界模型",
    title: "怎样预测动作会带来什么变化",
    description: "比较不同模型预测的未来状态，再看规划器怎样用这些预测选择动作。最后讨论怎样检验生成的轨迹。",
    lessons: [
      {"name": "MuZero", "year": "2019", "focus": "下棋时，模型能否从对局中学会预测每步棋的得分和局势变化，再通过试走几步选出下一手？", "page": "muzero", "sources": [["原论文", "https://arxiv.org/abs/1911.08265"]]},
      {"name": "DreamerV3", "year": "2023", "focus": "机器人只实际尝试了几次动作。它能用这些经历学会预测后果，再在预测出的情境中练习怎样选择动作吗？", "page": "dreamerv3", "sources": [["原论文", "https://arxiv.org/abs/2301.04104"]]},
      {"name": "DINO-WM", "year": "2024", "focus": "给机器人一张方块当前的位置图和一张目标图。它能先预测几种推法各自会产生的图像特征，再选出最接近目标的推法吗？", "page": "dino-wm", "sources": [["原论文", "https://arxiv.org/abs/2411.04983"]]},
      {"name": "轨迹生成、通用智能体与科学应用", "focus": "机器人要到达指定位置，研究者想找到具有指定性质的分子。怎样把目标交给生成模型，并检查生成的候选是否满足要求？", "page": "generation-for-control-and-science", "sources": [], "topics": [["World Models", "world-models"], ["InfoGAIL", "infogail"], ["Diffuser", "diffuser"], ["Gato", "gato"], ["PaLM-E", "palm-e"], ["AlphaTensor", "alphatensor"], ["分子生成示例", "molecules"], ["ProteinGAN", "proteingan"]]},
    ],
  },
  {
    label: "JEPA",
    title: "从特征预测到动作规划",
    description: "前 33 课取材于 Yann LeCun 署名的研究和讲义。最后 5 课介绍其他团队的方法。想从推块任务开始，可以直接读第 66 课 LeWorldModel。",
    lessons: [
      {"name": "LeCun 的自主智能架构", "unit": "从架构到特征学习", "year": "2023", "focus": "机器人要把杯子送到桌子另一端。它能否在动手前预测不同动作的后果，比较这些结果与目标的距离，再决定怎样行动？", "page": "jepa-path", "sources": [["原论文", "https://arxiv.org/abs/2306.02572"]], "lecun": true, "topics": [["2022 年自主智能原文", "reading-1"], ["层次化 JEPA 结构图", "reading-2"]]},
      {"name": "I-JEPA", "year": "2023", "focus": "遮住图像的一部分，在其中选一个位置。只知道这个位置和可见区域的特征，预测器（Predictor）能推断出编码器看到完整图像时会在这里输出什么特征吗？", "page": "i-jepa", "sources": [["原论文", "https://arxiv.org/abs/2301.08243"]], "lecun": true, "topics": [["IWM 与图像变换", "reading-1"], ["JEPA 入门", "jepa"], ["JEPA 训练与 EMA", "jepa-ema"]]},
      {"name": "JEPA 与慢特征", "year": "2022", "focus": "视频里背景几乎不变，小球却一直在移动。怎样让模型预测下一时刻的特征时，仍然保留小球的运动信息？", "page": "slow-jepa", "sources": [["原论文", "https://arxiv.org/abs/2211.10831"]], "lecun": true},
      {"name": "LeJEPA 与 SIGReg", "year": "2025", "focus": "怎样让同一张照片的不同裁剪得到相近的特征，又让不同照片的特征保持足够多的差异？", "page": "lejepa", "sources": [["原论文", "https://arxiv.org/abs/2511.08544"]], "lecun": true},
      {"name": "LeJEPA 何时能恢复真实状态", "year": "2026", "focus": "物体在平面上的位置只需要两个数就能描述。模型学会预测画面特征后，能否用一个固定的线性变换找回这两个坐标？", "page": "jepa-theory", "sources": [["原论文", "https://arxiv.org/abs/2605.26379"]], "lecun": true, "topics": [["Gaussian Embeddings 与样本密度", "reading-1"]]},
      {"name": "MC-JEPA", "year": "2023", "focus": "看两帧行车视频，同一个编码器能否既提取识别汽车所需的特征，又帮助模型估计每个像素移动了多远？", "page": "mc-jepa", "sources": [["原论文", "https://arxiv.org/abs/2307.12698"]], "unit": "视频与物理常识", "lecun": true},
      {"name": "V-JEPA", "year": "2024", "focus": "遮住视频中的一片区域，再指定要预测的时间和位置。预测器能根据其余画面，推断出编码器看完整段视频时在这里得到的特征吗？", "page": "v-jepa", "sources": [["原论文", "https://arxiv.org/abs/2404.08471"]], "lecun": true, "topics": [["VJ-VCR", "reading-1"]]},
      {"name": "V-JEPA 2", "year": "2025", "focus": "只看一个人伸手的前几帧，能判断他接下来会做什么吗？从大量视频中学习预测被遮挡区域的特征，能为动作预判提供哪些信息？", "page": "v-jepa-2", "sources": [["原论文", "https://arxiv.org/abs/2506.09985"]], "lecun": true, "topics": [["V-JEPA 2-AC", "v-jepa-2-ac"]]},
      {"name": "V-JEPA 2.1", "year": "2026", "focus": "看出有人在推杯子之后，模型还能跟上杯沿的移动吗？怎样训练视频编码器，让每个位置的特征也保留局部细节？", "page": "v-jepa-2-1", "sources": [["原论文", "https://arxiv.org/abs/2603.14482"]], "lecun": true},
      {"name": "LeVJEPA", "year": "2026", "focus": "同一次投篮，一个镜头能看到全场，另一个只露出球员附近的少量画面。模型怎样从两种视野中提取相近的动作特征？", "page": "levjepa", "sources": [["原论文", "https://arxiv.org/abs/2608.27395"]], "lecun": true},
      {"name": "V-JEPA 与直觉物理", "year": "2025", "focus": "小球滚到挡板后，到了另一侧却没有出现。比较模型预测的特征与实际画面的特征，能否发现这段运动不合常理？", "page": "jepa-physics", "sources": [["原论文", "https://arxiv.org/abs/2502.11831"]], "lecun": true, "topics": [["时空物理系统的参数估计", "reading-1"]]},
      {"name": "LeWorldModel（LeWM）", "year": "2026", "focus": "机械臂准备推一个 T 形块。给定当前画面和准备执行的动作，模型能预测下一幅画面的特征，帮助机械臂选择推法吗？", "page": "lewm", "sources": [["原论文", "https://arxiv.org/abs/2603.19312"]], "unit": "从动作学习世界模型", "lecun": true, "topics": [["LeWorldModel 与 LeWM 训练目标", "training"], ["PushT 规划与 DINO-WM 对照", "uses"]]},
      {"name": "JEPA-WM", "year": "2025", "focus": "给定起始图和目标图，机器人怎样用预测的未来特征挑选动作？预测得更准的模型也一定更会规划吗？", "page": "jepa-wm", "sources": [["原论文", "https://arxiv.org/abs/2512.24497"]], "lecun": true, "topics": [["DINO-WM", "reading-1"]]},
      {"name": "LpWM 与稀疏表示", "year": "2026", "focus": "推杆刚碰到方块时，画面只变了一点。观察状态向量中哪些分量从零变为非零，能否找出接触发生的时刻？", "page": "lpwm", "sources": [["原论文", "https://arxiv.org/abs/2608.22764"]], "lecun": true, "topics": [["LpWorldModel", "method"], ["Rectified LpJEPA 与 RDMReg", "reading-1"]]},
      {"name": "Causal-JEPA 与对象遮挡", "year": "2026", "focus": "两颗球碰撞后都改变了方向。如果遮住其中一颗球的部分运动记录，模型能从另一颗球的轨迹推断出缺失的状态吗？", "page": "causal-jepa", "sources": [["原论文", "https://arxiv.org/abs/2602.11389"]], "lecun": true, "topics": [["C-JEPA", "method"]]},
      {"name": "AdaJEPA", "year": "2026", "focus": "换了桌面，同样推一下，方块滑得更短了。机器人能用刚才的动作和结果修正下一次预测吗？", "page": "adajepa", "sources": [["原论文", "https://arxiv.org/abs/2606.32026"]], "lecun": true, "topics": [["EgoExoWM", "reading-1"]]},
      {"name": "反事实世界模型", "year": "2026", "focus": "小船受水流影响偏离了预计路线。根据这次实际航行的结果，能否推算在同一阵水流下，换个航向会漂到哪里？", "page": "jepa-counterfactual", "sources": [["原论文", "https://arxiv.org/abs/2611.24778"]], "lecun": true},
      {"name": "价值引导的 JEPA 规划", "year": "2026", "focus": "目标就在墙的另一边，直线距离很短，走过去却要绕远。模型能否从行动经历中学到更能反映到达难度的距离？", "page": "value-jepa", "sources": [["原论文", "https://arxiv.org/abs/2601.00844"]], "unit": "长期预测与规划", "lecun": true, "topics": [["无奖励离线导航", "reading-1"]]},
      {"name": "时间轨迹拉直", "year": "2026", "focus": "小车沿直线匀速行驶，模型提取的特征却可能来回转弯。怎样让连续画面的特征也沿着平滑的轨迹变化？", "page": "latent-planning", "sources": [["原论文", "https://arxiv.org/abs/2603.12231"]], "lecun": true, "topics": [["GRASP 与并行规划", "reading-1"]]},
      {"name": "Slow SVReg 与状态地图", "year": "2026", "focus": "机器人靠近了箱子，箱子还留在原地。怎样判断特征距离变小究竟反映了谁在移动，模型还能读出箱子的位置吗？", "page": "jepa-maps", "sources": [["原论文", "https://arxiv.org/abs/2611.35007"]], "lecun": true},
      {"name": "JEPA 与逆动力学", "year": "2026", "focus": "杆向左偏一点和向右偏一点，画面看起来很像，纠正动作却相反。怎样检验学到的特征是否保留了控制所需的差别？", "page": "jepa-inverse", "sources": [["原论文", "https://arxiv.org/abs/2610.07540"]], "lecun": true, "topics": [["DOLA", "reading-1"], ["从真实视频学习潜在动作", "reading-2"]]},
      {"name": "LeHami 与长期预测", "year": "2026", "focus": "模拟器里的摆一直在摆动，模型预测的振幅却越来越小。把位置和动量的关系写进预测器，能否让长期预测更稳定？", "page": "lehami", "sources": [["原论文", "https://arxiv.org/abs/2610.15267"]], "lecun": true},
      {"name": "HWM 与分层动作规划", "year": "2026", "focus": "机械臂拉开抽屉要先靠近把手，再向外拉。怎样把连续动作合成几段来规划，再把每一段还原成可执行的动作？", "page": "hwm", "sources": [["原论文", "https://arxiv.org/abs/2604.03208"]], "lecun": true, "topics": [["ID-WM 与可达性", "reading-1"]]},
      {"name": "H-JEPA 与分层规划", "year": "2026", "focus": "机器人怎样绕墙到达目标？用迷宫实验比较高层特征打分和分层规划的效果。", "page": "h-jepa", "sources": [["原论文", "https://arxiv.org/abs/2610.06805"], ["ICLR 2027 录用消息", "https://kevinghst.github.io/"]], "lecun": true},
      {"name": "AD-E2E-JEPA", "year": "2026", "focus": "同一段行车录像可以接上几条不同的行驶路线。给定目标画面，模型能判断哪条路线的预测终点最接近目标吗？", "page": "ad-e2e-jepa", "sources": [["原论文", "https://arxiv.org/abs/2609.34085"]], "lecun": true, "topics": [["SkyJEPA", "reading-1"]]},
      {"name": "EB-JEPA 实验课", "year": "2026", "focus": "同一间屋里，向左走和向右走会看到不同的画面。怎样设计一组对照实验，检验提供动作信息能否改善模型对未来状态的预测？", "page": "eb-jepa", "sources": [["原论文", "https://arxiv.org/abs/2602.03604"]], "lecun": true, "topics": [["stable-worldmodel", "reading-1"], ["stable-worldmodel 早期版本", "reading-2"]]},
      {"name": "LLM-JEPA", "year": "2025", "focus": "用户想查找年龄大于二十岁的学生。模型能否先从这句话预测对应数据库查询的特征，帮助它写出 SQL 代码？", "page": "llm-jepa", "sources": [["原论文", "https://arxiv.org/abs/2509.14252"]], "unit": "跨模态与其他数据", "lecun": true, "topics": [["Semantic Tube Prediction", "reading-1"]]},
      {"name": "VL-JEPA", "year": "2025", "focus": "同一段开门视频可以有多种说法。给定视频和问题，模型能否先预测回答的含义，等需要文字时再生成句子？", "page": "vl-jepa", "sources": [["原论文", "https://arxiv.org/abs/2512.10942"]], "lecun": true},
      {"name": "Platonic JEPA 与跨模态对齐", "year": "2026", "focus": "图像模型看到了狗的照片，语言模型读到了对这只狗的描述。两个模型分别训练后，能否用一个固定变换把它们的特征对应起来？", "page": "platonic-jepa", "sources": [["原论文", "https://arxiv.org/abs/2610.39302"]], "lecun": true, "topics": [["Platonic Reasoning", "reading-1"]]},
      {"name": "S-JEPA 与语音软标签", "year": "2026", "focus": "连续发音时，一小段声音可能同时带有前后两个音的特点。模型能否预测它属于各个声音类别的概率？", "page": "s-jepa", "sources": [["原论文", "https://arxiv.org/abs/2606.19398"]], "lecun": true, "topics": [["GMM-Anchored JEPA", "reading-1"], ["JEPA 语音编码与 DAAM", "reading-2"]]},
      {"name": "Music-JEPA", "year": "2026", "focus": "钢琴上一个音还没消失，下一枚琴键已经按下。给出之前的声音和接下来的按键，模型能预测随后一段音乐的特征吗？", "page": "music-jepa", "sources": [["原论文", "https://arxiv.org/abs/2607.22000"]], "lecun": true},
      {"name": "HP-JEPA 与多尺度图结构", "year": "2026", "focus": "一张关系图里，小组又组成了更大的社区。模型能否分别预测不同大小的群组特征，学到多个层次的关系？", "page": "hp-jepa", "sources": [["原论文", "https://arxiv.org/abs/2608.00491"]], "lecun": true},
      {"name": "Crys-JEPA 与晶体筛选", "year": "2026", "focus": "生成模型给出了许多晶体结构。能否先比较它们的特征，挑出形成能可能接近目标的候选，再做耗时的计算？", "page": "crys-jepa", "sources": [["原论文", "https://arxiv.org/abs/2605.14759"]], "lecun": true},
      {"name": "La-JEPA 与机器人策略", "year": "2026", "focus": "训练时让机器人练习预测未来，实际操作时能否只看当前画面和目标，就直接给出接下来的一段动作？", "page": "la-jepa", "sources": [["原论文", "https://arxiv.org/abs/2611.08156"]], "unit": "其他团队的研究", "lecun": false},
      {"name": "A-JEPA", "year": "2023", "focus": "把鸟鸣画成频谱，遮住其中一块。给出其余部分和被遮住的位置，模型能预测完整录音在这里的声音特征吗？", "page": "a-jepa", "sources": [["原论文", "https://arxiv.org/abs/2311.15830"]], "lecun": false},
      {"name": "Point-JEPA", "year": "2024", "focus": "飞机的三维点云没有固定的排列顺序。怎样选出机翼上的一块区域，再根据周围的点预测这里的特征？", "page": "point-jepa", "sources": [["原论文", "https://arxiv.org/abs/2404.16432"]], "lecun": false},
      {"name": "GOT-JEPA", "year": "2026", "focus": "汽车驶到树后，跟踪器暂时看不见它。怎样预测遮挡期间的目标状态，等汽车出现后继续跟踪同一辆车？", "page": "got-jepa", "sources": [["原论文", "https://arxiv.org/abs/2602.14771"]], "lecun": false},
      {"name": "TS-JEPA", "year": "2024", "focus": "远程小车传回的画面已经晚了几百毫秒。能否结合旧画面和这段时间内的控制指令，估计小车现在的状态？", "page": "ts-jepa", "sources": [["原论文", "https://arxiv.org/abs/2406.04853"]], "lecun": false},
    ],
  },
  {
    label: "DINO",
    title: "从视觉特征到世界模型",
    description: "前 16 课介绍自监督 DINO 和使用它的研究。最后 7 课从 DETR 讲起，介绍同名的检测系列。专题沿用站内 6 节已有课程的进度。",
    lessons: [
      {"name": "DINO-Tracker", "year": "2024", "focus": "在视频里点选车轮上的一点。怎样利用这段视频自身的特征，在车轮被树挡住又出现后找回同一个点？", "page": "dino-tracker", "sources": [["原论文", "https://arxiv.org/abs/2403.14548"]]},
      {"name": "DINO-Foresight", "year": "2024", "focus": "车正在驶入路口。只看前几帧，能否先预测未来的画面特征，再据此估计车辆将占据哪些区域？", "page": "dino-foresight", "sources": [["原论文", "https://arxiv.org/abs/2412.11673"]]},
      {"name": "DINO-world 与通用视频预测", "year": "2025", "focus": "同一辆车，过一秒和过半秒会到不同的位置。预测未来画面的特征时，怎样告诉模型要往后看多久？", "page": "dino-world", "sources": [["原论文", "https://arxiv.org/abs/2507.19468"]]},
      {"name": "REPA 与 DINOv2 特征对齐", "year": "2024", "focus": "生成模型训练时看到的是带噪图像。让它的中间特征接近视觉编码器从清晰原图中提取的特征，能否加快学习？", "page": "repa", "sources": [["原论文", "https://arxiv.org/abs/2410.06940"]]},
      {"name": "RAE 与 DINOv2 表征自编码器", "year": "2025", "focus": "冻结已经会识别图像的编码器，只训练一个解码器，能把它提取的图块特征还原成清晰的图像吗？", "page": "rae", "sources": [["原论文", "https://arxiv.org/abs/2510.11690"]]},
      {"name": "Depth Anything V2", "year": "2024", "focus": "合成场景里每个像素的深度都已知。怎样借助真实照片，把这种精确的监督用于识别现实中的细小物体和边缘？", "page": "depth-anything-v2", "sources": [["原论文", "https://arxiv.org/abs/2406.09414"]]},
      {"name": "CHMv2 树冠高度估计", "year": "2026", "focus": "从空中拍到的照片只显示树冠的顶面。模型怎样根据一张俯视图，估计每个位置的树冠离地面有多高？", "page": "chmv2", "sources": [["原论文", "https://arxiv.org/abs/2603.06382"]]},
      {"name": "FINO 与元数据引导", "year": "2026", "focus": "两张外观相似的照片可能拍自不同地点。怎样用照片附带的拍摄记录训练视觉模型，让它保留对任务有用的差别？", "page": "fino", "sources": [["原论文", "https://arxiv.org/abs/2606.05107"]]},
      {"name": "Cell-DINO 与 Channel-Adaptive DINO", "year": "2025", "focus": "不同显微镜记录的荧光通道数量可能不同。同一个视觉模型怎样读取这些通道，提取可用于比较细胞的特征？", "page": "cell-dino", "sources": [["Cell-DINO 官方资料", "https://github.com/facebookresearch/dinov2/blob/main/docs/README_CELL_DINO.md"], ["通道自适应官方资料", "https://github.com/facebookresearch/dinov2/blob/main/docs/README_CHANNEL_ADAPTIVE_DINO.md"]]},
      {"name": "RayDINO 与 XRay-DINO", "year": "2024", "focus": "先让模型从大量没有诊断标签的胸部 X 光片中学习特征。这些特征能否同时用于识别异常和定位异常区域？", "page": "raydino", "sources": [["原论文", "https://arxiv.org/abs/2405.01469"], ["官方模型列表", "https://github.com/facebookresearch/dinov2"]]},
      {"name": "DETR 与集合预测", "year": "2020", "focus": "照片里有两只猫，模型给出了好几个候选框。训练时怎样把预测框和真实物体一一配对，让模型学会每只猫只报一次？", "page": "detr", "sources": [["原论文", "https://arxiv.org/abs/2005.12872"]]},
      {"name": "DINO 检测器与去噪训练", "year": "2022", "focus": "把杯子的标注框故意挪偏，再让检测器把框改回来。这样的练习怎样帮助它在新图里找准物体的位置和类别？", "page": "dino-detector", "sources": [["原论文", "https://arxiv.org/abs/2203.03605"]]},
      {"name": "Mask DINO", "year": "2022", "focus": "自行车的检测框里还包括车轮之间的背景。模型怎样同时预测物体的位置和轮廓，判断哪些像素属于自行车？", "page": "mask-dino", "sources": [["原论文", "https://arxiv.org/abs/2206.02777"]]},
      {"name": "Grounding DINO", "year": "2023", "focus": "桌上有三只杯子，只有一只是红色的。模型怎样把“红色杯子”这几个字和图像区域对应起来，画出目标框？", "page": "grounding-dino", "sources": [["原论文", "https://arxiv.org/abs/2303.05499"]]},
      {"name": "Grounding DINO 1.5 Pro 与 Edge", "year": "2024", "focus": "给定图片和一长串物体名称，检测器怎样减少反复比较图像与文字的计算量，同时找准每个目标的位置？", "page": "grounding-dino-15", "sources": [["原论文", "https://arxiv.org/abs/2405.10300"]]},
      {"name": "Grounded SAM", "year": "2024", "focus": "输入一句“桌上的红杯子”，模型怎样先找到杯子，再沿着杯子的边缘把它从背景中分出来？", "page": "grounded-sam", "sources": [["原论文", "https://arxiv.org/abs/2401.14159"]]},
      {"name": "DINO-X 与多种对象提示", "year": "2024", "focus": "零件叫不出名字，却能在照片上圈出一个样品。检测器能把这个例子当作提示，找出图里其余同类零件吗？", "page": "dino-x", "sources": [["原论文", "https://arxiv.org/abs/2411.14347"]]},
    ],
  },
];

const lessons = curriculum.flatMap(section => section.lessons);
lessons.forEach((lesson, i) => { lesson.day = i + 1; });
const available = lessons.filter(lesson => lesson.page);

// 专题沿用其他章节中的课程，保持原课号和本地进度不变。
const dinoUnits = [
  ['从自蒸馏到 DINOv2', 'dino ibot dinov2'],
  ['DINOv3 与模型选择', 'dinov3'],
  ['点跟踪与预测', 'dino-tracker dino-foresight dino-wm dino-world'],
  ['图像生成与深度', 'repa rae depth-anything depth-anything-v2'],
  ['专用模型与领域适配', 'chmv2 fino cell-dino raydino'],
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
