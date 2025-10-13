// Example sequences data
const EXAMPLE_SEQUENCES = {
    insulin: "MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCGERGFFYTPKTRREAEDLQVGQVELGGGPGAGSLQPLALEGSLQKRGIVEQCCTSICSLYQLENYCN",
    lysozyme: "MKALIVLGLVLLSVTVQGKVFERCELARTLKRLGMDGYRGISLANWMCLAKWESGYNTRATNYNAGDRSTDYGIFQINSRYWCNDGKTPGAVNACHLSCSALLQDNIADAVACAKRVVRDPQGIRAWVAWRNRCQNRDVRQYVQGCGV",
    hemoglobin: "MVLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDLSHGSAQVKGHGKKVADALTNAVAHVDDMPNALSALSDLHAHKLRVDPVNFKLLSHCLLVTLAAHLPAEFTPAVHASLDKFLASVSTVLTSKYR",
    cytochrome: "MGDVEKGKKIFIMKCSQCHTVEKGGKHKTGPNLHGLFGRKTGQAPGYSYTAANKNKGIIWGEDTLMEYLENPKKYIPGTKMIFVGIKKKEERADLIAYLKKATNE"
};

// Comprehensive amino acid data for educational guide
const AMINO_ACIDS_DATA = {
    'A': { code: 'A', name: 'Alanine', polarity: 'nonpolar', charge: 'neutral', color: '#D4A574', hydrophobic: true, mw: 71.08, pka: null, description: 'Small, nonpolar amino acid that provides flexibility to protein structures. Common in alpha helices.' },
    'R': { code: 'R', name: 'Arginine', polarity: 'polar', charge: 'positive', color: '#BFA085', hydrophobic: false, mw: 156.19, pka: 12.5, description: 'Positively charged amino acid involved in protein-protein interactions and DNA binding.' },
    'N': { code: 'N', name: 'Asparagine', polarity: 'polar', charge: 'neutral', color: '#9D8471', hydrophobic: false, mw: 114.11, pka: null, description: 'Polar amino acid often found on protein surfaces. Can form hydrogen bonds.' },
    'D': { code: 'D', name: 'Aspartic acid', polarity: 'polar', charge: 'negative', color: '#8B6F47', hydrophobic: false, mw: 115.09, pka: 3.9, description: 'Negatively charged amino acid important for enzyme active sites and protein stability.' },
    'C': { code: 'C', name: 'Cysteine', polarity: 'polar', charge: 'neutral', color: '#C17B5A', hydrophobic: false, mw: 103.14, pka: 8.3, description: 'Contains sulfur and can form disulfide bonds that stabilize protein structure.' },
    'Q': { code: 'Q', name: 'Glutamine', polarity: 'polar', charge: 'neutral', color: '#AB8F73', hydrophobic: false, mw: 128.13, pka: null, description: 'Polar amino acid similar to asparagine but with a longer side chain.' },
    'E': { code: 'E', name: 'Glutamic acid', polarity: 'polar', charge: 'negative', color: '#A67C52', hydrophobic: false, mw: 129.12, pka: 4.3, description: 'Negatively charged amino acid crucial for enzyme catalysis and protein folding.' },
    'G': { code: 'G', name: 'Glycine', polarity: 'nonpolar', charge: 'neutral', color: '#8B8680', hydrophobic: false, mw: 57.05, pka: null, description: 'Smallest amino acid providing maximum flexibility. Often found in tight turns.' },
    'H': { code: 'H', name: 'Histidine', polarity: 'polar', charge: 'positive', color: '#9A8B7A', hydrophobic: false, mw: 137.14, pka: 6.0, description: 'Can be protonated at physiological pH. Important for enzyme active sites.' },
    'I': { code: 'I', name: 'Isoleucine', polarity: 'nonpolar', charge: 'neutral', color: '#C4A484', hydrophobic: true, mw: 113.16, pka: null, description: 'Branched hydrophobic amino acid that favors beta-sheet structures.' },
    'L': { code: 'L', name: 'Leucine', polarity: 'nonpolar', charge: 'neutral', color: '#A0886C', hydrophobic: true, mw: 113.16, pka: null, description: 'Hydrophobic amino acid common in protein cores and alpha helices.' },
    'K': { code: 'K', name: 'Lysine', polarity: 'polar', charge: 'positive', color: '#B08968', hydrophobic: false, mw: 128.17, pka: 10.5, description: 'Positively charged amino acid often found on protein surfaces. Important for DNA binding.' },
    'M': { code: 'M', name: 'Methionine', polarity: 'nonpolar', charge: 'neutral', color: '#D1B794', hydrophobic: true, mw: 131.20, pka: null, description: 'Hydrophobic amino acid containing sulfur. Often the start codon in protein synthesis.' },
    'F': { code: 'F', name: 'Phenylalanine', polarity: 'nonpolar', charge: 'neutral', color: '#B5796C', hydrophobic: true, mw: 147.18, pka: null, description: 'Aromatic amino acid important for protein-protein interactions and UV absorption.' },
    'P': { code: 'P', name: 'Proline', polarity: 'nonpolar', charge: 'neutral', color: '#C8A882', hydrophobic: false, mw: 97.12, pka: null, description: 'Unique cyclic structure that introduces kinks in protein chains. Helix breaker.' },
    'S': { code: 'S', name: 'Serine', polarity: 'polar', charge: 'neutral', color: '#958069', hydrophobic: false, mw: 87.08, pka: null, description: 'Polar amino acid that can be phosphorylated. Important for protein regulation.' },
    'T': { code: 'T', name: 'Threonine', polarity: 'polar', charge: 'neutral', color: '#C2A07A', hydrophobic: false, mw: 101.11, pka: null, description: 'Polar amino acid similar to serine but with a methyl group. Can be phosphorylated.' },
    'W': { code: 'W', name: 'Tryptophan', polarity: 'nonpolar', charge: 'neutral', color: '#D0B088', hydrophobic: true, mw: 186.21, pka: null, description: 'Largest amino acid with aromatic rings. Important for protein folding and fluorescence.' },
    'Y': { code: 'Y', name: 'Tyrosine', polarity: 'polar', charge: 'neutral', color: '#B3977B', hydrophobic: false, mw: 163.18, pka: 10.1, description: 'Aromatic amino acid that can be phosphorylated. Important for signal transduction.' },
    'V': { code: 'V', name: 'Valine', polarity: 'nonpolar', charge: 'neutral', color: '#A8926E', hydrophobic: true, mw: 99.13, pka: null, description: 'Branched hydrophobic amino acid that prefers beta-sheet structures.' }
};

// Warm matte amino acid colors for visualization
const AMINO_ACID_COLORS = {
    'A': '#D4A574', 'C': '#C17B5A', 'D': '#8B6F47', 'E': '#A67C52', 'F': '#B5796C',
    'G': '#8B8680', 'H': '#9A8B7A', 'I': '#C4A484', 'K': '#B08968', 'L': '#A0886C',
    'M': '#D1B794', 'N': '#9D8471', 'P': '#C8A882', 'Q': '#AB8F73', 'R': '#BFA085',
    'S': '#958069', 'T': '#C2A07A', 'V': '#A8926E', 'W': '#D0B088', 'Y': '#B3977B'
};

// Amino acid properties
const AMINO_ACID_PROPS = {
    'A': { name: 'Alanine', mw: 89.09, hydrophobic: true },
    'C': { name: 'Cysteine', mw: 121.15, hydrophobic: false },
    'D': { name: 'Aspartic acid', mw: 133.10, hydrophobic: false },
    'E': { name: 'Glutamic acid', mw: 147.13, hydrophobic: false },
    'F': { name: 'Phenylalanine', mw: 165.19, hydrophobic: true },
    'G': { name: 'Glycine', mw: 75.07, hydrophobic: false },
    'H': { name: 'Histidine', mw: 155.16, hydrophobic: false },
    'I': { name: 'Isoleucine', mw: 131.17, hydrophobic: true },
    'K': { name: 'Lysine', mw: 146.19, hydrophobic: false },
    'L': { name: 'Leucine', mw: 131.17, hydrophobic: true },
    'M': { name: 'Methionine', mw: 149.21, hydrophobic: true },
    'N': { name: 'Asparagine', mw: 132.12, hydrophobic: false },
    'P': { name: 'Proline', mw: 115.13, hydrophobic: false },
    'Q': { name: 'Glutamine', mw: 146.15, hydrophobic: false },
    'R': { name: 'Arginine', mw: 174.20, hydrophobic: false },
    'S': { name: 'Serine', mw: 105.09, hydrophobic: false },
    'T': { name: 'Threonine', mw: 119.12, hydrophobic: false },
    'V': { name: 'Valine', mw: 117.15, hydrophobic: true },
    'W': { name: 'Tryptophan', mw: 204.23, hydrophobic: true },
    'Y': { name: 'Tyrosine', mw: 181.19, hydrophobic: false }
};

// Chou-Fasman propensity values
const HELIX_PROPENSITY = {
    'A': 1.42, 'C': 0.70, 'D': 1.01, 'E': 1.51, 'F': 1.13,
    'G': 0.57, 'H': 1.00, 'I': 1.08, 'K': 1.16, 'L': 1.21,
    'M': 1.45, 'N': 0.67, 'P': 0.57, 'Q': 1.11, 'R': 0.98,
    'S': 0.77, 'T': 0.83, 'V': 1.06, 'W': 1.08, 'Y': 0.69
};

const SHEET_PROPENSITY = {
    'A': 0.83, 'C': 1.19, 'D': 0.54, 'E': 0.37, 'F': 1.38,
    'G': 0.75, 'H': 0.87, 'I': 1.60, 'K': 0.74, 'L': 1.30,
    'M': 1.05, 'N': 0.89, 'P': 0.55, 'Q': 1.10, 'R': 0.93,
    'S': 0.75, 'T': 1.19, 'V': 1.70, 'W': 1.37, 'Y': 1.47
};

// Global variables for storing analysis results
let currentSequence = '';
let currentAnalysis = null;
let compositionChart = null;
let structurePieChart = null;
let currentPage = 'home';
let aminoAcidFilter = 'all';
let aminoAcidSearchTerm = '';

