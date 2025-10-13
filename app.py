# app.py
"""
Protein Analyzer API (no FASTA)
- Flask API that uses Biopython for protein property calculations
- Predicts secondary structure (simplified Chou-Fasman)
- Simulates single-residue mutations
- Produces matplotlib plots and returns them as base64 PNGs for web display
"""

# Requirements (put these lines in requirements.txt):
# flask
# flask-cors
# biopython
# matplotlib
# numpy

from flask import Flask, request, jsonify
from flask_cors import CORS
from Bio.SeqUtils import molecular_weight
from Bio.SeqUtils.ProtParam import ProteinAnalysis
from Bio.Seq import Seq
import matplotlib
matplotlib.use('Agg')  # use non-interactive backend for server
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import numpy as np
import io
import base64
import traceback

app = Flask(__name__)
CORS(app)

# -----------------------------
# Chou-Fasman propensity tables
# -----------------------------
HELIX_PROPENSITY = {
    'A': 1.42, 'C': 0.70, 'D': 1.01, 'E': 1.51, 'F': 1.13,
    'G': 0.57, 'H': 1.00, 'I': 1.08, 'K': 1.16, 'L': 1.21,
    'M': 1.45, 'N': 0.67, 'P': 0.57, 'Q': 1.11, 'R': 0.98,
    'S': 0.77, 'T': 0.83, 'V': 1.06, 'W': 1.08, 'Y': 0.69
}
SHEET_PROPENSITY = {
    'A': 0.83, 'C': 1.19, 'D': 0.54, 'E': 0.37, 'F': 1.38,
    'G': 0.75, 'H': 0.87, 'I': 1.60, 'K': 0.74, 'L': 1.30,
    'M': 1.05, 'N': 0.89, 'P': 0.55, 'Q': 1.10, 'R': 0.93,
    'S': 0.75, 'T': 1.19, 'V': 1.70, 'W': 1.37, 'Y': 1.47
}

VALID_AA = set('ACDEFGHIKLMNPQRSTVWY')

# -----------------------------
# Utility / Analysis functions
# -----------------------------
def clean_sequence(seq: str) -> str:
    """Uppercase and remove whitespace/newlines."""
    return seq.upper().replace(' ', '').replace('\n', '')

def validate_protein_sequence(seq: str):
    """Return dict {'valid': bool, 'sequence': cleaned or '', 'error': optional}"""
    cleaned = clean_sequence(seq)
    if len(cleaned) == 0:
        return {'valid': False, 'sequence': '', 'error': 'Sequence is empty'}
    for aa in cleaned:
        if aa not in VALID_AA:
            return {'valid': False, 'sequence': cleaned, 'error': f'Invalid amino acid: {aa}'}
    return {'valid': True, 'sequence': cleaned}

def get_molecular_weight(seq: str) -> float:
    """Return molecular weight (Daltons) rounded to 2 decimals."""
    try:
        s = Seq(seq)
        return round(molecular_weight(s, seq_type='protein'), 2)
    except Exception:
        return 0.0

def get_amino_acid_composition(seq: str) -> dict:
    """Return counts of each amino acid."""
    comp = {}
    for aa in seq:
        comp[aa] = comp.get(aa, 0) + 1
    return comp

def analyze_protein(seq: str) -> dict:
    """Return a dictionary with protein properties using Biopython's ProteinAnalysis."""
    cleaned = clean_sequence(seq)
    try:
        pa = ProteinAnalysis(cleaned)
        props = {
            'sequence': cleaned,
            'length': len(cleaned),
            'molecular_weight': get_molecular_weight(cleaned),
            'composition': get_amino_acid_composition(cleaned),
            'hydrophobicity': round(pa.gravy(), 3),
            'isoelectric_point': round(pa.isoelectric_point(), 3),
            'charge': round(pa.charge_at_pH(7.0), 3),
            'aromaticity_percent': round(pa.aromaticity() * 100, 3)
        }
        return props
    except Exception as e:
        # Return None on failure
        print("analyze_protein error:", e)
        traceback.print_exc()
        return None

