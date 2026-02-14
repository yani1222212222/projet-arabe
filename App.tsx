
import React, { useState, useRef } from 'react';
import { 
  Bird, 
  Heart, 
  ShieldCheck, 
  Globe, 
  Users, 
  Award, 
  Info, 
  MessageSquare,
  Sparkles,
  BookOpen,
  AlertTriangle,
  Volume2,
  VolumeX,
  ScrollText,
  Handshake,
  Feather,
  Leaf,
  Wind,
  Droplets,
  Moon,
  Medal,
  Flag,
  History,
  Scale,
  ChevronDown,
  ChevronUp,
  Library,
  Book,
  Hand,
  Anchor
} from 'lucide-react';
import { SectionType, PeaceFigure } from './types';
import { getPeaceInsight, generateSpeech, playAudio } from './services/geminiService';

const PEACE_FIGURES: PeaceFigure[] = [
  {
    id: 'nelson-mandela',
    name: 'نيلسون مانديلا',
    country: 'جنوب إفريقيا',
    description: 'زعيم علمنا أن التسامح قوة، وأن المصالحة هي الجسر الوحيد لمستقبل آمن. قضى 27 عاماً في السجن من أجل العدالة والمساواة، وخرج ليقود بلاده نحو الوئام دون انتقام، مؤسساً لجنة الحقيقة والمصالحة.',
    image: 'data:image/jpeg;base64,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',
    keyWork: 'روح التسامح والمصالحة الوطنية'
  },
  {
    id: 'mahatma-gandhi',
    name: 'مهاتما غاندي',
    country: 'الهند',
    description: 'روح عظيمة أثبتت أن الهدوء واللاعنف أقوى من أعتى الجيوش. قاد الهند إلى الاستقلال عبر العصيان المدني السلمي ومسيرة الملح، مؤكداً أن "العين بالعين تجعل العالم كله أعمى".',
    image: 'data:image/jpeg;base64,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',
    keyWork: 'فلسفة اللاعنف (ساتياغراها)'
  },
  {
    id: 'martin-luther-king',
    name: 'مارتن لوثر كينغ',
    country: 'أمريكا',
    description: 'صاحب الرؤيا التي جمعت القلوب تحت سقف المساواة والعدل. كرس حياته لإنهاء التمييز العنصري سلمياً، وحلم بيوم يُقاس فيه البشر بجوهر شخصياتهم لا بلون بشرتهم.',
    image: 'data:image/jpeg;base64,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',
    keyWork: 'النضال من أجل الحقوق المدنية'
  }
];

