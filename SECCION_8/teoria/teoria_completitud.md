# Completitud

## 8.1 Introducción

De manera intuitiva un espacio métrico es completo si "no tiene agujeros". Este concepto es importante pues se traduce en existencia de soluciones de muchos tipos de ecuaciones.

El concepto de completitud también está muy ligado al de compacidad pues de hecho todo espacio métrico compacto es completo (pero no siempre al  revés).

---

## 8.2 Definición

$(X,d)$ espacio métrico es completo si toda sucesión de Cauchy en $X$ converge a un punto $x \in X$.

Es decir,

$$
\begin{gathered}
  (x_n)_{n=1}^{\infty} \subseteq X \; \text{cumple que} \\[0.2em]
  \lim_{n,m \to \infty}d(x_n,x_m) = 0 \\[1em]
  \implies \; x \in X \; \text{tal que} \\[0.2em]
  \lim_{n \to \infty}d(x_n,x)=0
\end{gathered}
$$

<br>

<p align="center">
  <img src="completitud.webp" alt="Descripción" width="480">
</p>

<br>

Por ejemplo, todo espacio métrico discreto es completo, pues las únicas suscesiones de Cauchy son las sucesiones constantes.

Muchos de los ejemplos de espacios métricos completos basan su completitud en la completitud de $\mathbb{R}$ la cual a su vez es consecuencia del axioma del supremo.

---

## 8.3 Teorema

$\mathbb{R}$ con la métrica usual es completo.

**Demostración**

Sea $(X_n)_{n=1}^{\infty} \subseteq \mathbb{R}$ una sucesión de Cauchy.

**Paso 1**: $\;(x_n)_{n=1}^{\infty}\;$ es acotado

**Razón**: $\;(x_n)_{n=1}^{\infty}\;$ es de Cauchy. Para $\varepsilon =1$

$$
\exists \; N \in \mathbb{N} \; \text{tal que} \\[0.4em]
\forall \;n,m > N \implies \; |x_n - x_m| < 1
$$

Por la desigualdad del triangulo (cota por abajo)

$$\big||x_n| - |x_m|\big| \leq |x_n-x_m| < 1$$

$$
\begin{array}{rc}
  \implies & -1 \leq |x_n| - |x_m| \leq 1 \\[0.4em]
  \implies & |x_m| \leq 1 + |x_m|, \; \forall \; n,m \geq N \qquad \text{①} 
\end{array}
$$

Se sigue que $|x_n| \leq 1 + |x_N|, \; \forall \; n \geq N$

Sea

$$M=\max\{|x_1|,\ldots,|x_N|,\,1+|x_N|\}$$

Entonces por $\;\text{①}$: $\;|x_i| \leq M, \; \forall \; i \in \mathbb{N}$

$$\therefore \; (x_n)_{n=1}^{\infty} \; \text{está acotada}$$ 

**Paso 2**: p.d. $\;(x_n)_{n=1}^{\infty}\;$ es convergente.

Por el paso 1, tenemos que $\;(x_n)_{n=1}^{\infty} \subseteq [-M,M]$.

Como $\;[-M,M]\;$ es cerrado y acotado, entoces $\;[-M,M]\;$ es compacto.

$$
\boxed{
\begin{array}{c}
\mathbf{7.4 \; Teorema} \\[0.5em]
(X,d) \; \text{espacio métrico y} \; K \subseteq X \\[0.5em]
\mathbf{K} \; compacto \; \implies \; \left((x_n)_{n=1}^{\infty} \subseteq K, \; x \in C \; \implies \exists \; (x_{n_k})_{k=1}^{\infty} \subseteq K, \; x \in K \; \text{tal que} \; \lim_{n \to \infty}x_{n_k} = x \right)
\end{array}
}
$$

Por el teorema 7.4 $\exists \; (x_{n_k})_{k=1}^{\infty} \subseteq [-M,M]\;$ tal que

$$\lim_{n \to \infty}x_{x_k}=x$$

y por el

$$
\boxed{
\begin{array}{c}
\mathbf{5.11 \; Lema} \\[0.5em]
(X,d) \; \text{espacio métrico} \\[0.5em]
(x_n)_{n=1}^{\infty} \; \text{sucesión de Cauchy en }\; X \; \text{\;y\;} \; \exists \; (x_{n_k})_{k=1}^{\infty} \; \text{con}\\[0.5em]
\lim_{k \to \infty}x_{n_k}=x \\[0.5em]
\implies \; \lim_{n \to \infty}x_n=x
\end{array}
}
$$

$$\therefore \; \lim_{n \to \infty}x_n=x$$
$$\therefore \; \mathbb{R} \; \text{es completo}$$

---

## 8.4 Teorema

Sea $\;p \in [1, \infty]\;$. Prueba que $\;(\ell_p,\|\cdot\|_p)\;$ es completo.

---

**Demostración.**

Recordemos que, para $x=(x(1),x(2),\dots,x(i),\dots)$:

- $1\le p<\infty$: 
  $$
  \ell_p=\{x : \sum_{i=1}^\infty |x(i)|^p<\infty\}, \\[0.4em]
  \|x\|_p=\left(\sum_{i=1}^\infty |x(i)|^p\right)^{1/p}
  $$
- $p=\infty$:
  $$
  \ell_\infty=\{x : \sup_i |x(i)|<\infty\}, \\[0.4em]
  \|x\|_\infty=\sup_{i}|x(i)|
  $$

---

### Caso 1: $1\le p<\infty$

Sea $(x_n)_{n=1}^\infty \subseteq \ell_p$ una sucesión de Cauchy, con
$$x_n=(x_n(1),x_n(2),\dots,x_n(i),\dots).$$