// Enhanced page management with educational features
function showPage(pageId) {
    // Hide all pages
    const pages = ['home', 'mutation', 'aminoGuide', 'methodology', 'about'];
    pages.forEach(page => {
        const element = document.getElementById(page + 'Page');
        if (element) {
            element.classList.add('hidden');
        }
        
        // Update tab states
        const tab = document.getElementById(page + 'Tab');
        if (tab) {
            tab.className = 'btn btn--outline';
        }
    });

    // Show selected page
    const targetPage = document.getElementById(pageId + 'Page');
    if (targetPage) {
        targetPage.classList.remove('hidden');
        
        // Add page transition animation
        targetPage.style.opacity = '0';
        targetPage.style.transform = 'translateX(20px)';
        
        setTimeout(() => {
            targetPage.style.transition = 'all 0.4s ease';
            targetPage.style.opacity = '1';
            targetPage.style.transform = 'translateX(0)';
        }, 50);
    }
    
    // Update active tab
    const activeTab = document.getElementById(pageId + 'Tab');
    if (activeTab) {
        activeTab.className = 'btn btn--secondary active';
    }

    
    // Initialize page-specific content
    if (pageId === 'aminoGuide') {
        initializeAminoAcidGuide();
    } else if (pageId === 'methodology') {
        initializeMethodologyPage();
    } else if (pageId === 'about') {
        initializeAboutPage();
    }
    
    currentPage = pageId;
}

// Educational tooltip system
function addEducationalTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.classList.add('educational-tooltip');
    });
}

// Enhanced search functionality for the entire application
function setupGlobalSearch() {
    // This could be expanded to search across all pages
    const searchInputs = document.querySelectorAll('.search-input');
    searchInputs.forEach(input => {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                // Perform search action
            }
        });
    });
}

// Educational content helpers
function getAminoAcidEducationalInfo(code) {
    const aa = AMINO_ACIDS_DATA[code];
    if (!aa) return null;
    
    return {
        basicInfo: `${aa.name} (${aa.code}) is a ${aa.polarity} amino acid with ${aa.charge} charge.`,
        properties: `Molecular weight: ${aa.mw} Da. ${aa.hydrophobic ? 'Hydrophobic' : 'Hydrophilic'} nature.`,
        description: aa.description,
        structuralRole: getStructuralRole(code),
        functionalRole: getFunctionalRole(code)
    };
}

function getStructuralRole(code) {
    const helixFormers = ['A', 'E', 'L', 'M'];
    const sheetFormers = ['V', 'I', 'Y', 'F'];
    const turnFormers = ['G', 'P', 'S', 'D'];
    
    if (helixFormers.includes(code)) {
        return 'Tends to favor alpha-helix formation';
    } else if (sheetFormers.includes(code)) {
        return 'Tends to favor beta-sheet formation';
    } else if (turnFormers.includes(code)) {
        return 'Often found in turns and loops';
    } else {
        return 'Intermediate structural preferences';
    }
}

function getFunctionalRole(code) {
    const functionalRoles = {
        'H': 'Often found in enzyme active sites due to its ability to donate/accept protons',
        'C': 'Can form disulfide bonds crucial for protein stability',
        'S': 'Common phosphorylation site for protein regulation',
        'T': 'Common phosphorylation site for protein regulation',
        'Y': 'Can be phosphorylated; important in signal transduction',
        'R': 'Important for DNA/RNA binding due to positive charge',
        'K': 'Important for DNA/RNA binding due to positive charge',
        'D': 'Often involved in metal binding and enzyme catalysis',
        'E': 'Often involved in metal binding and enzyme catalysis',
        'W': 'Important for protein-protein interactions; fluorescent marker',
        'F': 'Important for protein-protein interactions and membrane insertion'
    };
    
    return functionalRoles[code] || 'General structural role in protein architecture';
}

// Enhanced mutation analysis with educational context
function getEducationalMutationAnalysis(original, mutated, position) {
    const originalAA = AMINO_ACIDS_DATA[original];
    const mutatedAA = AMINO_ACIDS_DATA[mutated];
    
    if (!originalAA || !mutatedAA) return null;
    
    const analysis = {
        severity: 'unknown',
        explanation: '',
        structuralImpact: '',
        functionalImpact: '',
        examples: ''
    };
    
    // Assess severity based on property changes
    const chargeChange = originalAA.charge !== mutatedAA.charge;
    const polarityChange = originalAA.polarity !== mutatedAA.polarity;
    const sizeChange = Math.abs(originalAA.mw - mutatedAA.mw) > 50;
    
    if (chargeChange) {
        analysis.severity = 'high';
        analysis.explanation = 'Charge change can significantly alter protein electrostatics and interactions.';
    } else if (polarityChange) {
        analysis.severity = 'moderate';
        analysis.explanation = 'Polarity change may affect protein folding and surface interactions.';
    } else if (sizeChange) {
        analysis.severity = 'moderate';
        analysis.explanation = 'Significant size change may disrupt local protein structure.';
    } else {
        analysis.severity = 'low';
        analysis.explanation = 'Conservative substitution with similar physicochemical properties.';
    }
    
    // Add structural and functional impact assessments
    analysis.structuralImpact = getStructuralImpactAssessment(originalAA, mutatedAA);
    analysis.functionalImpact = getFunctionalImpactAssessment(originalAA, mutatedAA);
    
    return analysis;
}

function getStructuralImpactAssessment(originalAA, mutatedAA) {
    if (originalAA.code === 'P' || mutatedAA.code === 'P') {
        return 'Proline mutations can dramatically alter backbone flexibility and secondary structure.';
    } else if (originalAA.code === 'G' || mutatedAA.code === 'G') {
        return 'Glycine mutations affect backbone flexibility due to its unique small size.';
    } else if (originalAA.code === 'C' || mutatedAA.code === 'C') {
        return 'Cysteine mutations may disrupt disulfide bond formation and protein stability.';
    } else {
        return 'May cause local conformational changes depending on protein context.';
    }
}

function getFunctionalImpactAssessment(originalAA, mutatedAA) {
    const catalyticResidues = ['H', 'D', 'E', 'S', 'C'];
    const bindingResidues = ['R', 'K', 'D', 'E', 'H'];
    
    if (catalyticResidues.includes(originalAA.code) || catalyticResidues.includes(mutatedAA.code)) {
        return 'May affect enzymatic activity if located in or near the active site.';
    } else if (bindingResidues.includes(originalAA.code) || bindingResidues.includes(mutatedAA.code)) {
        return 'May affect protein-protein or protein-nucleic acid interactions.';
    } else {
        return 'Functional impact depends on location within the protein structure.';
    }
}

// Legacy function compatibility
function showAnalysisPage() {
    showPage('home');
}

function showMutationPage() {
    showPage('mutation');
}

// Validation functions
function validateProteinSequence(sequence) {
    const validAminoAcids = new Set('ACDEFGHIKLMNPQRSTVWY');
    const cleanSequence = sequence.toUpperCase().replace(/\s+/g, '').replace(/\n/g, '');
    
    if (cleanSequence.length === 0) {
        return { valid: false, error: 'Sequence is empty', sequence: cleanSequence };
    }
    
    for (let aa of cleanSequence) {
        if (!validAminoAcids.has(aa)) {
            return { valid: false, error: `Invalid amino acid: ${aa}`, sequence: cleanSequence };
        }
    }
    
    return { valid: true, sequence: cleanSequence };
}

function updateValidationFeedback() {
    const sequence = document.getElementById('proteinSequence').value;
    const feedback = document.getElementById('sequenceValidation');
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    if (sequence.trim() === '') {
        feedback.textContent = '';
        feedback.className = 'validation-feedback';
        analyzeBtn.disabled = true;
        return;
    }
    
    const validation = validateProteinSequence(sequence);
    
    if (validation.valid) {
        feedback.innerHTML = `🎉 <strong>Valid protein sequence</strong> (${validation.sequence.length} amino acids) ✨`;
        feedback.className = 'validation-feedback valid success-animation';
        analyzeBtn.disabled = false;
        
        // Add warm amino acid preview
        const preview = createAminoAcidPreview(validation.sequence.substring(0, 50));
        feedback.innerHTML += `<br><div style="margin-top: 8px;">Preview: ${preview}${validation.sequence.length > 50 ? '...' : ''}</div>`;
        
        // Remove animation class after animation completes
        setTimeout(() => {
            feedback.classList.remove('success-animation');
        }, 600);
    } else {
        feedback.innerHTML = `❌ <strong>${validation.error}</strong> 💥`;
        feedback.className = 'validation-feedback invalid error-animation';
        analyzeBtn.disabled = true;
        
        // Remove animation class after animation completes
        setTimeout(() => {
            feedback.classList.remove('error-animation');
        }, 600);
    }
}

// Create colorful amino acid preview
function createAminoAcidPreview(sequence) {
    return sequence.split('').map(aa => {
        const color = AMINO_ACID_COLORS[aa] || '#999';
        return `<span class="amino-acid-visual tooltip" data-tooltip="${aa} - ${AMINO_ACID_PROPS[aa]?.name || 'Unknown'}" style="background-color: ${color}; color: ${color};">●</span>`;
    }).join('');
}

// Molecular weight calculation
function calculateMolecularWeight(sequence) {
    let weight = 18.015; // Water molecule weight
    
    for (let aa of sequence) {
        if (AMINO_ACID_PROPS[aa]) {
            weight += AMINO_ACID_PROPS[aa].mw - 18.015; // Subtract water for peptide bond
        }
    }
    
    return Math.round(weight * 100) / 100;
}

// Amino acid composition
function getAminoAcidComposition(sequence) {
    const composition = {};
    
    // Initialize all amino acids to 0
    for (let aa in AMINO_ACID_PROPS) {
        composition[aa] = 0;
    }
    
    // Count amino acids in sequence
    for (let aa of sequence) {
        if (composition.hasOwnProperty(aa)) {
            composition[aa]++;
        }
    }
    
    return composition;
}

// Hydrophobicity calculation (GRAVY index)
function calculateHydrophobicity(sequence) {
    const gravyValues = {
        'A': 1.8, 'C': 2.5, 'D': -3.5, 'E': -3.5, 'F': 2.8,
        'G': -0.4, 'H': -3.2, 'I': 4.5, 'K': -3.9, 'L': 3.8,
        'M': 1.9, 'N': -3.5, 'P': -1.6, 'Q': -3.5, 'R': -4.5,
        'S': -0.8, 'T': -0.7, 'V': 4.2, 'W': -0.9, 'Y': -1.3
    };
    
    let total = 0;
    for (let aa of sequence) {
        total += gravyValues[aa] || 0;
    }
    
    return Math.round((total / sequence.length) * 100) / 100;
}

