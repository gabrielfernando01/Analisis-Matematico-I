# Ejercicios Compacidad

## 7.10 Ejercicio

$[a_1,b_1]\times\cdots\times[a_n,b_n]\subseteq\mathbb{R}^n$ es compacto.

**Notación.** Sea $Q_n=[a_1,b_1]\times\cdots\times[a_n,b_n]$. Suponemos $a_i<b_i$ para cada $i$.
(Si $a_i=b_i$, el intervalo $[a_i,b_i]=\{a_i\}$ es un punto, que es compacto trivialmente, y la prueba funciona igual.)

Usaremos tres resultados de las notas:

- **Teorema 7.3:**

    Todo intervalo cerrado y acotado de $\mathbb{R}$ es compacto.

- **Teorema 7.9:**

    $$
    \boxed{
    \begin{array}{c}
    A\subseteq X,\; B\subseteq Y \;\text{ compactos} \\[0.5em]
    \implies A\times B\subseteq X\times Y \;\text{ es compacto, donde en } X\times Y \text{ se usa la métrica} \\[0.5em]
    d\big((x_1,y_1),(x_2,y_2)\big)=d_X(x_1,x_2)+d_Y(y_1,y_2)
    \end{array}
    }
    $$

- La definición de compacidad solo involucra **cubiertas abiertas**.

---

**Paso 0**: La métrica de suma y la métrica usual dan los mismos abiertos

En $\mathbb{R}^n$ consideramos la métrica usual (euclidiana) y la métrica de suma:

$$
d_2(x,y)=\Big(\sum_{i=1}^n (x_i-y_i)^2\Big)^{1/2},
\qquad
d_1(x,y)=\sum_{i=1}^n |x_i-y_i| .
$$

**Afirmación.** Para todos $x,y\in\mathbb{R}^n$,
$$
d_2(x,y)\le d_1(x,y)\le \sqrt{n}\,d_2(x,y).
$$

*Prueba.* Sea $a_i=|x_i-y_i|\ge 0$.

$$
\begin{aligned}
\Big(\sum a_i\Big)^2 &= \sum a_i^2+2\sum_{i<j}a_ia_j \\
&\ge \sum a_i^2 \\
\implies\; & d_1^2\ge d_2^2 \\
\implies\; & d_2\le d_1
\end{aligned}
$$

Por Cauchy–Schwarz:

$$
\begin{aligned}
\sum_{i=1}^n 1\cdot a_i &\le \sqrt{n}\,\Big(\sum a_i^2\Big)^{1/2} \\
\text{i.e.}\quad d_1 &\le \sqrt{n}\,d_2 \quad \square
\end{aligned}
$$

**Consecuencia.** Para todo $x\in\mathbb{R}^n$ y $\varepsilon>0$,
$$
B^{d_1}_{\varepsilon}(x)\subseteq B^{d_2}_{\varepsilon}(x)
\qquad\text{y}\qquad
B^{d_2}_{\varepsilon/\sqrt n}(x)\subseteq B^{d_1}_{\varepsilon}(x).
$$

Por lo tanto,

$$U\subseteq\mathbb{R}^n \text{ es abierto para } d_2 \iff U \text{ es abierto para } d_1$$

En efecto,

$$
\begin{gathered}
U \text{ es } d_2\text{-abierto y } x\in U \\[0.4em]
\implies \exists\, \varepsilon>0 \text{ con } B^{d_1}_\varepsilon(x)\subseteq B^{d_2}_\varepsilon(x)\subseteq U
\end{gathered}
$$

Recíprocamente,

$$
\begin{gathered}
U \text{ es } d_1\text{-abierto y } x\in U \\[0.4em]
\implies \exists\, \varepsilon>0 \text{ con } B^{d_1}_\varepsilon(x)\subseteq U \\[0.4em]
\implies B^{d_2}_{\varepsilon/\sqrt n}(x)\subseteq U
\end{gathered}
$$

Como ser compacto depende únicamente de la familia de abiertos (cubiertas abiertas y subcubiertas finitas), un subconjunto de $\mathbb{R}^n$ es compacto para $d_2$ si y solo si es compacto para $d_1$.

**Por lo tanto, basta probar que $Q_n$ es compacto en $(\mathbb{R}^n,d_1)$.**

---

**Paso 1**: Inducción sobre $n$

Probamos por inducción sobre $n$ que $Q_n$ es compacto en $(\mathbb{R}^n,d_1)$.

**Caso base $n=1$.** $Q_1=[a_1,b_1]$ es compacto por el Teorema 7.3 (la métrica $d_1$ en $\mathbb{R}$ es $|x-y|$).

**Paso inductivo.** Supongamos que $Q_{n-1}=[a_1,b_1]\times\cdots\times[a_{n-1},b_{n-1}]$ es compacto en $(\mathbb{R}^{n-1},d_1)$, con $n\ge2$.

Identificamos $\mathbb{R}^n$ con $\mathbb{R}^{n-1}\times\mathbb{R}$ mediante
$$
(x_1,\dots,x_n)\longleftrightarrow\big((x_1,\dots,x_{n-1}),\,x_n\big).
$$