Por demostrar: $\; \exists \; x \in \ell_p \;$ tal que $\displaystyle\lim_{n\to\infty}\|x_n-x\|_p=0$.

Como $(x_n)$ es de Cauchy:
$$\forall \; \varepsilon > 0 \;\; \exists \; N\in\mathbb N \; \text{tal que} \; \forall \; n,m\ge N:\quad \|x_n-x_m\|_p < \varepsilon \tag{1}$$

**Paso 1: Candidato a límite (convergencia coordenada a coordenada).**

Fijemos $i\in\mathbb N$ y consideremos la sucesión de reales $(x_n(i))_{n=1}^\infty$ ("dejo $i$ fija y corro $n$").
Dado $\varepsilon>0$, sea $N$ como en (1). Para $n,m\ge N$:
$$|x_n(i)-x_m(i)|=\left(|x_n(i)-x_m(i)|^p\right)^{1/p}\le\left(\sum_{j=1}^\infty |x_n(j)-x_m(j)|^p\right)^{1/p}=\|x_n-x_m\|_p<\varepsilon.$$
Luego $(x_n(i))_{n=1}^\infty\subseteq\mathbb R$ es de Cauchy. Como $\mathbb R$ es completo, existe $x(i)\in\mathbb R$ tal que
$$\lim_{n\to\infty}|x_n(i)-x(i)|=0.$$

Esto vale para cada $i$, así que definimos
$$x:=(x(1),x(2),\dots,x(i),\dots)=(x(i))_{i=1}^\infty .$$

Falta probar: **(i)** $x\in\ell_p$ y **(ii)** $\displaystyle\lim_{n\to\infty}\|x_n-x\|_p=0$.

**Paso 2: Estimación clave.**

Sea $\varepsilon>0$ y $N$ como en (1). Fijemos $I\in\mathbb N$ arbitrario. Para $n,m\ge N$, como todos los términos son $\ge 0$, la suma parcial es menor o igual que la serie completa:
$$\left(\sum_{i=1}^{I}|x_n(i)-x_m(i)|^p\right)^{1/p}\le\|x_n-x_m\|_p<\varepsilon .$$

Fijemos $n\ge N$ y hagamos $m\to\infty$. Como la suma es **finita**, y $x_m(i)\to x(i)$ para cada $i=1,\dots,I$, y las funciones $t\mapsto |t|$, $t\mapsto t^p$ y $t\mapsto t^{1/p}$ son continuas:
$$\left(\sum_{i=1}^{I}|x_n(i)-x(i)|^p\right)^{1/p}=\lim_{m\to\infty}\left(\sum_{i=1}^{I}|x_n(i)-x_m(i)|^p\right)^{1/p}\le\varepsilon .$$
(La desigualdad estricta pasa a $\le$ al tomar el límite.)

Así, para todo $I\in\mathbb N$ y todo $n\ge N$:
$$\left(\sum_{i=1}^{I}|x_n(i)-x(i)|^p\right)^{1/p}\le\varepsilon. \tag{2}$$

Ahora hacemos $I\to\infty$. Las sumas parciales son crecientes en $I$ y están acotadas por $\varepsilon^p$, por lo tanto la serie converge y
$$\left(\sum_{i=1}^{\infty}|x_n(i)-x(i)|^p\right)^{1/p}=\lim_{I\to\infty}\left(\sum_{i=1}^{I}|x_n(i)-x(i)|^p\right)^{1/p}\le\varepsilon\qquad\forall n\ge N. \tag{3}$$

**Paso 3: Prueba de (i), $x\in\ell_p$.**

Por (3) con $\varepsilon=1$ (y su correspondiente $N$), $x_N-x\in\ell_p$. Como $x_N\in\ell_p$ y $\ell_p$ es un espacio vectorial (por la desigualdad de Minkowski),
$$x=x_N-(x_N-x)\in\ell_p .$$
En particular, $\|x\|_p\le\|x_N\|_p+\|x_N-x\|_p<\infty$.

**Paso 4: Prueba de (ii), $\|x_n-x\|_p\to0$.**

Por (3): $\forall\varepsilon>0\ \exists N$ tal que $\forall n\ge N$,
$$\|x_n-x\|_p\le\varepsilon .$$
Es decir, $\displaystyle\lim_{n\to\infty}\|x_n-x\|_p=0$.

Por lo tanto, toda sucesión de Cauchy en $\ell_p$ converge a un elemento de $\ell_p$, y $\ell_p$ es completo para $1\le p<\infty$.

---

### Caso 2: $p=\infty$

Sea $(x_n)_{n=1}^\infty\subseteq\ell_\infty$ de Cauchy:
$$\forall\varepsilon>0\ \exists N\ \text{tal que}\ \forall n,m\ge N:\quad \|x_n-x_m\|_\infty=\sup_i|x_n(i)-x_m(i)|<\varepsilon. \tag{4}$$

**Paso 1: Candidato a límite.**
Para cada $i$ fijo y $n,m\ge N$:
$$|x_n(i)-x_m(i)|\le\|x_n-x_m\|_\infty<\varepsilon,$$
así que $(x_n(i))_n\subseteq\mathbb R$ es de Cauchy y, por completitud de $\mathbb R$, converge a algún $x(i)\in\mathbb R$. Definimos $x=(x(i))_{i=1}^\infty$.

**Paso 2: Estimación uniforme.**
Sean $\varepsilon>0$, $N$ como en (4), $n\ge N$ e $i\in\mathbb N$ arbitrarios. Para todo $m\ge N$,
$$|x_n(i)-x_m(i)|<\varepsilon .$$
Haciendo $m\to\infty$:
$$|x_n(i)-x(i)|\le\varepsilon\qquad\forall i\in\mathbb N,\ \forall n\ge N.$$
Tomando supremo sobre $i$:
$$\|x_n-x\|_\infty\le\varepsilon\qquad\forall n\ge N. \tag{5}$$