// Isoelectric point calculation (simplified)
function calculateIsoelectricPoint(sequence) {
    const composition = getAminoAcidComposition(sequence);
    
    // Simplified pI calculation based on amino acid composition
    const basic = composition['K'] + composition['R'] + composition['H'];
    const acidic = composition['D'] + composition['E'];
    const neutral = sequence.length - basic - acidic;
    
    let pI;
    if (basic > acidic) {
        pI = 7.5 + (basic - acidic) * 0.5;
    } else if (acidic > basic) {
        pI = 7.0 - (acidic - basic) * 0.5;
    } else {
        pI = 7.0;
    }
    
    return Math.min(Math.max(Math.round(pI * 100) / 100, 3.0), 11.0);
}

// Charge calculation at pH 7
function calculateCharge(sequence) {
    const composition = getAminoAcidComposition(sequence);
    
    // Simplified charge calculation at pH 7
    const positiveCharge = composition['K'] + composition['R'] + composition['H'] * 0.1; // His partially protonated at pH 7
    const negativeCharge = composition['D'] + composition['E'];
    
    return Math.round((positiveCharge - negativeCharge) * 100) / 100;
}

// Aromaticity calculation
function calculateAromaticity(sequence) {
    const aromatic = ['F', 'W', 'Y'];
    let count = 0;
    
    for (let aa of sequence) {
        if (aromatic.includes(aa)) {
            count++;
        }
    }
    
    return Math.round((count / sequence.length) * 10000) / 100;
}

// Secondary structure prediction
function predictSecondaryStructure(sequence) {
    const structure = [];
    const windowSize = 6;
    
    for (let i = 0; i < sequence.length; i++) {
        let helixScore = 0;
        let sheetScore = 0;
        let count = 0;
        
        const start = Math.max(0, i - Math.floor(windowSize / 2));
        const end = Math.min(sequence.length, i + Math.ceil(windowSize / 2));
        
        for (let j = start; j < end; j++) {
            const aa = sequence[j];
            helixScore += HELIX_PROPENSITY[aa] || 1.0;
            sheetScore += SHEET_PROPENSITY[aa] || 1.0;
            count++;
        }
        
        helixScore /= count;
        sheetScore /= count;
        
        if (helixScore > 1.03 && helixScore > sheetScore) {
            structure.push('H');
        } else if (sheetScore > 1.05 && sheetScore > helixScore) {
            structure.push('E');
        } else {
            structure.push('C');
        }
    }
    
    const structureString = structure.join('');
    const total = sequence.length;
    const helixCount = structureString.split('H').length - 1;
    const sheetCount = structureString.split('E').length - 1;
    const coilCount = structureString.split('C').length - 1;
    
    return {
        sequence: sequence,
        structure: structureString,
        helixCount: helixCount,
        sheetCount: sheetCount,
        coilCount: coilCount,
        helixPercent: Math.round((helixCount / total) * 10000) / 100,
        sheetPercent: Math.round((sheetCount / total) * 10000) / 100,
        coilPercent: Math.round((coilCount / total) * 10000) / 100
    };
}

// Complete protein analysis
function analyzeProteinSequence(sequence) {
    const cleanSequence = sequence.toUpperCase().replace(/\s+/g, '').replace(/\n/g, '');
    
    return {
        sequence: cleanSequence,
        length: cleanSequence.length,
        molecularWeight: calculateMolecularWeight(cleanSequence),
        composition: getAminoAcidComposition(cleanSequence),
        hydrophobicity: calculateHydrophobicity(cleanSequence),
        isoelectricPoint: calculateIsoelectricPoint(cleanSequence),
        charge: calculateCharge(cleanSequence),
        aromaticity: calculateAromaticity(cleanSequence),
        secondaryStructure: predictSecondaryStructure(cleanSequence)
    };
}

// UI Functions
function loadExample(type, buttonElement) {
    const sequence = EXAMPLE_SEQUENCES[type];
    const textarea = document.getElementById('proteinSequence');
    
    if (!sequence) {
        showColorfulAlert('❌ Example sequence not found!', 'error');
        return;
    }
    
    // Add visual feedback with educational context
    const btn = buttonElement;
    btn.style.transform = 'scale(0.95)';
    btn.style.background = '#7A8471';
    btn.innerHTML = 'Loading...';
    
    // Show educational information about the protein
    const proteinInfo = {
        insulin: 'Human insulin - a hormone that regulates blood glucose levels. Contains 110 amino acids in its precursor form.',
        lysozyme: 'Lysozyme - an antimicrobial enzyme found in tears, saliva, and egg whites. Breaks down bacterial cell walls.',
        hemoglobin: 'Hemoglobin α-chain - part of the oxygen-carrying protein in red blood cells. Forms a complex with β-chains.',
        cytochrome: 'Cytochrome C - an electron transport protein in mitochondria. Essential for cellular respiration and energy production.'
    };
    
    showColorfulAlert(`📚 Loading ${type}: ${proteinInfo[type]}`, 'info');
    
    // Clear existing content and animate typing effect
    textarea.value = '';
    let i = 0;
    const typeInterval = setInterval(() => {
        if (i < sequence.length) {
            textarea.value += sequence[i];
            i++;
            updateValidationFeedback();
        } else {
            clearInterval(typeInterval);
            // Reset button with success feedback
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
                btn.style.background = '';
                // Restore original button text based on type
                const buttonTexts = {
                    'insulin': 'Insulin',
                    'lysozyme': 'Lysozyme', 
                    'hemoglobin': 'Hemoglobin α',
                    'cytochrome': 'Cytochrome C'
                };
                btn.innerHTML = buttonTexts[type] || 'Load Example';
                showColorfulAlert('✅ Example sequence loaded successfully!', 'success');
            }, 300);
        }
    }, 12); // Smooth typing animation
}

function clearSequence() {
    const textarea = document.getElementById('proteinSequence');
    const resultsSection = document.getElementById('resultsSection');
    
    // Add visual feedback
    const btn = document.querySelector('.btn[onclick="clearSequence()"]');
    if (btn) {
        btn.innerHTML = 'Clearing...';
        btn.style.background = '#B5796C';
    }
    
    // Animate clearing
    let currentValue = textarea.value;
    const clearInterval = setInterval(() => {
        if (currentValue.length > 0) {
            currentValue = currentValue.slice(0, -2);
            textarea.value = currentValue;
            updateValidationFeedback();
        } else {
            clearInterval(clearInterval);
            resultsSection.classList.add('hidden');
            
            // Reset button
            setTimeout(() => {
                if (btn) {
                    btn.innerHTML = 'Clear';
                    btn.style.background = '';
                }
                showColorfulAlert('🧹 Sequence cleared!', 'info');
            }, 500);
        }
    }, 30);
}



function showLoading(show = true) {
    const overlay = document.getElementById('loadingOverlay');
    if (show) {
        overlay.classList.remove('hidden');
        // Add loading messages
        const messages = [
            'Analyzing protein...',
            'Processing amino acids...',
            'Predicting structures...',
            'Computing properties...',
            'Generating charts...'
        ];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        const messageElement = overlay.querySelector('p');
        if (messageElement) {
            messageElement.innerHTML = randomMessage;
        }
    } else {
        overlay.classList.add('hidden');
    }
}

function displayProteinProperties(analysis) {
    const container = document.getElementById('proteinProperties');
    
    // Enhanced properties with educational tooltips
    const properties = [
        { 
            label: 'Length', 
            value: `${analysis.length} amino acids`,
            tooltip: 'Number of amino acid residues in the protein sequence. Typical proteins range from 50-3000 amino acids.'
        },
        { 
            label: 'Molecular Weight', 
            value: `${analysis.molecularWeight.toLocaleString()} Da`,
            tooltip: 'Total mass of the protein calculated from amino acid composition. 1 Dalton ≈ 1/12 mass of carbon-12 atom.'
        },
        { 
            label: 'Hydrophobicity (GRAVY)', 
            value: analysis.hydrophobicity,
            tooltip: `Grand Average of Hydropathy. Positive values (${analysis.hydrophobicity > 0 ? 'like this one' : 'unlike this protein'}) indicate hydrophobic proteins, negative values indicate hydrophilic proteins.`
        },
        { 
            label: 'Isoelectric Point', 
            value: analysis.isoelectricPoint,
            tooltip: `pH at which the protein has no net charge. At pH ${analysis.isoelectricPoint}, this protein is electrically neutral.`
        },
        { 
            label: 'Net Charge (pH 7)', 
            value: analysis.charge,
            tooltip: `Overall charge at physiological pH. ${analysis.charge > 0 ? 'Positive charge indicates basic protein' : analysis.charge < 0 ? 'Negative charge indicates acidic protein' : 'Neutral charge at pH 7'}.`
        },
        { 
            label: 'Aromaticity', 
            value: `${analysis.aromaticity}%`,
            tooltip: `Percentage of aromatic amino acids (Phe, Trp, Tyr). Important for protein stability and UV absorption.`
        }
    ];
    
    container.innerHTML = properties.map((prop, index) => `
        <div class="property-item educational-tooltip" data-tooltip="${prop.tooltip}" style="animation-delay: ${index * 0.1}s" onclick="showPropertyDetails('${prop.label}', '${prop.value}', '${prop.tooltip}')">
            <div class="property-label">${prop.label}</div>
            <div class="property-value">${prop.value}</div>
        </div>
    `).join('');
    
    // Add staggered animation to property items
    setTimeout(() => {
        document.querySelectorAll('.property-item').forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                item.style.transition = 'all 0.5s ease';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 50);
            }, index * 100);
        });
    }, 100);
}

