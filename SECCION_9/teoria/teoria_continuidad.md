# Sección 9 - Continuidad

## 9.1 Introducción

Desde la perspectiva de sucesiones, las funciones continuas son las que mandan sucesiones convergentes en sucesiones convergentes. El otro punto de vista tiene que ver con las bolas abiertas y, más en general, con los conjuntos abiertos.

## 9.2 Definición

Sean $\;(X,d_X),\,(Y,d_Y)\;$ espacios métricos

$$f\,:\; X \; \longrightarrow \; Y$$

$f$ es continua en $\;x_0 \in X\;$ si

$$
\forall \; \varepsilon > 0 \;\; \exists \; \delta_{(\varepsilon,x_0)}>0 \;\; \text{tal que} \;\; d_X(x,x_0) < \delta_{(\varepsilon,x_0)} \\[0.4em]
\implies \; d_Y(f(x),f(x_0)) < \varepsilon
$$

<p align="center">
  <img src="continuidad.webp" alt="Descripción" width="480">
</p>

**Nota**: 

$$f\;:\;X\; \longrightarrow \; Y, \; B \subseteq Y$$

Se define la imagen inversa

$$f^{-1}(B):=\{x \in X \;:\; f(x) \in B\}$$

Usando la notación de bolas abiertas, la definición se puede reescribir de la siguiente forma:

$f\;$ es continua en $\;x_0 \in X \; \iff$

$$
\forall \; \varepsilon > 0 \; \exists \; \delta > 0 \; \text{tal que} \\[0.4em]
B_{\delta}^X(x_0) \subseteq f^{-1}\left(B_\varepsilon^Y(f(x_0))\right)
$$

<p align="center">
  <img src="inversa.webp" alt="Descripción" width="480">
</p>

Decimos que una función es continua en un subconjunto $\;A \subseteq X\;$ si es continua en todo punto de $A$.

---

### Ejemplo

$(X,d)\;$ espacio métrico. $\mathbb{N}$ con la métrica usual, $d(n,m)=|n-m|.$

Toda función $f: \mathbb{N} \, \longrightarrow \; X\;$ es continua en todo $\mathbb{N}.$

**Razón**: Sea $n_0 \in \mathbb{N}$ y sea $\varepsilon > 0,\;$ tomamos $\delta=1.$

En ese caso $B_{\delta}(n_0)=\{n_0\}$

$$
n \in B_\delta(n_0) \implies f(n)=f(n_0) \in B_{\varepsilon}\left(f(n_0)\right) \\[0.4em]
\therefore \; f \; \text{es continua en} \; n_0
$$

---

### Ejemplo (Isometrías).

$(X,d_X), (Y,d_Y)\;$ espacios métricos. Una isometría es una función

$$f:\;X \, \longrightarrow \; Y$$

que preserva distancias, es decir:

$$d_X(x_1,x_2)=d_Y\left(f(x_1),f(x_2)\right), \;\; \forall \; x_1,x_2 \in X$$

Todas las isometrías son continuas en todo punto.

**Razón**: Sea $x_0 \in X$ y sea $\varepsilon > 0,\;$ tomamos $\delta=\varepsilon.$

Con lo anterior se cumple

$$d_X(x_1,x_2) < \delta \implies d_Y\left(f(x_1),f(x_2)\right) < \varepsilon$$

---

## 9.3 Lema

$(X,d_X),(Y,d_Y)\;$ espacios métricos,

$$f:\; X \; \longrightarrow \; Y$$

Las siguientes condiciones son equivalentes:

1. $f\;$ es continua en $x_0 \in X.$
2. $\forall \; (x_{n})_{n=1}^{\infty} \subseteq X \; \text{con} \displaystyle\lim_{n \to \infty}x_n=x_0 \quad \left(x_n \; \xrightarrow{\;\;n \to \infty\;\;} \; x_0\right)$

    se cumple que $\left(f(x_n)\right)_{n=1}^{\infty} \subseteq Y\;$ es convergente y

    $$\displaystyle\lim_{n \to \infty}f(x_n)=f(x_0)$$

    $$
    \boxed{
    \displaystyle\lim_{n \to \infty}f(x_n)=f\left(\displaystyle\lim_{n \to \infty}x_n\right)
    }
    $$

    Es decir, se puede meter el límite dentro de la función para funciones continuas si el límite existe.