**Paso 3: $x\in\ell_\infty$.**
Con $\varepsilon=1$ y su $N$, para todo $i$:
$$|x(i)|\le|x_N(i)|+|x(i)-x_N(i)|\le\|x_N\|_\infty+1<\infty .$$
Luego $x$ es acotada, es decir, $x\in\ell_\infty$.

**Paso 4: Convergencia.**
Por (5), $\|x_n-x\|_\infty\to0$.

Por lo tanto, $\ell_\infty$ es completo.

Combinando ambos casos, $(\ell_p,\|\cdot\|_p)$ es un espacio de Banach (completo) para todo $p\in[1,\infty]$. $\blacksquare$

---

## 8.5 Definición (Generalización de $\ell_\infty$)

$\empty \neq X,\;$ conjunto arbitrario.

$$\ell_{\infty}(X):=\{f:\;X \longrightarrow \mathbb{R}\;:\; f \; \text{está acotada}\}$$

Es decir

$$
f \in \ell_{\infty}(X) \iff \sup_{x \in X}\{|f(x)|\} < +\infty
$$

Para $\;f \in \ell_{\infty}(X)\;$ definimos

$$\|f\|_{\infty}:=\displaystyle\sup_{x \in X}\{|f(x)|\}$$

Entonces $(\ell_{\infty}(X,V),\|\cdot\|_{\infty})$ es un espacio vectorial normado. 

En particular,

$V = \mathbb{R}\;$ y $\;\|\cdot\|_{\infty}$ con la norma usual, se obtiene la definición $\;\ell_{\infty}(X)\;$ y $\;\|\cdot\|_{\infty}\;$ como un caso particular.

**Observación**:

- $(\ell_{\infty}(X),\|\cdot\|_{\infty})$ es un espacio vectorial normado (misma prueba que para $\ell_{\infty}$. Ejercicios 4.10).
- Tomando $\;X=\mathbb{N},\;\ell_{\infty}(\mathbb{N}=\ell_{\infty})$.

---

**Ejercicio**: 

Prueba que $\;(\ell_{\infty}(X), \|\cdot\|_{\infty})\;$ es un espacio completo.

---

De manera más general.

$(V,\|\cdot\|)\;$ espacio vectorial normado. $\empty \neq X\;$ conjunto arbitrario 

$$\ell_{\infty}(X,V):=\{f:\; X \longrightarrow V \;|\;f \;\text{está acotada}\}$$

$$\text{i.e.,} \; f \in \ell_{\infty}(X,V) \iff \displaystyle\sup_{x \in X}\{\|f(x)\|\} < \infty$$

Es un espacio vectorial (con las operaciones puntuales usuales). Para $\; f \in \ell_{\infty}(X,V)\;$ definimos

$$\|f\|_{\infty}:=\sup_{x \in X}\{\|f(x)\|\}$$

---

**Ejercicio**:

$$(V,\|\cdot\|) \; \text{es compacto} \; \implies \; (\ell_{\infty}(X,V),\|\cdot\|_{\infty}) \; \text{tambieén lo es.}$$

$(\ell_{\infty}=\ell_{\infty}(\mathbb{N},\mathbb{R}))$

---

## 8.6 Teorema

Sea $(X,d)$ un espacio métrico. Las siguientes propiedades son equivalentes.

1. $(X,d)$ es completo.
2. $(X,d)$ cumple la propiedad de _cerrados anidados_.

**Propiedad Cerrados Anidados.** Toda sucesión decreciente de cerrados en $X$

$$F_1 \supseteq F_2 \supseteq \ldots$$

con $\lim_{n \to \infty}\operatorname{diam}(F_n)=0$ satisface que existe $x \in X$ con

$$\bigcap_{n=1}^\infty F_n=\{x\}.$$

---

**Demostración**

### $(1 \Rightarrow 2)$

**Hipótesis:** $(X,d)$ completo; $(F_n)_{n=1}^\infty$ cerrados, $F_{n+1}\subseteq F_n$, $\operatorname{diam}(F_n)\to 0$.

**Paso 1.** Construcción de una sucesión.

$\text{Para cada } n \in \mathbb{N} \text{ fijamos } x_n \in F_n.$

**Paso 2.** $(x_n)_{n=1}^\infty$ es de Cauchy.

$\text{Sea } \varepsilon > 0.$

$$
\begin{aligned}
& \lim_{n\to\infty}\operatorname{diam}(F_n)=0 \\
& \implies \exists \; N \in \mathbb{N}:\ \forall n \geq N,\ \operatorname{diam}(F_n) < \varepsilon.
\end{aligned}
$$

$\text{Sean } n,m \geq N, \text{ con } m \geq n.\;F_m \subseteq F_n \ (\text{anidada})$

$$
\begin{aligned}
& \implies x_n, x_m \in F_n \\[0.4em]
& \implies d(x_n,x_m) \leq \operatorname{diam}(F_n) < \varepsilon.
\end{aligned}
$$

(Se usa $F_n$, el conjunto de menor índice, pues contiene a ambos puntos.)

$$\therefore\ (x_n) \text{ es de Cauchy.}$$

**Paso 3.** Existencia del límite.

$$
\begin{aligned}
& (X,d) \text{ completo} \ \wedge\ (x_n) \text{ de Cauchy} \\
& \implies \exists \; x \in X:\ \lim_{n\to\infty} x_n = x.
\end{aligned}
$$

**Paso 4.** $\displaystyle\bigcap_{n=1}^\infty F_n = \{x\}$.

($\mathbf{\supseteq}$) Fijamos $n \in \mathbb{N}$.

