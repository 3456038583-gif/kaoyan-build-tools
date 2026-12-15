## 概率统计 终极预测

## 一、泊松近似

泊松近似：对于 $X \sim B(n, p)$ ，当 $n$ 很大， $p$ 很小， $np$ 适中时，

可以用泊松分布近似表示，即 $P\{X = k\} = C_n^k p^k (1 - p)^{n - k}\approx \frac{\lambda^k}{k!} e^{-\lambda}$ ，此时 $\lambda = np$

  

例、(2025 数一 9/数三 9) 设随机变量 $X_{1}, X_{2}, \cdots, X_{20}$ 是来自于总体 $B(1, 0.1)$ 的简单随机样本，令 $T = \sum_{i=1}^{20} X_{i}$ ，利用泊松分布近似表示二项分布的方法可得 $P\{T \leq 1\} \approx (\quad)$ .

(A) $\frac{1}{e^{2}}$ (B) $\frac{2}{e^{2}}$ (C) $\frac{3}{e^{2}}$ (D) $\frac{4}{e^{2}}$

【答案】(C)

【解析】

因为 $X_{1}, X_{2}, \cdots, X_{20}$ 来自总体 $B(1, 0.1)$ 的简单随机样本，

所以 $X_{1}, X_{2}, \cdots, X_{20}$ 相互独立，且 $X_{i} \sim B(1, 0.1)$ ，于是 $T = \sum_{i=1}^{20} X_{i}$ 服从二项分布 $T \sim B(20, 0.1)$ ，

利用泊松分布近似二项分布，取 $\lambda = np = 20\times 0.1 = 2$ ，所以近似有 $T\sim P(2)$

泊松分布的概率公式为 $P\{T = k\} = \frac{\lambda^k}{k!} e^{-\lambda}$ ， $k = 0,1,2,\ldots$

因此 $P\{T \leq 1\} = P\{T = 0\} + P\{T = 1\} \approx \frac{2^0}{0!} e^{-2} + \frac{2^1}{1!} e^{-2} = 3e^{-2} = \frac{3}{e^2}$ ，故答案选（C）.

## 二、正态分布相关的重要结论

(1) 若 $X \sim N(\mu, \sigma^2)$ ，则 $\frac{X - \mu}{\sigma} \sim N(0, 1)$ ;

(2) 若 $X \sim N\left(\mu_1, \sigma_1^2\right), Y \sim N\left(\mu_2, \sigma_2^2\right)$ ，且 $X, Y$ 相互独立，则 $X$ 与 $Y$ 的非零线性组合仍服从正态分布，

$$
a X + b Y \sim N \left(a \mu_{1} + b \mu_{2}, a ^ {2} \sigma_ {1} ^ {2} + b ^ {2} \sigma_ {2} ^ {2}\right).
$$

(3) 若二维随机变量 $(X, Y) \sim N\left(\mu_1, \mu_2; \sigma_1^2, \sigma_2^2; \rho\right)$ ，则满足：

① $X \sim N\left(\mu_{1}, \sigma_{1}^{2}\right), Y \sim N\left(\mu_{2}, \sigma_{2}^{2}\right);$

② X 与 Y 独立的充分必要条件是 $\rho_{XY} = 0$ ;

③ X 与 Y 的非零线性组合仍服从正态分布，且 $k_{1}X + k_{2}Y \sim N\left(k_{1}\mu_{1} + k_{2}\mu_{2}, k_{1}^{2}\sigma_{1}^{2} + k_{2}^{2}\sigma_{2}^{2} + 2k_{1}k_{2}\rho\sigma_{1}\sigma_{2}\right)$ ;

④ 若 $\begin{vmatrix} a & b \\ c & d \end{vmatrix} \neq 0$ ，则 $(aX + bY, cX + dY)$ 也服从二维正态分布.

例、(2024 数一 8) 设随机变量 $X, Y$ 相互独立，且 $X$ 服从正态分布 $N(0,2)$ ， $Y$ 服从正态分布 $N(-2,2)$ ，若 $P\{2X + Y < a\} = P\{X > Y\}$ ，则 $a = (\quad)$ .

(A) $-2 - \sqrt{10}$ (B) $-2 + \sqrt{10}$ (C) $-2 - \sqrt{6}$ (D) $-2 + \sqrt{6}$

【答案】(B)

【解析】

$2X + Y \sim N(-2,10)$ , $Y - X \sim N(-2,2^2)$ ,

所以 $P\{2X + Y < a\} = \Phi \left(\frac{a + 2}{\sqrt{10}}\right) = P\{Y - X < 0\} = \Phi \left(\frac{0 + 2}{2}\right)$ ,

于是 $\frac{a + 2}{\sqrt{10}} = \frac{0 + 2}{2}$ ， $a = -2 + \sqrt{10}$ ，故答案选（B）.

例、(2020数三8) 设二维随机变量 $(X,Y)$ 服从二维正态分布 $N\left(0,0;1,4; - \frac{1}{2}\right)$ , 则下列随机变量中服从标准正态分布且与 $X$ 独立的是 ( ) . (A) $\frac{\sqrt{5}}{5} (X + Y)$ (B) $\frac{\sqrt{5}}{5} (X - Y)$ (C) $\frac{\sqrt{3}}{3} (X + Y)$ (D) $\frac{\sqrt{3}}{3} (X - Y)$

【答案】(C)

【解析】

