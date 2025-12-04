"use client";

import Image from "next/image";
import { SiJenkins, SiAngular, SiSpringboot, SiMongodb, SiMysql, SiDocker, SiKubernetes, SiOpenstack, SiAnsible, SiTerraform, SiPrometheus, SiGrafana, SiLinux, SiVagrant, SiGithub, SiSwagger, SiPostman, SiSonarqube } from 'react-icons/si';
import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, message }),
      });

      if (response.ok) {
        setStatus('success');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 md:p-8">
      
      {/* Premier rectangle */}
      <div className="w-full min-h-[400px] md:h-96 rounded-3xl mb-6 md:mb-8 relative p-4 sm:p-6" style={{ backgroundColor: '#CBDCEB' }}>
        
        {/* Icônes GitHub et LinkedIn en haut à droite */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:right-12 flex gap-3 sm:gap-4 md:gap-6">
          <a 
            href="https://github.com/MajedSmichi" 
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition"
          >
            <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="#181717" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
          <a 
            href="https://www.linkedin.com/in/smichi-majed-1575011ba/" 
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition"
          >
            <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="#0A66C2" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
        </div>

        {/* Contenu principal : texte et photo */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 lg:gap-12 h-full px-2 sm:px-4 md:px-8 pt-16 md:pt-0">
          
          {/* Photo dans un cercle */}
          <div className="flex-shrink-0">
            <div className="relative">
              {/* Effet décoratif derrière */}
              <div className="absolute inset-0 rounded-full blur-2xl opacity-20" style={{ backgroundColor: '#6D94C5' }}></div>
              
              {/* Photo circulaire */}
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden border-4 md:border-6" style={{ borderColor: '#6D94C5' }}>
                <Image
                  src="/majed.png"
                  alt="Majed Smichi"
                  width={256}
                  height={256}
                  className="object-cover shadow-xl"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Texte de présentation */}
          <div className="max-w-2xl text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4" style={{ color: '#143f6cff' }}>
              Hello, I'm <span style={{ color: '#181717' }}>Majed Smichi</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: '#143f6cff' }}>
              A Cloud Computing and DevOps engineering student with a strong interest 
              in modern infrastructure and automation technologies.
            </p>
            <a 
              href="/MajedSmichi.pdf" 
              download="Majed_Smichi_CV.pdf"
              className="inline-block px-6 py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: '#6D94C5' }}
            >
              Download CV
            </a>
          </div>

        </div>

      </div>

      {/* Section des compétences/outils */}
      <div className="mt-8 md:mt-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12" style={{ color: '#143f6cff' }}>
          Technologies & Tools
        </h2>
        
        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-3 md:gap-4 max-w-7xl mx-auto">
          
          {/* Angular */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#E8DFCA' }}>
            <SiAngular className="text-3xl sm:text-4xl mb-1" style={{ color: '#DD0031' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Angular</p>
          </div>

          {/* Spring Boot */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#F5EFE6' }}>
            <SiSpringboot className="text-3xl sm:text-4xl mb-1" style={{ color: '#6DB33F' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Spring Boot</p>
          </div>

          {/* MongoDB */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#E8DFCA' }}>
            <SiMongodb className="text-3xl sm:text-4xl mb-1" style={{ color: '#47A248' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>MongoDB</p>
          </div>

          {/* MySQL */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#F5EFE6' }}>
            <SiMysql className="text-3xl sm:text-4xl mb-1" style={{ color: '#4479A1' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>MySQL</p>
          </div>

          {/* GitHub */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#E8DFCA' }}>
            <SiGithub className="text-3xl sm:text-4xl mb-1" style={{ color: '#181717' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>GitHub</p>
          </div>

          {/* Jenkins */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#F5EFE6' }}>
            <SiJenkins className="text-3xl sm:text-4xl mb-1" style={{ color: '#D24939' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Jenkins</p>
          </div>

          {/* SonarQube */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#E8DFCA' }}>
            <SiSonarqube className="text-3xl sm:text-4xl mb-1" style={{ color: '#4E9BCD' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>SonarQube</p>
          </div>

          {/* Docker */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#E8DFCA' }}>
            <SiDocker className="text-3xl sm:text-4xl mb-1" style={{ color: '#2496ED' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Docker</p>
          </div>

          {/* Kubernetes */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#F5EFE6' }}>
            <SiKubernetes className="text-3xl sm:text-4xl mb-1" style={{ color: '#326CE5' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Kubernetes</p>
          </div>

          {/* Prometheus */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#E8DFCA' }}>
            <SiPrometheus className="text-3xl sm:text-4xl mb-1" style={{ color: '#E6522C' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Prometheus</p>
          </div>

          {/* Grafana */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#F5EFE6' }}>
            <SiGrafana className="text-3xl sm:text-4xl mb-1" style={{ color: '#F46800' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Grafana</p>
          </div>

          {/* Ansible */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#E8DFCA' }}>
            <SiAnsible className="text-3xl sm:text-4xl mb-1" style={{ color: '#EE0000' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Ansible</p>
          </div>

          {/* Terraform */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#F5EFE6' }}>
            <SiTerraform className="text-3xl sm:text-4xl mb-1" style={{ color: '#7B42BC' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Terraform</p>
          </div>

          {/* Vagrant */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#F5EFE6' }}>
            <SiVagrant className="text-3xl sm:text-4xl mb-1" style={{ color: '#1563FF' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Vagrant</p>
          </div>

          {/* OpenStack */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#E8DFCA' }}>
            <SiOpenstack className="text-3xl sm:text-4xl mb-1" style={{ color: '#ED1944' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>OpenStack</p>
          </div>

          {/* Linux */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#F5EFE6' }}>
            <SiLinux className="text-3xl sm:text-4xl mb-1" style={{ color: '#000000' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Linux</p>
          </div>

          {/* Swagger */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#E8DFCA' }}>
            <SiSwagger className="text-3xl sm:text-4xl mb-1" style={{ color: '#85EA2D' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Swagger</p>
          </div>

          {/* Postman */}
          <div className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform" style={{ backgroundColor: '#F5EFE6' }}>
            <SiPostman className="text-3xl sm:text-4xl mb-1" style={{ color: '#FF6C37' }} />
            <p className="text-xs sm:text-sm font-semibold text-center" style={{ color: '#143f6cff' }}>Postman</p>
          </div>

        </div>
      </div>

      {/* Projects Section */}
      <div className="w-full px-4 sm:px-6 md:px-8 py-8 md:py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12" style={{ color: '#143f6cff' }}>
          Projects I worked on
        </h2>

        {/* Professional Experience */}
        <div className="max-w-6xl mx-auto mb-12 md:mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-12 rounded" style={{ backgroundColor: '#6D94C5' }}></div>
            <h3 className="text-2xl md:text-3xl font-bold" style={{ color: '#6D94C5' }}>
              Professional Experience
            </h3>
          </div>

          {/* HYDATIS Internship */}
          <div className="mb-6 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-l-4" style={{ backgroundColor: '#F5EFE6', borderLeftColor: '#6D94C5' }}>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h4 className="text-xl md:text-2xl font-bold mb-1" style={{ color: '#143f6cff' }}>
                  Summer Internship
                </h4>
                <p className="text-lg font-semibold" style={{ color: '#6D94C5' }}>HYDATIS</p>
              </div>
              <span className="text-sm md:text-base font-medium px-4 py-1 rounded-full mt-2 md:mt-0" style={{ backgroundColor: '#CBDCEB', color: '#143f6cff' }}>
                July 2025 - August 2025
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Angular</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>SpringBoot</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Github</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Swagger</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Postgres</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Mongo DB</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Kafka</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Docker</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Grafana</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Prometheus</span>
            </div>
            <ul className="space-y-3 text-sm md:text-base" style={{ color: '#143f6cff' }}>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Worked on the web back-office part of the Parky application using a CQRS architecture.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Implemented an application monitoring system for improved performance and reliability.</span>
              </li>
            </ul>
          </div>

          {/* SAMOBAY Internship */}
          <div className="mb-6 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-l-4" style={{ backgroundColor: '#F5EFE6', borderLeftColor: '#6D94C5' }}>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h4 className="text-xl md:text-2xl font-bold mb-1" style={{ color: '#143f6cff' }}>
                  Summer Internship
                </h4>
                <p className="text-lg font-semibold" style={{ color: '#6D94C5' }}>SAMOBAY</p>
              </div>
              <span className="text-sm md:text-base font-medium px-4 py-1 rounded-full mt-2 md:mt-0" style={{ backgroundColor: '#CBDCEB', color: '#143f6cff' }}>
                June 2024 - July 2024
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Angular</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>SpringBoot</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Github</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Swagger</span>
            </div>
            <ul className="space-y-3 text-sm md:text-base" style={{ color: '#143f6cff' }}>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Developed a Human Resources management web application.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Designed and implemented a secure RESTful API with SQL database.</span>
              </li>
            </ul>
          </div>

          {/* PFE Internship */}
          <div className="mb-6 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-l-4" style={{ backgroundColor: '#F5EFE6', borderLeftColor: '#6D94C5' }}>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h4 className="text-xl md:text-2xl font-bold mb-1" style={{ color: '#143f6cff' }}>
                  Internship PFE
                </h4>
                <p className="text-lg font-semibold" style={{ color: '#6D94C5' }}>Fullstack</p>
              </div>
              <span className="text-sm md:text-base font-medium px-4 py-1 rounded-full mt-2 md:mt-0" style={{ backgroundColor: '#CBDCEB', color: '#143f6cff' }}>
                January 2023 - May 2023
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>React.js</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Node.js</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Express.js</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>MongoDB</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Github</span>
            </div>
            <ul className="space-y-3 text-sm md:text-base" style={{ color: '#143f6cff' }}>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Developed a delivery management web app with real-time tracking.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Built and optimized a backend system with RESTful services and MongoDB for data persistence.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Academic Projects */}
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-12 rounded" style={{ backgroundColor: '#6D94C5' }}></div>
            <h3 className="text-2xl md:text-3xl font-bold" style={{ color: '#6D94C5' }}>
              Academic Projects
            </h3>
          </div>

          {/* DevOps Project */}
          <div className="mb-6 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-l-4" style={{ backgroundColor: '#F5EFE6', borderLeftColor: '#6D94C5' }}>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h4 className="text-xl md:text-2xl font-bold mb-1" style={{ color: '#143f6cff' }}>
                  DevOps Project
                </h4>
              </div>
              <span className="text-sm md:text-base font-medium px-4 py-1 rounded-full mt-2 md:mt-0" style={{ backgroundColor: '#CBDCEB', color: '#143f6cff' }}>
                September 2025 - October 2025
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Jenkins</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>SonarQube</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Docker</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Kubernetes</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Prometheus</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Grafana</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>GitHub</span>
            </div>
            <ul className="space-y-3 text-sm md:text-base" style={{ color: '#143f6cff' }}>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Configured CI/CD pipelines for a Maven project using Jenkins, integrated SonarQube.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Containerized microservices with Docker, deployed on Kubernetes, and implemented monitoring.</span>
              </li>
            </ul>
          </div>

          {/* Cloud Project */}
          <div className="mb-6 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-l-4" style={{ backgroundColor: '#F5EFE6', borderLeftColor: '#6D94C5' }}>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h4 className="text-xl md:text-2xl font-bold mb-1" style={{ color: '#143f6cff' }}>
                  Cloud Infrastructure Project
                </h4>
              </div>
              <span className="text-sm md:text-base font-medium px-4 py-1 rounded-full mt-2 md:mt-0" style={{ backgroundColor: '#CBDCEB', color: '#143f6cff' }}>
                October 2024 - May 2025
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>OpenStack</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Kubernetes</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Ansible</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Prometheus</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Grafana</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Docker</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Angular</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>SpringBoot</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Github</span>
            </div>
            <ul className="space-y-3 text-sm md:text-base" style={{ color: '#143f6cff' }}>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Designed and deployed a private cloud infrastructure using OpenStack with automated provisioning, and implemented a Kubernetes cluster with master and worker nodes, ensuring scalability and high availability.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Developed and containerized the microservices-based web application Ootdoors, deployed on the cloud infrastructure using CI/CD pipelines.</span>
              </li>
            </ul>
          </div>

          {/* Sports Hall Management */}
          <div className="mb-6 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-l-4" style={{ backgroundColor: '#F5EFE6', borderLeftColor: '#6D94C5' }}>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h4 className="text-xl md:text-2xl font-bold mb-1" style={{ color: '#143f6cff' }}>
                  Sports Hall Management Application
                </h4>
                <p className="text-sm" style={{ color: '#6D94C5' }}>Web, Desktop & Mobile Platform</p>
              </div>
              <span className="text-sm md:text-base font-medium px-4 py-1 rounded-full mt-2 md:mt-0" style={{ backgroundColor: '#CBDCEB', color: '#143f6cff' }}>
                January 2024 - April 2024
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>JavaFX</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Symfony</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Flutter Flow</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Firebase</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>MySQL</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: '#E8DFCA', color: '#143f6cff' }}>Github</span>
            </div>
            <ul className="space-y-3 text-sm md:text-base" style={{ color: '#143f6cff' }}>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Platform for managing sports events with booking and chat functionality.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0.5" style={{ color: '#6D94C5' }}>•</span>
                <span>Built a complete multi-platform application including desktop app, mobile app, and website with a shared database.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Activities Section */}
      <div className="w-full px-4 sm:px-6 md:px-8 py-8 md:py-12" style={{ backgroundColor: '#F5EFE6' }}>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12" style={{ color: '#143f6cff' }}>
          Activities
        </h2>

        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          
          {/* Scout Leader */}
          <div className="p-6 rounded-2xl shadow-sm hover:shadow-md transition-all hover:scale-105 text-center" style={{ backgroundColor: '#FFFFFF' }}>
            <div className="text-4xl mb-3">🏕️</div>
            <h3 className="text-lg font-bold" style={{ color: '#143f6cff' }}>Scout Leader</h3>
          </div>

          {/* Sports */}
          <div className="p-6 rounded-2xl shadow-sm hover:shadow-md transition-all hover:scale-105 text-center" style={{ backgroundColor: '#FFFFFF' }}>
            <div className="text-4xl mb-3">⚽</div>
            <h3 className="text-lg font-bold" style={{ color: '#143f6cff' }}>Sports</h3>
          </div>

          {/* Camping */}
          <div className="p-6 rounded-2xl shadow-sm hover:shadow-md transition-all hover:scale-105 text-center" style={{ backgroundColor: '#FFFFFF' }}>
            <div className="text-4xl mb-3">⛺</div>
            <h3 className="text-lg font-bold" style={{ color: '#143f6cff' }}>Camping</h3>
          </div>

          {/* Gaming */}
          <div className="p-6 rounded-2xl shadow-sm hover:shadow-md transition-all hover:scale-105 text-center" style={{ backgroundColor: '#FFFFFF' }}>
            <div className="text-4xl mb-3">🎮</div>
            <h3 className="text-lg font-bold" style={{ color: '#143f6cff' }}>Gaming</h3>
          </div>

        </div>
      </div>

      {/* Contact Section */}
      <div className="w-full px-4 sm:px-6 md:px-8 py-8 md:py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: '#143f6cff' }}>
          Contact me
        </h2>
        <p className="text-center text-base md:text-lg mb-8 md:mb-12 max-w-2xl mx-auto" style={{ color: '#143f6cff' }}>
          Contact me for more information and get notified when I publish something new.
        </p>

        <div className="max-w-2xl mx-auto p-6 md:p-8 rounded-2xl shadow-lg" style={{ backgroundColor: '#F5EFE6' }}>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2" style={{ color: '#143f6cff' }}>
                Email address:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-opacity-70 transition-colors"
                style={{ 
                  borderColor: '#6D94C5',
                  backgroundColor: '#FFFFFF',
                  color: '#143f6cff'
                }}
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2" style={{ color: '#143f6cff' }}>
                Your message:
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-opacity-70 transition-colors resize-none"
                style={{ 
                  borderColor: '#6D94C5',
                  backgroundColor: '#FFFFFF',
                  color: '#143f6cff'
                }}
              />
            </div>

            {/* Status Messages */}
            {status === 'success' && (
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#CBDCEB' }}>
                <p className="text-center font-semibold" style={{ color: '#143f6cff' }}>
                  ✓ Message sent successfully!
                </p>
              </div>
            )}
            {status === 'error' && (
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#ffebee' }}>
                <p className="text-center font-semibold" style={{ color: '#c62828' }}>
                  ✗ Failed to send message. Please try again.
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#6D94C5' }}
            >
              {loading ? 'Sending...' : 'Submit'}
            </button>

            {/* Display Email */}
            <div className="text-center pt-4 border-t-2" style={{ borderColor: '#E8DFCA' }}>
              <p className="text-sm font-medium mb-1" style={{ color: '#6D94C5' }}>Or email me directly at:</p>
              <a 
                href="mailto:smichimajed@gmail.com" 
                className="text-lg font-semibold hover:underline"
                style={{ color: '#143f6cff' }}
              >
                smichimajed@gmail.com
              </a>
            </div>

          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full py-6 text-center border-t-2" style={{ borderColor: '#E8DFCA', backgroundColor: '#FFFFFF' }}>
        <p className="text-sm md:text-base" style={{ color: '#143f6cff' }}>
          Website written using Next.js by <span className="font-semibold">Majed Smichi</span>.
        </p>
      </footer>

    </div>
  );
}