Bajo esta identificación, la métrica $d_1$ de $\mathbb{R}^n$ coincide exactamente con la métrica producto del Teorema 7.9:
$$
d_1(x,y)=\underbrace{\sum_{i=1}^{n-1}|x_i-y_i|}_{d_1^{(n-1)}\left((x_1,\dots,x_{n-1}),(y_1,\dots,y_{n-1})\right)}+\;\underbrace{|x_n-y_n|}_{d_{\mathbb{R}}(x_n,y_n)} .
$$

Es decir, $(\mathbb{R}^n,d_1)=(\mathbb{R}^{n-1},d_1)\times(\mathbb{R},|\cdot|)$ con la métrica del producto.

Además, bajo esa identificación,
$$
Q_n=Q_{n-1}\times[a_n,b_n].
$$

Ahora:

- $Q_{n-1}\subseteq\mathbb{R}^{n-1}$ es compacto por la hipótesis de inducción.
- $[a_n,b_n]\subseteq\mathbb{R}$ es compacto por el Teorema 7.3.

Por el Teorema 7.9, $Q_{n-1}\times[a_n,b_n]=Q_n$ es compacto en $(\mathbb{R}^n,d_1)$. Esto completa la inducción.

---

**Conclusión**

$Q_n$ es compacto en $(\mathbb{R}^n,d_1)$ y, por el Paso 0, también lo es en $\mathbb{R}^n$ con la métrica usual $d_2$. Por lo tanto,

$$
[a_1,b_1]\times[a_2,b_2]\times\cdots\times[a_n,b_n]\subseteq\mathbb{R}^n \text{ es compacto.}\qquad\blacksquare
$$

---

## 7.11 Ejercicio (Version 1)

Sea $(X, d)$ un espacio métrico y $K \subseteq X$ compacto. Si $C \subseteq K$ es un subconjunto cerrado entonces $C$ también es compacto.

**Inicio**

Sea $\mathcal{U} = \{U_i\}_{i \in I}$ una cubierta abierta de $C$.

$$C \subseteq \bigcup_{i \in I} U_i$$

**Por demostrar:** existe $\tilde{\mathcal{U}} \subseteq \mathcal{U}$ finita tal que cubre a $C$.

---

**Paso 1**. Construir una cubierta abierta de $K$

$C$ es cerrado

$$\Rightarrow X \setminus C \text{ es abierto}$$

Definimos:

$$\mathcal{V} = \mathcal{U} \cup \{X \setminus C\}$$

Entonces:

- Cada elemento de $\mathcal{U}$ es abierto.
- $X \setminus C$ es abierto.

$$\Rightarrow \mathcal{V} \text{ es una familia de abiertos}$$

Además:

$$K \subseteq \underbrace{C}_{\subseteq \bigcup U_i} \cup \underbrace{(X \setminus C)}_{\in \mathcal{V}}$$

$$\Rightarrow K \subseteq \bigcup_{V \in \mathcal{V}} V$$

$$\therefore \mathcal{V} \text{ es una cubierta abierta de } K$$

---

**Paso 2**. Usar la compacidad de $K$

$K$ es compacto

$$\Rightarrow \exists\, \tilde{\mathcal{V}} = \{V_1, \dots, V_n\} \subseteq \mathcal{V} \text{ finita}$$

tal que:

$$K \subseteq \bigcup_{i=1}^{n} V_i$$

Como $C \subseteq K$:

$$\Rightarrow C \subseteq \bigcup_{i=1}^{n} V_i$$

---

**Paso 3**. Análisis por casos

Se separa según si $X \setminus C$ pertenece o no a $\tilde{\mathcal{V}}$.

---

**Caso A**: $X \setminus C \notin \tilde{\mathcal{V}}$

$$X \setminus C \notin \tilde{\mathcal{V}}$$

$$\Rightarrow \tilde{\mathcal{V}} \subseteq \mathcal{U}$$

$$\Rightarrow V_i = U_i \in \mathcal{U} \quad \forall\, i = 1, \dots, n$$

Entonces:

$$C \subseteq K \subseteq \bigcup_{i=1}^{n} U_i$$

$$\therefore \{U_1, \dots, U_n\} \text{ es una subcubierta finita de } \mathcal{U} \text{ que cubre a } C$$

---

**Caso B**: $X \setminus C \in \tilde{\mathcal{V}}$

$$X \setminus C \in \tilde{\mathcal{V}}$$

Definimos:

$$\tilde{\mathcal{U}} = \tilde{\mathcal{V}} \setminus \{X \setminus C\}$$

Entonces:

$$\tilde{\mathcal{U}} \subseteq \mathcal{U} \quad \text{y} \quad \tilde{\mathcal{U}} \text{ es finita}$$

Recordemos que:

$$C \cap (X \setminus C) = \varnothing$$

Sea $x \in C$:

$$x \in C \subseteq \bigcup_{V \in \tilde{\mathcal{V}}} V$$

