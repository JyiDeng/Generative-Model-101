document.getElementById('comparison-table').innerHTML = `
<div class="mask-grid" tabindex="0" role="region" aria-label="三模型对照表，可横向滚动">
<table class="model-comparison" aria-label="三种图块预测方法对照">
  <thead><tr><th scope="col">比较项</th><th scope="col">DINOv2</th><th scope="col">I-JEPA</th><th scope="col">MAE</th></tr></thead>
  <tbody>
    <tr class="mask-heading"><th colspan="4">训练时，哪些图块能被看到？</th></tr>
    <tr><th scope="row">学习方式</th><td>自监督</td><td>自监督</td><td>自监督</td></tr>
    <tr><th scope="row">视觉编码器</th><td>ViT</td><td>ViT</td><td>ViT</td></tr>
    <tr><th scope="row">怎样遮挡</th><td>随机遮挡部分图块，教师能看到对应内容</td><td>选取多个较大的目标区域，从上下文中移除重叠部分</td><td>随机移除大量图块，常用比例为 75%</td></tr>
    <tr><th scope="row">何时加入 Mask Token</th><td>进入学生编码器之前</td><td>编码之后，进入预测器时</td><td>编码之后，进入解码器时</td></tr>
    <tr><th scope="row">编码器读什么</th><td>可见图块和占位向量</td><td>可见图块</td><td>可见图块</td></tr>
    <tr><th scope="row">谁推断缺失内容</th><td>学生编码器结合上下文，iBOT 预测头输出分布</td><td>独立的 Transformer 预测器</td><td>轻量级 Transformer 解码器</td></tr>
    <tr class="mask-heading"><th colspan="4">被遮挡位置的答案从哪里来？</th></tr>
    <tr><th scope="row">预测空间</th><td>原型概率空间</td><td>连续特征空间</td><td>像素空间</td></tr>
    <tr><th scope="row">答案来源</th><td>教师编码器和 iBOT 预测头</td><td>目标编码器</td><td>原始图片</td></tr>
    <tr><th scope="row">预测目标</th><td>教师在该位置给出的原型概率分布</td><td>教师在该位置的连续特征向量</td><td>原图该位置的像素值</td></tr>
    <tr><th scope="row">怎样计分</th><td>交叉熵</td><td>平方 L2 距离</td><td>均方误差</td></tr>
    <tr><th scope="row">答案由网络学得吗？</th><td>是</td><td>是</td><td>否，直接取图像数据</td></tr>
    <tr><th scope="row">使用 EMA 教师吗？</th><td>是</td><td>是</td><td>否</td></tr>
    <tr><th scope="row">直接恢复像素吗？</th><td>否</td><td>否</td><td>是</td></tr>
    <tr><th scope="row">还要匹配不同裁剪的整图输出吗？</th><td>是，另有 DINO 整图损失</td><td>原始训练目标中没有这一项</td><td>否</td></tr>
    <tr class="mask-heading"><th colspan="4">预训练后，怎样用完整图片提取特征？</th></tr>
    <tr><th scope="row">能提取图像表征吗？</th><td>可以</td><td>可以</td><td>可以</td></tr>
    <tr><th scope="row">提取特征时保留</th><td>视觉主干网络（通常取教师权重）</td><td>上下文编码器</td><td>视觉编码器</td></tr>
    <tr><th scope="row">提取特征时省去</th><td>整图和图块预测头</td><td>特征预测器</td><td>像素解码器</td></tr>
  </tbody>
</table></div>`;