由题意， $X \sim N(0,1)$ ， $Y \sim N(0,4)$ ，且 $\rho_{XY} = -\frac{1}{2}$ ，所以 $Cov(X,Y) = \rho_{XY} \sqrt{DX} \sqrt{DY} = -\frac{1}{2} \cdot 1 \cdot 2 = -1$ .
先考察 $X + Y$ ，因为 $(X, Y)$ 服从二维正态分布，所以 $X + Y$ 仍服从正态分布.
其数学期望为 $E(X + Y) = EX + EY = 0$ .
方差为 $D(X + Y) = DX + DY + 2 \operatorname{cov}(X, Y) = 1 + 4 + 2(-1) = 3$ 所以 $X + Y \sim N(0,3)$ ，从而 $\frac{X + Y}{\sqrt{3}} = \frac{\sqrt{3}}{3}(X + Y) \sim N(0,1)$ ，再判断它与 X 是否独立. $Cov(X,X+Y)=DX+Cov(X,Y)=1-1=0.$ 因为 X 与 $X + Y$ 联合服从正态分布，所以不相关等价于独立。因此 $X$ 与 $\frac{\sqrt{3}}{3}(X+Y)$ 相互独立，故答案选（C）

## 三、二维混合型随机变量函数分布

## 【二维混合型随机变量函数分布计算方法】

核心方法：分布函数法 + 全概率公式！

$$
\text { Step1: } F _ {z} (z) = P \{Z \leq z \} = P \{g (X, Y) \leq z \};
$$

Step2：对离散的变量利用全概率公式展开，注意题目里是否有独立的条件；

Step3: 对 $z$ 的取值范围讨论, 计算出 $z$ 在不同取值范围内概率.

