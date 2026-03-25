/**
 * 五子棋游戏核心逻辑
 * 实现了一个完整的五子棋游戏，包括棋盘绘制、棋子放置、胜负判定等功能
 */

class GomokuGame {
    constructor(canvasId) {
        /**
         * 初始化游戏
         * @param {string} canvasId - 画布元素ID
         */
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.cellSize = 40; // 每个格子的大小
        this.padding = 20;  // 棋盘边距
        this.boardSize = 15; // 棋盘大小（15x15）
        this.history = []; // 存储棋局历史，用于悔棋
        this.isGameOver = false; // 游戏是否结束
        this.currentPlayer = 1; // 当前玩家，1为黑方，2为白方

        // 初始化状态
        this.initGame();
    }

    initGame() {
        /**
         * 初始化游戏状态
         */
        this.history = [];
        this.isGameOver = false;
        this.currentPlayer = 1;
        this.updateStatus('黑方回合');
        this.drawBoard();
    }

    drawBoard() {
        /**
         * 绘制棋盘
         */
        // 清空画布
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制棋盘背景
        this.ctx.fillStyle = '#DEB887';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制网格线
        this.ctx.beginPath();
        this.ctx.strokeStyle = '#000';
        this.ctx.lineWidth = 1;

        // 横线
        for (let i = 0; i < this.boardSize; i++) {
            const y = this.padding + i * this.cellSize;
            this.ctx.moveTo(this.padding, y);
            this.ctx.lineTo(this.canvas.width - this.padding, y);
        }

        // 竖线
        for (let i = 0; i < this.boardSize; i++) {
            const x = this.padding + i * this.cellSize;
            this.ctx.moveTo(x, this.padding);
            this.ctx.lineTo(x, this.canvas.height - this.padding);
        }

        this.ctx.stroke();

        // 绘制天元和星位
        this.drawStarPoints();

        // 绘制所有棋子
        this.drawPieces();
    }

