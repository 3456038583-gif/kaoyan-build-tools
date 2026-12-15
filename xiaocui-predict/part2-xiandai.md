## 线性代数 终极预测

## 一、线代常见反例&特例

## (一) 矩阵经典反例&特例

(1) 条件未给出矩阵 A 的阶数：取二阶矩阵或三阶矩阵.

(2) 条件未给出矩阵 $A \neq O: A = O$ .

(3) 条件给出 A 是可逆矩阵： $A=\begin{pmatrix}1 & & \\ & 1 & \\ & & 1\end{pmatrix}, A=\begin{pmatrix}-1 & & \\ & -1 & \\ & & -1\end{pmatrix}.$

(4) 条件给出 A 不可逆，且 $A \neq O$

$$
A = \left( \begin{array}{c c c} 1 & & \\ & 1 & \\ & & 0 \end{array} \right), \left( \begin{array}{c c c} 1 & & \\ & 0 & \\ & & 0 \end{array} \right), \left( \begin{array}{c c c} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{array} \right), \left( \begin{array}{c c c} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array} \right), \dots .
$$

(5) 条件给出或体现 $A^2 = O$ 或 $A^3 = O$

$A = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ （满足 $A^2 = O$ ）， $A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$ （满足 $A^3 = O$ ）， $\ldots$

(6) 条件给出 AB = O 且 A, B 不为零矩阵： $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ , $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ , $\ldots$ .

(7) 条件给出 AB = O 但 $BA \neq O$ : $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ , $B = \begin{pmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ , ....

(8) 条件给出 $\left|A\right|$ ，A 的特征值，A 可对角化，直接找对角阵或上三角阵.

(9) 条件给出 $A$ 相似于具体的矩阵 $B$ ，研究 $A$ 的特征值，直接令 $A = B$ .

(10) 条件给出 A 不可对角化: $A=\begin{pmatrix}1&0&1\\0&1&0\\0&0&1\end{pmatrix},\begin{pmatrix}1&1&0\\0&1&0\\0&0&0\end{pmatrix},\begin{pmatrix}1&0&0\\0&0&1\\0&0&0\end{pmatrix},\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix},\ldots$

(11) 矩阵 A 与矩阵 B 等价，但对应的列向量不等价

$$
A = \left( \begin{array}{c c c} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array} \right), B = \left( \begin{array}{c c c} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{array} \right), A = \left( \begin{array}{c c c} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{array} \right), B = \left( \begin{array}{c c c} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right), \dots .
$$

## (二) 向量组经典反例&特例

(1) 条件给出向量组 A 线性无关： $A=\begin{pmatrix}1\\0\\0\end{pmatrix},\begin{pmatrix}0\\1\\0\end{pmatrix},\begin{pmatrix}0\\0\\1\end{pmatrix},\quad A=\begin{pmatrix}1\\0\\0\end{pmatrix},\begin{pmatrix}0\\1\\0\end{pmatrix},\ldots$

(2) 条件给出向量组 A 线性相关

$$
A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 0 \end{array} \right), A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 1 \\ 1 \\ 0 \end{array} \right), \dots .
$$

(3) 条件给出向量组 A 两两线性无关（两两线性无关不代表整体无关）

$$
A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right), A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 1 \\ 1 \\ 0 \end{array} \right), \dots .
$$

(4) 条件给出向量组 A 是规范正交向量组

$$
A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right), A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ - 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ - 1 \end{array} \right), \dots .
$$

(5) 列向量 $\beta$ 可以由列向量组 A 线性表示

$$
A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right), \beta = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \beta = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \beta = \left( \begin {array}{l} 0 \\ 0 \\ 0 \end{array} \right), \dots .
$$

(6) 列向量 $\beta$ 不可由列向量组 A 线性表示

$$
A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 0 \end{array} \right), \beta = \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right), A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \beta = \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right), \dots .
$$

(7) 列向量组 A 可以由列向量组 B 线性表示

$$
A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right), B = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right), A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 0 \end{array} \right), B = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right), \dots .
$$

(8) 列向量组 $A$ 与列向量组 $B$ 等价，但对应的矩阵不一定不等价

$$
A = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right), B = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right), \left( \begin{array}{l} 1 \\ 1 \\ 1 \end{array} \right), \dots .
$$

## 二、反对称矩阵

关于反对称矩阵的结论，考前看两眼不亏！若 $A$ 为 $\pmb{n}$ 阶反对称矩阵，则：

① $A^{T} = -A$ , $a_{ij} + a_{ji} = 0$ ;

② $A$ 的特征值只能为纯虚数 $ai$ （成对出现）和0，因此若 $\pmb{n}$ 为奇数，则 $\left|A\right| = 0$ ；若 $\pmb{n}$ 为偶数，则 $\left|A\right| \geq 0$ ；

③ $r(A)$ 必定为偶数，例如若 $A$ 为3阶非零反对称矩阵，则 $r(A) = 2$ ；

④ 对于任意的向量 x，均有 $x^{T}Ax = 0$ .

## 三、伴随矩阵

(1) 矩阵 $A^{*}$ 的结构， $A^{*}=\begin{pmatrix}A_{11}&A_{21}&\cdots&A_{n1}\\A_{12}&A_{22}&\cdots&A_{n2}\\\vdots&\vdots&&\vdots\\A_{1n}&A_{2n}&\cdots&A_{nn}\end{pmatrix}.$

题目条件给出 $ka_{ij} = A_{ij}$ ，说明 $A^{*} = kA^{T}$ .

(2) 行列式的行列展开.

(3) $A^{*}A = AA^{*} = |A|E.$

(4) $r(A^{*}) = \begin{cases} n, & r(A) = n, \\ 1, & r(A) = n - 1, \\ 0, & r(A) < n - 1. \end{cases}$

若 $A$ 为三阶矩阵，当且仅当 $A$ 可逆或 $A = O$ ，有 $r(A) = r(A^{*})$

(5) 若 $A$ 不可逆, $A^{*} \neq O$ , 则 $A$ 的每一列均为 $A^{*}x = 0$ 的解向量, $A^{*}$ 的每一列均为 $Ax = 0$ 的解向量.

(6) $A^{*}$ 和 $A$ 的特征值/特征向量的关系.

若三阶矩阵 $A$ 特征值为 $\lambda_1, \lambda_2, \lambda_3$ ，无论矩阵 $A$ 是否可逆，其伴随矩阵 $A^*$ 特征值必定为 $\lambda_2\lambda_3, \lambda_1\lambda_3, \lambda_1\lambda_2$ .

# 四、矩阵的秩

## (1) 矩阵秩的定义

矩阵 A 中最高阶非零子式的阶数称为矩阵 A 的秩，记作 $r(A)$ . （留意） $A = O \Leftrightarrow r(A) = 0, A \neq O \Leftrightarrow r(A) \geq 1;$

## (2) 矩阵秩的相关公式

1. $0 \leq r(A_{m \times n}) \leq \min \{m, n\}$ ;

2. $r(A) = r(A^{\mathrm{T}}) = r(AA^{\mathrm{T}}) = r(kA)(k \neq 0)$ ; (留意)

3. $r(A + B)\leq r(A) + r(B)$

4. $\max \{r(A), r(B)\} \leq r(A, B) \leq r(A) + r(B)$ ;

5. $r(A) + r(B) - n \leq r(AB) \leq \min \{r(A), r(B)\}$ ;

6. 若 $A$ 可逆，则 $r(AB) = r(B), r(BA) = r(B)$ ;

【推广】若矩阵 P 列满秩， $r(PA)=r(A)$ ，若矩阵 P 行满秩， $r(AP)=r(A)$ .（留意）

7. Sylvester 不等式：若 A 为 $m \times n$ 阶矩阵，B 为 $n \times l$ 阶矩阵，则 $r(A) + r(B) - n \leq r(AB)$ ;

8. 若 $A_{m \times n} B_{n \times s} = O$ ，则 $r(A) + r(B) \leq n$ ；