**Demostración**: $\mathbf{1 \implies 2}$

Hipótesis. $f$ es continua en $x_0$.

Sea $(x_{n})_{n=1}^{\infty} \subset X \; \text{con}\; \displaystyle\lim_{n \to \infty}x_{n}=x_0$

$\text{p.d.\;} \displaystyle\lim_{n \to \infty}f(x_{n})=f(x_0)$

<p align="center">
  <img src="func_cont.webp" alt="Descripción" width="420">
</p>

Como $f\;$ es continua en $x_0\;$, dada $\varepsilon > 0 \; \exists \; \delta > 0 \;$ tal que

$$d(x,x_0)<\delta \implies d(f(x),f(x_0))<\varepsilon$$

Por otro lado, como $\displaystyle\lim_{n \to \infty}x_{n}=x_0, \; \exists \; N \in \mathbb{N} \; \text{tal que}$

$$\forall \; n \geq N, \; d(x_n,x_0)<\delta \;\; \overset{\text{continuidad}}{\Longrightarrow} \;\; d\left(f(x_n),f(x_0)\right)<\varepsilon$$

**Conclusión**

$$\left(\forall \; \varepsilon>0, \; \exists \; N \in \mathbb{N} \; \text{tal que} \; \forall \; n \geq N, \; d_Y(f(x_n),f(x_0))<\varepsilon\right) \implies \left(\displaystyle\lim_{n \to \infty}f(x_{n})=f(x_0)\right)$$

$\mathbf{2 \implies 1}$. (Por contrapositiva)

$\mathbf{\neg 1 \implies \neg 2}$

$f\;$ no es continua en $x_0 \in X$

$$
\exists \; (x_{n})_{n=1}^{\infty} \subseteq X \; \text{con} \; \displaystyle\lim_{n \to \infty}x_{n}=x_0 \\[0.5em]
\text{tal que} \; \left(f(x_{n})\right)_{n=1}^{\infty} \subseteq Y \; \text{no converge, ó} \\[0.5em]
\displaystyle\lim_{n \to \infty}f(x_{n}) \neq f(x_0)
$$

**Observación**:

$f\;$ no es continua en $x_0 \in X$

$\mathbf{\iff}$

$\exists \; \varepsilon>0,\;\forall \; \delta>0$

$\exists \; x \in X\;$ con 

$$\left(d(x,x_0)<\delta\right) \; \land \; \left(d(f(x),f(x_0))\geq\varepsilon\right)$$

---

Tomando $\delta=\frac{1}{n}, \; n=1,2,3,\ldots$

$\exists \; x_n \in X \; \text{tal que}$

$$d(x_n,x_0)<\frac{1}{n} \; \land \; d(f(x_n),f(x_0))\geq\varepsilon$$

De la primera parte:

$$
0 \leq d(x_n,x_0)<\frac{1}{n}, \; \forall \; n=1,2,3,\ldots \\[0.4em]
\implies \; \displaystyle\lim_{n \to \infty}x_{n}=x_0
$$

De la segunda parte:

$$
d(f(x_n),f(x_0)) \geq \varepsilon > 0 \; \forall \; n=1,2,3,\ldots \\[0.5em]
\implies \;\displaystyle\lim_{n \to \infty}f(x_{n})\neq f(x_0) \quad \blacksquare.
$$

---

## 9.4 Lema

Sean $(X,d_X),\,(Y,d_Y)$ espacios métricos y

$$f:\; X \longrightarrow Y.$$

Decimos que $f$ es continua en $X \iff f$ es continua en todo punto de $X$.

Son equivalentes:

1. $f$ es continua en $X$.
2. La imagen inversa de abiertos es abierta.
3. La imagen inversa de cerrados es cerrada.

**Demostración**

$\mathbf{1 \implies 2}$

Sea $U \subseteq Y$ abierto y sea $x_0 \in f^{-1}(U)$.

p.d. $\exists\, \delta > 0,\; B_{\delta}(x_0) \subseteq f^{-1}(U)$.