const PEACE_NARRATIVES = [
  {
    title: 'قصة نوح عليه السلام',
    summary: 'بداية الأمان والعهد الجديد مع غصن الزيتون والحمامة.',
    content: 'بعد الطوفان العظيم، أرسل نبي الله نوح عليه السلام حمامة لتستطلع الأرض. غابت الحمامة ثم عادت وهي تحمل في منقارها غصن زيتون أخضر، فكانت تلك البشرى بانتهاء غضب الأمواج وبدء عهد جديد من السلام والأمان على اليابسة. ومن هنا صار الغصن والحمامة رمزاً أبدياً للسكينة والصلح.'
  },
  {
    title: 'هدنة الكريسماس (1914)',
    summary: 'حين أسكتت تراتيل العيد دوي المدافع في الحرب العالمية الأولى.',
    content: 'في ليلة باردة وسط جحيم الخنادق، توقف إطلاق النار فجأة. خرج الجنود الألمان والبريطانيون من خنادقهم، ليس للقتال بل للمصافحة وتبادل الهدايا البسيطة ولعب كرة القدم. كانت لحظة خاطفة أثبتت أن الإنسانية أقوى من أوامر الحروب، وأن السلام يسكن في أعماق كل قلب.'
  },
  {
    title: 'الطفل وبائع السلام',
    summary: 'رؤية السلام كبذرة تُزرع وليست بضاعة تُشترى.',
    content: 'يُحكى أن طفلاً دخل متجراً قديماً وسأل البائع: "هل تبيع السلام؟". ابتسم البائع العجوز وقال: "نحن لا نبيع الثمار الجاهزة هنا يا بني، نحن نبيع البذور فقط". السلام لا يُشترى جاهزاً، بل هو بذرة من المحبة والعدل نزرعها في قلوبنا ونرعاها كل يوم بأفعالنا لتكبر وتظلل العالم.'
  }
];

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionType>(SectionType.INTRO);
  const [expandedFigureId, setExpandedFigureId] = useState<string | null>(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNarrating, setIsNarrating] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const stopNarration = () => {
    if (currentSourceRef.current) {
      currentSourceRef.current.stop();
      currentSourceRef.current = null;
    }
    setIsNarrating(false);
  };

  const handleNarration = async (text: string) => {
    if (isNarrating) {
      stopNarration();
      return;
    }

    setIsNarrating(true);
    const audioData = await generateSpeech(text);
    if (audioData) {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const source = await playAudio(audioData, audioContextRef.current);
      currentSourceRef.current = source;
      source.onended = () => setIsNarrating(false);
    } else {
      setIsNarrating(false);
    }
  };

  const NavItem: React.FC<{ type: SectionType; icon: React.ReactNode; label: string }> = ({ type, icon, label }) => (
    <button
      onClick={() => {
        setActiveSection(type);
        setIsSidebarOpen(false);
        stopNarration();
      }}
      className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-2xl transition-all duration-300 ${
        activeSection === type 
          ? 'bg-white text-[#2d6a4f] shadow-md border border-[#c5a059]/20 font-bold scale-[1.01]' 
          : 'text-slate-500 hover:bg-white/40 opacity-70 hover:opacity-100'
      }`}
    >
      <div className={`${activeSection === type ? 'text-[#c5a059]' : 'text-slate-400'}`}>
        {React.cloneElement(icon as React.ReactElement, { size: 18 })}
      </div>
      <span className="manuscript-font text-lg">{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col md:flex-row min-h-screen peace-gradient relative overflow-hidden">
      <div className="absolute inset-0 nature-pattern pointer-events-none opacity-10"></div>
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-3 bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-[#c5a059]/10">
        <div className="flex items-center gap-2">
          <Bird className="text-[#c5a059] w-6 h-6" />
          <h1 className="text-xl font-bold text-[#2d6a4f] manuscript-font">سفير السلام</h1>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-[#c5a059]">
          <ScrollText size={24} />
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 right-0 z-[70] w-64 bg-[#fffbeb]/95 backdrop-blur-3xl border-l border-[#c5a059]/10 shadow-xl transition-transform duration-500 transform md:translate-x-0 md:relative
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 h-full flex flex-col">
          <div className="hidden md:flex flex-col items-center mb-8 cursor-pointer" onClick={() => setActiveSection(SectionType.INTRO)}>
            <div className="w-20 h-20 rounded-full bg-[#fdfaf1] border-2 border-[#84a98c]/20 flex items-center justify-center shadow-md relative hover:border-[#c5a059]/30 transition-all">
              <Bird className="text-white fill-white drop-shadow-sm" size={40} strokeWidth={1} />
              <Leaf className="text-[#84a98c] absolute -bottom-1 -right-3 rotate-[20deg]" size={24} />
            </div>
            <h1 className="mt-3 text-xl font-bold text-[#2d6a4f] manuscript-font">سفير السلام</h1>
          </div>

          <nav className="space-y-1 flex-grow overflow-y-auto custom-scrollbar">
            <NavItem type={SectionType.INTRO} icon={<Wind />} label="استهلال السلام" />
            <NavItem type={SectionType.DEFINITION} icon={<ShieldCheck />} label="جواهر السكينة" />
            <NavItem type={SectionType.RELIGION} icon={<BookOpen />} label="هدي السماء" />
            <NavItem type={SectionType.SYMBOLS} icon={<Moon />} label="رموز السلام" />
            <NavItem type={SectionType.FIGURES} icon={<Users />} label="رسل المحبة" />
            <NavItem type={SectionType.NARRATIVES} icon={<Library />} label="حكايات السلام" />
            <NavItem type={SectionType.ABSENT_PEACE} icon={<AlertTriangle />} label="صبر فلسطين" />
            <NavItem type={SectionType.GEMINI} icon={<Sparkles />} label="محراب الحكيم AI" />
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8 lg:p-12 overflow-y-auto max-w-5xl mx-auto w-full relative z-10 pt-4 md:pt-12">
        
        {/* Narrator FAB */}
        <button 
          onClick={() => {
            const currentContent = document.getElementById('section-content')?.innerText || "";
            handleNarration(currentContent);
          }}
          className={`fixed top-4 left-4 z-[60] p-3 rounded-full shadow-lg transition-all flex items-center gap-2 backdrop-blur-md border ${
            isNarrating ? 'bg-red-500 border-red-200 text-white narration-pulse' : 'bg-white/90 border-[#c5a059]/30 text-[#c5a059]'
          }`}
        >
          {isNarrating ? <VolumeX size={20} /> : <Volume2 size={20} />}
          <span className="hidden lg:inline font-bold manuscript-font text-sm">صوت الحكيم</span>
        </button>

        <div id="section-content">
          {activeSection === SectionType.INTRO && (
            <section className="animate-fadeIn space-y-10">
              <div className="relative manuscript-border p-3 bg-white/30 rounded-[40px] shadow-xl overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1200&h=600&auto=format&fit=crop" alt="Serene Morning" className="w-full h-[300px] md:h-[400px] object-cover rounded-[30px]" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#1b4332]/70 via-transparent to-transparent flex flex-col items-center justify-end text-center p-8">
                   <h2 className="text-3xl md:text-5xl font-bold text-white mb-3 manuscript-font">رسالة السكينة</h2>
                   <p className="text-lg md:text-xl text-white/95 max-w-2xl font-medium italic">
                     "منذ فجر التاريخ والإنسان يسعى إلى تحقيق السلام وإلى أن يعيش في أمن وطمأنينة بعيدا عن الحروب. فالسلام ليس مجرد غياب الحرب بل هو مجهود المحبة والعدل بين البشر."
                   </p>
                 </div>
              </div>
            </section>
          )}

          {activeSection === SectionType.DEFINITION && (
            <section className="animate-fadeIn space-y-12">
              <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d6a4f] manuscript-font">ماهية السلم وأهميته</h2>
                <p className="text-slate-500 text-lg italic">تعريف السلام، أهدافه، وعوائق تحقيقه</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[40px] border border-[#84a98c]/20 shadow-lg relative group overflow-hidden">
                  <div className="absolute -top-6 -right-6 text-[#84a98c]/10"><Anchor size={120} /></div>
                  <h3 className="text-2xl font-bold text-[#2d6a4f] manuscript-font mb-4 flex items-center gap-3">
                    <ShieldCheck className="text-[#c5a059]" /> تعريف السلم
                  </h3>
                  <p className="text-slate-600 text-lg italic leading-relaxed">
                    السلم هو الأمان التام، وحفظ كرامة الإنسان، والعمل الدؤوب لتحقيق احترام الآخرين، والتمسك الراسخ بالعدل والمساواة بين جميع البشر دون استثناء.
                  </p>
                </div>

                <div className="bg-white p-8 rounded-[40px] border border-[#84a98c]/20 shadow-lg relative group overflow-hidden">
                  <div className="absolute -top-6 -right-6 text-[#84a98c]/10"><Handshake size={120} /></div>
                  <h3 className="text-2xl font-bold text-[#2d6a4f] manuscript-font mb-4 flex items-center gap-3">
                    <Award className="text-[#c5a059]" /> أهمية السلام
                  </h3>
                  <ul className="space-y-3 text-slate-600 text-lg italic leading-relaxed">
                    <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#c5a059]" /> تحقيق الأمن والنظام والاستقرار.</li>
                    <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#c5a059]" /> إرساء قيم المساواة بين الأفراد والشعوب.</li>
                    <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#c5a059]" /> تمهيد الطريق للتنمية والازدهار الحضاري.</li>
                  </ul>
                </div>

                <div className="md:col-span-2 bg-red-50 p-8 rounded-[40px] border border-red-100 shadow-md relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-5"><AlertTriangle size={150} /></div>
                   <h3 className="text-2xl font-bold text-red-800 manuscript-font mb-4">عوائق تحقيق السلام</h3>
                   <div className="flex flex-col md:flex-row gap-8 items-center">
                     <p className="text-red-700/80 text-lg italic flex-grow">
                       أكبر عائق يواجه البشرية في طريق السلم هو <span className="font-bold underline">الفقر والتفاوت الطبقي</span>. حين يغيب العدل الاقتصادي، تشتعل نيران الحقد والنزاعات، مما يجعل سد الفجوات المادية شرطاً أساسياً للسلام العالمي.
                     </p>
                     <div className="bg-red-200/30 p-4 rounded-full"><Hand size={40} className="text-red-400" /></div>
                   </div>
                </div>
              </div>
            </section>
          )}

          {activeSection === SectionType.RELIGION && (
            <section className="animate-fadeIn space-y-12">
              <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d6a4f] manuscript-font">الإسلام دين السلام</h2>
                <p className="text-slate-500 text-lg italic">قيم السلم في القرآن والسنة</p>
              </div>
              <div className="max-w-3xl mx-auto space-y-8">
                <div className="bg-white/80 p-10 rounded-[50px] border-2 border-[#c5a059]/20 shadow-xl text-center relative overflow-hidden">
                  <div className="absolute inset-0 nature-pattern opacity-10" />
                  <p className="text-3xl font-serif text-[#2d6a4f] mb-6 leading-loose">
                    "وَإِن جَنَحُوا لِلسَّلْمِ فَاجْنَحْ لَهَا وَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّهُ هُوَ السَّمِيعُ الْعَلِيمُ"
                  </p>
                  <p className="text-[#c5a059] font-bold text-lg italic">— سورة الأنفال، الآية 61</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[#2d6a4f]/5 p-6 rounded-[30px] border border-[#2d6a4f]/10">
                    <h4 className="text-xl font-bold text-[#2d6a4f] mb-3">الدعوة للسلم</h4>
                    <p className="text-slate-600 italic">حث الإسلام على حقن الدماء وتفضيل الصلح والمهادنة متى ما كانت سبيلاً لحفظ الأرواح والكرامة.</p>
                  </div>
                  <div className="bg-[#2d6a4f]/5 p-6 rounded-[30px] border border-[#2d6a4f]/10">
                    <h4 className="text-xl font-bold text-[#2d6a4f] mb-3">التحية هي السلام</h4>
                    <p className="text-slate-600 italic">جعل الإسلام تحية المسلمين لبعضهم هي "السلام عليكم"، لتكون السكينة هي أول ما يُنطق به في اللقاء.</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeSection === SectionType.SYMBOLS && (
            <section className="animate-fadeIn space-y-12">
              <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d6a4f] manuscript-font">آيات السلام</h2>
                <p className="text-slate-500 text-lg italic">رموز توارثتها البشرية لتعزيز الأمان</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div onClick={() => handleNarration("الحمامة البيضاء وغصن الزيتون هما رمزان يعودان لقصة نوح عليه السلام، يمثلان نهاية العواصف وبداية عهد جديد من الأمان والصلح على الأرض.")} className="bg-white p-8 rounded-[40px] border border-[#84a98c]/10 shadow-lg hover:shadow-xl transition-all group cursor-pointer text-center">
                  <div className="w-full h-56 bg-[#fdfaf1] rounded-[30px] flex items-center justify-center mb-6 overflow-hidden border border-[#c5a059]/10 shadow-inner">
                    <Bird className="text-[#c5a059] group-hover:scale-110 transition-transform" size={100} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#2d6a4f] manuscript-font">الحمامة وغصن الزيتون</h3>
                </div>
                <div onClick={() => handleNarration("جائزة نوبل للسلام هي أرفع وسام عالمي يمنح للشخصيات والمنظمات التي تبذل جهوداً استثنائية لنشر السلم.")} className="bg-white p-8 rounded-[40px] border border-[#84a98c]/10 shadow-lg hover:shadow-xl transition-all group cursor-pointer text-center">
                  <div className="w-full h-56 bg-[#2d6a4f]/5 rounded-[30px] flex items-center justify-center mb-6 overflow-hidden border border-[#c5a059]/10 shadow-inner">
                    <Medal className="text-[#c5a059] group-hover:rotate-12 transition-transform" size={100} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#2d6a4f] manuscript-font">جائزة نوبل للسلام</h3>
                </div>
              </div>
            </section>
          )}

          {activeSection === SectionType.FIGURES && (
            <section className="animate-fadeIn space-y-12">
              <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d6a4f] manuscript-font">رسل المحبة</h2>
                <p className="text-slate-500 text-lg italic">شخصيات عالمية صنعت التغيير بالسلام</p>
              </div>
              <div className="space-y-6">
                {PEACE_FIGURES.map((figure) => (
                  <div key={figure.id} className="bg-white/90 rounded-[35px] border border-[#c5a059]/20 shadow-md overflow-hidden transition-all">
                    <div className="p-6 flex items-center gap-6 cursor-pointer hover:bg-[#fdfaf1]" onClick={() => setExpandedFigureId(expandedFigureId === figure.id ? null : figure.id)}>
                      <img src={figure.image} alt={figure.name} className="w-16 h-16 rounded-xl object-cover shadow-sm" />
                      <div className="flex-grow">
                        <h4 className="text-xl font-bold text-[#2d6a4f] manuscript-font">{figure.name}</h4>
                        <p className="text-[#c5a059] text-xs font-bold">{figure.country}</p>
                      </div>
                      {expandedFigureId === figure.id ? <ChevronUp size={20} className="text-[#c5a059]" /> : <ChevronDown size={20} className="text-[#c5a059]" />}
                    </div>
                    {expandedFigureId === figure.id && (
                      <div className="p-8 bg-[#fdfaf1]/50 border-t border-[#c5a059]/10 animate-slideUp">
                        <p className="text-slate-600 text-lg leading-relaxed italic mb-4">{figure.description}</p>
                        <div className="flex items-center gap-3 text-[#2d6a4f] font-bold"><Award size={18} /><span>الإنجاز: {figure.keyWork}</span></div>
                        <button onClick={(e) => { e.stopPropagation(); handleNarration(figure.description); }} className="mt-6 flex items-center gap-2 text-[#c5a059] hover:underline text-sm font-bold"><Volume2 size={16} /> استمع للحكاية</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeSection === SectionType.NARRATIVES && (
            <section className="animate-fadeIn space-y-12">
              <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d6a4f] manuscript-font">حكايات السلام</h2>
                <p className="text-slate-500 text-lg italic">تجارب وقصص من التاريخ والوجدان</p>
              </div>
              <div className="grid grid-cols-1 gap-8">
                {PEACE_NARRATIVES.map((story, i) => (
                  <div key={i} className="bg-white/70 backdrop-blur-md p-10 rounded-[50px] border border-[#84a98c]/20 shadow-xl relative overflow-hidden group">
                    <Book className="absolute -top-10 -left-10 text-[#84a98c] opacity-5 group-hover:rotate-12 transition-transform duration-1000" size={150} />
                    <h3 className="text-3xl font-bold text-[#2d6a4f] manuscript-font mb-4">{story.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-xl font-medium italic mb-8">{story.content}</p>
                    <button onClick={() => handleNarration(story.content)} className="flex items-center gap-3 bg-[#2d6a4f] text-white px-8 py-3 rounded-full hover:bg-[#1b4332] transition-all shadow-lg"><Volume2 size={24} /> استمع للحكاية</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeSection === SectionType.ABSENT_PEACE && (
            <section className="animate-fadeIn space-y-10">
              <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d6a4f] manuscript-font">فلسطين: ملحمة الصمود</h2>
                <div className="flex justify-center gap-1.5"><div className="w-12 h-1 bg-red-600"></div><div className="w-12 h-1 bg-green-600"></div><div className="w-12 h-1 bg-black"></div></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="space-y-6">
                  <div className="bg-white/90 p-8 rounded-[40px] border border-[#84a98c]/20 shadow-lg">
                    <h4 className="text-2xl font-bold manuscript-font mb-4 flex items-center gap-2"><History size={24} className="text-[#c5a059]" /> جذور الصراع</h4>
                    <p className="text-slate-600 text-lg italic leading-relaxed">تعود المأساة للنكبة عام 1948، وتهجير مئات الآلاف من الفلسطينيين من مدنهم وقراهم. السلام في فلسطين ليس مجرد غياب الحرب، بل هو استرداد الحقوق المسلوبة.</p>
                  </div>
                </div>
                <div className="rounded-[40px] overflow-hidden shadow-2xl">
                  <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUSEhIVFRUVFRcVFRUYFhgVFxUYFxcYFxcVFxUYHSggGBolHRUXITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGBAQGi0dHR0tLS0rKy0tLS0tKystLS0tLS0tKy0tLS0tLSstLS0tLTUuLS0xNy0rLS03LTU3LS0rN//AABEIALcBEwMBIgACEQEDEQH/xAAcAAACAwEBAQEAAAAAAAAAAAAAAgEDBAcFBgj/xABBEAACAQIDAwYLBQgCAwAAAAAAAQIDEQQhMUFRYQYScZLS8AUHEyJTgZGhsdHTFjKiweEUF0JDUlRyo2KTMzTC/8QAGwEBAAIDAQEAAAAAAAAAAAAAAAECAwQGBQf/xAAsEQACAgECBgEDBAMBAAAAAAAAAQIRAwQhBRITMUFRFHHR4WGBobEiI/AG/9oADAMBAAIRAxEAPwDmvhbwUql5Qyn7pdO58T5mpBxbTVmtUz7F1DF4Qwkaq3SWj/J8DVx5Gtn2Op4lw6GZvJi2l5Xv8nzIFlei4NxkrNd7lZtHLtNOmAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPsVTLI0i9RQx51n0eOBLuYsXgI1I2kuhrVHy+OwUqUrSWWx7H33H2bkUYmipx5sldd80ZMeVx+h53EeGY9QuaG0159/U+KA3eEfB0qT3x2S/J8TCbiaatHG5cU8UnCapoAACTGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH3ZNhlEHJHmn07l9i80ZREnWSKniRTKPJCPcvlTTTTSaeqeh8x4X8E+TvKGcPfH5rie/wCUbBGSEnBnn67TYtXCmqa7PyvwfFAe34S8DvOdNdMfzXyPFNyMlJWjjNTpcmnnyzX5IAALGuAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB9vUrmaVRsFC5dTpGhsjv255GVRTZbTpl8KY5WzPDBW7KuYMoDJoR1SDK1FdyxJHjeGPBKlecLKW1bJfJnpudyJMvFuLtGtqsOLUY+Sa/H0PiZRayeTIPpPCOAU89Jf1b+k9PBeLTEVYRqU6+GlGWjUpvTf5mRuQmpI4nWaOemlT3XhnxAHQqfijxktKuH60+wFLxR4yV7VcPk7W51TsFzTOegdFl4nsata2H61TsFlPxM456VsN1qn0wDmwHTF4k8f6bC9ep9MVeJbHemwvXqfTAOagdMfiUx/psL16n0xP3MY7NeWw193PqfTAObAdBl4osclfymHdtinO/vpjw8T+NcecquHt/nPsAHOwOjrxNY70uG69T6Yr8TuO08thuvU+mAc6A6N+5vHbKuG69T6ZD8T2O9Lh+tU+mAc6A+/n4pcav5mH61T6ZU/FbjPSYfrVPpgHwoH3C8WGL9Lh+vLsFtPxU4x/wA3D9efYAPggOhfuhxuyrhuvPscBl4ncd6bC/8AZU+mAc7A6QvEzjvTYbr1Ppk/uXx/pcN16n0wDmwHSf3MY/0uG69T6ZU/E9jr28rhuvU+mAc7A+/l4psYsvK4br1PpkAFUYDohETeR5p9LVJWM5lU6gkplbmWowTzDOYs2KkPGJJgtyF59iXWLFAPJi0W5Z+Cpu57HJvw3Uws7x86Dfn028pcV/TLiebGmOhzV2Ilp45E1kVpnZ/A/hCnXgqtGV1tTfnRf9Mlsfx2HoeTs/KR2/fW9b7cNfacW8E+FauHqeUpSs9qavGS/pktqOq8m+UVPExUoWjJffpvWDtrrnF7H6sjax5ebZ9zluIcMlpnzx3h/X1Po3RTV1Z9+krUHF3Vr8SKEuY7JZP7vDW8fVs4dBfz1tMp5QQrJZv4PISUnrqn0jzSVxObbvv9QBHlmnnpvvwHazunuKJxstrV1pbLIbD1tjv6wCuurSdtHbYvWjLzXF3TWazXtPQqRutdLFfkuPxAKcNiE+jRrc+g0zz799hlq4ez5yyay11RZSrcE1b2euyyAHVu9/mV1fV7DRdPX46lFWlvXx3gGKulwt7DHUg3tXtXfabpq2t1l8uBQnZ697LiAZ4w7+b+Rrow3X9vQFNcDXh4PvYAalHp7+ssV0tvu3l8IA6W78/mAUqfH3oiVVjqPfMWVu+XxAMs5Sdmk9dxVJN79bflv72NEorK9te+wI0kt2/TiAZJ0ru9vegNbgu9gAOFMqnMapIyzZ5yR9FzZK2IuNGA1OmaFEs2YoYr3ZVGmPzBrhzitmwoRRFiGxZSEnIUUlKi7nBqZ78RoyZNFepfctRdhcROnJTpycZLRrvmuBVFjWIMnKpKnumdT5J8qo4mPk6nm1lsv9638UL69GvTqfRxrPfmsnr7UcMpzaacW1JNNNXTTvlZrO52Pk468sOniopVVs0lKOT8+OkZ8PhmjaxZHLZnJ8W4bDT/AOyD2fjz+36HqSxGT7/mJGvntfsCE4uzW3oRRK187X6UZzxDbRxCd1s75FNSSt0W4GKskvOjk9uazzK1jcrNPTvkAexg8UpZbbLbruL4x2bnl7T5b9pa0i1ts81uumejgvDCd07XS45gHrR1s1r33FNfC5Xjqr/nwCGKUktO66RniLNO6s3Zqz3ZAHnV6rSd3zbprhnt3p7bFuGxt42knuv7s/YacRQp1YuLazWuzhqfM4vwRWou9N3jtjnZ9G7QA9ybi9PWUKK4+z5M+feOqqV3Br339xqpYub/AIXveT+QB7lKKX633GqjNZao8qlGVtM/0NNODy/TLvcA9OMst+e79C2LMdGL/PYXwlr329ABMxZUJPTPoIctlsn0995keJtn+b77ADTLDPc+7EeE4P3lLxrXnJ+q+qLqOP523Yt4BYsMt3vYFVSrnr8fkAB+fcRIWnAm12aIQsef2PoUYc8rJsVymNORUyDJOVbInnkXC4yJKK2JzQcS5RJ5hFlumUKA8aZaojJCy0cSKuYW4ajKclCEXKUnaMUrtmzwT4Kq4moqVGHOk9XpGK/qk9i7q7OrcneStPCRvG06jVp1Gtb7Ir+GPDbtLwg5mjr9fj0irvJ9l9zx+S3JOOGtVqpTrbNsaf8Ajvl/y9nH6GVeaeWq9XQ1veXstuNWJg7Z/AlYdO9rbb6G5GKiqRxmfUZM8+fI7Zl85vnaX1SeT4riLiLZPXZrfebJRUVe/wADy8dW5zsmnnnrr6mWMJXPE3urPW+3S5KT3PXfbXiGGwd3ss/VtvtN8MOls+ABnjhlq1s73In4Mi93v28UboQ73XEti7AHiujUg7pt7Ws7+/U0KrzoqS331djfUSb6DA4qEnL+Fvzlub0lfXh7AAVdq7XS7+viX4fHc6Le2LV+htrfvRRVp2urLK7vYjA2vbZLL23tsANtGvSn95K+/oNXkKWqsfOOjJTy1Unla5roVJ2u17/dqAe35GNsrfAhUM9PiZcPWe38mb4VkALGHAz4lSWa7q56NkxJUEwDwamMtqnv0XTuPPnUvt9fv2M96vhI7VfpZVCglsXtAPIjGTWS95pwmFq5PnLK7skvmeg5JX+ezoIVXv36EAUTpzb/AE/QDXGqt3vQAHA6cLDykLKRTUmecfR3JQVImciFG4U4GlKwZSEHPdiRpItjAEMQzahBILENlbqCVJiiJZEi+57PJrk7Vxk+bDzYR+/UekeCX8UuHtsfNOsezg+WGLpQVOnVUIR0iqdOy/DrxMkYX3Oc4r/6PHprxYv8p/wvydu8B+B6OFp+Sox4yk/vTe+T3+5Ghtbe/vOIPl5jv7h9Sn2SufLjG+n/ANdPsm0ppbJHGT16nJylbb8nZassn0cSp17Z8FfYcZnyzxrX/n/BT7Ir5X4z0/4KfZJ6iI+XD0zr+MxeTzvlvXfaUYKhzpXefr77jky5UYz034KfZNuG5W42Old9Sn2SOoir1uNeGdnjTSXf5lcuK936nI3y0x39w+pT7BXLljjv7h9Sn2B1EV+fj9P/AL9zrsOjpyQy0eT1OPfbDHenfUp9gn7ZY7+4fUp9kdRE/Ox+mdaqxe7TgvmZW9U808vyOXy5YY3+4fUp9ko+1uMX899Sn2R1EFrsb8M6pN2WT028Lu3fgRQlknls2+vecrlytxjVnXuv8KfZK1ysxi/n/gp9knqIt8yHpnY60E5KV153Rr7SadDvlu3nIvtljmrftDy/4U+yWx5Z47Ty76lPskdREPWw9M655JrZtXfUZNrds75HIftnjv7h/wDXT7BL5ZY70/8ArpdgdREfOx+mdkjiLb/ei6nir7/acTfLDG+n/BT3/wCIn2xx3p31KfZHURPzsfpna51yqpZ6d/ecWfLHG+nfUp9kshyzx1v/AGH1KfZHUQ+bD0zrdaFvmK4PM5V9ssc/5/8Arpdkj7YY3076lNf/ACOoiPnY/TOq8zvZgcq+2WO9O+pT7IDqIfOx+mfNykTCF2NGBphTsabZ9Rx4nN2yErEpE7SWVNtICqpMKlQx1apKVmvmzqCGlUFlO4kFfUfmmZQOH4rx5u8Wnf1l9vuVOIKmXxgWKJY5R5DN+zslYU1odMFHlkZI4UfyJqRAsp1GyqFMsQyRDIKt2LIFmhZshSJJrYdPYDQsgQFE2K2WISaBKEFZY0LYF0xUx0xbDxQDGuTcJIVMFCwhohMHIECTpi8zIaUhYy2AurJi7DKoQTzAQ68jeURAcwARsaIQSJ5wjYGsfcLrsTzsyurUSKa1QqnK5ZRNLPq44ouUnSXkStWuRCncenR4GhQMyVHzzivGp6huGPaP9/grjGwyQ0nYrlMk8JWxrkXERZGIDVDRQ6QlhgUY1wcittlcpgKNmmMxZTMvlgdYUW6ZbKREqhnbbHjTbJL8qXcvU7joqjSLYkGN14AhohsmIIFsCRItwWJsOoiJl0QVkxZFfNLmiuwITAVj80WSBZCJDKIJj3BLYtiSQQK2FwJSAEbD2Ikx3Ipm9TXSs+ya3W4dJieTK6X8t+kUSHhTBDKRnSo+ZcT4rl1st9orsvv7Y9rCVJi1KhnlJsk8yML3Y8p3CMd4kVYsRJd7DxQ6QsIlyiQYpMEDGISBSxLCuBbYLAmyj9nGjhkW84h1ATzSZKoInmWFVQJTIK/5EpCyjmMmEiQVtEWHksyUgWsqYrLJoqmCyHLYspGQIaLRJEXIUgQkWPQixEXkCBAKIc0lMG2BuRzSbApjJgbkL1gSAIKXVK3MgAkkepr9Xl1WZyyu67ekv0CLI5wASadblU6gsZN6IgAZKSVmiFB7WaIUrABBrSm2WRiSAEGMnmkpEgCtitlcpgBJeKsqlIhIABl7ItjAloABiseKEcs/UQBAQ7FACUELIqeoADJEYaJIAhktFMlYAAiTGRMZZAALNDxY1wAFGQ7ExYAA0MgACLKH/9k=" alt="Flag" className="w-full h-full object-cover" />
                </div>
              </div>
              <p className="bg-white/50 p-8 rounded-[40px] text-xl italic text-slate-700 leading-relaxed text-center">
                تظل فلسطين صرخة السلام الصامتة، حيث ينتظر شعبها العدل الذي يمهد الطريق لسلام حقيقي لا يكتمل إلا بعودة الحقوق لأهلها وإنهاء الظلم التاريخي.
              </p>
            </section>
          )}

          {activeSection === SectionType.GEMINI && (
            <section className="animate-fadeIn space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d6a4f] manuscript-font">خلوة حكيم السلام</h2>
                <p className="text-slate-500 text-lg">اسأل الحكمة عما يحيي السلام في نفسك</p>
              </div>
              <div className="max-w-3xl mx-auto">
                <form onSubmit={(e) => { e.preventDefault(); if (aiPrompt) { setIsAiLoading(true); getPeaceInsight(aiPrompt).then(res => { setAiResponse(res); setIsAiLoading(false); }); } }} className="relative">
                  <textarea value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} placeholder="كيف أنشر السلام في يومي؟" className="w-full h-40 pr-8 pl-24 py-6 rounded-[50px] shadow-xl border-2 border-[#c5a059]/10 bg-white/90 text-xl text-right" dir="rtl" />
                  <button type="submit" disabled={isAiLoading || !aiPrompt.trim()} className="absolute left-6 bottom-6 w-14 h-14 bg-[#2d6a4f] text-white rounded-[20px] flex items-center justify-center hover:bg-[#1b4332] transition-all disabled:bg-slate-300"><MessageSquare size={28} /></button>
                </form>
                {isAiLoading && <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[#c5a059]"></div></div>}
                {aiResponse && (
                  <div className="mt-12 bg-white/95 p-10 rounded-[50px] shadow-xl border-b-[8px] border-[#c5a059] animate-slideUp">
                    <h4 className="text-2xl font-bold text-[#2d6a4f] mb-4 manuscript-font flex items-center gap-2"><Sparkles className="text-[#c5a059]" /> جوهر الحكمة:</h4>
                    <p className="text-slate-700 leading-relaxed text-xl italic">{aiResponse}</p>
                    <button onClick={() => handleNarration(aiResponse)} className="mt-8 flex items-center gap-3 text-[#2d6a4f] font-bold text-lg bg-[#f0fdf4] px-8 py-3 rounded-[20px] border border-[#84a98c]/20"><Volume2 size={24} /> استمع لصوت الحكمة</button>
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="fixed bottom-6 right-1/2 translate-x-1/2 p-3 text-xs text-slate-400 italic hidden md:flex items-center gap-3 backdrop-blur-md bg-white/40 rounded-full px-8 shadow-sm">
        <Leaf size={14} className="text-[#84a98c]" />
        <span>بإشراف سفير السلام - صدى الأمان</span>
        <Bird size={14} className="text-[#c5a059]" />
      </footer>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slideUp { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #c5a05922; border-radius: 20px; }
        .narration-pulse { animation: pulse 1.5s infinite; }
        @keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } }
      `}</style>
    </div>
  );
};

export default App;
