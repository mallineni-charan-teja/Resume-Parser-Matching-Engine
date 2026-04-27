import { useState } from 'react';
import { UploadCloud, File, X, CheckCircle, AlertCircle } from 'lucide-react';

const Upload = () => {
  const [files, setFiles] = [
    useState([])
  ];
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      // Logic to add files would go here (omitted for mockup)
    }
  };

  const simulateUpload = () => {
    setUploadStatus('uploading');
    setTimeout(() => {
      setUploadStatus('success');
    }, 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-3xl mx-auto mt-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Upload Resumes</h2>
        <p className="text-gray-500">Upload PDF or DOCX files to extract candidate data automatically.</p>
      </div>

      <div 
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
          isDragging 
            ? 'border-primary bg-primary/5 scale-[1.02]' 
            : 'border-gray-300 hover:border-primary/50 bg-gray-50/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100">
          <UploadCloud className="text-primary" size={32} />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">Click to upload or drag and drop</h3>
        <p className="text-sm text-gray-500 mb-6">PDF or DOCX (max. 10MB per file)</p>
        
        <label className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-medium cursor-pointer transition-colors shadow-sm">
          Browse Files
          <input type="file" className="hidden" multiple accept=".pdf,.doc,.docx" />
        </label>
      </div>

      {uploadStatus !== 'idle' && (
        <div className="mt-8">
          <h4 className="text-sm font-medium text-gray-700 mb-4">Upload Status</h4>
          
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <File className="text-blue-500" size={24} />
              <div>
                <p className="text-sm font-medium text-gray-900">software_engineer_resume.pdf</p>
                <p className="text-xs text-gray-500">1.2 MB</p>
              </div>
            </div>
            
            {uploadStatus === 'uploading' && (
              <div className="flex items-center gap-3 w-1/3">
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-primary h-1.5 rounded-full w-2/3 animate-pulse"></div>
                </div>
                <span className="text-xs font-medium text-gray-500">66%</span>
              </div>
            )}
            
            {uploadStatus === 'success' && (
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle size={18} />
                <span className="text-sm font-medium">Parsed successfully</span>
              </div>
            )}
          </div>
          
          {uploadStatus === 'idle' && (
            <div className="mt-6 flex justify-end">
              <button 
                onClick={simulateUpload}
                className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-sm"
              >
                Process Resumes
              </button>
            </div>
          )}
        </div>
      )}
      
      {uploadStatus === 'idle' && (
         <div className="mt-6 flex justify-end">
         <button 
           onClick={simulateUpload}
           className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-sm"
         >
           Process Resumes
         </button>
       </div>
      )}
    </div>
  );
};

export default Upload;