$$\Rightarrow x \in (X \setminus C) \quad \text{o} \quad x \in \bigcup_{U \in \tilde{\mathcal{U}}} U$$

Como $x \in C$:

$$\Rightarrow x \notin X \setminus C$$

$$\Rightarrow x \in \bigcup_{U \in \tilde{\mathcal{U}}} U$$

$$\Rightarrow C \subseteq \bigcup_{U \in \tilde{\mathcal{U}}} U$$

$$\therefore \tilde{\mathcal{U}} \text{ es una subcubierta finita de } \mathcal{U} \text{ que cubre a } C$$

**Conclusión**

En ambos casos existe una subcubierta finita de $\mathcal{U}$ que cubre a $C$.

$$\therefore C \text{ es compacto.} \qquad \blacksquare$$

---

## Ejercicio 7.11 (Version 2).

Sea $(X, d)$ un espacio métrico y $K \subseteq X$ compacto.
Si $C \subseteq K$ es cerrado, entonces $C$ es compacto.

---

**Demostración con subcubiertas finitas**

Sea $\mathcal{U} = \{U_i\}_{i \in I}$ una cubierta abierta de $C$.
Entonces:

$$C \subseteq \bigcup_{i \in I} U_i$$

**Por demostrar:** existe una subcubierta finita de $\mathcal{U}$.

---

**Paso 1**. Construir una cubierta abierta de $K$

$C$ es cerrado $\Rightarrow$ $X \setminus C$ es abierto.

Para cada $i \in I$ definimos:

$$V_i = U_i \cup (X \setminus C)$$

Por la Propiedad (6.5), $V_i$ es abierto.

Consideramos la familia:

$$\mathcal{V} = \{V_i\}_{i \in I}$$

Sigamos con que $\mathcal{V}$ es una cubierta de $K$.

---

**Paso 2**. Mostrar que $\mathcal{V}$ cubre a $K$

$\mathcal{V}$ es una cubierta abierta. Mostremos que:

$$K \subseteq \bigcup_{i \in I} V_i$$

Notamos que:

$$\bigcup_{i \in I} V_i = \bigcup_{i \in I} \big(U_i \cup (X \setminus C)\big) = \left(\bigcup_{i \in I} U_i\right) \cup (X \setminus C)$$

Basta mostrar que:

$$K \subseteq \left(\bigcup_{i \in I} U_i\right) \cup (X \setminus C)$$

Sea $x \in K$.

**Caso 1:** $x \in C$.

$$x \in C \subseteq \bigcup_{i \in I} U_i \subseteq \left(\bigcup_{i \in I} U_i\right) \cup (X \setminus C)$$

$$\Rightarrow x \in \left(\bigcup_{i \in I} U_i\right) \cup (X \setminus C)$$

**Caso 2:** $x \notin C$.

$$x \notin C \Rightarrow x \in X \setminus C \subseteq (X \setminus C) \cup \left(\bigcup_{i \in I} U_i\right)$$

$$\Rightarrow K \subseteq \left(\bigcup_{i \in I} U_i\right) \cup (X \setminus C) = \bigcup_{i \in I} V_i$$

$$\therefore K \subseteq \bigcup_{i \in I} V_i$$

$$\therefore \mathcal{V} = \{V_i\}_{i \in I} \text{ es una cubierta abierta de } K$$

---

**Paso 3**. Usar la compacidad de $K$

Como $K$ es compacto, por definición sabemos que existe

$$\mathcal{V}' = \{V_{i_1}, \dots, V_{i_n}\} \subseteq \mathcal{V}$$

subcubierta finita de $K$.

Entonces:

$$K \subseteq \bigcup_{k=1}^{n} V_{i_k}$$

$$= \bigcup_{k=1}^{n} \big(U_{i_k} \cup (X \setminus C)\big)$$

$$= \left(\bigcup_{k=1}^{n} U_{i_k}\right) \cup (X \setminus C)$$

---

### Paso 4. Subcubierta finita de $C$

Definimos la familia:

$$\mathcal{U}' = \{U_{i_1}, \dots, U_{i_n}\}$$

la cual es finita y $\mathcal{U}' \subseteq \mathcal{U} = \{U_i\}_{i \in I}$.

Veamos que se cumple:

$$C \subseteq \bigcup_{k=1}^{n} U_{i_k}$$

Sea $x \in C$.

$$C \subseteq K \subseteq \left(\bigcup_{k=1}^{n} U_{i_k}\right) \cup (X \setminus C)$$

$$\Rightarrow x \in \left(\bigcup_{k=1}^{n} U_{i_k}\right) \cup (X \setminus C)$$

$$\Rightarrow x \in \bigcup_{k=1}^{n} U_{i_k} \quad \text{o} \quad x \in X \setminus C$$

Como $x \in C \Rightarrow x \notin X \setminus C$, entonces:

$$\Rightarrow x \in \bigcup_{k=1}^{n} U_{i_k}$$

$$\Rightarrow C \subseteq \bigcup_{k=1}^{n} U_{i_k}$$

**Conclusión**

$\therefore \mathcal{U}' \subseteq \mathcal{U}$ es una subcubierta finita abierta de $C$.