例、【2016 数一/三】设二维随机变量 $(X,Y)$ 在区域 $D=\left\{(x,y)\mid0<x<1,x^{2}<y<\sqrt{x}\right\}$ 上服从均匀分布，令 $U=\left\{\begin{aligned}&1,&X\leq Y,\\ &0,&X>Y.\end{aligned}\right.$

(1) 写出 $(X,Y)$ 的概率密度;

(2) 问 $U$ 与 $X$ 是否相互独立？并说明理由；

(3) 求 $Z = U + X$ 的分布函数 $F(z)$ .

## 【解析】

(1) 区域 D 为 0 < x < 1, $x^{2} < y < \sqrt{x}$ ，其面积为 $S_{D} = \int_{0}^{1} \left( \sqrt{x} - x^{2} \right) dx = \frac{1}{3}$ .

由于 $(X,Y)$ 在 $D$ 上服从均匀分布，所以 $f(x,y) = \begin{cases} 3, & (x,y) \in D, \\ 0, & (x,y) \notin D. \end{cases}$

(2) 取事件 $U = 0, X \leq \frac{1}{2}$ .

由 $U = 0$ 等价于 $X > Y$ ，得 $P\{U = 0, X \leq \frac{1}{2}\} = P\{X > Y, X \leq \frac{1}{2}\} = \int_{0}^{\frac{1}{2}} dx \int_{x^2}^{x} 3dy = \frac{1}{4}$

又有 $P\{U = 0\} = P\{X > Y\} = \int_0^1 dx\int_{x^2}^x 3dy = \frac{1}{2}$ ，而 $P\{X\leq \frac{1}{2}\} = \int_0^{\frac{1}{2}}dx\int_{x^2}^{\sqrt{x}}3dy = 2\left(\frac{1}{2}\right)^{\frac{3}{2}} - \frac{1}{8},$

所以 $P\{U = 0, X \leq \frac{1}{2}\} \neq P\{U = 0\} P\{X \leq \frac{1}{2}\}$ ， $U$ 与 $X$ 不相互独立.

(3) 由 $F(z) = P\{Z \leq z\} = P\{U + X \leq z\}$ ，分区间讨论.

① 当 z < 0 时， $F(z) = 0$ .

② 当 $0 \leq z < 1$ 时，只有 $U = 0$ 时才可能有 $Z \leq z$ ，因此 $F(z) = P\{X \leq z, X > Y\} = \int_{0}^{z} dx \int_{x^2}^{x} 3dy = \frac{3}{2} z^2 - z^3.$ ③当 $1 \leq z < 2$ 时， $F(z) = P\{U = 0\} + P\{U = 1, X \leq z - 1\}$ ，

$$
F (z) = \frac {1}{2} + P \{X \leq z - 1, X \leq Y \} = \frac {1}{2} + \int_ {0} ^ {z - 1} d x \int_ {x} ^ {\sqrt {x}} 3 d y = \frac {1}{2} + 2 (z - 1) ^ {\frac {3}{2}} - \frac {3}{2} (z - 1) ^ {2}.
$$

④ 当 $z \geq 2$ 时， $F(z) = 1$ .

综上所述， $F(z) = \left\{ \begin{array}{ll}0, & z <   0,\\ \frac{3}{2} z^2 -z^3, & 0\leq z <   1,\\ \frac{1}{2} +2(z - 1)^{\frac{3}{2}} - \frac{3}{2}\big(z - 1\big)^2, & 1\leq z <   2,\\ 1, & z\geq 2. \end{array} \right.$

例、【2020数一】设随机变量 $X_{1}, X_{2}, X_{3}$ 相互独立，其中 $X_{1}, X_{2}$ 均服从标准正态分布， $X_{3}$ 的概率分布为 $P\{X_{3} = 0\} = P\{X_{3} = 1\} = \frac{1}{2}$ ， $Y = X_{3}X_{1} + (1 - X_{3})X_{2}$ .

(1) 求二维随机变量 $(X_{1}, Y)$ 的分布函数, 结果用标准正态分布 $\Phi(x)$ 表示;

(2) 证明随机变量 $Y$ 服从标准正态分布.

【解析】

(1) 由 $Y = X_{3}X_{1} + (1 - X_{3})X_{2}$ ，得 $F(x,y) = P\{X_1 \leq x, Y \leq y\} = P\{X_1 \leq x, X_3X_1 + (1 - X_3)X_2 \leq y\}$ .

对 $X_3$ 的取值分类讨论：

$$
F (x, y) = P \{X _ {3} = 0 \} P \{X _ {1} \leq x, X _ {2} \leq y \} + P \{X _ {3} = 1 \} P \{X _ {1} \leq x, X _ {1} \leq y \}
$$

由于 $P\{X_3 = 0\} = P\{X_3 = 1\} = \frac{1}{2}$ ，且 $X_{1}, X_{2}$ 相互独立并均服从标准正态分布，

$$
F (x, y) = \frac {1}{2} \Phi (x) \Phi (y) + \frac {1}{2} P \{X _ {1} \leq \min\{x, y\} \} = \frac {1}{2} \Phi (x) \Phi (y) + \frac {1}{2} \Phi (\min\{x, y\}).
$$

当 $x < y$ 时， $\min \{x, y\} = x$ ，所以 $F(x, y) = \frac{1}{2} \Phi(x) \Phi(y) + \frac{1}{2} \Phi(x) = \frac{1}{2} \Phi(x) [1 + \Phi(y)]$ .

当 $x \geq y$ 时， $\min \{x, y\} = y$ ，所以 $F(x, y) = \frac{1}{2} \Phi(x) \Phi(y) + \frac{1}{2} \Phi(y) = \frac{1}{2} \Phi(y) [1 + \Phi(x)]$

因此分布函数为 $F(x,y) = \begin{cases} \frac{1}{2}\Phi (x)[1 + \Phi (y)], & x < y,\\ \frac{1}{2}\Phi (y)[1 + \Phi (x)], & x\geq y. \end{cases}$

(2)（法一）由（1）的联合分布函数，令 $x \to +\infty$ 则对任意有限的 $y$ ，均有 $x \geq y$

所以 $F_{Y}(y) = F(+\infty ,y) = \frac{1}{2}\Phi (y)\big[1 + \Phi (+\infty)\big] = \frac{1}{2}\Phi (y)(1 + 1) = \Phi (y),$

因此 $Y$ 的分布函数就是标准正态分布函数，故 $Y \sim N(0,1)$ .

（法二）直接由全概率公式，

$$
\begin{array}{r l} F _ {Y} (y) & = P \{Y \leq y \} = P \{X _ {3} X _ {1} + (1 - X _ {3}) X _ {2} \leq y \} = P \{X _ {3} = 0 \} P \{X _ {2} \leq y \} + P \{X _ {3} = 1 \} P \{X _ {1} \leq y \} \\ & = \frac {1}{2} \Phi (y) + \frac {1}{2} \Phi (y) = \Phi (y), \end{array}
$$

所以 $Y \sim N(0,1)$ .

# 四、全期望与全方差

已知随机变量 $X$ 的分布和 $X = x$ 条件下， $Y$ 的分布，

① 全期望公式： $E(Y)=E\left[E(Y|X)\right]$ ， $E(g(X)Y)=E\left[g(X)\cdot E(Y|X)\right]$ ;

② 全方差公式： $D(Y)=E\left[D(Y|X)\right]+D\left[E(Y|X)\right]$ .

例、(2022数一第10题) 设随机变量 $X \sim N(0,1)$ , 若在 $X = x$ 条件下, 随机变量 $Y \sim N(x,1)$ , 则 $X$ 与 $Y$ 的相关系数为 ( ) .
(A) $\frac{1}{4}$ (B) $\frac{1}{2}$ (C) $\frac{\sqrt{3}}{3}$ (D) $\frac{\sqrt{2}}{2}$

【答案】(D)

【解析】

由条件分布 $Y \mid X = x \sim N(x, 1)$ 可知 $E(Y|X) = X, D(Y|X) = 1$ .

又因为 $X \sim N(0,1)$ , 所以 $E(X) = 0, D(X) = 1$ .

利用全期望公式， $E(Y)=E[E(Y|X)]=E(X)=0$ .

利用全方差公式， $D(Y) = E[D(Y|X)] + D[E(Y|X)] = E(1) + D(X) = 1 + 1 = 2.$

$$
E (X Y) = E [ E (X Y \mid X) ] = E [ X E (Y \mid X) ] = E \left(X ^ {2}\right) = D (X) + [ E (X) ] ^ {2} = 1
$$

因此 $\operatorname{Cov}(X,Y) = E(XY) - E(X)E(Y) = 1$

于是 $\rho_{XY} = \frac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)}\sqrt{D(Y)}} = \frac{1}{1\cdot\sqrt{2}} = \frac{\sqrt{2}}{2}$ .

综上所述，答案选（D）.

# 五、切比雪夫不等式

设随机变量 $X$ 具有数学期望 $\mu$ 和方差 $\sigma^2$ ，则对于任意给定的正数 $\varepsilon > 0$ ，

下列切比雪夫不等式成立： $P\left\{\left|X - EX\right|\geq \varepsilon \right\} \leq \frac{DX}{\varepsilon^2}$ 或者 $P\left\{\left|X - EX\right| <   \varepsilon \right\} >1 - \frac{DX}{\varepsilon^2}$

  

