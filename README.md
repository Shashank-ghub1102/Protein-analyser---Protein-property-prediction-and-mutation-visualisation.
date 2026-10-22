# Protein Analyzer — Protein Property Prediction and Mutation Visualization

A web-based educational tool for exploring protein sequences, calculating basic physicochemical properties, and visualising the effect of sequence mutations.

**Live frontend:** https://protein-analyzer-tool.vercel.app/

## Project overview

The repository contains a browser interface (HTML, CSS, and JavaScript) and a Python Flask API. The backend uses Biopython for sequence/property calculations and Matplotlib to generate plots for display in the frontend.

## Features represented in the source

- Protein sequence input and validation for the 20 standard amino acids
- Physicochemical property calculations, including molecular weight and other protein descriptors
- Single-residue mutation simulation
- Simplified secondary-structure propensity analysis based on Chou–Fasman tables
- Plot generation returned to the browser as base64-encoded PNG data
- Example sequences and educational amino-acid reference information in the frontend

Secondary-structure output is a simplified prediction/illustration, not a substitute for experimentally determined structure or a validated modern prediction model.

## Technology

- Frontend: HTML, CSS, JavaScript, Chart.js
- Backend: Python, Flask, Flask-CORS, Biopython, NumPy, Matplotlib

## Run the backend locally

Use Python 3.10 or newer if available. From the repository directory:

```bash
python -m venv .venv
```

Activate the environment, then install the backend dependencies:

```bash
python -m pip install flask flask-cors biopython matplotlib numpy
python app.py
```

The API's configured host and port are defined in `app.py`. Check that file for the exact local endpoint before connecting the frontend.

## Run the frontend

Open `index.html` in a browser or serve the frontend through a local static web server. Ensure the JavaScript API endpoint matches the backend URL you are running. Browser cross-origin settings may also need to match your local setup.

## Repository files

- `index.html` — frontend page and layout
- `style.css` — interface styling
- `app.js` — frontend interactions, example sequences, and visualisations
- `app.py` — Flask API for sequence analysis and plot generation

## Limitations

This is an educational bioinformatics project. Validate outputs independently before using them for scientific conclusions. Do not submit sensitive or proprietary sequences to a public deployment unless you understand how the service handles them.

## Author

Shashank — [GitHub](https://github.com/Shashank-ghub1102) · [LinkedIn](https://www.linkedin.com/in/shashank-r-b856b0336/)