$$\therefore C \text{ es compacto.} \qquad \blacksquare$$

---

## 7.11 Ejercicio (Version 3)

$$
\begin{gathered}
(X, d) \text{ espacio métrico}, \; K \subseteq X \text{ compacto}, \; C \subseteq K \text{ cerrado en } (X,d) \\[0.5em]
\implies C \text{ es compacto}
\end{gathered}
$$

**Demostración (por compacidad secuencial)**

$$
\boxed{
\begin{gathered}
    \textbf{Teorema 7.4} \\[0.6em]
    K \subseteq X \text{ compacto} \iff \\[0.4em]
    \;\forall\, (x_n)_{n=1}^{\infty} \subseteq K, \;\; \exists\, (x_{n_k})_{k=1}^{\infty} \text{ y } x \in K \text{ tal que} \; \\[0.4em]
    x_{n_k} \xrightarrow{\;\;k \to \infty\;\;} x
\end{gathered}
}
$$

Sea $(x_n)_{n \in \mathbb{N}} \subseteq C$ una sucesión arbitraria.

$$
\begin{gathered}
\text{Por demostrar: } \exists\, (x_{n_k})_{k \in \mathbb{N}} \text{ subsucesión de } (x_n) \text{ y } x \in C \text{ tales que} \\[0.4em]
x_{n_k} \xrightarrow{\;\;k \to \infty\;\;} x
\end{gathered}
$$

Como $C \subseteq K$, entonces $(x_n)_{n \in \mathbb{N}} \subseteq K$.
Como $K$ es compacto, por el Teorema 7.4 $(\Rightarrow)$
$\exists\, (x_{n_k})_{k \in \mathbb{N}}$ y un punto $x \in K \subseteq X$ tales que

$$x_{n_k} \xrightarrow{\;\;k \to \infty\;\;} x \quad \text{en } (X,d).$$

Falta mostrar que $x \in C$.

Como $(x_{n_k})_{k \in \mathbb{N}} \subseteq C$,

$$x_{n_k} \xrightarrow{\;\;k \to \infty\;\;} x \tag{\text{Lema 5.6}}$$

Por el Lema 6.15

$$
\boxed{
\begin{gathered}
    \textbf{Lema 6.15} \\[0.6em]
    (X,d) \text{ espacio métrico}, \; A \subseteq X \\[0.4em]
    x \in \overline{A} \iff \exists\, (a_n)_{n=1}^{\infty} \text{ con } a_n \in A \text{ tal que} \\[0.4em]
    \lim_{n \to \infty} a_n = x
\end{gathered}
}
$$

se tiene que $x \in \overline{C}$. Pero como $C$ es cerrado en $(X,d)$,

$$C = \overline{C} \tag{\text{Def. 6.13}}$$

$$\implies x \in C.$$

Así, toda sucesión en $C$ tiene una subsucesión que converge a un punto de $C$.
Por el Teorema 7.4 $(\Leftarrow)$ concluimos

$$\therefore\; C \text{ es compacto.} \qquad\blacksquare$$

---

## 7.12 Ejercicio

### Teorema de Heine-Borel

Un subconjunto de $\mathbb{R}^n$ es compacto si y solo si es cerrado y acotado.