例、(2022 数一 9) 设随机变量 $X_{1}, X_{2}, \cdots, X_{n}$ 独立同分布，且 $X_{1}$ 的四阶矩阵存在， $\mu_{k} = E(X_{i}^{k})(k = 1, 2, 3, 4)$ ，则由切比雪夫不等式，对 $\forall \varepsilon > 0$ ，都有 $P\left\{\left|\frac{1}{n}\sum_{i=1}^{n}x_{i}^{2}-\mu_{2}\right| \geq \varepsilon\right\} \leq (\quad)$ .

(A) $\frac{\mu_{4}-\mu_{2}^{2}}{n\varepsilon^{2}}$ (B) $\frac{\mu_{4}-\mu_{2}^{2}}{\sqrt{n}\varepsilon^{2}}$ (C) $\frac{\mu_{2}-\mu_{1}^{2}}{n\varepsilon^{2}}$ (D) $\frac{\mu_{2}-\mu_{1}^{2}}{\sqrt{n}\varepsilon^{2}}$

【答案】(A)

【解析】

令 $Y = \frac{1}{n}\sum_{i = 1}^{n}X_{i}^{2}$ . 题目所求概率即为 $P\{|Y - \mu_2|\geq \varepsilon \}$

由于 $X_{1},X_{2},\cdots,X_{n}$ 独立同分布，所以 $X_{1}^{2},X_{2}^{2},\cdots,X_{n}^{2}$ 也独立同分布.

又由 $\mu_{k} = E(X_{i}^{k}), k = 1,2,3,4$ ，可得 $E(X_{i}^{2}) = \mu_{2}, E(X_{i}^{4}) = \mu_{4}$

因此 $E(Y) = E\left(\frac{1}{n}\sum_{i = 1}^{n}X_{i}^{2}\right) = \frac{1}{n}\sum_{i = 1}^{n}E(X_{i}^{2}) = \mu_{2}.$

再计算 $Y$ 的方差. 由于 $X_{i}^{2}$ 相互独立， $D(Y) = D\left(\frac{1}{n}\sum_{i=1}^{n} X_{i}^{2}\right) = \frac{1}{n^{2}}\sum_{i=1}^{n} D(X_{i}^{2}) = \frac{1}{n} D(X_{1}^{2}).$

而 $D(X_{1}^{2}) = E(X_{1}^{4}) - [E(X_{1}^{2})]^{2} = \mu_{4} - \mu_{2}^{2}$ ，故 $D(Y) = \frac{\mu_4 - \mu_2^2}{n}$

由切比雪夫不等式 $P\{|Y - E(Y)| \geq \varepsilon\} \leq \frac{D(Y)}{\varepsilon^2}$ ，得到 $P\left\{\left|\frac{1}{n}\sum_{i=1}^{n} X_i^2 - \mu_2\right| \geq \varepsilon\right\} \leq \frac{\mu_4 - \mu_2^2}{n\varepsilon^2}$ . 故答案选（A）.

## 六、大数定律

设 $X_{1}, X_{2}, \ldots, X_{n}$ 是独立同分布的随机变量序列，且 $E(X_{i}) = \mu$

则对任意给定的 $\varepsilon > 0$ ，有 $\lim_{n \to \infty} P\left(\left|\frac{1}{n} \sum_{i=1}^{n} X_i - \mu\right| < \varepsilon\right) = 1$ .

即 $\frac{1}{n}\sum_{i = 1}^{n}X_{i}\xrightarrow{P}\mu = E(X_{i})$ ，更一般地， $\frac{1}{n}\sum_{i = 1}^{n}X_{i}^{k}\xrightarrow{P}E(X_{i}^{k}).$

辛钦大数定律指出： $n$ 个相互独立同分布的随机变量，在 $n$ 很大时，它们的算术平均值 $\frac{1}{n} \sum_{i=1}^{n} X_k$ 会依概率收敛于其数学期望 $\mu$ 。

【注】大数定律常用的是切比雪夫大数定律、伯努利大数定律和辛钦大数定律. 考研中主要考察辛钦大数定律.

例、(2022 数三 9) 设随机变量序列 $X_{1}, X_{2}, \ldots, X_{n}$ 独立同分布，且 $X_{1}$ 的概率密度为 $f(x)=\begin{cases} 1-|x|, & |x|<1, \\ 0, & \text{其他,} \end{cases}$ 则当 $n \to \infty$ 时， $\frac{1}{n} \sum_{i=1}^{n} X_{i}^{2}$ 依概率收敛于（）.

(A) $\frac{1}{8}$ (B) $\frac{1}{6}$ (C) $\frac{1}{3}$ (D) $\frac{1}{2}$

【答案】(B)