$$
\begin{aligned}
  x_0 \in f^{-1}(U) &\implies f(x_0) \in U \;\land\; U \text{ abierto} \\
  &\implies \exists\, r > 0,\; B_r(f(x_0)) \subseteq U
\end{aligned}
$$

Por continuidad de $f$ en $x_0$,

$\exists\, \delta > 0$ tal que

$$
d_X(x,x_0)<\delta \implies d_Y(f(x),f(x_0))<r \\[0.5em]
\implies B_{\delta}(x_0) \subseteq f^{-1}\big(B_r(f(x_0))\big) \subseteq f^{-1}(U) \\[0.5em]
\therefore \; B_{\delta}(x_0) \subseteq f^{-1}(U) \; \checkmark
$$

$\mathbf{2 \implies 3}$

Hipótesis. La imagen inversa de abiertos es abierta.

p.d. La imagen inversa de cerrados es cerrada.

$$
\begin{aligned}
F \subseteq Y \text{ cerrado} &\implies Y \setminus F \subseteq Y \text{ abierto} \\[0.4em]
&\overset{\text{hip}}{\implies}\; f^{-1}(Y \setminus F) \subseteq X \text{ abierto}
\end{aligned}
$$

$$f^{-1}(Y \setminus F) = X \setminus f^{-1}(F) \subseteq X \text{ abierto} \tag{\text{Prop. imagen inversa}}$$

$$\implies f^{-1}(F) \subseteq X \text{ es cerrado} \; \checkmark$$

$\mathbf{3 \implies 1}$

Hipótesis. La imagen inversa de cerrados es cerrada.

p.d. $f$ es continua en todo $X$.

Sea $x_0 \in X$, fijo y arbitrario.

Sea $(x_{n})_{n=1}^{\infty} \subseteq X$ tal que $\displaystyle\lim_{n \to \infty}x_{n}=x_0$.

p.d. $\displaystyle\lim_{n \to \infty}f(x_{n})=f(x_0)$.

Supongamos, por contradicción, que $\displaystyle\lim_{n \to \infty}f(x_{n}) \neq f(x_0)$. Entonces $\exists\, \varepsilon_0 > 0$

y una subsucesión $(x_{n_k})_{k=1}^{\infty}$ tal que

$$
d_Y\big(f(x_{n_k}),f(x_0)\big) \geq \varepsilon_0 \quad \forall\, k \\[0.4em]
\implies x_{n_k} \in f^{-1}\big(Y \setminus B_{\varepsilon_0}(f(x_0))\big) \quad \forall\, k
$$

**Observación**: Como $B_{\varepsilon_0}(f(x_0))$ es abierta, $Y \setminus B_{\varepsilon_0}(f(x_0))$ es cerrado. Por hipótesis, $f^{-1}\big(Y \setminus B_{\varepsilon_0}(f(x_0))\big)$ es cerrado.

Además, $(x_{n_k})_{k=1}^{\infty} \subseteq f^{-1}\big(Y \setminus B_{\varepsilon_0}(f(x_0))\big)$ y $x_{n_k} \to x_0$

$$\implies x_0=\displaystyle\lim_{k \to \infty}x_{n_k} \in f^{-1}\big(Y \setminus B_{\varepsilon_0}(f(x_0))\big) \tag{\text{Un cerrado contiene a todos sus puntos límite}}$$

$$\implies f(x_0) \in Y \setminus B_{\varepsilon_0}(f(x_0)) \quad \text{¡Absurdo!}$$

(pues $f(x_0) \in B_{\varepsilon_0}(f(x_0))$). Por lo tanto, $\displaystyle\lim_{n \to \infty}f(x_{n})=f(x_0)$ y $f$ es continua en $x_0$. $\blacksquare$

---

## 9.5 Lema

Sea

$$f: \, (X,d_X) \, \longrightarrow \, (Y,d_Y)$$

continua y $K \subseteq X$ compacto. Prueba que $f(K) \subseteq Y$ es compacto.

<p align="center">
  <img src="continua.webp" alt="Descripción" width="480">
</p>

**Demostración**

Sea $\{U_i\}_{i \in I}$ una cubierta abierta de $f(K)$, es decir, cada $U_i \subseteq Y$ es abierto y $f(K) \subseteq \displaystyle\bigcup_{i \in I}U_i$.

