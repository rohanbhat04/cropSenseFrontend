import React, { useState } from 'react';
import { Upload, FileText, Leaf, ArrowLeft, Info, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { analyzePDF, analyzeManualData } from '../services/api';

export default function SoilInputForm() {
  const [mode, setMode] = useState('options'); // options, upload, manual
  const navigate = useNavigate();

  return (
    <>
      {mode === 'options' && <OptionsView onSelectMode={setMode} />}
      {mode === 'upload' && <UploadView onBack={() => setMode('options')} navigate={navigate} />}
      {mode === 'manual' && <ManualEntryView onBack={() => setMode('options')} navigate={navigate} />}
    </>
  );
}

function OptionsView({ onSelectMode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-green-600 p-3 rounded-2xl">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">CropSense</h1>
              <p className="text-green-600 font-medium">AI-Powered Soil Analysis Platform</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Soil Input Form</h2>
          <p className="text-green-600 text-lg mb-8">Upload your soil test report or enter parameters manually</p>

          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={() => onSelectMode('upload')}
              className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8 hover:border-green-400 hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="bg-green-600 p-4 rounded-xl">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <ChevronRight className="w-6 h-6 text-green-600 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Upload Soil Report</h3>
              <p className="text-green-600 mb-4">Upload your PDF soil test report from any Indian laboratory</p>
              <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                PDF Format
              </span>
            </button>

            <button
              onClick={() => onSelectMode('manual')}
              className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8 hover:border-green-400 hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="bg-green-600 p-4 rounded-xl">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <ChevronRight className="w-6 h-6 text-green-600 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Manual Data Entry</h3>
              <p className="text-green-600 mb-4">Enter soil parameters manually from your test report</p>
              <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                Custom Input
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-green-600">
          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
          <p className="text-sm">Supports soil tests from all major Indian laboratories</p>
        </div>
      </div>
    </div>
  );
}

function UploadView({ onBack, navigate }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
    } else if (file) {
      alert('Only PDF files are accepted.');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
    } else if (file) {
      alert('Only PDF files are accepted.');
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    try {
      const response = await analyzePDF(selectedFile);
      // Store results and navigate
      localStorage.setItem('soilAnalysisResults', JSON.stringify(response));
      navigate('/results');
    } catch (error) {
      console.error('Error analyzing PDF:', error);
      alert('Error analyzing soil report. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-green-600 p-3 rounded-2xl">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">CropSense</h1>
              <p className="text-green-600 font-medium">AI-Powered Soil Analysis Platform</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Soil Input Form</h2>
          <p className="text-green-600 mb-6">Upload your soil test report or enter parameters manually</p>

          <button
            onClick={onBack}
            className="flex items-center gap-2 text-green-600 hover:text-green-700 mb-6 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to options
          </button>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Upload Soil Test Report</h3>

            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                isDragging ? 'border-green-500 bg-green-50' : 'border-green-300 bg-white'
              }`}
            >
              <div className="flex flex-col items-center">
                <div className="bg-green-100 p-4 rounded-full mb-4">
                  <Upload className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-gray-700 mb-2">
                  {selectedFile ? selectedFile.name : 'Drop your PDF here or click to browse'}
                </p>
                <p className="text-sm text-green-600 mb-4">Accepted formats: PDF (Max size: 10MB)</p>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 cursor-pointer font-medium transition-colors"
                >
                  Select File
                </label>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">Supported Laboratories</p>
              <div className="flex flex-wrap gap-2">
                {['State Agricultural Universities', 'ICAR Institutes', 'Krishi Vigyan Kendras', 'Private Laboratories', 'Soil Health Card Labs'].map((lab) => (
                  <span key={lab} className="bg-white px-3 py-1 rounded-lg text-sm text-gray-700 border border-green-200">
                    {lab}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!selectedFile || isAnalyzing}
            className={`w-full py-4 rounded-lg font-semibold transition-colors ${
              selectedFile && !isAnalyzing
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Soil Report'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ManualEntryView({ onBack, navigate }) {
  const [formData, setFormData] = useState({
    ph: '',
    ec: '',
    oc: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    sulphur: '',
    zinc: '',
    boron: '',
    iron: '',
    manganese: '',
    copper: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleChange = (field, value) => {
    // allow empty or numeric values only
    if (value === '' || /^-?\d*\.?\d*$/.test(value)) {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const sanitizeNumeric = (val) => {
    if (val === '') return null;
    const num = Number(val);
    return Number.isFinite(num) ? num : null;
  };

  const isFormValid = () => {
    // At minimum require pH and one macronutrient (N/P/K) or OC
    const { ph, nitrogen, phosphorus, potassium, oc } = formData;
    const phNum = sanitizeNumeric(ph);
    const hasMac = sanitizeNumeric(nitrogen) !== null || sanitizeNumeric(phosphorus) !== null || sanitizeNumeric(potassium) !== null;
    return phNum !== null && !Number.isNaN(phNum) && (hasMac || sanitizeNumeric(oc) !== null);
  };

  const handleAnalyze = async () => {
    if (!isFormValid()) {
      alert('Please provide pH and at least one macronutrient (N, P, or K) or Organic Carbon (OC).');
      return;
    }

    setIsAnalyzing(true);
    try {
      // Prepare payload: convert numeric strings to numbers or omit nulls
      const payload = {};
      Object.entries(formData).forEach(([k, v]) => {
        const n = sanitizeNumeric(v);
        if (n !== null) payload[k] = n;
      });

      const response = await analyzeManualData(payload);
      localStorage.setItem('soilAnalysisResults', JSON.stringify(response));
      navigate('/results');
    } catch (error) {
      console.error('Error analyzing data:', error);
      alert('Error analyzing soil parameters. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setFormData({
      ph: '',
      ec: '',
      oc: '',
      nitrogen: '',
      phosphorus: '',
      potassium: '',
      sulphur: '',
      zinc: '',
      boron: '',
      iron: '',
      manganese: '',
      copper: ''
    });
  };

  const fillExample = () => {
    setFormData({
      ph: '7.2',
      ec: '0.45',
      oc: '0.55',
      nitrogen: '245',
      phosphorus: '18.5',
      potassium: '210',
      sulphur: '12.5',
      zinc: '0.8',
      boron: '0.5',
      iron: '6.5',
      manganese: '3.2',
      copper: '0.4'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-green-600 p-3 rounded-2xl">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">CropSense</h1>
              <p className="text-green-600 font-medium">AI-Powered Soil Analysis Platform</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Soil Input Form</h2>
          <p className="text-green-600 mb-6">Upload your soil test report or enter parameters manually</p>

          <button
            onClick={onBack}
            className="flex items-center gap-2 text-green-600 hover:text-green-700 mb-6 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to options
          </button>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Manual Soil Parameter Entry</h3>
            <p className="text-green-600 text-sm mb-6">Enter the values from your soil test report</p>

            {/* Basic Soil Properties */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <h4 className="font-semibold text-gray-800">Basic Soil Properties</h4>
                <Info className="w-4 h-4 text-green-600" />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">pH Level</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    step="0.1"
                    placeholder="e.g., 7.5"
                    value={formData.ph}
                    onChange={(e) => handleChange('ph', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Range: 4.0 - 9.0</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Electrical Conductivity (EC)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    step="0.01"
                    placeholder="e.g., 0.45"
                    value={formData.ec}
                    onChange={(e) => handleChange('ec', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: dS/m</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Organic Carbon (OC)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    step="0.01"
                    placeholder="e.g., 0.55"
                    value={formData.oc}
                    onChange={(e) => handleChange('oc', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: %</p>
                </div>
              </div>
            </div>

            {/* Macronutrients */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <h4 className="font-semibold text-gray-800">Macronutrients (NPK + S)</h4>
                <Info className="w-4 h-4 text-green-600" />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Available Nitrogen (N)</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="e.g., 245"
                    value={formData.nitrogen}
                    onChange={(e) => handleChange('nitrogen', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: kg/ha</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Available Phosphorus (P)</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="e.g., 18.5"
                    value={formData.phosphorus}
                    onChange={(e) => handleChange('phosphorus', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: kg/ha</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Available Potassium (K)</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="e.g., 210"
                    value={formData.potassium}
                    onChange={(e) => handleChange('potassium', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: kg/ha</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Available Sulphur (S)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g., 12.5"
                    value={formData.sulphur}
                    onChange={(e) => handleChange('sulphur', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: ppm</p>
                </div>
              </div>
            </div>

            {/* Micronutrients */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h4 className="font-semibold text-gray-800">Micronutrients</h4>
                <Info className="w-4 h-4 text-green-600" />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Zinc (Zn)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g., 0.8"
                    value={formData.zinc}
                    onChange={(e) => handleChange('zinc', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: ppm</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Boron (B)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g., 0.5"
                    value={formData.boron}
                    onChange={(e) => handleChange('boron', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: ppm</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Iron (Fe)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g., 6.5"
                    value={formData.iron}
                    onChange={(e) => handleChange('iron', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: ppm</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Manganese (Mn)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g., 3.2"
                    value={formData.manganese}
                    onChange={(e) => handleChange('manganese', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: ppm</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Copper (Cu)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g., 0.4"
                    value={formData.copper}
                    onChange={(e) => handleChange('copper', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-green-600 mt-1">Unit: ppm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col md:flex-row gap-4">
            <button
              onClick={handleAnalyze}
              disabled={!isFormValid() || isAnalyzing}
              className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                isFormValid() && !isAnalyzing ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Soil Parameters'}
            </button>

            <button
              onClick={fillExample}
              type="button"
              className="py-3 rounded-lg font-semibold border border-green-600 text-green-600 hover:bg-green-50"
            >
              Fill Example
            </button>

            <button
              onClick={handleClear}
              type="button"
              className="py-3 rounded-lg font-semibold bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            >
              Clear
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            Tip: Provide pH and at least one macronutrient (N/P/K) or Organic Carbon (OC) for best recommendations.
          </p>
        </div>
      </div>
    </div>
  );
}