**Sugerencia:** la ida se sigue inmediatamente del [Lema 7.5](#) y del [Lema 7.6](#) (nota que para esta implicación no se usa que estamos en $\mathbb{R}^n$). Para el regreso usa los ejercicios [7.10](#) y [7.11](#).

**Resultados que se usan**

$$
\boxed{
\begin{array}{c}
  \textbf{7.5 Lema} \\[0.6em]
  \text{Sea } (X,d) \text{ un espacio métrico y } K \subseteq X. \\[0.5em]
  K \text{ compacto} \implies K \text{ cerrado}
\end{array}
}
$$

$$
\boxed{
\begin{array}{c}
  \textbf{7.6 Lema} \\[0.6em]
  \text{Sea } (X,d) \text{ un espacio métrico y } K \subseteq X. \\[0.5em]
  K \text{ compacto} \implies K \text{ acotado} \\[0.5em]
  \text{i.e. } \exists\, x \in X,\; r>0 \text{ tales que } K \subseteq B_r(x).
\end{array}
}
$$

$$
\boxed{
\begin{array}{c}
  \textbf{7.10 Ejercicio} \\[0.6em]
  [a_1,b_1]\times\cdots\times[a_n,b_n]\subseteq\mathbb{R}^n \text{ es compacto}
\end{array}
}
$$

$$
\boxed{
\begin{array}{c}
  \textbf{7.11 Ejercicio} \\[0.6em]
  (X,d) \text{ espacio métrico}, \; K \subseteq X \text{ compacto}, \; C \subseteq K \text{ cerrado en } (X,d) \\[0.5em]
  \implies C \text{ es compacto}
\end{array}
}
$$

Sea $K \subseteq \mathbb{R}^n$, con la métrica usual $d_2$.

$$
\text{Por demostrar:} \quad K \text{ compacto} \iff K \text{ cerrado y acotado}
$$

---

**Demostración**

**$(\Rightarrow)$**

Supongamos que $K$ es compacto.

$$
\begin{aligned}
K \text{ compacto} &\overset{\text{Lema 7.5}}{\implies} K \text{ es cerrado en } \mathbb{R}^n \\[0.5em]
K \text{ compacto} &\overset{\text{Lema 7.6}}{\implies} K \text{ es acotado}
\end{aligned}
$$

Por lo tanto, $K$ es cerrado y acotado.

---

**$(\Leftarrow)$**

Supongamos que $K$ es cerrado y acotado.

**Paso 1**: $K$ está contenido en una caja $Q$

$$
\begin{aligned}
K \text{ acotado} &\implies \exists\, x \in \mathbb{R}^n,\; r>0 \text{ tales que } K \subseteq B_r(x) \\[0.5em]
\end{aligned}
$$

Definimos, para cada $i = 1,\dots,n$,

$$
a_i = x_i - r, \qquad b_i = x_i + r, \qquad Q = [a_1,b_1]\times\cdots\times[a_n,b_n].
$$

Como $r>0$, se tiene $a_i<b_i$ para todo $i$.

**Afirmación.** $B_r(x)\subseteq Q$.

Sea $y \in B_r(x)$ y sea $i \in \{1,\dots,n\}$ arbitrario. Entonces

$$
\begin{aligned}
y \in B_r(x) &\implies d_2(y,x) < r \\
&\implies (y_i-x_i)^2 \le \sum_{j=1}^n (y_j-x_j)^2 = d_2(y,x)^2 < r^2 \\
&\implies |y_i-x_i| < r \\
&\implies x_i - r < y_i < x_i + r \\
&\implies y_i \in [a_i,b_i]
\end{aligned}
$$

Como $i$ era arbitrario, $y \in Q$. Esto prueba la afirmación, y entonces

$$
K \subseteq B_r(x) \subseteq Q.
$$

**Paso 2**: $Q$ es compacto

$$
Q = [a_1,b_1]\times\cdots\times[a_n,b_n] \overset{\text{Ejercicio 7.10}}{\implies} Q \text{ es compacto en } \mathbb{R}^n.
$$

**Paso 3**: $K$ es compacto

Aplicamos el Ejercicio 7.11 con $X=\mathbb{R}^n$, $d=d_2$, el compacto $Q$ en el papel de "$K$" y el cerrado $K$ en el papel de "$C$":

$$
\left.
\begin{aligned}
& Q \subseteq \mathbb{R}^n \text{ compacto} && \text{(Paso 2)} \\
& K \subseteq Q && \text{(Paso 1)} \\
& K \text{ cerrado en } \mathbb{R}^n && \text{(hipótesis)}
\end{aligned}
\right\}
\overset{\text{Ejercicio 7.11}}{\implies} K \text{ es compacto.}
$$

**Conclusión**

$$
\subseteq \mathbb{R}^n \text{ compacto} \iff K \text{ cerrado y acotado.} \qquad\blacksquare
$$

---

## 7.13 Ejercicio

$K \subseteq \mathbb{R}$ compacto (no vacío). Por el `Teorema de Heine-Borel. Ejercicio 7.12` $K$ es acotado, por lo que existen 

$$
\begin{gathered}
\alpha=\inf(K) \\
\beta=\sup(K)
\end{gathered}
$$

$\textbf{p.d.} \quad \alpha,\beta \in K$

$K \subseteq \mathbb{R}$ compacto, por el `Teorema de Heine-Borel`, $K$ es cerrado

$$\implies \; K = \overline{K} \tag{\text{6.13 Definición}}$$

---

**Supremo**

$\textbf{p.d.} \; \beta \in K$

$\beta = \sup(K)\;$ por lo que $\forall \; n \in \mathbb{N}$ el número $\beta - \dfrac{1}{n}$ no es cota superior de $K$, es decir, $\exists \, x_n \in K \;$ tal que

$$
\begin{gathered}
\beta - \dfrac{1}{n} < x_n \\[0.5em]
(x_n)_{n=1}^{\infty} \subseteq K
\end{gathered}
$$

Además $\beta$ es cota superior de $K$ por lo que tenemos que

$$
\begin{array} {rc}
    & x_n \leq \beta \quad \forall \; n \in \mathbb{N} \\[0.4em]
    \implies & \beta - \dfrac{1}{n} < x_n \leq \beta \quad \forall \; n \in \mathbb{N}
\end{array}
$$

Como 

$$
\begin{gathered}
\lim_{n \to \infty}\left(\beta - \dfrac{1}{n}\right)=\beta \\[0.5em]
\lim_{n \to \infty}\beta=\beta   
\end{gathered}
$$

$$
\implies \; \lim_{n \to \infty}x_n=\beta \quad \text{en} \; \mathbb{R} \\[0.5em]
x_n \; \xrightarrow{\;\;n \to \infty\;\;} \; \beta \quad \text{en} \; \mathbb{R}
$$

por el `Lema 6.15` 

