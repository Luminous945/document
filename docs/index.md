## QCustomPlot 画图标准步骤

### 步骤 1：创建 QCustomPlot 控件

```
QCustomPlot* plot = new QCustomPlot(parent);
```

- 一个 `QCustomPlot` 对象就是一个完整的绘图区
- 默认包含一个 `axisRect`（坐标轴矩形），里面有 4 条轴：x、y、x2、y2

### 步骤 2：添加曲线（Graph）

```
QCPGraph* graph = plot->addGraph();
```

- 一个 plot 可以有**多条曲线**，用 `addGraph()` 每调用一次就加一条
- 通过 `plot->graph(0)`、`plot->graph(1)`... 来访问

### 步骤 3：设置数据

```
QVector<double> x = {1, 2, 3, 4, 5};
QVector<double> y = {10.0, 10.2, 9.8, 10.1, 9.9};
graph->setData(x, y);
```

- `x` 和 `y` 必须等长
- 数据点会自动按 x 排序后连接

### 步骤 4：设置曲线样式

```
graph->setPen(QPen(Qt::blue, 1.5));                              // 线色和粗细
graph->setLineStyle(QCPGraph::lsLine);                           // 线型（实线/虚线/阶梯线）
graph->setScatterStyle(QCPScatterStyle(QCPScatterStyle::ssCircle, 6)); // 数据点样式
```

### 步骤 5：配置坐标轴

```
plot->xAxis->setLabel("子组编号");          // 轴标签
plot->yAxis->setLabel("均值");
plot->xAxis->setRange(0, k + 1);            // 轴范围
plot->yAxis->setRange(9.8, 10.3);

// 可选：显示顶部和右侧轴
plot->xAxis2->setVisible(true);
plot->xAxis2->setTickLabels(false);
```

### 步骤 6：（可选）添加附加元素

#### a. 标题

```
plot->plotLayout()->insertRow(0);
plot->plotLayout()->addElement(0, 0,
    new QCPTextElement(plot, "X̄ 控制图", QFont("sans", 12, QFont::Bold)));
```

#### b. 文字标注（如 UCL/CL/LCL）

```
QCPItemText* txt = new QCPItemText(plot);
txt->setText("UCL=10.3");
txt->position->setCoords(x, y);   // 在数据坐标系中定位
txt->setColor(Qt::red);
```

#### c. 直线（控制线可以画成水平直线）

```
QCPItemStraightLine* line = new QCPItemStraightLine(plot);
line->point1->setCoords(0, 10.3);  // 经过该点的水平线
line->point2->setCoords(1, 10.3);
line->setPen(QPen(Qt::red, 1, Qt::DashLine));
```

### 步骤 7：重新绘制

```
plot->replot();
```

- **每次修改数据或样式后必须调用 replot()** 才会刷新显示
- 如果频繁更新，可以用 `plot->replot(QCustomPlot::rpQueuedReplot)` 避免阻塞

### 步骤 8：（可选）启用交互

C++

```
// 拖动 X 轴范围
plot->setInteractions(QCP::iRangeDrag | QCP::iRangeZoom);
```

## 样式分类速查

### 1. 线型 `setLineStyle()`

| 取值           | 效果                | 典型用途         |
| -------------- | ------------------- | ---------------- |
| `lsLine`       | 折线连接各点        | 普通曲线（默认） |
| `lsNone`       | 不连线              | 散点图           |
| `lsStepLeft`   | 阶梯线（点在左）    | 电压/状态变化    |
| `lsStepRight`  | 阶梯线（点在右）    | 同上             |
| `lsStepCenter` | 阶梯线（点在中间）  | 同上             |
| `lsImpulse`    | 垂直棒（从 0 到点） | 频谱图、脉冲     |

### 2. 数据点样式 `setScatterStyle()`

| 取值         | 形状           |
| ------------ | -------------- |
| `ssNone`     | 无（默认）     |
| `ssDot`      | 小点（1 像素） |
| `ssCross`    | ×              |
| `ssPlus`     | +              |
| `ssCircle`   | ○ 圆           |
| `ssDisc`     | ● 实心圆       |
| `ssSquare`   | □ 方块         |
| `ssDiamond`  | ◇ 菱形         |
| `ssTriangle` | △ 三角形       |
| `ssStar`     | ☆ 星形         |

## 常用设置速查表

### 标签

```
plot->xAxis->setLabel("温度 (°C)");   // 标签文字
plot->xAxis->setLabelFont(font);       // 字体
plot->xAxis->setLabelColor(Qt::red);   // 颜色
```

### 刻度

```
plot->xAxis->ticker()->setTickCount(11);     // 主刻度数量（近似）
plot->xAxis->ticker()->setSubTickCount(5);   // 次刻度数量
plot->xAxis->setTickLabels(true);             // 显示刻度数字
plot->xAxis->setTickLabelRotation(45);        // 数字旋转 45°
plot->xAxis->setTickLabelFont(font);          // 字体
```

### 范围

```
plot->xAxis->setRange(0, 10);              // 固定范围
plot->xAxis->rescale();                    // 自动适应数据范围
plot->rescaleAxes();                        // 所有轴自动适应

// 加上下左右余量
plot->xAxis->setRange(
    x.min() - 1,    // 左减 1
    x.max() + 1     // 右加 1
);
```

### 网格