$$
\begin{aligned}
& k \geq n \ \implies\ F_k \subseteq F_n \ \implies\ x_k \in F_n \\
& \lim_{k\to\infty} x_k = x \\
& \implies x \in \overline{F_n} \\
& F_n \text{ cerrado} \ \implies\ \overline{F_n}=F_n \\
& \implies x \in F_n \quad \forall n \\
& \implies x \in \bigcap_{n=1}^\infty F_n.
\end{aligned}
$$

($\subseteq$) Sea $y \in \bigcap_{n=1}^\infty F_n$.

$$
\begin{aligned}
& \forall n:\ x, y \in F_n \\
& \implies d(x,y) \leq \operatorname{diam}(F_n) \quad \forall n \\
& \operatorname{diam}(F_n) \to 0 \\
& \implies d(x,y) = 0 \\
& \implies y = x.
\end{aligned}
$$

$$\therefore\ \bigcap_{n=1}^\infty F_n = \{x\}. \qquad \blacksquare_{(1\Rightarrow 2)}$$

---

### $(2 \Rightarrow 1)$

**Hipótesis:** $(X,d)$ cumple cerrados anidados; $(x_k)_{k=1}^\infty$ de Cauchy.

**Objetivo:** $\exists \; x \in X:\ \lim_{k\to\infty} x_k = x$.

**Paso 1.** Definición de los cerrados.

$$F_n := \overline{\{x_k\}_{k \geq n}}$$

$$
\begin{aligned}
& F_n \text{ es cerrado (por definición de clausura)} \\
& \{x_k\}_{k\geq n+1} \subseteq \{x_k\}_{k\geq n} \\
& \implies F_{n+1} \subseteq F_n.
\end{aligned}
$$

**Paso 2.** $\lim_{n\to\infty}\operatorname{diam}(F_n)=0$.

$$
\begin{aligned}
& \text{Sea } \varepsilon > 0. \\
& (x_k) \text{ de Cauchy} \\
& \implies \exists \; N \in \mathbb{N}:\ \forall \; k,l \geq N,\ d(x_k,x_l) < \varepsilon. \\[4pt]
& \text{Si } n \geq N: \\
& \operatorname{diam}\big(\{x_k\}_{k\geq n}\big) = \sup_{k,l\geq n}\{d(x_k,x_l)\} \leq \varepsilon \\
& \implies \operatorname{diam}(F_n) \leq \varepsilon \quad \forall n \geq N \qquad \text{(Lema 6.32: } \operatorname{diam}(\overline{A}) = \operatorname{diam}(A)\text{)}.
\end{aligned}
$$

$$\therefore\ \lim_{n\to\infty}\operatorname{diam}(F_n) = 0.$$

**Paso 3.** Aplicación de la propiedad de cerrados anidados.

$$
\begin{aligned}
& (F_n) \text{ cerrados} \ \wedge\ F_{n+1}\subseteq F_n \ \wedge\ \operatorname{diam}(F_n)\to 0 \\
& \implies \exists \; x \in X:\ \bigcap_{n=1}^\infty F_n = \{x\} \qquad \text{(hipótesis 2)}.
\end{aligned}
$$

**Paso 4.** $\lim_{k\to\infty} x_k = x$.

$$
\begin{aligned}
& \text{Sean } \varepsilon > 0 \text{ y } N \text{ como en el Paso 2.} \\
& \text{Fijamos } k \geq N. \\[4pt]
& x_k \in \{x_j\}_{j\geq k} \subseteq F_k \\
& x \in \bigcap_{n} F_n \subseteq F_k \\
& \implies x, x_k \in F_k \\
& \implies d(x,x_k) \leq \operatorname{diam}(F_k) \leq \varepsilon \quad \forall k \geq N.
\end{aligned}
$$

$$\therefore\ \lim_{k\to\infty} x_k = x.$$

$$\implies\ (X,d) \text{ es completo.} \qquad \blacksquare_{(2\Rightarrow 1)}$$

$$\boxed{(X,d) \text{ completo} \iff (X,d) \text{ cumple cerrados anidados}} \qquad \blacksquare$$

---

## 8.7 Definición

Sea $\;(X,d)\;$ espacio métrico. Un subconjunto $\;A \subseteq X\;$ se llama _totalmente-acotado_ si $\forall \; \varepsilon > 0\;$ existen puntos

$$
x_1,x_2,\ldots,x_n \in X \; \text{tal que} \\[0.4em]
A \subseteq \bigcup_{i=1}^nB_{\varepsilon}(x_i)
$$

<br>

<p align="center">
  <img src="totalmente-acotado.webp" alt="Descripción" width="450">
</p>

<br>

### Ejemplos

1. Los conjuntos finitos son totalmente acotados.

  $$
  A=\{a_1,a_2,\ldots,a_m\} \implies \forall \; \varepsilon > 0, \; A \subseteq \bigcup_{i=1}^mB_{\varepsilon}(a_i)
  $$

2. $\;(X,d)\;$ espacio métrico y $\;(x_n)_{n=1}^{\infty} \subseteq X\;$ con $\lim_{n \to \infty}x_n=x$

  $$A=\{x_n\}_{n=1}^{\infty} \cup \{x\} \subseteq X$$

  Entonces $A$ es totalmente acotado.

  **Razon**:

  Sea $\varepsilon > 0$

  Como $\lim_{n \to \infty}x_n=x,\;$ dada $\varepsilon > 0 \; \exists \; N \in \mathbb{N}\;$ tal que

  Si $\;n \geq N\;$ entonces $\;d(x_n,x)<\varepsilon$

  Se sigue que

  $$\{x_n \;:\; n=N,N+1, \ldots\} \subseteq B_\varepsilon(x)$$

  Entonces tenemos:

  $$A=\{x\} \cup \{x_n: n=1,2,\ldots\} \subseteq \bigcup_{i=1}^NB_\varepsilon(x_i) \cup B_\varepsilon(x)$$

  $$\therefore \; A \; \text{es totalmente acotada}$$