$$f \text{ continua} \overset{\text{Lema 9.4}}{\implies} f^{-1}(U_i) \text{ es abierto en } X \quad \forall\, i \in I$$

**Observación**:

$\{f^{-1}(U_i)\}_{i \in I}$ es una cubierta abierta de $K$.

**Razón**:

$$f(K) \subseteq \bigcup_{i \in I}U_i \implies f^{-1}\big(f(K)\big) \subseteq f^{-1}\left(\bigcup_{i \in I}U_i\right)$$

De lo anterior tenemos que

$$\left(K \subseteq f^{-1}\big(f(K)\big)\right) \; \land \; \left(f^{-1}\left(\bigcup_{i \in I}U_i\right)=\bigcup_{i \in I}f^{-1}(U_i) \right)$$

$$\therefore \; K \subseteq \bigcup_{i \in I}f^{-1}(U_i)$$

$$
K \text{ compacto} \implies \exists\, i_1,i_2,\ldots,i_n \in I \text{ tales que} \\[0.5em]
K \subseteq \bigcup_{j=1}^nf^{-1}(U_{i_j}) \\[0.5em]
\implies f(K) \subseteq f\left(\bigcup_{j=1}^nf^{-1}(U_{i_j})\right)
$$

$$
\begin{aligned}
f\left(\bigcup_{j=1}^nf^{-1}(U_{i_j})\right)&=\bigcup_{j=1}^nf\left(f^{-1}(U_{i_j})\right) \\
&\subseteq \bigcup_{j=1}^nU_{i_j}
\end{aligned}
$$

$$\therefore \; f(K) \subseteq \bigcup_{j=1}^nU_{i_j}$$

Como $\{U_i\}_{i \in I}$ es una cubierta abierta arbitraria de $f(K)$ y admite una subcubierta finita, concluimos que $f(K)$ es compacto. $\blacksquare$

---

## 9.6 Teorema

Sea $(X,d)$ espacio métrico, $K \subseteq X$ compacto no vacío y

$$f:\,X \longrightarrow \mathbb{R}$$

continua en $X$.

Entonces $f$ alcanza su máximo y su mínimo en $K$.

Es decir,

$$
\exists\, x_*,\,x^* \in K \text{ tales que} \\[0.4em]
f(x_*)=\min_{x \in K}\{f(x)\},\quad f(x^*)=\max_{x \in K}\{f(x)\}, \\[0.4em]
f(x_*) \leq f(x) \leq f(x^*) \quad \forall\, x \in K.
$$

**Demostración**

Por el `Lema 9.5`, $f(K)$ es un subconjunto compacto de $\mathbb{R}$, por lo tanto $f(K)$ es cerrado y acotado. Por lo tanto existen

$$\alpha=\inf\big(f(K)\big), \quad \beta=\sup\big(f(K)\big).$$

Por las propiedades fundamentales del ínfimo y supremo, existen sucesiones $(y_n)_{n=1}^{\infty},\,(z_m)_{m=1}^{\infty} \subseteq K$ tales que

$$\lim_{n \to \infty}f(y_n)=\alpha, \quad \lim_{m \to \infty}f(z_m)=\beta. \tag{\text{1}}$$

Por el `Teorema 7.4`

$$
\boxed{
\begin{gathered}
    \mathbf{\text{Teorema 7.4}} \\[0.5em]
    (X,d) \; \text{espacio métrico,} \; K \subseteq X \; \text{compacto} \iff \\[0.4em]\;
    \forall \; (x_n)_{n=1}^{\infty} \subseteq K \; \exists \; (x_{n_k})_{k=1}^{\infty} \; \text{y} \; x \in K \; \text{tales que} \\[0.4em]
    x_{n_k} \xrightarrow{\;\;k \to \infty\;\;} x
\end{gathered}
}
$$

Existen subsucesiones $(y_{n_k})_{k=1}^{\infty},\,(z_{m_j})_{j=1}^{\infty}$ y puntos $x_*,\,x^* \in K$ tales que

$$\lim_{k \to \infty}y_{n_k}=x_*, \quad \lim_{j \to \infty}z_{m_j}=x^*$$

y por la continuidad de $f$ en $K$ concluimos

