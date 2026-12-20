import React from 'react'
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Facilities BMS School in Bansi",
  description: "Learning about BMS School Bansi, Our Vision Our Mission, education values and commitment to providing quliety education ",
};

export default function facilities() {
  return (
    <>
      <div className="container mx-auto grid md:grid-cols-2 mt-[50px] gap-3 px-4">
                  <div>
                    <h1 className="py-2 text-3xl font-bold mt-3 fade-in-up">Our Facilities</h1>
                        <p className="py-2 text-left fade-in-up">“I am proud to lead BMS School, having completed my higher education in [City/University] and dedicated my career to nurturing young minds. With years of experience in academic leadership, I strive to create an environment where every child feels inspired to learn. Our vision is to blend tradition with modern education, ensuring holistic growth. Together, we aim to prepare students for a bright and responsible future ”.</p>
                     </div>
                        <div>
                  <img src="/images/faclilities.png" alt="Students Facilities of BMS School Bansi" className="w-full h-auto max-h-[300px] object-contain block fade-in-up"/>
          </div>
            </div>

            <div className="container mx-auto px-4">
              <div className="mt-12 space-y-6 max-w-3xl mx-auto pb-20">
                <p className="flex items-start text-lg fade-in-up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-4 text-green-500 shrink-0"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Modern classrooms equipped with smart board technology for an interactive learning experience.
                </p>
                <p className="flex items-start text-lg fade-in-up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-4 text-green-500 shrink-0"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Advanced Science and Computer laboratories to foster practical knowledge and technical skills.
                </p>
                <p className="flex items-start text-lg fade-in-up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-4 text-green-500 shrink-0"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  A well-stocked library with a vast collection of books, journals, and digital educational resources.
                </p>
                <p className="flex items-start text-lg fade-in-up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-4 text-green-500 shrink-0"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Spacious indoor and outdoor sports facilities to encourage physical fitness and sportsmanship.
                </p>
                <p className="flex items-start text-lg fade-in-up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-4 text-green-500 shrink-0"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Safe and reliable school transportation with GPS tracking to ensure student security.
                </p>
              </div>
            </div>

            <div className="w-full bg-[#354550] py-20 text-white mt-10 fade-in-up">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                  {/* 1st Div: Modern Classrooms */}
                  <div className="flex flex-col items-center text-center fade-in-up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-4 text-blue-400"><rect width="18" height="12" x="3" y="4" rx="2" ry="2"/><line x1="2" x2="22" y1="20" y2="20"/></svg>
                    <p className="text-xl font-semibold uppercase tracking-wide">Modern Classrooms</p>
                  </div>

                  {/* 2nd Div: Science Lab */}
                  <div className="flex flex-col items-center text-center fade-in-up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-4 text-green-400"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/></svg>
                    <p className="text-xl font-semibold uppercase tracking-wide">Science Lab</p>
                  </div>

                  {/* 3rd Div: Library */}
                  <div className="flex flex-col items-center text-center fade-in-up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-4 text-yellow-400"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                    <p className="text-xl font-semibold uppercase tracking-wide">Library</p>
                  </div>

                  {/* 4th Div: Sports & Facilities */}
                  <div className="flex flex-col items-center text-center fade-in-up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-4 text-red-400"><circle cx="12" cy="12" r="10"/><path d="M6.7 6.7l10.6 10.6"/><path d="M17.3 6.7L6.7 17.3"/></svg>
                    <p className="text-xl font-semibold uppercase tracking-wide">Sports & Facilities</p>
                  </div>
                </div>
              </div>
            </div>
    </>
  )
}
