## 高等数学 终极预测

## 一、常用反例&特例

## (一) 数列

① 正项数列： $\frac{1}{n},\frac{1}{n^{2}},\frac{1}{\sqrt{n}},1+\frac{1}{n},1-\frac{1}{n},n,1,\ldots;$

② 交错数列： $(-1)^{n},(-1)^{n}\frac{1}{n},(-1)^{n}\frac{1}{n^{2}},(-1)^{n}\frac{1}{\sqrt{n}},\ldots;$

③ 单调递增且有界的数列： $\arctan (n), -\frac{1}{n}, 1 - \frac{1}{n}$ （取负即可得到单调递减且有界的数列）.

【注】 $\sin(n)$ 是有界的数列，但不是交错数列.

## (二) 导数

$f(x)$ 在 $x = x_{0}$ 处有定义 $\xleftarrow{\times①} f(x)$ 在 $x = x_{0}$ 处连续 $\xleftarrow{\times②} f(x)$ 在 $x = x_{0}$ 处可导 $\xleftarrow{\times③} f(x)$ 在 $x = x_{0}$ 的邻域内可导 $\xleftarrow{\times④} f'(x)$ 在 $x = x_{0}$ 处连续 $\xleftarrow{\times⑤} f''(x)$ 在 $x = x_{0}$ 处存在
上述关系式只能正推均不能反推，其对应反例依次如下.

① $f(x)$ 处处有定义，但 $f(x)$ 处处不连续：狄利克雷函数， $f(x) = \begin{cases} 1, & x \in \text{有理数}, \\ 0, & x \in \text{无理数}. \end{cases}$

② $f(x)$ 在 $x = x_0$ 处连续，但 $f(x)$ 在 $x = x_0$ 处不可导： $f(x) = |x|$ ，在 $x = 0$ 处；魏尔斯特拉斯函数 $W(x) = \sum_{k=0}^{\infty} \lambda^k \cos (2\pi b^k x + \theta)$ ，其中 $0 < \lambda < 1, b > \lambda^{-1}, \theta \in R$ ，此函数处处连续而处处不可导.

③ $f(x)$ 在 $x = x_0$ 处可导，但在 $x = x_0$ 的邻域内不可导： $f(x) = \begin{cases} x^2, & x \in \text{有理数}, \\ 0, & x \in \text{无理数}, \end{cases}$ 在 $x = 0$ 处.

④ $f(x)$ 在 $x = x_0$ 的邻域内可导，但 $f'(x)$ 在 $x = x_0$ 处不连续： $f(x) = \begin{cases} x^2\sin \frac{1}{x}, & x \neq 0, \\ 0, & x = 0, \end{cases}$ 在 $x = 0$ 处.

⑤ $f'(x)$ 在 $x = x_{0}$ 处连续，但 $f''(x)$ 在 $x = x_{0}$ 处不存在： $f(x) = x^{\frac{4}{3}}$ ，在 x = 0 处.

## 【③的证明】

当 $x = 0$ 时， $f'(0) = \lim_{\Delta x \to 0} \frac{f(\Delta x) - f(0)}{\Delta x}$ .

若 $\Delta x$ 为有理数， $f'(0) = \lim_{\Delta x \to 0} \frac{f(\Delta x) - f(0)}{\Delta x} = \lim_{x \to 0} \Delta x = 0$ ；若 $\Delta x$ 为无理数， $f'(0) = \lim_{\Delta x \to 0} \frac{f(\Delta x) - f(0)}{\Delta x} = 0$ ，

所以 $f^{\prime}(0) = \lim_{\Delta x\to 0}\frac{f(\Delta x) - f(0)}{\Delta x} = 0$ ， $f(x)$ 在 $x = 0$ 处可导.

当 $x \neq 0$ 时， $f(x)$ 不连续，则必定不可导.

所以 $f(x) = \begin{cases} x^2, & x \in \text{有理数}, \\ 0, & x \in \text{无理数}, \end{cases}$ 在 $x = 0$ 处可导，但在 $x = 0$ 的邻域内不可导.

【④的证明】

当 $x = 0$ 时， $f'(0) = \lim_{x\to 0}\frac{f(x) - f(0)}{x} = \lim_{x\to 0}x\sin \frac{1}{x} = 0;$

当 $x \neq 0$ 时， $f'(x) = 2x\sin \frac{1}{x} - \cos \frac{1}{x}$ ;

$\lim_{x\to0}f'(x)\neq f'(0)$ ，所以 $f(x)$ 在x=0的邻域内可导，但 $f'(x)$ 在x=0处不连续.

【⑤的证明】

$$
f ^ {\prime} (x) = \frac {4}{3} x ^ {\frac {1}{3}}, f ^ {\prime \prime} (x) = \frac {4}{9} x ^ {- \frac {2}{3}},
$$

$f'(x)$ 在 x=0 处连续，但在 x=0 处， $f''(x)$ 无定义.

## (三) 多元微分

(1) 利用多元函数连续, 可偏导, 可微, 偏导数连续这几个概念的定义与联系.

① $f(x,y)$ 在 $(x_0,y_0)$ 处连续 $\Leftrightarrow \lim_{\substack{x\to x_0\\ y\to y_0}}f(x,y) = f(x_0,y_0)$

② $f(x,y)$ 在 $(x_0,y_0)$ 处可偏导 $\Leftrightarrow$

$f_{x}(x,y_{0}) = \lim_{x\to x_{0}}\frac{f(x,y_{0}) - f(x_{0},y_{0})}{x - x_{0}},f_{y}(x_{0},y) = \lim_{x\to x_{0}}\frac{f(x_{0},y) - f(x_{0},y_{0})}{y - y_{0}}$ 均存在；

③ $f(x,y)$ 在 $(x_0,y_0)$ 处可微 $\Leftrightarrow \lim_{\substack{x\to x_0\\ y\to y_0}}\frac{f(x,y) - f(x_0,y_0) - f_x(x_0,y_0)(x - x_0) - f_y(x_0,y_0)(y - y_0)}{\sqrt{(x - x_0)^2 + (y - y_0)^2}} = 0;$

④ $f(x,y)$ 在点 $(x_0,y_0)$ 处偏导数连续 $\Leftrightarrow \lim_{\substack{x\to x_0\\ y\to y_0}}f_x(x,y) = f_x(x_0,y_0)$ 且 $\lim_{\substack{x\to x_0\\ y\to y_0}}f_y(x,y) = f_y(x_0,y_0)$ .

⑤ $f(x, y)$ 在点 $(x_0, y_0)$ 处方向导数存在 $\Leftrightarrow \frac{\partial f}{\partial \vec{l}} \Big|_{(x_0, y_0)} = \lim_{t \to 0^+} \frac{f(x_0 + t \cos \alpha, y_0 + t \sin \alpha) - f(x_0, y_0)}{t}$ 存在，其中 $(\cos \alpha, \cos \beta)$ 为方向余弦.

偏导数连续  
![](assets/gaoshu-01.jpg)

(2) 利用反例排除错误选项.

## 【常见的反例】

① 连续但不可偏导、不可微： $f(x,y)=|x|+|y|$ ;

② 连续但方向导数不存在： $f(x,y)=\sqrt{|x|+|y|}$ ；

③ 可偏导但不连续、方向导数不存在、不可微： $f(x,y)=1,xy=0$ ;