$$\lim_{k \to \infty}f(y_{n_k})=f(x_*), \quad \lim_{j \to \infty}f(z_{m_j})=f(x^*). \tag{2}$$

Comparando $(1)$ y $(2)$ (toda subsucesión de una sucesión convergente converge al mismo límite, y el límite es único) concluimos

$$
f(x_*)=\alpha=\inf\big(f(K)\big), \quad f(x^*)=\beta=\sup\big(f(K)\big) \\[0.4em]
\implies \; f(x_*) \leq f(x) \leq f(x^*) \; \forall \; x \in K \; \blacksquare.
$$

---

## 9.7 Definición

Un homeomorfismo entre dos espacios métricos, $(X,d_X),\,(Y,d_Y)$, es una función $f:\,X \longrightarrow Y$ que satisface:

1. $f$ es inyectiva.
2. $f$ es suprayectiva.
3. Tanto $f$ como su inversa, $f^{-1}$, son funciones continuas.

Si existe un homeomorfismo entre los espacios $X$ e $Y$, se dice que son homeomorfos.

**Ejemplo**

$$
f:\,(-1,1) \longrightarrow \mathbb{R}, \\[0.4em]
f(x)=\dfrac{x}{1-x^2}
$$

es un homeomorfismo entre $(-1,1)$ y $\mathbb{R}$.

<p align="center">
  <img src="funcion.webp" alt="Descripción" width="480">
</p>

**Ejemplo**

Sean $(X,d_X),\,(Y,d_Y)$ espacios métricos. Supongamos que existe una isometría $f:\,X \longrightarrow Y$ que es **suprayectiva**. Entonces $f$ es un homeomorfismo.

**Razón**:

Por ser isometría,

$$d_X(x_1,x_2)=d_Y\big(f(x_1),f(x_2)\big) \quad \forall\, x_1,x_2 \in X.$$

1. Inyectiva:

    $$
    \begin{array}{rl}
    f(x_1)=f(x_2) \implies & d_Y\big(f(x_1),f(x_2)\big)=0 \\[0.3em]
    \implies & d_X(x_1,x_2)=0 \\[0.3em]
    \implies & x_1=x_2
    \end{array}
    $$

2. Suprayectiva por hipótesis.

3. Continuidad de $f$ y de $f^{-1}$:

    - $f$ es continua: dado $\varepsilon>0$, tomando $\delta=\varepsilon$,

    $$
    d_X(x_1,x_2)<\delta \implies d_Y\big(f(x_1),f(x_2)\big)=d_X(x_1,x_2)<\varepsilon.
    $$

    - Como $f$ es biyectiva, existe $f^{-1}:\,Y \longrightarrow X$. Sean $y_1,y_2 \in Y$ y $x_1=f^{-1}(y_1)$, $x_2=f^{-1}(y_2)$, es decir, $y_1=f(x_1)$, $y_2=f(x_2)$. Entonces

    $$
    d_X\big(f^{-1}(y_1),f^{-1}(y_2)\big)=d_X(x_1,x_2)=d_Y\big(f(x_1),f(x_2)\big)=d_Y(y_1,y_2),
    $$

    por lo que $f^{-1}$ también es una isometría. Dado $\varepsilon>0$, tomando $\delta=\varepsilon$,

    $$
    d_Y(y_1,y_2)<\delta \implies d_X\big(f^{-1}(y_1),f^{-1}(y_2)\big)=d_Y(y_1,y_2)<\varepsilon,
    $$

    luego $f^{-1}$ es continua.

Por lo tanto $f$ es inyectiva, suprayectiva, y tanto $f$ como $f^{-1}$ son continuas. Concluimos que $f$ es un homeomorfismo. $\blacksquare$

---

## 9.8 Proposición

Sean $(X,d_X)$ espacio métrico compacto y $(Y,d_Y)$ espacio métrico.

$$f:\,X \longrightarrow Y, \; \text{satisface}$$

1. $f$ inyectiva.
2. $f$ suprayectiva.
3. $f$ continua.

Entonces $f^{-1}$ es continua. Por lo tanto $f$ es homeomorfismo.

**Demostración**

Por el Lema 9.4, es suficiente probar que $f^{-1}$ manda, mediante la imagen inversa, cerrados en cerrados.

