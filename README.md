Repo for my website: https://ricardocajo.github.io/

- `index.html`, `css/`, `js/`: the site (plain HTML/CSS/JS, served by GitHub Pages).
- `cv/main.tex`: LaTeX source of the CV. Build it with pdfLaTeX (run twice) and copy the PDF to `Ricardo_Cordeiro_CV.pdf`:

```sh
cd cv && pdflatex main.tex && pdflatex main.tex && cp main.pdf ../Ricardo_Cordeiro_CV.pdf
```