// Enhanced property details with educational context
function showPropertyDetails(label, value, tooltip) {
    const btn = event.target.closest('.property-item');
    const originalTransform = btn.style.transform;
    
    // Animate the clicked property
    btn.style.transform = 'scale(1.1) rotate(2deg)';
    btn.style.zIndex = '10';
    
    // Enhanced educational messages
    const educationalContent = {
        'Length': {
            basic: `This protein contains ${value.split(' ')[0]} amino acids linked by peptide bonds.`,
            context: 'Protein length affects stability, function, and folding complexity. Small proteins (<100 aa) often need cofactors for stability.',
            examples: 'Examples: Insulin (51 aa), Lysozyme (129 aa), Titin (34,350 aa - largest known protein)'
        },
        'Molecular Weight': {
            basic: `Total molecular mass: ${value}`,
            context: 'Molecular weight affects protein mobility, membrane permeability, and purification methods.',
            examples: 'Examples: Insulin (~5.8 kDa), Hemoglobin (~64.5 kDa), Ribosome (~2.5 MDa)'
        },
        'Hydrophobicity (GRAVY)': {
            basic: `GRAVY score: ${value} (${parseFloat(value) > 0 ? 'hydrophobic' : 'hydrophilic'})`,
            context: 'Hydrophobicity determines subcellular localization and membrane association. Positive values suggest membrane proteins.',
            examples: 'Membrane proteins: +0.5 to +1.5, Cytoplasmic proteins: -0.5 to 0, Secreted proteins: often negative'
        },
        'Isoelectric Point': {
            basic: `At pH ${value}, this protein has zero net charge`,
            context: 'pI affects protein solubility, chromatographic behavior, and electrophoretic mobility.',
            examples: 'Basic proteins (pI > 7): Histones, Lysozyme. Acidic proteins (pI < 7): Pepsin, most enzymes'
        },
        'Net Charge (pH 7)': {
            basic: `Net charge at physiological pH: ${value}`,
            context: `${parseFloat(value) > 0 ? 'Positive charge enables DNA/RNA binding and basic environments' : parseFloat(value) < 0 ? 'Negative charge typical of enzymes and acidic proteins' : 'Neutral charge suggests balanced amino acid composition'}`,
            examples: 'DNA-binding proteins usually positive, digestive enzymes often negative'
        },
        'Aromaticity': {
            basic: `${value} of amino acids are aromatic (Phe, Trp, Tyr)`,
            context: 'Aromatic residues contribute to protein stability, UV absorption (280nm), and protein-protein interactions.',
            examples: 'High aromaticity (>8%): DNA-binding proteins. Low aromaticity (<4%): Small peptides, hormones'
        }
    };
    
    const content = educationalContent[label] || {
        basic: value,
        context: 'This property provides important information about protein characteristics.',
        examples: 'Context-dependent examples and applications.'
    };
    
    // Create enhanced educational modal
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div style="text-align: left;">
            <h4 style="margin: 0 0 16px 0; color: var(--warm-cream); font-size: 18px; text-align: center;">${label}</h4>
            <div style="background: rgba(139, 111, 71, 0.2); padding: 12px; border-radius: 8px; margin-bottom: 12px;">
                <strong style="color: var(--warm-cream);">📊 ${content.basic}</strong>
            </div>
            <div style="margin-bottom: 12px;">
                <strong style="color: var(--warm-muted-orange);">🎓 Educational Context:</strong>
                <p style="margin: 8px 0 0 0; color: var(--warm-cream); line-height: 1.5; font-size: 14px;">${content.context}</p>
            </div>
            <div>
                <strong style="color: var(--warm-muted-orange);">💡 Examples:</strong>
                <p style="margin: 8px 0 0 0; color: var(--warm-cream); line-height: 1.5; font-size: 14px;">${content.examples}</p>
            </div>
            <div style="text-align: center; margin-top: 20px;">
                <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                        style="background: var(--warm-accent-brown); border: none; padding: 8px 16px; border-radius: 20px; color: var(--warm-cream); cursor: pointer;">Got it!</button>
            </div>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--warm-deep-brown);
        color: var(--warm-cream);
        padding: 24px;
        border-radius: 15px;
        box-shadow: 0 20px 60px rgba(60, 46, 38, 0.6);
        z-index: 1000;
        max-width: 500px;
        width: 90%;
        animation: modalSlideIn 0.4s ease-out;
        border: 2px solid var(--warm-accent-brown);
    `;
    
    document.body.appendChild(modal);
    
    // Remove modal and reset button when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            btn.style.transform = originalTransform;
            btn.style.zIndex = '';
        }
    });
    
    // Auto-remove after 10 seconds
    setTimeout(() => {
        if (modal.parentElement) {
            modal.remove();
            btn.style.transform = originalTransform;
            btn.style.zIndex = '';
        }
    }, 10000);
}

function createCompositionChart(composition) {
    const ctx = document.getElementById('compositionChart').getContext('2d');
    
    // Destroy existing chart
    if (compositionChart) {
        compositionChart.destroy();
    }
    
    // Always include ALL amino acids, even with 0 count, for proper visualization
    const allAminoAcids = ['A', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'Y'];
    const labels = [];
    const counts = [];
    const backgroundColors = [];
    const borderColors = [];
    
    // Process all amino acids in order
    allAminoAcids.forEach(aa => {
        const count = composition[aa] || 0;
        const name = AMINO_ACID_PROPS[aa]?.name || 'Unknown';
        
        labels.push(`${aa}`);
        counts.push(count);
        backgroundColors.push(AMINO_ACID_COLORS[aa] + 'CC'); // Add warm transparency
        borderColors.push(AMINO_ACID_COLORS[aa]);
    });
    
    // Ensure we have valid data
    if (counts.length === 0 || counts.every(count => count === 0)) {
        console.error('No valid composition data available');
        ctx.canvas.parentElement.innerHTML = '<div style="text-align: center; padding: 50px; color: #8B6F47;">No composition data to display</div>';
        return;
    }
    
    compositionChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Count',
                data: counts,
                backgroundColor: backgroundColors,
                borderColor: borderColors,
                borderWidth: 2,
                borderRadius: 6,
                borderSkipped: false,
                barThickness: 'flex',
                maxBarThickness: 40
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Amino Acid Composition',
                    font: {
                        size: 18,
                        weight: 'bold'
                    },
                    color: '#8B6F47',
                    padding: 20
                },
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(139, 111, 71, 0.95)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#8B6F47',
                    borderWidth: 2,
                    cornerRadius: 8,
                    displayColors: true,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 12
                    },
                    callbacks: {
                        title: function(context) {
                            const aa = context[0].label;
                            const name = AMINO_ACID_PROPS[aa]?.name || 'Unknown';
                            return `${aa} - ${name}`;
                        },
                        label: function(context) {
                            return `Count: ${context.raw}`;
                        },
                        afterLabel: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            if (total > 0) {
                                const percentage = ((context.raw / total) * 100).toFixed(1);
                                return `Percentage: ${percentage}%`;
                            }
                            return '';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Count',
                        color: '#8B6F47',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(139, 111, 71, 0.2)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#8B6F47',
                        font: {
                            size: 12
                        },
                        stepSize: 1
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Amino Acid',
                        color: '#8B6F47',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    },
                    ticks: {
                        color: '#8B6F47',
                        font: {
                            size: 12,
                            weight: 'bold'
                        },
                        maxRotation: 0,
                        minRotation: 0
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeOutQuart'
            },
            elements: {
                bar: {
                    borderSkipped: 'bottom'
                }
            }
        }
    });
}

function displaySecondaryStructure(structureData) {
    if (!structureData || typeof structureData !== 'object') {
        console.error('Invalid structure data provided');
        return;
    }
    
    // Display structure statistics with enhanced formatting
    const infoContainer = document.getElementById('secondaryStructureInfo');
    infoContainer.innerHTML = `
        <div class="structure-stat tooltip" data-tooltip="Alpha helices: ${structureData.helixCount} residues">
            <div class="structure-stat-label">Helix (H)</div>
            <div class="structure-stat-value">${structureData.helixPercent.toFixed(1)}%</div>
        </div>
        <div class="structure-stat tooltip" data-tooltip="Beta sheets: ${structureData.sheetCount} residues">
            <div class="structure-stat-label">Sheet (E)</div>
            <div class="structure-stat-value">${structureData.sheetPercent.toFixed(1)}%</div>
        </div>
        <div class="structure-stat tooltip" data-tooltip="Random coils: ${structureData.coilCount} residues">
            <div class="structure-stat-label">Coil (C)</div>
            <div class="structure-stat-value">${structureData.coilPercent.toFixed(1)}%</div>
        </div>
    `;
    
    // Create enhanced pie chart
    const ctx = document.getElementById('structurePieChart').getContext('2d');
    
    if (structurePieChart) {
        structurePieChart.destroy();
    }
    
    // Validate data before creating chart
    const helixPercent = Number(structureData.helixPercent) || 0;
    const sheetPercent = Number(structureData.sheetPercent) || 0;
    const coilPercent = Number(structureData.coilPercent) || 0;
    
    if (helixPercent + sheetPercent + coilPercent === 0) {
        ctx.canvas.parentElement.innerHTML = '<div style="text-align: center; padding: 50px; color: #8B6F47;">No secondary structure data available</div>';
        return;
    }
    
    structurePieChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Helix (H)', 'Sheet (E)', 'Coil (C)'],
            datasets: [{
                data: [helixPercent, sheetPercent, coilPercent],
                backgroundColor: ['#8B6F47', '#D4A574', '#F8F6F0'],
                borderColor: ['#6B5437', '#B4856C', '#A67C52'],
                borderWidth: 3,
                hoverBorderWidth: 5,
                hoverOffset: 12,
                hoverBackgroundColor: ['#A67C52', '#E6B584', '#FDFBF7'],
                cutout: '50%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Secondary Structure Distribution',
                    font: {
                        size: 18,
                        weight: 'bold'
                    },
                    color: '#8B6F47',
                    padding: 20
                },
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 20,
                        font: {
                            size: 12,
                            weight: '500'
                        },
                        color: '#8B6F47'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(139, 111, 71, 0.95)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#8B6F47',
                    borderWidth: 2,
                    cornerRadius: 8,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 12
                    },
                    callbacks: {
                        title: function(context) {
                            return context[0].label;
                        },
                        label: function(context) {
                            const percentage = context.parsed.toFixed(1);
                            const count = context.label.includes('Helix') ? structureData.helixCount :
                                        context.label.includes('Sheet') ? structureData.sheetCount :
                                        structureData.coilCount;
                            return `${percentage}% (${count} residues)`;
                        },
                        afterLabel: function(context) {
                            const total = structureData.helixCount + structureData.sheetCount + structureData.coilCount;
                            return `Total length: ${total} amino acids`;
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeOutQuart'
            },
            elements: {
                arc: {
                    borderJoinStyle: 'round'
                }
            }
        }
    });
    
    // Display enhanced structure bar
    setTimeout(() => {
        displayStructureBar(structureData);
    }, 200);
}

function displayStructureBar(structureData, mutationPosition = null) {
    const container = document.getElementById('structureBar');
    const structure = structureData.structure;
    const sequence = structureData.sequence;
    
    if (!structure || !sequence || structure.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 20px; color: #8B6F47;">No structure data available</div>';
        return;
    }
    
    container.innerHTML = '';
    container.style.display = 'flex';
    container.style.width = '100%';
    container.style.height = '40px';
    container.style.position = 'relative';
    
    // Calculate segment width for proper scaling
    const containerWidth = container.offsetWidth || 800; // Default fallback
    const segmentWidth = Math.max(2, Math.floor(containerWidth / structure.length));
    
    for (let i = 0; i < structure.length; i++) {
        const segment = document.createElement('div');
        segment.className = 'structure-segment tooltip';
        
        const structureType = structure[i];
        const aminoAcid = sequence[i];
        const color = AMINO_ACID_COLORS[aminoAcid] || '#999';
        
        // Set proper width and positioning
        segment.style.width = `${segmentWidth}px`;
        segment.style.height = '100%';
        segment.style.display = 'inline-block';
        segment.style.position = 'relative';
        segment.style.cursor = 'pointer';
        segment.style.transition = 'all 0.3s ease';
        
        // Apply structure-specific styling
        if (mutationPosition !== null && i === mutationPosition) {
            segment.classList.add('mutation');
            segment.style.background = 'linear-gradient(45deg, #3C2E26, #8B6F47)';
            segment.style.border = '2px solid #D4A574';
            segment.style.boxShadow = '0 0 10px rgba(212, 165, 116, 0.8)';
        } else if (structureType === 'H') {
            segment.classList.add('helix');
            segment.style.backgroundColor = '#8B6F47';
        } else if (structureType === 'E') {
            segment.classList.add('sheet');
            segment.style.backgroundColor = '#D4A574';
        } else {
            segment.classList.add('coil');
            segment.style.backgroundColor = '#F8F6F0';
            segment.style.border = '1px solid #A67C52';
        }
        
        // Add amino acid color as top border for better visualization
        segment.style.borderTop = `4px solid ${color}`;
        
        // Enhanced tooltip with more information
        const structureName = structureType === 'H' ? 'Alpha Helix' : structureType === 'E' ? 'Beta Sheet' : 'Random Coil';
        const aaName = AMINO_ACID_PROPS[aminoAcid]?.name || 'Unknown';
        const hydrophobic = AMINO_ACID_PROPS[aminoAcid]?.hydrophobic ? 'Hydrophobic' : 'Hydrophilic';
        segment.setAttribute('data-tooltip', `Position ${i + 1}: ${aminoAcid} (${aaName})\n${structureName} - ${hydrophobic}`);
        
        // Add hover effects
        segment.addEventListener('mouseenter', function() {
            this.style.transform = 'scaleY(1.3)';
            this.style.zIndex = '10';
            this.style.boxShadow = '0 2px 8px rgba(139, 111, 71, 0.6)';
        });
        
        segment.addEventListener('mouseleave', function() {
            if (!this.classList.contains('mutation')) {
                this.style.transform = 'scaleY(1)';
                this.style.zIndex = '1';
                this.style.boxShadow = 'none';
            }
        });
        
        // Add click interaction
        segment.onclick = () => {
            showAminoAcidDetails(i + 1, aminoAcid, structureType, color, mutationPosition !== null && i === mutationPosition);
        };
        
        // Add staggered animation
        segment.style.opacity = '0';
        segment.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            segment.style.transition = 'all 0.5s ease';
            segment.style.opacity = '1';
            segment.style.transform = 'translateY(0)';
        }, i * 20); // Staggered appearance
        
        container.appendChild(segment);
    }
    
    // Add scale labels for better understanding
    const scaleInfo = document.createElement('div');
    scaleInfo.innerHTML = `<small style="color: #8B6F47; margin-top: 8px; display: block; text-align: center;">Total length: ${structure.length} amino acids | Hover over segments for details</small>`;
    container.parentElement.appendChild(scaleInfo);
}

// Show detailed amino acid information
function showAminoAcidDetails(position, aminoAcid, structureType, color) {
    const structureName = structureType === 'H' ? 'Alpha Helix' : structureType === 'E' ? 'Beta Sheet' : 'Random Coil';
    const aaInfo = AMINO_ACID_PROPS[aminoAcid];
    
    // Create warm modal
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 48px; color: ${color}; margin-bottom: 10px; font-weight: bold;">${aminoAcid}</div>
            <h3 style="margin: 5px 0; color: var(--warm-cream);">${aaInfo?.name || 'Unknown'}</h3>
            <p style="margin: 5px 0; color: var(--warm-cream);">Position: ${position}</p>
            <p style="margin: 5px 0; color: var(--warm-cream);">Structure: ${structureName}</p>
            <p style="margin: 5px 0; color: var(--warm-cream);">Molecular Weight: ${aaInfo?.mw} Da</p>
            <p style="margin: 5px 0; color: var(--warm-cream);">Type: ${aaInfo?.hydrophobic ? 'Hydrophobic' : 'Hydrophilic'}</p>
            <div style="margin-top: 15px;">
                <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                        style="background: var(--warm-accent-brown); border: none; padding: 8px 16px; border-radius: 20px; color: var(--warm-cream); cursor: pointer;">Close</button>
            </div>
        </div>
    `;
    modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--warm-deep-brown);
        color: var(--warm-cream);
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(60, 46, 38, 0.6);
        z-index: 1000;
        min-width: 280px;
        border: 2px solid ${color};
        animation: modalSlideIn 0.4s ease-out;
    `;
    
    document.body.appendChild(modal);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (modal.parentElement) {
            modal.remove();
        }
    }, 5000);
}

function analyzeProtein() {
    const sequence = document.getElementById('proteinSequence').value;
    const validation = validateProteinSequence(sequence);
    
    if (!validation.valid) {
        showColorfulAlert(validation.error, 'error');
        return;
    }
    
    // Enhanced button feedback
    const btn = document.getElementById('analyzeBtn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '🔬 Analyzing...';
    btn.style.background = '#7A8471';
    btn.disabled = true;
    
    showLoading(true);
    
    // Simulate processing time for better UX
    setTimeout(() => {
        try {
            currentSequence = validation.sequence;
            currentAnalysis = analyzeProteinSequence(validation.sequence);
            
            // Display results with animations
            setTimeout(() => displayProteinProperties(currentAnalysis), 200);
            setTimeout(() => createCompositionChart(currentAnalysis.composition), 400);
            setTimeout(() => displaySecondaryStructure(currentAnalysis.secondaryStructure), 600);
            
            // Show results section with animation
            const resultsSection = document.getElementById('resultsSection');
            resultsSection.classList.remove('hidden');
            resultsSection.style.opacity = '0';
            resultsSection.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                resultsSection.style.transition = 'all 0.6s ease';
                resultsSection.style.opacity = '1';
                resultsSection.style.transform = 'translateY(0)';
            }, 100);
            
            // Scroll to results with celebration
            setTimeout(() => {
                resultsSection.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
                showColorfulAlert('🎉 Analysis complete! Check out your results below.', 'success');
            }, 800);
            
        } catch (error) {
            console.error('Analysis error:', error);
            showColorfulAlert('⚠️ Oops! Something went wrong during analysis. Please try again.', 'error');
        } finally {
            showLoading(false);
            // Reset button
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 1000);
        }
    }, 1500); // Slightly longer for dramatic effect
}

// Enhanced educational alert system
function showColorfulAlert(message, type = 'info') {
    const alertBox = document.createElement('div');
    
    const colors = {
        success: '#7A8471',
        error: '#B5796C',
        info: '#8B6F47',
        warning: '#D4A574'
    };
    
    const icons = {
        success: '🎉',
        error: '⚠️',
        info: '💡',
        warning: '⚡'
    };
    
    alertBox.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 24px;">${icons[type]}</span>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: rgba(139, 111, 71, 0.3); border: none; color: white; padding: 5px 10px; border-radius: 15px; cursor: pointer; margin-left: auto;">×</button>
        </div>
    `;
    
    alertBox.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 20px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(60, 46, 38, 0.3);
        z-index: 1000;
        max-width: 400px;
        border: 1px solid rgba(139, 111, 71, 0.3);
        animation: alertSlideIn 0.4s ease-out;
    `;
    
    document.body.appendChild(alertBox);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
        if (alertBox.parentElement) {
            alertBox.style.animation = 'alertSlideOut 0.4s ease-in';
            setTimeout(() => alertBox.remove(), 400);
        }
    }, 4000);
}

// Mutation simulation functions
function simulatePointMutation(sequence, position, newAA) {
    const cleanSequence = sequence.toUpperCase().replace(/\s+/g, '').replace(/\n/g, '');
    const validAA = new Set('ACDEFGHIKLMNPQRSTVWY');
    
    if (position < 1 || position > cleanSequence.length) {
        return { 
            success: false, 
            error: 'Position out of range',
            original: cleanSequence,
            mutated: cleanSequence
        };
    }
    
    if (!validAA.has(newAA.toUpperCase())) {
        return { 
            success: false, 
            error: 'Invalid amino acid',
            original: cleanSequence,
            mutated: cleanSequence
        };
    }
    
    const mutatedSequence = cleanSequence.slice(0, position - 1) + newAA.toUpperCase() + cleanSequence.slice(position);
    
    return {
        success: true,
        original: cleanSequence,
        mutated: mutatedSequence,
        position: position,
        originalAA: cleanSequence[position - 1],
        newAA: newAA.toUpperCase()
    };
}

function usePreviousSequence() {
    if (currentSequence) {
        const originalSequenceInput = document.getElementById('originalSequence');
        originalSequenceInput.value = currentSequence;
        
        // Add visual feedback
        const btn = document.querySelector('.btn[onclick="usePreviousSequence()"]');
        if (btn) {
            btn.style.transform = 'scale(0.95)';
            btn.style.background = '#7A8471';
            btn.innerHTML = 'Loading...';
            
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
                btn.style.background = '';
                btn.innerHTML = 'Use Previous Sequence';
            }, 800);
        }
        
        showColorfulAlert('✅ Previous sequence loaded for mutation analysis!', 'success');
    } else {
        showColorfulAlert('⚠️ No previous sequence available. Please analyze a sequence first on the Home page.', 'warning');
    }
}

function displayMutationComparison(originalAnalysis, mutatedAnalysis, mutationInfo) {
    // Get educational mutation analysis
    const educationalAnalysis = getEducationalMutationAnalysis(
        mutationInfo.originalAA, 
        mutationInfo.newAA, 
        mutationInfo.position
    );
    
    // Display original properties with educational context
    const originalContainer = document.getElementById('originalProperties');
    originalContainer.innerHTML = `
        <div class="property-row">
            <span>Length:</span>
            <span>${originalAnalysis.length} aa</span>
        </div>
        <div class="property-row">
            <span>Molecular Weight:</span>
            <span>${originalAnalysis.molecularWeight.toLocaleString()} Da</span>
        </div>
        <div class="property-row">
            <span>Hydrophobicity:</span>
            <span>${originalAnalysis.hydrophobicity}</span>
        </div>
        <div class="property-row">
            <span>Isoelectric Point:</span>
            <span>${originalAnalysis.isoelectricPoint}</span>
        </div>
        <div class="property-row">
            <span>Net Charge:</span>
            <span>${originalAnalysis.charge}</span>
        </div>
        <div class="property-row">
            <span>Aromaticity:</span>
            <span>${originalAnalysis.aromaticity}%</span>
        </div>
        <div class="structure-summary">
            <h4>Secondary Structure</h4>
            <div class="structure-stats-compact">
                <span>Helix: ${originalAnalysis.secondaryStructure.helixPercent}%</span>
                <span>Sheet: ${originalAnalysis.secondaryStructure.sheetPercent}%</span>
                <span>Coil: ${originalAnalysis.secondaryStructure.coilPercent}%</span>
            </div>
        </div>
        <div class="amino-acid-info" style="margin-top: 16px; padding: 12px; background: var(--warm-secondary-bg); border-radius: 8px; border: 1px solid rgba(139, 111, 71, 0.2);">
            <h5 style="margin: 0 0 8px 0; color: var(--warm-accent-brown); font-size: 14px;">${mutationInfo.originalAA} - ${AMINO_ACIDS_DATA[mutationInfo.originalAA]?.name}</h5>
            <p style="margin: 0; font-size: 12px; color: var(--warm-charcoal); line-height: 1.4;">${AMINO_ACIDS_DATA[mutationInfo.originalAA]?.description}</p>
        </div>
    `;
    
    // Display mutated properties with educational context
    const mutatedContainer = document.getElementById('mutatedProperties');
    mutatedContainer.innerHTML = `
        <div class="property-row">
            <span>Length:</span>
            <span>${mutatedAnalysis.length} aa</span>
        </div>
        <div class="property-row">
            <span>Molecular Weight:</span>
            <span>${mutatedAnalysis.molecularWeight.toLocaleString()} Da</span>
        </div>
        <div class="property-row">
            <span>Hydrophobicity:</span>
            <span>${mutatedAnalysis.hydrophobicity}</span>
        </div>
        <div class="property-row">
            <span>Isoelectric Point:</span>
            <span>${mutatedAnalysis.isoelectricPoint}</span>
        </div>
        <div class="property-row">
            <span>Net Charge:</span>
            <span>${mutatedAnalysis.charge}</span>
        </div>
        <div class="property-row">
            <span>Aromaticity:</span>
            <span>${mutatedAnalysis.aromaticity}%</span>
        </div>
        <div class="structure-summary">
            <h4>Secondary Structure</h4>
            <div class="structure-stats-compact">
                <span>Helix: ${mutatedAnalysis.secondaryStructure.helixPercent}%</span>
                <span>Sheet: ${mutatedAnalysis.secondaryStructure.sheetPercent}%</span>
                <span>Coil: ${mutatedAnalysis.secondaryStructure.coilPercent}%</span>
            </div>
        </div>
        <div class="amino-acid-info" style="margin-top: 16px; padding: 12px; background: var(--warm-secondary-bg); border-radius: 8px; border: 1px solid rgba(139, 111, 71, 0.2);">
            <h5 style="margin: 0 0 8px 0; color: var(--warm-accent-brown); font-size: 14px;">${mutationInfo.newAA} - ${AMINO_ACIDS_DATA[mutationInfo.newAA]?.name}</h5>
            <p style="margin: 0; font-size: 12px; color: var(--warm-charcoal); line-height: 1.4;">${AMINO_ACIDS_DATA[mutationInfo.newAA]?.description}</p>
        </div>
    `;
    
    // Calculate and display changes
    const changes = {
        molecularWeight: mutatedAnalysis.molecularWeight - originalAnalysis.molecularWeight,
        hydrophobicity: mutatedAnalysis.hydrophobicity - originalAnalysis.hydrophobicity,
        isoelectricPoint: mutatedAnalysis.isoelectricPoint - originalAnalysis.isoelectricPoint,
        charge: mutatedAnalysis.charge - originalAnalysis.charge,
        aromaticity: mutatedAnalysis.aromaticity - originalAnalysis.aromaticity,
        helix: mutatedAnalysis.secondaryStructure.helixPercent - originalAnalysis.secondaryStructure.helixPercent,
        sheet: mutatedAnalysis.secondaryStructure.sheetPercent - originalAnalysis.secondaryStructure.sheetPercent,
        coil: mutatedAnalysis.secondaryStructure.coilPercent - originalAnalysis.secondaryStructure.coilPercent
    };
    
    const changesContainer = document.getElementById('propertyChanges');
    changesContainer.innerHTML = Object.entries(changes).map(([property, change]) => {
        const absChange = Math.abs(change);
        const changeClass = absChange < 0.01 ? 'neutral' : change > 0 ? 'positive' : 'negative';
        const changeSymbol = absChange < 0.01 ? '' : change > 0 ? '+' : '';
        const displayValue = absChange < 0.01 ? 'No change' : `${changeSymbol}${change.toFixed(2)}`;
        
        let propertyLabel;
        switch(property) {
            case 'molecularWeight': propertyLabel = 'Molecular Weight (Da)'; break;
            case 'hydrophobicity': propertyLabel = 'Hydrophobicity'; break;
            case 'isoelectricPoint': propertyLabel = 'Isoelectric Point'; break;
            case 'charge': propertyLabel = 'Net Charge'; break;
            case 'aromaticity': propertyLabel = 'Aromaticity (%)'; break;
            case 'helix': propertyLabel = 'Helix Content (%)'; break;
            case 'sheet': propertyLabel = 'Sheet Content (%)'; break;
            case 'coil': propertyLabel = 'Coil Content (%)'; break;
            default: propertyLabel = property;
        }
        
        return `
            <div class="change-item ${changeClass}">
                <div class="change-label">${propertyLabel}</div>
                <div class="change-value ${changeClass}">${displayValue}</div>
            </div>
        `;
    }).join('');
    
    // Add educational analysis section
    if (educationalAnalysis) {
        const educationalSection = `
            <div class="card pulse" style="margin-top: 24px;">
                <div class="card__header">
                    <h3>🎓 Educational Analysis</h3>
                </div>
                <div class="card__body">
                    <div class="highlight-box ${educationalAnalysis.severity === 'high' ? 'warning' : educationalAnalysis.severity === 'moderate' ? 'tip' : 'info'}">
                        <h4 style="margin: 0 0 8px 0; color: var(--warm-deep-brown);">Mutation Impact: ${educationalAnalysis.severity.toUpperCase()}</h4>
                        <p style="margin: 0; color: var(--warm-charcoal);">${educationalAnalysis.explanation}</p>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px;">
                        <div style="background: var(--warm-secondary-bg); padding: 16px; border-radius: 8px; border: 1px solid rgba(139, 111, 71, 0.2);">
                            <h5 style="margin: 0 0 8px 0; color: var(--warm-accent-brown);">🏗️ Structural Impact</h5>
                            <p style="margin: 0; font-size: 14px; color: var(--warm-charcoal); line-height: 1.5;">${educationalAnalysis.structuralImpact}</p>
                        </div>
                        <div style="background: var(--warm-secondary-bg); padding: 16px; border-radius: 8px; border: 1px solid rgba(139, 111, 71, 0.2);">
                            <h5 style="margin: 0 0 8px 0; color: var(--warm-accent-brown);">⚙️ Functional Impact</h5>
                            <p style="margin: 0; font-size: 14px; color: var(--warm-charcoal); line-height: 1.5;">${educationalAnalysis.functionalImpact}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        const mutationResults = document.getElementById('mutationResults');
        mutationResults.insertAdjacentHTML('beforeend', educationalSection);
    }
    
    // Add side-by-side structure visualization
    displayMutationStructureComparison(originalAnalysis, mutatedAnalysis, mutationInfo);
}