④ 某点所有的方向导数存在但不连续： $f(x,y)=\left\{\begin{aligned}\frac{x^{2}y}{x^{4}+y^{2}},&(x,y)\neq0,\\ 0,&(x,y)=0.\end{aligned}\right.$

⑤ 某点所有的方向导数存在但不可偏导、不可微： $f(x,y)=\sqrt{x^{2}+y^{2}}$

⑥ 可微但偏导数不连续： $f(x,y)=\left\{\begin{aligned}x^{2}\sin\frac{1}{x},&x\neq0,\\ 0,&x=0.\end{aligned}\right.$

## 【①的证明】

$f_{x}(0,0) = \lim_{x\to 0}\frac{f(x,0) - f(0,0)}{x} = \lim_{x\to 0}\frac{|x|}{x}$ ，极限不存在，所以 $f(x,y) = |x| + |y|$ 在点 $(0,0)$ 处不可偏导，自然也不可微分.

【②的证明】

$$
f (x, y) = \sqrt {| x | + | y |}
$$

$\left.\frac{\partial f}{\partial\vec{l}}\right|_{(0,0)} = \lim_{t\to 0^{+}}\frac{f(t\cos\alpha,t\sin\alpha) - f(0,0)}{t} = \lim_{t\to 0^{+}}\frac{\sqrt{|t\cos\alpha| + |t\sin\alpha|}}{t}$ ，极限不存在，所以方向导数不存在。

## 【③的证明】

$f(x,y)$ 在点 $(0,0)$ 的去心邻域内并非都有定义，自然不连续，方向导数不存在，更不可微.

【④的证明】

$$
\left. \frac {\partial f}{\partial \vec {l}} \right| _ {(0, 0)} = \lim _ {t \rightarrow 0 ^ {+}} \frac {f (t \cos \alpha , t \sin \alpha) - f (0 , 0)}{t} = \lim _ {t \rightarrow 0 ^ {+}} \frac {t ^ {2} \cos^ {2} \alpha \cdot t \sin \alpha}{t ^ {5} \cos^ {4} \alpha + t ^ {3} \sin^ {2} \alpha} = \lim _ {t \rightarrow 0 ^ {+}} \frac {\cos^ {2} \alpha \cdot \sin \alpha}{t ^ {2} \cos^ {4} \alpha + \sin^ {2} \alpha} = \frac {\cos^ {2} \alpha}{\sin \alpha},
$$

所以 $f(x,y) = \left\{ \begin{array}{ll}\frac{x^2y}{x^4 + y^2}, & (x,y)\neq 0,\\ 0, & (x,y) = 0 \end{array} \right.$ 在点 $(0,0)$ 处沿着任意方向的方向导数均存在.

而令 $y = kx^{2}$ ， $\lim_{\substack{x\to 0\\ y\to 0}}f(x,y) = \lim_{x\to 0}\frac{x^2\cdot kx^2}{x^4 + k^2x^4} = \frac{k}{1 + k^2}$ ，极限与 $k$ 有关，所以 $\lim_{\substack{x\to 0\\ y\to 0}}f(x,y)$ 不存在， $f(x,y)$ 在点(0,0)处不连续.

【⑤的证明】

$$
\left. \frac {\partial f}{\partial \vec {l}} \right| _ {(0, 0)} = \lim _ {t \rightarrow 0 ^ {+}} \frac {f (t \cos \alpha , t \sin \alpha) - f (0 , 0)}{t} = \lim _ {t \rightarrow 0 ^ {+}} \frac {\sqrt {t ^ {2} \cos^ {2} \alpha + t ^ {2} \sin^ {2} \alpha}}{t} = 1,
$$

所以 $f(x, y) = \sqrt{x^2 + y^2}$ 点 $(0, 0)$ 处沿着任意方向的方向导数均存在且为1.

而 $f(x, y) = \sqrt{x^2 + y^2}$ 为锥面，在点(0,0)处为“尖点”，所以在点(0,0)处不可偏导，也不可微.

【⑥的证明】

$$
f _ {x} (0, 0) = \lim _ {x \rightarrow 0} \frac {f (x , 0) - f (0 , 0)}{x} = \lim _ {x \rightarrow 0} x \sin \frac {1}{x} = 0, f _ {y} (0, 0) = \lim _ {y \rightarrow 0} \frac {f (0 , y) - f (0 , 0)}{y} = 0,
$$

$$
\lim_{\substack{x\to 0\\ y\to 0}}\frac{f(x,y) - f(0,0) - f_{x}(0,0)x - f_{y}(0,0)y}{\sqrt{x^{2} + y^{2}}} = \lim_{\substack{x\to 0\\ y\to 0}}\frac{x^{2}\sin\frac{1}{x}}{\sqrt{x^{2} + y^{2}}} = \lim_{\substack{x\to 0\\ y\to 0}}\frac{x^{2}}{\sqrt{x^{2} + y^{2}}}\sin \frac{1}{x}.
$$

又因为 $\lim_{\substack{x\to 0\\ y\to 0}}\frac{x^2}{\sqrt{x^2 + y^2}} = 0$ ，所以 $\lim_{\substack{x\to 0\\ y\to 0}}\frac{x^2}{\sqrt{x^2 + y^2}}\sin \frac{1}{x} = 0$ ，即 $f(x,y)$ 在点 $(0,0)$ 处可微.

当 $x \neq 0$ 时， $f_x(x, y) = 2x\sin \frac{1}{x} - \cos \frac{1}{x}$ ，则 $\lim_{\substack{x \to 0 \\ y \to 0}} f_x(x, y) \neq f_x(0, 0)$ ， $f(x, y)$ 在点 $(0, 0)$ 处偏导数不连续.

## (四) 数项级数

## 【判敛法】

![](assets/gaoshu-02.jpg)

## 【判敛步骤】

![](assets/gaoshu-03.jpg)

## 【无穷级数的经典反例】

① 常用的正项级数： $\sum_{n = 1}^{\infty}\frac{1}{n},\quad \sum_{n = 1}^{\infty}\frac{1}{n^{2}},\quad \sum_{n = 1}^{\infty}\frac{1}{\sqrt{n}},\quad \sum_{n = 2}^{\infty}\frac{1}{\ln^{a}n} (a > 0),\quad \sum_{n = 2}^{\infty}\frac{1}{n\ln n},\quad \sum_{n = 1}^{\infty}n,\quad \sum_{n = 1}^{\infty}1,\dots ;$

② 常用的交错级数： $\sum_{n = 1}^{\infty}(-1)^{n}$ ， $\sum_{n = 1}^{\infty}(-1)^{n}\frac{1}{n}$ ， $\sum_{n = 1}^{\infty}(-1)^{n}\frac{1}{n^{2}}$ ， $\sum_{n = 1}^{\infty}(-1)^{n}\frac{1}{\sqrt{n}}$ ，...；

③ $\sum_{n = 1}^{\infty}0$

## 【与裂项相关的结论】

① 收敛 + 收敛 = 收敛； ② 收敛 + 发散 = 发散； ③ 发散 + 发散 = 不确定.

## 【绝对收敛与条件收敛的结论】

① 绝对收敛+绝对收敛=绝对收敛；

② 绝对收敛+条件收敛=条件收敛；

③ 条件收敛 + 条件收敛 = 不确定.

## 二、渐近线的计算

① 注意水平和斜渐近线需要对 $-\infty$ 和 $+\infty$ 分别判断，在同一端，水平和斜渐近线只存在一个；

② 铅直渐近线只会出现在函数的无定义点或分段函数分段点；

③ 斜渐近线的计算：两步， $\lim_{x \to \infty} \frac{f(x)}{x}$ 计算斜率为 $k$ ，再 $\lim_{x \to \infty} [f(x) - kx]$ ，计算截距 $b$ ，缺一不可.

【注】斜率 $k$ 存在不一定就存在斜渐近线，例如 $y = x + \sin x$ .

例、设曲线的极坐标方程为 $r = \frac{1}{3\theta - \pi}$ ，则该曲线的斜渐近线在直角坐标下的方程为 \_\_\_\_.

$$
\left\{ \begin{array}{l l} x = r \cos \theta = \frac {\cos \theta}{3 \theta - \pi}, \\ y = r \sin \theta = \frac {\sin \theta}{3 \theta - \pi}. \end{array} \right.
$$

要找令渐近线，首先要求 $\lim _{x \to \infty} \frac{y}{x}$ . 要使 $x \to \infty$ . 则 $30 - \pi \to 0$ , 即 $0 \to \frac{\pi}{3}$ .

$$
\lim _ {x \to \infty} \frac {y}{x} = \lim _ {\theta \to \frac {\pi}{3}} \frac {\frac {\sin \theta}{3 \theta - \pi}}{\frac {\cos \theta}{3 \theta - \pi}} = \lim _ {\theta \to \frac {\pi}{3}} \tan \theta = \sqrt {3}.
$$

$$
\lim _ {x \to \infty} (y - \sqrt {3} x) = \lim _ {\theta \to \frac {\pi}{3}} \frac {\sin \theta - \sqrt {3} \cos \theta}{3 \theta - \pi} \xrightarrow {i \frac {3}{\pi}} \lim _ {\theta \to \frac {\pi}{3}} \frac {\cos \theta + \sqrt {3} \sin \theta}{3} = \frac {2}{3}
$$

会渐近线： $y=\sqrt{3}x+\frac{2}{3}$

例、求曲线 $x^{3} + y^{3} = 3xy$ 的斜渐近线方程.

斜渐近线： $y=kx+b,\quad k=\lim _{x\to\infty}\frac{y}{x}$

由方程可知 $1 + \frac{y^3}{x^3} = 3\frac{y}{x^2}$ ，两边取格限 $\lim_{x \to \infty} \left[ 1 + \left( \frac{y}{x} \right)^3 \right] = \lim_{x \to \infty} \frac{y}{x} \cdot \frac{3}{x}$ ，

即 $1 + {k}^{3} = 0,k =  - 1.$

$$
b = \lim _ {x \to \infty} (y - k x) = \lim _ {x \to \infty} (y + x),
$$

令 $t = x + y$ , 代入方程, $x^{3} + (t - x)^{3} = 3x(t - x)$ .

$$
t ^ {3} - 3 x t ^ {2} + 3 x ^ {2} t = 3 x t - 3 x ^ {2},
$$

两边同除以 ${x}^{2}$ ,取极限,有 $\mathop{\lim }\limits_{{x \to  \infty }}\left( {\frac{{t}^{3}}{{x}^{2}} - 3\frac{{t}^{2}}{x} + {3t}}\right)  = \mathop{\lim }\limits_{{x \to  \infty }}\left( {3\frac{t}{x} - 3}\right)$ ,

即 3t = -3, t = 1.

则解渐线方程为： $y =  - x + 1$ .

## 三、反函数求导

反函数的一阶导为 $\frac{1}{y'}$ ，二阶导为 $-\frac{y''}{(y')^3}$ 。

若题目条件给出 $y = f(x)$ 的反函数为 $y = g(x)$ ，则说明 $f[g(x)] = x, g[f(x)] = x$ .

【注】 $\frac{d^2x}{dy^2} = \frac{d\left(\frac{1}{y'}\right)}{dy} = \frac{d\left(\frac{1}{y'}\right)}{dx} / \frac{dy}{dx} = -\frac{y''}{[y']^3}.$

例、【2026数二6】已知函数 $f(x) = \int_{1}^{x^3} \frac{e^t}{1 + t^2} dt$ ， $g(x)$ 为 $f(x)$ 的反函数，则（）.
(A) $g(0) = 1, g'(0) = \frac{3e}{2}$ (B) $g(0) = 1, g'(0) = \frac{2}{3e}$ (C) $g(1) = 0, g'(1) = \frac{3e}{2}$ (D) $g(1) = 0, g'(1) = \frac{2}{3e}$

【答案】(B)

【解析】

由 $f(x) = \int_{1}^{x^3}\frac{e^t}{1 + t^2} dt$ ，当 $x = 1$ 时， $f(1) = \int_{1}^{1}\frac{e^t}{1 + t^2} dt = 0$

因为 $f(x)$ 与 $g(x)$ 互为反函数，所以 $g(0) = 1$ ，再求 $f'(x)$

由变上限积分求导公式， $f'(x)=\frac{e^{x^{3}}}{1+x^{6}}\cdot3x^{2}$ ，所以 $f'(1)=\frac{3e}{2}$ ，

由反函数求导公式， $g^{\prime}(0) = \frac{1}{f^{\prime}\big[g(0)\big]} = \frac{1}{f^{\prime}(1)} = \frac{2}{3e}$ ，因此 $g(0) = 1$ $g^{\prime}(0) = \frac{2}{3e}$ ，故答案选（B）.

## 四、高阶导数

<table><tr><td>年份</td><td>数学一</td><td>数学二</td><td>数学三</td></tr><tr><td>2010</td><td>-</td><td>n阶导计算-4分</td><td>-</td></tr><tr><td>2011 - 2014</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2015</td><td>-</td><td>n阶导计算-4分</td><td>-</td></tr><tr><td>2016</td><td>三阶导计算-4分</td><td>n阶导计算-4分</td><td>-</td></tr><tr><td>2017</td><td>三阶导计算-4分</td><td>-</td><td>-</td></tr><tr><td>2018</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2019</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2020</td><td>-</td><td>n阶导计算-4分</td><td>-</td></tr><tr><td>2021</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2022</td><td>-</td><td>-</td><td>三阶导计算-5分</td></tr><tr><td>2023</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2024</td><td>-</td><td>高阶导数-5分</td><td>-</td></tr><tr><td>2025 - 2026</td><td></td><td></td><td></td></tr></table>

高阶导数计算方法：

(1) 归纳法, 找规律: 适用于相对简单的函数, 可以计算函数的 $n$ 阶导函数以及函数在某点的 $n$ 阶导数值;

(2) 莱布尼兹公式: 适用于计算幂函数与另一基本函数相乘的高阶导;

若 $u(x), v(x)$ 均 $n$ 阶可导，则 $(uv)^{(n)} = C_n^0 u^{(0)}v^{(n)} + C_n^1 u^{(1)}v^{(n-1)} + C_n^2 u^{(2)}v^{(n-2)} + \ldots + C_n^n u^{(n)}v^{(0)}$ .

(3) 泰勒展开: 适用于常见函数在某点的 $n$ 阶导数值计算.

函数 $f(x)$ 在 $x = x_0$ 处的泰勒展开式为：

  

$$
f (x) = f \left(x _ {0}\right) + f ^ {\prime} \left(x _ {0}\right) \left(x - x _ {0}\right) + \dots + f ^ {(n)} \left(x _ {0}\right) \cdot \frac {\left(x - x _ {0}\right) ^ {n}}{n !} + R \left(x - x _ {0}\right),
$$

① 若是要求 $f^{(n)}(0)$ ，只需要对 $f(x)$ 进行展开，找到对应的包含 $x^{n}$ 的项，将其系数 $\times n!$ 即为 $f^{(n)}(0)$ ;

② 若是要求 $f^{(n)}(a)$ ，将 $(x - a)$ 看成整体，找到对应的包含 $(x - a)^n$ 的项，将其系数 $\times n!$ 即为 $f^{(n)}(a)$

【注】若函数 $f(x)$ 为奇函数，则 $f^{(2n)}(0) = 0$ ；若 $f(x)$ 为偶函数则 $f^{(2n + 1)}(0) = 0$ .

例、【2024数二14】已知函数 $f(x) = (e^x + 1)x^2$ ，则 $f^{(5)}(1) =$ \_\_\_\_.

【答案】 $31 e$

【解析】

由莱布尼兹公式可得:

$f^{(5)}(x) = \mathrm{C}_5^0 (e^x +1)^{(5)}x^2 +\mathrm{C}_5^1 (e^x +1)^{(4)}2x + \mathrm{C}_5^2 (e^x +1)^{(3)}2$ ，即 $f^{(5)}(1) = 31e$

例、【2020 数二 4】已知 $f(x) = x^{2} \ln (1 - x)$ ，当 $n \geq 3$ 时， $f^{(n)}(0) = (\quad)$ (A) $-\frac{n!}{n-2}$ (B) $\frac{n!}{n-2}$ (C) $-\frac{(n-2)!}{n}$ (D) $\frac{(n-2)!}{n}$

【答案】(A)

【解析】

$$
\ln (1 - x) = - x - \frac {x ^ {2}}{2} - \frac {x ^ {3}}{3} - \dots - \frac {x ^ {n - 2}}{n - 2} + o (x ^ {n - 2})
$$

所以 $f(x) = x^{2}\ln (1 - x) = x^{2}\left(-x - \frac{x^{2}}{2} -\frac{x^{3}}{3} -\dots -\frac{x^{n - 2}}{n - 2}\right) + o\left(x^{n}\right) = -x^{3} - \frac{x^{4}}{2} -\frac{x^{5}}{3} -\dots -\frac{x^{n}}{n - 2} +o\left(x^{n}\right),$

又由泰勒展开， $f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \cdots + \frac{f^{(n)}(0)}{n!}x^n + o(x^n)$ .

比较 $x^n$ 项的系数，得 $\frac{f^{(n)}(0)}{n!} = -\frac{1}{n - 2}$ ，所以 $f^{(n)}(0) = -\frac{n!}{n - 2}$ ，故答案选（A）.

例、【2022数三13】已知函数 $f(x) = e^{\sin x} + e^{-\sin x}$ ，则 $f''(2\pi) =$ \_\_\_\_.

【答案】0

【解析】

因为 $f(x)$ 为偶函数，则 $f''(x)$ 为奇函数，故 $f''(0)=0$ ，

又因为 $f(x)$ 以 $2\pi$ 为周期，故 $f''(2\pi) = f'''(0) = 0.$

## 五、定积分 / 二重积分比较大小

<table><tr><td>年份</td><td>数学一</td><td>数学二</td><td>数学三</td></tr><tr><td>2010</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2011</td><td>定积分比大小-4分</td><td>定积分比大小-4分</td><td>定积分比大小-4分</td></tr><tr><td>2012</td><td>定积分比大小-4分</td><td>定积分比大小-4分</td><td>-</td></tr><tr><td>2013</td><td>-</td><td>二重积分比大小-4分</td><td>二重积分比大小-4分</td></tr><tr><td>2014</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2015</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2016</td><td>-</td><td>-</td><td>二重积分比大小-4分</td></tr><tr><td>2017</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2018</td><td>定积分比大小-4分</td><td>定积分比大小-4分</td><td>定积分比大小-4分</td></tr><tr><td>2019</td><td>-</td><td>二重积分比大小-4分</td><td>-</td></tr><tr><td>2020</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2021</td><td>-</td><td>-</td><td>-</td></tr><tr><td>2022</td><td>定积分比大小-5分</td><td>定积分比大小-5分</td><td>定积分比大小-5分</td></tr><tr><td>2023-2026</td><td>-</td><td>-</td><td>-</td></tr></table>

## 【积分比较大小方式】

(1) 积分区间相同, 被积函数不同, 比较被积函数;

(2) 积分区间不同, 被积函数相同, 比较不同的区间上被积函数的正负.

## 【积分比较大小总结】

(1) 定积分/二重积分的几何意义.

(2) 定积分/二重积分的对称性化简.

(3) 基本不等式&常见的函数不等式&常见函数的几何图形，例如：

① $e^x \geq x + 1$ （当且仅当 $x = 0$ 取等号）； ② $e^x \geq ex$ （当且仅当 $x = 1$ 取等号）；

③ $e^x \leq \frac{1}{1 - x}$ （当且仅当 $x = 0$ 取等号）；

④ $\ln(x+1)\leq x$ （当且仅当x=0取等号）;

⑤ $\ln x \leq \frac{x}{e}$ （当且仅当 $x = e$ 取等号）；

⑥ $\sin x < x < \tan x,\quad x \in \left(0, \frac{\pi}{2}\right)$ ;

⑦ $\cos x \geq 1 - \frac{1}{2} x^2$ .

例、【2018数一4/数二5/数三3】设 $M = \int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\frac{(1 + x)^2}{1 + x^2} dx$ ， $N = \int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\frac{1 + x}{e^x} dx$ ， $K = \int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}(1 + \sqrt{\cos x})dx$ ，则 $M,N,K$ 的大小关系为（）.  
(A) $M > N > K$ (B) $M > K > N$ (C) $K > M > N$ (D) $K > N > M$

【答案】(C)

【答案】(C)

【解析】

对于 M，因为 $\frac{(1+x)^{2}}{1+x^{2}}=\frac{1+x^{2}+2x}{1+x^{2}}=1+\frac{2x}{1+x^{2}}$ . 因此 $M=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}1dx+\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\frac{2x}{1+x^{2}}dx$ .

由于 $\frac{2x}{1+x^{2}}$ 为奇函数，在关于原点对称的区间上积分为 0，故 $M=\pi$ .

对于 N，令 $f(x)=e^{x}-x-1$ . 则 $f'(x)=e^{x}-1$ .

当 x<0 时， $f'(x)<0$ ; 当 x>0 时， $f'(x)>0$ ，故 $f(x)$ 在 x=0 处取得最小值，且 $f(0)=0$ .

因此对任意实数 x，均有 $e^{x}\geqslant1+x$ ，且等号仅在 x=0 时成立. 由于 $e^{x}>0$ ，故 $\frac{1+x}{e^{x}}\leqslant1$ ，并且除 x=0 外均为严格不等式，于是 $N=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\frac{1+x}{e^{x}}dx<\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}1dx=\pi$ . 所以 N<M.

对于 K，在区间 $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$ 上有 $\cos x\geqslant0$ ，且在区间内部有 $\cos x>0$ ，因此 $1+\sqrt{\cos x}\geqslant1$ ，

并且在区间内部严格大于 1，故 $K=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\left(1+\sqrt{\cos x}\right)dx>\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}1dx=\pi$ . 所以 K>M.

综上所述，K>M>N. 答案选 (C).

例、【2019 数二 5】已知积分区域 $D = \left\{(x, y) \mid |x| + |y| \leq \frac{\pi}{2}\right\}$ , $I_1 = \iint_{D} \sqrt{x^2 + y^2} dx dy$ , $I_2 = \iint_{D} \sin \sqrt{x^2 + y^2} dx dy$ , $I_3 = \iint_{D} (1 - \cos \sqrt{x^2 + y^2}) dx dy$ , 则（）.

(A) $I_3 < I_2 < I_1$ (B) $I_2 < I_1 < I_3$ (C) $I_1 < I_2 < I_3$ (D) $I_2 < I_3 < I_1$

## 【答案】(A)

## 【解析】

比较积分的大小，当积分区域一致时，比较被积函数的大小即可解决问题.

由 $|x| + |y| \leq \frac{\pi}{2}$ ，可得 $x^{2} + y^{2} \leq \left(\frac{\pi}{2}\right)^{2}$ ，令 $u = \sqrt{x^2 + y^2}$ ，则 $0 \leq u \leq \frac{\pi}{2}$ ，除原点外有 $u > \sin u$ ，

![](assets/gaoshu-04.jpg)

从而 $\iint_{D} \sqrt{x^2 + y^2} dx dy > \iint_{D} \sin \sqrt{x^2 + y^2} dx dy$ .

令 $f(u) = 1 - \cos u - \sin u$ ，则 $f^{\prime}(u) = \sin u - \cos u$ ， $f^{\prime}(\frac{\pi}{4}) = 0$

$f(u)$ 在 $\left(0, \frac{\pi}{4}\right)$ 内单调减少，在 $\left(\frac{\pi}{4}, \frac{\pi}{2}\right)$ 单调增加.

又因为 $f(0) = f\left(\frac{\pi}{2}\right) = 0$ ，故在 $\left(0,\frac{\pi}{2}\right)$ 内 $f(u) <   0$

即 $1 - \cos u < \sin u$ ，从而 $\iint_{D} \sin \sqrt{x^2 + y^2} dx dy > \iint_{D} (1 - \cos \sqrt{x^2 + y^2}) dx dy$ ，综上，故答案选（A）.

# 六、特殊微分方程

## (1) 换元型微分方程

可通过换元变成变量可分离型：方程中有 $xy$ 、 $ax + by$ 等形式的项，且无法分离出来. 此时咱们可以进行整体换元，令 $u = xy$ 、 $u = ax + by$ .

(2) $(uv)^{\prime},\left(\frac{u}{v}\right)^{\prime}$ 型微分方程

最典型的特点就是出现 $u^{\prime}v+uv^{\prime},u^{\prime}v-uv^{\prime}$ 的形式.

## (3) 高阶常系数齐次线性微分方程

例、【2024 数二 13】微分方程 $y' = \frac{1}{(x + y)^2}$ 满足条件 $y(1) = 0$ 的解为 \_\_\_\_.

【答案】 $x = \tan \left(y + \frac{\pi}{4}\right) - y$

【解析】

令 $x + y = u$ ，等式两边同时对 $x$ 求导，得到 $u^{\prime} = 1 + y^{\prime}$ ，代入原式可得 $u^{\prime} - 1 = \frac{1}{u^{2}}$

整理得 $\frac{\mathrm{d}u}{\mathrm{d}x} = \frac{1 + u^2}{u^2}$ ，即 $\int \frac{u^2}{u^2 + 1}\mathrm{d}u = \int \mathrm{d}x$

求得 $u - \arctan u = x + c$ ，即 $y - \arctan (x + y) = c$

把初始条件代入可得 $c = -\frac{\pi}{4}$ ，解得 $x = \tan \left(y + \frac{\pi}{4}\right) - y$ 。

例、【2026 数二 21】求微分方程 $x^{2}y'' - 2xy' - (y')^{2} = 0(x > 2)$ 满足条件 $y|_{x=3} = \frac{1}{2}$ , $y'|_{x=3} = -9$ 的解.

## 【解析】

（法一）令 $y' = p$ ，则原方程化为 $x^2 p' - 2xp - p^2 = 0$ ，即 $p' = \frac{2p}{x} + \frac{p^2}{x^2}$ .

令 $\frac{p}{x} = u$ ，则 $p = ux$ ， $p^{\prime} = u^{\prime}x + u$ ，代入得 $u^{\prime}x + u = 2u + u^{2}$

所以 $x\frac{du}{dx} = u + u^2$ ，即 $\frac{1}{u(u + 1)} du = \frac{1}{x} dx.$

两边积分得 $\int \frac{1}{u(u + 1)} du = \int \frac{1}{x} dx$ ，所以 $\ln \left|\frac{u}{u + 1}\right| = \ln |x| + \ln |C_1|$ ，从而 $\frac{u}{u + 1} = C_1x$

将 $u = \frac{p}{x}$ 代回，得 $\frac{p}{p + x} = C_1x$

由 $y^\prime (3) = p(3) = -9$ ，得 $\frac{-9}{-9 + 3} = 3C_1$ ，所以 $C_1 = \frac{1}{2}$ ，于是 $\frac{p}{p + x} = \frac{x}{2}$

解得 $p = y' = \frac{x^2}{2 - x}$ ，因此 $y = \int \frac{x^2}{2 - x} dx = \int \left(-x - 2 - \frac{4}{x - 2}\right) dx = -\frac{x^2}{2} - 2x - 4\ln |x - 2| + C_2.$

由于 $x > 2$ ，所以 $\ln |x - 2| = \ln (x - 2)$

由 $y(3) = \frac{1}{2}$ ，得 $\frac{1}{2} = -\frac{9}{2} - 6 + C_2$ ，所以 $C_2 = 11$ .

故 $y = -\frac{x^2}{2} - 2x - 4\ln (x - 2) + 11$ $x > 2$

（法二）由条件可得 $\frac{2xy' - x^2y''}{(y')^2} = -1$ ，即 $\left(\frac{x^2}{y'}\right)' = -1$ ，解得 $\frac{x^2}{y'} = -x + C_1$

由 $y\big|_{x = 3} = \frac{1}{2}$ ， $y^{\prime}\big|_{x = 3} = -9$ ，解得 $C_1 = 2$ ，所以 $\frac{x^2}{y'} = -x + 2, y' = \frac{x^2}{2 - x} = -x - 2 + \frac{4}{2 - x}$

$$
y = - \frac {1}{2} x ^ {2} - 2 x - 4 \ln (x - 2) + C _ {2}.
$$

由 $y\big|_{x = 3} = \frac{1}{2}$ ，解得 $C_2 = 11$ ，所以 $y = -\frac{x^2}{2} -2x - 4\ln (x - 2) + 11\quad x > 2$

例、【2022 数二 14】微分方程 $y''' - 2y'' + 5y' = 0$ 的通解 $y(x) =$ \_\_\_\_.

【答案】 $C_1 + e^x (C_2\sin 2x + C_3\cos 2x),C_1,C_2,C_3$ 为任意常数

【解析】

特征方程为 $r^3 - 2r^2 + 5r = 0$ ，即 $r\left(r^2 - 2r + 5\right) = 0$ ，解得 $r_1 = 0, r_{2,3} = 1 \pm 2i$ ，

则通解为 $y = e^{x}\left(C_{1}\cos 2x + C_{2}\sin 2x\right) + C_{3}$ ，其中 $C_1, C_2, C_3$ 为任意常数.

## (4) 伯努利方程

形如 $y' + P(x)y = Q(x)y^{n} (n \neq 0,1)$ .

两边同除 $y^n$ ，令 $z = y^{1 - n}$ ，则 $z' = (1 - n)y^{-n}y'$ ，

原方程可化为一阶线性微分方程 $z' + (1 - n)P(x)z = (1 - n)Q(x)$ .

## (5) 欧拉方程

形如 $x^{2}y'' + p_{1}xy' + p_{2}y = q(x)$ （其中 p、q 为常数）.

令 $x = e^t$ ，引入微分算子 $D = \frac{d}{dt}$ ，则 $xy' = Dy$ ， $x^{2}y'' = D(D - 1)y$

原方程转化为二阶常系数微分方程 $D^2 y + (p_1 - 1)Dy + p_2y = q(e^t)$ .

  

## (6) 全微分方程

形如 $du(x,y) = P(x,y)dx + Q(x,y)dy = 0$ ，其中 $\frac{\partial P(x,y)}{\partial y} = \frac{\partial Q(x,y)}{\partial x}$

则 $\int_{(x_0,y_0)}^{(x,y)}P(x,y)dx + Q(x,y)dy = \int_{x_0}^x P(t,y_0)dt + \int_{y_0}^y Q(x,t)dt = C.$

## (7) 差分方程 (数三专属)

形如 $y_{x+1}-ay_{x}=f(x)$ .

(1) 根据齐次方程 $y_{x+1}-ay_{x}=0$ 求解出齐次方程通解 $\tilde{y}_{x}=C\cdot a^{x}$ ;

(2) 根据 $f(x)$ 形式不同求特解 $y_{x}^{*}$ :

  

① $f(x)=b$ ，通解为 $y_{x}=\left\{\begin{aligned}&C+bx,&a=1,\\ &C\cdot a^{x}+\frac{b}{1-a},&a\neq1.\end{aligned}\right.$

② $f(x)=\left(a_{0}+a_{1}x+\cdots+a_{n}x^{n}\right)\cdot b^{x}$ ，设 $y^{*}=x^{k}\cdot\left(A_{0}+A_{1}x+\cdots+A_{n}x^{n}\right)\cdot b^{x}$ ，其中 $k=\begin{cases}0,&a\neq b,\\1,&a=b.\end{cases}$

【注】一阶差分为 $\Delta y = y_{x + 1} - y_x$ ，二阶差分为 $\Delta^2 y = (y_{x + 2} - y_{x + 1}) - (y_{x + 1} - y_x) = y_{x + 2} + y_x - 2y_{x + 1}$

## 七、隐函数存在定理

(1) 对于方程 $F(x, y) = 0$ ，在点 $(x_0, y_0)$ 处满足 $F(x_0, y_0) = 0$ ， $F(x, y)$ 在 $(x_0, y_0)$ 的邻域内有连续的偏导数。若 $F_y(x_0, y_0) \neq 0$ ，则在 $(x_0, y_0)$ 的邻域内能唯一确定一个具有连续导数的函数 $y = y(x)$ ，且 $\frac{dy}{dx} = -\frac{F_x}{F_y}$ ，其中 $F_x, F_y$ 是二元函数 $F(x, y)$ 对 $x, y$ 的偏导数。

(2) 对于方程 $F(x, y, z) = 0$ ，在点 $\left(x_0, y_0, z_0\right)$ 处满足 $F\left(x_0, y_0, z_0\right) = 0$ ， $F(x, y, z)$ 在 $\left(x_0, y_0, z_0\right)$ 的邻域内有连续的偏导数。若 $F_z\left(x_0, y_0, z_0\right) \neq 0$ ，则在 $\left(x_0, y_0, z_0\right)$ 的邻域内能唯一确定一个具有连续偏导数的二元函数 $z = z(x, y)$ ，且 $\frac{\partial z}{\partial x} = -\frac{F_x}{F_z}$ ， $\frac{\partial z}{\partial y} = -\frac{F_y}{F_z}$ ，其中 $F_x, F_y, F_z$ 是三元函数 $F(x, y, z)$ 对 $x, y, z$ 的偏导数。

  

例、【2005 数一】设有三元方程 $xy - z \ln y + e^{xz} = 1$ ，根据隐函数存在定理，存在点 $(0,1,1)$ 的一个邻域，在此邻域内该方程（）.

(A) 只能确定一个具有连续偏导数的隐函数 $z = z(x, y)$

(B) 可确定两个具有连续偏导数的隐函数 $y = y(x, z)$ 和 $z = z(x, y)$

(C) 可确定两个具有连续偏导数的隐函数 $x = x(y, z)$ 和 $z = z(x, y)$

(D) 可确定两个具有连续偏导数的隐函数 $x = x(y, z)$ 和 $y = y(x, z)$

【答案】(D)

【解析】

令 $F(x,y,z) = xy - z\ln y + e^{xz} - 1$ 。在(0,1,1)处， $F = 0$ ，且 $F_{x} = 2$ ， $F_{y} = -1$ ， $F_{z} = 0$ 由隐函数存在定理，分别以 $x$ 、 $y$ 为因变量，可确定具有连续偏导数的隐函数 $x = x(y,z)$ 和 $y = y(x,z)$ 故答案选（D）.

## 八、$f_{xy} = f_{yx}$

$f(x,y)$ 满足二阶混合偏导数连续时，满足 $f_{xy}=f_{yx}$

例、【2020数一第12题】设函数 $f(x,y)=\int_{0}^{xy}e^{xt^{2}}dt$ ，则 $\left.\frac{\partial^{2}f}{\partial x\partial y}\right|_{(1,1)}=$ \_\_\_\_.

【答案】 $4 e$

【解析】

由已知条件 $f(x,y) = \int_0^{xy}e^{xt^2}dt$ ，先对 $y$ 求偏导.

由变上限积分求导公式， $\frac{\partial f}{\partial y} = e^{x(xy)^2}\cdot \frac{\partial(xy)}{\partial y} = xe^{x^3y^2}$

再对 $x$ 求偏导， $\frac{\partial^2f}{\partial x\partial y} = \frac{\partial}{\partial x}\Big(xe^{x^3y^2}\Big) = e^{x^3y^2} + xe^{x^3y^2}\cdot 3x^2y^2 = e^{x^3y^2} + 3x^3y^2e^{x^3y^2}.$

当 $x = 1, y = 1$ 时， $\frac{\partial^2f}{\partial x\partial y}\Big|_{(1,1)} = e + 3e = 4e.$

例、【2026 数一第 18 题】设函数 $f(u)$ 在区间 $(0, +\infty)$ 内具有 3 阶连续导数，且存在可微函数 $F(x, y)$ ，使得 $dF(x, y) = \frac{f(xy)}{x^2y} dx + \frac{f''(xy)}{xy^2} dy (xy > 0)$ .

(1) 证明: $\frac{f''(u)}{u} - \frac{f(u)}{u} = C$ , $C$ 为常数.

(2) 设 $f(1)=1$ ， $f'(1)=-1$ ， $f''(1)=0$ ，求 $f(u)$ 的表达式.

## 【解析】

（1）由全微分形式的唯一性可知 $F_{x} = \frac{f(xy)}{x^{2}y}$ ， $F_{y} = \frac{f''(xy)}{xy^{2}}$ .

因为 $f(u)$ 在 $(0, +\infty)$ 内具有3阶连续导数，所以当 $xy > 0$ 时， $F_{xy}$ 与 $F_{yx}$ 连续，且 $F_{xy} = F_{yx}$ ，

分别求偏导得 $F_{xy} = \frac{xyf'(xy) - f(xy)}{x^2y^2}$ ， $F_{yx} = \frac{xyf'''(xy) - f''(xy)}{x^2y^2}$ ，

所以 $\frac{xyf'(xy) - f(xy)}{x^2y^2} = \frac{xyf'''(xy) - f''(xy)}{x^2y^2}$ .

令 u = xy，则 $\frac{uf'(u) - f(u)}{u^{2}} = \frac{uf'''(u) - f''(u)}{u^{2}}$ ,

注意到 $\left[\frac{f''(u)}{u} -\frac{f(u)}{u}\right]' = \frac{uf'''(u) - f''(u)}{u^2} -\frac{uf'(u) - f(u)}{u^2} = 0$

因此 $\frac{f''(u)}{u} -\frac{f(u)}{u} = C$ ，其中 $C$ 为常数.

(2) 由 $f(1) = 1, f''(1) = 0$ ，代入 $\frac{f''(u)}{u} - \frac{f(u)}{u} = C$ ，得 $C = -1$ ，

所以 $f''(u)-f(u)=-u$ ，对应齐次方程为 $f''(u)-f(u)=0$ ，

特征方程为 $r^2 - 1 = 0$ ，解得 $r = \pm 1$ ，所以齐次方程通解为 $f_h(u) = C_1 e^u + C_2 e^{-u}$ .

对于非齐次方程 $f''(u) - f(u) = -u$ ，设特解为 $f_p(u) = Au + B$ ，代入得 $-Au - B = -u$ ，所以 $A = 1, B = 0$ ，因此 $f(u) = u + C_1e^u + C_2e^{-u}$ .

由 $f(1) = 1, f'(1) = -1$ ，得 $C_1e + C_2e^{-1} = 0$ ， $C_1e - C_2e^{-1} = -2$ ，

解得 $C_1 = -e^{-1}, C_2 = e$ ，所以 $f(u) = u - e^{u - 1} + e^{1 - u}$ ，即 $f(u) = u + e^{1 - u} - e^{u - 1}$ .

## 九、无条件极值 $AC - B^{2} = 0$

当无条件极值的判定法失效时（ $f(x, y)$ 为抽象函数或者 $AC - B^2 = 0$ ），要判断 $(x_0, y_0)$ 是否为极值点，咱们需要回归定义.

(1) 要说明 $\left(x_{0}, y_{0}\right)$ 是极值点，往往需要通过放缩来证；

(2) 要说明 $(x_0, y_0)$ 不是极值点，

在 $(x_0, y_0)$ 的去心邻域内找点，分别大于 $f(x_0, y_0)$ 和小于 $f(x_0, y_0)$ .

以点 $(0, 0)$ 为例，咱们一般从这8个里取，

$$
(\delta , 0), (- \delta , 0), (0, \delta), (0, - \delta), (\delta , \delta), (\delta , - \delta), (- \delta , \delta), (- \delta , - \delta).
$$

例、若函数 $f(x, y)$ 在点 $(0, 0)$ 的邻域内连续，且 $\lim_{\substack{x \to 0 \\ y \to 0}} \frac{f(x, y) - xy}{x^2 + y^2} = 1$ ，则 $(0, 0)$ 是否为 $f(x, y)$ 的极值点？

## 【解析】

由 $\lim_{\substack{x\to 0\\ y\to 0}}\frac{f(x,y) - xy}{x^2 + y^2} = 1$ ，可得 $f(x,y) = x^{2} + y^{2} + xy + o(x^{2} + y^{2})$

由基本不等式 $x^{2} + y^{2}\geq 2|xy|$ ，当且仅当 $\left|x\right| = \left|y\right|$ 时，等号成立.

当 $(x, y) \neq (0, 0)$ 时， $f(x, y) = x^2 + y^2 + xy + o(x^2 + y^2) > 2|xy| + xy \geq |xy| \geq 0$

又 $f(0,0) = 0$ ，因此在点 $(0,0)$ 的去心邻域内，均满足 $f(x,y) > f(0,0)$ ，点 $(0,0)$ 为 $f(x,y)$ 的极小值点.

例、(2023 数一 18) 求函数 $f(x, y) = (y - x^2)(y - x^3)$ 的极值.

## 【解析】

由 $f(x,y) = (y - x^2)(y - x^3)$ ，求一阶偏导：

$$
f _ {x} = - 2 x \left(y - x ^ {3}\right) - 3 x ^ {2} \left(y - x ^ {2}\right) = x \left(5 x ^ {3} - 3 x y - 2 y\right)
$$

$$
f _ {y} = y - x ^ {3} + y - x ^ {2} = 2 y - x ^ {2} - x ^ {3}.
$$

令 $f_{x} = 0$ ， $f_{y} = 0$ .由 $f_{y} = 0$ ，得 $y = \frac{x^2 + x^3}{2}$ .代入 $f_{x} = 0$ ，得 $x^{3}(3x - 2)(x - 1) = 0$

所以驻点为 $(0,0)$ ， $(1,1)$ ， $\left(\frac{2}{3},\frac{10}{27}\right)$

$$
A = f _ {x x} = 2 0 x ^ {3} - 2 y - 6 x y, B = f _ {x y} = - 2 x - 3 x ^ {2}, C = f _ {y y} = 2
$$

在 $(0,0)$ 处， $A = 0$ ， $B = 0$ ， $C = 2$ ，所以 $AC - B^{2} = 0$ ，二阶判别法不能判断.

取 $y = 0$ ，则 $f(x,0) = x^5$ ，当 $x > 0$ 且充分接近0时， $f(x,0) > 0 = f(0,0)$

当 $x < 0$ 且充分接近0时， $f(x,0) < 0 = f(0,0)$ ，所以 $(0,0)$ 不是极值点.

在 $(1,1)$ 处， $A = 12$ ， $B = -5$ ， $C = 2$ ，所以 $AC - B^{2} = 12\times 2 - (-5)^{2} = -1 <   0$ ，因此 $(1,1)$ 不是极值点.  
在 $\left(\frac{2}{3},\frac{10}{27}\right)$ 处， $A = \frac{100}{27}$ ， $B = -\frac{8}{3}$ ， $C = 2$ ，所以 $AC - B^{2} = \frac{100}{27}\times 2 - \left(-\frac{8}{3}\right)^{2} = \frac{8}{27} >0$ ，且 $A > 0$ ，  
因此 $\left(\frac{2}{3},\frac{10}{27}\right)$ 为极小值点，极小值为 $f\left(\frac{2}{3},\frac{10}{27}\right) = \left(\frac{10}{27} -\frac{4}{9}\right)\left(\frac{10}{27} -\frac{8}{27}\right) = -\frac{2}{27}\cdot \frac{2}{27} = -\frac{4}{729}.$

# 十、二重积分中值定理

设函数 $f(x, y)$ 在有界闭区域 $D$ 上连续， $S_{D}$ 为区域 $D$ 的面积，

则在区域 $D$ 上至少存在一点 $(\xi, \eta)$ ，使得 $\iint_{D} f(x, y) d\sigma = f(\xi, \eta) \cdot S_D, (\xi, \eta) \in D$ .

  

例、设函数 $f(x,y)$ 在点 $(0,0)$ 的某个邻域内连续， $h(x)$ 具有连续的导函数，且 $h(0) = 0, h'(0) = 2$ ，其中区域 $D_R = \{(x,y) | x^2 + y^2 \leq R^2\}$ ，则极限 $\lim_{R \to 0^+} \frac{\iint_{D_R} f(x,y) \, dx \, dy}{h(R^2)} = (\quad)$ .

(A) $f(0,0)$ (B) $\frac{1}{2} f(0,0)$ (C) $\pi f(0,0)$ (D) $\frac{\pi}{2} f(0,0)$

【答案】(D)

【解析】

由二重积分中值定理， $\lim_{R\to 0^{+}}\frac{\iint\limits_{D_R}f(x,y)dxdy}{h(R^2)} = \lim_{R\to 0^{+}}\frac{f(\xi,\eta)\cdot S_{D_R}}{h(R^2)},(\xi ,\eta)\in D_R.$

圆盘面积为 $\pi R^2$ ，当 $R$ 趋于 0 时，该点也趋于原点，故相应的函数值趋于 $f(0,0)$ .

$$
\lim _ {R \rightarrow 0 ^ {+}} \frac {\iint_ {D _ {R}} f (x , y) d x d y}{h \left(R ^ {2}\right)} = \lim _ {R \rightarrow 0 ^ {+}} \frac {f (0 , 0) \cdot \pi R ^ {2}}{h \left(R ^ {2}\right)} = \lim _ {R \rightarrow 0 ^ {+}} \frac {f (0 , 0) \cdot \pi}{\frac {h \left(R ^ {2}\right)}{R ^ {2}}}.
$$

由 $h(0) = 0$ 、 $h^{\prime}(0) = 2$ ，按导数定义， $\lim_{R\to 0^{+}}\frac{h(R^2)}{R^2} = \lim_{R\to 0^{+}}\frac{h(R^2) - h(0)}{R^2} = 2.$ 因此原极限为 $\frac{\pi}{2} f(0,0)$ ，故答案选（D）.

## 十一、轮换对称性的判断方法

## 根据区域边界的表达式可确定是否具备轮换对称性！

## (1) 二重积分

根据区域的表达式，若 $(x,y)\in D$ ，且 $(y,x)\in D$ ，则满足 $\iint_{D}f(x,y)d\sigma = \iint_{D}f(y,x)d\sigma .$

## (2) 三重积分

根据区域的表达式，若 $(x, y, z) \in \Omega$ ，且 $(y, x, z) \in \Omega$ ，则满足 $\iiint_{\Omega} f(x, y, z) dV = \iiint_{\Omega} f(y, x, z) dV$ 其余类似.

## (3) 第一型曲线积分

对于平面曲线 $L$ ，根据曲线的表达式，若 $(x,y)\in L$ ，且 $(y,x)\in L$ ，则满足 $\int_L f(x,y)ds = \int_L f(y,x)ds.$ 对于空间曲线 $L$ ，根据曲线的表达式，

若 $(x, y, z) \in L$ ，且 $(y, x, z) \in L$ ，则满足 $\int_{L} f(x, y, z) ds = \int_{L} f(y, x, z) ds$ ，其余类似.

## (4) 第一型曲面积分

对于曲面 $\Sigma$ ，根据曲面的表达式，

若 $(x, y, z) \in \Sigma$ ，且 $(y, x, z) \in \Sigma$ ，则满足 $\iint_{\Sigma} f(x, y, z) dS = \iint_{\Sigma} f(y, x, z) dS$ ，其余类似.

例、【2024 数二 17 / 数三 17】设平面有界区域 D 位于第一象限，由曲线 $xy = \frac{1}{3}$ ，xy = 3 与直线 $y = \frac{1}{3}x$ ，y = 3x 围成，计算 $\iint_{D}(1 + x - y)\mathrm{d}x\mathrm{d}y$ .

## 【解析】

如图，积分区域的图像关于 $y = x$ 对称，

![](assets/gaoshu-05.jpg)

由轮换对称性可得， $\iint_{D}\bigl (1 + x - y\bigr)\mathrm{d}x\mathrm{d}y = \iint_{D}\bigl (1 + y - x\bigr)\mathrm{d}x\mathrm{d}y$

故 $\iint_{D}\bigl (1 + x - y\bigr)\mathrm{d}x\mathrm{d}y = \frac{1}{2}\left(\iint_{D}\bigl (1 + x - y\bigr)\mathrm{d}x\mathrm{d}y + \iint_{D}\bigl (1 + y - x\bigr)\mathrm{d}x\mathrm{d}y\right) = \iint_{D}1\mathrm{d}x\mathrm{d}y,$

$$
\begin{array}{r l} & {\text {即}    \iint_ {D} 1 \mathrm{d} x \mathrm{d} y = \int_ {\frac {1}{3}} ^ {1} \left(3 x - \frac {1}{3 x}\right) \mathrm{d} x + \int_ {1} ^ {3} \left(\frac {3}{x} - \frac {x}{3}\right) \mathrm{d} x = \frac {4}{3} - \frac {1}{3} \ln 3 + 3 \ln 3 - \frac {4}{3}} \\ & {\qquad = \frac {8}{3} \ln 3.} \end{array}
$$

例、【2025 数三 19】已知平面有界区域 $D = \left\{ (x, y) \mid y^2 \leq x, x^2 \leq y \right\}$ ，计算二重积分 $\iint_{D} (x - y + 1)^2 dx dy$ 。

【解析】

![](assets/gaoshu-06.jpg)

由区域条件 $y^{2} \leq x, x^{2} \leq y$ 可知 $x \geq 0, y \geq 0$ ，又由 $x^{2} \leq y \leq \sqrt{x}$ 可得 $0 \leq x \leq 1$

因此区域 $D$ 可写为 $D = \left\{(x,y) | 0 \leq x \leq 1, x^2 \leq y \leq \sqrt{x}\right\}$ ,

区域 $D$ 关于直线 $y = x$ 对称，

原积分记为 I，则 $I=\iint_{D}(x-y+1)^{2}dxdy$ ，

展开得 $I = \iint_{D}\left[\left(x - y\right)^{2} + 2(x - y) + 1\right]dxdy$

由于区域 $D$ 关于 $y = x$ 对称，而函数 $x - y$ 在交换 $x, y$ 后变为其相反数，因此 $\iint_{D} (x - y) dx dy = 0$

所以 $I = \iint_{D}\left[\left(x - y\right)^{2} + 1\right]dxdy = \int_{0}^{1}dx\int_{x^{2}}^{\sqrt{x}}\left(x^{2} - 2xy + y^{2} + 1\right)dy$

$$
I = \int_ {0} ^ {1} \left[ x ^ {2} y - x y ^ {2} + \frac {1}{3} y ^ {3} + y \right] _ {y = x ^ {2}} ^ {y = \sqrt {x}} d x = \int_ {0} ^ {1} \left(x ^ {\frac {5}{2}} - 2 x ^ {2} + \frac {1}{3} x ^ {\frac {3}{2}} + x ^ {\frac {1}{2}} - x ^ {4} + x ^ {5} - \frac {1}{3} x ^ {6}\right) d x,
$$

所以 $I = \frac{2}{7} -\frac{2}{3} +\frac{2}{15} +\frac{2}{3} -\frac{1}{5} +\frac{1}{6} -\frac{1}{21} = \frac{71}{210}.$

例、【2015数一12】

设 $\Omega$ 是由平面 $x + y + z = 1$ 与三个坐标平面所围成的空间区域，则 $\iiint_{\Omega}(x + 2y + 3z)\mathrm{d}x\mathrm{d}y\mathrm{d}z =$

【答案】 $\frac{1}{4}$

【解析】

由于积分区域 $\Omega$ 由三个坐标平面和 $x + y + z = 1$ 所围成，

因此区域关于 $x, y, z$ 三个变量具有对称性，

所以 $\iiint_{\Omega} x dV = \iiint_{\Omega} y dV = \iiint_{\Omega} z dV$

原积分为 $I=\iiint_{\Omega}(x+2y+3z)dV$

![](assets/gaoshu-07.jpg)

因此 $I = 6\iiint_{\Omega}zdV$

将区域沿 $z$ 方向投影到 $xy$ 平面，

当 $0 \leq z \leq 1$ 时，截面区域满足 $x + y \leq 1 - z$

![](assets/gaoshu-08.jpg)

其面积为 $S_{z} = \frac{1}{2}\big(1 - z\big)^{2}$

$$
I = 6 \int_ {0} ^ {1} z \cdot \frac {1}{2} (1 - z) ^ {2} d z = 3 \int_ {0} ^ {1} z (1 - 2 z + z ^ {2}) d z = 3 \int_ {0} ^ {1} (z - 2 z ^ {2} + z ^ {3}) d z = 3 \left(\frac {1}{2} - \frac {2}{3} + \frac {1}{4}\right) = \frac {1}{4}
$$

故 $\iiint_{\Omega}(x + 2y + 3z)dxdydz = \frac{1}{4}$ .

例、【2018数一12】

设 L 为球面 $x^{2} + y^{2} + z^{2} = 1$ 与平面 $x + y + z = 0$ 的交线，则 $\oint_{L} xy ds =$ \_\_\_\_ .

【答案】 $-\frac{\pi}{3}$

【解析】

![](assets/gaoshu-09.jpg)

设 $I = \oint_{L} xy ds$ . 曲线 $L$ 由 $\left\{ \begin{array}{l} x^2 + y^2 + z^2 = 1, \\ x + y + z = 0 \end{array} \right.$ 确定. 由轮换对称性, $\oint_{L} xy ds = \oint_{L} yz ds = \oint_{L} zx ds$ .

于是 $3I = \oint_{L}(xy + yz + zx)ds.$

又由恒等式 $(x + y + z)^2 = x^2 +y^2 +z^2 +2(xy + yz + zx),$

而在曲线 $L$ 上有 $x + y + z = 0, x^2 + y^2 + z^2 = 1$ ,

故 $0 = 1 + 2(xy + yz + zx)$ ，即 $xy + yz + zx = -\frac{1}{2}$

因此 $3I = \oint_{L}\left(-\frac{1}{2}\right)ds = -\frac{1}{2}\oint_{L}ds = -\frac{1}{2} l_{L}$ ，其中 $l_{L}$ 为曲线 $L$ 的长度，所以 $I = -\frac{1}{6} l_{L}$ .

下面求 $l_{L}$ ：平面 $x + y + z = 0$ 通过球心 $O(0,0,0)$ ，因此它与单位球面 $x^{2} + y^{2} + z^{2} = 1$ 的交线 $L$ 是球面上的一个大圆，其半径为1，故 $l_{L} = 2\pi$

于是 $I = -\frac{1}{6} \cdot 2\pi = -\frac{\pi}{3}$ . 因此 $\oint_{L} xy ds = -\frac{\pi}{3}$ .

## 十二、积分的几何与物理应用

<table><tr><td>年份</td><td>数学一</td><td>数学二</td><td>数学三</td></tr><tr><td>2015</td><td>围成区域的面积-10分</td><td>旋转体体积-10分</td><td>围成区域的面积-10分</td></tr><tr><td>2016</td><td>-</td><td>旋转体体积和表面积-11分</td><td>-</td></tr><tr><td>2017</td><td>曲面薄片质量-10分</td><td>-</td><td>-</td></tr><tr><td>2018</td><td>-</td><td>围成区域的面积-11分</td><td>-</td></tr><tr><td>2019</td><td>围成区域的面积-10分
形心-10分
空间曲面的面积-10分</td><td>弧长-4分
旋转体体积-10分
围成区域的面积-10分</td><td>旋转体体积-10分
围成区域的面积-10分</td></tr><tr><td>2020</td><td>-</td><td>水压-4分
旋转体体积-10分</td><td>旋转体体积-4分</td></tr><tr><td>2021</td><td>-</td><td>弧长+旋转体侧面积-12分</td><td>旋转体体积-5分</td></tr><tr><td>2022</td><td>-</td><td>极坐标下围成区域的面积-5分
弧长-12分</td><td>-</td></tr><tr><td>2023</td><td>-</td><td>弧长-5分
围成区域面积+旋转体体积-12分</td><td>围成区域面积+旋转体体积-12分</td></tr><tr><td>2024</td><td>-</td><td>旋转体体积-12分</td><td>围成区域的面积-12分</td></tr><tr><td>2025</td><td>-</td><td>克服引力做功-5分</td><td>-</td></tr><tr><td>2026</td><td>-</td><td>引力-5分
旋转体体积-12分</td><td>-</td></tr></table>

\- 几何应用，数一留意空间曲面面积，数二留意弧长、侧面积，

数三留意区域面积与旋转体体积.

\- 物理应用，数一与数二留意形心和质心.

  

## (1) 平面曲线的弧长

① 直角坐标系：设光滑曲线 $y = y(x) (a \leq x \leq b)$ ，弧长 $s = \int_{a}^{b} \sqrt{1 + (y')^2} dx$ ；

② 参数方程：设光滑曲线 $C$ 由 $\left\{ \begin{array}{l} x = x(t), \\ y = y(t) \end{array} \right.$ ( $a \leq t \leq b$ ) 给定，弧长 $s = \int_{a}^{b} \sqrt{\left[x'(t)\right]^2 + \left[y'(t)\right]^2} dt$ ；

③ 极坐标系：设光滑曲线， $r = r(\theta)$ （ $a \leq \theta \leq b$ ），弧长 $s = \int_{a}^{b} \sqrt{r^2 + (r')^2} d\theta$ .

## (2) 旋转体侧面积

若平面图形由 $y = f(x)$ 与直线 $x = a$ ， $x = b$ 和 $x$ 轴围成，则图形绕 $x$ 轴旋转所生成的旋转体的侧面积为 $S = \int_{a}^{b} 2\pi |f(x)| \sqrt{1 + [f'(x)]^2} dx$ .

## (3) 空间曲面的面积（仅数一）

① 曲面 $\Sigma$ 的方程为 $z = f(x, y)$ ，曲面面积 $S_{\Sigma} = \iint_{\Sigma} dS = \iint_{D} \sqrt{\left(z_x\right)^2 + \left(z_y\right)^2 + 1} dx dy$ .

② 曲面 $\Sigma$ 的方程为 $F(x, y, z) = 0$ ，曲面面积 $S_{\Sigma} = \iint_{\Sigma} dS = \iint_{D} \sqrt{\left(\frac{F_x}{F_z}\right)^2 + \left(\frac{F_y}{F_z}\right)^2 + 1} dx dy$ .

## (4) 形心与质心（数一&数二）

① 一维质心： $\overline{x} = \frac{\int_{a}^{b}x\rho(x)dx}{\int_{a}^{b}\rho(x)dx}$

![](assets/gaoshu-10.jpg)

② 二维质心： $\left(\overline{x},\overline{y}\right) = \left(\frac{\iint_{D}x\cdot\rho(x,y)d\sigma}{\iint_{D}\rho(x,y)d\sigma},\frac{\iint_{D}y\cdot\rho(x,y)d\sigma}{\iint_{D}\rho(x,y)d\sigma}\right).$

![](assets/gaoshu-11.jpg)

【注】当 $\rho (x,y) = 1$ 时， $(\overline{x},\overline{y})$ 称为形心.

③ 三维质点（仅数一）

$$
(\bar {x}, \bar {y}, \bar {z}) = \left(\frac {\iiint_ {\Omega} x \cdot \rho (x , y , z) d V}{\iiint_ {\Omega} \rho (x , y , z) d V}, \frac {\iiint_ {\Omega} y \cdot \rho (x , y , z) d V}{\iiint_ {\Omega} \rho (x , y , z) d V}, \frac {\iiint_ {\Omega} z \cdot \rho (x , y , z) d V}{\iiint_ {\Omega} \rho (x , y , z) d V}\right).
$$

![](assets/gaoshu-12.jpg)

【注】当 $\rho(x,y,z)=1$ 时， $(\overline{x},\overline{y},\overline{z})$ 称为形心.

## (4) 转动惯量（仅数一）【超级冷门的考点，考前看一眼即可】

① 设平面曲线 L 的线密度为 $\rho(x,y)$ ， $\rho(x,y)$ 连续，

记曲线 L 对 x 轴、y 轴、原点的转动惯量为 $I_{x}, I_{y}, I_{O}$ ,

则 $I_{x} = \int_{L}y^{2}\rho (x,y)ds,I_{y} = \int_{L}x^{2}\rho (x,y)ds,I_{O} = \int_{L}\left(x^{2} + y^{2}\right)\rho (x,y)ds.$

【注】空间曲线 L 的转动惯量计算方式类似.

② 设平面区域 $D$ 的面密度为 $\rho(x, y)$ ， $\rho(x, y)$ 连续，记区域 $D$ 对 $x$ 轴、 $y$ 轴、原点的转动惯量为 $I_x, I_y, I_O$ ，则 $I_x = \iint_{D} y^2 \rho(x, y) d\sigma, I_y = \iint_{D} x^2 \rho(x, y) d\sigma, I_O = \iint_{D} (x^2 + y^2) \rho(x, y) d\sigma$ .

【注】空间立体 $\Omega$ 的转动惯量计算方式类似.

③ 设空间曲面 $\Sigma$ 的面密度为 $\rho(x, y, z)$ , $\rho(x, y, z)$ 连续, 记曲面 $\Sigma$ 对 $x$ 轴、 $y$ 轴、 $z$ 轴、原点的转动惯量为 $I_x, I_y, I_z, I_O$ , 则:

$$
I _ {x} = \iint_ {\Sigma} \left(y ^ {2} + z ^ {2}\right) \rho (x, y, z) d S, I _ {y} = \iint_ {\Sigma} \left(x ^ {2} + z ^ {2}\right) \rho (x, y, z) d S, I _ {z} = \iint_ {\Sigma} \left(x ^ {2} + y ^ {2}\right) \rho (x, y, z) d S,
$$

$$
I _ {O} = \iint_ {\Sigma} \left(x ^ {2} + y ^ {2} + z ^ {2}\right) \rho (x, y, z) d S.
$$

## 十三、幂级数求和（数一&数三）

## 【幂级数求和总结】

(1) 逐项求导、积分化等比级数

(2) 套常见函数的麦克劳林公式

常见的标志：级数的通项里出现阶乘.

此类问题会用到的麦克劳林公式往往是 $e^x, \sin x, \cos x$ 的展开式.

① $e^{x}=1+x+\frac{x^{2}}{2!}+\frac{x^{3}}{3!}+\cdots+\frac{x^{n}}{n!}+\ldots=\sum_{n=0}^{\infty}\frac{x^{n}}{n!}$ ;

② $\sin x = x - \frac{x^3}{3!} +\frac{x^5}{5!} -\dots +(-1)^n\frac{x^{2n + 1}}{(2n + 1)!} +\ldots = \sum_{n = 0}^{\infty}(-1)^n\frac{x^{2n + 1}}{(2n + 1)!};$

③ $\cos x = 1 - \frac{x^{2}}{2!} + \frac{x^{4}}{4!} - \cdots + (-1)^{n} \frac{x^{2n}}{(2n)!} + \ldots = \sum_{n=0}^{\infty} (-1)^{n} \frac{x^{2n}}{(2n)!}$ .

(3) 凑微分方程

【注】求和符号 $\Sigma$ 变形的两个注意事项：

① $\sum_{n=0}^{\infty} a_n x^n$ 求导务必关注首项是否为常数；

② 变形规则：内加外减，内减外加， $\sum_{n = 1}^{\infty}a_n = \sum_{n = 0}^{\infty}a_{n + 1} = \sum_{n = 2}^{\infty}a_{n - 1}$

例、【2018数一3】 $\sum_{n = 0}^{\infty}\left(-1\right)^{n}\frac{2n + 3}{(2n + 1)!} = ()$

(A) $\sin 1 + \cos 1$

(B) $2 \sin 1 + \cos 1$

(C) $2 \sin 1 + 2 \cos 1$

(D) $2 \sin 1 + 3 \cos 1$

【答案】(B)

【解析】

$$
\begin{array}{r l} \sum_ {n = 0} ^ {\infty} (- 1) ^ {n} \frac {2 n + 3}{(2 n + 1) !} & = \sum_ {n = 0} ^ {\infty} (- 1) ^ {n} \frac {2 n + 1}{(2 n + 1) !} + \sum_ {n = 0} ^ {\infty} (- 1) ^ {n} \frac {2}{(2 n + 1) !} \\ & = \sum_ {n = 0} ^ {\infty} (- 1) ^ {n} \frac {1}{(2 n) !} + \sum_ {n = 0} ^ {\infty} (- 1) ^ {n} \frac {2}{(2 n + 1) !} = 2 \sin 1 + \cos 1, \end{array}
$$

故答案选（B）.

例、(2013 数一 16)

设数列 $\{a_{n}\}$ 满足条件： $a_0 = 3$ ， $a_1 = 1$ ， $a_{n - 2} - n(n - 1)a_n = 0(n\geq 2)$ ， $S(x)$ 是幂级数 $\sum_{n = 0}^{\infty}a_nx^n$ 的和函数.

(1) 证明: $S''(x) - S(x) = 0$ ;

(2) 求 $S(x)$ 的表达式.

【解析】

(1) n 为偶数时， $a_{0}=3, a_{2}=\frac{1}{2\times1}\cdot3, a_{4}=\frac{1}{4\times3}\cdot a_{2}=\frac{1}{4!}\cdot3, \cdots, a_{n}=\frac{1}{n!}\cdot3$

n 为奇数时， $a_{1}=1,\ a_{3}=\frac{1}{3\times2},\ a_{5}=\frac{1}{5\times4}\cdot a_{3}=\frac{1}{5!},\ \cdots\cdots,\ a_{n}=\frac{1}{n!}$

即 $a_{2n} = \frac{3}{(2n)!}$ ， $a_{2n + 1} = \frac{1}{(2n + 1)!}$ ，所以 $\sum_{n = 0}^{\infty}a_nx^n$ 的收敛半径为 $+\infty$

因为 $S(x) = \sum_{n=0}^{\infty} a_n x^n$ ，所以 $S'(x) = \sum_{n=1}^{\infty} n a_n x^{n-1}$ ， $S''(x) = \sum_{n=2}^{\infty} n(n-1) a_n x^{n-2}$ .

由于 $a_{n - 2} - n(n - 1)a_n = 0$ ，所以 $S''(x) = \sum_{n = 2}^{\infty}a_{n - 2}x^{n - 2} = \sum_{n = 0}^{\infty}a_nx^n$ ，故 $S''(x) - S(x) = 0$

(2) 齐次微分方程 $S''(x)-S(x)=0$ 的特征方程为 $\lambda^{2}-1=0$

特征根为1和-1，通解为 $S(x) = C_1\mathrm{e}^x +C_2\mathrm{e}^{-x}$ ，即 $S^{\prime}(x) = C_{1}e^{x} - C_{2}e^{-x}$

由 $S(0) = a_0 = 3$ ， $S^{\prime}(0) = a_{1} = 1$ ，得 $\left\{ \begin{array}{l}C_1 + C_2 = 3,\\ C_1 - C_2 = 1, \end{array} \right.$ 解得 $C_1 = 2,C_2 = 1$ ，所以 $S(x) = 2\mathrm{e}^{x} + \mathrm{e}^{-x}$

# 十四、傅里叶级数（仅数一）

## - 留意，目前是真爱考，但考前再记就好！

## 1、傅里叶级数的定义

形如 $f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty}\left(a_n \cos nx + b_n \sin nx\right)$ 的函数项级数称为傅里叶级数，

其中 $a_0 = \frac{1}{\pi}\int_{-\pi}^{\pi}f(x)dx$ ， $a_{n} = \frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\cos nx dx$ ， $b_{n} = \frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\sin nx dx$ ：

  

## 2、狄利克雷收敛定理

若 $f(x)$ 是周期为 $2 \pi$ 的周期函数，如果它满足：

(1) 在一个周期内连续或只有有限个第一类间断点,

(2) 在一个周期内至多只有有限个极值点,

则称 $f(x)$ 的傅里叶级数收敛，级数的和函数为 $S(x) = \left\{ \begin{array}{ll} & f(x), & x\text{为} f(x)\text{的连续点},\\ & \frac{1}{2}\Big[f\Big(x^{-}\Big) + f\Big(x^{+}\Big)\Big], & x\text{为} f(x)\text{的间断点}. \end{array} \right.$

## 3、正弦级数和余弦级数

（1）若 $f(x)$ 在 $[- \pi, \pi]$ 是奇函数，则 $a_{n} = 0$ ， $f(x) \sim \sum_{n=1}^{\infty} b_{n} \sin nx$ ；

(2) 若 $f(x)$ 在 $[- \pi, \pi]$ 是偶函数，则 $b_{n} = 0$ ， $f(x) \sim \frac{a_{0}}{2} + \sum_{n=1}^{\infty} a_{n} \cos nx$ .

## 4、周期为 $2l$ 的函数的傅里叶展开

$f(x)$ 是定义在 $[-l,l]$ 上的可积函数，则 $f(x)\sim \frac{a_0}{2} +\sum_{n = 1}^{\infty}\left[a_n\cos \left(\frac{n\pi}{l} x\right) + b_n\sin \left(\frac{n\pi}{l} x\right)\right],$

其中 $a_0 = \frac{1}{l}\int_{-l}^{l}f(x)dx$ ， $a_{n} = \frac{1}{l}\int_{-l}^{l}f(x)\cos \left(\frac{n\pi}{l} x\right)dx$ ， $b_{n} = \frac{1}{l}\int_{-l}^{l}f(x)\sin \left(\frac{n\pi}{l} x\right)dx$

# 十五、空间解几（仅数一）

## (1) 向量的混合积运算

若 $\boldsymbol{a}=(x_{1},y_{1},z_{1}),\boldsymbol{b}=(x_{2},y_{2},z_{2}),\boldsymbol{c}=(x_{3},y_{3},z_{3})$

则 $[a, b, c]$ 或 $(a \times b) \cdot c$ 为向量 $a, b, c$ 的混合积，表示为 $\left| \begin{array}{lll} x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \\ x_3 & y_3 & z_3 \end{array} \right|$ .

## (2) 点到平面、点到直线的距离

① 点 $P(x_0, y_0, z_0)$ 到平面 $Ax + By + Cz + D = 0$ 的距离 $d = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}$ .

② 点 $P(x_{1},y_{1},z_{1})$ 到直线 $\frac{x-x_{0}}{m}=\frac{y-y_{0}}{n}=\frac{z-z_{0}}{p}$ 的距离为 $\frac{1}{\sqrt{m^{2}+n^{2}+p^{2}}}$ $\left|\begin{matrix} i & j & k \\ x_{1}-x_{0} & y_{1}-y_{0} & z_{1}-z_{0} \\ m & n & p \end{matrix}\right|$ .

![](assets/gaoshu-13.jpg)

$$
d = \left\| \overrightarrow {A P} \right\| \sin \theta = \frac {\left\| \overrightarrow {A P} \times \vec {n} \right\|}{\left\| \vec {n} \right\|}
$$

θ: $\overrightarrow{AP}$ 与 $\vec{n}$ 的夹角 $P(x,y,z)$ : 空间一点
L: 空间直线, 方向向量为 $\vec{n}$ $A(x_{0},y_{0},z_{0})$ : 直线 L 上一点
d: 点 P 到直线 L 的距离

  

③ 平面 $Ax + By + Cz + D_{1} = 0$ 与 $Ax + By + Cz + D_{2} = 0$ 的距离为 $d = \frac{|D_1 - D_2|}{\sqrt{A^2 + B^2 + C^2}}$

## (3) 空间曲线的切线与法平面

① 参数方程表示的曲线 $\left\{\begin{aligned}x&=x(t),\\ y&=y(t),\\ z&=z(t).\end{aligned}\right.$

  

点 $P_{0}(x_{0},y_{0},z_{0})$ 处的切向量 $\pmb {\tau} = (x^{\prime}(t_{0}),y^{\prime}(t_{0}),z^{\prime}(t_{0}))$

切线方程为 $\frac{x - x_0}{x'(t_0)} = \frac{y - y_0}{y'(t_0)} = \frac{z - z_0}{z'(t_0)}$ ；法平面方程为 $x'(t_0)(x - x_0) + y'(t_0)(y - y_0) + z'(t_0)(z - z_0) = 0$ 。

② 方程组表示的曲线 $\left\{\begin{aligned}F(x,y,z)&=0,\\ G(x,y,z)&=0.\end{aligned}\right.$

将 $x$ 看成参数 $\left\{ \begin{array}{l} x = x, \\ y = y(x), \\ z = z(x), \end{array} \right.$ 用隐函数求导法则求出 $y'(x_0), z'(x_0)$ ，

则点 $P_{0}(x_{0},y_{0},z_{0})$ 处的切向量 $\pmb {\tau} = (1,y^{\prime}(x_0),z^{\prime}(x_0)).$

切线方程为 $\frac{x - x_0}{1} = \frac{y - y_0}{y'(x_0)} = \frac{z - z_0}{z'(x_0)}$ ；法平面方程为 $(x - x_0) + y'(x_0)(y - y_0) + z'(x_0)(z - z_0) = 0.$

## (4) 空间曲面的切平面与法线

① 一般曲面 $z = f(x, y)$

点 $P_0(x_0,y_0,z_0)$ 处的法向量 $\pmb {n} = \pm \left(f_x\left(x_0,y_0\right),f_y\left(x_0,y_0\right), - 1\right)$

  

切平面方程为 $f_{x}(x_{0},y_{0})(x - x_{0}) + f_{y}(x_{0},y_{0})(y - y_{0}) - (z - z_{0}) = 0$

法线方程 $\frac{x - x_0}{f_x(x_0,y_0)} = \frac{y - y_0}{f_y(x_0,y_0)} = \frac{z - z_0}{-1}.$

② 方程表示的曲面 $F(x, y, z) = 0$

点 $P_0(x_0,y_0,z_0)$ 处的法向量 $\pmb {n} = \pm \left(F_{x}\left(x_{0},y_{0},z_{0}\right),F_{y}\left(x_{0},y_{0},z_{0}\right),F_{z}\left(x_{0},y_{0},z_{0}\right)\right)$

切平面方程为 $F_{x}(x_{0},y_{0},z_{0})(x - x_{0}) + F_{y}(x_{0},y_{0},z_{0})(y - y_{0}) + F_{z}(x_{0},y_{0},z_{0})(z - z_{0}) = 0$

法线方程为 $\frac{x - x_0}{F_x(x_0,y_0,z_0)} = \frac{y - y_0}{F_y(x_0,y_0,z_0)} = \frac{z - z_0}{F_z(x_0,y_0,z_0)}.$

## (5) 旋转曲面方程

## ① 平面曲线绕坐标轴旋转

$xoy$ 平面上曲线 $F(x,y) = 0$ 绕 $x$ 轴旋转得到的旋转面方程为 $F\left(x,\pm \sqrt{y^2 + z^2}\right) = 0$

  

绕 $y$ 轴旋转得到的旋转面方程为 $F\left(\pm \sqrt{x^2 + z^2}, y\right) = 0$ .

【注】若 $F(x,z) = 0$ 绕 $x$ 轴或 $z$ 轴旋转， $F(y,z) = 0$ 绕 $y$ 轴或 $z$ 轴旋转的旋转面方程计算同理.

## ② 空间直线绕坐标轴旋转

将空间直线的方程直接转化为参数方程 $\left\{ \begin{array}{l}x = x(t),\\ y = y(t),\\ z = z(t), \end{array} \right.$

若要绕 $z$ 轴旋转，则利用 $z$ 表示 $x^{2} + y^{2}$ ，构造等式关系 $x^{2} + y^{2} = f(z)$ ，即可得到旋转曲面方程。同理，若绕 $x$ 轴或绕 $y$ 轴旋转，也可利用此方法进行计算。

## (6) 梯度、散度、旋度

① 梯度：多元函数 $z = f(x, y)$ 在点 $\left(x_0, y_0\right)$ 的梯度为 $\mathbf{grad} f(x_0, y_0) = f_x (x_0, y_0) \vec{i} + f_y (x_0, y_0) \vec{j}$ .

② 散度：向量场 $\pmb{F}(P, Q, R)$ 的散度为 $div\pmb{F} = \nabla \cdot \pmb{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}$ ;

③ 旋度：向量场 $\pmb{F}(P, Q, R)$ 的旋度 $rot\pmb{F} = \nabla \times \pmb{F} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ P & Q & R \end{vmatrix}$ .

(7) 常见的空间曲面

![](assets/gaoshu-14.jpg)

![](assets/gaoshu-15.jpg)

![](assets/gaoshu-16.jpg)

球面： $x^{2} + y^{2} + z^{2} = R^{2}$

![](assets/gaoshu-17.jpg)

锥面： $z^2 = x^2 +y^2$

椭球面： $ax^{2} + by^{2} + cz^{2} = R^{2}$

旋转抛物面： $z = x^{2} + y^{2}$

![](assets/gaoshu-18.jpg)

圆柱面： $x^{2} + y^{2} = a^{2}$

![](assets/gaoshu-19.jpg)

平面： $\frac{x}{a} +\frac{y}{b} +\frac{z}{c} = 1$

![](assets/gaoshu-20.jpg)

单叶双曲面： $x^{2} + y^{2} - z^{2} = 1$

![](assets/gaoshu-21.jpg)

![](assets/gaoshu-22.jpg)

双叶双曲面： $-x^{2} - y^{2} + z^{2} = 1$

正八面体： $|x| + |y| + |z| = 1$

【注】图形进行平移、拉伸后基本形状不变，如 $(z-1)^{2}=x^{2}+y^{2},z\geq1$ 仍为锥面， $y=x^{2}+z^{2}$ 仍为旋转抛物面，只是开口朝向变成朝y轴正方向而已.

## 十六、线面积分（仅数一）

<table><tr><td>年份</td><td>数学一</td></tr><tr><td>2010</td><td>二型线积分-4分
一型面积分-10分</td></tr><tr><td>2011</td><td>二型线积分-4分</td></tr><tr><td>2012</td><td>一型面积分-4分
二型线积分-10分</td></tr><tr><td>2013</td><td>二型线积分-4分</td></tr><tr><td>2014</td><td>二型线积分-4分
二型面积分(高斯公式)-10分</td></tr><tr><td>2015</td><td>二型线积分-10分</td></tr><tr><td>2016</td><td>二型线积分(积分与路径无关)-10分
二型面积分(高斯公式)-10分</td></tr><tr><td>2017</td><td>二型线积分(积分与路径无关)-4分
一型面积分-10分</td></tr><tr><td>2018</td><td>一型线积分-4分
二型面积分(高斯公式)-10分</td></tr><tr><td>2019</td><td>二型线积分(积分与路径无关)-4分
二型面积分(投影法)-4分</td></tr><tr><td>2020</td><td>二型线积分(格林公式)-10分
二型面积分(投影法)-10分</td></tr><tr><td>2021</td><td>二型面积分(高斯公式)-5分
二型线积分(格林公式)-12分</td></tr><tr><td>2022</td><td>二型线积分(stokes公式)-12分</td></tr><tr><td>2023</td><td>二型面积分(高斯公式)-12分</td></tr><tr><td>2024</td><td>二型面积分-5分
二型线积分(stokes公式)-12分</td></tr><tr><td>2025</td><td>二型线积分-5分
二型面积分(一二曲面积分转换)-12分</td></tr><tr><td>2026</td><td>二型线积分(格林公式)-12分</td></tr></table>

- 2010-2026年内，一型线积分1次，一型面积分3次，二型线积分16次，二型面积分9次

### 【线面积分计算方法总结】

![线面积分计算方法总结](assets/gaoshu-ch16-mindmap.png)

- **二型面积分**关注高斯公式、两类曲面积分的转换
- **二型线积分**关注斯托克斯公式、两类曲线积分的转换

## - 第一型曲线积分计算总结

第一型曲线积分计算，其实就是将弧积分转化为定积分，我们只需要将转化工作做好即可.

(1) 平面第一型曲线积分

方法一：利用弧微元 $ds = \sqrt{1 + (y')^2} dx$ 转化， $\int_{C}f(x,y)ds = \int_{a}^{b}f(x,y)\sqrt{1 + (y')^2} dx,\ b > a.$

方法二：化为参数方程 $C:\left\{ \begin{array}{l}x = x(t),\\ y = y(t), \end{array} \right.\int_{C}f(x,y)ds = \int_{\alpha}^{\beta}f[x(t),y(t)]\sqrt{\left[x'(t)\right]^2 + \left[y'(t)\right]^2} dt,\beta >\alpha .$

方法三：转化为极坐标，由 $x = r\cos \theta, y = r\sin \theta$ ，可得 $\left\{ \begin{array}{l} x = r(\theta)\cos \theta, \\ y = r(\theta)\sin \theta, \end{array} \right.$ 此时

$$
\int_ {C} f (x, y) d s = \int_ {\alpha} ^ {\beta} f (r \cos \theta , r \sin \theta) \sqrt {r ^ {2} + (r ^ {\prime}) ^ {2}} d \theta , \beta > \alpha .
$$

(2) 空间第一型曲线积分

转为参数方程 $\left\{ \begin{array}{l} x = x(t), \\ y = y(t), \int_{C} f(x, y, z) ds = \int_{\alpha}^{\beta} f[x(t), y(t), z(t)] \sqrt{\left[x'(t)\right]^2 + \left[y'(t)\right]^2 + \left[z'(t)\right]^2} dt, \\ z = z(t), \end{array} \right.$ $\beta > \alpha$

## 【第一型曲线积分对称性】

(1) 平面内第一型曲线积分的对称性

① 关于坐标轴的对称性

若平面曲线 $L$ 关于 $y$ 轴对称，则 $\int_{L}f(x,y)ds = \left\{ \begin{array}{ll}0, & f(-x,y) = -f(x,y),\\ 2\int_{L_1}f(x,y)ds, & f(-x,y) = f(x,y), \end{array} \right.$ 其中 $L_{1}$ 为 $L$ 中关于

y 轴对称的半个部分. 关于 x 轴对称的情况与此类似.

② 轮换对称性：若平面曲线 $L$ 满足 $L(x, y) = L(y, x)$ ，则 $\int_{L} f(x, y) ds = \int_{L} f(y, x) ds$

(2) 空间内第一型曲线积分的对称性

① 关于坐标平面的对称性

若空间曲线 $\Gamma$ 关于 $yoz$ 面对称，则 $\int_{\Gamma}f(x,y,z)ds = \left\{ \begin{array}{ll}0, & f(-x,y,z) = -f(x,y,z),\\ 2\int_{\Gamma_1}f(x,y,z)ds, & f(-x,y,z) = f(x,y,z), \end{array} \right.$ 其中 $\Gamma_{1}$

为 $\Gamma$ 中关于 $yoz$ 平面对称的半个部分. 关于其它坐标面对称的情况与此类似.

② 轮换对称性：若空间曲线 $\Gamma$ 满足 $\Gamma(x, y, z) = \Gamma(y, x, z)$ ，则 $\int_{\Gamma} f(x, y, z) ds = \int_{\Gamma} f(y, x, z) ds$ .

同理，若空间曲线 $\Gamma$ 满足 $\Gamma (x,y,z) = \Gamma (x,z,y)$ ，则 $\int_{\Gamma}f(x,y,z)ds = \int_{\Gamma}f(x,z,y)ds$ .其它情况与此类似.

## - 第一型曲面积分计算总结

第一型曲面积分计算，其实就是将弧面积分转化为二重积分，我们只需要将转化工作做好即可.

将曲面 $z = z(x,y)$ 投影至 $xoy$ 平面，投影区域记作 $D$ ，则

$$
\iint_ {\Sigma} f (x, y, z) d S = \iint_ {D} f [ x, y, z (x, y) ] \cdot \sqrt {z _ {x} ^ {2} + z _ {y} ^ {2} + 1} d x d y.
$$

## 【第一型曲面积分对称性】

第一型曲面积分对称性的分析方法与三重积分完全一样.

(1) 关于坐标平面的对称性

若空间曲面 $\Sigma$ 关于 $yoz$ 面对称，则 $\iint_{\Sigma} f(x, y, z) dS = \begin{cases} 0, & f(-x, y, z) = -f(x, y, z), \\ 2 \iint_{\Sigma_1} f(x, y, z) dS, & f(-x, y, z) = f(x, y, z), \end{cases}$ 其中 $\Sigma_1$

为 $\Sigma$ 中关于 $yoz$ 平面对称的半个部分. 关于其它坐标面对称的情况与此类似.

## (2) 轮换对称性

若空间曲面 $\Sigma$ 满足 $(x, y, z) \in \Sigma$ ，则 $(y, x, z) \in \Sigma$ ，则 $\iint_{\Sigma} f(x, y, z) dS = \iint_{\Sigma} f(y, x, z) dS$ .

同理，若空间曲面 $\Sigma$ 满足 $(x,y,z)\in \Sigma$ ，则 $(x,z,y)\in \Sigma$ ，则 $\iint_{\Sigma}f(x,y,z)dS = \iint_{\Sigma}f(x,z,y)dS.$ 其它情况与此类似.

## - 第二型曲线积分计算总结

## (1) 参数方程: 将曲线积分转化为定积分

咱们将路径写成参数方程形式 $C: \begin{cases} x = x(t), \\ y = y(t), \end{cases}$ $t: \alpha \to \beta$ 代入积分，则 $\int_{C} P(x, y) dx + Q(x, y) dy = \int_{\alpha}^{\beta} \left[ P(x(t), y(t)) + Q(x(t), y(t)) \right] dt$ 。（注意：此处无需保证 $\beta > \alpha$ ）。空间曲线积分亦是如此。

## (2) 格林公式：将封闭的平面曲线积分转化为二重积分

设 $\big(P(x,y),Q(x,y)\big)$ 在有界闭区域 $D$ 内有连续的偏导数， $D$ 的边界为分段光滑曲线 $C$ ，则

$$
\oint_ {C ^ {+}} P d x + Q d y = \iint_ {D} \left(Q _ {x} - P _ {y}\right) d \sigma .
$$

【积分与路径无关】若 $P(x,y),Q(x,y)$ 在单连通区域 $D$ 内有连续偏导数，则积分与路径无关的充要条件有：

① 平面内第二型曲线积分与路径无关；

② 在有界闭区域 $D$ 内任意逐段光滑的闭合曲线 $C$ 上 $\oint_{C} P dx + Q dy = 0$ ;

③ 在有界闭区域 $D$ 内，恒有 $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$ ；

④ $Pdx + Qdy$ 为某个函数 u 的全微分，即 $du = Pdx + Qdy$ .

## (3) 斯托克斯公式：将封闭的空间曲线积分转化为一型/二型面积分

设双侧曲面 $\sum$ 的边界为空间闭曲线 $C^+$ ， $C^+$ 的正方向与 $\sum$ 的正侧成右手系，则可通过

$$
\int_ {C ^ {+}} P d x + Q d y + R d z = \iint_ {\Sigma} \left| \begin{array}{c c c} d y d z & d z d x & d x d y \\ \frac {\partial}{\partial x} & \frac {\partial}{\partial y} & \frac {\partial}{\partial z} \\ P & Q & R \end{array} \right| = \iint_ {\Sigma} \left| \begin{array}{c c c} \cos \alpha & \cos \beta & \cos \gamma \\ \frac {\partial}{\partial x} & \frac {\partial}{\partial y} & \frac {\partial}{\partial z} \\ P & Q & R \end{array} \right| d S,
$$

(其中 $\left(\cos\alpha,\cos\beta,\cos\gamma\right)$ 为以闭曲线 $\Sigma^{+}$ 的单位法向量)

将第二型曲线积分转化为第二型曲面积分后，再利用第二型曲面积分的方法进行计算！

## (4) 两类曲线积分的转换: 将二型曲线积分转化为一型曲线积分

$\int_{C} P(x, y) dx + Q(x, y) dy = \int_{C} \left[ P(x, y) \cos \alpha + Q(x, y) \cos \beta \right] ds$ ，其中 $(\cos \alpha, \cos \beta)$ 为 $C$ 上点 $(x, y)$ 处与 $C$ 同向的单位切向量.

## - 第二型曲面积分计算思路

## (1) 直接投影：将曲面积分转化为二重积分

① 若曲面 $z = z(x, y)$ 某点处法向量指向朝“上”（与 $z$ 轴正向夹角为锐角）， $n = (-z_x, -z_y, 1)$ ，将曲面投影至 $xoy$ 平面，投影区域记作 $D$ ，则 $\iint_{\Sigma} Pdydz + Qdzdx + Rdxdy = \iint_{D} (-Pz_x - Qz_y + R)d\sigma$ 。

② 若曲面 $z = z(x, y)$ 某点处法向量指向朝“下”（与 $z$ 轴负向夹角为锐角）， $n = (z_x, z_y, -1)$ ，将曲面投影至 $xoy$ 平面，投影区域记作 $D$ ，则 $\iint_{\Sigma} Pdydz + Qdzdx + Rdxdy = \iint_{D} (Pz_x + Qz_y - R)d\sigma$ 。

## (2) 高斯公式: 将封闭曲面的积分转化为三重积分

设 $P, Q, R$ 在空间有界闭区域 $\Omega$ 内有连续的偏导数， $\Omega$ 的边界 $\Sigma$ 为分片光滑的闭曲面，取外侧为正向，则 $\iint_{\Sigma \text{外}} P dy dz + Q dz dx + R dx dy = \iiint_{\Omega} \left(P_x + Q_y + R_z\right) dV$ ；

## 【高斯公式使用的注意点】

① 若光滑曲面 $\sum$ 封闭，且内部无奇点（被积函数分母为 0 的点），则直接使用高斯公式；

② 若光滑曲面 $\sum$ 封闭，但内部有奇点，则需要“抠去”含奇点的部分后再进行计算；

③ 若光滑曲面 $\sum$ 不封闭, 需补上曲面 $\sum_{1}$ 后再进行计算.

## (3) 两类曲面积分的转换：将二型曲面积分转化为一型曲面积分

$\iint_{\Sigma} Pdydz + Qdzdx + Rdxdy = \iint_{\Sigma}\left(P\cos \alpha + Q\cos \beta + R\cos \gamma\right)dS$ ，其中 $(\cos \alpha, \cos \beta, \cos \gamma)$ 为 $\sum$ 上点 $(x, y, z)$ 处的正单位法向量.
