# Zero-Shot Noise2Noise — Interactive Reproduction

深度学习课程 Project Page，复现 Mansour 和 Heckel 在 CVPR 2023 发表的《Zero-Shot Noise2Noise: Efficient Image Denoising Without Any Data》。正式论文及 arXiv 指向作者的 Colab 实现，检索 GitHub 与公开网页时未找到作者独立制作的论文 Project Page。

## 查看网页

双击 `index.html` 即可离线浏览全部结果。无需安装前端依赖、启动 Node 服务或联网加载图表库。

网页采用原生 HTML、CSS、JavaScript 和 Canvas，包含去噪对比滑块、2×2 邻域拆分模拟、优化迭代回放、训练视频、144 次完整 Kodak24 基准实验的交互图表、消融实验、网络宽度实验和空间相关噪声实验。

将本目录的内容提交到 GitHub 仓库后，可在 Settings → Pages 中选择从仓库分支根目录发布。`.nojekyll` 已准备好，页面全部素材使用相对路径。

## 实验复现

Python 依赖见 `experiments/requirements.txt`。如已有可用的 CUDA PyTorch 环境，只需确保其余依赖已安装。

```bash
python experiments/run.py --mode gpu-study --device cuda --threads 4
python experiments/make_media.py
```

`gpu-study` 包含 169 次独立优化，已完成全部实验。程序保留每个已完成实验的 `result.json`，可通过相同命令继续运行尚未完成的实验。其他模式包括 `hero`、`noise`、`benchmark`、`ablation`、`extensions` 及适合 CPU 的 `all`。

- `benchmark` 使用 Kodak24 全部 24 张图像，中心裁剪为 256×256，分别应用高斯 σ=10、25、50 和泊松 λ=50、25、10，48 通道网络优化 2,000 次。
- `hero` 使用 Kodak24 第 23 张图像、高斯 σ=25，48 通道网络，3,000 次迭代，与作者 Colab 默认迭代数一致。
- `noise`、`ablation`、`extensions` 使用 128×128 图像和 1,000 次优化，以相同噪声种子和网络种子进行受控比较。
- 所有合成噪声由种子 42 生成，网络初始化种子为 2026。Adam 初始学习率为 0.001，每 1,000 步乘 0.5。Poisson 输入按作者示例保留未截断值，高斯输入和最终输出裁剪至 [0,1]。
- 训练仅使用含噪图。干净图用来生成人工噪声和计算 PSNR、SSIM，未用于损失优化或提前停止。比较方法为高斯平滑、中值滤波、采用 Haar 对角细节 MAD 估计噪声强度的非局部均值。

`assets/generated/results.json` 包含全部指标、网络参数量、运行时间、真实优化检查点以及展示素材位置。网页中的 CSV 下载按钮可导出逐实验数据。`experiments/server-run.log` 是 V100S 运行日志。`experiments/cpu_reference.json` 记录本机 CPU 对同一 3,000 步案例的实测结果。

## 复现范围

Kodak24 的六项平均 PSNR 为 33.34、28.68、24.60 dB（高斯 σ=10、25、50）和 29.27、27.42、24.90 dB（泊松 λ=50、25、10）。与论文 Table 1 的对应数据平均绝对差约 0.21 dB。McMaster18、真实相机与显微图像实验属于论文中其他实验。扩展实验的采样范围、训练步数与原文完整消融设置有所区别。

## Sources

- [Original CVPR paper](https://openaccess.thecvf.com/content/CVPR2023/html/Mansour_Zero-Shot_Noise2Noise_Efficient_Image_Denoising_Without_Any_Data_CVPR_2023_paper.html)
- [arXiv preprint](https://arxiv.org/abs/2303.11253)
- [Original supplementary material](https://openaccess.thecvf.com/content/CVPR2023/supplemental/Mansour_Zero-Shot_Noise2Noise_Efficient_CVPR_2023_supplemental.pdf)
- [Author's Colab implementation](https://colab.research.google.com/drive/1i82nyizTdszyHkaHBuKPbWnTzao8HF9b)
- [Kodak24 dataset](https://r0k.us/graphics/kodak/)
