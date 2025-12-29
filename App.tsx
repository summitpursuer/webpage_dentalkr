import React, { useEffect, useState } from 'react';
import { generateImage } from './services/geminiService';
import { Section } from './components/Section';
import { 
  Menu, 
  X, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Heart, 
  Stethoscope,
  Activity
} from 'lucide-react';

// -- Constants for Placeholders --
const PLACEHOLDER_HERO = "https://picsum.photos/1600/900"; 
const PLACEHOLDER_DOCTOR = "https://picsum.photos/800/600";

const App: React.FC = () => {
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [doctorImage, setDoctorImage] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [loadingHero, setLoadingHero] = useState(true);
  const [loadingDoctor, setLoadingDoctor] = useState(true);

  // -- Image Generation Effects --
  useEffect(() => {
    const fetchHeroImage = async () => {
      const prompt = "A photorealistic warm and bright image of a Korean couple in their 70s, a man and a woman, smiling happily with healthy white teeth while eating a meal in a comfortable, sunlit home dining room. High quality, soft focus background.";
      const img = await generateImage(prompt);
      if (img) setHeroImage(img);
      setLoadingHero(false);
    };

    const fetchDoctorImage = async () => {
      const prompt = "A photorealistic portrait of a 45-year-old Korean male dentist wearing a white doctor's coat, standing confidently next to a large wall-mounted TV screen displaying a dental 3D CBCT scan, explaining it to a patient. Professional medical clinic environment, clean lighting.";
      const img = await generateImage(prompt);
      if (img) setDoctorImage(img);
      setLoadingDoctor(false);
    };

    fetchHeroImage();
    fetchDoctorImage();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen font-sans bg-brand-beige text-brand-dark selection:bg-brand-accent selection:text-white">
      
      {/* -- Navigation -- */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-beige/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter text-brand-green">
            믿고 맡기는 치과
          </div>
          
          <div className="hidden md:flex items-center space-x-8 font-medium text-stone-600">
            <button onClick={() => scrollToSection('difference')} className="hover:text-brand-green transition-colors">핵심 경쟁력</button>
            <button onClick={() => scrollToSection('story')} className="hover:text-brand-green transition-colors">병원 철학</button>
            <button onClick={() => scrollToSection('process')} className="hover:text-brand-green transition-colors">진료 과정</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-brand-green transition-colors">진료 안내</button>
          </div>

          <button 
            className="hidden md:flex bg-brand-green text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-stone-800 transition-all shadow-lg hover:shadow-xl"
            onClick={() => scrollToSection('contact')}
          >
            상담 예약하기
          </button>

          <button 
            className="md:hidden text-brand-dark"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-brand-beige border-b border-stone-200 p-6 flex flex-col space-y-4 shadow-xl">
             <button onClick={() => scrollToSection('difference')} className="text-left font-medium p-2">핵심 경쟁력</button>
             <button onClick={() => scrollToSection('story')} className="text-left font-medium p-2">병원 철학</button>
             <button onClick={() => scrollToSection('process')} className="text-left font-medium p-2">진료 과정</button>
             <button onClick={() => scrollToSection('contact')} className="text-left font-medium p-2">진료 안내</button>
          </div>
        )}
      </nav>

      {/* -- Hero Section -- */}
      <div className="relative pt-32 pb-20 px-6 lg:px-12 max-w-7xl mx-auto min-h-[90vh] flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-8 z-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/20 text-brand-green font-bold text-sm tracking-wide mb-2">
            당일 완성 임플란트 전문
          </span>
          <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] text-brand-dark tracking-tight">
            수술 당일,<br />
            당신의 미소를<br />
            <span className="text-brand-green underline decoration-brand-accent decoration-4 underline-offset-4">되찾아 드립니다.</span>
          </h1>
          <p className="text-lg lg:text-xl text-stone-600 leading-relaxed max-w-xl">
            치아 없이 기다리는 3개월이 두려우신가요? <br />
            '믿고 맡기는 치과'는 수술 당일 임시치아를 연결하여 <br className="hidden lg:block"/>
            일상생활로 즉시 복귀시켜 드립니다.
          </p>
          <button className="group flex items-center space-x-3 bg-brand-green text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl hover:bg-stone-800 transition-all hover:scale-105">
            <span>당일 완성 임플란트 상담하기</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="flex-1 w-full h-full relative">
          <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl relative bg-stone-200">
             {loadingHero ? (
                <div className="absolute inset-0 flex items-center justify-center text-stone-400">
                  이미지 생성 중... (AI)
                </div>
             ) : (
                <img 
                  src={heroImage || PLACEHOLDER_HERO} 
                  alt="행복하게 식사하는 노부부" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
             )}
             {/* Floating Badge */}
             <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/50">
               <div className="flex items-center space-x-2">
                 <div className="bg-green-100 p-2 rounded-full text-green-700">
                   <Activity size={20} />
                 </div>
                 <div>
                   <p className="text-xs text-stone-500 font-semibold uppercase">Immediate Loading</p>
                   <p className="font-bold text-brand-dark">수술 즉시 식사 가능</p>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>

      {/* -- Special Difference Section -- */}
      <Section id="difference" className="bg-white rounded-[3rem] my-12 shadow-sm">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-accent uppercase tracking-widest mb-4">The Special Difference</h2>
          <h3 className="text-4xl font-bold text-brand-dark mb-6">왜 '믿고 맡기는 치과'인가요?</h3>
          <p className="text-stone-600 max-w-2xl mx-auto">
            치아 없는 불편함, 저희는 허락하지 않습니다. <br/>
            사회생활을 멈추지 마세요. 중요한 미팅, 여행, 대인관계에 지장을 주지 않습니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Compare Card: Others */}
          <div className="bg-stone-50 p-10 rounded-3xl border border-stone-100 opacity-60 hover:opacity-100 transition-opacity">
            <h4 className="text-xl font-bold text-stone-500 mb-6">보통의 임플란트</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-bold">1</div>
                <p>발치 및 수술</p>
              </div>
              <div className="h-12 border-l-2 border-stone-300 ml-6 border-dashed"></div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-red-100 text-red-500 flex items-center justify-center font-bold">!</div>
                <div>
                  <p className="font-bold text-red-500">치아 없는 공백기</p>
                  <p className="text-sm text-stone-500">3~6개월간 틀니/불편함 감수</p>
                </div>
              </div>
              <div className="h-12 border-l-2 border-stone-300 ml-6 border-dashed"></div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-bold">3</div>
                <p>최종 보철물</p>
              </div>
            </div>
          </div>

          {/* Compare Card: Ours */}
          <div className="bg-brand-green text-white p-10 rounded-3xl shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <h4 className="text-xl font-bold text-brand-accent mb-6">믿고 맡기는 치과</h4>
            <div className="space-y-4 relative z-10">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold border border-white/20">1</div>
                <p>발치 및 수술</p>
              </div>
              <div className="h-12 border-l-2 border-brand-accent ml-6"></div>
              <div className="flex items-center space-x-4 bg-white/10 p-3 rounded-2xl -ml-3 border border-brand-accent/50 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-brand-accent text-brand-dark flex items-center justify-center font-bold shadow-lg">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="font-bold text-brand-accent">당일 임시치아 연결</p>
                  <p className="text-sm text-white/80">수술 직후 즉시 식사 가능</p>
                </div>
              </div>
              <div className="h-12 border-l-2 border-brand-accent ml-6"></div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold border border-white/20">3</div>
                <p>최종 보철물</p>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="font-medium text-white/90">
                "수술 당일 치아를 연결한다는 것은 그만큼 <span className="text-brand-accent">수술의 정확도와 초기 고정력에 자신 있다는 증거</span>입니다."
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* -- Brand Story -- */}
      <Section id="story" className="py-24">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <div className="md:w-1/3 sticky top-32">
            <h2 className="text-5xl font-black text-brand-dark mb-8 leading-tight">
              이름 그대로,<br />
              결과로 <br />
              증명합니다.
            </h2>
            <div className="w-24 h-2 bg-brand-green mb-8"></div>
          </div>
          
          <div className="md:w-2/3 space-y-8">
            <div className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-all border border-stone-100">
               <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center text-brand-green mb-4 group-hover:bg-brand-green group-hover:text-white transition-colors">
                 <ShieldCheck />
               </div>
               <h3 className="text-xl font-bold mb-2">"원장님, 믿고 맡길게요."</h3>
               <p className="text-stone-600">환자분들이 주신 그 무거운 책임감을 병원의 이름으로 새겼습니다. 과잉 진료 없는 정직함으로 꼭 필요한 치료만 권해 드립니다.</p>
            </div>

            <div className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-all border border-stone-100">
               <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center text-brand-green mb-4 group-hover:bg-brand-green group-hover:text-white transition-colors">
                 <Stethoscope />
               </div>
               <h3 className="text-xl font-bold mb-2">타협 없는 완벽함</h3>
               <p className="text-stone-600">고난도 임플란트 수술부터 사후 관리까지, 대표원장이 처음부터 끝까지 책임집니다.</p>
            </div>

            <div className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-all border border-stone-100">
               <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center text-brand-green mb-4 group-hover:bg-brand-green group-hover:text-white transition-colors">
                 <Heart />
               </div>
               <h3 className="text-xl font-bold mb-2">가족을 대하는 마음</h3>
               <p className="text-stone-600">"내 부모님이라면, 내 형제라면 어떻게 치료할까?"를 매 순간 고민합니다. 이제 걱정은 내려놓으세요.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* -- Process Section -- */}
      <Section id="process" className="bg-brand-dark text-white rounded-[3rem] my-12 py-24">
         <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">당일 임플란트 프로세스</h2>
            <p className="text-stone-400">복잡한 과정을 단순화하여 환자분의 편안함을 최우선으로 합니다.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: "01 정밀 진단", desc: "3D CT 및 구강 스캐너를 통해 뼈 상태와 신경 위치를 0.1mm 단위로 분석" },
              { title: "02 맞춤형 계획", desc: "모의 수술을 통해 가장 안전하고 튼튼한 식립 위치 결정" },
              { title: "03 수술 및 즉시 보철", desc: "임플란트 식립과 동시에 미리 제작된 정밀 임시치아 연결" },
              { title: "04 일상 복귀", desc: "수술 당일, 치아가 생긴 상태로 귀가하여 가벼운 식사 가능" }
            ].map((step, idx) => (
              <div key={idx} className="relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                 <h3 className="text-xl font-bold text-brand-accent mb-4">{step.title}</h3>
                 <p className="text-stone-400 text-sm leading-relaxed">{step.desc}</p>
                 {idx < 3 && (
                   <div className="hidden md:block absolute -right-3 top-1/2 transform -translate-y-1/2 text-brand-accent">
                     <ChevronRight />
                   </div>
                 )}
              </div>
            ))}
         </div>
         <p className="text-center text-xs text-stone-500 mt-12">
           ※ 환자분의 잇몸 뼈 상태에 따라 시술 방법은 달라질 수 있으며, 정밀 진단 후 가능 여부를 안내해 드립니다.
         </p>
      </Section>

      {/* -- Footer / Contact -- */}
      <Section id="contact" className="py-20">
         <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-stone-200">
           <div className="flex flex-col lg:flex-row">
             
             {/* Doctor Info */}
             <div className="lg:w-1/2 relative bg-stone-100">
                {loadingDoctor ? (
                  <div className="h-96 lg:h-full flex items-center justify-center text-stone-400">이미지 생성 중...</div>
                ) : (
                  <img 
                    src={doctorImage || PLACEHOLDER_DOCTOR} 
                    alt="대표원장 진료 모습" 
                    className="w-full h-96 lg:h-full object-cover"
                  />
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
                  <h3 className="text-2xl font-bold mb-2">대표원장</h3>
                  <p className="text-white/90 italic">
                    "임플란트는 심는 것이 끝이 아니라, 잘 쓰는 것이 시작입니다. <br/>
                    수술 당일 느끼는 씹는 즐거움, 제가 선물해 드리겠습니다."
                  </p>
                </div>
             </div>

             {/* Clinic Info */}
             <div className="lg:w-1/2 p-12 lg:p-16 flex flex-col justify-center bg-white">
                <h2 className="text-3xl font-black text-brand-dark mb-8">진료 안내 및 오시는 길</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-brand-beige p-3 rounded-xl text-brand-green mt-1">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">진료 시간</h4>
                      <div className="space-y-1 text-stone-600">
                        <p><span className="font-medium text-brand-dark w-16 inline-block">평일</span> 09:30 ~ 18:30 <span className="text-brand-accent text-sm ml-2">(화/목 야간 ~ 20:30)</span></p>
                        <p><span className="font-medium text-brand-dark w-16 inline-block">토요일</span> 09:30 ~ 14:00 <span className="text-brand-accent text-sm ml-2">(점심시간 없음)</span></p>
                        <p><span className="font-medium text-brand-dark w-16 inline-block">점심시간</span> 13:00 ~ 14:00</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-brand-beige p-3 rounded-xl text-brand-green mt-1">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">위치</h4>
                      <p className="text-stone-600">서울시 강남구 테헤란로 123, 믿고타워 4층</p>
                      <p className="text-sm text-stone-400 mt-1">(주차 가능 / 발렛 파킹 지원)</p>
                    </div>
                  </div>

                   <div className="flex items-start space-x-4">
                    <div className="bg-brand-beige p-3 rounded-xl text-brand-green mt-1">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">문의 전화</h4>
                      <p className="text-2xl font-bold text-brand-green">02-1234-5678</p>
                    </div>
                  </div>
                </div>

                <button className="mt-12 w-full bg-brand-dark text-white py-5 rounded-2xl font-bold text-lg hover:bg-brand-green transition-colors">
                  네이버 예약 바로가기
                </button>
             </div>

           </div>
         </div>
      </Section>

      <footer className="bg-brand-beige py-12 text-center text-stone-400 text-sm border-t border-stone-200">
        <p>&copy; 2024 믿고 맡기는 치과. All rights reserved.</p>
        <div className="mt-4 space-x-4">
          <a href="#" className="hover:text-brand-dark">이용약관</a>
          <a href="#" className="hover:text-brand-dark">개인정보처리방침</a>
        </div>
      </footer>

    </div>
  );
}

export default App;