<p align="center">
  <img src="definicion.webp" alt="Descripción" width="480">
</p>

Hipótesis. $f$ es continua y biyectiva, falta demostrar que $f^{-1}$ también es continua.

Sea $C \subseteq X$ cerrado. Observemos que

$$\big(f^{-1}\big)^{-1}(C)=f(C).$$

p.d. $f(C)$ es cerrado en $Y$.

$$C \subseteq X \text{ cerrado},\; X \text{ compacto} \implies C \text{ compacto}$$

$$f \text{ continua},\; C \text{ compacto} \overset{\text{Lema 9.5}}{\implies} f(C) \subseteq Y \text{ es compacto}$$

Para concluir, basta probar que en un espacio métrico los compactos son cerrados.

**Afirmación.** $(Z,d)$ espacio métrico, $K \subseteq Z$ compacto $\implies K$ es cerrado.

Sea $K \subseteq Z$ compacto y sea $(x_n)_{n=1}^{\infty} \subseteq K$ tal que

$$x_n \longrightarrow x, \; x \in Z.$$

p.d. $x \in K$.

Por el Teorema 7.4, existe una subsucesión $(x_{n_k})_{k=1}^{\infty}$ y $y \in K$ tales que

$$x_{n_k} \longrightarrow y, \; y \in K.$$

Si una sucesión es convergente, entonces toda subsucesión converge al mismo punto (unicidad del límite), por lo que $x=y \in K$. Así, $K$ contiene a todos sus puntos límite y por lo tanto $K$ es cerrado.

Aplicando la afirmación a $K=f(C)\subseteq Y$ (con $Z=Y$), $f(C)$ es cerrado en $Y$. Por lo tanto, $f^{-1}$ es continua y $f$ es un homeomorfismo. $\blacksquare$

---

## 9.9 Definición

$(X,d)\,$ espacio métrico con $f:\,X \longrightarrow X$.

$f$ es una contracción estricta si $\exists \; 0<\alpha<1\,$ tal que

$$d\big(f(x),f(y)\big) \leq \alpha\, d(x,y) \; \forall \; x,y \in X$$

----

## 9.10 Teorema (Punto fijo de Banach)

Sea $(X,d)$ espacio métrico completo y

$$f:\,X \longrightarrow X \;\; \text{contracción estricta}.$$

$$\implies f \text{ tiene un único punto fijo } \big(f(\tilde{x})=\tilde{x}\big).$$

Además, dado $x_0 \in X$ fijo y arbitrario, la sucesión de iteradas

$$\big(f^n(x_0)\big)_{n=1}^{\infty} \text{ converge al punto fijo.}$$

**Nota**: por $f^{n}(x_0)$ denotamos la $n$-ésima iterada de $f$ en el punto $x_0$, por ejemplo

$$f^{2}(x_0)=f\big(f(x_0)\big), \quad f^{3}(x_0)=f\Big(f\big(f(x_0)\big)\Big), \quad \text{etc.}$$

**Demostración**

Sea $\alpha<1$ la constante de contracción de $f$ y sea $x_0 \in X$ fijo y arbitrario.

**Paso 1.** $\big(f^n(x_0)\big)_{n=1}^{\infty}$ es de Cauchy.

Aplicando $n$ veces la propiedad de contracción estricta,

$$
d\big(f^{n+p}(x_0),f^{n}(x_0)\big)=d\Big(f^{n}\big(f^{p}(x_0)\big),f^{n}(x_0)\Big) \leq \alpha^{n}\, d\big(f^{p}(x_0),x_0\big) \tag{1}
$$

donde $n,p \in \mathbb{N}$.

El siguiente paso es probar, por inducción sobre $p$, que

$$
d\big(f^{p}(x_0),x_0\big) \leq \left(\sum_{j=0}^{p-1}\alpha^{j}\right) d\big(f(x_0),x_0\big). \tag{2}
$$

*Caso base* $p=1$: inmediato, pues $\displaystyle\sum_{j=0}^{0}\alpha^j=1$.

*Paso inductivo.* Supongamos que (2) es válida para $p$ y probemos para $p+1$.

Por la desigualdad del triángulo (primera desigualdad) y por la contracción estricta (segunda desigualdad):

