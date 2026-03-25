# 五子棋游戏

一个简单的五子棋游戏，使用HTML、CSS和JavaScript实现。

## 项目位置

项目文件夹：`gomoku-game`

## 功能特性

- 🎯 经典的五子棋游戏规则
- 🎨 精美的棋盘和棋子设计（渐变效果）
- ♟️ 黑白双方轮流下棋
- 🔄 重新开始功能
- ↩️ 悔棋功能
- 🏆 自动判断胜负并高亮显示

## 运行方法

### 方法1：使用npm命令（推荐）
```bash
# 进入项目目录
cd gomoku-game

# 启动本地服务器
npm start

# 然后在浏览器中访问
# http://localhost:8080
```

### 方法2：直接打开
1. 用浏览器打开 `gomoku-game/index.html` 文件

## 可用命令

```bash
npm start     # 启动本地服务器
npm run build # 构建项目
npm run typecheck # 类型检查
```

## 游戏规则

1. 黑方先手，双方轮流在棋盘上放置棋子
2. 棋子必须下在交叉点上
3. 先在横、竖、斜任意方向连成5个同色棋子的一方获胜
4. 棋盘填满且无人获胜则为平局

## 技术特点

- ✅ 使用ES模块语法
- ✅ 详细的中文注释
- ✅ 响应式设计，适配不同屏幕
- ✅ Canvas绘制棋盘和棋子
- ✅ 渐变效果增加视觉美感
- ✅ 完整的胜负判定算法
- ✅ 悔棋功能

## 文件结构

```
gomoku-game/
├── index.html   # HTML结构
├── style.css    # 样式文件
├── game.js      # 游戏逻辑（含详细中文注释）
├── package.json # 项目配置
├── .gitignore   # Git忽略文件
└── README.md    # 项目说明
```

## 运行要求

- 任何现代浏览器（Chrome、Firefox、Safari、Edge等）
- 不需要任何外部依赖
- 如果使用npm命令，需要先安装Node.js

## 快速开始

1. 打开终端，进入项目目录
2. 运行 `npm start`
3. 在浏览器中访问 http://localhost:8080
4. 点击棋盘开始游戏！