9. 设 A 是 n 阶矩阵，则 $r(A^{*})=\left\{\begin{aligned}n,&r(A)=n,\\ 1,&r(A)=n-1,\\ 0,&r(A)<n-1.\end{aligned}\right.$

10. 分块矩阵的秩（留意）

广义倍加初等变换：将分块矩阵某一行左乘一矩阵加到另一行上，分块矩阵秩不变；将分块矩阵某一列右乘一矩阵加到另一列上，分块矩阵秩不变.

① $r(A, AB) = r(A)$ , $r\begin{pmatrix} A \\ BA \end{pmatrix} = r(A)$ .

  

② $r\begin{pmatrix} A & C \\ O & B \end{pmatrix} \geq r(A) + r(B)$ .

③ $r\left( \begin{array}{ll}A & O\\ O & B \end{array} \right) = r\left( \begin{array}{ll}A & AB\\ O & B \end{array} \right) = r\left( \begin{array}{ll}A & O\\ BA & B \end{array} \right) = r(A) + r(B).$

例、【2023 数一 5】已知 $n$ 阶矩阵 $A, B, C$ 满足 $ABC = O$ ， $E$ 为 $n$ 阶单位矩阵，记 $\left( \begin{array}{ll} O & A \\ BC & E \end{array} \right), \left( \begin{array}{ll} AB & C \\ O & E \end{array} \right), \left( \begin{array}{ll} E & AB \\ AB & O \end{array} \right)$ 的秩分别为 $r_1, r_2, r_3$ ，则（） (A) $r_1 \leq r_2 \leq r_3$ (B) $r_1 \leq r_3 \leq r_2$ (C) $r_3 \leq r_1 \leq r_2$ (D) $r_2 \leq r_1 \leq r_3$

# 五、初等变换的进阶理解

## (1) 初等变换应用

① 矩阵的求逆；

② 计算矩阵的秩；

③ 求极大无关组；

③ 方程组求解 / 计算矩阵的特征向量.

【注】若 $m \times n$ 阶矩阵 $A$ 列满秩，则通过一系列初等行变换可将其化简为 $\left( \begin{array}{c}E_n\\ O \end{array} \right)$ ；反之，若 $m \times n$ 阶矩阵 $A$ 行满秩，则通过一系列初等列变换可将其化简为 $(E_m\quad O)$ .

## (2) 初等变换进阶理解（留意）

矩阵 $A$ 经过初等列变换后得到矩阵 $B \Leftrightarrow \exists$ 可逆矩阵 $P$ ，满足 $AP = B$ 或 $BP = A \Leftrightarrow$ 矩阵方程 $AX = B$ 有解，矩阵方程 $BX = A$ 有解 $\Leftrightarrow$ 矩阵 $A, B$ 对应的列向量组等价（能相互线性表示） $\Leftrightarrow$ 方程组 $A^T x = 0$ 与 $B^T x = 0$ 同解.

## (3) $AB$ 与 $A, B$ 的关系

AB 对应列向量组可由 A 对应列向量组线性表示，

  

$AB$ 对应行向量组可由 $B$ 对应行向量组线性表示.

# 六、向量组等价

## (1) 定义

若向量组 $\alpha_{1},\alpha_{2},\cdots,\alpha_{m}$ 与 $\beta_{1},\beta_{2},\cdots,\beta_{s}$ 可相互线性表示，则称向量组 $\alpha_{1},\alpha_{2},\cdots,\alpha_{m}$ 与 $\beta_{1},\beta_{2},\cdots,\beta_{s}$ 等价.

【注】记 $A=\left(\alpha_{1},\alpha_{2},\cdots,\alpha_{m}\right)$ ， $B=\left(\beta_{1},\beta_{2},\cdots,\beta_{s}\right)$ ，若列向量组A与B等价，则说明方程组 $A^{T}x=0$ 与 $B^{T}x=0$ 同解.

## (2) 向量组等价与矩阵等价的区别与联系（留意）

<table><tr><td>关系</td><td>矩阵A与B等价</td><td>列向量组A与B等价</td></tr><tr><td>变换形式</td><td>矩阵A与B可通过初等行、列变换相互转换，需要矩阵A与B同型</td><td>列向量组A与B可相互线性表示，不需要A与B同型</td></tr><tr><td>充要条件</td><td>①矩阵A与B同型
②r(A)=r(B)</td><td>r(A)=r(B)=r(A|B)</td></tr></table>

## 七、克拉默法则

若非齐次线性方程组 Ax=b 有唯一解，矩阵 A 为 n 阶方阵，记 $A=\left(\alpha_{1},\alpha_{2},\ldots,\alpha_{n}\right)$ ，方程组唯一的解向量为 $x=\left(x_{1},x_{2},\ldots,x_{n}\right)^{T}$ ，则 $x_{i}=\frac{\left|\alpha_{1},\ldots,\alpha_{i-1},b,\alpha_{i+1},\ldots,\alpha_{n}\right|}{\left|A\right|}$ ， $i=1,2,\ldots,n$ .

例、【2008数一/二/三】设 $n$ 元线性方程组 $Ax = b$ ，其中 $A = \left( \begin{array}{cccccc} 2a & 1 & & & & \\ a^2 & 2a & 1 & & & \\ & a^2 & 2a & 1 & & \\ & & \ddots & \ddots & \ddots & \\ & & & a^2 & 2a & 1 \\ & & & & a^2 & 2a \end{array} \right), x = \left( \begin{array}{c} x_1 \\ x_2 \\ \vdots \\ x_n \end{array} \right), b = \left( \begin{array}{c} 1 \\ 0 \\ \vdots \\ 0 \end{array} \right).$

(1) 证明行列式 $\left|A\right|=(n+1)a^{n}$ ;

(2) 当 $a$ 为何值时, 该方程组有唯一解, 并求 $x_{1}$ ;

(3) 当 $a$ 为何值时, 该方程组有无穷多解, 并求通解.

## 八、方程组同解与公共解

## - 超级热门的考点之一，留意！

① Ax=0 的解向量为 Bx=0 的解向量 $\Leftrightarrow r(A)=r\begin{pmatrix}A\\B\end{pmatrix}$ ;

② Ax=0 与 Bx=0 有非零公共解 $\Leftrightarrow r\begin{pmatrix} A \\ B \end{pmatrix}<n$ （n 为矩阵 A 和 B 的列数）;

③ Ax=0 与 Bx=0 同解 $\Leftrightarrow$ 矩阵 A 与 B 对应的行向量组等价 $\Leftrightarrow r(A)=r(B)=r\begin{pmatrix}A\\B\end{pmatrix}\Leftrightarrow Ax=0$ 的解向量为 Bx=0 的解向量且 $r(A)=r(B)$ .

【注】非齐次方程组的同解与公共解问题可对上述判定条件拓展得到.

一些比较特殊的同解方程组，

① $A^T Ax = 0$ 与 $Ax = 0$ 同解；

② 若矩阵 $P$ 列满秩, 则 $PAx = 0$ 与 $Ax = 0$ 同解;

③ 对于 $n$ 阶矩阵 $A$ ， $A^n x = 0$ 与 $A^{n + 1}x = 0$ 同解（例如3阶 $A$ ， $A^3 x = 0$ 与 $A^4 x = 0$ 同解）.

# 九、特征值、特征向量

## (1) 特征多项式与特征方程

特征多项式是与方阵 $A$ 相关的多项式函数，定义为 $f(\lambda) = |\lambda E - A| = \lambda^n + a_1\lambda^{n-1} + \ldots + a_{n-1}\lambda + a_n$ . 特征多项式的根即为方阵 $A$ 的特征值. 题目条件说明特征多项式有重根，等同于方阵 $A$ 存在多重特征值～特征方程是 $|\lambda E - A| = 0$ ，特征方程的解即为方阵 $A$ 的特征值.

## (2) 特征值、特征向量能否反推（留意）

<table><tr><td>A</td><td> $A + {kE}$ </td><td>kA</td><td> ${A}^{k}$ </td><td> $f\left( A\right)$ </td><td> ${A}^{-1}$ </td><td> ${A}^{ * }$ </td><td> ${A}^{T}$ </td><td> ${P}^{-1}{AP}$ </td></tr><tr><td> $\lambda$ </td><td> $\lambda + k$ </td><td> ${k\lambda }$ </td><td> ${\lambda }^{k}$ </td><td> $f\left( \lambda \right)$ </td><td> $\frac{1}{\lambda }$ </td><td> $\frac{\left| A\right| }{\lambda }$ </td><td> $\lambda$ </td><td> $\lambda$ </td></tr><tr><td> $\alpha$ </td><td> $\alpha$ </td><td> $\alpha$ </td><td> $\alpha$ </td><td> $\alpha$ </td><td> $\alpha$ </td><td> $\alpha$ </td><td>不确定</td><td> ${P}^{-1}\alpha$ </td></tr></table>

<table><thead><tr><th>已知矩阵特征值 $\lambda$、特征向量 $\alpha$</th><th>能反推 $A$ 的特征值？</th><th>能反推 $A$ 的特征向量？</th></tr></thead><tbody><tr><td>$A+kE$</td><td>$\lambda-k$</td><td>$\alpha$</td></tr><tr><td>$kA$</td><td>$\frac{1}{k}\lambda$</td><td>$\alpha$</td></tr><tr><td>$A^k$</td><td>不确定</td><td>不确定</td></tr><tr><td>$f(A)$</td><td>不确定</td><td>不确定</td></tr><tr><td>$A^{-1}$</td><td>$\frac{1}{\lambda}$</td><td>$\alpha$</td></tr><tr><td>$A^*$</td><td>$\lambda\neq 0$ 时确定为 $\frac{|A|}{\lambda}$</td><td>$\lambda\neq 0$ 时确定为 $\alpha$</td></tr><tr><td>$A^T$</td><td>$\lambda$</td><td>不确定</td></tr><tr><td>$P^{-1}AP$</td><td>$\lambda$</td><td>$P\alpha$</td></tr></tbody></table>

【注】若 $f(A)$ 对应的 $f(x)$ 严格单调，则 $f(A)$ 有特征值 $\lambda$ ，可对应确定 A 的特征值.

(3) $AB$ 与 $BA$

设 $A_{m \times n}, B_{n \times m}$ ，则 $AB$ 与 $BA$ 有相同的非零特征值（且重数相同），则也说明 $tr(AB) = tr(BA)$ .

特殊地，当 $A, B$ 均为方阵时， $AB$ 与 $BA$ 特征值完全相同.

## 十、相似与相似对角化

## (一) 一般矩阵的相似计算

若题目要求可逆矩阵 $P$ 满足 $P^{-1}AP = B$

① 矩阵 A, B 可对角化：利用矩阵相似的传递性，计算出可逆矩阵 $P_{1}, P_{2}$ ，满足 $P_{1}^{-1}AP_{1} = \Lambda = P_{2}^{-1}BP_{2}$ ，即可得到可逆矩阵 $P = P_{1}P_{2}^{-1}$ 。这类问题的思路不难，但计算量超大 ☺！

② 矩阵 $A, B$ 不可对角化:

以三阶矩阵为例，根据 $P^{-1}AP = B$ 可得 $AP = PB$ ，记 $P = (\alpha_{1},\alpha_{2},\alpha_{3})$ ， $PB = (\beta_1,\beta_2,\beta_3)$ ，则 $AP = PB$ 可转化为 $\left\{ \begin{array}{l}A\alpha_{1} = \beta_{1},\\ A\alpha_{2} = \beta_{2},\\ A\alpha_{3} = \beta_{3}, \end{array} \right.$ 即三个方程组的求解.三个方程组对应的解向量即可作为 $\alpha_{1},\alpha_{2},\alpha_{3}$

例、【2019数一21/2019数二23/2019数三21】已知矩阵 $A = \begin{pmatrix} -2 & -2 & 1\\ 2 & x & -2\\ 0 & 0 & -2 \end{pmatrix}$ 与 $B = \begin{pmatrix} 2 & 1 & 0\\ 0 & -1 & 0\\ 0 & 0 & y \end{pmatrix}$ 相似.

(1) 求 x, y 的值;

(2) 求可逆矩阵 $P$ , 使得 $P^{-1}AP = B$ .

## 【解析】

（1）由 $A$ 与 $B$ 相似， $\left|A\right| = \left|B\right|$ tr(A)=tr(B)，

所以 $-2(-2x + 4) = -2y$ ， $x - 4 = 1 + y$ ，解得 $x = 3$ ， $y = -2$

(2) 此时 $A$ 的特征值为 $\lambda_{1} = 2, \lambda_{2} = -1, \lambda_{3} = -2$ ,

对应可计算得到特征向量为 $\xi_{1} = \left( \begin{array}{c}1\\ -2\\ 0 \end{array} \right),\xi_{2} = \left( \begin{array}{c} - 2\\ 1\\ 0 \end{array} \right),\xi_{3} = \left( \begin{array}{c}1\\ -2\\ -4 \end{array} \right).$

因此存在可逆矩阵 $P_{1} = \left( \begin{array}{ccc}1 & -2 & 1\\ -2 & 1 & -2\\ 0 & 0 & -4 \end{array} \right)$ ，满足 $P_{1}^{-1}AP_{1} = \left( \begin{array}{ccc}2 & & \\ & -1 & \\ & & -2 \end{array} \right).$

对 B，相应的计算特征向量为 $\eta_{1}=\begin{pmatrix}1\\0\\0\end{pmatrix}$ ， $\eta_{2}=\begin{pmatrix}1\\-3\\0\end{pmatrix}$ ， $\eta_{3}=\begin{pmatrix}0\\0\\1\end{pmatrix}$ .

因此存在可逆矩阵 $P_{2} = \left( \begin{array}{ccc}1 & 1 & 0\\ 0 & -3 & 0\\ 0 & 0 & 1 \end{array} \right)$ ，满足 $P_{2}^{-1}BP_{2} = \left( \begin{array}{ccc}2 & & \\ & -1 & \\ & & -2 \end{array} \right).$

于是 $P = P_{1}P_{2}^{-1} = \left( \begin{array}{ccc}1 & -2 & 1\\ -2 & 1 & -2\\ 0 & 0 & -4 \end{array} \right)\left( \begin{array}{ccc}1 & \frac{1}{3} & 0\\ 0 & -\frac{1}{3} & 0\\ 0 & 0 & 1 \end{array} \right) = \left( \begin{array}{ccc}1 & 1 & 1\\ -2 & -1 & -2\\ 0 & 0 & -4 \end{array} \right).$

例、若矩阵 $A = \begin{pmatrix} 5 & -a & 0 \\ 1 & a + 2 & 0 \\ 0 & 0 & 2 \end{pmatrix}$ 不可相似对角化，其中 $a$ 为参数.

(1) 计算 a 的取值;

（2）判断是否存在可逆矩阵 $P$ ，使得 $P^{-1}AP = B$ ，其中 $B = \begin{pmatrix} 2a + 2 & 2 & 0\\ 0 & 2a + 2 & 0\\ 0 & 0 & 2 \end{pmatrix}$ .若不存在，说明理由；若存在，试找出一个满足的可逆矩阵 $P$ ：

【解析】

$$
\left| A - \lambda E \right| = \left| \begin{array}{c c c} 5 - \lambda & - a & 0 \\ 1 & (a + 2) - \lambda & 0 \\ 0 & 0 & 2 - \lambda \end{array} \right| = (2 - \lambda) \left[ \lambda^ {2} - (a + 7) \lambda + 6 a + 1 0 \right],
$$

由于矩阵 $A$ 不可相似对角化，则矩阵 $A$ 必定存在多重特征值. 接下来分类讨论，

① 若 $\lambda = 2$ 为三重特征值，则 $a + 7 = 4, 6a + 10 = 4$ ，无解，故不可能出现三重特征值.

② 若 $\lambda = 2$ 为二重特征值，则 $\lambda = 2$ 也为 $\lambda^2 - (a + 7)\lambda + 6a + 10 = 0$ 的根，代入可得 $a = 0$

当 $a = 0$ 时， $\lambda = 2$ 为二重特征值， $A - 2E = \begin{pmatrix} 3 & 0 & 0\\ 1 & 0 & 0\\ 0 & 0 & 0 \end{pmatrix}$ ， $r(A - 2E) = 1$ ， $\lambda = 2$ 对应两个线性无关的特征向量，此时矩阵 $A$ 能够相似对角化，不满足.

③ 若 $\lambda^2 - (a + 7)\lambda + 6a + 10 = 0$ 出现二重特征值， $\Delta = (a + 7)^2 - 4(6a + 10) = a^2 - 10a + 9 = (a - 1)(a - 9) = 0$ 即当 $a = 1$ 或 $a = 9$ 时， $\lambda^2 - (a + 7)\lambda + 6a + 10 = 0$ 出现二重特征值.

当 $a = 1$ 时， $\lambda^2 - (a + 7)\lambda + 6a + 10 = (\lambda - 4)^2$ ， $\lambda = 4$ 为二重特征值， $A - 4E = \begin{pmatrix} 1 & -1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & -2 \end{pmatrix}$

$r(A-4E)=2$ ， $\lambda=4$ 对应只有一个线性无关的特征向量，此时矩阵 A 不能相似对角化，满足.

当 $a = 9$ 时， $\lambda^2 -(a + 7)\lambda +6a + 10 = (\lambda -8)^2$ ， $\lambda = 8$ 为二重特征值， $A - 8E = \left( \begin{array}{ccc} - 3 & -9 & 0\\ 1 & 3 & 0\\ 0 & 0 & -6 \end{array} \right)$

$r(A-8E)=2$ ， $\lambda=8$ 对应只有一个线性无关的特征向量，此时矩阵 A 不能相似对角化，满足. …2 分
综上所述，a=1 或 a=9，能使得矩阵 A 不能相似对角化.

(2) 当 $a = 9$ 时， $B = \begin{pmatrix} 20 & 2 & 0 \\ 0 & 20 & 0 \\ 0 & 0 & 2 \end{pmatrix}$ ，特征值为 $20, 20, 2$ 与矩阵 $A$ 的特征值不同，故当 $a = 9$ 时，矩阵 $A$ 必定不

## 可能相似于矩阵 $B$

...1分

当 $a = 1$ 时， $B = \begin{pmatrix} 4 & 2 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 2 \end{pmatrix}$ ，矩阵 $A$ 可能与矩阵 $B$ 相似，不妨假设存在 $P = (\alpha_{1}, \alpha_{2}, \alpha_{3})$ ，满足 $P^{-1}AP = \begin{pmatrix} 4 & 2 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 2 \end{pmatrix}$ .

因此 $AP = \begin{pmatrix} 4 & 2 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 2 \end{pmatrix} P$ ， $A(\alpha_1, \alpha_2, \alpha_3) = (\alpha_1, \alpha_2, \alpha_3)\begin{pmatrix} 4 & 2 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 2 \end{pmatrix}$ ，即 $(A\alpha_1, A\alpha_2, A\alpha_3) = (4\alpha_1, 2\alpha_1 + 4\alpha_2, 2\alpha_3)$ ，说明方程组 $\left\{ \begin{array}{l} A\alpha_1 = 4\alpha_1, \\ A\alpha_2 = 2\alpha_1 + 4\alpha_2, \\ A\alpha_3 = 2\alpha_3 \end{array} \right.$ 有解.

接下来，对方程组求解，计算 $\alpha_{1}, \alpha_{2}, \alpha_{3}$ .

$A\alpha_{1} = 4\alpha_{1}\rightarrow (A - 4E)\alpha_{1} = 0,A - 4E = \left( \begin{array}{lll}1 & -1 & 0\\ 1 & -1 & 0\\ 0 & 0 & -2 \end{array} \right),$ 解得 $\alpha_{1} = \left( \begin{array}{l}k_{1}\\ k_{1}\\ 0 \end{array} \right).$

将 $\alpha_{1} = \left( \begin{array}{c}k_{1}\\ k_{1}\\ 0 \end{array} \right)$ 代入方程 $A\alpha_{2} = 2\alpha_{1} + 4\alpha_{2}$ ，由 $(A - 4E)\alpha_{2} = 2\alpha_{1}$ ，解得 $\alpha_{2} = \left( \begin{array}{c}2k_{1} + k_{2}\\ k_{2}\\ 0 \end{array} \right),$

$A\alpha_{3} = 2\alpha_{3}\rightarrow (A - 2E)\alpha_{3} = 0,A - 2E = \left( \begin{array}{lll}3 & -1 & 0\\ 1 & 1 & 0\\ 0 & 0 & 0 \end{array} \right),$ 解得 $\alpha_{3} = \left( \begin{array}{l}0\\ 0\\ k_{3} \end{array} \right),$

则 $P = \begin{pmatrix} k_1 & 2k_1 + k_2 & 0 \\ k_1 & k_2 & 0 \\ 0 & 0 & k_3 \end{pmatrix}$ ，要满足 $P$ 可逆，即 $\left|P\right| = \begin{vmatrix} k_1 & 2k_1 + k_2 & 0 \\ k_1 & k_2 & 0 \\ 0 & 0 & k_3 \end{vmatrix} = -2k_1^2 k_3 \neq 0$

当 $a = 1$ 时，存在 $P = \begin{pmatrix} k_1 & 2k_1 + k_2 & 0 \\ k_1 & k_2 & 0 \\ 0 & 0 & k_3 \end{pmatrix}$ ，其中 $k_{1} \neq 0, k_{3} \neq 0$ ，使得 $P^{-1}AP = B$ .

...4分

## （二）矩阵相似对角化计算

(1) 数值型矩阵的相似对角化&实对称矩阵的正交对角化计算

(2) 利用特征值、特征向量的性质进行对角化计算

(3) 反求矩阵

(4) 矩阵的高次幂计算

(5) 矩阵的拆分 (留意)

例、（2021数一21）已知 $A = \begin{bmatrix} a & 1 & -1\\ 1 & a & -1\\ -1 & -1 & a \end{bmatrix}.$

(1) 求正交矩阵 $P$ , 使得 $P^{T} A P$ 为对角矩阵;

(2) 求正定矩阵 C，使得 $C^{2}=(a+3)E-A$ ，其中 E 为 3 阶单位矩阵.

## 【解析】

（1）矩阵 A 的特征多项式为 $\left|\lambda E-A\right|=\left(\lambda-a+1\right)^{2}\left(\lambda-a-2\right)$ ，所以特征值为 $\lambda_{1}=\lambda_{2}=a-1,\quad\lambda_{3}=a+2$ .
当 $\lambda=a-1$ 时，由 $(A-(a-1)E)x=0$ ，可取两个线性无关的特征向量 $\alpha_{1}=\begin{pmatrix}-1\\1\\0\end{pmatrix},\quad\alpha_{2}=\begin{pmatrix}1\\0\\1\end{pmatrix}$ 对 $a_{1},\alpha_{2}$ 作施密特正交化，解得 $\beta_{1}=\alpha_{1}$ ，则 $\beta_{2}=\begin{pmatrix}\frac{1}{2}\\ \frac{1}{2}\\ 1\end{pmatrix}$ ，单位化得 $\gamma_{1}=\begin{pmatrix}-\frac{1}{\sqrt{2}}\\ \frac{1}{\sqrt{2}}\\ 0\end{pmatrix}$ ， $\gamma_{2}=\begin{pmatrix}\frac{1}{\sqrt{6}}\\ \frac{1}{\sqrt{6}}\\ \frac{2}{\sqrt{6}}\end{pmatrix}$ .
当 $\lambda=a+2$ 时，由 $(A-(a+2)E)x=0$ 。可取特征向量 $\alpha_{3}$ ，其系数为 $\begin{pmatrix}-1\\ -1\\ 1\end{pmatrix}$ ，单位化得 $\gamma_{3}=\begin{pmatrix}-\frac{1}{\sqrt{3}}\\ -\frac{1}{\sqrt{3}}\\ \frac{1}{\sqrt{3}}\end{pmatrix}$ 取 $P = (\gamma_{1}, \gamma_{2}, \gamma_{3})$ ，则 P 为正交矩阵，且 $P^{T}AP=\begin{pmatrix}a-1 & a-1 & \\ & a+2\end{pmatrix}$ .
(2) 令 $B = (a + 3)E - A$ ，则 B 的系数为 $\begin{pmatrix}3 & -1 & 1 \\ -1 & 3 & 1 \\ 1 & 1 & 3\end{pmatrix}$ ，由（1）知 $P^{T}BP=\begin{pmatrix}4 & \\ & 4 & \\ & & 1\end{pmatrix}$ ,
则 $B = P \begin{pmatrix} 4 & \\ & 4 & \\ & & 1 \end{pmatrix} P^{T} = P \begin{pmatrix} 2 & \\ & 2 & \\ & & 1 \end{pmatrix} \begin{pmatrix} 2 & \\ & 2 & \\ & & 1 \end{pmatrix} P^{T} = P \begin{pmatrix} 2 & \\ & 2 & \\ & & 1 \end{pmatrix} P^{T} P \begin{pmatrix} 2 & \\ & 2 & \\ & & 1 \end{pmatrix} P^{T}$ ,
所以 $C = P \begin{pmatrix} 2 & \\ & 2 & \\ & & 1 \end{pmatrix} P^{T} = \begin{pmatrix} \frac{5}{3} & -\frac{1}{3} & \frac{1}{3} \\ -\frac{1}{3} & \frac{5}{3} & \frac{1}{3} \\ \frac{1}{3} & \frac{1}{3} & \frac{5}{3} \end{pmatrix}$ .

## 十一、二次型

## (一) 二次型的秩

二次型的系数矩阵不唯一，但考研中二次型默认研究实对称的系数矩阵，若遇到二次型 $f = x^{T}Ax$ ，矩阵 $A$ 非实对称，可将其转化成实对称的形式 $\frac{1}{2}\left(A + A^{T}\right)$ 后再处理.

二次型的秩为实对称的系数矩阵的秩. (留意)

例1、二次型 $f(x_{1},x_{2},x_{3}) = (x_{1},x_{2},x_{3})\left( \begin{array}{ccc}1 - a & 2a & -1\\ 2 & 1 - a & 1\\ 1 & -1 & 1 \end{array} \right)\left( \begin{array}{c}x_{1}\\ x_{2}\\ x_{3} \end{array} \right)$ 的秩为2，求常数 $a$

## (二)二次型计算 (重点留意)

【配方法与正交变换法的区别与联系 😂】

## “配方可逆合同，正交正交相似”

<table><tr><td></td><td>配方法</td><td>正交变换法</td></tr><tr><td rowspan="2">求出的变换</td><td colspan="2">均为可逆变换,且可逆变换的矩阵不唯一</td></tr><tr><td>非正交矩阵,
每一列非系数矩阵的特征向量</td><td>是正交矩阵
每一列为系数矩阵的特征向量</td></tr><tr><td rowspan="2">得到的标准型</td><td colspan="2">均能体现二次型的正、负惯性指数</td></tr><tr><td>平方项系数不唯一</td><td>平方项系数确定,均为系数矩阵的特征值</td></tr><tr><td>变换前后二次型对应
系数矩阵的联系</td><td>满足合同,不一定相似</td><td>不仅满足合同,而且相似</td></tr></table>

(1) 二次型化标准型、规范型

(2) $f(x_{1},x_{2},x_{3}) = 0$ 求解

① 若题目条件给出的二次型为几个平方项的和，例如 $f(x_{1}, x_{2}, x_{3}) = (x_{1} - x_{2})^{2} + (x_{2} - x_{3})^{2} + (x_{3} - x_{1})^{2}$ ，此时要计算 $f(x_{1}, x_{2}, x_{3}) = 0$ ，可通过对方程组 $\left\{ \begin{array}{l} x_{1} - x_{2} = 0, \\ x_{2} - x_{3} = 0, \\ x_{3} - x_{1} = 0 \end{array} \right.$ 求解得到.

② 对于一般的二次型，可利用配方法或正交变换法找到可逆变换 $x = Cy$ 将 $f(x_{1}, x_{2}, \ldots, x_{n})$ 化为标准型 $f(y_{1}, y_{2}, \ldots, y_{n})$ ，再计算出 $f(y_{1}, y_{2}, \ldots, y_{n}) = 0$ 的向量 $y$ ，由 $x = Cy$ ，即可求出向量 $x!$

(3) 二次型的最值

要计算在 $x^{T}x = k$ 时，二次型 $f(x_{1},x_{2},\dots,x_{n})$ 的最值，咱们可以通过正交变换得到由特征值构成的标准型 $f(y_{1},y_{2},\dots,y_{n})$ 后，转化为计算在 $y^{T}y = k$ 时， $f(y_{1},y_{2},\dots,y_{n})$ 的最值.

(4)两个二次型同时化标准型（未曾考过）

(5) 二次型的合同变换

二次型 $x^{T}Ax$ 经可逆/正交变换 $x = Cy$ 得到另一二次型 $y^{T}By$ .

例、【2022数一第21题】已知二次型 $f(x_{1},x_{2},x_{3}) = \sum_{i=1}^{3}\sum_{j=1}^{3}ijx_{i}x_{j}$ .

(1) 求 $f(x_1, x_2, x_3)$ 对应的矩阵； (2) 求正交变换 $x = Qy$ 将 $f(x_1, x_2, x_3)$ 化为标准形； (3) 求 $f(x_1, x_2, x_3) = 0$ 的解.

【解析】
(1) 由 $f(x_1, x_2, x_3) = \sum_{i=1}^{3} \sum_{j=1}^{3} ijx_i x_j$ ，展开得 $f(x_1, x_2, x_3) = x_1^2 + 4x_2^2 + 9x_3^2 + 4x_1x_2 + 6x_1x_3 + 12x_2x_3$ .

因此 $f(x_1, x_2, x_3) = X^T A X$ ，其中 $X = (x_1, x_2, x_3)^T$ ，且二次型对应的矩阵为 $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{pmatrix}$ .

(2) 由 $|A - \lambda E| = \begin{vmatrix} 1 - \lambda & 2 & 3 \\ 2 & 4 - \lambda & 6 \\ 3 & 6 & 9 - \lambda \end{vmatrix} = -\lambda^2 (\lambda - 14) = 0$ ，得特征值为 $\lambda_1 = \lambda_2 = 0, \lambda_3 = 14$ .

当 $\lambda = 0$ 时，解方程 $A X = 0$ ，即 $\begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{pmatrix} X = 0$ . 其基础解系可取为 $\alpha_1 = \begin{pmatrix} -2 \\ 1 \\ 0 \end{pmatrix}, \alpha_2 = \begin{pmatrix} -3 \\ 0 \\ 1 \end{pmatrix}$ .

当 $\lambda = 14$ 时，解 $(A - 14E)X = 0$ ，可取特征向量 $\alpha_3 = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ .

将三个向量正交单位化，可得 $\gamma_1 = \frac{1}{\sqrt{5}} \begin{pmatrix} -2 \\ 1 \\ 0 \end{pmatrix}, \gamma_2 = \frac{1}{\sqrt{70}} \begin{pmatrix} -3 \\ -6 \\ 5 \end{pmatrix}, \gamma_3 = \frac{1}{\sqrt{14}} \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ .

令 $Q = (\gamma_1, \gamma_2, \gamma_3) = \begin{pmatrix} -\frac{2}{\sqrt{5}} & -\frac{3}{\sqrt{70}} & \frac{1}{\sqrt{14}} \\ \frac{1}{\sqrt{5}} & -\frac{6}{\sqrt{70}} & \frac{2}{\sqrt{14}} \\ 0 & \frac{5}{\sqrt{70}} & \frac{3}{\sqrt{14}} \end{pmatrix}$ . 此时有 $Q^T A Q = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 14 \end{pmatrix}$ .

因此经过正交变换 $X = QY$ ，二次型化为标准形 $f = 14y_3^2$ .

(3) 由正交变换 $X = QY$ ，可知 $f(x_1, x_2, x_3) = 14y_3^2$ . 因此 $f(x_1, x_2, x_3) = 0$ 等价于 $14y_3^2 = 0$ ，即 $y_3 = 0$ .

于是可令 $y_1 = k_1, y_2 = k_2, k_1, k_2 \in \mathbb{R}$ . 故 $Y = \begin{pmatrix} k_1 \\ k_2 \\ 0 \end{pmatrix}$ .

由 $X = QY$ ，可得 $X = \begin{pmatrix} -\frac{2}{\sqrt{5}} & -\frac{3}{\sqrt{70}} & \frac{1}{\sqrt{14}} \\ \frac{1}{\sqrt{5}} & -\frac{6}{\sqrt{70}} & \frac{2}{\sqrt{14}} \\ 0 & \frac{5}{\sqrt{70}} & \frac{3}{\sqrt{14}} \end{pmatrix} \begin{pmatrix} k_1 \\ k_2 \\ 0 \end{pmatrix} = k_1\frac{1}{\sqrt{5}}\begin{pmatrix} -2 \\ 1 \\ 0 \end{pmatrix} + k_2\frac{1}{\sqrt{70}}\begin{pmatrix} -3 \\ -6 \\ 5 \end{pmatrix}$ .

所以方程 $f(x_1, x_2, x_3) = 0$ 的全部解为 $X = \frac{k_1}{\sqrt{5}}\begin{pmatrix} -2 \\ 1 \\ 0 \end{pmatrix} + \frac{k_2}{\sqrt{70}}\begin{pmatrix} -3 \\ -6 \\ 5 \end{pmatrix}, k_1, k_2 \in \mathbb{R}$ .

例、【2022数二22/2022数三21】已知二次型 $f(x_{1},x_{2},x_{3}) = 3x_{1}^{2} + 4x_{2}^{2} + 3x_{3}^{2} + 2x_{1}x_{3}$ .

(1) 求正交变换 Q，使正交变换 x = Qy 将二次型 $f(x_{1}, x_{2}, x_{3})$ 化为标准形.

(2) 证明： $\min_{x\neq0}\frac{f(x)}{x^{T}x}=2$ .

【解析】

(1) 由 $f(x_{1},x_{2},x_{3}) = 3x_{1}^{2} + 4x_{2}^{2} + 3x_{3}^{2} + 2x_{1}x_{3}$ ，可知其对应的实对称矩阵为 $A = \begin{pmatrix} 3 & 0 & 1 \\ 0 & 4 & 0 \\ 1 & 0 & 3 \end{pmatrix}$ .

先求 $A$ 的特征值. $|A - \lambda E| = \left| \begin{array}{ccc}3 - \lambda & 0 & 1\\ 0 & 4 - \lambda & 0\\ 1 & 0 & 3 - \lambda \end{array} \right| = (4 - \lambda)[(3 - \lambda)^2 -1] = (4 - \lambda)(2 - \lambda)(4 - \lambda) = 0.$

故 $\lambda_1 = 2, \lambda_2 = \lambda_3 = 4$ .

当 $\lambda = 2$ 时，由 $(A - 2E)X = 0$ 得 $\left( \begin{array}{lll}1 & 0 & 1\\ 0 & 2 & 0\\ 1 & 0 & 1 \end{array} \right)\left( \begin{array}{l}x_1\\ x_2\\ x_3 \end{array} \right) = 0,$ 可取特征向量 $a_1 = \left( \begin{array}{c} - 1\\ 0\\ 1 \end{array} \right).$ 单位化得 $\gamma_{1} = \frac{1}{\sqrt{2}}\left( \begin{array}{c} - 1\\ 0\\ 1 \end{array} \right).$

当 $\lambda = 4$ 时，由 $(A - 4E)X = 0$ 得 $\left( \begin{array}{lll} - 1 & 0 & 1\\ 0 & 0 & 0\\ 1 & 0 & -1 \end{array} \right)\left( \begin{array}{l}x_{1}\\ x_{2}\\ x_{3} \end{array} \right) = 0,$ 即 $x_{1} = x_{3}$

可取两个线性无关的特征向量 $\alpha_{2} = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}, \alpha_{3} = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ . 单位化后得 $\gamma_{2} = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}, \gamma_{3} = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ .

综上所述，作正交变换 $x = Qy = \left( \begin{array}{ccc} - \frac{1}{\sqrt{2}} & 0 & \frac{1}{\sqrt{2}}\\ 0 & 1 & 0\\ \frac{1}{\sqrt{2}} & 0 & \frac{1}{\sqrt{2}} \end{array} \right)y$ ，二次型化为标准形 $f = 2y_{1}^{2} + 4y_{2}^{2} + 4y_{3}^{2}$

(2) 由正交变换 X = QY，可知 $f(X) = 2y_{1}^{2} + 4y_{2}^{2} + 4y_{3}^{2}$

又因为 $Q$ 为正交矩阵，即 $Q^T Q = E$ ，所以 $X^{T}X = (QY)^{T}(QY) = Y^{T}Q^{T}QY = Y^{T}Y = y_{1}^{2} + y_{2}^{2} + y_{3}^{2}$

因此 $\frac{f(X)}{X^T X} = \frac{2y_1^2 + 4y_2^2 + 4y_3^2}{y_1^2 + y_2^2 + y_3^2} = 2 + \frac{2y_2^2 + 2y_3^2}{y_1^2 + y_2^2 + y_3^2} \geq 2.$

当 $y_{1} \neq 0, y_{2} = y_{3} = 0$ 时等号成立，故 $\min_{X \neq 0} \frac{f(X)}{X^T X} = 2$ .

例、【2020 数一 20 /2020 数三 20】设二次型 $f(x_{1},x_{2}) = x_{1}^{2} - 4x_{1}x_{2} + 4x_{2}^{2}$ ，经正交变换 $\begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = Q\begin{pmatrix} y_1 \\ y_2 \end{pmatrix}$ 化为二次型 $g(y_1,y_2) = ay_1^2 + 4y_1y_2 + by_2^2$ ，其中 $a \geq b$ .

(1) 求 $a, b$ 的值;

(2) 求正交矩阵 $Q$ .

【解析】二次型 $f(x_{1},x_{2}) = x_{1}^{2} - 4x_{1}x_{2} + 4x_{2}^{2}$ 对应矩阵 $\left( \begin{array}{ll}1 & -2\\ -2 & 4 \end{array} \right)$ 经正交变换 $x = Qy$ ，化为 $g(y_{1},y_{2}) = ay_{1}^{2} + 4y_{1}y_{2} + by_{2}^{2}$ ，对应矩阵 $\left( \begin{array}{ll}a & 2\\ 2 & b \end{array} \right)$ 由于 $Q$ 为正交矩阵， $Q^{-1} = Q^T$ ，且 $Q^T AQ = B$ ，所以 $A$ 与 $B$ 相似.（1）相似矩阵的迹和行列式相等，因此 $tr(A) = tr(B),|A| = |B|$ ，即 $a + b = 5$ ， $ab - 4 = 0$ ，所以 $ab = 4$ ，又因为 $a\geq b$ ，解得 $a = 4$ ， $b = 1$ （2）由 $\left|\lambda E - A\right| = 0$ ，得 $\lambda^2 -5\lambda = 0$ ，所以 $\lambda_1 = 0$ ， $\lambda_2 = 5$ 当 $\lambda_{1} = 0$ 时，可取特征向量 $\alpha_{1} = \binom{2}{1}$ ，单位化得 $\gamma_{1} = \frac{1}{\sqrt{5}}\binom{2}{1}$ 当 $\lambda_{2} = 5$ 时，可取特征向量 $\alpha_{2} = \binom{1}{-2}$ ，单位化得 $\gamma_{2} = \frac{1}{\sqrt{5}}\binom{1}{-2}$ 因此可取正交矩阵 $Q_{1} = \left( \begin{array}{ll}\frac{2}{\sqrt{5}} & \frac{1}{\sqrt{5}}\\ \frac{1}{\sqrt{5}} & -\frac{2}{\sqrt{5}} \end{array} \right)$ ，于是 $Q_{1}^{T}AQ_{1} = \left( \begin{array}{ll}0 & 0\\ 0 & 5 \end{array} \right)$ 再将 $B$ 正交对角化，当 $\lambda_1 = 0$ 时，可取单位特征向量 $\eta_1 = \frac{1}{\sqrt{5}}\binom{1}{-2}$ 当 $\lambda_{2} = 5$ 时，可取单位特征向量 $\eta_{2} = \frac{1}{\sqrt{5}}\binom{2}{1}$ ，因此可取正交矩阵 $Q_{2} = \left( \begin{array}{ll}\frac{1}{\sqrt{5}} & \frac{2}{\sqrt{5}}\\ -\frac{2}{\sqrt{5}} & \frac{1}{\sqrt{5}} \end{array} \right)$ 于是 $Q_{2}^{T}BQ_{2} = \left( \begin{array}{ll}0 & 0\\ 0 & 5 \end{array} \right)$ .因为 $Q_{1}^{T}AQ_{1} = Q_{2}^{T}BQ_{2}$ ，所以 $(Q_{1}Q_{2}^{-1})^{T}A(Q_{1}Q_{2}^{-1}) = B$ ，故可取 $Q = Q_1Q_2^{-1}$ 又因为 $Q_{2}$ 为正交矩阵， $Q_{2}^{-1} = Q_{2}^{T}$ ，计算得 $Q = \left( \begin{array}{ll}\frac{4}{5} & -\frac{3}{5}\\ -\frac{3}{5} & -\frac{4}{5} \end{array} \right)$

例、【2020 数二 22】设二次型 $f(x_{1},x_{2},x_{3}) = x_{1}^{2} + x_{2}^{2} + x_{3}^{2} + 2ax_{1}x_{2} + 2ax_{1}x_{3} + 2ax_{2}x_{3}$ 经可逆线性变换 $\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = P\begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix}$ 化为

二次型 $g(y_{1},y_{2},y_{3})=y_{1}^{2}+y_{2}^{2}+4y_{3}^{2}+2y_{1}y_{2}$

(1) 求 $a$ 的值;

(2) 求可逆矩阵 $P$ .

## 【解析】

二次型 $f(x_{1},x_{2},x_{3}) = x_{1}^{2} + x_{2}^{2} + x_{3}^{2} + 2ax_{1}x_{2} + 2ax_{1}x_{3} + 2ax_{2}x_{3}, A = \begin{pmatrix} 1 & a & a \\ a & 1 & a \\ a & a & 1 \end{pmatrix}$ .

二次型 $g(y_{1},y_{2},y_{3}) = y_{1}^{2} + y_{2}^{2} + 4y_{3}^{2} + 2y_{1}y_{2}, B = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 4 \end{pmatrix}$ .

由可逆线性变换 $x = Py$ ，得 $P^T AP = B$ ，所以 $A$ 与 $B$ 合同，从而 $r(A) = r(B)$

显然 $r(B)=2$ ，因此 $r(A)=2$ ，所以 $|A|=0$ 。

计算得 $\left|A\right|=\left(1+2a\right)\left(1-a\right)^{2}=0$ ，所以a=1或 $a=-\frac{1}{2}$ .

当 $a = 1$ 时， $A$ 的三行相同，因此 $r(A) = 1$ 与 $r(A) = 2$ 矛盾，故 $a = -\frac{1}{2}$ .

(2) 此时 $f = x_{1}^{2} + x_{2}^{2} + x_{3}^{2} - x_{1}x_{2} - x_{1}x_{3} - x_{2}x_{3}$ ，配方得 $f = \left(x_{1} - \frac{1}{2} x_{2} - \frac{1}{2} x_{3}\right)^{2} + \frac{3}{4}\left(x_{2} - x_{3}\right)^{2}$ .

令 $z_{1} = x_{1} - \frac{1}{2} x_{2} - \frac{1}{2} x_{3}$ ， $z_{2} = \frac{\sqrt{3}}{2}\big(x_{2} - x_{3}\big)$ ， $z_{3} = x_{3}$ ，则 $f = z_1^2 +z_2^2$

由上式反解得 $x_{1} = z_{1} + \frac{1}{\sqrt{3}} z_{2} + z_{3}, x_{2} = \frac{2}{\sqrt{3}} z_{2} + z_{3}, x_{3} = z_{3}$

因此存在可逆变换 $x = P_{1}z = \left( \begin{array}{ccc}1 & \frac{1}{\sqrt{3}} & 1\\ 0 & \frac{2}{\sqrt{3}} & 1\\ 0 & 0 & 1 \end{array} \right)z$ ，使得 $f = z^{T}P_{1}^{T}AP_{1}z = z^{T}\left( \begin{array}{lll}1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 0 \end{array} \right)z$

再对 g 配方， $g = y_{1}^{2} + y_{2}^{2} + 2y_{1}y_{2} + 4y_{3}^{2} = \left(y_{1} + y_{2}\right)^{2} + \left(2y_{3}\right)^{2}.$

令 $z_{1} = y_{1} + y_{2}$ ， $z_{2} = 2y_{3}$ ， $z_{3} = y_{2}$ ，则 $g = z_1^2 +z_2^2$ ，反解得 $y_{1} = z_{1} - z_{3}$ ， $y_{2} = z_{3}$ ， $y_{3} = \frac{1}{2} z_{2}$

因此存在可逆变换 $y = P_{2}z = \left( \begin{array}{ccc}1 & 0 & -1\\ 0 & 0 & 1\\ 0 & \frac{1}{2} & 0 \end{array} \right)z$ ，使得 $g = z^{T}P_{2}^{T}BP_{2}z = z^{T}\left( \begin{array}{ccc}1 & & \\ & 1 & \\ & & 0 \end{array} \right)z.$

因此， $P_{1}^{T}AP_{1} = P_{2}^{T}BP_{2}$ ， $\left(P_1P_2^{-1}\right)^T A\left(P_1P_2^{-1}\right) = B$

故 $P = P_{1}P_{2}^{-1} = \left( \begin{array}{ccc}1 & \frac{1}{\sqrt{3}} & 1\\ 0 & \frac{2}{\sqrt{3}} & 1\\ 0 & 0 & 1 \end{array} \right)\left( \begin{array}{ccc}1 & 1 & 0\\ 0 & 0 & 2\\ 0 & 1 & 0 \end{array} \right),$ 计算得 $P = \left( \begin{array}{ccc}1 & 2 & \frac{2}{\sqrt{3}}\\ 0 & 1 & \frac{4}{\sqrt{3}}\\ 0 & 1 & 0 \end{array} \right).$

## 【一可逆变换将两个二次型同时化标准型的一个前提】

两个二次型里有一个满足正惯性指数为 $n$ ，即所有特征值均大于0.

## 【计算思路】

问：若二次型 $f = x^{T}Ax$ 与 $g = x^{T}Bx$ 可通过可逆变换 $x = Py$ 同时化为标准型，其中矩阵 $A$ 和 $B$ 为 $n$ 阶实对称矩阵，且 $A$ 正定，求可逆矩阵 $P$ ？

Step1: 由 $A$ 与 $E$ 合同, 故二次型 $f = x^{T}Ax$ 经可逆变换 $x = P_{1}y$ 可化为规范型 $f = y^{T}Ey$ , 此时 $P_{1}^{T}AP_{1} = E$ , 此处可逆变换 $x = P_{1}y$ 的计算方式为 $x^{T}Ax \xrightarrow{\text{配方法计算} x = P_{1}y / \text{正交变换法} + \text{配方法计算} x = P_{1}y} \text{规范型} y^{T}Ey$ .

Step2: 将上述计算的可逆变换 $x = P_{1}y$ 施加在二次型 $g = x^{T}Bx$ 上, 可化为另一二次型 $g = y^{T}\left(P_{1}^{T}BP_{1}\right)y$ , 由于可逆变换前后的二次型合同, 因此 $g = y^{T}\left(P_{1}^{T}BP_{1}\right)y$ 与 $g = x^{T}Bx$ 合同.

Step3: 对二次型 $g = y^{T}\left(P_{1}^{T}BP_{1}\right)y$ 作正交对角化，计算出正交变换 $y = P_{2}z$ ，使得 $g = y^{T}\left(P_{1}^{T}BP_{1}\right)y$ 化为标准型 $g = z^{T}\left[P_{2}^{T}\left(P_{1}^{T}BP_{1}\right)P_{2}\right]z = z^{T}\Lambda z$ ，此时咱们要求的矩阵 $P$ 已经出来了， $P = P_{1}P_{2}!$

【总结】整体计算的链路如下：

$$
f = x ^ {T} A x \xrightarrow {\text {配方法求可逆变换} x = P _ {1} y} y ^ {T} E y \xrightarrow {\text {正交变换} y = P _ {2} z} z ^ {T} \left(P _ {2} ^ {T} E P _ {2}\right) z = z ^ {T} E z,
$$

$$
g = x ^ {T} B x \xrightarrow {\text {可逆变换} x = P _ {1} y} y ^ {T} \left(P _ {1} ^ {T} B P _ {1}\right) y \xrightarrow {\text {正交变换法求正交变换} y = P _ {2} z} z ^ {T} \Lambda z,
$$

所以经过 $x = P_{1}P_{2}z$ 的可逆变换，可将 $f = x^{T}Ax$ 与 $g = x^{T}Bx$ 同时化为标准型.

例、若存在可逆变换 $x = Py$ 可将二次型 $f(x_{1},x_{2}) = x_{1}^{2} + 2x_{2}^{2} + 2x_{1}x_{2}$ 化为规范型 $y_{1}^{2} + y_{2}^{2}$ ，同时能将二次型 $g(x_{1},x_{2}) = -x_{1}^{2} + 2x_{2}^{2} + 2x_{1}x_{2}$ 化为标准型 $k_{1}y_{1}^{2} + k_{2}y_{2}^{2}$ ，求可逆矩阵 $P$ 及 $k_{1},k_{2}$ 的值.

(1) 记 $A = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$ . 由条件知, $A$ 与 $E$ 合同,

$f = (x_{1} + x_{2})^{2} + x_{2}^{2}$ 令 $\left\{\begin{array}{l}y_{1}=x_{1}+x_{2}\\y_{2}=x_{2}\end{array}\right.$ 即 $\left\{\begin{array}{l}x_{1}=y_{1}-y_{2},\\x_{2}=y_{2}\end{array}\right.$

$\therefore$ 经可逆变换 $x = {P}_{1}y = \left( \begin{array}{ll} 1 &  - 1 \\  0 & 1 \end{array}\right) y,f\left( {{x}_{1},{x}_{2}}\right)$ 可化为 $f\left( {{y}_{1},{y}_{2}}\right)  = {y}^{T}\left( {1,y}\right)$

(2) 记 $B = \begin{pmatrix} -1 & 1 \\ 1 & 2 \end{pmatrix}$ ，则 $g(x_{1}, x_{2}) = x^{T} B x.$

对 $g(x, x_{2})$ 作 x = P, y 的可逆变换.

$g(x_{1},x_{2})$ 化为 $g(y_{1},y_{2})=y^{T}p_{1}^{T}bp_{1}y=y^{T}\begin{pmatrix}-1&2\\2&-1\end{pmatrix}y$

(3) 对 $g(y_{1}, y_{2}) = y^{T}\begin{pmatrix}-1 & 2 \\ 2 & -1\end{pmatrix}$ y 作正交对角化.

$$
\left| \begin{array}{c c} - 1 - \lambda & 2 \\ 2 & - 1 - \lambda \end{array} \right| = (\lambda - 1) (\lambda + 3) = 0, \quad \lambda_ {1} = 1, \lambda_ {2} = - 3
$$

① 当 $\lambda=1$ 时，由 $\begin{pmatrix}-2 & 2 \\ 2 & -2\end{pmatrix} x=0$ 解得对应的特征向量为 $k_{1}\begin{pmatrix}1 \\ 1\end{pmatrix}(k_{1} \neq 0)$

② 当 $\lambda  =  - 3$ 时,由 $\left( \begin{array}{ll} 2 & 2 \\  2 & 2 \end{array}\right) x = 0$ 解得对应的特征向量为 ${k}_{2}\left( \begin{array}{l} 1 \\   - 1 \end{array}\right) (k \neq  0)$

$\therefore \exists$ 正交变换 $y = {P}_{2}z = \left( \begin{array}{ll}\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}}\\ \frac{1}{\sqrt{2}} & - \frac{1}{\sqrt{2}} \end{array}\right) z,$ 化 $g\left( {{y}_{1},{y}_{2}}\right)$ 为标准型 $g\left( {{z}_{1},{z}_{2}}\right)  = {z}_{1}^{2} - 3{z}_{2}^{2},$

而此时, $f\left( {{y}_{1},{y}_{2}}\right)  = {y}^{T}\left( {1,y}\right) y$ 在 $y = \left( \begin{array}{ll} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\  \frac{1}{\sqrt{2}} &  - \frac{1}{\sqrt{2}} \end{array}\right) x$ 的正交变换下可化为 $f\left( {{z}_{1},{z}_{2}}\right)  = {z}_{1}^{2} + {z}_{2}^{2}$

即 $f(x_{1},x_{2})$ 经可逆变换 $x=P_{1}P_{2}x$ ，可化为 $x_{1}^{2}+x_{2}^{2}$ $g(x_{1},x_{2})$ 经可逆变换 $x=P_{1}P_{2}x$ ，可化为 $x_{1}^{2}-3x_{2}^{2}$

$\Leftrightarrow f(x_{1},x_{2})$ 经可逆变换 $x=P_{1}P_{2}y$ ，可化为 $y_{1}^{2}+y_{2}^{2}$

$g(x_{1},x_{2})$ 经可逆变换 $x=P_{1}P_{2}y$ ，可化为 $y_{1}^{2}-3y_{2}^{2}$

$$
\therefore P = P _ {1} P _ {2} = \left( \begin{array}{l l} 1 & - 1 \\ 0 & 1 \end{array} \right) \left( \begin{array}{l l} \frac {1}{\sqrt {2}} & \frac {1}{\sqrt {2}} \\ \frac {1}{\sqrt {2}} & - \frac {1}{\sqrt {2}} \end{array} \right) = \left( \begin{array}{l l} 0 & \sqrt {2} \\ \frac {1}{\sqrt {2}} & - \frac {1}{\sqrt {2}} \end{array} \right). k _ {1} = 1, k _ {2} = - 3.
$$

## （三）正定矩阵、正定二次型的判定

## (1) 正定二次型与正定矩阵的定义

若二次型 $f = x^{T}Ax$ 对 $\forall x \neq 0$ ，恒有 $x^{T}Ax > 0$ ，则称 $f$ 为正定二次型，实对称的系数矩阵 $A$ 称为正定矩阵.

【注】半正定的定义，建议大家也掌握，若二次型 $f = x^{T}Ax$ 对 $\forall x$ 均满足 $x^{T}Ax \geq 0$ ，则称 $f$ 为半正定二次型，实对称的系数矩阵 $A$ 称为半正定矩阵.

(2) 正定二次型与正定矩阵的判定

$n$ 元二次型 $x^{T}Ax$ 正定

$\Leftrightarrow$ 任意 $x\neq0$ ，恒有 $f=x^{T}Ax>0$ ;

$\Leftrightarrow x^{T}Ax$ 的正惯性指数 $= n\Leftrightarrow A$ 的特征值均大于 $0\Leftrightarrow$ 存在可逆矩阵 $P$ ，满足 $A = P^T P$

$\Leftrightarrow A$ 的顺序主子式均大于0.

【注】① 半正定矩阵的特征值非负.

② 若矩阵 $A$ 为正定矩阵与半正定矩阵，则必存在实对称矩阵 $C$ ，满足 $A = C^2$

例、【2025 数三 7】设矩阵 $A = \begin{pmatrix} 1 & 2 \\ -2 & -a \end{pmatrix}$ , $B = \begin{pmatrix} 1 & 0 \\ 1 & a \end{pmatrix}$ , 若 $f(x, y) = |xA + yB|$ 是正定二次型, 则 $a$ 的取值范围是 ( ) . (A) $(0, 2 - \sqrt{3})$ (B) $(2 - \sqrt{3}, 2 + \sqrt{3})$ (C) $(2 + \sqrt{3}, 4)$ (D) $(0, 4)$

## 【答案】(B)

【解析】

由题意， $f(x,y) = |xA + yB|$ ， $xA + yB = \left( \begin{array}{cc}x + y & 2x\\ -2x + y & -ax + ay \end{array} \right),$

$$
f (x, y) = (x + y) (- a x + a y) - 2 x (- 2 x + y) = a (x + y) (y - x) + 4 x ^ {2} - 2 x y = (4 - a) x ^ {2} - 2 x y + a y ^ {2}
$$

要使 $f(x, y)$ 为正定二次型，根据二元二次型正定的判别条件，有 $4 - a > 0$ ，且 $(4 - a)a - (-1)^2 > 0$ ，即 $a(4 - a) - 1 > 0$ ，整理得 $a^2 - 4a + 1 < 0$ ，

解方程 $a^2 - 4a + 1 = 0$ ，得 $a = 2 \pm \sqrt{3}$ ，所以 $2 - \sqrt{3} < a < 2 + \sqrt{3}$ ，

又由于 $2 + \sqrt{3} < 4$ ，故在上述范围内自然满足 $4 - a > 0$ ，因此 $a$ 的取值范围为 $\left(2 - \sqrt{3}, 2 + \sqrt{3}\right)$ ，故答案选(B).

## 十二、向量空间、基向量、过渡矩阵（仅数一）

## (1) 向量空间的基

若 n 维列向量组 $\alpha_{1}, \alpha_{2}, \cdots, \alpha_{n}$ 满足线性无关，则 $\alpha_{1}, \alpha_{2}, \cdots, \alpha_{n}$ 可作为 n 维向量空间的一个基.
【注】n 维向量空间都有无数组基，每一组基之间满足向量组等价.

  

## (2) 基变换与过渡矩阵

n 维向量空间有两组基， $\alpha_{1},\alpha_{2},\cdots,\alpha_{n}$ 和 $\beta_{1},\beta_{2},\cdots,\beta_{n}$ ，从基 $\alpha_{1},\alpha_{2},\cdots,\alpha_{n}$ 到基 $\beta_{1},\beta_{2},\cdots,\beta_{n}$ 的过渡矩阵为 $P=\left(\alpha_{1},\alpha_{2},\cdots,\alpha_{n}\right)^{-1}\left(\beta_{1},\beta_{2},\cdots,\beta_{n}\right)$ .

## (3) 基下的坐标

空间里一向量 $(y_{1},y_{2},\ldots,y_{n})^{T}$ 在 $\alpha_{1},\alpha_{2},\cdots,\alpha_{n}$ 这组基下的坐标为 $(x_{1},x_{2},\ldots,x_{n})^{T}$ ，则满足：

$$
\left(y _ {1}, y _ {2},..., y _ {n}\right) ^ {T} = \left(\alpha_ {1}, \alpha_ {2}, \dots , \alpha_ {n}\right) \left( \begin{array}{c} x _ {1} \\ x _ {2} \\ \vdots \\ x _ {n} \end{array} \right).
$$

## (4) 坐标变换

若向量 $\gamma$ 在基 $\alpha_{1},\alpha_{2},\cdots,\alpha_{n}$ 和基 $\beta_{1},\beta_{2},\cdots,\beta_{n}$ 下的坐标分别为 $x=(x_{1},x_{2},\ldots,x_{n})^{T},y=(y_{1},y_{2},\ldots,y_{n})^{T}$ ，即 $\gamma=\left(\alpha_{1},\alpha_{2},\cdots,\alpha_{n}\right)x=\left(\beta_{1},\beta_{2},\cdots,\beta_{n}\right)y.$

记矩阵 $C=\left(\alpha_{1},\alpha_{2},\cdots,\alpha_{n}\right)^{-1}\left(\beta_{1},\beta_{2},\cdots,\beta_{n}\right)$ ，则有 x=Cy，称矩阵 $C=\left(\alpha_{1},\alpha_{2},\cdots,\alpha_{n}\right)^{-1}\left(\beta_{1},\beta_{2},\cdots,\beta_{n}\right)$ 是从基 $\beta_{1},\beta_{2},\cdots,\beta_{n}$ 下坐标到基 $\alpha_{1},\alpha_{2},\cdots,\alpha_{n}$ 下坐标的变换.

例、【2019数一20】设向量组 $\alpha_{1} = \begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix}, \alpha_{2} = \begin{pmatrix} 1 \\ 3 \\ 2 \end{pmatrix}, \alpha_{3} = \begin{pmatrix} 1 \\ a \\ 3 \end{pmatrix}$ 为 $R^{3}$ 空间的一组基， $\beta = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ 在这组基下的坐标为 $\begin{pmatrix} b \\ c \\ 1 \end{pmatrix}$ .