$$
\begin{aligned}
d\big(f^{p+1}(x_0),x_0\big) &\leq d\big(f^{p+1}(x_0),f(x_0)\big)+d\big(f(x_0),x_0\big) \\[0.4em]
&\leq \alpha\, d\big(f^{p}(x_0),x_0\big)+d\big(f(x_0),x_0\big)
\end{aligned}
$$

Añadiendo la hipótesis de inducción:

$$
\begin{aligned}
d\big(f^{p+1}(x_0),x_0\big) &\leq \alpha\left[\left(\sum_{j=0}^{p-1}\alpha^{j}\right) d\big(f(x_0),x_0\big)\right]+d\big(f(x_0),x_0\big) \\[0.4em]
&= \left(\sum_{j=1}^{p}\alpha^{j}\right) d\big(f(x_0),x_0\big)+d\big(f(x_0),x_0\big) \\[0.4em]
&= \left(\sum_{j=0}^{p}\alpha^{j}\right) d\big(f(x_0),x_0\big). \qquad \checkmark
\end{aligned}
$$

Juntando (1) y (2):

$$
\begin{aligned}
d\big(f^{n+p}(x_0),f^{n}(x_0)\big) &\leq \alpha^{n}\left(\sum_{j=0}^{p-1}\alpha^{j}\right) d\big(f(x_0),x_0\big) \\[0.4em]
&= \left(\sum_{j=n}^{n+p-1}\alpha^{j}\right) d\big(f(x_0),x_0\big).
\end{aligned}
$$

**Observación**: $\displaystyle\sum_{j=n}^{n+p-1}\alpha^{j}$ es parte del residuo de la serie geométrica $\displaystyle\sum_{j=0}^{\infty}\alpha^{j}$, la cual es convergente al ser $\alpha<1$.

Por lo tanto, dado $\varepsilon>0$, $\exists\, N \in \mathbb{N}$ tal que si $n \geq N$ y $p \geq 1$,

$$
\sum_{j=n}^{n+p-1}\alpha^{j} < \frac{\varepsilon}{d\big(f(x_0),x_0\big)+1}
$$

$$
\implies d\big(f^{n+p}(x_0),f^{n}(x_0)\big) < \varepsilon.
$$

$$\therefore \; \big(f^{n}(x_0)\big)_{n=1}^{\infty} \text{ es de Cauchy.} \; \checkmark$$

**Paso 2.** Existencia del punto fijo.

Como $(X,d)$ es completo, $\exists\, y \in X$ tal que

$$\lim_{n \to \infty} f^{n}(x_0)=y.$$

p.d. $f(y)=y$.

Por ser $f$ contracción estricta, $f$ es continua ($\delta=\varepsilon/\alpha$, o $\delta = \varepsilon$ si $\alpha = 0$), por lo que

$$f\Big(\lim_{n \to \infty} f^{n}(x_0)\Big)=\lim_{n \to \infty} f\big(f^{n}(x_0)\big).$$

Pero $f\big(f^{n}(x_0)\big)=f^{n+1}(x_0)$, y la sucesión $\big(f^{n+1}(x_0)\big)_{n=1}^{\infty}$ es una subsucesión de $\big(f^{n}(x_0)\big)_{n=1}^{\infty}$, por lo que $\displaystyle\lim_{n \to \infty} f^{n+1}(x_0)=y$.

$$
\implies f(y)=f\Big(\lim_{n \to \infty} f^{n}(x_0)\Big)=\lim_{n \to \infty} f^{n+1}(x_0)=y. \qquad \checkmark
$$

**Paso 3.** Unicidad.

Supongamos que existe otro punto $z \in X$ con $f(z)=z$.

Por la propiedad de contracción estricta,

$$d(y,z)=d\big(f(y),f(z)\big) \leq \alpha\, d(y,z).$$

Si $y \neq z$, entonces $d(y,z)>0$ y podemos cancelar $d(y,z)$ en la desigualdad anterior:

$$\implies 1 \leq \alpha \quad \text{¡Absurdo!}$$

(pues $\alpha<1$). Por lo tanto $y=z$.

$$\therefore \; y \text{ es el único punto fijo de } f \text{ y } f^{n}(x_0) \longrightarrow y. \qquad \blacksquare$$