---

## 8.8 Lema

$A$ es totalmente acotado $\iff \; \forall \; \varepsilon > 0 \; \exists \; A_1,\ldots,A_n\;$ tal que

$$
\begin{array}{rc}
  \text{(i)} & \text{diam}(A_i) < \varepsilon, \; \forall \; i=1,\ldots,n \\[0.4em]
  \text{(ii)} & A=\bigcup_{i=1}^nA_i
\end{array}
$$

**Demostración**

$$
\boxed{
\begin{array}{c}
\textbf{8.7 Definición} \\[0.6em]
(X,d) \; \text{espacio métrico}, \; A \subseteq X \; \text{es totalmenete-abierto si} \\[0.4em]
\forall \; \varepsilon > 0 \;\; \exists \; x_1,x_2,\ldots,x_n \in X \; \text{tal que} \\[0.4em]
A \subseteq \bigcup_{i=1}^nB_{\varepsilon}(x_i)
\end{array}
}
$$

$\mathbf{\implies ]}:$

Hipótesis. $A$ es totalmente-acotada.

Sea $\varepsilon > 0$

$\exists \; x_1,x_2,\ldots,x_n \in X \text{tal que}$

$$ A=\bigcup_{i=1}^nB_{\frac{\varepsilon}{3}}(x_i)$$

Tomamos

$$A_i=A \cap B_{\frac{\varepsilon}{3}}(x_i)$$

Entonces se sigue

- $\;A_i \subseteq A$
- $\;A=\bigcup_{i=1}^nA_i \; \checkmark$

$\text{p.d.}\; \text{diam}(A_i) < \varepsilon$

**Razón**:

$a,a' \in A_i$

$$\implies \quad \qquad a,a' \in A \cap B_{\frac{\varepsilon}{3}}(x_i)$$

$$
\begin{aligned}
\implies \; d(a,a') &\leq \text{diam}\left(B_{\frac{\varepsilon}{3}}(x_i)\right) \\
&= 2\left(\dfrac{\varepsilon}{3}\right) \\
&<\varepsilon \; \checkmark
\end{aligned}
$$

$\mathbf{\Longleftarrow]}:$

Hipótesis. $\forall \; \varepsilon > 0 \; \exists \; A_1,\ldots,A_n \subseteq A\;$ tal que

$$A=\bigcup_{i=1}^nA_i \; \land \; \text{diam}(A_i)<\varepsilon$$

p.d. Que $A$ está totalmente acotada.

Sea $\varepsilon > 0,\;A_1,A_2,\ldots,A_n, \;  \text{con} \; A_i \neq \emptyset$

tal que

- $\;\text{diam}(A_i)<\varepsilon, \forall \; i=1,2,\ldots,n$
- $A=\bigcup_{i=1}^nA_i$

Fijamos $a_i \in A_i$

**Afirmación**: $A \subseteq \bigcup_{i=1}^nB_{\varepsilon}(x_i)$

**Razón**:

Sea $a \in A$. Por hipótesis

$$A=\bigcup_{i=1}^nA_i \; \implies \; a \in A_j \; \text{para alguna} \; j$$

Entonces

$a,a_j \in A_j$

$$
\begin{aligned}
  \implies \; d(a,a_j) \leq \text{diam}(A_j) \\
  &< \varepsilon \; \forall \; j  
\end{aligned}
$$

$$\implies \; a \in B_{\varepsilon}(a_j)$$

Como $a$ es arbitrario

$$
\therefore \; A \subseteq \bigcup_{i=1}^nB_{\varepsilon}(a_i) \\[0.4em]
\therefore \; A \text{es totalmente-abierto}
$$

---

**Nota**: Si $A$ es totalmente acotado, $\varepsilon > 0\;$ y $\;x_1,\ldots,x_n \in X\;$ satisfacen:

$$A \subseteq \bigcup_{i=1}^nB_{\varepsilon}(x_i)$$

a los puntos $\;x_1,\ldots,x_n\;$ se les llama una $\varepsilon-red$ para $A$.

---

## 8.9 Lema

Sea $(X,d)$ un espacio métrico y $(x_n)_{n=1}^{\infty}$ una sucesión de elementos de $X.$ Sea $A = \{x_n : n \in \mathbb{N}\}$.

1. $(x_n)_{n=1}^{\infty}$ es de Cauchy $\implies A$ es totalmente acotado.
2. $A$ es totalmente acotado $\implies (x_n)_{n=1}^{\infty}$ admite una subsucesión que es Cauchy.

**Demostración inciso 1**

Sea $\varepsilon > 0.$ Al ser $(x_n)_{n=1}^{\infty}$ de Cauchy, 

$$\exists \; N \in \mathbb{N} \; \text{tal que} \; \forall \; n,m \geq N \; \implies \; d(x_n,x_m) < \varepsilon$$

De lo anterior se sigue que $\{x_n : n \geq N\} \subseteq B_{\varepsilon}(x_N)$ y por lo tanto

$$A \subseteq \bigcup_{i=1}^{N} B_{\varepsilon}(x_i).$$

**Demostración inciso 2**

**Caso 1:** $A$ es finito.

$$
\begin{aligned}
A \text{ finito} &\implies \exists\, x \in A \;\text{tal que}\; |\{n \in \mathbb{N} : x_n = x\}| = \infty \\
&\implies \exists\, (x_{n_k})_{k=1}^{\infty} \;\text{tal que}\; x_{n_k} = x \;\; \forall\, k \\
&\implies d(x_{n_k}, x_{n_l}) = 0 \;\; \forall\, k,l \\
&\implies (x_{n_k})_{k=1}^{\infty} \text{ es de Cauchy}
\end{aligned}
$$