function simulateMutation() {
    const originalSeq = document.getElementById('originalSequence').value;
    const position = parseInt(document.getElementById('mutationPosition').value);
    const newAA = document.getElementById('newAminoAcid').value;
    
    if (!originalSeq.trim()) {
        showColorfulAlert('⚠️ Please enter the original protein sequence.', 'warning');
        return;
    }
    
    if (!position || position < 1) {
        showColorfulAlert('⚠️ Please enter a valid position (1 or greater).', 'warning');
        return;
    }
    
    if (!newAA) {
        showColorfulAlert('⚠️ Please select a new amino acid.', 'warning');
        return;
    }
    
    // Enhanced button feedback
    const btn = document.getElementById('simulateBtn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '🧬 Simulating...';
    btn.style.background = '#7A8471';
    btn.disabled = true;
    
    showLoading(true);
    
    setTimeout(() => {
        try {
            const mutationResult = simulatePointMutation(originalSeq, position, newAA);
            
            if (!mutationResult.success) {
                showColorfulAlert(`⚠️ ${mutationResult.error}`, 'error');
                showLoading(false);
                // Reset button
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 500);
                return;
            }
            
            // Analyze both sequences
            const originalAnalysis = analyzeProteinSequence(mutationResult.original);
            const mutatedAnalysis = analyzeProteinSequence(mutationResult.mutated);
            
            // Display comparison
            displayMutationComparison(originalAnalysis, mutatedAnalysis, mutationResult);
            
            // Show results with animation
            const resultsSection = document.getElementById('mutationResults');
            resultsSection.classList.remove('hidden');
            resultsSection.style.opacity = '0';
            resultsSection.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                resultsSection.style.transition = 'all 0.6s ease';
                resultsSection.style.opacity = '1';
                resultsSection.style.transform = 'translateY(0)';
            }, 100);
            
            // Scroll to results with success message
            setTimeout(() => {
                resultsSection.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
                showColorfulAlert(`🧬 Mutation simulation complete! ${mutationResult.originalAA}${mutationResult.position}${mutationResult.newAA} analyzed.`, 'success');
            }, 800);
        } catch (error) {
            console.error('Mutation simulation error:', error);
            showColorfulAlert('⚠️ An error occurred during mutation simulation. Please check your inputs.', 'error');
        } finally {
            showLoading(false);
            // Reset button
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 1000);
        }
    }, 1000);
}