```
plot->xAxis->grid()->setVisible(true);                 // 主网格
plot->xAxis->grid()->setPen(QPen(Qt::gray, Qt::DotLine)); // 样式
plot->xAxis->grid()->setZeroLinePen(QPen(Qt::black));   // 0 值线样式
```

### 刻度标签格式

| 格式   | 含义              | 示例                   |
| ------ | ----------------- | ---------------------- |
| `"f"`  | 固定小数          | `3.141`                |
| `"g"`  | 自动（去末尾 0）  | `3.141` / `3.14` / `3` |
| `"e"`  | 科学计数法        | `3.141e+00`            |
| `"gb"` | 去掉末尾 0 + 紧凑 | 同 g，但没有多余 0     |

## Item（图元）类型速查

所有 `QCPItem*` 都是"图元"，可以叠在曲线之上。

| 类                    | 用途               | 关键方法                               |
| --------------------- | ------------------ | -------------------------------------- |
| `QCPItemText`         | 文字标注           | `setText`、`position->setCoords(x,y)`  |
| `QCPItemStraightLine` | 无限长直线         | `point1`、`point2`（两点确定直线方向） |
| `QCPItemLine`         | 有限长线段         | `start`、`end`                         |
| `QCPItemCurve`        | 曲线/箭头          | `start`、`end`、`setHead(箭头)`        |
| `QCPItemRect`         | 矩形               | `topLeft`、`bottomRight`               |
| `QCPItemEllipse`      | 椭圆/圆            | `topleft`、`bottomRight`               |
| `QCPItemTracer`       | 跟随曲线的标记     | `setGraph`、`setGraphKey(x)`           |
| `QCPItemBracket`      | 方括号（标注范围） | `left`、`right`                        |

------

### QCPItemText 详解

```
QCPItemText* txt = new QCPItemText(plot);
txt->setText("UCL");                        // 文字
txt->position->setCoords(5.0, 1.0);         // 位置（数据坐标）
txt->setPositionAlignment(Qt::AlignLeft | Qt::AlignBottom);  // 对齐方式
txt->setColor(Qt::red);                     // 文字颜色
txt->setFont(QFont("sans", 10));            // 字体
txt->setBrush(QBrush(QColor(255,255,200))); // 背景色
txt->setPen(QPen(Qt::black, 1));             // 边框
txt->setPadding(QMargins(4, 4, 4, 4));       // 内边距 (左,上,右,下)
txt->setRotation(0);                        // 旋转角度
```

------

### QCPItemStraightLine 详解

```
QCPItemStraightLine* line = new QCPItemStraightLine(plot);
line->point1->setCoords(x0, y0);   // 直线上的一点
line->point2->setCoords(x1, y1);   // 直线上另一点（确定方向）
line->setPen(QPen(Qt::red, 1, Qt::DashLine));
```

> 注意：**两个 point 只决定方向**，直线会**延伸到无穷远**。所以水平线可以写成 `point1=(0, 5)`、`point2=(1, 5)`，垂直线写成 `point1=(3, 0)`、`point2=(3, 1)`。

------

### QCPItemCurve（箭头）详解

```
QCPItemCurve* arrow = new QCPItemCurve(plot);
arrow->start->setCoords(2.0, 0.8);    // 起点
arrow->startDir->setCoords(2.2, 0.9); // 起点切线方向（控制曲线形状）
arrow->endDir->setCoords(1.6, 1.0);   // 终点切线方向
arrow->end->setCoords(1.57, 1.0);     // 终点
arrow->setPen(QPen(Qt::red, 1));
arrow->setHead(QCPLineEnding::esSpikeArrow);   // 终点箭头
arrow->setTail(QCPLineEnding::esSpikeArrow);   // 起点箭头（可选）
```
## 交互选项速查

### `setInteractions()` 可组合的选项

| 选项                | 含义       | 触发方式          |
| ------------------- | ---------- | ----------------- |
| `iRangeDrag`        | 拖动平移   | 左键按住拖动      |
| `iRangeZoom`        | 滚轮缩放   | 鼠标滚轮          |
| `iSelectPlottables` | 选中曲线   | 点击曲线          |
| `iSelectAxes`       | 选中坐标轴 | 点击轴            |
| `iSelectItems`      | 选中图元   | 点击 Text/Line 等 |
| `iSelectLegend`     | 选中图例   | 点击图例          |
| `iMultiSelect`      | 多选       | Ctrl + 点击       |

### `setRangeDrag()` 拖动方向

| 设置                            | 效果           |
| ------------------------------- | -------------- |
| `Qt::Horizontal`                | 只能左右拖     |
| `Qt::Vertical`                  | 只能上下拖     |
| `Qt::Horizontal | Qt::Vertical` | 两个方向都能拖 |
| `Qt::NoButton`                  | 禁用拖动       |

### `setRangeZoom()` 缩放方向

同上，控制滚轮缩放的轴向。

### 鼠标事件信号

| 信号                     | 触发时机      |
| ------------------------ | ------------- |
| `mousePress`             | 按下鼠标      |
| `mouseMove`              | 移动鼠标      |
| `mouseRelease`           | 松开鼠标      |
| `mouseDoubleClick`       | 双击          |
| `mouseWheel`             | 滚轮          |
| `selectionChangedByUser` | 选中/取消选中 |
| `plottableClick`         | 点击曲线      |
| `plottableDoubleClick`   | 双击曲线      |