**Caso 2:** $A$ es infinito.

*Construcción de los conjuntos $A_k$* (por inducción, usando el [Lema 8.8](#)):

$$
\begin{aligned}
k = 1:\quad & \text{Lema 8.8 en } A \text{ con } \varepsilon = \tfrac{1}{2} \implies \exists\, A_1^{(1)}, \ldots, A_{m_1}^{(1)} \subseteq A \\
& \text{con } \operatorname{diam}(A_i^{(1)}) < \tfrac{1}{2} \;\text{y}\; A \subseteq \bigcup_{i=1}^{m_1} A_i^{(1)} \\
& A \text{ infinito} \implies \exists\, i \;\text{tal que}\; A_i^{(1)} \text{ es infinito} \\
& \text{Sea } A_1 := A_i^{(1)}
\end{aligned}
$$

$$
\begin{aligned}
k \to k+1:\quad & \text{Lema 8.8 en } A_k \text{ con } \varepsilon = \tfrac{1}{2^{k+1}} \implies \exists\, A_1^{(k+1)}, \ldots, A_{m_{k+1}}^{(k+1)} \subseteq A_k \\
& \text{con } \operatorname{diam}(A_i^{(k+1)}) < \tfrac{1}{2^{k+1}} \;\text{y}\; A_k \subseteq \bigcup_{i=1}^{m_{k+1}} A_i^{(k+1)} \\
& A_k \text{ infinito} \implies \exists\, i \;\text{tal que}\; A_i^{(k+1)} \text{ es infinito} \\
& \text{Sea } A_{k+1} := A_i^{(k+1)}
\end{aligned}
$$

Se obtiene una sucesión $(A_k)_{k=1}^{\infty}$ tal que

$$
A_{k+1} \subseteq A_k \subseteq A, \qquad \operatorname{diam}(A_k) < \frac{1}{2^k}, \qquad A_k \text{ es infinito.}
$$

*Construcción de la subsucesión:*

$\text{Sea } x_{n_1} \in A_1$

$$
\begin{aligned}
& A_{k+1} \text{ infinito} \implies \exists\, n_{k+1} > n_k \;\text{tal que}\; x_{n_{k+1}} \in A_{k+1}
\end{aligned}
$$

Así, $n_1 < n_2 < \cdots$ y $x_{n_k} \in A_k$ para todo $k$.

*La subsucesión $(x_{n_k})_{k=1}^{\infty}$ es de Cauchy:*

$\text{Sea } \varepsilon > 0, \;\; \text{tomamos } k_0 \;\text{tal que}\; \tfrac{1}{2^{k_0}} < \varepsilon$

$$
\begin{aligned}
& k, l \geq k_0 \implies x_{n_k}, x_{n_l} \in A_{\min\{k,l\}} \quad (\text{pues } A_j \subseteq A_i \;\text{si}\; j \geq i) \\
& \implies d(x_{n_k}, x_{n_l}) \leq \operatorname{diam}(A_{\min\{k,l\}}) < \frac{1}{2^{\min\{k,l\}}} \leq \frac{1}{2^{k_0}} < \varepsilon
\end{aligned}
$$

$$
\therefore \; (x_{n_k})_{k=1}^{\infty} \text{ es de Cauchy.} \qquad \blacksquare
$$

---

## 8.10 Proposición

$(X, d)\;$ espacio métrico, $A \subseteq X\;$ es totalmente acotado $\iff \; \forall \; (x_n)_{n \in \mathbb{N}} \subset A \; \exists \; (x_{n_k})_{k \in \mathbb{N}} \;$ es de Cauchy.

**Demostración**

**($\Rightarrow$)** Sea $A$ totalmente acotado y $(x_n)_{n=1}^{\infty}$ una sucesión en $A$.

$$
\begin{aligned}
& \{x_n : n \in \mathbb{N}\} \subseteq A \;\text{y}\; A \text{ totalmente acotado} \implies \{x_n : n \in \mathbb{N}\} \text{ totalmente acotado} \\
& \overset{\text{Lema 8.8-2}}{\implies} \; \exists \; (x_{n_k})_{k=1}^{\infty} \;\text{subsucesión de}\; (x_n)_{n=1}^{\infty} \;\text{que es de Cauchy}
\end{aligned}
$$

**($\Leftarrow$)** Por contrapositiva: $A$ no totalmente acotado $\implies$ existe una sucesión en $A$ sin subsucesiones de Cauchy.

$$
A \text{ no totalmente acotado} \implies \exists \; \varepsilon > 0 \;\text{tal que}\; A \not\subseteq \bigcup_{i=1}^{k} B_{\varepsilon}(y_i) \;\; \forall \; k \in \mathbb{N},\; \forall \; y_1, \ldots, y_k \in X
$$

*Construcción de $(x_n)_{n=1}^{\infty}$ en $A$ con $d(x_n, x_m) \geq \varepsilon$ para $n \neq m$:*

$\text{Sea } x_1 \in A$

$$
\begin{aligned}
& A \not\subseteq B_{\varepsilon}(x_1) \implies \exists \; x_2 \in A \;\text{tal que}\; d(x_2, x_1) \geq \varepsilon \\
& A \not\subseteq B_{\varepsilon}(x_1) \cup B_{\varepsilon}(x_2) \implies \exists \; x_3 \in A \;\text{tal que}\; d(x_3, x_1) \geq \varepsilon,\; d(x_3, x_2) \geq \varepsilon
\end{aligned}
$$

*Paso inductivo:*

$\text{Supongamos } x_1, \ldots, x_k \in A \; \text{con}\; d(x_i, x_j) \geq \varepsilon \;\; \forall \; i \neq j,\; 1 \leq i,j \leq k$

$$
\begin{aligned}
& A \not\subseteq \bigcup_{i=1}^{k} B_{\varepsilon}(x_i) \implies \exists \; x_{k+1} \in A \;\text{tal que}\; d(x_{k+1}, x_i) \geq \varepsilon \;\; \forall \; i = 1, \ldots, k
\end{aligned}
$$

*Conclusión:*

$$
\begin{aligned}
& d(x_n, x_m) \geq \varepsilon \;\; \forall\, n \neq m \\
& \implies d(x_{n_k}, x_{n_l}) \geq \varepsilon \;\; \forall\, k \neq l, \;\; \text{para toda subsucesión } (x_{n_k})_{k=1}^{\infty} \\
& \implies \text{ninguna subsucesión de } (x_n)_{n=1}^{\infty} \text{ es de Cauchy} \qquad \blacksquare
\end{aligned}
$$

---

## 8.11 Teorema

Sea $(X,d)$ espacio métrico. Las siguientes condiciones son equivalentes.

1. $(X,d)\;$ es completo.
2. $(X,d)\;$ satisface la propiedad de Bolzano-Weierstrass:

    Todo subconjunto de $X$, infinito y totalmente acotado, tiene un punto de acumulación en $X$.

**Demostración**

$\mathbf{1 \implies 2}$

Sea $A \subseteq X\;$ infinito y totalmente acotado.

p.d. $A$ tiene un punto de acumulación en $X$.

Como $A$ es infinito, existe $\;(a_n)_{n=1}^{\infty} \subseteq A\;$ tal que $n \neq m \; \implies a_n \neq a_m$.

Como $A$ es totalmente acotado y $(a_{n})_{n \in \mathbb{N}} \subseteq A$

$$\overset{\text{Prop. 8.10}}{\Longrightarrow} \; \exists \; (a_{n_k})_{k=1}^{\infty} \; \text{subsucesión de Cauchy}$$

Como $(X,d)\;$ es completo, $\; \exists \; x \in  X \;$ tal que

$$\displaystyle\lim_{k \to \infty}d(a_{n_k},x)=0$$

Como

$$\left(a_{n_k} \neq a_{n_j},\;k \neq j\right) \land \left(\displaystyle\lim_{k \to \infty}d(a_{n_k},x)=0 \right)$$

$$\therefore \; x \; \text{es punto de acumulación de} \; A$$

$\mathbf{2 \implies 1}$

Hipótesis. $(X,d)\;$ cumple la propiedad de Bolzano-Weierstrass.

p.d. $\;(X,d)\;$ es completo.

Sea $(x_{n})_{n=1}^{\infty}$ una sucesión de Cauchy en $X$.

Definimos

$$A:=\{x_n \;:\; n \in \mathbb{N}\} \subseteq X$$

Por la `Proposición 8.10`

$$(x_{n})_{n=1}^{\infty} \; \text{Cauchy} \implies \; A \; \text{es totalmente acotado}$$

**Caso 1**: $A$ finito

$A=\{a_1,\ldots,a_p\}$

$\exists \; (x_{n_k})_{k=1}^{\infty} \; \text{constante}$

$\implies (x_{n_k})_{k=1}^{\infty} \; \text{es convergente}.$

Como $(x_{n})_{n=1}^{\infty}\;$ es Cauchy $\;\land\;\;(x_{n_k})_{k=1}^{\infty}\;$ es convergente

$\implies \; (x_{n})_{n=1}^{\infty}\;$ es convergente.

**Caso 2**: $A$ infinito

Como $A$ es infinito y totalmente acotado, por la propiedad de Bolzano-Weierstrass $A$ tiene un punto de acumulación.

Pero $A=\{x_n \;:\; n \in \mathbb{N}\}$, por lo que

$$
\exists \; (x_{n_k})_{k=1}^{\infty} \; \text{y} \; x \in X \; \text{tal que} \\[0.4em]
\displaystyle\lim_{k \to \infty}d(x_{n_k},x)=0
$$

Por lo que

$$
(x_{n})_{n=1}^{\infty} \; \text{Cauchy} \; \land \; (x_{n_k})_{k=1}^{\infty} \; \text{convergente} \\[0.4em]
\implies \; (x_{n})_{n=1}^{\infty} \; \text{es convergente} \\[0.4em]
\therefore \; (X,d) \; \text{es completo}
$$

---

## 8.12 Nota

Otro aspecto importante de los espacios métricos completos es una caracterización de los subconjuntos compactos similar al `Teorema de Heine-Borel` en $\mathbb{R}^n$. Recordemos que este teorema dice que un subconjunto de $\mathbb{R}^n$ es compacto si y sólo si es cerrado y acotado. Para espacios métricos completos mucho más generales que $\mathbb{R}^n$ se necesita cambiar la hipótesis de acotado por totalmente acotado.

---

## 8.13 Teorema

Sea $\;(X,d)\;$ un espacio métrico completo, $K \subseteq X$.

$K\;$ es compacto $\; \iff \;$ Es cerrado y totalmente acotado.

**Demostración**

$\mathbf{\implies}$

Hipótesis. $K\;$ es compacto.

$\implies K\;$ es cerrado.

p.d. $K\;$ es totalmente acotado.

Sea $\varepsilon > 0\;$ arbitrario. Consideremos la cubierta abierta de $K$:

$$\{B_{\varepsilon}(x) \;:\; x \in K\}$$

Como $K\;$ es compacto, $\; \exists \; x_1,\ldots,x_n \in K \;$ tales que

$$K \subseteq \bigcup_{i=1}^{n} B_{\varepsilon}(x_i)$$

$$\therefore \; K \; \text{es totalmente acotado}$$

$\mathbf{\impliedby}$

Hipótesis. $K\;$ es cerrado y totalmente acotado.

p.d. $K\;$ es compacto.

Usaremos la compacidad por sucesiones.

Sea $(x_{n})_{n=1}^{\infty} \subseteq K\;$ arbitraria.

Como $K\;$ es totalmente acotado, por la `Proposición 8.10`

$$(x_{n})_{n=1}^{\infty} \; \text{admite una subsucesión de Cauchy} \; (x_{n_k})_{k=1}^{\infty}$$

Como $(X,d)\;$ es completo, $\; \exists \; x \in X \;$ tal que

$$\displaystyle\lim_{k \to \infty}d(x_{n_k},x)=0$$

Como $K\;$ es cerrado, $\; x \in K$.

$$\therefore \; K \; \text{es compacto por sucesiones}$$

$$\therefore \; K \; \text{es compacto}$$

---

## 8.14 Nota

**Espacios métricos completos** son importantes pues garatizan la existencia de solciones a muchos tipos de ecuaciones.

**Ejemplo**.- $\mathbb{R}\;$ es completo

La ecuación $\;x^2=2\;$ tiene solución:

$$\sqrt{2}:=\{x \geq 0 \;:\; x^2 \leq 2\}$$

**Ejemplo**.- Para ciertos espacios métricos, ser completo asegura la existencia de soluciones a ecuaciones diferenciales.

Uno de los teoremas más importantes en espacios métricos completos y que asegura la existencia de soluciones a ecuaciones muy generales es el Teorema del punto fijo de Banach.

Una objección que se podría hacer es que no todo espacio métrico es completo. A pesar de que ésto es cierto la buena noticia es que todo espacio métrico puede verse como un subconjunto denso de un espacio métrico completo. A este proceso se le llama completación de un espacio métrico.

---

## 8.15 Definición

Sea $(X,d)$ espacio métrico.

Una **completación** de $(X,d)$ es un espacio métrico $(\tilde{X},\tilde{d})$ que satisface

1. $(\tilde{X},\tilde{d})\;$ es un espacio métrico completo.
2. $(X,d)\;$ es isométrico a un subespacio de $(\tilde{X},\tilde{d})$.

    Es decir, $\;\Phi : X \longrightarrow \tilde{X}\;$ satisface

    $$d_X(x,y)=d_{\tilde{X}}\left(\Phi(x),\Phi(y)\right) \qquad \forall \; x,y \in X$$

La completación de $(X,d)$ es

$$\overline{\Phi(X)}^{\,\tilde{d}} \subseteq \tilde{X}$$

**Observación:** $\;\overline{\Phi(X)}^{\,\tilde{d}}\;$ es completo.

**Definición equivalente:** Una completación de $(X,d)$ es un espacio métrico $(Y,d_Y)$ tal que $X \subseteq Y\;$ y $\;(Y,d_Y)\;$ es completo

y $X\;$ es denso en $Y$.

Es decir, $\;\overline{X}=Y$.

**Intuitivamente:** La completación es el espacio métrico completo "más chico" que contiene a $X$.

---

## 8.16 Lema

Sea $(X,d)$ un espacio métrico.

Entonces $(X,d)$ es isométrico a un subconjunto de $(\ell_{\infty}(X),\|\cdot\|_{\infty})$.

**Demostración**

Fijamos un $a \in X\;$ y para $x \in X\;$ arbitrario definimos la función $f_x : X \to \mathbb{R}\;$ por

$$f_x(y)=d(x,y)-d(y,a)$$

Por la otra desigualdad del triángulo, $\;|d(x,y)-d(y,a)| \leq d(x,a)\;$ para todo $y \in X$, por lo que $f_x \in \ell_{\infty}(X)\;$ y $\;\|f_x\|_{\infty} \leq d(x,a)$.

Resta probar que la función $x \mapsto f_x\;$ es una isometría, es decir, $\;d(x_1,x_2)=\|f_{x_1}-f_{x_2}\|_{\infty}$. Pero

$$
\begin{aligned}
\|f_{x_1}-f_{x_2}\|_{\infty} &= \sup_{y \in X}\{|f_{x_1}(y)-f_{x_2}(y)|\} \\[0.4em]
&= \sup_{y \in X}\{|d(x_1,y)-d(y,a)-(d(x_2,y)-d(y,a))|\} \\[0.4em]
&= \sup_{y \in X}\{|d(x_1,y)-d(x_2,y)|\}
\end{aligned}
$$

y por la otra desigualdad del triángulo, $\;|d(x_1,y)-d(x_2,y)| \leq d(x_1,x_2)\;$ para toda $y$. Por lo tanto $\;\|f_{x_1}-f_{x_2}\|_{\infty} \leq d(x_1,x_2)$. Finalmente, la igualdad en la desigualdad anterior se da cuando $y=x_2$.

---

## 8.17 Corolario

Todo espacio métrico admite una completación.

**Demostración**

Sea $(X,d)$ un espacio métrico.

Por el `Lema 8.16`, existe una isometría

$$\Phi : X \longrightarrow \ell_{\infty}(X)$$

Una completación de $(X,d)$ es $(Y,d_Y)$, donde

$$Y := \overline{\Phi(X)}^{\,\|\cdot\|_{\infty}} \subseteq \ell_{\infty}(X)$$

y $d_Y\;$ es la métrica inducida por $\|\cdot\|_{\infty}$.

$(Y,d_Y)\;$ es completo, pues es un cerrado en $\ell_{\infty}(X)\;$ y $\;\ell_{\infty}(X)\;$ es completo.

Además, $\Phi(X) \subseteq Y\;$ es denso en $Y$ y $(X,d)\;$ es isométrico a $\Phi(X)$.

$$\therefore \; (Y,d_Y) \; \text{es una completación de} \; (X,d)$$