$$
\boxed{
\begin{array}{c}
\textbf{6.15 Lema} \\[0.5em]
(X,d) \; \text{espacio métrico}, \; A \subseteq X \\[0.4em]
x \in \overline{A} \iff \exists \; (a_n)_{n=1}^{\infty},\; a_n \in A \quad \forall \; n \; \text{tal que} \\[0.4em]
\lim_{n \to \infty}a_n=x
\end{array}
}
$$


$$
\begin{array}{rc}
    & \beta \in \overline{K} = K \\[0.4em]
    \implies & \beta \in K \\[0.4em]
    & \therefore \; \sup(K) \in K
\end{array}
$$

---

**Ínfimo**

$\textbf{p.d.} \; \alpha \in K$

$\alpha = \inf(K)\;$ por lo que $\forall \; n \in \mathbb{N}$ el número $\alpha + \dfrac{1}{n}$ no es cota inferior de $K$, es decir, $\exists \, y_n \in K \;$ tal que

$$
\begin{gathered}
y_n < \alpha + \dfrac{1}{n} \\[0.5em]
(y_n)_{n=1}^{\infty} \subseteq K
\end{gathered}
$$

Además $\alpha$ es cota inferior de $K$ por lo que tenemos que

$$
\begin{array} {rc}
    & \alpha \leq y_n \quad \forall \; n \in \mathbb{N} \\[0.4em]
    \implies & \alpha \leq y_n < \alpha + \dfrac{1}{n} \quad \forall \; n \in \mathbb{N}
\end{array}
$$

Como 

$$
\begin{gathered}
\lim_{n \to \infty}\alpha=\alpha \\[0.5em]
\lim_{n \to \infty}\left(\alpha + \dfrac{1}{n}\right)=\alpha   
\end{gathered}
$$

$$
\implies \; \lim_{n \to \infty}y_n=\alpha \quad \text{en} \; \mathbb{R} \\[0.5em]
y_n \; \xrightarrow{\;\;n \to \infty\;\;} \; \alpha \quad \text{en} \; \mathbb{R}
$$

por el `Lema 6.15` tenemos que

$$
\begin{array}{rc}
    & \alpha \in \overline{K} = K \\[0.4em]
    \implies & \alpha \in K \\[0.4em]
    & \therefore \; \inf(K) \in K
\end{array}
$$

Por lo tanto $\inf(K),\sup(K) \in K$. $\blacksquare$

---

## 7.14 Ejercicio

Un espacio métrico se llama **separable** si contiene un subconjunto denso y numerable.

Sea $(K, d)$ un espacio métrico compacto.

$$
\text{Por demostrar:} \quad K \text{ es separable}
$$

i.e. $\exists\, D \subseteq K$ tal que

$$
\begin{gathered}
D \text{ es numerable} \\
\overline{D} = K
\end{gathered}
$$

**Resultado que se usa**

$$
\boxed{
\begin{gathered}
    \textbf{Lema 6.15} \\[0.6em]
    (X,d) \text{ espacio métrico}, \; A \subseteq X \\[0.4em]
    \;x \in \overline{A} \iff \exists\, (a_n)_{n=1}^{\infty} \text{ con } a_n \in A \text{ tal que} \; \\[0.4em]
    \lim_{n \to \infty} a_n = x
\end{gathered}
}
$$

---

**Demostración**

**Paso 1**: Construcción de $D$

Fijemos $n \in \mathbb{N}$. Consideremos la familia de bolas abiertas

$$
\mathcal{U}_n = \Big\{\, B_{1/n}(x) \;:\; x \in K \,\Big\}
$$

Esta familia es una cubierta abierta de $K$:

$$
\begin{aligned}
x \in K &\implies x \in B_{1/n}(x) \in \mathcal{U}_n \\
&\implies K \subseteq \bigcup_{x \in K} B_{1/n}(x)
\end{aligned}
$$

Como $K$ es compacto, esta cubierta tiene una subcubierta finita:

$$
\exists\, F_n \subseteq K \text{ finito tal que } K \subseteq \bigcup_{p \in F_n} B_{1/n}(p) \tag{$\ast$}
$$

Repetimos esto para cada $n \in \mathbb{N}$ y definimos

$$
D = \bigcup_{n=1}^{\infty} F_n \subseteq K
$$

---

**Paso 2**: $D$ es numerable

$$
\begin{aligned}
F_n \text{ finito } \forall\, n \in \mathbb{N} &\implies D = \bigcup_{n=1}^{\infty} F_n \text{ es unión numerable de conjuntos finitos} \\
&\implies D \text{ es numerable}
\end{aligned}
$$

---

**Paso 3**: $D$ es denso en $K$

Sea $x \in K$ arbitrario.

$$
\text{Por demostrar:} \quad x \in \overline{D}
$$

Para cada $n \in \mathbb{N}$:

$$
\begin{aligned}
x \in K &\overset{(\ast)}{\implies} \; \exists\, p_n \in F_n \, \text{ tal que } x \in B_{1/n}(p_n) \\
&\implies \, d(x, p_n) < \tfrac{1}{n}
\end{aligned}
$$

