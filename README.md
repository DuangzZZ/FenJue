# 焚诀跟练助手

本来是想一款极简离线安卓健身跟练应用，奈何本人是个纯小白，靠ai弄了一天才做成这个鬼样子，有大佬能帮助完善一下就太好了，谢谢。

## 功能特点

- **分部位模块化设计**：覆盖胸部、背部、腿部、肩部、手臂五大训练部位
- **完整训练流程**：每个部位独立包含「专项热身 → 正式训练 → 练后拉伸」三个区块，无需通用热身模块
- **纯离线运行**：所有资源本地内置，无网络请求、无隐私权限、无广告
- **循环动作示范**：每个动作配9秒无缝循环示范视频，自动播放、静音、无水印
- **iOS 风格设计**：液态毛玻璃视觉效果，大圆角、柔和系统配色，流畅原生交互
- **轻量化**：安装包不足 4MB，安卓 8.0 及以上系统均可安装运行

## 安装使用

### 直接安装
1. 在 [Actions 构建页](https://github.com/DuangzZZ/FenJue/actions) 下载最新构建产物
2. 将 APK 文件传输到安卓手机
3. 点击 APK，按提示开启「允许安装未知来源应用」
4. 安装完成后直接打开即可使用

### 本地构建
项目已配置 GitHub Actions 自动构建，每次推送代码会自动生成可安装 APK。如需本地编译：
1. 配置 JDK 17 与 Android SDK
2. 执行构建命令：
```bash
gradle assembleRelease
```
3. 构建产物路径：`app/build/outputs/apk/release/app-release.apk`

## 目录结构

```
FenJueLite
├── .github/workflows/    # GitHub Actions 自动构建配置
├── app/
│   └── src/main/
│       ├── java/         # 安卓原生 WebView 壳代码
│       └── assets/
│           ├── index.html# 入口页面
│           ├── css/      # 样式文件（毛玻璃效果）
│           ├── js/       # 交互逻辑与动作数据
│           └── videos/   # 动作示范视频目录
└── build.gradle          # 构建配置
```

## 添加/替换动作视频

1. 将处理好的 MP4 视频放入 `app/src/main/assets/videos/` 目录
2. 视频命名规则：`部位_类型_序号.mp4`，例如：
   - 胸部热身：`chest_warm_1.mp4`
   - 背部正式训练：`back_train_1.mp4`
   - 腿部拉伸：`leg_stretch_1.mp4`
3. 在 `js/data.js` 中对应动作条目修改视频文件名
4. 提交推送代码，自动构建新版 APK

### 视频规范
- 时长：9 秒，无缝循环
- 尺寸：720×1280 竖屏
- 音频：静音
- 格式：MP4，单文件建议控制在 1MB 以内

## 技术栈

- 安卓原生：Kotlin + 系统 WebView
- 前端：原生 HTML / CSS / JavaScript
- 构建：Gradle + GitHub Actions
- 兼容：Android 8.0 (API 26) 及以上

## 许可

本项目仅供个人学习与训练使用。