    drawStarPoints() {
        /**
         * 绘制棋盘上的星位
         */
        const starPoints = [
            { x: 3, y: 3 },
            { x: 11, y: 3 },
            { x: 7, y: 7 },
            { x: 3, y: 11 },
            { x: 11, y: 11 }
        ];

        this.ctx.fillStyle = '#000';
        starPoints.forEach(point => {
            const x = this.padding + point.x * this.cellSize;
            const y = this.padding + point.y * this.cellSize;
            this.ctx.beginPath();
            this.ctx.arc(x, y, 4, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    drawPieces() {
        /**
         * 绘制所有已放置的棋子
         */
        this.history.forEach((move, index) => {
            this.drawPiece(move.x, move.y, move.player, index === this.history.length - 1);
        });
    }

    drawPiece(x, y, player, isLast = false) {
        /**
         * 绘制单个棋子
         * @param {number} x - 棋子所在的行
         * @param {number} y - 棋子所在的列
         * @param {number} player - 玩家（1为黑方，2为白方）
         * @param {boolean} isLast - 是否是最后一步
         */
        const centerX = this.padding + x * this.cellSize;
        const centerY = this.padding + y * this.cellSize;
        const radius = this.cellSize / 2 - 2;

        // 创建棋子渐变效果
        const gradient = this.ctx.createRadialGradient(
            centerX - radius / 3,
            centerY - radius / 3,
            radius / 10,
            centerX,
            centerY,
            radius
        );

        if (player === 1) {
            // 黑方棋子
            gradient.addColorStop(0, '#666');
            gradient.addColorStop(1, '#000');
        } else {
            // 白方棋子
            gradient.addColorStop(0, '#fff');
            gradient.addColorStop(1, '#ddd');
        }

        // 绘制棋子
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        this.ctx.fillStyle = gradient;
        this.ctx.fill();

        // 如果是最后一步，绘制一个标记
        if (isLast) {
            this.ctx.beginPath();
            this.ctx.strokeStyle = player === 1 ? 'white' : 'black';
            this.ctx.lineWidth = 2;
            this.ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
            this.ctx.stroke();
        }
    }

    handleClick(event) {
        /**
         * 处理棋盘点击事件
         * @param {Event} event - 点击事件
         */
        if (this.isGameOver) return;

        const rect = this.canvas.getBoundingClientRect();
        const clickX = event.clientX - rect.left;
        const clickY = event.clientY - rect.top;

        // 计算最近的交叉点
        const x = Math.round((clickX - this.padding) / this.cellSize);
        const y = Math.round((clickY - this.padding) / this.cellSize);

        // 检查点击位置是否有效
        if (x < 0 || x >= this.boardSize || y < 0 || y >= this.boardSize) {
            return;
        }

        // 检查该位置是否已有棋子
        if (this.getPieceAt(x, y)) {
            return;
        }

        // 放置棋子
        this.makeMove(x, y);
    }

    makeMove(x, y) {
        /**
         * 放置棋子
         * @param {number} x - 行坐标
         * @param {number} y - 列坐标
         */
        // 添加到历史记录
        this.history.push({ x, y, player: this.currentPlayer });

        // 绘制棋子
        this.drawPiece(x, y, this.currentPlayer, true);

        // 检查胜负
        if (this.checkWin(x, y, this.currentPlayer)) {
            this.isGameOver = true;
            const winner = this.currentPlayer === 1 ? '黑方' : '白方';
            this.updateStatus(`游戏结束！${winner}获胜！`);
            return;
        }

        // 检查平局
        if (this.history.length === this.boardSize * this.boardSize) {
            this.isGameOver = true;
            this.updateStatus('游戏结束！平局！');
            return;
        }

        // 切换玩家
        this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
        const playerName = this.currentPlayer === 1 ? '黑方' : '白方';
        this.updateStatus(`${playerName}回合`);
    }

    undo() {
        /**
         * 悔棋
         */
        if (this.history.length === 0 || this.isGameOver) return;

        // 移除最后一步
        this.history.pop();
        this.drawBoard(); // 重新绘制棋盘
    }

    getPieceAt(x, y) {
        /**
         * 检查指定位置是否有棋子
         * @param {number} x - 行坐标
         * @param {number} y - 列坐标
         * @returns {boolean} 是否有棋子
         */
        return this.history.some(move => move.x === x && move.y === y);
    }

    checkWin(x, y, player) {
        /**
         * 检查是否有五连珠获胜
         * @param {number} x - 行坐标
         * @param {number} y - 列坐标
         * @param {number} player - 玩家
         * @returns {boolean} 是否获胜
         */
        // 四个方向：水平、垂直、主对角线、副对角线
        const directions = [
            { dx: 1, dy: 0 },  // 水平
            { dx: 0, dy: 1 },  // 垂直
            { dx: 1, dy: 1 },  // 主对角线
            { dx: 1, dy: -1 }  // 副对角线
        ];

        for (const { dx, dy } of directions) {
            let count = 1; // 当前棋子算1个
            let winningCells = [{ x, y }];

            // 向正方向检查
            let i = 1;
            while (true) {
                const nx = x + dx * i;
                const ny = y + dy * i;
                if (this.isValidPosition(nx, ny) && this.getPieceAt(nx, ny) === player) {
                    count++;
                    winningCells.push({ x: nx, y: ny });
                } else {
                    break;
                }
                i++;
            }

            // 向反方向检查
            i = 1;
            while (true) {
                const nx = x - dx * i;
                const ny = y - dy * i;
                if (this.isValidPosition(nx, ny) && this.getPieceAt(nx, ny) === player) {
                    count++;
                    winningCells.push({ x: nx, y: ny });
                } else {
                    break;
                }
                i++;
            }

            // 检查是否达到五连珠
            if (count >= 5) {
                this.highlightWinningCells(winningCells);
                return true;
            }
        }

        return false;
    }

    isValidPosition(x, y) {
        /**
         * 检查坐标是否在棋盘范围内
         * @param {number} x - 行坐标
         * @param {number} y - 列坐标
         * @returns {boolean} 坐标是否有效
         */
        return x >= 0 && x < this.boardSize && y >= 0 && y < this.boardSize;
    }

    highlightWinningCells(cells) {
        /**
         * 高亮显示获胜的棋子
         * @param {Array} cells - 获胜的棋子坐标数组
         */
        cells.forEach(cell => {
            const centerX = this.padding + cell.x * this.cellSize;
            const centerY = this.padding + cell.y * this.cellSize;
            const radius = this.cellSize / 2;

            // 在获胜棋子上绘制黄色标记
            this.ctx.beginPath();
            this.ctx.strokeStyle = '#ffeb3b';
            this.ctx.lineWidth = 3;
            this.ctx.arc(centerX, centerY, radius - 5, 0, Math.PI * 2);
            this.ctx.stroke();
        });
    }

    updateStatus(message) {
        /**
         * 更新状态显示
         * @param {string} message - 状态消息
         */
        document.getElementById('statusText').textContent = message;
    }
}

// 初始化游戏
window.addEventListener('load', () => {
    console.log('五子棋游戏加载完成');

    try {
        const game = new GomokuGame('board');
        console.log('游戏初始化成功');

        // 绑定事件
        const board = document.getElementById('board');
        if (board) {
            board.addEventListener('click', (event) => {
                game.handleClick(event);
            });
        }

        const restartBtn = document.getElementById('restartBtn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                game.initGame();
            });
        }

        const undoBtn = document.getElementById('undoBtn');
        if (undoBtn) {
            undoBtn.addEventListener('click', () => {
                game.undo();
            });
        }
    } catch (error) {
        console.error('游戏初始化失败:', error);
        alert('游戏初始化失败，请查看控制台获取更多信息');
    }
});