Así, $(p_n)_{n\in\mathbb{N}} \subseteq D$, pues $p_n \in F_n \subseteq D$.

Además,

$$
0 \le d(x, p_n) < \tfrac{1}{n} \quad \forall\, n \in \mathbb{N}
$$

Como

$$
\lim_{n\to\infty} 0 = 0
\quad\text{y}\quad
\lim_{n\to\infty} \tfrac{1}{n} = 0,
$$

por la ley del sándwich

$$
\begin{aligned}
\lim_{n\to\infty} d(x, p_n) &= 0 \\
\implies p_n &\xrightarrow{\;\;n \to \infty\;\;} x \quad \text{en } (K,d)
\end{aligned}
$$

Como $(p_n)_{n\in\mathbb{N}} \subseteq D$ y $p_n \xrightarrow{\;n\to\infty\;} x$, por el `Lema 6.15`

$$
x \in \overline{D}
$$

Como $x \in K$ era arbitrario,

$$
K \subseteq \overline{D} \subseteq K \implies \overline{D} = K
$$

---

**Conclusión**

$$
\left.
\begin{aligned}
& D \subseteq K \\
& D \text{ es numerable} && \text{(Paso 2)} \\
& \overline{D} = K && \text{(Paso 3)}
\end{aligned}
\right\}
\implies K \text{ es separable.} \qquad\blacksquare
$$

---

## 7.15 Ejercicio

1. Prueba que unión finita de compactos es de nuevo compacto.
2. Da un ejemplo donde la unión numerable de compactos deja de ser compacta.

---

### Inciso 1

Sea $(X,d)$ espacio métrico y $K_1, \dots, K_n \subseteq X$ compactos.

$$
K = \bigcup_{j=1}^{n} K_j
$$

$$
\textbf{p.d.} \quad K \text{ es compacto}
$$

---

**Demostración**

Sea $\{U_i\}_{i \in I}$ una cubierta abierta de $K$ (arbitraria).

$$
K \subseteq \bigcup_{i \in I} U_i
$$

**Paso 1**: Cada $K_j$ admite una subcubierta finita

Fijemos $j \in \{1, \dots, n\}$.

$$
\begin{aligned}
K_j \subseteq K \subseteq \bigcup_{i \in I} U_i
&\implies \{U_i\}_{i \in I} \text{ es cubierta abierta de } K_j \\[0.4em]
K_j \text{ compacto}
&\implies \exists\, I_j \subseteq I \text{ finito tal que } K_j \subseteq \bigcup_{i \in I_j} U_i
\end{aligned}
$$

**Paso 2**: Subcubierta finita de $K$

Definimos

$$
I' = I_1 \cup I_2 \cup \cdots \cup I_n \subseteq I
$$

$$
\begin{aligned}
I_j \text{ finito } \forall\, j &\implies I' \text{ es unión finita de conjuntos finitos} \\
&\implies I' \text{ es finito}
\end{aligned}
$$