// Add CSS animations dynamically
function addCustomAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes popIn {
            0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
            100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
        
        @keyframes modalSlideIn {
            0% { transform: translate(-50%, -50%) scale(0.8) rotateY(-20deg); opacity: 0; }
            100% { transform: translate(-50%, -50%) scale(1) rotateY(0deg); opacity: 1; }
        }
        
        @keyframes alertSlideIn {
            0% { transform: translateX(400px); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes alertSlideOut {
            0% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(400px); opacity: 0; }
        }
        
        @keyframes wave {
            0% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
            100% { transform: translateY(0); }
        }
        
        .structure-segment {
            animation: wave 0.5s ease-in-out;
        }
    `;
    document.head.appendChild(style);
}

// Amino Acid Guide Functions
function initializeAminoAcidGuide() {
    const container = document.querySelector('.amino-acid-grid');
    if (!container || container.children.length > 0) return;
    
    // Add search and filter controls
    const searchContainer = document.createElement('div');
    searchContainer.className = 'amino-acid-search';
    searchContainer.innerHTML = `
        <input type="text" class="search-input" placeholder="Search amino acids by name or code..." id="aminoAcidSearch">
    `;
    
    const filtersContainer = document.createElement('div');
    filtersContainer.className = 'amino-acid-filters';
    filtersContainer.innerHTML = `
        <button class="filter-btn active" data-filter="all">All</button>
        <button class="filter-btn" data-filter="nonpolar">Nonpolar</button>
        <button class="filter-btn" data-filter="polar">Polar</button>
        <button class="filter-btn" data-filter="positive">Positive</button>
        <button class="filter-btn" data-filter="negative">Negative</button>
    `;
    
    // Insert before the grid
    container.parentNode.insertBefore(searchContainer, container);
    container.parentNode.insertBefore(filtersContainer, container);
    
    // Create amino acid cards
    renderAminoAcidCards();
    
    // Add event listeners
    setupAminoAcidEventListeners();
}

function renderAminoAcidCards() {
    const container = document.querySelector('.amino-acid-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Filter amino acids based on current filter and search
    const filteredAminoAcids = Object.values(AMINO_ACIDS_DATA).filter(aa => {
        const matchesFilter = aminoAcidFilter === 'all' || aa.charge === aminoAcidFilter || aa.polarity === aminoAcidFilter;
        const matchesSearch = aminoAcidSearchTerm === '' || 
            aa.name.toLowerCase().includes(aminoAcidSearchTerm.toLowerCase()) ||
            aa.code.toLowerCase().includes(aminoAcidSearchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });
    
    filteredAminoAcids.forEach((aa, index) => {
        const card = document.createElement('div');
        card.className = 'amino-acid-card';
        card.style.backgroundColor = aa.color + '20';
        card.style.borderColor = aa.color;
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="amino-acid-code" style="color: ${aa.color}">${aa.code}</div>
            <div class="amino-acid-name">${aa.name}</div>
            <div class="amino-acid-properties">
                <span class="property-tag ${aa.polarity}">${aa.polarity}</span>
                <span class="property-tag ${aa.charge}">${aa.charge}</span>
                <small style="margin-top: 8px; color: var(--warm-charcoal);">${aa.mw} Da</small>
            </div>
        `;
        
        card.addEventListener('click', () => showAminoAcidModal(aa));
        container.appendChild(card);
    });
    
    // Add animation
    setTimeout(() => {
        container.querySelectorAll('.amino-acid-card').forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'all 0.5s ease';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            }, index * 50);
        });
    }, 100);
}