(1) 求 $a, b, c$ 的值；

(2) 证明: $\alpha_{2}, \alpha_{3}, \beta$ 为 $R^{3}$ 的一个基, 并求 $\alpha_{2}, \alpha_{3}, \beta$ 到 $\alpha_{1}, \alpha_{2}, \alpha_{3}$ 的过渡矩阵.

## 【解析】

(1) 因为 $\beta$ 在基 $\alpha_{1}, \alpha_{2}, \alpha_{3}$ 下的坐标为 $(b, c, 1)^{T}$ ，所以 $\beta = b\alpha_{1} + c\alpha_{2} + \alpha_{3}$ .

比较三个分量，得 $\left\{ \begin{array}{l} b + c + 1 = 1 \\ 2b + 3c + a = 1, \\ b + 2c + 3 = 1 \end{array} \right.$ 解得 $a = 3, b = 2, c = -2$

(2) 此时 $\alpha_{2}=\begin{pmatrix}1\\3\\2\end{pmatrix}$ ， $\alpha_{3}=\begin{pmatrix}1\\3\\3\end{pmatrix}$ ， $\beta=\begin{pmatrix}1\\1\\1\end{pmatrix}$ ，有 $\begin{vmatrix}1&1&1\\3&3&1\\2&3&1\end{vmatrix}=2\neq0$ ，

所以 $\alpha_{2}, \alpha_{3}, \beta$ 线性无关，因此构成 $R^{3}$ 的一组基.

设过渡矩阵为 P，则 $\left(\alpha_{2},\alpha_{3},\beta\right)P=\left(\alpha_{1},\alpha_{2},\alpha_{3}\right)$ .

$$
\text {所以}   P = \left(\alpha_ {2}, \alpha_ {3}, \beta\right) ^ {- 1} \left(\alpha_ {1}, \alpha_ {2}, \alpha_ {3}\right) = \left( \begin{array}{c c c} {{0}} & {{1}} & {{- 1}} \\ {{-  \frac {1}{2}}} & {{-  \frac {1}{2}}} & {{1}} \\ {{ \frac {3}{2}}} & {{-  \frac {1}{2}}} & {{0}} \end{array} \right) \left( \begin{array}{c c c} {{1}} & {{1}} & {{1}} \\ {{2}} & {{3}} & {{3}} \\ {{1}} & {{2}} & {{3}} \end{array} \right) = \left( \begin{array}{c c c} {{1}} & {{1}} & {{0}} \\ {{-  \frac {1}{2}}} & {{0}} & {{1}} \\ {{ \frac {1}{2}}} & {{0}} & {{0}} \end{array} \right).
$$

# 十三、方程组与空间平面的位置关系（仅数一）

设线性方程组 $\left\{ \begin{array}{l}a_{1}x + b_{1}y + c_{1}z = d_{1},\\ a_{2}x + b_{2}y + c_{2}z = d_{2},\\ a_{3}x + b_{3}y + c_{3}z = d_{3}, \end{array} \right.$ 记矩阵 $A = \left( \begin{array}{lll}a_1 & b_1 & c_1\\ a_2 & b_2 & c_2\\ a_3 & b_3 & c_3 \end{array} \right)$ ，增广矩阵 $\overline{A} = \left( \begin{array}{lll}a_1 & b_1 & c_1|d_1\\ a_2 & b_2 & c_2|d_2\\ a_3 & b_3 & c_3|d_3 \end{array} \right),$

记平面 $\Pi_{i}$ 为第 $i$ 个平面 $a_{i}x + b_{i}y + c_{i}z = d_{i}$ ，向量 $\alpha_{i}$ 为 $(a_{i}, b_{i}, c_{i})$ ，向量 $\beta_{i}$ 为 $(a_{i}, b_{i}, c_{i}, d_{i})$ ，则矩阵 $A$ 的行向量依次为平面 $\Pi_{1}, \Pi_{2}, \Pi_{3}$ 的法向量， $\alpha_{i}$ 依次为矩阵 $A$ 的行， $\beta_{i}$ 依次为增广矩阵 $\overline{A}$ 的行.

平面 $\Pi_1, \Pi_2, \Pi_3$ 的位置关系与方程组系数矩阵、增广矩阵秩的不同情形如下：

<table><tr><td colspan="2">平面位置关系</td><td>几何意义</td><td>方程组系数矩阵、增广矩阵秩</td></tr><tr><td colspan="2"><img src="assets/xiandai-tbl-03.jpg" /></td><td>三平面相交于同一点, 方程组有唯一解</td><td>$r(A)=r(\overline{A})=3$，$\beta_1,\beta_2,\beta_3$ 线性无关</td></tr><tr><td colspan="2"><img src="assets/xiandai-tbl-04.jpg" /></td><td>三平面相交于一条直线, 方程组有无穷解</td><td>$r(A)=r(\overline{A})=2$，$\beta_1,\beta_2,\beta_3$ 线性相关，但任意两个向量线性无关</td></tr><tr><td colspan="2"><img src="assets/xiandai-tbl-05.jpg" /></td><td>两平面平行,第三个平面与其相交方程组有无穷解</td><td>$r(A)=r(\overline{A})=2$，$\beta_1,\beta_2,\beta_3$ 线性相关，但存在两个向量线性无关</td></tr><tr><td colspan="2"><img src="assets/xiandai-tbl-06.jpg" /></td><td>三个平面重合方程组有无穷解</td><td>$r(A)=r(\overline{A})=1$，$\beta_1,\beta_2,\beta_3$ 三个向量成比例</td></tr><tr><td colspan="2"><img src="assets/xiandai-tbl-07.jpg" /></td><td>两个平面平行,第三个平面与其相交方程组无解</td><td>$r(A)=2,\ r(\overline{A})=3$，$\alpha_1,\alpha_2,\alpha_3$ 有两个向量成比例，$\beta_1,\beta_2,\beta_3$ 线性无关</td></tr><tr><td colspan="2"><img src="assets/xiandai-tbl-08.jpg" /></td><td>三平面两两相交,且交线相互平行方程组无解</td><td>$r(A)=2,\ r(\overline{A})=3$，$\alpha_1,\alpha_2,\alpha_3$ 任意两个向量线性无关，$\beta_1,\beta_2,\beta_3$ 线性无关</td></tr><tr><td colspan="2"><img src="assets/xiandai-tbl-09.jpg" /></td><td>三平面相互平行但不重合方程组无解</td><td>$r(A)=1,\ r(\overline{A})=2$，$\alpha_1,\alpha_2,\alpha_3$ 三个向量成比例，$\beta_1,\beta_2,\beta_3$ 任意两个向量线性无关</td></tr><tr><td colspan="2"><img src="assets/xiandai-tbl-10.jpg" /></td><td>两平面重合,第三个平面与其平行方程组无解</td><td>$r(A)=1,\ r(\overline{A})=2$，$\alpha_1,\alpha_2,\alpha_3$ 三个向量成比例，$\beta_1,\beta_2,\beta_3$ 有两个向量成比例</td></tr></table>

例、【2024 数一 5】在空间直角坐标系 O-xyz 中，三张平面 $\pi_{i}: a_{i}x + b_{i}y + c_{i}z = d_{i} (i = 1, 2, 3)$ 的位置关系如图所示，
记 $\alpha_{i}=\left(a_{i},b_{i},c_{i}\right)$ ， $\beta_{i}=\left(a_{i},b_{i},c_{i},d_{i}\right)$ ，若 $r\begin{pmatrix}\alpha_{1}\\ \alpha_{2}\\ \alpha_{3}\end{pmatrix}=m,\quad r\begin{pmatrix}\beta_{1}\\ \beta_{2}\\ \beta_{3}\end{pmatrix}=n$ ，则（）.

![](assets/xiandai-01.jpg)

(A) $m = 1, n = 2$ (B) $m = n = 2$ (C) $m = 2, n = 3$ (D) $m = n = 3$

【答案】(B)

【解析】

由题意知 $\begin{pmatrix} \alpha_1 \\ \alpha_2 \\ \alpha_3 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix} d_1 \\ d_2 \\ d_3 \end{pmatrix}$ 有无穷多解，故 $r\begin{pmatrix} \alpha_1 \\ \alpha_2 \\ \alpha_3 \end{pmatrix} = r\begin{pmatrix} \beta_1 \\ \beta_2 \\ \beta_3 \end{pmatrix} < 3$

又由存在两平面的法向量不共线即线性无关，故 $r\left( \begin{array}{l}\alpha_{1}\\ \alpha_{2}\\ \alpha_{3} \end{array} \right)\geq 2$ ，则 $r\left( \begin{array}{l}\alpha_1\\ \alpha_2\\ \alpha_3 \end{array} \right) = r\left( \begin{array}{l}\beta_1\\ \beta_2\\ \beta_3 \end{array} \right) = 2$

故 $m = n = 2$ ，故答案选（B）.

## 十四、向量组与空间直线位置关系（仅数一）

若空间直线 $L_{1}$ 为 $\frac{x - m_1}{a_1} = \frac{y - n_1}{b_1} = \frac{z - k_1}{c_1}$ ， $L_{2}$ 为 $\frac{x - m_2}{a_2} = \frac{y - n_2}{b_2} = \frac{z - k_2}{c_2}$ ，

记向量 $\alpha_{1} = (a_{1},b_{1},c_{1})^{T},\alpha_{2} = (a_{2},b_{2},c_{2})^{T},\alpha_{3} = (m_{2} - m_{1},n_{2} - n_{1},k_{2} - k_{1})^{T},$

  

则直线 $L_{1}$ 与 $L_{2}$ 与向量 $\alpha_{1}, \alpha_{2}, \alpha_{3}$ 的关系如下：

<table><tr><td>直线位置关系</td><td>几何意义</td><td>向量的关系</td></tr><tr><td><img src="assets/xiandai-tbl-11.jpg" /></td><td>直线 $L_1$ 与 $L_2$ 平行</td><td> $\alpha_1,\alpha_2$ 线性相关,且 $r(\alpha_1,\alpha_2,\alpha_3)=2$ </td></tr><tr><td><img src="assets/xiandai-tbl-12.jpg" /></td><td>直线 $L_1$ 与 $L_2$ 重合</td><td> $r(\alpha_1,\alpha_2,\alpha_3)=1$ </td></tr><tr><td><img src="assets/xiandai-tbl-13.jpg" /></td><td>直线 $L_1$ 与 $L_2$ 相交</td><td> $\alpha_1,\alpha_2$ 线性无关, $\alpha_1,\alpha_2,\alpha_3$ 线性相关</td></tr><tr><td><img src="assets/xiandai-tbl-14.jpg" /></td><td>直线 $L_1$ 与 $L_2$ 垂直</td><td> $\alpha_1,\alpha_2$ 正交, $\alpha_1,\alpha_2,\alpha_3$ 线性相关</td></tr><tr><td><img src="assets/xiandai-skew-lines.png" alt="直线异面" /></td><td>直线 $L_1$ 与 $L_2$ 异面</td><td> $\alpha_1,\alpha_2,\alpha_3$ 线性无关</td></tr></table>

例、【2020 数一 6】已知直线 $l_{1}: \frac{x - a_{2}}{a_{1}} = \frac{y - b_{2}}{b_{1}} = \frac{z - c_{2}}{c_{1}}$ 与 $l_{2}: \frac{x - a_{3}}{a_{2}} = \frac{y - b_{3}}{b_{2}} = \frac{z - c_{3}}{c_{2}}$ 相交于一点，令 $\alpha_{i} = \begin{pmatrix} a_{i} \\ b_{i} \\ c_{i} \end{pmatrix}, i = 1,2,3$ ，则（）.

(A) $\alpha_{1}$ 可由 $\alpha_{2}, \alpha_{3}$ 线性表示 (B) $\alpha_{2}$ 可由 $\alpha_{1}, \alpha_{3}$ 线性表示

(C) $\alpha_{3}$ 可由 $\alpha_{1}, \alpha_{2}$ 线性表示 (D) $\alpha_{1}, \alpha_{2}, \alpha_{3}$ 线性无关

【答案】(C)

【解析】

直线 $l_{1}$ 的方向向量为 $\alpha_{1}$ ，且 $l_{1}$ 经过点 $\alpha_{2}$ ；直线 $l_{2}$ 的方向向量为 $\alpha_{2}$ ，且 $l_{2}$ 经过点 $\alpha_{3}$ 。令从点 $(a_{2}, b_{2}, c_{2})$ 指向点 $(a_{3}, b_{3}, c_{3})$ 的向量为 $\beta$ ，则 $\beta = \alpha_{3} - \alpha_{2}$ ，如下图所示。

![](assets/xiandai-02.jpg)

由于直线 $l_{1}$ 与 $l_{2}$ 相交，所以 $\alpha_{1},\alpha_{2}$ ，共面，因此 $\left|\alpha_1,\alpha_2,\beta \right| = 0$ 代入 $\beta = \alpha_{3} - \alpha_{2}$ ，得 $\left|\alpha_1,\alpha_2,\alpha_3 - \alpha_2\right| = 0$ 由行列式的性质， $\left|\alpha_1,\alpha_2,\alpha_3\right| - \left|\alpha_1,\alpha_2,\alpha_2\right| = 0$ ，而 $\left|\alpha_1,\alpha_2,\alpha_2\right| = 0$ ，所以 $\left|\alpha_1,\alpha_2,\alpha_3\right| = 0$ ，故 $\alpha_{1},\alpha_{2},\alpha_{3}$ 线性相关.又因为 $l_{1}$ 与 $l_{2}$ 相交，所以两直线不平行，从而它们的方向向量 $\alpha_{1}$ 与 $\alpha_{2}$ 不成比例，即 $\alpha_{1},\alpha_{2}$ 线性无关，因此 $\alpha_{3}$ 一定可以由 $\alpha_{1},\alpha_{2}$ 线性表示，故答案选（C）.