def predict_secondary_structure(seq: str) -> dict:
    """Simplified Chou-Fasman sliding-window secondary structure prediction."""
    cleaned = clean_sequence(seq)
    n = len(cleaned)
    if n == 0:
        return None
    window = 6
    structure = []
    for i in range(n):
        helix_score = 0.0
        sheet_score = 0.0
        count = 0
        start = max(0, i - window//2)
        end = min(n, i + (window+1)//2)
        for j in range(start, end):
            aa = cleaned[j]
            helix_score += HELIX_PROPENSITY.get(aa, 1.0)
            sheet_score += SHEET_PROPENSITY.get(aa, 1.0)
            count += 1
        if count == 0:
            structure.append('C')
            continue
        helix_avg = helix_score / count
        sheet_avg = sheet_score / count
        if helix_avg > 1.03 and helix_avg > sheet_avg:
            structure.append('H')
        elif sheet_avg > 1.05 and sheet_avg > helix_avg:
            structure.append('E')
        else:
            structure.append('C')
    sstr = ''.join(structure)
    total = max(1, n)
    return {
        'sequence': cleaned,
        'structure': sstr,
        'helix_count': sstr.count('H'),
        'sheet_count': sstr.count('E'),
        'coil_count': sstr.count('C'),
        'helix_percent': round(sstr.count('H')/total * 100, 2),
        'sheet_percent': round(sstr.count('E')/total * 100, 2),
        'coil_percent': round(sstr.count('C')/total * 100, 2)
    }

def simulate_mutation(seq: str, position: int, new_aa: str) -> dict:
    """
    Simulate a point mutation.
    Position is 1-indexed.
    Returns dict {original, mutated, success, error?}
    """
    cleaned = clean_sequence(seq)
    new_aa_u = new_aa.upper()
    if position < 1 or position > len(cleaned):
        return {'original': cleaned, 'mutated': cleaned, 'success': False, 'error': 'Position out of range'}
    if new_aa_u not in VALID_AA:
        return {'original': cleaned, 'mutated': cleaned, 'success': False, 'error': 'Invalid amino acid'}
    mutated = cleaned[:position-1] + new_aa_u + cleaned[position:]
    return {'original': cleaned, 'mutated': mutated, 'success': True}

def compare_proteins(original_seq: str, mutated_seq: str) -> dict:
    """Return original & mutated properties and differences."""
    orig = analyze_protein(original_seq)
    mut = analyze_protein(mutated_seq)
    if not orig or not mut:
        return None
    diffs = {
        'molecular_weight_change': round(mut['molecular_weight'] - orig['molecular_weight'], 3),
        'hydrophobicity_change': round(mut['hydrophobicity'] - orig['hydrophobicity'], 6),
        'isoelectric_point_change': round(mut['isoelectric_point'] - orig['isoelectric_point'], 6),
        'charge_change': round(mut['charge'] - orig['charge'], 6),
        'aromaticity_percent_change': round(mut['aromaticity_percent'] - orig['aromaticity_percent'], 6)
    }
    return {'original': orig, 'mutated': mut, 'differences': diffs}

# -----------------------------
# Visualization functions (return base64 PNG)
# -----------------------------
def fig_to_base64(fig) -> str:
    """Convert Matplotlib figure to data URL base64 PNG."""
    buf = io.BytesIO()
    fig.savefig(buf, format='png', dpi=150, bbox_inches='tight')
    buf.seek(0)
    img_b64 = base64.b64encode(buf.read()).decode('ascii')
    plt.close(fig)
    return f"data:image/png;base64,{img_b64}"

def plot_amino_acid_composition(composition: dict, title="Amino Acid Composition"):
    """Bar chart of counts. Return base64 PNG data URL string."""
    fig, ax = plt.subplots(figsize=(10,4))
    aas = sorted(composition.keys())
    counts = [composition[a] for a in aas]
    colors = plt.cm.viridis(np.linspace(0,1,len(aas)))
    ax.bar(aas, counts, color=colors, edgecolor='black', linewidth=0.4)
    ax.set_xlabel("Amino Acid")
    ax.set_ylabel("Count")
    ax.set_title(title)
    ax.grid(axis='y', alpha=0.25)
    plt.tight_layout()
    return fig_to_base64(fig)

def plot_secondary_structure_bar(structure_data: dict, mutation_position: int = None, title="Secondary Structure"):
    """Colored bar plot per residue (H/E/C). Return base64 PNG."""
    seq = structure_data['sequence']
    s = structure_data['structure']
    color_map = {'H': '#ef4444', 'E': '#eab308', 'C': '#22c55e'}
    colors = [color_map.get(ch, '#9ca3af') for ch in s]
    if mutation_position is not None and 0 <= mutation_position < len(colors):
        colors[mutation_position] = '#000000'  # black highlight
    fig, ax = plt.subplots(figsize=(12,2.5))
    ax.bar(range(len(seq)), [1]*len(seq), color=colors, width=1.0, edgecolor='none')
    ax.set_yticks([])
    ax.set_xlabel("Position")
    ax.set_title(title)
    # tick spacing
    n = len(seq)
    tick_positions = list(range(0, n, max(1, n//20)))
    ax.set_xticks(tick_positions)
    ax.set_xticklabels([str(i+1) for i in tick_positions])
    # legend
    patches = [mpatches.Patch(color=color_map['H'], label='Helix (H)'),
               mpatches.Patch(color=color_map['E'], label='Sheet (E)'),
               mpatches.Patch(color=color_map['C'], label='Coil (C)')]
    if mutation_position is not None:
        patches.append(mpatches.Patch(color='#000000', label='Mutation'))
    ax.legend(handles=patches, loc='upper right', bbox_to_anchor=(1,1))
    plt.tight_layout()
    return fig_to_base64(fig)

def plot_secondary_structure_pie(structure_data: dict, title="Secondary Structure Distribution"):
    """Pie chart of helix/sheet/coil percentages. Return base64 PNG."""
    sizes = [structure_data['helix_percent'], structure_data['sheet_percent'], structure_data['coil_percent']]
    labels = ['Helix', 'Sheet', 'Coil']
    colors = ['#ef4444', '#eab308', '#22c55e']
    fig, ax = plt.subplots(figsize=(5,5))
    wedges, texts, autotexts = ax.pie(sizes, labels=labels, colors=colors, autopct='%1.1f%%', startangle=90, pctdistance=0.8)
    for at in autotexts:
        at.set_color('white')
        at.set_fontweight('bold')
    ax.set_title(title)
    plt.tight_layout()
    return fig_to_base64(fig)

# -----------------------------
# Flask API endpoints
# -----------------------------
@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'message': 'Protein Analyzer running'})

@app.route('/api/validate', methods=['POST'])
def api_validate():
    data = request.get_json() or {}
    seq = data.get('sequence', '')
    return jsonify(validate_protein_sequence(seq))

@app.route('/api/analyze', methods=['POST'])
def api_analyze():
    data = request.get_json() or {}
    seq = data.get('sequence', '')
    v = validate_protein_sequence(seq)
    if not v['valid']:
        return jsonify(v), 400
    props = analyze_protein(v['sequence'])
    if not props:
        return jsonify({'error': 'Analysis failed'}), 500
    return jsonify(props)

@app.route('/api/secondary', methods=['POST'])
def api_secondary():
    data = request.get_json() or {}
    seq = data.get('sequence', '')
    v = validate_protein_sequence(seq)
    if not v['valid']:
        return jsonify(v), 400
    s = predict_secondary_structure(v['sequence'])
    return jsonify(s)

@app.route('/api/mutate', methods=['POST'])
def api_mutate():
    data = request.get_json() or {}
    seq = data.get('sequence', '')
    position = int(data.get('position', 0))
    newaa = data.get('newAminoAcid', '')
    v = validate_protein_sequence(seq)
    if not v['valid']:
        return jsonify(v), 400
    res = simulate_mutation(v['sequence'], position, newaa)
    if not res['success']:
        return jsonify(res), 400
    return jsonify(res)

@app.route('/api/compare', methods=['POST'])
def api_compare():
    data = request.get_json() or {}
    original = data.get('original', '')
    mutated = data.get('mutated', '')
    vo = validate_protein_sequence(original)
    vm = validate_protein_sequence(mutated)
    if not vo['valid']:
        return jsonify(vo), 400
    if not vm['valid']:
        return jsonify(vm), 400
    comp = compare_proteins(vo['sequence'], vm['sequence'])
    if not comp:
        return jsonify({'error': 'Comparison failed'}), 500
    return jsonify(comp)

# Plot endpoints: return base64 data URLs
@app.route('/api/plot/composition', methods=['POST'])
def api_plot_composition():
    data = request.get_json() or {}
    seq = data.get('sequence', '')
    v = validate_protein_sequence(seq)
    if not v['valid']:
        return jsonify(v), 400
    props = analyze_protein(v['sequence'])
    img = plot_amino_acid_composition(props['composition'])
    return jsonify({'image': img})

@app.route('/api/plot/structure_bar', methods=['POST'])
def api_plot_structure_bar():
    data = request.get_json() or {}
    seq = data.get('sequence', '')
    mutation_pos = data.get('mutation_position', None)
    v = validate_protein_sequence(seq)
    if not v['valid']:
        return jsonify(v), 400
    s = predict_secondary_structure(v['sequence'])
    if mutation_pos is not None:
        try:
            mutation_pos = int(mutation_pos) - 1  # convert 1-indexed to 0-indexed if caller uses 1-index
        except Exception:
            mutation_pos = None
    img = plot_secondary_structure_bar(s, mutation_position=mutation_pos)
    return jsonify({'image': img})

@app.route('/api/plot/structure_pie', methods=['POST'])
def api_plot_structure_pie():
    data = request.get_json() or {}
    seq = data.get('sequence', '')
    v = validate_protein_sequence(seq)
    if not v['valid']:
        return jsonify(v), 400
    s = predict_secondary_structure(v['sequence'])
    img = plot_secondary_structure_pie(s)
    return jsonify({'image': img})

# -----------------------------
# Run server (development)
# -----------------------------
if __name__ == '__main__':
    print("Starting Protein Analyzer API on http://127.0.0.1:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)
