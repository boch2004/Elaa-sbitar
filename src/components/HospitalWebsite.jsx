import React, { useState, useEffect, useRef } from 'react';

const HospitalWebsite = () => {
  const [visibleElements, setVisibleElements] = useState(new Set());
  const [cartItems, setCartItems] = useState(new Set());
  const observerRef = useRef(null);

  // Medical staff data
  const medicalStaff = [
    {
      name: "Dr. Ahmed Maalki",
      specialty: "Cardiologue",
      experience: "15 ans d'expérience",
      rating: "⭐⭐⭐⭐⭐",
      avatar: "👨‍⚕️",
      featured: true,
      specializations: ["Cardiologie interventionnelle", "Échographie cardiaque", "Holter cardiaque"],
      phone: "75 234 567"
    },
    {
      name: "Dr. Fatima Ben Ali",
      specialty: "Neurologue",
      experience: "12 ans d'expérience", 
      rating: "⭐⭐⭐⭐⭐",
      avatar: "👩‍⚕️",
      featured: true,
      specializations: ["Neurologie clinique", "Épileptologie", "Céphalées"],
      phone: "75 234 568"
    },
    {
      name: "Dr. Mohamed Tunisi",
      specialty: "Chirurgien Orthopédiste",
      experience: "18 ans d'expérience",
      rating: "⭐⭐⭐⭐⭐",
      avatar: "👨‍⚕️",
      featured: false,
      specializations: ["Chirurgie du genou", "Traumatologie", "Prothèses articulaires"],
      phone: "75 234 569"
    },
    {
      name: "Dr. Zeineb Hashemi",
      specialty: "Pédiatre",
      experience: "10 ans d'expérience",
      rating: "⭐⭐⭐⭐⭐",
      avatar: "👩‍⚕️",
      featured: true,
      specializations: ["Pédiatrie générale", "Néonatologie", "Allergologie pédiatrique"],
      phone: "75 234 570"
    },
    {
      name: "Dr. Youssef Salehi",
      specialty: "Médecin Interniste",
      experience: "14 ans d'expérience",
      rating: "⭐⭐⭐⭐",
      avatar: "👨‍⚕️",
      featured: false,
      specializations: ["Médecine interne", "Diabétologie", "Hypertension"],
      phone: "75 234 571"
    },
    {
      name: "Dr. Leila Karimi",
      specialty: "Gynécologue-Obstétricienne",
      experience: "16 ans d'expérience",
      rating: "⭐⭐⭐⭐⭐",
      avatar: "👩‍⚕️",
      featured: true,
      specializations: ["Obstétrique", "Gynécologie chirurgicale", "Échographie obstétricale"],
      phone: "75 234 572"
    },
    {
      name: "Dr. Khaled Mansouri",
      specialty: "Radiologue",
      experience: "20 ans d'expérience",
      rating: "⭐⭐⭐⭐⭐",
      avatar: "👨‍⚕️",
      featured: true,
      specializations: ["Scanner", "IRM", "Échographie", "Mammographie"],
      phone: "75 234 573"
    },
    {
      name: "Dr. Amina Bouazizi",
      specialty: "Anesthésiste-Réanimateur",
      experience: "13 ans d'expérience",
      rating: "⭐⭐⭐⭐⭐",
      avatar: "👩‍⚕️",
      featured: false,
      specializations: ["Anesthésie générale", "Réanimation", "Douleur"],
      phone: "75 234 574"
    }
  ];

  // Products data
  const products = [
    {
      id: 1,
      name: "Antihypertenseurs",
      description: "Médicaments pour le traitement de l'hypertension artérielle",
      price: "35 DT",
      icon: "💊",
      category: "Médicaments",
      availability: "En stock"
    },
    {
      id: 2,
      name: "Tensiomètre Digital",
      description: "Appareil de mesure de tension artérielle automatique",
      price: "120 DT",
      icon: "🩺",
      category: "Équipements",
      availability: "En stock"
    },
    {
      id: 3,
      name: "Thermomètre Infrarouge",
      description: "Mesure de température sans contact",
      price: "45 DT",
      icon: "🌡️",
      category: "Équipements",
      availability: "En stock"
    },
    {
      id: 4,
      name: "Solution Hydroalcoolique",
      description: "Gel désinfectant pour les mains - 500ml",
      price: "18 DT",
      icon: "🧴",
      category: "Hygiène",
      availability: "En stock"
    },
    {
      id: 5,
      name: "Masques Chirurgicaux",
      description: "Boîte de 50 masques jetables stériles",
      price: "25 DT",
      icon: "😷",
      category: "Protection",
      availability: "En stock"
    },
    {
      id: 6,
      name: "Kit de Premiers Secours",
      description: "Trousse complète de soins d'urgence",
      price: "65 DT",
      icon: "🩹",
      category: "Urgence",
      availability: "En stock"
    },
    {
      id: 7,
      name: "Insuline Rapide",
      description: "Insuline à action rapide pour diabétiques",
      price: "85 DT",
      icon: "💉",
      category: "Médicaments",
      availability: "Sur ordonnance"
    },
    {
      id: 8,
      name: "Oxymètre de Pouls",
      description: "Mesure de l'oxygénation sanguine",
      price: "95 DT",
      icon: "📟",
      category: "Équipements",
      availability: "En stock"
    },
    {
      id: 9,
      name: "Antibiotiques",
      description: "Traitement des infections bactériennes",
      price: "42 DT",
      icon: "💊",
      category: "Médicaments",
      availability: "Sur ordonnance"
    }
  ];

  // Scroll observer effect
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleElements(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    return () => observerRef.current?.disconnect();
  }, []);

  // Smooth scroll handler
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Cart handler
  const handleAddToCart = (productId) => {
    setCartItems(prev => new Set([...prev, productId]));
    setTimeout(() => {
      setCartItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }, 2000);
  };

  // Animation helper
  const getAnimationClass = (id) => {
    return visibleElements.has(id) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8';
  };

  return (
    <div className="font-sans leading-relaxed text-gray-800 bg-gray-50">
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-white shadow-lg">
        {/* Header Top */}
        <div className="bg-blue-900 text-white py-2 text-sm">
          <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">
            <div className="flex gap-5">
              <span>📞 75 123 456</span>
              <span>📧 info@hopital-bensassi.tn</span>
            </div>
            <div className="bg-red-600 px-4 py-1 rounded font-bold animate-pulse">
              🚑 URGENCES: 75 789 012
            </div>
          </div>
        </div>
        
        {/* Main Header */}
        <div className="py-4">
          <div className="max-w-6xl mx-auto px-5 flex flex-col lg:flex-row justify-between items-center gap-5">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-900 text-white rounded-full flex items-center justify-center text-2xl mr-4">
                🏥
              </div>
              <div>
                <h1 className="text-blue-900 text-2xl font-bold">Hôpital Mohamed Ben Sassi</h1>
                <p className="text-gray-600 text-sm">Excellence médicale • Gabès, Tunisie</p>
              </div>
            </div>
            
            <nav>
              <ul className="flex flex-wrap gap-8 justify-center">
                {['accueil', 'services', 'equipe', 'pharmacie', 'contact'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection(item)}
                      className="text-gray-800 font-medium py-2 hover:text-blue-900 transition-colors duration-300 relative group"
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 transition-all duration-300 group-hover:w-full"></span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="accueil" className="bg-gradient-to-r from-blue-900/80 to-blue-900/80 bg-blend-overlay bg-gray-100 text-white pt-36 pb-20 text-center">
        <div className="max-w-6xl mx-auto px-5">
          <h1 className="text-5xl lg:text-6xl font-light mb-6 animate-fade-in">
            Votre Santé, Notre Priorité
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Hôpital moderne au cœur de Gabès offrant des soins médicaux de qualité avec une équipe de professionnels dévoués
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded font-bold transition-colors duration-300 transform hover:scale-105"
          >
            Prendre Rendez-vous
          </button>
        </div>
      </section>

      {/* Info Cards */}
      <section className="max-w-6xl mx-auto px-5 -mt-12 relative z-10">
        <div className="bg-white rounded-lg shadow-lg p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: "⏰", title: "Ouvert 24h/24", desc: "Service d'urgence disponible en permanence" },
            { icon: "🩺", title: "Équipe Qualifiée", desc: "Médecins spécialisés et personnel soignant expérimenté" },
            { icon: "🏥", title: "Équipements Modernes", desc: "Technologies médicales de pointe" },
            { icon: "❤️", title: "Soins Personnalisés", desc: "Prise en charge adaptée à chaque patient" }
          ].map((card, index) => (
            <div key={index} className="text-center p-5">
              <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                {card.icon}
              </div>
              <h3 className="text-blue-900 font-bold mb-2">{card.title}</h3>
              <p className="text-gray-600 text-sm">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 text-4xl font-light mb-4">Nos Spécialités Médicales</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Découvrez nos départements spécialisés offrant des soins de haute qualité
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🫀",
                title: "Cardiologie",
                desc: "Diagnostic et traitement des maladies cardiovasculaires",
                services: ["Électrocardiogramme (ECG)", "Échocardiographie", "Cathétérisme cardiaque", "Chirurgie cardiaque"]
              },
              {
                icon: "🧠",
                title: "Neurologie",
                desc: "Soins des troubles du système nerveux",
                services: ["EEG et EMG", "Traitement de l'épilepsie", "Prise en charge des AVC", "Neurochirurgie"]
              },
              {
                icon: "🦴",
                title: "Orthopédie",
                desc: "Chirurgie et traumatologie osseuse",
                services: ["Chirurgie des fractures", "Prothèses articulaires", "Arthroscopie", "Rééducation fonctionnelle"]
              },
              {
                icon: "👶",
                title: "Pédiatrie",
                desc: "Soins médicaux pour enfants et adolescents",
                services: ["Consultations pédiatriques", "Vaccinations", "Urgences pédiatriques", "Néonatologie"]
              },
              {
                icon: "👩‍⚕️",
                title: "Gynécologie",
                desc: "Santé féminine et obstétrique",
                services: ["Suivi de grossesse", "Échographie obstétricale", "Chirurgie gynécologique", "Planification familiale"]
              },
              {
                icon: "📡",
                title: "Imagerie Médicale",
                desc: "Diagnostic par imagerie avancée",
                services: ["Scanner (TDM)", "IRM", "Radiologie conventionnelle", "Échographie"]
              }
            ].map((service, index) => (
              <div
                key={index}
                id={`service-${index}`}
                ref={(el) => el && observerRef.current?.observe(el)}
                className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 transform hover:scale-105 hover:shadow-xl ${getAnimationClass(`service-${index}`)}`}
              >
                <div className="bg-blue-900 text-white p-6 text-center">
                  <div className="text-4xl mb-3">{service.icon}</div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{service.desc}</p>
                  <ul className="space-y-2">
                    {service.services.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <span className="text-green-600 font-bold mr-2">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff Section */}
      <section id="equipe" className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 text-4xl font-light mb-4">Notre Équipe Médicale</h2>
            <p className="text-gray-600 text-lg">Professionnels de santé dévoués à votre bien-être</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {medicalStaff.map((doctor, index) => (
              <div
                key={index}
                id={`doctor-${index}`}
                ref={(el) => el && observerRef.current?.observe(el)}
                className={`bg-white rounded-lg shadow-lg overflow-hidden text-center transition-all duration-700 transform hover:scale-105 ${getAnimationClass(`doctor-${index}`)}`}
              >
                <div className="h-49D2SNGzC9GHcrUUaqinbv3Z2PLFKvxxmFNNsY6aQG72DmWbGET77srS3bd7S1wwYLTnyPqURASpx15UMac6uZKxFzSmgvJ-white relative">
                  {doctor.avatar}
                  {doctor.featured && (
                    <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold">
                      ★ VEDETTE
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h4 className="text-blue-900 text-lg font-bold mb-1">{doctor.name}</h4>
                  <div className="text-green-600 font-bold mb-2">{doctor.specialty}</div>
                  <div className="text-gray-600 text-sm mb-2">{doctor.experience}</div>
                  <div className="text-yellow-500 mb-3">{doctor.rating}</div>
                  
                  {/* Specializations */}
                  <div className="mb-3">
                    <div className="text-xs text-gray-500 mb-1">Spécialisations:</div>
                    <div className="flex flex-wrap gap-1">
                      {doctor.specializations.slice(0, 2).map((spec, idx) => (
                        <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Contact Info */}
                  <div className="text-xs text-gray-600 mb-4">
                    📞 {doctor.phone}
                  </div>
                  
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded text-sm font-bold transition-colors duration-300 w-full"
                  >
                    Prendre RDV
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pharmacy Section */}
      <section id="pharmacie" className="py-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 text-4xl font-light mb-4">Pharmacie Hospitalière</h2>
            <p className="text-gray-600 text-lg">Médicaments et dispositifs médicaux de qualité pharmaceutique</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                id={`product-${index}`}
                ref={(el) => el && observerRef.current?.observe(el)}
                className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 transform hover:scale-105 ${getAnimationClass(`product-${index}`)}`}
              >
                <div className="h-36 bg-gray-100 flex items-center justify-center text-4xl text-blue-900">
                  {product.icon}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-bold">{product.name}</h4>
                    <span className={`text-xs px-2 py-1 rounded ${
                      product.availability === 'En stock' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {product.availability}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mb-2">{product.category}</div>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <div className="text-red-600 text-2xl font-bold mb-4">{product.price}</div>
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    disabled={cartItems.has(product.id) || product.availability === 'Sur ordonnance'}
                    className={`w-full py-2 px-4 rounded font-bold transition-colors duration-300 ${
                      cartItems.has(product.id)
                        ? 'bg-green-600 text-white'
                        : product.availability === 'Sur ordonnance'
                        ? 'bg-gray-400 text-white cursor-not-allowed'
                        : 'bg-blue-900 hover:bg-blue-800 text-white'
                    }`}
                  >
                    {cartItems.has(product.id) ? '✓ Ajouté' : 
                     product.availability === 'Sur ordonnance' ? 'Ordonnance requise' : 'Commander'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-green-50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 text-4xl font-light mb-4">Services Supplémentaires</h2>
            <p className="text-gray-600 text-lg">Des services complets pour votre bien-être</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🏥",
                title: "Hospitalisation",
                features: ["Chambres privées", "Soins infirmiers 24h/24", "Repas diététiques", "WiFi gratuit"],
                color: "bg-blue-100 text-blue-700"
              },
              {
                icon: "🚑",
                title: "Transport Médical",
                features: ["Ambulance équipée", "Personnel médical", "Transport d'urgence", "Disponible 24h/24"],
                color: "bg-red-100 text-red-700"
              },
              {
                icon: "🔬",
                title: "Laboratoire",
                features: ["Analyses sanguines", "Tests microbiologiques", "Résultats rapides", "Prélèvements à domicile"],
                color: "bg-green-100 text-green-700"
              },
              {
                icon: "💳",
                title: "Assurances Acceptées",
                features: ["CNRPS", "CNSS", "Assurances privées", "Paiement facilité"],
                color: "bg-purple-100 text-purple-700"
              },
              {
                icon: "🏠",
                title: "Soins à Domicile",
                features: ["Infirmiers qualifiés", "Soins post-opératoires", "Rééducation", "Suivi médical"],
                color: "bg-orange-100 text-orange-700"
              },
              {
                icon: "📱",
                title: "Téléconsultation",
                features: ["Consultation vidéo", "Suivi à distance", "Prescription en ligne", "Rendez-vous facile"],
                color: "bg-indigo-100 text-indigo-700"
              }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-4`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-center mb-4 text-gray-800">{service.title}</h3>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light mb-4">Nos Chiffres</h2>
            <p className="text-blue-200 text-lg">La confiance de nos patients en chiffres</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "15000+", label: "Patients traités", icon: "👥" },
              { number: "25+", label: "Années d'expérience", icon: "📅" },
              { number: "50+", label: "Professionnels de santé", icon: "👨‍⚕️" },
              { number: "98%", label: "Satisfaction patients", icon: "⭐" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Form Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 text-4xl font-light mb-4">Prendre Rendez-vous</h2>
            <p className="text-gray-600 text-lg">Réservez votre consultation en ligne</p>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Votre nom et prénom"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                <input 
                  type="tel" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Votre numéro de téléphone"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="votre.email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Spécialité</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Choisir une spécialité</option>
                  <option value="cardiologie">Cardiologie</option>
                  <option value="neurologie">Neurologie</option>
                  <option value="orthopédie">Orthopédie</option>
                  <option value="pédiatrie">Pédiatrie</option>
                  <option value="gynécologie">Gynécologie</option>
                  <option value="imagerie">Imagerie Médicale</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date préférée</label>
                <input 
                  type="date" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Heure préférée</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Choisir un créneau</option>
                  <option value="08:00">08:00 - 09:00</option>
                  <option value="09:00">09:00 - 10:00</option>
                  <option value="10:00">10:00 - 11:00</option>
                  <option value="11:00">11:00 - 12:00</option>
                  <option value="14:00">14:00 - 15:00</option>
                  <option value="15:00">15:00 - 16:00</option>
                  <option value="16:00">16:00 - 17:00</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Message (optionnel)</label>
                <textarea 
                  rows="4" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Décrivez brièvement votre demande..."
                ></textarea>
              </div>
            </div>
            
            <div className="mt-6 flex justify-center">
              <button 
                onClick={() => alert('Merci! Votre demande de rendez-vous a été envoyée. Nous vous contacterons dans les plus brefs délais.')}
                className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-bold transition-colors duration-300 transform hover:scale-105"
              >
                Envoyer la demande
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-blue-900 text-4xl font-light mb-4">Nous Contacter</h2>
            <p className="text-gray-600 text-lg">Nous sommes à votre disposition pour tous renseignements</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "📍",
                title: "Adresse",
                content: "Avenue Habib Bourguiba\n6000 Gabès, Tunisie"
              },
              {
                icon: "📞",
                title: "Téléphone",
                content: "Standard: 75 123 456\nUrgences: 75 789 012"
              },
              {
                icon: "✉️",
                title: "Email",
                content: "info@hopital-bensassi.tn\ndirection@hopital-bensassi.tn"
              },
              {
                icon: "🕐",
                title: "Horaires",
                content: "Consultations: 8h - 17h\nUrgences: 24h/24, 7j/7"
              }
            ].map((contact, index) => (
              <div
                key={index}
                id={`contact-${index}`}
                ref={(el) => el && observerRef.current?.observe(el)}
                className={`bg-white p-8 rounded-lg text-center shadow-lg transition-all duration-700 ${getAnimationClass(`contact-${index}`)}`}
              >
                <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center text-2xl mx-auto mb-5">
                  {contact.icon}
                </div>
                <h3 className="text-lg font-bold mb-3">{contact.title}</h3>
                <p className="text-gray-600 whitespace-pre-line">{contact.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Hôpital Mohamed Ben Sassi</h3>
              <p className="text-blue-200 leading-relaxed">
                Établissement de santé moderne situé au cœur de Gabès, nous nous engageons à fournir des soins médicaux de qualité supérieure à tous nos patients.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Services</h3>
              <div className="space-y-2 text-blue-200">
                <p className="hover:text-white cursor-pointer transition-colors">Consultations spécialisées</p>
                <p className="hover:text-white cursor-pointer transition-colors">Chirurgie</p>
                <p className="hover:text-white cursor-pointer transition-colors">Imagerie médicale</p>
                <p className="hover:text-white cursor-pointer transition-colors">Laboratoire</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Informations</h3>
              <div className="space-y-2 text-blue-200">
                <p className="hover:text-white cursor-pointer transition-colors">Notre équipe</p>
                <p className="hover:text-white cursor-pointer transition-colors">Pharmacie</p>
                <p className="hover:text-white cursor-pointer transition-colors">Prendre RDV</p>
                <p className="hover:text-white cursor-pointer transition-colors">Assurances acceptées</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Urgences Médicales</h3>
              <p className="text-blue-200 mb-2">Service disponible 24h/24</p>
              <p className="text-xl font-bold mb-2">🚑 75 789 012</p>
              <p className="text-blue-200 text-sm">
                En cas d'urgence vitale,<br />appelez immédiatement le 190
              </p>
            </div>
          </div>
          
          <div className="border-t border-blue-800 pt-6 text-center text-blue-200">
            <p>&copy; 2025 Hôpital Mohamed Ben Sassi - Gabès. Tous droits réservés. | Établissement privé d'hospitalisation</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HospitalWebsite;