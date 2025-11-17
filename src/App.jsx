import React, { useState, useEffect, useRef } from 'react';
import {
  Calendar,
  MapPin,
  Clock,
  Heart,
  Sparkles,
  Phone,
  Users,
  Gift,
  Music
} from 'lucide-react';

const RoyalWedding = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});
  const [showDoors, setShowDoors] = useState(true);
  const [showGanesh, setShowGanesh] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioRef = useRef(null);

  // Wedding event details for calendar and maps
  const event = {
    title: 'Shubh Vivaah: Ishika & Akshay',
    description: 'Royal Maharashtrian wedding ceremony of Ishika & Akshay.',
    locationWedding:
      'Ravan Vihar, Harkeshwari Nagar, Kalamb Road, Nirmal, Nalasopara (West), Vasai, Palghar 401304',
    locationReception:
      'Radha Govind Garden Hall, Nirmal, Survewadi, Nalasopara (West), Vasai, Palghar 401304',
    startDate: '2025-12-02',
    endDate: '2025-12-02',
    startTime: '17:02',
    endTime: '22:00',
    timeZone: 'Asia/Kolkata'
  };

  // Scroll listener for parallax
    useEffect(() => {
      const handleScroll = () => setScrollY(window.scrollY);
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

  // Simplified IntersectionObserver for scroll animations
    useEffect(() => {
      if (!showContent) return; // Don't set up observer until content is visible

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const sectionId = entry.target.getAttribute('data-section');
              setIsVisible((prev) => ({ ...prev, [sectionId]: true }));
            }
          });
        },
        { threshold: 0.1 }
      );

  // Observe all sections
    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [showContent]); // Add showContent as dependency

  // Door + Ganesh sequence - simplified timing
    useEffect(() => {
      const doorTimer = setTimeout(() => {
        setShowGanesh(true);
      }, 1000);

      const contentTimer = setTimeout(() => {
        setShowDoors(false);
        setShowGanesh(false);
        setShowContent(true);
      }, 3500);

      return () => {
        clearTimeout(doorTimer);
        clearTimeout(contentTimer);
      };
    }, []);

  // Audio controls
  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => setIsAudioPlaying(true))
        .catch(() => {
          setIsAudioPlaying(false);
        });
    } else {
      audioRef.current.pause();
      setIsAudioPlaying(false);
    }
  };

  // Build Google Calendar URL
  const getGoogleCalendarUrl = () => {
    const { title, description, locationWedding, startDate, endDate, startTime, endTime, timeZone } =
      event;

    const formatDateTime = (date, time) =>
      `${date.replace(/-/g, '')}T${time.replace(':', '')}00`;

    const dates = `${formatDateTime(startDate, startTime)}/${formatDateTime(
      endDate,
      endTime
    )}`;

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      details: description,
      location: locationWedding,
      dates,
      ctz: timeZone
    });

    return `https://www.google.com/calendar/render?${params.toString()}`;
  };

  const openGoogleCalendar = () => {
    const url = getGoogleCalendarUrl();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const openMaps = (address) => {
    const params = new URLSearchParams({
      api: '1',
      query: address
    });
    const url = `https://www.google.com/maps/search/?${params.toString()}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const FloatingParticle = ({ delay, duration, x }) => (
    <div
      className="absolute w-2 h-2 bg-amber-300 rounded-full opacity-40"
      style={{
        left: `${x}%`,
        animation: `float ${duration}s ease-in-out ${delay}s infinite`,
        top: '-10px'
      }}
    />
  );

  return (
    <div className="bg-gradient-to-b from-amber-950 via-stone-950 to-amber-950 min-h-screen text-amber-50 overflow-hidden relative">
      {/* Global styles and keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-100vh) rotate(360deg); }
        }
        @keyframes pulse-gold {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-100px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeInUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        @keyframes doorOpenLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-110%); }
        }
        @keyframes doorOpenRight {
          0% { transform: translateX(0); }
          100% { transform: translateX(110%); }
        }
        @keyframes ganeshFadeScale {
          0% { opacity: 0; transform: scale(0.8); }
          30% { opacity: 1; transform: scale(1); }
          70% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.05); }
        }
        .animate-slideInLeft { animation: slideInLeft 1s ease-out forwards; }
        .animate-slideInRight { animation: slideInRight 1s ease-out forwards; }
        .animate-fadeInUp { animation: fadeInUp 1s ease-out forwards; }
        .animate-scaleIn { animation: scaleIn 1s ease-out forwards; }
        .border-ornate {
          border-image: linear-gradient(45deg, #fbbf24, #b45309, #fbbf24) 1;
        }
        .text-shimmer {
          background: linear-gradient(90deg, #fbbf24 0%, #fff 50%, #fbbf24 100%);
          background-size: 1000px 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s infinite;
        }
        .glass-effect {
          background: rgba(28, 25, 23, 0.7);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(251, 191, 36, 0.3);
        }
        .temple-frame {
          box-shadow:
            0 0 0 2px rgba(180, 83, 9, 0.9),
            0 0 30px rgba(146, 64, 14, 0.9),
            inset 0 0 20px rgba(120, 53, 15, 0.8);
        }
      `}</style>

      {/* Background soft particles */}
      {[...Array(20)].map((_, i) => (
        <FloatingParticle
          key={i}
          delay={i * 0.5}
          duration={8 + Math.random() * 4}
          x={Math.random() * 100}
        />
      ))}

      {/* Background audio */}
      <audio
        ref={audioRef}
        loop
        src="/audio/wedding-soft-instrumental.mp3"
        preload="auto"
      />
      <button
        onClick={toggleAudio}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-700 to-red-700 text-sm md:text-base text-white shadow-lg hover:scale-105 transition-transform duration-200"
      >
        <Music className="w-4 h-4" />
        <span>{isAudioPlaying ? 'Pause music' : 'Play wedding music'}</span>
      </button>

      {/* Door intro overlay */}
      {showDoors && (
        <div className="fixed inset-0 z-50 bg-black flex items-stretch justify-center overflow-hidden">
          <div
            className="w-1/2 h-full bg-center bg-cover bg-gray-800"
            style={{
              backgroundImage: 'url("/left-door.png")',
              animation: showGanesh ? 'doorOpenLeft 2s ease-in-out forwards' : 'none'
            }}
          />
          <div
            className="w-1/2 h-full bg-center bg-cover bg-gray-800"
            style={{
              backgroundImage: 'url("/right-door.png")',
              animation: showGanesh ? 'doorOpenRight 2s ease-in-out forwards' : 'none'
            }}
          />
        </div>
      )}

      {/* Ganesh idol overlay */}
      {showGanesh && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80">
          <div className="text-center">
            <img
              src="/ganesh.png"
              alt="Shree Ganesh"
              className="w-72 md:w-96 mx-auto mb-4"
              style={{ animation: 'ganeshFadeScale 2.5s ease-in-out forwards' }}
            />
            <p className="text-2xl text-amber-300 font-serif">Shree Ganeshaya Namah</p>
          </div>
        </div>
      )}

      {/* Main invitation content */}
      {showContent && (
        <>
          {/* Hero Section */}
          <section 
            className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
            data-section="hero"
            ref={(el) => (sectionRefs.current['hero'] = el)}
          >
            <div className="absolute inset-0 opacity-20">
              <div
                className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl"
                style={{
                  transform: `translate(${scrollY * 0.08}px, ${scrollY * 0.16}px)`
                }}
              />
              <div
                className="absolute bottom-0 right-0 w-96 h-96 bg-red-700 rounded-full blur-3xl"
                style={{
                  transform: `translate(-${scrollY * 0.08}px, -${scrollY * 0.16}px)`
                }}
              />
            </div>

            <div className="relative z-10 text-center max-w-5xl glass-effect temple-frame rounded-[2.5rem] px-6 py-10 md:px-12 md:py-14 border-ornate animate-scaleIn">
              <div className="mb-6">
                <div className="mx-auto inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-amber-500 bg-gradient-to-br from-orange-900 to-red-900 overflow-hidden">
                  <img 
                    src="/ganesh.png" 
                    alt="Shree Ganesh" 
                    className="w-16 h-16 object-contain"
                  />
                </div>
              </div>

              <p className="text-lg md:text-xl tracking-[0.3em] uppercase text-amber-300 mb-6">
                Shree Ganeshaya Namah
              </p>

              <h1 className="text-5xl md:text-7xl font-serif mb-4 text-shimmer font-bold">
                Ishika &amp; Akshay
              </h1>

              <div className="flex items-center justify-center gap-6 mb-6">
                <div className="h-px w-24 bg-gradient-to-r from-transparent via-amber-500 to-amber-300" />
                <Sparkles className="w-6 h-6 text-amber-400" />
                <div className="h-px w-24 bg-gradient-to-l from-transparent via-amber-500 to-amber-300" />
              </div>

              <p className="text-2xl md:text-3xl mb-3 font-serif text-amber-200">
                शुभ विवाह समारंभ
              </p>

              <p className="text-lg md:text-xl text-amber-200 mb-8">
                With blessings of elders, the families cordially invite you to grace the
                auspicious union of Ishika and Akshay.
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                <div className="glass-effect rounded-2xl px-6 py-5 inline-block border border-amber-700">
                  <div className="flex items-center justify-center gap-3 text-lg md:text-xl">
                    <Calendar className="w-6 h-6 text-amber-400" />
                    <span className="font-semibold">Tuesday, December 02, 2025</span>
                  </div>
                  <div className="flex items-center justify-center gap-3 mt-3 text-base md:text-lg text-amber-300">
                    <Clock className="w-5 h-5" />
                    <span>Shubh Muhurat: 05:02 PM</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={openGoogleCalendar}
                    className="flex items-center justify-center gap-2 rounded-full px-6 py-3 bg-gradient-to-r from-amber-600 to-red-700 text-sm md:text-base font-medium shadow-lg hover:scale-105 transition-transform duration-200"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Add to Google Calendar</span>
                  </button>

                  <button
                    onClick={() => openMaps(event.locationWedding)}
                    className="flex items-center justify-center gap-2 rounded-full px-6 py-3 bg-gradient-to-r from-stone-800 to-amber-700 text-sm md:text-base font-medium shadow-lg hover:scale-105 transition-transform duration-200"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>View Wedding Venue on Maps</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Bride Details */}
          <section
            data-section="bride"
            ref={(el) => (sectionRefs.current['bride'] = el)}
            className="py-20 px-4 relative"
          >
            <div className={`max-w-4xl mx-auto ${isVisible.bride ? 'animate-slideInLeft' : 'opacity-0'}`}>
              <div className="glass-effect rounded-[2.2rem] p-8 md:p-12 border-4 border-ornate temple-frame">
                <div className="text-center mb-8">
                  <div className="inline-flex bg-gradient-to-r from-amber-600 to-red-700 p-4 rounded-full mb-4 border border-amber-300">
                    <Heart className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif text-amber-300 mb-2">
                    The Bride
                  </h2>
                  <div className="h-[2px] w-32 bg-gradient-to-r from-amber-500 to-red-500 mx-auto rounded-full" />
                </div>

                <div className="space-y-6 text-lg">
                  <div className="text-center">
                    <h3 className="text-3xl md:text-4xl font-serif text-amber-200 mb-2">
                      चि. सौ. कां. ईशिका
                    </h3>
                    <p className="text-xl text-amber-300">Ch. Sou. Kaan. Ishika</p>
                  </div>

                  <div className="border-t border-amber-800 pt-6 space-y-4">
                    <p className="text-amber-200">
                      <span className="font-semibold text-amber-400">Daughter of:</span>
                      <br />
                      श्रीमती जयश्री सुंदरकांत म्हात्रे
                      <br />
                      Shrimati Jaishree Sundarkant Mhatre
                    </p>

                    <p className="text-amber-200">
                      <span className="font-semibold text-amber-400">Granddaughter of:</span>
                      <br />
                      श्रीमती पार्वती मुकुंद म्हात्रे
                      <br />
                      Shrimati Parvati Mukund Mhatre
                    </p>

                    <p className="text-amber-200">
                      <span className="font-semibold text-amber-400">Address:</span>
                      <br />
                      निर्मळ | Nirmal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Groom Details */}
          <section
            data-section="groom"
            ref={(el) => (sectionRefs.current['groom'] = el)}
            className="py-20 px-4 relative"
          >
            <div className={`max-w-4xl mx-auto ${isVisible.groom ? 'animate-slideInRight' : 'opacity-0'}`}>
              <div className="glass-effect rounded-[2.2rem] p-8 md:p-12 border-4 border-ornate temple-frame">
                <div className="text-center mb-8">
                  <div className="inline-flex bg-gradient-to-r from-red-600 to-amber-600 p-4 rounded-full mb-4 border border-amber-300">
                    <Heart className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif text-amber-300 mb-2">
                    The Groom
                  </h2>
                  <div className="h-[2px] w-32 bg-gradient-to-r from-red-500 to-amber-500 mx-auto rounded-full" />
                </div>

                <div className="space-y-6 text-lg">
                  <div className="text-center">
                    <h3 className="text-3xl md:text-4xl font-serif text-amber-200 mb-2">
                      चि. अक्षय
                    </h3>
                    <p className="text-xl text-amber-300">Ch. Akshay</p>
                  </div>

                  <div className="border-t border-amber-800 pt-6 space-y-4">
                    <p className="text-amber-200">
                      <span className="font-semibold text-amber-400">Elder Son of:</span>
                      <br />
                      श्री. व सौ. निशा जयराम म्हात्रे
                      <br />
                      Shri. and Sou. Nisha Jayram Mhatre
                    </p>

                    <p className="text-amber-200">
                      <span className="font-semibold text-amber-400">Address:</span>
                      <br />
                      आक्सा, मालाड | Aksa, Malad
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Events Timeline */}
          <section
            data-section="events"
            ref={(el) => (sectionRefs.current['events'] = el)}
            className="py-20 px-4 relative"
          >
            <div className={`max-w-6xl mx-auto ${isVisible.events ? 'animate-fadeInUp' : 'opacity-0'}`}>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-serif text-shimmer mb-4">
                  Celebration Timeline
                </h2>
                <p className="text-lg md:text-xl text-amber-300">
                  Join us in these sacred and joyous moments.
                </p>
              </div>

              <div className="space-y-8">

                {/* Haldi Ceremony */}
                <div className="glass-effect rounded-3xl p-8 border-2 border-amber-600 hover:scale-[1.02] transition-transform duration-300 temple-frame">
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="bg-gradient-to-br from-yellow-500 to-amber-600 p-6 rounded-2xl border border-yellow-300">
                      <Sparkles className="w-10 h-10 text-white" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-2xl md:text-3xl font-serif text-yellow-300 mb-1">
                        हळदी समारंभ
                      </h3>
                      <p className="text-lg md:text-xl text-yellow-200 mb-2">
                        Haldi Ceremony
                      </p>
                      <div className="flex flex-col gap-1 text-yellow-300">
                        {/* Date/Time is not explicit for Haldi, so we show the location */}
                        <p className="flex items-center gap-2 justify-center md:justify-start text-base">
                          {/* Using a location icon for the venue */}
                          <MapPin className="w-5 h-5" />
                          <span>Ravan Vihar, Harkeshwari Nagar, Kalamb Road, Nirmal.</span>
                        </p>
                        <p className="flex items-center gap-2 justify-center md:justify-start text-base">
                          <span>Nalasopara (P.), Ta. Vasai, Dist. Palghar - 401304</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hari Kirtan */}
                <div className="glass-effect rounded-3xl p-8 border-2 border-amber-600 hover:scale-[1.02] transition-transform duration-300 temple-frame">
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="bg-gradient-to-br from-amber-600 to-red-700 p-6 rounded-2xl border border-amber-300">
                      <Sparkles className="w-10 h-10 text-white" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-2xl md:text-3xl font-serif text-amber-300 mb-1">
                        हरिकीर्तन आरती
                      </h3>
                      <p className="text-lg md:text-xl text-amber-200 mb-2">
                        Hari Kirtan / Aarti
                      </p>
                      <div className="flex flex-col gap-1 text-amber-300">
                        <p className="flex items-center gap-2 justify-center md:justify-start">
                          <Calendar className="w-5 h-5" />
                          <span>Monday, December 01, 2025</span>
                        </p>
                        <p className="flex items-center gap-2 justify-center md:justify-start">
                          <Clock className="w-5 h-5" />
                          <span>07:00 PM | सायं. ०७:०० वाजता</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Wedding Ceremony */}
                <div className="glass-effect rounded-3xl p-8 border-4 border-amber-500 hover:scale-[1.03] transition-transform duration-300 shadow-2xl shadow-amber-500/40 temple-frame">
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="bg-gradient-to-br from-red-700 to-amber-600 p-6 rounded-2xl border border-amber-300">
                      <Heart className="w-10 h-10 text-white" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-2xl md:text-3xl font-serif text-amber-200 mb-1">
                        शुभ विवाह समारंभ
                      </h3>
                      <p className="text-lg md:text-xl text-amber-300 mb-3">
                        Haldi &amp; Wedding Ceremony
                      </p>
                      <div className="flex flex-col gap-1 text-amber-200">
                        <p className="flex items-center gap-2 justify-center md:justify-start text-lg">
                          <Calendar className="w-5 h-5" />
                          <span className="font-semibold">
                            Tuesday, December 02, 2025
                          </span>
                        </p>
                        <p className="flex items-center gap-2 justify-center md:justify-start text-lg">
                          <Clock className="w-5 h-5" />
                          <span className="font-semibold">
                            05:02 PM | सायंकाळी ०५ वा ०२ मि.
                          </span>
                        </p>
                        <p className="flex items-start gap-2 justify-center md:justify-start mt-2">
                          <MapPin className="w-5 h-5 flex-shrink-0 text-amber-400" />
                          <span>{event.locationWedding}</span>
                        </p>
                        <div className="mt-3">
                          <button
                            onClick={() => openMaps(event.locationWedding)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-700 to-red-700 text-sm md:text-base shadow-md hover:scale-105 transition-transform duration-200"
                          >
                            <MapPin className="w-4 h-4" />
                            <span>Open in Google Maps</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reception */}
                <div className="glass-effect rounded-3xl p-8 border-2 border-amber-600 hover:scale-[1.02] transition-transform duration-300 temple-frame">
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="bg-gradient-to-br from-amber-600 to-red-700 p-6 rounded-2xl border border-amber-300">
                      <Users className="w-10 h-10 text-white" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-2xl md:text-3xl font-serif text-amber-300 mb-1">
                        स्वागत समारंभ व स्नेहभोजन
                      </h3>
                      <p className="text-lg md:text-xl text-amber-200 mb-2">
                        Wedding Reception &amp; Dinner
                      </p>
                      <div className="flex flex-col gap-1 text-amber-300">
                        <p className="flex items-center gap-2 justify-center md:justify-start">
                          <Calendar className="w-5 h-5" />
                          <span>December 02, 2025</span>
                        </p>
                        <p className="flex items-center gap-2 justify-center md:justify-start">
                          <Clock className="w-5 h-5" />
                          <span>07:00 PM – 10:00 PM | सायंकाळी ७ ते १० वाजे</span>
                        </p>
                        <p className="flex items-start gap-2 justify-center md:justify-start mt-2">
                          <MapPin className="w-5 h-5 flex-shrink-0 text-amber-400" />
                          <span>{event.locationReception}</span>
                        </p>
                        <div className="mt-3">
                          <button
                            onClick={() => openMaps(event.locationReception)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-stone-800 to-amber-700 text-sm md:text-base shadow-md hover:scale-105 transition-transform duration-200"
                          >
                            <MapPin className="w-4 h-4" />
                            <span>Open Reception Venue in Maps</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Special Messages */}
          <section
            data-section="messages"
            ref={(el) => (sectionRefs.current['messages'] = el)}
            className="py-20 px-4 relative"
          >
            <div className={`max-w-4xl mx-auto ${isVisible.messages ? 'animate-scaleIn' : 'opacity-0'}`}>
              <div className="glass-effect rounded-[2.2rem] p-8 md:p-12 border-4 border-amber-500 temple-frame">
                <div className="text-center mb-8">
                  <Gift className="w-14 h-14 mx-auto text-amber-400 mb-4" />
                  <h2 className="text-3xl md:text-4xl font-serif text-amber-300 mb-4">
                    Special Notes
                  </h2>
                </div>

                <div className="space-y-8">
                  <div className="bg-gradient-to-r from-red-900/40 to-amber-900/40 p-6 rounded-2xl border border-amber-600">
                    <p className="text-xl md:text-2xl text-amber-200 text-center italic mb-3">
                      "आमच्या ताईच्या लग्नाला यायचं हा..."
                    </p>
                    <p className="text-lg text-amber-300 text-center mb-2">
                      "Come to our elder sister&apos;s wedding and bless the couple with
                      your presence."
                    </p>
                    <p className="text-amber-400 text-center text-sm md:text-base">
                      – With love from Pihu, Disha, Shrija, Siyara, Kiyara, Daksh, Viyom,
                      Bless, Manvi, Kimaya, Anushka, and Sahil
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-amber-900/40 to-red-900/40 p-6 rounded-2xl border border-amber-600">
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <Gift className="w-7 h-7 text-amber-400" />
                      <h3 className="text-2xl font-serif text-amber-300">Gift Request</h3>
                    </div>
                    <p className="text-lg text-amber-200 text-center">
                      कृपया भांड्यांचा आहेर आणू नये
                      <br />
                      <span className="text-amber-300">
                        Please do not bring utensil gifts.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section
            data-section="contact"
            ref={(el) => (sectionRefs.current['contact'] = el)}
            className="py-20 px-4 relative"
          >
            <div className={`max-w-4xl mx-auto ${isVisible.contact ? 'animate-fadeInUp' : 'opacity-0'}`}>
              <div className="glass-effect rounded-[2.2rem] p-8 md:p-12 text-center border-4 border-amber-600 temple-frame">
                <h2 className="text-3xl md:text-4xl font-serif text-amber-300 mb-6">
                  Contact
                </h2>

                <div className="mb-8">
                  <p className="text-xl text-amber-200 mb-1">निमंत्रक | Inviter</p>
                  <p className="text-lg md:text-2xl text-amber-300 font-semibold">
                    श्री. हिमांशु सुंदरकांत म्हात्रे
                    <br />
                    Shri. Himanshu Sundarkant Mhatre
                  </p>
                </div>

                <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                  <a
                    href="tel:8779973350"
                    className="flex items-center gap-3 bg-gradient-to-r from-amber-700 to-red-700 px-8 py-4 rounded-full hover:scale-110 transition-transform duration-300 text-white text-lg shadow-lg"
                  >
                    <Phone className="w-5 h-5" />
                    <span>8779973350</span>
                  </a>
                  <a
                    href="tel:9561167790"
                    className="flex items-center gap-3 bg-gradient-to-r from-red-700 to-amber-700 px-8 py-4 rounded-full hover:scale-110 transition-transform duration-300 text-white text-lg shadow-lg"
                  >
                    <Phone className="w-5 h-5" />
                    <span>9561167790</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 px-4 text-center border-t border-amber-900 bg-gradient-to-t from-black/40 via-transparent to-transparent">
            <div className="max-w-2xl mx-auto">
              <Heart className="w-10 h-10 mx-auto text-amber-400 mb-3 animate-pulse" />
              <p className="text-xl font-serif text-amber-300 mb-1">
                Your presence is the greatest blessing.
              </p>
              <p className="text-base md:text-lg text-amber-400">
                तुमची उपस्थिती हीच आमची सर्वात मोठी देणगी.
              </p>
              <div className="mt-6 flex items-center justify-center gap-4">
                <div className="h-px w-20 bg-gradient-to-r from-transparent to-amber-600" />
                <Sparkles className="w-5 h-5 text-amber-500" />
                <div className="h-px w-20 bg-gradient-to-l from-transparent to-amber-600" />
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default RoyalWedding;