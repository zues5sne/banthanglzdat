import React, { useState } from 'react';
import { ArrowLeft, Upload, Type, Image, Wand2, Sparkles, Download, Settings, Layers, PaintBucket, Expand, Trash2, Play, RefreshCw } from 'lucide-react';
import { translations } from '../utils/translations';

interface AIToolsPageProps {
  onBack: () => void;
  language: string;
}

export default function AIToolsPage({ onBack, language }: AIToolsPageProps) {
  const [activeTab, setActiveTab] = useState('text-to-image');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const t = translations[language as keyof typeof translations] || translations.en;
  
  const handleGenerate = async () => {
    if (!prompt.trim() && activeTab === 'text-to-image') return;
    if (!uploadedImage && activeTab === 'image-to-image') return;

    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      // Use a random Pexels image for demonstration
      const sampleImages = [
        'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1670977/pexels-photo-1670977.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1036627/pexels-photo-1036627.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800'
      ];
      const randomImage = sampleImages[Math.floor(Math.random() * sampleImages.length)];
      setGeneratedImage(randomImage);
      setIsGenerating(false);
    }, 3000);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'dreamina-generated-image.jpg';
      link.click();
    }
  };

  const editingTools = [
    { name: t.inpaint, icon: <PaintBucket className="w-5 h-5" />, description: t.inpaintDesc },
    { name: t.expand, icon: <Expand className="w-5 h-5" />, description: t.expandDesc },
    { name: t.remove, icon: <Trash2 className="w-5 h-5" />, description: t.removeDesc },
    { name: 'Layers', icon: <Layers className="w-5 h-5" />, description: 'Multi-layer editing' }
  ];

  const promptSuggestions = [
    'A futuristic cityscape at sunset with flying cars',
    'Mystical forest with glowing mushrooms and fairy lights',
    'Portrait of a cyberpunk character with neon hair',
    'Abstract geometric art with vibrant colors',
    'Cute cartoon animal in a magical garden',
    'Steampunk robot in a Victorian setting'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>{t.backToHome}</span>
              </button>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {t.aiStudio}
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-purple-600 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              {/* Tool Tabs */}
              <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab('text-to-image')}
                  className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'text-to-image'
                      ? 'bg-white text-purple-600 shadow-sm'
                      : 'text-gray-600 hover:text-purple-600'
                  }`}
                >
                  <Type className="w-4 h-4" />
                  <span>{t.textToImage}</span>
                </button>
                <button
                  onClick={() => setActiveTab('image-to-image')}
                  className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'image-to-image'
                      ? 'bg-white text-purple-600 shadow-sm'
                      : 'text-gray-600 hover:text-purple-600'
                  }`}
                >
                  <Image className="w-4 h-4" />
                  <span>{t.imageToImage}</span>
                </button>
              </div>

              {/* Text to Image Controls */}
              {activeTab === 'text-to-image' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.describeImage}
                    </label>
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder={language === 'vi' ? 'Một phong cảnh đẹp với núi và hồ lúc hoàng hôn...' : 'A beautiful landscape with mountains and a lake at sunset...'}
                      className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    />
                  </div>

                  {/* Prompt Suggestions */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.quickPrompts}
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {promptSuggestions.slice(0, 3).map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => setPrompt(suggestion)}
                          className="text-left p-2 text-sm text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Image to Image Controls */}
              {activeTab === 'image-to-image' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.uploadSource}
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-400 transition-colors">
                      {uploadedImage ? (
                        <div className="space-y-4">
                          <img
                            src={uploadedImage}
                            alt="Uploaded"
                            className="w-full h-32 object-cover rounded-lg"
                          />
                          <button
                            onClick={() => setUploadedImage(null)}
                            className="text-sm text-red-600 hover:text-red-700"
                          >
                            Remove image
                          </button>
                        </div>
                      ) : (
                        <div>
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600 mb-2">Click to upload or drag and drop</p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="image-upload"
                          />
                          <label
                            htmlFor="image-upload"
                            className="inline-block bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 cursor-pointer transition-colors"
                          >
                            Choose File
                          </label>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.transformationPrompt}
                    </label>
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder={language === 'vi' ? 'Biến đổi hình ảnh này thành tranh màu nước...' : 'Transform this image into a watercolor painting...'}
                      className="w-full h-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={isGenerating || (activeTab === 'text-to-image' && !prompt.trim()) || (activeTab === 'image-to-image' && !uploadedImage)}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>{t.generating}</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    <span>{t.generateImage}</span>
                  </>
                )}
              </button>

              {/* Editing Tools */}
              {generatedImage && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">{t.editingTools}</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {editingTools.map((tool, index) => (
                      <button
                        key={index}
                        className="flex items-center space-x-2 p-2 text-sm text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        title={tool.description}
                      >
                        {tool.icon}
                        <span>{tool.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Canvas */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">{t.canvas}</h2>
                {generatedImage && (
                  <button
                    onClick={handleDownload}
                    className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.download}</span>
                  </button>
                )}
              </div>

              <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center min-h-[400px]">
                {isGenerating ? (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-gray-600 font-medium">{t.creatingMasterpiece}</p>
                    <p className="text-sm text-gray-500 mt-1">{t.mayTakeMoments}</p>
                  </div>
                ) : generatedImage ? (
                  <img
                    src={generatedImage}
                    alt="Generated"
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                ) : (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Image className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500 font-medium">{t.imageWillAppear}</p>
                    <p className="text-sm text-gray-400 mt-1">
                      {activeTab === 'text-to-image' 
                        ? t.enterPromptStart
                        : t.uploadImagePrompt
                      }
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            {generatedImage && (
              <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{t.quickActions}</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
                    <RefreshCw className="w-6 h-6 text-purple-600 mb-2" />
                    <span className="text-sm font-medium text-gray-700">{t.regenerate}</span>
                  </button>
                  <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
                    <Wand2 className="w-6 h-6 text-purple-600 mb-2" />
                    <span className="text-sm font-medium text-gray-700">{t.enhance}</span>
                  </button>
                  <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
                    <Layers className="w-6 h-6 text-purple-600 mb-2" />
                    <span className="text-sm font-medium text-gray-700">{t.addLayer}</span>
                  </button>
                  <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
                    <Play className="w-6 h-6 text-purple-600 mb-2" />
                    <span className="text-sm font-medium text-gray-700">{t.animate}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}