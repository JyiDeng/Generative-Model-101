# Generative Models, Representation Learning & World Models 101

[打开课程首页](https://jyideng.github.io/Generative-Model-101/)

前五章共 23 课，从 VGG 和 ResNet 开始，逐步学习如何生成图像、文字和视频。后七章共 86 课，供读者按兴趣选读。同一论文的补充练习接在主课题目后。

[JEPA 专题](https://jyideng.github.io/Generative-Model-101/#chapter-11) 共 38 课。其中 33 课取材于 Yann LeCun 署名的论文或讲义，5 课介绍其他团队的研究。搜索 LeCun 可以找到前 33 课。

首页勾选“只看未学”后，目录和搜索结果会隐藏已学课程。每课答完全部题目就算学完，答错也算。浏览器会在本地记住筛选设置。

[DINO 专题](https://jyideng.github.io/Generative-Model-101/#chapter-12) 共 23 课，其中 6 课与原章节共用。前 16 课学习自监督视觉模型及应用，最后 7 课介绍 DETR 系列的同名检测方法。全站共有 109 节独立课程。

直接打开 `index.html` 即可学习。答题进度保存在当前浏览器中，清除站点数据会删除进度。论文和项目链接需要联网访问。

GitHub Pages 从 main 分支根目录发布。课程顺序和搜索条目由 `curriculum.js` 定义。更新课程主图后，运行 `python3 generate-figures.py` 刷新图集。

## 课程配图与公式

每课至少选一张能读出输入、处理过程和输出的图作为主图。综合课可选一个代表方法，理论课可画计算流程。自绘图标注为教学示意图。若另一张图补充了不同架构或主图中缺少的结果细节，可以一同收录。其余样例和实验曲线留在课文里。

模型主图速览只展示具体模型的论文图或有明确出处的外部架构图。专题课、对比课和自绘图仅保留在课程中。

在课程 HTML 中给课程主图加上 main-figure 类。要收录到速览，请把课程文件名（省略扩展名）、图片文件名和模型名写入 `gallery-models.json`，再运行 `python3 generate-figures.py`。脚本会检查主图文件和说明。公式保留来源页码和原文记号，手算例子另列。练习里出现的概念和算例要先在正文讲清。