function setupAminoAcidEventListeners() {
    // Search input
    const searchInput = document.getElementById('aminoAcidSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            aminoAcidSearchTerm = e.target.value;
            renderAminoAcidCards();
        });
    }
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            e.target.classList.add('active');
            
            aminoAcidFilter = e.target.dataset.filter;
            renderAminoAcidCards();
        });
    });
}

function showAminoAcidModal(aminoAcid) {
    const modal = document.createElement('div');
    modal.className = 'amino-acid-modal';
    modal.innerHTML = `
        <div class="amino-acid-modal-content">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">×</button>
            <div class="modal-header">
                <div class="modal-aa-code" style="color: ${aminoAcid.color}">${aminoAcid.code}</div>
                <h3 class="modal-aa-name">${aminoAcid.name}</h3>
            </div>
            <div class="modal-body">
                <div class="modal-property">
                    <div class="modal-property-label">Molecular Weight</div>
                    <div class="modal-property-value">${aminoAcid.mw} Da</div>
                </div>
                <div class="modal-property">
                    <div class="modal-property-label">Polarity</div>
                    <div class="modal-property-value">${aminoAcid.polarity}</div>
                </div>
                <div class="modal-property">
                    <div class="modal-property-label">Charge</div>
                    <div class="modal-property-value">${aminoAcid.charge}</div>
                </div>
                <div class="modal-property">
                    <div class="modal-property-label">Hydrophobic</div>
                    <div class="modal-property-value">${aminoAcid.hydrophobic ? 'Yes' : 'No'}</div>
                </div>
                ${aminoAcid.pka ? `
                <div class="modal-property">
                    <div class="modal-property-label">pKa</div>
                    <div class="modal-property-value">${aminoAcid.pka}</div>
                </div>
                ` : ''}
            </div>
            <div style="margin-top: 20px; padding: 16px; background: var(--warm-secondary-bg); border-radius: 8px; border: 1px solid rgba(139, 111, 71, 0.2);">
                <h4 style="margin: 0 0 8px 0; color: var(--warm-accent-brown);">Description</h4>
                <p style="margin: 0; color: var(--warm-charcoal); line-height: 1.6;">${aminoAcid.description}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Initialize methodology page
function initializeMethodologyPage() {
    // Add any dynamic methodology content here if needed
    console.log('Methodology page initialized');
}

// Initialize about page
function initializeAboutPage() {
    // Add any dynamic about content here if needed
    console.log('About page initialized');
}

// Add side-by-side structure visualization for mutations
function displayMutationStructureComparison(originalAnalysis, mutatedAnalysis, mutationInfo) {
    // Add structure comparison section if it doesn't exist
    let comparisonSection = document.getElementById('structureComparison');
    if (!comparisonSection) {
        const mutationResults = document.getElementById('mutationResults');
        const comparisonHTML = `
            <div class="card pulse" id="structureComparison">
                <div class="card__header">
                    <h3>Secondary Structure Comparison</h3>
                    <div class="mutation-info">
                        Position ${mutationInfo.position}: ${mutationInfo.originalAA} → ${mutationInfo.newAA}
                    </div>
                </div>
                <div class="card__body">
                    <div class="structure-comparison-grid">
                        <div class="structure-panel">
                            <h4>Original Structure</h4>
                            <div id="originalStructureBar" class="structure-bar"></div>
                        </div>
                        <div class="structure-panel">
                            <h4>Mutated Structure</h4>
                            <div id="mutatedStructureBar" class="structure-bar"></div>
                        </div>
                    </div>
                    <div class="structure-legend">
                        <div class="legend-item tooltip" data-tooltip="Alpha helix structure"><span class="legend-color helix"></span> Helix (H)</div>
                        <div class="legend-item tooltip" data-tooltip="Beta sheet structure"><span class="legend-color sheet"></span> Sheet (E)</div>
                        <div class="legend-item tooltip" data-tooltip="Random coil structure"><span class="legend-color coil"></span> Coil (C)</div>
                        <div class="legend-item tooltip" data-tooltip="Mutation position"><span class="legend-color mutation"></span> Mutation</div>
                    </div>
                </div>
            </div>
        `;
        mutationResults.insertAdjacentHTML('beforeend', comparisonHTML);
    }
    
    // Display original structure bar
    displayMutationStructureBar('originalStructureBar', originalAnalysis.secondaryStructure, mutationInfo.position - 1, false);
    
    // Display mutated structure bar  
    displayMutationStructureBar('mutatedStructureBar', mutatedAnalysis.secondaryStructure, mutationInfo.position - 1, true);
}

function displayMutationStructureBar(containerId, structureData, mutationPosition, isMutated) {
    const container = document.getElementById(containerId);
    const structure = structureData.structure;
    const sequence = structureData.sequence;
    
    if (!structure || !sequence || structure.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 20px; color: #8B6F47;">No structure data available</div>';
        return;
    }
    
    container.innerHTML = '';
    container.style.display = 'flex';
    container.style.width = '100%';
    container.style.height = '40px';
    container.style.position = 'relative';
    
    // Calculate segment width for proper scaling
    const containerWidth = container.offsetWidth || 600;
    const segmentWidth = Math.max(2, Math.floor(containerWidth / structure.length));
    
    for (let i = 0; i < structure.length; i++) {
        const segment = document.createElement('div');
        segment.className = 'structure-segment tooltip';
        
        const structureType = structure[i];
        const aminoAcid = sequence[i];
        const color = AMINO_ACID_COLORS[aminoAcid] || '#999';
        
        // Set proper dimensions and styling
        segment.style.width = `${segmentWidth}px`;
        segment.style.height = '100%';
        segment.style.display = 'inline-block';
        segment.style.position = 'relative';
        segment.style.cursor = 'pointer';
        segment.style.transition = 'all 0.3s ease';
        
        // Highlight mutation position with enhanced effects
        if (i === mutationPosition) {
            segment.classList.add('mutation');
            if (isMutated) {
                segment.style.background = 'linear-gradient(45deg, #3C2E26, #8B6F47, #D4A574)';
                segment.style.boxShadow = '0 0 15px rgba(212, 165, 116, 0.9), inset 0 0 10px rgba(60, 46, 38, 0.5)';
                segment.style.border = '3px solid #D4A574';
                segment.style.borderRadius = '4px';
                segment.style.zIndex = '100';
                segment.style.transform = 'scaleY(1.2)';
                
                // Add pulsing animation for mutated position
                segment.style.animation = 'mutationGlow 2s infinite alternate, mutationPulse 1.5s infinite';
            } else {
                // Original position highlighting
                segment.style.border = '2px dashed #8B6F47';
                segment.style.opacity = '0.7';
            }
        } else {
            // Apply normal structure styling
            if (structureType === 'H') {
                segment.classList.add('helix');
                segment.style.backgroundColor = '#8B6F47';
            } else if (structureType === 'E') {
                segment.classList.add('sheet');
                segment.style.backgroundColor = '#D4A574';
            } else {
                segment.classList.add('coil');
                segment.style.backgroundColor = '#F8F6F0';
                segment.style.border = '1px solid #A67C52';
            }
        }
        
        // Add amino acid color as top border
        if (i !== mutationPosition || !isMutated) {
            segment.style.borderTop = `4px solid ${color}`;
        }
        
        // Enhanced tooltip for mutation comparison
        const structureName = structureType === 'H' ? 'Alpha Helix' : structureType === 'E' ? 'Beta Sheet' : 'Random Coil';
        const aaName = AMINO_ACID_PROPS[aminoAcid]?.name || 'Unknown';
        const hydrophobic = AMINO_ACID_PROPS[aminoAcid]?.hydrophobic ? 'Hydrophobic' : 'Hydrophilic';
        
        let tooltipText = `Position ${i + 1}: ${aminoAcid} (${aaName})\n${structureName} - ${hydrophobic}`;
        
        if (i === mutationPosition) {
            if (isMutated) {
                tooltipText += '\n🧬 MUTATION SITE - New amino acid';
            } else {
                tooltipText += '\n📍 Original amino acid at mutation position';
            }
        }
        
        segment.setAttribute('data-tooltip', tooltipText);
        
        // Enhanced hover effects
        segment.addEventListener('mouseenter', function() {
            if (i !== mutationPosition || !isMutated) {
                this.style.transform = 'scaleY(1.3)';
                this.style.zIndex = '10';
                this.style.boxShadow = '0 2px 8px rgba(139, 111, 71, 0.6)';
            }
        });
        
        segment.addEventListener('mouseleave', function() {
            if (i !== mutationPosition || !isMutated) {
                this.style.transform = 'scaleY(1)';
                this.style.zIndex = '1';
                this.style.boxShadow = 'none';
            }
        });
        
        // Add click interaction
        segment.onclick = () => {
            showAminoAcidDetails(i + 1, aminoAcid, structureType, color, i === mutationPosition && isMutated);
        };
        
        // Staggered animation for appearance
        segment.style.opacity = '0';
        segment.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            segment.style.transition = 'all 0.4s ease';
            segment.style.opacity = '1';
            segment.style.transform = i === mutationPosition && isMutated ? 'translateY(0) scaleY(1.2)' : 'translateY(0)';
        }, i * 15);
        
        container.appendChild(segment);
    }
    
    // Add informational label
    const labelDiv = document.createElement('div');
    labelDiv.innerHTML = `<small style="color: #8B6F47; margin-top: 5px; display: block; text-align: center;">Length: ${structure.length} residues ${isMutated ? '| 🧬 Mutation highlighted' : '| Original sequence'}</small>`;
    container.parentElement.appendChild(labelDiv);
}

// Enhanced amino acid details with comprehensive educational content
function showAminoAcidDetails(position, aminoAcid, structureType, color, isMutation = false) {
    const structureName = structureType === 'H' ? 'Alpha Helix' : structureType === 'E' ? 'Beta Sheet' : 'Random Coil';
    const aaInfo = AMINO_ACIDS_DATA[aminoAcid] || AMINO_ACID_PROPS[aminoAcid];
    const educationalInfo = getAminoAcidEducationalInfo(aminoAcid);
    
    // Create comprehensive educational modal
    const modal = document.createElement('div');
    const mutationBadge = isMutation ? `<div style="background: #D4A574; color: var(--warm-deep-brown); padding: 6px 12px; border-radius: 15px; font-size: 12px; font-weight: bold; margin-bottom: 15px; animation: mutationGlow 2s infinite alternate;">🧬 MUTATION SITE</div>` : '';
    
    modal.innerHTML = `
        <div style="text-align: center;">
            ${mutationBadge}
            <div style="font-size: 56px; color: ${color}; margin-bottom: 15px; font-weight: bold; text-shadow: 2px 2px 4px rgba(60, 46, 38, 0.3);">${aminoAcid}</div>
            <h3 style="margin: 0 0 20px 0; color: var(--warm-cream); font-size: 24px;">${aaInfo?.name || 'Unknown'}</h3>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px;">
            <div style="background: rgba(139, 111, 71, 0.2); padding: 12px; border-radius: 8px;">
                <strong style="color: var(--warm-muted-orange); font-size: 14px;">📍 Position</strong>
                <p style="margin: 4px 0; color: var(--warm-cream);">Residue ${position}</p>
            </div>
            <div style="background: rgba(139, 111, 71, 0.2); padding: 12px; border-radius: 8px;">
                <strong style="color: var(--warm-muted-orange); font-size: 14px;">🏗️ Structure</strong>
                <p style="margin: 4px 0; color: var(--warm-cream);">${structureName}</p>
            </div>
            <div style="background: rgba(139, 111, 71, 0.2); padding: 12px; border-radius: 8px;">
                <strong style="color: var(--warm-muted-orange); font-size: 14px;">⚖️ Molecular Weight</strong>
                <p style="margin: 4px 0; color: var(--warm-cream);">${aaInfo?.mw} Da</p>
            </div>
            <div style="background: rgba(139, 111, 71, 0.2); padding: 12px; border-radius: 8px;">
                <strong style="color: var(--warm-muted-orange); font-size: 14px;">💧 Properties</strong>
                <p style="margin: 4px 0; color: var(--warm-cream);">${aaInfo?.polarity}, ${aaInfo?.charge}</p>
            </div>
        </div>
        
        ${educationalInfo ? `
        <div style="background: rgba(60, 46, 38, 0.3); padding: 16px; border-radius: 12px; margin-bottom: 16px; border: 1px solid rgba(139, 111, 71, 0.3);">
            <h4 style="margin: 0 0 12px 0; color: var(--warm-muted-orange); font-size: 16px;">📚 Educational Information</h4>
            <p style="margin: 0 0 12px 0; color: var(--warm-cream); line-height: 1.6; font-size: 14px;">${educationalInfo.description}</p>
            <div style="display: grid; grid-template-columns: 1fr; gap: 8px;">
                <div>
                    <strong style="color: var(--warm-muted-orange); font-size: 13px;">🏗️ Structural Role:</strong>
                    <span style="color: var(--warm-cream); font-size: 13px; margin-left: 8px;">${educationalInfo.structuralRole}</span>
                </div>
                <div>
                    <strong style="color: var(--warm-muted-orange); font-size: 13px;">⚙️ Functional Role:</strong>
                    <span style="color: var(--warm-cream); font-size: 13px; margin-left: 8px;">${educationalInfo.functionalRole}</span>
                </div>
            </div>
        </div>
        ` : ''}
        
        ${isMutation ? '<div style="background: rgba(212, 165, 116, 0.2); padding: 12px; border-radius: 8px; margin-bottom: 16px; border: 1px solid #D4A574;"><p style="margin: 0; color: #D4A574; font-weight: bold; text-align: center;">🔬 This position has been mutated! Compare with the original amino acid to understand the impact.</p></div>' : ''}
        
        <div style="text-align: center; margin-top: 20px;">
            <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                    style="background: var(--warm-accent-brown); border: none; padding: 10px 20px; border-radius: 25px; color: var(--warm-cream); cursor: pointer; font-size: 14px; transition: all 0.3s ease;"
                    onmouseover="this.style.background='var(--warm-brown)'" 
                    onmouseout="this.style.background='var(--warm-accent-brown)'">Close</button>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--warm-deep-brown);
        color: var(--warm-cream);
        padding: 32px;
        border-radius: 20px;
        box-shadow: 0 25px 80px rgba(60, 46, 38, 0.7);
        z-index: 1000;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        border: 2px solid ${isMutation ? '#D4A574' : color};
        animation: modalSlideIn 0.4s ease-out;
        ${isMutation ? 'box-shadow: 0 0 40px rgba(212, 165, 116, 0.4), 0 25px 80px rgba(60, 46, 38, 0.7);' : ''}
    `;
    
    document.body.appendChild(modal);
    
    // Auto-remove after longer time for educational content
    setTimeout(() => {
        if (modal.parentElement) {
            modal.remove();
        }
    }, 12000); // Longer time to read educational content
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Add custom animations
    addCustomAnimations();
    
    // Real-time sequence validation
    const sequenceInput = document.getElementById('proteinSequence');
    sequenceInput.addEventListener('input', updateValidationFeedback);
    
    // Initialize amino acid guide
    initializeAminoAcidGuide();
    
    // Add welcome message with example sequence info
    setTimeout(() => {
        showColorfulAlert('🎆 Welcome to the Educational Protein Analysis Tool! Try the example sequences to get started.', 'info');
    }, 1000);
    
    // Initialize with home page
    showPage('home');
    
    // Set initial button states
    document.getElementById('analyzeBtn').disabled = true;
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey || e.metaKey) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const analyzeBtn = document.getElementById('analyzeBtn');
                if (!analyzeBtn.disabled) {
                    analyzeProtein();
                }
            }
        }
    });
});