import React, { useState } from 'react';
import { ChevronDown, Globe, Menu, X, Sparkles, Image, Wand2, Layers, Trash2, Expand, PaintBucket, Users, BookOpen, Zap, ArrowRight, Play, Star } from 'lucide-react';
import AIToolsPage from './components/AIToolsPage';
import AuthModal from './components/AuthModal';
import AboutPage from './components/AboutPage';
import { translations } from './utils/translations';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [currentPage, setCurrentPage] = useState('home');
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'signin' | 'signup' }>({
    isOpen: false,
    mode: 'signin'
  });

  const languages = [
    { code: 'en', name: 'English', displayName: 'English' },
    { code: 'vi', name: 'Tiếng Việt', displayName: 'Tiếng Việt' }
  ];

  const t = translations[selectedLanguage as keyof typeof translations] || translations.en;
  const currentLanguageDisplay = languages.find(lang => lang.code === selectedLanguage)?.displayName || 'English';

  const handleLanguageChange = (languageCode: string) => {
    setSelectedLanguage(languageCode);
    setIsLanguageDropdownOpen(false);
  };

  const handleSectionClick = (section: string) => {
    setActiveSection(section);
    setIsMenuOpen(false);
    // Smooth scroll to section
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCreateNow = () => {
    setCurrentPage('ai-tools');
  };

  const handleSignIn = () => {
    setAuthModal({ isOpen: true, mode: 'signin' });
  };

  const handleSignUp = () => {
    setAuthModal({ isOpen: true, mode: 'signup' });
  };

  const handleCloseAuth = () => {
    setAuthModal({ isOpen: false, mode: 'signin' });
  };

  const handleToolClick = (toolName: string) => {
    alert(`Opening ${toolName} tool...`);
  };

  const handleUseCaseClick = (useCase: string) => {
    alert(`Exploring ${useCase} templates...`);
  };

  const handleUsePrompt = (prompt: string) => {
    setCurrentPage('ai-tools');
  };

  const useCases = [
    {
      title: t.characterDesign,
      description: t.characterDesignDesc,
      image: 'https://images.pexels.com/photos/8471841/pexels-photo-8471841.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Sparkles className="w-6 h-6" />
    },
    {
      title: t.fashionBeauty,
      description: t.fashionBeautyDesc,
      image: 'https://images.pexels.com/photos/1036627/pexels-photo-1036627.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Image className="w-6 h-6" />
    },
    {
      title: t.gameAssets,
      description: t.gameAssetsDesc,
      image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: t.marketingAds,
      description: t.marketingAdsDesc,
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Star className="w-6 h-6" />
    },
    {
      title: t.socialMedia,
      description: t.socialMediaDesc,
      image: 'https://images.pexels.com/photos/267371/pexels-photo-267371.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Users className="w-6 h-6" />
    },
    {
      title: t.productDesign,
      description: t.productDesignDesc,
      image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <BookOpen className="w-6 h-6" />
    }
  ];

  const tools = [
    {
      title: t.textToImage,
      description: t.textToImageDesc,
      icon: <Wand2 className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: t.imageToImage,
      description: t.imageToImageDesc,
      icon: <Image className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500'
    }
  ];

  const editingFeatures = [
    {
      name: t.inpaint,
      description: t.inpaintDesc,
      icon: <PaintBucket className="w-6 h-6" />
    },
    {
      name: t.expand,
      description: t.expandDesc,
      icon: <Expand className="w-6 h-6" />
    },
    {
      name: t.remove,
      description: t.removeDesc,
      icon: <Trash2 className="w-6 h-6" />
    }
  ];

  const communityWorks = [
    {
      image: 'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=300',
      prompt: 'Futuristic cityscape at sunset',
      creator: '@AIArtist'
    },
    {
      image: 'https://images.pexels.com/photos/1670977/pexels-photo-1670977.jpeg?auto=compress&cs=tinysrgb&w=300',
      prompt: 'Mystical forest creature',
      creator: '@DigitalDreamer'
    },
    {
      image: 'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg?auto=compress&cs=tinysrgb&w=300',
      prompt: 'Abstract geometric patterns',
      creator: '@CreativeAI'
    }
  ];

  // Show AI Tools Page
  if (currentPage === 'ai-tools') {
    return <AIToolsPage onBack={() => setCurrentPage('home')} language={selectedLanguage} />;
  }

  // Show About Page
  if (currentPage === 'about') {
    return <AboutPage onBack={() => setCurrentPage('home')} language={selectedLanguage} />;
  }

  // Show About Page
  if (currentPage === 'about') {
    return <AboutPage onBack={() => setCurrentPage('home')} language={selectedLanguage} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Dreamina
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => handleSectionClick('tools')}
                className={`font-medium transition-colors ${activeSection === 'tools' ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                {t.tools}
              </button>
              <button 
                onClick={() => handleSectionClick('create')}
                className={`font-medium transition-colors ${activeSection === 'create' ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                {t.create}
              </button>
              <button 
                onClick={() => handleSectionClick('resources')}
                className={`font-medium transition-colors ${activeSection === 'resources' ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                {t.resources}
              </button>
              <button 
                onClick={() => setCurrentPage('about')}
                className={`font-medium transition-colors ${activeSection === 'resources' ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                {t.resources}
              </button>
              <button 
                onClick={() => setCurrentPage('about')}
                className="font-medium text-gray-700 hover:text-purple-600 transition-colors"
              >
                {t.about}
              </button>
            </nav>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              {/* Language Selector */}
              <div className="relative">
                <button 
                  onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-purple-600 transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  <span className="hidden sm:inline">{currentLanguageDisplay}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                {/* Language Dropdown */}
                {isLanguageDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors first:rounded-t-lg last:rounded-b-lg"
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Auth Buttons */}
              <button 
                onClick={handleSignIn}
                className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
              >
                {t.signIn}
              </button>
              <button 
                onClick={handleCreateNow}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105"
              >
                {t.createNow}
              </button>

              {/* Mobile Menu Button */}
              <button 
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => handleSectionClick('tools')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-purple-600"
              >
                {t.tools}
              </button>
              <button 
                onClick={() => handleSectionClick('create')}
                className={`font-medium transition-colors ${activeSection === 'create' ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                {t.create}
              </button>
              <button 
                onClick={() => handleSectionClick('resources')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-purple-600"
              >
                {t.resources}
              </button>
              <button 
                onClick={() => setCurrentPage('about')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-purple-600"
              >
                {t.about}
              </button>
              <button 
                onClick={() => setCurrentPage('about')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-purple-600"
              >
                {t.about}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            {t.heroTitle}{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {t.heroTitleHighlight}
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            {t.heroDescription}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={handleCreateNow}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
            >
              <Play className="w-5 h-5" />
              <span>{t.startCreating}</span>
            </button>
            <button 
              onClick={() => handleSectionClick('community')}
              className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-600 hover:text-white transition-all duration-200"
            >
              {t.viewExamples}
            </button>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="create" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t.endlessCreative}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.endlessCreativeDesc}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                onClick={() => handleUseCaseClick(useCase.title)}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={useCase.image} 
                    alt={useCase.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                      {useCase.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{useCase.title}</h3>
                  </div>
                  <p className="text-gray-600">{useCase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main AI Tools */}
      <section id="tools" className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t.powerfulAITools}
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {t.powerfulAIToolsDesc}
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {tools.map((tool, index) => (
              <div 
                key={index}
                className="bg-gray-800 rounded-xl p-8 hover:bg-gray-750 transition-colors duration-300 cursor-pointer"
                onClick={() => handleToolClick(tool.title)}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${tool.color} rounded-lg flex items-center justify-center mb-6 text-white`}>
                  {tool.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{tool.title}</h3>
                <p className="text-gray-300 mb-6 text-lg leading-relaxed">{tool.description}</p>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToolClick(tool.title);
                  }}
                  className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors"
                >
                  <span className="font-medium">{t.tryItNow}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Editing Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t.advancedCanvas}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.advancedCanvasDesc}
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center space-x-3 mb-8">
                  <Layers className="w-8 h-8 text-purple-600" />
                  <h3 className="text-2xl font-bold text-gray-900">{t.professionalSuite}</h3>
                </div>
                
                <div className="space-y-6">
                  {editingFeatures.map((feature, index) => (
                    <div 
                      key={index} 
                      className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => handleToolClick(feature.name)}
                    >
                      <div className="p-2 bg-purple-100 rounded-lg text-purple-600 flex-shrink-0">
                        {feature.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-1">{feature.name}</h4>
                        <p className="text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Layers className="w-12 h-12 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">
                  {t.combineElements}
                </h4>
                <p className="text-gray-600">
                  {t.combineElementsDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t.getInspired}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.getInspiredDesc}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {communityWorks.map((work, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                onClick={() => handleUsePrompt(work.prompt)}
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={work.image} 
                    alt={work.prompt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <p className="text-gray-900 font-medium mb-2">"{work.prompt}"</p>
                  <p className="text-purple-600 text-sm mb-4">by {work.creator}</p>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUsePrompt(work.prompt);
                    }}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
                  >
                    {t.usePrompt}
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button 
              onClick={() => alert('Opening community gallery...')}
              className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-600 hover:text-white transition-all duration-200"
            >
              {t.exploreMore}
            </button>
          </div>
        </div>
      </section>

      {/* Tools Library */}
      <section id="resources" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t.completeToolkit}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.completeToolkitDesc}
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              'AI Image Generator', 'Style Transfer', 'AI Art Generator', 'Image Upscaler',
              'Logo Maker', 'Avatar Maker', 'Meme Generator', 'Headshot Generator',
              'Photo to Painting', 'Background Remover', 'Color Palette', 'Font Generator'
            ].map((tool, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 text-center group cursor-pointer"
                onClick={() => handleToolClick(tool)}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                  {tool}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold">Dreamina</span>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                {t.footerDesc}
              </p>
              <div className="flex space-x-4">
                <button 
                  onClick={handleCreateNow}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
                >
                  {t.startCreatingFree}
                </button>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">{t.tools}</h3>
              <ul className="space-y-2 text-gray-300">
                <li><button onClick={() => handleToolClick(t.textToImage)} className="hover:text-purple-400 transition-colors">{t.textToImage}</button></li>
                <li><button onClick={() => handleToolClick(t.imageToImage)} className="hover:text-purple-400 transition-colors">{t.imageToImage}</button></li>
                <li><button onClick={() => handleToolClick('AI Upscaler')} className="hover:text-purple-400 transition-colors">AI Upscaler</button></li>
                <li><button onClick={() => handleToolClick('Background Remover')} className="hover:text-purple-400 transition-colors">Background Remover</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">{t.resources}</h3>
              <ul className="space-y-2 text-gray-300">
                <li><button onClick={() => alert('Opening tutorials...')} className="hover:text-purple-400 transition-colors">{t.tutorials}</button></li>
                <li><button onClick={() => handleSectionClick('community')} className="hover:text-purple-400 transition-colors">{t.community}</button></li>
                <li><button onClick={() => alert('Opening blog...')} className="hover:text-purple-400 transition-colors">{t.blog}</button></li>
                <li><button onClick={() => alert('Opening support...')} className="hover:text-purple-400 transition-colors">{t.support}</button></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>{t.footerCopyright}</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModal.isOpen}
        onClose={handleCloseAuth}
        initialMode={authModal.mode}
        language={selectedLanguage}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModal.isOpen}
        onClose={handleCloseAuth}
        initialMode={authModal.mode}
        language={selectedLanguage}
      />
    </div>
  );
}

export default App;