【解析】
由于随机变量序列 $X_{1}, X_{2}, \cdots, X_{n}$ 独立同分布，因此 $X_{1}^{2}, X_{2}^{2}, \cdots, X_{n}^{2}$ 也独立同分布。
由大数定律， $\frac{1}{n} \sum_{i=1}^{n} X_{i}^{2} \xrightarrow{P} E(X_{1}^{2}), \quad n \to \infty.$ 因此只需计算 $E(X_{1}^{2})$ .
由 $X_{1}$ 的概率密度 $f(x)=\left\{\begin{aligned}&1-|x|, &|x|<1,\\ &0, & 其他,\end{aligned}\right.$ 得 $E(X_{1}^{2})=\int_{-\infty}^{+\infty} x^{2} f(x) dx=\int_{-1}^{1} x^{2}(1-|x|) dx.$ 注意到被积函数 $x^{2}(1-|x|)$ 为偶函数，故 $E(X_{1}^{2})=2 \int_{0}^{1} x^{2}(1-x) dx=2 \int_{0}^{1} (x^{2}-x^{3}) dx=2 \left( \frac{1}{3}-\frac{1}{4} \right)=\frac{1}{6}$ .
因此 $\frac{1}{n} \sum_{i=1}^{n} X_{i}^{2} \xrightarrow{P} \frac{1}{6}$ . 故答案选（B）.

# 七、中心极限定理

设 $X_{1}, X_{2}, \ldots, X_{n}$ 为独立同分布的随机变量序列， $E(X_{i}) = \mu, D(X_{i}) = \sigma^{2}$ ， $i = 1, 2, \ldots$

则当 $n$ 较大时，满足 $\lim_{n\to \infty}P\left\{\frac{\sum_{i = 1}^{n}X_i - n\mu}{\sqrt{n}\sigma}\leq x\right\} = \Phi (x).$

  

【注】中心极限定理常用的是李雅普诺夫中心极限和林德伯格一列维中心极限，而考研中主要考察后者.

例、(2020 数一 8) 设 $X_{1}, X_{2}, \cdots, X_{100}$ 是来自总体 $X$ 的简单随机样本，其中 $P\{X = 0\} = P\{X = 1\} = \frac{1}{2}$ ， $\Phi(x)$ 表示标准正态分布函数，则利用中心极限定理可得 $P\left(\sum_{i=1}^{100} X_{i} \leq 55\right)$ 的近似值为（）.

(A) $1 - \Phi(1)$ (B) $\Phi(1)$ (C) $1 - \Phi(0.2)$ (D) $\Phi(0.2)$

【答案】(B)

【解析】

由 $P\{X = 0\} = P\{X = 1\} = \frac{1}{2}$ ，得 $EX = 0 \times \frac{1}{2} + 1 \times \frac{1}{2} = \frac{1}{2}$ ，又 $E(X^2) = 0^2 \times \frac{1}{2} + 1^2 \times \frac{1}{2} = \frac{1}{2}$ ，

所以 $DX = E\left(X^2\right) - (EX)^2 = \frac{1}{2} -\frac{1}{4} = \frac{1}{4},$

于是 $E\left(\sum_{i = 1}^{100}X_i\right) = 100EX = 50$ ，且 $D\left(\sum_{i = 1}^{100}X_i\right) = 100DX = 25.$

由中心极限定理， $\sum_{i = 1}^{100}X_i$ 近似 $N(50,25)$ ，即 $\frac{\sum_{i = 1}^{n}X_i - n\mu}{\sqrt{n}\sigma}$ 近似 $N(0,1)$ ， $P\{\frac{\sum_{i = 1}^{n}X_i - n\mu}{\sqrt{n}\sigma}\leq x\} \approx \Phi (x)$

因此 $P\left\{\sum_{i=1}^{100} X_i \leq 55\right\} \approx P\left\{\frac{\sum_{i=1}^{100} X_i - 50}{5} \leq \frac{55 - 50}{5}\right\} = P\{Z \leq 1\} = \Phi(1)$ ，其中 $Z \sim N(0,1)$ ，答案选（B）.

## 八、经验分布函数（数三）

① $(x_{1},x_{2},\cdots,x_{n})$ 为总体样本 $(X_{1},X_{2},\cdots,X_{n})$ 的一个观测值，按大小顺序排列为 $x_{(1)}\leq x_{(2)}\leq\cdots\leq x_{(n)}$ .对任意实数x，称函数 $F_{n}(x)=\dfrac{x_{1},x_{2},\cdots,x_{n}\text{ 中小于等于 }x\text{ 的样本值个数}}{n}=\begin{cases} 0, & x<x_{(1)}, \\ \frac{k}{n}, & x_{(k)}\leq x<x_{(k+1)}\ (k=1,2,\cdots,n-1), \\ 1, & x\geq x_{(n)} \end{cases}$ ，为样本

$X_{1},X_{2},\cdots,X_{n}$ 的经验分布函数.

【注】 $F_{n}(x)$ 就是事件 $\{X \leq x\}$ 在 n 次试验中出现的频率，

而 $P\{X \leq x\} = F(x)$ 是事件 $\{X \leq x\}$ 出现的概率，

由伯努利大数定律（即频率收敛于概率）可知，当 $n$ 充分大时， $F_{n}(x) \stackrel{P}{\rightarrow} F(x)$ .

② 若 $F_{n}(x)$ 为样本 $X_{1}, X_{2}, \dots, X_{n}$ 的经验分布函数，则 $E\left[F_{n}(x)\right] = F(x), D\left[F_{n}(x)\right] = \frac{1}{n} F(x)\left[1 - F(x)\right]$ .

例、已知一组样本观测值为 1,3,2,5,3，则该组样本的经验分布函数 $F_{5}(x)=$ \_\_\_\_.

## 【解析】

将这组数据从小到大排列，得到1,2,3,3,5.不同的观测值为1,2,3,5，对应的相对频率依次为 $\frac{1}{5},\frac{1}{5},\frac{2}{5},\frac{1}{5}$ .其分布律为：

<table><tr><td>X</td><td>1</td><td>2</td><td>3</td><td>5</td></tr><tr><td>P</td><td> $\frac{1}{5}$ </td><td> $\frac{1}{5}$ </td><td> $\frac{2}{5}$ </td><td> $\frac{1}{5}$ </td></tr></table>

所以 $F_{5}(x) = \left\{ \begin{array}{ll}0, & x <   1,\\ \frac{1}{5}, & 1\leq x <   2,\\ \frac{2}{5}, & 2\leq x <   3,\\ \frac{4}{5}, & 3\leq x <   5,\\ 1, & x\geq 5. \end{array} \right.$

例、(2025 数三 10) 设总体 $X$ 的均匀分布函数 $F(x)$ ，设 $X_{1}, X_{2}, \cdots, X_{n}$ 为来自总体 $X$ 的简单随机样本，样本的经验分布函数为 $F_{n}(x)$ ，对于给定的 $x (0 < F(x) < 1)$ ，则 $D(F_{n}(x))$ 为（）.

(A) $F(x)[1 - F(x)]$ (B) $[F(x)]^{2}$ (C) $\frac{1}{n} F(x)[1 - F(x)]$ (D) $\frac{1}{n}[F(x)]^{2}$

【答案】(C)

【解析】

对于给定的 $x$ ，令 $Y_{i} = I_{\{X_{i} \leq x\}}$ ， $i = 1,2,\dots,n$ ，由于 $X_{1}, X_{2}, \dots, X_{n}$ 为来自总体 $X$ 的简单随机样本，所以 $Y_{1}, Y_{2}, \dots, Y_{n}$ 相互独立，且 $P\{Y_{i} = 1\} = P\{X_{i} \leq x\} = F(x)$ ，因此 $Y_{i} \sim B(1, F(x))$ ，从而 $EY_{i} = F(x)$ ， $D(Y_{i}) = F(x)[1 - F(x)]$ ，经验分布函数可表示为 $F_{n}(x) = \frac{1}{n} \sum_{i=1}^{n} Y_{i}$ ，于是 $D[F_{n}(x)] = D\left[\frac{1}{n} \sum_{i=1}^{n} Y_{i}\right] = \frac{1}{n^{2}} \sum_{i=1}^{n} D(Y_{i}) = \frac{1}{n^{2}} \cdot nF(x)[1 - F(x)] = \frac{1}{n} F(x)[1 - F(x)]$ ，故答案选（C）.

## 九、点估计的评选标准（数一）

① 无偏性：若 $\hat{\pmb{\theta}}$ 为 $\theta$ 的估计量，且满足 $E(\hat{\theta}) = \theta$ ，则称 $\hat{\pmb{\theta}}$ 为 $\theta$ 的无偏估计量.

② 有效性：若 $\hat{\theta}_1$ 和 $\hat{\theta}_2$ 均为 $\theta$ 的无偏估计量，且 $D\left(\hat{\theta}_1\right) < D\left(\hat{\theta}_2\right)$ ，则称 $\hat{\theta}_1$ 比 $\hat{\theta}_2$ 更有效.

③一致性（相合性）：若 $\hat{\theta}$ 为 $\theta$ 的估计量，对任意 $\varepsilon > 0$

有 $\lim_{n\to \infty}P\left\{\left|\hat{\theta} -\theta \right|\geq \varepsilon \right\} = 0$ 或 $\lim_{n\to \infty}P\left\{\left|\hat{\theta} -\theta \right| <   \varepsilon \right\} = 1$ ，即 $\hat{\theta}\xrightarrow{P}\theta$ ，则称 $\hat{\theta}$ 为 $\theta$ 的一致估计量.

例、设 $(X_{1},Y_{1}),(X_{2},Y_{2}),\dots ,(X_{n},Y_{n})$ 为来自总体 $N(\mu ,\mu ;\sigma^2,\sigma^2;\rho)$ 的简单随机样本，其中 $\mu \in R$ ， $\sigma >0, - 1 <   \rho <  1$ ，令 $T_{1} = \frac{1}{n}\sum_{i = 1}^{n}X_{i},T_{2} = \frac{1}{2n}\left(\sum_{i = 1}^{n}X_{i} + \sum_{i = 1}^{n}Y_{i}\right)$ ，则（）.

(A) $T_{1}, T_{2}$ 都是参数 $\mu$ 的无偏估计，且 $T_{1}$ 比 $T_{2}$ 有效 (B) $T_{1}, T_{2}$ 都是参数 $\mu$ 的无偏估计，且 $T_{2}$ 比 $T_{1}$ 有效

(C) 仅 $T_{1}$ 是参数 $\mu$ 的无偏估计，且 $D(T_{1}) < D(T_{2})$

(D) 仅 $T_{2}$ 是参数 $\mu$ 的无偏估计，且 $D(T_{1}) > D(T_{2})$

【答案】(B)

【解析】

由于两分量的总体均值都是 $\mu$ ，故两个估计量的期望都是 $\mu$ ，均为无偏估计。

因此 $D(T_{1}) = \sigma^{2} / n$ ，且 $D(T_{2}) = (1 + \rho)\sigma^{2} / (2n)$

由 $\rho < 1$ ，得 $D(T_{2}) < D(T_{1})$ ，故第二个估计量更有效，答案选（B）.

例、设 $X_{1}, X_{2}, \ldots, X_{n}$ 是来自总体 $X$ 的简单随机样本， $EX = \mu, DX = \sigma^{2}$ ，试证明：

【问法一】统计量 $Y = \frac{2}{n(n + 1)}\sum_{i=1}^{n}iX_i$ 是 $\mu$ 的相合/一致估计量.

【问法二】是否存在实数 $a$ ，使得对任意 $\varepsilon > 0$ ，都有 $\lim_{n \to \infty} P\left\{\left|\frac{2}{n(n + 1)} \sum_{i=1}^{n} iX_i - a\right| \geq \varepsilon\right\} = 0.$

$$
\begin{array}{r l} {E Y} & {= E \left[ \frac {2}{n (n + 1)} \sum_ {i = 1} ^ {n} i x _ {i} \right] = \frac {2}{n (n + 1)} \left[ E x _ {1} + E (2 x _ {2}) + \dots + E (n x _ {n}) \right]} \\ & {= \frac {2}{n (n + 1)} \left[ \mu + 2 \mu + \dots + n \mu \right] = \mu .} \\ {D Y} & {= D \left[ \frac {2}{n (n + 1)} \sum_ {i = 1} ^ {n} i x _ {i} \right] = \frac {z ^ {2}}{n ^ {2} (n + 1) ^ {2}} \left[ D x _ {1} + 2 ^ {2} D x _ {2} + \dots + n ^ {2} D x _ {n} \right]} \\ & {= \frac {z ^ {2}}{n ^ {2} (n + 1) ^ {2}} \cdot \frac {n (n + 1) (2 n + 1)}{6} 6 ^ {2} = \frac {2 (2 n + 1)}{3 n (n + 1)} 6 ^ {2}} \end{array}
$$

由切比雪夫不等式， $0 \leq P\left\{|Y-EY| \geq \varepsilon\right\} \leq \frac{DY}{\varepsilon^{2}} = \frac{2(2n+1)6^{2}}{3n(n+1)\varepsilon^{2}}$

$$
\mathrm{当} n \rightarrow \infty \mathrm{时,} 0 \leq \lim _ {n \rightarrow \infty} P \left\{| Y - E Y | \geq \varepsilon \right\} \leq \lim _ {n \rightarrow \infty} \frac {2 (2 n + 1) 6 ^ {2}}{3 n (n + 1) \varepsilon^ {2}} = 0
$$

故 $\lim _{n\to\infty}p\left\{\left|Y-\mu\right|\geq\varepsilon\right\}=0$ ，即 Y 是 $\mu$ 的相合估计量.

## 十、区间估计与假设检验（数一）

## 【区间估计】

(1) 置信区间: 对于给定的 $\alpha (0 < \alpha < 1)$ , 若统计量 $\theta_{1}, \theta_{2}$ 满足 $P(\theta_{1} < \theta < \theta_{2}) = 1 - \alpha$ , 则称区间 $(\theta_{1}, \theta_{2})$ 为参数 $\theta$ 的置信水平（或置信度）为 $1 - \alpha$ 的置信区间, $\theta_{1}, \theta_{2}$ 分别称为置信区间的下限和上限.

  

## (2) 一个正态总体参数的区间估计

<table><thead><tr><th colspan="2">参数</th><th>$1-\alpha$ 置信区间</th></tr></thead><tbody><tr><td rowspan="2">估计 $\mu$</td><td>$\sigma^2$ 已知</td><td>$\left(\bar{X}-\frac{\sigma}{\sqrt{n}}u_{\alpha/2},\ \bar{X}+\frac{\sigma}{\sqrt{n}}u_{\alpha/2}\right)$</td></tr><tr><td>$\sigma^2$ 未知</td><td>$\left(\bar{X}-\frac{S}{\sqrt{n}}t_{\alpha/2}(n-1),\ \bar{X}+\frac{S}{\sqrt{n}}t_{\alpha/2}(n-1)\right)$</td></tr><tr><td rowspan="2">估计 $\sigma^2$</td><td>$\mu$ 已知</td><td>$\left(\dfrac{\sum_{i=1}^n (X_i-\mu)^2}{\chi^2_{\alpha/2}(n)},\ \dfrac{\sum_{i=1}^n (X_i-\mu)^2}{\chi^2_{1-\alpha/2}(n)}\right)$</td></tr><tr><td>$\mu$ 未知</td><td>$\left(\dfrac{(n-1)S^2}{\chi^2_{\alpha/2}(n-1)},\ \dfrac{(n-1)S^2}{\chi^2_{1-\alpha/2}(n-1)}\right)$</td></tr></tbody></table>

## 【假设检验】

## (1) 假设检验的基本概念

假设：没有充分理由不能轻易否定的假设，记为 $H_{0}$ ；需要有充分理由才能说明成立的假设，记为 $H_{1}$

假设检验: 根据样本, 按照一定规则判断所做假设 $H_{0}$ 的真伪, 并作出接受还是拒绝接受 $H_{0}$ 的决定.

接受 $H_{0}$ ，即拒绝 $H_{1}$ ，落在 $H_{0}$ 的接受域或 $H_{1}$ 的拒绝域.

拒绝 $H_{0}$ ，即接受 $H_{1}$ ，落在 $H_{1}$ 的接受域或 $H_{0}$ 的拒绝域.

【注】若假设 $H_{0}, H_{1}$ 的写法是 $=$ 和 $\neq$ ，则该检验双侧检验， $H_{0}$ 的拒绝域两边均有；若假设 $H_{0}, H_{1}$ 的写法是 $>, \leq$ 或 $<, \geq$ 等形式，则该检验是单侧检验， $H_{0}$ 的拒绝域只出现在一侧（要根据假设来确定是左侧还是右侧）.

## (2) 两类错误

$H_{0}$ 为真，但拒绝 $H_{0}$ 称为第一类错误，犯第一类错误的概率为 $\alpha = P\left\{\text{拒绝} H_{0} \mid H_{0}\right.$ 为真；

$H_{0}$ 为假，但接受 $H_{0}$ 称为第二类错误，犯第二类错误的概率为 $\beta = P\left\{\text{接受} H_{0} \mid H_{0}\right.$ 为假 $\}$ .

## (3) 假设检验的一般步骤

① 根据问题要求提出原假设 $H_{0}$ 和对立假设 $H_{1}$ ;

② 确定检验统计量及拒绝域形式；

③ 按犯第一类错误的概率等于 $\alpha$ ，求出拒绝域 W；

④ 根据样本值计算检验统计量 $T$ 的观测值 $t$ ，当 $t \in W$ 时，拒绝原假设 $H_0$ ，否则接受原假设 $H_0$ 。

例、(2025 数一 10) 设 $X_{1}, X_{2}, \cdots, X_{n}$ 是来自正态总体 $N(\mu, 2)$ 的简单随机样本，记 $\bar{X} = \frac{1}{n} \sum_{i=1}^{n} X_{i}, \bar{x}$ 为 $\bar{X}$ 的观察值， $z_{\alpha}$ 表示标准正态分布的上侧 $\alpha$ 分位数，假设检验问题： $H_{0}: \mu \leq 1, H_{1}: \mu > 1$ ，则在显著性水平为 $\alpha$ 下的拒绝域为（）.

(A) $\left\{(X_{1}, X_{2}, \cdots, X_{n}) \mid \bar{X} > 1 + \frac{2}{n} z_{\alpha}\right\}$ (B) $\left\{(X_{1}, X_{2}, \cdots, X_{n}) \mid \bar{X} > 1 + \frac{\sqrt{2}}{n} z_{\alpha}\right\}$ (C) $\left\{(X_{1}, X_{2}, \cdots, X_{n}) \mid \bar{X} > 1 + \frac{2}{\sqrt{n}} z_{\alpha}\right\}$ (D) $\left\{(X_{1}, X_{2}, \cdots, X_{n}) \mid \bar{X} > 1 + \sqrt{\frac{2}{n}} z_{\alpha}\right\}$

【答案】(D)

【解析】

由题意， $X_{1},X_{2},\cdots,X_{n}$ 来自正态总体 $N(\mu,2)$ ，所以 $\bar{X}\sim N\left(\mu,\frac{2}{n}\right)$ ，从而 $\frac{\bar{X}-\mu}{\sqrt{2}/\sqrt{n}}\sim N(0,1)$ ，检验问题为 $H_{0}:\mu\leq1$ ； $H_{1}:\mu>1$ ，这是右侧单边检验，

显著性水平为 $\alpha$ ，且 $z$ 为标准正态分布的上侧 $\alpha$ 分位数，因此 $P\{Z > z_{\alpha}\} = \alpha$

在原假设的边界 $\mu = 1$ 处确定拒绝域： $\frac{\bar{X} - 1}{\sqrt{2} / \sqrt{n}} >z_{\alpha}$ ，即 $\bar{X} >1 + \sqrt{\frac{2}{n}} z_{\alpha}$

所以拒绝域为 $\left\{(X_{1},X_{2},\cdots,X_{n})\mid\bar{X}>1+\sqrt{\frac{2}{n}}z_{\alpha}\right\}$ ，故答案选（D）.

例、(2021 数一 10) 设 $X_{1}, X_{2}, \ldots, X_{16}$ 是来自总体 $N(\mu, 4)$ 的简单随机样本，考虑假设检验问题 $H_{0}: \mu \leq 10, H_{1}: \mu > 10$ . $\Phi(x)$ 表示标准正态分布函数，若该检验问题的拒绝域为 $W = \{\bar{X} \geq 11\}$ ，其中 $\bar{X} = \frac{1}{16} \sum_{i=1}^{16} X_{i}$ ，则 $\mu = 11.5$ 时，该检验犯第二类错误的概率为（）.

(A) $1 - \Phi(0.5)$ (B) $1 - \Phi(1)$ (C) $1 - \Phi(1.5)$ (D) $1 - \Phi(2)$

## 【答案】(B)

【解析】

当 $\mu = 11.5 > 10$ 时， $H_0$ 为假， $H_1$ 为真。第二类错误是 $H_0$ 为假，但接受 $H_0$ 。已知拒绝域为 $W = \{\bar{X} \geq 11\}$ ，所以接受域为 $\{\bar{X} < 11\}$ ，因此第二类错误的概率为 $P\{\bar{X} < 11\}$ 。由于总体 $X \sim N(\mu, 4)$ ，且样本容量为 $n = 16$ ，所以 $\bar{X} \sim N\left(\mu, \frac{4}{16}\right)$ 。当 $\mu = 11.5$ 时， $\bar{X} \sim N\left(11.5, \frac{1}{4}\right)$ ，即 $\frac{\bar{X} - 11.5}{0.5} \sim N(0, 1)$ ，

![](assets/gailv-01.jpg)

于是 $P\left\{\bar{X}<11\right\}=P\left\{\frac{\bar{X}-11.5}{0.5}<\frac{11-11.5}{0.5}\right\}=P\{Z<-1\}=\Phi(-1)=1-\Phi(1)$ ，故答案选（B）.
