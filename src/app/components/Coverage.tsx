import { motion } from 'motion/react';
import { MapPin, Navigation2, Truck, Radio } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useState } from 'react';

export function Coverage() {
  const { t } = useLanguage();
  const [hoveredRoute, setHoveredRoute] = useState<number | null>(null);

  // Real geographic coordinates converted to percentage positions on the map
  const locations = [
    { id: 'uk', name: 'United Kingdom', x: 18, y: 48, isHub: true, lat: 52.5, lon: -1.5 },
    { id: 'poland', name: 'Poland', x: 70, y: 42, country: 'PL', lat: 52.0, lon: 19.0 },
    { id: 'germany', name: 'Germany', x: 52, y: 50, country: 'DE', lat: 51.0, lon: 10.5 },
    { id: 'netherlands', name: 'Netherlands', x: 45, y: 45, country: 'NL', lat: 52.3, lon: 5.3 },
    { id: 'belgium', name: 'Belgium', x: 42, y: 50, country: 'BE', lat: 50.5, lon: 4.5 },
    { id: 'france', name: 'France', x: 38, y: 62, country: 'FR', lat: 46.2, lon: 2.2 },
  ];

  const routes = [
    { id: 0, key: 'coverage.route1', from: 'poland', to: 'uk', color: '#B7E518', delay: 0, distance: '1,450 km' },
    { id: 1, key: 'coverage.route2', from: 'germany', to: 'uk', color: '#9BC515', delay: 0.5, distance: '920 km' },
    { id: 2, key: 'coverage.route3', from: 'netherlands', to: 'uk', color: '#7FA512', delay: 1, distance: '560 km' },
    { id: 3, key: 'coverage.route4', from: 'belgium', to: 'uk', color: '#63850F', delay: 1.5, distance: '430 km' },
    { id: 4, key: 'coverage.route5', from: 'france', to: 'uk', color: '#47650C', delay: 2, distance: '680 km' },
  ];

  return (
    <section id="coverage" className="py-16 bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_35%,rgba(183,229,24,0.15),transparent_40%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_35%,rgba(183,229,24,0.08),transparent_40%)]"></div>
      </div>

      <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="coverage-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1" fill="#B7E518" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#coverage-grid)" />
      </svg>

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-2 bg-[#B7E518]/10 border border-[#B7E518]/20 mb-4">
            <span className="text-[#B7E518] font-['Space_Mono'] font-bold uppercase text-xs tracking-wider">
              Route Network
            </span>
          </div>
          <h2 className="font-['Space_Mono'] text-4xl md:text-5xl font-bold text-white uppercase mb-4">
            {t('coverage.title')}
          </h2>
          <p className="text-gray-400 text-base max-w-2xl mx-auto">
            {t('coverage.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            className="lg:col-span-7 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative bg-[#0d1117] border-2 border-[#B7E518]/30 overflow-hidden">
              <div className="absolute top-4 left-4 flex items-center gap-2 z-30 bg-black/80 px-3 py-2 backdrop-blur-sm border border-[#B7E518]/30">
                <Radio className="w-3 h-3 text-[#B7E518] animate-pulse" />
                <span className="text-[#B7E518] font-['Space_Mono'] text-xs uppercase font-bold">
                  Live Network Map
                </span>
              </div>

              {/* Real Map Background */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter: 'grayscale(100%) contrast(1.2)',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>
              </div>

              {/* Dark overlay for better visibility */}
              <div className="absolute inset-0 bg-black/40"></div>

              <svg
                viewBox="0 0 100 80"
                className="relative w-full h-auto min-h-[350px] md:min-h-[450px]"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                  <filter id="strongGlow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                {/* Route Lines */}
                {routes.map((route) => {
                  const fromLoc = locations.find(l => l.id === route.from);
                  const toLoc = locations.find(l => l.id === route.to);
                  if (!fromLoc || !toLoc) return null;

                  const isActive = hoveredRoute === route.id;
                  const midX = (fromLoc.x + toLoc.x) / 2;
                  const midY = Math.min(fromLoc.y, toLoc.y) - 10;

                  return (
                    <g key={route.id}>
                      {/* Base route line */}
                      <motion.path
                        d={`M ${fromLoc.x} ${fromLoc.y} Q ${midX} ${midY} ${toLoc.x} ${toLoc.y}`}
                        stroke={isActive ? route.color : '#B7E518'}
                        strokeWidth={isActive ? "1.2" : "0.5"}
                        fill="none"
                        opacity={isActive ? 0.8 : 0.25}
                        strokeDasharray="3 2"
                        filter={isActive ? "url(#strongGlow)" : "none"}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2.5, delay: route.delay }}
                      />

                      {/* Animated traveling pallets */}
                      {isActive && (
                        <>
                          {/* Pallet 1 */}
                          <g filter="url(#strongGlow)">
                            <circle r="1.5" fill={route.color}>
                              <animateMotion
                                dur="4s"
                                repeatCount="indefinite"
                                path={`M ${fromLoc.x} ${fromLoc.y} Q ${midX} ${midY} ${toLoc.x} ${toLoc.y}`}
                              />
                            </circle>
                            <circle r="3" fill="none" stroke={route.color} strokeWidth="0.3" opacity="0.4">
                              <animateMotion
                                dur="4s"
                                repeatCount="indefinite"
                                path={`M ${fromLoc.x} ${fromLoc.y} Q ${midX} ${midY} ${toLoc.x} ${toLoc.y}`}
                              />
                            </circle>
                          </g>

                          {/* Pallet 2 (offset) */}
                          <g filter="url(#glow)">
                            <circle r="1.2" fill={route.color} opacity="0.8">
                              <animateMotion
                                dur="4s"
                                repeatCount="indefinite"
                                begin="1.5s"
                                path={`M ${fromLoc.x} ${fromLoc.y} Q ${midX} ${midY} ${toLoc.x} ${toLoc.y}`}
                              />
                            </circle>
                          </g>

                          {/* Pallet 3 (offset) */}
                          <g filter="url(#glow)">
                            <circle r="1" fill={route.color} opacity="0.6">
                              <animateMotion
                                dur="4s"
                                repeatCount="indefinite"
                                begin="3s"
                                path={`M ${fromLoc.x} ${fromLoc.y} Q ${midX} ${midY} ${toLoc.x} ${toLoc.y}`}
                              />
                            </circle>
                          </g>
                        </>
                      )}
                    </g>
                  );
                })}

                {/* Location Markers */}
                {locations.map((location, index) => {
                  const isActive = routes.some(r =>
                    (r.from === location.id || r.to === location.id) && hoveredRoute === r.id
                  );

                  return (
                    <g key={location.id}>
                      {/* Outer glow ring */}
                      {(location.isHub || isActive) && (
                        <motion.circle
                          cx={location.x}
                          cy={location.y}
                          r={location.isHub ? "6" : "5"}
                          fill="none"
                          stroke="#B7E518"
                          strokeWidth="0.5"
                          opacity="0.3"
                          filter="url(#glow)"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{
                            scale: [1, 1.8, 1],
                            opacity: [0.3, 0, 0.3]
                          }}
                          transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.3 }}
                        />
                      )}

                      {/* Pin base */}
                      <g filter="url(#strongGlow)">
                        {/* Pin shadow/glow */}
                        <circle
                          cx={location.x}
                          cy={location.y}
                          r={location.isHub ? "2.5" : "1.8"}
                          fill="#B7E518"
                          opacity="0.4"
                        />

                        {/* Main pin marker */}
                        <motion.circle
                          cx={location.x}
                          cy={location.y}
                          r={location.isHub ? "2" : "1.5"}
                          fill={location.isHub ? "#B7E518" : "#0a0a0a"}
                          stroke="#B7E518"
                          strokeWidth={location.isHub ? "1" : "0.7"}
                          initial={{ scale: 0 }}
                          animate={{
                            scale: isActive ? [1, 1.3, 1] : 1,
                            strokeWidth: isActive ? [0.7, 1.5, 0.7] : (location.isHub ? 1 : 0.7)
                          }}
                          transition={{
                            delay: index * 0.15,
                            duration: isActive ? 1 : 0.5,
                            repeat: isActive ? Infinity : 0
                          }}
                        />

                        {/* Hub center dot */}
                        {location.isHub && (
                          <circle
                            cx={location.x}
                            cy={location.y}
                            r="0.8"
                            fill="#000"
                          />
                        )}
                      </g>

                      {/* Location name */}
                      <text
                        x={location.x}
                        y={location.y - (location.isHub ? 4.5 : 3.5)}
                        fill={isActive ? "#B7E518" : "#fff"}
                        fontSize="1.8"
                        fontWeight="bold"
                        textAnchor="middle"
                        style={{ fontFamily: 'Space Mono, monospace' }}
                      >
                        {location.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/90 backdrop-blur-sm border border-[#B7E518]/30 p-4 z-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#B7E518] rounded-full border-2 border-black"></div>
                    <span className="text-gray-300 font-['Space_Mono']">Hub (UK)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-black rounded-full border-2 border-[#B7E518]"></div>
                    <span className="text-gray-300 font-['Space_Mono']">Origin Point</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg width="16" height="12" className="flex-shrink-0">
                      <path d="M 0 6 Q 8 0 16 6" stroke="#B7E518" strokeWidth="2" fill="none" strokeDasharray="2 1" />
                    </svg>
                    <span className="text-gray-300 font-['Space_Mono']">Active Route</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#B7E518] rounded-full animate-pulse"></div>
                    <span className="text-gray-300 font-['Space_Mono']">Live Pallet</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 space-y-3"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {routes.map((route, index) => {
              const fromLoc = locations.find(l => l.id === route.from);
              const isActive = hoveredRoute === route.id;

              return (
                <motion.div
                  key={route.id}
                  className={`group relative bg-black/90 backdrop-blur-sm border-2 p-4 cursor-pointer transition-all duration-300 overflow-hidden ${
                    isActive ? 'border-[#B7E518] shadow-[0_0_30px_rgba(183,229,24,0.3)]' : 'border-[#B7E518]/20 hover:border-[#B7E518]/50'
                  }`}
                  onMouseEnter={() => setHoveredRoute(route.id)}
                  onMouseLeave={() => setHoveredRoute(null)}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  {/* Background gradient effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br from-[#B7E518]/5 via-transparent to-transparent transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}></div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 flex items-center justify-center transition-all duration-300 border-2 ${
                          isActive
                            ? 'bg-[#B7E518] border-[#B7E518]'
                            : 'bg-transparent border-[#B7E518]/30'
                        }`}>
                          {isActive ? (
                            <Truck className="text-black" size={22} />
                          ) : (
                            <Navigation2 className="text-[#B7E518]" size={22} />
                          )}
                        </div>
                        <div>
                          <h3 className="font-['Space_Mono'] text-base font-bold text-white mb-1">
                            {t(route.key)}
                          </h3>
                          <div className="flex items-center gap-2">
                            <div className={`px-2 py-0.5 text-xs font-['Space_Mono'] ${
                              isActive ? 'bg-[#B7E518] text-black' : 'bg-[#B7E518]/10 text-[#B7E518]'
                            }`}>
                              {route.distance}
                            </div>
                            <span className="text-gray-500 text-xs">Distance</span>
                          </div>
                        </div>
                      </div>
                      <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        isActive ? 'bg-[#B7E518] animate-pulse shadow-[0_0_10px_rgba(183,229,24,0.6)]' : 'bg-[#B7E518]/30'
                      }`}></div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <MapPin size={14} className="text-[#B7E518] flex-shrink-0" />
                        <span className="text-xs">From:</span>
                        <span className="text-white font-['Space_Mono'] text-sm">{fromLoc?.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <MapPin size={14} className="text-[#B7E518] flex-shrink-0" />
                        <span className="text-xs">To:</span>
                        <span className="text-white font-['Space_Mono'] text-sm">United Kingdom</span>
                      </div>
                    </div>

                    {isActive && (
                      <motion.div
                        className="mt-3 pt-3 border-t border-[#B7E518]/20"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <p className="text-xs text-gray-400 leading-relaxed">
                          ✓ Express delivery • ✓ Customs cleared • ✓ Real-time tracking
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* Animated bottom border */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#B7E518] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </motion.div>
              );
            })}

            <motion.div
              className="bg-gradient-to-br from-[#B7E518]/10 to-transparent border-2 border-[#B7E518]/30 p-4 mt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-[#B7E518] flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-black" size={18} />
                </div>
                <div>
                  <h3 className="font-['Space_Mono'] text-base font-bold text-white uppercase mb-1">
                    {t('coverage.expansion')}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {t('coverage.expansion-desc')}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