**Paso 3**: $\{U_i\}_{i \in I'}$ cubre a $K$

$$
\begin{aligned}
K = \bigcup_{j=1}^{n} K_j
&\subseteq \bigcup_{j=1}^{n} \left( \bigcup_{i \in I_j} U_i \right) && \text{(Paso 1)} \\[0.4em]
&= \bigcup_{i \in I'} U_i
\end{aligned}
$$

**Conclusión**

$$
\left.
\begin{aligned}
& \{U_i\}_{i \in I'} \subseteq \{U_i\}_{i \in I} \\
& I' \text{ es finito} && \text{(Paso 2)} \\
& K \subseteq \bigcup_{i \in I'} U_i && \text{(Paso 3)}
\end{aligned}
\right\}
\implies \{U_i\}_{i \in I'} \text{ es subcubierta finita de } K
$$

Como $\{U_i\}_{i \in I}$ era una cubierta abierta arbitraria,

$$
\therefore \; K = \bigcup_{j=1}^{n} K_j \text{ es compacto.} \qquad \blacksquare
$$

---

### Inciso 2

**Ejemplo**

$$
\begin{gathered}
X = \mathbb{R} \text{ con la métrica usual} \\[0.4em]
K_n = \{n\} \quad \forall\, n \in \mathbb{N} \\[0.4em]
\bigcup_{n=1}^{\infty} K_n = \mathbb{N}
\end{gathered}
$$

Demostrar

$$
\begin{array}{r}
\text{(a)} & \;\; K_n \text{ es compacto } \forall\, n \in \mathbb{N} \\[0.4em]
\text{(b)} & \;\; \mathbb{N} \text{ no es compacto}
\end{array}
$$

---

**(a)** Cada $K_n$ es compacto

Fijemos $n \in \mathbb{N}$. Sea $\{U_i\}_{i \in I}$ una cubierta abierta de $K_n$.

$$
\begin{aligned}
n \in K_n \subseteq \bigcup_{i \in I} U_i
&\implies \exists\, i_n \in I \text{ tal que } n \in U_{i_n} \\
&\implies K_n = \{n\} \subseteq U_{i_n}
\end{aligned}
$$

$$
\implies \{U_{i_n}\} \text{ es subcubierta finita de } K_n
\quad\therefore\quad K_n \text{ es compacto.}
$$

---

**(b)** $\mathbb{N}$ no es compacto

Procedemos por contradicción: supongamos que $\mathbb{N}$ es compacto.

Por el `Lema 7.6`

$$
\boxed{
\begin{gathered}
\textbf{7.6 Lema} \\[0.5em]
(X,d) \text{ espacio métrico}, \; K \subseteq X \\[0.4em]
K \text{ compacto} \implies \exists\, x \in X, \; r > 0 \text{ tales que } K \subseteq B_r(x)
\end{gathered}
}
$$

$$
\implies \exists\, x \in \mathbb{R}, \; r > 0 \text{ tales que } \mathbb{N} \subseteq B_r(x) \tag{$\ast$}
$$

Por la propiedad arquimediana de $\mathbb{R}$

$$
\exists\, m \in \mathbb{N} \text{ tal que } m > |x| + r
$$

Entonces

$$
\begin{aligned}
d(m, x) = |m - x| &\geq |m| - |x| \\
&> (|x| + r) - |x| \\
&= r
\end{aligned}
$$

$$
\begin{aligned}
\implies & \; m \notin B_r(x) \\
\implies & \; \mathbb{N} \not\subseteq B_r(x)
\end{aligned}
$$

lo cual contradice $(\ast)$.

$$
\therefore \; \mathbb{N} \text{ no es compacto.}
$$

---

**Conclusión**

$$
\left.
\begin{aligned}
& K_n = \{n\} \text{ es compacto } \forall\, n \in \mathbb{N} && \text{(a)} \\
& \bigcup_{n=1}^{\infty} K_n = \mathbb{N} \text{ no es compacto} && \text{(b)}
\end{aligned}
\right\}
\implies \text{la unión numerable de compactos no es necesariamente compacta.} \qquad \blacksquare
$$

---

## 7.16 Ejercicio

Prueba que la intersección arbitraria de compactos es compacta.

---

Sea $(X,d)$ espacio métrico y $\{K_\alpha\}_{\alpha \in \Lambda}$ una familia de compactos de $X$, con $\Lambda \neq \emptyset$.

$$
K = \bigcap_{\alpha \in \Lambda} K_\alpha
$$

$$
\textbf{p.d.} \quad K \text{ es compacto}
$$

**Resultados que se usan**

$$
\boxed{
\begin{gathered}
\textbf{7.5 Lema} \\[0.5em]
(X,d) \text{ espacio métrico}, \; K \subseteq X \\[0.4em]
K \text{ compacto} \implies K \text{ cerrado}
\end{gathered}
}
\qquad
\boxed{
\begin{gathered}
\textbf{Ejercicio 7.11} \\[0.5em]
K \subseteq X \text{ compacto}, \; C \subseteq K \text{ cerrado en } (X,d) \\[0.4em]
\implies C \text{ compacto}
\end{gathered}
}
$$

---

**Demostración**

**Paso 1**: $K$ es cerrado en $X$

$$
\begin{aligned}
K_\alpha \text{ compacto } \forall\, \alpha \in \Lambda
&\overset{\text{Lema 7.5}}{\implies} K_\alpha \text{ cerrado } \forall\, \alpha \in \Lambda \\[0.4em]
&\implies X \setminus K_\alpha \text{ abierto } \forall\, \alpha \in \Lambda \\[0.4em]
&\implies \bigcup_{\alpha \in \Lambda} (X \setminus K_\alpha) \text{ abierto}
\end{aligned}
$$

Por las leyes de De Morgan

$$
X \setminus K = X \setminus \bigcap_{\alpha \in \Lambda} K_\alpha = \bigcup_{\alpha \in \Lambda} (X \setminus K_\alpha)
$$

$$
\begin{aligned}
\implies & X \setminus K \text{ es abierto} \\
\implies & K \text{ es cerrado en } X
\end{aligned}
$$

---

**Paso 2**: $K$ está contenido en un compacto

Como $\Lambda \neq \emptyset$, fijemos $\alpha_0 \in \Lambda$.

$$
K = \bigcap_{\alpha \in \Lambda} K_\alpha \subseteq K_{\alpha_0}
\quad \text{con } K_{\alpha_0} \text{ compacto}
$$

---

**Paso 3**: Conclusión

$$
\left.
\begin{aligned}
& K_{\alpha_0} \subseteq X \text{ compacto} && \text{(hipótesis)} \\
& K \subseteq K_{\alpha_0} && \text{(Paso 2)} \\
& K \text{ cerrado en } (X,d) && \text{(Paso 1)}
\end{aligned}
\right\}
\overset{\text{Ejercicio 7.11}}{\implies} K \text{ es compacto.} \qquad \blacksquare
$$

---

**Observación.** Se requiere $\Lambda \neq \emptyset$: la intersección vacía se interpreta como $X$, que en general no es compacto (e.g. $X = \mathbb{R}$).


